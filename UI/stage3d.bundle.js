(()=>{var d0=0,Ad=1,f0=2;var pc=1,p0=2,Wa=3,os=0,An=1,Rn=2,Ri=0,qa=1,Mn=2,Rd=3,Cd=4,m0=5;var Wr=100,g0=101,b0=102,x0=103,_0=104,y0=200,v0=201,M0=202,E0=203,Pd=204,Id=205,S0=206,T0=207,w0=208,A0=209,R0=210,C0=211,P0=212,I0=213,L0=214,Fl=0,Nl=1,Ul=2,wa=3,Ol=4,Bl=5,Hl=6,kl=7,hh=0,D0=1,F0=2,Gi=0,mc=1,gc=2,bc=3,Qn=4,xc=5,_c=6,yc=7,ud="attached",N0="detached",Ld=300,ir=301,qr=302,uh=303,dh=304,vc=306,$i=1e3,Ti=1001,Js=1002,vn=1003,fh=1004;var Xr=1005;var mn=1006,Xa=1007;var Vi=1008;var ci=1009,Dd=1010,Fd=1011,ja=1012,ph=1013,Wi=1014,xi=1015,Hn=1016,mh=1017,gh=1018,Ka=1020,Nd=35902,Ud=35899,Od=1021,Bd=1022,_i=1023,Qi=1026,sr=1027,bh=1028,xh=1029,rr=1030,_h=1031;var yh=1033,Mc=33776,Ec=33777,Sc=33778,Tc=33779,vh=35840,Mh=35841,Eh=35842,Sh=35843,Th=36196,wh=37492,Ah=37496,Rh=37488,Ch=37489,wc=37490,Ph=37491,Ih=37808,Lh=37809,Dh=37810,Fh=37811,Nh=37812,Uh=37813,Oh=37814,Bh=37815,Hh=37816,kh=37817,zh=37818,Gh=37819,Vh=37820,Wh=37821,qh=36492,Xh=36494,jh=36495,Kh=36283,Yh=36284,Ac=36285,Jh=36286;var Cr=2300,Pr=2301,Il=2302,dd=2303,fd=2400,pd=2401,md=2402,U0=2500;var Hd=0,Rc=1,Ya=2,O0=3200;var Cc=0,B0=1,Ns="",Bt="srgb",Zn="srgb-linear",Bo="linear",zt="srgb";var Ll=7680;var H0=519,k0=512,z0=513,G0=514,Zh=515,V0=516,W0=517,$h=518,q0=519,kd=35044;var zd="300 es",ki=2e3,Aa=2001;function Ag(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function X0(){let i=Ra("canvas");return i.style.display="block",i}var xp={},Ca=null;function Ho(...i){let e="THREE."+i.shift();Ca?Ca("log",e,...i):console.log(e,...i)}function j0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=j0(i);let e="THREE."+i.shift();if(Ca)Ca("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=j0(i);let e="THREE."+i.shift();if(Ca)Ca("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Rr(...i){let e=i.join(" ");e in xp||(xp[e]=!0,at(...i))}function K0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Y0={[Fl]:Nl,[Ul]:Hl,[Ol]:kl,[wa]:Bl,[Nl]:Fl,[Hl]:Ul,[kl]:Ol,[Bl]:wa},es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_p=1234567,Sa=Math.PI/180,Ir=180/Math.PI;function wi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function Gd(i,e){return(i%e+e)%e}function Cg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pg(i,e,t){return i!==e?(t-i)/(e-i):0}function No(i,e,t){return(1-t)*i+t*e}function Ig(i,e,t,n){return No(i,e,1-Math.exp(-t*n))}function Lg(i,e=1){return e-Math.abs(Gd(i,e*2)-e)}function Dg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ng(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ug(i,e){return i+Math.random()*(e-i)}function Og(i){return i*(.5-Math.random())}function Bg(i){i!==void 0&&(_p=i);let e=_p+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hg(i){return i*Sa}function kg(i){return i*Ir}function zg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:at("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ei={DEG2RAD:Sa,RAD2DEG:Ir,generateUUID:wi,clamp:Pt,euclideanModulo:Gd,mapLinear:Cg,inverseLerp:Pg,lerp:No,damp:Ig,pingpong:Lg,smoothstep:Dg,smootherstep:Fg,randInt:Ng,randFloat:Ug,randFloatSpread:Og,seededRandom:Bg,degToRad:Hg,radToDeg:kg,isPowerOfTwo:zg,ceilPowerOfTwo:Gg,floorPowerOfTwo:Vg,setQuaternionFromProperEuler:Wg,normalize:Zt,denormalize:Hi},Kd=class Kd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kd.prototype.isVector2=!0;var he=Kd,Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*y;m<0&&(u=-u,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),_=Math.sin(b);p=Math.sin(p*b)/_,o=Math.sin(o*b)/_,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+y*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+y*o;let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yd=class Yd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uu.copy(this).projectOnVector(e),this.sub(Uu)}reflect(e){return this.sub(Uu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yd.prototype.isVector3=!0;var R=Yd,Uu=new R,yp=new Nn,Jd=class Jd{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],_=s[4],x=s[7],E=s[2],S=s[5],C=s[8];return r[0]=a*y+o*b+c*E,r[3]=a*m+o*_+c*S,r[6]=a*p+o*x+c*C,r[1]=l*y+h*b+d*E,r[4]=l*m+h*_+d*S,r[7]=l*p+h*x+d*C,r[2]=u*y+f*b+g*E,r[5]=u*m+f*_+g*S,r[8]=u*p+f*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*l-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ou.makeScale(e,t)),this}rotate(e){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ou.makeRotation(-e)),this}translate(e,t){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jd.prototype.isMatrix3=!0;var St=Jd,Ou=new St,vp=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mp=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qg(){let i={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=Ta(s.r),s.g=Ta(s.g),s.b=Ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zn]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:vp,fromXYZ:Mp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:vp,fromXYZ:Mp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var Rt=qg();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var aa,zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{aa===void 0&&(aa=Ra("canvas")),aa.width=e.width,aa.height=e.height;let s=aa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=aa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ts(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ts(t[n]/255)*255):t[n]=Ts(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xg=0,Pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bu(s[a].image)):r.push(Bu(s[a]))}else r=Bu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var jg=0,Hu=new R,Tn=class i extends es{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=mn,a=Vi,o=_i,c=ci,l=i.DEFAULT_ANISOTROPY,h=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=wi(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Hu).x}get height(){return this.source.getSize(Hu).y}get depth(){return this.source.getSize(Hu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Js:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Js:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Ld;Tn.DEFAULT_ANISOTROPY=1;var Zd=class Zd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(f+1)/2,E=(p+1)/2,S=(h+u)/4,C=(d+y)/4,v=(g+m)/4;return _>x&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=C/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=v/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zd.prototype.isVector4=!0;var $t=Zd,Gl=class extends es{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Tn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ko=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lh=class lh{constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,y,m)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/oa.setFromMatrixColumn(e,0).length(),r=1/oa.setFromMatrixColumn(e,1).length(),a=1/oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-y*l,t[9]=-o*c,t[2]=y-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,y=l*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,y=l*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+y,t[1]=c*d,t[5]=y*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kg,e,Yg)}lookAt(e,t,n){let s=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Ws.crossVectors(n,fi),Ws.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Ws.crossVectors(n,fi)),Ws.normalize(),$c.crossVectors(fi,Ws),s[0]=Ws.x,s[4]=$c.x,s[8]=fi.x,s[1]=Ws.y,s[5]=$c.y,s[9]=fi.y,s[2]=Ws.z,s[6]=$c.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],_=n[7],x=n[11],E=n[15],S=s[0],C=s[4],v=s[8],A=s[12],I=s[1],F=s[5],k=s[9],z=s[13],O=s[2],V=s[6],K=s[10],Y=s[14],fe=s[3],$=s[7],le=s[11],ce=s[15];return r[0]=a*S+o*I+c*O+l*fe,r[4]=a*C+o*F+c*V+l*$,r[8]=a*v+o*k+c*K+l*le,r[12]=a*A+o*z+c*Y+l*ce,r[1]=h*S+d*I+u*O+f*fe,r[5]=h*C+d*F+u*V+f*$,r[9]=h*v+d*k+u*K+f*le,r[13]=h*A+d*z+u*Y+f*ce,r[2]=g*S+y*I+m*O+p*fe,r[6]=g*C+y*F+m*V+p*$,r[10]=g*v+y*k+m*K+p*le,r[14]=g*A+y*z+m*Y+p*ce,r[3]=b*S+_*I+x*O+E*fe,r[7]=b*C+_*F+x*V+E*$,r[11]=b*v+_*k+x*K+E*le,r[15]=b*A+_*z+x*Y+E*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],b=c*f-l*u,_=o*f-l*d,x=o*u-c*d,E=a*f-l*h,S=a*u-c*h,C=a*d-o*h;return t*(y*b-m*_+p*x)-n*(g*b-m*E+p*S)+s*(g*_-y*E+p*C)-r*(g*x-y*S+m*C)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=t*o-n*a,_=t*c-s*a,x=t*l-r*a,E=n*c-s*o,S=n*l-r*o,C=s*l-r*c,v=h*y-d*g,A=h*m-u*g,I=h*p-f*g,F=d*m-u*y,k=d*p-f*y,z=u*p-f*m,O=b*z-_*k+x*F+E*I-S*A+C*v;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return e[0]=(o*z-c*k+l*F)*V,e[1]=(s*k-n*z-r*F)*V,e[2]=(y*C-m*S+p*E)*V,e[3]=(u*S-d*C-f*E)*V,e[4]=(c*I-a*z-l*A)*V,e[5]=(t*z-s*I+r*A)*V,e[6]=(m*x-g*C-p*_)*V,e[7]=(h*C-u*x+f*_)*V,e[8]=(a*k-o*I+l*v)*V,e[9]=(n*I-t*k-r*v)*V,e[10]=(g*S-y*x+p*b)*V,e[11]=(d*x-h*S-f*b)*V,e[12]=(o*A-a*F-c*v)*V,e[13]=(t*F-n*A+s*v)*V,e[14]=(y*_-g*E-m*b)*V,e[15]=(h*E-d*_+u*b)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,y=a*h,m=a*d,p=o*d,b=c*l,_=c*h,x=c*d,E=n.x,S=n.y,C=n.z;return s[0]=(1-(y+p))*E,s[1]=(f+x)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(u+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+_)*C,s[9]=(m-b)*C,s[10]=(1-(u+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=oa.set(s[0],s[1],s[2]).length(),o=oa.set(s[4],s[5],s[6]).length(),c=oa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ui.copy(this);let l=1/a,h=1/o,d=1/c;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,t.setFromRotationMatrix(Ui),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ki,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===ki)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Aa)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ki,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===ki)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Aa)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};lh.prototype.isMatrix4=!0;var gt=lh,oa=new R,Ui=new gt,Kg=new R(0,0,0),Yg=new R(1,1,1),Ws=new R,$c=new R,fi=new R,Ep=new gt,Sp=new Nn,Ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ep,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jg=0,Tp=new R,ca=new Nn,_s=new gt,Qc=new R,Eo=new R,Zg=new R,$g=new Nn,wp=new R(1,0,0),Ap=new R(0,1,0),Rp=new R(0,0,1),Cp={type:"added"},Qg={type:"removed"},la={type:"childadded",child:null},ku={type:"childremoved",child:null},Kt=class i extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Ai,n=new Nn,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new St}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.multiply(ca),this}rotateOnWorldAxis(e,t){return ca.setFromAxisAngle(e,t),this.quaternion.premultiply(ca),this}rotateX(e){return this.rotateOnAxis(wp,e)}rotateY(e){return this.rotateOnAxis(Ap,e)}rotateZ(e){return this.rotateOnAxis(Rp,e)}translateOnAxis(e,t){return Tp.copy(e).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wp,e)}translateY(e){return this.translateOnAxis(Ap,e)}translateZ(e){return this.translateOnAxis(Rp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qc.copy(e):Qc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Eo,Qc,this.up):_s.lookAt(Qc,Eo,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),ca.setFromRotationMatrix(_s),this.quaternion.premultiply(ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cp),la.child=e,this.dispatchEvent(la),la.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qg),ku.child=e,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cp),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,Zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,$g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new R(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var st=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},eb={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},el={h:0,s:0,l:0};function zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=Gd(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zu(a,r,e+1/3),this.g=zu(a,r,e),this.b=zu(a,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=J0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Rt.workingToColorSpace(Gn.copy(this),e),Math.round(Pt(Gn.r*255,0,255))*65536+Math.round(Pt(Gn.g*255,0,255))*256+Math.round(Pt(Gn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Bt){Rt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,s=Gn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qs),this.setHSL(qs.h+e,qs.s+t,qs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qs),e.getHSL(el);let n=No(qs.h,el.h,t),s=No(qs.s,el.s,t),r=No(qs.l,el.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Ne;Ne.NAMES=J0;var Zs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},zo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Un=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oi=new R,ys=new R,Gu=new R,vs=new R,ha=new R,ua=new R,Pp=new R,Vu=new R,Wu=new R,qu=new R,Xu=new $t,ju=new $t,Ku=new $t,Yi=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Oi.subVectors(e,t),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Oi.subVectors(s,t),ys.subVectors(n,t),Gu.subVectors(e,t);let a=Oi.dot(Oi),o=Oi.dot(ys),c=Oi.dot(Gu),l=ys.dot(ys),h=ys.dot(Gu),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vs.x),c.addScaledVector(a,vs.y),c.addScaledVector(o,vs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xu.setScalar(0),ju.setScalar(0),Ku.setScalar(0),Xu.fromBufferAttribute(e,t),ju.fromBufferAttribute(e,n),Ku.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xu,r.x),a.addScaledVector(ju,r.y),a.addScaledVector(Ku,r.z),a}static isFrontFacing(e,t,n,s){return Oi.subVectors(n,t),ys.subVectors(e,t),Oi.cross(ys).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Oi.cross(ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ha.subVectors(s,n),ua.subVectors(r,n),Vu.subVectors(e,n);let c=ha.dot(Vu),l=ua.dot(Vu);if(c<=0&&l<=0)return t.copy(n);Wu.subVectors(e,s);let h=ha.dot(Wu),d=ua.dot(Wu);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ha,a);qu.subVectors(e,r);let f=ha.dot(qu),g=ua.dot(qu);if(g>=0&&f<=g)return t.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ua,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Pp.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Pp,o);let p=1/(m+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(ha,a).addScaledVector(ua,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ln=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),nl.subVectors(this.max,So),da.subVectors(e.a,So),fa.subVectors(e.b,So),pa.subVectors(e.c,So),Xs.subVectors(fa,da),js.subVectors(pa,fa),Sr.subVectors(da,pa);let t=[0,-Xs.z,Xs.y,0,-js.z,js.y,0,-Sr.z,Sr.y,Xs.z,0,-Xs.x,js.z,0,-js.x,Sr.z,0,-Sr.x,-Xs.y,Xs.x,0,-js.y,js.x,0,-Sr.y,Sr.x,0];return!Yu(t,da,fa,pa,nl)||(t=[1,0,0,0,1,0,0,0,1],!Yu(t,da,fa,pa,nl))?!1:(il.crossVectors(Xs,js),t=[il.x,il.y,il.z],Yu(t,da,fa,pa,nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new R,new R,new R,new R,new R,new R,new R,new R],Bi=new R,tl=new ln,da=new R,fa=new R,pa=new R,Xs=new R,js=new R,Sr=new R,So=new R,nl=new R,il=new R,Tr=new R;function Yu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Tr.fromArray(i,r);let o=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),c=e.dot(Tr),l=t.dot(Tr),h=n.dot(Tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Sn=new R,sl=new he,tb=0,Tt=class extends es{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kd,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Go=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vo=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},nb=new ln,To=new R,Ju=new R,ri=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(To,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Ju)),this.expandByPoint(To.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ib=0,Si=new gt,Zu=new Kt,ma=new R,pi=new ln,wo=new ln,Fn=new R,Ye=class i extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ag(e)?Vo:Go)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return Zu.lookAt(e),Zu.updateMatrix(),this.applyMatrix4(Zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];wo.setFromBufferAttribute(o),this.morphTargetsRelative?(Fn.addVectors(pi.min,wo.min),pi.expandByPoint(Fn),Fn.addVectors(pi.max,wo.max),pi.expandByPoint(Fn)):(pi.expandByPoint(wo.min),pi.expandByPoint(wo.max))}pi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fn.fromBufferAttribute(o,l),c&&(ma.fromBufferAttribute(e,l),Fn.add(ma)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let v=0;v<n.count;v++)o[v]=new R,c[v]=new R;let l=new R,h=new R,d=new R,u=new he,f=new he,g=new he,y=new R,m=new R;function p(v,A,I){l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),u.fromBufferAttribute(r,v),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,I),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(F),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(F),o[v].add(y),o[A].add(y),o[I].add(y),c[v].add(m),c[A].add(m),c[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let v=0,A=b.length;v<A;++v){let I=b[v],F=I.start,k=I.count;for(let z=F,O=F+k;z<O;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new R,x=new R,E=new R,S=new R;function C(v){E.fromBufferAttribute(s,v),S.copy(E);let A=o[v];_.copy(A),_.sub(E.multiplyScalar(E.dot(A))).normalize(),x.crossVectors(S,A);let F=x.dot(c[v])<0?-1:1;a.setXYZW(v,_.x,_.y,_.z,F)}for(let v=0,A=b.length;v<A;++v){let I=b[v],F=I.start,k=I.count;for(let z=F,O=F+k;z<O;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,d=new R;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new Tt(u,h,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kd,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Jn=new R,$s=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$u=new R,sb=new R,rb=new St,Vn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$u.subVectors(n,t).cross(sb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rb.getNormalMatrix(e),s=this.coplanarPoint($u).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ab=0,Wn=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=qa,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pd,this.blendDst=Id,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dr=class extends Wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ga,Ao=new R,ba=new R,xa=new R,_a=new he,Ro=new he,Z0=new gt,rl=new R,Co=new R,al=new R,Ip=new he,Qu=new he,Lp=new he,Da=class extends Kt{constructor(e=new Dr){if(super(),this.isSprite=!0,this.type="Sprite",ga===void 0){ga=new Ye;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lr(t,5);ga.setIndex([0,1,2,0,2,3]),ga.setAttribute("position",new $s(n,3,0,!1)),ga.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=ga,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ba.setFromMatrixScale(this.matrixWorld),Z0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ba.multiplyScalar(-xa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ol(rl.set(-.5,-.5,0),xa,a,ba,s,r),ol(Co.set(.5,-.5,0),xa,a,ba,s,r),ol(al.set(.5,.5,0),xa,a,ba,s,r),Ip.set(0,0),Qu.set(1,0),Lp.set(1,1);let o=e.ray.intersectTriangle(rl,Co,al,!1,Ao);if(o===null&&(ol(Co.set(-.5,.5,0),xa,a,ba,s,r),Qu.set(0,1),o=e.ray.intersectTriangle(rl,al,Co,!1,Ao),o===null))return;let c=e.ray.origin.distanceTo(Ao);c<e.near||c>e.far||t.push({distance:c,point:Ao.clone(),uv:Yi.getInterpolation(Ao,rl,Co,al,Ip,Qu,Lp,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ol(i,e,t,n,s,r){_a.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ro.x=r*_a.x-s*_a.y,Ro.y=s*_a.x+r*_a.y):Ro.copy(_a),i.copy(e),i.x+=Ro.x,i.y+=Ro.y,i.applyMatrix4(Z0)}var Es=new R,ed=new R,cl=new R,ll=new R,Qs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Es.copy(this.origin).addScaledVector(this.direction,t),Es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ed.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),ll.copy(this.origin).sub(ed);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cl),o=ll.dot(this.direction),c=-ll.dot(cl),l=ll.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ed).addScaledVector(cl,u),f}intersectSphere(e,t){if(e.radius<0)return null;Es.subVectors(e.center,this.origin);let n=Es.dot(this.direction),s=Es.dot(Es)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Es)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,b=n.y-a.y,_=n.z-a.z,x=Math.abs(c),E=Math.abs(l),S=Math.abs(h),C,v,A,I,F,k,z,O,V,K,Y,fe;if(x>=E&&x>=S?(A=c,k=d,V=g,fe=p,c>=0?(C=l,v=h,I=u,F=f,z=y,O=m,K=b,Y=_):(C=h,v=l,I=f,F=u,z=m,O=y,K=_,Y=b)):E>=S?(A=l,k=u,V=y,fe=b,l>=0?(C=h,v=c,I=f,F=d,z=m,O=g,K=_,Y=p):(C=c,v=h,I=d,F=f,z=g,O=m,K=p,Y=_)):(A=h,k=f,V=m,fe=_,h>=0?(C=c,v=l,I=d,F=u,z=g,O=y,K=p,Y=b):(C=l,v=c,I=u,F=d,z=y,O=g,K=b,Y=p)),A===0)return null;let $=C/A,le=v/A,ce=1/A,Xe=I-$*k,De=F-le*k,ft=z-$*V,xt=O-le*V,_t=K-$*fe,ne=Y-le*fe,oe=_t*xt-ne*ft,Ue=Xe*ne-De*_t,ct=ft*De-xt*Xe;if(s){if(oe<0||Ue<0||ct<0)return null}else if((oe<0||Ue<0||ct<0)&&(oe>0||Ue>0||ct>0))return null;let Ee=oe+Ue+ct;if(Ee===0)return null;let Ce=ce*(oe*k+Ue*V+ct*fe);return(Ee>0?Ce<0:Ce>0)?null:this.at(Ce/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dp=new gt,wr=new Qs,hl=new ri,Fp=new R,ul=new R,dl=new R,fl=new R,td=new R,pl=new R,Np=new R,ml=new R,J=class extends Kt{constructor(e=new Ye,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){pl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(td.fromBufferAttribute(d,e),a?pl.addScaledVector(td,h):pl.addScaledVector(td.sub(t),h))}t.add(pl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),wr.copy(e.ray).recast(e.near),!(hl.containsPoint(wr.origin)===!1&&(wr.intersectSphere(hl,Fp)===null||wr.origin.distanceToSquared(Fp)>(e.far-e.near)**2))&&(Dp.copy(r).invert(),wr.copy(e.ray).applyMatrix4(Dp),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,E=_;x<E;x+=3){let S=o.getX(x),C=o.getX(x+1),v=o.getX(x+2);s=gl(this,p,e,n,l,h,d,S,C,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=gl(this,a,e,n,l,h,d,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,E=_;x<E;x+=3){let S=x,C=x+1,v=x+2;s=gl(this,p,e,n,l,h,d,S,C,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=m,_=m+1,x=m+2;s=gl(this,a,e,n,l,h,d,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ob(i,e,t,n,s,r,a,o){let c;if(e.side===An?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===os,o),c===null)return null;ml.copy(o),ml.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ml);return l<t.near||l>t.far?null:{distance:l,point:ml.clone(),object:i}}function gl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ul),i.getVertexPosition(c,dl),i.getVertexPosition(l,fl);let h=ob(i,e,t,n,ul,dl,fl,Np);if(h){let d=new R;Yi.getBarycoord(Np,ul,dl,fl,d),s&&(h.uv=Yi.getInterpolatedAttribute(s,o,c,l,d,new he)),r&&(h.uv1=Yi.getInterpolatedAttribute(r,o,c,l,d,new he)),a&&(h.normal=Yi.getInterpolatedAttribute(a,o,c,l,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new R,materialIndex:0};Yi.getNormal(ul,dl,fl,u.normal),h.face=u,h.barycoord=d}return h}var Po=new $t,Up=new $t,Op=new $t,cb=new $t,Bp=new gt,bl=new R,nd=new ri,Hp=new gt,id=new Qs,Wo=class extends J{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ud,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingBox.expandByPoint(bl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingSphere.expandByPoint(bl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nd.copy(this.boundingSphere),nd.applyMatrix4(s),e.ray.intersectsSphere(nd)!==!1&&(Hp.copy(s).invert(),id.copy(e.ray).applyMatrix4(Hp),!(this.boundingBox!==null&&id.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,id)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ud?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===N0?this.bindMatrixInverse.copy(this.bindMatrix).invert():at("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Up.fromBufferAttribute(s.attributes.skinIndex,e),Op.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Po.copy(t),t.set(0,0,0,0)):(Po.set(...t,1),t.set(0,0,0)),Po.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Op.getComponent(r);if(a!==0){let o=Up.getComponent(r);Bp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(cb.copy(Po).applyMatrix4(Bp),a)}}return t.isVector4&&(t.w=Po.w),t.applyMatrix4(this.bindMatrixInverse)}},Fa=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Na=class extends Tn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=vn,h=vn,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kp=new gt,lb=new gt,qo=class i{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){at("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:lb;kp.multiplyMatrices(o,t[r]),kp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Na(t,e,e,_i,xi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(at("Skeleton: No bone found with UUID:",r),a=new Fa),this.bones.push(a),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ws=class extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ya=new gt,zp=new gt,xl=[],Gp=new ln,hb=new gt,Io=new J,Lo=new ri,Fr=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),Gp.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(Gp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),Lo.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(Lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(n),e.ray.intersectsSphere(Lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ya),zp.multiplyMatrices(n,ya),Io.matrixWorld=zp,Io.raycast(e,xl);for(let a=0,o=xl.length;a<o;a++){let c=xl[a];c.instanceId=r,c.object=this,t.push(c)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(s*this.count),s,this.count,bh,xi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ar=new ri,ub=new he(.5,.5),_l=new R,Ua=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ki,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],_=r[13],x=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,p-g,E-b).normalize(),s[1].setComponents(l+a,f+h,p+g,E+b).normalize(),s[2].setComponents(l+o,f+d,p+y,E+_).normalize(),s[3].setComponents(l-o,f-d,p-y,E-_).normalize(),n)s[4].setComponents(c,u,m,x).normalize(),s[5].setComponents(l-c,f-u,p-m,E-x).normalize();else if(s[4].setComponents(l-c,f-u,p-m,E-x).normalize(),t===ki)s[5].setComponents(l+c,f+u,p+m,E+x).normalize();else if(t===Aa)s[5].setComponents(c,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);let t=ub.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_l.x=s.normal.x>0?e.max.x:e.min.x,_l.y=s.normal.y>0?e.max.y:e.min.y,_l.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qt=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wl=new R,ql=new R,Vp=new gt,Do=new Qs,yl=new ri,sd=new R,Wp=new R,tn=class extends Kt{constructor(e=new Ye,t=new Qt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wl.fromBufferAttribute(t,s-1),ql.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wl.distanceTo(ql);e.setAttribute("lineDistance",new mt(n,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,e.ray.intersectsSphere(yl)===!1)return;Vp.copy(s).invert(),Do.copy(e.ray).applyMatrix4(Vp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=h.getX(y),b=h.getX(y+1),_=vl(this,e,Do,c,p,b,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=vl(this,e,Do,c,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=vl(this,e,Do,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=vl(this,e,Do,c,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Wl.fromBufferAttribute(o,s),ql.fromBufferAttribute(o,r),t.distanceSqToSegment(Wl,ql,sd,Wp)>n)return;sd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(sd);if(!(l<e.near||l>e.far))return{distance:l,point:Wp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var qp=new R,Xp=new R,On=class extends tn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qp.fromBufferAttribute(t,s),Xp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qp.distanceTo(Xp);e.setAttribute("lineDistance",new mt(n,1))}else at("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends tn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},mi=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jp=new gt,gd=new Qs,Ml=new ri,El=new R,qn=class extends Kt{constructor(e=new Ye,t=new mi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,e.ray.intersectsSphere(Ml)===!1)return;jp.copy(s).invert(),gd.copy(e.ray).applyMatrix4(jp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,y=f;g<y;g++){let m=l.getX(g);El.fromBufferAttribute(d,m),Kp(El,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)El.fromBufferAttribute(d,g),Kp(El,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kp(i,e,t,n,s,r,a){let o=gd.distanceSqToPoint(i);if(o<t){let c=new R;gd.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var jo=class extends Tn{constructor(e,t,n,s,r=mn,a=mn,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Ko=class extends Tn{constructor(e=[],t=ir,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gn=class extends Tn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var er=class extends Tn{constructor(e,t,n=Wi,s,r,a,o=vn,c=vn,l,h=Qi,d=1){if(h!==Qi&&h!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xl=class extends er{constructor(e,t=Wi,n=ir,s,r,a=vn,o=vn,c,l=Qi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yo=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gt=class i extends Ye{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2));function g(y,m,p,b,_,x,E,S,C,v,A){let I=x/C,F=E/v,k=x/2,z=E/2,O=S/2,V=C+1,K=v+1,Y=0,fe=0,$=new R;for(let le=0;le<K;le++){let ce=le*F-z;for(let Xe=0;Xe<V;Xe++){let De=Xe*I-k;$[y]=De*b,$[m]=ce*_,$[p]=O,l.push($.x,$.y,$.z),$[y]=0,$[m]=0,$[p]=S>0?1:-1,h.push($.x,$.y,$.z),d.push(Xe/C),d.push(1-le/v),Y+=1}}for(let le=0;le<v;le++)for(let ce=0;ce<C;ce++){let Xe=u+ce+V*le,De=u+ce+V*(le+1),ft=u+(ce+1)+V*(le+1),xt=u+(ce+1)+V*le;c.push(Xe,De,xt),c.push(De,ft,xt),fe+=6}o.addGroup(f,fe,A),f+=fe,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Nr=class i extends Ye{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=n*2+r,y=s+1,m=new R,p=new R;for(let b=0;b<=g;b++){let _=0,x=0,E=0,S=0;if(b<=n){let A=b/n,I=A*Math.PI/2;x=-h-e*Math.cos(I),E=e*Math.sin(I),S=-e*Math.cos(I),_=A*d}else if(b<=n+r){let A=(b-n)/r;x=-h+A*t,E=e,S=0,_=d+A*u}else{let A=(b-n-r)/n,I=A*Math.PI/2;x=h+e*Math.sin(I),E=e*Math.cos(I),S=e*Math.sin(I),_=d+u+A*d}let C=Math.max(0,Math.min(1,_/f)),v=0;b===0?v=.5/s:b===g&&(v=-.5/s);for(let A=0;A<=s;A++){let I=A/s,F=I*Math.PI*2,k=Math.sin(F),z=Math.cos(F);p.x=-E*z,p.y=x,p.z=E*k,o.push(p.x,p.y,p.z),m.set(-E*z,S,E*k),m.normalize(),c.push(m.x,m.y,m.z),l.push(I+v,C)}if(b>0){let A=(b-1)*y;for(let I=0;I<s;I++){let F=A+I,k=A+I+1,z=b*y+I,O=b*y+I+1;a.push(F,k,z),a.push(k,O,z)}}}this.setIndex(a),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},gi=class i extends Ye{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new R,h=new he;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},sn=class i extends Ye{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=n/2,p=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function b(){let x=new R,E=new R,S=0,C=(t-e)/n;for(let v=0;v<=r;v++){let A=[],I=v/r,F=I*(t-e)+e;for(let k=0;k<=s;k++){let z=k/s,O=z*c+o,V=Math.sin(O),K=Math.cos(O);E.x=F*V,E.y=-I*n+m,E.z=F*K,d.push(E.x,E.y,E.z),x.set(V,C,K).normalize(),u.push(x.x,x.y,x.z),f.push(z,1-I),A.push(g++)}y.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let I=y[A][v],F=y[A+1][v],k=y[A+1][v+1],z=y[A][v+1];(e>0||A!==0)&&(h.push(I,F,z),S+=3),(t>0||A!==r-1)&&(h.push(F,k,z),S+=3)}l.addGroup(p,S,0),p+=S}function _(x){let E=g,S=new he,C=new R,v=0,A=x===!0?e:t,I=x===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*I,0),u.push(0,I,0),f.push(.5,.5),g++;let F=g;for(let k=0;k<=s;k++){let O=k/s*c+o,V=Math.cos(O),K=Math.sin(O);C.x=A*K,C.y=m*I,C.z=A*V,d.push(C.x,C.y,C.z),u.push(0,I,0),S.x=V*.5+.5,S.y=K*.5*I+.5,f.push(S.x,S.y),g++}for(let k=0;k<s;k++){let z=E+k,O=F+k;x===!0?h.push(O,O+1,z):h.push(O+1,O,z),v+=3}l.addGroup(p,v,x===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ts=class i extends sn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jo=class i extends Ye{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new R,x=new R,E=new R;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],x),f(t[S+2],E),c(_,x,E,b)}function c(b,_,x,E){let S=E+1,C=[];for(let v=0;v<=S;v++){C[v]=[];let A=b.clone().lerp(x,v/S),I=_.clone().lerp(x,v/S),F=S-v;for(let k=0;k<=F;k++)k===0&&v===S?C[v][k]=A:C[v][k]=A.clone().lerp(I,k/F)}for(let v=0;v<S;v++)for(let A=0;A<2*(S-v)-1;A++){let I=Math.floor(A/2);A%2===0?(u(C[v][I+1]),u(C[v+1][I]),u(C[v][I])):(u(C[v][I+1]),u(C[v+1][I+1]),u(C[v+1][I]))}}function l(b){let _=new R;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(b),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let b=new R;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let x=m(b)/2/Math.PI+.5,E=p(b)/Math.PI+.5;a.push(x,1-E)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let _=a[b+0],x=a[b+2],E=a[b+4],S=Math.max(_,x,E),C=Math.min(_,x,E);S>.9&&C<.1&&(_<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,_){let x=b*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){let b=new R,_=new R,x=new R,E=new R,S=new he,C=new he,v=new he;for(let A=0,I=0;A<r.length;A+=9,I+=6){b.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),x.set(r[A+6],r[A+7],r[A+8]),S.set(a[I+0],a[I+1]),C.set(a[I+2],a[I+3]),v.set(a[I+4],a[I+5]),E.copy(b).add(_).add(x).divideScalar(3);let F=m(E);y(S,I+0,b,F),y(C,I+2,_,F),y(v,I+4,x,F)}}function y(b,_,x,E){E<0&&b.x===1&&(a[_]=b.x-1),x.x===0&&x.z===0&&(a[_]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Sl=new R,Tl=new R,rd=new R,wl=new Yi,Ur=class extends Ye{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Sa*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:y,b:m,c:p}=wl;if(y.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),wl.getNormal(rd),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let _=(b+1)%3,x=d[b],E=d[_],S=wl[h[b]],C=wl[h[_]],v=`${x}_${E}`,A=`${E}_${x}`;A in u&&u[A]?(rd.dot(u[A].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(C.x,C.y,C.z)),u[A]=null):v in u||(u[v]={index0:l[b],index1:l[_],normal:rd.clone()})}}for(let g in u)if(u[g]){let{index0:y,index1:m}=u[g];Sl.fromBufferAttribute(o,y),Tl.fromBufferAttribute(o,m),f.push(Sl.x,Sl.y,Sl.z),f.push(Tl.x,Tl.y,Tl.z)}this.setAttribute("position",new mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new he:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],a=[],o=new R,c=new gt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},As=class extends bi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jl=class extends As{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Yp=new R,Jp=new R,ad=new Vd,od=new Vd,cd=new Vd,ns=class extends bi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Jp.subVectors(s[0],s[1]).add(s[0]),l=Jp);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),ad.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,y,m),od.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,y,m),cd.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(ad.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),od.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),cd.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(ad.calc(c),od.calc(c),cd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function db(i,e){let t=1-i;return t*t*e}function fb(i,e){return 2*(1-i)*i*e}function pb(i,e){return i*i*e}function Uo(i,e,t,n){return db(i,e)+fb(i,t)+pb(i,n)}function mb(i,e){let t=1-i;return t*t*t*e}function gb(i,e){let t=1-i;return 3*t*t*i*e}function bb(i,e){return 3*(1-i)*i*i*e}function xb(i,e){return i*i*i*e}function Oo(i,e,t,n,s){return mb(i,e)+gb(i,t)+bb(i,n)+xb(i,s)}var Zo=class extends bi{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oo(e,s.x,r.x,a.x,o.x),Oo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends bi{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oo(e,s.x,r.x,a.x,o.x),Oo(e,s.y,r.y,a.y,o.y),Oo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends bi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends bi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends bi{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Uo(e,s.x,r.x,a.x),Uo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends bi{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Uo(e,s.x,r.x,a.x),Uo(e,s.y,r.y,a.y),Uo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Zp(o,c.x,l.x,h.x,d.x),Zp(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},Jl=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:ns,CubicBezierCurve:Zo,CubicBezierCurve3:Kl,EllipseCurve:As,LineCurve:$o,LineCurve3:Yl,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:ec,SplineCurve:tc}),Zl=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jl[s.type]().fromJSON(s))}return this}},Or=class extends Zl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $o(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Qo(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Zo(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new tc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new As(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zi=class extends Or{constructor(e){super(e),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Or().fromJSON(s))}return this}};function _b(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Sb(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return nc(r,a,t,o,c,l,0),a}function $0(i,e,t,n,s){let r;if(s===Nb(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=$p(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=$p(a/n|0,i[a],i[a+1],r);return r&&Oa(r,r.next)&&(sc(r),r=r.next),r}function Br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Oa(t,t.next)||pn(t.prev,t,t.next)===0)){if(sc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function nc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Cb(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?vb(i,n,s,r):yb(i)){e.push(c.i,i.i,l.i),sc(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Mb(Br(i),e),nc(i,e,t,n,s,r,2)):a===2&&Eb(i,e,t,n,s,r):nc(Br(i),e,t,n,s,r,1);break}}}function yb(i){let e=i.prev,t=i,n=i.next;if(pn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Fo(s,o,r,c,a,l,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vb(i,e,t,n){let s=i.prev,r=i,a=i.next;if(pn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),g=Math.min(h,d,u),y=Math.max(o,c,l),m=Math.max(h,d,u),p=bd(f,g,e,t,n),b=bd(y,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=b;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Fo(o,h,c,d,l,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Fo(o,h,c,d,l,u,x.x,x.y)&&pn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Fo(o,h,c,d,l,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Fo(o,h,c,d,l,u,x.x,x.y)&&pn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Mb(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Oa(n,s)&&em(n,t,t.next,s)&&ic(n,s)&&ic(s,n)&&(e.push(n.i,t.i,s.i),sc(t),sc(t.next),t=i=s),t=t.next}while(t!==i);return Br(t)}function Eb(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lb(a,o)){let c=tm(a,o);a=Br(a,a.next),c=Br(c,c.next),nc(a,e,t,n,s,r,0),nc(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Sb(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=$0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Ib(l))}s.sort(Tb);for(let r=0;r<s.length;r++)t=wb(s[r],t);return t}function Tb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function wb(i,e){let t=Ab(i,e);if(!t)return e;let n=tm(t,i);return Br(n,n.next),Br(t,t.next)}function Ab(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Oa(i,t))return t;do{if(Oa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Q0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ic(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Rb(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Rb(i,e){return pn(i.prev,i,e.prev)<0&&pn(e.next,i,i.next)<0}function Cb(i,e,t,n){let s=i;do s.z===0&&(s.z=bd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pb(s)}function Pb(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function bd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ib(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Q0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Fo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Q0(i,e,t,n,s,r,a,o)}function Lb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Db(i,e)&&(ic(i,e)&&ic(e,i)&&Fb(i,e)&&(pn(i.prev,i,e.prev)||pn(i,e.prev,e))||Oa(i,e)&&pn(i.prev,i,i.next)>0&&pn(e.prev,e,e.next)>0)}function pn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Oa(i,e){return i.x===e.x&&i.y===e.y}function em(i,e,t,n){let s=Rl(pn(i,e,t)),r=Rl(pn(i,e,n)),a=Rl(pn(t,n,i)),o=Rl(pn(t,n,e));return!!(s!==r&&a!==o||s===0&&Al(i,t,e)||r===0&&Al(i,n,e)||a===0&&Al(t,i,n)||o===0&&Al(t,e,n))}function Al(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Rl(i){return i>0?1:i<0?-1:0}function Db(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&em(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ic(i,e){return pn(i.prev,i,i.next)<0?pn(i,e,i.next)>=0&&pn(i,i.prev,e)>=0:pn(i,e,i.prev)<0||pn(i,i.next,e)<0}function Fb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tm(i,e){let t=xd(i.i,i.x,i.y),n=xd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $p(i,e,t,n){let s=xd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nb(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _d=class{static triangulate(e,t,n=2){return _b(e,t,n)}},Ji=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qp(e),e0(n,e);let a=e.length;t.forEach(Qp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,e0(n,t[c]);let o=_d.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Qp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function e0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ba=class i extends Ye{constructor(e=new zi([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Ub,_,x=!1,E,S,C,v;if(p){_=p.getSpacedPoints(h),x=!0,u=!1;let ee=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,ee),S=new R,C=new R,v=new R}u||(m=0,f=0,g=0,y=0);let A=o.extractPoints(l),I=A.shape,F=A.holes;if(!Ji.isClockWise(I)){I=I.reverse();for(let ee=0,pe=F.length;ee<pe;ee++){let ye=F[ee];Ji.isClockWise(ye)&&(F[ee]=ye.reverse())}}function z(ee){let ye=10000000000000001e-36,Se=ee[0];for(let Te=1;Te<=ee.length;Te++){let Pe=Te%ee.length,We=ee[Pe],Qe=We.x-Se.x,ot=We.y-Se.y,N=Qe*Qe+ot*ot,Ut=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(Se.x),Math.abs(Se.y)),yt=ye*Ut*Ut;if(N<=yt){ee.splice(Pe,1),Te--;continue}Se=We}}z(I),F.forEach(z);let O=F.length,V=I;for(let ee=0;ee<O;ee++){let pe=F[ee];I=I.concat(pe)}function K(ee,pe,ye){return pe||pt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(pe,ye)}let Y=I.length;function fe(ee,pe,ye){let Se,Te,Pe,We=ee.x-pe.x,Qe=ee.y-pe.y,ot=ye.x-ee.x,N=ye.y-ee.y,Ut=We*We+Qe*Qe,yt=We*N-Qe*ot;if(Math.abs(yt)>Number.EPSILON){let P=Math.sqrt(Ut),M=Math.sqrt(ot*ot+N*N),G=pe.x-Qe/P,q=pe.y+We/P,ie=ye.x-N/M,we=ye.y+ot/M,Ae=((ie-G)*N-(we-q)*ot)/(We*N-Qe*ot);Se=G+We*Ae-ee.x,Te=q+Qe*Ae-ee.y;let te=Se*Se+Te*Te;if(te<=2)return new he(Se,Te);Pe=Math.sqrt(te/2)}else{let P=!1;We>Number.EPSILON?ot>Number.EPSILON&&(P=!0):We<-Number.EPSILON?ot<-Number.EPSILON&&(P=!0):Math.sign(Qe)===Math.sign(N)&&(P=!0),P?(Se=-Qe,Te=We,Pe=Math.sqrt(Ut)):(Se=We,Te=Qe,Pe=Math.sqrt(Ut/2))}return new he(Se/Pe,Te/Pe)}let $=[];for(let ee=0,pe=V.length,ye=pe-1,Se=ee+1;ee<pe;ee++,ye++,Se++)ye===pe&&(ye=0),Se===pe&&(Se=0),$[ee]=fe(V[ee],V[ye],V[Se]);let le=[],ce,Xe=$.concat();for(let ee=0,pe=O;ee<pe;ee++){let ye=F[ee];ce=[];for(let Se=0,Te=ye.length,Pe=Te-1,We=Se+1;Se<Te;Se++,Pe++,We++)Pe===Te&&(Pe=0),We===Te&&(We=0),ce[Se]=fe(ye[Se],ye[Pe],ye[We]);le.push(ce),Xe=Xe.concat(ce)}let De;if(m===0)De=Ji.triangulateShape(V,F);else{let ee=[],pe=[];for(let ye=0;ye<m;ye++){let Se=ye/m,Te=f*Math.cos(Se*Math.PI/2),Pe=g*Math.sin(Se*Math.PI/2)+y;for(let We=0,Qe=V.length;We<Qe;We++){let ot=K(V[We],$[We],Pe);Ue(ot.x,ot.y,-Te),Se===0&&ee.push(ot)}for(let We=0,Qe=O;We<Qe;We++){let ot=F[We];ce=le[We];let N=[];for(let Ut=0,yt=ot.length;Ut<yt;Ut++){let P=K(ot[Ut],ce[Ut],Pe);Ue(P.x,P.y,-Te),Se===0&&N.push(P)}Se===0&&pe.push(N)}}De=Ji.triangulateShape(ee,pe)}let ft=De.length,xt=g+y;for(let ee=0;ee<Y;ee++){let pe=u?K(I[ee],Xe[ee],xt):I[ee];x?(C.copy(E.normals[0]).multiplyScalar(pe.x),S.copy(E.binormals[0]).multiplyScalar(pe.y),v.copy(_[0]).add(C).add(S),Ue(v.x,v.y,v.z)):Ue(pe.x,pe.y,0)}for(let ee=1;ee<=h;ee++)for(let pe=0;pe<Y;pe++){let ye=u?K(I[pe],Xe[pe],xt):I[pe];x?(C.copy(E.normals[ee]).multiplyScalar(ye.x),S.copy(E.binormals[ee]).multiplyScalar(ye.y),v.copy(_[ee]).add(C).add(S),Ue(v.x,v.y,v.z)):Ue(ye.x,ye.y,d/h*ee)}for(let ee=m-1;ee>=0;ee--){let pe=ee/m,ye=f*Math.cos(pe*Math.PI/2),Se=g*Math.sin(pe*Math.PI/2)+y;for(let Te=0,Pe=V.length;Te<Pe;Te++){let We=K(V[Te],$[Te],Se);Ue(We.x,We.y,d+ye)}for(let Te=0,Pe=F.length;Te<Pe;Te++){let We=F[Te];ce=le[Te];for(let Qe=0,ot=We.length;Qe<ot;Qe++){let N=K(We[Qe],ce[Qe],Se);x?Ue(N.x,N.y+_[h-1].y,_[h-1].x+ye):Ue(N.x,N.y,d+ye)}}}_t(),ne();function _t(){let ee=s.length/3;if(u){let pe=0,ye=Y*pe;for(let Se=0;Se<ft;Se++){let Te=De[Se];ct(Te[2]+ye,Te[1]+ye,Te[0]+ye)}pe=h+m*2,ye=Y*pe;for(let Se=0;Se<ft;Se++){let Te=De[Se];ct(Te[0]+ye,Te[1]+ye,Te[2]+ye)}}else{for(let pe=0;pe<ft;pe++){let ye=De[pe];ct(ye[2],ye[1],ye[0])}for(let pe=0;pe<ft;pe++){let ye=De[pe];ct(ye[0]+Y*h,ye[1]+Y*h,ye[2]+Y*h)}}n.addGroup(ee,s.length/3-ee,0)}function ne(){let ee=s.length/3,pe=0;oe(V,pe),pe+=V.length;for(let ye=0,Se=F.length;ye<Se;ye++){let Te=F[ye];oe(Te,pe),pe+=Te.length}n.addGroup(ee,s.length/3-ee,1)}function oe(ee,pe){let ye=ee.length;for(;--ye>=0;){let Se=ye,Te=ye-1;Te<0&&(Te=ee.length-1);for(let Pe=0,We=h+m*2;Pe<We;Pe++){let Qe=Y*Pe,ot=Y*(Pe+1),N=pe+Se+Qe,Ut=pe+Te+Qe,yt=pe+Te+ot,P=pe+Se+ot;Ee(N,Ut,yt,P)}}}function Ue(ee,pe,ye){c.push(ee),c.push(pe),c.push(ye)}function ct(ee,pe,ye){Ce(ee),Ce(pe),Ce(ye);let Se=s.length/3,Te=b.generateTopUV(n,s,Se-3,Se-2,Se-1);ut(Te[0]),ut(Te[1]),ut(Te[2])}function Ee(ee,pe,ye,Se){Ce(ee),Ce(pe),Ce(Se),Ce(pe),Ce(ye),Ce(Se);let Te=s.length/3,Pe=b.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);ut(Pe[0]),ut(Pe[1]),ut(Pe[3]),ut(Pe[1]),ut(Pe[2]),ut(Pe[3])}function Ce(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function ut(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ob(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jl[s.type]().fromJSON(s)),new i(n,e.options)}},Ub={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,c),new he(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new he(a,1-c),new he(l,1-d),new he(u,1-g),new he(y,1-p)]:[new he(o,1-c),new he(h,1-d),new he(f,1-g),new he(m,1-p)]}};function Ob(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hr=class i extends Jo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ha=class i extends Jo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Bn=class i extends Ye{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*u-a;for(let _=0;_<l;_++){let x=_*d-r;g.push(x,-b,0),y.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let _=b+l*p,x=b+l*(p+1),E=b+1+l*(p+1),S=b+1+l*p;f.push(_,x,S),f.push(x,E,S)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},rc=class i extends Ye{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,f=new R,g=new he;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let b=p+m,_=b,x=b+n+1,E=b+n+2,S=b+1;o.push(_,x,S),o.push(x,E,S)}}this.setIndex(o),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ac=class i extends Ye{constructor(e=new zi([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(r,3)),this.setAttribute("uv",new mt(a,2));function l(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Ji.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Ji.isClockWise(b)===!0&&(g[m]=b.reverse())}let y=Ji.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){let b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=y.length;m<p;m++){let b=y[m],_=b[0]+d,x=b[1]+d,E=b[2]+d;n.push(_,x,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Bb(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Bb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var It=class i extends Ye{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new R,u=new R,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],_=p/n,x=a+_*o,E=e*Math.cos(x),S=Math.sqrt(e*e-E*E),C=0;p===0&&a===0?C=.5/t:p===n&&c===Math.PI&&(C=-.5/t);for(let v=0;v<=t;v++){let A=v/t,I=s+A*r;d.x=-S*Math.cos(I),d.y=E,d.z=S*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(A+C,1-_),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let _=h[p][b+1],x=h[p][b],E=h[p+1][b],S=h[p+1][b+1];(p!==0||a>0)&&f.push(_,x,S),(p!==n-1||c<Math.PI)&&f.push(x,E,S)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rs=class i extends Ye{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new R,f=new R,g=new R;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,_=(s+1)*(y-1)+m,x=(s+1)*y+m;c.push(p,b,x),c.push(b,_,x)}this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var kr=class i extends Ye{constructor(e=new ec(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new he,h=new R,d=[],u=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function y(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),b(),p()}function m(_){h=e.getPointAt(_/t,h);let x=a.normals[_],E=a.binormals[_];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,v=Math.sin(C),A=-Math.cos(C);c.x=A*x.x+v*E.x,c.y=A*x.y+v*E.y,c.z=A*x.z+v*E.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let E=(s+1)*(_-1)+(x-1),S=(s+1)*_+(x-1),C=(s+1)*_+x,v=(s+1)*(_-1)+x;g.push(E,S,v),g.push(S,C,v)}}function b(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)l.x=_/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},zr=class extends Ye{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new R,r=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let d=c[l],u=d.start,f=d.count;for(let g=u,y=u+f;g<y;g+=3)for(let m=0;m<3;m++){let p=o.getX(g+m),b=o.getX(g+(m+1)%3);s.fromBufferAttribute(a,p),r.fromBufferAttribute(a,b),t0(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,d=3*o+(l+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),t0(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new mt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function t0(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}function jr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(n0(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(n0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jn(i){let e={};for(let t=0;t<i.length;t++){let n=jr(i[t]);for(let s in n)e[s]=n[s]}return e}function n0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Us={clone:jr,merge:jn},kb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kb,this.fragmentShader=zb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=Hb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new St().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ka=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tt=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ai=class extends tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oc=class extends Wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=hh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$l=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var za=class extends Qt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Gb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function i0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Vb(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eh=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fd,endingEnd:fd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pd:r=e,o=2*t-n;break;case md:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pd:a=e,c=2*n-t;break;case md:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,_=(-1-f)*m+(1.5+f)*y+.5*g,x=f*m-f*y;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+b*a[l+E]+_*a[c+E]+x*a[d+E];return r}},th=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},nh=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ih=class extends is{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[l+g],m=a[c+g],p=f*u+g*2,b=d[p],_=d[p+1],x=e*u+g*2,E=h[x],S=h[x+1],C=qb(n,t,b,E,s);r[g]=nm(C,y,_,S,m)}return r}};function nm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qb(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=nm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Wb(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Dl(e.settings)&&(n.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ih(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case Pr:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break;case dd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Pr;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return dd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Dl(this.settings)&&(s0(this.settings.inTangents,e),s0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){pt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){pt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Rg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){pt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function s0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Pr;var Cs=class extends oi{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Cr;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};cc.prototype.ValueTypeName="color";var Ps=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Ps.prototype.ValueTypeName="number";var sh=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Is=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends oi{constructor(e,t,n){super(e,t,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Cr;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};tr.prototype.ValueTypeName="vector";var lc=class{constructor(e="",t=-1,n=[],s=U0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(jb(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(oi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Gb(c);c=i0(c,1,h),l=i0(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ps(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ps;case"vector":case"vector2":case"vector3":case"vector4":return tr;case"color":return cc;case"quaternion":return Is;case"bool":case"boolean":return Cs;case"string":return Ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function jb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xb(i.type);if(i.times===void 0){let n=[],s=[];Vb(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Dl(i.settings)&&(t.settings={inTangents:Ys(i.settings.inTangents,Float32Array),outTangents:Ys(i.settings.outTangents,Float32Array)}),t}var Zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(r0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!r0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function r0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var rh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},im=new rh,ss=class{constructor(e){this.manager=e!==void 0?e:im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss={},yd=class extends Error{constructor(e,t){super(e),this.response=t}},Ga=class extends ss{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ss[e]!==void 0){Ss[e].push({onLoad:t,onProgress:n,onError:s});return}Ss[e]=[],Ss[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&at("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ss[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,y=0,m=new ReadableStream({start(p){b();function b(){d.read().then(({done:_,value:x})=>{if(_)p.close();else{y+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let S=0,C=h.length;S<C;S++){let v=h[S];v.onProgress&&v.onProgress(E)}p.enqueue(x),b()}},_=>{p.error(_)})}}});return new Response(m)}else throw new yd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Zi.add(`file:${e}`,l);let h=Ss[e];delete Ss[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ss[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ss[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var va=new WeakMap,ah=class extends ss{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=va.get(a);d===void 0&&(d=[],va.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ra("img");function c(){h(),t&&t(this);let d=va.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}va.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Zi.remove(`image:${e}`);let u=va.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}va.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Ds=class extends ss{constructor(e){super(e)}load(e,t,n,s){let r=new Tn,a=new ah(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},nr=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gr=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ld=new gt,a0=new R,o0=new R,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;a0.setFromMatrixPosition(e.matrixWorld),t.position.copy(a0),o0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(o0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ld,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Aa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cl=new R,Pl=new Nn,Ki=new R,hc=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Pl,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Cl,Pl,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ks=new R,c0=new he,l0=new he,jt=class extends hc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,c0,l0),t.subVectors(l0,c0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vd=class extends Va{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Vr=class extends nr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new vd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Md=class extends Va{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},Xn=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Md}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rs=class extends hc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ed=class extends Va{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$n=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Ed}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},uc=class extends nr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Fs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hd=new WeakMap,dc=class extends ss{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&at("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&at("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{hd.has(a)===!0?(s&&s(hd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Zi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),hd.set(c,l),Zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Zi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ma=-90,Ea=1,oh=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(Ma,Ea,e,t);s.layers=this.layers,this.add(s);let r=new jt(Ma,Ea,e,t);r.layers=this.layers,this.add(r);let a=new jt(Ma,Ea,e,t);a.layers=this.layers,this.add(a);let o=new jt(Ma,Ea,e,t);o.layers=this.layers,this.add(o);let c=new jt(Ma,Ea,e,t);c.layers=this.layers,this.add(c);let l=new jt(Ma,Ea,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ch=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},fc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Kb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Kb(){this._document.hidden===!1&&this.reset()}var qd="\\[\\]\\.:\\/",Yb=new RegExp("["+qd+"]","g"),Xd="[^"+qd+"]",Jb="[^"+qd.replace("\\.","")+"]",Zb=/((?:WC+[\/:])*)/.source.replace("WC",Xd),$b=/(WCOD+)?/.source.replace("WCOD",Jb),Qb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xd),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xd),tx=new RegExp("^"+Zb+$b+Qb+ex+"$"),nx=["material","materials","bones","map"],Sd=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yb,"")}static parseTrackName(e){let t=tx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Sd;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cE=new Float32Array(1);var h0=new gt,as=class{constructor(e,t,n=0,s=1/0){this.ray=new Qs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return h0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(h0),this}intersectObject(e,t=!0,n=[]){return Td(e,this,n,t),n.sort(u0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Td(e[s],this,n,t);return n.sort(u0),n}};function u0(i,e){return i.distance-e.distance}function Td(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Td(r[a],e,t,!0)}}var $d=class $d{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};$d.prototype.isMatrix2=!0;var wd=$d;function jd(i,e,t,n){let s=ix(n);switch(t){case Od:return i*e;case bh:return i*e/s.components*s.byteLength;case xh:return i*e/s.components*s.byteLength;case rr:return i*e*2/s.components*s.byteLength;case _h:return i*e*2/s.components*s.byteLength;case Bd:return i*e*3/s.components*s.byteLength;case _i:return i*e*4/s.components*s.byteLength;case yh:return i*e*4/s.components*s.byteLength;case Mc:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mh:case Sh:return Math.max(i,16)*Math.max(e,8)/4;case vh:case Eh:return Math.max(i,8)*Math.max(e,8)/2;case Th:case wh:case Rh:case Ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ah:case wc:case Ph:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qh:case Xh:case jh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kh:case Yh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ac:case Jh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ix(i){switch(i){case ci:case Dd:return{byteLength:1,components:1};case ja:case Fd:case Hn:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case Wi:case ph:case xi:return{byteLength:4,components:1};case Nd:case Ud:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Tm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rx(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cx=`#define PI 3.141592653589793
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
} // validated`,Px=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ix=`vec3 transformedNormal = objectNormal;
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
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$x=`#ifdef USE_ENVMAP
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i_=`PhysicalMaterial material;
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
#endif`,s_=`uniform sampler2D dfgLUT;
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
}`,r_=`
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g_=`#if defined( USE_POINTS_UV )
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
#endif`,b_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,__=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`#ifdef USE_MORPHTARGETS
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
#endif`,E_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C_=`#ifdef USE_NORMALMAP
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
#endif`,P_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q_=`float getShadowMask() {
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
}`,X_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,K_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,J_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oy=`uniform sampler2D t2D;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,fy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,vy=`uniform vec3 diffuse;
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
}`,My=`#define LAMBERT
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
}`,Ey=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,wy=`#define NORMAL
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
}`,Ay=`#define NORMAL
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Fy=`uniform float size;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:ax,alphahash_pars_fragment:ox,alphamap_fragment:cx,alphamap_pars_fragment:lx,alphatest_fragment:hx,alphatest_pars_fragment:ux,aomap_fragment:dx,aomap_pars_fragment:fx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:bx,bsdfs:xx,iridescence_fragment:_x,bumpmap_pars_fragment:yx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Sx,color_fragment:Tx,color_pars_fragment:wx,color_pars_vertex:Ax,color_vertex:Rx,common:Cx,cube_uv_reflection_fragment:Px,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Lx,displacementmap_vertex:Dx,emissivemap_fragment:Fx,emissivemap_pars_fragment:Nx,colorspace_fragment:Ux,colorspace_pars_fragment:Ox,envmap_fragment:Bx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:kx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:$x,envmap_vertex:Gx,fog_vertex:Vx,fog_pars_vertex:Wx,fog_fragment:qx,fog_pars_fragment:Xx,gradientmap_pars_fragment:jx,lightmap_pars_fragment:Kx,lights_lambert_fragment:Yx,lights_lambert_pars_fragment:Jx,lights_pars_begin:Zx,lights_toon_fragment:Qx,lights_toon_pars_fragment:e_,lights_phong_fragment:t_,lights_phong_pars_fragment:n_,lights_physical_fragment:i_,lights_physical_pars_fragment:s_,lights_fragment_begin:r_,lights_fragment_maps:a_,lights_fragment_end:o_,lightprobes_pars_fragment:c_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:h_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:d_,map_fragment:f_,map_pars_fragment:p_,map_particle_fragment:m_,map_particle_pars_fragment:g_,metalnessmap_fragment:b_,metalnessmap_pars_fragment:x_,morphinstance_vertex:__,morphcolor_vertex:y_,morphnormal_vertex:v_,morphtarget_pars_vertex:M_,morphtarget_vertex:E_,normal_fragment_begin:S_,normal_fragment_maps:T_,normal_pars_fragment:w_,normal_pars_vertex:A_,normal_vertex:R_,normalmap_pars_fragment:C_,clearcoat_normal_fragment_begin:P_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:D_,opaque_fragment:F_,packing:N_,premultiplied_alpha_fragment:U_,project_vertex:O_,dithering_fragment:B_,dithering_pars_fragment:H_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:z_,shadowmap_pars_fragment:G_,shadowmap_pars_vertex:V_,shadowmap_vertex:W_,shadowmask_pars_fragment:q_,skinbase_vertex:X_,skinning_pars_vertex:j_,skinning_vertex:K_,skinnormal_vertex:Y_,specularmap_fragment:J_,specularmap_pars_fragment:Z_,tonemapping_fragment:$_,tonemapping_pars_fragment:Q_,transmission_fragment:ey,transmission_pars_fragment:ty,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:ay,background_frag:oy,backgroundCube_vert:cy,backgroundCube_frag:ly,cube_vert:hy,cube_frag:uy,depth_vert:dy,depth_frag:fy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:by,linedashed_vert:xy,linedashed_frag:_y,meshbasic_vert:yy,meshbasic_frag:vy,meshlambert_vert:My,meshlambert_frag:Ey,meshmatcap_vert:Sy,meshmatcap_frag:Ty,meshnormal_vert:wy,meshnormal_frag:Ay,meshphong_vert:Ry,meshphong_frag:Cy,meshphysical_vert:Py,meshphysical_frag:Iy,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Fy,points_frag:Ny,shadow_vert:Uy,shadow_frag:Oy,sprite_vert:By,sprite_frag:Hy},qe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},ls={basic:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:jn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:jn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:jn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:jn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:jn([qe.points,qe.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:jn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:jn([qe.common,qe.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:jn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:jn([qe.sprite,qe.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:jn([qe.common,qe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:jn([qe.lights,qe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};ls.physical={uniforms:jn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var Qh={r:0,b:0,g:0},ky=new gt,wm=new St;wm.set(-1,0,0,0,1,0,0,0,1);function zy(i,e,t,n,s,r){let a=new Ne(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let x=b.backgroundBlurriness>0;_=e.get(_,x)}return _}function g(b){let _=!1,x=f(b);x===null?m(a,o):x&&x.isColor&&(m(x,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,_){let x=f(_);x&&(x.isCubeTexture||x.mapping===vc)?(l===void 0&&(l=new J(new Gt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:jr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wm),l.material.toneMapped=Rt.getTransfer(x.colorSpace)!==zt,(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new J(new Bn(2,2),new rn({name:"BackgroundMaterial",uniforms:jr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(x.colorSpace)!==zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(Qh,Wd(i)),t.buffers.color.setClear(Qh.r,Qh.g,Qh.b,_,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:y,dispose:p}}function Gy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,k,z,O,V){let K=!1,Y=d(F,O,z,k);r!==Y&&(r=Y,l(r.object)),K=f(F,O,z,V),K&&g(F,O,z,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(F,k,z,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,k,z,O){let V=O.wireframe===!0,K=n[k.id];K===void 0&&(K={},n[k.id]=K);let Y=F.isInstancedMesh===!0?F.id:0,fe=K[Y];fe===void 0&&(fe={},K[Y]=fe);let $=fe[z.id];$===void 0&&($={},fe[z.id]=$);let le=$[V];return le===void 0&&(le=u(c()),$[V]=le),le}function u(F){let k=[],z=[],O=[];for(let V=0;V<t;V++)k[V]=0,z[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:O,object:F,attributes:{},index:null}}function f(F,k,z,O){let V=r.attributes,K=k.attributes,Y=0,fe=z.getAttributes();for(let $ in fe)if(fe[$].location>=0){let ce=V[$],Xe=K[$];if(Xe===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(Xe=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(Xe=F.instanceColor)),ce===void 0||ce.attribute!==Xe||Xe&&ce.data!==Xe.data)return!0;Y++}return r.attributesNum!==Y||r.index!==O}function g(F,k,z,O){let V={},K=k.attributes,Y=0,fe=z.getAttributes();for(let $ in fe)if(fe[$].location>=0){let ce=K[$];ce===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(ce=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(ce=F.instanceColor));let Xe={};Xe.attribute=ce,ce&&ce.data&&(Xe.data=ce.data),V[$]=Xe,Y++}r.attributes=V,r.attributesNum=Y,r.index=O}function y(){let F=r.newAttributes;for(let k=0,z=F.length;k<z;k++)F[k]=0}function m(F){p(F,0)}function p(F,k){let z=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;z[F]=1,O[F]===0&&(i.enableVertexAttribArray(F),O[F]=1),V[F]!==k&&(i.vertexAttribDivisor(F,k),V[F]=k)}function b(){let F=r.newAttributes,k=r.enabledAttributes;for(let z=0,O=k.length;z<O;z++)k[z]!==F[z]&&(i.disableVertexAttribArray(z),k[z]=0)}function _(F,k,z,O,V,K,Y){Y===!0?i.vertexAttribIPointer(F,k,z,V,K):i.vertexAttribPointer(F,k,z,O,V,K)}function x(F,k,z,O){y();let V=O.attributes,K=z.getAttributes(),Y=k.defaultAttributeValues;for(let fe in K){let $=K[fe];if($.location>=0){let le=V[fe];if(le===void 0&&(fe==="instanceMatrix"&&F.instanceMatrix&&(le=F.instanceMatrix),fe==="instanceColor"&&F.instanceColor&&(le=F.instanceColor)),le!==void 0){let ce=le.normalized,Xe=le.itemSize,De=e.get(le);if(De===void 0)continue;let ft=De.buffer,xt=De.type,_t=De.bytesPerElement,ne=xt===i.INT||xt===i.UNSIGNED_INT||le.gpuType===ph;if(le.isInterleavedBufferAttribute){let oe=le.data,Ue=oe.stride,ct=le.offset;if(oe.isInstancedInterleavedBuffer){for(let Ee=0;Ee<$.locationSize;Ee++)p($.location+Ee,oe.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ee=0;Ee<$.locationSize;Ee++)m($.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Ee=0;Ee<$.locationSize;Ee++)_($.location+Ee,Xe/$.locationSize,xt,ce,Ue*_t,(ct+Xe/$.locationSize*Ee)*_t,ne)}else{if(le.isInstancedBufferAttribute){for(let oe=0;oe<$.locationSize;oe++)p($.location+oe,le.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let oe=0;oe<$.locationSize;oe++)m($.location+oe);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let oe=0;oe<$.locationSize;oe++)_($.location+oe,Xe/$.locationSize,xt,ce,Xe*_t,Xe/$.locationSize*oe*_t,ne)}}else if(Y!==void 0){let ce=Y[fe];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv($.location,ce);break;case 3:i.vertexAttrib3fv($.location,ce);break;case 4:i.vertexAttrib4fv($.location,ce);break;default:i.vertexAttrib1fv($.location,ce)}}}}b()}function E(){A();for(let F in n){let k=n[F];for(let z in k){let O=k[z];for(let V in O){let K=O[V];for(let Y in K)h(K[Y].object),delete K[Y];delete O[V]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let z in k){let O=k[z];for(let V in O){let K=O[V];for(let Y in K)h(K[Y].object),delete K[Y];delete O[V]}}delete n[F.id]}function C(F){for(let k in n){let z=n[k];for(let O in z){let V=z[O];if(V[F.id]===void 0)continue;let K=V[F.id];for(let Y in K)h(K[Y].object),delete K[Y];delete V[F.id]}}}function v(F){for(let k in n){let z=n[k],O=F.isInstancedMesh===!0?F.id:0,V=z[O];if(V!==void 0){for(let K in V){let Y=V[K];for(let fe in Y)h(Y[fe].object),delete Y[fe];delete V[K]}delete z[O],Object.keys(z).length===0&&delete n[k]}}}function A(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Vy(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==_i&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let v=C===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ci&&C!==xi&&!v&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(at("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,maxSamples:E,samples:S}}function qy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vn,o=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,_=b*4,x=p.clippingState||null;c.value=x,x=h(g,u,_,f);for(let E=0;E!==_;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==y;++_,x+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Za=4,Xy=6,jy=20,Ky=256,Pc=new rs,sm=new Ne,Qd=null,ef=0,tf=0,nf=!1,Yy=new R,Kr=new R,Ci=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Yy}=r;Qd=this._renderer.getRenderTarget(),ef=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Qd,ef,tf),this._renderer.xr.enabled=nf,e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qd=this._renderer.getRenderTarget(),ef=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Hn,format:_i,colorSpace:Zn,depthBuffer:!1},s=rm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Jy(r)),this._blurMaterial=$y(r,e,t),this._ggxMaterial=Zy(r,e,t)}return s}_compileMaterial(e){let t=new J(new Ye,e);this._renderer.compile(t,Pc)}_sceneToCubeUV(e,t,n,s,r){let c=new jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(sm),d.toneMapping=Gi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new J(new Gt,new wt({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(sm),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let E=this._cubeSize;Ja(s,x*E,_>2?E:0,E,E),d.setRenderTarget(s),p&&d.render(y,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ir||e.mapping===qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=om()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=am());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ja(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Pc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=l*1.25,f=d*u,{_lodMax:g}=this,y=this._sizeLods[n],m=3*y*(n>g-Za?n-g+Za:0),p=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Ja(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(o,Pc),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Ja(e,m,p,3*y,2*y),s.setRenderTarget(e),s.render(o,Pc)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Za?s-this._lodMax+Za:0),u=4*(this._cubeSize-h);Ja(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(c,Pc)}};function Jy(i){let e=[],t=[],n=i,s=i-Za+1+Xy;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),c=-o,l=1+o,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,f=3,g=new Float32Array(f*u*d),y=new Float32Array(f*u*d);for(let p=0;p<d;p++){let b=p%3*2/3-1,_=p>2?0:-1,x=[b,_,0,b+2/3,_,0,b+2/3,_+1,0,b,_,0,b+2/3,_+1,0,b,_+1,0];g.set(x,f*u*p);for(let E=0;E<u;E++){let S=h[E*2]*2-1,C=h[E*2+1]*2-1;p===0?Kr.set(1,C,S):p===1?Kr.set(-S,1,-C):p===2?Kr.set(-S,C,1):p===3?Kr.set(-1,C,-S):p===4?Kr.set(-S,-1,C):Kr.set(S,C,-1),Kr.toArray(y,(p*u+E)*f)}}let m=new Ye;m.setAttribute("position",new Tt(g,f)),m.setAttribute("outputDirection",new Tt(y,f)),t.push(new J(m,null)),n>Za&&n--}return{lodMeshes:t,sizeLods:e}}function rm(i,e,t){let n=new wn(i,e,t);return n.texture.mapping=vc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ja(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Zy(i,e,t){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ky,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nu(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function $y(i,e,t){return new rn({name:"SphericalGaussianBlur",defines:{SAMPLES:jy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:nu(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function am(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nu(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function om(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function nu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var tu=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Ri});r.uniforms.tEquirect.value=t;let a=new J(s,r),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=mn),new oh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Qy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===uh||f===dh)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new tu(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,g=f===uh||f===dh,y=f===ir||f===qr;if(g||y){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ci(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return g&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new Ci(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===uh?u.mapping=ir:f===dh&&(u.mapping=qr),u}function c(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ev(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rr("WebGLRenderer: "+n+" extension not supported."),s}}}function tv(i,e,t,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,g=d.attributes.position,y=0;if(g===void 0)return;if(f!==null){let b=f.array;y=f.version;for(let _=0,x=b.length;_<x;_+=3){let E=b[_+0],S=b[_+1],C=b[_+2];u.push(E,S,S,C,C,E)}}else{let b=g.array;y=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){let E=_+0,S=_+1,C=_+2;u.push(E,S,S,C,C,E)}}let m=new(g.count>=65535?Vo:Go)(u,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function nv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sv(i,e,t){let n=new WeakMap,s=new $t;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let A=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let x=o.attributes.position.count*_,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*E*4*d),C=new ko(S,x,E,d);C.type=xi,C.needsUpdate=!0;let v=_*4;for(let I=0;I<d;I++){let F=m[I],k=p[I],z=b[I],O=x*E*4*I;for(let V=0;V<F.count;V++){let K=V*v;f===!0&&(s.fromBufferAttribute(F,V),S[O+K+0]=s.x,S[O+K+1]=s.y,S[O+K+2]=s.z,S[O+K+3]=0),g===!0&&(s.fromBufferAttribute(k,V),S[O+K+4]=s.x,S[O+K+5]=s.y,S[O+K+6]=s.z,S[O+K+7]=0),y===!0&&(s.fromBufferAttribute(z,V),S[O+K+8]=s.x,S[O+K+9]=s.y,S[O+K+10]=s.z,S[O+K+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new he(x,E)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rv(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var av={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[bc]:"CINEON_TONE_MAPPING",[Qn]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[yc]:"NEUTRAL_TONE_MAPPING",[xc]:"CUSTOM_TONE_MAPPING"};function ov(i,e,t,n,s,r){let a=new wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new Ye;l.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new mt([0,2,0,0,2,0],2));let h=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new J(l,h),u=new rs(-1,1,1,-1,0,1),f=null,g=null,y=!1,m,p=null,b=[],_=!1;this.setSize=function(x,E){a.setSize(x,E),o!==null&&o.setSize(x,E),c!==null&&c.setSize(x,E);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(x,E)}},this.setEffects=function(x){b=x,_=b.length>0&&b[0].isRenderPass===!0;let E=a.width,S=a.height;b.length>0&&o===null&&(o=new wn(E,S,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),c=new wn(E,S,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<b.length;C++){let v=b[C];v.setSize&&v.setSize(E,S)}},this.begin=function(x,E){if(y||x.toneMapping===Gi&&b.length===0)return!1;if(p=E,E!==null){let S=E.width,C=E.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return _===!1&&x.setRenderTarget(a),m=x.toneMapping,x.toneMapping=Gi,!0},this.hasRenderPass=function(){return _},this.end=function(x,E){x.toneMapping=m,y=!0;let S=a,C=o;for(let v=0;v<b.length;v++){let A=b[v];A.enabled!==!1&&(A.render(x,C,S,E),A.needsSwap!==!1&&(S=C,C=C===o?c:o))}if(f!==x.outputColorSpace||g!==x.toneMapping){f=x.outputColorSpace,g=x.toneMapping,h.defines={},Rt.getTransfer(f)===zt&&(h.defines.SRGB_TRANSFER="");let v=av[g];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,x.setRenderTarget(p),x.render(d,u),p=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Am=new Tn,af=new er(1,1),Rm=new ko,Cm=new Vl,Pm=new Ko,cm=[],lm=[],hm=new Float32Array(16),um=new Float32Array(9),dm=new Float32Array(4);function Qa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cm[s];if(r===void 0&&(r=new Float32Array(s),cm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function In(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function iu(i,e){let t=lm[e];t===void 0&&(t=new Int32Array(e),lm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2fv(this.addr,e),Ln(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;i.uniform3fv(this.addr,e),Ln(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4fv(this.addr,e),Ln(t,e)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,n))return;dm.set(n),i.uniformMatrix2fv(this.addr,!1,dm),Ln(t,n)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,n))return;um.set(n),i.uniformMatrix3fv(this.addr,!1,um),Ln(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,n))return;hm.set(n),i.uniformMatrix4fv(this.addr,!1,hm),Ln(t,n)}}function mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2iv(this.addr,e),Ln(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3iv(this.addr,e),Ln(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4iv(this.addr,e),Ln(t,e)}}function _v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2uiv(this.addr,e),Ln(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3uiv(this.addr,e),Ln(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4uiv(this.addr,e),Ln(t,e)}}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(af.compareFunction=t.isReversedDepthBuffer()?$h:Zh,r=af):r=Am,t.setTexture2D(e||r,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cm,s)}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Pm,s)}function wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rm,s)}function Av(i){switch(i){case 5126:return cv;case 35664:return lv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return bv;case 35669:case 35673:return xv;case 5125:return _v;case 36294:return yv;case 36295:return vv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return wv}}function Rv(i,e){i.uniform1fv(this.addr,e)}function Cv(i,e){let t=Qa(e,this.size,2);i.uniform2fv(this.addr,t)}function Pv(i,e){let t=Qa(e,this.size,3);i.uniform3fv(this.addr,t)}function Iv(i,e){let t=Qa(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){let t=Qa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dv(i,e){let t=Qa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fv(i,e){let t=Qa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nv(i,e){i.uniform1iv(this.addr,e)}function Uv(i,e){i.uniform2iv(this.addr,e)}function Ov(i,e){i.uniform3iv(this.addr,e)}function Bv(i,e){i.uniform4iv(this.addr,e)}function Hv(i,e){i.uniform1uiv(this.addr,e)}function kv(i,e){i.uniform2uiv(this.addr,e)}function zv(i,e){i.uniform3uiv(this.addr,e)}function Gv(i,e){i.uniform4uiv(this.addr,e)}function Vv(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=af:a=Am;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wv(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cm,r[a])}function qv(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Pm,r[a])}function Xv(i,e,t){let n=this.cache,s=e.length,r=iu(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rm,r[a])}function jv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Fv;case 5124:case 35670:return Nv;case 35667:case 35671:return Uv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return Hv;case 36294:return kv;case 36295:return zv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Xv}}var of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Av(t.type)}},cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jv(t.type)}},lf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},sf=/(\w+)(\])?(\[|\.)?/g;function fm(i,e){i.seq.push(e),i.map[e.id]=e}function Kv(i,e,t){let n=i.name,s=n.length;for(sf.lastIndex=0;;){let r=sf.exec(n),a=sf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){fm(t,l===void 0?new of(o,i,e):new cf(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new lf(o),fm(t,d)),t=d}}}var $a=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Kv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function pm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yv=37297,Jv=0;function Zv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var mm=new St;function $v(i){Rt._getMatrix(mm,Rt.workingColorSpace,i);let e=`mat3( ${mm.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zv(i.getShaderSource(e),o)}else return r}function Qv(i,e){let t=$v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var e1={[mc]:"Linear",[gc]:"Reinhard",[bc]:"Cineon",[Qn]:"ACESFilmic",[_c]:"AgX",[yc]:"Neutral",[xc]:"Custom"};function t1(i,e){let t=e1[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eu=new R;function n1(){Rt.getLuminanceCoefficients(eu);let i=eu.x.toFixed(4),e=eu.y.toFixed(4),t=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lc).join(`
`)}function s1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Lc(i){return i!==""}function bm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(i){return i.replace(a1,c1)}var o1=new Map;function c1(i,e){let t=Ct[e];if(t===void 0){let n=o1.get(e);if(n!==void 0)t=Ct[n],at('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return hf(t)}var l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(i){return i.replace(l1,h1)}function h1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ym(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var u1={[pc]:"SHADOWMAP_TYPE_PCF",[Wa]:"SHADOWMAP_TYPE_VSM"};function d1(i){return u1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f1={[ir]:"ENVMAP_TYPE_CUBE",[qr]:"ENVMAP_TYPE_CUBE",[vc]:"ENVMAP_TYPE_CUBE_UV"};function p1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":f1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var m1={[qr]:"ENVMAP_MODE_REFRACTION"};function g1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b1={[hh]:"ENVMAP_BLENDING_MULTIPLY",[D0]:"ENVMAP_BLENDING_MIX",[F0]:"ENVMAP_BLENDING_ADD"};function x1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":b1[i.combine]||"ENVMAP_BLENDING_NONE"}function _1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function y1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=d1(t),l=p1(t),h=g1(t),d=x1(t),u=_1(t),f=i1(t),g=s1(r),y=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lc).join(`
`),p.length>0&&(p+=`
`)):(m=[ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lc).join(`
`),p=[ym(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Gi?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),n1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lc).join(`
`)),a=hf(a),a=bm(a,t),a=xm(a,t),o=hf(o),o=bm(o,t),o=xm(o,t),a=_m(a),o=_m(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+m+a,x=b+p+o,E=pm(s,s.VERTEX_SHADER,_),S=pm(s,s.FRAGMENT_SHADER,x);s.attachShader(y,E),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(F){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(y)||"",z=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(S)||"",V=k.trim(),K=z.trim(),Y=O.trim(),fe=!0,$=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(fe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,E,S);else{let le=gm(s,E,"vertex"),ce=gm(s,S,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+V+`
`+le+`
`+ce)}else V!==""?at("WebGLProgram: Program Info Log:",V):(K===""||Y==="")&&($=!1);$&&(F.diagnostics={runnable:fe,programLog:V,vertexShader:{log:K,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(E),s.deleteShader(S),v=new $a(s,y),A=r1(s,y)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(y,Yv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=S,this}var v1=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new df(e),t.set(e,n)),n}},df=class{constructor(e){this.id=v1++,this.code=e,this.usedTimes=0}};function M1(i){return i===rr||i===wc||i===Ac}function E1(i,e,t,n,s,r){let a=new Ia,o=new uf,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function y(v,A,I,F,k,z){let O=F.fog,V=k.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,fe=e.get(v.envMap||K,Y),$=fe&&fe.mapping===vc?fe.image.height:null,le=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&at("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Xe=ce!==void 0?ce.length:0,De=0;V.morphAttributes.position!==void 0&&(De=1),V.morphAttributes.normal!==void 0&&(De=2),V.morphAttributes.color!==void 0&&(De=3);let ft,xt,_t,ne;if(le){let Yt=ls[le];ft=Yt.vertexShader,xt=Yt.fragmentShader}else{ft=v.vertexShader,xt=v.fragmentShader;let Yt=o.getVertexShaderStage(v),Lt=o.getFragmentShaderStage(v);o.update(v,Yt,Lt),_t=Yt.id,ne=Lt.id}let oe=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),ct=k.isInstancedMesh===!0,Ee=k.isBatchedMesh===!0,Ce=!!v.map,ut=!!v.matcap,ee=!!fe,pe=!!v.aoMap,ye=!!v.lightMap,Se=!!v.bumpMap&&v.wireframe===!1,Te=!!v.normalMap,Pe=!!v.displacementMap,We=!!v.emissiveMap,Qe=!!v.metalnessMap,ot=!!v.roughnessMap,N=v.anisotropy>0,Ut=v.clearcoat>0,yt=v.dispersion>0,P=v.retroreflectivity>0,M=v.iridescence>0,G=v.sheen>0,q=v.transmission>0,ie=N&&!!v.anisotropyMap,we=Ut&&!!v.clearcoatMap,Ae=Ut&&!!v.clearcoatNormalMap,te=Ut&&!!v.clearcoatRoughnessMap,ue=M&&!!v.iridescenceMap,Fe=M&&!!v.iridescenceThicknessMap,rt=G&&!!v.sheenColorMap,Ge=G&&!!v.sheenRoughnessMap,Oe=!!v.specularMap,nt=!!v.specularColorMap,dt=!!v.specularIntensityMap,Et=q&&!!v.transmissionMap,U=q&&!!v.thicknessMap,Be=!!v.gradientMap,se=!!v.alphaMap,He=v.alphaTest>0,Re=!!v.alphaHash,_e=!!v.extensions,lt=Gi;v.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(lt=i.toneMapping);let $e={shaderID:le,shaderType:v.type,shaderName:v.name,vertexShader:ft,fragmentShader:xt,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Ee,batchingColor:Ee&&k._colorsTexture!==null,instancing:ct,instancingColor:ct&&k.instanceColor!==null,instancingMorph:ct&&k.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:ut,envMap:ee,envMapMode:ee&&fe.mapping,envMapCubeUVHeight:$,aoMap:pe,lightMap:ye,bumpMap:Se,normalMap:Te,displacementMap:Pe,emissiveMap:We,normalMapObjectSpace:Te&&v.normalMapType===B0,normalMapTangentSpace:Te&&v.normalMapType===Cc,packedNormalMap:Te&&v.normalMapType===Cc&&M1(v.normalMap.format),metalnessMap:Qe,roughnessMap:ot,anisotropy:N,anisotropyMap:ie,clearcoat:Ut,clearcoatMap:we,clearcoatNormalMap:Ae,clearcoatRoughnessMap:te,dispersion:yt,retroreflection:P,iridescence:M,iridescenceMap:ue,iridescenceThicknessMap:Fe,sheen:G,sheenColorMap:rt,sheenRoughnessMap:Ge,specularMap:Oe,specularColorMap:nt,specularIntensityMap:dt,transmission:q,transmissionMap:Et,thicknessMap:U,gradientMap:Be,opaque:v.transparent===!1&&v.blending===qa&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:He,alphaHash:Re,combine:v.combine,mapUv:Ce&&g(v.map.channel),aoMapUv:pe&&g(v.aoMap.channel),lightMapUv:ye&&g(v.lightMap.channel),bumpMapUv:Se&&g(v.bumpMap.channel),normalMapUv:Te&&g(v.normalMap.channel),displacementMapUv:Pe&&g(v.displacementMap.channel),emissiveMapUv:We&&g(v.emissiveMap.channel),metalnessMapUv:Qe&&g(v.metalnessMap.channel),roughnessMapUv:ot&&g(v.roughnessMap.channel),anisotropyMapUv:ie&&g(v.anisotropyMap.channel),clearcoatMapUv:we&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&g(v.sheenRoughnessMap.channel),specularMapUv:Oe&&g(v.specularMap.channel),specularColorMapUv:nt&&g(v.specularColorMap.channel),specularIntensityMapUv:dt&&g(v.specularIntensityMap.channel),transmissionMapUv:Et&&g(v.transmissionMap.channel),thicknessMapUv:U&&g(v.thicknessMap.channel),alphaMapUv:se&&g(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Te||N),vertexNormals:!!V.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(Ce||se),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||V.attributes.normal===void 0&&Te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ue,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Xe,morphTextureStride:De,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&Rt.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:We&&v.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Rn,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:_e&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&v.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function m(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)A.push(I),A.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(p(A,v),b(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function p(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function b(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let A=f[v.type],I;if(A){let F=ls[A];I=Us.clone(F.uniforms)}else I=v.uniforms;return I}function x(v,A){let I=h.get(A);return I!==void 0?++I.usedTimes:(I=new y1(i,A,v,s),l.push(I),h.set(A,I)),I}function E(v){if(--v.usedTimes===0){let A=l.indexOf(v);l[A]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function C(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:_,acquireProgram:x,releaseProgram:E,releaseShaderCache:S,programs:l,dispose:C}}function S1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function vm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,m,p){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=m,b.group=p),e++,b}function c(u,f,g,y,m,p,b){b.reversedDepth===!0&&(m=-m);let _=o(u,f,g,y,m,p);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function l(u,f,g,y,m,p){let b=o(u,f,g,y,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||T1),n.length>1&&n.sort(f||vm),s.length>1&&s.sort(f||vm)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function w1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Mm,i.set(n,[a])):s>=r.length?(a=new Mm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function A1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Ne};break;case"SpotLight":t={position:new R,direction:new R,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function R1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var C1=0;function P1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I1(i){let e=new A1,t=R1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new gt,a=new gt;function o(l){let h=0,d=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,b=0,_=0,x=0,E=0,S=0,C=0,v=0,A=0,I=0;l.sort(P1);for(let k=0,z=l.length;k<z;k++){let O=l[k],V=O.color,K=O.intensity,Y=O.distance,fe=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===rr?fe=O.shadow.map.texture:fe=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=V.r*K,d+=V.g*K,u+=V.b*K;else if(O.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(O.sh.coefficients[$],K);I++}else if(O.isSunLight){let $=e.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let le=O.shadow,ce=t.get(O);ce.shadowIntensity=le.intensity,ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[g]=ce,n.sunShadowMap[g]=fe;let Xe=le.getViewportCount();for(let De=0;De<Xe;De++)n.sunShadowMatrix[y+De]=le.getMatrix(De),n.sunShadowCascade[y+De]=le._cascadeData[De];y+=Xe,g++}n.sun[f]=$,f++}else if(O.isDirectionalLight){let $=e.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let le=O.shadow,ce=t.get(O);ce.shadowIntensity=le.intensity,ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize=le.mapSize,n.directionalShadow[m]=ce,n.directionalShadowMap[m]=fe,n.directionalShadowMatrix[m]=O.shadow.matrix,E++}n.directional[m]=$,m++}else if(O.isSpotLight){let $=e.get(O);$.position.setFromMatrixPosition(O.matrixWorld),$.color.copy(V).multiplyScalar(K),$.distance=Y,$.coneCos=Math.cos(O.angle),$.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),$.decay=O.decay,n.spot[b]=$;let le=O.shadow;if(O.map&&(n.spotLightMap[v]=O.map,v++,le.updateMatrices(O),O.castShadow&&A++),n.spotLightMatrix[b]=le.matrix,O.castShadow){let ce=t.get(O);ce.shadowIntensity=le.intensity,ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize=le.mapSize,n.spotShadow[b]=ce,n.spotShadowMap[b]=fe,C++}b++}else if(O.isRectAreaLight){let $=e.get(O);$.color.copy(V).multiplyScalar(K),$.halfWidth.set(O.width*.5,0,0),$.halfHeight.set(0,O.height*.5,0),n.rectArea[_]=$,_++}else if(O.isPointLight){let $=e.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),$.distance=O.distance,$.decay=O.decay,O.castShadow){let le=O.shadow,ce=t.get(O);ce.shadowIntensity=le.intensity,ce.shadowBias=le.bias,ce.shadowNormalBias=le.normalBias,ce.shadowRadius=le.radius,ce.shadowMapSize=le.mapSize,ce.shadowCameraNear=le.camera.near,ce.shadowCameraFar=le.camera.far,n.pointShadow[p]=ce,n.pointShadowMap[p]=fe,n.pointShadowMatrix[p]=O.shadow.matrix,S++}n.point[p]=$,p++}else if(O.isHemisphereLight){let $=e.get(O);$.skyColor.copy(O.color).multiplyScalar(K),$.groundColor.copy(O.groundColor).multiplyScalar(K),n.hemi[x]=$,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==b||F.rectAreaLength!==_||F.hemiLength!==x||F.numSunShadows!==g||F.numDirectionalShadows!==E||F.numPointShadows!==S||F.numSpotShadows!==C||F.numSpotMaps!==v||F.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=_,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=b,F.rectAreaLength=_,F.hemiLength=x,F.numSunShadows=g,F.numDirectionalShadows=E,F.numPointShadows=S,F.numSpotShadows=C,F.numSpotMaps=v,F.numLightProbes=I,n.version=C1++)}function c(l,h){let d=0,u=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let b=0,_=l.length;b<_;b++){let x=l[b];if(x.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),d++}else if(x.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(x.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Em(i){let e=new I1(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function L1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Em(i),e.set(s,[o])):r>=a.length?(o=new Em(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var D1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`,N1=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],U1=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Sm=new gt,Ic=new R,rf=new R;function O1(i,e,t){let n=new Ua,s=new he,r=new he,a=new $t,o=new $l,c=new Ql,l={},h=t.maxTextureSize,d={[os]:An,[An]:os,[Rn]:Rn},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:D1,fragmentShader:F1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new J(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(S,C,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===p0&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pc);let A=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ri),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=p!==this.type;z&&C.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=S.length;O<V;O++){let K=S[O],Y=K.shadow;if(Y===void 0){at("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let fe=Y.getFrameExtents();s.multiply(fe),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,Y.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=$,Y.map===null||z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Wa){if(K.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new wn(s.x,s.y,{format:rr,type:Hn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new er(s.x,s.y,xi),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=Qi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=vn,Y.map.depthTexture.magFilter=vn}else K.isPointLight?(Y.map=new tu(s.x),Y.map.depthTexture=new Xl(s.x,Wi)):(Y.map=new wn(s.x,s.y),Y.map.depthTexture=new er(s.x,s.y,Wi)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=Qi,this.type===pc?(Y.map.depthTexture.compareFunction=$?$h:Zh,Y.map.depthTexture.minFilter=mn,Y.map.depthTexture.magFilter=mn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=vn,Y.map.depthTexture.magFilter=vn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let le=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,v);for(let ce=0;ce<le;ce++){let Xe=Y.getCamera(ce);if(K.isPointLight){let De=Y.camera,ft=Y.matrix,xt=K.distance||De.far;xt!==De.far&&(De.far=xt,De.updateProjectionMatrix()),Ic.setFromMatrixPosition(K.matrixWorld),De.position.copy(Ic),rf.copy(De.position),rf.add(N1[ce]),De.up.copy(U1[ce]),De.lookAt(rf),De.updateMatrixWorld(),ft.makeTranslation(-Ic.x,-Ic.y,-Ic.z),Sm.multiplyMatrices(De.projectionMatrix,De.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Sm,De.coordinateSystem,De.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(Y.map),i.clear());let De=Y.getViewport(ce);a.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),k.viewport(a)}n=Y.getFrustum(ce),x(C,v,Xe,K,this.type)}Y.isPointLightShadow!==!0&&this.type===Wa&&b(Y,v),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,I,F)};function b(S,C){let v=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(s.x,s.y,{format:rr,type:Hn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,v,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,v,f,y,null)}function _(S,C,v,A){let I=null,F=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)I=F;else if(I=v.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let k=I.uuid,z=C.uuid,O=l[k];O===void 0&&(O={},l[k]=O);let V=O[z];V===void 0&&(V=I.clone(),O[z]=V,C.addEventListener("dispose",E)),I=V}if(I.visible=C.visible,I.wireframe=C.wireframe,A===Wa?I.side=C.shadowSide!==null?C.shadowSide:C.side:I.side=C.shadowSide!==null?C.shadowSide:d[C.side],I.alphaMap=C.alphaMap,I.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,I.map=C.map,I.clipShadows=C.clipShadows,I.clippingPlanes=C.clippingPlanes,I.clipIntersection=C.clipIntersection,I.displacementMap=C.displacementMap,I.displacementScale=C.displacementScale,I.displacementBias=C.displacementBias,I.wireframeLinewidth=C.wireframeLinewidth,I.linewidth=C.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=i.properties.get(I);k.light=v}return I}function x(S,C,v,A,I){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Wa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let z=e.update(S),O=S.material;if(Array.isArray(O)){let V=z.groups;for(let K=0,Y=V.length;K<Y;K++){let fe=V[K],$=O[fe.materialIndex];if($&&$.visible){let le=_(S,$,A,I);S.onBeforeShadow(i,S,C,v,z,le,fe),i.renderBufferDirect(v,null,z,le,S,fe),S.onAfterShadow(i,S,C,v,z,le,fe)}}}else if(O.visible){let V=_(S,O,A,I);S.onBeforeShadow(i,S,C,v,z,V,null),i.renderBufferDirect(v,null,z,V,S,null),S.onAfterShadow(i,S,C,v,z,V,null)}}let k=S.children;for(let z=0,O=k.length;z<O;z++)x(k[z],C,v,A,I)}function E(S){S.target.removeEventListener("dispose",E);for(let v in l){let A=l[v],I=S.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function B1(i,e){function t(){let U=!1,Be=new $t,se=null,He=new $t(0,0,0,0);return{setMask:function(Re){se!==Re&&!U&&(i.colorMask(Re,Re,Re,Re),se=Re)},setLocked:function(Re){U=Re},setClear:function(Re,_e,lt,$e,Yt){Yt===!0&&(Re*=$e,_e*=$e,lt*=$e),Be.set(Re,_e,lt,$e),He.equals(Be)===!1&&(i.clearColor(Re,_e,lt,$e),He.copy(Be))},reset:function(){U=!1,se=null,He.set(-1,0,0,0)}}}function n(){let U=!1,Be=!1,se=null,He=null,Re=null;return{setReversed:function(_e){if(Be!==_e){let lt=e.get("EXT_clip_control");_e?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),Be=_e;let $e=Re;Re=null,this.setClear($e)}},getReversed:function(){return Be},setTest:function(_e){_e?oe(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(_e){se!==_e&&!U&&(i.depthMask(_e),se=_e)},setFunc:function(_e){if(Be&&(_e=Y0[_e]),He!==_e){switch(_e){case Fl:i.depthFunc(i.NEVER);break;case Nl:i.depthFunc(i.ALWAYS);break;case Ul:i.depthFunc(i.LESS);break;case wa:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case Hl:i.depthFunc(i.GREATER);break;case kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}He=_e}},setLocked:function(_e){U=_e},setClear:function(_e){Re!==_e&&(Re=_e,Be&&(_e=1-_e),i.clearDepth(_e))},reset:function(){U=!1,se=null,He=null,Re=null,Be=!1}}}function s(){let U=!1,Be=null,se=null,He=null,Re=null,_e=null,lt=null,$e=null,Yt=null;return{setTest:function(Lt){U||(Lt?oe(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Lt){Be!==Lt&&!U&&(i.stencilMask(Lt),Be=Lt)},setFunc:function(Lt,Pn,ti){(se!==Lt||He!==Pn||Re!==ti)&&(i.stencilFunc(Lt,Pn,ti),se=Lt,He=Pn,Re=ti)},setOp:function(Lt,Pn,ti){(_e!==Lt||lt!==Pn||$e!==ti)&&(i.stencilOp(Lt,Pn,ti),_e=Lt,lt=Pn,$e=ti)},setLocked:function(Lt){U=Lt},setClear:function(Lt){Yt!==Lt&&(i.clearStencil(Lt),Yt=Lt)},reset:function(){U=!1,Be=null,se=null,He=null,Re=null,_e=null,lt=null,$e=null,Yt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,_=null,x=null,E=null,S=null,C=null,v=new Ne(0,0,0),A=0,I=!1,F=null,k=null,z=null,O=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,fe=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=fe>=1):$.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=fe>=2);let le=null,ce={},Xe=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),ft=new $t().fromArray(Xe),xt=new $t().fromArray(De);function _t(U,Be,se,He){let Re=new Uint8Array(4),_e=i.createTexture();i.bindTexture(U,_e),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let lt=0;lt<se;lt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Be,0,i.RGBA,1,1,He,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(Be+lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return _e}let ne={};ne[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(wa),Se(!1),Te(Ad),oe(i.CULL_FACE),pe(Ri);function oe(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ue(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ct(U,Be){return u[U]!==Be?(i.bindFramebuffer(U,Be),u[U]=Be,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Be),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Be),!0):!1}function Ee(U,Be){let se=g,He=!1;if(U){se=f.get(Be),se===void 0&&(se=[],f.set(Be,se));let Re=U.textures;if(se.length!==Re.length||se[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,lt=Re.length;_e<lt;_e++)se[_e]=i.COLOR_ATTACHMENT0+_e;se.length=Re.length,He=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,He=!0);He&&i.drawBuffers(se)}function Ce(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let ut={[Wr]:i.FUNC_ADD,[g0]:i.FUNC_SUBTRACT,[b0]:i.FUNC_REVERSE_SUBTRACT};ut[x0]=i.MIN,ut[_0]=i.MAX;let ee={[y0]:i.ZERO,[v0]:i.ONE,[M0]:i.SRC_COLOR,[Pd]:i.SRC_ALPHA,[R0]:i.SRC_ALPHA_SATURATE,[w0]:i.DST_COLOR,[S0]:i.DST_ALPHA,[E0]:i.ONE_MINUS_SRC_COLOR,[Id]:i.ONE_MINUS_SRC_ALPHA,[A0]:i.ONE_MINUS_DST_COLOR,[T0]:i.ONE_MINUS_DST_ALPHA,[C0]:i.CONSTANT_COLOR,[P0]:i.ONE_MINUS_CONSTANT_COLOR,[I0]:i.CONSTANT_ALPHA,[L0]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(U,Be,se,He,Re,_e,lt,$e,Yt,Lt){if(U===Ri){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(oe(i.BLEND),m=!0),U!==m0){if(U!==p||Lt!==I){if((b!==Wr||E!==Wr)&&(i.blendEquation(i.FUNC_ADD),b=Wr,E=Wr),Lt)switch(U){case qa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case Rd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",U);break}else switch(U){case qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rd:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cd:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",U);break}_=null,x=null,S=null,C=null,v.set(0,0,0),A=0,p=U,I=Lt}return}Re=Re||Be,_e=_e||se,lt=lt||He,(Be!==b||Re!==E)&&(i.blendEquationSeparate(ut[Be],ut[Re]),b=Be,E=Re),(se!==_||He!==x||_e!==S||lt!==C)&&(i.blendFuncSeparate(ee[se],ee[He],ee[_e],ee[lt]),_=se,x=He,S=_e,C=lt),($e.equals(v)===!1||Yt!==A)&&(i.blendColor($e.r,$e.g,$e.b,Yt),v.copy($e),A=Yt),p=U,I=!1}function ye(U,Be){U.side===Rn?Ue(i.CULL_FACE):oe(i.CULL_FACE);let se=U.side===An;Be&&(se=!se),Se(se),U.blending===qa&&U.transparent===!1?pe(Ri):pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let He=U.stencilWrite;o.setTest(He),He&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),We(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(U){F!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),F=U)}function Te(U){U!==d0?(oe(i.CULL_FACE),U!==k&&(U===Ad?i.cullFace(i.BACK):U===f0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),k=U}function Pe(U){U!==z&&(Y&&i.lineWidth(U),z=U)}function We(U,Be,se){U?(oe(i.POLYGON_OFFSET_FILL),(O!==Be||V!==se)&&(O=Be,V=se,a.getReversed()&&(Be=-Be),i.polygonOffset(Be,se))):Ue(i.POLYGON_OFFSET_FILL)}function Qe(U){U?oe(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function ot(U){U===void 0&&(U=i.TEXTURE0+K-1),le!==U&&(i.activeTexture(U),le=U)}function N(U,Be,se){se===void 0&&(le===null?se=i.TEXTURE0+K-1:se=le);let He=ce[se];He===void 0&&(He={type:void 0,texture:void 0},ce[se]=He),(He.type!==U||He.texture!==Be)&&(le!==se&&(i.activeTexture(se),le=se),i.bindTexture(U,Be||ne[U]),He.type=U,He.texture=Be)}function Ut(){let U=ce[le];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function M(){try{i.texSubImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function G(){try{i.texSubImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function we(){try{i.texStorage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function Ae(){try{i.texStorage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function te(){try{i.texImage2D(...arguments)}catch(U){pt("WebGLState:",U)}}function ue(){try{i.texImage3D(...arguments)}catch(U){pt("WebGLState:",U)}}function Fe(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function rt(U,Be){d[U]!==Be&&(i.pixelStorei(U,Be),d[U]=Be)}function Ge(U){ft.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ft.copy(U))}function Oe(U){xt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),xt.copy(U))}function nt(U,Be){let se=l.get(Be);se===void 0&&(se=new WeakMap,l.set(Be,se));let He=se.get(U);He===void 0&&(He=i.getUniformBlockIndex(Be,U.name),se.set(U,He))}function dt(U,Be){let He=l.get(Be).get(U);c.get(Be)!==He&&(i.uniformBlockBinding(Be,He,U.__bindingPointIndex),c.set(Be,He))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},le=null,ce={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,_=null,x=null,E=null,S=null,C=null,v=new Ne(0,0,0),A=0,I=!1,F=null,k=null,z=null,O=null,V=null,ft.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ue,bindFramebuffer:ct,drawBuffers:Ee,useProgram:Ce,setBlending:pe,setMaterial:ye,setFlipSided:Se,setCullFace:Te,setLineWidth:Pe,setPolygonOffset:We,setScissorTest:Qe,activeTexture:ot,bindTexture:N,unbindTexture:Ut,compressedTexImage2D:yt,compressedTexImage3D:P,texImage2D:te,texImage3D:ue,pixelStorei:rt,getParameter:Fe,updateUBOMapping:nt,uniformBlockBinding:dt,texStorage2D:we,texStorage3D:Ae,texSubImage2D:M,texSubImage3D:G,compressedTexSubImage2D:q,compressedTexSubImage3D:ie,scissor:Ge,viewport:Oe,reset:Et}}function H1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,M){return g?new OffscreenCanvas(P,M):Ra("canvas")}function m(P,M,G){let q=1,ie=yt(P);if((ie.width>G||ie.height>G)&&(q=G/Math.max(ie.width,ie.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let we=Math.floor(q*ie.width),Ae=Math.floor(q*ie.height);u===void 0&&(u=y(we,Ae));let te=M?y(we,Ae):u;return te.width=we,te.height=Ae,te.getContext("2d").drawImage(P,0,0,we,Ae),at("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+we+"x"+Ae+")."),te}else return"data"in P&&at("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function p(P){return P.generateMipmaps}function b(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,M,G,q,ie,we=!1){if(P!==null){if(i[P]!==void 0)return i[P];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ae;q&&(Ae=e.get("EXT_texture_norm16"),Ae||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=M;if(M===i.RED&&(G===i.FLOAT&&(te=i.R32F),G===i.HALF_FLOAT&&(te=i.R16F),G===i.UNSIGNED_BYTE&&(te=i.R8),G===i.UNSIGNED_SHORT&&Ae&&(te=Ae.R16_EXT),G===i.SHORT&&Ae&&(te=Ae.R16_SNORM_EXT)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.R8UI),G===i.UNSIGNED_SHORT&&(te=i.R16UI),G===i.UNSIGNED_INT&&(te=i.R32UI),G===i.BYTE&&(te=i.R8I),G===i.SHORT&&(te=i.R16I),G===i.INT&&(te=i.R32I)),M===i.RG&&(G===i.FLOAT&&(te=i.RG32F),G===i.HALF_FLOAT&&(te=i.RG16F),G===i.UNSIGNED_BYTE&&(te=i.RG8),G===i.UNSIGNED_SHORT&&Ae&&(te=Ae.RG16_EXT),G===i.SHORT&&Ae&&(te=Ae.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RG8UI),G===i.UNSIGNED_SHORT&&(te=i.RG16UI),G===i.UNSIGNED_INT&&(te=i.RG32UI),G===i.BYTE&&(te=i.RG8I),G===i.SHORT&&(te=i.RG16I),G===i.INT&&(te=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RGB8UI),G===i.UNSIGNED_SHORT&&(te=i.RGB16UI),G===i.UNSIGNED_INT&&(te=i.RGB32UI),G===i.BYTE&&(te=i.RGB8I),G===i.SHORT&&(te=i.RGB16I),G===i.INT&&(te=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),G===i.UNSIGNED_INT&&(te=i.RGBA32UI),G===i.BYTE&&(te=i.RGBA8I),G===i.SHORT&&(te=i.RGBA16I),G===i.INT&&(te=i.RGBA32I)),M===i.RGB&&(G===i.UNSIGNED_SHORT&&Ae&&(te=Ae.RGB16_EXT),G===i.SHORT&&Ae&&(te=Ae.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),M===i.RGBA){let ue=we?Bo:Rt.getTransfer(ie);G===i.FLOAT&&(te=i.RGBA32F),G===i.HALF_FLOAT&&(te=i.RGBA16F),G===i.UNSIGNED_BYTE&&(te=ue===zt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Ae&&(te=Ae.RGBA16_EXT),G===i.SHORT&&Ae&&(te=Ae.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function E(P,M){let G;return P?M===null||M===Wi||M===Ka?G=i.DEPTH24_STENCIL8:M===xi?G=i.DEPTH32F_STENCIL8:M===ja&&(G=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Wi||M===Ka?G=i.DEPTH_COMPONENT24:M===xi?G=i.DEPTH_COMPONENT32F:M===ja&&(G=i.DEPTH_COMPONENT16),G}function S(P,M){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function C(P){let M=P.target;M.removeEventListener("dispose",C),A(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function v(P){let M=P.target;M.removeEventListener("dispose",v),F(M)}function A(P){let M=n.get(P);if(M.__webglInit===void 0)return;let G=P.source,q=f.get(G);if(q){let ie=q[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&I(P),Object.keys(q).length===0&&f.delete(G)}n.remove(P)}function I(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let G=P.source,q=f.get(G);delete q[M.__cacheKey],a.memory.textures--}function F(P){let M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let ie=0;ie<M.__webglFramebuffer[q].length;ie++)i.deleteFramebuffer(M.__webglFramebuffer[q][ie]);else i.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)i.deleteFramebuffer(M.__webglFramebuffer[q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=P.textures;for(let q=0,ie=G.length;q<ie;q++){let we=n.get(G[q]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(G[q])}n.remove(P)}let k=0;function z(){k=0}function O(){return k}function V(P){k=P}function K(){let P=k;return P>=s.maxTextures&&at("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function Y(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function fe(P,M){let G=n.get(P);if(P.isVideoTexture&&N(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let q=P.image;if(q===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(G,P,M);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function $(P,M){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Ue(G,P,M);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function le(P,M){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Ue(G,P,M);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function ce(P,M){let G=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&G.__version!==P.version){ct(G,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}let Xe={[$i]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Js]:i.MIRRORED_REPEAT},De={[vn]:i.NEAREST,[fh]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},ft={[k0]:i.NEVER,[q0]:i.ALWAYS,[z0]:i.LESS,[Zh]:i.LEQUAL,[G0]:i.EQUAL,[$h]:i.GEQUAL,[V0]:i.GREATER,[W0]:i.NOTEQUAL};function xt(P,M){if(M.type===xi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===mn||M.magFilter===Xa||M.magFilter===Xr||M.magFilter===Vi||M.minFilter===mn||M.minFilter===Xa||M.minFilter===Xr||M.minFilter===Vi)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Xe[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Xe[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Xe[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,De[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,De[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===vn||M.minFilter!==Xr&&M.minFilter!==Vi||M.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _t(P,M){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",C));let q=M.source,ie=f.get(q);ie===void 0&&(ie={},f.set(q,ie));let we=Y(M);if(we!==P.__cacheKey){ie[we]===void 0&&(ie[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ie[we].usedTimes++;let Ae=ie[P.__cacheKey];Ae!==void 0&&(ie[P.__cacheKey].usedTimes--,Ae.usedTimes===0&&I(M)),P.__cacheKey=we,P.__webglTexture=ie[we].texture}return G}function ne(P,M,G){return Math.floor(Math.floor(P/G)/M)}function oe(P,M,G,q){let we=P.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,G,q,M.data);else{we.sort((rt,Ge)=>rt.start-Ge.start);let Ae=0;for(let rt=1;rt<we.length;rt++){let Ge=we[Ae],Oe=we[rt],nt=Ge.start+Ge.count,dt=ne(Oe.start,M.width,4),Et=ne(Ge.start,M.width,4);Oe.start<=nt+1&&dt===Et&&ne(Oe.start+Oe.count-1,M.width,4)===dt?Ge.count=Math.max(Ge.count,Oe.start+Oe.count-Ge.start):(++Ae,we[Ae]=Oe)}we.length=Ae+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let rt=0,Ge=we.length;rt<Ge;rt++){let Oe=we[rt],nt=Math.floor(Oe.start/4),dt=Math.ceil(Oe.count/4),Et=nt%M.width,U=Math.floor(nt/M.width),Be=dt,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),t.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Et,U,Be,se,G,q,M.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function Ue(P,M,G){let q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=i.TEXTURE_3D);let ie=_t(P,M),we=M.source;t.bindTexture(q,P.__webglTexture,i.TEXTURE0+G);let Ae=n.get(we);if(we.version!==Ae.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let se=Rt.getPrimaries(Rt.workingColorSpace),He=M.colorSpace===Ns?null:Rt.getPrimaries(M.colorSpace),Re=M.colorSpace===Ns||se===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ue=m(M.image,!1,s.maxTextureSize);ue=Ut(M,ue);let Fe=r.convert(M.format,M.colorSpace),rt=r.convert(M.type),Ge=x(M.internalFormat,Fe,rt,M.normalized,M.colorSpace,M.isVideoTexture);xt(q,M);let Oe,nt=M.mipmaps,dt=M.isVideoTexture!==!0,Et=Ae.__version===void 0||ie===!0,U=we.dataReady,Be=S(M,ue);if(M.isDepthTexture)Ge=E(M.format===sr,M.type),Et&&(dt?t.texStorage2D(i.TEXTURE_2D,1,Ge,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Ge,ue.width,ue.height,0,Fe,rt,null));else if(M.isDataTexture)if(nt.length>0){dt&&Et&&t.texStorage2D(i.TEXTURE_2D,Be,Ge,nt[0].width,nt[0].height);for(let se=0,He=nt.length;se<He;se++)Oe=nt[se],dt?U&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,Fe,rt,Oe.data):t.texImage2D(i.TEXTURE_2D,se,Ge,Oe.width,Oe.height,0,Fe,rt,Oe.data);M.generateMipmaps=!1}else dt?(Et&&t.texStorage2D(i.TEXTURE_2D,Be,Ge,ue.width,ue.height),U&&oe(M,ue,Fe,rt)):t.texImage2D(i.TEXTURE_2D,0,Ge,ue.width,ue.height,0,Fe,rt,ue.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){dt&&Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,Ge,nt[0].width,nt[0].height,ue.depth);for(let se=0,He=nt.length;se<He;se++)if(Oe=nt[se],M.format!==_i)if(Fe!==null)if(dt){if(U)if(M.layerUpdates.size>0){let Re=jd(Oe.width,Oe.height,M.format,M.type);for(let _e of M.layerUpdates){let lt=Oe.data.subarray(_e*Re/Oe.data.BYTES_PER_ELEMENT,(_e+1)*Re/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,_e,Oe.width,Oe.height,1,Fe,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Oe.width,Oe.height,ue.depth,Fe,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ge,Oe.width,Oe.height,ue.depth,0,Oe.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Oe.width,Oe.height,ue.depth,Fe,rt,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ge,Oe.width,Oe.height,ue.depth,0,Fe,rt,Oe.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{dt&&Et&&t.texStorage2D(i.TEXTURE_2D,Be,Ge,nt[0].width,nt[0].height);for(let se=0,He=nt.length;se<He;se++)Oe=nt[se],M.format!==_i?Fe!==null?dt?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,Fe,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ge,Oe.width,Oe.height,0,Oe.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?U&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,Fe,rt,Oe.data):t.texImage2D(i.TEXTURE_2D,se,Ge,Oe.width,Oe.height,0,Fe,rt,Oe.data)}else if(M.isDataArrayTexture)if(dt){if(Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,Ge,ue.width,ue.height,ue.depth),U)if(M.layerUpdates.size>0){let se=jd(ue.width,ue.height,M.format,M.type);for(let He of M.layerUpdates){let Re=ue.data.subarray(He*se/ue.data.BYTES_PER_ELEMENT,(He+1)*se/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ue.width,ue.height,1,Fe,rt,Re)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Fe,rt,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,ue.width,ue.height,ue.depth,0,Fe,rt,ue.data);else if(M.isData3DTexture)dt?(Et&&t.texStorage3D(i.TEXTURE_3D,Be,Ge,ue.width,ue.height,ue.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Fe,rt,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,ue.width,ue.height,ue.depth,0,Fe,rt,ue.data);else if(M.isFramebufferTexture){if(Et)if(dt)t.texStorage2D(i.TEXTURE_2D,Be,Ge,ue.width,ue.height);else{let se=ue.width,He=ue.height;for(let Re=0;Re<Be;Re++)t.texImage2D(i.TEXTURE_2D,Re,Ge,se,He,0,Fe,rt,null),se>>=1,He>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),ue.parentNode!==se){se.appendChild(ue),d.add(M),se.onpaint=He=>{let Re=He.changedElements;for(let _e of d)Re.includes(_e.image)&&(_e.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ue);else{let Re=i.RGBA,_e=i.RGBA,lt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Re,_e,lt,ue)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(dt&&Et){let se=yt(nt[0]);t.texStorage2D(i.TEXTURE_2D,Be,Ge,se.width,se.height)}for(let se=0,He=nt.length;se<He;se++)Oe=nt[se],dt?U&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Fe,rt,Oe):t.texImage2D(i.TEXTURE_2D,se,Ge,Fe,rt,Oe);M.generateMipmaps=!1}else if(dt){if(Et){let se=yt(ue);t.texStorage2D(i.TEXTURE_2D,Be,Ge,se.width,se.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,rt,ue)}else t.texImage2D(i.TEXTURE_2D,0,Ge,Fe,rt,ue);p(M)&&b(q),Ae.__version=we.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function ct(P,M,G){if(M.image.length!==6)return;let q=_t(P,M),ie=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let we=n.get(ie);if(ie.version!==we.__version||q===!0){t.activeTexture(i.TEXTURE0+G);let Ae=Rt.getPrimaries(Rt.workingColorSpace),te=M.colorSpace===Ns?null:Rt.getPrimaries(M.colorSpace),ue=M.colorSpace===Ns||Ae===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Fe=M.isCompressedTexture||M.image[0].isCompressedTexture,rt=M.image[0]&&M.image[0].isDataTexture,Ge=[];for(let _e=0;_e<6;_e++)!Fe&&!rt?Ge[_e]=m(M.image[_e],!0,s.maxCubemapSize):Ge[_e]=rt?M.image[_e].image:M.image[_e],Ge[_e]=Ut(M,Ge[_e]);let Oe=Ge[0],nt=r.convert(M.format,M.colorSpace),dt=r.convert(M.type),Et=x(M.internalFormat,nt,dt,M.normalized,M.colorSpace),U=M.isVideoTexture!==!0,Be=we.__version===void 0||q===!0,se=ie.dataReady,He=S(M,Oe);xt(i.TEXTURE_CUBE_MAP,M);let Re;if(Fe){U&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,Et,Oe.width,Oe.height);for(let _e=0;_e<6;_e++){Re=Ge[_e].mipmaps;for(let lt=0;lt<Re.length;lt++){let $e=Re[lt];M.format!==_i?nt!==null?U?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,0,0,$e.width,$e.height,nt,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,Et,$e.width,$e.height,0,$e.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,0,0,$e.width,$e.height,nt,dt,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,Et,$e.width,$e.height,0,nt,dt,$e.data)}}}else{if(Re=M.mipmaps,U&&Be){Re.length>0&&He++;let _e=yt(Ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,Et,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(rt){U?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ge[_e].width,Ge[_e].height,nt,dt,Ge[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Et,Ge[_e].width,Ge[_e].height,0,nt,dt,Ge[_e].data);for(let lt=0;lt<Re.length;lt++){let Yt=Re[lt].image[_e].image;U?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,0,0,Yt.width,Yt.height,nt,dt,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,Et,Yt.width,Yt.height,0,nt,dt,Yt.data)}}else{U?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,nt,dt,Ge[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Et,nt,dt,Ge[_e]);for(let lt=0;lt<Re.length;lt++){let $e=Re[lt];U?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,0,0,nt,dt,$e.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,Et,nt,dt,$e.image[_e])}}}p(M)&&b(i.TEXTURE_CUBE_MAP),we.__version=ie.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Ee(P,M,G,q,ie,we){let Ae=r.convert(G.format,G.colorSpace),te=r.convert(G.type),ue=x(G.internalFormat,Ae,te,G.normalized,G.colorSpace),Fe=n.get(M),rt=n.get(G);if(rt.__renderTarget=M,!Fe.__hasExternalTextures){let Ge=Math.max(1,M.width>>we),Oe=Math.max(1,M.height>>we);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,we,ue,Ge,Oe,M.depth,0,Ae,te,null):t.texImage2D(ie,we,ue,Ge,Oe,0,Ae,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ot(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ie,rt.__webglTexture,0,Qe(M)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,ie,rt.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(P,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let q=M.depthTexture,ie=q&&q.isDepthTexture?q.type:null,we=E(M.stencilBuffer,ie),Ae=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(M),we,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(M),we,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,we,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,P)}else{let q=M.textures;for(let ie=0;ie<q.length;ie++){let we=q[ie],Ae=r.convert(we.format,we.colorSpace),te=r.convert(we.type),ue=x(we.internalFormat,Ae,te,we.normalized,we.colorSpace);ot(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(M),ue,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(M),ue,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ue,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(P,M,G){let q=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(M.depthTexture);if(ie.__renderTarget=M,(!ie.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q){if(ie.__webglInit===void 0&&(ie.__webglInit=!0,M.depthTexture.addEventListener("dispose",C)),ie.__webglTexture===void 0){ie.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),xt(i.TEXTURE_CUBE_MAP,M.depthTexture);let Fe=r.convert(M.depthTexture.format),rt=r.convert(M.depthTexture.type),Ge;M.depthTexture.format===Qi?Ge=i.DEPTH_COMPONENT24:M.depthTexture.format===sr&&(Ge=i.DEPTH24_STENCIL8);for(let Oe=0;Oe<6;Oe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ge,M.width,M.height,0,Fe,rt,null)}}else fe(M.depthTexture,0);let we=ie.__webglTexture,Ae=Qe(M),te=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ue=M.depthTexture.format===sr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qi)ot(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,te,we,0,Ae):i.framebufferTexture2D(i.FRAMEBUFFER,ue,te,we,0);else if(M.depthTexture.format===sr)ot(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,te,we,0,Ae):i.framebufferTexture2D(i.FRAMEBUFFER,ue,te,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(P){let M=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let q=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",ie)};q.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=q}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let q=0;q<6;q++)ut(M.__webglFramebuffer[q],P,q);else{let q=P.texture.mipmaps;q&&q.length>0?ut(M.__webglFramebuffer[0],P,0):ut(M.__webglFramebuffer,P,0)}else if(G){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=i.createRenderbuffer(),Ce(M.__webglDepthbuffer[q],P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,we)}}else{let q=P.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ce(M.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,we)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(P,M,G){let q=n.get(P);M!==void 0&&Ee(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ee(P)}function ye(P){let M=P.texture,G=n.get(P),q=n.get(M);P.addEventListener("dispose",v);let ie=P.textures,we=P.isWebGLCubeRenderTarget===!0,Ae=ie.length>1;if(Ae||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=M.version,a.memory.textures++),we){G.__webglFramebuffer=[];for(let te=0;te<6;te++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[te]=[];for(let ue=0;ue<M.mipmaps.length;ue++)G.__webglFramebuffer[te][ue]=i.createFramebuffer()}else G.__webglFramebuffer[te]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let te=0;te<M.mipmaps.length;te++)G.__webglFramebuffer[te]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let te=0,ue=ie.length;te<ue;te++){let Fe=n.get(ie[te]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ot(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){let ue=ie[te];G.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[te]);let Fe=r.convert(ue.format,ue.colorSpace),rt=r.convert(ue.type),Ge=x(ue.internalFormat,Fe,rt,ue.normalized,ue.colorSpace,P.isXRRenderTarget===!0),Oe=Qe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ge,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,G.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),xt(i.TEXTURE_CUBE_MAP,M);for(let te=0;te<6;te++)if(M.mipmaps&&M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)Ee(G.__webglFramebuffer[te][ue],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ue);else Ee(G.__webglFramebuffer[te],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);p(M)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let te=0,ue=ie.length;te<ue;te++){let Fe=ie[te],rt=n.get(Fe),Ge=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ge=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ge,rt.__webglTexture),xt(Ge,Fe),Ee(G.__webglFramebuffer,P,Fe,i.COLOR_ATTACHMENT0+te,Ge,0),p(Fe)&&b(Ge)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,q.__webglTexture),xt(te,M),M.mipmaps&&M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)Ee(G.__webglFramebuffer[ue],P,M,i.COLOR_ATTACHMENT0,te,ue);else Ee(G.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,te,0);p(M)&&b(te),t.unbindTexture()}P.depthBuffer&&ee(P)}function Se(P){let M=P.textures;for(let G=0,q=M.length;G<q;G++){let ie=M[G];if(p(ie)){let we=_(P),Ae=n.get(ie).__webglTexture;t.bindTexture(we,Ae),b(we),t.unbindTexture()}}}let Te=[],Pe=[];function We(P){if(P.samples>0){if(ot(P)===!1){let M=P.textures,G=P.width,q=P.height,ie=i.COLOR_BUFFER_BIT,we=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(P),te=M.length>1;if(te)for(let Fe=0;Fe<M.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let ue=P.texture.mipmaps;ue&&ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Fe=0;Fe<M.length;Fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Fe]);let rt=n.get(M[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,G,q,0,0,G,q,ie,i.NEAREST),c===!0&&(Te.length=0,Pe.length=0,Te.push(i.COLOR_ATTACHMENT0+Fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(Te.push(we),Pe.push(we),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Fe=0;Fe<M.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Fe]);let rt=n.get(M[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Qe(P){return Math.min(s.maxSamples,P.samples)}function ot(P){let M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function N(P){let M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Ut(P,M){let G=P.colorSpace,q=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Zn&&G!==Ns&&(Rt.getTransfer(G)===zt?(q!==_i||ie!==ci)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",G)),M}function yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=z,this.getTextureUnits=O,this.setTextureUnits=V,this.setTexture2D=fe,this.setTexture2DArray=$,this.setTexture3D=le,this.setTextureCube=ce,this.rebindTextures=pe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ot,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function k1(i,e){function t(n,s=Ns){let r,a=Rt.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===mh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ud)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dd)return i.BYTE;if(n===Fd)return i.SHORT;if(n===ja)return i.UNSIGNED_SHORT;if(n===ph)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Od)return i.ALPHA;if(n===Bd)return i.RGB;if(n===_i)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===bh)return i.RED;if(n===xh)return i.RED_INTEGER;if(n===rr)return i.RG;if(n===_h)return i.RG_INTEGER;if(n===yh)return i.RGBA_INTEGER;if(n===Mc||n===Ec||n===Sc||n===Tc)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vh||n===Mh||n===Eh||n===Sh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Th||n===wh||n===Ah||n===Rh||n===Ch||n===wc||n===Ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Th||n===wh)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ah)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rh)return r.COMPRESSED_R11_EAC;if(n===Ch)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wc)return r.COMPRESSED_RG11_EAC;if(n===Ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ih||n===Lh||n===Dh||n===Fh||n===Nh||n===Uh||n===Oh||n===Bh||n===Hh||n===kh||n===zh||n===Gh||n===Vh||n===Wh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ih)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wh)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qh||n===Xh||n===jh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qh)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===Yh||n===Ac||n===Jh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ka?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`,ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:z1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends es{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new ff,p={},b=t.getContextAttributes(),_=null,x=null,E=[],S=[],C=new he,v=null,A=null,I=new jt;I.viewport=new $t;let F=new jt;F.viewport=new $t;let k=[I,F],z=new ch,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let oe=E[ne];return oe===void 0&&(oe=new La,E[ne]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ne){let oe=E[ne];return oe===void 0&&(oe=new La,E[ne]=oe),oe.getGripSpace()},this.getHand=function(ne){let oe=E[ne];return oe===void 0&&(oe=new La,E[ne]=oe),oe.getHandSpace()};function K(ne){let oe=S.indexOf(ne.inputSource);if(oe===-1)return;let Ue=E[oe];Ue!==void 0&&(Ue.update(ne.inputSource,ne.frame,l||a),Ue.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Y(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",fe);for(let ne=0;ne<E.length;ne++){let oe=S[ne];oe!==null&&(S[ne]=null,E[ne].disconnect(oe))}O=null,V=null,m.reset();for(let ne in p)delete p[ne];if(e.setRenderTarget(_),f=null,u=null,d=null,s=null,x=null,_t.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(C.width,C.height,!1),A!==null){let ne=A.camera;ne.fov=A.fov,ne.zoom=A.zoom,ne.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",fe),b.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,ct=null,Ee=null;b.depth&&(Ee=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=b.stencil?sr:Qi,ct=b.stencil?Ka:Wi);let Ce={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new wn(u.textureWidth,u.textureHeight,{format:_i,type:ci,depthTexture:new er(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new wn(f.framebufferWidth,f.framebufferHeight,{format:_i,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function fe(ne){for(let oe=0;oe<ne.removed.length;oe++){let Ue=ne.removed[oe],ct=S.indexOf(Ue);ct>=0&&(S[ct]=null,E[ct].disconnect(Ue))}for(let oe=0;oe<ne.added.length;oe++){let Ue=ne.added[oe],ct=S.indexOf(Ue);if(ct===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=S.length){S.push(Ue),ct=Ce;break}else if(S[Ce]===null){S[Ce]=Ue,ct=Ce;break}if(ct===-1)break}let Ee=E[ct];Ee&&Ee.connect(Ue)}}let $=new R,le=new R;function ce(ne,oe,Ue){$.setFromMatrixPosition(oe.matrixWorld),le.setFromMatrixPosition(Ue.matrixWorld);let ct=$.distanceTo(le),Ee=oe.projectionMatrix.elements,Ce=Ue.projectionMatrix.elements,ut=Ee[14]/(Ee[10]-1),ee=Ee[14]/(Ee[10]+1),pe=(Ee[9]+1)/Ee[5],ye=(Ee[9]-1)/Ee[5],Se=(Ee[8]-1)/Ee[0],Te=(Ce[8]+1)/Ce[0],Pe=ut*Se,We=ut*Te,Qe=ct/(-Se+Te),ot=Qe*-Se;if(oe.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(ot),ne.translateZ(Qe),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Ee[10]===-1)ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let N=ut+Qe,Ut=ee+Qe,yt=Pe-ot,P=We+(ct-ot),M=pe*ee/Ut*N,G=ye*ee/Ut*N;ne.projectionMatrix.makePerspective(yt,P,M,G,N,Ut),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function Xe(ne,oe){oe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(oe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let oe=ne.near,Ue=ne.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(Ue=m.depthFar)),z.near=F.near=I.near=oe,z.far=F.far=I.far=Ue,(O!==z.near||V!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),O=z.near,V=z.far),z.layers.mask=ne.layers.mask|6,I.layers.mask=z.layers.mask&-5,F.layers.mask=z.layers.mask&-3;let ct=ne.parent,Ee=z.cameras;Xe(z,ct);for(let Ce=0;Ce<Ee.length;Ce++)Xe(Ee[Ce],ct);Ee.length===2?ce(z,I,F):z.projectionMatrix.copy(I.projectionMatrix),A===null&&ne.isPerspectiveCamera&&(A={camera:ne,fov:ne.fov,zoom:ne.zoom}),De(ne,z,ct)};function De(ne,oe,Ue){Ue===null?ne.matrix.copy(oe.matrixWorld):(ne.matrix.copy(Ue.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(oe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Ir*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(ne){c=ne,u!==null&&(u.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(ne){return p[ne]};let ft=null;function xt(ne,oe){if(h=oe.getViewerPose(l||a),g=oe,h!==null){let Ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ct=!1;Ue.length!==z.cameras.length&&(z.cameras.length=0,ct=!0);for(let ee=0;ee<Ue.length;ee++){let pe=Ue[ee],ye=null;if(f!==null)ye=f.getViewport(pe);else{let Te=d.getViewSubImage(u,pe);ye=Te.viewport,ee===0&&(e.setRenderTargetTextures(x,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(x))}let Se=k[ee];Se===void 0&&(Se=new jt,Se.layers.enable(ee),Se.viewport=new $t,k[ee]=Se),Se.matrix.fromArray(pe.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(pe.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(ye.x,ye.y,ye.width,ye.height),ee===0&&(z.matrix.copy(Se.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ct===!0&&z.cameras.push(Se)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ee=d.getDepthInformation(Ue[0]);ee&&ee.isValid&&ee.texture&&m.init(ee,s.renderState)}if(Ee&&Ee.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ee=0;ee<Ue.length;ee++){let pe=Ue[ee].camera;if(pe){let ye=p[pe];ye||(ye=new Yo,p[pe]=ye);let Se=d.getCameraImage(pe);ye.sourceTexture=Se}}}}for(let Ue=0;Ue<E.length;Ue++){let ct=S[Ue],Ee=E[Ue];ct!==null&&Ee!==void 0&&Ee.update(ct,oe,l||a)}ft&&ft(ne,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let _t=new Tm;_t.setAnimationLoop(xt),this.setAnimationLoop=function(ne){ft=ne},this.dispose=function(){}}},V1=new gt,Im=new St;Im.set(-1,0,0,0,1,0,0,0,1);function W1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===An&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===An&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Im),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,E){let S=E.program;n.uniformBlockBinding(x,S)}function l(x,E){let S=s[x.id];S===void 0&&(m(x),S=h(x),s[x.id]=S,x.addEventListener("dispose",b));let C=E.program;n.updateUBOMapping(x,C);let v=e.render.frame;r[x.id]!==v&&(u(x),r[x.id]=v)}function h(x){let E=d();x.__bindingPointIndex=E;let S=i.createBuffer(),C=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let E=s[x.id],S=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,A=S.length;v<A;v++){let I=S[v];if(Array.isArray(I))for(let F=0,k=I.length;F<k;F++)f(I[F],v,F,C);else f(I,v,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,E,S,C){if(y(x,E,S,C)===!0){let v=x.__offset,A=x.value;if(Array.isArray(A)){let I=0;for(let F=0;F<A.length;F++){let k=A[F],z=p(k);g(k,x.__data,I),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function g(x,E,S){typeof x=="number"||typeof x=="boolean"?E[0]=x:x.isMatrix3?(E[0]=x.elements[0],E[1]=x.elements[1],E[2]=x.elements[2],E[3]=0,E[4]=x.elements[3],E[5]=x.elements[4],E[6]=x.elements[5],E[7]=0,E[8]=x.elements[6],E[9]=x.elements[7],E[10]=x.elements[8],E[11]=0):ArrayBuffer.isView(x)?E.set(new x.constructor(x.buffer,x.byteOffset,E.length)):x.toArray(E,S)}function y(x,E,S,C){let v=x.value,A=E+"_"+S;if(C[A]===void 0)return typeof v=="number"||typeof v=="boolean"?C[A]=v:ArrayBuffer.isView(v)?C[A]=v.slice():C[A]=v.clone(),!0;{let I=C[A];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return C[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function m(x){let E=x.uniforms,S=0,C=16;for(let A=0,I=E.length;A<I;A++){let F=Array.isArray(E[A])?E[A]:[E[A]];for(let k=0,z=F.length;k<z;k++){let O=F[k],V=Array.isArray(O.value)?O.value:[O.value];for(let K=0,Y=V.length;K<Y;K++){let fe=V[K],$=p(fe),le=S%C,ce=le%$.boundary,Xe=le+ce;S+=ce,Xe!==0&&C-Xe<$.storage&&(S+=C-Xe),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=$.storage}}}let v=S%C;return v>0&&(S+=C-v),x.__size=S,x.__cache={},this}function p(x){let E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):at("WebGLRenderer: Unsupported uniform value type.",x),E}function b(x){let E=x.target;E.removeEventListener("dispose",b);let S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:_}}var X1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function j1(){return cs===null&&(cs=new Na(X1,16,16,rr,Hn),cs.name="DFG_LUT",cs.minFilter=mn,cs.magFilter=mn,cs.wrapS=Ti,cs.wrapT=Ti,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var li=class{constructor(e={}){let{canvas:t=X0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ci}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,m=new Set([yh,_h,xh]),p=new Set([ci,Wi,ja,Ka,mh,gh]),b=new Uint32Array(4),_=new Int32Array(4),x=new R,E=null,S=null,C=[],v=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,k=null,z=null,O=null,V=null;this._outputColorSpace=Bt;let K=0,Y=0,fe=null,$=-1,le=null,ce=new $t,Xe=new $t,De=null,ft=new Ne(0),xt=0,_t=t.width,ne=t.height,oe=1,Ue=null,ct=null,Ee=new $t(0,0,_t,ne),Ce=new $t(0,0,_t,ne),ut=!1,ee=new Ua,pe=!1,ye=!1,Se=new gt,Te=new R,Pe=new $t,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function ot(){return fe===null?oe:1}let N=n;function Ut(w,B){return t.getContext(w,B)}let yt,P,M,G,q,ie,we,Ae,te,ue,Fe,rt,Ge,Oe,nt,dt,Et,U,Be,se,He,Re,_e;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Yt,!1),t.addEventListener("webglcontextrestored",Lt,!1),t.addEventListener("webglcontextcreationerror",Pn,!1),N===null){let B="webgl2";if(N=Ut(B,w),N===null)throw Ut(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(w){throw t.removeEventListener("webglcontextlost",Yt,!1),t.removeEventListener("webglcontextrestored",Lt,!1),t.removeEventListener("webglcontextcreationerror",Pn,!1),pt("WebGLRenderer: "+w.message),w}function lt(){yt=new ev(N),yt.init(),He=new k1(N,yt),P=new Wy(N,yt,e,He),M=new B1(N,yt),P.reversedDepthBuffer&&u&&M.buffers.depth.setReversed(!0),z=N.createFramebuffer(),O=N.createFramebuffer(),V=N.createFramebuffer(),G=new iv(N),q=new S1,ie=new H1(N,yt,M,q,P,He,G),we=new Qy(I),Ae=new rx(N),Re=new Gy(N,Ae),te=new tv(N,Ae,G,Re),ue=new rv(N,te,Ae,Re,G),U=new sv(N,P,ie),nt=new qy(q),Fe=new E1(I,we,yt,P,Re,nt),rt=new W1(I,q),Ge=new w1,Oe=new L1(yt),Et=new zy(I,we,M,ue,g,c),dt=new O1(I,ue,P),_e=new q1(N,G,P,M),Be=new Vy(N,yt,G),se=new nv(N,yt,G),G.programs=Fe.programs,I.capabilities=P,I.extensions=yt,I.properties=q,I.renderLists=Ge,I.shadowMap=dt,I.state=M,I.info=G}y!==ci&&(A=new ov(y,t.width,t.height,o,s,r));let $e=new pf(I,N);this.xr=$e,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(w){w!==void 0&&(oe=w,this.setSize(_t,ne,!1))},this.getSize=function(w){return w.set(_t,ne)},this.setSize=function(w,B,Z=!0){if($e.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=w,ne=B,t.width=Math.floor(w*oe),t.height=Math.floor(B*oe),Z===!0&&(t.style.width=w+"px",t.style.height=B+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(_t*oe,ne*oe).floor()},this.setDrawingBufferSize=function(w,B,Z){_t=w,ne=B,oe=Z,t.width=Math.floor(w*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(y===ci){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ce)},this.getViewport=function(w){return w.copy(Ee)},this.setViewport=function(w,B,Z,X){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,B,Z,X),M.viewport(ce.copy(Ee).multiplyScalar(oe).round())},this.getScissor=function(w){return w.copy(Ce)},this.setScissor=function(w,B,Z,X){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,B,Z,X),M.scissor(Xe.copy(Ce).multiplyScalar(oe).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(w){M.setScissorTest(ut=w)},this.setOpaqueSort=function(w){Ue=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,Z=!0){let X=0;if(w){let j=!1;if(fe!==null){let ke=fe.texture.format;j=m.has(ke)}if(j){let ke=fe.texture.type,je=p.has(ke),Ve=Et.getClearColor(),Ke=Et.getClearAlpha(),Je=Ve.r,vt=Ve.g,At=Ve.b;je?(b[0]=Je,b[1]=vt,b[2]=At,b[3]=Ke,N.clearBufferuiv(N.COLOR,0,b)):(_[0]=Je,_[1]=vt,_[2]=At,_[3]=Ke,N.clearBufferiv(N.COLOR,0,_))}else X|=N.COLOR_BUFFER_BIT}B&&(X|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Yt,!1),t.removeEventListener("webglcontextrestored",Lt,!1),t.removeEventListener("webglcontextcreationerror",Pn,!1),Et.dispose(),Ge.dispose(),Oe.dispose(),q.dispose(),we.dispose(),ue.dispose(),Re.dispose(),_e.dispose(),Fe.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",bn),$e.removeEventListener("sessionend",ks),ni.stop()};function Yt(w){w.preventDefault(),Ho("WebGLRenderer: Context Lost."),F=!0}function Lt(){Ho("WebGLRenderer: Context Restored."),F=!1;let w=G.autoReset,B=dt.enabled,Z=dt.autoUpdate,X=dt.needsUpdate,j=dt.type;lt(),G.autoReset=w,dt.enabled=B,dt.autoUpdate=Z,dt.needsUpdate=X,dt.type=j}function Pn(w){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ti(w){let B=w.target;B.removeEventListener("dispose",ti),kc(B)}function kc(w){gs(w),q.remove(w)}function gs(w){let B=q.get(w).programs;B!==void 0&&(B.forEach(function(Z){Fe.releaseProgram(Z)}),w.isShaderMaterial&&Fe.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,Z,X,j,ke){B===null&&(B=We);let je=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ve=na(w,B,Z,X,j);M.setMaterial(X,je);let Ke=Z.index,Je=1;if(X.wireframe===!0){if(Ke=te.getWireframeAttribute(Z),Ke===void 0)return;Je=2}let vt=Z.drawRange,At=Z.attributes.position,Ze=vt.start*Je,kt=(vt.start+vt.count)*Je;ke!==null&&(Ze=Math.max(Ze,ke.start*Je),kt=Math.min(kt,(ke.start+ke.count)*Je)),Ke!==null?(Ze=Math.max(Ze,0),kt=Math.min(kt,Ke.count)):At!=null&&(Ze=Math.max(Ze,0),kt=Math.min(kt,At.count));let dn=kt-Ze;if(dn<0||dn===1/0)return;Re.setup(j,X,Ve,Z,Ke);let Dt,Mt=Be;if(Ke!==null&&(Dt=Ae.get(Ke),Mt=se,Mt.setIndex(Dt)),j.isMesh)X.wireframe===!0?(M.setLineWidth(X.wireframeLinewidth*ot()),Mt.setMode(N.LINES)):Mt.setMode(N.TRIANGLES);else if(j.isLine){let Jt=X.linewidth;Jt===void 0&&(Jt=1),M.setLineWidth(Jt*ot()),j.isLineSegments?Mt.setMode(N.LINES):j.isLineLoop?Mt.setMode(N.LINE_LOOP):Mt.setMode(N.LINE_STRIP)}else j.isPoints?Mt.setMode(N.POINTS):j.isSprite&&Mt.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Jt=j._multiDrawStarts,Le=j._multiDrawCounts,Dn=j._multiDrawCount,Ot=Ke?Ae.get(Ke).bytesPerElement:1,yn=q.get(X).currentProgram.getUniforms();for(let ii=0;ii<Dn;ii++)yn.setValue(N,"_gl_DrawID",ii),Mt.render(Jt[ii]/Ot,Le[ii])}else if(j.isInstancedMesh)Mt.renderInstances(Ze,dn,j.count);else if(Z.isInstancedBufferGeometry){let Jt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Le=Math.min(Z.instanceCount,Jt);Mt.renderInstances(Ze,dn,Le)}else Mt.render(Ze,dn)};function fo(w,B,Z,X){k!==null&&w.isNodeMaterial&&k.setObject(X,w),pe===!0&&nt.setState(w,Z,!1),w.transparent===!0&&w.side===Rn&&w.forceSinglePass===!1?(w.side=An,w.needsUpdate=!0,_r(w,B,X),w.side=os,w.needsUpdate=!0,_r(w,B,X),w.side=Rn):_r(w,B,X)}this.compile=function(w,B,Z=null){Z===null&&(Z=w),k!==null&&k.renderStart(w,B,Z),S=Oe.get(Z),S.init(B),v.push(S),Z.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),w!==Z&&w.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),ye=this.localClippingEnabled,pe=nt.init(this.clippingPlanes,ye),pe===!0&&nt.setGlobalState(this.clippingPlanes,B),k!==null&&dt.render(S.state.shadowsArray,Z,B);let X=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ke=j.material;if(ke)if(Array.isArray(ke))for(let je=0;je<ke.length;je++){let Ve=ke[je];fo(Ve,Z,B,j),X.add(Ve)}else fo(ke,Z,B,j),X.add(ke)}),S=v.pop(),k!==null&&k.renderEnd(),X},this.compileAsync=function(w,B,Z=null){let X=this.compile(w,B,Z);return new Promise(j=>{function ke(){if(X.forEach(function(je){let Ke=q.get(je).currentProgram;(Ke===void 0||Ke.isReady())&&X.delete(je)}),X.size===0){j(w);return}setTimeout(ke,10)}yt.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let br=null;function po(w){br&&br(w)}function bn(){ni.stop()}function ks(){ni.start()}let ni=new Tm;ni.setAnimationLoop(po),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(w){br=w,$e.setAnimationLoop(w),w===null?ni.stop():ni.start()},$e.addEventListener("sessionstart",bn),$e.addEventListener("sessionend",ks),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(w,B);let Z=$e.enabled===!0&&$e.isPresenting===!0,X=A!==null&&(fe===null||Z)&&A.begin(I,fe);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(B),B=$e.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,B,fe),S=Oe.get(w,v.length),S.init(B),S.state.textureUnits=ie.getTextureUnits(),v.push(S),Se.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ee.setFromProjectionMatrix(Se,ki,B.reversedDepth),ye=this.localClippingEnabled,pe=nt.init(this.clippingPlanes,ye),E=Ge.get(w,C.length),E.init(),C.push(E),$e.enabled===!0&&$e.isPresenting===!0){let je=I.xr.getDepthSensingMesh();je!==null&&Li(je,B,-1/0,I.sortObjects)}Li(w,B,0,I.sortObjects),E.finish(),k!==null&&k.updateLights(S.state.lightsArray),I.sortObjects===!0&&E.sort(Ue,ct),Qe=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,Qe&&Et.addToRenderList(E,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),pe===!0&&nt.beginShadows();let j=S.state.shadowsArray;if(dt.render(j,w,B),pe===!0&&nt.endShadows(),(X&&A.hasRenderPass())===!1){let je=E.opaque,Ve=E.transmissive;if(S.setupLights(),B.isArrayCamera){let Ke=B.cameras;if(Ve.length>0)for(let Je=0,vt=Ke.length;Je<vt;Je++){let At=Ke[Je];xr(je,Ve,w,At)}Qe&&Et.render(w);for(let Je=0,vt=Ke.length;Je<vt;Je++){let At=Ke[Je];zs(E,w,At,At.viewport)}}else Ve.length>0&&xr(je,Ve,w,B),Qe&&Et.render(w),zs(E,w,B)}fe!==null&&Y===0&&(ie.updateMultisampleRenderTarget(fe),ie.updateRenderTargetMipmap(fe)),X&&A.end(I),w.isScene===!0&&w.onAfterRender(I,w,B),Re.resetDefaultState(),$=-1,le=null,v.pop(),v.length>0?(S=v[v.length-1],ie.setTextureUnits(S.state.textureUnits),pe===!0&&nt.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,C.pop(),C.length>0?E=C[C.length-1]:E=null,k!==null&&k.renderEnd()};function Li(w,B,Z,X){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLightProbeGrid)S.pushLightProbeGrid(w);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(ee)){X&&Pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Se);let je=ue.update(w),Ve=w.material;Ve.visible&&E.push(w,je,Ve,Z,Pe.z,null,B)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(ee))){let je=ue.update(w),Ve=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pe.copy(w.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),Pe.copy(je.boundingSphere.center)),Pe.applyMatrix4(w.matrixWorld).applyMatrix4(Se)),Array.isArray(Ve)){let Ke=je.groups;for(let Je=0,vt=Ke.length;Je<vt;Je++){let At=Ke[Je],Ze=Ve[At.materialIndex];Ze&&Ze.visible&&E.push(w,je,Ze,Z,Pe.z,At,B)}}else Ve.visible&&E.push(w,je,Ve,Z,Pe.z,null,B)}}let ke=w.children;for(let je=0,Ve=ke.length;je<Ve;je++)Li(ke[je],B,Z,X)}function zs(w,B,Z,X){let{opaque:j,transmissive:ke,transparent:je}=w;S.setupLightsView(Z),pe===!0&&nt.setGlobalState(I.clippingPlanes,Z),X&&M.viewport(ce.copy(X)),j.length>0&&bs(j,B,Z),ke.length>0&&bs(ke,B,Z),je.length>0&&bs(je,B,Z),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function xr(w,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Ze=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new wn(1,1,{generateMipmaps:!0,type:Ze?Hn:ci,minFilter:Vi,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let ke=S.state.transmissionRenderTarget[X.id],je=X.viewport||ce;ke.setSize(je.z*I.transmissionResolutionScale,je.w*I.transmissionResolutionScale);let Ve=I.getRenderTarget(),Ke=I.getActiveCubeFace(),Je=I.getActiveMipmapLevel();I.setRenderTarget(ke),I.getClearColor(ft),xt=I.getClearAlpha(),xt<1&&I.setClearColor(16777215,.5),I.clear(),Qe&&Et.render(Z);let vt=I.toneMapping;I.toneMapping=Gi;let At=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),pe===!0&&nt.setGlobalState(I.clippingPlanes,X),bs(w,Z,X),ie.updateMultisampleRenderTarget(ke),ie.updateRenderTargetMipmap(ke),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let kt=0,dn=B.length;kt<dn;kt++){let Dt=B[kt],{object:Mt,geometry:Jt,material:Le,group:Dn}=Dt;if(Le.side===Rn&&Mt.layers.test(X.layers)){let Ot=Le.side;Le.side=An,Le.needsUpdate=!0,Xi(Mt,Z,X,Jt,Le,Dn),Le.side=Ot,Le.needsUpdate=!0,Ze=!0}}Ze===!0&&(ie.updateMultisampleRenderTarget(ke),ie.updateRenderTargetMipmap(ke))}I.setRenderTarget(Ve,Ke,Je),I.setClearColor(ft,xt),At!==void 0&&(X.viewport=At),I.toneMapping=vt}function bs(w,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let j=0,ke=w.length;j<ke;j++){let je=w[j],{object:Ve,geometry:Ke,group:Je}=je,vt=je.material;vt.allowOverride===!0&&X!==null&&(vt=X),Ve.layers.test(Z.layers)&&Xi(Ve,B,Z,Ke,vt,Je)}}function Xi(w,B,Z,X,j,ke){k!==null&&j.isNodeMaterial&&k.setObject(w,j),w.onBeforeRender(I,B,Z,X,j,ke),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(I,B,Z,X,w,ke),j.transparent===!0&&j.side===Rn&&j.forceSinglePass===!1?(j.side=An,j.needsUpdate=!0,I.renderBufferDirect(Z,B,X,j,w,ke),j.side=os,j.needsUpdate=!0,I.renderBufferDirect(Z,B,X,j,w,ke),j.side=Rn):I.renderBufferDirect(Z,B,X,j,w,ke),w.onAfterRender(I,B,Z,X,j,ke)}function _r(w,B,Z){B.isScene!==!0&&(B=We);let X=q.get(w),j=S.state.lights,ke=S.state.shadowsArray,je=j.state.version,Ve=Fe.getParameters(w,j.state,ke,B,Z,S.state.lightProbeGridArray),Ke=Fe.getProgramCacheKey(Ve),Je=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let vt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=we.get(w.envMap||X.environment,vt),X.envMapRotation=X.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Je===void 0&&(w.addEventListener("dispose",ti),Je=new Map,X.programs=Je);let At=Je.get(Ke);if(At!==void 0){if(X.currentProgram===At&&X.lightsStateVersion===je)return kn(w,Ve),At}else Ve.uniforms=Fe.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,Z,Ve),w.onBeforeCompile(Ve,I),At=Fe.acquireProgram(Ve,Ke),Je.set(Ke,At),X.uniforms=Ve.uniforms;let Ze=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ze.clippingPlanes=nt.uniform),kn(w,Ve),X.needsLights=vu(w),X.lightsStateVersion=je,X.needsLights&&(Ze.ambientLightColor.value=j.state.ambient,Ze.lightProbe.value=j.state.probe,Ze.sunLights.value=j.state.sun,Ze.sunLightShadows.value=j.state.sunShadow,Ze.directionalLights.value=j.state.directional,Ze.directionalLightShadows.value=j.state.directionalShadow,Ze.spotLights.value=j.state.spot,Ze.spotLightShadows.value=j.state.spotShadow,Ze.rectAreaLights.value=j.state.rectArea,Ze.ltc_1.value=j.state.rectAreaLTC1,Ze.ltc_2.value=j.state.rectAreaLTC2,Ze.pointLights.value=j.state.point,Ze.pointLightShadows.value=j.state.pointShadow,Ze.hemisphereLights.value=j.state.hemi,Ze.sunShadowMatrix.value=j.state.sunShadowMatrix,Ze.sunShadowCascade.value=j.state.sunShadowCascade,Ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ze.spotLightMatrix.value=j.state.spotLightMatrix,Ze.spotLightMap.value=j.state.spotLightMap,Ze.pointShadowMatrix.value=j.state.pointShadowMatrix),X.lightProbeGrid=S.state.lightProbeGridArray.length>0,X.currentProgram=At,X.uniformsList=null,At}function Di(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=$a.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function kn(w,B){let Z=q.get(w);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function yr(w,B){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;x.setFromMatrixPosition(B.matrixWorld);for(let Z=0,X=w.length;Z<X;Z++){let j=w[Z];if(j.texture!==null&&j.boundingBox.containsPoint(x))return j}return null}function na(w,B,Z,X,j){B.isScene!==!0&&(B=We),ie.resetTextureUnits();let ke=B.fog,je=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Ve=fe===null?I.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Rt.workingColorSpace,Ke=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Je=we.get(X.envMap||je,Ke),vt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,At=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ze=!!Z.morphAttributes.position,kt=!!Z.morphAttributes.normal,dn=!!Z.morphAttributes.color,Dt=Gi;X.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Dt=I.toneMapping);let Mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Jt=Mt!==void 0?Mt.length:0,Le=q.get(X),Dn=S.state.lights;if(pe===!0&&(ye===!0||w!==le)){let Xt=w===le&&X.id===$;nt.setState(X,w,Xt)}let Ot=!1;X.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Dn.state.version||Le.outputColorSpace!==Ve||j.isBatchedMesh&&Le.batching===!1||!j.isBatchedMesh&&Le.batching===!0||j.isBatchedMesh&&Le.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Le.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Le.instancing===!1||!j.isInstancedMesh&&Le.instancing===!0||j.isSkinnedMesh&&Le.skinning===!1||!j.isSkinnedMesh&&Le.skinning===!0||j.isInstancedMesh&&Le.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Le.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Le.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Le.instancingMorph===!1&&j.morphTexture!==null||Le.envMap!==Je||X.fog===!0&&Le.fog!==ke||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==nt.numPlanes||Le.numIntersection!==nt.numIntersection)||Le.vertexAlphas!==vt||Le.vertexTangents!==At||Le.morphTargets!==Ze||Le.morphNormals!==kt||Le.morphColors!==dn||Le.toneMapping!==Dt||Le.morphTargetsCount!==Jt||!!Le.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Ot=!0):(Ot=!0,Le.__version=X.version);let yn=Le.currentProgram;Ot===!0&&(yn=_r(X,B,j),k&&X.isNodeMaterial&&k.onUpdateProgram(X,yn,Le));let ii=!1,Fi=!1,Gs=!1,qt=yn.getUniforms(),fn=Le.uniforms;if(M.useProgram(yn.program)&&(ii=!0,Fi=!0,Gs=!0),X.id!==$&&($=X.id,Fi=!0),Le.needsLights){let Xt=yr(S.state.lightProbeGridArray,j);Le.lightProbeGrid!==Xt&&(Le.lightProbeGrid=Xt,Fi=!0)}if(ii||le!==w){M.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),qt.setValue(N,"projectionMatrix",w.projectionMatrix),qt.setValue(N,"viewMatrix",w.matrixWorldInverse);let Ei=qt.map.cameraPosition;Ei!==void 0&&Ei.setValue(N,Te.setFromMatrixPosition(w.matrixWorld)),P.logarithmicDepthBuffer&&qt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&qt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),le!==w&&(le=w,Fi=!0,Gs=!0)}if(Le.needsLights&&(Dn.state.sunShadowMap.length>0&&qt.setValue(N,"sunShadowMap",Dn.state.sunShadowMap,ie),Dn.state.directionalShadowMap.length>0&&qt.setValue(N,"directionalShadowMap",Dn.state.directionalShadowMap,ie),Dn.state.spotShadowMap.length>0&&qt.setValue(N,"spotShadowMap",Dn.state.spotShadowMap,ie),Dn.state.pointShadowMap.length>0&&qt.setValue(N,"pointShadowMap",Dn.state.pointShadowMap,ie)),j.isSkinnedMesh){qt.setOptional(N,j,"bindMatrix"),qt.setOptional(N,j,"bindMatrixInverse");let Xt=j.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),qt.setValue(N,"boneTexture",Xt.boneTexture,ie))}j.isBatchedMesh&&(qt.setOptional(N,j,"batchingTexture"),qt.setValue(N,"batchingTexture",j._matricesTexture,ie),qt.setOptional(N,j,"batchingIdTexture"),qt.setValue(N,"batchingIdTexture",j._indirectTexture,ie),qt.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&qt.setValue(N,"batchingColorTexture",j._colorsTexture,ie));let Ni=Z.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&U.update(j,Z,yn),(Fi||Le.receiveShadow!==j.receiveShadow)&&(Le.receiveShadow=j.receiveShadow,qt.setValue(N,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(fn.envMapIntensity.value=B.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=j1()),Fi){if(qt.setValue(N,"toneMappingExposure",I.toneMappingExposure),Le.needsLights&&yu(fn,Gs),ke&&X.fog===!0&&rt.refreshFogUniforms(fn,ke),rt.refreshMaterialUniforms(fn,X,oe,ne,S.state.transmissionRenderTarget[w.id]),Le.needsLights&&Le.lightProbeGrid){let Xt=Le.lightProbeGrid;fn.probesSH.value=Xt.texture,fn.probesMin.value.copy(Xt.boundingBox.min),fn.probesMax.value.copy(Xt.boundingBox.max),fn.probesResolution.value.copy(Xt.resolution)}$a.upload(N,Di(Le),fn,ie)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&($a.upload(N,Di(Le),fn,ie),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&qt.setValue(N,"center",j.center),qt.setValue(N,"modelViewMatrix",j.modelViewMatrix),qt.setValue(N,"normalMatrix",j.normalMatrix),qt.setValue(N,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){let Xt=X.uniformsGroups;for(let Ei=0,xs=Xt.length;Ei<xs;Ei++){let mo=Xt[Ei];_e.update(mo,yn),_e.bind(mo,yn)}}return yn}function yu(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function vu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(w,B,Z){let X=q.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),q.get(w.texture).__webglTexture=B,q.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let Z=q.get(w);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,Z=0){fe=w,K=B,Y=Z;let X=null,j=!1,ke=!1;if(w){let Ve=q.get(w);if(Ve.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(N.FRAMEBUFFER,Ve.__webglFramebuffer),ce.copy(w.viewport),Xe.copy(w.scissor),De=w.scissorTest,M.viewport(ce),M.scissor(Xe),M.setScissorTest(De),$=-1;return}else if(Ve.__webglFramebuffer===void 0)ie.setupRenderTarget(w);else if(Ve.__hasExternalTextures)ie.rebindTextures(w,q.get(w.texture).__webglTexture,q.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let vt=w.depthTexture;if(Ve.__boundDepthTexture!==vt){if(vt!==null&&q.has(vt)&&(w.width!==vt.image.width||w.height!==vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(w)}}let Ke=w.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(ke=!0);let Je=q.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[B])?X=Je[B][Z]:X=Je[B],j=!0):w.samples>0&&ie.useMultisampledRTT(w)===!1?X=q.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?X=Je[Z]:X=Je,ce.copy(w.viewport),Xe.copy(w.scissor),De=w.scissorTest}else ce.copy(Ee).multiplyScalar(oe).floor(),Xe.copy(Ce).multiplyScalar(oe).floor(),De=ut;if(Z!==0&&(X=z),M.bindFramebuffer(N.FRAMEBUFFER,X)&&M.drawBuffers(w,X),M.viewport(ce),M.scissor(Xe),M.setScissorTest(De),j){let Ve=q.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ve.__webglTexture,Z)}else if(ke){let Ve=B;for(let Ke=0;Ke<w.textures.length;Ke++){let Je=q.get(w.textures[Ke]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ke,Je.__webglTexture,Z,Ve)}}else if(w!==null&&Z!==0){let Ve=q.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ve.__webglTexture,Z)}$=-1};function zc(w){let B=q.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=P.textureFormatReadable(w.format),B.__typeReadable=P.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,Z,X,j,ke,je,Ve=0){if(!(w&&w.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&je!==void 0&&(Ke=Ke[je]),Ke){M.bindFramebuffer(N.FRAMEBUFFER,Ke);try{let Je=w.textures[Ve],vt=Je.format,At=Je.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ve);let Ze=zc(Je);if(Ze.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-X&&Z>=0&&Z<=w.height-j&&N.readPixels(B,Z,X,j,He.convert(vt),He.convert(At),ke)}finally{let Je=fe!==null?q.get(fe).__webglFramebuffer:null;M.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(w,B,Z,X,j,ke,je,Ve=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&je!==void 0&&(Ke=Ke[je]),Ke)if(B>=0&&B<=w.width-X&&Z>=0&&Z<=w.height-j){M.bindFramebuffer(N.FRAMEBUFFER,Ke);let Je=w.textures[Ve],vt=Je.format,At=Je.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ve);let Ze=zc(Je);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.bufferData(N.PIXEL_PACK_BUFFER,ke.byteLength,N.STREAM_READ),N.readPixels(B,Z,X,j,He.convert(vt),He.convert(At),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let dn=fe!==null?q.get(fe).__webglFramebuffer:null;M.bindFramebuffer(N.FRAMEBUFFER,dn);let Dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await K0(N,Dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ke),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(kt),N.deleteSync(Dt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,Z=0){let X=Math.pow(2,-Z),j=Math.floor(w.image.width*X),ke=Math.floor(w.image.height*X),je=B!==null?B.x:0,Ve=B!==null?B.y:0;ie.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,je,Ve,j,ke),M.unbindTexture()},this.copyTextureToTexture=function(w,B,Z=null,X=null,j=0,ke=0){let je,Ve,Ke,Je,vt,At,Ze,kt,dn,Dt=w.isCompressedTexture?w.mipmaps[ke]:w.image;if(Z!==null)je=Z.max.x-Z.min.x,Ve=Z.max.y-Z.min.y,Ke=Z.isBox3?Z.max.z-Z.min.z:1,Je=Z.min.x,vt=Z.min.y,At=Z.isBox3?Z.min.z:0;else{let fn=Math.pow(2,-j);je=Math.floor(Dt.width*fn),Ve=Math.floor(Dt.height*fn),w.isDataArrayTexture?Ke=Dt.depth:w.isData3DTexture?Ke=Math.floor(Dt.depth*fn):Ke=1,Je=0,vt=0,At=0}X!==null?(Ze=X.x,kt=X.y,dn=X.z):(Ze=0,kt=0,dn=0);let Mt=He.convert(B.format),Jt=He.convert(B.type),Le;B.isData3DTexture?(ie.setTexture3D(B,0),Le=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ie.setTexture2DArray(B,0),Le=N.TEXTURE_2D_ARRAY):(ie.setTexture2D(B,0),Le=N.TEXTURE_2D),M.activeTexture(N.TEXTURE0),M.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),M.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),M.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let Dn=M.getParameter(N.UNPACK_ROW_LENGTH),Ot=M.getParameter(N.UNPACK_IMAGE_HEIGHT),yn=M.getParameter(N.UNPACK_SKIP_PIXELS),ii=M.getParameter(N.UNPACK_SKIP_ROWS),Fi=M.getParameter(N.UNPACK_SKIP_IMAGES);M.pixelStorei(N.UNPACK_ROW_LENGTH,Dt.width),M.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Dt.height),M.pixelStorei(N.UNPACK_SKIP_PIXELS,Je),M.pixelStorei(N.UNPACK_SKIP_ROWS,vt),M.pixelStorei(N.UNPACK_SKIP_IMAGES,At);let Gs=w.isDataArrayTexture||w.isData3DTexture,qt=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let fn=q.get(w),Ni=q.get(B),Xt=q.get(fn.__renderTarget),Ei=q.get(Ni.__renderTarget);M.bindFramebuffer(N.READ_FRAMEBUFFER,Xt.__webglFramebuffer),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let xs=0;xs<Ke;xs++)Gs&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,q.get(w).__webglTexture,j,At+xs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,q.get(B).__webglTexture,ke,dn+xs)),N.blitFramebuffer(Je,vt,je,Ve,Ze,kt,je,Ve,N.DEPTH_BUFFER_BIT,N.NEAREST);M.bindFramebuffer(N.READ_FRAMEBUFFER,null),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||w.isRenderTargetTexture||q.has(w)){let fn=q.get(w),Ni=q.get(B);M.bindFramebuffer(N.READ_FRAMEBUFFER,O),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Xt=0;Xt<Ke;Xt++)Gs?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fn.__webglTexture,j,At+Xt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fn.__webglTexture,j),qt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ni.__webglTexture,ke,dn+Xt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ni.__webglTexture,ke),j!==0?N.blitFramebuffer(Je,vt,je,Ve,Ze,kt,je,Ve,N.COLOR_BUFFER_BIT,N.NEAREST):qt?N.copyTexSubImage3D(Le,ke,Ze,kt,dn+Xt,Je,vt,je,Ve):N.copyTexSubImage2D(Le,ke,Ze,kt,Je,vt,je,Ve);M.bindFramebuffer(N.READ_FRAMEBUFFER,null),M.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else qt?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Le,ke,Ze,kt,dn,je,Ve,Ke,Mt,Jt,Dt.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Le,ke,Ze,kt,dn,je,Ve,Ke,Mt,Dt.data):N.texSubImage3D(Le,ke,Ze,kt,dn,je,Ve,Ke,Mt,Jt,Dt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ke,Ze,kt,je,Ve,Mt,Jt,Dt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ke,Ze,kt,Dt.width,Dt.height,Mt,Dt.data):N.texSubImage2D(N.TEXTURE_2D,ke,Ze,kt,je,Ve,Mt,Jt,Dt);M.pixelStorei(N.UNPACK_ROW_LENGTH,Dn),M.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ot),M.pixelStorei(N.UNPACK_SKIP_PIXELS,yn),M.pixelStorei(N.UNPACK_SKIP_ROWS,ii),M.pixelStorei(N.UNPACK_SKIP_IMAGES,Fi),ke===0&&B.generateMipmaps&&N.generateMipmap(Le),M.unbindTexture()},this.initRenderTarget=function(w){q.get(w).__webglFramebuffer===void 0&&ie.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ie.setTextureCube(w,0):w.isData3DTexture?ie.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ie.setTexture2DArray(w,0):ie.setTexture2D(w,0),M.unbindTexture()},this.resetState=function(){K=0,Y=0,fe=null,M.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var to={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var yi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},K1=new rs(-1,1,1,-1,0,1),mf=class extends Ye{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},Y1=new mf,ar=class{constructor(e){this._mesh=new J(Y1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,K1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var su=class extends yi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Us.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ar(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Dc=class extends yi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ru=class extends yi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var or=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new he);this._width=n.width,this._height=n.height,t=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new su(to),this.copyPass.material.blending=Ri,this.timer=new fc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Dc!==void 0&&(a instanceof Dc?n=!0:a instanceof ru&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cr=class extends yi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Lm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qi=class i extends yi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,a,{type:Hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new wn(r,a,{type:Hn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new wn(r,a,{type:Hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Lm;this.highPassUniforms=Us.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new he(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Us.clone(to.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:to.vertexShader,fragmentShader:to.fragmentShader,premultipliedAlpha:!0,blending:Mn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new wt,this._fsQuad=new ar(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new rn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};qi.BlurDirectionX=new he(1,0);qi.BlurDirectionY=new he(0,1);var Fc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var no=class extends yi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Us.clone(Fc.uniforms),this.material=new ka({name:Fc.name,uniforms:this.uniforms,vertexShader:Fc.vertexShader,fragmentShader:Fc.fragmentShader}),this._fsQuad=new ar(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function gf(i,e){if(e===Hd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ya||e===Rc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ya)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Dm(i){let e=new Map,t=new Map,n=i.clone();return Fm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Fm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Fm(i.children[n],e.children[n],t)}var us=class extends ss{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ef(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new au(t,Ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new au(t,Ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Uf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Fs.extractUrlBase(e);a=Fs.resolveURL(l,this.path)}else a=Fs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ga(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Hm){try{a[Ft.KHR_BINARY_GLTF]=new Of(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Wf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Ft.KHR_MATERIALS_UNLIT:a[d]=new vf;break;case Ft.KHR_DRACO_MESH_COMPRESSION:a[d]=new Bf(r,this.dracoLoader);break;case Ft.KHR_TEXTURE_TRANSFORM:a[d]=new Hf;break;case Ft.KHR_MESH_QUANTIZATION:a[d]=new kf;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function J1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function En(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yf=class{constructor(e){this.parser=e,this.name=Ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ne(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Zn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new $n(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xn(h),l.distance=d;break;case"spot":l=new Vr(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),hs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},vf=class{constructor(){this.name=Ft.KHR_MATERIALS_UNLIT}getMaterialType(){return wt}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Zn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}},Mf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return En(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(r,r)}return Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return En(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return En(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return En(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Zn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Bt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return En(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return En(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],Zn),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_IOR}getMaterialType(e){return En(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return En(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],Zn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Bt)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=Ft.EXT_MATERIALS_BUMP}getMaterialType(e){return En(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=Ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return En(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){let n=En(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=Ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ff=class{constructor(e){this.parser=e,this.name=Ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Nf=class{constructor(e){this.parser=e,this.name=Ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},au=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},Uf=class{constructor(e){this.name=Ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Pi.TRIANGLES&&l.mode!==Pi.TRIANGLE_STRIP&&l.mode!==Pi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let g of d){let y=new gt,m=new R,p=new Nn,b=new R(1,1,1),_=new Fr(g.geometry,g.material,u);for(let E=0;E<u;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&b.fromBufferAttribute(c.SCALE,E),_.setMatrixAt(E,y.compose(m,p,b));let x=null;for(let E in c)if(E==="_COLOR_0"){let S=c[E];_.instanceColor=new ws(S.array,S.itemSize,S.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(x===null){let C=_.geometry;x=new Ye,x.name=C.name;for(let v in C.attributes)x.setAttribute(v,C.attributes[v]);for(let v in C.morphAttributes)x.morphAttributes[v]=C.morphAttributes[v];C.index!==null&&x.setIndex(C.index),x.morphTargetsRelative=C.morphTargetsRelative;for(let v of C.groups)x.addGroup(v.start,v.count,v.materialIndex);C.boundingBox!==null&&(x.boundingBox=C.boundingBox.clone()),C.boundingSphere!==null&&(x.boundingSphere=C.boundingSphere.clone()),x.drawRange.start=C.drawRange.start,x.drawRange.count=C.drawRange.count,x.userData=Object.assign({},C.userData),_.geometry=x}let S=c[E];x.setAttribute(E,new ws(S.array,S.itemSize,S.normalized))}Kt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Hm="glTF",Nc=12,Nm={JSON:1313821514,BIN:5130562},Of=class{constructor(e){this.name=Ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Nc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Nc,r=new DataView(e,Nc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Nm.JSON){let l=new Uint8Array(e,Nc+a,o);this.content=n.decode(l)}else if(c===Nm.BIN){let l=Nc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=Gf[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=Gf[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=io[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let y=f.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}d(f)},o,l,Zn,u)})})}},Hf=class{constructor(){this.name=Ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},kf=class{constructor(){this.name=Ft.KHR_MESH_QUANTIZATION}},ou=class extends is{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,g=e*l,y=g-l,m=-2*f+3*u,p=f-u,b=1-m,_=p-u+d;for(let x=0;x!==o;x++){let E=a[y+x+o],S=a[y+x+c]*h,C=a[g+x+o],v=a[g+x]*h;r[x]=b*E+_*S+m*C+p*v}return r}},Z1=new Nn,zf=class extends ou{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Z1.fromArray(r).normalize().toArray(r),r}},Pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Um={9728:vn,9729:mn,9984:fh,9985:Xa,9986:Xr,9987:Vi},Om={33071:Ti,33648:Js,10497:$i},bf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},lr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$1={CUBICSPLINE:void 0,LINEAR:Pr,STEP:Cr},xf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Q1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:os})),i.DefaultMaterial}function Yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function eM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function tM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nM(i){let e,t=i.extensions&&i.extensions[Ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_f(t.attributes):e=i.indices+":"+_f(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_f(i.targets[n]);return e}function _f(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Vf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var sM=new gt,Wf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Ds(this.options.manager):this.textureLoader=new dc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ga(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Yr(r,o,s),hs(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Fs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=bf[s.type],o=io[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Tt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=bf[s.type],l=io[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(f&&f!==d){let p=Math.floor(u/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(b);_||(y=new l(o,p*f,s.count*f/h),_=new Lr(y,f/h),t.cache.add(b,_)),m=new $s(_,c,u%f/h,g)}else o===null?y=new l(s.count*c):y=new l(o,u,s.count*c),m=new Tt(y,c,g);if(s.sparse!==void 0){let p=bf.SCALAR,b=io[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,E=new b(a[1],_,s.sparse.count*p),S=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,v=E.length;C<v;C++){let A=E[C];if(m.setX(A,S[C*c]),c>=2&&m.setY(A,S[C*c+1]),c>=3&&m.setZ(A,S[C*c+2]),c>=4&&m.setW(A,S[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=Um[u.magFilter]||mn,h.minFilter=Um[u.minFilter]||Vi,h.wrapS=Om[u.wrapS]||$i,h.wrapT=Om[u.wrapT]||$i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==vn&&h.minFilter!==mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(y){let m=new Tn(y);m.needsUpdate=!0,u(m)}),t.load(Fs.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),hs(d,a),d.userData.mimeType=a.mimeType||iM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ft.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new mi,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Qt,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ft.KHR_MATERIALS_UNLIT]){let d=s[Ft.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Zn),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Bt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Rn);let h=r.alphaMode||xf.OPAQUE;if(h===xf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===xf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==wt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==wt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==wt){let d=r.emissiveFactor;o.emissive=new Ne().setRGB(d[0],d[1],d[2],Zn)}return r.emissiveTexture!==void 0&&a!==wt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),hs(d,r),t.associations.set(d,{materials:e}),r.extensions&&Yr(s,d,r),d})}createUniqueName(e){let t=en.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Bm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=nM(l),d=s[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[Ft.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Bm(new Ye,l,t),l.mode===Pi.TRIANGLE_STRIP?u=u.then(f=>gf(f,Rc)):l.mode===Pi.TRIANGLE_FAN&&(u=u.then(f=>gf(f,Ya))),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Q1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,g=h.length;f<g;f++){let y=h[f],m=a[f],p,b=l[f];if(m.mode===Pi.TRIANGLES||m.mode===Pi.TRIANGLE_STRIP||m.mode===Pi.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,x=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=_&&x?new Wo(y,b):new J(y,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Pi.LINES)p=new On(y,b);else if(m.mode===Pi.LINE_STRIP)p=new tn(y,b);else if(m.mode===Pi.LINE_LOOP)p=new Xo(y,b);else if(m.mode===Pi.POINTS)p=new qn(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&tM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),hs(p,r),m.extensions&&Yr(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Yr(s,d[0],r),d[0];let u=new st;r.extensions&&Yr(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(ei.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let u=new gt;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qo(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],g=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],g=d[2],y=d[3],m=d[4],p=[];for(let _=0,x=u.length;_<x;_++){let E=u[_],S=f[_],C=g[_],v=y[_],A=m[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let I=n._createAnimationTracks(E,S,C,v,A);if(I)for(let F=0;F<I.length;F++)p.push(I[F])}let b=new lc(r,void 0,p);return hs(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,sM)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,g=d[0];h.pivot=new R().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Fa:l.length>1?h=new st:l.length===1?h=l[0]:h=new Kt,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),hs(h,r),r.extensions&&Yr(n,h,r),r.matrix!==void 0){let d=new gt;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new st;n.name&&(r.name=s.createUniqueName(n.name)),hs(r,n),n.extensions&&Yr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?r.add(Dm(u)):r.add(u)}let l=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof Wn||u instanceof Tn)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}lr[r.path]===lr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(lr[r.path]){case lr.weights:h=Ps;break;case lr.rotation:h=Is;break;case lr.translation:case lr.scale:h=tr;break;default:n.itemSize===1?h=Ps:h=tr;break}let d=s.interpolation!==void 0?$1[s.interpolation]:Pr,u=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let y=new h(c[f]+"."+lr[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Is?zf:ou;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function rM(i,e,t){let n=e.attributes,s=new ln;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),o.normalized){let h=Vf(io[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,c=new R;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){let y=Vf(io[u.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ri;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Bm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Gf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Rt.workingColorSpace!==Zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Rt.workingColorSpace}" not supported.`),hs(i,e),rM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?eM(i,e.targets,t):i})}var hr=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var b=new Uint8Array(p.length),_=0;_<p.length;++_){var x=p.charCodeAt(_);b[_]=x>96?x-97:x>64?x-39:x+4}for(var E=0,_=0;_<p.length;++_)b[E++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,E)}function c(p,b,_,x,E,S,C){var v=p.exports.sbrk,A=x+3&-4,I=v(A*E),F=v(S.length),k=new Uint8Array(p.exports.memory.buffer);k.set(S,F);var z=b(I,x,E,F,S.length);if(z==0&&C&&C(I,A,E),_.set(k.subarray(I,I+x*E)),v(I-v(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(_){var x=_.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function g(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(_),E=d.length;E<p;++E)d[E]=f(x);for(var E=p;E<d.length;++E)d[E].object.postMessage({});d.length=p,URL.revokeObjectURL(x)}function y(p,b,_,x,E){for(var S=d[0],C=1;C<d.length;++C)d[C].pending<S.pending&&(S=d[C]);return new Promise(function(v,A){var I=new Uint8Array(_),F=++u;S.pending+=p,S.requests[F]={resolve:v,reject:A},S.object.postMessage({id:F,count:p,size:b,source:I,mode:x,filter:E},[I.buffer])})}function m(p){var b=p.data;self.ready.then(function(_){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);c(_,_.exports[b.mode],x,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(E){self.postMessage({id:b.id,count:b.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,_,x,E){c(r,r.exports.meshopt_decodeVertexBuffer,p,b,_,x,r.exports[l[E]])},decodeIndexBuffer:function(p,b,_,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,b,_,x)},decodeIndexSequence:function(p,b,_,x){c(r,r.exports.meshopt_decodeIndexSequence,p,b,_,x)},decodeGltfBuffer:function(p,b,_,x,E,S){c(r,r.exports[h[E]],p,b,_,x,r.exports[l[S]])},decodeGltfBufferAsync:function(p,b,_,x,E){return d.length>0?y(p,b,_,h[x],l[E]):a.then(function(){var S=new Uint8Array(p*b);return c(r,r.exports[h[x]],S,p,b,_,r.exports[l[E]]),S})}}})();var ds=class extends Un{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Gt;e.deleteAttribute("uv");let t=new tt({side:An}),n=new tt,s=new Xn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new J(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Fr(e,n,6),o=new Kt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new J(e,so(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new J(e,so(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new J(e,so(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new J(e,so(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new J(e,so(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new J(e,so(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function so(i){return new oc({color:0,emissive:16777215,emissiveIntensity:i})}var Jr=document.getElementById("roboHandCanvas"),km={show(){},grab(){},release(){}};if(Jr&&!window.SAFE_MODE)try{km=aM()}catch{}window.roboHand=km;function aM(){let i=new li({canvas:Jr,alpha:!0,antialias:!0});i.setClearColor(0,0),i.toneMapping=Qn;let e=new Un,t=new Ci(i);e.environment=t.fromScene(new ds,.04).texture;let n=new jt(35,1.6,.1,100);n.position.set(0,0,10),n.lookAt(0,0,0),e.add(new Gr(12374783,1053466,.6));let s=new $n(16777215,1.6);s.position.set(-3,5,8),e.add(s);let r=new Xn(16747036,30,14);r.position.set(-2,-1,3),e.add(r);let a=new Xn(3718648,18,14);a.position.set(3,2,2),e.add(a);let o=new tt({color:12831186,metalness:.95,roughness:.22}),c=new tt({color:9279139,metalness:.85,roughness:.38}),l=new tt({color:1777446,metalness:.55,roughness:.42}),h=new tt({color:2293640,emissive:2293640,emissiveIntensity:2.2}),d=new tt({color:16747036,emissive:16747036,emissiveIntensity:2.4}),u=new tt({color:16724016,emissive:16724016,emissiveIntensity:2.4}),f=new st;e.add(f);let g=new st;g.position.set(0,-.95,-.3),f.add(g);let y=new J(new Gt(1.05,1,.3),c);g.add(y);let m=new J(new Gt(.95,.85,.08),l);m.position.z=-.18,g.add(m);let p=new J(new sn(.22,.22,.05,24),l);p.rotation.x=Math.PI/2,p.position.set(0,0,.16),g.add(p);let b=new J(new It(.07,16,12),u);b.position.set(0,0,.2),g.add(b);let _=[];[[-.38,.92],[-.13,1],[.13,.97],[.38,.85]].forEach(([Ee,Ce],ut)=>{let ee=new st;ee.position.set(Ee,.5,.02),g.add(ee);let pe=[];[.42,.3,.24].forEach((Se,Te)=>{let Pe=Se*Ce,We=new J(new It(.1-Te*.012,18,12),o);if(ee.add(We),Te===0){let Ut=new J(new It(.035,10,8),ut%2?d:h);Ut.position.set(0,0,.1),ee.add(Ut)}let Qe=new J(new sn(.075-Te*.01,.085-Te*.01,Pe,14),Te===1?l:c);Qe.position.y=Pe/2,ee.add(Qe);let ot=new J(new Gt(.1,Pe*.7,.03),o);ot.position.set(0,Pe/2,-.08),ee.add(ot),pe.push(ee);let N=new st;N.position.y=Pe,ee.add(N),ee=N});let ye=new J(new It(.06,12,10),o);ee.add(ye),_.push(pe)});let x=new st;x.position.set(-.55,-.15,.08),x.rotation.z=.9,g.add(x);let E=[];{let Ee=x;[.4,.3].forEach((Ce,ut)=>{Ee.add(new J(new It(.11,16,12),o));let ee=new J(new sn(.08,.09,Ce,14),ut?c:l);ee.position.y=Ce/2,Ee.add(ee),E.push(Ee);let pe=new st;pe.position.y=Ce,Ee.add(pe),Ee=pe}),Ee.add(new J(new It(.065,12,10),o))}let S=new J(new sn(.42,.46,.5,28),o);S.position.y=-.72,g.add(S);let C=new J(new sn(.5,.62,7,28),l);C.position.y=-4.4,g.add(C),[-1.4,-2.6].forEach(Ee=>{let Ce=new J(new Rs(.55,.05,10,32),o);Ce.rotation.x=Math.PI/2,Ce.position.y=Ee,g.add(Ce);let ut=new J(new It(.06,10,8),Ee>-2?h:u);ut.position.set(.3,Ee,.48),g.add(ut)});let v=document.createElement("canvas");v.width=256,v.height=128;let A=v.getContext("2d"),I=new gn(v),F=new J(new Bn(.95,.48),new wt({map:I,transparent:!0}));F.position.set(.05,-1.95,.6),F.rotation.x=-.15,g.add(F);let k=new J(new Gt(1.05,.58,.06),o);k.position.set(.05,-1.95,.55),k.rotation.x=-.15,g.add(k);let z=new J(new Gt(.62,.62,.62),new tt({color:16751918,emissive:16742936,emissiveIntensity:1.1,transparent:!0,opacity:.78,metalness:.2,roughness:.15})),O=new On(new Ur(z.geometry),new Qt({color:16769712}));z.add(O),z.position.set(0,0,.25),f.add(z),z.visible=!1,f.scale.setScalar(.78);let V={x:-1e4,y:-1e4},K=0,Y=0;window.addEventListener("mousemove",Ee=>{V.x=Ee.clientX,V.y=Ee.clientY},{passive:!0});let fe=!1,$=0,le=performance.now(),ce=0,Xe=0,De=[],ft=new R,xt=new R,_t=!1;function ne(Ee,Ce){let ut=Jr.getBoundingClientRect(),pe=new R((Ee-ut.left)/ut.width*2-1,-((Ce-ut.top)/ut.height)*2+1,.5).unproject(n).sub(n.position).normalize(),ye=-n.position.z/pe.z;return n.position.clone().addScaledVector(pe,ye)}function oe(){let Ee=Jr.getBoundingClientRect();return ne(Ee.right-Ee.width*.055,Ee.bottom-Ee.height*.16)}function Ue(Ee){A.clearRect(0,0,256,128),A.fillStyle="rgba(4,20,28,0.92)",A.fillRect(0,0,256,128),A.strokeStyle="#38e1ff",A.lineWidth=3,A.strokeRect(3,3,250,122);for(let Ce=0;Ce<14;Ce++){let ut=8+44*Math.abs(Math.sin(Ee*3+Ce*.7));A.fillStyle=Ce%4?"#22d3ee":"#4ade80",A.fillRect(14+Ce*16,92-ut,11,ut)}A.fillStyle=_t?"#ffb35c":"#4ade80",A.beginPath(),A.arc(232,110,5,0,Math.PI*2),A.fill(),A.fillStyle="#7df3ff",A.font="bold 15px monospace",A.fillText("FAST RAY",14,114),I.needsUpdate=!0}function ct(Ee){if(!fe){$=0;return}let Ce=Math.min(.05,(Ee-le)/1e3),ut=Ee/1e3;le=Ee;let ee=Jr.clientWidth,pe=Jr.clientHeight,ye=Math.min(2,window.devicePixelRatio||1);i.getPixelRatio()!==ye&&i.setPixelRatio(ye);let Se=i.getSize(new he);if((Se.x!==ee||Se.y!==pe)&&(i.setSize(ee,pe,!1),n.aspect=ee/Math.max(1,pe),n.updateProjectionMatrix()),De.length){let Pe=De[0];if(Pe.t=(Pe.t||0)+Ce,Pe.kind==="move"){Pe.from||(Pe.from=ft.clone());let We=Math.min(1,Pe.t/Pe.dur),Qe=We<.5?2*We*We:1-Math.pow(-2*We+2,2)/2;xt.lerpVectors(Pe.from,Pe.to,Qe)}Pe.kind==="grip"&&(Xe=Pe.value,Pe.value?_t=!0:_t=!1),Pe.t>=(Pe.dur||0)&&De.shift()}ft.lerp(xt,Math.min(1,Ce*14));{let Pe=ft.clone().project(n),We=Jr.getBoundingClientRect(),Qe=We.left+(Pe.x+1)/2*We.width,ot=We.top+(1-Pe.y)/2*We.height,N=Math.hypot(V.x-Qe,V.y-ot)<150&&De.length===0;K=N?K+Ce:0,Y+=(K>.6||Y>.05&&N?1-Y:-Y)*Math.min(1,Ce*5)}f.position.copy(ft).add(new R(1.6*Y,-1.1*Y+Math.sin(ut*1.6)*.03,0));let Te=Math.atan2(ft.y-oe().y+6,ft.x-oe().x-4);f.rotation.set(.15+Math.sin(ut*.9)*.03,-.35,Te-Math.PI/2+.2),ce+=(Xe-ce)*Math.min(1,Ce*9),_.forEach((Pe,We)=>Pe.forEach((Qe,ot)=>{Qe.rotation.x=ce*(ot===0?.85:.75)+Math.sin(ut*2+We+ot)*.02*(1-ce)})),E.forEach((Pe,We)=>{Pe.rotation.x=ce*(We?.6:.35),Pe.rotation.y=-ce*.4}),z.visible=_t&&ce>.5,z.rotation.y+=Ce*.8,z.rotation.x=.4,Ue(ut),i.render(e,n),$=requestAnimationFrame(ct)}return ft.copy(oe()),xt.copy(ft),{show(Ee){fe=Ee,Ee&&(ft.copy(oe()),xt.copy(ft),De=[],_t=!1,Xe=0,$||(le=performance.now(),$=requestAnimationFrame(ct)))},grab(Ee,Ce,ut,ee,pe){let ye=ne(Ee,Ce),Se=ne(ut,ee);De=[{kind:"grip",value:0,dur:.05},{kind:"move",to:ye,dur:.45},{kind:"grip",value:1,dur:.22},{kind:"move",to:Se,dur:.55}],pe&&De.push({kind:"grip",value:0,dur:.3},{kind:"move",to:oe(),dur:.6})},release(){De=[{kind:"grip",value:0,dur:.25},{kind:"move",to:oe(),dur:.5}]}}}var _n=window.crateGalaxy={mounted:!1,mode:"off",stars:0},hn=null,dr=null,hi=null,ro=null,zm=null,Bs,fs,lu=0,Cn=[],pr=new Map,$r="",oo="",Oc=0,co=-1,Vm=()=>{},Wm=()=>{},qm=()=>{},Uc={i:-1,t:0},ur=null,ao=null,fr=null,Zr=null,hu=null,Os=!1,bt={yaw:.6,pitch:.35,dist:3.4,target:new R,goal:new R,tour:!1,tourT:0,tourI:0},cu=new R;function jf(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)%1e4/1e4}var oM=i=>i<0?-1:i>=12?(i%12+3)%12:i%12,cM=i=>(oM(i)*7%12+7)%12+1;function du(i){let e=new Ne;return i==null||i<0?e.setHSL(0,0,.55):e.setHSL((cM(i)-1)*30/360,.75,i>=12?.58:.68)}function lM(i,e){if(!i||!e||!i.tb||!e.tb)return 0;let t=0;for(let c=0;c<8;c++)t+=(i.tb[c]-e.tb[c])**2;let n=0,s=0,r=0;for(let c=0;c<12;c++)n+=(i.ch?.[c]||0)**2,s+=(e.ch?.[c]||0)**2,r+=(i.ch?.[c]||0)*(e.ch?.[c]||0);let a=n>0&&s>0?r/Math.sqrt(n*s):.5,o=i.bpm>0&&e.bpm>0?Math.abs(Math.log2(i.bpm/e.bpm)):.5;return o=Math.min(o,Math.abs(o-1)),.45*Math.exp(-t*4)+.35*a+.2*Math.exp(-o*8)}function hM(i){let e=i.map(s=>{let r=s.tb||[.3,.4,.2,.3,.4,.2,.5,1],a=(s.lufs??-14)/10+r[6]*1.2,o=r[0]*.7+r[1]*.3,c=(s.k>=12?-.6:.6)+(r[5]-r[3])*1.5;return[a,o,c]}),t=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];return e.forEach(s=>s.forEach((r,a)=>{t[a]=Math.min(t[a],r),n[a]=Math.max(n[a],r)})),e.map((s,r)=>{let a=s.map((l,h)=>n[h]-t[h]>1e-6?((l-t[h])/(n[h]-t[h])-.5)*2:0),o=jf(i[r].p||String(r)),c=jf((i[r].p||"")+"#");return new R(a[0]+(o-.5)*.12,a[1]+(c-.5)*.12,a[2]+(o-c)*.12)})}function uM(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.85)"),t.addColorStop(.45,"rgba(255,255,255,0.22)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new gn(i);return n.colorSpace=Bt,n}var dM=`attribute float size; attribute vec3 color; attribute float alpha; varying vec3 vC; varying float vA;
  uniform float uScale; uniform float uTime; attribute float phase;
  void main() { vC = color; vA = alpha * (0.82 + 0.18 * sin(uTime * 1.7 + phase * 6.283)); vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,fM=`uniform sampler2D uTex; varying vec3 vC; varying float vA;
  void main() { vec4 t = texture2D(uTex, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * vA); }`;function pM(){Bs=new Un,fs=new jt(50,1,.01,100);let i=1400,e=new Float32Array(i*3),t=new Float32Array(i*3),n=new Float32Array(i),s=new Float32Array(i),r=new Float32Array(i);for(let u=0;u<i;u++){let f=2.2+Math.random()*4,g=Math.random()*Math.PI*2,y=(Math.random()-.5)*Math.PI;e.set([f*Math.cos(g)*Math.cos(y),f*Math.sin(y)*.6,f*Math.sin(g)*Math.cos(y)],u*3);let m=new Ne().setHSL(.55+Math.random()*.35,.6,.5);t.set([m.r,m.g,m.b],u*3),n[u]=.015+Math.random()*.035,s[u]=.08+Math.random()*.22,r[u]=Math.random()}hu=new qn(Yf(e,t,n,s,r),Kf()),Bs.add(hu),fr=new J(new rc(.09,.1,64),new wt({color:16777215,transparent:!0,opacity:.85,side:Rn,blending:Mn,depthWrite:!1})),fr.visible=!1,Bs.add(fr);let a=40,o=new Float32Array(a*3),c=new Float32Array(a*3).fill(1),l=new Float32Array(a).fill(.014),h=new Float32Array(a).fill(.9),d=new Float32Array(a);for(let u=0;u<a;u++)d[u]=u/a;Zr=new qn(Yf(o,c,l,h,d),Kf()),Zr.visible=!1,Bs.add(Zr),ao=new On(new Ye,new Qt({color:10406911,transparent:!0,opacity:.35,blending:Mn,depthWrite:!1})),Bs.add(ao)}var qf=null;function Kf(){return qf=qf||uM(),new rn({uniforms:{uTex:{value:qf},uScale:{value:300},uTime:{value:0}},vertexShader:dM,fragmentShader:fM,transparent:!0,depthWrite:!1,blending:Mn})}function Yf(i,e,t,n,s){let r=new Ye;return r.setAttribute("position",new Tt(i,3)),r.setAttribute("color",new Tt(e,3)),r.setAttribute("size",new Tt(t,1)),r.setAttribute("alpha",new Tt(n,1)),r.setAttribute("phase",new Tt(s,1)),r}function Xm(){if(!Bs)return;ur&&(Bs.remove(ur),ur.geometry.dispose(),ur.material.dispose(),ur=null);let i=Cn.length;if(_n.stars=i,!i)return;let e=new Float32Array(i*3),t=new Float32Array(i*3),n=new Float32Array(i),s=new Float32Array(i),r=new Float32Array(i);Cn.forEach((a,o)=>{e.set([a.pos.x,a.pos.y,a.pos.z],o*3);let c=du(a.k);t.set([c.r,c.g,c.b],o*3),n[o]=.07+(a.fit??50)/100*.15+(a.st?.04:0),s[o]=a.dim?.15:.75+(a.st?.25:0),r[o]=jf(a.p||String(o))}),ur=new qn(Yf(e,t,n,s,r),Kf()),Bs.add(ur),fu()}function fu(){if(!ao)return;let i=pr.get($r)||pr.get(oo),e=[];i&&Cn.filter(t=>t!==i).map(t=>[t,lM(i,t)]).sort((t,n)=>n[1]-t[1]).slice(0,5).forEach(([t])=>e.push(i.pos.x,i.pos.y,i.pos.z,t.pos.x,t.pos.y,t.pos.z)),ao.geometry.dispose(),ao.geometry=new Ye,ao.geometry.setAttribute("position",new mt(e,3))}function mM(){let i=Math.cos(bt.pitch);return new R(Math.sin(bt.yaw)*i,Math.sin(bt.pitch),Math.cos(bt.yaw)*i).multiplyScalar(bt.dist).add(bt.target)}function Zf(i,e,t){return cu.copy(i).project(fs),{x:(cu.x*.5+.5)*e,y:(-cu.y*.5+.5)*t,z:cu.z}}function uu(i,e,t){let n=i.clone().sub(bt.target),s=Math.cos(bt.yaw),r=Math.sin(bt.yaw),a=Math.cos(bt.pitch),o=Math.sin(bt.pitch),c=n.x*s-n.z*r,l=n.x*r+n.z*s,h=n.y*a-l*o,d=n.y*o+l*a,u=bt.dist-d,f=t*.9/Math.max(.2,u);return{x:e/2+c*f,y:t/2-h*f,z:u>.05?.5:2,s:f}}var Jf=performance.now();function jm(){if(!_n.mounted||(lu=requestAnimationFrame(jm),!hn.offsetParent))return;let i=performance.now(),e=Math.min(.05,(i-Jf)/1e3);Jf=i;let t=hn.clientWidth,n=hn.clientHeight;if(!t||!n)return;if(bt.tour&&Cn.length){if(bt.tourT+=e,bt.tourT>3.5){bt.tourT=0;let a=Cn.filter(o=>!o.dim).sort((o,c)=>(c.fit??0)-(o.fit??0)).slice(0,8);a.length&&(bt.tourI=(bt.tourI+1)%a.length,bt.goal.copy(a[bt.tourI].pos),co=Cn.indexOf(a[bt.tourI]))}bt.yaw+=e*.12}else bt.yaw+=e*.02;if(bt.target.lerp(bt.goal,1-Math.pow(.02,e)),Os)return gM(t,n,i/1e3);(hi.domElement.width!==Math.round(t*hi.getPixelRatio())||hi.domElement.height!==Math.round(n*hi.getPixelRatio()))&&(hi.setSize(t,n,!1),ro.setSize(t,n),fs.aspect=t/n,fs.updateProjectionMatrix()),fs.position.copy(mM()),fs.lookAt(bt.target);let s=i/1e3;[ur,hu,Zr].forEach(a=>{a&&(a.material.uniforms.uTime.value=s,a.material.uniforms.uScale.value=n/(2*Math.tan(ei.degToRad(fs.fov/2))))}),hu.rotation.y=s*.01;let r=pr.get(oo);if(fr.visible=Zr.visible=!!r,r){fr.position.copy(r.pos),fr.quaternion.copy(fs.quaternion);let a=1+Oc*1.6+.15*Math.sin(s*4);fr.scale.setScalar(a),fr.material.color.copy(du(r.k));let o=Zr.geometry.attributes.position,c=Zr.geometry.attributes.phase;for(let l=0;l<o.count;l++){let h=c.array[l]*Math.PI*2+s*(.8+Oc*3),d=.12+.05*Math.sin(s*2+l)+Oc*.08;o.setXYZ(l,r.pos.x+Math.cos(h)*d,r.pos.y+Math.sin(h*1.3)*d*.5,r.pos.z+Math.sin(h)*d)}o.needsUpdate=!0}ro.render(),Km(t,n,a=>Zf(a,t,n))}function gM(i,e,t){let n=hn.getContext("2d"),s=Math.min(2,window.devicePixelRatio||1);hn.width!==Math.round(i*s)&&(hn.width=Math.round(i*s),hn.height=Math.round(e*s)),n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,i,e),n.fillStyle="#04060b",n.fillRect(0,0,i,e),Cn.map(a=>({b:a,p:uu(a.pos,i,e)})).sort((a,o)=>o.p.s-a.p.s).forEach(({b:a,p:o})=>{let c=Math.max(1.5,(3+(a.fit??50)/100*6)*o.s/(e*.3)),l=du(a.k);n.globalAlpha=a.dim?.15:.9,n.fillStyle=`rgb(${l.r*255|0},${l.g*255|0},${l.b*255|0})`,n.beginPath(),n.arc(o.x,o.y,c,0,Math.PI*2),n.fill(),a.p===oo&&(n.strokeStyle="#fff",n.lineWidth=1.5,n.beginPath(),n.arc(o.x,o.y,c+4+Oc*8,0,Math.PI*2),n.stroke())}),n.globalAlpha=1,Km(i,e,a=>uu(a,i,e),n)}function Km(i,e,t,n){let s=n;if(!s){let d=Math.min(2,window.devicePixelRatio||1);(dr.width!==Math.round(i*d)||dr.height!==Math.round(e*d))&&(dr.width=Math.round(i*d),dr.height=Math.round(e*d)),s=dr.getContext("2d"),s.setTransform(d,0,0,d,0,0),s.clearRect(0,0,i,e)}let r=[],a=(d,u,f,g,y)=>{s.font=(y?"600 ":"")+Math.max(9,Math.min(12,i/90))+"px system-ui, sans-serif";let m=s.measureText(d).width+10,p=16;u=Math.max(4,Math.min(i-m-4,u)),f=Math.max(4,Math.min(e-p-4,f));for(let b=0;b<6&&r.some(_=>u<_.x+_.w&&_.x<u+m&&f<_.y+_.h&&_.y<f+p);b++)f+=p+2;r.some(b=>u<b.x+b.w&&b.x<u+m&&f<b.y+b.h&&b.y<f+p)||f>e-p-4||(r.push({x:u,y:f,w:m,h:p}),s.fillStyle="rgba(4,6,11,0.72)",s.fillRect(u,f,m,p),s.strokeStyle=g,s.globalAlpha=.6,s.strokeRect(u+.5,f+.5,m-1,p-1),s.globalAlpha=1,s.fillStyle="#e5e7eb",s.fillText(d,u+5,f+12))},o=Cn[co],c=pr.get(oo),l=pr.get($r),h=[];o&&h.push([o,!0]),c&&c!==o&&h.push([c,!0]),l&&l!==o&&l!==c&&h.push([l,!0]),Cn.filter(d=>!d.dim&&!h.some(u=>u[0]===d)).sort((d,u)=>(u.fit??0)-(d.fit??0)).slice(0,6).forEach(d=>h.push([d,!1])),h.forEach(([d,u])=>{let f=t(d.pos);if(f.z>1||f.z<-1)return;let g="#"+du(d.k).getHexString();a((d===c?"\u25B6 ":"")+d.n+(u?`  \xB7  ${Math.round(d.bpm||0)} BPM \xB7 ${d.keyName||""} \xB7 fit ${d.fit??"?"}`:""),f.x+10,f.y-8,g,u)}),s.font="600 9px system-ui, sans-serif",s.fillStyle="rgba(156,163,175,0.7)",s.fillText("ENERGY \u27F6",i-70,e-8),s.save(),s.translate(10,70),s.rotate(-Math.PI/2),s.fillText("BRIGHTER \u27F6",0,0),s.restore(),s.fillText("DARK \u25C2 MOOD \u25B8 BRIGHT",10,e-8),Cn.length||(s.font="13px system-ui, sans-serif",s.fillStyle="#9ca3af",s.textAlign="center",s.fillText("Add a folder of beats to see your galaxy",i/2,e/2),s.textAlign="left")}function Xf(i,e){let t=hn.clientWidth,n=hn.clientHeight,s=-1,r=484;return Cn.forEach((a,o)=>{let c=Os?uu(a.pos,t,n):Zf(a.pos,t,n);if(c.z>1)return;let l=(c.x-i)**2+(c.y-e)**2;a.p===$r&&(l*=.35),l<r&&(r=l,s=o)}),s}function Gm(){let i=null,e=0,t=n=>{let s=hn.getBoundingClientRect();return[n.clientX-s.left,n.clientY-s.top]};hn.addEventListener("pointerdown",n=>{i={x:n.clientX,y:n.clientY,shift:n.shiftKey},e=0,hn.setPointerCapture(n.pointerId),bt.tour=!1}),hn.addEventListener("pointermove",n=>{if(i){let o=n.clientX-i.x,c=n.clientY-i.y;if(i.x=n.clientX,i.y=n.clientY,e+=Math.abs(o)+Math.abs(c),i.shift){let l=new R(Math.cos(bt.yaw),0,-Math.sin(bt.yaw));bt.goal.addScaledVector(l,-o*.004*bt.dist).add(new R(0,c*.004*bt.dist,0))}else bt.yaw-=o*.006,bt.pitch=Math.max(-1.3,Math.min(1.3,bt.pitch+c*.005));return}let[s,r]=t(n),a=Xf(s,r);a!==co&&(co=a,hn.style.cursor=a>=0?"pointer":"grab",Wm(a>=0?Cn[a]:null))}),hn.addEventListener("pointerup",n=>{let s=e>4;if(i=null,s||performance.now()-Uc.t<450)return;let[r,a]=t(n),o=Xf(r,a);o>=0&&(Uc={i:o,t:performance.now()},$r=Cn[o].p,bt.goal.copy(Cn[o].pos),fu(),Vm(Cn[o]))}),hn.addEventListener("dblclick",n=>{let[s,r]=t(n),a=performance.now()-Uc.t<600&&Uc.i>=0?Uc.i:Xf(s,r);a>=0?qm(Cn[a]):_n.resetView()}),hn.addEventListener("wheel",n=>{n.preventDefault(),bt.dist=Math.max(.4,Math.min(9,bt.dist*(n.deltaY>0?1.1:1/1.1)))},{passive:!1})}_n.mount=(i,e,t={})=>{if(!(_n.mounted&&hn===i)){if(hn=i,dr=e,_n.mounted=!0,Os=!!t.flat,!Os&&!hi){try{hi=new li({canvas:hn,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{hi=null}!hi||!hi.getContext()?(hi=null,Os=!0):(hi.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),hi.setClearColor(263691,1),pM(),Xm(),ro=new or(hi),ro.addPass(new cr(Bs,fs)),zm=new qi(new he(256,256),.9,.55,.15),ro.addPass(zm),ro.addPass(new no),Gm())}else Os&&!_n._bound2d&&(_n._bound2d=!0,Gm());_n.mode=Os?"2d":"webgl",hn.dataset.mode=_n.mode,dr&&(dr.style.display=Os?"none":""),cancelAnimationFrame(lu),Jf=performance.now(),lu=requestAnimationFrame(jm)}};_n.unmount=()=>{_n.mounted=!1,cancelAnimationFrame(lu)};_n.setBeats=i=>{let e=hM(i);Cn=i.map((t,n)=>Object.assign({},t,{pos:e[n]})),pr=new Map(Cn.map(t=>[t.p,t])),_n.stars=Cn.length,co>=Cn.length&&(co=-1),Xm()};_n.setNow=(i,e)=>{i!==oo&&(oo=i||"",fu()),Oc=Math.max(0,Math.min(1,e||0))};_n.setSelected=i=>{if(i===$r)return;$r=i||"";let e=pr.get($r);e&&bt.goal.copy(e.pos),fu()};_n.onPick=i=>{Vm=i};_n.onHover=i=>{Wm=i};_n.onPlay=i=>{qm=i};_n.tour=i=>(bt.tour=i===void 0?!bt.tour:!!i,bt.tourT=9,bt.tour);_n.resetView=()=>{bt.yaw=.6,bt.pitch=.35,bt.dist=3.4,bt.goal.set(0,0,0),bt.tour=!1};_n.starScreen=i=>{let e=pr.get(i);if(!e||!hn)return null;let t=hn.clientWidth,n=hn.clientHeight;return Os?uu(e.pos,t,n):fs?Zf(e.pos,t,n):null};var Bc=new R;function Ii(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Bc.copy(e),Bc[n]=0,Bc.normalize();let l=.5*a/(a+o),h=1-Bc.angleTo(i)/c;return Math.sign(Bc[t])===1?h*l:o/(a+o)+l+l*(1-h)}var ps=class i extends Gt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new R,l=new R,h=new R(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,y=new R,m=.5/a;for(let p=0,b=0;p<d.length;p+=3,b+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/g)){case 0:y.set(1,0,0),f[b+0]=Ii(y,l,"z","y",r,n),f[b+1]=1-Ii(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),f[b+0]=1-Ii(y,l,"z","y",r,n),f[b+1]=1-Ii(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),f[b+0]=1-Ii(y,l,"x","z",r,e),f[b+1]=Ii(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),f[b+0]=1-Ii(y,l,"x","z",r,e),f[b+1]=1-Ii(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),f[b+0]=1-Ii(y,l,"x","y",r,e),f[b+1]=1-Ii(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),f[b+0]=Ii(y,l,"x","y",r,e),f[b+1]=1-Ii(y,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var bM="/models3d/crate_rig.glb",$f=null;function xM(){return $f||($f=new Promise((i,e)=>{let t=new us;t.setMeshoptDecoder(hr),t.load(bM,i,void 0,e)})),$f}var gu="Fast Ray the Engineer",pu=gu,Qf=new Set;function Jm(i){let e=i.trim().split(/\s+/);if(e.length<3&&i.length<14)return[i.toUpperCase(),""];let t=e.findIndex((n,s)=>s>0&&/^(the|da|tha|aka|a\.k\.a\.)$/i.test(n));return t<1&&(t=Math.ceil(e.length/2)),[e.slice(0,t).join(" ").toUpperCase(),e.slice(t).join(" ")]}function _M(i){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=uo(31),[s,r]=Jm(i);lo(t,s,512,r?440:512,Math.min(210,1500/Math.max(4,s.length)),ui[0],n,-.1),r&&ho(t,r,512-Math.min(380,r.length*26),650,110,"#ffe600",n,-.06);let a=new gn(e);return a.colorSpace=Bt,a.anisotropy=8,a.flipY=!1,a}function yM(i){let e=document.createElement("canvas");e.width=512,e.height=214;let t=e.getContext("2d");t.fillStyle="#f4f2ee",t.fillRect(0,0,512,214);let n=i.length>14?Jm(i):[i,""];t.fillStyle="#16161a",t.textAlign="center",t.textBaseline="middle";let s=n[1]?70:Math.min(120,1100/Math.max(6,i.length));t.font=`italic ${s}px "Segoe Print", "Brush Script MT", "Segoe Script", cursive`,n[1]?(t.fillText(n[0].charAt(0)+n[0].slice(1).toLowerCase(),256,70),t.fillText(n[1],256,150)):t.fillText(i,256,112);let r=new gn(e);return r.colorSpace=Bt,r}function vM(i){let e=document.createElement("canvas");e.width=2048,e.height=300;let t=e.getContext("2d"),n=uo(53);lo(t,i.toUpperCase(),1024,150,Math.min(190,3e3/Math.max(6,i.length)),ui[2],n,-.02);let s=new gn(e);return s.colorSpace=Bt,s.anisotropy=8,s}var ui=[["#ff2e88","#ffd400","#00e5ff"],["#7cff00","#ff6a00","#8a2be2"],["#00f0ff","#ff00c8","#fff200"],["#ff4500","#00ff9c","#ffe066"],["#c400ff","#00d4ff","#ff9900"]];function uo(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var Zm='"Impact", "Arial Black", "Haettenschweiler", sans-serif';function $m(i,e,t,n,s,r,a=120){i.fillStyle=s;for(let o=0;o<a;o++){let c=r()*Math.PI*2,l=Math.pow(r(),1.8)*n;i.globalAlpha=.15+r()*.35,i.fillRect(e+Math.cos(c)*l,t+Math.sin(c)*l,1.4,1.4)}i.globalAlpha=1}function lo(i,e,t,n,s,r,a,o=0){i.save(),i.translate(t,n),i.rotate(o),i.font=`${s}px ${Zm}`,i.textBaseline="middle",i.lineJoin="round";let c=e.split(""),l=0,h=[];c.forEach((g,y)=>{let m=i.measureText(g).width;h.push([l,(a()-.5)*s*.18,(a()-.5)*.18,g]),l+=m*.86});let d=l;i.translate(-d/2,0);let u=g=>h.forEach(([y,m,p,b])=>{i.save(),i.translate(y,m),i.rotate(p),g(b),i.restore()});for(let g=Math.round(s*.12);g>0;g-=2)u(y=>{i.fillStyle="#120018",i.fillText(y,g,g)});u(g=>{i.lineWidth=s*.22,i.strokeStyle="#05000a",i.strokeText(g,0,0)}),u(g=>{i.lineWidth=s*.11,i.strokeStyle=r[2],i.strokeText(g,0,0)});let f=i.createLinearGradient(0,-s/2,0,s/2);f.addColorStop(0,r[1]),f.addColorStop(.55,r[0]),f.addColorStop(1,r[0]),u(g=>{i.fillStyle=f,i.fillText(g,0,0)}),i.globalAlpha=.55,u(g=>{i.save(),i.beginPath(),i.rect(-s,-s*.55,s*3,s*.22),i.clip(),i.fillStyle="#fff",i.fillText(g,0,0),i.restore()}),i.globalAlpha=1;for(let g=0;g<c.length*.7;g++){let y=a()*d,m=s*(.2+a()*.6),p=s*(.03+a()*.04);i.fillStyle=r[0],i.fillRect(y,s*.32,p,m),i.beginPath(),i.arc(y+p/2,s*.32+m,p*.9,0,Math.PI*2),i.fill()}for(let g=0;g<3;g++){let y=a()*d,m=-s*.55+a()*s*.2,p=s*.12;i.fillStyle="#fff",i.beginPath();for(let b=0;b<8;b++){let _=b*Math.PI/4,x=b%2?p*.25:p;i.lineTo(y+Math.cos(_)*x,m+Math.sin(_)*x)}i.fill()}i.restore()}function ho(i,e,t,n,s,r,a,o=0){i.save(),i.translate(t,n),i.rotate(o),i.font=`italic ${s}px "Brush Script MT", "Segoe Script", cursive`,i.lineWidth=s*.08,i.strokeStyle=r,i.fillStyle=r,i.fillText(e,0,0),i.beginPath(),i.moveTo(0,s*.25),i.quadraticCurveTo(i.measureText(e).width*.5,s*.55,i.measureText(e).width*1.05,s*.1),i.stroke(),i.restore()}function MM(i,e,t,n,s,r,a){i.save(),i.translate(e,t),i.rotate(a),i.fillStyle="#e8172b",i.fillRect(-n/2,-s/2,n,s),i.fillStyle="#fff",i.fillRect(-n/2+4,-s/2+s*.36,n-8,s*.56),i.fillStyle="#fff",i.font=`bold ${s*.17}px Arial`,i.textAlign="center",i.fillText("HELLO",0,-s/2+s*.17),i.font=`${s*.09}px Arial`,i.fillText("my name is",0,-s/2+s*.29),ho(i,"Fast Ray",-n*.36,s*.18,s*.3,"#111",r,-.05),i.restore()}function mu(i,e,t,n="silver",s=["BILLET","AUDIO"],r=!0){let a=document.createElement("canvas");a.width=i,a.height=e;let o=a.getContext("2d"),c=uo(t);if(n==="silver"){let d=o.createLinearGradient(0,0,i,e);d.addColorStop(0,"#9aa0a6"),d.addColorStop(.5,"#c9ced3"),d.addColorStop(1,"#8b9096"),o.fillStyle=d}else o.fillStyle=n==="black"?"#141416":n;o.fillRect(0,0,i,e);for(let d=0;d<e;d+=2)o.globalAlpha=.05+c()*.05,o.fillStyle=c()>.5?"#fff":"#000",o.fillRect(0,d,i,1);o.globalAlpha=1;for(let d=0;d<40;d++){o.strokeStyle=`rgba(0,0,0,${.1+c()*.2})`,o.lineWidth=.5+c(),o.beginPath();let u=c()*i,f=c()*e;o.moveTo(u,f),o.lineTo(u+(c()-.5)*60,f+(c()-.5)*20),o.stroke()}let l=ui[t%ui.length];for(let d=0;d<5;d++)$m(o,c()*i,c()*e,30+c()*60,ui[(t+d)%ui.length][c()>.5?0:2],c,260);s.forEach((d,u)=>lo(o,d,i*(.32+.36*u)+(c()-.5)*i*.08,e*(.42+.22*u),Math.min(i/(d.length*.62),e*.32),ui[(t+u*2)%ui.length],c,(c()-.5)*.25)),r&&(ho(o,"Fast Ray",i*.06,e*.12,e*.09,l[2],c,-.08),ho(o,"B.A. '84",i*.66,e*.9,e*.08,"#ffffff",c,.05),MM(o,i*.86,e*.18,i*.13,e*.2,c,.12));let h=new gn(a);return h.colorSpace=Bt,h.anisotropy=8,h}function Ym(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=uo(t);s.fillStyle="#060606",s.beginPath(),s.arc(256,256,256,0,Math.PI*2),s.fill();for(let c=100;c<254;c+=1.5)s.strokeStyle=`rgba(255,255,255,${.015+r()*.035})`,s.beginPath(),s.arc(256,256,c,0,Math.PI*2),s.stroke();s.strokeStyle="rgba(255,255,255,0.12)",s.lineWidth=2,[140,190,225].forEach(c=>{s.beginPath(),s.arc(256,256,c,0,Math.PI*2),s.stroke()}),s.fillStyle=e,s.beginPath(),s.arc(256,256,92,0,Math.PI*2),s.fill(),s.fillStyle="rgba(0,0,0,0.75)",s.textAlign="center",s.font=`bold 20px ${Zm}`,s.fillText("BILLET AUDIO",256,200),s.font="bold 15px Arial";let a=(i||"\u2014 no record \u2014").slice(0,22);s.fillText(a,256,306),s.font="11px Arial",s.fillText("FAST RAY RECORDS \xB7 33\u2153",256,326),s.fillStyle="#ddd",s.beginPath(),s.arc(256,256,7,0,Math.PI*2),s.fill();let o=new gn(n);return o.colorSpace=Bt,o}function EM(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=uo(i);t.fillStyle="#111",t.beginPath(),t.arc(256,256,256,0,Math.PI*2),t.fill(),lo(t,"FAST RAY",256,256,92,ui[(i+1)%ui.length],n,-.12);let s=new gn(e);return s.colorSpace=Bt,s}function SM(){let i=document.createElement("canvas");i.width=1024,i.height=32;let e=i.getContext("2d");e.fillStyle="#b8bcc0",e.fillRect(0,0,1024,32);for(let n=0;n<3;n++)for(let s=0;s<180;s++)e.fillStyle="#2a2d31",e.fillRect(s*1024/180,3+n*10,2.4,6);let t=new gn(i);return t.wrapS=$i,t}function TM(i){let e=document.createElement("canvas");e.width=2048,e.height=1024;let t=e.getContext("2d"),n=uo(i);t.fillStyle="#2b2522",t.fillRect(0,0,2048,1024);for(let r=0;r<1024;r+=48)for(let a=r/48%2?-60:0;a<2048;a+=120){let o=30+n()*25;t.fillStyle=`rgb(${o+40},${o+12},${o})`,t.fillRect(a+3,r+3,114,42)}for(let r=0;r<10;r++)$m(t,n()*2048,n()*1024,80+n()*120,ui[r%ui.length][r%3],n,900);lo(t,"BILLET AUDIO",1024,560,210,ui[0],n,-.04),lo(t,"FAST RAY",1540,820,130,ui[2],n,.06),ho(t,"the engineer",230,830,66,"#ffe600",n,-.06),ho(t,"est. '84",1700,180,60,"#00e5ff",n,.04);let s=new gn(e);return s.colorSpace=Bt,s}var ep=class{constructor(e,t,n){if(this.canvas=e,this.overlay=t,this.mode=n,this.handlers={},this.state={decks:[{},{}]},this.renderer=new li({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),!this.renderer.getContext())throw new Error("no WebGL");this.renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),this.renderer.setClearColor(657160,1),this.renderer.toneMapping=Qn,this.renderer.toneMappingExposure=.95,this.scene=new Un,this.scene.fog=new zo(657160,3,9),this.camera=new jt(38,1,.01,50),this.cam=n==="mini"?{yaw:0,pitch:1.05,dist:.62,target:new R(0,.06,0)}:n==="face"?{yaw:0,pitch:.42,dist:1.38,target:new R(0,.14,-.08)}:{yaw:0,pitch:.72,dist:.8,target:new R(0,.04,.03)},this.home={...this.cam,target:this.cam.target.clone()},this.expl=0,this.explGoal=0,this.parts=[],this.decks=[],this.light(),n==="mini"?this.decks.push(this.turntable(0,new R(0,0,0),11)):(this.decks.push(this.turntable(0,new R(-.36,0,0),11)),this.decks.push(this.turntable(1,new R(.36,0,0),23)),this.mixer=this.battleMixer(new R(0,0,0)),this.table(),n==="face"&&this.wall()),this.composer=new or(this.renderer),this.composer.addPass(new cr(this.scene,this.camera)),this.composer.addPass(new qi(new he(256,256),.55,.4,2.2)),this.ray=new as,this.bindInput(),this.t0=performance.now(),this.alive=!0,this.raf=requestAnimationFrame(()=>this.frame()),Qf.add(this),n!=="mini"&&xM().then(s=>{this.alive&&this.attachModel(s.scene.clone(!0))}).catch(s=>console.info("Crate 3D model not installed - using the code-built rig.",s&&s.message))}attachModel(e){this.decks.forEach(u=>this.scene.remove(u.g)),this.mixer&&this.scene.remove(this.mixer.g),this.parts=[],this.model=e,e.position.set(0,-.02,.19),this.scene.add(e),e.updateMatrixWorld(!0);let t=u=>e.getObjectByName(u),n=new R;if(!this.envTex){let u=new Ci(this.renderer);this.envTex=u.fromScene(new ds,.04).texture,u.dispose()}this.scene.environment=this.envTex,this.scene.traverse(u=>{u.isSpotLight&&(u.intensity*=.5)});let s=this.composer.passes.find(u=>u instanceof qi);s&&(s.threshold=3.2),e.traverse(u=>{u.isMesh&&u.material&&(Array.isArray(u.material)?u.material:[u.material]).forEach(g=>{if(g.map&&(g.map.anisotropy=8),"metalness"in g){if(g.metalnessMap||g.roughnessMap)g.metalnessMap=null,g.roughnessMap=null,g.metalness=.35,g.roughness=.55;else if(/^record/.test(g.name)){g.metalness=0,g.roughness=.72,g.envMapIntensity=.04;return}else g.metalness=Math.min(g.metalness,.5),g.roughness=Math.max(g.roughness,.45);g.envMapIntensity=.35,g.needsUpdate=!0}})});let r=u=>{let f=0,g=new gt().copy(u.matrixWorld).invert();return u.traverse(y=>{if(!y.isMesh)return;let m=y.geometry.attributes.position,p=new gt().multiplyMatrices(g,y.matrixWorld);for(let b=0;b<m.count;b+=3)n.fromBufferAttribute(m,b).applyMatrix4(p),f=Math.max(f,Math.hypot(n.x,n.z))}),f},a=u=>{let f=new ln().setFromObject(u);return(f.max.x-f.min.x)/2},o=new wt({visible:!1});this.decks=["a","b"].map((u,f)=>{let g=t("spin_"+u),y=t("arm_"+u),m=t("plinth_"+u),p=t("record_"+u),b=new ln().setFromObject(m),_=new J(new Gt(.07,.03,.05),o);_.position.set(b.min.x+.06,b.max.y-.01,b.max.z-.04),_.userData.action=["play",f],this.scene.add(_);let x=null;return t("slipmat_name_"+u)?.traverse(E=>{E.isMesh&&!x&&(x=E)}),this.addPart(g,"PLATTER \xB7 SLIPMAT \xB7 VINYL",new R(0,.22,0)),this.addPart(y,"TONEARM",new R(.06,.16,-.06)),this.addPart(m,f?"DECK B":"DECK A \xB7 BILLET AUDIO WORKS",new R(0,0,0)),{g:m,platter:new Kt,slip:new Kt,record:g,rec:p,recMat:null,arm:y,start:_,startMat:new tt,pcap:t("pitch_"+u),nameMesh:x,L:r(y),R:p?a(p):.12,spinAng:0,armAng:0,name:null,key:null}});let c=[];for(let u=1;u<=12;u++){let f=t("knob_"+String(u).padStart(2,"0"));f&&c.push(f)}let l=t("crossfader");l&&(l.userData.action=["xfade"]),this.mixer={g:t("mixer"),knobs:c,caps:[t("fader_a"),t("fader_b")],xcap:l,leds:[[],[]]},this.addPart(this.mixer.g,"BATTLE MIXER",new R(0,0,0)),[...c,...this.mixer.caps,l,...this.decks.map(u=>u.pcap)].forEach(u=>u&&this.addPart(u,"",new R(0,.12,0)));let h=(u,f,g,y,m,p)=>{let b=new J(new Bn(u,f),new tt({map:p,transparent:!0,roughness:.9,color:13619151,envMapIntensity:.1,polygonOffset:!0,polygonOffsetFactor:-2}));return b.position.set(g,y,m),e.add(b),b};this.sticker=h(.066,.032,-.0125,.0595,.0012,null);let d=new ln().setFromObject(t("plinth_b"));e.worldToLocal(d.min),e.worldToLocal(d.max),this.deckTag=h((d.max.x-d.min.x)*.85,.05,(d.min.x+d.max.x)/2,d.min.y+(d.max.y-d.min.y)*.5,d.max.z+.0015,null),this.addPart(this.sticker,"",new R(0,0,0)),this.addPart(this.deckTag,"",new R(0,0,0)),this.applyName(),(this.state.decks||[]).forEach((u,f)=>{this.decks[f]&&(this.decks[f].name=null,this.setRecord(f,u.name||"",u.keyHex))})}addPart(e,t,n){e&&(e.userData.home=e.position.clone(),e.userData.explode=n,e.userData.label=t,this.parts.push(e))}applyName(){if(!this.model)return;let e=pu||gu,t=(n,s)=>{n&&(n.map&&n.map.dispose(),n.map=s,n.transparent=!0,n.needsUpdate=!0)};this.decks.forEach(n=>n.nameMesh&&t(n.nameMesh.material,_M(e))),t(this.sticker.material,yM(e)),this.sticker.material.transparent=!1,t(this.deckTag.material,vM(e))}armAngleFor(e,t){let n=e.arm.position,s=e.record.position,r=s.x-n.x,a=s.z-n.z,o=Math.hypot(r,a),c=Math.max(-o,Math.min(o,(e.L*e.L+o*o-t*t)/(2*e.L))),l=Math.atan2(r,a),h=Math.acos(c/o),d=l+h,u=l-h;return Math.abs(d)<Math.abs(u)?d:u}updateModel(e,t){let n=this.state;this.decks.forEach((o,c)=>{let l=(n.decks||[])[c]||{};l.playing&&!l.scratching&&(o.spinAng-=e*(33.333/60)*2*Math.PI*(l.speed||1)),o.record.rotation.y=o.spinAng;let h=Math.max(0,Math.min(1,l.progress||0)),d=l.name?l.playing||l.progress>0?this.armAngleFor(o,o.R*(.95-.58*h)):this.armAngleFor(o,o.R*1.02):0;if(o.armAng+=(d-o.armAng)*(1-Math.pow(.05,e)),o.arm.rotation.y=o.armAng,o.pcap&&o.pcap.userData.home){let u=o.pcap.userData,f=(u.travel_min+u.travel_max)/2,g=(u.travel_max-u.travel_min)/2;o.pcap.userData.home.z=-(f-Math.max(-1,Math.min(1,(l.pitch||0)/16))*g)}});let s=this.mixer,r=s.xcap;if(r&&r.userData.home){let o=r.userData;r.userData.home.x=o.travel_min+(n.xfade??.5)*(o.travel_max-o.travel_min)}(n.vol||[.8,.8]).forEach((o,c)=>{let l=s.caps[c];if(l&&l.userData.home){let h=l.userData;l.userData.home.z=-(h.travel_min+o*(h.travel_max-h.travel_min))}});let a=o=>s.knobs.filter(c=>c.userData.column===o).sort((c,l)=>c.userData.row-l.userData.row);(n.eq||[[0,0,0],[0,0,0]]).forEach((o,c)=>{let l=a(c?4:1);o.forEach((h,d)=>{l[d+1]&&(l[d+1].rotation.y=-(h/26)*2.4)})})}xfadeAt(e){if(this.model&&this.mixer.xcap){let t=this.mixer.xcap.userData,n=this.model.worldToLocal(new R(e,0,0));return Math.max(0,Math.min(1,(n.x-t.travel_min)/(t.travel_max-t.travel_min)))}return Math.max(0,Math.min(1,(e-this.mixer.g.position.x+.065)/.13))}on(e,t){return this.handlers[e]=t,this}emit(e,...t){this.handlers[e]&&this.handlers[e](...t)}light(){this.scene.add(new Gr(16769988,2363440,1.1));let e=new $n(16773600,1.2);e.position.set(-.8,1.6,1.2),this.scene.add(e);let t=new Vr(16769200,30,6,.8,.6,1.4);t.position.set(.6,2.2,1.4),t.target.position.set(0,0,0),this.scene.add(t,t.target);let n=new Xn(16723592,2.2,3);n.position.set(-1.2,.5,-.6),this.scene.add(n);let s=new Xn(58879,2.2,3);s.position.set(1.2,.5,-.6),this.scene.add(s)}part(e,t,n,s){return e.userData.home=e.position.clone(),e.userData.explode=n,e.userData.label=t,(s||this.scene).add(e),this.parts.push(e),e}turntable(e,t,n){let s=new st;s.position.copy(t),this.scene.add(s);let r=.46,a=.36,o=.075,c=mu(1024,800,n,e===0?"silver":"black",e===0?["BILLET","AUDIO"]:["FAST","RAY"]),l=mu(1024,180,n+5,e===0?"silver":"black",[e===0?"B.A.":"F.R."],!1),h=new tt({map:c,metalness:e===0?.55:.25,roughness:.45}),d=new tt({map:l,metalness:.4,roughness:.5}),u=new J(new ps(r,o,a,4,.012),[d,d,h,d,d,d]);u.position.y=o/2,this.part(u,"PLINTH (cast, 80s silver-black)",new R(0,0,0),s),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([ft,xt])=>{let _t=new J(new sn(.03,.034,.02,24),new tt({color:1710618,roughness:.9}));_t.position.set(ft*(r/2-.05),-.008,xt*(a/2-.05)),u.add(_t),_t.position.y-=o/2});let f=-.05,g=0,y=new st;y.position.set(f,o,g);let m=SM(),p=new J(new sn(.152,.152,.022,96,1,!0),new tt({map:m,metalness:.85,roughness:.25}));p.position.y=.011,y.add(p);let b=new J(new gi(.152,96),new tt({color:2829102,metalness:.6,roughness:.4}));b.rotation.x=-Math.PI/2,b.position.y=.022,y.add(b),this.part(y,"PLATTER (direct drive, strobe dots)",new R(0,.12,0),s);let _=new J(new sn(.149,.149,.003,96),[new tt({color:1118481,roughness:1}),new tt({map:EM(n),roughness:.95}),new tt({color:1118481})]);_.position.set(f,o+.0245,g),this.part(_,"SLIPMAT (FAST RAY)",new R(0,.24,0),s);let x=new tt({map:Ym("","#555",n),roughness:.28,metalness:.15}),E=new J(new sn(.15,.15,.0025,128),[new tt({color:328965,roughness:.3}),x,new tt({color:328965})]);E.position.set(f,o+.0275,g),this.part(E,"VINYL",new R(0,.36,0),s);let S=new J(new sn(.0035,.0035,.02,12),new tt({color:14540253,metalness:1,roughness:.2}));S.position.y=.01,E.add(S);let C=new st;C.position.set(.16,o+.03,-.12);let v=new tt({color:14212578,metalness:1,roughness:.18}),A=new J(new sn(.03,.034,.03,32),new tt({color:2236964,metalness:.7,roughness:.35}));A.position.y=-.015,C.add(A);let I=new st;C.add(I);let F=new ns([new R(0,.012,.03),new R(0,.012,-.03),new R(-.03,.012,.09),new R(-.08,.012,.17),new R(-.13,.012,.215)]),k=new J(new kr(F,40,.0045,10),v);I.add(k);let z=new J(new sn(.016,.016,.03,24),v);z.rotation.x=Math.PI/2,z.position.set(0,.012,-.055),I.add(z);let O=new J(new Gt(.02,.006,.04),new tt({color:1118481,metalness:.5,roughness:.4}));O.position.set(-.135,.01,.225),O.rotation.y=.35,I.add(O);let V=new J(new Gt(.014,.012,.018),new tt({color:16723592,emissive:3342353,roughness:.5}));V.position.set(-.137,0,.232),V.rotation.y=.35,I.add(V);let K=new J(new sn(.004,.004,.035,8),v);K.position.set(.02,-.005,.12),C.add(K),this.part(C,"TONEARM (S-shape, counterweight)",new R(.12,.18,-.08),s);let Y=new tt({color:2894895,metalness:.4,roughness:.45,emissive:0}),fe=new J(new ps(.055,.012,.04,2,.004),Y);fe.position.set(-.185,o+.006,.14),s.add(fe),fe.userData.action=["play",e];let $=new J(new ps(.026,.008,.016,2,.003),Y.clone());$.position.set(-.13,o+.004,.15),s.add($);let le=$.clone();le.position.x=-.098,s.add(le);let ce=new J(new Gt(.008,.002,.13),new tt({color:328965}));ce.position.set(.19,o+.001,.07),s.add(ce);let Xe=new J(new ps(.024,.014,.016,2,.003),new tt({color:1776411,metalness:.3,roughness:.5}));Xe.position.set(.19,o+.008,.07),s.add(Xe);let De=new J(new sn(.012,.012,.02,16),new tt({color:3346688,emissive:16726784,emissiveIntensity:.4}));return De.position.set(-.2,o+.01,-.15),s.add(De),{g:s,platter:y,slip:_,record:E,recMat:x,arm:I,start:fe,startMat:Y,pcap:Xe,lamp:De,H:o,px:f,pz:g,spinAng:0,armAng:-.2,name:null,key:null}}battleMixer(e){let t=new st;t.position.copy(e),this.scene.add(t);let n=.22,s=.34,r=.085,a=new tt({map:mu(512,800,37,"black",["B.A."],!1),metalness:.35,roughness:.5}),o=new tt({color:1579035,metalness:.4,roughness:.5}),c=new J(new ps(n,r,s,4,.01),[o,o,a,o,o,o]);c.position.y=r/2,this.part(c,"BATTLE MIXER (2 channels)",new R(0,0,0),t);let l=new st;l.position.y=r,this.part(l,"FADERS, EQ & LEDs",new R(0,.2,0),t);let h=new tt({color:1118481,metalness:.2,roughness:.5}),d=[];[-.05,.05].forEach((p,b)=>[-.13,-.095,-.06].forEach((_,x)=>{let E=new st;E.position.set(p,0,_);let S=new J(new sn(.011,.013,.016,24),h);S.position.y=.008,E.add(S);let C=new J(new Gt(.002,.002,.009),new tt({color:16777215,emissive:6710886}));C.position.set(0,.017,-.006),E.add(C),l.add(E),d.push(E)}));let u=[],f=[];[-.05,.05].forEach(p=>{let b=new J(new Gt(.006,.002,.11),new tt({color:328965}));b.position.set(p,.001,.03),l.add(b);let _=new J(new ps(.022,.016,.014,2,.003),new tt({color:15921906,roughness:.35}));_.position.set(p,.008,.03),l.add(_),f.push(_)});let g=new J(new Gt(.15,.002,.006),new tt({color:328965}));g.position.set(0,.001,.135),l.add(g);let y=new J(new ps(.018,.018,.026,2,.004),new tt({color:16723592,roughness:.4,emissive:2228240}));y.position.set(0,.009,.135),l.add(y),y.userData.action=["xfade"];let m=[[],[]];return[-.012,.012].forEach((p,b)=>{for(let _=0;_<10;_++){let x=_>7?16718362:_>5?16765952:2752362,E=new J(new Gt(.01,.003,.006),new tt({color:1118481,emissive:x,emissiveIntensity:.05}));E.position.set(p,.002,.08-_*.009),l.add(E),m[b].push(E)}}),{g:t,knobs:d,caps:f,xcap:y,leds:m}}table(){let e=new J(new Gt(1.5,.04,.6),new tt({color:1709074,roughness:.85}));e.position.y=-.04,this.scene.add(e);let t=new J(new Bn(12,12),new tt({color:854538,roughness:1}));t.rotation.x=-Math.PI/2,t.position.y=-.75,this.scene.add(t)}wall(){let e=new J(new Bn(3.4,1.7),new tt({map:TM(7),roughness:.95}));e.position.set(0,.55,-.75),this.scene.add(e)}setRecord(e,t,n){let s=this.decks[e];if(!s||s.name===t&&s.key===n)return;if(s.name=t,s.key=n,!s.recMat){s.rec&&(s.rec.visible=!!t);return}let r=s.recMat.map;s.recMat.map=Ym(t,n||"#555",11+e*7),s.recMat.needsUpdate=!0,r&&r.dispose(),s.record.visible=!!t}setState(e){this.state=Object.assign(this.state,e),(e.decks||[]).forEach((t,n)=>{this.decks[n]&&this.setRecord(n,t.name||"",t.keyHex)})}explode(e){return this.explGoal=e===void 0?this.explGoal?0:1:e?1:0,!!this.explGoal}resetView(){Object.assign(this.cam,{yaw:this.home.yaw,pitch:this.home.pitch,dist:this.home.dist}),this.cam.target.copy(this.home.target)}bindInput(){let e=this.canvas,t=null,n=o=>{let c=e.getBoundingClientRect();return new he((o.clientX-c.left)/c.width*2-1,-(o.clientY-c.top)/c.height*2+1)},s=o=>(this.ray.setFromCamera(n(o),this.camera),this.ray.intersectObjects(this.scene.children,!0)[0]),r=(o,c)=>{this.ray.setFromCamera(n(o),this.camera);let l=c.record.getWorldPosition(new R),h=new R;return this.ray.ray.intersectPlane(new Vn(new R(0,1,0),-l.y),h)?Math.atan2(h.z-l.z,h.x-l.x):null};e.addEventListener("pointerdown",o=>{e.setPointerCapture(o.pointerId);let c=s(o),l=-1;c&&this.decks.forEach((d,u)=>{let f=c.object;for(;f;)(f===d.record||f===d.slip||f===d.platter)&&(l=u),f=f.parent});let h=null;if(c){let d=c.object;for(;d&&!h;)h=d.userData.action,d=d.parent}if(h&&h[0]==="play"){this.emit("play",h[1]),t=null;return}if(h&&h[0]==="xfade"){t={kind:"xfade"};return}if(l>=0&&!this.explGoal){let d=r(o,this.decks[l]);t={kind:"scratch",deck:l,a:d},this.emit("scratch",l,!0,0);return}t={kind:"orbit",x:o.clientX,y:o.clientY}}),e.addEventListener("pointermove",o=>{if(t){if(t.kind==="orbit")this.cam.yaw-=(o.clientX-t.x)*.006,this.cam.pitch=Math.max(.12,Math.min(1.45,this.cam.pitch+(o.clientY-t.y)*.005)),t.x=o.clientX,t.y=o.clientY;else if(t.kind==="scratch"){let c=r(o,this.decks[t.deck]);if(c==null||t.a==null){t.a=c;return}let l=c-t.a;l>Math.PI&&(l-=2*Math.PI),l<-Math.PI&&(l+=2*Math.PI),t.a=c,this.decks[t.deck].spinAng-=l,this.emit("scratch",t.deck,!0,-l/(2*Math.PI)*1.8)}else if(t.kind==="xfade"&&this.mixer){this.ray.setFromCamera(n(o),this.camera);let c=new R,l=this.mixer.xcap.getWorldPosition(new R).y;this.ray.ray.intersectPlane(new Vn(new R(0,1,0),-l),c)&&this.emit("xfade",this.xfadeAt(c.x))}}});let a=()=>{t&&t.kind==="scratch"&&this.emit("scratch",t.deck,!1,0),t=null};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("wheel",o=>{o.preventDefault(),this.cam.dist=Math.max(.35,Math.min(4,this.cam.dist*(o.deltaY>0?1.08:1/1.08)))},{passive:!1}),e.addEventListener("dblclick",o=>{s(o)||this.resetView()})}frame(){if(!this.alive||(this.raf=requestAnimationFrame(()=>this.frame()),!this.canvas.offsetParent||this.paused))return;let e=performance.now(),t=Math.min(.05,(e-(this.last||e))/1e3);this.last=e;let n=(e-this.t0)/1e3,s=this.canvas.clientWidth,r=this.canvas.clientHeight;if(!s||!r)return;let a=this.renderer.getPixelRatio();(this.canvas.width!==Math.round(s*a)||this.canvas.height!==Math.round(r*a))&&(this.renderer.setSize(s,r,!1),this.composer.setSize(s,r),this.camera.aspect=s/r,this.camera.updateProjectionMatrix()),this.mode==="face"&&!this.dragging&&(this.cam.yaw=Math.sin(n*.12)*.35);let o=this.mode==="mini"?1:Math.max(1,2.3/this.camera.aspect),c=Math.cos(this.cam.pitch),l=this.cam.dist*o*(1+.35*this.expl);this.camera.position.set(Math.sin(this.cam.yaw)*c,Math.sin(this.cam.pitch),Math.cos(this.cam.yaw)*c).multiplyScalar(l).add(this.cam.target).add(new R(0,.12*this.expl,0)),this.camera.lookAt(this.cam.target),this.expl+=(this.explGoal-this.expl)*(1-Math.pow(.004,t));let h=this.expl*this.expl*(3-2*this.expl);if(this.parts.forEach(u=>u.position.copy(u.userData.home).addScaledVector(u.userData.explode,h)),this.model){this.updateModel(t,n),this.parts.forEach(u=>u.position.copy(u.userData.home).addScaledVector(u.userData.explode,h)),this.composer.render(),this.drawLabels(s,r);return}let d=this.state;if(this.decks.forEach((u,f)=>{let g=(d.decks||[])[f]||{};g.playing&&!g.scratching&&(u.spinAng-=t*(33.333/60)*2*Math.PI*(g.speed||1)),u.record.rotation.y=u.spinAng,u.slip.rotation.y=u.spinAng,u.platter.rotation.y=u.spinAng*(g.scratching?.2:1);let y=g.name?g.playing||g.progress>0?.2+.28*Math.max(0,Math.min(1,g.progress||0)):.06:-.22;u.armAng+=(y-u.armAng)*(1-Math.pow(.05,t)),u.arm.rotation.y=u.armAng,u.startMat.emissive.setHex(g.playing?2293606:0),u.startMat.emissiveIntensity=g.playing?1.8:0,u.lamp.material.emissiveIntensity=g.playing?5+.8*Math.sin(n*30):.25,u.pcap.position.z=.07-(g.pitch||0)/16*.055}),this.mixer){let u=this.mixer;u.xcap.position.x=((d.xfade??.5)-.5)*.13,(d.vol||[.8,.8]).forEach((f,g)=>{u.caps[g].position.z=.03+.05-f*.1}),(d.eq||[[0,0,0],[0,0,0]]).forEach((f,g)=>f.forEach((y,m)=>{u.knobs[g*3+m].rotation.y=-(y/26)*2.4})),[0,1].forEach(f=>{let g=Math.min(1,((d.decks||[])[f]||{}).level*1.6||0);u.leds[f].forEach((y,m)=>{y.material.emissiveIntensity=m/10<g?6:.05})})}this.composer.render(),this.drawLabels(s,r)}drawLabels(e,t){let n=this.overlay;if(!n)return;let s=Math.min(2,window.devicePixelRatio||1);n.width!==Math.round(e*s)&&(n.width=Math.round(e*s),n.height=Math.round(t*s));let r=n.getContext("2d");if(r.setTransform(s,0,0,s,0,0),r.clearRect(0,0,e,t),this.expl<.3)return;r.globalAlpha=Math.min(1,(this.expl-.3)/.4),r.font="600 10px system-ui, sans-serif";let a=[];this.parts.forEach(o=>{if(!o.userData.label)return;let c=o.getWorldPosition(new R).project(this.camera);if(c.z>1)return;let l=(c.x*.5+.5)*e+14,h=(-c.y*.5+.5)*t-8,d=r.measureText(o.userData.label).width+10;l=Math.max(4,Math.min(e-d-4,l)),h=Math.max(4,Math.min(t-20,h));for(let u=0;u<6&&a.some(f=>l<f.x+f.w&&f.x<l+d&&h<f.y+16&&f.y<h+16);u++)h+=17;a.push({x:l,y:h,w:d}),r.fillStyle="rgba(8,5,10,0.8)",r.fillRect(l,h,d,16),r.strokeStyle="#ff2e88",r.strokeRect(l+.5,h+.5,d-1,15),r.fillStyle="#fff",r.fillText(o.userData.label,l+5,h+11.5)}),r.globalAlpha=1}dispose(){this.alive=!1,Qf.delete(this),cancelAnimationFrame(this.raf),this.renderer.dispose()}};window.crateRig={create(i,e,t){try{return new ep(i,e,t||"dj")}catch(n){return console.warn("rig unavailable",n),null}},graffitiTexture:mu,setName(i){return pu=String(i||"").trim().slice(0,32)||gu,Qf.forEach(e=>e.applyName()),pu},getName(){return pu},defaultName:gu};var tp={stage:{k:[[-.08388,.13147,.13845,.21609,.66903,.71113,.01107],[-.04964,.13979,.11572,.27994,.67253,.68508,.01053],[-.01612,.14851,.09103,.24625,.84906,.46739,.00998],[-.06086,.11019,.15665,.31267,.68073,.66246,.00971],[-.02756,.11782,.13413,.22351,.69267,.68575,.00955],[.00587,.12423,.10951,.22427,.70753,.67015,.01097],[.11731,.11438,.07955,.40477,.80002,.44287,.01057],[.15133,.12186,.05472,.44726,.72123,.52895,.01045],[.18301,.12968,.0327,.39283,.80162,.45066,.01072]],t:[[-.03314,.07667,.18008,.16779,-.66822,.7248,.00801],[-.01177,.08164,.16559,-.08399,-.39337,.91553,.00813],[.00954,.08731,.14641,-.76863,-.08626,.63385,.00829],[.03361,.09262,.12984,-.24765,-.50464,.82705,.00844],[.05649,.09857,.11475,.08985,-.40104,.91165,.00859],[.07818,.10662,.09824,-.27943,.01146,.9601,.00874]]},land:{k:[[-.0793,.13705,.1462,.84794,-.52828,-.04383,.00947],[-.03699,.1402,.13434,.76164,-.34073,.55119,.00861],[-.06459,.09352,.17505,.26261,.41426,.87145,.00874],[-.02381,.09645,.15759,.20459,.46508,.86131,.0083],[.11153,.16005,.05632,.30997,.51775,.79741,.01068],[.15634,.16269,.04,.40628,.51655,.75373,.00989],[.13005,.08625,.09562,.11651,.24989,.96124,.01219],[.17305,.0907,.07601,.37819,.51402,.76991,.01017],[.23281,.12185,-.05362,.39057,.13019,.91132,.00994]],t:[[.00152,.04291,.16053,.5857,.27659,.76187,.00675],[.02529,.04455,.15751,.19612,-.78446,.58835,.00677],[.04858,.04686,.14711,-.28579,-.14341,.9475,.00688],[.07129,.04671,.13645,.22642,-.76159,.60722,.007],[.09514,.04798,.12732,.47848,-.49391,.72603,.00711],[.11656,.0482,.11643,-.20357,-.7785,.59372,.00724]]},loft:{k:[[-.06304,.12577,.17888,.29714,.53679,.78966,.00872],[-.02961,.13199,.1565,.33083,.60829,.72148,.0097],[.00352,.13937,.1324,.20472,.55507,.80622,.01344],[-.04563,.09781,.19493,.35273,.75197,.55689,.0096],[-.01319,.10524,.16914,.39967,.64429,.65204,.01358],[.02134,.11245,.1472,.39566,.67892,.61848,.00905],[.14772,.16703,.03452,-.24788,-.22647,.94195,.01264],[.16444,.14068,.04989,-.20331,.21833,.95446,.01375],[.18154,.11272,.06808,-.57025,-.10227,.81508,.01353]],t:[[-.03284,.0633,.19809,-.06555,.22881,.97126,.00744],[-.01463,.07079,.18166,-.20314,.81254,.54636,.00759],[.00285,.07404,.16847,-.1202,.90381,.41071,.00772],[.0214,.07665,.16278,.21131,-.62797,.749,.00778],[.04031,.07671,.14908,.32258,.88372,.33908,.00792],[.05745,.0803,.13688,-.13661,-.48086,.86609,.00805]]},orbit:{k:[[-.08802,.12666,.17306,.15878,-.24751,.95579,.01014],[-.07027,.10542,.18918,.30924,.55316,.77356,.01141],[-.05559,.08169,.2062,.22019,.24002,.94547,.0081],[-.05732,.13181,.15201,-.16803,-.81462,.55513,.01138],[-.04041,.1098,.1696,-.25149,-.25977,.93235,.01138],[-.02416,.08804,.178,.20984,.74317,.63534,.0078],[.11336,.08562,.11176,-.60369,-.04916,.7957,.00934],[.14709,.09127,.0876,-.52443,-.45061,.72244,.01258],[.17957,.09733,.06461,-.76875,-.22683,.59797,.01268]],t:[[-.01006,.1106,.12265,.87895,-.14259,.4551,.01012],[.00405,.11406,.11405,-.15895,-.72411,.67112,.01024],[.01915,.11793,.10671,-.05176,-.54737,.83529,.01034],[.03248,.121,.08806,.03388,.98055,.19332,.0106],[.04717,.12407,.07677,.35572,.71992,.59597,.01077],[.06187,.12722,.06602,.33939,.705,.62273,.01093]]},bridge:{k:[[-.05217,.12152,.18239,-.76083,-.32309,.56281,.00864],[-.02362,.13072,.16964,-.71543,-.6193,.32346,.00951],[.00321,.14065,.14765,-.82994,-.39217,.39673,.00904],[-.03526,.09728,.19227,-.89727,-.2405,.37021,.00781],[-.00609,.10663,.17941,-.7488,-.4849,.45186,.00938],[.02175,.11575,.15534,-.69858,-.32432,.63781,.00932],[.12841,.09412,.12294,-.75898,-.34389,.5529,.01262],[.16589,.10833,.10535,-.12663,.23876,.96279,.013],[.19797,.11759,.07961,-.81704,-.31625,.48212,.01139]],t:[[-.01637,.07247,.19717,.5801,.6303,.51595,.00741],[-.00365,.07581,.19198,.21072,.32242,.92284,.00746],[.00878,.07898,.17985,.42939,.36533,.82593,.00758],[.02104,.08202,.17202,.36534,.47775,.79893,.00767],[.03318,.08565,.1701,-.67092,-.50003,.54758,.00769],[.04462,.08921,.16402,-.07205,-.70865,.70187,.00776]]},void:{k:[[-.11471,.1338,.10704,.27481,.67362,.68609,.01066],[-.07933,.13745,.11399,.9176,-.05957,.39301,.01117],[-.05122,.14334,.09611,.04228,.69807,.71478,.01171],[-.09488,.10789,.12628,.23947,.72108,.65015,.01036],[-.06441,.11178,.11037,.21736,.721,.65796,.01049],[-.03298,.11697,.11518,.76901,.11681,.62847,.01175],[.1288,.07319,.08824,.83877,.29248,.45927,.01142],[.16322,.07915,.06742,.47372,.28966,.83168,.01175],[.19817,.08406,.04802,.51921,.30949,.79664,.01171]],t:[[-.01032,.11645,.08361,.27732,.69742,.66083,.00932],[.00805,.12282,.0696,.26081,.70332,.6613,.00946],[.02574,.12574,.05933,.26145,.70439,.65991,.00956],[.0442,.12872,.04878,.26266,.70388,.65997,.00968],[.06233,.13064,.03955,.31358,.76736,.55931,.00978],[.08231,.13299,.03029,.51957,.74135,.42478,.00989]]},anchor:{k:[[-.03911,.07099,.20956,0,0,1,.00586],[-.05895,.06169,.21024,.10833,.02763,.99373,.00543],[-.03913,.05569,.20687,-.10257,-.92054,.37694,.00588],[-.03934,.0417,.21145,.01192,.03675,.99925,.00581],[.03602,.07123,.20876,-.55935,.00233,.82893,.00528],[.05842,.06224,.2106,-.16617,.18281,.969,.0055],[.03457,.05583,.20577,-.14733,.03241,.98856,.00615],[.04685,.05289,.2057,-.26567,-.04279,.96311,.00532],[.03628,.04211,.2111,-.24216,.17159,.95494,.00523]],t:[[-.05013,.02317,.20452,.32721,.19231,.92518,.00442],[-.03719,.02314,.20474,.01806,.30097,.95346,.00442],[-.02611,.02313,.20544,.23401,.21624,.94788,.00441],[.02314,.02304,.20556,.4082,.1478,.90085,.00443],[.03497,.02302,.20525,-.18181,-.00256,.98333,.00445],[.04787,.023,.20512,.31673,.07678,.9454,.00447]]},aether:{k:[[-.07476,.14031,.16071,.33507,.53704,.77415,.01233],[-.03781,.15067,.14112,.26975,.51119,.81604,.00971],[92e-5,.15719,.11841,.27975,.46625,.83925,.00959],[-.05796,.10908,.17896,.27644,.47641,.83464,.01376],[-.02018,.11703,.15665,.28267,.64265,.71211,.01128],[.01535,.124,.13695,.24393,.52853,.81312,.01118],[.09778,.08008,.14039,.17781,.63362,.75293,.01521],[.1365,.08469,.11727,.14384,.16128,.97637,.01234],[.17478,.09055,.09859,-.6221,-.26088,.7382,.0123]],t:[[-.0489,.07497,.18174,-.46791,-.63375,.61598,.00755],[-.03336,.077,.17028,-.44886,-.22867,.86385,.00765],[-.01697,.08094,.16005,-.71133,.52745,.46454,.00773],[-54e-5,.08386,.14875,.12739,.78019,.61244,.00784],[.0173,.08653,.1455,-.93434,.0916,.34442,.00787],[.03444,.08894,.13569,-.95486,-.07698,.28692,.00796]]},mosaic:{k:[[.06147,.1414,.05447,.54648,.58484,.59943,.02142],[-.08086,.08671,.15462,.29492,.51504,.80484,.01562],[-.03948,.08871,.13572,.31785,.50295,.80375,.01521],[.00252,.08943,.11712,.32874,.51876,.78919,.01445],[.0436,.08929,.09564,.53204,.613,.58409,.0167],[.14024,.1439,.01107,.41852,.57976,.69908,.02186],[.08755,.09147,.07378,.46152,.67458,.57614,.01834],[.13085,.09246,.05576,.32786,.49848,.80251,.01373],[.17194,.0911,.03757,.35633,.4115,.83887,.01614]],t:[[-.07032,.05352,.17421,-.76618,-.33853,.54622,.01221],[-.02838,.05305,.15049,-.04492,-.84154,.53832,.01253],[.01267,.05332,.12623,-.08854,-.79686,.59764,.01291],[.09549,.05523,.09035,-.11207,-.86657,.48632,.01355],[.13815,.05807,.07236,-.60422,-.48097,.63528,.01391],[.18301,.05736,.02703,.31629,.52548,.78983,.01476]]},innerspace:{k:[[-.05579,.14017,.1458,.89842,-.35607,.25703,.01179],[-.02057,.14803,.12577,-.68112,-.11115,.72369,.01145],[.01471,.15479,.09917,.34918,-.57024,.74357,.01053],[-.03182,.11008,.16651,.96634,-.25176,-.05292,.01041],[82e-5,.11554,.14641,.33333,-.66667,.66667,.00882],[.03821,.12472,.12248,.21675,-.71376,.666,.01112],[.11046,.09624,.12019,.10139,-.44938,.88757,.01123],[.14345,.10428,.09721,-.01905,-.14652,.98902,.01446],[.17613,.11006,.07521,-.29728,-.44115,.84677,.01254]],t:[[-.01644,.07111,.1838,.32969,.71691,.61428,.00832],[.00157,.0745,.17122,.30448,.71902,.62474,.00848],[.01793,.0766,.16129,.31524,.7093,.63049,.00861],[.03484,.08087,.14874,.31005,.6976,.64593,.00878],[.05141,.08471,.13743,.36808,.68225,.63171,.00894],[.06892,.0887,.12552,.3684,.67735,.63677,.00912]]},scope:{k:[[-.06436,.0502,.19287,-.25396,.01089,.96715,.01419],[-.03217,.05602,.15037,-.53094,-.24254,.81196,.01089],[-.00683,.05916,.13841,-.47711,-.23957,.84556,.01078],[.02018,.0599,.12516,-.58132,-.22066,.78318,.01101],[.04633,.06261,.11236,-.71163,-.20752,.67121,.00996],[.16716,.06715,.08303,-.70318,-.19262,.68442,.01411],[.07401,.06614,.10062,-.70353,-.18205,.68695,.00886],[.10249,.0685,.08973,-.6382,-.18339,.74771,.00904],[.12889,.06821,.07668,-.72001,-.18,.67022,.00927]],t:[[-.00747,.04009,.15699,.13368,.90366,.40685,.00869],[.01655,.04197,.14517,.12706,.90162,.41344,.00886],[.04455,.04367,.13356,.14961,.88312,.44465,.00904],[.07136,.04513,.12187,.16781,.88487,.43456,.00924],[.09975,.04617,.11214,.19705,.86626,.45909,.00942],[.12696,.04661,.10261,.08125,.88784,.45292,.00961]]},pitwall:{k:[[.13997,.08842,.106,.44276,-.11584,.88913,.01407],[.02576,.05539,.18636,.44603,-.04999,.89362,.01288]],t:[[.14133,.05014,.11608,.43089,-.1266,.89348,.01581],[.19608,.06253,.10306,.44276,-.11584,.88913,.00901]],d:[[-.04591,.05222,.2063,.43105,-.05873,.90041,.03132]]}};var bu={az:0,el:0},Vt=null;function AM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new gn(i)}function RM(i,e,t={}){eg();let n;try{n=new li({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return Promise.resolve({ok:!1,err:"This computer's graphics can't show 3D here (no WebGL)"})}if(!n.getContext())return Promise.resolve({ok:!1,err:"This computer's graphics can't show 3D here (no WebGL)"});n.setClearColor(0,0),n.toneMapping=Qn,n.toneMappingExposure=1.05,n.setPixelRatio(Math.min(window.devicePixelRatio||1,t.lowQuality?1:2));let s=n.domElement;s.className="unit3d-canvas",s.style.cssText="position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;",i.appendChild(s);let r=new Un,a=new Ci(n);r.environment=a.fromScene(new ds,.04).texture;let o=new $n(16777215,1.4);o.position.set(-1.2,2,1.6),r.add(o);let c=new $n(new Ne(t.accent||"#88aaff"),.6);c.position.set(1.5,.8,-1.8),r.add(c);let l=new jt(30,1,.001,100),h={az:bu.az,el:bu.el,zoom:1,spin:t.spin!==!1,dirty:!0,raf:0,size:1,center:new R,drag:null,pinch:null,lastUser:0,model:null,disposed:!1,camMoved:0,occl:null};Vt={renderer:n,scene:r,cam:l,st:h,host:i,cv:s,pmrem:a};let d=()=>{let p=h.az*Math.PI/180,b=h.el*Math.PI/180,_=h.size*1.45/h.zoom,x=h.center;l.position.set(x.x+_*Math.sin(p)*Math.cos(b),x.y+_*Math.sin(b),x.z+_*Math.cos(p)*Math.cos(b)),l.lookAt(x)},u=()=>{let p=Math.max(1,i.clientWidth),b=Math.max(1,i.clientHeight);n.setSize(p,b,!1),l.aspect=p/b,l.updateProjectionMatrix(),h.dirty=!0},f=new ResizeObserver(u);f.observe(i),Vt.ro=f,u();let g=performance.now(),y=p=>{if(h.disposed)return;h.raf=requestAnimationFrame(y);let b=Math.min(.1,(p-g)/1e3);g=p,h.spin&&!h.drag&&p-h.lastUser>6e3&&h.model&&(h.az+=b*9,h.dirty=!0),h.occl&&p-h.camMoved>150&&(h.occl(),h.occl=null),!(!h.dirty||document.hidden)&&(h.dirty=!1,d(),n.render(r,l),Vt&&Vt.placeCtl&&(Vt.placeCtl(),h.camMoved=p,h.occl=Vt.occlude))};h.raf=requestAnimationFrame(y),s.addEventListener("pointerdown",p=>{if(s.setPointerCapture(p.pointerId),h.lastUser=performance.now(),h.drag&&p.pointerType==="touch"){h.pinch={d:Math.hypot(p.clientX-h.drag.x,p.clientY-h.drag.y),z:h.zoom};return}h.drag={x:p.clientX,y:p.clientY,az:h.az,el:h.el,id:p.pointerId},s.style.cursor="grabbing"}),s.addEventListener("pointermove",p=>{if(!h.drag)return;if(h.lastUser=performance.now(),h.pinch&&p.pointerId!==h.drag.id){let _=Math.hypot(p.clientX-h.drag.x,p.clientY-h.drag.y);h.zoom=ei.clamp(h.pinch.z*_/Math.max(1,h.pinch.d),.6,4),h.dirty=!0;return}if(p.pointerId!==h.drag.id)return;let b=p.shiftKey?.12:.4;h.az=h.drag.az-(p.clientX-h.drag.x)*b,h.el=ei.clamp(h.drag.el+(p.clientY-h.drag.y)*b,-12,80),h.dirty=!0});let m=p=>{h.drag&&p.pointerId===h.drag.id?(h.drag=null,h.pinch=null,s.style.cursor="grab"):h.pinch=null};return s.addEventListener("pointerup",m),s.addEventListener("pointercancel",m),s.addEventListener("wheel",p=>{p.preventDefault(),h.lastUser=performance.now(),h.zoom=ei.clamp(h.zoom*(p.deltaY<0?1.1:1/1.1),.6,4),h.dirty=!0},{passive:!1}),s.addEventListener("dblclick",()=>Qm()),new Promise(p=>{new us().setMeshoptDecoder(hr).load(e,_=>{if(h.disposed)return p({ok:!1,err:"closed"});let x=_.scene;r.add(x),h.model=x;let E=new ln().setFromObject(x);E.getCenter(h.center),h.size=E.getSize(new R).length();let S=new J(new Bn(1,1),new wt({map:AM(),transparent:!0,depthWrite:!1})),C=E.getSize(new R);S.scale.set(C.x*1.5,C.z*1.7,1),S.rotation.x=-Math.PI/2,S.position.set(h.center.x,E.min.y+5e-4,h.center.z),r.add(S);let v=0;x.traverse(I=>{I.isMesh&&(v+=(I.geometry.index?I.geometry.index.count:I.geometry.attributes.position.count)/3)});let A=CM(Vt,t,x);h.dirty=!0,p({ok:!0,triangles:Math.round(v),controls:A})},void 0,_=>p({ok:!1,err:String(_&&_.message||_)}))})}function CM(i,e,t){let n=tp[e.unit],s=e.controls;if(!n||!s)return 0;let r=document.createElement("div");r.className="u3d-ctl",r.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;",i.host.appendChild(r),i.layer=r;let a=[],o=[];t.traverse(m=>{m.isMesh&&o.push(m)});let c=(m,p,b)=>{if(!m)return;let _=document.createElement("div");_.className="u3d-"+p,_.dataset.i=b,_.style.cssText="position:absolute;pointer-events:auto;",r.appendChild(_),a.push({el:_,kind:p,i:b,p:new R(m[0],m[1],m[2]),n:new R(m[3],m[4],m[5]),r:m[6],hidden:!1,blocked:!1})};(n.k||[]).forEach((m,p)=>{s.knobs[p]&&c(m,"k",p)}),(n.t||[]).forEach((m,p)=>{s.toggles[p]&&c(m,"t",p)}),(n.d||[]).forEach((m,p)=>{s.meters&&s.meters[p]&&c(m,"d",p)});let l=m=>`<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="7" stroke-dasharray="127 170" transform="rotate(135 32 32)"/><circle cx="32" cy="32" r="27" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(m*127).toFixed(1)} 170" transform="rotate(135 32 32)"/></svg>`,h=m=>{let p=(-50+100*m)*Math.PI/180,b=32+24*Math.sin(p),_=44-24*Math.cos(p);return`<svg viewBox="0 0 64 64"><path d="M13.6 28.6 A24 24 0 0 1 50.4 28.6" fill="none" stroke="rgba(0,0,0,.5)" stroke-width="4"/><path d="M39.7 21.3 A24 24 0 0 1 50.4 28.6" fill="none" stroke="#e0402a" stroke-width="4"/><line x1="32" y1="44" x2="${b.toFixed(1)}" y2="${_.toFixed(1)}" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="44" r="3" fill="var(--accent)"/></svg>`},d=m=>{if(m.kind==="d"){let p=s.meters[m.i],b=Math.round(Math.min(1,Math.max(0,p.get()))*200)/200;m.lastN!==b&&(m.lastN=b,m.el.innerHTML=h(b)),m.el.setAttribute("data-tip",p.label+": "+p.text());return}if(m.kind==="k"){let p=s.knobs[m.i],b=p.get();m.lastN!==b&&(m.lastN=b,m.el.innerHTML=l(b)),m.el.setAttribute("data-tip",p.label+": "+p.text()+" \xB7 drag up / down (Shift = fine), wheel, double-click = default")}else{let p=s.toggles[m.i],b=!!p.on();m.el.classList.toggle("on",b),m.el.setAttribute("data-tip",p.label+(b?": ON":": off")+" \xB7 click")}};a.forEach(m=>{if(d(m),m.kind==="d"){m.el.addEventListener("pointerdown",p=>p.stopPropagation());return}if(m.kind==="k"){let p=s.knobs[m.i];m.el.addEventListener("pointerdown",_=>{_.stopPropagation(),_.preventDefault(),m.el.setPointerCapture(_.pointerId),m.drag={y:_.clientY,n:p.get()},m.el.classList.add("turning")}),m.el.addEventListener("pointermove",_=>{m.drag&&(_.stopPropagation(),p.setNorm(Math.min(1,Math.max(0,m.drag.n-(_.clientY-m.drag.y)/160*(_.shiftKey?.2:1)))),d(m))});let b=()=>{m.drag=null,m.el.classList.remove("turning")};m.el.addEventListener("pointerup",b),m.el.addEventListener("pointercancel",b),m.el.addEventListener("wheel",_=>{_.preventDefault(),_.stopPropagation(),p.setNorm(Math.min(1,Math.max(0,p.get()+(_.deltaY<0?1:-1)*(_.shiftKey?.005:.02)))),d(m)},{passive:!1}),m.el.addEventListener("dblclick",_=>{_.stopPropagation(),p.reset(),d(m)})}else{let p=s.toggles[m.i];m.el.addEventListener("pointerdown",b=>b.stopPropagation()),m.el.addEventListener("click",b=>{b.stopPropagation(),p.click(),setTimeout(()=>d(m),60)}),m.el.addEventListener("dblclick",b=>b.stopPropagation())}}),i.ctlTimer=setInterval(()=>a.forEach(m=>{m.kind!=="d"&&d(m)}),250),a.some(m=>m.kind==="d")&&(i.meterTimer=setInterval(()=>a.forEach(m=>{m.kind==="d"&&!m.hidden&&!m.blocked&&d(m)}),50));let u=new R,f=new R,g=new R;i.placeCtl=()=>{let m=i.host.clientWidth,p=i.host.clientHeight,b=i.ctlOn!==!1;for(let _ of a){f.copy(i.cam.position).sub(_.p).normalize();let x=_.n.dot(f);u.copy(_.p).project(i.cam),g.copy(f).cross(i.cam.up).normalize().multiplyScalar(_.r).add(_.p).project(i.cam);let E=Math.max(_.kind==="t"?6:9,Math.hypot((g.x-u.x)*m/2,(g.y-u.y)*p/2)*(_.kind==="t"?.9:_.kind==="d"?1:1.25));_.hidden=!b||x<.12||u.z>1,_.el.style.display=_.hidden||_.blocked?"none":"",_.el.style.left=(u.x+1)/2*m-E+"px",_.el.style.top=(1-u.y)/2*p-E+"px",_.el.style.width=_.el.style.height=2*E+"px",_.el.style.opacity=Math.min(1,(x-.12)*4).toFixed(2)}};let y=new as;return i.occlude=()=>{for(let m of a){if(m.hidden){m.blocked=!1;continue}let p=i.cam.position.distanceTo(m.p);y.set(i.cam.position,u.copy(m.p).sub(i.cam.position).normalize()),y.far=p;let b=y.intersectObjects(o,!1)[0];m.blocked=!!b&&b.distance<p-Math.max(m.r*1.5,.004),m.el.style.display=m.hidden||m.blocked?"none":""}},i.ctlItems=a,a.length}function PM(i){Vt&&(Vt.ctlOn=!!i,Vt.st.dirty=!0)}function Qm(){if(!Vt)return;let i=Vt.st;i.az=bu.az,i.el=bu.el,i.zoom=1,i.lastUser=performance.now(),i.dirty=!0}function IM(i){Vt&&(Vt.st.spin=!!i,Vt.st.lastUser=0,Vt.st.dirty=!0)}function LM(i){Vt&&(Vt.st.az+=i,Vt.st.lastUser=performance.now(),Vt.st.dirty=!0)}function DM(){if(!Vt)return{open:!1};let i=Vt.ctlItems||[];return{open:!0,az:Vt.st.az,el:Vt.st.el,zoom:Vt.st.zoom,loaded:!!Vt.st.model,spin:Vt.st.spin,controls:i.length,controlsOn:Vt.ctlOn!==!1,shown:i.filter(e=>e.el.style.display!=="none").length}}function eg(){if(!Vt)return;let i=Vt;Vt=null,i.st.disposed=!0,cancelAnimationFrame(i.st.raf),i.ro.disconnect(),clearInterval(i.ctlTimer),clearInterval(i.meterTimer),i.layer&&i.layer.remove(),i.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&[].concat(e.material).forEach(t=>{for(let n in t)t[n]&&t[n].isTexture&&t[n].dispose();t.dispose()})}),i.pmrem.dispose(),i.renderer.dispose(),i.renderer.forceContextLoss(),i.cv.remove()}window.unit3d={open:RM,close:eg,reset:Qm,setSpin:IM,turn:LM,state:DM,showControls:PM,hasControls:i=>!!tp[i]};var _u=[["v8","TWIN-TURBO V8"],["rotary","ROTARY"],["electric","ELECTRIC"],["drag","SUPERCHARGED DRAG"]],FM=16742938;function sg(){let i=(e,t,n,s)=>new tt(Object.assign({color:e,metalness:t,roughness:n},s||{}));return{orange:i(FM,.55,.3),gun:i(3817286,.85,.36),dark:i(2106151,.75,.48),chrome:i(15659508,1,.1),copper:i(13136954,.95,.28),rubber:i(1250067,0,.85),carbon:i(1776928,.35,.42),blued:i(5988232,.95,.3),hv:i(16738816,.1,.45),amber:i(16757575,.2,.4,{emissive:16747034,emissiveIntensity:.9}),alu:i(12172998,.9,.3)}}var Wt=(i,e,t,n)=>new J(new Gt(i,e,t),n),nn=(i,e,t,n,s=28)=>new J(new sn(i,e,t,s),n),ip=(i,e,t,n=40)=>new J(new Rs(i,e,14,n),t),mr=(i,e,t)=>new J(new kr(new ns(i.map(n=>new R(...n))),40,e,10,!1),t),ze=(i,e,t,n,s=0,r=0,a=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,a),i),an=(...i)=>{let e=new st;return i.forEach(t=>e.add(t)),e};function Qr(i,e,t,n,s,r="z"){let a=new st;for(let o=0;o<n;o++){let c=(o+.5)/n-.5;a.add(ze(Wt(r==="z"?i:i/(n*2.2),e,r==="z"?t/(n*2.2):t,s),r==="x"?c*i:0,0,r==="z"?c*t:0))}return a}function NM(i,e){let t=an(ip(.042,.022,i.alu),ze(nn(.03,.034,.03,i.alu),0,0,0,Math.PI/2),ze(nn(.022,.022,.06,i.chrome),0,0,.045,Math.PI/2)),n=ze(an(ip(.038,.02,i.blued),ze(nn(.024,.024,.05,i.blued),0,-.04,0)),0,0,-.06),s=ze(nn(.018,.018,.05,i.dark),0,0,-.03,Math.PI/2),r=an(t,s,n);return r.rotation.y=e*Math.PI/2,r}function UM(i,e,t=120){let n=new zi;for(let s=0;s<=t;s++){let r=s/t*Math.PI*2,a=e*Math.cos(3*r)+i*Math.cos(r),o=e*Math.sin(3*r)+i*Math.sin(r);s?n.lineTo(a,o):n.moveTo(a,o)}return n}function OM(i){let e=new zi,t=[0,1,2].map(s=>[i*Math.cos(Math.PI/2+s*2*Math.PI/3),i*Math.sin(Math.PI/2+s*2*Math.PI/3)]),n=i*Math.sqrt(3);e.moveTo(...t[0]);for(let s=0;s<3;s++){let r=t[s],a=t[(s+1)%3],o=t[(s+2)%3],c=Math.atan2(r[1]-o[1],r[0]-o[0]),l=Math.atan2(a[1]-o[1],a[0]-o[0]);e.absarc(o[0],o[1],n*.92,c,l+(l<c?2*Math.PI:0),!1)}return e}function tg(i,e,t,n,s){let r=new zi,a=.02;r.moveTo(-i/2+a,-e/2),r.lineTo(i/2-a,-e/2),r.quadraticCurveTo(i/2,-e/2,i/2,-e/2+a),r.lineTo(i/2,e/2-a),r.quadraticCurveTo(i/2,e/2,i/2-a,e/2),r.lineTo(-i/2+a,e/2),r.quadraticCurveTo(-i/2,e/2,-i/2,e/2-a),r.lineTo(-i/2,-e/2+a),r.quadraticCurveTo(-i/2,-e/2,-i/2+a,-e/2),n&&r.holes.push(n);let o=new Ba(r,{depth:t,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:48});return o.translate(0,0,-t/2),new J(o,s)}function ng(i,e,t){let n=new st;for(let s=0;s<3;s++){let r=ze(Wt(e*.55,e*2,i,t),0,0,0,0,0,s*Math.PI/3);n.add(r)}return n.add(ze(nn(.01,.01,i+.05,t),0,0,0,Math.PI/2)),n}function ig(i,e){e(ze(Wt(.34,.14,.44,i.gun),0,.1,0),"ENGINE BLOCK",[0,-.05,-.03]),[-1,1].forEach(n=>{let s=an(Wt(.12,.055,.42,i.gun),ze(Wt(.105,.03,.4,i.orange),0,.04,0),ze(Qr(.08,.012,.38,9,i.orange),0,.06,0));e(ze(s,n*.13,.215,0,0,0,-n*.7),n<0?"CYLINDER HEAD (LEFT)":"CYLINDER HEAD (RIGHT)",[n*.24,.1,0]);let r=an(...[0,1,2,3].map(a=>mr([[n*.2,.17,-.15+a*.1],[n*.27,.12,-.13+a*.09],[n*.3,.12,.02+a*.015]],.011,i.chrome)));e(r,n<0?"EXHAUST HEADER (LEFT)":"EXHAUST HEADER (RIGHT)",[n*.16,-.06,-.02]),e(ze(NM(i,n),n*.33,.16,.1),n<0?"TURBO (LEFT)":"TURBO (RIGHT)",[n*.22,.1,.12])});let t=an(Wt(.1,.05,.38,i.chrome),...[0,1,2,3,4,5,6,7].map(n=>ze(nn(.012,.012,.08,i.chrome),(n%2?1:-1)*.05,-.03,-.16+Math.floor(n/2)*.1,0,0,(n%2?-1:1)*.9)));e(ze(t,0,.285,0),"INTAKE PLENUM",[0,.26,-.02]),e(ze(nn(.035,.035,.05,i.alu),0,.285,.23,Math.PI/2),"THROTTLE BODY",[0,.22,.2]),e(ze(an(Wt(.5,.11,.028,i.alu),ze(Qr(.48,.1,.03,24,i.dark,"x"),0,0,.012)),0,.12,.37),"INTERCOOLER",[0,-.02,.24]),e(ze(nn(.05,.05,.025,i.chrome),0,.09,.235,Math.PI/2),"CRANK PULLEY",[0,-.08,.34]),e(ze(Wt(.27,.05,.38,i.dark),0,.012,0),"OIL PAN",[0,-.16,0])}function BM(i,e){let t=()=>UM(.1,.016);[["FRONT IRON",-.105,"plate"],["ROTOR HOUSING (FRONT)",-.06,"housing"],["INTERMEDIATE PLATE",0,"plate"],["ROTOR HOUSING (REAR)",.06,"housing"],["REAR IRON",.105,"plate"]].forEach(([a,o,c],l)=>{let h=new Or;h.absarc(0,0,.03,0,Math.PI*2,!0);let d=c==="housing"?tg(.32,.27,.05,t(),i.gun):tg(.32,.27,.02,h,c==="plate"&&l===2?i.alu:i.dark);c==="housing"&&d.add(ze(Qr(.3,.012,.05,1,i.orange),0,.135,0,0,0,0)),e(ze(d,o,.15,0,0,Math.PI/2,0),a,o?[o*2.6,.02*(l%2?1:-1),0]:[0,-.05,-.06])}),[-1,1].forEach((a,o)=>{let c=new Ba(OM(.083),{depth:.04,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:24});c.translate(0,0,-.02);let l=new J(c,i.orange);l.add(ze(nn(.026,.026,.044,i.chrome),0,0,0,Math.PI/2)),e(ze(l,a*.06,.15+(o?-.012:.012),0,0,Math.PI/2,o*Math.PI/3),o?"ROTOR (REAR)":"ROTOR (FRONT)",[a*.21,.2,.02])});let s=an(ze(nn(.012,.012,.46,i.chrome),0,0,0,0,0,Math.PI/2),ze(nn(.028,.028,.04,i.chrome),-.06,.012,0,0,0,Math.PI/2),ze(nn(.028,.028,.04,i.chrome),.06,-.012,0,0,0,Math.PI/2),ze(nn(.05,.05,.02,i.alu),-.22,0,0,0,0,Math.PI/2));e(ze(s,0,.15,0),"ECCENTRIC SHAFT",[0,-.15,.2]);let r=an(...[-1,1].map(a=>mr([[a*.06,.28,-.02],[a*.05,.33,-.08],[a*.02,.34,-.2]],.02,i.alu)),ze(Wt(.12,.05,.08,i.alu),0,.34,-.22));e(r,"INTAKE MANIFOLD",[0,.2,-.1]),e(mr([[0,.15,.14],[.02,.15,.24],[.15,.12,.33],[.36,.1,.34]],.022,i.chrome),"PERIPHERAL EXHAUST",[.1,-.02,.18]),e(ze(an(Wt(.26,.09,.03,i.alu),ze(Qr(.25,.08,.03,18,i.dark,"x"),0,0,.012)),-.05,.08,.37),"OIL COOLER",[-.12,-.06,.22]),e(ze(Wt(.3,.04,.24,i.dark),0,.02,0),"SUMP",[0,-.14,0])}function HM(i,e){e(ze(Wt(.62,.03,.42,i.dark),0,.015,-.12),"BATTERY TRAY",[0,-.12,-.04]);for(let r=0;r<3;r++)for(let a=0;a<4;a++){let o=an(Wt(.13,.065,.12,i.gun),ze(Wt(.12,.008,.11,i.orange),0,.036,0),ze(nn(.008,.008,.012,i.copper),-.04,.044,0),ze(nn(.008,.008,.012,i.copper),.04,.044,0));e(ze(o,-.225+a*.15,.065,-.26+r*.135),r===0&&a===0?"BATTERY MODULES":"",[(a-1.5)*.07,.07+r*.03,(r-1)*.08-.05])}let t=an(ze(nn(.085,.085,.17,i.gun,36),0,0,0,0,0,Math.PI/2),...[0,1,2,3,4,5,6].map(r=>ze(ip(.087,.006,i.dark),-.075+r*.025,0,0,0,Math.PI/2,0)));e(ze(t,-.05,.11,.2),"MOTOR HOUSING",[0,.12,.08]),e(ze(an(ze(nn(.07,.07,.15,i.copper,36),0,0,0,0,0,Math.PI/2),ze(nn(.045,.045,.152,i.dark,24),0,0,0,0,0,Math.PI/2)),-.05,.11,.2),"STATOR WINDINGS",[0,.26,.16]),e(ze(an(ze(nn(.04,.04,.16,i.chrome,24),0,0,0,0,0,Math.PI/2),ze(nn(.012,.012,.3,i.chrome),0,0,0,0,0,Math.PI/2)),-.05,.11,.2),"ROTOR + SHAFT",[-.3,.06,.2]),e(ze(nn(.09,.09,.02,i.orange,36),-.145,.11,.2,0,0,Math.PI/2),"END CAP",[-.2,-.02,.06]);let n=an(Wt(.1,.16,.14,i.gun),ze(nn(.045,.045,.02,i.chrome,24),.055,.03,.02,0,0,Math.PI/2),ze(nn(.028,.028,.02,i.chrome,18),.055,-.04,-.03,0,0,Math.PI/2));e(ze(n,.1,.11,.2),"REDUCTION GEARS",[.22,.04,.12]);let s=an(Wt(.22,.06,.15,i.carbon),ze(Qr(.2,.01,.13,10,i.dark),0,.035,0),...[-1,0,1].map(r=>ze(nn(.012,.012,.03,i.hv),.12,0,r*.04,0,0,Math.PI/2)));e(ze(s,.18,.21,-.05),"INVERTER",[.18,.2,-.02]),e(an(...[-1,0,1].map(r=>mr([[.29,.21,-.05+r*.04],[.31,.16,.05+r*.02],[.18,.14,.2+r*.015]],.009,i.hv))),"HIGH-VOLTAGE CABLES",[.26,.08,.04]),e(ze(Wt(.3,.012,.2,i.alu),.12,.17,-.05),"COOLANT PLATE",[.04,.12,-.18])}function kM(i,e){e(ze(Wt(.36,.16,.46,i.gun),0,.1,0),"BIG-BLOCK",[0,-.05,-.03]),[-1,1].forEach(r=>{let a=an(Wt(.13,.06,.44,i.gun),ze(Wt(.115,.032,.42,i.orange),0,.045,0),ze(Qr(.09,.012,.4,10,i.orange),0,.066,0));e(ze(a,r*.14,.225,0,0,0,-r*.65),r<0?"CYLINDER HEAD (LEFT)":"CYLINDER HEAD (RIGHT)",[r*.26,.08,0]);let o=an(...[0,1,2,3].map(c=>mr([[r*.21,.16,-.16+c*.105],[r*.3,.17,-.17+c*.105],[r*.36,.25,-.24+c*.105]],.013,i.chrome)));e(o,r<0?"ZOOMIE HEADERS (LEFT)":"ZOOMIE HEADERS (RIGHT)",[r*.18,.04,-.02])}),e(ze(Wt(.18,.025,.36,i.alu),0,.27,0),"BLOWER MANIFOLD",[0,.14,0]);let t=an(Wt(.17,.12,.36,i.orange),...[-1,1].map(r=>ze(nn(.06,.06,.36,i.orange,32),r*.045,0,0,Math.PI/2)),ze(Qr(.16,.13,.34,8,i.gun),0,0,0));e(ze(t,0,.345,0),"BLOWER CASE",[0,.2,0]),e(ze(an(ze(ng(.34,.045,i.alu),-.045,0,0),ze(ng(.34,.045,i.alu),.045,0,0)),0,.345,0),"BLOWER ROTORS",[0,.1,.3]);let n=an(Wt(.16,.08,.2,i.chrome),ze(Wt(.12,.05,.03,i.dark),0,.01,.1),...[-1,1].map(r=>ze(Wt(.05,.004,.05,i.alu),r*.035,.042,0,0,0,.3)));e(ze(n,0,.45,-.02),"INJECTOR HAT",[0,.27,-.12]);let s=an(ze(nn(.05,.05,.04,i.chrome),0,.345,.2,Math.PI/2),ze(nn(.045,.045,.04,i.chrome),0,.1,.24,Math.PI/2),mr([[.05,.345,.21],[.05,.1,.25]],.006,i.rubber),mr([[-.05,.345,.21],[-.045,.1,.25]],.006,i.rubber));e(s,"BLOWER BELT + PULLEYS",[0,.04,.32]),e(an(...[-1,1].map(r=>mr([[r*.06,.45,-.12],[r*.12,.38,-.2],[r*.16,.2,-.24]],.006,i.hv))),"FUEL LINES",[0,.12,-.24]),e(ze(Wt(.29,.06,.4,i.dark),0,.012,0),"OIL PAN",[0,-.16,0])}function rg(i,e,t){let n=(a,o,c,l)=>(Object.assign(a.userData,{label:o||"",home:a.position.clone(),dir:new R(...c),homeRot:a.rotation.clone(),rot:l||null}),e.add(a),t.push(a),a),s=an(ze(Wt(1,.02,.92,i.dark),0,-.05,0),ze(Wt(.02,.2,.92,i.gun),-.5,.05,0),ze(Wt(.02,.2,.92,i.gun),.5,.05,0),ze(Wt(1,.2,.02,i.gun),0,.05,-.46));s.userData.chassis=!0,e.add(s);let r=ze(Wt(1.02,.265,.025,i.orange),0,.075,.475);return r.name="faceplate",n(r,"FACEPLATE",[0,.27,-1.15],[-.2,0,0]),n}function ag(i){let e=sg(),t=new st,n=[],s=rg(e,t,n);return({v8:ig,rotary:BM,electric:HM,drag:kM}[i]||ig)(e,s),t.userData={kind:_u.some(r=>r[0]===i)?i:"v8",parts:n,materials:e,real:!1},t}var Hc={v8:[{id:"pw_v8_block",label:"ENGINE BLOCK",at:[0,-.04,-.03],fit:[.4,.34,.46],dir:[0,-.07,-.16]},{id:"pw_v8_plenum",label:"INTAKE PLENUM",optional:!0,at:[0,.2,-.03],fit:[.22,.14,.38],dir:[0,.14,.12]},{id:"pw_v8_headers",label:"EXHAUST HEADERS (LEFT)",rot:[0,0,-90],at:[-.27,-.03,-.05],fit:[.1,.3,.4],dir:[-.3,.08,-.04]},{id:"pw_v8_headers",label:"EXHAUST HEADERS (RIGHT)",copy:!0,mirror:!0,rot:[0,0,-90],at:[.27,-.03,-.05],fit:[.1,.3,.4],dir:[.3,.08,-.04]},{id:"pw_v8_turbo",label:"TURBO (LEFT)",at:[-.37,0,.25],fit:[.2,.2,.2],dir:[-.16,.22,.16]},{id:"pw_v8_turbo",label:"TURBO (RIGHT)",copy:!0,mirror:!0,at:[.37,0,.25],fit:[.2,.2,.2],dir:[.16,.22,.16]},{id:"pw_v8_intercooler",label:"INTERCOOLER",rot:[0,90,0],at:[0,-.03,.39],fit:[.5,.22,.08],dir:[0,.06,.3]}],rotary:[{id:"pw_rot_housing",label:"ROTOR HOUSINGS",at:[-.06,-.04,-.1],fit:[.36,.34,.36],dir:[-.06,-.06,-.18]},{id:"pw_rot_rotor",label:"ROTOR + ECCENTRIC SHAFT",at:[-.06,-.03,.2],fit:[.3,.24,.2],dir:[0,.16,.26]},{id:"pw_rot_intake",label:"INTAKE MANIFOLD",at:[.3,-.04,-.12],fit:[.3,.26,.42],dir:[.26,.12,-.06]},{id:"pw_rot_turbo",label:"TURBO",at:[-.37,-.03,.14],fit:[.2,.22,.22],dir:[-.2,.22,.1]},{id:"pw_rot_oilcooler",label:"OIL COOLER",rot:[0,90,0],at:[.24,-.03,.39],fit:[.4,.18,.08],dir:[.1,.06,.3]}],electric:[{id:"pw_ev_battery",label:"BATTERY PACK",rot:[0,90,0],at:[0,-.04,-.25],fit:[.62,.2,.36],dir:[0,-.08,-.2]},{id:"pw_ev_inverter",label:"INVERTER",rot:[0,90,0],at:[0,.15,-.25],fit:[.36,.1,.3],dir:[-.22,.2,.14]},{id:"pw_ev_motor",label:"DRIVE MOTOR",rot:[0,90,0],at:[-.17,-.04,.1],fit:[.42,.24,.24],dir:[-.28,.12,.06]},{id:"pw_ev_gearbox",label:"REDUCTION GEARBOX",rot:[0,90,0],at:[.22,-.04,.1],fit:[.3,.22,.2],dir:[.26,.12,.06]},{id:"pw_ev_radiator",label:"RADIATOR + FAN",rot:[0,90,0],at:[0,-.03,.34],fit:[.5,.24,.2],dir:[0,.08,.32]}],drag:[{id:"pw_drag_block",label:"BIG-BLOCK",at:[0,-.04,-.05],fit:[.4,.36,.5],dir:[0,-.08,-.16]},{id:"pw_drag_blower",label:"BLOWER + INJECTOR HAT",at:[0,.22,-.06],fit:[.24,.3,.3],dir:[.12,.22,.2]},{id:"pw_drag_headers",label:"ZOOMIE HEADERS",at:[-.33,-.02,-.06],fit:[.2,.16,.46],dir:[-.24,.06,-.04]},{id:"pw_drag_fuelpump",label:"FUEL PUMP",at:[.35,-.04,0],fit:[.18,.22,.22],dir:[.24,.12,.04]},{id:"pw_drag_pulley",label:"BLOWER BELT DRIVE",at:[0,-.02,.3],fit:[.36,.24,.12],dir:[0,.1,.3]}]},zM=i=>[...new Set((Hc[i]||[]).map(e=>e.id))];function GM(i,e){let t=new st;t.add(i),e.rot&&t.rotation.set(...e.rot.map(c=>c*Math.PI/180)),e.mirror&&(t.scale.x=-1),t.updateMatrixWorld(!0);let n=new ln().setFromObject(t),s=n.getSize(new R),r=Math.min(e.fit[0]/Math.max(s.x,1e-6),e.fit[1]/Math.max(s.y,1e-6),e.fit[2]/Math.max(s.z,1e-6)),a=n.getCenter(new R),o=new st;return o.name=e.id+(e.copy?"_2":""),o.scale.setScalar(r),o.add(t),t.position.set(-a.x,-n.min.y,-a.z),o.position.set(e.at[0],e.at[1],e.at[2]),o}function og(i,e){if(!Hc[i]||Hc[i].some(c=>!c.optional&&!e[c.id]))return null;let t=sg(),n=new st,s=[],r=new Set,a=[],o=rg(t,n,s);for(let c of Hc[i]){let l=e[c.id];if(!l){a.push(c.id);continue}let h=c.copy||r.has(c.id)?l.clone(!0):l;r.add(c.id),o(GM(h,c),c.label,c.dir)}return n.userData={kind:i,parts:s,materials:t,real:!0,ids:[...r],missing:a},n}function rp(i,e){i.forEach(t=>{let n=t.userData;t.position.copy(n.home).addScaledVector(n.dir,e),n.rot&&t.rotation.set(n.homeRot.x+n.rot[0]*e,n.homeRot.y+n.rot[1]*e,n.homeRot.z+n.rot[2]*e)})}var ea=null;function VM(i){let{layer:e,cam:t,engine:n}=i,s=i.host.clientWidth,r=i.host.clientHeight,a=i.e>.35;if(e.style.opacity=a?String(Math.min(1,(i.e-.35)/.4)):"0",!a){e.childElementCount&&(e.innerHTML="");return}let o=n.userData.parts.filter(p=>p.userData.label),c=new R,l=new ln;e.childElementCount!==o.length&&(e.innerHTML="",o.forEach(p=>{let b=document.createElement("span");b.textContent=p.userData.label,e.appendChild(b)}));let h=[],d=[...e.children],u=i.host.querySelector(".pe-bar"),f=i.host.querySelector(".pe-hint"),g=u?u.offsetTop+u.offsetHeight+4:34,y=f?r-f.offsetTop+3:22,m=o.map((p,b)=>(l.setFromObject(p).getCenter(c),c.project(t),{i:b,x:(c.x*.5+.5)*s,y:(-c.y*.5+.5)*r,z:c.z})).sort((p,b)=>p.y-b.y);for(let p of m){let b=d[p.i];b.offsetWidth&&(b._w=b.offsetWidth,b._h=b.offsetHeight);let _=b._w||90,x=b._h||16,E=Math.max(4,Math.min(s-_-4,p.x+10)),S=Math.max(g,Math.min(r-x-y,p.y-x/2));for(let v=0;v<40&&h.some(A=>E<A.x+A.w+3&&A.x<E+_+3&&S<A.y+A.h+2&&A.y<S+x+2);v++)S+=x+3;if(S>r-x-y){S=Math.max(g,Math.min(r-x-y,p.y-x/2));for(let v=0;v<40&&h.some(A=>E<A.x+A.w+3&&A.x<E+_+3&&S<A.y+A.h+2&&A.y<S+x+2);v++)E=Math.min(s-_-4,E+24)}let C=S<g||S>r-x-y||h.some(v=>E<v.x+v.w+3&&v.x<E+_+3&&S<v.y+v.h+2&&v.y<S+x+2);b.style.display=C||p.z>1?"none":"",C||(h.push({x:E,y:S,w:_,h:x}),b.style.transform=`translate(${E.toFixed(1)}px, ${S.toFixed(1)}px)`)}}function WM(i,e={}){ug();let t;try{t=new li({antialias:!e.lowQuality,alpha:!0,powerPreference:"high-performance"})}catch{return Promise.resolve({ok:!1,err:"no WebGL"})}if(!t.getContext())return Promise.resolve({ok:!1,err:"no WebGL"});t.setClearColor(0,0),t.toneMapping=Qn,t.toneMappingExposure=1.1,t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.lowQuality?1:2));let n=t.domElement;n.className="pe-canvas",n.style.cssText="position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;",i.appendChild(n);let s=document.createElement("div");s.className="pe-labels",i.appendChild(s);let r=new Un,a=new Ci(t);r.environment=a.fromScene(new ds,.04).texture;let o=new $n(16777215,1.6);o.position.set(-1.5,2.2,1.8),r.add(o);let c=new $n(new Ne(e.accent||"#ff7a1a"),.9);c.position.set(1.6,.9,-1.6),r.add(c);let l=(()=>{let b=document.createElement("canvas");b.width=b.height=128;let _=b.getContext("2d"),x=_.createRadialGradient(64,64,6,64,64,62);return x.addColorStop(0,"rgba(0,0,0,0.6)"),x.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=x,_.fillRect(0,0,128,128),new gn(b)})(),h=ze(new J(new Bn(1.9,1.6),new wt({map:l,transparent:!0,depthWrite:!1})),0,-.065,0,-Math.PI/2);r.add(h);let d=new jt(32,1,.01,50),u=ea={host:i,renderer:t,cv:n,layer:s,scene:r,cam:d,pmrem:a,engine:null,kind:e.engine||"v8",e:0,goal:0,az:-32,el:34,zoom:1,dirty:!0,raf:0,drag:null,disposed:!1,faceTex:null,token:0,loading:!1};new Ds().load("/modules/hw_pitwall_face.webp",b=>{u.disposed||(b.colorSpace=Bt,b.anisotropy=4,u.faceTex=b,lg(u),u.dirty=!0)},void 0,()=>{});let f=()=>{let b=u.az*Math.PI/180,_=u.el*Math.PI/180,x=1.8/u.zoom*(1+.4*u.e);d.position.set(x*Math.sin(b)*Math.cos(_),.12+x*Math.sin(_),x*Math.cos(b)*Math.cos(_)),d.lookAt(0,.12+.1*u.e,.08*u.e)},g=()=>{let b=Math.max(1,i.clientWidth),_=Math.max(1,i.clientHeight);t.setSize(b,_,!1),d.aspect=b/_,d.updateProjectionMatrix(),u.dirty=!0};u.ro=new ResizeObserver(g),u.ro.observe(i),g();let y=performance.now(),m=b=>{if(u.disposed)return;u.raf=requestAnimationFrame(m);let _=Math.min(.1,(b-y)/1e3);y=b,Math.abs(u.goal-u.e)>1e-4&&(u.e+=(u.goal-u.e)*(1-Math.pow(.02,_)),Math.abs(u.goal-u.e)<.001&&(u.e=u.goal),u.dirty=!0),!u.drag&&b-(u.lastUser||0)>5e3&&(u.az+=_*6,u.dirty=!0),!(!u.dirty||document.hidden)&&(u.dirty=!1,u.engine&&rp(u.engine.userData.parts,cg(u.e)),f(),t.render(r,d),VM(u))};u.raf=requestAnimationFrame(m),n.addEventListener("pointerdown",b=>{n.setPointerCapture(b.pointerId),u.drag={x:b.clientX,y:b.clientY,az:u.az,el:u.el},u.lastUser=performance.now(),n.style.cursor="grabbing"}),n.addEventListener("pointermove",b=>{u.drag&&(u.az=u.drag.az-(b.clientX-u.drag.x)*.4,u.el=ei.clamp(u.drag.el+(b.clientY-u.drag.y)*.3,4,80),u.lastUser=performance.now(),u.dirty=!0)});let p=()=>{u.drag=null,n.style.cursor="grab"};return n.addEventListener("pointerup",p),n.addEventListener("pointercancel",p),n.addEventListener("wheel",b=>{b.preventDefault(),u.zoom=ei.clamp(u.zoom*(b.deltaY<0?1.1:1/1.1),.6,3),u.lastUser=performance.now(),u.dirty=!0},{passive:!1}),n.addEventListener("dblclick",()=>{u.az=-32,u.el=34,u.zoom=1,u.dirty=!0}),hg(u.kind).then(()=>({ok:!0}))}var cg=i=>i*i*(3-2*i);function lg(i){if(!i.engine||!i.faceTex)return;let e=i.engine.getObjectByName("faceplate");if(!e)return;let t=new tt({map:i.faceTex,metalness:.35,roughness:.45}),n=e.material;e.material=[n,n,n,n,t,n]}var xu=null;function qM(i){return xu||(xu=new us,xu.setMeshoptDecoder(hr)),new Promise(e=>xu.load("/models3d/"+i+".glb",t=>e(t.scene),void 0,()=>e(null)))}function np(i,e){i.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&[].concat(t.material).forEach(n=>{for(let s in n)n[s]&&n[s].isTexture&&n[s]!==e&&n[s].dispose();n.dispose()})})}function sp(i,e){let t=i.host.querySelector(".pe-wait");if(!e){t&&t.remove();return}t||(t=document.createElement("div"),t.className="pe-wait",t.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#ffb347;font:600 12px system-ui,sans-serif;letter-spacing:0.08em;pointer-events:none;",i.host.appendChild(t)),t.textContent=e}function hg(i){let e=ea;if(!e)return Promise.resolve(null);e.kind=_u.some(s=>s[0]===i)?i:"v8";let t=++e.token;e.engine&&(e.scene.remove(e.engine),np(e.engine,e.faceTex),e.engine=null),e.layer.innerHTML="",e.loading=!0,e.dirty=!0,sp(e,"BRINGING IN THE "+_u.find(s=>s[0]===e.kind)[1]+"\u2026");let n=zM(e.kind);return Promise.all(n.map(s=>qM(s))).then(s=>{if(e.disposed||t!==e.token)return s.forEach(o=>o&&np(o)),null;let r={};n.forEach((o,c)=>{r[o]=s[c]});let a=og(e.kind,r);return a||(s.forEach(o=>o&&np(o)),a=ag(e.kind),a.userData.missing=n.filter((o,c)=>!s[c])),e.engine=a,e.scene.add(a),lg(e),e.loading=!1,sp(e,""),e.layer.innerHTML="",rp(a.userData.parts,cg(e.e)),e.dirty=!0,e.kind})}function XM(i){let e=ea;return e?(e.goal=i===void 0?e.goal>.5?0:1:i?1:0,e.dirty=!0,e.goal>.5):!1}function jM(){let i=ea;if(!i)return{open:!1};let e=i.engine?i.engine.userData.parts:[],t=i.engine?i.engine.userData:{};return{open:!0,engine:i.kind,exploded:i.goal>.5,e:i.e,parts:e.length,labels:e.filter(n=>n.userData.label).map(n=>n.userData.label),loading:!!i.loading,real:!!t.real,ids:t.ids||[],missing:t.missing||[]}}function KM(i={}){let e=ea;e&&(i.az!==void 0&&(e.az=i.az),i.el!==void 0&&(e.el=i.el),i.zoom!==void 0&&(e.zoom=i.zoom),e.lastUser=performance.now()+1e9,e.dirty=!0)}function ug(){let i=ea;i&&(ea=null,sp(i,""),i.disposed=!0,cancelAnimationFrame(i.raf),i.ro.disconnect(),i.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&[].concat(e.material).forEach(t=>{for(let n in t)t[n]&&t[n].isTexture&&t[n].dispose();t.dispose()})}),i.pmrem.dispose(),i.renderer.dispose(),i.renderer.forceContextLoss(),i.cv.remove(),i.layer.remove())}typeof window<"u"&&(window.pitEngine={ENGINES:_u,REAL:Hc,open:WM,close:ug,setEngine:hg,explode:XM,state:jM,view:KM,buildEngine:ag,assembleReal:og,explodeAt:rp});var YM=new TextEncoder,ms=(...i)=>new Uint8Array(i),on=i=>ms(i>>>8&255,i&255),ht=i=>ms(i>>>24&255,i>>>16&255,i>>>8&255,i&255),Hs=i=>YM.encode(i);function gr(i){let e=0;for(let s of i)e+=s.length;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.length;return t}var Mi=(i,...e)=>{let t=gr(e);return gr([ht(8+t.length),Hs(i),t])},Kn=(i,e,t,...n)=>Mi(i,ms(e,t>>>16&255,t>>>8&255,t&255),...n),fg=gr([ht(65536),ht(0),ht(0),ht(0),ht(65536),ht(0),ht(0),ht(0),ht(1073741824)]),vi=i=>new Uint8Array(i);function dg(i){let e=[];for(let t of i){let n=e[e.length-1];n&&n[1]===t?n[0]++:e.push([1,t])}return e}function JM(i,e,t,n){let s=Math.round(i.duration/i.timescale*t),r=i.kind==="video",a=Kn("tkhd",0,3,ht(0),ht(0),ht(e),ht(0),ht(s),vi(8),on(0),on(0),on(r?0:256),on(0),fg,ht(r?i.width<<16:0),ht(r?i.height<<16:0)),o=Kn("mdhd",0,0,ht(0),ht(0),ht(i.timescale),ht(i.duration),on(21956),on(0)),c=Kn("hdlr",0,0,ht(0),Hs(r?"vide":"soun"),vi(12),Hs(r?"VideoHandler\0":"SoundHandler\0")),l=r?Kn("vmhd",0,1,vi(8)):Kn("smhd",0,0,vi(4)),h=Mi("dinf",Kn("dref",0,0,ht(1),Kn("url ",0,1))),d;if(r)d=Mi("avc1",vi(6),on(1),vi(16),on(i.width),on(i.height),ht(4718592),ht(4718592),ht(0),on(1),vi(32),on(24),on(65535),Mi("avcC",i.description));else if(i.codec==="aac"){let m=i.description,p=gr([ms(5,m.length),m]),b=gr([ms(4,13+p.length,64,21,0,0,0),ht(i.bitrate),ht(i.bitrate),p]),_=gr([ms(3,3+b.length+3,0,1,0),b,ms(6,1,2)]);d=Mi("mp4a",vi(6),on(1),vi(8),on(i.channels),on(16),on(0),on(0),ht(i.sampleRate*65536>>>0),Kn("esds",0,0,_))}else d=Mi("Opus",vi(6),on(1),vi(8),on(i.channels),on(16),on(0),on(0),ht(48e3*65536>>>0),Mi("dOps",ms(0,i.channels),on(i.preSkip),ht(i.sampleRate),on(0),ms(0)));let u=Kn("stsd",0,0,ht(1),d),f=dg(i.samples.map(m=>m.dur)),g=Kn("stts",0,0,ht(f.length),...f.map(([m,p])=>gr([ht(m),ht(p)]))),y=[u,g];if(r){let m=0,p=i.samples.map(_=>{let x=_.cts-m;return m+=_.dur,x});if(p.some(_=>_!==0)){let _=dg(p);y.push(Kn("ctts",1,0,ht(_.length),..._.map(([x,E])=>gr([ht(x),ht(E>>>0)]))))}let b=[];i.samples.forEach((_,x)=>{_.key&&b.push(x+1)}),y.push(Kn("stss",0,0,ht(b.length),...b.map(ht)))}return y.push(Kn("stsc",0,0,ht(1),ht(1),ht(1),ht(1))),y.push(Kn("stsz",0,0,ht(0),ht(i.samples.length),...i.samples.map(m=>ht(m.data.length)))),y.push(Kn("stco",0,0,ht(n.length),...n.map(ht))),Mi("trak",a,Mi("mdia",o,c,Mi("minf",l,h,Mi("stbl",...y))))}function pg(i){let t=Mi("ftyp",Hs("isom"),ht(512),Hs("isom"),Hs("iso2"),Hs("avc1"),Hs("mp41")),n=[];i.forEach((l,h)=>{let d=0;l.samples.forEach((u,f)=>{n.push({ti:h,si:f,time:d/l.timescale}),d+=u.dur})}),n.sort((l,h)=>l.time-h.time||l.ti-h.ti);let s=l=>{let h=i.map(()=>[]),d=l;for(let g of n)h[g.ti][g.si]=d,d+=i[g.ti].samples[g.si].data.length;let u=Math.max(...i.map(g=>Math.round(g.duration/g.timescale*1e3))),f=Kn("mvhd",0,0,ht(0),ht(0),ht(1e3),ht(u),ht(65536),on(256),vi(10),fg,vi(24),ht(i.length+1));return Mi("moov",f,...i.map((g,y)=>JM(g,y+1,1e3,h[y])))},r=8;for(let l of i)for(let h of l.samples)r+=h.data.length;let a=s(0);a=s(t.length+a.length+8);let o=new Uint8Array(t.length+a.length+r),c=0;o.set(t,c),c+=t.length,o.set(a,c),c+=a.length,o.set(ht(r),c),o.set(Hs("mdat"),c+4),c+=8;for(let l of n){let h=i[l.ti].samples[l.si].data;o.set(h,c),c+=h.length}return o}async function mg(i=1080,e=1920){if(!window.VideoEncoder||!window.AudioEncoder||!window.VideoFrame||!window.AudioData)return{ok:!1,why:"no WebCodecs"};let t={codec:"avc1.640028",width:i,height:e,bitrate:8e6,framerate:30,avc:{format:"avc"}},n=null,s="no-preference";for(let a of["prefer-hardware","no-preference"])for(let o of["avc1.640028","avc1.4D0028","avc1.42E028"]){if(n)break;try{(await VideoEncoder.isConfigSupported({...t,codec:o,hardwareAcceleration:a})).supported&&(n=o,s=a)}catch{}}if(!n)return{ok:!1,why:"no H.264 encoder"};let r=null;for(let a of["mp4a.40.2","opus"])try{if((await AudioEncoder.isConfigSupported({codec:a,sampleRate:48e3,numberOfChannels:2,bitrate:192e3})).supported){r=a;break}}catch{}return r?{ok:!0,video:n,audio:r,hw:s}:{ok:!1,why:"no AAC / Opus encoder"}}async function ZM(i){let e=await mg(i.W,i.H);if(!e.ok)throw new Error(e.why);let t=i.fps||30,n=Math.max(1,Math.round(i.sec*t)),s=9e4,r=s/t,a={kind:"video",timescale:s,duration:n*r,width:i.W,height:i.H,samples:[],description:null},o=48e3,c=2,l={kind:"audio",timescale:o,duration:0,channels:c,sampleRate:o,bitrate:192e3,samples:[],description:null,codec:e.audio==="opus"?"opus":"aac",preSkip:312},h=null,d=new VideoEncoder({output:(_,x)=>{x&&x.decoderConfig&&x.decoderConfig.description&&!a.description&&(a.description=new Uint8Array(x.decoderConfig.description.slice?x.decoderConfig.description.slice(0):x.decoderConfig.description));let E=new Uint8Array(_.byteLength);_.copyTo(E),a.samples.push({data:E,dur:r,cts:Math.round(_.timestamp/1e6*s),key:_.type==="key"})},error:_=>{h=_}});d.configure({codec:e.video,width:i.W,height:i.H,bitrate:8e6,framerate:t,avc:{format:"avc"},latencyMode:"quality",hardwareAcceleration:e.hw});let u=new AudioEncoder({output:(_,x)=>{if(x&&x.decoderConfig&&x.decoderConfig.description&&!l.description){let S=new Uint8Array(x.decoderConfig.description.slice?x.decoderConfig.description.slice(0):x.decoderConfig.description);l.description=S,l.codec==="opus"&&S.length>=12&&String.fromCharCode(...S.slice(0,8))==="OpusHead"&&(l.preSkip=S[10]|S[11]<<8)}let E=new Uint8Array(_.byteLength);_.copyTo(E),l.samples.push({data:E,dur:Math.round((_.duration||0)/1e6*o),ts:_.timestamp})},error:_=>{h=_}});u.configure({codec:e.audio,sampleRate:o,numberOfChannels:c,bitrate:192e3});let f=i.audio,g=Math.min(f.length,Math.round(i.sec*o)),y=f.getChannelData(0),m=f.getChannelData(Math.min(1,f.numberOfChannels-1));for(let _=0;_<g;_+=1024){let x=Math.min(1024,g-_),E=new Float32Array(x*2);E.set(y.subarray(_,_+x),0),E.set(m.subarray(_,_+x),x);let S=new AudioData({format:"f32-planar",sampleRate:o,numberOfFrames:x,numberOfChannels:2,timestamp:Math.round(_/o*1e6),data:E});u.encode(S),S.close(),u.encodeQueueSize>64&&await new Promise(C=>setTimeout(C,0))}let p=u.flush();for(let _=0;_<n;_++){if(h)throw h;if(i.cancelled&&i.cancelled()){try{d.close(),u.close()}catch{}throw new Error("cancelled")}let x=await i.draw(_/t),E=new VideoFrame(x,{timestamp:Math.round(_/t*1e6),duration:Math.round(1e6/t)});for(d.encode(E,{keyFrame:_%(t*2)===0}),E.close();d.encodeQueueSize>6;)await new Promise(S=>setTimeout(S,1));i.progress&&_%5===0&&i.progress(_,n)}if(await d.flush(),await p,d.close(),u.close(),h)throw h;if(!a.description)throw new Error("the video encoder gave no H.264 header");l.codec==="aac"&&!l.description&&(l.description=ms(17,144)),l.samples.forEach(_=>{_.dur||(_.dur=l.codec==="aac"?1024:960)}),l.duration=l.samples.reduce((_,x)=>_+x.dur,0);let b=pg(l.samples.length?[a,l]:[a]);return i.progress&&i.progress(n,n),new Blob([b],{type:"video/mp4"})}window.clipEnc={supported:mg,render:ZM,muxMp4:pg};function $M(i,e,t){let n=t.length,s=[];if(!n)return s;let r=t.map(()=>0),a=(i&&i.length?i:[0]).filter(o=>o>=0&&o<e);a[0]!==0&&a.unshift(0);for(let o=0;o<a.length;o++){let c=a[o],l=o+1<a.length?a[o+1]:e,h=l-c,d=o%n,u=t[d]||0;r[d]+h>u&&(r[d]=0),s.push({t0:c,t1:l,src:d,from:Math.min(r[d],Math.max(0,u-h))}),r[d]+=h}return s}function QM(i,e){let t=0,n=i.length-1;for(;t<n;){let r=t+n+1>>1;i[r].t0<=e?t=r:n=r-1}let s=i[t];return s?{src:s.src,time:s.from+(e-s.t0),index:t}:null}function eE(i,e,t=.15){let n=0;for(let s of i||[]){let r=e-s;if(r>=0&&r<t&&(n=Math.max(n,1-r/t)),s>e)break}return n}function tE(i,e,t){if(!i||!i.length)return 0;let n=i._top??(i._top=Math.max(1e-6,...i)),s=Math.min(i.length-1,Math.max(0,Math.floor(t*e)));return i[s]/n}async function nE(i,e=.25,t=()=>!1){let a=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(64,36):Object.assign(document.createElement("canvas"),{width:64,height:36})).getContext("2d",{willReadFrequently:!0}),o=i.duration||0,c=[],l=d=>new Promise(u=>{let f=()=>{i.removeEventListener("seeked",f),clearTimeout(g),u()},g=setTimeout(f,800);i.addEventListener("seeked",f),i.currentTime=d}),h=null;for(let d=0;d<o&&!t();d+=e){await l(d),a.drawImage(i,0,0,64,36);let u=a.getImageData(0,0,64,36).data,f=new Float32Array(2304);for(let g=0;g<2304;g++)f[g]=.299*u[g*4]+.587*u[g*4+1]+.114*u[g*4+2];c.push(gg(f,h,64,36)),h=f}return bg(c,e)}function gg(i,e,t,n){let s=new Float32Array(t);if(e)for(let o=0;o<n;o++)for(let c=0;c<t;c++)s[c]+=Math.abs(i[o*t+c]-e[o*t+c]);let r=0,a=0;for(let o=0;o<t;o++)r+=s[o],a+=s[o]*(o+.5);if(r>t*n*2)return a/r/t;r=0,a=0;for(let o=0;o<n;o++)for(let c=0;c<t;c++){let l=i[o*t+c]**2;r+=l,a+=l*(c+.5)}return r>0?a/r/t:.5}function bg(i,e,t=.35){if(!i.length)return{step:e,x:[]};let n=[i[0]],s=t*e;for(let r=1;r<i.length;r++){let a=n[r-1]+(i[r]-n[r-1])*.5;n.push(n[r-1]+Math.max(-s,Math.min(s,a-n[r-1])))}return{step:e,x:n}}function iE(i,e){if(!i||!i.x.length)return .5;let t=e/i.step,n=Math.max(0,Math.min(i.x.length-1,Math.floor(t))),s=Math.min(i.x.length-1,n+1),r=Math.max(0,Math.min(1,t-n));return i.x[n]*(1-r)+i.x[s]*r}function sE(i,e,t,n,s=.5){let r=Math.max(t/i,n/e),a=t/r,o=n/r,c=Math.max(0,Math.min(i-a,s*i-a/2)),l=(e-o)/2;return{x:c,y:l,w:a,h:o}}function rE(i,e=1){let t=[],n=0;for(let s=0;s<e;s++)for(let r of[0,1])t.push({t0:n,t1:n+i,beat:r,label:"BEAT "+"AB"[r]}),n+=i;return t}function aE(i){let e=y=>String(y||"").replace(/\s+/g," ").trim(),t=e(i.style),n=e(i.name)||"Untitled",s=e(i.producer),r=e(i.tags).split(/\s*,\s*/).filter(Boolean),a=r.slice(0,2).join(" "),o=i.bpm>0?Math.round(i.bpm)+" BPM":"",c=e(i.key),l=[t?t+" Type Beat":a?a.replace(/\b\w/g,y=>y.toUpperCase())+" Type Beat":"Type Beat",'"'+n+'"'].join(" - ")+(o?" | "+o:""),h=['"'+n+'"'+(s?" - prod. by "+s:""),[o,c?"Key: "+c:""].filter(Boolean).join(" | "),r.length?"Mood: "+r.join(", "):"","",i.lease?"Licence: "+e(i.lease):"Licence / purchase: (add your terms and link)"].filter((y,m,p)=>y||m>0&&p[m-1]),d=[t&&t+" type beat",t&&t+" instrumental",...r.map(y=>y+" type beat"),...r,o&&o.toLowerCase(),c&&c.toLowerCase()+" beat","type beat","instrumental",s&&s.toLowerCase()].filter(Boolean),u=[...new Set(d.map(y=>y.toLowerCase()))],f=0,g=u.filter(y=>(f+=y.length+1)<=480);return{title:l.slice(0,100),description:h.join(`
`),tags:g}}typeof window<"u"&&(window.clipTools={editPlan:$M,shotAt:QM,pulse:eE,levelAt:tE,analyseMotion:nE,centreOf:gg,smoothPath:bg,pathAt:iE,cropRect:sE,battleOrder:rE,typeBeatText:aE});var cn=window.stageApi,ta=document.getElementById("glCanvas"),Me=window.gl3d={active:!1,flying:!1,clashHits:[],gpuInfo:null,fps:0,quality:"auto",lowQuality:!1},un;if(window.SAFE_MODE)un=null;else try{un=new li({canvas:ta,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{un=null}if(un&&un.getContext()){Me.active=!0;let i=un.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");Me.gpuInfo={renderer:e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER),vendor:e?i.getParameter(e.UNMASKED_VENDOR_WEBGL):i.getParameter(i.VENDOR),webgl:un.capabilities.isWebGL2?"WebGL 2":"WebGL 1",maxTexture:un.capabilities.maxTextureSize},oE()}function oE(){un.setClearColor(0,0),un.toneMapping=Qn;let i=new Un;i.fog=new Zs(329483,.045);let e=new jt(52,1.6,.05,200),t=new or(un);t.addPass(new cr(i,e));let n=new qi(new he(512,512),.6,.45,.32);t.addPass(n),t.addPass(new no);let s=new uc(7043737,.55);i.add(s);let r=new Xn(16769712,40,40);r.position.set(3,6,-4),i.add(r);let a=new Xn(3718648,30,40);a.position.set(-5,3,6),i.add(a);let o=7,c=new st;i.add(c);let l=new J(new gi(o+1,96),new wt({color:660514,transparent:!0,opacity:.55,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=-.002,c.add(l);let h=new Qt({color:3718648,transparent:!0,opacity:.22}),d=new Qt({color:13938487,transparent:!0,opacity:.6});[1,2,4,8,16,32].forEach(T=>{let L=cn.distToR(T),D=[];for(let H=0;H<=128;H++){let W=H/128*Math.PI*2;D.push(new R(L*Math.sin(W),0,L*Math.cos(W)))}c.add(new tn(new Ye().setFromPoints(D),T===2?d:h))});let u=[];for(let T=0;T<360;T+=30){let L=T*Math.PI/180;u.push(new R(0,0,0),new R(o*Math.sin(L),0,o*Math.cos(L)))}c.add(new On(new Ye().setFromPoints(u),new Qt({color:3718648,transparent:!0,opacity:.08})));let f=new Float32Array(1800*3);for(let T=0;T<1800;T++){let L=new R().randomDirection().multiplyScalar(60+Math.random()*60);L.y=Math.abs(L.y)*.8+2,f.set([L.x,L.y,L.z],T*3)}let g=new qn(new Ye().setAttribute("position",new Tt(f,3)),new mi({color:12572415,size:.18,transparent:!0,opacity:.7,fog:!1}));i.add(g);let y={morning:{file:"w_01_morning_clearing",sky:11050630,horizon:8878164,ground:4339480,light:16769712,amb:.9},berries:{file:"w_02_wildberry_glade",sky:12560284,horizon:7224369,ground:4268057,light:16765632,amb:.85},campfire:{file:"w_03_night_campfire",sky:394765,horizon:393987,ground:5319705,light:16751178,amb:.45},forest:{file:"w_04_forest_canopy",sky:6178618,horizon:7626831,ground:2169863,light:16767392,amb:.7},river:{file:"w_05_turquoise_riverbank",sky:12172987,horizon:9470053,ground:5726556,light:16774368,amb:1},sunset:{file:"w_06_sunset_meadow",sky:16179671,horizon:11833955,ground:2298373,light:16756848,amb:.85},glow:{file:"w_07_glow_stream",sky:11567213,horizon:12088899,ground:5983295,light:16758904,amb:.85},waterfall:{file:"w_08_mossy_waterfall",sky:5718825,horizon:5981482,ground:7296054,light:16773328,amb:.75},alcove:{file:"w_09_crystal_alcove",sky:7821120,horizon:7230801,ground:10261133,light:14207231,amb:.8},bakery:{file:"w_10_woodland_bakery",sky:4531729,horizon:5911835,ground:8148537,light:16763024,amb:.75},picnic:{file:"w_11_wildflower_picnic",sky:15789539,horizon:10981742,ground:4402962,light:16774368,amb:1},cave:{file:"w_12_crystal_cave_party",sky:4463901,horizon:7223854,ground:4397848,light:16751312,amb:.6},summit:{file:"w_13_granite_summit",sky:11709371,horizon:12690054,ground:3352619,light:16769216,amb:.9}};Me.worldIds=Object.keys(y);let m={glass:null,wire:{sky:132620,fog:199186,rings:6220500,bright:!0},stars:{sky:66056,fog:131850,rings:10466559,stars:2.2},fire:{sky:1705730,fog:2755586,rings:16742954},lava:{sky:1311756,fog:2754584,rings:16732064},rain:{sky:528924,fog:792612,rings:10475775}},p=30,b=2*Math.PI*p/4,_=b/(1280/704),x=-5.5,E=new st;E.visible=!1,i.add(E);let S=new wt({side:An,fog:!1,depthWrite:!1,toneMapped:!1}),C=new J(new sn(p,p,_,128,1,!0),S);C.position.y=x-.45*_+_/2,C.renderOrder=-10,E.add(C);let v=new wt({fog:!1,depthWrite:!1,toneMapped:!1}),A=new J(new gi(p*1.01,96),v);A.rotation.x=-Math.PI/2,A.position.y=C.position.y-_/2+.05,A.renderOrder=-11,E.add(A);let I=document.createElement("canvas");I.width=I.height=256;let F=new gn(I);F.colorSpace=Bt;let k=new wt({map:F,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),z=new J(new gi(p*.98,96),k);z.rotation.x=-Math.PI/2,z.position.y=-.01,z.renderOrder=-9,E.add(z);let O=T=>"#"+T.toString(16).padStart(6,"0");function V(T){let L=I.getContext("2d"),D=L.createRadialGradient(128,128,0,128,128,128);D.addColorStop(0,O(T.ground)+"e6"),D.addColorStop(.28,O(T.ground)+"cc"),D.addColorStop(.5,O(T.ground)+"40"),D.addColorStop(.62,O(T.ground)+"00"),D.addColorStop(1,O(T.ground)+"00"),L.clearRect(0,0,256,256),L.fillStyle=D,L.fillRect(0,0,256,256),F.needsUpdate=!0,v.color.set(O(T.ground)).convertSRGBToLinear()}let K=null,Y=null,fe="",$=!1;function le(T){Y&&Y!==T&&Y.dispose(),Y=T,T.colorSpace=Bt,T.wrapS=Js,T.repeat.set(4,1),S.map=T,S.needsUpdate=!0,$=!0}function ce(T){let L=y[T];if(!L||T===fe)return;fe=T,$=!1,S.map=null,S.color.setHex(L.horizon),S.needsUpdate=!0,K&&(K.pause(),K.removeAttribute("src"),K.load(),K=null);let D=()=>new Ds().load("/worlds/"+L.file+".webp",W=>{fe===T&&(S.color.setHex(16777215),le(W))},void 0,()=>{if(fe===T){let W=Me.onWorldMissing||window.worldMissing;W&&W(T)}}),H=document.createElement("video");H.muted=!0,H.loop=!0,H.playsInline=!0,H.crossOrigin="anonymous",H.preload="auto",H.addEventListener("loadeddata",()=>{fe===T&&(S.color.setHex(16777215),le(new jo(H)))},{once:!0}),H.addEventListener("error",()=>{fe===T&&D()},{once:!0}),H.src="/worlds/"+L.file+".mp4",K=H,H.play().catch(()=>{})}Me._world={ground:z,back:C,floor:l,worldGrp:E},Me.worldState=()=>({id:fe,shown:E.visible,loaded:$,video:!!(Y&&Y.isVideoTexture),playing:!!(K&&!K.paused)});let Xe={fog:329483,amb:7043737,ambI:.55,key:16769712,rings:3718648};function De(){let T=Me.globeStyle,L=y[T],D=m[T],H=!!L&&!Me.globe;E.visible=H,l.visible=!H,L?(ce(T),V(L)):K&&K.pause(),K&&L&&K.play().catch(()=>{}),L?(i.background=Me.globe?null:new Ne(L.sky),Me.globe||(i.fog=new Zs(L.horizon,.012)),s.color.setHex(L.light),s.intensity=L.amb,r.color.setHex(L.light),h.opacity=.14,g.visible=!Me.globe&&T==="campfire"):(i.background=D&&!Me.globe?new Ne(D.sky):null,Me.globe||(i.fog=new Zs(D?D.fog:Xe.fog,.045)),s.color.setHex(Xe.amb),s.intensity=Xe.ambI,r.color.setHex(Xe.key),h.opacity=D&&D.bright?.5:.22,g.visible=!Me.globe,g.material.size=D&&D.stars?.18*D.stars:.18),h.color.setHex(D?D.rings:L?L.light:Me.themeRing??Xe.rings)}Me.applyLook=De,document.addEventListener("visibilitychange",()=>{K&&(document.hidden?K.pause():(E.visible||Me.globe)&&K.play().catch(()=>{}))});let ft=new st;i.add(ft);let xt=new tt({color:15067115,emissive:10134706,emissiveIntensity:.35,roughness:.4}),_t=new J(new It(.16,24,16),xt);_t.position.y=.25,ft.add(_t);let ne=new J(new ts(.035,.12,12),xt);ne.rotation.x=Math.PI/2,ne.position.set(0,.25,.18),ft.add(ne);let oe=new J(new Rs(.19,.022,8,32,Math.PI),new tt({color:3718648,emissive:3718648,emissiveIntensity:1.2}));oe.position.y=.25,oe.rotation.y=Math.PI/2,ft.add(oe);let Ue=new On(new zr(new It(cn.distToR(2),24,12)),new Qt({color:3718648,transparent:!0,opacity:.12}));ft.add(Ue);let ct=new On(new Ye,new Qt({color:13938487,transparent:!0,opacity:.32}));i.add(ct);let Ee="",Ce=new tn(new Ye,new za({color:16763213,dashSize:.25,gapSize:.15}));i.add(Ce);let ut="",ee=new Qt({color:16728128}),pe=[],ye=new st,Se=new tt({color:15910811,emissive:7027999,emissiveIntensity:.25,roughness:.55,metalness:.05}),Te=new J(new Gt(.09,.03,.1),Se);ye.add(Te);let Pe=[];[-.033,-.011,.011,.033].forEach((T,L)=>{let D=new st;D.position.set(T,0,.05);let H=new J(new Nr(.009,.045-Math.abs(L-1.5)*.006,4,8),Se);H.rotation.x=Math.PI/2,H.position.z=.03,D.add(H),ye.add(D),Pe.push(D)});let We=new st;We.position.set(-.05,0,0);let Qe=new J(new Nr(.01,.035,4,8),Se);Qe.rotation.z=Math.PI/2.6,Qe.position.set(-.02,0,.02),We.add(Qe),ye.add(We);let ot=new tn(new Ye().setFromPoints([new R,new R]),new Qt({color:16765562,transparent:!0,opacity:.85}));i.add(ot),ot.visible=!1,e.add(ye),i.add(e),ye.position.set(.2,-.1,-.5),ye.rotation.set(-.35,.25,.1),ye.scale.setScalar(.72);let N=["auto","manta","phoenix","jellyfish","serpent","fireflies","orb","whale","dragon","owl","butterfly","octopus","koi","comet","crystal"];Me.creatureNames={auto:"Auto",manta:"Manta ray",phoenix:"Phoenix",jellyfish:"Jellyfish",serpent:"Serpent",fireflies:"Firefly swarm",orb:"Orb guardian",whale:"Whale",dragon:"Dragon",owl:"Owl",butterfly:"Butterfly",octopus:"Octopus",koi:"Koi fish",comet:"Comet",crystal:"Crystal"};function Ut(T){if((T.width||1)>1.55)return"jellyfish";let L=T.tone||1e3;return L<220?"manta":L<650?"serpent":L<2600?"phoenix":"fireflies"}let yt=(T,L=1.6)=>new tt({color:T,emissive:T,emissiveIntensity:L,roughness:.35,metalness:.1});function P(T,L,D,H,W=.035){let de=new wt({color:16777215}),re=new wt({color:328965});[-1,1].forEach(ve=>{let ae=new J(new It(W,12,8),de);ae.position.set(L*ve,D,H),T.add(ae);let Q=new J(new It(W*.5,8,6),re);Q.position.set(L*ve,D,H+W*.75),T.add(Q)})}function M(T,L){let D=new zi;return D.moveTo(0,0),D.quadraticCurveTo(T*.5,L*.9,T,L*.1),D.quadraticCurveTo(T*.55,-L*.2,0,-L*.5),new ac(D)}function G(T,L){let D=new st,H={kind:T},W=yt(L),de=yt(L,.6);if(W.side=de.side=Rn,T==="manta"){let Q=new J(new It(.32,24,12),W);Q.scale.set(1,.28,1.25),D.add(Q),H.wings=[-1,1].map(ge=>{let xe=new J(M(.75,.7),de);xe.rotation.x=-Math.PI/2,xe.scale.x=ge;let me=new st;return me.add(xe),me.position.x=ge*.18,D.add(me),me});let be=new J(new ts(.03,.8,8),de);be.rotation.x=-Math.PI/2,be.position.z=-.75,D.add(be),P(D,.13,.07,.33)}else if(T==="phoenix"){let Q=new J(new It(.16,20,12),W);Q.scale.set(.8,.8,1.5),D.add(Q);let be=new J(new It(.1,16,12),W);be.position.set(0,.07,.25),D.add(be);let ge=new J(new ts(.035,.12,8),yt(16765562,2));ge.rotation.x=Math.PI/2,ge.position.set(0,.06,.37),D.add(ge),H.wings=[-1,1].map(xe=>{let me=new J(M(.65,.32),de);me.rotation.x=-Math.PI/2,me.scale.x=xe;let Ie=new st;return Ie.add(me),Ie.position.x=xe*.1,D.add(Ie),Ie}),H.tail=[-.12,0,.12].map(xe=>{let me=new J(new Bn(.06,.45),de);return me.position.z=-.38,me.rotation.set(-Math.PI/2,0,xe),D.add(me),me}),P(D,.05,.11,.31,.025)}else if(T==="jellyfish"){let Q=yt(L,1.2);Q.transparent=!0,Q.opacity=.75;let be=new J(new It(.34,28,14,0,Math.PI*2,0,Math.PI/2),Q);D.add(be),H.bell=be,H.tentacles=[];for(let ge=0;ge<9;ge++){let xe=ge/9*Math.PI*2,me=14,Ie=new Float32Array(me*3),Nt=new Ye().setAttribute("position",new Tt(Ie,3)),et=new tn(Nt,new Qt({color:L,transparent:!0,opacity:.8}));et.userData={a:xe,n:me},D.add(et),H.tentacles.push(et)}}else if(T==="serpent"){H.segs=[];for(let be=0;be<11;be++){let ge=new J(new It(.11*(1-be*.065),14,10),be===0?W:de);D.add(ge),H.segs.push(ge)}let Q=new st;P(Q,.05,.05,.07,.022),H.segs[0].add(Q)}else if(T==="fireflies"){let be=new Float32Array(210),ge=[];for(let me=0;me<70;me++)ge.push([Math.random()*6.28,Math.random()*6.28,.2+Math.random()*.35,.5+Math.random()]);let xe=new qn(new Ye().setAttribute("position",new Tt(be,3)),new mi({color:L,size:.07,transparent:!0,opacity:.95,blending:Mn,depthWrite:!1}));D.add(xe),H.swarm={pts:xe,seeds:ge},D.add(new J(new It(.05,10,8),W))}else if(T==="whale"){let Q=new J(new It(.3,24,14),W);Q.scale.set(.8,.65,1.6),D.add(Q);let be=new J(new It(.28,20,10),yt(14870768,.5));be.scale.set(.7,.4,1.4),be.position.y=-.08,D.add(be),H.wings=[-1,1].map(xe=>{let me=new J(M(.28,.16),de);me.rotation.x=-Math.PI/2,me.scale.x=xe;let Ie=new st;return Ie.add(me),Ie.position.set(xe*.2,-.08,.12),D.add(Ie),Ie});let ge=new st;[-1,1].forEach(xe=>{let me=new J(M(.26,.16),de);me.rotation.x=-Math.PI/2,me.scale.x=xe,ge.add(me)}),ge.position.z=-.55,D.add(ge),H.fluke=ge,P(D,.2,.02,.32,.028)}else if(T==="dragon"){H.segs=[];for(let ge=0;ge<9;ge++){let xe=new J(new It(.12*(1-ge*.08),14,10),ge===0?W:de);D.add(xe),H.segs.push(xe)}let Q=H.segs[0];[-1,1].forEach(ge=>{let xe=new J(new ts(.02,.12,6),yt(16765562,1.8));xe.position.set(ge*.05,.1,-.02),xe.rotation.x=-.5,Q.add(xe)});let be=new st;P(be,.05,.04,.08,.022),Q.add(be),H.wings=[-1,1].map(ge=>{let xe=new J(M(.6,.45),de);xe.rotation.x=-Math.PI/2,xe.scale.x=ge;let me=new st;return me.add(xe),me.position.set(ge*.08,.05,-.15),D.add(me),me})}else if(T==="owl"){let Q=new J(new It(.2,20,14),W);Q.scale.set(1,1.25,.9),D.add(Q);let be=new J(new gi(.15,24),yt(15857145,.4));be.position.set(0,.08,.17),D.add(be),[-1,1].forEach(ge=>{let xe=new J(new ts(.04,.1,6),W);xe.position.set(ge*.11,.27,.02),D.add(xe)}),H.wings=[-1,1].map(ge=>{let xe=new J(M(.5,.3),de);xe.rotation.x=-Math.PI/2,xe.scale.x=ge;let me=new st;return me.add(xe),me.position.set(ge*.15,.02,0),D.add(me),me}),P(D,.06,.1,.18,.045)}else if(T==="butterfly"){let Q=new J(new Nr(.03,.3,4,10),W);Q.rotation.x=Math.PI/2,D.add(Q);let be=yt(L,1);be.side=Rn,be.transparent=!0,be.opacity=.85,H.wings=[-1,1].map(ge=>{let xe=new st,me=new J(new gi(.28,24),be);me.scale.set(1,.75,1),me.rotation.x=-Math.PI/2,me.position.set(ge*.26,0,.08),xe.add(me);let Ie=new J(new gi(.18,20),be);return Ie.rotation.x=-Math.PI/2,Ie.position.set(ge*.18,0,-.14),xe.add(Ie),D.add(xe),xe}),[-1,1].forEach(ge=>{let xe=new J(new sn(.004,.004,.18),W);xe.position.set(ge*.04,.06,.24),xe.rotation.set(.9,0,ge*-.3),D.add(xe)})}else if(T==="octopus"){let Q=new J(new It(.24,24,16),W);Q.scale.set(1,1.2,1),Q.position.y=.12,D.add(Q),H.bell=Q,H.tentacles=[];for(let be=0;be<8;be++){let ge=be/8*Math.PI*2,xe=16,me=new Float32Array(xe*3),Ie=new Ye().setAttribute("position",new Tt(me,3)),Nt=new tn(Ie,new Qt({color:L}));Nt.userData={a:ge,n:xe,curl:!0},D.add(Nt),H.tentacles.push(Nt)}P(D,.09,.12,.2,.04)}else if(T==="koi"){H.segs=[];for(let ge=0;ge<7;ge++){let xe=new J(new It(.13*(1-ge*.11),16,10),ge%2?yt(16317180,.6):W);xe.scale.set(.8,.7,1.2),D.add(xe),H.segs.push(xe)}let Q=new J(M(.18,.2),de);Q.rotation.set(0,Math.PI/2,0),H.segs[6].add(Q),H.koiTail=Q;let be=new st;P(be,.07,.03,.08,.02),H.segs[0].add(be)}else if(T==="comet"){let Q=new J(new Hr(.13,1),W);D.add(Q),H.cage=Q;let be=90,ge=new Float32Array(be*3),xe=[];for(let Ie=0;Ie<be;Ie++)xe.push([Math.random(),(Math.random()-.5)*2,(Math.random()-.5)*2,.6+Math.random()]);let me=new qn(new Ye().setAttribute("position",new Tt(ge,3)),new mi({color:L,size:.06,transparent:!0,opacity:.9,blending:Mn,depthWrite:!1}));D.add(me),H.trail={pts:me,seeds:xe}}else if(T==="crystal"){let Q=new J(new Ha(.26,0),W);Q.scale.set(.7,1.3,.7),D.add(Q),H.cage=Q,H.shards=[0,1,2,3,4].map(be=>{let ge=new J(new Ha(.06,0),de);return ge.userData.a=be/5*Math.PI*2,D.add(ge),ge})}else{let Q=new J(new It(.16,20,14),W);D.add(Q);let be=new J(new Hr(.3,1),new wt({color:L,wireframe:!0,transparent:!0,opacity:.5}));D.add(be),H.cage=be,P(D,.05,.04,.14,.03)}let re=new J(new gi(.4,32),new wt({color:L,transparent:!0,opacity:.09,depthWrite:!1}));re.rotation.x=-Math.PI/2,H.shadow=re;let ve=new tn(new Ye().setFromPoints([new R,new R]),new za({color:9741240,dashSize:.05,gapSize:.05,transparent:!0,opacity:.5}));H.heightLine=ve;let ae=new J(new It(.55,8,6),new wt({visible:!1}));return D.add(ae),H.hit=ae,H.mats=[W,de],{group:D,parts:H}}let q=new Map,ie=["umi","kyo","kyoken","kodri","ume","baby_capybara","mimith","splash","fox","axolotl","gecko","giraffe","llama","mama_bear","dog_mom","dog_dad","ember","fern","pebble","midnight","kitten_orange","kitten_calico","kitten_grey","kitten_cream","kitten_black_white"],we=[[/kick|snare|drum|hat|perc|clap|tom|cymbal|loop/i,"pw_drag_blower"],[/bass|808|sub/i,"pw_rot_rotor"],[/vox|vocal|voice|lead|adlib|hook|verse|rap|sing|choir|bgv/i,"pw_v8_turbo"],[/key|piano|pad|synth|organ|rhodes|chord/i,"pw_v8_plenum"],[/guitar|gtr/i,"pw_v8_headers"],[/string|violin|cello|fx|riser|sweep|ambien/i,"pw_v8_intercooler"],[/mix|master|bus|stem|beat/i,"pw_v8_block"]];function Ae(T){let L=(T.name||"")+" "+(T.module||"");for(let[H,W]of we)if(H.test(L))return W;let D=T.tone||1e3;return D<160?"pw_rot_rotor":D<400?"pw_drag_blower":D<1200?"pw_v8_plenum":D<3e3?"pw_v8_turbo":"pw_rot_turbo"}Me.engineFor=Ae,Me.cast=ie.slice(),Me.creatureTheme="cast",Me.castOn=!0;let te=new Map,ue=null,Fe=0,rt=T=>Me.creatureTheme==="engine"?Ae(T):Me.creatureTheme==="cast"?"cast_"+ie[T.self?0:1+(Math.max(1,T.slot||1)-1)%(ie.length-1)]:"";function Ge(T){let L=te.get(T);return L&&L!=="loading"&&L!=="missing"?L:(L||(ue||(ue=new us,ue.setMeshoptDecoder(hr)),te.set(T,"loading"),ue.load("/models3d/"+T+".glb",D=>{let H=D.scene;if(T.startsWith("pw_")){let W=new ln().setFromObject(H),de=W.getSize(new R),re=W.getCenter(new R),ve=1/Math.max(1e-6,de.x,de.y,de.z),ae=new st;H.position.sub(re).multiplyScalar(1),ae.add(H),ae.scale.setScalar(ve),ae.userData.engine=!0,te.set(T,ae)}else te.set(T,H);Fe++},void 0,()=>{te.set(T,"missing"),Fe++})),null)}Me.setCreatureTheme=T=>{Me.creatureTheme=["cast","engine","classic"].includes(T)?T:"cast",Me.castOn=Me.creatureTheme==="cast",Fe++},Me.setCast=T=>Me.setCreatureTheme(T?"cast":"classic"),Me.castState=()=>({on:Me.castOn,loaded:[...te.entries()].filter(([,T])=>typeof T=="object").map(([T])=>T),missing:[...te.entries()].filter(([,T])=>T==="missing").map(([T])=>T),shown:[...q.values()].filter(T=>T.castName&&T.castName.startsWith("cast_")).map(T=>T.castName.slice(5)),engine:[...q.values()].filter(T=>T.castName&&T.castName.startsWith("pw_")).map(T=>T.castName),theme:Me.creatureTheme});function Oe(T,L,D){let H=T.group,W=new Set([T.parts.hit]),de=new st;[...H.children].forEach(ve=>{W.has(ve)||de.add(ve)}),de.visible=!1,H.add(de);let re=D.clone(!0);D.userData.engine?(re.scale.multiplyScalar(.75),re.position.y=.12,re.userData.spin=!0):(re.scale.setScalar(.62),re.position.y=-.15),H.add(re),T.parts.castObj=re,re.traverse(ve=>{ve.isMesh&&(ve.frustumCulled=!0)}),T.castName=L}function nt(T){if(T.self)return new Ne(16101931);let L=Math.max(0,Math.min(1,Math.log((T.tone||1e3)/60)/Math.log(8e3/60))),D=L<.1?L*180:70+(L-.1)/.9*200;return new Ne().setHSL(D/360,.85,.58)}function dt(T){let L=new Set;T.forEach(D=>{let H=D.self?"self":"s"+D.slot;L.add(H);let W=D.creature>0&&N[D.creature]?N[D.creature]:Ut(D),de=nt(D),re=de.getHexString(),ve=q.get(H),ae=rt(D),Q=ae?Ge(ae):null,be=ae+(Q?":ok":"");if(!ve||ve.kind!==W||ve.colourKey!==re||ve.castKey!==be){let ge=ve?ve.pos:null;ve&&(i.remove(ve.group),i.remove(ve.parts.shadow),i.remove(ve.parts.heightLine));let xe=G(W,de);ve={group:xe.group,parts:xe.parts,kind:W,colourKey:re,pos:ge,castKey:be,castName:""},Q&&Oe(ve,ae,Q),i.add(ve.group),i.add(ve.parts.shadow),i.add(ve.parts.heightLine),q.set(H,ve)}ve.obj=D});for(let[D,H]of q)L.has(D)||(i.remove(H.group),i.remove(H.parts.shadow),i.remove(H.parts.heightLine),q.delete(D))}function Et(T,L,D){let H=T.obj,W=T.parts,de=new R(...cn.worldPos(H.az,H.el,H.dist));T.pos?T.pos.lerp(de,Math.min(1,D*10)):T.pos=de.clone();let re=Math.max(0,Math.min(1,((H.lufs??-40)+50)/44)),ve=Math.sin(L*1.3+(H.slot||0))*.05;T.group.position.copy(T.pos).add(new R(0,.15+ve,0)),W.castObj&&W.castObj.userData.spin&&(W.castObj.rotation.y+=D*(.25+1.2*Math.max(0,Math.min(1,((H.lufs??-40)+50)/44))));let ae=T.castName?new R(e.position.x-T.pos.x,0,e.position.z-T.pos.z):new R(-T.pos.x,0,-T.pos.z);ae.lengthSq()>1e-4&&(T.group.rotation.y=Math.atan2(ae.x,ae.z));let Q=.75+.6*re,be=.75+.35*(H.width??1);T.group.scale.set(Q*be,Q,Q),W.mats.forEach((me,Ie)=>me.emissiveIntensity=(Ie?.5:1.2)+1.6*re);let ge=2+7*re;if(W.wings&&W.wings.forEach((me,Ie)=>me.rotation.z=(Ie?-1:1)*Math.sin(L*ge)*(W.kind==="manta"?.45:.9)),W.tail&&W.tail.forEach((me,Ie)=>me.rotation.y=Math.sin(L*3+Ie)*.25),W.bell){let me=1+.12*Math.sin(L*(2+3*re));W.bell.scale.set(me,1/me,me)}if(W.tentacles&&W.tentacles.forEach(me=>{let{a:Ie,n:Nt}=me.userData,et=me.geometry.attributes.position.array;if(me.userData.curl){for(let it=0;it<Nt;it++){let Ht=it/(Nt-1),xn=.18+Ht*.3,Yn=Math.sin(L*1.6+Ie*2+Ht*3)*.35*Ht;et[it*3]=Math.cos(Ie+Yn)*xn,et[it*3+1]=-Ht*.55+Math.sin(L*2+it*.6+Ie)*.04+Ht*Ht*.2,et[it*3+2]=Math.sin(Ie+Yn)*xn}me.geometry.attributes.position.needsUpdate=!0;return}for(let it=0;it<Nt;it++){let Ht=it/(Nt-1);et[it*3]=Math.cos(Ie)*.24*(1-Ht*.4)+Math.sin(L*2+it*.5+Ie)*.05*Ht,et[it*3+1]=-Ht*.85,et[it*3+2]=Math.sin(Ie)*.24*(1-Ht*.4)+Math.cos(L*1.7+it*.4)*.05*Ht}me.geometry.attributes.position.needsUpdate=!0}),W.segs&&W.segs.forEach((me,Ie)=>me.position.set(Math.sin(L*3-Ie*.6)*.12*(Ie/10+.2),Math.sin(L*2-Ie*.4)*.03,-Ie*.11)),W.swarm){let me=W.swarm.pts.geometry.attributes.position.array;W.swarm.seeds.forEach(([Ie,Nt,et,it],Ht)=>{let xn=L*it*(1+re);me[Ht*3]=Math.cos(Ie+xn)*et*Math.cos(Nt+xn*.7),me[Ht*3+1]=Math.sin(Nt+xn*.9)*et*.7,me[Ht*3+2]=Math.sin(Ie+xn)*et*Math.cos(Nt+xn*.5)}),W.swarm.pts.geometry.attributes.position.needsUpdate=!0}if(W.fluke&&(W.fluke.rotation.x=Math.sin(L*ge*.5)*.35),W.koiTail&&(W.koiTail.rotation.y=Math.PI/2+Math.sin(L*ge)*.5),W.trail){let me=W.trail.pts.geometry.attributes.position.array;W.trail.seeds.forEach(([Ie,Nt,et,it],Ht)=>{let xn=(Ie+L*.35*it*(1+re))%1;me[Ht*3]=Nt*xn*.12,me[Ht*3+1]=et*xn*.12,me[Ht*3+2]=-xn*(.6+.8*re)}),W.trail.pts.geometry.attributes.position.needsUpdate=!0}W.shards&&W.shards.forEach(me=>{let Ie=me.userData.a+L*(.6+re);me.position.set(Math.cos(Ie)*.38,Math.sin(L*1.5+me.userData.a)*.12,Math.sin(Ie)*.38),me.rotation.y+=D*2}),W.cage&&(W.cage.rotation.y+=D*(.5+re*2),W.cage.rotation.x+=D*.3),W.shadow.position.set(T.pos.x,.003,T.pos.z),W.shadow.scale.setScalar(.6+.5*(H.width??1)),W.heightLine.geometry.attributes.position.array.set([T.pos.x,0,T.pos.z,T.group.position.x,T.group.position.y,T.group.position.z]),W.heightLine.geometry.attributes.position.needsUpdate=!0,W.heightLine.computeLineDistances()}let U={pos:new R,yaw:0,pitch:0,keys:{},speed:2.6};Me.enterFly=()=>{Me.flying||(Me.flying=!0,U.pos.copy(e.position),U.yaw=cn.cam.yaw,U.pitch=-.35,cn.flash("\u2708 FLY: WASD move \xB7 Q/E down/up \xB7 Shift fast \xB7 drag to look \xB7 click a creature to grab \xB7 wheel pull/push \xB7 Esc exit"))},Me.exitFly=()=>{Me.flying&&(Me.flying=!1,U.keys={},cn.flash("Orbit view"))},window.addEventListener("keydown",T=>{if(!Me.flying)return;let L=T.key.toLowerCase();"wasdqe".includes(L)&&L.length===1&&(U.keys[L]=!0,T.stopImmediatePropagation(),T.preventDefault()),T.key==="Shift"&&(U.keys.shift=!0)},!0),window.addEventListener("keyup",T=>{let L=T.key.toLowerCase();L.length===1&&(U.keys[L]=!1),T.key==="Shift"&&(U.keys.shift=!1)},!0),Me.look=(T,L)=>{U.yaw+=T*.006,U.pitch=Math.max(-1.45,Math.min(1.45,U.pitch-L*.005))};function Be(T){let L=ta.clientWidth||560,D=ta.clientHeight||360;if(e.aspect=L/D,Me.flying){let H=new R(Math.sin(U.yaw)*Math.cos(U.pitch),Math.sin(U.pitch),Math.cos(U.yaw)*Math.cos(U.pitch)),W=new R(Math.cos(U.yaw),0,-Math.sin(U.yaw)),de=new R,re=U.keys;re.w&&de.add(H),re.s&&de.sub(H),re.d&&de.add(W),re.a&&de.sub(W),re.e&&(de.y+=1),re.q&&(de.y-=1),se.move&&de.add(H.clone().multiplyScalar(-se.move[1])).add(W.clone().multiplyScalar(se.move[0])),se.updown&&(de.y+=se.updown),de.lengthSq()>0&&U.pos.addScaledVector(de.normalize(),T*U.speed*(re.shift||se.fast?3:1)),U.pos.y=Math.max(.15,Math.min(12,U.pos.y)),e.position.copy(U.pos),e.lookAt(U.pos.clone().add(H))}else if(Me.globe){let H=cn.cam,W=.3,de=2.4/Math.max(.6,Math.min(1.6,H.zoom)),re=Math.cos(W);e.position.set(0,de*Math.sin(W),-de*re),e.lookAt(0,0,0)}else{let H=cn.vizMode()===1,W=cn.cam,de=H?1.48:W.pitch,re=H?0:W.yaw,ve=(H?12.5:8.6)/W.zoom,ae=Math.cos(de),Q=new R(0,H?0:.5,H?.4:1.8);e.position.set(Q.x-ve*Math.sin(re)*ae,Q.y+ve*Math.sin(de),Q.z-ve*Math.cos(re)*ae),e.lookAt(Q)}e.updateProjectionMatrix(),e.updateMatrixWorld()}let se={move:null,updown:0,fast:!1,prev:{}};function He(T){let L=navigator.getGamepads?Array.from(navigator.getGamepads()).filter(Boolean):[];if(se.move=null,se.updown=0,se.fast=!1,!L.length)return;let D=L[0],H=ge=>Math.abs(ge)<.15?0:ge,W=H(D.axes[0]||0),de=H(D.axes[1]||0),re=H(D.axes[2]||0),ve=H(D.axes[3]||0),ae=ge=>D.buttons[ge]&&D.buttons[ge].pressed,Q=ge=>D.buttons[ge]?D.buttons[ge].value:0,be=ge=>ae(ge)&&!se.prev[ge];!Me.flying&&(W||de||re||ve)&&Me.enterFly(),be(9)&&(Me.flying?Me.exitFly():Me.enterFly()),Me.flying&&(se.move=[W,de],U.yaw+=re*T*2.2,U.pitch=Math.max(-1.45,Math.min(1.45,U.pitch-ve*T*1.8)),se.updown=Q(7)-Q(6),se.fast=ae(10),be(0)&&(Re?Yt():$e()),be(1)&&(Re&&Yt(),Me.exitFly()),Re&&(ae(4)&&(_e=Math.max(.6,_e-T*2.5)),ae(5)&&(_e=Math.min(o,_e+T*2.5)),ae(12)&&cn.nudgeWidth(Re,.6*T),ae(13)&&cn.nudgeWidth(Re,-.6*T))),D.buttons.forEach((ge,xe)=>se.prev[xe]=ge.pressed)}let Re=null,_e=2,lt=0;function $e(){let T=new as;T.setFromCamera(new he(0,0),e);let L=kc(T);L&&(Re=L,_e=e.position.distanceTo(Lt(L).group.position),cn.beginHold(L))}function Yt(){Re&&cn.endHold(Re),Re=null}function Lt(T){return q.get(T.self?"self":"s"+T.slot)}let Pn=new as;function ti(T,L){return new he(T/(ta.clientWidth||1)*2-1,-(L/(ta.clientHeight||1))*2+1)}function kc(T){let L=null,D=1/0;for(let H of q.values()){let W=T.intersectObject(H.parts.hit,!1)[0];W&&W.distance<D&&(D=W.distance,L=H.obj)}return L}Me.pick=(T,L)=>Me.globe?null:(Pn.setFromCamera(ti(T,L),e),kc(Pn)),Me.floorHit=(T,L)=>{Pn.setFromCamera(ti(T,L),e);let D=new R;return Pn.ray.intersectPlane(new Vn(new R(0,1,0),0),D)?[D.x,0,D.z]:null};let gs=null;Me.beginMouseHold=T=>{let L=Lt(T);gs=L?e.position.distanceTo(L.group.position):3},Me.endMouseHold=()=>{gs=null},Me.pull=T=>{gs!==null&&(gs=Math.max(.6,Math.min(14,gs*(T>0?1.08:1/1.08))))};function fo(T){let L=Math.max(.05,T.length());return{az:Math.atan2(T.x,T.z)*180/Math.PI,el:Math.max(-90,Math.min(90,Math.asin(Math.max(-1,Math.min(1,T.y/L)))*180/Math.PI)),dist:cn.rToDist(Math.min(o,L))}}Me.dragTarget=(T,L)=>{if(!Me.flying||gs===null)return null;Pn.setFromCamera(ti(T,L),e);let D=Pn.ray.origin.clone().addScaledVector(Pn.ray.direction,gs);return D.y-=.15,fo(D)};function br(T,L,D){let H=T.clone().project(e);return H.z>1?null:{x:(H.x+1)/2*L,y:(1-H.y)/2*D}}Me.drawOverlay=(T,L,D)=>{let H=[],W=(re,ve,ae,Q,be,ge)=>{T.font=(ge?"bold ":"")+"10px monospace";let xe=T.measureText(re).width+12,me=15,Ie=ae;for(let Nt=0;Nt<6;Nt++){let et=H.find(it=>ve-xe/2<it.x+it.w&&ve+xe/2>it.x&&Ie-me<it.y+it.h&&Ie>it.y);if(!et)break;Ie=et.y+et.h+me+1}return H.push({x:ve-xe/2,y:Ie-me,w:xe,h:me}),T.fillStyle=Q,T.beginPath(),T.roundRect?T.roundRect(ve-xe/2,Ie-me,xe,me,7):T.rect(ve-xe/2,Ie-me,xe,me),T.fill(),T.fillStyle=be,T.textAlign="center",T.fillText(re,ve,Ie-4),T.textAlign="left",{x:ve-xe/2,y:Ie-me,w:xe,h:me}};if(Me.globe){let re=Math.min(L,D)/2,ve=Math.max(8,Math.min(12,re/14));T.font=`600 ${ve}px PlateFont, 'Arial Narrow', sans-serif`,T.textAlign="center";let ae=[];[...ia.values()].map(Q=>({n:Q,p:br(Q.pos.clone().applyMatrix4(Mt.matrixWorld),L,D)})).filter(Q=>Q.p).sort((Q,be)=>Q.p.y-be.p.y).forEach(({n:Q,p:be})=>{let ge=Q.obj,xe=(ge.name||ge.module||"").toUpperCase().slice(0,18),me=T.measureText(xe).width+6,Ie=be.y-ve-1;be.x=Math.max(L/2-re*.86+me/2,Math.min(L/2+re*.86-me/2,be.x));for(let Nt=0;Nt<8;Nt++){let et=ae.find(it=>Math.abs(it.x-be.x)<(it.w+me)/2&&Math.abs(it.y-Ie)<12);if(!et)break;Ie=et.y-13}ae.push({x:be.x,y:Ie,w:me}),Math.abs(Ie-(be.y-12))>2&&(T.strokeStyle="rgba(255,210,150,0.35)",T.lineWidth=1,T.beginPath(),T.moveTo(be.x,be.y-4),T.lineTo(be.x,Ie+2),T.stroke()),T.fillStyle="rgba(0,0,0,0.6)",T.fillText(xe,be.x+1,Ie+1),T.fillStyle=ge.self?"#FFE2A8":"rgba(190,230,255,0.95)",T.fillText(xe,be.x,Ie)}),T.textAlign="left",Me.clashHits=[];return}[...q.values()].map(re=>({c:re,p:br(re.group.position.clone().add(new R(0,-.55,0)),L,D),d:e.position.distanceTo(re.group.position)})).filter(re=>re.p).sort((re,ve)=>re.d-ve.d).forEach(({c:re,p:ve})=>{let ae=re.obj;W(((ae.name||ae.module||"")+(ae.self?" (you)":"")).slice(0,26),ve.x,ve.y+16,"rgba(5,7,10,0.72)",ae.self?"#F5D27A":"rgba(229,231,235,0.92)",ae.self)}),Me.clashHits=[],Fu.forEach(re=>{let ve=Lt(re.a),ae=Lt(re.b);if(!ve||!ae)return;let Q=ve.group.position.clone().add(ae.group.position).multiplyScalar(.5).add(new R(0,.75,0)),be=br(Q,L,D);if(!be)return;let ge=W(`\u26A0 CLASH ${re.band} \xB7 CLICK TO UNMASK`,be.x,be.y,"rgba(127,29,29,0.95)","#fff",!0);Me.clashHits.push(Object.assign(ge,{clash:re}))}),Me.flying&&(T.strokeStyle="rgba(245,210,122,0.85)",T.lineWidth=1.5,T.beginPath(),T.arc(L/2,D/2,7,0,Math.PI*2),T.moveTo(L/2-13,D/2),T.lineTo(L/2-9,D/2),T.moveTo(L/2+9,D/2),T.lineTo(L/2+13,D/2),T.stroke(),T.fillStyle="rgba(56,189,248,0.85)",T.font="bold 10px monospace",T.fillText("\u2708 FLYING \xB7 WASD \xB7 Q/E \xB7 drag to look \xB7 click to grab \xB7 Esc",12,D-92))};let po=(new URLSearchParams(location.search).get("module")||"").toLowerCase(),bn=new st;i.add(bn);let ks=new Qt({color:16747036,transparent:!0,opacity:.85,blending:Mn,depthWrite:!1}),ni=new Qt({color:3718648,transparent:!0,opacity:.6,blending:Mn,depthWrite:!1}),Li=po.includes("bunker")?"cube":po.includes("orbit")?"dome":po.includes("aether")?"spectral":"ring",zs=null,xr=[],bs=null,Xi=[],_r=0;if(Li==="cube"){bn.position.set(0,2.5,7.2),bn.scale.setScalar(1.35),bn.add(new On(new Ur(new Gt(2.4,1.4,1.4)),ks)),zs=new tn(new Ye().setAttribute("position",new Tt(new Float32Array(384),3)),ni),bn.add(zs);for(let T=0;T<12;T++){let L=new J(new Gt(.14,1,.14),new wt({color:16747036,transparent:!0,opacity:.4,blending:Mn,depthWrite:!1}));L.position.set(-1.05+T*.19,-.7,.55),bn.add(L),xr.push(L)}}else if(Li==="dome"){bs=new J(new It(o+.6,48,24,0,Math.PI*2,0,Math.PI/2),new wt({color:2282478,transparent:!0,opacity:.05,side:Rn,depthWrite:!1,blending:Mn})),i.add(bs);let T=new On(new zr(new It(o+.6,24,8,0,Math.PI*2,0,Math.PI/2)),ni);T.material=ni.clone(),T.material.opacity=.12,i.add(T);for(let L=0;L<3;L++){let D=new tn(new Ye().setFromPoints(new As(0,0,1.2+L*.5,1.2+L*.5).getPoints(96).map(H=>new R(H.x,0,H.y))),ks);D.rotation.set(.4*(L+1),L,0),bn.add(D)}bn.position.set(0,3.2,6.5),bn.scale.setScalar(.8)}else if(Li==="spectral"){bn.position.set(0,.6,7.4);for(let T=0;T<18;T++){let L=new tn(new Ye().setAttribute("position",new Tt(new Float32Array(108),3)),T?ni:ks);bn.add(L),Xi.push(L)}}else{bn.position.set(0,3.1,6.8);for(let T=0;T<2;T++){let L=new tn(new Ye().setFromPoints(new As(0,0,.9+T*.35,.9+T*.35).getPoints(96).map(D=>new R(D.x,D.y,0))),T?ni:ks);bn.add(L)}}let Di={cube:{w:2.2,h:.09,y:-1.25,z:.75},ring:{w:1.4,h:.05,y:0,z:.05},dome:{w:2.6,h:.1,y:-1.4,z:0},spectral:{w:8,h:.12,y:0,z:-.4}}[Li],kn=64,yr=new st;yr.position.set(0,Di.y,Di.z),bn.add(yr);let na=(T,L)=>{let D=new tn(new Ye().setAttribute("position",new Tt(new Float32Array(T*3),3)),L);return yr.add(D),D},yu=new Qt({color:16765562,transparent:!0,opacity:1,blending:Mn,depthWrite:!1}),vu=new Qt({color:8246268,transparent:!0,opacity:.7,blending:Mn,depthWrite:!1}),zc=new Qt({color:9741240,transparent:!0,opacity:.25,depthWrite:!1}),w=new Qt({color:3718648,transparent:!0,opacity:.35,blending:Mn,depthWrite:!1}),B=na(kn,yu),Z=na(kn,vu),X=na(kn,w);na(2,zc).geometry.attributes.position.array.set([-Di.w/2,0,0,Di.w/2,0,0]);let ke=new Ye;ke.setAttribute("position",new Tt(new Float32Array(kn*2*3),3));let je=[];for(let T=0;T<kn-1;T++){let L=T*2;je.push(L,L+1,L+2,L+1,L+3,L+2)}ke.setIndex(je);let Ve=new wt({color:16747036,transparent:!0,opacity:.18,side:Rn,blending:Mn,depthWrite:!1});yr.add(new J(ke,Ve));let Ke=new Float32Array(kn),Je=new Float32Array(kn),vt=T=>Di.w/2-Di.w*T/(kn-1),At=T=>Math.max(-14,Math.min(14,T))*Di.h;function Ze(T){let L=window._respCurve,D=1-Math.exp(-T/.12),H=B.geometry.attributes.position.array,W=Z.geometry.attributes.position.array,de=ke.attributes.position.array,re=0;for(let ae=0;ae<kn;ae++){let Q=L&&L.l&&L.l[Math.round(ae*(L.l.length-1)/(kn-1))]||0,be=L&&L.r&&L.r[Math.round(ae*(L.r.length-1)/(kn-1))]||0;Ke[ae]+=(Q-Ke[ae])*D,Je[ae]+=(be-Je[ae])*D,re=Math.max(re,Math.abs(Ke[ae]-Je[ae])),H.set([vt(ae),At(Ke[ae]),.01],ae*3),W.set([vt(ae),At(Je[ae]),-.01],ae*3),de.set([vt(ae),0,0,vt(ae),At(Ke[ae]),0],ae*6)}Z.visible=re>.3,B.geometry.attributes.position.needsUpdate=!0,Z.geometry.attributes.position.needsUpdate=!0,ke.attributes.position.needsUpdate=!0;let ve=(window._scope||{}).spec;if(ve&&ve.length){let ae=X.geometry.attributes.position.array;for(let Q=0;Q<kn;Q++){let be=ve[Math.floor(Q*(ve.length-1)/(kn-1))]??-90;ae.set([vt(Q),Math.max(-14,(be+60)/4)*Di.h,-.02],Q*3)}X.geometry.attributes.position.needsUpdate=!0}}Me.ribbon=()=>({l:Array.from(Ke),visibleR:Z.visible});function kt(T,L){Ze(L),yr.rotation.y=-bn.rotation.y;let D=window._scope||{};if(bn.rotation.y=Li==="cube"?Math.sin(T*.3)*.35:Li==="ring"?T*.4:bn.rotation.y,Li==="dome"&&bn.children.forEach((H,W)=>{H.rotation.z+=L*(.2+W*.15)}),zs&&D.lr&&D.lr.length){let H=zs.geometry.attributes.position.array,W=128,de=Math.max(1,Math.floor(D.lr.length/2/W));for(let re=0;re<W;re++){let ve=D.lr[re*de*2]||0;H[re*3]=-1.15+2.3*re/(W-1),H[re*3+1]=Math.max(-.65,Math.min(.65,ve*1.6)),H[re*3+2]=Math.sin(re*.2+T)*.15}zs.geometry.attributes.position.needsUpdate=!0}if(xr.length&&D.spec&&xr.forEach((H,W)=>{let de=D.spec[Math.min(D.spec.length-1,W)]??-90,re=Math.max(.05,(de+70)/60);H.scale.y=re,H.position.y=-.7+re/2}),Xi.length&&D.spec&&(_r+=L)>.08){_r=0;for(let W=Xi.length-1;W>0;W--)Xi[W].geometry.attributes.position.array.set(Xi[W-1].geometry.attributes.position.array);let H=Xi[0].geometry.attributes.position.array;for(let W=0;W<36;W++){let de=D.spec[Math.floor(W*D.spec.length/36)]??-90;H[W*3]=-4+8*W/35,H[W*3+1]=Math.max(0,(de+72)/22),H[W*3+2]=0}Xi.forEach((W,de)=>{let re=W.geometry.attributes.position.array;for(let ve=0;ve<36;ve++)re[ve*3+2]=de*.35;W.geometry.attributes.position.needsUpdate=!0})}}let dn={"":[13938487,3718648],hypercar:[16747036,16761446],deco:[15317321,6213887],dome:[2282478,15235577],abyssal:[3003583,6333946],brass:[15904843,16245424],holo:[16498468,2282478],sunset:[16738842,3910143]};Me.setTheme=T=>{let[L,D]=dn[T]||dn[""];ks.color.setHex(L),ni.color.setHex(D),Ve.color.setHex(L),w.color.setHex(D),d.color.setHex(L),h.color.setHex(D),Me.themeRing=D,xr.forEach(H=>H.material.color.setHex(L)),bs&&bs.material.color.setHex(D)},Me.setTheme(document.documentElement.getAttribute("data-theme")||""),Me.setHead=(T,L)=>{ft.rotation.y=-T*Math.PI/180,_t.rotation.x=-L*Math.PI/180*.6};let Dt=Mn,Mt=new st;Mt.visible=!1,i.add(Mt);let Jt=new Ne(16751150),Le=new Ne(16767392),Dn=[],Ot=[],yn=(T,L=Jt)=>{let D=new Qt({color:L,transparent:!0,opacity:T,blending:Dt,depthWrite:!1,fog:!1});return(L===Jt?Dn:L===Le?Ot:[]).push(D),D},ii=yn(.3),Fi=yn(.34),Gs=yn(.5),qt=yn(.035),fn=yn(.85,Le),Ni=yn(.7,Le),Xt=(T,L)=>{let D=[];for(let H=0;H<=T;H++)D.push(L(H/T*Math.PI*2));return new Ye().setFromPoints(D)};for(let T=0;T<8;T++){let L=new tn(Xt(96,D=>new R(Math.sin(D),Math.cos(D),0)),ii);L.rotation.y=T/8*Math.PI,Mt.add(L)}let Ei=[];for(let T=-3;T<=3;T++){let L=T*22.5*Math.PI/180,D=new tn(new Ye().setAttribute("position",new Tt(new Float32Array(291),3)),Fi);D.userData.lat=L,Mt.add(D),Ei.push(D)}let xs=new On(new zr(new Hr(1.002,2)),qt);Mt.add(xs);let mo=new J(new It(1,48,32),new rn({uniforms:{c:{value:Jt},k:{value:1}},transparent:!0,depthWrite:!1,blending:Dt,vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 c; uniform float k; varying vec3 n; varying vec3 v; void main(){ float f = pow(1.0 - abs(dot(n, v)), 2.6); gl_FragColor = vec4(c * f * 0.9 * k, f * 0.55 * k); }"}));Mt.add(mo);let go=192,Gc=new tn(new Ye().setAttribute("position",new Tt(new Float32Array((go+1)*3),3)),fn);Mt.add(Gc);let Vc=new tn(Xt(96,T=>new R(Math.cos(T),0,Math.sin(T))),Ni);Mt.add(Vc);let Mu=[[1.22,.5,.3],[1.12,-.8,1.2],[1.3,1.2,2.1]].map(([T,L,D],H)=>{let W=new st;W.rotation.set(L,D,.2*H),W.add(new tn(Xt(128,re=>new R(Math.cos(re)*T,0,Math.sin(re)*T*.92)),Gs));let de=[0,1,2].map(re=>{let ve=new J(new It(.022,10,8),new wt({color:Le,transparent:!0,blending:Dt,depthWrite:!1}));return ve.userData={r:T,ph:re*2.1+H},W.add(ve),ve});return Mt.add(W),{g:W,sparks:de,speed:.35+H*.17}}),ap=T=>{let L=new Float32Array(T*3);for(let D=0;D<T;D++){let H=new R().randomDirection();L.set([H.x,H.y,H.z],D*3)}return new qn(new Ye().setAttribute("position",new Tt(L,3)),new mi({color:Le,size:.018,transparent:!0,opacity:.6,blending:Dt,depthWrite:!1,fog:!1}))},Wc=ap(220),qc=ap(220);Mt.add(Wc,qc);let xg=new J(new It(.045,16,12),new wt({color:16773584}));Mt.add(xg);let Eu=new J(new It(.07,16,12),new wt({color:Jt,transparent:!0,opacity:.28,blending:Dt,depthWrite:!1}));Mt.add(Eu);let Su=(()=>{let T=document.createElement("canvas");T.width=T.height=64;let L=T.getContext("2d"),D=L.createRadialGradient(32,32,0,32,32,32);return D.addColorStop(0,"rgba(255,255,255,1)"),D.addColorStop(.25,"rgba(255,255,255,0.45)"),D.addColorStop(1,"rgba(255,255,255,0)"),L.fillStyle=D,L.fillRect(0,0,64,64),new gn(T)})(),ia=new Map,op=T=>{let L=(T.az||0)*Math.PI/180,D=(T.el||0)*Math.PI/180,H=Math.max(.5,T.dist||2),W=.3+.62*Math.min(1,Math.log(H/.5)/Math.log(64));return new R(W*Math.cos(D)*Math.sin(L),W*Math.sin(D),W*Math.cos(D)*Math.cos(L))};function _g(T,L){let D=new Set;T.forEach(H=>{let W=H.self?"self":"s"+H.slot;D.add(W);let de=ia.get(W);if(!de){let ae=H.self?Le:new Ne(8246268);de={dot:new J(new It(H.self?.026:.02,12,8),new wt({color:ae})),halo:new Da(new Dr({map:Su,color:ae,transparent:!0,opacity:.7,blending:Dt,depthWrite:!1})),tether:new tn(new Ye().setAttribute("position",new Tt(new Float32Array(6),3)),yn(.45,ae))},Mt.add(de.dot,de.halo,de.tether),ia.set(W,de)}let re=op(H);de.obj=H,de.pos=re,de.dot.position.copy(re),de.halo.position.copy(re);let ve=Math.max(0,Math.min(1,((H.lufs??-40)+50)/44));de.halo.scale.setScalar((H.self?.16:.12)*(1+.7*ve+.1*Math.sin(L*3+(H.slot||0)))),de.tether.geometry.attributes.position.array.set([0,0,0,re.x,re.y,re.z]),de.tether.geometry.attributes.position.needsUpdate=!0});for(let[H,W]of ia)D.has(H)||(Mt.remove(W.dot,W.halo,W.tether),ia.delete(H))}function yg(T,L,D){let H=window._scope||{},W=H.spec||[],de=0;if(W.length){for(let xe of W)de+=Math.max(0,(xe+70)/60);de/=W.length}Lu||(Mr.multiplyScalar(Math.pow(.04,L)),Mr.lengthSq()>1e-8&&fp(Mr.x*L,Mr.y*L));let re=new Nn().setFromAxisAngle(new R(0,1,0),Du?0:Math.sin(T*.12)*.35);Mt.quaternion.copy(Iu).multiply(re),Ei.forEach((xe,me)=>{let Ie=xe.geometry.attributes.position.array,Nt=xe.userData.lat,et=W.length?W[Math.min(W.length-1,Math.round(me/(Ei.length-1)*(W.length-1)))]??-90:-90,it=1+.07*Math.max(0,Math.min(1,(et+60)/50)),Ht=Math.cos(Nt)*it,xn=Math.sin(Nt);for(let Yn=0;Yn<=96;Yn++){let di=Yn/96*Math.PI*2;Ie.set([Math.cos(di)*Ht,xn,Math.sin(di)*Ht],Yn*3)}xe.geometry.attributes.position.needsUpdate=!0});let ve=Gc.geometry.attributes.position.array,ae=H.lr||[],Q=Math.max(1,Math.floor(ae.length/2/go));for(let xe=0;xe<=go;xe++){let me=xe/go*Math.PI*2,Ie=xe%go*Q,Nt=0;if(ae.length){for(let Ht=0;Ht<Q;Ht++)Nt+=ae[(Ie+Ht)*2]||0;Nt/=Q}else Nt=Math.sin(me*9+T*2)*.02;let et=.55+.45*Math.cos(me*2),it=1.04+Math.max(-.1,Math.min(.1,Nt*.3))*et;ve.set([Math.cos(me)*it,Math.max(-.12,Math.min(.12,Nt*.35))*et,Math.sin(me)*it],xe*3)}Gc.geometry.attributes.position.needsUpdate=!0;let be=Math.sin(T*.7);Vc.position.y=be,Vc.scale.setScalar(Math.sqrt(Math.max(0,1-be*be))*1.004),Ni.opacity=.25+.4*(1-Math.abs(be)),Mu.forEach(xe=>{xe.g.rotation.y+=L*.05,xe.sparks.forEach(me=>{let Ie=T*xe.speed+me.userData.ph;me.position.set(Math.cos(Ie)*me.userData.r,0,Math.sin(Ie)*me.userData.r*.92)})}),Wc.material.opacity=.25+.35*(.5+.5*Math.sin(T*2.3)),qc.material.opacity=.25+.35*(.5+.5*Math.sin(T*2.3+Math.PI)),mo.material.uniforms.k.value=.8+.6*de;let ge=y[Me.globeStyle]?"glass":Me.globeStyle;ge!=="glass"&&(ii.opacity=.26+.25*de),Eu.scale.setScalar(1+.6*de+.08*Math.sin(T*4)),_g(D,T),ge!=="wire"&&(Mg(T,L,D),Sg(T,L,ge)),dp()}let ji=new st;Mt.add(ji);let Tu=new J(new It(.985,48,32),new rn({uniforms:{c:{value:Jt},t:{value:0}},transparent:!0,depthWrite:!1,side:An,vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 c; uniform float t; varying vec3 p; void main(){ float h = clamp(p.y * 0.5 + 0.5, 0.0, 1.0); float caust = 0.5 + 0.5 * sin(p.x * 11.0 + t * 1.3) * sin(p.z * 9.0 - t * 1.1); vec3 col = mix(c * 0.02, c * 0.2, pow(h, 2.2)) + c * 0.08 * caust * h * h; gl_FragColor = vec4(col, 0.4); }"}));ji.add(Tu);let wu=[-.35,0,.3].map((T,L)=>{let D=new ts(.22+L*.05,1.7,24,1,!0);D.translate(0,-.85,0);let H=new J(D,new wt({color:Le,transparent:!0,opacity:.05,blending:Dt,depthWrite:!1,side:Rn}));return H.position.set(T,.98,.1*L),H.rotation.z=T*.6,ji.add(H),H}),si=96,vg=[0,1,2,3,4].map(T=>{let L=new tn(new Ye().setAttribute("position",new Tt(new Float32Array((si+1)*3),3)),yn(T?.45-T*.07:1,T?Jt:Le));return ji.add(L),L}),bo=[],Au=70,cp=new Float32Array(Au*3),lp=[];for(let T=0;T<Au;T++){let L=Math.random()*6.28,D=Math.sqrt(Math.random())*.75;lp.push([Math.cos(L)*D,Math.sin(L)*D,Math.random()*2-1,.08+Math.random()*.12])}let Ru=new qn(new Ye().setAttribute("position",new Tt(cp,3)),new mi({color:Le,size:.02,transparent:!0,opacity:.55,blending:Dt,depthWrite:!1,fog:!1}));ji.add(Ru);let Xc=new Map;function Mg(T,L,D){Tu.material.uniforms.t.value=T,wu.forEach((ae,Q)=>ae.material.opacity=.016+.012*Math.sin(T*.6+Q*2));let H=(window._scope||{}).lr||[],W=new Float32Array(si+1),de=Math.max(1,Math.floor(H.length/2/si));for(let ae=0;ae<=si;ae++){let Q=0;if(H.length){let be=ae%si*de;for(let ge=0;ge<de;ge++){let xe=H[(be+ge)*2]||0;Math.abs(xe)>Math.abs(Q)&&(Q=xe)}}else Q=.04*Math.sin(ae/si*6.28*5+T*2);W[ae]=Q}let re=new Float32Array(si+1);for(let ae=0;ae<1;ae++){for(let Q=0;Q<=si;Q++){let be=0;for(let ge=-2;ge<=2;ge++)be+=W[(Q+ge+si)%si];re[Q]=be/5}W.set(re)}for(let ae=0;ae<=si;ae++)W[ae]=Math.tanh(W[ae]*3)*.26;W[si]=W[0],bo.unshift(W),bo.length>24&&bo.pop(),vg.forEach((ae,Q)=>{let be=bo[Math.min(bo.length-1,Q*4)],ge=ae.geometry.attributes.position.array,xe=Q*.035*(Q%2?1:-1);for(let me=0;me<=si;me++){let Ie=me/si*Math.PI*2+T*.15+Q*.08,Nt=be[me]*(1-Q*.12),et=.97-Math.abs(Nt)*.25+Q*.012;ge.set([Math.cos(Ie)*et,Nt+xe,Math.sin(Ie)*et],me*3)}ae.geometry.attributes.position.needsUpdate=!0});for(let ae=0;ae<Au;ae++){let Q=lp[ae];Q[2]+=L*Q[3],Q[2]>.95&&(Q[2]=-.95);let be=Math.sqrt(Math.max(0,.9-Q[2]*Q[2]));cp.set([Q[0]*be+Math.sin(T+ae)*.01,Q[2],Q[1]*be],ae*3)}Ru.geometry.attributes.position.needsUpdate=!0;let ve=new Set;D.forEach(ae=>{let Q=ae.self?"self":"s"+ae.slot;ve.add(Q);let be=ae.creature>0&&N[ae.creature]?N[ae.creature]:Ut(ae),ge=nt(ae),xe=Xc.get(Q);if(!xe||xe.kind!==be){xe&&ji.remove(xe.group);let Ie=G(be,ge);xe={group:Ie.group,parts:Ie.parts,kind:be,pos:null},ji.add(xe.group),Xc.set(Q,xe)}xe.obj=ae,Et(xe,T,L);let me=op(ae).multiplyScalar(.92);me.y+=Math.sin(T*1.1+(ae.slot||0))*.03,xe.group.position.copy(me),xe.group.scale.setScalar((ae.self?.3:.24)*(.85+.3*Math.max(0,Math.min(1,((ae.lufs??-40)+50)/44)))),xe.group.rotation.y=T*.4+(ae.slot||0)});for(let[ae,Q]of Xc)ve.has(ae)||(ji.remove(Q.group),Xc.delete(ae))}let xo=420,Cu=new Float32Array(xo*3),Pu=new Float32Array(xo*3),jc=[];for(let T=0;T<xo;T++)jc.push([Math.random(),Math.random(),Math.random(),Math.random()]);let _o=new Ye;_o.setAttribute("position",new Tt(Cu,3)),_o.setAttribute("color",new Tt(Pu,3));let Kc=new qn(_o,new mi({size:.03,map:Su,vertexColors:!0,transparent:!0,opacity:.9,blending:Dt,depthWrite:!1,fog:!1})),Yc=new Ye;Yc.setAttribute("position",new Tt(new Float32Array(960),3));let hp=new On(Yc,new Qt({color:12575999,transparent:!0,opacity:.55,blending:Dt,depthWrite:!1,fog:!1})),yo=[0,1,2,3,4,5].map(T=>{let L=new J(new It(1,28,20),new wt({color:16734751,transparent:!0,opacity:.85,blending:Dt,depthWrite:!1}));return L.userData={ph:T*1.7,sp:.18+T*.03,x:(Math.random()-.5)*.7,z:(Math.random()-.5)*.5,r:.12+Math.random()*.13},L}),vo=yo.map(T=>new Da(new Dr({map:Su,color:16742954,transparent:!0,opacity:.6,blending:Dt,depthWrite:!1}))),sa=new st;sa.add(Kc,hp,...yo,...vo),ji.add(sa);let Eg=(T,L,D,H)=>{let W=T*6.283,de=Math.acos(2*L-1),re=Math.cbrt(D)*H;return[re*Math.sin(de)*Math.cos(W),re*Math.cos(de),re*Math.sin(de)*Math.sin(W)]},vr=0;function Sg(T,L,D){let H=(window._scope||{}).spec||[],W=0;if(H.length){for(let de of H)W+=Math.max(0,(de+70)/60);W/=H.length}if(vr+=(W-vr)*.15,Kc.visible=D==="stars"||D==="fire",hp.visible=D==="rain",yo.forEach((de,re)=>de.visible=vo[re].visible=D==="lava"),D==="stars"){Kc.material.size=.045;for(let de=0;de<xo;de++){let[re,ve,ae,Q]=jc[de],be=Eg(re,ve,ae,.93);Cu.set(be,de*3);let ge=.45+.55*Math.max(0,Math.sin(T*(1.5+Q*3)+Q*40))*(.6+vr);Pu.set([ge*(.75+Q*.25),ge*.85,ge],de*3)}sa.rotation.y+=L*(.03+vr*.2)}else if(D==="fire"){Kc.material.size=.11,sa.rotation.y=0;for(let de=0;de<xo;de++){let re=jc[de];re[1]+=L*(.25+re[3]*.35)*(.6+vr*2.2),re[1]>1&&(re[1]=0,re[0]=Math.random(),re[2]=Math.random());let ve=re[1],ae=-.85+ve*1.6,Q=.42*(1-ve*.75)*Math.sqrt(re[2]),be=re[0]*6.283+T*.6+ve*3;Cu.set([Math.cos(be)*Q+Math.sin(T*3+de)*.02,ae,Math.sin(be)*Q],de*3);let ge=1-ve;Pu.set([1*ge+.3,.75*ge*ge+.05,.25*ge*ge*ge],de*3)}}else if(D==="rain"){sa.rotation.y=0;let de=Yc.attributes.position.array;for(let re=0;re<160;re++){let ve=jc[re];ve[1]-=L*(1.1+ve[3]*.8)*(.8+vr*1.5),ve[1]<0&&(ve[1]=1,ve[0]=Math.random(),ve[2]=Math.random());let ae=(ve[0]-.5)*1.5,Q=(ve[2]-.5)*1.5,be=Math.sqrt(Math.max(0,.85-ae*ae-Q*Q)),ge=-be+ve[1]*2*be;if(be<=0){de.set([0,0,0,0,0,0],re*6);continue}de.set([ae,ge,Q,ae-.01,ge+.09,Q],re*6)}Yc.attributes.position.needsUpdate=!0}else D==="lava"&&(sa.rotation.y=0,yo.forEach((de,re)=>{let ve=de.userData,ae=Math.sin(T*ve.sp+ve.ph)*.55,Q=1+.12*Math.sin(T*1.3+ve.ph)+vr*.35;de.position.set(ve.x*Math.cos(ae),ae,ve.z),de.scale.set(ve.r*Q,ve.r*(1.15+.2*Math.sin(T*.9+re)),ve.r*Q),vo[re].position.copy(de.position),vo[re].scale.setScalar(ve.r*4.5)}));(D==="stars"||D==="fire")&&(_o.attributes.position.needsUpdate=!0,_o.attributes.color.needsUpdate=!0)}let up={glass:null,stars:725040,fire:2755586,lava:1705488,rain:792612};Me.globeStyle="glass";function dp(){let T=y[Me.globeStyle]?"glass":Me.globeStyle,L=T!=="wire";Tu.material.uniforms.c.value=up[T]?new Ne(up[T]).multiplyScalar(3):Jt,wu.forEach(D=>D.visible=T==="glass"||T==="rain"),yo.forEach(D=>D.material.color.copy(Jt).lerp(new Ne(16726544),.5)),vo.forEach(D=>D.material.color.copy(Jt)),ji.visible=L,xs.visible=Vc.visible=Gc.visible=!L,Mu.forEach(D=>D.g.visible=!L),ii.opacity=L?.07:.3,Fi.opacity=L?.06:.34,Wc.visible=qc.visible=!L;for(let D of ia.values())D.dot.visible=D.tether.visible=!L;De()}Me.setGlobeStyle=T=>{Me.globeStyle=["glass","wire","stars","fire","lava","rain",...Object.keys(y)].includes(T)?T:"glass",dp()};let Iu=new Nn,Mr=new he,Lu=!1,Du=!1;function fp(T,L){let D=new R(0,1,0).applyQuaternion(e.quaternion),H=new R(1,0,0).applyQuaternion(e.quaternion),W=new Nn().setFromAxisAngle(D,T).multiply(new Nn().setFromAxisAngle(H,L));Iu.premultiply(W).normalize()}Me.globeRotate=(T,L,D)=>{if(D==="start"){Lu=!0,Mr.set(0,0),Du=!0;return}if(D==="end"){Lu=!1;return}let H=.009;fp(T*H,L*H),Mr.set(T*H*30,L*H*30)},Me.globeReset=()=>{Iu.identity(),Mr.set(0,0),Du=!1};let Tg=[n.strength,n.radius,n.threshold];Me.globe=!1,Me.setGlobe=T=>{Me.globe=!!T,Mt.visible=Me.globe,[c,g,ft,bn,ct,Ce].forEach(L=>L.visible=!Me.globe),Me.globe?(n.strength=1.15,n.radius=.55,n.threshold=.05,i.fog=null):([n.strength,n.radius,n.threshold]=Tg,i.fog=new Zs(329483,.045)),De()},Me.setGlobeColour=(T,L)=>{Jt.setHex(T),Le.set(L!==void 0?L:new Ne(T).lerp(new Ne(16777215),.55)),Dn.forEach(D=>D.color.copy(Jt)),Ot.forEach(D=>D.color.copy(Le)),[Ru,Wc,qc].forEach(D=>D.material.color.copy(Le)),wu.forEach(D=>D.material.color.copy(Le)),Eu.material.color.copy(Jt),Mu.forEach(D=>D.sparks.forEach(H=>H.material.color.copy(Le)))},document.documentElement.classList.contains("plate-on")&&(Me.setGlobe(!0),window.applyGlobeLook&&window.applyGlobeLook());let Fu=[],pp=performance.now(),Nu=0,Jc=0,Mo=0,mp=0;Me.render=()=>{let T=performance.now(),L=Math.min(.1,(T-pp)/1e3),D=T/1e3;pp=T,Nu++,Jc+=L,Jc>=1&&(Me.fps=Math.round(Nu/Jc),Nu=0,Jc=0);let H=Me.quality;H==="auto"?(Mo=L>1/35?Mo+L:Math.max(0,Mo-L*.5),Mo>2&&(Me.lowQuality=!0),Mo===0&&Me.fps>55&&(Me.lowQuality=!1)):Me.lowQuality=H==="low";let W=ta.clientWidth||560,de=ta.clientHeight||360,re=Me.lowQuality?1:Math.min(2,window.devicePixelRatio||1);un.getPixelRatio()!==re&&un.setPixelRatio(re);let ve=un.getSize(new he);(ve.x!==W||ve.y!==de)&&(un.setSize(W,de,!1),t.setSize(W,de)),t.setPixelRatio(re),He(L),Be(L);let ae=cn.objects();dt(ae);for(let et of q.values())Et(et,D,L),et.group.visible=et.parts.shadow.visible=et.parts.heightLine.visible=!Me.globe;Me.globe&&yg(D,L,ae),Fu=Me.globe?[]:cn.findClashes(ae);let Q=cn.state(),be=cn.rack()||{};oe.visible=Ue.visible=Q.binaural_mode>.5;let ge=be.roomDims?be.roomDims.join(","):"";if(ge!==Ee){Ee=ge;let et=[];if(be.roomDims){let[it,Ht,xn]=be.roomDims,Yn=-it/2,di=it/2,Er=-.4*Ht,Zc=.6*Ht,bp=[[Yn,0,Er],[di,0,Er],[di,0,Zc],[Yn,0,Zc],[Yn,xn,Er],[di,xn,Er],[di,xn,Zc],[Yn,xn,Zc]].map(Vs=>new R(...cn.mapRoomPoint(Vs[0],Vs[1]-1.2,Vs[2])).setY(cn.mapRoomPoint(Vs[0],Vs[1]-1.2,Vs[2])[1]+1.2*.35));[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([Vs,wg])=>et.push(bp[Vs],bp[wg]))}ct.geometry.dispose(),ct.geometry=new Ye().setFromPoints(et)}let xe=cn.pathPoints(),me=JSON.stringify(xe);if(me!==ut){ut=me;let et=xe.map(it=>new R(...cn.worldPos(it[0],it[1],it[2])).add(new R(0,.15,0)));if(Ce.geometry.dispose(),et.length>1){let it=new ns(et,!cn.isDrawingPath());Ce.geometry=new Ye().setFromPoints(it.getPoints(et.length*12)),Ce.computeLineDistances()}else Ce.geometry=new Ye}Ce.material.dashOffset=-D*.6,pe.forEach(et=>i.remove(et)),pe.length=0,Fu.forEach(et=>{let it=Lt(et.a),Ht=Lt(et.b);if(!it||!Ht)return;let xn=[];for(let di=0;di<=12;di++){let Er=it.group.position.clone().lerp(Ht.group.position,di/12);di>0&&di<12&&Er.add(new R((Math.random()-.5)*.18,(Math.random()-.5)*.18,(Math.random()-.5)*.18)),xn.push(Er)}let Yn=new tn(new Ye().setFromPoints(xn),ee);i.add(Yn),pe.push(Yn)});let Ie=Re||cn.heldObject();ye.visible=Me.flying||!!Ie;let Nt=Ie?1:0;if(Pe.forEach((et,it)=>et.rotation.x=ei.lerp(et.rotation.x,Nt*1.2+Math.sin(D*2+it)*.03,.25)),We.rotation.y=ei.lerp(We.rotation.y,Nt*.8,.25),ot.visible=!!Ie,Ie){let et=Lt(Ie);if(et){let it=ye.getWorldPosition(new R);ot.geometry.attributes.position.array.set([it.x,it.y,it.z,et.group.position.x,et.group.position.y,et.group.position.z]),ot.geometry.attributes.position.needsUpdate=!0}}if(Re&&T-mp>33){mp=T;let et=new R;e.getWorldDirection(et);let it=e.position.clone().addScaledVector(et,_e);it.y-=.15,cn.move(Re,fo(it))}if(kt(D,L),n.enabled=!Me.lowQuality,g.rotation.y+=L*.004,un.xr.isPresenting){un.render(i,e);let et=un.xr.getCamera(),it=new Ai().setFromQuaternion(et.quaternion,"YXZ");T-gp>33&&(gp=T,Me.onXrPose&&Me.onXrPose(-it.y*180/Math.PI,it.x*180/Math.PI))}else t.render(L)};let gp=0,ra=null;Me.xrSupported=async()=>{try{return!!(navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr"))}catch{return!1}},Me.enterVr=async()=>ra?(await ra.end(),!1):(ra=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor"]}),un.xr.enabled=!0,un.xr.setReferenceSpaceType("local-floor"),await un.xr.setSession(ra),e.position.set(0,1.6,4.5),un.setAnimationLoop(()=>Me.render()),ra.addEventListener("end",()=>{ra=null,un.setAnimationLoop(null),un.xr.enabled=!1,Me.onXrEnd&&Me.onXrEnd()}),!0)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
