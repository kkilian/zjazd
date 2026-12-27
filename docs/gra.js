var Pp=0,Pu=1,Lp=2;var Ws=1,zp=2,qr=3,zi=0,vn=1,ye=2,Xs=0,Yr=1,Lu=2,zu=3,Nu=4,Np=5;var qs=100,Dp=101,kp=102,Up=103,Fp=104,Op=200,Bp=201,Hp=202,Gp=203,Du=204,ku=205,Vp=206,Wp=207,Xp=208,qp=209,Yp=210,jp=211,Kp=212,$p=213,Zp=214,Rl=0,Cl=1,Il=2,wr=3,Pl=4,Ll=5,zl=6,Nl=7,ic=0,Jp=1,Qp=2,Ni=0,Uu=1,Fu=2,Ou=3,uo=4,Bu=5,Hu=6,Gu=7,gu="attached",tm="detached",Vu=300,ss=301,ys=302,Ys=303,fo=304,kn=1e3,_n=1001,Er=1002,Fe=1003,jr=1004;var po=1005;var Te=1006,sc=1007;var Yn=1008;var On=1009,Wu=1010,Xu=1011,Kr=1012,rc=1013,mi=1014,hn=1015,Qe=1016,ac=1017,oc=1018,js=1020,qu=35902,Yu=35899,ju=1021,Ku=1022,ni=1023,Ri=1026,Di=1027,$r=1028,lc=1029,vs=1030,cc=1031;var hc=1033,mo=33776,go=33777,xo=33778,_o=33779,uc=35840,dc=35841,fc=35842,pc=35843,mc=36196,gc=37492,xc=37496,_c=37488,yc=37489,yo=37490,vc=37491,Mc=37808,Sc=37809,bc=37810,wc=37811,Ec=37812,Tc=37813,Ac=37814,Rc=37815,Cc=37816,Ic=37817,Pc=37818,Lc=37819,zc=37820,Nc=37821,Dc=36492,kc=36494,Uc=36495,Fc=36283,Oc=36284,vo=36285,Bc=36286;var Ls=2300,zs=2301,Tl=2302,xu=2303,_u=2400,yu=2401,vu=2402,em=2500;var $u=0,Mo=1,Zr=2,nm=3200;var So=0,im=1,rs="",me="srgb",yn="srgb-linear",za="linear",Ae="srgb";var Al=7680;var sm=519,rm=512,am=513,om=514,Zu=515,lm=516,cm=517,Ju=518,Qu=519,td=35044,Hc=35048;var ed="300 es",ti=2e3,Tr=2001;function I0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var P0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(P0.Float16Array=Float16Array);function L0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hm(){let s=Ar("canvas");return s.style.display="block",s}var Nf={},Rr=null;function Na(...s){let t="THREE."+s.shift();Rr?Rr("log",t,...s):console.log(t,...s)}function um(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Vt(...s){s=um(s);let t="THREE."+s.shift();if(Rr)Rr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Yt(...s){s=um(s);let t="THREE."+s.shift();if(Rr)Rr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ei(...s){let t=s.join(" ");t in Nf||(Nf[t]=!0,Vt(...s))}function dm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fm={[Rl]:Rl,[Il]:zl,[Pl]:Pl,[wr]:Ll,[Cl]:Cl,[zl]:Il,[Nl]:Nl,[Ll]:wr},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,Ca=Math.PI/180,Ns=180/Math.PI;function gi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function oe(s,t,e){return Math.max(t,Math.min(e,s))}function nd(s,t){return(s%t+t)%t}function z0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function N0(s,t,e){return s!==t?(e-s)/(t-s):0}function Ia(s,t,e){return(1-e)*s+e*t}function D0(s,t,e,n){return Ia(s,t,1-Math.exp(-e*n))}function k0(s,t=1){return t-Math.abs(nd(s,t*2)-t)}function U0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function F0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function O0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function B0(s,t){return s+Math.random()*(t-s)}function H0(s){return s*(.5-Math.random())}function G0(s){s!==void 0&&(Df=s);let t=Df+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function V0(s){return s*Ca}function W0(s){return s*Ns}function X0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function q0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function bo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Y0(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Gc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function id(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function sd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Jr={DEG2RAD:Ca,RAD2DEG:Ns,generateUUID:gi,clamp:oe,euclideanModulo:nd,mapLinear:z0,inverseLerp:N0,lerp:Ia,damp:D0,pingpong:k0,smoothstep:U0,smootherstep:F0,randInt:O0,randFloat:B0,randFloatSpread:H0,seededRandom:G0,degToRad:V0,radToDeg:W0,isPowerOfTwo:X0,ceilPowerOfTwo:q0,floorPowerOfTwo:bo,setQuaternionFromProperEuler:Y0,normalize:sd,denormalize:id},ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},be=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bh.copy(this).projectOnVector(t),this.sub(Bh)}reflect(t){return this.sub(Bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bh=new U,kf=new be,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],v=i[1],M=i[4],y=i[7],w=i[2],b=i[5],x=i[8];return r[0]=a*_+o*v+l*w,r[3]=a*m+o*M+l*b,r[6]=a*g+o*y+l*x,r[1]=c*_+h*v+u*w,r[4]=c*m+h*M+u*b,r[7]=c*g+h*y+u*x,r[2]=d*_+f*v+p*w,r[5]=d*m+f*M+p*b,r[8]=d*g+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hh=new te,Uf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j0(){let s={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(i.r=br(i.r),i.g=br(i.g),i.b=br(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===rs?za:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yn]:{primaries:t,whitePoint:n,transfer:za,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),s}var ue=j0();function ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function br(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rr,Dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rr===void 0&&(rr=Ar("canvas")),rr.width=t.width,rr.height=t.height;let i=rr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},K0=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Gh(i[a].image)):r.push(Gh(i[a]))}else r=Gh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var $0=0,Vh=new U,ln=class s extends Ci{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=_n,i=_n,r=Te,a=Yn,o=ni,l=On,c=s.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=gi(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kn:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case Er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kn:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case Er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Vu;ln.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(g+1)/2,b=(h+d)/4,x=(u+_)/4,S=(p+m)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=x/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=S/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Da=class extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ot=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,_,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),a=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z0,t,J0)}lookAt(t,e,n){let i=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),hs.crossVectors(n,Gn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),hs.crossVectors(n,Gn)),hs.normalize(),Xo.crossVectors(Gn,hs),i[0]=hs.x,i[4]=Xo.x,i[8]=Gn.x,i[1]=hs.y,i[5]=Xo.y,i[9]=Gn.y,i[2]=hs.z,i[6]=Xo.z,i[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],b=i[0],x=i[4],S=i[8],A=i[12],C=i[1],L=i[5],P=i[9],E=i[13],I=i[2],z=i[6],k=i[10],D=i[14],B=i[3],O=i[7],V=i[11],J=i[15];return r[0]=a*b+o*C+l*I+c*B,r[4]=a*x+o*L+l*z+c*O,r[8]=a*S+o*P+l*k+c*V,r[12]=a*A+o*E+l*D+c*J,r[1]=h*b+u*C+d*I+f*B,r[5]=h*x+u*L+d*z+f*O,r[9]=h*S+u*P+d*k+f*V,r[13]=h*A+u*E+d*D+f*J,r[2]=p*b+_*C+m*I+g*B,r[6]=p*x+_*L+m*z+g*O,r[10]=p*S+_*P+m*k+g*V,r[14]=p*A+_*E+m*D+g*J,r[3]=v*b+M*C+y*I+w*B,r[7]=v*x+M*L+y*z+w*O,r[11]=v*S+M*P+y*k+w*V,r[15]=v*A+M*E+y*D+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*f-c*d,M=o*f-c*u,y=o*d-l*u,w=a*f-c*h,b=a*d-l*h,x=a*u-o*h;return e*(_*v-m*M+g*y)-n*(p*v-m*w+g*b)+i*(p*M-_*w+g*x)-r*(p*y-_*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*o-n*a,M=e*l-i*a,y=e*c-r*a,w=n*l-i*o,b=n*c-r*o,x=i*c-r*l,S=h*_-u*p,A=h*m-d*p,C=h*g-f*p,L=u*m-d*_,P=u*g-f*_,E=d*g-f*m,I=v*E-M*P+y*L+w*C-b*A+x*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(o*E-l*P+c*L)*z,t[1]=(i*P-n*E-r*L)*z,t[2]=(_*x-m*b+g*w)*z,t[3]=(d*b-u*x-f*w)*z,t[4]=(l*C-a*E-c*A)*z,t[5]=(e*E-i*C+r*A)*z,t[6]=(m*y-p*x-g*M)*z,t[7]=(h*x-d*y+f*M)*z,t[8]=(a*P-o*C+c*S)*z,t[9]=(n*C-e*P-r*S)*z,t[10]=(p*b-_*y+g*v)*z,t[11]=(u*y-h*b-f*v)*z,t[12]=(o*A-a*L-l*S)*z,t[13]=(e*L-n*A+i*S)*z,t[14]=(_*M-p*w-m*v)*z,t[15]=(h*w-u*M+d*v)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,m=a*u,g=o*u,v=l*c,M=l*h,y=l*u,w=n.x,b=n.y,x=n.z;return i[0]=(1-(_+g))*w,i[1]=(f+y)*w,i[2]=(p-M)*w,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+M)*x,i[9]=(m-v)*x,i[10]=(1-(d+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ar.set(i[0],i[1],i[2]).length(),o=ar.set(i[4],i[5],i[6]).length(),l=ar.set(i[8],i[9],i[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===ti)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Tr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ti,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===ti)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Tr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ar=new U,li=new Ot,Z0=new U(0,0,0),J0=new U(1,1,1),hs=new U,Xo=new U,Gn=new U,Of=new Ot,Bf=new be,mn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Of,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Q0=0,Hf=new U,or=new be,Hi=new Ot,qo=new U,ma=new U,tx=new U,ex=new be,Gf=new U(1,0,0),Vf=new U(0,1,0),Wf=new U(0,0,1),Xf={type:"added"},nx={type:"removed"},lr={type:"childadded",child:null},Wh={type:"childremoved",child:null},Xh=!0,qh=!0,Xe=class s extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new mn,n=new be,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new te}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Xh,this.matrixWorldAutoUpdate=qh,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Gf,t)}rotateY(t){return this.rotateOnAxis(Vf,t)}rotateZ(t){return this.rotateOnAxis(Wf,t)}translateOnAxis(t,e){return Hf.copy(t).applyQuaternion(this.quaternion),this.position.add(Hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gf,t)}translateY(t){return this.translateOnAxis(Vf,t)}translateZ(t){return this.translateOnAxis(Wf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ma,qo,this.up):Hi.lookAt(qo,ma,this.up),this.quaternion.setFromRotationMatrix(Hi),i&&(Hi.extractRotation(i.matrixWorld),or.setFromRotationMatrix(Hi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xf),lr.child=t,this.dispatchEvent(lr),lr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nx),Wh.child=t,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xf),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,tx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,ex,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh=t}};Xe.DEFAULT_UP=new U(0,1,0);var he=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ix={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function Yh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=nd(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yh(a,r,t+1/3),this.g=Yh(a,r,t),this.b=Yh(a,r,t-1/3)}return ue.colorSpaceToWorking(this,i),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=pm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return ue.workingToColorSpace(Tn.copy(this),t),Math.round(oe(Tn.r*255,0,255))*65536+Math.round(oe(Tn.g*255,0,255))*256+Math.round(oe(Tn.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,i=Tn.g,r=Tn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=me){ue.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,i=Tn.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Ts),ci.s===0&&(ci.h=Ts.h),Ts.s===0&&(Ts.h=ci.h);let n=Ia(ci.h,Ts.h,e),i=Ia(ci.s,Ts.s,e),r=Ia(ci.l,Ts.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new xt;xt.NAMES=pm;var Ua=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ki=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new U,Gi=new U,jh=new U,Vi=new U,cr=new U,hr=new U,qf=new U,Kh=new U,$h=new U,Zh=new U,Jh=new le,Qh=new le,tu=new le,Pr=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hi.subVectors(t,e),i.cross(hi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){hi.subVectors(i,e),Gi.subVectors(n,e),jh.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(Gi),l=hi.dot(jh),c=Gi.dot(Gi),h=Gi.dot(jh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Jh.setScalar(0),Qh.setScalar(0),tu.setScalar(0),Jh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),tu.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Jh,r.x),a.addScaledVector(Qh,r.y),a.addScaledVector(tu,r.z),a}static isFrontFacing(t,e,n,i){return hi.subVectors(n,e),Gi.subVectors(t,e),hi.cross(Gi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),hi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;cr.subVectors(i,n),hr.subVectors(r,n),Kh.subVectors(t,n);let l=cr.dot(Kh),c=hr.dot(Kh);if(l<=0&&c<=0)return e.copy(n);$h.subVectors(t,i);let h=cr.dot($h),u=hr.dot($h);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(cr,a);Zh.subVectors(t,r);let f=cr.dot(Zh),p=hr.dot(Zh);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(hr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return qf.subVectors(r,i),o=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(qf,o);let g=1/(m+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(cr,a).addScaledVector(hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ga),jo.subVectors(this.max,ga),ur.subVectors(t.a,ga),dr.subVectors(t.b,ga),fr.subVectors(t.c,ga),!eu(sx,ur,dr,fr,jo)))return!1;us.subVectors(dr,ur),ds.subVectors(fr,dr),As.subVectors(ur,fr);let e=[0,-us.z,us.y,0,-ds.z,ds.y,0,-As.z,As.y,us.z,0,-us.x,ds.z,0,-ds.x,As.z,0,-As.x,-us.y,us.x,0,-ds.y,ds.x,0,-As.y,As.x,0];return eu(e,ur,dr,fr,jo)?(Ko.crossVectors(us,ds),e=[Ko.x,Ko.y,Ko.z],eu(e,ur,dr,fr,jo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new U,new U,new U,new U,new U,new U,new U,new U],ui=new U,Yo=new Ln,ur=new U,dr=new U,fr=new U,us=new U,ds=new U,As=new U,ga=new U,jo=new U,Ko=new U,Rs=new U,sx=[1,0,0,0,1,0,0,0,1];function eu(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Rs.fromArray(s,r);let o=i.x*Math.abs(Rs.x)+i.y*Math.abs(Rs.y)+i.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new U,$o=new ut,rx=0,ie=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=td,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=t!==void 0?Gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):id(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sd(t,this.array)}};var Lr=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},ax=new Ln,xa=new U,nu=new U,An=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ax.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xa.subVectors(t,this.center);let e=xa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xa.copy(t.center).add(nu)),this.expandByPoint(xa.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ox=0,Qn=new Ot,iu=new Xe,pr=new U,Vn=new Ln,_a=new Ln,Ei=new U,Zo=new U,Jo=new U,$t=class s extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(I0(t)?zr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zo.addVectors(this.boundingBox.min,Vn.min),Jo.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Zo),this.boundingBox.expandByPoint(Jo)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(Zo.addVectors(Vn.min,_a.min),Jo.addVectors(Vn.max,_a.max),Vn.expandByPoint(Zo),Vn.expandByPoint(Jo)):(Vn.expandByPoint(_a.min),Vn.expandByPoint(_a.max))}Vn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ei.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ei.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(t,c),Ei.add(pr)),i=Math.max(i,n.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new U,l[A]=new U;let h=new U,u=new U,d=new U,f=new ut,p=new ut,_=new ut,m=new U,g=new U;function v(A,C,L){c[A]=c[C]=c[L]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(P),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(P),o[A].add(m),o[C].add(m),o[L].add(m),l[A].add(g),l[C].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,C=M.length;A<C;++A){let L=M[A],P=L.start,E=L.count;for(let I=P,z=Math.min(t.count,P+E);I<z;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new U,w=new U,b=new U,x=new U;function S(A){b.fromBufferAttribute(i,A),x.copy(b);let C=o[A];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,C);let P=w.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,C=n.count;A<C;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ei.fromBufferAttribute(t,e),Ei.normalize(),t.setXYZ(e,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ie(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ds=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=td,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=gi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Pn=new U,ms=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Gc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):id(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sd(t,this.data.array)}},su=new U,lx=new U,cx=new te,di=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=su.subVectors(n,e).cross(lx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(su),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cx.getNormalMatrix(t),i=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hx=0,Rn=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Yr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=ku,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Al,this.stencilZFail=Al,this.stencilZPass=Al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Nr=class extends Rn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mr,ya=new U,gr=new U,xr=new U,_r=new ut,va=new ut,mm=new Ot,Qo=new U,Ma=new U,tl=new U,jf=new ut,ru=new ut,Kf=new ut,Fa=class extends Xe{constructor(t=new Nr){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new $t;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ds(e,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new ms(n,3,0,!1)),mr.setAttribute("uv",new ms(n,2,3,!1))}this.geometry=mr,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),mm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;el(Qo.set(-.5,-.5,0),xr,a,gr,i,r),el(Ma.set(.5,-.5,0),xr,a,gr,i,r),el(tl.set(.5,.5,0),xr,a,gr,i,r),jf.set(0,0),ru.set(1,0),Kf.set(1,1);let o=t.ray.intersectTriangle(Qo,Ma,tl,!1,ya);if(o===null&&(el(Ma.set(-.5,.5,0),xr,a,gr,i,r),ru.set(0,1),o=t.ray.intersectTriangle(Qo,tl,Ma,!1,ya),o===null))return;let l=t.ray.origin.distanceTo(ya);l<t.near||l>t.far||e.push({distance:l,point:ya.clone(),uv:Pr.getInterpolation(ya,Qo,Ma,tl,jf,ru,Kf,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function el(s,t,e,n,i,r){_r.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(va.x=r*_r.x-i*_r.y,va.y=i*_r.x+r*_r.y):va.copy(_r),s.copy(t),s.x+=va.x,s.y+=va.y,s.applyMatrix4(mm)}var Xi=new U,au=new U,nl=new U,il=new U,ks=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){au.copy(t).add(e).multiplyScalar(.5),nl.copy(e).sub(t).normalize(),il.copy(this.origin).sub(au);let r=t.distanceTo(e)*.5,a=-this.direction.dot(nl),o=il.dot(this.direction),l=-il.dot(nl),c=il.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(au).addScaledVector(nl,d),f}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,S,A,C,L,P,E,I,z,k,D,B;if(y>=w&&y>=b?(A=l,P=u,z=p,B=g,l>=0?(x=c,S=h,C=d,L=f,E=_,I=m,k=v,D=M):(x=h,S=c,C=f,L=d,E=m,I=_,k=M,D=v)):w>=b?(A=c,P=d,z=_,B=v,c>=0?(x=h,S=l,C=f,L=u,E=m,I=p,k=M,D=g):(x=l,S=h,C=u,L=f,E=p,I=m,k=g,D=M)):(A=h,P=f,z=m,B=M,h>=0?(x=l,S=c,C=u,L=d,E=p,I=_,k=g,D=v):(x=c,S=l,C=d,L=u,E=_,I=p,k=v,D=g)),A===0)return null;let O=x/A,V=S/A,J=1/A,K=C-O*P,it=L-V*P,W=E-O*z,Q=I-V*z,ot=k-O*B,et=D-V*B,$=ot*Q-et*W,ct=K*et-it*ot,vt=W*it-Q*K;if(i){if($<0||ct<0||vt<0)return null}else if(($<0||ct<0||vt<0)&&($>0||ct>0||vt>0))return null;let yt=$+ct+vt;if(yt===0)return null;let It=J*($*P+ct*z+vt*B);return(yt>0?It<0:It>0)?null:this.at(It/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends Rn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$f=new Ot,Cs=new ks,sl=new An,Zf=new U,rl=new U,al=new U,ol=new U,Jf=new U,Qf=new U,tp=new U,ll=new ut,cl=new ut,hl=new ut,ou=new le,ul=new le,ep=new U,dl=new U,zt=class extends Xe{constructor(t=new $t,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ul.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(ou.fromBufferAttribute(a[c],e),o?ul.addScaledVector(ou,u):ul.addScaledVector(ou.sub(n),u))}n.add(ul)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(sl.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(sl,Zf)===null||Cs.origin.distanceToSquared(Zf)>(t.far-t.near)**2))&&($f.copy(r).invert(),Cs.copy(t.ray).applyMatrix4($f),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let b=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);i=fl(this,g,t,n,c,h,u,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);i=fl(this,a,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let b=y,x=y+1,S=y+2;i=fl(this,g,t,n,c,h,u,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,M=m+1,y=m+2;i=fl(this,a,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function ux(s,t,e,n,i,r,a,o){let l;if(t.side===vn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===zi,o),l===null)return null;dl.copy(o),dl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(dl);return c<e.near||c>e.far?null:{distance:c,point:dl.clone(),object:s}}function fl(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,rl),s.getVertexAttribute("position",l,al),s.getVertexAttribute("position",c,ol);let h=ux(s,t,e,n,rl,al,ol,ep);if(h){let u=new U;Pr.getBarycoord(ep,rl,al,ol,u),i&&(s.getVertexAttribute("uv",o,ll),s.getVertexAttribute("uv",l,cl),s.getVertexAttribute("uv",c,hl),h.uv=new ut().addScaledVector(ll,u.x).addScaledVector(cl,u.y).addScaledVector(hl,u.z)),r&&(s.getVertexAttribute("uv1",o,ll),s.getVertexAttribute("uv1",l,cl),s.getVertexAttribute("uv1",c,hl),h.uv1=new ut().addScaledVector(ll,u.x).addScaledVector(cl,u.y).addScaledVector(hl,u.z)),a&&(s.getVertexAttribute("normal",o,Jf),s.getVertexAttribute("normal",l,Qf),s.getVertexAttribute("normal",c,tp),h.normal=new U().addScaledVector(Jf,u.x).addScaledVector(Qf,u.y).addScaledVector(tp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Pr.getNormal(rl,al,ol,d.normal),h.face=d,h.barycoord=u}return h}var Sa=new le,np=new le,ip=new le,sp=new le,ba=new le,pl=new U,lu=new An,rp=new Ot,cu=new ks,Oa=class extends zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gu,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,pl),this.boundingBox.expandByPoint(pl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,pl),this.boundingSphere.expandByPoint(pl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lu.copy(this.boundingSphere),lu.applyMatrix4(i),t.ray.intersectsSphere(lu)!==!1&&(rp.copy(i).invert(),cu.copy(t.ray).applyMatrix4(rp),!(this.boundingBox!==null&&cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,cu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ba.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ba),n.x=ba.x,n.y=ba.y,n.z=ba.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;np.fromBufferAttribute(i.attributes.skinIndex,t),ip.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Sa.copy(e),e.set(0,0,0,0)):(Sa.set(e.x,e.y,e.z,1),e.set(0,0,0)),Sa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ip.getComponent(r);if(a!==0){let o=np.getComponent(r);sp.copy(Sa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(sp,a)}}return e.isVector4&&(e.w=Sa.w),e.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends Xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ii=class extends ln{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Fe,h=Fe,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ap=new Ot,dx=new Ot,Ba=class s{constructor(t=[],e=[]){this.uuid=gi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:dx;ap.multiplyMatrices(o,e[r]),ap.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ii(e,t,t,ni,hn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Vt("Skeleton: No bone found with UUID:",r),a=new Dr),this.bones.push(a),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},Wn=class extends ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new Ot,op=new Ot,ml=[],lp=new Ln,fx=new Ot,wa=new zt,Ea=new An,qe=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),lp.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(lp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),Ea.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(Ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(n),t.ray.intersectsSphere(Ea)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,yr),op.multiplyMatrices(n,yr),wa.matrixWorld=op,wa.raycast(t,ml);for(let a=0,o=ml.length;a<o;a++){let l=ml[a];l.instanceId=r,l.object=this,e.push(l)}ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(i*this.count),i,this.count,$r,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new An,px=new ut(.5,.5),gl=new U,gs=class{constructor(t=new di,e=new di,n=new di,i=new di,r=new di,a=new di){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,g-p,w-v).normalize(),i[1].setComponents(c+a,f+h,g+p,w+v).normalize(),i[2].setComponents(c+o,f+u,g+_,w+M).normalize(),i[3].setComponents(c-o,f-u,g-_,w-M).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,f-d,g-m,w-y).normalize();else if(i[4].setComponents(c-l,f-d,g-m,w-y).normalize(),e===ti)i[5].setComponents(c+l,f+d,g+m,w+y).normalize();else if(e===Tr)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=px.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(gl.x=i.normal.x>0?t.max.x:t.min.x,gl.y=i.normal.y>0?t.max.y:t.min.y,gl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new Ot,Fl=class s{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new gs),n[i].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new gs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Pi=class extends Rn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ol=new U,Bl=new U,hp=new Ot,Ta=new ks,xl=new An,hu=new U,up=new U,Us=class extends Xe{constructor(t=new $t,e=new Pi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ol.fromBufferAttribute(e,i-1),Bl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ol.distanceTo(Bl);t.setAttribute("lineDistance",new Ht(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(i),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;hp.copy(i).invert(),Ta.copy(t.ray).applyMatrix4(hp);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=h.getX(_),v=h.getX(_+1),M=_l(this,t,Ta,l,g,v,_);M&&e.push(M)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),g=_l(this,t,Ta,l,_,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let g=_l(this,t,Ta,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=_l(this,t,Ta,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _l(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Ol.fromBufferAttribute(o,i),Bl.fromBufferAttribute(o,r),e.distanceSqToSegment(Ol,Bl,hu,up)>n)return;hu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(hu);if(!(c<t.near||c>t.far))return{distance:c,point:up.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var dp=new U,fp=new U,$i=class extends Us{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)dp.fromBufferAttribute(e,i),fp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dp.distanceTo(fp);t.setAttribute("lineDistance",new Ht(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ha=class extends Us{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},kr=class extends Rn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pp=new Ot,Mu=new ks,yl=new An,vl=new U,Ga=class extends Xe{constructor(t=new $t,e=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),yl.radius+=r,t.ray.intersectsSphere(yl)===!1)return;pp.copy(i).invert(),Mu.copy(t.ray).applyMatrix4(pp);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);vl.fromBufferAttribute(u,m),mp(vl,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)vl.fromBufferAttribute(u,p),mp(vl,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mp(s,t,e,n,i,r,a){let o=Mu.distanceSqToPoint(s);if(o<e){let l=new U;Mu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Va=class extends ln{constructor(t=[],e=ss,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ve=class extends ln{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends ln{constructor(t,e,n=mi,i,r,a,o=Fe,l=Fe,c,h=Ri,u=1){if(h!==Ri&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Wa=class extends Zi{constructor(t,e=mi,n=ss,i,r,a=Fe,o=Fe,l,c=Ri){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xa=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oe=class s extends $t{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function p(_,m,g,v,M,y,w,b,x,S,A){let C=y/x,L=w/S,P=y/2,E=w/2,I=b/2,z=x+1,k=S+1,D=0,B=0,O=new U;for(let V=0;V<k;V++){let J=V*L-E;for(let K=0;K<z;K++){let it=K*C-P;O[_]=it*v,O[m]=J*M,O[g]=I,c.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[g]=b>0?1:-1,h.push(O.x,O.y,O.z),u.push(K/x),u.push(1-V/S),D+=1}}for(let V=0;V<S;V++)for(let J=0;J<x;J++){let K=d+J+z*V,it=d+J+z*(V+1),W=d+(J+1)+z*(V+1),Q=d+(J+1)+z*V;l.push(K,it,Q),l.push(it,W,Q),B+=6}o.addGroup(f,B,A),f+=B,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gn=class s extends $t{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function v(){let y=new U,w=new U,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let A=[],C=S/r,L=C*(e-t)+t;for(let P=0;P<=i;P++){let E=P/i,I=E*l+o,z=Math.sin(I),k=Math.cos(I);w.x=L*z,w.y=-C*n+m,w.z=L*k,u.push(w.x,w.y,w.z),y.set(z,x,k).normalize(),d.push(y.x,y.y,y.z),f.push(E,1-C),A.push(p++)}_.push(A)}for(let S=0;S<i;S++)for(let A=0;A<r;A++){let C=_[A][S],L=_[A+1][S],P=_[A+1][S+1],E=_[A][S+1];(t>0||A!==0)&&(h.push(C,L,E),b+=3),(e>0||A!==r-1)&&(h.push(L,P,E),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let w=p,b=new ut,x=new U,S=0,A=y===!0?t:e,C=y===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let L=p;for(let P=0;P<=i;P++){let I=P/i*l+o,z=Math.cos(I),k=Math.sin(I);x.x=A*k,x.y=m*C,x.z=A*z,u.push(x.x,x.y,x.z),d.push(0,C,0),b.x=z*.5+.5,b.y=k*.5*C+.5,f.push(b.x,b.y),p++}for(let P=0;P<i;P++){let E=w+P,I=L+P;y===!0?h.push(I,I+1,E):h.push(I+1,I,E),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hl=class s extends $t{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new U,y=new U,w=new U;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],y),f(e[b+2],w),l(M,y,w,v)}function l(v,M,y,w){let b=w+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let A=v.clone().lerp(y,S/b),C=M.clone().lerp(y,S/b),L=b-S;for(let P=0;P<=L;P++)P===0&&S===b?x[S][P]=A:x[S][P]=A.clone().lerp(C,P/L)}for(let S=0;S<b;S++)for(let A=0;A<2*(b-S)-1;A++){let C=Math.floor(A/2);A%2===0?(d(x[S][C+1]),d(x[S+1][C]),d(x[S][C])):(d(x[S][C+1]),d(x[S+1][C+1]),d(x[S+1][C]))}}function c(v){let M=new U;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new U;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(y,1-w)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],w=a[v+4],b=Math.max(M,y,w),x=Math.min(M,y,w);b>.9&&x<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new U,M=new U,y=new U,w=new U,b=new ut,x=new ut,S=new ut;for(let A=0,C=0;A<r.length;A+=9,C+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),b.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),w.copy(v).add(M).add(y).divideScalar(3);let L=m(w);_(b,C+0,v,L),_(x,C+2,M,L),_(S,C+4,y,L)}}function _(v,M,y,w){w<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ut:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new Ot;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(oe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends Xn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gl=class extends Ur{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rd(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var gp=new U,xp=new U,uu=new rd,du=new rd,fu=new rd,Fr=class extends Xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(xp.subVectors(i[0],i[1]).add(i[0]),c=xp);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(gp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=gp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),uu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),du.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),fu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),du.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),fu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(uu.calc(l),du.calc(l),fu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _p(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function mx(s,t){let e=1-s;return e*e*t}function gx(s,t){return 2*(1-s)*s*t}function xx(s,t){return s*s*t}function Pa(s,t,e,n){return mx(s,t)+gx(s,e)+xx(s,n)}function _x(s,t){let e=1-s;return e*e*e*t}function yx(s,t){let e=1-s;return 3*e*e*s*t}function vx(s,t){return 3*(1-s)*s*s*t}function Mx(s,t){return s*s*s*t}function La(s,t,e,n,i){return _x(s,t)+yx(s,e)+vx(s,n)+Mx(s,i)}var qa=class extends Xn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(t,i.x,r.x,a.x,o.x),La(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends Xn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(t,i.x,r.x,a.x,o.x),La(t,i.y,r.y,a.y,o.y),La(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends Xn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends Xn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Xn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Pa(t,i.x,r.x,a.x),Pa(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends Xn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Pa(t,i.x,r.x,a.x),Pa(t,i.y,r.y,a.y),Pa(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(_p(o,l.x,c.x,h.x,u.x),_p(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}},Xl=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:Fr,CubicBezierCurve:qa,CubicBezierCurve3:Vl,EllipseCurve:Ur,LineCurve:Ya,LineCurve3:Wl,QuadraticBezierCurve:ja,QuadraticBezierCurve3:Ka,SplineCurve:$a}),ql=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Xl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Za=class extends ql{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ya(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ja(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new qa(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $a(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ur(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Or=class extends Za{constructor(t){super(t),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Za().fromJSON(i))}return this}};function Sx(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=gm(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ax(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ja(r,a,e,o,l,c,0),a}function gm(s,t,e,n,i){let r;if(i===Fx(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=yp(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=yp(a/n|0,s[a],s[a+1],r);return r&&Br(r,r.next)&&(to(r),r=r.next),r}function Fs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||We(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ja(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Lx(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?wx(s,n,i,r):bx(s)){t.push(l.i,s.i,c.i),to(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Ex(Fs(s),t),Ja(s,t,e,n,i,r,2)):a===2&&Tx(s,t,e,n,i,r):Ja(Fs(s),t,e,n,i,r,1);break}}}function bx(s){let t=s.prev,e=s,n=s.next;if(We(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Aa(i,o,r,l,a,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wx(s,t,e,n){let i=s.prev,r=s,a=s.next;if(We(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),g=Su(f,p,t,e,n),v=Su(_,m,t,e,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Aa(o,h,l,u,c,d,M.x,M.y)&&We(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Aa(o,h,l,u,c,d,y.x,y.y)&&We(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Aa(o,h,l,u,c,d,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Aa(o,h,l,u,c,d,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ex(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Br(n,i)&&_m(n,e,e.next,i)&&Qa(n,i)&&Qa(i,n)&&(t.push(n.i,e.i,i.i),to(e),to(e.next),e=s=i),e=e.next}while(e!==s);return Fs(e)}function Tx(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dx(a,o)){let l=ym(a,o);a=Fs(a,a.next),l=Fs(l,l.next),Ja(a,t,e,n,i,r,0),Ja(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Ax(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=gm(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Nx(c))}i.sort(Rx);for(let r=0;r<i.length;r++)e=Cx(i[r],e);return e}function Rx(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Cx(s,t){let e=Ix(s,t);if(!e)return t;let n=ym(e,s);return Fs(n,n.next),Fs(e,e.next)}function Ix(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Br(s,e))return e;do{if(Br(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xm(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Qa(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Px(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Px(s,t){return We(s.prev,s,t.prev)<0&&We(t.next,s,s.next)<0}function Lx(s,t,e,n){let i=s;do i.z===0&&(i.z=Su(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,zx(i)}function zx(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Su(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Nx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function xm(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Aa(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&xm(s,t,e,n,i,r,a,o)}function Dx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!kx(s,t)&&(Qa(s,t)&&Qa(t,s)&&Ux(s,t)&&(We(s.prev,s,t.prev)||We(s,t.prev,t))||Br(s,t)&&We(s.prev,s,s.next)>0&&We(t.prev,t,t.next)>0)}function We(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Br(s,t){return s.x===t.x&&s.y===t.y}function _m(s,t,e,n){let i=Sl(We(s,t,e)),r=Sl(We(s,t,n)),a=Sl(We(e,n,s)),o=Sl(We(e,n,t));return!!(i!==r&&a!==o||i===0&&Ml(s,e,t)||r===0&&Ml(s,n,t)||a===0&&Ml(e,s,n)||o===0&&Ml(e,t,n))}function Ml(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Sl(s){return s>0?1:s<0?-1:0}function kx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&_m(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Qa(s,t){return We(s.prev,s,s.next)<0?We(s,t,s.next)>=0&&We(s,s.prev,t)>=0:We(s,t,s.prev)<0||We(s,s.next,t)<0}function Ux(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ym(s,t){let e=bu(s.i,s.x,s.y),n=bu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yp(s,t,e,n){let i=bu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function to(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fx(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var wu=class{static triangulate(t,e,n=2){return Sx(t,e,n)}},Ps=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];vp(t),Mp(n,t);let a=t.length;e.forEach(vp);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Mp(n,e[l]);let o=wu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Mp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var eo=class s extends $t{constructor(t=new Or([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ht(i,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ox,M,y=!1,w,b,x,S;if(g){M=g.getSpacedPoints(h),y=!0,d=!1;let X=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,X),b=new U,x=new U,S=new U}d||(m=0,f=0,p=0,_=0);let A=o.extractPoints(c),C=A.shape,L=A.holes;!Ps.isClockWise(C)&&(C=C.reverse());for(let X=0,ht=L.length;X<ht;X++){let rt=L[X];Ps.isClockWise(rt)&&(L[X]=rt.reverse())}function E(X){let rt=10000000000000001e-36,dt=X[0];for(let lt=1;lt<=X.length;lt++){let Xt=lt%X.length,Dt=X[Xt],ee=Dt.x-dt.x,re=Dt.y-dt.y,Se=ee*ee+re*re,G=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(dt.x),Math.abs(dt.y)),en=rt*G*G;if(Se<=en){X.splice(Xt,1),lt--;continue}dt=Dt}}E(C),L.forEach(E);let I=L.length,z=C;for(let X=0;X<I;X++){let ht=L[X];C=C.concat(ht)}function k(X,ht,rt){return ht||Yt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ht,rt)}let D=C.length;function B(X,ht,rt){let dt,lt,Xt,Dt=X.x-ht.x,ee=X.y-ht.y,re=rt.x-X.x,Se=rt.y-X.y,G=Dt*Dt+ee*ee,en=Dt*Se-ee*re;if(Math.abs(en)>Number.EPSILON){let fe=Math.sqrt(G),Le=Math.sqrt(re*re+Se*Se),Mt=ht.x-ee/fe,Ke=ht.y+Dt/fe,jt=rt.x-Se/Le,Jt=rt.y+re/Le,N=((jt-Mt)*Se-(Jt-Ke)*re)/(Dt*Se-ee*re);dt=Mt+Dt*N-X.x,lt=Ke+ee*N-X.y;let T=dt*dt+lt*lt;if(T<=2)return new ut(dt,lt);Xt=Math.sqrt(T/2)}else{let fe=!1;Dt>Number.EPSILON?re>Number.EPSILON&&(fe=!0):Dt<-Number.EPSILON?re<-Number.EPSILON&&(fe=!0):Math.sign(ee)===Math.sign(Se)&&(fe=!0),fe?(dt=-ee,lt=Dt,Xt=Math.sqrt(G)):(dt=Dt,lt=ee,Xt=Math.sqrt(G/2))}return new ut(dt/Xt,lt/Xt)}let O=[];for(let X=0,ht=z.length,rt=ht-1,dt=X+1;X<ht;X++,rt++,dt++)rt===ht&&(rt=0),dt===ht&&(dt=0),O[X]=B(z[X],z[rt],z[dt]);let V=[],J,K=O.concat();for(let X=0,ht=I;X<ht;X++){let rt=L[X];J=[];for(let dt=0,lt=rt.length,Xt=lt-1,Dt=dt+1;dt<lt;dt++,Xt++,Dt++)Xt===lt&&(Xt=0),Dt===lt&&(Dt=0),J[dt]=B(rt[dt],rt[Xt],rt[Dt]);V.push(J),K=K.concat(J)}let it;if(m===0)it=Ps.triangulateShape(z,L);else{let X=[],ht=[];for(let rt=0;rt<m;rt++){let dt=rt/m,lt=f*Math.cos(dt*Math.PI/2),Xt=p*Math.sin(dt*Math.PI/2)+_;for(let Dt=0,ee=z.length;Dt<ee;Dt++){let re=k(z[Dt],O[Dt],Xt);ct(re.x,re.y,-lt),dt===0&&X.push(re)}for(let Dt=0,ee=I;Dt<ee;Dt++){let re=L[Dt];J=V[Dt];let Se=[];for(let G=0,en=re.length;G<en;G++){let fe=k(re[G],J[G],Xt);ct(fe.x,fe.y,-lt),dt===0&&Se.push(fe)}dt===0&&ht.push(Se)}}it=Ps.triangulateShape(X,ht)}let W=it.length,Q=p+_;for(let X=0;X<D;X++){let ht=d?k(C[X],K[X],Q):C[X];y?(x.copy(w.normals[0]).multiplyScalar(ht.x),b.copy(w.binormals[0]).multiplyScalar(ht.y),S.copy(M[0]).add(x).add(b),ct(S.x,S.y,S.z)):ct(ht.x,ht.y,0)}for(let X=1;X<=h;X++)for(let ht=0;ht<D;ht++){let rt=d?k(C[ht],K[ht],Q):C[ht];y?(x.copy(w.normals[X]).multiplyScalar(rt.x),b.copy(w.binormals[X]).multiplyScalar(rt.y),S.copy(M[X]).add(x).add(b),ct(S.x,S.y,S.z)):ct(rt.x,rt.y,u/h*X)}for(let X=m-1;X>=0;X--){let ht=X/m,rt=f*Math.cos(ht*Math.PI/2),dt=p*Math.sin(ht*Math.PI/2)+_;for(let lt=0,Xt=z.length;lt<Xt;lt++){let Dt=k(z[lt],O[lt],dt);ct(Dt.x,Dt.y,u+rt)}for(let lt=0,Xt=L.length;lt<Xt;lt++){let Dt=L[lt];J=V[lt];for(let ee=0,re=Dt.length;ee<re;ee++){let Se=k(Dt[ee],J[ee],dt);y?ct(Se.x,Se.y+M[h-1].y,M[h-1].x+rt):ct(Se.x,Se.y,u+rt)}}}ot(),et();function ot(){let X=i.length/3;if(d){let ht=0,rt=D*ht;for(let dt=0;dt<W;dt++){let lt=it[dt];vt(lt[2]+rt,lt[1]+rt,lt[0]+rt)}ht=h+m*2,rt=D*ht;for(let dt=0;dt<W;dt++){let lt=it[dt];vt(lt[0]+rt,lt[1]+rt,lt[2]+rt)}}else{for(let ht=0;ht<W;ht++){let rt=it[ht];vt(rt[2],rt[1],rt[0])}for(let ht=0;ht<W;ht++){let rt=it[ht];vt(rt[0]+D*h,rt[1]+D*h,rt[2]+D*h)}}n.addGroup(X,i.length/3-X,0)}function et(){let X=i.length/3,ht=0;$(z,ht),ht+=z.length;for(let rt=0,dt=L.length;rt<dt;rt++){let lt=L[rt];$(lt,ht),ht+=lt.length}n.addGroup(X,i.length/3-X,1)}function $(X,ht){let rt=X.length;for(;--rt>=0;){let dt=rt,lt=rt-1;lt<0&&(lt=X.length-1);for(let Xt=0,Dt=h+m*2;Xt<Dt;Xt++){let ee=D*Xt,re=D*(Xt+1),Se=ht+dt+ee,G=ht+lt+ee,en=ht+lt+re,fe=ht+dt+re;yt(Se,G,en,fe)}}}function ct(X,ht,rt){l.push(X),l.push(ht),l.push(rt)}function vt(X,ht,rt){It(X),It(ht),It(rt);let dt=i.length/3,lt=v.generateTopUV(n,i,dt-3,dt-2,dt-1);Nt(lt[0]),Nt(lt[1]),Nt(lt[2])}function yt(X,ht,rt,dt){It(X),It(ht),It(dt),It(ht),It(rt),It(dt);let lt=i.length/3,Xt=v.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);Nt(Xt[0]),Nt(Xt[1]),Nt(Xt[3]),Nt(Xt[1]),Nt(Xt[2]),Nt(Xt[3])}function It(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function Nt(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Xl[i.type]().fromJSON(i)),new s(n,t.options)}},Ox={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-u),new ut(d,1-p),new ut(_,1-g)]:[new ut(o,1-l),new ut(h,1-u),new ut(f,1-p),new ut(m,1-g)]}};function Bx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var no=class s extends Hl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var qn=class s extends $t{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;f.push(M,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Os=class s extends $t{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let A=S/e,C=i+A*r;u.x=-b*Math.cos(C),u.y=w,u.z=b*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&f.push(M,y,b),(g!==n-1||l<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hr=class s extends $t{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let g=(i+1)*_+m-1,v=(i+1)*(_-1)+m-1,M=(i+1)*(_-1)+m,y=(i+1)*_+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var io=class s extends $t{constructor(t=new Ka(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new ut,h=new U,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let y=a.normals[M],w=a.binormals[M];for(let b=0;b<=i;b++){let x=b/i*Math.PI*2,S=Math.sin(x),A=-Math.cos(x);l.x=A*y.x+S*w.x,l.y=A*y.y+S*w.y,l.z=A*y.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=i;y++){let w=(i+1)*(M-1)+(y-1),b=(i+1)*M+(y-1),x=(i+1)*M+y,S=(i+1)*(M-1)+y;p.push(w,b,S),p.push(b,x,S)}}function v(){for(let M=0;M<=e;M++)for(let y=0;y<=i;y++)c.x=M/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Xl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ks(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Sp(i))i.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Sp(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Cn(s){let t={};for(let e=0;e<s.length;e++){let n=Ks(s[e]);for(let i in n)t[i]=n[i]}return t}function Sp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Hx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ad(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var vm={clone:Ks,merge:Cn},Gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Rn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gx,this.fragmentShader=Vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=Hx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new te().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ot().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yl=class extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends Rn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zn=class extends Wt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Gr=class extends Rn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ic,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vr=class extends Rn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jl=class extends Rn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ps(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ra(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Wx(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function bp(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function Xx(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}var Li=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends Li{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case yu:r=t,o=2*e-n;break;case vu:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yu:a=t,l=2*n-e;break;case vu:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+M*a[l+w]+y*a[u+w];return r}},$l=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Zl=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Jl=class extends Li{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],M=u[g+1],y=t*d+p*2,w=h[y],b=h[y+1],x=Yx(n,e,v,w,i);r[p]=Mm(x,_,M,b,m)}return r}};function Mm(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function qx(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Yx(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Mm(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=qx(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ps(e,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ps(t.times,Array),values:ps(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ra(t.settings)&&(n.settings={inTangents:ps(t.settings.inTangents,Array),outTangents:ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ls:e=this.InterpolantFactoryMethodDiscrete;break;case zs:e=this.InterpolantFactoryMethodLinear;break;case Tl:e=this.InterpolantFactoryMethodSmooth;break;case xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return zs;case this.InterpolantFactoryMethodSmooth:return Tl;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ra(this.settings)&&(wp(this.settings.inTangents,t),wp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ra(this.settings)&&(Ep(this.settings.inTangents,t),Ep(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&L0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Tl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ra(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Ep(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=zs;var Ji=class extends Fn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ls;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};so.prototype.ValueTypeName="color";var Qi=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};Qi.prototype.ValueTypeName="number";var Ql=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)be.slerpFlat(r,0,a,c-o,a,c,l);return r}},ts=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Fn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ls;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Fn{constructor(t,e,n,i){super(t,e,n,i)}};xs.prototype.ValueTypeName="vector";var ro=class{constructor(t="",e=-1,n=[],i=em){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Kx(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Wx(l);l=bp(l,1,h),c=bp(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Qi(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function jx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return so;case"quaternion":return ts;case"bool":case"boolean":return Ji;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Kx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=jx(s.type);if(s.times===void 0){let n=[],i=[];Xx(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),Ra(s.settings)&&(e.settings={inTangents:ps(s.settings.inTangents,Float32Array),outTangents:ps(s.settings.outTangents,Float32Array)}),e}var Ai={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Tp(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Tp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Tp(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var tc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sm=new tc,fi=class{constructor(t){this.manager=t!==void 0?t:Sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},Eu=class extends Error{constructor(t,e){super(t),this.response=e}},Bs=class extends fi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ai.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(qi[t]!==void 0){qi[t].push({onLoad:e,onProgress:n,onError:i});return}qi[t]=[],qi[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Vt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=qi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:M,value:y})=>{if(M)g.close();else{_+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let b=0,x=h.length;b<x;b++){let S=h[b];S.onProgress&&S.onProgress(w)}g.enqueue(y),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Eu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ai.add(`file:${t}`,c);let h=qi[t];delete qi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=qi[t];if(h===void 0)throw this.manager.itemError(t),c;delete qi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=new WeakMap,ec=class extends fi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ai.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=vr.get(a);u===void 0&&(u=[],vr.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=Ar("img");function l(){h(),e&&e(this);let u=vr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}vr.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Ai.remove(`image:${t}`);let d=vr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}vr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ao=class extends fi{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Ii,o=new Bs(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):Yt(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new Ii;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:_n,t.wrapT=e.wrapT!==void 0?e.wrapT:_n,t.magFilter=e.magFilter!==void 0?e.magFilter:Te,t.minFilter=e.minFilter!==void 0?e.minFilter:Te,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Yn),e.mipmapCount===1&&(t.minFilter=Te),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Hs=class extends fi{constructor(t){super(t)}load(t,e,n,i){let r=new ln,a=new ec(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Gs=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vs=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pu=new Ot,Ap=new U,Rp=new U,Wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ap),Rp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bl=new U,wl=new be,Ti=new U,oo=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bl,wl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,wl,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(bl,wl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,wl,Ti.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},fs=new U,Cp=new ut,Ip=new ut,on=class extends oo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,Cp,Ip),e.subVectors(Ip,Cp)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Tu=class extends Wr{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ns*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},lo=class extends Gs{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Tu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Au=class extends Wr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},co=class extends Gs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Au}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},pi=class extends oo{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ru=class extends Wr{constructor(){super(new pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var is=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var mu=new WeakMap,ho=class extends fi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Vt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Vt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ai.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{mu.has(a)===!0?(i&&i(mu.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ai.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),mu.set(l,c),Ai.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ai.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mr=-90,Sr=1,Xr=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(Mr,Sr,t,e);i.layers=this.layers,this.add(i);let r=new on(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let a=new on(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let o=new on(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let l=new on(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new on(Mr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nc=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var od="\\[\\]\\.:\\/",$x=new RegExp("["+od+"]","g"),ld="[^"+od+"]",Zx="[^"+od.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",ld),Qx=/(WCOD+)?/.source.replace("WCOD",Zx),t_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld),e_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld),n_=new RegExp("^"+Jx+Qx+t_+e_+"$"),i_=["material","materials","bones","map"],El=["__proto__","constructor","prototype"],Cu=class{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($x,"")}static parseTrackName(t){let e=n_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);i_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(El.includes(n)||El.includes(e.objectIndex)||El.includes(i)||El.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Cu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tb=new Float32Array(1);var Iu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};var Yi=s_();function s_(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function r_(s){Math.abs(s)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),s=oe(s,-65504,65504),Yi.floatView[0]=s;let t=Yi.uint32View[0],e=t>>23&511;return Yi.baseTable[e]+((t&8388607)>>Yi.shiftTable[e])}function a_(s){let t=s>>10;return Yi.uint32View[0]=Yi.mantissaTable[Yi.offsetTable[t]+(s&1023)]+Yi.exponentTable[t],Yi.floatView[0]}var _s=class{static toHalfFloat(t){return r_(t)}static fromHalfFloat(t){return a_(t)}};function cd(s,t,e,n){let i=o_(n);switch(e){case ju:return s*t;case $r:return s*t/i.components*i.byteLength;case lc:return s*t/i.components*i.byteLength;case vs:return s*t*2/i.components*i.byteLength;case cc:return s*t*2/i.components*i.byteLength;case Ku:return s*t*3/i.components*i.byteLength;case ni:return s*t*4/i.components*i.byteLength;case hc:return s*t*4/i.components*i.byteLength;case mo:case go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xo:case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dc:case pc:return Math.max(s,16)*Math.max(t,8)/4;case uc:case fc:return Math.max(s,8)*Math.max(t,8)/2;case mc:case gc:case _c:case yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xc:case yo:case vc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Dc:case kc:case Uc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case vo:case Bc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o_(s){switch(s){case On:case Wu:return{byteLength:1,components:1};case Kr:case Xu:case Qe:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case mi:case rc:case hn:return{byteLength:4,components:1};case qu:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wm(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function c_(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let _=d[f],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var h_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u_=`#ifdef USE_ALPHAHASH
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
#endif`,d_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,x_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,__=`#ifdef USE_BATCHING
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
#endif`,y_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b_=`#ifdef USE_IRIDESCENCE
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
#endif`,w_=`#ifdef USE_BUMPMAP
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
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z_=`#define PI 3.141592653589793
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
} // validated`,N_=`vec3 transformedNormal = objectNormal;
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
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O_="gl_FragColor = linearToOutputTexel( gl_FragColor );",B_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Z_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ty=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ey=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ny=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ay=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,oy=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ly=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,hy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,vy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`#ifdef USE_MORPHTARGETS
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
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ly=`#ifdef USE_NORMALMAP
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
#endif`,zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jy=`float getShadowMask() {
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
}`,Ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Zy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,Qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ev=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hv=`uniform sampler2D t2D;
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`#include <common>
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
}`,gv=`#if DEPTH_PACKING == 3200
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
}`,xv=`#define DISTANCE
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
}`,_v=`#define DISTANCE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,wv=`uniform vec3 diffuse;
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
}`,Ev=`#define LAMBERT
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
}`,Tv=`#define LAMBERT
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
}`,Av=`#define MATCAP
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
}`,Rv=`#define MATCAP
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
}`,Cv=`#define NORMAL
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
}`,Iv=`#define NORMAL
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
}`,Pv=`#define PHONG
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
}`,Lv=`#define PHONG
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
}`,zv=`#define STANDARD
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
}`,Nv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,Dv=`#define TOON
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
}`,kv=`#define TOON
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
}`,Uv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,Hv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:h_,alphahash_pars_fragment:u_,alphamap_fragment:d_,alphamap_pars_fragment:f_,alphatest_fragment:p_,alphatest_pars_fragment:m_,aomap_fragment:g_,aomap_pars_fragment:x_,batching_pars_vertex:__,batching_vertex:y_,begin_vertex:v_,beginnormal_vertex:M_,bsdfs:S_,iridescence_fragment:b_,bumpmap_pars_fragment:w_,clipping_planes_fragment:E_,clipping_planes_pars_fragment:T_,clipping_planes_pars_vertex:A_,clipping_planes_vertex:R_,color_fragment:C_,color_pars_fragment:I_,color_pars_vertex:P_,color_vertex:L_,common:z_,defaultnormal_vertex:N_,displacementmap_pars_vertex:D_,displacementmap_vertex:k_,emissivemap_fragment:U_,emissivemap_pars_fragment:F_,colorspace_fragment:O_,colorspace_pars_fragment:B_,envmap_fragment:H_,envmap_common_pars_fragment:G_,envmap_pars_fragment:V_,envmap_pars_vertex:W_,envmap_physical_pars_fragment:ey,envmap_vertex:X_,fog_vertex:q_,fog_pars_vertex:Y_,fog_fragment:j_,fog_pars_fragment:K_,gradientmap_pars_fragment:$_,lightmap_pars_fragment:Z_,lights_lambert_fragment:J_,lights_lambert_pars_fragment:Q_,lights_pars_begin:ty,lights_toon_fragment:ny,lights_toon_pars_fragment:iy,lights_phong_fragment:sy,lights_phong_pars_fragment:ry,lights_physical_fragment:ay,lights_physical_pars_fragment:oy,lights_fragment_begin:ly,lights_fragment_maps:cy,lights_fragment_end:hy,lightprobes_pars_fragment:uy,logdepthbuf_fragment:dy,logdepthbuf_pars_fragment:fy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:my,map_fragment:gy,map_pars_fragment:xy,map_particle_fragment:_y,map_particle_pars_fragment:yy,metalnessmap_fragment:vy,metalnessmap_pars_fragment:My,morphinstance_vertex:Sy,morphcolor_vertex:by,morphnormal_vertex:wy,morphtarget_pars_vertex:Ey,morphtarget_vertex:Ty,normal_fragment_begin:Ay,normal_fragment_maps:Ry,normal_pars_fragment:Cy,normal_pars_vertex:Iy,normal_vertex:Py,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:zy,clearcoat_normal_fragment_maps:Ny,clearcoat_pars_fragment:Dy,iridescence_pars_fragment:ky,opaque_fragment:Uy,packing:Fy,premultiplied_alpha_fragment:Oy,project_vertex:By,dithering_fragment:Hy,dithering_pars_fragment:Gy,roughnessmap_fragment:Vy,roughnessmap_pars_fragment:Wy,shadowmap_pars_fragment:Xy,shadowmap_pars_vertex:qy,shadowmap_vertex:Yy,shadowmask_pars_fragment:jy,skinbase_vertex:Ky,skinning_pars_vertex:$y,skinning_vertex:Zy,skinnormal_vertex:Jy,specularmap_fragment:Qy,specularmap_pars_fragment:tv,tonemapping_fragment:ev,tonemapping_pars_fragment:nv,transmission_fragment:iv,transmission_pars_fragment:sv,uv_pars_fragment:rv,uv_pars_vertex:av,uv_vertex:ov,worldpos_vertex:lv,background_vert:cv,background_frag:hv,backgroundCube_vert:uv,backgroundCube_frag:dv,cube_vert:fv,cube_frag:pv,depth_vert:mv,depth_frag:gv,distance_vert:xv,distance_frag:_v,equirect_vert:yv,equirect_frag:vv,linedashed_vert:Mv,linedashed_frag:Sv,meshbasic_vert:bv,meshbasic_frag:wv,meshlambert_vert:Ev,meshlambert_frag:Tv,meshmatcap_vert:Av,meshmatcap_frag:Rv,meshnormal_vert:Cv,meshnormal_frag:Iv,meshphong_vert:Pv,meshphong_frag:Lv,meshphysical_vert:zv,meshphysical_frag:Nv,meshtoon_vert:Dv,meshtoon_frag:kv,points_vert:Uv,points_frag:Fv,shadow_vert:Ov,shadow_frag:Bv,sprite_vert:Hv,sprite_frag:Gv},To=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Va(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Oe(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Xs});r.uniforms.tEquirect.value=e;let a=new zt(i,r),o=e.minFilter;return e.minFilter===Yn&&(e.minFilter=Te),new Xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new zt(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ss||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qc(s,t,e){return new To(s,{minFilter:Yn,generateMipmaps:t,type:Qe,colorSpace:yn,depthBuffer:e})}function ea(s,t,e){return new Un({name:s,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:vn,blending:Xs,depthTest:!1,depthWrite:!1})}function bm(s){return ea(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wm(s){return ea(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vv=256,Em=256,Wv=512,dd=class{constructor(t){this._cubeMapGenerator=new Xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(bo(6/r),16),Vv),o=Math.min(2*a,Em),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qc(a,!1,!1),n.texture.minFilter=Te);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ss||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(bo(i),Em),Wv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xv(){return ea("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Ui={basic:{uniforms:Cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Cn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Cn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Cn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new xt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Cn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Cn([Pt.points,Pt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Cn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Cn([Pt.common,Pt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Cn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Cn([Pt.sprite,Pt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Cn([Pt.common,Pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Cn([Pt.lights,Pt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Ui.physical={uniforms:Cn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Vc={r:0,b:0,g:0},qv=new Ot,Xm=new te;Xm.set(-1,0,0,0,1,0,0,0,1);function Yv(s,t,e,n,i,r){let a=new xt(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===ss||x===ys||x===Ys||x===fo)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new dd(s)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(w){let b=!1,x=_(w);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new zt(new Oe(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Ks(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qv.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xm),c.material.toneMapped=ue.getTransfer(x.colorSpace)!==Ae,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new zt(new qn(2,2),new Un({name:"BackgroundMaterial",uniforms:Ks(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ue.getTransfer(x.colorSpace)!==Ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(Vc,ad(s)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:v,dispose:y}}function jv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(L,P,E,I,z){let k=!1,D=u(L,I,E,P);r!==D&&(r=D,c(r.object)),k=f(L,I,E,z),k&&p(L,I,E,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(L,P,E,I),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,P,E,I){let z=I.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let D=L.isInstancedMesh===!0?L.id:0,B=k[D];B===void 0&&(B={},k[D]=B);let O=B[E.id];O===void 0&&(O={},B[E.id]=O);let V=O[z];return V===void 0&&(V=d(l()),O[z]=V),V}function d(L){let P=[],E=[],I=[];for(let z=0;z<e;z++)P[z]=0,E[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:E,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,P,E,I){let z=r.attributes,k=P.attributes,D=0,B=E.getAttributes();for(let O in B)if(B[O].location>=0){let J=z[O],K=k[O];if(K===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),J===void 0||J.attribute!==K||K&&J.data!==K.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function p(L,P,E,I){let z={},k=P.attributes,D=0,B=E.getAttributes();for(let O in B)if(B[O].location>=0){let J=k[O];J===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));let K={};K.attribute=J,J&&J.data&&(K.data=J.data),z[O]=K,D++}r.attributes=z,r.attributesNum=D,r.index=I}function _(){let L=r.newAttributes;for(let P=0,E=L.length;P<E;P++)L[P]=0}function m(L){g(L,0)}function g(L,P){let E=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;E[L]=1,I[L]===0&&(s.enableVertexAttribArray(L),I[L]=1),z[L]!==P&&(s.vertexAttribDivisor(L,P),z[L]=P)}function v(){let L=r.newAttributes,P=r.enabledAttributes;for(let E=0,I=P.length;E<I;E++)P[E]!==L[E]&&(s.disableVertexAttribArray(E),P[E]=0)}function M(L,P,E,I,z,k,D){D===!0?s.vertexAttribIPointer(L,P,E,z,k):s.vertexAttribPointer(L,P,E,I,z,k)}function y(L,P,E,I){_();let z=I.attributes,k=E.getAttributes(),D=P.defaultAttributeValues;for(let B in k){let O=k[B];if(O.location>=0){let V=z[B];if(V===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),V!==void 0){let J=V.normalized,K=V.itemSize,it=t.get(V);if(it===void 0)continue;let W=it.buffer,Q=it.type,ot=it.bytesPerElement,et=Q===s.INT||Q===s.UNSIGNED_INT||V.gpuType===rc;if(V.isInterleavedBufferAttribute){let $=V.data,ct=$.isInterleavedBuffer===!0?$.stride:$.itemSize,vt=V.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let yt=0;yt<O.locationSize;yt++)g(O.location+yt,$.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let yt=0;yt<O.locationSize;yt++)m(O.location+yt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let yt=0;yt<O.locationSize;yt++)M(O.location+yt,K/O.locationSize,Q,J,ct*ot,(vt+K/O.locationSize*yt)*ot,et)}else{if(V.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)g(O.location+$,V.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let $=0;$<O.locationSize;$++)m(O.location+$);s.bindBuffer(s.ARRAY_BUFFER,W);for(let $=0;$<O.locationSize;$++)M(O.location+$,K/O.locationSize,Q,J,K*ot,K/O.locationSize*$*ot,et)}}else if(D!==void 0){let J=D[B];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(O.location,J);break;case 3:s.vertexAttrib3fv(O.location,J);break;case 4:s.vertexAttrib4fv(O.location,J);break;default:s.vertexAttrib1fv(O.location,J)}}}}v()}function w(){A();for(let L in n){let P=n[L];for(let E in P){let I=P[E];for(let z in I){let k=I[z];for(let D in k)h(k[D].object),delete k[D];delete I[z]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let E in P){let I=P[E];for(let z in I){let k=I[z];for(let D in k)h(k[D].object),delete k[D];delete I[z]}}delete n[L.id]}function x(L){for(let P in n){let E=n[P];for(let I in E){let z=E[I];if(z[L.id]===void 0)continue;let k=z[L.id];for(let D in k)h(k[D].object),delete k[D];delete z[L.id]}}}function S(L){for(let P in n){let E=n[P],I=L.isInstancedMesh===!0?L.id:0,z=E[I];if(z!==void 0){for(let k in z){let D=z[k];for(let B in D)h(D[B].object),delete D[B];delete z[k]}delete E[I],Object.keys(E).length===0&&delete n[P]}}}function A(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Kv(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $v(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==ni&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==On&&x!==hn&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function Zv(s){let t=this,e=null,n=0,i=!1,r=!1,a=new di,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(p,d,M,f);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Tm=256,Jv=3,Qv=20,qm=256,Ym=16,tM=3,eM=new U,nM=new xt,ta=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=eM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(nM));let m=new Xr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tm,bo(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===ys?this._setSize(t.image.length===0?Tm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=qc(t,!1,!1),n=Math.log2(t)-Jv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iM(),this._integrationMaterial=sM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ym);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-tM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qm*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function iM(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sM(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ym}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rM(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function aM(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ys||f===fo)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new To(p.height);return _.fromEquirectangularTexture(s,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ys||f===fo,_=f===ss||f===ys;if(p||_){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ta(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new ta(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ys?d.mapping=ss:f===fo&&(d.mapping=ys),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function oM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ei("WebGLRenderer: "+n+" extension not supported."),i}}}function lM(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],s.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,M=m.count>=65535?zr:Lr,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,A=0;S<v;S+=3){let C=x[S+0],L=x[S+1],P=x[S+2];w[A++]=C,w[A++]=L,w[A++]=L,w[A++]=P,w[A++]=P,w[A++]=C}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let A=x+0,C=x+1,L=x+2;w[S++]=A,w[S++]=C,w[S++]=C,w[S++]=L,w[S++]=L,w[S++]=A}}y.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function cM(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function uM(s,t,e){let n=new WeakMap,i=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let A=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*u),x=new Da(b,y,w,u);x.type=hn,x.needsUpdate=!0;let S=M*4;for(let C=0;C<u;C++){let L=m[C],P=g[C],E=v[C],I=y*w*4*C;for(let z=0;z<L.count;z++){let k=z*S;f===!0&&(i.fromBufferAttribute(L,z),b[I+k+0]=i.x,b[I+k+1]=i.y,b[I+k+2]=i.z,b[I+k+3]=0),p===!0&&(i.fromBufferAttribute(P,z),b[I+k+4]=i.x,b[I+k+5]=i.y,b[I+k+6]=i.z,b[I+k+7]=0),_===!0&&(i.fromBufferAttribute(E,z),b[I+k+8]=i.x,b[I+k+9]=i.y,b[I+k+10]=i.z,b[I+k+11]=E.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new ut(y,w)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function dM(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var fM={[Uu]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Ou]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[Hu]:"AGX_TONE_MAPPING",[Gu]:"NEUTRAL_TONE_MAPPING",[Bu]:"CUSTOM_TONE_MAPPING"};function pM(s,t,e,n,i,r){let a=new cn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $t;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let u=new Yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new zt(h,u),f=new pi(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],y=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let A=M[S];A.setSize&&A.setSize(b,x)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new cn(x,S,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),l=new cn(x,S,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&M.some(C=>C.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Zi(x,S),r===!0&&(c.format=Di,c.type=js)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let C=0;C<M.length;C++){let L=M[C];L.setSize&&L.setSize(x,S),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===Ni&&M.length===0)return!1;if(v=x,x!==null){let S=x.width,A=x.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Ni,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let A=a,C=o;for(let L=0;L<M.length;L++){let P=M[L];P.enabled!==!1&&(P.render(b,C,A,S),P.needsSwap!==!1&&(A=C,C=C===o?l:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,u.defines={},ue.getTransfer(p)===Ae&&(u.defines.SRGB_TRANSFER="");let L=fM[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(v),b.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var jm=new ln,Km=new Zi(1,1),$m=new Wa(1),Zm=new Da,Jm=new Ul,Qm=new Va,Am=[],Rm=[],Cm=new Float32Array(16),Im=new Float32Array(9),Pm=new Float32Array(4);function na(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Am[i];if(r===void 0&&(r=new Float32Array(i),Am[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function un(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function dn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function jc(s,t){let e=Rm[t];e===void 0&&(e=new Int32Array(t),Rm[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function mM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;s.uniform2fv(this.addr,t),dn(e,t)}}function xM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;s.uniform3fv(this.addr,t),dn(e,t)}}function _M(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;s.uniform4fv(this.addr,t),dn(e,t)}}function yM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;Pm.set(n),s.uniformMatrix2fv(this.addr,!1,Pm),dn(e,n)}}function vM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;Im.set(n),s.uniformMatrix3fv(this.addr,!1,Im),dn(e,n)}}function MM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;Cm.set(n),s.uniformMatrix4fv(this.addr,!1,Cm),dn(e,n)}}function SM(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function bM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;s.uniform2iv(this.addr,t),dn(e,t)}}function wM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;s.uniform3iv(this.addr,t),dn(e,t)}}function EM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;s.uniform4iv(this.addr,t),dn(e,t)}}function TM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function AM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;s.uniform2uiv(this.addr,t),dn(e,t)}}function RM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;s.uniform3uiv(this.addr,t),dn(e,t)}}function CM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;s.uniform4uiv(this.addr,t),dn(e,t)}}function Kc(s){return s.version===0&&(s.compareFunction=Qu,s.needsUpdate=!0),s}function IM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Kc(Km):r=jm,e.setTexture2D(t||r,i)}function PM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jm,i)}function LM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Kc($m):r=Qm,e.setTextureCube(t||r,i)}function zM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Zm,i)}function NM(s){switch(s){case 5126:return mM;case 35664:return gM;case 35665:return xM;case 35666:return _M;case 35674:return yM;case 35675:return vM;case 35676:return MM;case 5124:case 35670:return SM;case 35667:case 35671:return bM;case 35668:case 35672:return wM;case 35669:case 35673:return EM;case 5125:return TM;case 36294:return AM;case 36295:return RM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return zM}}function DM(s,t){s.uniform1fv(this.addr,t)}function kM(s,t){let e=na(t,this.size,2);s.uniform2fv(this.addr,e)}function UM(s,t){let e=na(t,this.size,3);s.uniform3fv(this.addr,e)}function FM(s,t){let e=na(t,this.size,4);s.uniform4fv(this.addr,e)}function OM(s,t){let e=na(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function BM(s,t){let e=na(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function HM(s,t){let e=na(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function GM(s,t){s.uniform1iv(this.addr,t)}function VM(s,t){s.uniform2iv(this.addr,t)}function WM(s,t){s.uniform3iv(this.addr,t)}function XM(s,t){s.uniform4iv(this.addr,t)}function qM(s,t){s.uniform1uiv(this.addr,t)}function YM(s,t){s.uniform2uiv(this.addr,t)}function jM(s,t){s.uniform3uiv(this.addr,t)}function KM(s,t){s.uniform4uiv(this.addr,t)}function $M(s,t,e){let n=this.cache,i=t.length,r=jc(e,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Kc(Km):a=jm;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function ZM(s,t,e){let n=this.cache,i=t.length,r=jc(e,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Jm,r[a])}function JM(s,t,e){let n=this.cache,i=t.length,r=jc(e,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Kc($m):a=Qm;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function QM(s,t,e){let n=this.cache,i=t.length,r=jc(e,i);un(n,r)||(s.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Zm,r[a])}function t1(s){switch(s){case 5126:return DM;case 35664:return kM;case 35665:return UM;case 35666:return FM;case 35674:return OM;case 35675:return BM;case 35676:return HM;case 5124:case 35670:return GM;case 35667:case 35671:return VM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return jM;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return $M;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return QM}}var fd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=NM(e.type)}},pd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}},md=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},hd=/(\w+)(\])?(\[|\.)?/g;function Lm(s,t){s.seq.push(t),s.map[t.id]=t}function e1(s,t,e){let n=s.name,i=n.length;for(hd.lastIndex=0;;){let r=hd.exec(n),a=hd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Lm(e,c===void 0?new fd(o,s,t):new pd(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new md(o),Lm(e,u)),e=u}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);e1(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function zm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var n1=37297,i1=0;function s1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nm=new te;function r1(s){ue._getMatrix(Nm,ue.workingColorSpace,s);let t=`mat3( ${Nm.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case za:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Dm(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+s1(s.getShaderSource(t),o)}else return r}function a1(s,t){let e=r1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o1={[Uu]:"Linear",[Fu]:"Reinhard",[Ou]:"Cineon",[uo]:"ACESFilmic",[Hu]:"AgX",[Gu]:"Neutral",[Bu]:"Custom"};function l1(s,t){let e=o1[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new U;function c1(){ue.getLuminanceCoefficients(Wc);let s=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function u1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Eo(s){return s!==""}function km(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Um(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(s){return s.replace(f1,p1)}function p1(s,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gd(e)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fm(s){return s.replace(m1,g1)}function g1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Om(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var x1={[Ws]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function _1(s){return x1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y1={[ys]:"ENVMAP_MODE_REFRACTION"};function v1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":y1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M1={[ic]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[Qp]:"ENVMAP_BLENDING_ADD"};function S1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":M1[s.combine]||"ENVMAP_BLENDING_NONE"}function b1(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v1(e),u=S1(e),d=h1(e),f=u1(r),p=i.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Eo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Eo).join(`
`),m.length>0&&(m+=`
`)):(_=[Om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),m=[Om(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?se.tonemapping_pars_fragment:"",e.toneMapping!==Ni?l1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,a1("linearToOutputTexel",e.outputColorSpace),c1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),a=gd(a),a=km(a,e),a=Um(a,e),o=gd(o),o=km(o,e),o=Um(o,e),a=Fm(a),o=Fm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,M=g+m+o,y=zm(i,i.VERTEX_SHADER,v),w=zm(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,w),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(C){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(y)||"",E=i.getShaderInfoLog(w)||"",I=L.trim(),z=P.trim(),k=E.trim(),D=!0,B=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,w);else{let O=Dm(i,y,"vertex"),V=Dm(i,w,"fragment");Yt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+O+`
`+V)}else I!==""?Vt("WebGLProgram: Program Info Log:",I):(z===""||k==="")&&(B=!1);B&&(C.diagnostics={runnable:D,programLog:I,vertexShader:{log:z,prefix:_},fragmentShader:{log:k,prefix:m}})}i.deleteShader(y),i.deleteShader(w),x=new Qr(i,p),S=d1(i,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,n1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var w1=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _d(t),e.set(t,n)),n}},_d=class{constructor(t){this.id=w1++,this.code=t,this.usedTimes=0}};function E1(s){return s===vs||s===yo||s===vo}function T1(s,t,e,n,i,r){let a=new ka,o=new xd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,A,C,L,P){let E=C.fog,I=L.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=t.get(x.envMap||z,k),B=d[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=V!==void 0?V.length:0,K=0;I.morphAttributes.position!==void 0&&(K=1),I.morphAttributes.normal!==void 0&&(K=2),I.morphAttributes.color!==void 0&&(K=3);let it,W,Q,ot;if(B){let Ct=Ui[B];it=Ct.vertexShader,W=Ct.fragmentShader}else{it=x.vertexShader,W=x.fragmentShader;let Ct=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,Ct,ce),Q=Ct.id,ot=ce.id}let et=s.getRenderTarget(),$=s.state.buffers.depth.getReversed(),ct=L.isInstancedMesh===!0,vt=L.isBatchedMesh===!0,yt=!!x.map,It=!!x.matcap,Nt=!!D,X=Nt&&D.isPMREMTexture===!0,ht=!!x.aoMap,rt=!!x.lightMap,dt=!!x.bumpMap&&x.wireframe===!1,lt=!!x.normalMap,Xt=!!x.displacementMap,Dt=!!x.emissiveMap,ee=!!x.metalnessMap,re=!!x.roughnessMap,Se=x.anisotropy>0,G=x.clearcoat>0,en=x.diffuseRoughness>0,fe=x.dispersion>0,Le=x.retroreflectivity>0,Mt=x.iridescence>0,Ke=x.sheen>0,jt=x.transmission>0,Jt=Se&&!!x.anisotropyMap,N=G&&!!x.clearcoatMap,T=G&&!!x.clearcoatNormalMap,q=G&&!!x.clearcoatRoughnessMap,ft=en&&!!x.diffuseRoughnessMap,at=Mt&&!!x.iridescenceMap,St=Mt&&!!x.iridescenceThicknessMap,wt=Ke&&!!x.sheenColorMap,nt=Ke&&!!x.sheenRoughnessMap,st=!!x.specularMap,bt=!!x.specularColorMap,kt=!!x.specularIntensityMap,F=jt&&!!x.transmissionMap,tt=jt&&!!x.thicknessMap,pt=!!x.gradientMap,_t=!!x.alphaMap,At=x.alphaTest>0,Rt=!!x.alphaHash,Kt=!!x.extensions,mt=Ni;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(mt=s.toneMapping);let ae=X?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Gt={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:W,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:vt,batchingColor:vt&&L._colorsTexture!==null,instancing:ct,instancingColor:ct&&L.instanceColor!==null,instancingMorph:ct&&L.morphTexture!==null,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:yt,matcap:It,envMap:Nt,envMapMode:Nt&&D.mapping,envMapPMREM:X,envMapMaxLod:X?ae.length-1:null,envMapSize:X?ae[0].width:null,aoMap:ht,lightMap:rt,bumpMap:dt,normalMap:lt,displacementMap:Xt,emissiveMap:Dt,normalMapObjectSpace:lt&&x.normalMapType===im,normalMapTangentSpace:lt&&x.normalMapType===So,packedNormalMap:lt&&x.normalMapType===So&&E1(x.normalMap.format),metalnessMap:ee,roughnessMap:re,anisotropy:Se,anisotropyMap:Jt,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:en,diffuseRoughnessMap:ft,dispersion:fe,retroreflection:Le,iridescence:Mt,iridescenceMap:at,iridescenceThicknessMap:St,sheen:Ke,sheenColorMap:wt,sheenRoughnessMap:nt,specularMap:st,specularColorMap:bt,specularIntensityMap:kt,transmission:jt,transmissionMap:F,thicknessMap:tt,gradientMap:pt,opaque:x.transparent===!1&&x.blending===Yr&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:At,alphaHash:Rt,combine:x.combine,mapUv:yt&&f(x.map.channel),aoMapUv:ht&&f(x.aoMap.channel),lightMapUv:rt&&f(x.lightMap.channel),bumpMapUv:dt&&f(x.bumpMap.channel),normalMapUv:lt&&f(x.normalMap.channel),displacementMapUv:Xt&&f(x.displacementMap.channel),emissiveMapUv:Dt&&f(x.emissiveMap.channel),metalnessMapUv:ee&&f(x.metalnessMap.channel),roughnessMapUv:re&&f(x.roughnessMap.channel),anisotropyMapUv:Jt&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(x.sheenRoughnessMap.channel),specularMapUv:st&&f(x.specularMap.channel),specularColorMapUv:bt&&f(x.specularColorMap.channel),specularIntensityMapUv:kt&&f(x.specularIntensityMap.channel),transmissionMapUv:F&&f(x.transmissionMap.channel),thicknessMapUv:tt&&f(x.thicknessMap.channel),alphaMapUv:_t&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(lt||Se),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(yt||_t),fog:!!E,useFog:x.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:$,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:K,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:mt,decodeVideoTexture:yt&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===Ae,decodeVideoTextureEmissive:Dt&&x.emissiveMap.isVideoTexture===!0&&ue.getTransfer(x.emissiveMap.colorSpace)===Ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ye,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)S.push(A),S.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=d[x.type],A;if(S){let C=Ui[S];A=vm.clone(C.uniforms)}else A=x.uniforms;return A}function M(x,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new b1(s,S,x,i),c.push(A),h.set(S,A)),A}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function A1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function R1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Bm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hm(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(d,f,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):e.push(M)}function c(d,f,p,_,m,g){let v=o(d,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||R1),n.length>1&&n.sort(f||Bm),i.length>1&&i.sort(f||Bm)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function C1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Hm,s.set(n,[a])):i>=r.length?(a=new Hm,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function I1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new xt};break;case"SpotLight":e={position:new U,direction:new U,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function P1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var L1=0;function z1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function N1(s){let t=new I1,e=P1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,r=new Ot,a=new Ot;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,w=0,b=0,x=0,S=0,A=0;c.sort(z1);for(let L=0,P=c.length;L<P;L++){let E=c[L],I=E.color,z=E.intensity,k=E.distance,D=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===vs?D=E.shadow.map.texture:D=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=I.r*z,u+=I.g*z,d+=I.b*z;else if(E.isSunLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=D;let J=O.getViewportCount();for(let K=0;K<J;K++)n.sunShadowMatrix[_+K]=O.getMatrix(K),n.sunShadowCascade[_+K]=O._cascadeData[K];_+=J,p++}n.sun[f]=B,f++}else if(E.isDirectionalLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=D,n.directionalShadowMatrix[m]=E.shadow.matrix,w++}n.directional[m]=B,m++}else if(E.isSpotLight){let B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(I).multiplyScalar(z),B.distance=k,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[v]=B;let O=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,O.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[v]=O.matrix,E.castShadow){let V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=D,x++}v++}else if(E.isRectAreaLight){let B=t.get(E);B.color.copy(I).multiplyScalar(z),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[M]=B,M++}else if(E.isPointLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let O=E.shadow,V=e.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=E.shadow.matrix,b++}n.point[g]=B,g++}else if(E.isHemisphereLight){let B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(z),B.groundColor.copy(E.groundColor).multiplyScalar(z),n.hemi[y]=B,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=S,n.version=L1++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Gm(s){let t=new N1(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Gm(s),t.set(i,[o])):r>=a.length?(o=new Gm(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],O1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Vm=new Ot,wo=new U,ud=new U;function B1(s,t,e){let n=new gs,i=new ut,r=new ut,a=new le,o=new Vr,l=new jl,c={},h=e.maxTextureSize,u={[zi]:vn,[vn]:zi,[ye]:ye},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:k1,fragmentShader:U1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new $t;p.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new zt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let g=this.type;this.render=function(b,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===zp&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let A=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Xs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let E=g!==this.type;E&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=b.length;I<z;I++){let k=b[I],D=k.shadow;if(D===void 0){Vt("WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let B=D.getFrameExtents();i.multiply(B),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/B.x),i.x=r.x*B.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/B.y),i.y=r.y*B.y,D.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=O,D.map===null||E===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===qr){if(k.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new cn(i.x,i.y,{format:vs,type:Qe,minFilter:Te,magFilter:Te,generateMipmaps:!1}),D.map.texture.name=k.name+".shadowMap",D.map.depthTexture=new Zi(i.x,i.y,hn),D.map.depthTexture.name=k.name+".shadowMapDepth",D.map.depthTexture.format=Ri,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe}else k.isPointLight?(D.map=new To(i.x),D.map.depthTexture=new Wa(i.x,mi)):(D.map=new cn(i.x,i.y),D.map.depthTexture=new Zi(i.x,i.y,mi)),D.map.depthTexture.name=k.name+".shadowMap",D.map.depthTexture.format=Ri,this.type===Ws?(D.map.depthTexture.compareFunction=O?Ju:Zu,D.map.depthTexture.minFilter=Te,D.map.depthTexture.magFilter=Te):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==i.x||D.map.height!==i.y)&&D.map.setSize(i.x,i.y);let V=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();k.isPointLight!==!0&&D.updateMatrices(k,S);let J=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let K=0;K<V;K++){let it=D.getCamera(K);if(k.isPointLight){let W=D.camera,Q=D.matrix,ot=k.distance||W.far;ot!==W.far&&(W.far=ot,W.updateProjectionMatrix()),wo.setFromMatrixPosition(k.matrixWorld),W.position.copy(wo),ud.copy(W.position),ud.add(F1[K]),W.up.copy(O1[K]),W.lookAt(ud),W.updateMatrixWorld(),Q.makeTranslation(-wo.x,-wo.y,-wo.z),Vm.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Vm,W.coordinateSystem,W.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,K),s.clear();else{K===0&&(s.setRenderTarget(D.map),s.clear());let W=D.getViewport(K);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),P.viewport(a)}n=D.getFrustum(K),y(x,S,it,k,J,this.type)}D.isPointLightShadow!==!0&&this.type===qr&&v(D,S),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(A,C,L)};function v(b,x){let S=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new cn(i.x,i.y,{format:vs,type:Qe}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,S,f,_,null)}function M(b,x,S,A){let C=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=C.uuid,E=x.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let z=I[E];z===void 0&&(z=C.clone(),I[E]=z,x.addEventListener("dispose",w)),C=z}if(C.visible=x.visible,C.wireframe=x.wireframe,A===qr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=s.properties.get(C);P.light=S}return C}function y(b,x,S,A,C,L){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===qr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let I=t.update(b),z=b.material;if(Array.isArray(z)){let k=I.groups;for(let D=0,B=k.length;D<B;D++){let O=k[D],V=z[O.materialIndex];if(V&&V.visible){let J=M(b,V,A,L);b.onBeforeShadow(s,b,x,S,I,J,O),s.renderBufferDirect(S,null,I,J,b,O),b.onAfterShadow(s,b,x,S,I,J,O)}}}else if(z.visible){let k=M(b,z,A,L);b.onBeforeShadow(s,b,x,S,I,k,null),s.renderBufferDirect(S,null,I,k,b,null),b.onAfterShadow(s,b,x,S,I,k,null)}}let E=b.children;for(let I=0,z=E.length;I<z;I++)y(E[I],x,S,A,C,L)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let A=c[S],C=b.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function H1(s,t){function e(){let F=!1,tt=new le,pt=null,_t=new le(0,0,0,0);return{setMask:function(At){pt!==At&&!F&&(s.colorMask(At,At,At,At),pt=At)},setLocked:function(At){F=At},setClear:function(At,Rt,Kt,mt,ae){ae===!0&&(At*=mt,Rt*=mt,Kt*=mt),tt.set(At,Rt,Kt,mt),_t.equals(tt)===!1&&(s.clearColor(At,Rt,Kt,mt),_t.copy(tt))},reset:function(){F=!1,pt=null,_t.set(-1,0,0,0)}}}function n(){let F=!1,tt=!1,pt=null,_t=null,At=null;return{setReversed:function(Rt){if(tt!==Rt){let Kt=t.get("EXT_clip_control");Rt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),tt=Rt;let mt=At;At=null,this.setClear(mt)}},getReversed:function(){return tt},setTest:function(Rt){Rt?$(s.DEPTH_TEST):ct(s.DEPTH_TEST)},setMask:function(Rt){pt!==Rt&&!F&&(s.depthMask(Rt),pt=Rt)},setFunc:function(Rt){if(tt&&(Rt=fm[Rt]),_t!==Rt){switch(Rt){case Rl:s.depthFunc(s.NEVER);break;case Cl:s.depthFunc(s.ALWAYS);break;case Il:s.depthFunc(s.LESS);break;case wr:s.depthFunc(s.LEQUAL);break;case Pl:s.depthFunc(s.EQUAL);break;case Ll:s.depthFunc(s.GEQUAL);break;case zl:s.depthFunc(s.GREATER);break;case Nl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=Rt}},setLocked:function(Rt){F=Rt},setClear:function(Rt){At!==Rt&&(At=Rt,tt&&(Rt=1-Rt),s.clearDepth(Rt))},reset:function(){F=!1,pt=null,_t=null,At=null,tt=!1}}}function i(){let F=!1,tt=null,pt=null,_t=null,At=null,Rt=null,Kt=null,mt=null,ae=null;return{setTest:function(Gt){F||(Gt?$(s.STENCIL_TEST):ct(s.STENCIL_TEST))},setMask:function(Gt){tt!==Gt&&!F&&(s.stencilMask(Gt),tt=Gt)},setFunc:function(Gt,Ct,ce){(pt!==Gt||_t!==Ct||At!==ce)&&(s.stencilFunc(Gt,Ct,ce),pt=Gt,_t=Ct,At=ce)},setOp:function(Gt,Ct,ce){(Rt!==Gt||Kt!==Ct||mt!==ce)&&(s.stencilOp(Gt,Ct,ce),Rt=Gt,Kt=Ct,mt=ce)},setLocked:function(Gt){F=Gt},setClear:function(Gt){ae!==Gt&&(s.clearStencil(Gt),ae=Gt)},reset:function(){F=!1,tt=null,pt=null,_t=null,At=null,Rt=null,Kt=null,mt=null,ae=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,w=null,b=null,x=null,S=new xt(0,0,0),A=0,C=!1,L=null,P=null,E=null,I=null,z=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=B>=2);let V=null,J={},K=s.getParameter(s.SCISSOR_BOX),it=s.getParameter(s.VIEWPORT),W=new le().fromArray(K),Q=new le().fromArray(it);function ot(F,tt,pt,_t){let At=new Uint8Array(4),Rt=s.createTexture();s.bindTexture(F,Rt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<pt;Kt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(tt+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return Rt}let et={};et[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),et[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),et[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(s.DEPTH_TEST),a.setFunc(wr),lt(!1),Xt(Pu),$(s.CULL_FACE),rt(Xs);function $(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function ct(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function vt(F,tt){return F===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===tt&&d[s.READ_FRAMEBUFFER]===tt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,tt),d[s.DRAW_FRAMEBUFFER]=tt,d[s.READ_FRAMEBUFFER]=tt,!0):d[F]===tt?!1:(s.bindFramebuffer(F,tt),d[F]=tt,!0)}function yt(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),d[F]||null}function It(F,tt){let pt=p,_t=!1;if(F){pt=f.get(tt),pt===void 0&&(pt=[],f.set(tt,pt));let At=F.textures;if(pt.length!==At.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let Rt=0,Kt=At.length;Rt<Kt;Rt++)pt[Rt]=s.COLOR_ATTACHMENT0+Rt;pt.length=At.length,_t=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,_t=!0);_t&&s.drawBuffers(pt)}function Nt(F){return _!==F?(s.useProgram(F),_=F,!0):!1}let X={[qs]:s.FUNC_ADD,[Dp]:s.FUNC_SUBTRACT,[kp]:s.FUNC_REVERSE_SUBTRACT};X[Up]=s.MIN,X[Fp]=s.MAX;let ht={[Op]:s.ZERO,[Bp]:s.ONE,[Hp]:s.SRC_COLOR,[Du]:s.SRC_ALPHA,[Yp]:s.SRC_ALPHA_SATURATE,[Xp]:s.DST_COLOR,[Vp]:s.DST_ALPHA,[Gp]:s.ONE_MINUS_SRC_COLOR,[ku]:s.ONE_MINUS_SRC_ALPHA,[qp]:s.ONE_MINUS_DST_COLOR,[Wp]:s.ONE_MINUS_DST_ALPHA,[jp]:s.CONSTANT_COLOR,[Kp]:s.ONE_MINUS_CONSTANT_COLOR,[$p]:s.CONSTANT_ALPHA,[Zp]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(F,tt,pt,_t,At,Rt,Kt,mt,ae,Gt){if(F===Xs){m===!0&&(ct(s.BLEND),m=!1);return}if(m===!1&&($(s.BLEND),m=!0),F!==Np){if(F!==g||Gt!==C){if((v!==qs||w!==qs)&&(s.blendEquation(s.FUNC_ADD),v=qs,w=qs),Gt)switch(F){case Yr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lu:s.blendFunc(s.ONE,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Yt("WebGLState: Invalid blending: ",F);break}else switch(F){case Yr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zu:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",F);break}M=null,y=null,b=null,x=null,S.set(0,0,0),A=0,g=F,C=Gt}return}At=At||tt,Rt=Rt||pt,Kt=Kt||_t,(tt!==v||At!==w)&&(s.blendEquationSeparate(X[tt],X[At]),v=tt,w=At),(pt!==M||_t!==y||Rt!==b||Kt!==x)&&(s.blendFuncSeparate(ht[pt],ht[_t],ht[Rt],ht[Kt]),M=pt,y=_t,b=Rt,x=Kt),(mt.equals(S)===!1||ae!==A)&&(s.blendColor(mt.r,mt.g,mt.b,ae),S.copy(mt),A=ae),g=F,C=!1}function dt(F,tt){F.side===ye?ct(s.CULL_FACE):$(s.CULL_FACE);let pt=F.side===vn;tt&&(pt=!pt),lt(pt),F.blending===Yr&&F.transparent===!1?rt(Xs):rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let _t=F.stencilWrite;o.setTest(_t),_t&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(F){L!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),L=F)}function Xt(F){F!==Pp?($(s.CULL_FACE),F!==P&&(F===Pu?s.cullFace(s.BACK):F===Lp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ct(s.CULL_FACE),P=F}function Dt(F){F!==E&&(D&&s.lineWidth(F),E=F)}function ee(F,tt,pt){F?($(s.POLYGON_OFFSET_FILL),(I!==tt||z!==pt)&&(I=tt,z=pt,a.getReversed()&&(tt=-tt,pt=-pt),s.polygonOffset(tt,pt))):ct(s.POLYGON_OFFSET_FILL)}function re(F){F?$(s.SCISSOR_TEST):ct(s.SCISSOR_TEST)}function Se(F){F===void 0&&(F=s.TEXTURE0+k-1),V!==F&&(s.activeTexture(F),V=F)}function G(F,tt,pt){pt===void 0&&(V===null?pt=s.TEXTURE0+k-1:pt=V);let _t=J[pt];_t===void 0&&(_t={type:void 0,texture:void 0},J[pt]=_t),(_t.type!==F||_t.texture!==tt)&&(V!==pt&&(s.activeTexture(pt),V=pt),s.bindTexture(F,tt||et[F]),_t.type=F,_t.texture=tt)}function en(){let F=J[V];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function fe(){try{s.compressedTexImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Le(){try{s.compressedTexImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Mt(){try{s.texSubImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Ke(){try{s.texSubImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function jt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function Jt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function N(){try{s.texStorage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function T(){try{s.texStorage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function q(){try{s.texImage2D(...arguments)}catch(F){Yt("WebGLState:",F)}}function ft(){try{s.texImage3D(...arguments)}catch(F){Yt("WebGLState:",F)}}function at(F){return u[F]!==void 0?u[F]:s.getParameter(F)}function St(F,tt){u[F]!==tt&&(s.pixelStorei(F,tt),u[F]=tt)}function wt(F){W.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),W.copy(F))}function nt(F){Q.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function st(F,tt){let pt=c.get(tt);pt===void 0&&(pt=new WeakMap,c.set(tt,pt));let _t=pt.get(F);_t===void 0&&(_t=s.getUniformBlockIndex(tt,F.name),s.uniformBlockBinding(tt,_t,_t),pt.set(F,_t))}function bt(F,tt,pt){let At=c.get(tt).get(F);l[At]!==pt&&(s.bindBufferBase(s.UNIFORM_BUFFER,At,pt),l[At]=pt)}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,J={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,w=null,b=null,x=null,S=new xt(0,0,0),A=0,C=!1,L=null,P=null,E=null,I=null,z=null,W.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:ct,bindFramebuffer:vt,getBoundFramebuffer:yt,drawBuffers:It,useProgram:Nt,setBlending:rt,setMaterial:dt,setFlipSided:lt,setCullFace:Xt,setLineWidth:Dt,setPolygonOffset:ee,setScissorTest:re,activeTexture:Se,bindTexture:G,unbindTexture:en,compressedTexImage2D:fe,compressedTexImage3D:Le,texImage2D:q,texImage3D:ft,pixelStorei:St,getParameter:at,updateUBOMapping:st,uniformBlockBinding:bt,texStorage2D:N,texStorage3D:T,texSubImage2D:Mt,texSubImage3D:Ke,compressedTexSubImage2D:jt,compressedTexSubImage3D:Jt,scissor:wt,viewport:nt,reset:kt}}function G1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,T){return m?new OffscreenCanvas(N,T):Ar("canvas")}function v(N,T,q){let ft=1,at=Jt(N);if((at.width>q||at.height>q)&&(ft=q/Math.max(at.width,at.height)),ft<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let St=Math.floor(ft*at.width),wt=Math.floor(ft*at.height);d===void 0&&(d=g(St,wt));let nt=T?g(St,wt):d;return nt.width=St,nt.height=wt,nt.getContext("2d").drawImage(N,0,0,St,wt),Vt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+St+"x"+wt+")."),nt}else return"data"in N&&Vt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),N;return N}function M(N){return N.type===hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){s.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(N,T,q,ft,at,St=!1){if(N!==null){if(s[N]!==void 0)return s[N];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let wt;ft&&(wt=t.get("EXT_texture_norm16"),wt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===s.RED&&(q===s.FLOAT&&(nt=s.R32F),q===s.HALF_FLOAT&&(nt=s.R16F),q===s.UNSIGNED_BYTE&&(nt=s.R8),q===s.UNSIGNED_SHORT&&wt&&(nt=wt.R16_EXT),q===s.SHORT&&wt&&(nt=wt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(nt=s.R8UI),q===s.UNSIGNED_SHORT&&(nt=s.R16UI),q===s.UNSIGNED_INT&&(nt=s.R32UI),q===s.BYTE&&(nt=s.R8I),q===s.SHORT&&(nt=s.R16I),q===s.INT&&(nt=s.R32I)),T===s.RG&&(q===s.FLOAT&&(nt=s.RG32F),q===s.HALF_FLOAT&&(nt=s.RG16F),q===s.UNSIGNED_BYTE&&(nt=s.RG8),q===s.UNSIGNED_SHORT&&wt&&(nt=wt.RG16_EXT),q===s.SHORT&&wt&&(nt=wt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(nt=s.RG8UI),q===s.UNSIGNED_SHORT&&(nt=s.RG16UI),q===s.UNSIGNED_INT&&(nt=s.RG32UI),q===s.BYTE&&(nt=s.RG8I),q===s.SHORT&&(nt=s.RG16I),q===s.INT&&(nt=s.RG32I)),T===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),q===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),q===s.UNSIGNED_INT&&(nt=s.RGB32UI),q===s.BYTE&&(nt=s.RGB8I),q===s.SHORT&&(nt=s.RGB16I),q===s.INT&&(nt=s.RGB32I)),T===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),q===s.UNSIGNED_INT&&(nt=s.RGBA32UI),q===s.BYTE&&(nt=s.RGBA8I),q===s.SHORT&&(nt=s.RGBA16I),q===s.INT&&(nt=s.RGBA32I)),T===s.RGB&&(q===s.UNSIGNED_SHORT&&wt&&(nt=wt.RGB16_EXT),q===s.SHORT&&wt&&(nt=wt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),T===s.RGBA){let st=St?za:ue.getTransfer(at);q===s.FLOAT&&(nt=s.RGBA32F),q===s.HALF_FLOAT&&(nt=s.RGBA16F),q===s.UNSIGNED_BYTE&&(nt=st===Ae?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&wt&&(nt=wt.RGBA16_EXT),q===s.SHORT&&wt&&(nt=wt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(N,T){let q;return N?T===null||T===mi||T===js?q=s.DEPTH24_STENCIL8:T===hn?q=s.DEPTH32F_STENCIL8:T===Kr&&(q=s.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mi||T===js?q=s.DEPTH_COMPONENT24:T===hn?q=s.DEPTH_COMPONENT32F:T===Kr&&(q=s.DEPTH_COMPONENT16),q}function S(N,T){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Fe&&N.minFilter!==Te?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function A(N){let T=new WeakRef(N);n.get(N).__ref=T,p.add(T),_.register(N,T,T)}function C(N){let T=n.get(N).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function L(N){E(N.target)}function P(N){I(N.target)}function E(N){N.removeEventListener("dispose",L),C(N),k(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function I(N){N.removeEventListener("dispose",P),C(N),B(N)}function z(){for(let N of p){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):E(T))}p.clear(),u.clear()}function k(N){let T=n.get(N);if(T.__webglInit===void 0)return;let q=N.source,ft=f.get(q);if(ft){let at=ft[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&D(N),Object.keys(ft).length===0&&f.delete(q)}n.remove(N)}function D(N){let T=n.get(N);s.deleteTexture(T.__webglTexture);let q=N.source,ft=f.get(q);delete ft[T.__cacheKey],a.memory.textures--}function B(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=N.depthTexture;if(q&&q.renderTarget===N&&E(q),N.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let St=0;St<T.__webglFramebuffer[at].length;St++)s.deleteFramebuffer(T.__webglFramebuffer[at][St]);else s.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)s.deleteFramebuffer(T.__webglFramebuffer[at]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ft=N.textures;for(let at=0,St=ft.length;at<St;at++){let wt=n.get(ft[at]);wt.__webglTexture&&(s.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(ft[at])}n.remove(N)}let O=0;function V(){O=0}function J(){return O}function K(N){O=N}function it(){let N=O;return N>=i.maxTextures&&Vt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,N}function W(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function Q(N,T){let q=n.get(N);if(N.isVideoTexture&&Ke(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let ft=N.image;if(ft===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(q,N,T);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+T)}function ot(N,T){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){rt(q,N,T);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+T)}function et(N,T){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){rt(q,N,T);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+T)}function $(N,T){let q=n.get(N);if(N.version>0&&q.__version!==N.version){dt(q,N,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+T)}let ct={[kn]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[Er]:s.MIRRORED_REPEAT},vt={[Fe]:s.NEAREST,[jr]:s.NEAREST_MIPMAP_NEAREST,[po]:s.NEAREST_MIPMAP_LINEAR,[Te]:s.LINEAR,[sc]:s.LINEAR_MIPMAP_NEAREST,[Yn]:s.LINEAR_MIPMAP_LINEAR},yt={[rm]:s.NEVER,[Qu]:s.ALWAYS,[am]:s.LESS,[Zu]:s.LEQUAL,[om]:s.EQUAL,[Ju]:s.GEQUAL,[lm]:s.GREATER,[cm]:s.NOTEQUAL};function It(N,T){let q=T.magFilter,ft=T.minFilter;if(T.type===hn&&T.format!==Ri&&T.format!==Di&&t.has("OES_texture_float_linear")===!1&&((q!==Fe||ft!==Fe&&ft!==jr)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Fe,ft=ft!==Fe&&ft!==Te&&T.mipmaps.length>0?jr:Fe),s.texParameteri(N,s.TEXTURE_WRAP_S,ct[T.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,ct[T.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,ct[T.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,vt[q]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,vt[ft]),T.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,yt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fe||T.minFilter!==po&&T.minFilter!==Yn||T.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Nt(N,T){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",L),A(T));let ft=T.source,at=f.get(ft);at===void 0&&(at={},f.set(ft,at));let St=W(T);if(St!==N.__cacheKey){at[St]===void 0&&(at[St]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),at[St].usedTimes++;let wt=at[N.__cacheKey];wt!==void 0&&(at[N.__cacheKey].usedTimes--,wt.usedTimes===0&&D(T)),N.__cacheKey=St,N.__webglTexture=at[St].texture}return q}function X(N,T,q){return Math.floor(Math.floor(N/q)/T)}function ht(N,T,q,ft){let St=N.updateRanges;if(St.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,q,ft,T.data);else{St.sort((kt,F)=>kt.start-F.start);let wt=0;for(let kt=1;kt<St.length;kt++){let F=St[wt],tt=St[kt],pt=F.start+F.count,_t=X(tt.start,T.width,4),At=X(F.start,T.width,4);tt.start<=pt+1&&_t===At&&X(tt.start+tt.count-1,T.width,4)===_t?F.count=Math.max(F.count,tt.start+tt.count-F.start):(++wt,St[wt]=tt)}St.length=wt+1;let nt=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),bt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let kt=0,F=St.length;kt<F;kt++){let tt=St[kt],pt=Math.floor(tt.start/4),_t=Math.ceil(tt.count/4),At=pt%T.width,Rt=Math.floor(pt/T.width),Kt=_t,mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,At),e.pixelStorei(s.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(s.TEXTURE_2D,0,At,Rt,Kt,mt,q,ft,T.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt)}}function rt(N,T,q){let ft=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ft=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ft=s.TEXTURE_3D);let at=Nt(N,T),St=T.source;e.bindTexture(ft,N.__webglTexture,s.TEXTURE0+q);let wt=n.get(St);if(St.version!==wt.__version||at===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let mt=ue.getPrimaries(ue.workingColorSpace),ae=T.colorSpace===rs?null:ue.getPrimaries(T.colorSpace),Gt=T.colorSpace===rs||mt===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let st=v(T.image,!1,i.maxTextureSize);st=jt(T,st);let bt=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),F=b(T.internalFormat,bt,kt,T.normalized,T.colorSpace,T.isVideoTexture);It(ft,T);let tt,pt=T.mipmaps,_t=T.isVideoTexture!==!0,At=wt.__version===void 0||at===!0,Rt=St.dataReady,Kt=S(T,st);if(T.isDepthTexture)F=x(T.format===Di,T.type),At&&(_t?e.texStorage2D(s.TEXTURE_2D,1,F,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,F,st.width,st.height,0,bt,kt,null));else if(T.isDataTexture)if(pt.length>0){_t&&At&&e.texStorage2D(s.TEXTURE_2D,Kt,F,pt[0].width,pt[0].height);for(let mt=0,ae=pt.length;mt<ae;mt++)tt=pt[mt],_t?Rt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,tt.width,tt.height,bt,kt,tt.data):e.texImage2D(s.TEXTURE_2D,mt,F,tt.width,tt.height,0,bt,kt,tt.data);T.generateMipmaps=!1}else _t?(At&&e.texStorage2D(s.TEXTURE_2D,Kt,F,st.width,st.height),Rt&&ht(T,st,bt,kt)):e.texImage2D(s.TEXTURE_2D,0,F,st.width,st.height,0,bt,kt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,F,pt[0].width,pt[0].height,st.depth);for(let mt=0,ae=pt.length;mt<ae;mt++)if(tt=pt[mt],T.format!==ni)if(bt!==null)if(_t){if(Rt)if(T.layerUpdates.size>0){let Gt=cd(tt.width,tt.height,T.format,T.type);for(let Ct of T.layerUpdates){let ce=tt.data.subarray(Ct*Gt/tt.data.BYTES_PER_ELEMENT,(Ct+1)*Gt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,Ct,tt.width,tt.height,1,bt,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,tt.width,tt.height,st.depth,bt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,F,tt.width,tt.height,st.depth,0,tt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,tt.width,tt.height,st.depth,bt,kt,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,F,tt.width,tt.height,st.depth,0,bt,kt,tt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_t&&At&&e.texStorage2D(s.TEXTURE_2D,Kt,F,pt[0].width,pt[0].height);for(let mt=0,ae=pt.length;mt<ae;mt++)tt=pt[mt],T.format!==ni?bt!==null?_t?Rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,tt.width,tt.height,bt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,F,tt.width,tt.height,0,tt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Rt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,tt.width,tt.height,bt,kt,tt.data):e.texImage2D(s.TEXTURE_2D,mt,F,tt.width,tt.height,0,bt,kt,tt.data)}else if(T.isDataArrayTexture)if(_t){if(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,F,st.width,st.height,st.depth),Rt)if(T.layerUpdates.size>0){let mt=cd(st.width,st.height,T.format,T.type);for(let ae of T.layerUpdates){let Gt=st.data.subarray(ae*mt/st.data.BYTES_PER_ELEMENT,(ae+1)*mt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ae,st.width,st.height,1,bt,kt,Gt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,bt,kt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,F,st.width,st.height,st.depth,0,bt,kt,st.data);else if(T.isData3DTexture)_t?(At&&e.texStorage3D(s.TEXTURE_3D,Kt,F,st.width,st.height,st.depth),Rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,bt,kt,st.data)):e.texImage3D(s.TEXTURE_3D,0,F,st.width,st.height,st.depth,0,bt,kt,st.data);else if(T.isFramebufferTexture){if(At)if(_t)e.texStorage2D(s.TEXTURE_2D,Kt,F,st.width,st.height);else{let mt=st.width,ae=st.height;for(let Gt=0;Gt<Kt;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,F,mt,ae,0,bt,kt,null),mt>>=1,ae>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let mt=s.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==mt){mt.appendChild(st),u.add(T),mt.onpaint=ce=>{let nn=ce.changedElements;for(let ai of u)nn.includes(ai.image)&&(ai.needsUpdate=!0)},mt.requestPaint();return}let ae;try{ae=mt.getElementImageDefaultSize(st)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;mt.requestPaint();return}let Gt=Math.ceil(ae.width),Ct=Math.ceil(ae.height);if(Gt===0||Ct===0)return;(At||N.__width!==Gt||N.__height!==Ct)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Gt,Ct,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Gt,N.__height=Ct),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,st,{width:Gt,height:Ct}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(_t&&At){let mt=Jt(pt[0]);e.texStorage2D(s.TEXTURE_2D,Kt,F,mt.width,mt.height)}for(let mt=0,ae=pt.length;mt<ae;mt++)tt=pt[mt],_t?Rt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,bt,kt,tt):e.texImage2D(s.TEXTURE_2D,mt,F,bt,kt,tt);T.generateMipmaps=!1}else if(_t){if(At){let mt=Jt(st);e.texStorage2D(s.TEXTURE_2D,Kt,F,mt.width,mt.height)}Rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,kt,st)}else e.texImage2D(s.TEXTURE_2D,0,F,bt,kt,st);M(T)&&T.mipmapsAutoUpdate===!0&&y(ft),wt.__version=St.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function dt(N,T,q){if(T.image.length!==6)return;let ft=Nt(N,T),at=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+q);let St=n.get(at);if(at.version!==St.__version||ft===!0){e.activeTexture(s.TEXTURE0+q);let wt=ue.getPrimaries(ue.workingColorSpace),nt=T.colorSpace===rs?null:ue.getPrimaries(T.colorSpace),st=T.colorSpace===rs||wt===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let bt=T.isCompressedTexture||T.image[0].isCompressedTexture,kt=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Ct=0;Ct<6;Ct++)!bt&&!kt?F[Ct]=v(T.image[Ct],!0,i.maxCubemapSize):F[Ct]=kt?T.image[Ct].image:T.image[Ct],F[Ct]=jt(T,F[Ct]);let tt=F[0],pt=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),At=b(T.internalFormat,pt,_t,T.normalized,T.colorSpace),Rt=T.isVideoTexture!==!0,Kt=St.__version===void 0||ft===!0,mt=at.dataReady,ae=S(T,tt);It(s.TEXTURE_CUBE_MAP,T);let Gt;if(T.isDepthTexture){if(At=x(T.format===Di,T.type),Kt)if(Rt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,At,tt.width,tt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,tt.width,tt.height,0,pt,_t,null)}else if(bt){Rt&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ae,At,tt.width,tt.height);for(let Ct=0;Ct<6;Ct++){Gt=F[Ct].mipmaps;for(let ce=0;ce<Gt.length;ce++){let nn=Gt[ce];T.format!==ni?pt!==null?Rt?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce,0,0,nn.width,nn.height,pt,nn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce,At,nn.width,nn.height,0,nn.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce,0,0,nn.width,nn.height,pt,_t,nn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce,At,nn.width,nn.height,0,pt,_t,nn.data)}}}else{if(Gt=T.mipmaps,Rt&&Kt){Gt.length>0&&ae++;let Ct=Jt(F[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ae,At,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(kt){Rt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,F[Ct].width,F[Ct].height,pt,_t,F[Ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,F[Ct].width,F[Ct].height,0,pt,_t,F[Ct].data);for(let ce=0;ce<Gt.length;ce++){let ai=Gt[ce].image[Ct].image;Rt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce+1,0,0,ai.width,ai.height,pt,_t,ai.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce+1,At,ai.width,ai.height,0,pt,_t,ai.data)}}else{Rt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,pt,_t,F[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,pt,_t,F[Ct]);for(let ce=0;ce<Gt.length;ce++){let nn=Gt[ce];Rt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce+1,0,0,pt,_t,nn.image[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ce+1,At,pt,_t,nn.image[Ct])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),St.__version=at.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function lt(N,T,q,ft,at,St){let wt=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),st=b(q.internalFormat,wt,nt,q.normalized,q.colorSpace),bt=n.get(T),kt=n.get(q);if(kt.__renderTarget=T,!bt.__hasExternalTextures){let F=Math.max(1,T.width>>St),tt=Math.max(1,T.height>>St);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,St,st,F,tt,T.depth,0,wt,nt,null):e.texImage2D(at,St,st,F,tt,0,wt,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),Mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,at,kt.__webglTexture,0,Le(T)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ft,at,kt.__webglTexture,St),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(N,T,q){if(s.bindRenderbuffer(s.RENDERBUFFER,N),T.depthBuffer){let ft=T.depthTexture,at=ft&&ft.isDepthTexture?ft.type:null,St=x(T.stencilBuffer,at),wt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Mt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le(T),St,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le(T),St,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,St,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,N)}else{let ft=T.textures;for(let at=0;at<ft.length;at++){let St=ft[at],wt=r.convert(St.format,St.colorSpace),nt=r.convert(St.type),st=b(St.internalFormat,wt,nt,St.normalized,St.colorSpace);Mt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le(T),st,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le(T),st,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,st,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(N,T,q){let ft=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(T.depthTexture);at.__renderTarget=T;let St=ft?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),ft?$(T.depthTexture,0):Q(T.depthTexture,0);let wt=at.__webglTexture,nt=Le(T),st=ft?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,bt=T.depthTexture.format===Di?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ri)Mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,st,wt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,bt,st,wt,0);else if(T.depthTexture.format===Di)Mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,st,wt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,bt,st,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(N){let T=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let ft=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ft){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ft.removeEventListener("dispose",at)};ft.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=ft}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ft=0;ft<6;ft++)Dt(T.__webglFramebuffer[ft],N,ft);else N.texture.mipmaps.length>0?Dt(T.__webglFramebuffer[0],N,0):Dt(T.__webglFramebuffer,N,0);else if(q){T.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ft]),T.__webglDepthbuffer[ft]===void 0)T.__webglDepthbuffer[ft]=s.createRenderbuffer(),Xt(T.__webglDepthbuffer[ft],N,!1);else{let at=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[ft];s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,St)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Xt(T.__webglDepthbuffer,N,!1);else{let at=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,St),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,St)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function re(N,T,q){let ft=n.get(N);T!==void 0&&lt(ft.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&ee(N)}function Se(N){let T=N.texture,q=n.get(N),ft=n.get(T);N.addEventListener("dispose",P),A(N);let at=N.textures,St=N.isWebGLCubeRenderTarget===!0,wt=at.length>1;if(wt||(ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture()),ft.__version=T.version,a.memory.textures++),St){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let st=0;st<T.mipmaps.length;st++)q.__webglFramebuffer[nt][st]=s.createFramebuffer()}else q.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)q.__webglFramebuffer[nt]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(wt)for(let nt=0,st=at.length;nt<st;nt++){let bt=n.get(at[nt]);bt.__webglTexture===void 0&&(bt.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&Mt(N)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){let st=at[nt];q.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let bt=r.convert(st.format,st.colorSpace),kt=r.convert(st.type),F=b(st.internalFormat,bt,kt,st.normalized,st.colorSpace,N.isXRRenderTarget===!0),tt=Le(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,F,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),Xt(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(St){e.bindTexture(s.TEXTURE_CUBE_MAP,ft.__webglTexture),It(s.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)lt(q.__webglFramebuffer[nt][st],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else lt(q.__webglFramebuffer[nt],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);M(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let nt=0,st=at.length;nt<st;nt++){let bt=at[nt],kt=n.get(bt),F=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(F=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(F,kt.__webglTexture),It(F,bt),lt(q.__webglFramebuffer,N,bt,s.COLOR_ATTACHMENT0+nt,F,0),M(bt)&&y(F)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,ft.__webglTexture),It(nt,T),T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)lt(q.__webglFramebuffer[st],N,T,s.COLOR_ATTACHMENT0,nt,st);else lt(q.__webglFramebuffer,N,T,s.COLOR_ATTACHMENT0,nt,0);M(T)?y(nt):T.mipmaps.length>0&&s.texParameteri(nt,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ee(N)}function G(N){let T=N.textures;for(let q=0,ft=T.length;q<ft;q++){let at=T[q];if(M(at)&&at.mipmapsAutoUpdate===!0){let St=w(N),wt=n.get(at).__webglTexture;e.bindTexture(St,wt),y(St),e.unbindTexture()}}}let en=[];function fe(N){if(N.samples>0){if(Mt(N)===!1){let T=N.textures,q=N.width,ft=N.height,at=s.COLOR_BUFFER_BIT,St=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(N),nt=T.length>1;if(nt)for(let bt=0;bt<T.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let kt=n.get(T[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,kt,0)}s.blitFramebuffer(0,0,q,ft,0,0,q,ft,at,s.NEAREST),l===!0&&(en.length=0,en.push(s.COLOR_ATTACHMENT0+bt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&en.push(St),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,en))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let bt=0;bt<T.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);let kt=n.get(T[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Le(N){return Math.min(i.maxSamples,N.samples)}function Mt(N){let T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(N){let T=a.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function jt(N,T){let q=N.colorSpace,ft=N.format,at=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==yn&&q!==rs&&(ue.getTransfer(q)===Ae?(ft!==ni||at!==On)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",q)),T}function Jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=V,this.getTextureUnits=J,this.setTextureUnits=K,this.setTexture2D=Q,this.setTexture2DArray=ot,this.setTexture3D=et,this.setTextureCube=$,this.rebindTextures=re,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Mt,this.dispose=z}function V1(s,t){function e(n,i=rs){let r,a=ue.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===ac)return s.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wu)return s.BYTE;if(n===Xu)return s.SHORT;if(n===Kr)return s.UNSIGNED_SHORT;if(n===rc)return s.INT;if(n===mi)return s.UNSIGNED_INT;if(n===hn)return s.FLOAT;if(n===Qe)return s.HALF_FLOAT;if(n===ju)return s.ALPHA;if(n===Ku)return s.RGB;if(n===ni)return s.RGBA;if(n===Ri)return s.DEPTH_COMPONENT;if(n===Di)return s.DEPTH_STENCIL;if(n===$r)return s.RED;if(n===lc)return s.RED_INTEGER;if(n===vs)return s.RG;if(n===cc)return s.RG_INTEGER;if(n===hc)return s.RGBA_INTEGER;if(n===mo||n===go||n===xo||n===_o)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===dc||n===fc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc||n===_c||n===yc||n===yo||n===vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===zc||n===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===kc||n===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===vo||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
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

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:W1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends Ci{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new yd,g={},v=e.getContextAttributes(),M=null,y=null,w=[],b=[],x=new ut,S=null,A=null,C=new on;C.viewport=new le;let L=new on;L.viewport=new le;let P=[C,L],E=new nc,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=w[W];return Q===void 0&&(Q=new Ir,w[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=w[W];return Q===void 0&&(Q=new Ir,w[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=w[W];return Q===void 0&&(Q=new Ir,w[W]=Q),Q.getHandSpace()};function k(W){let Q=b.indexOf(W.inputSource);if(Q===-1)return;let ot=w[Q];ot!==void 0&&(ot.update(W.inputSource,W.frame,c||a),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",B);for(let W=0;W<w.length;W++){let Q=b[W];Q!==null&&(b[W]=null,w[W].disconnect(Q))}I=null,z=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(M),f=null,d=null,u=null,i=null,y=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),A!==null){let W=A.camera;W.fov=A.fov,W.zoom=A.zoom,W.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",D),i.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,et=null,$=null;v.depth&&($=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?Di:Ri,et=v.stencil?js:mi);let ct={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ct),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new cn(d.textureWidth,d.textureHeight,{format:ni,type:On,depthTexture:new Zi(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new cn(f.framebufferWidth,f.framebufferHeight,{format:ni,type:On,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),it.setContext(i),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(W){for(let Q=0;Q<W.removed.length;Q++){let ot=W.removed[Q],et=b.indexOf(ot);et>=0&&(b[et]=null,w[et].disconnect(ot))}for(let Q=0;Q<W.added.length;Q++){let ot=W.added[Q],et=b.indexOf(ot);if(et===-1){for(let ct=0;ct<w.length;ct++)if(ct>=b.length){b.push(ot),et=ct;break}else if(b[ct]===null){b[ct]=ot,et=ct;break}if(et===-1)break}let $=w[et];$&&$.connect(ot)}}function O(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let Q=W.near,ot=W.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),E.near=L.near=C.near=Q,E.far=L.far=C.far=ot,(I!==E.near||z!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,z=E.far),E.layers.mask=W.layers.mask|6,C.layers.mask=E.layers.mask&-5,L.layers.mask=E.layers.mask&-3;let et=W.parent,$=E.cameras;O(E,et);for(let ct=0;ct<$.length;ct++)O($[ct],et);E.projectionMatrix.copy(C.projectionMatrix),E.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&W.isPerspectiveCamera&&(A={camera:W,fov:W.fov,zoom:W.zoom}),V(W,E,et)};function V(W,Q,ot){ot===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ns*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(W){return g[W]};let J=null;function K(W,Q){if(h=Q.getViewerPose(c||a),p=Q,h!==null){let ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let et=!1;ot.length!==E.cameras.length&&(E.cameras.length=0,et=!0);for(let yt=0;yt<ot.length;yt++){let It=ot[yt],Nt=null;if(f!==null)Nt=f.getViewport(It);else{let ht=u.getViewSubImage(d,It);Nt=ht.viewport,yt===0&&(t.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(y))}let X=P[yt];X===void 0&&(X=new on,X.layers.enable(yt),X.viewport=new le,P[yt]=X),X.matrix.fromArray(It.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(It.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),yt===0&&(E.matrix.copy(X.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),et===!0&&E.cameras.push(X)}let $=i.enabledFeatures;if($&&$.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let yt=u.getDepthInformation(ot[0]);yt&&yt.isValid&&yt.texture&&m.init(yt,i.renderState)}if($&&$.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let yt=0;yt<ot.length;yt++){let It=ot[yt].camera;if(It){let Nt=g[It];Nt||(Nt=new Xa,g[It]=Nt);let X=u.getCameraImage(It);Nt.sourceTexture=X}}}}for(let ot=0;ot<w.length;ot++){let et=b[ot],$=w[ot];et!==null&&$!==void 0&&$.update(et,Q,c||a)}J&&J(W,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let it=new Wm;it.setAnimationLoop(K),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}},q1=new Ot,tg=new te;tg.set(-1,0,0,0,1,0,0,0,1);function Y1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ad(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function j1(s,t,e,n){let i={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,M){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=s.createBuffer(),y=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],y=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let S=y[b];if(Array.isArray(S))for(let A=0,C=S.length;A<C;A++)h(S[A],b,A,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,y,w){if(d(v,M,y,w)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let A=0;A<x.length;A++){let C=x[A],L=_(C,!0);u(C,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function d(v,M,y,w){let b=v.value,x=M+"_"+y;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],A=!1;for(let C=0;C<b.length;C++)f(b[C],S,C)===!0&&(A=!0);return A}return f(b,w,x)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,w=16;for(let x=0,S=M.length;x<S;x++){let A=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,L=A.length;C<L;C++){let P=A[C],E=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(M[x])||Array.isArray(P.value),z=y;for(let D=0,B=E.length;D<B;D++){let O=E[D],V=_(O,I),J=y%w,K=J%V.boundary,it=J+K;y+=K,it!==0&&w-it<V.storage&&(y+=w-it),D===0&&(z=y),y+=V.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((y-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let b=y%w;return b>0&&(y+=w-b),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var K1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function $1(){return ki===null&&(ki=new Ii(K1,16,16,vs,Qe),ki.name="DFG_LUT",ki.minFilter=Te,ki.magFilter=Te,ki.wrapS=_n,ki.wrapT=_n,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Yc=class{constructor(t={}){let{canvas:e=hm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=On}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([hc,cc,lc]),g=new Set([On,mi,Kr,js,ac,oc]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,P=null,E=null,I=null,z=null;this._outputColorSpace=me;let k=0,D=0,B=null,O=-1,V=null,J=new le,K=new le,it=null,W=new xt(0),Q=0,ot=e.width,et=e.height,$=1,ct=null,vt=null,yt=new le(0,0,ot,et),It=new le(0,0,ot,et),Nt=!1,X=new gs,ht=new Fl,rt=!1,dt=!1,lt=new Ot,Xt=new U,Dt=new le,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Se(){return B===null?$:1}let G=n;function en(R,H){return e.getContext(R,H)}let fe,Le,Mt,Ke,jt,Jt,N,T,q,ft,at,St,wt,nt,st,bt,kt,F,tt,pt,_t,At,Rt;try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),G===null){let H="webgl2";if(G=en(H,R),G===null)throw en(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(R){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Yt("WebGLRenderer: "+R.message),R}function Kt(){fe=new oM(G),fe.init(),_t=new V1(G,fe),Le=new $v(G,fe,t,_t),Mt=new H1(G,fe),Le.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),E=G.createFramebuffer(),I=G.createFramebuffer(),z=G.createFramebuffer(),Ke=new hM(G),jt=new A1,Jt=new G1(G,fe,Mt,jt,Le,_t,Ke),N=new aM(C),T=new c_(G),At=new jv(G,T),q=new lM(G,T,Ke,At),ft=new dM(G,q,T,At,Ke),F=new uM(G,Le,Jt),st=new Zv(jt),at=new T1(C,N,fe,Le,At,st),St=new Y1(C,jt),wt=new C1,nt=new D1(fe),kt=new Yv(C,N,Mt,ft,p,l),bt=new B1(C,ft,Le),Rt=new j1(G,Ke,Le,Mt),tt=new Kv(G,fe,Ke),pt=new cM(G,fe,Ke),Ke.programs=at.programs,C.capabilities=Le,C.extensions=fe,C.properties=jt,C.renderLists=wt,C.shadowMap=bt,C.state=Mt,C.info=Ke}_!==On&&(A=new pM(_,e.width,e.height,o,i,r));let mt=new vd(C,G);this.xr=mt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R===void 0||R===$||($=R,this.setSize(ot,et,!1))},this.getSize=function(R){return R.set(ot,et)},this.setSize=function(R,H,Z=!0){if(mt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=R,et=H,e.width=Math.floor(R*$),e.height=Math.floor(H*$),Z===!0&&(e.style.width=R+"px",e.style.height=H+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(ot*$,et*$).floor()},this.setDrawingBufferSize=function(R,H,Z){ot=R,et=H,$=Z,e.width=Math.floor(R*Z),e.height=Math.floor(H*Z),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(_===On){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,H,Z,Y){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,H,Z,Y),Mt.viewport(J.copy(yt).multiplyScalar(Se()).round())},this.getScissor=function(R){return R.copy(It)},this.setScissor=function(R,H,Z,Y){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,H,Z,Y),Mt.scissor(K.copy(It).multiplyScalar(Se()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(R){Mt.setScissorTest(Nt=R)},this.setOpaqueSort=function(R){ct=R},this.setTransparentSort=function(R){vt=R},this.getClearColor=function(R){return R.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,Z=!0){let Y=0;if(R){let j=!1;if(B!==null){let Et=B.texture.format;j=m.has(Et)}if(j){let Et=B.texture.type,Ut=g.has(Et),Tt=kt.getClearColor(),Lt=kt.getClearAlpha(),qt=Tt.r,Zt=Tt.g,ge=Tt.b;Ut?(v[0]=qt,v[1]=Zt,v[2]=ge,v[3]=Lt,G.clearBufferuiv(G.COLOR,0,v)):(M[0]=qt,M[1]=Zt,M[2]=ge,M[3]=Lt,G.clearBufferiv(G.COLOR,0,M))}else Y|=G.COLOR_BUFFER_BIT}H&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),A!==null&&A.dispose(),kt.dispose(),wt.dispose(),nt.dispose(),Jt.dispose(),jt.dispose(),N.dispose(),ft.dispose(),q.dispose(),At.dispose(),Rt.dispose(),at.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",wf),mt.removeEventListener("sessionend",Ef),bs.stop()};function ae(R){R.preventDefault(),Na("WebGLRenderer: Context Lost."),L=!0}function Gt(){Na("WebGLRenderer: Context Restored."),L=!1;let R=Ke.autoReset,H=bt.enabled,Z=bt.autoUpdate,Y=bt.needsUpdate,j=bt.type;Kt(),Ke.autoReset=R,bt.enabled=H,bt.autoUpdate=Z,bt.needsUpdate=Y,bt.type=j}function Ct(R){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let H=R.target;H.removeEventListener("dispose",ce),nn(H)}function nn(R){ai(R),jt.remove(R)}function ai(R){let H=jt.get(R).programs;H!==void 0&&(H.forEach(function(Z){at.releaseProgram(Z)}),(R.isShaderMaterial||R.isNodeMaterial)&&at.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,Z,Y,j,Et){H===null&&(H=ee);let Ut=j.isMesh&&j.matrixWorld.determinantAffine()<0,Tt=A0(R,H,Z,Y,j);Mt.setMaterial(Y,Ut);let Lt=Z.index,qt=1;if(Y.wireframe===!0){if(Lt=q.getWireframeAttribute(Z),Lt===void 0)return;qt=2}let Zt=Z.drawRange,ge=Z.attributes.position,Bt=Zt.start*qt,pe=(Zt.start+Zt.count)*qt;Et!==null&&(Bt=Math.max(Bt,Et.start*qt),pe=Math.min(pe,(Et.start+Et.count)*qt)),Lt!==null?(Bt=Math.max(Bt,0),pe=Math.min(pe,Lt.count)):ge!=null&&(Bt=Math.max(Bt,0),pe=Math.min(pe,ge.count));let $e=pe-Bt;if($e<0||$e===1/0)return;At.setup(j,Y,Tt,Z,Lt);let Ue,ze=tt;if(Lt!==null&&(Ue=T.get(Lt),ze=pt,ze.setIndex(Ue)),j.isMesh)Y.wireframe===!0?(Mt.setLineWidth(Y.wireframeLinewidth*Se()),ze.setMode(G.LINES)):ze.setMode(G.TRIANGLES);else if(j.isLine){let bn=Y.linewidth;bn===void 0&&(bn=1),Mt.setLineWidth(bn*Se()),j.isLineSegments?ze.setMode(G.LINES):j.isLineLoop?ze.setMode(G.LINE_LOOP):ze.setMode(G.LINE_STRIP)}else j.isPoints?ze.setMode(G.POINTS):j.isSprite&&ze.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))ze.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let bn=j._multiDrawStarts,Ft=j._multiDrawCounts,In=j._multiDrawCount,Ee=Lt?T.get(Lt).bytesPerElement:1,ws=jt.get(Y).currentProgram.getUniforms();for(let wn=0;wn<In;wn++)ws.setValue(G,"_gl_DrawID",wn),ze.render(bn[wn]/Ee,Ft[wn])}else if(j.isInstancedMesh)ze.renderInstances(Bt,$e,j.count);else if(Z.isInstancedBufferGeometry){let bn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ft=Math.min(Z.instanceCount,bn);ze.renderInstances(Bt,$e,Ft)}else ze.render(Bt,$e)};function bf(R,H,Z,Y){P!==null&&R.isNodeMaterial&&P.setObject(Y,R),rt===!0&&st.setState(R,Z,!1),R.transparent===!0&&R.side===ye&&R.forceSinglePass===!1?(R.side=vn,R.needsUpdate=!0,pa(R,H,Y),R.side=zi,R.needsUpdate=!0,pa(R,H,Y),R.side=ye):pa(R,H,Y)}this.compile=function(R,H,Z=null){Z===null&&(Z=R),P!==null&&P.renderStart(R,H,Z),b=nt.get(Z),b.init(H),S.push(b),Z.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),R!==Z&&R.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),dt=this.localClippingEnabled,rt=st.init(this.clippingPlanes,dt),rt===!0&&st.setGlobalState(this.clippingPlanes,H),P!==null&&bt.render(b.state.shadowsArray,Z,H);let Y=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Et=j.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let Tt=Et[Ut];bf(Tt,Z,H,j),Y.add(Tt)}else bf(Et,Z,H,j),Y.add(Et)}),b=S.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(R,H,Z=null){let Y=this.compile(R,H,Z);return new Promise(j=>{function Et(){if(Y.forEach(function(Ut){let Lt=jt.get(Ut).currentProgram;(Lt===void 0||Lt.isReady())&&Y.delete(Ut)}),Y.size===0){j(R);return}setTimeout(Et,10)}fe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Fh=null;function E0(R){Fh&&Fh(R)}function wf(){bs.stop()}function Ef(){bs.start()}let bs=new Wm;bs.setAnimationLoop(E0),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(R){Fh=R,mt.setAnimationLoop(R),R===null?bs.stop():bs.start()},mt.addEventListener("sessionstart",wf),mt.addEventListener("sessionend",Ef),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(R,H);let Z=mt.enabled===!0&&mt.isPresenting===!0,Y=A!==null&&(B===null||Z)&&A.begin(C,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(H),H=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,H,B),b=nt.get(R,S.length),b.init(H),b.state.textureUnits=Jt.getTextureUnits(),S.push(b),lt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ht.setFromArrayCamera(H):X.setFromProjectionMatrix(lt,ti,H.reversedDepth),dt=this.localClippingEnabled,rt=st.init(this.clippingPlanes,dt),w=wt.get(R,x.length),w.init(),x.push(w),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ut=C.xr.getDepthSensingMesh();Ut!==null&&Oh(Ut,H,-1/0,C.sortObjects)}Oh(R,H,0,C.sortObjects),w.finish(),P!==null&&P.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(ct,vt),re=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,re&&kt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),rt===!0&&st.beginShadows();let j=b.state.shadowsArray;if(bt.render(j,R,H),rt===!0&&st.endShadows(),(Y&&A.hasRenderPass())===!1){let Ut=w.opaque,Tt=w.transmissive;if(b.setupLights(),H.isArrayCamera){let Lt=H.cameras;if(Tt.length>0)for(let qt=0,Zt=Lt.length;qt<Zt;qt++){let ge=Lt[qt];Af(Ut,Tt,R,ge)}re&&kt.render(R);for(let qt=0,Zt=Lt.length;qt<Zt;qt++){let ge=Lt[qt];Tf(w,R,ge,ge.viewport)}}else Tt.length>0&&Af(Ut,Tt,R,H),re&&kt.render(R),Tf(w,R,H)}B!==null&&D===0&&(Jt.updateMultisampleRenderTarget(B),Jt.updateRenderTargetMipmap(B)),Y&&A.end(C),R.isScene===!0&&R.onAfterRender(C,R,H),At.resetDefaultState(),O=-1,V=null,S.pop(),S.length>0?(b=S[S.length-1],Jt.setTextureUnits(b.state.textureUnits),rt===!0&&st.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,P!==null&&P.renderEnd()};function Oh(R,H,Z,Y){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Ut=H.isArrayCamera?ht:X;if(!R.frustumCulled||R.intersectsFrustum(Ut)){Y&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lt);let Tt=ft.update(R),Lt=R.material;Lt.visible&&w.push(R,Tt,Lt,Z,Dt.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let Ut=H.isArrayCamera?ht:X;if(!R.frustumCulled||R.intersectsFrustum(Ut)){let Tt=ft.update(R),Lt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Dt.copy(Tt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(lt)),Array.isArray(Lt)){let qt=Tt.groups;for(let Zt=0,ge=qt.length;Zt<ge;Zt++){let Bt=qt[Zt],pe=Lt[Bt.materialIndex];pe&&pe.visible&&w.push(R,Tt,pe,Z,Dt.z,Bt,H)}}else Lt.visible&&w.push(R,Tt,Lt,Z,Dt.z,null,H)}}}let Et=R.children;for(let Ut=0,Tt=Et.length;Ut<Tt;Ut++)Oh(Et[Ut],H,Z,Y)}function Tf(R,H,Z,Y){let{opaque:j,transmissive:Et,transparent:Ut}=R;b.setupLightsView(Z),rt===!0&&st.setGlobalState(C.clippingPlanes,Z),Y&&Mt.viewport(J.copy(Y)),j.length>0&&Vo(j,H,Z),Et.length>0&&Vo(Et,H,Z),Ut.length>0&&Vo(Ut,H,Z),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Af(R,H,Z,Y){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Bt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new cn(1,1,{generateMipmaps:!0,type:Bt?Qe:On,minFilter:Yn,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Et=b.state.transmissionRenderTarget[Y.id],Ut=Y.viewport||J;Et.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);let Tt=C.getRenderTarget(),Lt=C.getActiveCubeFace(),qt=C.getActiveMipmapLevel();C.setRenderTarget(Et),C.getClearColor(W),Q=C.getClearAlpha(),Q<1&&C.setClearColor(16777215,.5),C.clear(),re&&kt.render(Z);let Zt=C.toneMapping;C.toneMapping=Ni;let ge=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),rt===!0&&st.setGlobalState(C.clippingPlanes,Y),Vo(R,Z,Y),Jt.updateMultisampleRenderTarget(Et),Jt.updateRenderTargetMipmap(Et),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let pe=0,$e=H.length;pe<$e;pe++){let Ue=H[pe],{object:ze,geometry:bn,material:Ft,group:In}=Ue;if(Ft.side===ye&&ze.layers.test(Y.layers)){let Ee=Ft.side;Ft.side=vn,Ft.needsUpdate=!0,Rf(ze,Z,Y,bn,Ft,In),Ft.side=Ee,Ft.needsUpdate=!0,Bt=!0}}Bt===!0&&(Jt.updateMultisampleRenderTarget(Et),Jt.updateRenderTargetMipmap(Et))}C.setRenderTarget(Tt,Lt,qt),C.setClearColor(W,Q),ge!==void 0&&(Y.viewport=ge),C.toneMapping=Zt}function Vo(R,H,Z){let Y=H.isScene===!0?H.overrideMaterial:null;for(let j=0,Et=R.length;j<Et;j++){let Ut=R[j],{object:Tt,geometry:Lt,group:qt}=Ut,Zt=Ut.material;Zt.allowOverride===!0&&Y!==null&&(Zt=Y),Tt.layers.test(Z.layers)&&Rf(Tt,H,Z,Lt,Zt,qt)}}function Rf(R,H,Z,Y,j,Et){P!==null&&j.isNodeMaterial&&P.setObject(R,j),R.onBeforeRender(C,H,Z,Y,j,Et),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(C,H,Z,Y,R,Et),j.transparent===!0&&j.side===ye&&j.forceSinglePass===!1?(j.side=vn,j.needsUpdate=!0,C.renderBufferDirect(Z,H,Y,j,R,Et),j.side=zi,j.needsUpdate=!0,C.renderBufferDirect(Z,H,Y,j,R,Et),j.side=ye):C.renderBufferDirect(Z,H,Y,j,R,Et),R.onAfterRender(C,H,Z,Y,j,Et)}function Cf(R){let H=0;for(let Z of R)Z.texture!==null&&H++;return H}function pa(R,H,Z){H.isScene!==!0&&(H=ee);let Y=jt.get(R),j=b.state.lights,Et=b.state.shadowsArray,Ut=j.state.version,Tt=at.getParameters(R,j.state,Et,H,Z,b.state.lightProbeGridArray),Lt=at.getProgramCacheKey(Tt),qt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let Zt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=N.get(R.envMap||Y.environment,Zt),Y.envMapRotation=Y.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",ce),qt=new Map,Y.programs=qt,Y.programVariants=new Map);let ge=qt.get(Lt);if(ge!==void 0){if(Y.currentProgram===ge&&Y.lightsStateVersion===Ut)return Pf(R,Tt),ge}else Tt.uniforms=at.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,Z,Tt),R.onBeforeCompile(Tt,C),ge=at.acquireProgram(Tt,Lt),qt.set(Lt,ge),Y.uniforms=Tt.uniforms;let Bt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=st.uniform),Pf(R,Tt),Y.needsLights=C0(R),Y.lightsStateVersion=Ut,Y.needsLights&&(Bt.ambientLightColor.value=j.state.ambient,Bt.sunLights.value=j.state.sun,Bt.sunLightShadows.value=j.state.sunShadow,Bt.directionalLights.value=j.state.directional,Bt.directionalLightShadows.value=j.state.directionalShadow,Bt.spotLights.value=j.state.spot,Bt.spotLightShadows.value=j.state.spotShadow,Bt.rectAreaLights.value=j.state.rectArea,Bt.ltc_1.value=j.state.rectAreaLTC1,Bt.ltc_2.value=j.state.rectAreaLTC2,Bt.pointLights.value=j.state.point,Bt.pointLightShadows.value=j.state.pointShadow,Bt.hemisphereLights.value=j.state.hemi,Bt.sunShadowMatrix.value=j.state.sunShadowMatrix,Bt.sunShadowCascade.value=j.state.sunShadowCascade,Bt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Bt.spotLightMatrix.value=j.state.spotLightMatrix,Bt.spotLightMap.value=j.state.spotLightMap,Bt.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=Cf(b.state.lightProbeGridArray),Y.currentProgram=ge,Y.uniformsList=null,ge}function T0(R,H,Z,Y,j){let Et=jt.get(R),Ut=Et.currentProgram.id+","+Y+","+j,Tt=Et.programVariants.get(Ut);return Tt===void 0?(Tt=pa(R,H,Z),Et.programVariants.set(Ut,Tt)):(Et.currentProgram=Tt,Et.uniformsList=null,Et.outputColorSpace=Y,Et.toneMapping=j),Tt}function If(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Qr.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Pf(R,H){let Z=jt.get(R);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function A0(R,H,Z,Y,j){H.isScene!==!0&&(H=ee),Jt.resetTextureUnits();let Et=H.fog,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,Tt=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ue.workingColorSpace,Lt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,qt=N.get(Y.envMap||Ut,Lt),Zt=Y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ge=!!Z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!Z.morphAttributes.position,pe=!!Z.morphAttributes.normal,$e=!!Z.morphAttributes.color,Ue=Ni;Y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ue=C.toneMapping);let ze=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,bn=ze!==void 0?ze.length:0,Ft=jt.get(Y),In=b.state.lights;if(rt===!0&&(dt===!0||R!==V)){let He=R===V&&Y.id===O;st.setState(Y,R,He)}let Ee=!1,ws=!1;Y.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==In.state.version||j.isBatchedMesh&&Ft.batching===!1||!j.isBatchedMesh&&Ft.batching===!0||j.isBatchedMesh&&Ft.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ft.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ft.instancing===!1||!j.isInstancedMesh&&Ft.instancing===!0||j.isSkinnedMesh&&Ft.skinning===!1||!j.isSkinnedMesh&&Ft.skinning===!0||j.isInstancedMesh&&Ft.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ft.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ft.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ft.instancingMorph===!1&&j.morphTexture!==null||Ft.envMap!==qt||Y.fog===!0&&Ft.fog!==Et||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==st.numPlanes||Ft.numIntersection!==st.numIntersection)||Ft.vertexAlphas!==Zt||Ft.vertexTangents!==ge||Ft.morphTargets!==Bt||Ft.morphNormals!==pe||Ft.morphColors!==$e||Ft.morphTargetsCount!==bn||Ft.numLightProbeGrids!==Cf(b.state.lightProbeGridArray)?Ee=!0:(Ft.outputColorSpace!==Tt||Ft.toneMapping!==Ue)&&(ws=!0):(Ee=!0,Ft.__version=Y.version);let wn=Ft.currentProgram;(Ee===!0||ws===!0)&&(wn=ws===!0?T0(Y,H,j,Tt,Ue):pa(Y,H,j),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,wn,Ft));let Wo=!1,cs=!1,Es=!1,Me=wn.getUniforms(),pn=Ft.uniforms;if(Mt.useProgram(wn.program)&&(Wo=!0,cs=!0,Es=!0),Y.id!==O&&(O=Y.id,cs=!0),Wo||V!==R){Mt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Me.setValue(G,"projectionMatrix",R.projectionMatrix),Me.setValue(G,"viewMatrix",R.matrixWorldInverse);let an=Me.map.cameraPosition;an!==void 0&&an.setValue(G,Xt.setFromMatrixPosition(R.matrixWorld)),Le.logarithmicDepthBuffer&&Me.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Me.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,cs=!0,Es=!0)}if(Ft.needsLights&&(In.state.sunShadowMap.length>0&&Me.setValue(G,"sunShadowMap",In.state.sunShadowMap,Jt),In.state.directionalShadowMap.length>0&&Me.setValue(G,"directionalShadowMap",In.state.directionalShadowMap,Jt),In.state.spotShadowMap.length>0&&Me.setValue(G,"spotShadowMap",In.state.spotShadowMap,Jt),In.state.pointShadowMap.length>0&&Me.setValue(G,"pointShadowMap",In.state.pointShadowMap,Jt)),j.isSkinnedMesh){Me.setOptional(G,j,"bindMatrix"),Me.setOptional(G,j,"bindMatrixInverse");let He=j.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Me.setValue(G,"boneTexture",He.boneTexture,Jt))}j.isBatchedMesh&&(Me.setOptional(G,j,"batchingTexture"),Me.setValue(G,"batchingTexture",j._matricesTexture,Jt),Me.setOptional(G,j,"batchingIdTexture"),Me.setValue(G,"batchingIdTexture",j._indirectTexture,Jt),Me.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&Me.setValue(G,"batchingColorTexture",j._colorsTexture,Jt));let oi=Z.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&F.update(j,Z,wn),(cs||Ft.receiveShadow!==j.receiveShadow)&&(Ft.receiveShadow=j.receiveShadow,Me.setValue(G,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(pn.envMapIntensity.value=H.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=$1()),cs){if(Me.setValue(G,"toneMappingExposure",C.toneMappingExposure),Ft.needsLights&&R0(pn,Es),Et&&Y.fog===!0&&St.refreshFogUniforms(pn,Et),St.refreshMaterialUniforms(pn,Y,$,et,b.state.transmissionRenderTarget[R.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let He=y,an=0;for(let wi of b.state.lightProbeGridArray)wi.texture!==null&&(He.textures[an]=wi.texture,He.min[an]=wi.boundingBox.min,He.max[an]=wi.boundingBox.max,He.resolution[an]=wi.resolution,He.intensity[an]=wi.intensity,an++);for(let wi in He)He[wi].length=an;pn.probesSH.value=He.textures,pn.probesMin.value=He.min,pn.probesMax.value=He.max,pn.probesResolution.value=He.resolution,pn.probesIntensity.value=He.intensity}Qr.upload(G,If(Ft),pn,Jt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Qr.upload(G,If(Ft),pn,Jt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Me.setValue(G,"center",j.center),Me.setValue(G,"modelViewMatrix",j.modelViewMatrix),Me.setValue(G,"normalMatrix",j.normalMatrix),Me.setValue(G,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let He=Y.uniformsGroups;for(let an=0,wi=He.length;an<wi;an++){let zf=He[an];Rt.update(zf,wn),Rt.bind(zf,wn)}}return wn}function R0(R,H){R.ambientLightColor.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function C0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,H,Z){let Y=jt.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),jt.get(R.texture).__webglTexture=H,jt.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Z,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let Z=jt.get(R);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,Z=0){B=R,k=H,D=Z;let Y=null,j=!1,Et=!1;if(R){let Tt=jt.get(R);if(Tt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(G.FRAMEBUFFER,Tt.__webglFramebuffer),J.copy(R.viewport),K.copy(R.scissor),it=R.scissorTest,Mt.viewport(J),Mt.scissor(K),Mt.setScissorTest(it),O=-1;return}else if(Tt.__webglFramebuffer===void 0)Jt.setupRenderTarget(R);else if(Tt.__hasExternalTextures)Jt.rebindTextures(R,jt.get(R.texture).__webglTexture,jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Zt=R.depthTexture;if(Tt.__boundDepthTexture!==Zt){if(Zt!==null&&jt.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(R)}}let Lt=R.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Et=!0);let qt=jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[H])?Y=qt[H][Z]:Y=qt[H],j=!0):R.samples>0&&Jt.useMultisampledRTT(R)===!1?Y=jt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[Z]:Y=qt,J.copy(R.viewport),K.copy(R.scissor),it=R.scissorTest}else J.copy(yt).multiplyScalar($).round(),K.copy(It).multiplyScalar($).round(),it=Nt;if(Z!==0&&(Y=E),Mt.bindFramebuffer(G.FRAMEBUFFER,Y)&&Mt.drawBuffers(R,Y),Mt.viewport(J),Mt.scissor(K),Mt.setScissorTest(it),j){let Tt=jt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Tt.__webglTexture,Z)}else if(Et){let Tt=H;for(let Lt=0;Lt<R.textures.length;Lt++){let qt=jt.get(R.textures[Lt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Lt,qt.__webglTexture,Z,Tt)}}else if(R!==null&&Z!==0){let Tt=jt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Tt.__webglTexture,Z)}O=-1};function Lf(R){let H=jt.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=Le.textureFormatReadable(R.format),H.__typeReadable=Le.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,Z,Y,j,Et,Ut,Tt=0){if(!(R&&R.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let qt=Mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Lt);try{let Zt=R.textures[Tt],ge=Zt.format,Bt=Zt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Tt);let pe=Lf(Zt);if(pe.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Y&&Z>=0&&Z<=R.height-j&&G.readPixels(H,Z,Y,j,_t.convert(ge),_t.convert(Bt),Et)}finally{Mt.bindFramebuffer(G.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,H,Z,Y,j,Et,Ut,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(H>=0&&H<=R.width-Y&&Z>=0&&Z<=R.height-j){let qt=Mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,Lt);let Zt=R.textures[Tt],ge=Zt.format,Bt=Zt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Tt);let pe=Lf(Zt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.bufferData(G.PIXEL_PACK_BUFFER,Et.byteLength,G.STREAM_READ),G.readPixels(H,Z,Y,j,_t.convert(ge),_t.convert(Bt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(G.READ_FRAMEBUFFER,qt);let Ue=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await dm(G,Ue,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Et),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer($e),G.deleteSync(Ue),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,Z=0){let Y=Math.pow(2,-Z),j=Math.floor(R.image.width*Y),Et=Math.floor(R.image.height*Y),Ut=H!==null?H.x:0,Tt=H!==null?H.y:0;Jt.setTexture2D(R,0),Mt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Ut,Tt,j,Et),Mt.unbindTexture()},this.copyTextureToTexture=function(R,H,Z=null,Y=null,j=0,Et=0){let Ut,Tt,Lt,qt,Zt,ge,Bt,pe,$e,Ue=R.isCompressedTexture?R.mipmaps[Et]:R.image;if(Z!==null)Ut=Z.max.x-Z.min.x,Tt=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,qt=Z.min.x,Zt=Z.min.y,ge=Z.isBox3?Z.min.z:0;else{let Me=Math.pow(2,-j);Ut=Math.floor(R.width*Me),Tt=Math.floor(R.height*Me),R.isDataArrayTexture?Lt=Ue.depth:R.isData3DTexture?Lt=Math.floor(Ue.depth*Me):Lt=1,qt=0,Zt=0,ge=0}Y!==null?(Bt=Y.x,pe=Y.y,$e=Y.z):(Bt=0,pe=0,$e=0);let ze=_t.convert(H.format),bn=_t.convert(H.type),Ft;H.isData3DTexture?(Jt.setTexture3D(H,0),Ft=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Jt.setTexture2DArray(H,0),Ft=G.TEXTURE_2D_ARRAY):(Jt.setTexture2D(H,0),Ft=G.TEXTURE_2D),Mt.activeTexture(G.TEXTURE0),Mt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),Mt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Mt.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let In=Mt.getParameter(G.UNPACK_ROW_LENGTH),Ee=Mt.getParameter(G.UNPACK_IMAGE_HEIGHT),ws=Mt.getParameter(G.UNPACK_SKIP_PIXELS),wn=Mt.getParameter(G.UNPACK_SKIP_ROWS),Wo=Mt.getParameter(G.UNPACK_SKIP_IMAGES);Mt.pixelStorei(G.UNPACK_ROW_LENGTH,Ue.width),Mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ue.height),Mt.pixelStorei(G.UNPACK_SKIP_PIXELS,qt),Mt.pixelStorei(G.UNPACK_SKIP_ROWS,Zt),Mt.pixelStorei(G.UNPACK_SKIP_IMAGES,ge);let cs=R.isDataArrayTexture||R.isData3DTexture,Es=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let Me=jt.get(R),pn=jt.get(H),oi=jt.get(Me.__renderTarget),He=jt.get(pn.__renderTarget);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,oi.__webglFramebuffer),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let an=0;an<Lt;an++)cs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(R).__webglTexture,j,ge+an),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(H).__webglTexture,Et,$e+an)),G.blitFramebuffer(qt,Zt,qt+Ut,Zt+Tt,Bt,pe,Bt+Ut,pe+Tt,G.DEPTH_BUFFER_BIT,G.NEAREST);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||jt.has(R)){let Me=jt.get(R),pn=jt.get(H);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,I),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,z);for(let oi=0;oi<Lt;oi++)cs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Me.__webglTexture,j,ge+oi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Me.__webglTexture,j),Es?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pn.__webglTexture,Et,$e+oi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pn.__webglTexture,Et),j!==0?G.blitFramebuffer(qt,Zt,qt+Ut,Zt+Tt,Bt,pe,Bt+Ut,pe+Tt,G.COLOR_BUFFER_BIT,G.NEAREST):Es?G.copyTexSubImage3D(Ft,Et,Bt,pe,$e+oi,qt,Zt,Ut,Tt):G.copyTexSubImage2D(Ft,Et,Bt,pe,qt,Zt,Ut,Tt);Mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Es?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Ft,Et,Bt,pe,$e,Ut,Tt,Lt,ze,bn,Ue.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Ft,Et,Bt,pe,$e,Ue.width,Ue.height,Lt,ze,Ue.data):G.texSubImage3D(Ft,Et,Bt,pe,$e,Ut,Tt,Lt,ze,bn,Ue):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Et,Bt,pe,Ut,Tt,ze,bn,Ue.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Et,Bt,pe,Ue.width,Ue.height,ze,Ue.data):G.texSubImage2D(G.TEXTURE_2D,Et,Bt,pe,Ut,Tt,ze,bn,Ue);Mt.pixelStorei(G.UNPACK_ROW_LENGTH,In),Mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ee),Mt.pixelStorei(G.UNPACK_SKIP_PIXELS,ws),Mt.pixelStorei(G.UNPACK_SKIP_ROWS,wn),Mt.pixelStorei(G.UNPACK_SKIP_IMAGES,Wo),Et===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Ft),Mt.unbindTexture()},this.initRenderTarget=function(R){jt.get(R).__webglFramebuffer===void 0&&Jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Jt.setTextureCube(R,0):R.isData3DTexture?Jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Jt.setTexture2DArray(R,0):Jt.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){k=0,D=0,B=null,Mt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var $c=class{constructor(){this.rt=new cn(4,4,{type:Qe,samples:4}),this.k=new pi(-1,1,1,-1,0,1),this.sc=new Ki,this.v=new U,this.sila=0,this.m=new Un({depthTest:!1,depthWrite:!1,uniforms:{t:{value:this.rt.texture},c:{value:new ut(.5,.5)},s:{value:0},asp:{value:1.6},rol:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 c; uniform float s, asp, rol;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec2 d = u-c; float r = length(d*vec2(asp,1.)); vec2 q = (u-vec2(.5,-.05))*vec2(asp*.95,1.05); float reka = smoothstep(.30,.52,length(q)); float w = smoothstep(.16,.95,r)*s*reka;
  vec3 k = vec3(0.); if (w < .002) k = texture2D(t,u).rgb; else { float j = h(gl_FragCoord.xy)-.5; for (int i=0;i<10;i++) { float a = (float(i)+j)/9.-.5; k += min(texture2D(t, u - d*w*a).rgb, vec3(6.)); } k /= 10.; }
  vec2 e = u-.5; k *= 1.-dot(e,e)*(.30+.5*s); float g = dot(k,vec3(.2126,.7152,.0722)); k = mix(vec3(g), k, 1.10); gl_FragColor = vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.sc.add(new zt(new qn(2,2),this.m))}rozmiar(t){let e=t.domElement.width,n=t.domElement.height;this.rt.setSize(e,n),this.m.uniforms.asp.value=e/n}rysuj(t,e,n,i,r,a=0){let o=r&&!i.upadek?Math.min(.3,Math.max(0,(i.v-7)/16)*.26)*(1-.45*a):0;this.sila+=(o-this.sila)*.08;let l=this.v.set(Math.cos(i.th),i.spadek*.8,Math.sin(i.th)).multiplyScalar(60).add(n.position).project(n),c=this.m.uniforms;l.z<1&&c.c.value.set(Math.min(1.1,Math.max(-.1,l.x*.5+.5)),Math.min(.9,Math.max(.2,l.y*.5+.5))),c.s.value=this.sila,t.setRenderTarget(this.rt),t.render(e,n),t.setRenderTarget(null),t.render(this.sc,this.k)}};var Zc=class extends ao{constructor(t){super(t),this.type=Qe}parse(t){let a=function(S,A){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},u=function(S,A,C){A=A||1024;let P=S.pos,E=-1,I=0,z="",k=String.fromCharCode.apply(null,new Uint16Array(S.subarray(P,P+128)));for(;0>(E=k.indexOf(`
`))&&I<A&&P<S.byteLength;)z+=k,I+=k.length,P+=128,k=String.fromCharCode.apply(null,new Uint16Array(S.subarray(P,P+128)));return-1<E?(C!==!1&&(S.pos+=I+E+1),z+k.slice(0,E)):!1},d=function(S){let A=/^#\?(\S+)/,C=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,E=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},z,k;for((S.pos>=S.byteLength||!(z=u(S)))&&a(1,"no header found"),(k=z.match(A))||a(3,"bad initial token"),I.valid|=1,I.programtype=k[1],I.string+=z+`
`;z=u(S),z!==!1;){if(I.string+=z+`
`,z.charAt(0)==="#"){I.comments+=z+`
`;continue}if((k=z.match(C))&&(I.gamma=parseFloat(k[1])),(k=z.match(L))&&(I.exposure=parseFloat(k[1])),(k=z.match(P))&&(I.valid|=2,I.format=k[1]),(k=z.match(E))&&(I.valid|=4,I.height=parseInt(k[1],10),I.width=parseInt(k[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||a(3,"missing format specifier"),I.valid&4||a(3,"missing image size specifier"),I},f=function(S,A,C){let L=A;if(L<8||L>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);L!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");let P=new Uint8Array(4*A*C);P.length||a(4,"unable to allocate buffer space");let E=0,I=0,z=4*L,k=new Uint8Array(4),D=new Uint8Array(z),B=C;for(;B>0&&I<S.byteLength;){I+4>S.byteLength&&a(1),k[0]=S[I++],k[1]=S[I++],k[2]=S[I++],k[3]=S[I++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=L)&&a(3,"bad rgbe scanline format");let O=0,V;for(;O<z&&I<S.byteLength;){V=S[I++];let K=V>128;if(K&&(V-=128),(V===0||O+V>z)&&a(3,"bad scanline data"),K){let it=S[I++];for(let W=0;W<V;W++)D[O++]=it}else D.set(S.subarray(I,I+V),O),O+=V,I+=V}let J=L;for(let K=0;K<J;K++){let it=0;P[E]=D[K+it],it+=L,P[E+1]=D[K+it],it+=L,P[E+2]=D[K+it],it+=L,P[E+3]=D[K+it],E+=4}B--}return P},p=function(S,A,C,L){let P=S[A+3],E=Math.pow(2,P-128)/255;C[L+0]=S[A+0]*E,C[L+1]=S[A+1]*E,C[L+2]=S[A+2]*E,C[L+3]=1},_=function(S,A,C,L){let P=S[A+3],E=Math.pow(2,P-128)/255;C[L+0]=_s.toHalfFloat(Math.min(S[A+0]*E,65504)),C[L+1]=_s.toHalfFloat(Math.min(S[A+1]*E,65504)),C[L+2]=_s.toHalfFloat(Math.min(S[A+2]*E,65504)),C[L+3]=_s.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let g=d(m),v=g.width,M=g.height,y=f(m.subarray(m.pos),v,M),w,b,x;switch(this.type){case hn:x=y.length/4;let S=new Float32Array(x*4);for(let C=0;C<x;C++)p(y,C*4,S,C*4);w=S,b=hn;break;case Qe:x=y.length/4;let A=new Uint16Array(x*4);for(let C=0;C<x;C++)_(y,C*4,A,C*4);w=A,b=Qe;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:M,data:w,header:g.string,gamma:g.gamma,exposure:g.exposure,type:b,colorSpace:yn,minFilter:Te,magFilter:Te,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Pe=(s,t,e)=>Math.min(e,Math.max(t,s)),Jc=class{constructor(t,e,n){this.d=t,this.n=t.length/7,this.meta=e,this.agrafki=n}wez(t,e={}){t=Pe(t,0,this.n-1.001);let n=Math.floor(t),i=t-n,r=this.d,a=n*7,o=a+7,l=c=>r[a+c]+(r[o+c]-r[a+c])*i;return e.x=l(0),e.y=l(1),e.z=l(2),e.th=l(3),e.k=l(4),e.hw=l(5),e.bank=l(6),e.spadek=r[o+1]-r[a+1],e}punkt(t,e,n={}){return this.wez(t,n),n.px=n.x-Math.sin(n.th)*e,n.pz=n.z+Math.cos(n.th)*e,n.py=n.y+n.bank*e,n}rzut(t,e,n,i=14){let r=1e9,a=0,o=this.d,l=Math.max(0,Math.floor(n-i)),c=Math.min(this.n-2,Math.ceil(n+i));for(let _=l;_<=c;_++){let m=(o[_*7]-t)**2+(o[_*7+2]-e)**2;m<r&&(r=m,a=_)}let h=Pe(a,1,this.n-2),u=Math.cos(o[h*7+3]),d=Math.sin(o[h*7+3]),f=t-o[h*7],p=e-o[h*7+2];return{s:h+Pe(f*u+p*d,-1,1),off:-f*d+p*u}}},Kn={goral:{id:"goral",nazwa:"G\xF3ral",opis:"Lekki. Ucieka pod g\xF3r\u0119, w d\xF3\u0142 si\u0119 broni.",waga:68,cda:.3,tuck:.085,tempo:392,moc:515,zapas:34,obroty:12,gora:5,dol:2},zjazdowiec:{id:"zjazdowiec",nazwa:"Zjazdowiec",opis:"Rower aero. Przetrwaj podjazd, odr\xF3b w d\xF3\u0142.",waga:86,cda:.255,tuck:.1,tempo:455,moc:580,zapas:32,obroty:18,gora:2,dol:5},wszechstronny:{id:"wszechstronny",nazwa:"Wszechstronny",opis:"Bez s\u0142abych stron. Liczy si\u0119 chwila ataku.",waga:78,cda:.29,tuck:.095,tempo:432,moc:560,zapas:32,obroty:14.5,gora:3,dol:3}},Md=[.03,.3];function Sd(s,t,e,n,i,r=!1){let a=Math.max(Pe((i+.045)/.045,0,1),.6*Pe((6.6-n)/1.6,0,1)),o=s.tempo*(r?.86:.95+.05*Pe(t/.3,0,1)),l=o*a;if(e<=0)return l*Pe(1-(n-14)/6,0,1);let c=Math.max(l,o*.85);return(r?c:c+(s.moc-c)*e*(.7+.3*Pe(t/.3,0,1)))*Pe(1-(n-s.obroty)/6,0,1)}function bd(s,t,e,n,i){let r=(e-s.tempo)/(s.moc-s.tempo);return Pe(t+i*(r>.02?-r/s.zapas:.0025+.0055*n+.0065*Pe(1-e/s.tempo,0,1)),0,1)}var Z1={szybko:9,wolno:1.4,prog:.35,powrot:3.2,kontra:12,w0:14},wd=s=>Pe(1.12+s*.045,1.2,1.75),Ao=class{constructor(t,e=null){this.dr=t,this.p={},this.typ=(typeof e=="string"?Kn[e]:e)||null,this.reset(4)}reset(t,e=1.4){let n=this.dr.punkt(t,e,this.p);Object.assign(this,{x:n.px,y:n.py,z:n.pz,th:n.th,s:t,off:e,v:2,fi:0,dfi:0,przod:0,tyl:0,tuck:0,nogi:1,puls:96,poslizg:0,uniesienie:0,trzesie:0,korba:0,moc:0,upadek:null,kolo:null,pusto:!1,spadek:n.spadek,blokTyl:!1,granP:.7,granT:.9,oslona:0,ster:0,ax:0,otarcie:0})}krok(t,e){if(this.upadek)return;let n=this.dr,i=n.wez(this.s,this.p),r=Math.max(this.v,.01),a=Math.abs(this.off)-i.hw,o=a>0,l=o?.75:1.12,c=(et,$,ct,vt)=>et+Pe($-et,-vt*t,ct*t);this.przod=c(this.przod,e.przod,this.przod<.72?2.4:.3,7),this.tyl=c(this.tyl,e.tyl,this.tyl<.6?2.6:.42,7),this.tuck=c(this.tuck,e.tuck&&e.przod+e.tyl<.1?1:0,2.6,4);let h=Math.atan(i.spadek),u=Math.cos(h),d=this.typ,f=d?d.waga:80,p=(d?d.cda-d.tuck*this.tuck:.29-.095*this.tuck)*(1-.32*this.oslona),_=.5*1*p*r*r/f,m=0;d?m=this.pedaluj(d,t,e,r,i.spadek):e.pedal>0&&this.tuck<.5&&Math.abs(this.fi)<.42&&(m=330*e.pedal*(.35+.65*this.nogi)*Pe(1-(r-16)/6,0,1)),this.moc=m,d||(this.nogi=Pe(this.nogi+t*(m>20?-.035*m/330:.022+.02*this.tuck),0,1)),this.puls+=((m>20?d&&m<d.tempo*1.03?156:172:118)+r*1.1+(this.przod+this.tyl)*6-this.puls)*t*.09;let g=Math.min(m/Math.max(r,2.5)/f,3.2);m>20&&(this.korba+=t*(d?wd(r):Pe(r/2.1/2.6,.7,2))*Math.PI*2);let v=r*r*Math.abs(i.k)*.6,M=Math.sqrt(Math.max(.12,1-(Math.min(v,l*9.81)/(l*9.81))**2)),y=this.przod*7.8,w=l*9.81*.98*M,b=this.tyl*4.6,x=Pe(1-y/(9.81*.78),.06,1),S=l*9.81*.46*x,A=this.przod>.3;this.blokTyl=!A&&b>S&&r>1.5&&this.tyl>.1,b=Math.min(b,this.blokTyl?S*.72:S),y>w?(this.nadP=(this.nadP||0)+t,y=w):this.nadP=0;let C=-9.81*Math.sin(h)+g-_-.005*9.81*u*(o?7:1)-(r>.05?y+b:0);this.ax=C,this.v=Math.max(0,this.v+C*t);let L=5.5*u+9.81*Math.sin(h)*.45+3.3*this.tyl,P=y-L;if(this.uniesienie=Pe(this.uniesienie+(P>0?P*.42:P*.9-1.4)*t,0,1.2),this.uniesienie>.95&&r>2)return this.padnij("Przez kierownic\u0119","Sam przedni przewraca. Oba naraz s\u0105 bezpieczne.");this.granP=Math.min(L/7.8,Math.abs(this.fi)>.4?w/7.8:1.2),this.granT=A?1.2:S/4.6;let E=Math.atan(l*.98);this.akt=Math.abs(e.skret)>.1?1:Math.max(0,(this.akt??1)-t/6);let I=Z1,z=e.skret,k=this.ster,D;e.wprost?D=14:z*k<0||Math.abs(k)<.001&&z?D=I.kontra:Math.abs(z)<Math.abs(k)?D=I.powrot:D=Math.abs(k)<I.prog?I.szybko:I.wolno,this.ster+=Pe(z-k,-D*t,D*t);let B=Pe(.16+r*.075,.2,E),O=this.ster*B,V=Pe(I.w0-r*.13,5,14);this.dfi+=((O-this.fi)*V*V-2*.92*V*this.dfi)*t,this.fi+=this.dfi*t;let J=9.81*Math.tan(this.fi)/Math.max(r*r,5.2);J=Pe(J,-.3,.3);let K=r*r*Math.abs(J),it=Math.hypot(K,o?C*.6:y*.9)/(l*9.81);if(this.poslizg+=((it>.97?(it-.97)*5:0)+(this.blokTyl?.2+Math.abs(this.fi)*1.4:0)-this.poslizg*2.6)*t,this.nadP>.9&&Math.abs(this.fi)>.5)return this.padnij("Uciek\u0142o przednie ko\u0142o","W pochyleniu nie dokr\u0119caj przedniego.");if(this.poslizg>.95)return this.padnij(this.blokTyl?"Zarzuci\u0142o ty\u0142":"Zabrak\u0142o przyczepno\u015Bci",this.blokTyl?"Tylny si\u0119 zablokowa\u0142. Hamuj przed zakr\u0119tem.":"Za szybko w zakr\u0119t.");this.th+=r*J*(1-.35*Pe(this.poslizg,0,1))*t,this.x+=Math.cos(this.th)*r*t,this.z+=Math.sin(this.th)*r*t;let W=n.rzut(this.x,this.z,this.s);this.s=W.s,this.off=W.off;let Q=n.punkt(this.s,this.off,this.p);this.spadek=Q.spadek,this.y=Q.py,this.trzesie=o?Pe(r/14,0,1):Pe((r-11)/34,0,.4),this.otarcie=Math.max(0,this.otarcie-t*3);let ot=Q.hw+.55-.25;if(Math.abs(this.off)>ot){let et=Math.sign(this.off),$=this.th-Q.th;$=Math.atan2(Math.sin($),Math.cos($));let ct=r*Math.sin($)*et;if(ct>7.2)return this.padnij(this.scena?.(this.s,et)||"Poza drog\u0105","Hamuj wcze\u015Bniej, na prostej.",et);let vt=n.punkt(this.s,ot*et*.995);this.x=vt.px,this.z=vt.pz,this.th=Q.th+Math.min(0,$*et)*et,this.v*=1-Pe(1.5*t+Math.max(0,ct)*.045,0,.3),this.otarcie=1,this.fi*et>0&&(this.fi*=.9,this.dfi=0)}}pedaluj(t,e,n,i,r){let a=r>0||i<6.6,o=0,l=Pe(n.pedal,0,1);return n.przod+n.tyl<.1&&this.przod+this.tyl<.25&&Math.abs(this.fi)<(a?.85:.42)&&(a||this.tuck<.5)&&(o=Sd(t,this.nogi,l,i,r,this.pusto),this.kolo&&!l&&r>-.03&&(o*=Pe(1-(i-this.kolo.v-(this.kolo.m-3.6)*.6)*1.6,0,1))),this.nogi=bd(t,this.nogi,o,this.oslona,e),this.pusto=this.nogi<Md[this.pusto?1:0],o}padnij(t,e,n=0){this.upadek={co:t,rada:e,strona:n,v:this.v,t:0}}};function Fi(s,t,e=5.6,n=3.2){let i=40,r={};for(let a=0;a<110;a+=3){s.wez(t+a,r);let o=Math.sqrt(e/Math.max(Math.abs(r.k)*.86,.003));i=Math.min(i,Math.sqrt(o*o+2*n*Math.max(0,a-3)))}return i}var Ro=(s,t,e)=>new U(s,t,e),sg=(s,t)=>{let e=new $t;return e.setAttribute("position",new Ht(s,3)),e.setIndex(t),e.computeVertexNormals(),e},eg=new Wt({color:10986394,roughness:.92,side:ye}),ng=new Wt({color:5597564,roughness:.5,metalness:.4});function rg(s,t,e,n){let i=s.droga,r={},a=[],o=[],l=b=>{let x=b.hw;return[[-x-1.5,-1.25],[-x-1.5,.2],[-x-.12,.2],[-x-.02,-.02],[-x-.02,-.25],[x+.02,-.25],[x+.02,-.02],[x+.12,.2],[x+1.5,.2],[x+1.5,-1.25]]},c=0,h=10;for(let b=Math.floor(e)-2;b<=Math.ceil(n)+2;b++,c++){i.wez(b,r);for(let[x,S]of l(r))a.push(r.x-Math.sin(r.th)*x,r.y+S,r.z+Math.cos(r.th)*x);if(c)for(let x=0;x<h;x++){if(x===4)continue;let S=(c-1)*h+x,A=(c-1)*h+(x+1)%h;o.push(S,A,S+h,A,A+h,S+h)}}let u=new zt(sg(a,o).toNonIndexed(),eg);u.geometry.computeVertexNormals(),u.castShadow=u.receiveShadow=!0,t.add(u);let d=2,f=Math.floor((n-e)/d)+1,p=new qe(new Oe(.06,1.1,.06),ng,f*2),_=new qe(new Oe(d+.02,.05,.05),ng,f*8),m=new Ot,g=new be,v=new mn(0,0,0,"YXZ"),M=Ro(1,1,1),y=0,w=0;for(let b=0;b<f;b++)for(let x of[-1,1]){let S=e+b*d;i.wez(S,r);let A=x*(r.hw+1.35),C=r.x-Math.sin(r.th)*A,L=r.z+Math.cos(r.th)*A;g.setFromEuler(v.set(0,-r.th,Math.atan(r.spadek))),p.setMatrixAt(y++,m.compose(Ro(C,r.y+.75,L),g,M));for(let P of[.45,.72,.99,1.3])_.setMatrixAt(w++,m.compose(Ro(C+Math.cos(r.th)*d/2,r.y+P+r.spadek*d/2,L+Math.sin(r.th)*d/2),g,M))}for(let b of[p,_])b.castShadow=!0,b.frustumCulled=!1,t.add(b);for(let b=e+24;b<n-12;b+=27){i.wez(b,r);let x=s.wys(r.x,r.z)-1,S=r.y-1.1-x;if(S<1.5)continue;let A=new zt(new Oe(1.3,S,r.hw*1.5),eg);A.position.set(r.x,x+S/2,r.z),A.rotation.y=-r.th,A.castShadow=A.receiveShadow=!0,t.add(A)}}function ag(s,t){let e=s.j.siatki[0],n=s.d.woda,i=s.H[0],r=[],a=[],o=new Map,l=(u,d)=>{let f=u*e.nx+d,p=o.get(f);return p===void 0&&(o.set(f,p=r.length/3),r.push(e.x+d*e.d,i[f]+.14,e.z+u*e.d)),p};for(let u=0;u<e.nz-1;u++)for(let d=0;d<e.nx-1;d++)if(n[u*e.nx+d]){let f=l(u,d),p=l(u+1,d),_=l(u,d+1),m=l(u+1,d+1);a.push(f,p,m,f,m,_)}if(!a.length)return;let c=new $t;c.setAttribute("position",new Ht(r,3)),c.setAttribute("normal",new Ht(r.map((u,d)=>d%3===1?1:0),3)),c.setIndex(a);let h=new zt(c,new Wt({color:3363148,roughness:.14,metalness:.1}));h.receiveShadow=!0,t.add(h)}function ig(s,t,e,n,i,r,a){let o=[],l=[],c=0;for(let u=1;u<t.length;u++){let[d,f]=t[u-1],[p,_]=t[u],m=Math.hypot(p-d,_-f),g=(p-d)/m,v=(_-f)/m;for(let M=0;M<m;M+=4){let y=d+g*M,w=f+v*M,b=s.wys(y,w)+n;for(let x of[-1,1])o.push(y-v*(e+x*i),b,w+g*(e+x*i));if(c++){let x=(c-2)*2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}}if(c<2)return;let h=new zt(sg(o,l),r);h.receiveShadow=!0,a.add(h)}function og(s,t){let e=s.j.siatki[0],n=new Wt({color:7037271,roughness:1,side:ye}),i=new Wt({color:7297612,roughness:.45,metalness:.7,side:ye});for(let r of s.j.tory){let a=r.filter(([o,l])=>o>e.x+5&&l>e.z+5&&o<e.x+(e.nx-5)*e.d&&l<e.z+(e.nz-5)*e.d);if(!(a.length<2)){ig(s,a,0,.12,1.7,n,t);for(let o of[-.72,.72])ig(s,a,o,.3,.05,i,t)}}}function lg(s,t){let e=s.j.slupy;if(!e.length)return;let n=new qe(new gn(.11,.16,9,8).translate(0,4.2,0),new Wt({color:9209208,roughness:.95}),e.length),i=new Ot,r=[];e.forEach(([a,o],l)=>n.setMatrixAt(l,i.makeTranslation(a,s.wys(a,o),o))),n.castShadow=!0,n.frustumCulled=!1,t.add(n);for(let a=0;a<e.length;a++)for(let o=a+1;o<e.length;o++){let l=Math.hypot(e[a][0]-e[o][0],e[a][1]-e[o][1]);if(l<15||l>62)continue;let c=Ro(e[a][0],s.wys(...e[a])+8.4,e[a][1]),h=Ro(e[o][0],s.wys(...e[o])+8.4,e[o][1]);for(let u=0;u<8;u++)for(let d of[u/8,(u+1)/8]){let f=c.clone().lerp(h,d);r.push(f.x,f.y-4*d*(1-d)*.9,f.z)}}r.length&&t.add(new $i(new $t().setAttribute("position",new Ht(r,3)),new Pi({color:2106410,transparent:!0,opacity:.7})))}var cg=s=>{let t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)},Qc=class{constructor(t,e,n){this.T=t,this.dr=t.droga,this.mat=e,this.kolory=n,this.k=new Map}kub(t){let e=Math.floor(t/240);return this.k.has(e)||this.k.set(e,{P:[],N:[],L:[],U:[],C:[],I:[]}),this.k.get(e)}pas(t,e,n,i,r=1,a=0){let o=this.kub(t[0]),l={},c=o.P.length/3,h=[];for(let u=0;u<t.length;u++){let d=t[u];this.dr.wez(d,l);let f=[n,i].map(y=>typeof y=="function"?y(u,l):y),p=f.map(([y,w,b])=>{let x=e*(l.hw+y);return[l.x-Math.sin(l.th)*x,b??l.y+l.bank*e*(l.hw+Math.min(y,.5))+w,l.z+Math.cos(l.th)*x]});h.push(p);let _=this.T.swiatlo(l.x-Math.sin(l.th)*e*l.hw,l.z+Math.cos(l.th)*e*l.hw),m=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]),g=(p[1][0]-p[0][0])*-Math.sin(l.th)*e+(p[1][2]-p[0][2])*Math.cos(l.th)*e,v=p[1][1]-p[0][1],M=Math.hypot(g,v)||1;for(let y=0;y<2;y++)o.P.push(...p[y]),o.N.push(-Math.sin(l.th)*e*v/M,-g/M,Math.cos(l.th)*e*v/M),o.L.push(_[0],Math.max(_[1],120)),o.U.push(d*.42,(y?m:0)*.42+(f[0][1]||0)*.42),o.C.push(r,r,r*.99)}for(let u=0;u<t.length-1;u++){let d=c+u*2;e>0?o.I.push(d,d+2,d+1,d+1,d+2,d+3):o.I.push(d,d+1,d+2,d+1,d+3,d+2)}}bok(t,e,n,i,r,a,o,l){let c=this.kub(t),h=this.dr.wez(t,{}),u=c.P.length/3,d=this.T.swiatlo(h.x,h.z),f=n?1:-1;for(let[p,_]of[[i,a],[r,a],[i,o],[r,o]]){let m=e*(h.hw+p);c.P.push(h.x-Math.sin(h.th)*m,h.y+h.bank*e*(h.hw+.5)+_,h.z+Math.cos(h.th)*m),c.N.push(Math.cos(h.th)*f,0,Math.sin(h.th)*f),c.L.push(d[0],Math.max(d[1],120)),c.U.push(p*.42,_*.42),c.C.push(l,l,l)}e*f>0?c.I.push(u,u+2,u+1,u+1,u+2,u+3):c.I.push(u,u+1,u+2,u+1,u+3,u+2)}gotowe(t,e=!0){for(let n of this.k.values()){let i=new $t,r=(o,l,c,h)=>i.setAttribute(o,new ie(l,c,h));r("position",new Float32Array(n.P),3),r("normal",new Float32Array(n.N),3),r("aL",new Uint8Array(n.L),2,!0),r("uv",new Float32Array(n.U),2),this.kolory&&r("color",new Float32Array(n.C),3),i.setIndex(n.I),i.computeBoundingSphere();let a=new zt(i,this.mat);a.castShadow=e,a.receiveShadow=!0,a.matrixAutoUpdate=!1,t.add(a)}}},hg=(s,t,e)=>{let n=Math.max(1,Math.ceil((t-s)/e));return Array.from({length:n+1},(i,r)=>s+(t-s)*r/n)};function ug(s){let t=s.droga.n,e={"-1":new Uint8Array(t),1:new Uint8Array(t)};for(let[n,i,r]of s.j.opor)e[n].fill(3,i,r+1);for(let[n,i,r]of s.j.mury)e[n].fill(1,Math.max(0,Math.floor(i)-1),Math.ceil(r)+1);return e}function dg(s,t,e,n){let i=s.droga,r=new Qc(s,e,!0),a=new Qc(s,n,!1),o={"-1":null,1:null},l=[];for(let[c,h,u]of s.j.mury){if(u>i.n-3)continue;let d=.9+.2*cg(h),f=.76+.07*cg(h+7),p=hg(h,u,1.3);r.pas(p,c,[.6,f],[.55,-.3],d*.96),r.pas(p,c,[.54,f+.11],[.54,f],d*1.3),r.pas(p,c,[1.06,f+.11],[.54,f+.11],d*1.3),r.pas(p,c,[1.06,f],[1.06,f+.11],d*1.25),r.pas(p,c,[1.08,-.1],[1.02,f],d);for(let[m,g]of[[h,!1],[u,!0]])r.bok(m,c,g,.55,1.06,-.05,f+.11,d*1.05);let _=o[c];_&&h-_[2]<1.6?_[2]=u:l.push(o[c]=[c,h,u])}for(let[c,h,u]of l){let d=hg(h,u,1.25),f=(p,_)=>{let m=c*(_.hw+1.75),g=s.wys(_.x-Math.sin(_.th)*m,_.z+Math.cos(_.th)*m),v=_.y+_.bank*c*(_.hw+.5),M=Math.max(.5,v-g+.5);return[1.09+Math.min(.55,M*.1),0,v-M]};r.pas(d,c,f,[1.09,.01],.93),r.pas(d,c,[1.09,.01],[.48,.005],1.1)}for(let[c,h,u,d]of s.j.opor){let f=d.map((m,g)=>h+g);if(f.length<3||u>i.n-3)continue;let p=m=>Math.max(.25,d[m]*Math.min(1,(m+.5)/3,(d.length-.5-m)/3)),_=m=>.62+.13*p(m);r.pas(f,c,m=>[_(m),p(m)],[.62,-.3],.95),r.pas(f,c,m=>[_(m)+.38,p(m)+.03],m=>[_(m),p(m)],1.25),a.pas(f,c,(m,g)=>{let v=c*(g.hw+3.3);return[3.3,0,s.wys(g.x-Math.sin(g.th)*v,g.z+Math.cos(g.th)*v)+.03]},m=>[_(m)+.38,p(m)+.02])}r.gotowe(t),a.gotowe(t,!1)}function fg(s,t){let e=s.droga,n=(o,l,c)=>{let h=document.createElement("canvas");h.width=o,h.height=l,c(h.getContext("2d"));let u=new Ve(h);return u.colorSpace=me,u.anisotropy=4,new Wt({map:u,roughness:.5})},i=new Wt({color:9409168,roughness:.6,metalness:.3}),r=new gn(.03,.03,1,8),a={};for(let o of[-1,1])a[o]=n(128,128,l=>{l.fillStyle="#15181d",l.fillRect(0,0,128,128),l.fillStyle="#f2f2ee",l.beginPath();for(let[c,h]of[[30,8],[68,8],[112,64],[68,120],[30,120],[74,64]])l.lineTo(o>0?c:128-c,h);l.fill()});e.agrafki.forEach((o,l)=>{if(o>e.meta)return;let c=Math.sign(e.wez(o,{}).k),h=e.wez(o-15,{}).th,u=n(192,224,d=>{d.fillStyle="#f3f2ec",d.fillRect(0,0,192,224),d.fillStyle="#14161a",d.textAlign="center",d.font='700 124px "Barlow Condensed", sans-serif',d.fillText(s.j.numery+l+"\xB0",100,112),d.font='600 42px "Barlow Condensed", sans-serif',d.fillText("Kehre",96,160),d.fillText("tornante",96,202)});for(let[d,f,p,_,m]of[[o-9,a[c],.8,.8,1.5],[o-3.5,a[c],.8,.8,1.5],[o+2,a[c],.8,.8,1.5],[o-14,u,.62,.72,1.75]]){let g=s.j.opor.find(A=>A[0]===-c&&d>=A[1]&&d<=A[2]),v=g&&g[3][Math.floor(d)-g[1]]||0,M=e.punkt(d,-c*(e.wez(d,{}).hw+(v?.95:1.45)),{}),y=new he,w=new zt(new Oe(p,_,.03),[i,i,i,i,f,i]),b=Math.max(.6,M.py-s.wys(M.px,M.pz)+.3),x=new zt(r,i),S=v?v+.75:m;w.position.y=S,x.scale.y=v?.9:m+b,x.position.set(0,v?v+.4:(m-b)/2,-.04),y.add(w,x),y.position.set(M.px,M.py,M.pz),y.rotation.y=-h-Math.PI/2,y.traverse(A=>{A.castShadow=!0}),t.add(y)}})}var xg=se;xg.fog_fragment=`#ifdef USE_FOG
  float fogFactor = 1.0 - exp( - fogDensity * vFogDepth );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;var Ms=(s,t,e)=>{if(!s.includes(t))throw new Error("shader: brak "+t);return s.replace(t,e)};function ia(s,t="",e={},n={},i=""){return s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=Ms(Ms(r.vertexShader,"#include <common>",`#include <common>
attribute vec2 aL; varying vec2 vL;`+(e.deklV||"")),"#include <begin_vertex>",`#include <begin_vertex>
vL = aL;`+t);let a=Ms(r.fragmentShader,"#include <common>",`#include <common>
varying vec2 vL; float gCien = 1., gAo = 1.;`+(e.dekl||""));a=Ms(a,"#include <lights_fragment_begin>",Ms(xg.lights_fragment_begin,"getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= vL.x * gCien;")),a=Ms(a,"#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vL.y * gAo; reflectedLight.indirectSpecular *= vL.y * vL.y * gAo;"),e.kolor&&(a=Ms(a,"#include <map_fragment>",e.kolor)),e.normalna&&(a=Ms(a,"#include <normal_fragment_maps>",e.normalna)),r.fragmentShader=a},s.customProgramCacheKey=()=>i||"wyp",s}var eh=class s{static async wczytaj(t){let e=await fetch(t);if(!e.ok)throw new Error("teren "+e.status);let n=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=new Uint32Array(n,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,i))),a={};for(let o of r.dane)a[o.n]=new{uint16:Uint16Array,uint8:Uint8Array,float32:Float32Array}[o.t](n,4+i+o.o,o.k.reduce((l,c)=>l*c,1));return new s(r,a)}constructor(t,e){this.j=t,this.d=e,this.sun=new U(...t.sun),this.S=t.S,this.H=t.siatki.map((n,i)=>{let r=new Float32Array(n.nx*n.nz),a=(n.mx-n.mn)/65535,o=e["h"+i];if(!o){let l=e["r"+i],c=r.length,h=n.nx;o=new Uint16Array(c);for(let u=0;u<c;u++){let d=l[u]<<8|l[c+u],f=d>>>1^-(d&1),p=u%h;o[u]=f+(p?o[u-1]:0)+(u>=h?o[u-h]-(p?o[u-h-1]:0):0)}}for(let l=0;l<o.length;l++)r[l]=n.mn+o[l]*a;return r}),this.droga=new Jc(e.droga,t.meta,t.agrafki)}wys(t,e){let n=this.j.siatki[0],i=0,r=(t-n.x)/n.d,a=(e-n.z)/n.d;(r<0||a<0||r>=n.nx-1||a>=n.nz-1)&&(n=this.j.siatki[1],i=1,r=Math.min(n.nx-1.01,Math.max(0,(t-n.x)/n.d)),a=Math.min(n.nz-1.01,Math.max(0,(e-n.z)/n.d)));let o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,u=this.H[i],d=l*n.nx+o;return(u[d]*(1-c)+u[d+1]*c)*(1-h)+(u[d+n.nx]*(1-c)+u[d+n.nx+1]*c)*h}swiatlo(t,e){let n=this.j.siatki[0],i=Math.min(n.nx-1,Math.max(0,Math.round((t-n.x)/n.d))),r=Math.min(n.nz-1,Math.max(0,Math.round((e-n.z)/n.d))),a=(r*n.nx+i)*2;return[this.d.l0[a],this.d.l0[a+1]]}};function pg(s,t,e,n,i,r,a,o,l){let c=Math.max(0,i-a),h=Math.min(t-1,i+a),u=Math.max(0,n-a),d=Math.min(e-1,n+a),f=(s[n*t+h]-s[n*t+c])/((h-c)*r),p=(s[d*t+i]-s[u*t+i])/((d-u)*r),_=127/Math.hypot(f,1,p);o[l]=-f*_,o[l+1]=_,o[l+2]=-p*_}var th=(s,t,e,n)=>{let i=new $t;return i.setAttribute("position",new ie(s,3)),i.setAttribute("normal",new ie(t,t instanceof Int8Array?4:3,t instanceof Int8Array)),i.setAttribute("aL",new ie(e,2,!0)),i.setIndex(n),i.computeBoundingSphere(),i},mg=`
float h21(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float sz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return sz(p)*.5+sz(p*2.13+7.1)*.28+sz(p*4.3-3.7)*.15+sz(p*9.1)*.07; }
vec3 nm(vec4 t){ return t.xyz*2.-1.; }`,J1=`uniform float uOrt; uniform sampler2D tO0,tO1; uniform vec4 uO0,uO1;
vec4 ortM(vec2 p){ vec2 a=(p-uO0.xy)*uO0.zw, b=(p-uO1.xy)*uO1.zw; vec4 c=texture2D(tO0,vec2(a.x,1.-a.y)), d=texture2D(tO1,vec2(b.x,1.-b.y)); vec2 e=min(a,1.-a), f=min(b,1.-b); d.a*=smoothstep(0.,.02,min(f.x,f.y)); return mix(d,c,smoothstep(0.,.02,min(e.x,e.y))*c.a); }
const vec3 AT=vec3(0.1710,0.1240,0.0273), AP=vec3(0.2990,0.2238,0.1516), AS=vec3(0.2320,0.1461,0.0839);
float szcz(vec2 u){ return dot(texture2D(tSkala,u).rgb,vec3(1.))/dot(AS,vec3(1.)); }`,gg=`uniform float uLas; uniform sampler2D tLas; uniform vec4 uLG;
float lasM(vec2 p){ if (uLas<.5) return 0.; vec2 q=(p-uLG.xy)*uLG.zw; float w=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.); return mix(1., smoothstep(.3,.7,texture2D(tLas,q).r), w); }`;function _g(s,t,e,n){let i={},r=s.j,a=s.droga,o=n.tr,l=r.las,c=new Ii(l?s.d.las:new Uint8Array(1),l?l.nx:1,l?l.nz:1,$r);c.minFilter=c.magFilter=Te,c.needsUpdate=!0;let h={uLas:{value:l?1:0},tLas:{value:c},uLG:{value:l?new le(l.x-l.d/2,l.z-l.d/2,1/(l.nx*l.d),1/(l.nz*l.d)):new le}},u=r.ort&&t.ort0,d={uOrt:{value:u?1:0},tO0:{value:t.ort0||c},tO1:{value:t.ort1||c},uO0:{value:new le},uO1:{value:new le}};u&&r.ort.forEach(([P,E,I,z],k)=>d["uO"+k].value.set(P,E,1/I,1/z));let f={value:0},p={tTrawa:{value:t.trawa},nTrawa:{value:t.trawaN},tSkala:{value:t.skala},nSkala:{value:t.skalaN},tPiarg:{value:t.piarg},nPiarg:{value:t.piargN},uS:{value:s.S},tLisc:{value:t.lisc||t.piarg},nLisc:{value:t.liscN||t.piargN},...h,...d},_=ia(new Wt({roughness:.95,metalness:0}),`
vW = position; vNW = normal;`,{deklV:"varying vec3 vW; varying vec3 vNW;",dekl:"varying vec3 vW; varying vec3 vNW; uniform sampler2D tTrawa,nTrawa,tSkala,nSkala,tPiarg,nPiarg,tLisc,nLisc; uniform float uS; vec3 gN;"+mg+gg+J1,kolor:`
      vec3 N = normalize(vNW); float dl = vFogDepth, alt = vW.y/uS;
      float m1 = fb(vW.xz*.011), m2 = fb(vW.xz*.09+4.), m3 = sz(vW.xz*.0023);
      float st = 1.-N.y + (m2-.5)*.16 + (fb(vW.xz*.55+2.)-.5)*.30*(1.-smoothstep(80.,300.,dl));
      float wS = smoothstep(.20,.34,st);
      float wP = clamp(smoothstep(.56,.74, m1*.72+m2*.36 + (alt-2640.)*.00075 + st*.55),0.,1.)*(1.-wS);
      float wl = lasM(vW.xz)*mix(1., smoothstep(.26,.34,m3*.6+m1*.4), smoothstep(700.,1000.,dl)), wL = wl*(1.-wS)*smoothstep(.22,.50,m2*.7+m1*.3); if (uLas > .5) wP = 0.;
      float wT = 1.-wS-wP-wL; vec4 ort = uOrt > .5 ? ortM(vW.xz) : vec4(0.); if (ort.a > .995) { wT = wP = wL = wS = 0.; }
      float blisko = 1.-smoothstep(60.,260.,dl);
      vec3 kol = vec3(0.), nor = vec3(0.);
      vec2 uv = vW.xz;
      if (wT > .01) { vec3 a = texture2D(tTrawa, uv*.21).rgb, b = texture2D(tTrawa, uv*.031+.3).rgb; vec3 t = mix(b, a*(.45+b*2.2), .35+.5*blisko);
        float tg = dot(t,vec3(.333)); t = mix(t, vec3(tg)*vec3(.86,1.06,.52), .72); t *= mix(vec3(.78,.98,.72), vec3(1.22,1.06,.80), smoothstep(.3,.75,m1*.6+m2*.5)); if (uLas > .5) t *= mix(vec3(.80,1.02,.58), vec3(.50,.66,.34), wl); kol += t*1.55*wT; nor += nm(texture2D(nTrawa, uv*.21))*wT*blisko; }
      if (wL > .01) { vec3 a = texture2D(tLisc, uv*.23).rgb, b = texture2D(tLisc, uv*.037+.2).rgb; kol += mix(b, a*(.5+b*1.6), .3+.6*blisko)*1.3*wL; nor += nm(texture2D(nLisc, uv*.23))*wL*blisko; }
      if (wP > .01) { vec3 a = texture2D(tPiarg, uv*.29).rgb, b = texture2D(tPiarg, uv*.043+.7).rgb; float s = dot(mix(b,a,.3+.6*blisko),vec3(.333));
        kol += mix(vec3(.60,.585,.56),vec3(.70,.66,.59),m2)*s*2.05*wP; nor += nm(texture2D(nPiarg, uv*.29))*wP*blisko*1.2; }
      vec3 pertT = vec3(nor.x,0.,nor.y);
      if (wS > .01) { vec3 w = pow(abs(N), vec3(5.)); w /= w.x+w.y+w.z; float k1=.115,k2=.021; vec3 c1=vec3(0.),c2=vec3(0.),p=vec3(0.);
        if(w.x>.05){ c1+=texture2D(tSkala,vW.zy*k1).rgb*w.x; c2+=texture2D(tSkala,vW.zy*k2).rgb*w.x; vec3 q=nm(texture2D(nSkala,vW.zy*k1))*blisko+nm(texture2D(nSkala,vW.zy*k2))*.8; p+=vec3(0.,q.y,q.x)*w.x; }
        if(w.y>.05){ c1+=texture2D(tSkala,vW.xz*k1).rgb*w.y; c2+=texture2D(tSkala,vW.xz*k2).rgb*w.y; vec3 q=nm(texture2D(nSkala,vW.xz*k1))*blisko+nm(texture2D(nSkala,vW.xz*k2))*.8; p+=vec3(q.x,0.,q.y)*w.y; }
        if(w.z>.05){ c1+=texture2D(tSkala,vW.xy*k1).rgb*w.z; c2+=texture2D(tSkala,vW.xy*k2).rgb*w.z; vec3 q=nm(texture2D(nSkala,vW.xy*k1))*blisko+nm(texture2D(nSkala,vW.xy*k2))*.8; p+=vec3(q.x,q.y,0.)*w.z; }
        vec3 c = mix(c2, c1*(.35+c2*2.4), .3+.55*blisko); float g = dot(c,vec3(.333)); c = mix(c, vec3(g)*(uLas > .5 ? vec3(1.02,.82,.60) : vec3(1.02,1.,.97)), uLas > .5 ? .8 : .62);
        c *= mix(vec3(1.22,1.13,1.02), vec3(.92,.95,1.), smoothstep(.35,.65,fb(vec2(vW.y*.055, m1*3.)+vW.xz*.004)));
        kol += c*1.75*wS; pertT += p*wS; }
      if (ort.a > .005) { // zdj\u0119cie daje barw\u0119, tekstury tylko drobny rysunek pod ko\u0142ami
        vec3 c = ort.rgb; float gz = smoothstep(.34,.60,(c.g-c.b)/(c.g+.02)), sk = smoothstep(.30,.50,st)*(1.-.75*gz); vec3 d = vec3(1.), po = vec3(0.);
        if (blisko > .01) { vec3 dT = texture2D(tTrawa,uv*.23).rgb/AT*(.45+.55*texture2D(tTrawa,uv*.057+.3).rgb/AT), dP = texture2D(tPiarg,uv*.31).rgb/AP*(.4+.6*texture2D(tPiarg,uv*.083+.6).rgb/AP); d = mix(dP,dT,gz); d = mix(pow(mix(vec3(dot(d,vec3(.35,.5,.15))),d,.35),vec3(1.2)),vec3(1.),sk); po = mix(nm(texture2D(nPiarg,uv*.31))*1.2, nm(texture2D(nTrawa,uv*.23)), gz)*(1.-sk)*blisko; po = vec3(po.x,0.,po.y); }
        if (sk > .01) { vec3 w = pow(abs(N), vec3(5.)); w /= w.x+w.y+w.z; float k1=.115,k2=.021,e=0.,bs=1.-smoothstep(250.,1300.,dl); if(w.x>.05){ e+=(szcz(vW.zy*k1)*bs+1.-bs)*szcz(vW.zy*k2)*w.x; vec3 q=nm(texture2D(nSkala,vW.zy*k1))*blisko+nm(texture2D(nSkala,vW.zy*k2))*.8; po+=vec3(0.,q.y,q.x)*w.x*sk; } if(w.y>.05){ e+=(szcz(vW.xz*k1)*bs+1.-bs)*szcz(vW.xz*k2)*w.y; vec3 q=nm(texture2D(nSkala,vW.xz*k1))*blisko+nm(texture2D(nSkala,vW.xz*k2))*.8; po+=vec3(q.x,0.,q.y)*w.y*sk; } if(w.z>.05){ e+=(szcz(vW.xy*k1)*bs+1.-bs)*szcz(vW.xy*k2)*w.z; vec3 q=nm(texture2D(nSkala,vW.xy*k1))*blisko+nm(texture2D(nSkala,vW.xy*k2))*.8; po+=vec3(q.x,q.y,0.)*w.z*sk; } d *= mix(1.,clamp(e,.35,1.9),sk*.85); }
        c = mix(vec3(dot(c,vec3(.3,.6,.1))), c, .95-.10*gz)*vec3(1.,.985,1.02); c *= pow(clamp(dot(c,vec3(.3,.6,.1))/.30,.05,2.), .32); kol = mix(kol, c*mix(vec3(1.),clamp(d,.18,2.6),.30+.62*blisko)*(.86+.28*m2)*.66, ort.a); pertT = mix(pertT, po, ort.a); }
      // daleko: lasy w dolinie, \u015Bnieg na graniach
      float las = smoothstep(2230.,2080., alt+(m3-.5)*260.+(m1-.5)*120.)*smoothstep(700.,1500.,dl)*(1.-smoothstep(.34,.5,st))*(1.-ort.a); kol = mix(kol, vec3(.030,.052,.026)*(0.7+m2), las*.92);
      if (uLas > .5) { las = 0.; float ko = wl*smoothstep(230.,420.,dl), ci = wl*(1.-ko); gAo = 1.-.42*ci; if (ko > .01) { float bu = fb(vW.xz*.13); vec2 bq = vW.xz*.16; kol = mix(kol, mix(vec3(.022,.042,.014), vec3(.078,.118,.036), bu)*(.75+.5*m3), ko); pertT = mix(pertT, vec3(sz(bq-vec2(.3,0.))-sz(bq+vec2(.3,0.)), 0., sz(bq-vec2(0.,.3))-sz(bq+vec2(0.,.3)))*1.5, ko); } float cd = ci*smoothstep(38.,58.,dl); if (cd > .01) gCien = mix(1., .16+.84*smoothstep(.52,.72,fb(vW.xz*.30)), cd); }
      float sn = smoothstep(2920.,3120., alt+(m1-.5)*420.+(m2-.5)*140. - N.z*120.)*(1.-smoothstep(.30,.52,st+(m2-.5)*.25)); kol = mix(kol, vec3(.86,.90,.96), sn); pertT *= 1.-.85*max(sn,las);
      diffuseColor.rgb = kol; gN = normalize(N + pertT*.95);`,normalna:"normal = normalize((viewMatrix*vec4(gN,0.)).xyz);"},p,"teren");{let P=r.siatki[0],E=s.H[0],I=s.d.e0,z=s.d.l0,k=64,D=(P.nx-1)/k,B=(P.nz-1)/k,O=new Uint8Array(D*B);for(let K=0;K<B;K++)for(let it=0;it<D;it++){let W=255;for(let Q=0;Q<=k;Q+=2)for(let ot=0;ot<=k;ot+=2)W=Math.min(W,I[(K*k+Q)*P.nx+it*k+ot]);O[K*D+it]=W<76?1:W<180?2:4}let V=(K,it)=>K<0||it<0||K>=B||it>=D?4:O[K*D+it],J={};for(let K of[1,2,4]){let it=k/K,W=new Uint16Array(it*it*6),Q=0;for(let ot=0;ot<it;ot++)for(let et=0;et<it;et++){let $=ot*(it+1)+et;ot+et&1?W.set([$,$+it+1,$+1,$+1,$+it+1,$+it+2],Q):W.set([$,$+it+1,$+it+2,$,$+it+2,$+1],Q),Q+=6}J[K]=new ie(W,1)}for(let K=0;K<B;K++)for(let it=0;it<D;it++){let W=O[K*D+it],Q=k/W+1,ot=new Float32Array(Q*Q*3),et=new Int8Array(Q*Q*4),$=new Uint8Array(Q*Q*2);for(let vt=0;vt<Q;vt++)for(let yt=0;yt<Q;yt++){let It=K*k+vt*W,Nt=it*k+yt*W,X=vt*Q+yt,ht=E[It*P.nx+Nt],rt=(dt,lt)=>{if(dt<=W)return;let Xt=lt?yt*W:vt*W,Dt=Xt%dt;if(!Dt)return;let ee=Xt-Dt,re=Dt/dt;ht=lt?E[It*P.nx+it*k+ee]*(1-re)+E[It*P.nx+it*k+ee+dt]*re:E[(K*k+ee)*P.nx+Nt]*(1-re)+E[(K*k+ee+dt)*P.nx+Nt]*re};vt===0?rt(V(K-1,it),!0):vt===Q-1&&rt(V(K+1,it),!0),yt===0?rt(V(K,it-1),!1):yt===Q-1&&rt(V(K,it+1),!1),ot[X*3]=P.x+Nt*P.d,ot[X*3+1]=ht,ot[X*3+2]=P.z+It*P.d,pg(E,P.nx,P.nz,It,Nt,P.d,Math.max(2,W),et,X*4),$[X*2]=z[(It*P.nx+Nt)*2],$[X*2+1]=z[(It*P.nx+Nt)*2+1]}let ct=new zt(th(ot,et,$,J[W]),_);ct.receiveShadow=!0,ct.matrixAutoUpdate=!1,e.add(ct)}}for(let P of[1,2]){let E=r.siatki[P],I=r.siatki[P-1],z=s.H[P],k=s.d["w"+P],D=s.d["l"+P],B=new Int32Array(E.nx*E.nz).fill(-1),O=[],V=[],J=[],K=[],it=[0,0,0,0],W=I.x+(I.nx-1)*I.d,Q=I.z+(I.nz-1)*I.d,ot=(ct,vt)=>{let yt=ct*E.nx+vt;return B[yt]<0&&(B[yt]=O.length/3,O.push(E.x+vt*E.d,z[yt],E.z+ct*E.d),pg(z,E.nx,E.nz,ct,vt,E.d,1,it,0),V.push(it[0],it[1],it[2],0),J.push(D[yt*2],D[yt*2+1])),B[yt]};for(let ct=0;ct<E.nz-1;ct++)for(let vt=0;vt<E.nx-1;vt++){if(!k[ct*E.nx+vt])continue;let yt=E.x+vt*E.d,It=E.z+ct*E.d;if(yt>I.x+2&&yt+E.d<W-2&&It>I.z+2&&It+E.d<Q-2)continue;let Nt=ot(ct,vt),X=ot(ct+1,vt),ht=ot(ct,vt+1),rt=ot(ct+1,vt+1);K.push(Nt,X,rt,Nt,rt,ht)}let et=_.clone();et.onBeforeCompile=_.onBeforeCompile,et.customProgramCacheKey=_.customProgramCacheKey,et.polygonOffset=!0,et.polygonOffsetFactor=P*2,et.polygonOffsetUnits=P*8;let $=new zt(th(new Float32Array(O),new Int8Array(V),new Uint8Array(J),new ie(new Uint32Array(K),1)),et);$.frustumCulled=!1,e.add($)}let m=ia(new Wt({roughness:.86}),`
vW = position; vNW = normal; vD = aD;`,{deklV:"attribute vec3 aD; varying vec3 vD; varying vec3 vW; varying vec3 vNW;",dekl:"varying vec3 vD; varying vec3 vW; varying vec3 vNW; uniform sampler2D tAsf,nAsf,tPiarg,nPiarg; uniform float uLin, uKr; vec3 gN; float gR;"+mg+gg,kolor:`
      float off = vD.x, s = vD.y, hw = vD.z+uKr, ao = abs(off), dl = vFogDepth; vec2 uv = vW.xz;
      vec3 a = texture2D(tAsf, uv*.36).rgb, b = texture2D(tAsf, uv*.057+.4).rgb; float g = dot(a,vec3(.333)), gb = dot(b,vec3(.333));
      float mk = fb(uv*.35), md = fb(vec2(off*.5, s*.045)), bl = 1.-smoothstep(10.,42.,dl);
      vec3 kol = vec3(.245,.243,.24)*mix(1., (.45+g*2.6)*(.6+gb*1.9), .75);
      kol *= .86+.30*md; float slad = exp(-pow((ao-1.65-sign(ao-1.65)*.0)/.95,2.)); kol *= 1.-.10*slad;
      // \u0142aty i sp\u0119kania zalane smo\u0142\u0105
      vec2 kom = floor(vec2((off+9.)/1.9, s/6.5)); float lat = step(.945, h21(kom+3.1))*(uKr > 0. ? .3 : 1.); vec2 fk = fract(vec2((off+9.)/1.9, s/6.5)); float br = min(min(fk.x,1.-fk.x)*1.9, min(fk.y,1.-fk.y)*6.5);
      kol = mix(kol, kol*.66, lat*smoothstep(.02,.06,br)); kol = mix(kol, vec3(.03), lat*(1.-smoothstep(.02,.05,br))*.8);
      float pk = abs(sz(uv*.42+fb(uv*1.7)*1.3)-.5); kol = mix(kol, vec3(.035), (1.-smoothstep(.004,.012,pk))*step(.56,sz(uv*.07+9.))*bl*(uKr > 0. ? .35 : .85));
      // linie
      float zuz = smoothstep(.28,.52, fb(uv*2.6)+.12), aa = fwidth(off)*.8+.008;
      float kr = 1.-smoothstep(.055+uKr*.03,.055+uKr*.03+aa, abs(ao-(hw-.30))); float sr = uKr > 0. ? 0. : (1.-smoothstep(.05,.05+aa, ao))*step(fract(s/7.5),.42); if (uKr > 0.) zuz = .55+.45*zuz;
      kol = mix(kol, vec3(.74,.735,.71), max(kr,sr)*zuz*.92*step(uLin, s));
      // postrz\u0119piony brzeg w \u017Cwir
      float kraw = smoothstep(-.16,.10, ao-hw+(fb(uv*3.1)-.5)*.55); vec3 zw = texture2D(tPiarg, uv*.33).rgb; zw = mix(zw, vec3(dot(zw,vec3(.333))), .6)*1.5; kol = mix(kol, zw*vec3(1.,.97,.92), kraw);
      if (uLas > .5) { float wl = lasM(uv), li = wl*smoothstep(-1.2,-.1,ao-hw)*smoothstep(.54,.62,fb(uv*5.)); kol = mix(kol, vec3(.17,.105,.05)*(.7+.6*g), li*.8); kol *= mix(vec3(1.), vec3(.66,.58,.46), kraw*wl); gAo = 1.-.30*wl; gCien = mix(1., .16+.84*smoothstep(.50,.72,fb(uv*.26)), wl*smoothstep(38.,58.,dl)); }
      vec3 n1 = nm(texture2D(nAsf, uv*.36)), n2 = nm(texture2D(nPiarg, uv*.33)); vec2 np = mix(n1.xy*.9, n2.xy*1.1, kraw)*(1.-smoothstep(20.,70.,dl));
      diffuseColor.rgb = kol; gN = normalize(normalize(vNW)+vec3(np.x,0.,np.y));`,normalna:"normal = normalize((viewMatrix*vec4(gN,0.)).xyz);"},{uKr:{value:r.mury?.48:0},uLin:{value:r.linie??-1},tAsf:{value:t.asfalt},nAsf:{value:t.asfaltN},tPiarg:p.tPiarg,nPiarg:p.nPiarg,...h},"droga"),g=r.mury?ug(s):{"-1":new Uint8Array(a.n),1:new Uint8Array(a.n)};{let P=(D,B)=>r.mury&&g[D][B]===1,E=(D,B)=>[-D-(P(-1,B)?.62:1.35),-D-.5,-D,-D/2,0,D/2,D,D+.5,D+(P(1,B)?.62:1.35)],k={};for(let D=0;D<a.n-2;D+=60){let B=Math.min(60,a.n-2-D)+1,O=new Float32Array(B*9*3),V=new Float32Array(B*9*3),J=new Uint8Array(B*9*2),K=new Float32Array(B*9*3),it=[];for(let ot=0;ot<B;ot++){a.wez(D+ot,k);let et=k.hw,$=k.th,ct=k.spadek;E(et,D+ot).forEach((vt,yt)=>{let It=ot*9+yt,Nt=k.x-Math.sin($)*vt,X=k.z+Math.cos($)*vt,ht=yt===0||yt===8;O[It*3]=Nt,O[It*3+1]=k.y+k.bank*Math.max(-et-.5,Math.min(et+.5,vt))-(ht&&!P(yt?1:-1,D+ot)?.42:0)+.02,O[It*3+2]=X;let rt=-Math.cos($)*ct+Math.sin($)*k.bank,dt=-Math.sin($)*ct-Math.cos($)*k.bank,lt=Math.hypot(rt,1,dt);V[It*3]=rt/lt,V[It*3+1]=1/lt,V[It*3+2]=dt/lt;let Xt=s.swiatlo(Nt,X);J[It*2]=Xt[0],J[It*2+1]=Math.max(Xt[1],150),K[It*3]=vt,K[It*3+1]=D+ot,K[It*3+2]=et,ot<B-1&&yt<8&&it.push(It,It+1,It+9,It+1,It+9+1,It+9)})}let W=th(O,V,J,it);W.setAttribute("aD",new ie(K,3));let Q=new zt(W,m);Q.receiveShadow=!0,Q.matrixAutoUpdate=!1,e.add(Q)}}let v=ia(new Wt({map:t.mur||null,normalMap:t.murN||null,roughness:.95,shadowSide:ye,color:new xt(1.2,1.18,1.16),normalScale:new ut(.7,.7),vertexColors:!!r.mury}),"",{},{},"mur"),M=ia(new Wt({color:11844027,roughness:.42,metalness:.75,side:ye}),"",{},{},"bar"),y=[],w={},b=(P,E,I,z,k,D)=>{let B=[],O=[],V=[],J=[],K=[];for(let[Q,ot]of z){let et=B.length/3,$=Math.hypot(Q[0]-ot[0],Q[1]-ot[1]);for(let ct=P;ct<=E;ct++){a.wez(ct,w);let vt=[];for(let Nt of[Q,ot]){let X=I*(w.hw+Nt[0]),ht=w.x-Math.sin(w.th)*X,rt=w.z+Math.cos(w.th)*X;vt.push([ht,w.y+w.bank*X+Nt[1],rt]),B.push(...vt[vt.length-1]);let dt=s.swiatlo(w.x-Math.sin(w.th)*I*w.hw,w.z+Math.cos(w.th)*I*w.hw);V.push(dt[0],dt[1])}let yt=I*(ot[1]-Q[1]),It=ot[0]-Q[0];if(O.push(...[0,1].flatMap(()=>[Math.sin(w.th)*yt/$,It/$,-Math.cos(w.th)*yt/$])),J.push(ct*D,Q[1]*D+Q[0],ct*D,ot[1]*D+ot[0]),ct<E){let Nt=et+(ct-P)*2;I<0?K.push(Nt,Nt+2,Nt+1,Nt+1,Nt+2,Nt+3):K.push(Nt,Nt+1,Nt+2,Nt+1,Nt+3,Nt+2)}}}let it=th(new Float32Array(B),new Float32Array(O),new Uint8Array(V),K);it.setAttribute("uv",new ie(new Float32Array(J),2));let W=new zt(it,k);W.castShadow=W.receiveShadow=!0,W.matrixAutoUpdate=!1,e.add(W)};if(r.mury)dg(s,e,v,_);else for(let P of[-1,1]){let E=new Uint8Array(a.n);for(let I=0;I<a.n-2;I++){let z=a.punkt(I,0,w),k=P*(z.hw+8),D=s.wys(z.x-Math.sin(z.th)*k,z.z+Math.cos(z.th)*k);E[I]=z.y-D>1.5?1:0}for(let[I,z]of r.mosty||[])E.fill(0,Math.floor(I)-1,Math.ceil(z)+2);for(let I=1,z=-99;I<a.n;I++)E[I]&&(I-z<16&&E.fill(1,z,I),z=I);for(let I=0;I<a.n-3;){if(!E[I]){I++;continue}let z=I;for(;z<a.n-3&&E[z];)z++;if(z-I>9)for(let k=I;k<z;){let D=a.agrafki.some(V=>Math.abs(V-k)<34),B=D?34:45+k*7919%60,O=Math.min(z,k+B);g[P].fill(2,k,O);{b(k,O,P,[[[.66,.42],[.58,.49]],[[.58,.49],[.58,.55]],[[.58,.55],[.65,.6]],[[.65,.6],[.58,.65]],[[.58,.65],[.58,.71]],[[.58,.71],[.66,.78]]],M,.5);for(let V=k;V<=O;V+=3)y.push([V,P])}k=O}I=z+1}}{let P=new Oe(.09,.95,.12),E=new qe(P,new Wt({color:9278100,roughness:.6,metalness:.5}),y.length),I=new Ot,z=new be,k=new U(0,1,0),D=new U(1,1,1);y.forEach(([B,O],V)=>{a.wez(B,w);let J=O*(w.hw+.74);I.compose(new U(w.x-Math.sin(w.th)*J,w.y+w.bank*J+.3,w.z+Math.cos(w.th)*J),z.setFromAxisAngle(k,-w.th),D),E.setMatrixAt(V,I)}),E.castShadow=!0,E.frustumCulled=!1,e.add(E)}for(let[P,E]of r.mosty||[]){for(let I of[-1,1])g[I].fill(2,Math.floor(P),Math.ceil(E));rg(s,e,P,E)}if(s.d.woda&&ag(s,e),r.tory&&og(s,e),r.slupy&&lg(s,e),i.brzeg=g,u){let P=t.ort0.image,E=1750,I=Math.round(E*P.height/P.width),z=document.createElement("canvas");z.width=E,z.height=I;let k=z.getContext("2d",{willReadFrequently:!0});k.drawImage(P,0,0,E,I);let D=k.getImageData(0,0,E,I).data,[B,O,V,J]=r.ort[0],K=it=>(it/255)**2.2;s.barwa=(it,W)=>{let Q=(Math.min(I-1,Math.max(0,Math.floor((W-O)/J*I)))*E+Math.min(E-1,Math.max(0,Math.floor((it-B)/V*E))))*4;return[K(D[Q]),K(D[Q+1]),K(D[Q+2])]}}let x=a.agrafki.filter(P=>P<a.meta).length;r.mury?fg(s,e):a.agrafki.forEach(P=>{if(P>a.meta)return;let E=Math.sign(a.wez(P,{}).k),I=document.createElement("canvas");I.width=I.height=128;let z=I.getContext("2d");z.fillStyle="#c4161c",z.fillRect(0,0,128,128),z.fillStyle="#f6f3ea",z.beginPath();for(let[V,J]of[[24,10],[62,10],[108,64],[62,118],[24,118],[70,64]])z.lineTo(E>0?V:128-V,J);z.fill();let k=new Ve(I);k.colorSpace=me,k.anisotropy=4;let D=a.wez(P-15,{}).th,B=[0,0,0,0,1,0].map(V=>new Wt(V?{map:k,roughness:.5}:{color:10132118})),O=new Wt({color:10133407,metalness:.6,roughness:.5});for(let V of[P-9,P-3,P+3]){let J=a.punkt(V,-E*(a.wez(V,{}).hw+1.7),{}),K=new he,it=new zt(new Oe(.85,.85,.04),B),W=new zt(new gn(.03,.03,2,8),O);it.position.y=1.25,W.position.set(0,.5,-.05),K.add(it,W),K.position.set(J.px,J.py-.1,J.pz),K.rotation.y=-D-Math.PI/2,K.traverse(Q=>{Q.castShadow=!0}),e.add(K)}}),i.ileAgrafek=x;let S=new Un({side:vn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:{t:{value:t.niebo},obr:{value:n.obrot},jas:{value:n.post?1.75:1}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform float obr, jas; void main(){ vec3 n = normalize(d); float u = atan(n.z,n.x)/6.2831853+.5+obr; float v = acos(clamp(n.y,-1.,1.))/3.14159265*2048./1100.; vec2 q = vec2(u, 1.-min(v,.995)); vec3 c = texture2D(t, q).rgb; gl_FragColor = vec4(c*jas,1.);
#include <colorspace_fragment>
  }`}),A=new zt(new Os(100,48,32),S);A.frustumCulled=!1,A.renderOrder=-1,e.add(A),e.fog=new Ua(11125470,o.las?1/9e3:1/17e3);let C=new ns(16773596,3.5);C.castShadow=!0,C.shadow.mapSize.set(n.cien,n.cien);let L=C.shadow.camera;return L.left=L.bottom=-38,L.right=L.top=38,L.near=1,L.far=220,C.shadow.bias=-6e-4,C.shadow.normalBias=.05,e.add(C,C.target,new Vs(12900596,11773326,1.25)),i.sun=C,i.klatka=(P,E,I)=>{f.value=I;let z=C.target.position;z.copy(P.position).addScaledVector(E,22),z.x=Math.round(z.x*4)/4,z.y=Math.round(z.y*4)/4,z.z=Math.round(z.z*4)/4,C.position.copy(z).addScaledVector(s.sun,110)},i.zegar=f,i}async function yg(s,t,e,n){let i=new Hs,r=Math.min(e?4:8,s.capabilities.getMaxAnisotropy()),a={},o={trawa:"aerial_grass_rock_Diffuse",trawaN:"aerial_grass_rock_nor_gl",skala:"rock_face_03_Diffuse",skalaN:"rock_face_03_nor_gl",piarg:"rocky_trail_Diffuse",piargN:"rocky_trail_nor_gl",asfalt:"asphalt_01_Diffuse",asfaltN:"asphalt_01_nor_gl",niebo:"niebo",...n.murki?{mur:"mur_stelvio_Diffuse",murN:"mur_stelvio_nor_gl"}:{},...n.las?{lisc:"brown_mud_leaves_01_Diffuse",liscN:"brown_mud_leaves_01_nor_gl",koraS:"pine_bark_Diffuse",koraB:"bark_brown_02_Diffuse"}:{}};(n.ort||[]).forEach((h,u)=>{o["ort"+u]=h}),await Promise.all(Object.entries(o).map(async([h,u])=>{let d=await i.loadAsync(`t/${u}.webp`);d.wrapS=d.wrapT=kn,d.anisotropy=r,h.endsWith("N")||(d.colorSpace=me),h.startsWith("ort")&&(d.wrapS=d.wrapT=_n),h==="niebo"&&(d.wrapT=_n,d.generateMipmaps=!1,d.minFilter=Te),a[h]=d,t()}));let l=await new Zc().loadAsync("t/niebo_1k.hdr");l.mapping=Ys;let c=new ta(s);return a.env=c.fromEquirectangular(l).texture,l.dispose(),c.dispose(),t(),a}function Mg(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new $t;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=vg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=vg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function vg(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?hn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ie(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Q1=new Float64Array(1),XE=new Int32Array(Q1.buffer);function Ed(s,t){if(t===$u)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Zr||t===Mo){let e=s.getIndex();if(e===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===Zr)for(let r=1;r<=n;r++)i.push(e.getX(0)),i.push(e.getX(r)),i.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(e.getX(r)),i.push(e.getX(r+1)),i.push(e.getX(r+2))):(i.push(e.getX(r+2)),i.push(e.getX(r+1)),i.push(e.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}function nh(s){let t=new Map,e=new Map,n=s.clone();return Sg(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=t.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Sg(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Sg(s.children[n],t.children[n],e)}var as=class extends fi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ld(e)}),this.register(function(e){return new zd(e)}),this.register(function(e){return new Nd(e)}),this.register(function(e){return new Vd(e)}),this.register(function(e){return new Wd(e)}),this.register(function(e){return new Xd(e)}),this.register(function(e){return new kd(e)}),this.register(function(e){return new Ud(e)}),this.register(function(e){return new Fd(e)}),this.register(function(e){return new Od(e)}),this.register(function(e){return new Pd(e)}),this.register(function(e){return new Bd(e)}),this.register(function(e){return new Dd(e)}),this.register(function(e){return new Gd(e)}),this.register(function(e){return new Hd(e)}),this.register(function(e){return new Cd(e)}),this.register(function(e){return new ih(e,de.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ih(e,de.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new qd(e)})}load(t,e,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=is.extractUrlBase(t);a=is.resolveURL(c,this.path)}else a=is.extractUrlBase(t);this.manager.itemStart(t);let o=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Bs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,a={},o={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Ag){try{a[de.KHR_BINARY_GLTF]=new Yd(t)}catch(u){i&&i(u);return}r=JSON.parse(a[de.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new tf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case de.KHR_MATERIALS_UNLIT:a[u]=new Id;break;case de.KHR_DRACO_MESH_COMPRESSION:a[u]=new jd(r,this.dracoLoader);break;case de.KHR_TEXTURE_TRANSFORM:a[u]=new Kd;break;case de.KHR_MESH_QUANTIZATION:a[u]=new $d;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function tS(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}function Ye(s,t,e){let n=s.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var de={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cd=class{constructor(t){this.parser=t,this.name=de.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new xt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],yn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ns(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new co(h),c.distance=u;break;case"spot":c=new lo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}},Id=class{constructor(){this.name=de.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(t,e,n){let i=[];t.color=new xt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],yn),t.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,me))}return Promise.all(i)}},Pd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ld=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ut(r,r)}return Promise.all(i)}},zd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Nd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Dd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},kd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new xt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],yn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,me)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Ud=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Fd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new xt().setRGB(r[0],r[1],r[2],yn),Promise.all(i)}},Od=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_IOR}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Bd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new xt().setRGB(r[0],r[1],r[2],yn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,me)),Promise.all(i)}},Hd=class{constructor(t){this.parser=t,this.name=de.EXT_MATERIALS_BUMP}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},Gd=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ye(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=Ye(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Vd=class{constructor(t){this.parser=t,this.name=de.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},Wd=class{constructor(t){this.parser=t,this.name=de.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},Xd=class{constructor(t){this.parser=t,this.name=de.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},ih=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},qd=class{constructor(t){this.name=de.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ii.TRIANGLES&&c.mode!==ii.TRIANGLE_STRIP&&c.mode!==ii.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let _=new Ot,m=new U,g=new be,v=new U(1,1,1),M=new qe(p.geometry,p.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),M.setMatrixAt(w,_.compose(m,g,v));let y=null;for(let w in l)if(w==="_COLOR_0"){let b=l[w];M.instanceColor=new Wn(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let x=M.geometry;y=new $t,y.name=x.name;for(let S in x.attributes)y.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)y.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)y.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),M.geometry=y}let b=l[w];y.setAttribute(w,new Wn(b.array,b.itemSize,b.normalized))}Xe.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Ag="glTF",Co=12,bg={JSON:1313821514,BIN:5130562},Yd=class{constructor(t){this.name=de.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ag)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Co,r=new DataView(t,Co),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===bg.JSON){let c=new Uint8Array(t,Co+a,o);this.content=n.decode(c)}else if(l===bg.BIN){let c=Co+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jd=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=de.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Jd[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=Jd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[t.attributes[h]],f=sa[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let _=f.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}u(f)},o,c,yn,d)})})}},Kd=class{constructor(){this.name=de.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},$d=class{constructor(){this.name=de.KHR_MESH_QUANTIZATION}},sh=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,p=t*c,_=p-c,m=-2*f+3*d,g=f-d,v=1-m,M=g-d+u;for(let y=0;y!==o;y++){let w=a[_+y+o],b=a[_+y+l]*h,x=a[p+y+o],S=a[p+y]*h;r[y]=v*w+M*b+m*x+g*S}return r}},eS=new be,Zd=class extends sh{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return eS.fromArray(r).normalize().toArray(r),r}},ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wg={9728:Fe,9729:Te,9984:jr,9985:sc,9986:po,9987:Yn},Eg={33071:_n,33648:Er,10497:kn},Td={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nS={CUBICSPLINE:void 0,LINEAR:zs,STEP:Ls},Ad={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iS(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),s.DefaultMaterial}function $s(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Oi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function sS(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function rS(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function aS(s){let t,e=s.extensions&&s.extensions[de.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Rd(e.attributes):t=s.indices+":"+Rd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Rd(s.targets[n]);return t}function Rd(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Qd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lS=new Ot,tf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new tS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Hs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ho(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return $s(r,o,i),Oi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let a=e[i].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[de.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(is.resolveURL(e.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let a=Td[i.type],o=sa[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new ie(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Td[i.type],c=sa[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,_,m;if(f&&f!==u){let g=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,M=e.cache.get(v);M||(_=new c(o,g*f,i.count*f/h),M=new Ds(_,f/h),e.cache.add(v,M)),m=new ms(M,l,d%f/h,p)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),m=new ie(_,l,p);if(i.sparse!==void 0){let g=Td.SCALAR,v=sa[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new v(a[1],M,i.sparse.count*g),b=new c(a[2],y,i.sparse.count*l);o!==null&&(m=new ie(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,S=w.length;x<S;x++){let A=w[x];if(m.setX(A,b[x*l]),l>=2&&m.setY(A,b[x*l+1]),l>=3&&m.setZ(A,b[x*l+2]),l>=4&&m.setW(A,b[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let i=this,r=this.json,a=r.textures[t],o=r.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=wg[d.magFilter]||Te,h.minFilter=wg[d.minFilter]||Yn,h.wrapS=Eg[d.wrapS]||kn,h.wrapT=Eg[d.wrapT]||kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Fe&&h.minFilter!==Te,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let a=i.images[t],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let _=f;e.isImageBitmapLoader===!0&&(_=function(m){let g=new ln(m);g.needsUpdate=!0,f(g)}),e.load(is.resolveURL(d,r.path),_,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Oi(d,a),d.userData.mimeType=a.mimeType||oS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[de.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[de.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[de.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new kr,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Pi,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Wt}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],a,o={},l=r.extensions||{},c=[];if(l[de.KHR_MATERIALS_UNLIT]){let u=i[de.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new xt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],yn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,me)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=ye);let h=r.alphaMode||Ad.OPAQUE;if(h===Ad.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ad.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==rn&&(c.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ut(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==rn&&(c.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==rn){let u=r.emissiveFactor;o.emissive=new xt().setRGB(u[0],u[1],u[2],yn)}return r.emissiveTexture!==void 0&&a!==rn&&c.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,me)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Oi(u,r),e.associations.set(u,{materials:t}),r.extensions&&$s(i,u,r),u})}createUniqueName(t){let e=Ne.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[de.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return Tg(l,o,e)})}let a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o],h=aS(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[de.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Tg(new $t,c,e),c.mode===ii.TRIANGLE_STRIP?d=d.then(f=>Ed(f,Mo)):c.mode===ii.TRIANGLE_FAN&&(d=d.then(f=>Ed(f,Zr))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?iS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let _=h[f],m=a[f],g,v=c[f];if(m.mode===ii.TRIANGLES||m.mode===ii.TRIANGLE_STRIP||m.mode===ii.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new Oa(_,v):new zt(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ii.LINES)g=new $i(_,v);else if(m.mode===ii.LINE_STRIP)g=new Us(_,v);else if(m.mode===ii.LINE_LOOP)g=new Ha(_,v);else if(m.mode===ii.POINTS)g=new Ga(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&rS(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),Oi(g,r),m.extensions&&$s(i,g,m),e.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&$s(i,u[0],r),u[0];let d=new he;r.extensions&&$s(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new on(Jr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new pi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Oi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ot;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Ba(o,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],_=f.target,m=_.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let M=0,y=d.length;M<y;M++){let w=d[M],b=f[M],x=p[M],S=_[M],A=m[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let C=n._createAnimationTracks(w,b,x,S,A);if(C)for(let L=0;L<C.length;L++)g.push(C[L])}let v=new ro(r,void 0,g);return Oi(v,i),v})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,lS)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new U().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Dr:c.length>1?h=new he:c.length===1?h=c[0]:h=new Xe,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Oi(h,r),r.extensions&&$s(n,h,r),r.matrix!==void 0){let u=new Ot;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new he;n.name&&(r.name=i.createUniqueName(n.name)),Oi(r,n),n.extensions&&$s(e,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(nh(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Rn||d instanceof ln)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){let a=[],o=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ss[r.path]===Ss.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(o);let h;switch(Ss[r.path]){case Ss.weights:h=Qi;break;case Ss.rotation:h=ts;break;case Ss.translation:case Ss.scale:h=xs;break;default:n.itemSize===1?h=Qi:h=xs;break}let u=i.interpolation!==void 0?nS[i.interpolation]:zs,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let _=new h(l[f]+"."+Ss[r.path],e.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Qd(e.constructor),i=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof ts?Zd:sh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cS(s,t,e){let n=t.attributes,i=new Ln;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=Qd(sa[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let _=Qd(sa[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new An;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Tg(s,t,e){let n=t.attributes,i=[];function r(a,o){return e.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Jd[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(t.indices!==void 0&&!s.index){let a=e.getDependency("accessor",t.indices).then(function(o){s.setIndex(o)});i.push(a)}return ue.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ue.workingColorSpace}" not supported.`),Oi(s,t),cS(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?sS(s,t.targets,e):s})}var ne=(s,t,e)=>new U(s,t,e);function Rg(s){let t=new he,e=new he;t.rotation.order="YXZ",s.add(t),t.add(e);let n=new Wt({color:1381914,roughness:.82}),i=new Wt({color:789518,roughness:.7}),r=new Wt({color:1711136,roughness:.32,metalness:.35}),a=new Wt({color:9409947,roughness:.28,metalness:.9}),o=new Wt({color:13120078,roughness:.28,metalness:.15}),l=.97;e.position.set(0,l,-.5);let h=(L,P,E,I=24)=>{let z=new zt(new io(new Fr(L),I,P,10),E);return z.castShadow=!0,z},u=[];e.add(h([ne(-.09,0,0),ne(.09,0,0)],.0158,r,4));for(let L of[-1,1]){e.add(h([ne(L*.08,0,0),ne(L*.15,0,-.002),ne(L*.195,-.002,-.02),ne(L*.207,-.008,-.065),ne(L*.212,-.035,-.098),ne(L*.216,-.08,-.098),ne(L*.22,-.118,-.06),ne(L*.222,-.13,-.01),ne(L*.224,-.13,.05)],.0162,n,40));let P=h([ne(L*.199,-.01,-.028),ne(L*.2085,.012,-.095),ne(L*.211,.03,-.135),ne(L*.211,.052,-.152)],.0195,i,16);P.scale.set(1,1,1),e.add(P);let E=new zt(new Os(.0205,14,10),i);E.position.set(L*.211,.054,-.153),e.add(E);let I=new he;I.position.set(L*.212,.022,-.15),I.add(h([ne(0,0,0),ne(L*.003,-.03,-.018),ne(L*.007,-.075,-.012),ne(L*.013,-.115,.008)],.0065,a,14)),e.add(I),u.push(I),e.add(h([ne(L*.195,-.006,-.05),ne(L*.12,-.045,-.1),ne(L*.04,-.06,-.07),ne(0,-.16,-.03)],.0024,i,20))}let d=h([ne(0,0,0),ne(0,-.004,.06),ne(0,-.012,.115)],.0175,r,8);e.add(d);let f=new zt(new gn(.019,.021,.05,18),r);f.position.set(0,-.02,.118),e.add(f);let p=document.createElement("canvas");p.width=200,p.height=280;let _=p.getContext("2d"),m=new Ve(p);m.colorSpace=me;let g=new he;g.position.set(0,.026,-.055),g.rotation.x=.42,g.add(new zt(new Oe(.056,.012,.086),i));let v=new zt(new qn(.047,.066),new rn({map:m,toneMapped:!1}));v.rotation.x=-Math.PI/2,v.position.y=.0065,g.add(v),e.add(g);let M=new he;M.position.set(0,.34-l,-.13);let y=new zt(new Hr(.327,.0135,10,64),i),w=new zt(new Hr(.298,.013,8,64),r);w.scale.z=.9,y.rotation.y=w.rotation.y=Math.PI/2,M.add(y,w);let b=[];for(let L=0;L<20;L++){let P=L/20*Math.PI*2;b.push(ne(0,0,0),ne(0,Math.sin(P)*.29,Math.cos(P)*.29))}M.add(new $i(new $t().setFromPoints(b),new Pi({color:10133669,transparent:!0,opacity:.5}))),y.castShadow=!0,e.add(M);for(let L of[-1,1])e.add(h([ne(L*.032,-.24,-.015),ne(L*.046,-.42,-.05),ne(L*.05,-.63,-.13)],.011,o,10));e.add(h([ne(0,-.04,.11),ne(0,-.24,0)],.021,o,6));let x=new zt(new Oe(.085,.04,.035),o);x.position.set(0,-.245,-.015),e.add(x),t.add(h([ne(0,.86,-.38),ne(0,.8,.1),ne(0,.79,.35)],.018,o,6));for(let L of[...t.children,...e.children])L!==e&&L!==g&&(L.visible=!1);let S=[],A={zegnij(){}};new as().loadAsync("m/dlon.glb").then(L=>{let P=z=>{let k=new he,D=z<0?L.scene:nh(L.scene),B={};D.updateMatrixWorld(!0),D.traverse(X=>{(X.isBone||X.name.includes("finger")||X.name.includes("thumb")||X.name==="wrist")&&(B[X.name]=X)}),D.traverse(X=>{if(!X.isMesh)return;X.frustumCulled=!1,X.castShadow=!0;let ht=X.geometry.attributes.position;if(!X.geometry.attributes.color){let rt=new Float32Array(ht.count*3),dt=new xt(1710879);for(let lt=0;lt<ht.count;lt++){let Xt=dt;rt.set([Xt.r,Xt.g,Xt.b],lt*3)}X.geometry.setAttribute("color",new ie(rt,3))}X.material=new Wt({vertexColors:!0,roughness:.72})});let O=new U(0,0,1),V={};for(let[X,ht]of[["index-finger",[.62,.85,.5]],["middle-finger",[1.05,1.25,.7]],["ring-finger",[1.15,1.35,.8]],["pinky-finger",[1.15,1.35,.8]]]){let rt=["phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].map(dt=>B[X+"-"+dt]);V[X]={ch:rt,p:rt.map(dt=>dt.position.clone()),q:rt.map(dt=>dt.quaternion.clone()),kc:ht}}let J=new be,K=new be,it=new U,W=(X,ht)=>{let rt=V[X];K.identity();for(let dt=0;dt<4;dt++)dt&&(it.copy(rt.p[dt]).sub(rt.p[dt-1]).applyQuaternion(K),rt.ch[dt].position.copy(rt.ch[dt-1].position).add(it)),dt<3&&K.multiply(J.setFromAxisAngle(O,rt.kc[dt]+ht*(dt===0?.18:.28))),rt.ch[dt].quaternion.copy(K).multiply(rt.q[dt])};for(let X in V)W(X,0);{let X=["metacarpal","phalanx-proximal","phalanx-distal","tip"].map(lt=>B["thumb-"+lt]||B["thumb-phalanx-"+lt]),ht=X.map(lt=>lt.position.clone()),rt=X.map(lt=>lt.quaternion.clone()),dt=new U(-.12,1,.18).normalize();K.identity();for(let lt=0;lt<4;lt++)lt&&(it.copy(ht[lt]).sub(ht[lt-1]).applyQuaternion(K),X[lt].position.copy(X[lt-1].position).add(it)),K.multiply(J.setFromAxisAngle(dt,[-.35,-.55,-.45,0][lt])),X[lt].quaternion.copy(K).multiply(rt[lt])}let Q=new Ot().makeBasis(ne(0,-1,0),ne(0,0,1),ne(-1,0,0));D.position.set(0,0,0);let ot=new he;ot.applyMatrix4(Q),D.position.set(.034,-.012,-.012),ot.add(D),k.add(ot),k.rotation.set(.3,-.1,.26),k.position.set(-.205,.066,-.083);let et=new he;et.scale.x=z<0?1:-1,et.add(k);let $=new Wt({color:12171186,roughness:.85}),ct=new Wt({color:1710879,roughness:.8}),vt=(X,ht,rt,dt,lt)=>{let Xt=X.distanceTo(ht),Dt=new zt(new gn(dt,rt,Xt,18,1),lt);return Dt.position.copy(X).lerp(ht,.5),Dt.quaternion.setFromUnitVectors(ne(0,1,0),ht.clone().sub(X).normalize()),Dt.scale.z=.86,Dt.castShadow=!0,Dt},yt=ne(-.214,.058,-.034),It=ne(-.226,.088,.03),Nt=ne(-.262,.075,.3);return S.push(et),et.position.set(0,-.225,-.06),et.add(vt(yt,It,.0275,.032,ct),vt(It,Nt,.033,.043,$)),e.add(et),W},E=P(-1),I=P(1);A.zegnij=(z,k)=>{E("index-finger",z),I("index-finger",k)}}).catch(L=>console.warn("d\u0142onie",L));let C=0;return{g:t,st:e,klamki:u,kolo:M,dlonie:A,zOczu(L){for(let P of S)P.visible=L},lic:{rysuj(L,P,E){L-C<.2||(C=L,_.fillStyle="#dfe5dc",_.fillRect(0,0,200,280),_.fillStyle="#10140f",_.textAlign="center",_.font='700 128px "Barlow Condensed", sans-serif',_.fillText(Math.round(P.v*3.6),100,118),_.font='600 26px "Barlow Condensed", sans-serif',_.fillText("km/h",100,146),_.fillRect(14,160,172,2),_.font='700 54px "Barlow Condensed", sans-serif',_.fillText((P.spadek*100).toFixed(0)+"%",52,216),_.fillText(Math.round(P.y/E),142,216),_.font='600 22px "Barlow Condensed", sans-serif',_.fillText("spadek",52,244),_.fillText("m n.p.m.",142,244),m.needsUpdate=!0)}}}}var rh=class{start(){if(this.c)return this.c.resume();queueMicrotask(()=>this.nagrania(this.lista||["muu1","muu2","dzwonki","koza","owca","silnik","autobus","klakson","klaksonbus","kamienie","gleba"]));let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=t.sampleRate*3,n=this.szum=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0),r=0;for(let u=0;u<e;u++)r=r*.97+(Math.random()*2-1)*.3,i[u]=r;let a=this.gl=t.createGain();a.gain.value=.8;let o=t.createDynamicsCompressor();a.connect(o),o.connect(t.destination);let l=(u,d,f,p)=>{let _=t.createBufferSource();_.buffer=n,_.loop=!0,_.playbackRate.value=p;let m=t.createBiquadFilter();m.type=u,m.frequency.value=d,m.Q.value=f;let g=t.createGain();return g.gain.value=0,_.connect(m),m.connect(g),g.connect(a),_.start(0,Math.random()*2),{fl:m,g}};this.wiatr=l("bandpass",420,.5,1),this.gwizd=l("bandpass",1500,3,1.3),this.opona=l("lowpass",260,.7,.8),this.klocek=l("bandpass",2600,9,2),this.szur=l("bandpass",900,.8,1.6),this.klik=t.currentTime;let c=this.ck=t.createBuffer(1,220,t.sampleRate),h=c.getChannelData(0);for(let u=0;u<220;u++)h[u]=(Math.random()*2-1)*Math.exp(-u/26)}klatka(t,e){let n=this.c;if(!n)return;let i=n.currentTime,r=e?t.v:0,a=(l,c)=>l.setTargetAtTime(c,i,.08),o=r/22;if(a(this.wiatr.g.gain,Math.min(2.1,o*o*(1.45-.4*t.tuck)*(1-.4*(t.oslona||0))*(.86+.28*Math.sin(i*2.3)*Math.sin(i*.71)))),a(this.wiatr.fl.frequency,300+r*34),a(this.gwizd.g.gain,Math.min(.5,o**3*.36)),a(this.gwizd.fl.frequency,900+r*50),a(this.opona.g.gain,Math.min(.7,r/26)),a(this.klocek.g.gain,e&&r>1?(t.przod*.28+t.tyl*.12)*Math.min(1,r/8):0),a(this.klocek.fl.frequency,1700+r*45),a(this.szur.g.gain,e?Math.min(1.4,(t.blokTyl?.9:0)+t.trzesie*(Math.abs(t.off)>t.p.hw?1.1:0)+t.otarcie*.8+(t.poslizg>.4?.5:0)):0),e&&r>1.5&&t.moc<5){let l=1/Math.min(170,r/2.1*22);for(this.klik=Math.max(this.klik,i);this.klik<i+.05;){let c=n.createBufferSource();c.buffer=this.ck;let h=n.createGain();h.gain.value=.1/(1+r*.05),c.connect(h),h.connect(this.gl),c.start(this.klik),this.klik+=l}}}swist(t,e,n=1100){let i=this.c;if(!i)return;let r=i.currentTime,a=i.createBufferSource(),o=i.createBiquadFilter(),l=i.createGain(),c=i.createStereoPanner();a.buffer=this.szum,o.type="bandpass",o.Q.value=1.1,o.frequency.setValueAtTime(n*1.5,r),o.frequency.exponentialRampToValueAtTime(n*.55,r+.16),l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(e,r+.035),l.gain.exponentialRampToValueAtTime(1e-4,r+.19),c.pan.value=t*.85,a.connect(o),o.connect(l),l.connect(c),c.connect(this.gl),a.start(r,Math.random()*2,.22)}serce(t,e){let n=this.c;if(!n||t<.03)return;let i=n.currentTime;if(!(i<(this.sT||0))){this.sT=i+60/e;for(let[r,a]of[[0,1],[.13,.62]]){let o=n.createOscillator(),l=n.createGain();o.frequency.setValueAtTime(74,i+r),o.frequency.exponentialRampToValueAtTime(38,i+r+.12),l.gain.setValueAtTime(1e-4,i+r),l.gain.exponentialRampToValueAtTime(t*a,i+r+.012),l.gain.exponentialRampToValueAtTime(1e-4,i+r+.17),o.connect(l),l.connect(this.gl),o.start(i+r),o.stop(i+r+.2)}}}async nagrania(t){this.b={};let e=this.c;await Promise.all(t.map(async n=>{try{this.b[n]=await e.decodeAudioData(await(await fetch(`d/${n}.mp3`)).arrayBuffer())}catch(i){console.warn("d\u017Awi\u0119k",n,i.message)}}))}graj(t,e=1,n=1){let i=this.c,r=this.b?.[t];if(!r)return;let a=i.createBufferSource(),o=i.createGain();a.buffer=r,a.playbackRate.value=n,o.gain.value=e,a.connect(o),o.connect(this.gl),a.start()}petla(t){let e=this,n,i;return{ust(r,a){let o=e.b?.[t];if(!n){if(!o||r<.01)return;n=e.c.createBufferSource(),n.buffer=o,n.loop=!0,i=e.c.createGain(),i.gain.value=0,n.connect(i),i.connect(e.gl),n.start(0,Math.random()*o.duration)}i.gain.setTargetAtTime(r,e.c.currentTime,.08),n.playbackRate.setTargetAtTime(a,e.c.currentTime,.1)},stop(){n&&(i.gain.setTargetAtTime(0,e.c.currentTime,.1),n.stop(e.c.currentTime+.6),n=null)}}}poziom(t,e,n=1){((this.tla??={})[t]??=this.petla(t)).ust(e,n)}trzask(){let t=this.c;if(!t)return;let e=t.currentTime,n=t.createBufferSource(),i=t.createBiquadFilter(),r=t.createGain();n.buffer=this.szum,n.playbackRate.value=2.4,i.type="bandpass",i.frequency.value=1900,i.Q.value=1.4,r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.5,e+.01),r.gain.setValueAtTime(.5,e+.05),r.gain.exponentialRampToValueAtTime(1e-4,e+.13),n.connect(i),i.connect(r),r.connect(this.gl),n.start(e,Math.random()*2,.16)}lup(){let t=this.c;if(!t)return;let e=t.createBufferSource();e.buffer=this.szum,e.playbackRate.value=.5;let n=t.createGain(),i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=700,n.gain.setValueAtTime(3,t.currentTime),n.gain.exponentialRampToValueAtTime(.001,t.currentTime+.9),e.connect(i),i.connect(n),n.connect(this.gl),e.start(0,0,1),this.graj("gleba",.9)}cisza(t){this.gl&&(this.gl.gain.value=t?0:.8)}};var Js=null,xi=new xt,ef=async s=>{let t=new Image;return t.src=`t/${s}.webp`,await t.decode(),t};function nf(s,t){let e=document.createElement("canvas");e.width=s.width,e.height=s.height;let n=e.getContext("2d");n.drawImage(s,0,0),t&&(n.globalCompositeOperation="source-in",n.fillStyle=t,n.fillRect(0,0,e.width,e.height));let i=new Ve(e);return i.flipY=!1,i.colorSpace=me,i.anisotropy=8,i}async function Lg(s=!1){let[t,e,n,i]=await Promise.all([new as().loadAsync("m/kolarz.glb"),ef("znak-kask"),ef("znak-rower"),ef("znak-plecy"),s&&lh()]);return Js={gl:t.scene,kask:e,rower:n,plecy:i},Js}function Po(s,t=null,{lekki:e=!1,numer:n=0,drugi:i=null,nogi:r=!1}={}){if(e)return xS(s,t??16184298,i,n);let a=new he,o=new he,l=new he,c=new he,h=nf(Js.kask),u={znak_l:h,znak_p:h,znak_rower:nf(Js.rower),znak_plecy:nf(Js.plecy,t?"#f6f3ea":null)};a.add(o,l),s.add(a),c.position.set(0,.34,-.629),o.add(c);for(let p of Js.gl.children){let _=p.clone();_.traverse(m=>{if(m.isMesh){if(m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,u[_.name]){m.material=new Wt({map:u[_.name],transparent:!0,depthWrite:!1,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),m.castShadow=!1;return}if(m.material=m.material.clone(),m.material.vertexColors=!0,t&&_.name==="kolarz_mat"){let g=m.geometry=m.geometry.clone(),v=g.attributes.color,M=g.attributes.position,y=new Float32Array(v.count*3),w=new xt(t);for(let b=0;b<v.count;b++){xi.setRGB(v.getX(b),v.getY(b),v.getZ(b));let x=Math.max(xi.r,xi.g,xi.b),S=Math.min(xi.r,xi.g,xi.b);x>.12&&(x-S)/x<.16&&xi.multiply(w),y.set([xi.r,xi.g,xi.b],b*3)}g.setAttribute("color",new ie(y,3))}}}),_.name.startsWith("kolo")?(_.position.sub(c.position),c.add(_)):(_.name.startsWith("rower")||_.name==="znak_rower"?o:l).add(_)}let d=r?pS(a):null,f=0;return{g:a,rower:o,czlowiek:l,zMna(p){l.visible=p},klatka(p,_){d?.(p,_),c.rotation.x-=_.v/.34*p,f+=(Jr.clamp(_.fi*2.2,-1,1)-f)*Math.min(1,p*6),l.position.x=f*.018,l.rotation.z=-f*.045}}}var aa=null,hS=null,lh=()=>hS??=new as().loadAsync("m/kolarz-lekki.glb").then(s=>{aa={};for(let t of s.scene.children)aa[t.name]=dS(t.geometry);return aa}),zg=s=>aa[s],[Ng,iT,Dg,sT,kg,rT,Ug,uS,Fg,Og]=[0,1,2,3,4,5,6,7,8,9],ah=[.97,.03],Zs={1:{k:[.72,-.05],a:[.36,.225],o:[.27,.1435]},[-1]:{k:[.795,-.235],a:[.395,-.075],o:[.27,-.2015]}},Cg=.3,Ig=.442,Io=(s,t,e)=>{let n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},Pg=(s,t)=>{let e=t[0]-s[0],n=t[1]-s[1],i=Math.hypot(e,n);return[e/i,n/i,i]};function Bg(s,t,e,n,i,r){if(n===Ug||n===uS||n===Fg)return;let a=n===Dg||t>1.06&&e<-.36&&Math.abs(s)<.1&&n!==Og;if(i[r*4+3]=a?.34:Io(-.62,.02,e),a||e<-.42||t>1)return;let o=Zs[s>0?1:-1],l=Pg(ah,o.k),c=Pg(o.k,o.a),h=((t-ah[0])*l[0]+(e-ah[1])*l[1])/l[2],u=l[0]+c[0],d=l[1]+c[1],f=Math.hypot(u,d);i[r*4]=Io(.04,.62,h)*Io(0,.04,Math.abs(s)),i[r*4+1]=Io(-.05,.05,((t-o.k[0])*u+(e-o.k[1])*d)/f),i[r*4+2]=n===kg||n===Ng&&t<.45?1:Io(-.03,.03,(t-o.a[0])*c[0]+(e-o.a[1])*c[1])}function dS(s){let t=s.attributes.position,e=s.attributes._czesc,n=t.count,i=new Float32Array(n*4),r=new Float32Array(n*2),a=new Float32Array(n*3),o=s.attributes.color;for(let l=0;l<n;l++){let c=e.getX(l);r[l*2]=c,r[l*2+1]=e.getY(l)/100;for(let h=0;h<3;h++)a[l*3+h]=o.getComponent(l,h)**2;Bg(t.getX(l),t.getY(l),t.getZ(l),c,i,l)}return s.setAttribute("aK",new ie(i,4)),s.setAttribute("aR",new ie(r,2)),s.setAttribute("color",new ie(a,3)),s.deleteAttribute("_czesc"),s}function fS(s,t){let e=s.attributes.position,n=e.count,i=new Float32Array(n*4),r=new Float32Array(n*2),a=t.startsWith("rower"),o=null;if(a){let l=new Int32Array(n).map((f,p)=>p),c=f=>{for(;l[f]!==f;)f=l[f]=l[l[f]];return f},h=new Map,u=s.index.array;for(let f=0;f<n;f++){let p=[e.getX(f),e.getY(f),e.getZ(f)].map(_=>Math.round(_*5e3)).join();h.has(p)?l[c(f)]=c(h.get(p)):h.set(p,f)}for(let f=0;f<u.length;f+=3)l[c(u[f])]=c(u[f+1]),l[c(u[f+1])]=c(u[f+2]);let d=new Map;for(let f=0;f<n;f++){let p=c(f),_=e.getY(f),m=e.getZ(f),g=d.get(p);g?(g[0]=Math.min(g[0],_),g[1]=Math.max(g[1],_),g[2]=Math.min(g[2],m),g[3]=Math.max(g[3],m)):d.set(p,[_,_,m,m])}o=f=>{let p=d.get(c(f));return Math.hypot((p[0]+p[1])/2-.27,(p[2]+p[3])/2+.029)<.012}}for(let l=0;l<n;l++){let c=e.getY(l),h=a?o(l)?Fg:Ug:t==="kolarz_polysk"?c>.6?Dg:kg:t==="znak_plecy"?Og:Ng;r[l*2]=h,Bg(e.getX(l),c,e.getZ(l),h,i,l)}return s.setAttribute("aK",new ie(i,4)),s.setAttribute("aR",new ie(r,2)),s}function pS(s){let t={iR:{value:new le},iA:{value:new xt},iB:{value:new xt},iN:{value:31}},e=new oa(0);return e.f=0,s.traverse(n=>{if(!n.isMesh)return;let i=Js.gl.children.find(r=>r.name===n.name||r.name===n.parent?.name)?.name||"";/^(kolarz_|rower_(polysk|metal)|znak_plecy)/.test(i)&&(n.geometry=fS(n.geometry.clone(),i),Gg(n.material,t,"pelny"),n.castShadow&&(n.customDepthMaterial=Vg(t)))}),(n,i)=>{e.klatka(n,i.v,i.spadek,{pedal:i.moc>20,fi:i.fi}),t.iR.value.set(e.f,Math.min(e.st,.049),0,0)}}var os=s=>`vec2(${s.map(t=>t.toFixed(4)).join(",")})`,Hg=`attribute vec4 aK; attribute vec2 aR; varying vec3 vRp; varying vec4 vRk;
#ifdef USE_INSTANCING
attribute vec4 iR; attribute vec3 iA, iB; attribute float iN;
#else
uniform vec4 iR; uniform vec3 iA, iB; uniform float iN;
#endif
varying vec3 vA, vB; varying float vN;
vec2 zm(vec2 a, vec2 b){ return vec2(a.x*b.x-a.y*b.y, a.x*b.y+a.y*b.x); }
vec2 zd(vec2 a, vec2 b){ return vec2(a.x*b.x+a.y*b.y, a.y*b.x-a.x*b.y)/dot(b,b); }
vec2 zo(float f){ return vec2(cos(f), -sin(f)); }
// iR: k\u0105t korby, stanie w peda\u0142ach 0..1, k\u0105t ko\u0142a, przechy\u0142 cia\u0142a
void ruch(inout vec3 p, inout vec3 n){
  vRp = p; vA = iA; vB = iB; vN = iN; float r = aR.x; vRk = vec4(step(8.5,r), step(1.5,r)*step(r,3.5), aR.y, step(1.5,r)*step(r,2.5)); float f = iR.x, st = iR.y, boki = 1.;
  if (r > 5.5 && r < 8.5) { if (r > 6.5) { bool ko = r < 7.5; vec2 o = ko ? vec2(.34,-.629) : ${os([.27,-.029])}, q = zo(ko ? iR.z : f); p.yz = o + zm(p.yz-o, q); n.yz = zm(n.yz, q); } }
  else {
    float s = p.x > 0. ? 1. : -1., a = f + (s > 0. ? 4.712389 : 1.570796); bool P = s > 0.; vec2 H0 = ${os(ah)}, K0 = P ? ${os(Zs[1].k)} : ${os(Zs[-1].k)}, A0 = P ? ${os(Zs[1].a)} : ${os(Zs[-1].a)}, O0 = P ? ${os(Zs[1].o)} : ${os(Zs[-1].o)};
    vec2 un = vec2(.105+.012*cos(2.*f), -.13)*st, H1 = H0 + un + vec2(.010*cos(a),0.), O1 = ${os([.27,-.029])} + .1725*vec2(cos(a), -sin(a));
    float pa = .22*cos(a)*cos(a) - .10*cos(a) + .10*st; vec2 qF = zo(pa), A1 = O1 + zm(A0-O0, qF), d = A1-H1; float D = length(d), k = max(1., D/${((Cg+Ig)*.992).toFixed(4)}), lu = ${Cg.toFixed(3)}*k, lp = ${Ig.toFixed(3)}*k, e = (lu*lu-lp*lp+D*D)/(2.*D); d /= D; vec2 K1 = H1 + d*e + vec2(-d.y,d.x)*sqrt(max(0.,lu*lu-e*e));
    vec2 qU = zd(K1-H1, K0-H0), qP = zd(A1-K1, A0-K0), t = p.yz + un*aK.w, m = n.yz; float ko = sin(f+.6);
    t = mix(t, H1+zm(p.yz-H0,qU), aK.x); t = mix(t, K1+zm(p.yz-K0,qP), aK.y); t = mix(t, A1+zm(p.yz-A0,qF), aK.z);
    m = mix(m, zm(m,normalize(qU)), aK.x); m = mix(m, zm(n.yz,normalize(qP)), aK.y); m = mix(m, zm(n.yz,qF), aK.z); p.yz = t; n.yz = m; float nog = max(aK.x,max(aK.y,aK.z));
    p.x += (1.-nog)*aK.w*(iR.w*(.018+.05*(p.y-.9)) - ko*(.012+.03*st)); boki = mix(1.-smoothstep(0.,.5,aK.w), mix(.25,mix(.7,1.,aK.z),aK.y), nog);
  }
  float w = boki*(.015+.095*st)*sin(f+.6)*step(.05,st); p.xy = vec2(p.x*cos(w)-p.y*sin(w), p.x*sin(w)+p.y*cos(w));
}`,ra=null,oh=[11,24,37,52,68,73,81,95,102,115,126,133,141,154,162,177,183,191,204,213,12,25,38,53,69,74,82,96,103,116,127,0];function mS(){if(ra)return ra;let s=document.createElement("canvas");s.width=1024,s.height=384;let t=s.getContext("2d");return t.textAlign="center",t.textBaseline="middle",oh.forEach((e,n)=>{let i=n%8*128,r=Math.floor(n/8)*96;t.fillStyle=e?"#f6f3ea":"#fff",t.fillRect(i,r,128,96),t.fillStyle="#12151c",t.font='700 92px "Barlow Condensed", sans-serif',e&&t.fillText(e,i+64,r+53,112)}),ra=new Ve(s),ra.colorSpace=me,ra.anisotropy=8,ra}function Gg(s,t,e,n){return s.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+Hg).replace("#include <beginnormal_vertex>","vec3 objectNormal = normal, pozR = position; ruch(pozR, objectNormal);").replace("#include <begin_vertex>","vec3 transformed = pozR;"),n?.(i)},s.customProgramCacheKey=()=>e,s}function Vg(s){let t=new Vr;return t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+Hg).replace("#include <begin_vertex>","vec3 transformed = position, nieN = vec3(0.,1.,0.); ruch(transformed, nieN);")},t.customProgramCacheKey=()=>"kolarz-cien",t}function sf(s={}){let t={tN:{value:mS()},...s},e=new Wt({vertexColors:!0,roughness:.7,metalness:.04,side:ye});return Gg(e,t,"lekki",n=>{n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRp, vA, vB; varying vec4 vRk; varying float vN; uniform sampler2D tN;`).replace("#include <color_fragment>",`
      vec3 kB = vColor.rgb; { // koszulka w kolorze, r\u0119kawy i pas w drugim; na dole plec\xF3w bia\u0142y numer
        float rek = step(vRp.z,-.235)*step(-.605,vRp.z)*max(step(.145,abs(vRp.x)), step(vRp.y,1.10)), pas = step(abs(vRp.z+.235),.032), gl = step(abs(vRp.x),.018); vec3 str = mix(vA, vB, max(rek, pas)), ka = mix(vA, vB, gl);
        float spod = 1.11-.75*max(0.,-vRp.z-.01)-vRp.y; spod = smoothstep(-.0015,.0015,spod)*step(-.42,vRp.z); kB = mix(kB, kB*mix(str*1.12, vec3(.019,.019,.021), spod), step(.5,vRk.x)); kB = mix(kB, kB*mix(vA,ka,vRk.w)*1.1, step(.5,vRk.y));
        vec2 q = vec2(vRp.x/.150+.5, (-vRp.z-.015)/.115); if (vRk.x > .5 && vRp.y > 1.0 && vN < 30.5 && q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { float i = floor(vN+.5); kB = texture2D(tN, (vec2(mod(i,8.), 3.-floor(i/8.))+q)/vec2(8.,4.)).rgb*.92; }
      } diffuseColor.rgb *= kB;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vRk.z, .2, 1.);")}),{m:e,g:Vg(t)}}var oa=class{constructor(t=Math.random()){this.f=t*6.28,this.z=t,this.st=0,this.k=0,this.zg=0,this.t=t*40}klatka(t,e,n,{atak:i=!1,slaby:r=!1,fi:a=0,pedal:o=null}={}){let l=o??(e>.4&&(n>-.012||e<6||i&&e<13)&&Math.abs(a)<.3),c=l&&n>.035&&!r&&Math.sin((this.t+=t)*.34+this.z*20)>.72;l?this.f+=t*6.283*Math.min(1.75,Math.max(.75,e/3.5*(r?.8:1))):this.f+=(Math.ceil(this.f/Math.PI-.02)*Math.PI-this.f)*Math.min(1,t*4);let h=l?i?1:c?.8:r?.22:.1:0;return this.st+=(h-this.st)*Math.min(1,t*3),this.k=(this.k+e/.34*t)%6.2832,this.zg+=(Math.min(1,Math.max(-1,a*2.2))+(r&&l?Math.sin(this.f)*.8:0)-this.zg)*Math.min(1,t*6),this.f>628.3&&(this.f-=628.3185),this}},gS=0;function xS(s,t,e,n){n||=oh[gS++%10];let i=new he,r=new xt(t),a=new oa,o={iR:{value:new le},iA:{value:r},iB:{value:e===null?r.clone().lerp(new xt(16184298),.85):new xt(e)},iN:{value:Math.max(0,oh.indexOf(n)<0?31:oh.indexOf(n))}},{m:l,g:c}=sf(o),h=new zt(new $t,l);return h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,h.customDepthMaterial=c,i.add(h),s.add(i),aa?h.geometry=aa.bliski:(h.visible=!1,lh().then(u=>{h.geometry=u.bliski,h.visible=!0})),{g:i,rower:h,czlowiek:h,krok:a,zMna(u){h.visible=u},klatka(u,d){a.klatka(u,d.v,Math.tan(i.rotation.x/.95),{atak:d.atak,slaby:d.slaby,fi:d.fi,pedal:d.moc===void 0?null:d.moc>20}),o.iR.value.set(a.f,a.st,a.k,a.zg)}}}var $n=(s,t,e)=>Math.min(e,Math.max(t,s)),ch=class{constructor(t,e,n){this.dr=t,this.id=n,this.poz=0;try{this.poz=$n(+localStorage.getItem(`zjazd.${n}.rywal`)||0,-4,10)}catch{}e&&(this.k=Po(e,10228278),this.k.g.rotation.order="YXZ"),this.p={},this.q={},this.nowa(4)}nowa(t){this.s=Math.min(this.dr.meta-1,t+16),this.off=-.6,this.v=0,this.fi=0,this.vf=0,this.t=null,this.sily=1,this.atak=this.slaby=!1,this.klatka(0,null,0,!1)}wynik(t){this.poz=$n(this.poz+(t?1:-1),-4,10);try{localStorage.setItem(`zjazd.${this.id}.rywal`,this.poz)}catch{}}klatka(t,e,n,i){let r=this.dr;if(i&&t>0){r.wez(this.s,this.p);let l=this.s-e.s,c=-9.81*Math.sin(Math.atan(this.p.spadek))-.5*.27*this.v*this.v/80-.05,h=this.poz,u=$n(1+h/4,0,1),d=l>-5&&l<15&&e.v>4;this.sily<=0?this.slaby=!0:this.sily>.45&&(this.slaby=!1),this.atak=d&&!this.slaby,this.sily=$n(this.sily+t*(this.atak?-1/(10.6+h*.8):this.slaby?1/22:l>18?1/45:1/90),0,1);let f=l<-5?$n(-l/40,.3,1):0,p=(.94+.02*h)*(this.atak?1.1:this.slaby?.9:1)*(1+.17*f),_=Fi(r,this.s+2,6.4,4)*p,m=((this.slaby?110:282+6*h-(115-5*h)*$n(this.s/r.meta*1.25-.25,0,1))+(this.atak?60:0)*u+f*70*u-45*(1-u))*$n(1-(this.v-16)/6,0,1),g=this.v+(c+m/80/Math.max(this.v,2.4))*t;this.v=Math.max(0,g>_?Math.max(_,this.v-6.5*t):g);{let w=36+3*h;l>w&&(this.v=Math.min(this.v,Math.max(3.5,Math.min(_,17)*(e.akt>0?.4:.78),e.v*(1-$n((l-w)/110,0,.35))+.9)))}this.s+=this.v*t,r.wez(this.s+6+this.v*.5,this.q);let v=$n(this.q.k*16,-1,1)*(this.p.hw-1.1);if(Math.abs(l)<9&&Math.abs(v-e.off)<1.25){let w=e.off>0?-1:1;v=e.off+w*1.5}v=$n(v,-(this.p.hw-.6),this.p.hw-.6);let M=$n((v-this.off)*1.3,-1.7,1.7);this.off+=M*t*Math.min(1,this.v/5);let y=Math.atan(this.v*this.v*this.p.k/9.81)*.9+M*.07;this.fi+=($n(y,-.8,.8)-this.fi)*Math.min(1,t*7),this.t===null&&this.s>=r.meta&&(this.t=n),e.oslona=$n(e.oslona+((l>1.5&&l<16&&Math.abs(this.off-e.off)<1?1:0)-e.oslona)*t*3,0,1)}let a=r.punkt(this.s,this.off,this.p);if(!this.k)return;let o=this.k.g;o.visible=!e||Math.abs(this.s-e.s)<260,o.position.set(a.px,a.py,a.pz),o.rotation.set(Math.atan(a.spadek)*.95,-a.th-Math.PI/2,-this.fi),this.k.klatka(t,this)}};var Be=(s,t,e)=>Math.min(e,Math.max(t,s)),hh=(s,t,e)=>s+(t-s)*e,_S=[{id:"kozica",nazwa:"Kozica",kogo:"Kozic\u0119",ich:"j\u0105",typ:"goral",kolor:14172959,dol:.785,wpadka:.12},{id:"swistak",nazwa:"\u015Awistak",kogo:"\u015Awistaka",ich:"go",typ:"goral",kolor:3112271,dol:.765,wpadka:.12},{id:"kamikadze",nazwa:"Kamikadze",kogo:"Kamikadze",ich:"go",typ:"zjazdowiec",kolor:14723085,dol:.93,wpadka:.6},{id:"kula",nazwa:"Kula",kogo:"Kul\u0119",ich:"j\u0105",typ:"zjazdowiec",kolor:2056112,dol:.862,wpadka:.3},{id:"zegarek",nazwa:"Zegarek",kogo:"Zegarka",ich:"go",typ:"wszechstronny",kolor:8011672,dol:.815,wpadka:.08}],yi={grupa:5.2,luz:.3,poscig:.035,peleton:45,naSzczycie:25,naMecie:13},Nn=s=>{s=Math.max(1,Math.round(s));let t=s%10,e=s%100;return s===1?"sekund\u0119":t>1&&t<5&&(e<10||e>20)?`${s} sekundy`:`${s} sekund`},yS=["","pierwsze","drugie","trzecie","czwarte","pi\u0105te","sz\xF3ste"],uh=class{constructor(t,e,{id:n,szczyt:i,typ:r,zrob:a,ziarno:o}={}){this.dr=t,this.id=n,this.szczyt=i,this.typ=(typeof r=="string"?Kn[r]:r)||Kn.wszechstronny,this.ziarno=o,this.p={},this.q={},this.poz=0;try{this.poz=Be(+localStorage.getItem(`zjazd.${n}.poziom`)||0,-4,10)}catch{}let l=t.n,c=t.d;this.vb=new Float32Array(l),this.sr=new Float32Array(l);for(let h=0;h<l;h++){this.vb[h]=Fi(t,h+2,6.4,4);let u=Math.max(0,h-12),d=Math.min(l-1,h+12);this.sr[h]=(c[d*7+1]-c[u*7+1])/(d-u)}this.wz=this.wzorzec(),this.ja={id:"gracz",nazwa:"Ty",typ:this.typ.id,kolor:16184298,gracz:!0,cz:new Float32Array(l)},this.ry=_S.map(h=>{let u=e&&a?a(e,h.kolor,h.typ==="goral"):null;return u&&(u.g.rotation.order="YXZ"),{...h,k:u,T:Kn[h.typ],gracz:!1,cz:new Float32Array(l)}}),this.jada=[this.ja,...this.ry],this.kolej=[...this.jada],this.nowy(4,null)}wzorzec(){let t=new Float32Array(this.dr.n),e=Kn.wszechstronny,n=.04,i=this.szczyt,r=6;for(let a=0;i<this.dr.n-2&&a<1500;a+=n){let o=Math.floor(i),l=this.dr.d[o*7+8]-this.dr.d[o*7+1],c=this.vb[o]*.84,h=r<c-1.5&&r<14?e.tempo:0;r=Math.max(3,Math.min(c<r?Math.max(c,r-6.5*n):c,r+(-9.81*Math.sin(Math.atan(l))-.049+h/r/e.waga-.5*(e.cda-e.tuck*.6)*r*r/e.waga)*n)),i+=r*n;for(let u=o;u<=i&&u<t.length;u++)t[u]=r}return t}los(){return(this.z=this.z*16807%2147483647)/2147483647}ok(t,e){return t+(e-t)*this.los()}nowy(t,e,n=this.ziarno){this.z=n?1+n*7919%2147483645:1+Math.floor(Math.random()*2147483645);for(let c=0;c<5;c++)this.los();this.start=t,this.czas=0,this.premia=null,this.kom=[],this.ostR=-9,this.wyn=null,this.zryw=null,this.mocno=0,this.slad={pust:null,kolo:0,pod:0,upadki:[],nogiSz:1},this.ja.typ=this.typ.id,this.byl={};let i=this.typ,r=this.szczyt-t,a=-1;this.stromo=t+r*.55;for(let c=Math.round(t+r*.42);c<t+r*.72;c++){let h=0;for(let u=0;u<80;u+=8)h+=this.sr[Math.min(this.dr.n-1,c+u)];h>a&&(a=h,this.stromo=c)}let o={swistak:[4.4,-1.7],kozica:[7.4,.1],kamikadze:[9.4,-1.4],kula:[11.8,.05],zegarek:[14,-1.1]};for(let c of this.jada){let[h,u]=o[c.id]||[0,0];Object.assign(c,{s:t+h,v:e?e.v:0,off:1.4+u+(c.gracz?0:this.ok(-.1,.1)),fi:0,vf:0,atak:!1,slaby:!1,nogi:1,t:null,tSzczyt:null,korba:this.los()*6,moc:0,tuck:0,oslona:0,spadek:0,miejsce:1,strata:0}),c.do=Math.floor(c.s);for(let d=0;d<=c.do;d++)c.cz[d]=(d-c.s)/5.3}e&&(this.ja.s=e.s,this.ja.off=e.off);let l=this.ok(-.07,.045);for(let c of this.ry)Object.assign(c,{tryb:"grupa",ile:this.ok(0,5),zmianaPo:this.ok(11,16),strona:0,tS:0,cel:null,dno:this.los()<.2?0:this.ok(.08,.2),zegarR:0,widzi:0,forma:c.dol+l+this.ok(-.025,.025)+.014*this.poz,dl:0,falaT:0,fala:1,blad:this.los()<.55?this.ok(.12,.9):9,luz:c.typ==="goral"?this.ok(0,4):this.ok(0,7),kryzys:9,przestrzal:this.los()<c.wpadka?this.ok(.08,.9):9,stoi:0,sprint:this.ok(.1,.35),ustap:0,plan:this.plan(c,r)});this.los()<.75&&(this.ry[[0,0,1,1,4][Math.floor(this.los()*5)]].kryzys=this.ok(.2,.55)),this.peloton={s:t-yi.peleton*5.3,v:5.3,sek:yi.peleton,zlapal:!1},this.progi=[30,20,10],this.klasa=1}plan(t,e){let n=this.start,i=this.szczyt;return t.id==="kozica"?[{s:this.stromo+this.ok(-35,35),dl:this.ok(20,27)},{s:i-this.ok(70,120),dl:15}]:t.id==="swistak"?[...this.los()<.3?[{s:n+e*this.ok(.24,.34),dl:9}]:[],{s:i-this.ok(130,200),dl:30}]:t.id==="kamikadze"?[{s:i+this.ok(5,40),dl:this.ok(9,14)}]:t.id==="kula"?[{s:i+this.ok(60,260),dl:this.ok(8,12)}]:[]}klatka(t,e,n,i){let r=this.ja;if(e&&(r.s=e.s,r.v=e.v,r.off=e.off,r.nogi=e.nogi,r.fi=e.fi,r.moc=e.moc,r.slaby=!!e.pusto),i&&t>0&&e){let a=Math.ceil(t/.021),o=t/a;for(let l=1;l<=a;l++)this.krok(o,e,n-t+o*l);this.sledz(t,e,n)}else if(e&&this.czas===0)for(let a of this.ry)a.v=e.v;for(let a of this.ry){if(!a.k)continue;let o=this.dr.punkt(a.s,a.off,this.p),l=a.k.g;l.visible=Math.abs(a.s-r.s)<420,l.position.set(o.px,o.py,o.pz),l.rotation.set(Math.atan(o.spadek)*.95,-o.th-Math.PI/2,-a.fi),a.k.klatka(t,a)}}krok(t,e,n){let i=this.kolej,r=this.ja,a=this.dr;this.czas=n;for(let u=1;u<i.length;u++){let d=i[u],f=u;for(;f>0&&i[f-1].s<d.s;f--)i[f]=i[f-1];i[f]=d}let o=null,l=0;for(let u of this.ry){let d=u.s-r.s,f=Math.abs(u.off-r.off);d>1.2&&f<1.05&&(l=Math.max(l,Be((5+r.v*.7-d)/3,0,1))),d>.5&&d<9&&(f<.85||u.tryb==="zmiana"&&f<1.9&&d<5)&&(!o||d<o.m)&&(o={v:u.v,m:d})}e.oslona=Be(e.oslona+(l-e.oslona)*t*3,0,1),e.kolo=o;let c=this.typ,h=e.moc>hh(c.tempo,c.moc,.5)&&r.s<this.szczyt;this.mocno=h?this.mocno+t:0,r.atak=this.mocno>.4,this.mocno>1&&!(this.zryw?.kto===r&&n-this.zryw.t<9)&&(this.zryw={kto:r,t:n});for(let u of this.ry)this.jedz(u,t,n,e);for(let u of this.ry){let d=u.s-r.s;d>0&&d<1.75&&Math.abs(u.off-r.off)<.5&&e.v>u.v&&(e.v>u.v+1.2&&(e.otarcie=Math.max(e.otarcie,.5)),e.v=Math.max(u.v,e.v-14*t));let f=r.off-u.off,p=.5-Math.abs(f);if(Math.abs(d)<1.5&&p>0&&Math.abs(r.off)<a.wez(r.s,this.q).hw){let _=Math.sign(f||1)*Math.min(p,1.6*t);e.x-=Math.sin(this.q.th)*_,e.z+=Math.cos(this.q.th)*_,r.off+=_,e.otarcie=Math.max(e.otarcie,.3)}}for(let u of this.jada){let d=Math.min(a.n-1,Math.floor(u.s));for(;u.do<d;)u.cz[++u.do]=n;u.tSzczyt===null&&u.s>=this.szczyt&&(u.tSzczyt=n,(this.premia||=[]).push({nazwa:u.nazwa,kolor:u.kolor,gracz:u.gracz}),u.gracz&&this.naSzczycie()),u.t===null&&u.s>=a.meta&&(u.t=n)}this.gon(t,n)}jedz(t,e,n,i){let r=this.dr,a=r.wez(t.s,this.p),o=Math.min(r.n-1,Math.floor(t.s)),l=t.T,c=this.ja,h=a.spadek;t.spadek=h;let u=null,d=1e9,f=1e9;for(let E of this.jada){if(E===t)continue;let I=E.s-t.s;I>0&&I<d?(d=I,u=E):I<=0&&!E.gracz&&-I<f&&(f=-I)}let p=t.s-c.s,_=t.s>this.szczyt||h<-.02,m=c.t===null&&t.s>c.s?n-this.kiedy(t,c.s):0;t.slaby=t.nogi<Md[t.slaby?1:0],t.falaT-=e,t.falaT<=0&&(t.falaT=this.ok(4,8),t.fala=this.ok(.975,1.02));let g=i.akt>0?Be((m-t.luz)/12,0,1)*(t.s>this.szczyt?Be((1.07-this.klasa)/.1,0,1):1):0,v=c.t===null&&t.s<c.s&&this.miejsce===1?Be(4-(n-this.kiedy(c,t.s))/4,0,1):0,M=0,y=60,w,b=!1,x;if(t.t!==null)y=Math.max(4.5,this.vb[o]*.8-(t.s-r.meta)*.06),w=1.2;else if(_){let E=(t.s-this.szczyt)/(r.meta-this.szczyt),I=(t.forma+yi.poscig*v-(E>t.kryzys?.18:0))*t.fala*(1-yi.luz*g);E>t.blad&&(t.blad=9,t.dl=this.ok(2.2,3.6),t.zle=!0),t.dl>0?(t.dl-=e,I*=.72):t.zle=!1,E>t.przestrzal&&this.vb[o]<8.5&&(t.przestrzal=9,t.stoi=this.ok(2.6,4.4),t.szer=-Math.sign(a.k||1),Math.abs(p)<160&&this.mow("zjazd",p>0?`${t.nazwa} szeroko w agrafce. Teraz!`:`${t.nazwa} za szeroko w agrafce, masz chwil\u0119 spokoju.`,2)),this.atakuj(t,e,n),t.atak&&(I*=1.03),y=this.vb[o]*I;let z=t.atak?0:t.sprint+.25*g;t.stoi>0&&(t.stoi-=e,y=Math.min(y,2.2)),M=t.v<y-1.5&&t.v<l.obroty+2&&t.nogi>z?1:0,b=!0,w=Be(r.wez(t.s+6+t.v*.5,this.q).k*16,-1,1)*(a.hw-1.1),t.stoi>0&&(w=t.szer*(a.hw-.6))}else{this.atakuj(t,e,n),this.reaguj(t,n),y=this.vb[o]*.97;let E=(t.s-this.start)/(this.szczyt-this.start),I=d>9||u.tryb==="zmiana";if(w=Be(1.1-this.dr.wez(t.s+7,this.q).k*5,-(a.hw-.9),a.hw-.9),t.tryb==="atak")M=1,b=!0;else if(t.tryb==="goni"){let z=t.cel.s-t.s;t.nogi<t.dno||z>42||n-t.odK>40?t.tryb="tempo":(M=z>2.4?Be((z-2.4)*.35+(t.cel.v-t.v)*.8,0,1):0,b=u!==t.cel||z>5,z<4&&!t.cel.atak&&n-t.odK>5&&(t.tryb="tempo"))}else t.tryb==="zmiana"?(t.ile+=e,(f>7&&d>2.3&&(p>3||p<0)&&Math.abs(t.off-u?.off)<.6||t.ile>14)&&(t.tryb="grupa",t.ile=0),f<7?w-=1.6:p>0&&p<3.4?w=t.off:u&&(w=u.off)):t.tryb==="grupa"?(I?(t.ile+=e,t.ile>t.zmianaPo&&f<5&&(t.tryb="zmiana",t.ile=0,t.zmianaPo=this.ok(11,16))):t.ile=0,(t.id==="zegarek"&&E>.3||d>14&&d<160)&&(t.tryb="tempo")):t.tryb==="tempo"&&(b=!0);if(M===0&&!I&&t.tryb!=="zmiana"){let z=u.v-t.v+(d-2.4)*.5;z>0&&t.nogi>.3&&d<9&&(M=Be(z*.5,0,.4)),u.v<t.v-.1&&d<4?t.zegarR+=e:t.zegarR=Math.max(0,t.zegarR-e*.5),u.gracz&&u.v<this.wGrupie(l,t.s)-.3&&d<5&&(b=!0)}else t.zegarR=0}x=Sd(l,t.nogi,M,t.v,h,t.slaby)*(_?1:1+.006*this.poz-.05*g),!_&&M===0&&(t.tryb==="grupa"&&t.v>4&&(x=Math.min(x,l.waga*yi.grupa)),t.tryb==="zmiana"&&(x=Math.min(x,l.waga*yi.grupa*.86))),this.poprzek(t,e,w,a,_,b,u,d,i),t.ustap&&(y=Math.min(y,Math.max(3,t.v-t.ustap)));let S=0;for(let E of this.jada){let I=E.s-t.s;if(E===t||I<=0||I>16)continue;let z=Math.abs(E.off-t.off);z<1.05&&(S=Math.max(S,Be((5+t.v*.7-I)/3,0,1))),z<.78&&(y=Math.min(y,Math.max(0,E.v+(I-2.1-(_?E.v*.06:0))*(I<2.1?2.5:.9))))}t.oslona+=(S-t.oslona)*Math.min(1,e*3),t.tuck+=((_&&t.v>11&&t.v<y-.5&&!M?1:0)-t.tuck)*Math.min(1,e*3),t.v>y&&(x*=Be(1-(t.v-y)*3,0,1));let A=Math.atan(h),C=-9.81*Math.sin(A)+Math.min(x/Math.max(t.v,2.5)/l.waga,3.2)-.5*(l.cda-l.tuck*t.tuck)*(1-.32*t.oslona)*t.v*t.v/l.waga-.049*Math.cos(A),L=t.v+C*e;t.v=Math.max(0,L>y?Math.max(y,t.v-6.5*e):L),t.nogi=bd(l,t.nogi,x,t.oslona,e),t.moc=x,x>20&&(t.korba+=e*wd(t.v)*Math.PI*2),t.s=Math.min(r.n-3,t.s+t.v*e);let P=Math.atan(t.v*t.v*a.k/9.81)*.9+t.vf*.07;t.fi+=(Be(P,-.8,.8)-t.fi)*Math.min(1,e*7)}wGrupie(t,e){return yi.grupa/(9.81*Math.max(.01,this.sr[Math.floor(e)])+.1)}atakuj(t,e,n){if(t.atak){t.zostalo-=e,(t.zostalo<=0||t.nogi<t.dno||t.typ==="goral"&&t.s>this.szczyt+15)&&(t.atak=!1,t.tryb="tempo");return}let i=t.plan[0];!i||t.s<i.s||(t.plan.shift(),!(t.nogi<.35)&&(t.atak=!0,t.tryb="atak",t.zostalo=i.dl,t.s<this.szczyt&&(this.zryw={kto:t,t:n}),this.mowAtak(t)))}reaguj(t,e){let n=this.zryw;if(!n||n.kto===t||n===t.zr)return;if(t.tz!==n){t.tz=n,t.zegarT=e+this.ok(.5,1.3);return}if(e<t.zegarT||(t.zr=n,t.atak))return;let i=n.kto.s-t.s,r=(t.s-this.start)/(this.szczyt-this.start);if(i<-6||i>40)return;let a=t.typ==="goral"?t.nogi>.5?.7:.15:t.typ==="zjazdowiec"?t.nogi>.6&&r>.72?.25:.08:.1;this.los()<a?(t.tryb="goni",t.cel=n.kto,t.odK=e,t.dno=this.ok(.15,.4)):t.tryb!=="zmiana"&&(t.tryb="tempo")}poprzek(t,e,n,i,r,a,o,l,c){let h=this.ja,u=i.hw-.55,d=-u,f=u;if(t.tS-=e,!r&&o&&l<9&&!a&&o.tryb!=="zmiana"&&(n=o.off),o&&l<3.5+Math.max(0,t.v-o.v)*1.6+(a?1.5:0)&&(a||o.tryb==="zmiana")&&Math.abs(n-o.off)<1.15){if(t.tS<=0||!t.strona){let v=o.off+u,M=u-o.off,y=t.off<o.off?-1:1;(y<0?v:M)<1.1&&(y=-y);for(let w of this.jada)if(w!==t&&w!==o&&Math.abs(w.s-t.s-1)<3.5&&Math.abs(w.off-o.off-y*1.15)<.8){y=-y;break}(y<0?v:M)>=1?(t.strona=y,t.tS=1.6):t.strona=0}n=t.strona?o.off+t.strona*1.2:o.off}else t.tS<=0&&(t.strona=0);let p=t.s-h.s;if(p>0&&p<(r?9:4.5)&&c.v>t.v+(r?-.5:.5)&&Math.abs(n-h.off)<1.2){let v=h.off>0?-1:1;n=h.off+(Math.abs(t.off-h.off)>.5?Math.sign(t.off-h.off):v)*1.3}let _=0;for(let v of this.jada){if(v===t)continue;let M=v.s-t.s,y=t.off-v.off;if(M>2.1||M<(v.gracz?-3.1:-2.1)||Math.abs(y)<.5&&Math.abs(M)>1.75)continue;let w=Math.abs(y)>.05?Math.sign(y):v.off>0?-1:1,b=v.off+w*(v.gracz?.95:.82);w<0?f=Math.min(f,b):d=Math.max(d,b),(b*w>u||d>f)&&M>-.6&&(_=Math.max(_,.5,t.v-v.v+.7))}d>f?n=Be((d+f)/2,-u,u):n=Be(Be(n,d,f),-u,u),t.ustap=_;let m=t.off<d-.02||t.off>f+.02,g=m?2.6:r?1.7:.9;t.vf=Be((n-t.off)*(m?5:1.3),-g,g)*Math.min(1,t.v/4),t.off=Be(t.off+t.vf*e,-u,u)}gon(t,e){let n=this.peloton,i=this.ja,r=this.szczyt,a=Be(Math.floor(n.s),0,this.dr.n-1);if(i.t!==null&&n.zlapal)return;let o=n.s<r?hh(yi.peleton,yi.naSzczycie,Be((n.s-this.start)/(r-this.start),0,1)):hh(yi.naSzczycie,yi.naMecie,Be((n.s-r)/(this.dr.meta-r),0,1)),l=n.s<r,c=n.s<0?5.5:this.sr[a]>-.02?Be(5.5/(9.81*Math.max(0,this.sr[a])+.08),4,11):this.vb[a]*.9,h=Math.min(c*Be(1+(n.sek-o)*(l?.011:.024),l?.95:.74,l?1.05:1.06),17);n.v+=Be(h-n.v,-6*t,1.2*t),n.s+=n.v*t,n.s>i.s-5&&(n.s=i.s-5,n.v=i.v,!n.zlapal&&e>5&&(n.zlapal=!0,this.mow("peleton","Peleton Ci\u0119 ma. Trzymaj si\u0119 przodu, to jeszcze nie koniec.",3))),n.sek=Math.max(0,e-(n.s<=this.start?(n.s-this.start)/5.3:this.kiedy(i,n.s))),n.zlapal&&n.sek>4&&(n.zlapal=!1);for(let u of this.ry)u.t===null&&u.s<n.s+2?(u.wP||(u.wP=!0,n.sek>2&&this.mow("peleton",`Peleton \u0142apie ${u.kogo}.`,1)),u.s=n.s+2,u.v=Math.max(u.v,n.v)):u.s>n.s+12&&(u.wP=!1)}kiedy(t,e){let n=Math.floor(e);return n<0?(e-t.cz[0])/5.3:n+1>t.do?t.t!==null&&e>=this.dr.meta?t.t:this.czas:hh(t.cz[n],t.cz[n+1],e-n)}tabela(){let t=[...this.jada].sort((n,i)=>(n.t??1e9)-(i.t??1e9)||i.s-n.s),e=t[0];return t.forEach((n,i)=>{n.miejsce=i+1,n.strata=i===0?0:n.t!==null?n.t-e.t:Math.max(0,this.czas-this.kiedy(e,Math.min(n.s,this.dr.meta)))}),t}get miejsce(){let t=this.ja,e=1;for(let n of this.ry)(t.t!==null?n.t!==null&&n.t<t.t:n.t!==null||n.s>t.s)&&e++;return e}obok(t){let e=this.ja,n=null,i=1e9;for(let r of this.ry){let a=(r.s-e.s)*t;a>0&&a<i&&(i=a,n=r)}return n&&{nazwa:n.nazwa,kolor:n.kolor,m:i,sek:Math.max(0,this.czas-(t>0?this.kiedy(n,e.s):this.kiedy(e,n.s)))}}get przod(){return this.obok(1)}get tyl(){return this.obok(-1)}mow(t,e,n=1){this.ja.t===null&&(this.kom=this.kom.filter(i=>i.t!==t||i.waga>n),this.kom.push({t,tekst:e,waga:n,o:this.czas}))}radio(){if(this.czas-this.ostR<6||(this.kom=this.kom.filter(e=>this.czas-e.o<3+e.waga*2),!this.kom.length))return null;let t=this.kom.shift();return this.ostR=this.czas,{t:t.t,tekst:t.tekst}}mowAtak(t){let e=t.s-this.ja.s;if(Math.abs(e)>90)return;let n=this.ja.nogi;if(t.s>this.szczyt){e>-12&&this.mow("atak",`${t.nazwa} rusza w d\xF3\u0142. ${e>0?"Trzymaj ko\u0142o, ile si\u0119 da.":"Nie oddaj wewn\u0119trznej."}`,2);return}this.mow("atak",`${t.nazwa} atakuje. `+(this.typ.id==="zjazdowiec"?"Pu\u015B\u0107, swoje odrobisz w d\xF3\u0142.":n>.45&&e<30?"Trzymaj ko\u0142o.":"Nie go\u0144, jed\u017A swoje."),2)}naSzczycie(){let t=this.premia.length,e=this.przod,n=this.tyl;this.slad.nogiSz=this.ja.nogi,this.mow("premia",t===1?`Premia g\xF3rska jest Twoja.${n?` ${n.nazwa} ${Nn(n.sek)} za Tob\u0105.`:""}`:`Premi\u0119 bierze ${this.premia[0].nazwa}. Masz ${yS[t]} miejsce, ${Nn(this.czas-this.kiedyT(this.premia[0].nazwa))} straty.`,3);let i=this.ry.filter(r=>r.typ==="zjazdowiec"&&r.s<this.ja.s).sort((r,a)=>a.s-r.s)[0];this.poSzczycie={t:this.czas+7,tekst:i?`Teraz w d\xF3\u0142. ${i.nazwa} ${Nn(this.czas-this.kiedy(this.ja,i.s))} za Tob\u0105, a w d\xF3\u0142 jedzie szybciej.`:e?`Teraz w d\xF3\u0142. Do ${e.nazwa==="Kozica"?"Kozicy":"czo\u0142\xF3wki"} ${Nn(e.sek)}, odrabiaj na hamowaniach.`:"Teraz w d\xF3\u0142."}}kiedyT(t){return this.jada.find(e=>e.nazwa===t).tSzczyt}sledz(t,e,n){let i=this.ja,r=this.slad,a=this.byl,o=this.szczyt;if(i.t!==null)return;let l=this.miejsce;if(e.upadek&&!a.lezy&&r.upadki.push(i.s),a.lezy=!!e.upadek,i.s<o){r.pod+=t,e.oslona>.5&&(r.kolo+=t),r.pust===null&&i.slaby&&(r.pust={s:i.s,t:n},this.mow("odpada","Nogi puste. Pu\u015B\u0107 i si\u0105d\u017A na kole.",2)),!a.trzysta&&i.s>o-300&&(a.trzysta=1,this.mow("atak",i.nogi>.6?"300 metr\xF3w do premii. Nogi s\u0105, teraz albo wcale.":"300 metr\xF3w do premii. Zostaw co\u015B na zjazd.",1));for(let c of this.ry)!c.odp&&c.s<i.s-9&&c.s>i.s-60&&n>25&&(c.odp=1,this.mow("odpada",c.typ==="zjazdowiec"?`${c.nazwa} odpada. Zgub ${c.ich} przed szczytem, bo w d\xF3\u0142 odjedzie.`:`${c.nazwa} odpada.`,1))}else{this.poSzczycie&&n>this.poSzczycie.t&&(this.mow("zjazd",this.poSzczycie.tekst,2),this.poSzczycie=null);let c=this.tyl;if(c&&c.sek<1&&i.s>o+150&&n-(a.plecy||0)>40&&(a.plecy=n,this.mow("zjazd",`${c.nazwa} na plecach.`,1)),!a.km&&i.s>this.dr.meta-1e3){a.km=1;let h=this.przod;this.mow("meta",h?`Kilometr do mety. ${h.nazwa} ${Nn(h.sek)} przed Tob\u0105.`:"Kilometr do mety i prowadzenie. Bez nerw\xF3w na hamowaniach.",2)}l===1?a.pr=(a.pr||0)+t:a.pr=0,a.pr>2.5&&n-(a.prow||0)>60&&c&&(a.prow=n,this.mow("zjazd",`Prowadzisz. ${c.nazwa} ${Nn(c.sek)} za Tob\u0105.`,2))}for(i.s>o+30&&(this.klasa+=(Be(e.v/this.wz[Math.floor(i.s)],0,1.4)-this.klasa)*Math.min(1,t/25));this.progi.length&&this.peloton.sek<this.progi[0];)this.mow("peleton",`Peleton ${Nn(this.progi.shift())} za Tob\u0105.`,1);a.m=l}zapisz(){let t=this.miejsce;this.poz=Be(this.poz+(t===1?1:t>3?-1:0),-4,10);try{localStorage.setItem(`zjazd.${this.id}.poziom`,this.poz)}catch{}}wynik(){if(this.wyn)return this.wyn;let t=this.tabela(),e=this.ja;for(let i of t)i.t===null&&(i.strata=Math.max(0,e.t+(this.czas-this.kiedy(e,i.s))-t[0].t));let n={miejsce:this.miejsce,strata:e.strata,premiaMiejsce:(this.premia||[]).findIndex(i=>i.gracz)+1||null,peleton:this.peloton.zlapal,tabela:t.map(({id:i,nazwa:r,typ:a,kolor:o,gracz:l,t:c,tSzczyt:h,miejsce:u,strata:d})=>({id:i,nazwa:r,typ:a,kolor:o,gracz:l,t:c,tSzczyt:h,miejsce:u,strata:d})),zdanie:this.rada()};return e.t!==null&&(this.wyn=n),n}luka(t){let e=1e9;for(let n of this.ry)e=Math.min(e,this.kiedy(n,t));return this.kiedy(this.ja,t)-e}agrafka(t){let e=this.dr.agrafki.filter(i=>i>this.szczyt),n=0;return e.forEach((i,r)=>{Math.abs(i-t)<Math.abs(e[n]-t)&&(n=r)}),n+1}rada(){let t=this.slad,e=this.szczyt,n=this.dr.meta,i=this.luka(e),r=this.luka(n-1),a=[];if(this.miejsce===1)return i<-2?`Wygrana z podjazdu: ${Nn(-i)} zapasu na szczycie.`:i>1.5?`Wygrana na zje\u017Adzie: ${Nn(i-r)} odrobione od szczytu.`:`Wygrana na hamowaniach: na szczycie wszyscy razem, na mecie ${Nn(-r)} przewagi.`;t.pust&&e-t.pust.s>50&&a.push([i-this.luka(t.pust.s)+1.5,`Nogi sko\u0144czy\u0142y si\u0119 ${Math.round((e-t.pust.s)/10)*10} m przed szczytem i tam uciek\u0142o ${Nn(Math.max(1,i-this.luka(t.pust.s)))}. Atakuj p\xF3\u017Aniej.`]),t.nogiSz>.7&&i>2&&a.push([i,`Na szczycie nogi prawie pe\u0142ne, a czo\u0142\xF3wka ${Nn(i)} z przodu. Mocniej na ostatnich 200 m podjazdu.`]),t.kolo<t.pod*.25&&i>1&&a.push([i*.8,"Prawie ca\u0142y podjazd bez os\u0142ony. Na kole nogi wracaj\u0105 trzy razy szybciej."]);for(let c of t.upadki)a.push([this.luka(Math.min(n-1,c+60))-this.luka(c),`Upadek ${c>e?`przy agrafce ${this.agrafka(c)}`:"na podje\u017Adzie"} kosztowa\u0142 ${Nn(this.luka(Math.min(n-1,c+60))-this.luka(c))}.`]);let o=0,l=0;for(let c=e+20;c<n-260;c+=40){let h=this.luka(c+250)-this.luka(c);h>l&&(l=h,o=c+125)}return l>1&&a.push([l,`Najwi\u0119cej uciek\u0142o przy agrafce ${this.agrafka(o)}: ${Nn(l)}. Hamuj tam mocniej, ale kr\xF3cej.`]),a.sort((c,h)=>h[0]-c[0]),a.length?a[0][1]:`Do wygranej: ${Nn(Math.max(1,r))}. Jeden dobry atak.`}};var Mi=s=>document.querySelector(s),Wg=s=>"#"+(s??16184298).toString(16).padStart(6,"0"),rf=(s,t=1)=>s.toFixed(t).replace(".",","),Xg=s=>`${Math.floor(s/60)}:${rf(s%60).padStart(4,"0")}`,Lo=s=>s>=60?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`:s>=20?`${Math.round(s)} s`:s<.15?"obok":`${rf(Math.max(0,s))} s`,vi=(s,t)=>{s.textContent!==t&&(s.textContent=t)},vS=["goral","wszechstronny","zjazdowiec"];function qg(s,t,e,n){let i=vS.map(l=>t[l]).filter(Boolean),r=(l,c)=>`<span class="pas"><em>${l}</em><i style="--ile:${c}"></i></span>`;s.setAttribute("role","radiogroup"),s.setAttribute("aria-label","Wyb\xF3r kolarza"),Mi("#ruszaj").textContent="Jad\u0119 w ucieczk\u0119",s.innerHTML=i.map((l,c)=>`<button type="button" role="radio" data-id="${l.id}"><b>${l.nazwa}<kbd>${c+1}</kbd></b><small>${l.opis}</small>${r("pod g\xF3r\u0119",l.gora)}${r("w d\xF3\u0142",l.dol)}</button>`).join("");let a=l=>{e=l;for(let c of s.children){let h=c.dataset.id===l;c.setAttribute("aria-checked",h),c.tabIndex=h?0:-1}},o=l=>{l!==e&&(a(l),n?.(l))};a(t[e]?e:"wszechstronny"),s.addEventListener("click",l=>{let c=l.target.closest("button");c&&(o(c.dataset.id),c.blur())}),addEventListener("keydown",l=>{if(l.repeat||!Mi("#start").classList.contains("jest"))return;let c=["1","2","3"].indexOf(l.key);c>=0&&i[c]&&o(i[c].id)})}var dh=class{constructor({rewanz:t,zmien:e}={}){let n=i=>{let r=Mi("#w-"+i);return{e:r,i:r.querySelector("i"),b:r.querySelector("b"),s:r.querySelector("span")}};this.p=n("przod"),this.ja=n("ja"),this.t=n("tyl"),this.pel=n("pel"),this.n=n("nogi"),this.r=n("radio"),this.zegar=9,this.rT=0,this.m=0,this.nogi=1,this.s=0,Mi("#wm-rew").addEventListener("click",()=>t?.()),Mi("#wm-zm").addEventListener("click",()=>e?.())}pokaz(t){for(let e of[this.n.e,Mi("#w-kol")])e.classList.toggle("ukryj",!t);t||this.cisza()}cisza(){this.rT=0,this.r.e.classList.remove("jest")}sasiad(t,e,n){vi(t.b,e?e.nazwa:n),vi(t.s,e?Lo(e.sek):""),t.i.style.background=e?Wg(e.kolor):"none",t.e.classList.toggle("pusto",!e)}klatka(t,e,n,i){n.s<this.s-60&&(this.cisza(),this.m=0),this.s=n.s;let r=Math.min(1,Math.max(0,n.nogi));if(this.nogi+=(r-this.nogi)*Math.min(1,t*10),this.n.i.style.transform=`scaleX(${this.nogi.toFixed(4)})`,this.rT>0&&(this.rT-=t)<=0&&this.cisza(),(this.zegar+=t)<.12)return;this.zegar=0;{let o=this.n.e.classList;o.toggle("malo",r<.25),o.toggle("zero",r<.08),o.toggle("atak",n.moc>0&&r<this.n0-4e-4),vi(this.n.s,r<.08?"nogi puste, pu\u015B\u0107":r<.25?"nogi na ko\u0144c\xF3wce":"nogi"),this.n0=r}let a=e.miejsce;if(this.nowe=a===this.kand?this.nowe+1:0,this.kand=a,a!==this.m&&(!this.m||this.nowe>=3)){if(vi(this.ja.b,a+"."),vi(this.ja.s,"z "+e.jada.length),this.m){let o=a<this.m?"awans":"spadek",l=this.ja.e;l.classList.remove("awans","spadek"),l.offsetWidth,l.classList.add(o)}this.m=a}this.sasiad(this.p,e.przod,"droga wolna"),this.sasiad(this.t,e.tyl,"pusto za Tob\u0105");{let o=e.peloton,l=o.zlapal;vi(this.pel.b,l?"peleton Ci\u0119 ma":"peleton"),vi(this.pel.s,l?"":Lo(o.sek)),this.pel.e.classList.toggle("blisko",l||o.sek<10)}if(this.rT<=0){let o=e.radio();o&&(vi(this.r.s,o.tekst),this.r.e.classList.add("jest"),this.rT=Math.max(4,o.tekst.length*.075))}}meta(t,e,n){this.cisza();let{miejsce:i,tabela:r,zdanie:a,peleton:o}=t,l=r.filter(h=>h.tSzczyt!=null).sort((h,u)=>h.tSzczyt-u.tSzczyt)[0];vi(Mi("#wm-m b"),i+"."),vi(Mi("#wm-m span"),o?"miejsce, z peletonem":i===1?"miejsce, ucieczka udana":"miejsce"),Mi("#wm-tab").innerHTML=r.map((h,u)=>`<tr${h.gracz?' class="ja"':""}><td>${h.miejsce??u+1}.</td><td><i style="background:${Wg(h.kolor)}"></i>${h.nazwa}${h===l?"<em>premia g\xF3rska</em>":""}</td><td>${u?"+"+(h.strata<.15?rf(h.strata,2)+" s":Lo(h.strata)):h.t!=null?Xg(h.t):"pierwszy"}</td></tr>`).join(""),vi(Mi("#wm-zd"),a||"");let c=n?.przed;Mi("#wm-czas").innerHTML=`Tw\xF3j czas <b>${Xg(e)}</b>`+(c==null?", pierwszy zapisany.":n.nowy?`, rekord lepszy o ${Lo(c-e)}.`:`, do rekordu ${Lo(e-c)}.`)}};var Yg=s=>()=>(s=s*1664525+1013904223>>>0,s/4294967296),zo=s=>{let t=new Ve(s);return t.colorSpace=me,t.anisotropy=8,t},la=(s,t)=>{let e=document.createElement("canvas");return e.width=Math.round(s),e.height=Math.round(t),[e,e.getContext("2d")]},MS={A:[[[0,1],[.5,0],[1,1]],[[.2,.66],[.8,.66]]],D:[[[.05,0],[.05,1],[.6,.95],[.95,.7],[.95,.3],[.6,.05],[.05,0]]],E:[[[.95,0],[.05,0],[.05,1],[.95,1]],[[.05,.5],[.75,.48]]],F:[[[.95,0],[.05,0],[.05,1]],[[.05,.48],[.75,.48]]],G:[[[.95,.15],[.6,0],[.2,.1],[0,.5],[.2,.9],[.6,1],[.95,.85],[.95,.55],[.55,.55]]],H:[[[.05,0],[.05,1]],[[.95,0],[.95,1]],[[.05,.5],[.95,.5]]],I:[[[.5,0],[.5,1]]],J:[[[.35,0],[.9,0],[.9,.75],[.65,1],[.3,.97],[.08,.75]]],L:[[[.05,0],[.05,1],[.95,1]]],O:[[[.5,0],[.15,.15],[.02,.5],[.15,.85],[.5,1],[.85,.85],[.98,.5],[.85,.15],[.5,0]]],P:[[[.05,1],[.05,0],[.65,.02],[.95,.25],[.65,.52],[.05,.55]]],R:[[[.05,1],[.05,0],[.65,.02],[.95,.25],[.65,.5],[.05,.54]],[[.45,.54],[.98,1]]],S:[[[.92,.14],[.55,0],[.12,.12],[.1,.36],[.5,.5],[.9,.64],[.88,.9],[.45,1],[.05,.86]]],V:[[[0,0],[.5,1],[1,0]]],Z:[[[.05,0],[.95,0],[.05,1],[.98,1]]],"!":[[[.5,0],[.5,.68]],[[.5,.93],[.5,1]]]},SS={I:.35,"!":.35,J:.8,L:.85};function bS(s,t,e,n,i){let r=(o,l)=>{let c=[];for(let u=1;u<o.length;u++){let[d,f]=[o[u-1],o[u]],p=Math.hypot(f[0]-d[0],f[1]-d[1]),_=Math.max(2,Math.round(p/9));for(let m=u>1?1:0;m<=_;m++)c.push([d[0]+(f[0]-d[0])*m/_,d[1]+(f[1]-d[1])*m/_])}let h=n()*9;c.forEach((u,d)=>{u[0]+=Math.sin(d*.35+h)*l*.09,u[1]+=Math.cos(d*.31+h)*l*.07}),s.lineCap=s.lineJoin="round";for(let[u,d]of[[1,.8],[.82,.7]])s.globalAlpha=d,s.lineWidth=l*u,s.beginPath(),c.forEach((f,p)=>p?s.lineTo(...f):s.moveTo(...f)),s.stroke();s.globalAlpha=.55;for(let u=0;u<c.length*.5;u++){let d=c[Math.floor(n()*c.length)],f=n()*6.3,p=l*(.5+n()*.22);s.beginPath(),s.arc(d[0]+Math.cos(f)*p,d[1]+Math.sin(f)*p,l*(.03+n()*.07),0,7),s.fill()}};s.strokeStyle=s.fillStyle="#f4f2ea";let a=34;if(Array.isArray(i))i.forEach((o,l)=>{let c=(e-2*a)/i.length,h=[...o].map(m=>SS[m]||1),u=h.reduce((m,g)=>m+g,0)+(o.length-1)*.28,d=(t-2*a)/u,f=Math.min(d*.3,c*.12,46),p=a,_=n()*6;[...o].forEach((m,g)=>{let v=(n()-.5)*.1,M=Math.sin(_+g*1.3)*c*.035+(n()-.5)*c*.04,y=.93+n()*.12,w=a+l*c+f*.3+M,b=d*h[g],x=(c-f*.6-(i.length>1?22:0))*y;for(let S of MS[m])r(S.map(([A,C])=>[p+f*.35+A*(b-f*.7)+(C-.5)*v*b+(n()-.5)*7,w+C*x+(n()-.5)*9]),f*(.88+n()*.24));p+=d*(h[g]+.28)})});else if(i==="strzalka")for(let o of[0,.36])r([[t*.16,e*(.46+o)],[t*.5,e*(.12+o)],[t*.84,e*(.45+o)]],48);else if(i==="kreski")for(let o=0;o<5;o++)r([[t*(.14+o*.18+(n()-.5)*.05),e*(.92-n()*.05)],[t*(.13+o*.18+(n()-.5)*.07),e*(.08+n()*.08)]],40);else r([[.5,.92],[.12,.5],[.08,.26],[.24,.1],[.42,.14],[.5,.3],[.58,.14],[.78,.1],[.93,.27],[.87,.5],[.5,.92]].map(([o,l])=>[o*t,l*e]),42);s.globalCompositeOperation="destination-out",s.fillStyle="#000";for(let o=0;o<9e3;o++){s.globalAlpha=.25+n()*.6;let l=.6+n()*n()*3.4;s.beginPath(),s.ellipse(n()*t,n()*e,l,l*(.6+n()*.5),0,0,7),s.fill()}for(let o of[.24+n()*.1,.66+n()*.1]){let l=s.createLinearGradient((o-.12)*t,0,(o+.12)*t,0);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(.5,"rgba(0,0,0,1)"),l.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha=.34,s.fillStyle=l,s.fillRect(0,0,t,e)}s.strokeStyle="#000";for(let o=0;o<60;o++){s.globalAlpha=.3+n()*.4,s.lineWidth=.6+n()*2;let l=n()*t,c=n()*e;s.beginPath(),s.moveTo(l,c),s.lineTo(l+(n()-.5)*40,c+30+n()*120),s.stroke()}s.globalAlpha=1,s.globalCompositeOperation="source-over"}var cf=[["ALLEZ"],["FORZA"],["DAJESZ"],"strzalka",["HOP","HOP"],["ALLEZ","ALLEZ"],"kreski",["VAI!"],["FORZA!"],["DAJESZ!"],"serce",["GO","GO"]],[jg,Kg,$g,fh,Zg,Jg,af,wS,ES,Qg,t0,TS]=cf.keys(),AS=[[905,jg,.9,3.2,4.6],[850,fh,.3,1.9,3.6],[790,$g,.6,3.6,4.8],[735,af,1.4,2,3],[690,Kg,-.4,3.3,4.8],[630,Zg,1.1,2.4,5.2],[575,fh,1.2,1.8,3.4],[525,Jg,.2,3.4,6.4],[470,TS,1,2.2,4.8],[425,Qg,.3,3.8,5],[375,t0,1.3,1.9,3],[330,ES,.2,3.6,4.8],[285,af,-1.2,1.9,3],[265,wS,1,2.6,4.4],[225,jg,-.5,3.4,4.8],[190,fh,1,1.9,3.4],[165,$g,.4,3.8,5],[135,Zg,-1,2.3,4.8],[122,t0,1.5,1.7,2.8],[100,Kg,.6,3.4,4.6],[76,Jg,-.3,3.6,6],[54,af,1.6,1.8,2.8],[46,fh,-.3,2.1,3.6],[28,Qg,.3,4,5]];function RS(s,t,e,n){let[r,a]=la(2048,1536);cf.forEach((m,g)=>{let[v,M]=la(512,512);bS(M,512,512,Yg(g*7919+3),m),a.drawImage(v,g%4*512,Math.floor(g/4)*512)});let o=s.droga,l=[],c=[],h=[],u=[],d=[],f=Yg(41);for(let[m,g,v,M,y]of AS){let w=y*(Array.isArray(cf[g])?1.35:1.05),b=n-m;if(b<e+14)continue;let x=o.wez(b,{}).hw,S=Math.min(M,2*x-.9),A=Math.min(x-.3-S/2,Math.max(-x+.3+S/2,v)),C=(f()-.5)*.16,L=l.length/3,P=4,E=Math.ceil(w),I=g%4/4,z=1-Math.floor(g/4)/3,k=.82+f()*.18;for(let D=0;D<=E;D++)for(let B=0;B<=P;B++){let O=D/E,V=B/P,J=o.punkt(b+(O-.5)*w+(V-.5)*S*C*1.4,A+(V-.5)*S+(O-.5)*w*C*.5,{}),K=s.swiatlo(J.px,J.pz);l.push(J.px,J.py+.03,J.pz),c.push(I+(.004+V*.992)/4,z-(.004+(1-O)*.992)/3),h.push(K[0],Math.max(K[1],120)),u.push(k,k,k)}for(let D=0;D<E;D++)for(let B=0;B<P;B++){let O=L+D*(P+1)+B;d.push(O,O+1,O+P+1,O+1,O+P+2,O+P+1)}}if(!d.length)return;let p=new $t;p.setAttribute("position",new Ht(l,3)),p.setAttribute("normal",new Ht(l.map((m,g)=>g%3===1?1:0),3)),p.setAttribute("uv",new Ht(c,2)),p.setAttribute("color",new Ht(u,3)),p.setAttribute("aL",new ie(new Uint8Array(h),2,!0)),p.setIndex(d);let _=new zt(p,ia(new Wt({map:zo(r),vertexColors:!0,transparent:!0,opacity:.86,depthWrite:!1,roughness:.85,side:ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),"",{},{},"farba"));return _.receiveShadow=!0,_.renderOrder=1,t.add(_),_}var ph='"Barlow Condensed", sans-serif',of="#f7a8c4",e0="#16233f",lf="#f6f3ea",mh=(s,t=.6)=>new Wt({roughness:t,...s.isTexture?{map:s}:{color:s}});function n0(s,t,{start:e=0,szczyt:n,meta:i,logo:r}={}){if(!n)return;let a=s.droga;RS(s,t,e,n);let o=(v,M)=>{let y=a.punkt(v,M,{}),w=new he;return w.position.set(y.px,y.py-.1,y.pz),w.rotation.y=-y.th-Math.PI/2,t.add(w),w},l=v=>v.traverse(M=>{M.castShadow=!0}),c=mh(1450815,.7),h=(v,M,y,w=c)=>new zt(new Oe(v,M,.06),[w,w,w,w,mh(y),w]),u=a.wez(n,{}).hw,d=2*u+1.9,f=o(n,0),[p,_]=la(256,1024);_.fillStyle=lf,_.fillRect(0,0,256,1024),_.fillStyle="#f28ab0";for(let v=0;v<16;v++)for(let M=0;M<4;M++)_.beginPath(),_.ellipse((M+(v%2?.5:0))*64+16,v*64+32,15,21,0,0,7),_.fill();let m=zo(p);m.wrapS=kn;let g=mh(m,.5);for(let v of[-1,1]){let M=new zt(new gn(.19,.19,6.3,18),g);M.position.set(v*(u+.8),3.15,0),f.add(M)}{let[v,M]=la(d*150,172.5);M.fillStyle=e0,M.fillRect(0,0,v.width,v.height),M.fillStyle=of,M.textAlign="center",M.textBaseline="middle";let y=v.height*.84;M.font=`700 ${y}px ${ph}`;let w=M.measureText("PREMIA G\xD3RSKA").width;w>v.width*.92&&(y*=v.width*.92/w,M.font=`700 ${y}px ${ph}`),M.fillText("PREMIA G\xD3RSKA",v.width/2,v.height*.55);let b=h(d,1.15,zo(v));b.position.y=4.7,f.add(b)}if(r){let[v,M]=la(1400,1400/d);M.fillStyle=lf,M.fillRect(0,0,v.width,v.height);let y=Math.min(1180,v.height*.8*r.width/r.height),w=y*r.height/r.width;M.drawImage(r,(1400-y)/2,(v.height-w)/2,y,w);let b=h(d,1,zo(v),mh(16184298));b.position.y=5.8,f.add(b)}l(f);{let v=[],M=[],y=[],w=new xt(15895216),b=new xt(16184298),x=u-.1,S=16;for(let L=0;L<2;L++)for(let P=0;P<S;P++){let E=v.length/3,I=(L+P)%2?w:b;for(let[z,k]of[[P,L],[P+1,L],[P+1,L+1],[P,L+1]]){let D=a.punkt(n+k*.5,-x+z/S*2*x,{});v.push(D.px,D.py+.035,D.pz),M.push(I.r,I.g,I.b)}y.push(E,E+1,E+2,E,E+2,E+3)}let A=new $t;A.setAttribute("position",new Ht(v,3)),A.setAttribute("color",new Ht(M,3)),A.setAttribute("normal",new Ht(v.map((L,P)=>P%3===1?1:0),3)),A.setIndex(y);let C=new zt(A,new Wt({vertexColors:!0,roughness:.8,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));C.receiveShadow=!0,t.add(C)}for(let[v,M]of[[1e3,"1 km"],[500,"500 m"],[200,"200 m"]]){let y=n-v;if(y<e+25)continue;let w=a.wez(y,{}),b=[1,-1].map(I=>{let z=a.punkt(y,I*(w.hw+1.15),{});return{st:I,dy:s.wys(z.px,z.pz)-z.py}}).sort((I,z)=>Math.abs(I.dy)-Math.abs(z.dy)),{st:x,dy:S}=b[0],A=o(y,x*(w.hw+1.15)),C=Math.min(.6,S)+.1,[L,P]=la(256,300);P.fillStyle=e0,P.fillRect(0,0,256,300),P.fillStyle=of,P.textAlign="center",P.font=`700 108px ${ph}`,P.fillText(M,128,132),P.fillStyle=lf,P.font=`600 52px ${ph}`,P.fillText("do szczytu",128,206),P.fillStyle=of,P.beginPath(),P.moveTo(76,278),P.lineTo(128,226),P.lineTo(180,278),P.fill();let E=h(1.02,1.2,zo(L));E.position.y=Math.max(0,C)+2.05,A.add(E);for(let I of[-.4,.4]){let z=Math.max(0,C)+1.5-C+.8,k=new zt(new gn(.035,.035,z,8),g);k.position.set(I,Math.max(0,C)+1.5-z/2,-.02),A.add(k)}A.rotation.y+=x*-.12,l(A)}}var CS=9.81,gh=(s,t,e)=>Math.min(e,Math.max(t,s)),hf=s=>{let t=Math.sin(s*127.1+31.7)*43758.5453;return t-Math.floor(t)},i0=[1,2,2,3,3,3,3,2,2,1],s0=[[1614024,862794],[15222828,16052452],[2071130,15913274],[15759384,2764602],[3819972,15330548],[15909402,1842982],[12066642,9425128]],r0=8,IS=26,xh=class{constructor(t,e,{telefon:n=!1}={}){this.dr=t,this.scena=e,this.k=[];let i=0,r=0,a=n?i0.slice(0,7):i0;for(let o of a){for(let l=0;l<o;l++,r++)this.k.push({ds:i+hf(r)*.9,bok:(o===1?0:(l/(o-1)-.5)*2)*(o===3?1:.62),z:hf(r+50),od:0,kr:new oa(hf(r+90)),kol:s0[Math.floor(r*3.7)%s0.length].map(c=>new xt(c)),nr:r%30,fi:0,odl:r});i+=2.5}this.kol=[...this.k],this.dl=i,this.p={},this.q={},this.M=new Ot,this.e=new mn(0,0,0,"YXZ"),this.Q=new be,this.P=new U,this.S=new U,this.sl=new U(.4,1,.3),lh().then(()=>this.buduj())}buduj(){let t=this.k.length,e=(o,l,c)=>{let h=zg(o),u=new $t;u.setIndex(h.index);for(let g in h.attributes)u.setAttribute(g,h.attributes[g]);let d={iR:4,iA:3,iB:3,iN:1},f={};for(let g in d)f[g]=new Wn(new Float32Array(l*d[g]),d[g]),f[g].setUsage(Hc),u.setAttribute(g,f[g]);let{m:p,g:_}=sf(),m=new qe(u,p,l);return m.customDepthMaterial=_,m.castShadow=c,m.receiveShadow=c,m.frustumCulled=!1,m.count=0,m.instanceMatrix.setUsage(Hc),this.scena.add(m),{o:m,t:f,n:0}};this.bl=e("bliski",r0,!0),this.da=e("daleki",t,!1);let n=document.createElement("canvas");n.width=64,n.height=128;let i=n.getContext("2d"),r=i.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,"rgba(14,20,34,.62)"),r.addColorStop(.45,"rgba(14,20,34,.42)"),r.addColorStop(1,"rgba(14,20,34,0)"),i.setTransform(30,0,0,62,32,64),i.fillStyle=r,i.fillRect(-2,-2,4,4),this.ci=new qe(new qn(1.15,2.3).rotateX(-Math.PI/2),new rn({map:new Ve(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),t),this.ci.frustumCulled=!1,this.ci.count=0,this.scena.add(this.ci);let a=this.scena.children.find(o=>o.isDirectionalLight);a&&this.sl.copy(a.position).sub(a.target.position).normalize()}klatka(t,e,n,i){if(!this.bl)return;let{bl:r,da:a,ci:o,dr:l,p:c,P:h,S:u,M:d,Q:f,e:p,sl:_}=this,m=l.wez(e-this.dl/2,c),g=Math.hypot(m.x-i.position.x,m.z-i.position.z)>900;r.n=a.n=0;let v=0;if(!g&&e>1){this.kol.sort((M,y)=>M.odl-y.odl);for(let M of this.kol){let y=e-M.ds-Math.sin(M.kr.t*.13+M.z*9)*.5;if(y<.5)continue;l.wez(y+4,this.q);let w=gh(this.q.k*13,-1,1),b=this.q.hw,x=Math.min(b-.8,1.9),S=gh(w*(b-x*.7-.8)+M.bok*x*(1-.3*Math.abs(w))+Math.sin(M.kr.t*.21+M.z*30)*.12,-(b-.6),b-.6),A=l.punkt(y,S+M.od,c),C=i.position.x-A.px,L=i.position.z-A.pz,P=C*Math.cos(A.th)+L*Math.sin(A.th),E=-C*Math.sin(A.th)+L*Math.cos(A.th)+M.od,I=M.odl=Math.hypot(C,L,i.position.y-A.py),z=P>-3&&P<7&&Math.abs(E)<1.05&&I<9?E>0?E-1.05:E+1.05:0;M.od+=(z-M.od)*Math.min(1,t*2.6);let k=Math.atan(n*n*A.k/CS)*.9;M.fi+=(gh(k,-.75,.75)-M.fi)*Math.min(1,t*6),M.kr.klatka(t,n,A.spadek,M);let D=I<IS&&r.n<r0?r:a,B=D.n++,O=1+.3*gh((I-60)/120,0,1);p.set(Math.atan(A.spadek)*.95,-A.th-Math.PI/2,-M.fi),f.setFromEuler(p),D.o.setMatrixAt(B,d.compose(h.set(A.px,A.py,A.pz),f,u.setScalar(O)));let V=D.t;V.iR.setXYZW(B,M.kr.f,M.kr.st,M.kr.k,M.kr.zg),V.iA.setXYZ(B,M.kol[0].r,M.kol[0].g,M.kol[0].b),V.iB.setXYZ(B,M.kol[1].r,M.kol[1].g,M.kol[1].b),V.iN.setX(B,M.nr),D===a&&(h.x-=_.x*.55/Math.max(.4,_.y),h.z-=_.z*.55/Math.max(.4,_.y),h.y+=.05,p.z=-A.bank,f.setFromEuler(p),o.setMatrixAt(v++,d.compose(h,f,u)))}}for(let M of[r,a])if(M.o.count=M.n,M.o.visible=M.n>0,M.n){M.o.instanceMatrix.needsUpdate=!0;for(let y in M.t)M.t[y].needsUpdate=!0}o.count=v,o.visible=v>0,o.instanceMatrix.needsUpdate=!0}};var _h=5,yh=22,vh=class{constructor(t,e){this.dr=t,this.vb=new Float32Array(Math.ceil(t.n/_h)+1);for(let o=0;o<this.vb.length;o++)this.vb[o]=Fi(t,o*_h,8.2,5.2);let n=.95,i=.55,r=.42,a=new $t;a.setAttribute("position",new Ht([-n,0,i,0,0,-i,n,0,i,n,0,i+r,0,0,-i+r,-n,0,i+r],3)),a.setIndex([0,4,1,0,5,4,1,4,2,2,4,3]),this.m=new qe(a,new rn({transparent:!0,opacity:.86,depthWrite:!1,side:ye,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),yh),this.m.frustumCulled=!1,this.m.renderOrder=2,e.add(this.m),this.M=new Ot,this.e=new mn(0,0,0,"YXZ"),this.q=new be,this.P=new U,this.S=new U,this.a=new xt(16756782),this.b=new xt(16719634),this.c=new xt,this.p={},this.sila=new Float32Array(yh),this.i0=0}klatka(t,e,n){let i=Math.ceil((e.s+7)/_h);if(i!==this.i0){let r=i-this.i0,a=this.sila.slice();for(let o=0;o<yh;o++)this.sila[o]=a[o+r]||0;this.i0=i}for(let r=0;r<yh;r++){let a=i+r,o=a*_h,l=e.v/(this.vb[a]||99),c=n&&o<this.dr.meta&&e.v>6?Math.min(1,Math.max(0,(l-.94)/.07)):0;this.sila[r]+=(c-this.sila[r])*Math.min(1,t*9);let h=this.sila[r];if(h<.03)this.M.makeScale(0,0,0);else{let u=this.dr.punkt(o,1.1,this.p);this.e.set(Math.atan(u.spadek),-u.th-Math.PI/2,-u.bank),this.q.setFromEuler(this.e),this.M.compose(this.P.set(u.px,u.py+.045,u.pz),this.q,this.S.set(h,1,h)),this.m.setColorAt(r,this.c.copy(this.a).lerp(this.b,Math.min(1,Math.max(0,(l-1)/.14))))}this.m.setMatrixAt(r,this.M)}this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}};var Mh={rownica:{id:"rownica",dat:"teren-rownica.dat",nad:"Ustro\u0144",nazwa:"R\xF3wnica",npm:"750 m n.p.m.",opis:"Prawdziwa droga metr w metr: rze\u017Aba, zakr\u0119ty i drzewa z pomiar\xF3w. 370 metr\xF3w w d\xF3\u0142, meta na wiadukcie nad Wis\u0142\u0105.",skrot:"4,8 km przez las",numer:s=>s+1,koniec:"Do mety",stada:[],pusto:!0,autobus:0,murki:!1,las:!0,rywal:!0,modele:[],dzwieki:["ptaki","gleba"],punkty:5,pam:"rownica2"},stelvio:{id:"stelvio",dat:"teren.dat",nad:"Passo dello",nazwa:"Stelvio",npm:"2757 m n.p.m.",opis:"Prawdziwa droga metr w metr: rze\u017Aba, kolory ziemi i kamienne murki z pomiar\xF3w. 370 metr\xF3w w d\xF3\u0142, czterna\u015Bcie agrafek z czterdziestu o\u015Bmiu.",skrot:"4,4 km, 14 agrafek",numer:s=>s+1,koniec:"Ostatnia prosta",stada:[],pusto:!0,autobus:0,murki:!0,las:!1,rywal:!0,modele:[],dzwieki:["gleba"],punkty:5,pam:"stelvio2",ort:["stelvio-blisko","stelvio-szeroko"]},ucieczka:{id:"ucieczka",dat:"teren-ucieczka.dat",nad:"Etap g\xF3rski",nazwa:"Ucieczka",npm:"Passo dello Stelvio, 2757 m",opis:"Sze\u015Bciu z przodu, peleton goni. Trzy agrafki pod g\xF3r\u0119 od strony Bormio, premia na prze\u0142\u0119czy i zjazd do mety.",skrot:"wy\u015Bcig, 1 + 4,4 km",numer:s=>s+1,koniec:"Ostatnia prosta",stada:[],pusto:!0,autobus:0,murki:!0,las:!1,rywal:!1,wyscig:!0,modele:[],dzwieki:["gleba","oddech"],punkty:[],pam:"ucieczka1",ort:["ucieczka-blisko","ucieczka-szeroko"]}};var Sh=class{constructor(t,e,n){this.k=`zjazd.${t}.jazdy`,this.zapis=n,this.n=Math.ceil(e/2)+1,this.d={w:1,rek:null,ost:null,hist:[]};try{let i=JSON.parse(localStorage.getItem(this.k));i?.w===1&&(this.d=i);let r=+localStorage.getItem(`zjazd.${t}.rekord`);!this.d.rek&&r&&(this.d.rek={c:r,t:null,p:null})}catch{}this.nowa()}nowa(){this.b={i:-1,t:[],o:[],h:[]},this.p=[],this.vmax=0}probka(t,e,n,i,r){let a=this.b,o=Math.min(this.n-1,Math.floor(t/2));if(this.vmax=Math.max(this.vmax,r),o!==a.i){o<a.i&&(a.i=o-1);for(let l=a.i+1;l<=o;l++)a.t[l]=Math.round(e*100),a.o[l]=Math.round(n*100),a.h[l]=i?1:0;a.i=o}}roznica(t,e){let n=this.d.rek?.t;if(!n)return null;let i=Math.min(n.length-2,Math.floor(t/2)),r=Math.min(1,t/2-i);return i<0?null:e-(n[i]+(n[i+1]-n[i])*r)/100}slad(){let t=this.b;return{o:t.o.slice(0,t.i+1),h:t.h.slice(0,t.i+1)}}porzuc(){this.b.i*2>150&&(this.d.ost=this.slad(),this.zapisz())}koniec(t,e){let n=this.d.rek,i=this.d.hist[0]||null,r=!n||t<n.c,a={d:new Date().toISOString(),c:t,u:e,v:Math.round(this.vmax*3.6),p:this.p.slice()};return this.d.ost=this.slad(),r&&(this.d.rek={c:t,t:this.b.t.slice(0,this.b.i+1),p:a.p}),this.d.hist=[a,...this.d.hist].slice(0,8),this.zapisz(),{j:a,nowy:r,rek0:n,poprz:i}}zapisz(){if(this.zapis)try{localStorage.setItem(this.k,JSON.stringify(this.d))}catch{}}};var PS=(s,t,e,n,i)=>{let r=document.createElement("canvas");r.width=t,r.height=e;let a=r.getContext("2d");a.fillStyle=n,a.fillRect(0,0,t,e),a.fillStyle=i,a.font=`700 ${e*.82}px "Barlow Condensed", sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText(s,t/2,e*.55);let o=new Ve(r);return o.colorSpace=me,o.anisotropy=4,o};function a0(s,t,e,n,i,r){let a=[],o=[],l=[],c=new xt(i),h=new xt(r),u=s.wez(t,{}).hw-.1;for(let p=0;p<2;p++)for(let _=0;_<n;_++){let m=a.length/3,g=(p+_)%2?c:h;for(let[v,M]of[[_,p],[_+1,p],[_+1,p+1],[_,p+1]]){let y=s.punkt(t+M*e,-u+v/n*2*u,{});a.push(y.px,y.py+.035,y.pz),o.push(g.r,g.g,g.b)}l.push(m,m+1,m+2,m,m+2,m+3)}let d=new $t;d.setAttribute("position",new Ht(a,3)),d.setAttribute("color",new Ht(o,3)),d.setAttribute("normal",new Ht(a.map((p,_)=>_%3===1?1:0),3)),d.setIndex(l);let f=new zt(d,new Wt({vertexColors:!0,roughness:.8,side:ye,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return f.receiveShadow=!0,f}function o0(s,t,e,n,i){let r=new Wt({color:15895216,roughness:.5}),a=new Wt({color:16184298,roughness:.5}),o=new Wt({color:1450815,roughness:.7}),l=(u,d,f,p,_)=>{let m=new Wt({map:PS(u,Math.round(d*160),Math.round(f*160),p,_),roughness:.6});return new zt(new Oe(d,f,.06),[o,o,o,o,m,o])},c=(u,d)=>{let f=s.punkt(u,d,{}),p=new he;return p.position.set(f.px,f.py-.1,f.pz),p.rotation.y=-f.th-Math.PI/2,t.add(p),p},h=u=>u.traverse(d=>{d.castShadow=!0});e.forEach((u,d)=>{let f=s.wez(u,{}).hw;t.add(a0(s,u,.32,14,15895216,16184298));for(let p of[-1,1]){let _=c(u,p*(f+.75));for(let g=0;g<5;g++){let v=new zt(new gn(.045,.045,.5,10),g%2?a:r);v.position.y=.25+g*.5,_.add(v)}let m=l(String(d+1),.62,.62,"#f7a8c4","#16233f");m.position.y=2.7,_.add(m),h(_)}});for(let[u,d]of[[s.meta,"META"],...i?[[i+9,"START"]]:[]]){let f=s.wez(u,{}).hw;t.add(a0(s,u,.55,16,1052688,16184298));let p=c(u,0);for(let m of[-1,1]){let g=new zt(new gn(.11,.11,6.3,14),r);g.position.set(m*(f+.8),3.15,0),p.add(g)}let _=l(d,2*f+1.9,1.15,"#16233f","#f7a8c4");if(_.position.y=4.7,p.add(_),n){let m=2*f+1.9,g=1,v=document.createElement("canvas");v.width=1400,v.height=Math.round(1400*g/m);let M=v.getContext("2d");M.fillStyle="#f6f3ea",M.fillRect(0,0,v.width,v.height);let y=1180,w=y*n.height/n.width;M.drawImage(n,(1400-y)/2,(v.height-w)/2,y,w);let b=new Ve(v);b.colorSpace=me,b.anisotropy=8;let x=new zt(new Oe(m,g,.06),[a,a,a,a,new Wt({map:b,roughness:.6}),a]);x.position.y=5.8,p.add(x)}h(p)}}var bh=class{constructor(t,e){this.dr=t,this.m=new zt(new $t,new rn({vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1,side:ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.m.frustumCulled=!1,this.m.visible=!1,this.m.renderOrder=1,this.tak=!0,e.add(this.m)}ustaw(t){if(!t||t.o.length<20)return;let e=t.o.length,n=new Float32Array(e*6),i=new Float32Array(e*6),r=[],a=new xt(16230596),o=new xt(16722452),l={};for(let h=0;h<e;h++){let u=(t.o[Math.max(0,h-1)]+t.o[h]*2+t.o[Math.min(e-1,h+1)])/400,d=t.h[h]?o:a;if([-.075,.075].forEach((f,p)=>{this.dr.punkt(h*2,u+f,l),n.set([l.px,l.py+.04,l.pz],h*6+p*3),i.set([d.r,d.g,d.b],h*6+p*3)}),h<e-1){let f=h*2;r.push(f,f+1,f+2,f+1,f+3,f+2)}}this.m.geometry.dispose();let c=this.m.geometry=new $t;c.setAttribute("position",new ie(n,3)),c.setAttribute("color",new ie(i,3)),c.setIndex(r),this.jest=!0,this.m.visible=this.tak}przelacz(){this.tak=!this.tak,this.m.visible=this.tak&&!!this.jest}};var c0=s=>()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},we=(s,t,e)=>new U(s,t,e);function Eh(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"));let i=new Ve(n);return i.colorSpace=me,i.anisotropy=4,i}var LS=s=>Eh(256,256,t=>{t.lineCap="round";let e=(n,i,r,a,o)=>{t.strokeStyle=`hsl(${78+s()*26},${30+s()*16}%,${o}%)`,t.beginPath(),t.moveTo(n,i),t.lineTo(n+Math.cos(r)*a,i+Math.sin(r)*a),t.stroke()};t.strokeStyle="#3b2c1e",t.lineWidth=5,t.beginPath(),t.moveTo(0,128),t.lineTo(238,128),t.stroke();for(let n=0;n<46;n++){let i=.02+.95*n/46,r=i*244,a=n%2?1:-1,o=((1-i)**.5*104+8)*(.38+s()*.74),l=a*(.55+s()*.6);for(let c=0;c<o;c+=2.2){let h=r+Math.cos(l)*c,u=128+Math.sin(l)*c;t.lineWidth=2.1;for(let d of[-1,1])e(h,u,l+d*(.6+s()*.4),8+s()*6,8+s()*11+c/o*11)}}for(let n=0;n<238;n+=1.6)for(let i of[-1,1])t.lineWidth=2,e(n,128,i*(.7+s()*.4),10+s()*5,9+s()*12)}),zS=s=>Eh(512,512,t=>{for(let e=0;e<1050;e++){let n=s()*6.283,i=Math.sqrt(s())*226*(.8+.2*Math.sin(n*5+1)),r=256+Math.cos(n)*i,a=256+Math.sin(n)*i,o=10+s()*9,l=e/1050;t.save(),t.translate(r,a),t.rotate(s()*6.283),t.fillStyle=`hsl(${80+s()*24},${28+s()*16}%,${13+l*16+s()*9}%)`,t.beginPath(),t.moveTo(-o,0),t.quadraticCurveTo(0,-o*.72,o,0),t.quadraticCurveTo(0,o*.72,-o,0),t.fill(),t.restore()}}),ca=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}karta(t,e,n,i,r,a,o,l){let c=this.p.length/3;for(let[h,u]of[[0,-1],[1,-1],[1,1],[0,1]]){let d=t.clone().addScaledVector(e,h*i).addScaledVector(n,u*r/2),f=a(d),p=h?l:o;this.p.push(d.x,d.y,d.z),this.n.push(f.x,f.y,f.z),this.u.push(h,(u+1)/2),this.c.push(p,p,p)}this.i.push(c,c+1,c+2,c,c+2,c+3)}walec(t,e,n,i,r,a,o=7){let l=e.clone().sub(t).normalize(),c=Math.abs(l.y)>.9?we(1,0,0):we(0,1,0),h=c.clone().cross(l).normalize(),u=l.clone().cross(h),d=this.p.length/3,f=t.distanceTo(e);for(let[p,_,m,g]of[[t,n,0,r],[e,i,f,a]])for(let v=0;v<=o;v++){let M=v/o*6.2832,y=h.clone().multiplyScalar(Math.cos(M)).addScaledVector(u,Math.sin(M));this.p.push(p.x+y.x*_,p.y+y.y*_,p.z+y.z*_),this.n.push(y.x,y.y,y.z),this.u.push(v/o*2,m*.45),this.c.push(g,g,g)}for(let p=0;p<o;p++)this.i.push(d+p,d+p+1,d+o+1+p,d+p+1,d+o+2+p,d+o+1+p)}geo(){let t=new $t;return t.setAttribute("position",new Ht(this.p,3)),t.setAttribute("normal",new Ht(this.n,3)),t.setAttribute("uv",new Ht(this.u,2)),t.setAttribute("color",new Ht(this.c,3)),t.setIndex(this.i),t}};function l0(s,t,e,n){let i=new ca,r=new ca;i.walec(we(0,-.6,0),we(0,t*.5,0),.3,.17,.34,.5),i.walec(we(0,t*.5,0),we(0,t*.99,0),.17,.02,.5,.8,5);let a=Math.round((t-e)/.82),o=s()*6;for(let l=0;l<a;l++){let c=l/a,h=e+(t-e-.5)*c,u=n*(1-h/t)**.8*(.82+s()*.3)+.45,d=c>.85?4:8;for(let f=0;f<d;f++){o+=6.2832/d+s()*.3;let p=-.16-.4*(1-c)+s()*.12,_=we(Math.cos(o)*Math.cos(p),Math.sin(p),Math.sin(o)*Math.cos(p)),m=we(-Math.sin(o),0,Math.cos(o)),g=m.clone().cross(_),v=w=>we(w.x,0,w.z).normalize().multiplyScalar(.75).add(we(0,.65,0)).normalize(),M=.42+.58*c,y=(f%2?1:-1)*(.35+s()*.55);r.karta(we(0,h+s()*.5,0),_,m.clone().multiplyScalar(Math.cos(y)).addScaledVector(g,Math.sin(y)),u,u*.5+.3,v,M*.36,M*(.85+s()*.3))}}return r.karta(we(0,t-1.5,0),we(0,1,0),we(1,0,0),1.7,.8,()=>we(0,1,0),1,1),{pien:i.geo(),lisc:r.geo(),H:t,W:n*2.3}}function wh(s,t,e,n,i,r){let a=new ca,o=new ca,l=t*.014,c=we((s()-.5)*.8,t*.45,(s()-.5)*.8),h=we(c.x*1.8,t*.8,c.z*1.8);a.walec(we(0,-.6,0),c,l,l*.7,.42,.5),a.walec(c,h,l*.7,l*.2,.5,.7,6);let u=we(c.x*1.2,(t+e)/2,c.z*1.2),d=(t-e)/2;for(let f=0;f<6;f++){let p=f*1.05+s(),_=e+(t-e)*(.05+.1*f),m=we(c.x*_/t*1.5,_,c.z*_/t*1.5);a.walec(m,we(m.x+Math.cos(p)*n*.7,_+t*.13,m.z+Math.sin(p)*n*.7),l*.3,l*.08,.45,.6,4)}for(let f=0;f<i;f++){let p=f*2.39996,_=1-2*(f+.5)/i,m=Math.sqrt(1-_*_),g=.6+.38*s(),v=we(u.x+Math.cos(p)*m*n*g,u.y+_*d*g,u.z+Math.sin(p)*m*n*g),M=we(s()-.5,(s()-.5)*.8,s()-.5).normalize(),y=we(s()-.5,s()-.5,s()-.5).cross(M).normalize(),w=r*(.8+s()*.45),b=Math.min(1,.42+.36*(_*g+1)/2*1.6)*(.86+s()*.22);v.addScaledVector(M,-w/2),o.karta(v,M,y,w,w,x=>x.clone().sub(u).multiply(we(1/n,.9/d,1/n)).add(we(0,.35,0)).normalize(),b,b)}return{pien:a.geo(),lisc:o.geo(),H:t,W:(n+r*.5)*2.1}}var Th=class{constructor(t,e,n,i,r){this.T=t,this.scena=e;let a=t.S,o=c0(4807),l=LS(o),c=zS(o),h=t.j.siatki[0],u=t.j.las,d=t.d.las,f=t.droga;this.blisko=r?38:62,this.uB={value:this.blisko},this.uK={value:we(0,0,0)},this.uT={value:0};let p=E=>{E.uniforms.uT=this.uT,E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 iw = vec3(0.);
#ifdef USE_INSTANCING
iw = instanceMatrix[3].xyz;
#endif
transformed += vec3(sin(uT*1.1+iw.x*.3+position.y*.35), 0., cos(uT*.9+iw.z*.3+position.x*.4))*.006*position.y*length(position.xz);`),E.fragmentShader=E.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},_=(E,I)=>{let z=new Gr({map:E,color:I,alphaTest:.42,side:ye,vertexColors:!0});return z.onBeforeCompile=p,z},m=(E,I)=>new Gr({map:E,color:I,vertexColors:!0}),g=_(l,new xt(1.75,1.75,1.25)),v=_(c,new xt(1.7,1.75,1.25)),M=m(n.koraS,16777215),y=m(n.koraB,new xt(1.5,1.55,1.5));this.rodz=[[l0(o,25,6.5,3.2),g,M],[l0(o,19,1,3.2),g,M],[wh(o,25,9,5,60,4),v,y],[wh(o,21,5,4.4,54,3.7),v,y],[wh(o,8.5,1.1,2.3,32,2.1),v,y],[wh(o,2.3,.1,1.25,17,1.2),v,y]],this.obrazki(i);let w=(E,I)=>{let z=Math.round((E-u.x)/u.d),k=Math.round((I-u.z)/u.d);return z>=0&&k>=0&&z<u.nx&&k<u.nz&&d[k*u.nx+z]>127},b=(E,I)=>(t.d.e0[Math.round((I-h.z)/h.d)*h.nx+Math.round((E-h.x)/h.d)]-20)/4,x=(h.nx-1)*h.d,S=(h.nz-1)*h.d,A=[];for(let E=0;E<f.n;E+=14)A.push(f.d[E*7],f.d[E*7+2]);let C=(E,I)=>Math.sin(E*.021+1.3)*Math.cos(I*.017)+Math.sin(E*.007-I*.011)*.8,L=[],P=(E,I,z,k,D)=>L.push(E,t.wys(E,I)-.15,I,o()*6.283,k,z,D);if(t.d.drzewa){let E=t.d.drzewa,I=this.rodz.map(([z])=>z.H);for(let z=0;z<E.length;z+=4){let k=h.x+E[z]/16,D=h.z+E[z+1]/16,B=E[z+3];r&&b(k,D)>56&&o()<.3||P(k,D,B,E[z+2]/200/I[B],.82+o()*.34)}for(let z=0;z<f.n-2;z+=r?6:3)for(let k of[-1,1]){if(o()<.5)continue;let D=f.punkt(z+o()*3,0,{}),B=k*(D.hw+3.2+o()*22),O=D.x-Math.sin(D.th)*B,V=D.z+Math.cos(D.th)*B;w(O,V)&&b(O,V)>2.4&&P(O,V,4,.35+o()*.6,.74+o()*.3)}}else{let E=r?7.4:6;for(let I=4;I<S-4;I+=E)for(let z=4;z<x-4;z+=E){let k=h.x+z+(o()-.5)*E*.95,D=h.z+I+(o()-.5)*E*.95,B=o(),O=o(),V=o();if(!w(k,D)){B<.006&&b(k,D)>6&&P(k,D,O<.5?1:3,a*(.6+V*.4),1.1);continue}let J=b(k,D);if(J<2.6)continue;let K=J;if(J>57){let Q=1e9;for(let ot=0;ot<A.length;ot+=2){let et=(A[ot]-k)**2+(A[ot+1]-D)**2;et<Q&&(Q=et)}if(K=Math.sqrt(Q),K>110&&B>(r?.22:.38))continue}let it=C(k,D)+(O-.5)*1.5>.15,W=it?V<.3?1:0:V<.28?3:2;J<6&&V>.45?W=it?1:4:V>.86&&(W=4),P(k,D,W,a*(.74+o()*.42)*(K>110?1.22:1),.82+o()*.32)}}for(let E=0;E<f.n-2;E+=r?5:2.6)for(let I of[-1,1]){if(o()<.35)continue;let z=f.punkt(E+o()*2,0,{}),k=I*(z.hw+2.7+o()*o()*7),D=z.x-Math.sin(z.th)*k,B=z.z+Math.cos(z.th)*k;w(D,B)&&b(D,B)>1.1&&P(D,B,5,a*(.5+o()*.65),.8+o()*.4)}this.d=new Float32Array(L),this.n=L.length/7,this.siatka(),this.blisk()}obrazki(t){let e=this.rodz.length,n=256,i=512,r=this.rt=new cn(n*e,i,{type:Qe,generateMipmaps:!0,minFilter:Yn,magFilter:Te,samples:4}),a=new Ki,o=new ns(16773596,2.5);o.position.set(.5,1,.75),a.add(o,new Vs(12900596,11773326,1.5));let l=new pi,c=t.getClearColor(new xt),h=t.getClearAlpha(),u=t.autoClear;t.setRenderTarget(r),t.setClearColor(0,0),t.clear(),t.autoClear=!1,this.rodz.forEach(([d,f,p],_)=>{let m=new he;m.add(new zt(d.pien,p),new zt(d.lisc,f)),a.add(m),l.left=-d.W/2,l.right=d.W/2,l.bottom=0,l.top=d.H*1.02,l.near=-30,l.far=30,l.updateProjectionMatrix(),r.viewport.set(_*n,0,n,i),r.scissor.set(_*n,0,n,i),r.scissorTest=!0,t.setRenderTarget(r),t.render(a,l),a.remove(m)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(c,h),t.autoClear=u,r.texture.generateMipmaps=!0}siatka(){let t=this.rodz.length,e=new qn(1,1).translate(0,.5,0),n=new rn({map:this.rt.texture,side:ye,alphaTest:.4});n.onBeforeCompile=c=>{c.uniforms.uK=this.uK,c.uniforms.uB=this.uB,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uK; uniform float uB; attribute vec4 aD;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vec2(((aD.w > 0. ? uv.x : 1.-uv.x)+aD.z)/${t}., uv.y);`).replace("#include <project_vertex>","vec3 iw = instanceMatrix[3].xyz, dk = uK-iw; float dd = length(dk.xz); vec2 pr = vec2(dk.z,-dk.x)/max(dd,.01); vec3 wp = iw + vec3(pr.x*position.x*aD.x, position.y*aD.y, pr.y*position.x*aD.x)*step(uB, dd); vec4 mvPosition = viewMatrix*vec4(wp,1.); gl_Position = projectionMatrix*mvPosition;"),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`vec4 tk = texture2D(map, vMapUv); vec2 px = vMapUv*vec2(${256*t}.,512.); float lod = max(0.,.5*log2(max(dot(dFdx(px),dFdx(px)),dot(dFdy(px),dFdy(px))))); float al = tk.a*(1.+lod*.30); diffuseColor.rgb *= tk.rgb/max(tk.a,.02); diffuseColor.a = al;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.a = 1.;`)};let i=new Map,r=this.d,a=200;this.kom=new Map;for(let c=0;c<this.n;c++){let h=r[c*7],u=r[c*7+2],d=Math.floor(h/a)+","+Math.floor(u/a),f=Math.floor(h/40)*4096+Math.floor(u/40);(i.get(d)||i.set(d,[]).get(d)).push(c),(this.kom.get(f)||this.kom.set(f,[]).get(f)).push(c)}let o=new Ot,l=new xt;for(let c of i.values()){let h=e.clone(),u=new Float32Array(c.length*4),d=new qe(h,n,c.length),f=new Ln;c.forEach((p,_)=>{let m=p*7,g=this.rodz[r[m+5]][0],v=r[m+4];u[_*4]=g.W*v,u[_*4+1]=g.H*1.02*v,u[_*4+2]=r[m+5],u[_*4+3]=r[m+3]>3.14?1:-1,d.setMatrixAt(_,o.makeTranslation(r[m],r[m+1],r[m+2]));let M=r[m+6];d.setColorAt(_,l.setRGB(M*1.02,M,M*.94)),f.expandByPoint(we(r[m],r[m+1],r[m+2]))}),h.setAttribute("aD",new Wn(u,4)),d.boundingSphere=f.getBoundingSphere(new An),d.boundingSphere.radius+=34,d.matrixAutoUpdate=!1,this.scena.add(d)}}blisk(){this.bl=this.rodz.map(([t,e,n],i)=>{let r=i===5?420:460,a=new qe(t.pien,n,r),o=new qe(t.lisc,e,r);for(let l of[a,o])l.castShadow=i!==5,l.frustumCulled=!1,l.count=0,l.setColorAt(0,new xt(1,1,1)),this.scena.add(l);return[a,o,r]}),this.ost=we(1e9,0,0)}klatka(t,e){this.uT.value=e,this.uK.value.copy(t.position);let n=t.position;if((n.x-this.ost.x)**2+(n.z-this.ost.z)**2<25)return;this.ost.copy(n);let i=this.d,r=this.blisko+6,a=this.rodz.map(()=>0),o=new Ot,l=new be,c=we(0,1,0),h=we(0,0,0),u=we(1,1,1),d=new xt;for(let f=Math.floor((n.x-r)/40);f<=Math.floor((n.x+r)/40);f++)for(let p=Math.floor((n.z-r)/40);p<=Math.floor((n.z+r)/40);p++)for(let _ of this.kom.get(f*4096+p)||[]){let m=_*7;if((i[m]-n.x)**2+(i[m+2]-n.z)**2>r*r)continue;let g=i[m+5],[v,M,y]=this.bl[g];if(a[g]>=y)continue;o.compose(h.set(i[m],i[m+1],i[m+2]),l.setFromAxisAngle(c,i[m+3]),u.setScalar(i[m+4])),v.setMatrixAt(a[g],o),M.setMatrixAt(a[g],o);let w=i[m+6];d.setRGB(w*1.02,w,w*.94),v.setColorAt(a[g],d),M.setColorAt(a[g]++,d)}this.bl.forEach(([f,p],_)=>{for(let m of[f,p])m.count=a[_],m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0})}};function uf(s,t,e){let n=new he;n.name="domy",t.add(n);let i=c0(77),r=s.droga,a=Eh(256,256,p=>{for(let _=0;_<16;_++)p.fillStyle=`hsl(${24+i()*8},${32+i()*10}%,${19+i()*9}%)`,p.fillRect(0,_*16,256,15),p.fillStyle="rgba(0,0,0,.5)",p.fillRect(0,_*16+15,256,1)}),o=Eh(256,256,p=>{for(let _=0;_<16;_++)for(let m=0;m<17;m++)p.fillStyle=`hsl(${8+i()*10},${22+i()*12}%,${15+i()*8}%)`,p.fillRect(m*16-_%2*8,_*16,15,15)});for(let p of[a,o])p.wrapS=p.wrapT=kn;let l=new Wt(e?{color:13617338,roughness:.95}:{map:a,roughness:.9}),c=new Wt({map:o,roughness:.85,side:ye}),h=new Wt({color:14275524,roughness:.95}),u=new Wt({color:1911349,roughness:.15,metalness:.4}),d=new Wt({color:15328470,roughness:.8});for(let p of s.j.bud||[]){let _=p.pkt,m=0,g=0;for(let et=1;et<_.length;et++){let $=_[et][0]-_[et-1][0],ct=_[et][1]-_[et-1][1],vt=Math.hypot($,ct);vt>g&&(g=vt,m=Math.atan2(ct,$))}let v=Math.cos(m),M=Math.sin(m),y=1e9,w=-1e9,b=1e9,x=-1e9;for(let[et,$]of _){let ct=et*v+$*M,vt=-et*M+$*v;y=Math.min(y,ct),w=Math.max(w,ct),b=Math.min(b,vt),x=Math.max(x,vt)}let S=w-y,A=x-b;if(S<4||A<3)continue;let C=(y+w)/2,L=(b+x)/2,P=C*v-L*M,E=C*M+L*v;if(Math.abs(r.rzut(P,E,p.s,60).off)<Math.hypot(S,A)/2+4)continue;let I=-m;A>S&&([S,A]=[A,S],I-=Math.PI/2);let z=1e9;for(let et of[-1,1])for(let $ of[-1,1])z=Math.min(z,s.wys(P+et*S*.35,E+$*A*.35));let k=new he,D=S*A>170,B=p.h>3?Math.min(A*.5,p.h*.42,6.5):Math.min(A*.62,6.5),O=p.h>3?Math.max(2.5,p.h-B):D?5.6:3.2,V=(et,$,ct,vt,yt,It,Nt)=>{let X=new zt(new Oe(et,$,ct),vt);return X.position.set(yt,It,Nt),X.castShadow=X.receiveShadow=!0,k.add(X),X};V(S,5,A,h,0,-1.1,0);let J=V(S*.985,O-1.4,A*.985,l,0,1.4+(O-1.4)/2,0);{let et=J.geometry.attributes.uv;for(let $=0;$<et.count;$++)et.setXY($,et.getX($)*2,et.getY($)*(O-1.4)/3)}let K=new Or([new ut(-A/2,0),new ut(A/2,0),new ut(0,B)]),it=new zt(new eo(K,{depth:S*.97,bevelEnabled:!1}),l);it.geometry.scale(1,1,1),it.rotation.y=Math.PI/2,it.position.set(-S*.485,O,0),it.castShadow=!0;{let et=it.geometry.attributes.uv;for(let $=0;$<et.count;$++)et.setXY($,et.getX($)/5,et.getY($)/3)}k.add(it);let W=Math.hypot(A/2,B)+.9,Q=Math.atan2(B,A/2);for(let et of[-1,1]){let $=new zt(new Oe(S+1.6,.16,W),c),ct=$.geometry.attributes.uv;for(let vt=0;vt<ct.count;vt++)ct.setXY(vt,ct.getX(vt)*S/5,ct.getY(vt)*W/5);$.rotation.x=et*Q,$.position.set(0,O+B-Math.sin(Q)*(W/2)+.12,et*Math.cos(Q)*(W/2)),$.castShadow=$.receiveShadow=!0,k.add($)}let ot=Math.max(2,Math.floor(S/3));for(let et=0;et<(p.h>3?Math.max(1,Math.floor((O-.6)/2.6)):D?2:1);et++)for(let $=0;$<ot;$++)for(let ct of[-1,1]){let vt=($+.5)/ot*S-S/2,yt=2.35+et*2.6;yt+.7>O||(V(1.15,1.25,.08,d,vt,yt,ct*A/2),V(.95,1.05,.1,u,vt,yt,ct*(A/2+.01)))}V(.7,2.2,.7,h,S*.2,O+B*.8,A*.12),k.position.set(P,z,E),k.rotation.y=I,n.add(k)}let f=new Map;n.updateMatrixWorld(!0),n.traverse(p=>{if(!p.isMesh)return;let _=p.matrixWorld.elements,m=Math.floor(_[12]/300)+","+Math.floor(_[14]/300)+","+p.material.uuid;f.has(m)||f.set(m,{m:p.material,l:[]});let g=p.geometry.index?p.geometry.toNonIndexed():p.geometry.clone();g.applyMatrix4(p.matrixWorld);for(let v of Object.keys(g.attributes))["position","normal","uv"].includes(v)||g.deleteAttribute(v);g.clearGroups(),f.get(m).l.push(g)}),n.clear();for(let{m:p,l:_}of f.values()){let m=new zt(Mg(_),p);m.castShadow=p!==u,m.receiveShadow=!0,m.matrixAutoUpdate=!1,n.add(m)}}var Qt=(s,t)=>s+Math.random()*(t-s),Qs=s=>s[Math.floor(Math.random()*s.length)],tr=(s,t,e)=>Math.min(e,Math.max(t,s)),NS={krowa1:1,krowa2:0,krowa3:1,krowa4:1,koza:1,owca:1,sedan:1,peugeot:1,autobus:1,jelen:1};async function u0(s,t){let e=new as,n={};return await Promise.all(Object.entries(NS).filter(([i])=>t.includes(i)).map(async([i,r])=>{let a=await e.loadAsync(`m/${i}.glb`);a.scene.updateMatrixWorld(!0);let o=[];a.scene.traverse(l=>{if(!l.isMesh)return;let c=l.geometry.clone().applyMatrix4(l.matrixWorld);r&&c.rotateY(Math.PI),l.material.metalness=Math.min(l.material.metalness,.3),l.material.envMapIntensity=1,o.push([c,l.material])}),n[i]=o,s?.()})),n}var h0={value:0};function DS(s,t){let e=s.clone(),n={uF:{value:0},uA:{value:0}};return e.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uF, uA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
    float nz = clamp(1.-position.y/${(t*.46).toFixed(3)},0.,1.), fz = uF + (position.z<0.?0.:3.14) + (position.x<0.?0.:3.14) + (position.z<0.?0.:.7);
    transformed.z += sin(fz)*nz*uA*${(t*.17).toFixed(3)}; transformed.y += max(0.,cos(fz))*nz*uA*${(t*.05).toFixed(3)};
    float gl = smoothstep(${(-t*.42).toFixed(3)},${(-t*.8).toFixed(3)},position.z); transformed.y += sin(uF*2.)*gl*uA*.03;`)},e.customProgramCacheKey=()=>"nogi"+t,e.userData.u=n,e}var kS={sedan:{L:4.1,W:1.65,v:10.5,dz:"silnik",nazwa:"Czo\u0142\xF3wka z autem"},peugeot:{L:3.9,W:1.75,v:12,dz:"silnik",nazwa:"Czo\u0142\xF3wka z autem"},autobus:{L:9.2,W:2.5,v:7.5,dz:"autobus",nazwa:"Czo\u0142\xF3wka z autobusem"}},US={krowa:{mod:["krowa1","krowa2","krowa3","krowa4"],h:1.4,L:2.3,W:.75,v:.75,dz:["muu1","muu2"],co:"Krowa",rada:"S\u0142yszysz dzwonki? Zwolnij."},koza:{mod:["koza"],h:.86,L:1.2,W:.4,v:2.3,dz:["koza"],co:"Koza",rada:"Kozy biegaj\u0105. Patrz, dok\u0105d id\u0105."},owca:{mod:["owca"],h:.76,L:1.2,W:.5,v:.9,dz:["owca"],co:"Owca",rada:"Omijaj stado od ty\u0142u."},jelen:{mod:["jelen"],h:1.2,L:1.5,W:.45,v:3,dz:[],co:"Jele\u0144",rada:"Za pierwszym zwykle biegnie drugi."}},Ah=class{constructor(t,e,n,i,r,a,o,l){Object.assign(this,{tr:l,brzeg:o,T:t,dr:t.droga,scena:e,modele:n,dz:r,telefon:a,auta:[],zwierz:[],kam:[],strefy:[],pyl:[],q:{},tA:0});let c=this.geoK=[0,1,2].map(p=>{let _=new no(1,3),m=_.attributes.position,g=new U,v=[...Array(9)].map(()=>new U(Qt(-1,1),Qt(-1,1),Qt(-1,1)).normalize());for(let M=0;M<m.count;M++){g.fromBufferAttribute(m,M).normalize();let y=1;for(let w of v)y=Math.min(y,(.66+p*.05)/Math.max(.2,g.dot(w)));m.setXYZ(M,g.x*y,g.y*y*.8,g.z*y)}return _.computeVertexNormals(),_});this.matK=new Wt({map:i.skala,normalMap:i.skalaN,roughness:.95}),this.matK.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float sg = dot(diffuseColor.rgb, vec3(.333)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(sg)*vec3(1.03,1.,.95), .7)*1.75;`)};let h=document.createElement("canvas");h.width=h.height=64;let u=h.getContext("2d"),d=u.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,"rgba(255,255,255,.7)"),d.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=d,u.fillRect(0,0,64,64);let f=new Ve(h);for(let p=0;p<46;p++){let _=new Fa(new Nr({map:f,color:13615787,transparent:!0,depthWrite:!1,opacity:0}));_.visible=!1,e.add(_),this.pyl.push({s:_,t:9,v:new U})}this.ziele\u0144(c),this.nowaGra()}grunt(t,e,n){let i=this.dr.rzut(t,e,n,16),r=this.dr.wez(i.s,this.q);return{off:i.off,s:i.s,y:Math.abs(i.off)<r.hw+.7?r.y+r.bank*i.off:this.T.wys(t,e),hw:r.hw}}prosto(t,e=26){let n=0;for(let i=-e;i<=e;i+=4)n=Math.max(n,Math.abs(this.dr.wez(t+i,this.q).k));return n<.03}nowaGra(){for(let i of[this.auta,this.zwierz,this.kam]){for(let r of i)this.scena.remove(r.g),r.gl?.stop();i.length=0}if(this.strefy.length=0,this.tA=4,this.tr.pusto)return;let t=this.dr.meta,e=this.tr.stada;e.forEach((i,r)=>{let a=240+(t-420)*r/e.length,o=a+(t-420)/e.length-60,l=Qt(a,o);for(let h=0;h<40&&!this.prosto(l,34);h++)l=Qt(a,o);let c=i==="krowa"?2+Math.floor(Math.random()*3):i==="jelen"?2+Math.floor(Math.random()*2):4;for(let h=0;h<c;h++)this.dodajZw(i,l+Qt(-9,9),h)});let n=[];for(let i=160;i<t-120;i+=12)for(let r of[-1,1]){let a=this.dr.wez(i,this.q),o=r*(a.hw+9);this.T.wys(a.x-Math.sin(a.th)*o,a.z+Math.cos(a.th)*o)-a.y>5.5&&this.prosto(i,16)&&n.push([i,r])}for(let i=0;i<6&&n.length;i++){let r=Qs(n);this.strefy.every(a=>Math.abs(a.s-r[0])>260)&&this.zwierz.every(a=>Math.abs(a.s0-r[0])>60)&&this.strefy.push({s:r[0],st:r[1],poszlo:!1})}}bryla(t,e){let n=new he,i=[];for(let[r,a]of this.modele[t]){let o=e?DS(a,e):a;e&&i.push(o.userData.u);let l=new zt(r,o);l.castShadow=!0,l.receiveShadow=!e,n.add(l)}return n.rotation.order="YXZ",this.scena.add(n),{g:n,us:i}}wznow(t){for(let e=this.auta.length-1;e>=0;e--){let n=this.auta[e],i=n.s-t;i>-20&&i<(n.kier>0?90:45)&&(this.scena.remove(n.g),n.gl?.stop(),this.auta.splice(e,1))}for(let e of this.zwierz){let n=e.s-t;if(n>-5&&n<32){let i=Math.sign(e.off)||-1;e.off=i*(this.dr.wez(e.s,this.q).hw+.1),e.kier=i,e.obr=1.45,e.vc=e.v=0,e.tz=9}}for(let e of this.kam)e.spi&&e.s>t-5&&e.s<t+30&&(e.t=99)}limZw(t,e){return this.brzeg[Math.sign(t.off)||1][Math.floor(t.s)]?e+.45-t.R.L/2:e+1.1}dodajZw(t,e,n){let i=US[t],{g:r,us:a}=this.bryla(Qs(i.mod),i.h),o=Math.random()<.5?-1:1,l=this.dr.wez(e,this.q),c=this.brzeg[o][Math.floor(e)]?l.hw+.4-i.L/2:l.hw+1.4;this.zwierz.push({g:r,us:a,R:i,rod:t,s0:e,s:e,off:o*Qt(l.hw*.1,c),kier:-o,v:0,vc:0,f:Qt(0,6),tz:Qt(0,3),rusz:!1,obr:Qt(-.5,.5),dzw:Qt(0,5)})}dodajAuto(t,e,n){if(this.tr.pusto)return;let i=this.auta.filter(f=>f.kier>0).length===0&&Math.random()<.28,r=t.s+(i?Qt(190,320):Qt(330,640));if(r>this.dr.meta-90||r<130||this.auta.some(f=>Math.abs(f.s-r)<45))return;let a=this.dr.wez(r,{}),o=a.x-e.position.x,l=a.z-e.position.z,c=Math.hypot(o,l);if(c<260&&(o*n.x+l*n.z)/c>.3)return;let h=Math.random()<this.tr.autobus?"autobus":Qs(["sedan","peugeot","sedan"]),u=kS[h],{g:d}=this.bryla(h);if(h!=="autobus"){let f=Qs([16777215,16771529,15967386,12574916,16777215]);d.children.forEach(p=>{p.material=p.material.clone(),p.material.color.multiply(new xt(f))})}this.auta.push({g:d,A:u,s:r,kier:i?1:-1,v:u.v*.8,gl:this.dz.petla(u.dz),tk:0})}uderz(t,e,n,i,r,a){let o=t.x-e,l=t.z-n,c=Math.cos(i),h=Math.sin(i),u=o*c+l*h,d=-o*h+l*c;return Math.abs(u)<r/2+.45&&Math.abs(d)<a/2+.24}klatka(t,e,n,i,r){r||(t=0),e.duch=Math.max(0,(e.duch||0)-t);let a=this.dr,o=r&&!e.upadek&&!e.duch;this.tA-=t,this.tA<0&&(this.tA=1.2,this.auta.length<(this.telefon?2:4)&&this.dodajAuto(e,n,i));for(let c=this.auta.length-1;c>=0;c--){let h=this.auta[c],u=a.wez(h.s,this.q),d=h.s-e.s,f=h.kier<0?e.off<.1:!1,p=Math.min(h.A.v,Math.sqrt(2.1/Math.max(Math.abs(u.k),.004))),_=a.wez(h.s+h.kier*14,{}).k;p=Math.min(p,Math.sqrt(2.6/Math.max(Math.abs(_),.004))),h.kier<0&&d>0&&d<34&&f&&(p=1.5),h.kier>0&&d<0&&d>-16&&(p=Math.min(p,e.v*.9));for(let b of this.zwierz)Math.abs(b.off)<4.4&&(b.s-h.s)*h.kier>0&&(b.s-h.s)*h.kier<16+h.A.L/2&&(p=0);for(let b of this.auta)b!==h&&b.kier===h.kier&&(b.s-h.s)*h.kier>0&&(b.s-h.s)*h.kier<16&&(p=Math.min(p,b.v*.9));h.v+=tr(p-h.v,-5*t,2.2*t),h.s+=h.kier*h.v*t;let m=h.kier*(Math.abs(u.k)>.05?1.95:1.72),g=h.A.L*.3,v=a.punkt(h.s+h.kier*g,m,{}),M=a.punkt(h.s-h.kier*g,m,{}),y=Math.atan2(v.pz-M.pz,v.px-M.px);h.g.position.set((v.px+M.px)/2,(v.py+M.py)/2+.02,(v.pz+M.pz)/2),h.g.rotation.set(Math.atan2(v.py-M.py,2*g),-y-Math.PI/2,-v.bank*h.kier*.8);let w=Math.hypot(h.g.position.x-e.x,h.g.position.z-e.z);h.gl?.ust(tr(1.1-w/75,0,1)**2*.9,.85+h.v/h.A.v*.3+tr((d>0?1:-1)*e.v/140,-.1,.12)),h.tk-=t,o&&h.kier<0&&f&&d>4&&d<52&&h.tk<0&&(h.tk=4,this.dz.graj(h.A.dz==="autobus"?"klaksonbus":"klakson",.8)),o&&w<9&&this.uderz(e,h.g.position.x,h.g.position.z,y,h.A.L,h.A.W)&&e.padnij(h.kier<0?h.A.nazwa:h.A.dz==="autobus"?"W ty\u0142 autobusu":"W ty\u0142 auta",h.kier<0?"Trzymaj si\u0119 prawej, zw\u0142aszcza w zakr\u0119cie.":"Wyprzedzaj na prostej, gdy widzisz drog\u0119."),(d<-45||d>760||h.s<60)&&(this.scena.remove(h.g),h.gl?.stop(),this.auta.splice(c,1))}let l=999;for(let c of this.zwierz){let h=c.s-e.s;if(c.g.visible=Math.abs(h)<420,!c.g.visible)continue;let u=a.wez(c.s,this.q),d=this.limZw(c,u.hw);h<105&&h>-10&&(c.rusz=!0),c.tz-=t,c.tz<0&&(c.tz=Qt(2.2,5.5),c.vc=c.rusz&&Math.random()<.78?c.R.v*Qt(.7,1.25):0,Math.random()<.2&&(c.obr=Qt(-.5,.5))),Math.abs(c.off)>d&&Math.sign(c.off)===c.kier&&(c.kier*=-1,c.vc=0,c.tz=Qt(1,4)),c.v+=tr(c.vc-c.v,-1.5*t,1.5*t),c.off+=c.kier*c.v*Math.cos(c.obr)*t,c.s+=c.v*Math.sin(c.obr)*t*.6;let f=a.punkt(c.s,c.off,{}),p=Math.abs(c.off)>u.hw+.5?Math.max(f.py-.1,Math.min(f.py+.8,this.T.wys(f.px,f.pz))):f.py,m=-(f.th+c.kier*Math.PI/2-c.obr*c.kier)-Math.PI/2-c.g.rotation.y;m=Math.atan2(Math.sin(m),Math.cos(m)),c.g.rotation.y+=t?m*Math.min(1,t*2.2):m,c.g.position.set(f.px,p,f.pz),c.f+=t*(c.v/c.R.h*6.2);for(let v of c.us)v.uF.value=c.f,v.uA.value=tr(c.v/c.R.v*1.1,0,1);let g=Math.hypot(f.px-e.x,f.pz-e.z);c.rod==="krowa"&&(l=Math.min(l,g)),c.dzw-=t,o&&g<42&&c.dzw<0&&(c.dzw=Qt(5,12),this.dz.graj(Qs(c.R.dz),tr(1-g/55,.1,.8),Qt(.9,1.1))),o&&g<3&&this.uderz(e,f.px,f.pz,-c.g.rotation.y-Math.PI/2,c.R.L,c.R.W)&&(e.padnij(c.R.co,c.R.rada),this.dz.graj(Qs(c.R.dz),1,1.12))}if(this.dz.poziom("dzwonki",tr(1.15-l/95,0,1)**1.6*.8),o){for(let c of this.strefy)if(!c.poszlo&&c.s-e.s<26+e.v*3.1&&c.s>e.s+12){c.poszlo=!0,this.dz.graj("kamienie",.9);let h=5+Math.floor(Math.random()*3);for(let u=0;u<h;u++)this.dodajKam(c,u)}}for(let c=this.kam.length-1;c>=0;c--){let h=this.kam[c],u=h.g;if(h.op>0){h.op-=t;continue}if(!h.spi&&t)for(let f=0;f<2;f++){let p=t/2,_=u.position;h.v.y-=9.81*p,_.addScaledVector(h.v,p);let m=this.grunt(_.x,_.z,h.s);h.s=m.s;let g=m.y+h.r*.72;if(_.y<g){_.y=g;let M=.7,y=-(this.grunt(_.x+M,_.z,h.s).y-this.grunt(_.x-M,_.z,h.s).y)/(2*M),w=-(this.grunt(_.x,_.z+M,h.s).y-this.grunt(_.x,_.z-M,h.s).y)/(2*M),b=Math.hypot(y,1,w),x=(h.v.x*y+h.v.y+h.v.z*w)/b;if(x<0){let S=-(1+(x<-1?.38:0))*x/b;h.v.x+=y*S,h.v.y+=S,h.v.z+=w*S;let A=Math.abs(m.off)<m.hw?1.1:.35;h.v.multiplyScalar(1-A*p*(x<-1?6:1)),x<-1.6&&this.dym(_,h.r,Math.min(1,-x/6))}}h.o.set(h.v.z,0,-h.v.x).multiplyScalar(1/h.r);let v=h.o.length();v>.05&&(h.qd.setFromAxisAngle(h.o.multiplyScalar(1/v),v*p*.8),u.quaternion.premultiply(h.qd))}if(h.t+=t,h.t>2&&h.v.length()<.5&&(h.spi=!0),h.s<e.s-60||h.t>60){this.scena.remove(u),this.kam.splice(c,1);continue}let d=Math.hypot(u.position.x-e.x,u.position.z-e.z);o&&d<h.r+.22&&u.position.y-e.y<1.7&&u.position.y>e.y-.8&&(h.r>.15?e.padnij("Kamie\u0144","Patrz na zbocze i zostaw sobie miejsce."):e.trzesie=1)}for(let c of this.pyl)c.t<1&&(c.t+=t*.9,c.s.position.addScaledVector(c.v,t),c.s.material.opacity=(1-c.t)*.45*c.m,c.s.scale.setScalar(c.r*(1+c.t*3)),c.t>=1&&(c.s.visible=!1));for(let c of this.kepy||[])c.visible=Math.abs(c.userData.s-e.s)<150||c.userData.c.distanceToSquared(n.position)<9025;h0.value+=t}dym(t,e,n){for(let i=0;i<2;i++){let r=this.pyl.find(a=>a.t>=1);if(!r)return;r.t=0,r.m=n,r.r=e*1.6,r.s.position.copy(t),r.v.set(Qt(-.6,.6),Qt(.2,1),Qt(-.6,.6)),r.s.visible=!0}}dodajKam(t,e){let n=t.s+Qt(-7,7),i=this.dr.wez(n,{}),r=t.st*(i.hw+Qt(6.5,11)),a=i.x-Math.sin(i.th)*r,o=i.z+Math.cos(i.th)*r,l=e===0?Qt(.42,.6):Qt(.12,.36),c=new zt(Qs(this.geoK),this.matK);c.scale.setScalar(l),c.castShadow=!0,c.position.set(a,this.T.wys(a,o)+Qt(.4,2.5),o),c.quaternion.random(),this.scena.add(c);let h=Qt(1.5,3.8)*-t.st;this.kam.push({g:c,r:l,s:n,t:0,op:e*Qt(.05,.22),spi:!1,v:new U(-Math.sin(i.th)*h+Qt(-.8,.8),0,Math.cos(i.th)*h+Qt(-.8,.8)),o:new U,qd:new be}),this.dym(c.position,l,.8)}ziele\u0144(t){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d");for(let b=0;b<46;b++){let x=128+Qt(-56,56),S=Qt(90,236),A=Qt(-52,52),C=Qt(3,6.5),L=Qt(0,1),P=i.createLinearGradient(0,256,0,256-S);P.addColorStop(0,"#46512a"),P.addColorStop(1,L<.3?"#c3b471":L<.7?"#8c9c4a":"#a5ab5e"),i.fillStyle=P,i.beginPath(),i.moveTo(x-C,256),i.quadraticCurveTo(x-C*.4+A*.3,256-S*.55,x+A,256-S),i.quadraticCurveTo(x+C*.8+A*.3,256-S*.5,x+C,256),i.fill()}let r=new Ve(n);r.colorSpace=me,r.anisotropy=4;let a=[],o=[],l=[];for(let b=0;b<3;b++){let x=b/3*Math.PI,S=Math.cos(x)*.5,A=Math.sin(x)*.5,C=b*4;a.push(-S,0,-A,S,0,A,S,.8,A,-S,.8,-A),o.push(0,0,1,0,1,1,0,1),l.push(C,C+1,C+2,C,C+2,C+3)}let c=new $t;c.setAttribute("position",new Ht(a,3)),c.setAttribute("uv",new Ht(o,2)),c.setAttribute("normal",new Ht(a.map((b,x)=>x%3===1?1:0),3)),c.setIndex(l);let h=new Wt({map:r,alphaTest:.38,side:ye,roughness:1});h.onBeforeCompile=b=>{b.uniforms.uT=h0,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 iw = instanceMatrix[3].xyz; transformed.x += sin(uT*2.1+iw.x*.7+iw.z*.4)*.07*position.y; transformed.z += cos(uT*1.7+iw.z*.8)*.05*position.y;`),b.fragmentShader=b.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};let u=new Ot,d=new be,f=new mn,p=new U,_=new U,m=new xt;this.kepy=[];let g=this.dr,v=this.T,M=70,y=this.telefon?130:this.T.barwa?620:330,w=(b,x,S)=>{let A=v.j.siatki[0],C=Math.round((b-A.x)/A.d),L=Math.round((x-A.z)/A.d);return C>=0&&L>=0&&C<A.nx&&L<A.nz&&v.d.e0[L*A.nx+C]>20+S*4};for(let b=0;b<g.n-M;b+=M){let x=g.wez(b+M/2,{}),S=new qe(c,h,y),A=t.map(E=>new qe(E,this.matK,26)),C=0,L=[0,0,0],P=(E,I,z)=>{let k=b+Math.random()*M,D=g.wez(k,this.q),B=Math.random()<.5?-1:1,O=E+(I-E)*Math.random()**1.8,V=B*(D.hw+O),J=D.x-Math.sin(D.th)*V,K=D.z+Math.cos(D.th)*V,it=g.rzut(J,K,k,60);if(Math.abs(it.off)<E+g.wez(it.s,this.q).hw-.2)return!1;for(let $ of g.agrafki)if(Math.abs($-k)<160){let ct=g.rzut(J,K,2*$-k,40),vt=g.wez(ct.s,this.q);if(Math.hypot(vt.x-J,vt.z-K)<vt.hw+E)return!1}if(v.barwa&&!w(J,K,this.brzeg[B][Math.floor(k)]===3?3:1.6))return!1;let W=v.wys(J,K),Q=.8,ot=v.wys(J+Q,K)-v.wys(J-Q,K),et=v.wys(J,K+Q)-v.wys(J,K-Q);return p.set(J,W,K),z(Math.hypot(ot,et)/(2*Q),v.swiatlo(J,K))};for(let E=0;E<y*2&&C<y;E++)P(1.15,15,(I,z)=>{if(I>.95||I>.6&&Math.random()<.6)return;let k=v.barwa?.(p.x,p.z),D=k?Qt(.14,.4):Qt(.28,.72);if(k&&(k[1]-k[2])/(k[1]+.02)<Qt(.3,.62))return;u.compose(p,d.setFromEuler(f.set(Qt(-.15,.15),Qt(0,6.3),Qt(-.15,.15))),_.set(D*Qt(.9,1.6),D,D*Qt(.9,1.6))),S.setMatrixAt(C,u);let B=(.45+.55*z[0]/255)*Qt(.8,1.15);S.setColorAt(C++,k?m.setRGB(k[0]/.3*B,k[1]/.33*B,k[2]/.1*B*.8):this.tr.las?m.setRGB(B*Qt(.5,.68),B*.68,B*.44):m.setRGB(B*Qt(.9,1.15),B,B*.85))});for(let E=0;E<90;E++)P(1.3,20,(I,z)=>{let k=E%3;if(L[k]>=26||I>.75)return;let D=v.barwa?.(p.x,p.z),B=Math.random()**3*(D?.28:1.1)+(D?.06:.1);if(D&&(D[1]-D[2])/(D[1]+.02)>.55)return;p.y-=B*.25,u.compose(p,d.random(),_.setScalar(B)),A[k].setMatrixAt(L[k],u);let O=.4+.6*z[0]/255;A[k].setColorAt(L[k]++,D?m.setRGB(D[0]*1.7*O,D[1]*1.7*O,D[2]*1.75*O):this.tr.las?m.setRGB(O*.6,O*.6,O*.5):m.setRGB(O,O*.985,O*.96))});S.count=C,A.forEach((E,I)=>{E.count=L[I],E.castShadow=!0});for(let E of[S,...A])E.receiveShadow=!0,E.userData={s:b+M/2,c:new U(x.x,x.y,x.z)},E.computeBoundingSphere(),E.visible=!1,this.scena.add(E),this.kepy.push(E)}}};var ve=s=>document.querySelector(s),Mn=new URLSearchParams(location.search),ri=matchMedia("(pointer: coarse)").matches||Mn.has("dotyk"),Dn=(s,t,e)=>Math.min(e,Math.max(t,s)),Re=Mh[Mn.get("trasa")]||Mh.rownica;document.title="Zjazd: "+Re.nazwa;ve("#t-nad").textContent=Re.nad;ve("#t-naz").textContent=Re.nazwa;ve("#t-npm").textContent=Re.npm;ve("#t-opis").textContent=Re.opis;ve("#trasy").innerHTML=Object.values(Mh).map(s=>`<a href="?trasa=${s.id}"${s===Re?' aria-current="page"':""}><b>${s.nazwa}</b><span>${s.skrot}</span></a>`).join("");ri&&document.body.classList.add("dotyk");Re.wyscig&&document.body.classList.add("wyscig");var FS=ve("canvas#gra"),Bn=new Yc({canvas:FS,antialias:!0,powerPreference:"high-performance"});Bn.toneMapping=uo;Bn.toneMappingExposure=.92;Bn.shadowMap.enabled=!0;Bn.shadowMap.type=Ws;var tn=new Ki,ke=new on(66,1,.06,42e3);ke.rotation.order="YXZ";var Ph=ri||Mn.has("bezpost")?null:new $c,ir=Math.min(devicePixelRatio||1,ri?1.5:1.35),d0=ri?.8:.75;function Bo(){Bn.setPixelRatio(ir),Bn.setSize(innerWidth,innerHeight,!1),Ph?.rozmiar(Bn),ke.aspect=innerWidth/innerHeight,ke.updateProjectionMatrix()}addEventListener("resize",Bo);Bo();var Ge={skret:0,przod:0,tyl:0,pedal:0,tuck:!1},Jn=new Set,Hn=new rh;Hn.lista=Re.dzwieki;var Lh={ArrowLeft:"L",KeyA:"L",ArrowRight:"P",KeyD:"P",Space:"przod",ArrowDown:"tyl",KeyS:"tyl",ArrowUp:"pedal",KeyW:"pedal",ShiftLeft:"tuck",ShiftRight:"tuck"};addEventListener("keydown",s=>{Lh[s.code]&&(s.preventDefault(),Jn.add(Lh[s.code])),!s.repeat&&(xe==="start"&&(s.code==="Space"||s.code==="Enter")?(Jn.clear(),M0()):xe==="meta"&&(s.code==="Space"||s.code==="Enter")?(Jn.clear(),Go()):s.code==="KeyR"&&xe!=="start"?Go():s.code==="KeyL"?Oo?.przelacz():s.code==="KeyM"?(df=!df,Hn.cisza(df)):(s.code==="Escape"||s.code==="KeyP")&&(xe==="jazda"||xe==="pauza")&&Uh(xe==="jazda"))});addEventListener("keyup",s=>{Lh[s.code]&&Jn.delete(Lh[s.code])});addEventListener("blur",()=>{Jn.clear(),xe==="jazda"&&!Mn.has("bot")&&Uh(!0)});var fa=null,zh=0,Nh=ve("#ster");Nh.addEventListener("pointerdown",s=>{fa={id:s.pointerId,x:s.clientX},Nh.setPointerCapture(s.pointerId),ve("#galka").style.cssText=`display:block;left:${s.clientX}px;top:${s.clientY}px`});Nh.addEventListener("pointermove",s=>{fa?.id===s.pointerId&&(zh=Dn((s.clientX-fa.x)/62,-1,1),ve("#galka i").style.transform=`translateX(${zh*34}px)`)});for(let s of["pointerup","pointercancel"])Nh.addEventListener(s,t=>{fa?.id===t.pointerId&&(fa=null,zh=0,ve("#galka").style.display="none",ve("#galka i").style.transform="")});for(let s of document.querySelectorAll("[data-k]")){let t=s.dataset.k;s.addEventListener("pointerdown",e=>{e.preventDefault(),s.setPointerCapture(e.pointerId),Jn.add(t),s.classList.add("on")});for(let e of["pointerup","pointercancel"])s.addEventListener(e,()=>{Jn.delete(t),s.classList.remove("on")})}document.addEventListener("contextmenu",s=>s.preventDefault());var xe="laduje",df=!1,Ce,_e,ls,gt,Si,Ho,Fo,Sn,Je,Dh,gf,xf,ua,ko=[],Ze=0,da=0;var xn={yaw:0,pitch:0,roll:0,y:1.42,tr:0},_f=+(Mn.get("s")||4),je,Oo,yf=0,bi=Array.isArray(Re.punkty)?Re.punkty:[],f0=0,OS=Re.modele.length+17,No=()=>{f0++,ve("#pasek i").style.width=Math.min(100,f0/OS*100)+"%"},Bi=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0").replace(".",",")}`,Ie=(s,t)=>ve(s).classList.toggle("jest",t),Mf=Re.wyscig?"#wmeta":"#meta",Ih=Kn[Mn.get("kolarz")]||Kn[localStorage.getItem("zjazd.kolarz")]||Kn.wszechstronny;function kh(s=_f){gt.reset(s),Sn?.nowa(s),Je&&(gt.typ=Je.typ=Ih,Je.nowy(s,gt),v0())}var sr=()=>!!Je&&gt.s<Ce.j.szczyt,v0=()=>document.body.classList.toggle("podjazd",sr());function M0(){Hn.start(),xe="jazda",Ie("#start",!1),Ie("#hud",!0),ri&&(Ie("#dotyk",!0),document.documentElement.requestFullscreen?.().catch(()=>{}),screen.orientation?.lock?.("landscape").catch(()=>{}))}function Go(){xe!=="meta"&&je.porzuc(),je.nowa(),bi.length&&Oo.ustaw(je.d.ost),Ie("#punkt",!1),De.a=null,De.m=0,Ze=0,da=0,kh(),Ho.nowaGra(),xe="jazda",Ie("#hud",!0),ri&&Ie("#dotyk",!0),Ie(Mf,!1),Ie("#pauza",!1),Ie("#gleba",!1)}function BS(){xe="start",je.nowa(),kh(),Ie("#hud",!1),Ie("#dotyk",!1),Ie(Mf,!1),Ie("#start",!0)}function Uh(s){xe=s?"pauza":"jazda",Ie("#pauza",s)}ve("#ruszaj").addEventListener("click",M0);ve("#jeszcze").addEventListener("click",Go);ve("#wroc").addEventListener("click",()=>Uh(!1));ve("#stop").addEventListener("click",()=>Uh(!0));function HS(){Ge.skret=Dn((Jn.has("P")?1:0)-(Jn.has("L")?1:0)+zh,-1,1),Ge.wprost=fa!==null,Ge.przod=Jn.has("przod")?1:0,Ge.tyl=Jn.has("tyl")?1:0,Ge.tuck=Jn.has("tuck"),Ge.pedal=Jn.has("pedal")?1:!Je&&gt.v<5.5&&!Ge.przod&&!Ge.tyl?.7:0;let s=navigator.getGamepads?.().find(t=>t?.connected);if(s){let t=s.axes[0];Math.abs(t)>.08&&(Ge.skret=Dn(t*1.1,-1,1),Ge.wprost=!0),Ge.przod=Math.max(Ge.przod,s.buttons[7]?.value||0),Ge.tyl=Math.max(Ge.tyl,s.buttons[6]?.value||0),s.buttons[0]?.pressed&&(Ge.pedal=1),s.buttons[5]?.pressed&&(Ge.tuck=!0)}}var GS={};function VS(){let s=Math.max(5,gt.v*.7),t=_e.wez(gt.s+s,GS),e=_e.punkt(gt.s+s,1+Math.sign(t.k)*Math.min(1,Math.abs(t.k)*14)*.9,{}),n=Math.atan2(e.pz-gt.z,e.px-gt.x)-gt.th,i=Math.atan2(Math.sin(n),Math.cos(n)),r=Math.atan(2*Math.sin(i)/s*gt.v**2/9.81),a=Fi(_e,gt.s+2)*.92;Ge.skret=Dn((r-gt.fi)*3,-1,1),Ge.przod=gt.v>a*1.05?.8:0,Ge.tyl=gt.v>a?.8:0,Ge.pedal=gt.v<Math.min(a-2,12)?1:0,Ge.tuck=gt.v<a-5&&gt.v>11,sr()&&(Ge.pedal=gt.nogi>.35&&(Ge.pedal||Ce.j.szczyt-gt.s<260)?1:0)}var WS=matchMedia("(prefers-reduced-motion: reduce)").matches||Mn.has("zoczu"),De={m:0,a:null,th:0},er=new U,p0=new U,XS=new U(0,1,0),qS=new U(0,0,1),m0=new Ot,ff=new be,g0=new be,si=new U,Uo={},x0={},Rh={};var Ch=0;function S0(s){let t=gt,e=t.th,n=-Math.sin(e),i=Math.cos(e),r=Math.atan(t.spadek);si.set(Math.cos(e),0,Math.sin(e));let a=Si.g;a.position.set(t.x,t.y,t.z),a.rotation.set(r*.95,-e-Math.PI/2,-t.fi);let o=Dn(9.81*Math.tan(t.fi)/Math.max(t.v*t.v,9)*.9,-.42,.42);Si.st.rotation.y=-o*.12-t.ster*.035,Si.kolo.rotation.x-=t.v/.34*s,Si.klamki[0].rotation.x=t.przod*.26,Si.klamki[1].rotation.x=t.tyl*.26;let l=7+t.v*.62;_e.punkt(t.s,0,Rh),_e.punkt(t.s+l,0,Uo);let c=Math.atan2(Uo.pz-Rh.pz,Uo.px-Rh.px)-Rh.th;c=Dn(Math.atan2(Math.sin(c),Math.cos(c))*.7+t.ster*.05,-1.05,1.05);let h=Math.atan2(Uo.py-t.y,l),u=1-Math.exp(-s*6.5);xn.yaw+=(c-xn.yaw)*u,xn.pitch+=(r*.55+h*.45-.13-t.przod*.035+t.tuck*.035-t.uniesienie*.5-xn.pitch)*(1-Math.exp(-s*8)),xn.roll+=(-t.fi*.52-xn.roll)*(1-Math.exp(-s*11)),xn.y+=(1.36-.24*t.tuck-.03*t.przod-xn.y)*u,Ch+=s*(9+t.v);let d=t.trzesie+(t.blokTyl?.5:0)+t.otarcie*.7,f=.0016*Math.min(1,t.v/18),p=Math.sin(Ch*2.9)*f+Math.sin(Ch*7.3)*f*.6+(Math.random()-.5)*d*.03,_=xn.y,m=Math.sin(t.fi)*_*.86,g=.02+t.tuck*.1;if(!t.upadek)ke.position.set(t.x+n*m+si.x*g,t.y+Math.cos(t.fi)*_*.98+.02+p-g*.08,t.z+i*m+si.z*g),ke.rotation.set(xn.pitch+(Math.random()-.5)*d*.006,-(e+xn.yaw)-Math.PI/2,xn.roll+(t.blokTyl?Math.sin(Ch*1.7)*.02:0));else{let b=t.upadek,x=Math.min(1,b.t/.55),S=1-(1-x)**2,A=b.strona||Math.sign(t.fi)||1,C=b.v*.55*(1-Math.exp(-b.t*1.5))/1.5,L=b.co==="Przez kierownic\u0119",P=t.x+si.x*C,E=t.z+si.z*C;b.strona&&(P-=Math.sin(_e.wez(t.s,x0).th)*A*C*.5,E+=Math.cos(x0.th)*A*C*.5);let I=Math.max(Ce.wys(P,E),t.y-60);ke.position.set(P,Math.max(I+.22,t.y+1.42*(1-S)+.24*S),E),ke.rotation.set(xn.pitch-(L?Math.sin(Math.min(1,b.t/.8)*Math.PI)*1.2:0)+S*.12,-(e+xn.yaw*(1-S))-Math.PI/2-A*S*.35,xn.roll-A*S*1.25),a.rotation.z=-t.fi-A*S*1.35,a.position.x+=si.x*C*.7,a.position.z+=si.z*C*.7}if(!t.upadek)if(De.a===null){let b=ko.find(x=>t.s>x-13-t.v*1.15&&t.s<x+10);b!==void 0&&xe==="jazda"&&!WS&&(De.a=b)}else(t.s>De.a+19||t.s<De.a-60)&&(De.a=null);De.m=Dn(De.m+(De.a!==null?1.75:-1.6)*s,0,1);let v=t.th-De.th;v=Math.atan2(Math.sin(v),Math.cos(v)),De.th=De.m>0?De.th+v*(1-Math.exp(-s*3.4)):t.th;let M=De.m>.24;if(Fo.zMna(M),Si.zOczu(!M),Fo.klatka(s,t),De.m>0){let b=De.m*De.m*(3-2*De.m),x=Math.cos(De.th),S=Math.sin(De.th),A=ke.aspect<1?4.8:3.5;er.set(a.position.x-x*A,0,a.position.z-S*A),er.y=Math.max(a.position.y+2.2-t.spadek*2.2,Ce.wys(er.x,er.z)+.75),p0.set(a.position.x+si.x*1.5,a.position.y+.92,a.position.z+si.z*1.5),m0.lookAt(er,p0,XS),ff.setFromRotationMatrix(m0),g0.setFromAxisAngle(qS,-t.fi*.24),ff.multiply(g0),er.x+=(Math.random()-.5)*t.trzesie*.02,ke.position.lerp(er,b),ke.position.y+=Math.sin(b*Math.PI)*.55,ke.quaternion.slerp(ff,b)}let y=ke.aspect<1,w=Math.max((y?82:63)+Dn(t.v-6,0,21)*(y?.9:1.25),sr()?y?88:74:0);Math.abs(w-ke.fov)>.05&&(ke.fov+=(w-ke.fov)*u,ke.updateProjectionMatrix())}var _0=0,Zn=Object.fromEntries(["v","czas","dys","agr","alt","pz","tz","fi","fiv","kr","ryw"].map(s=>[s,ve("#h-"+s)]));function YS(s){for(let[n,i,r]of[[Zn.pz,gt.przod,gt.granP],[Zn.tz,gt.tyl,gt.granT]]){let a=n.parentNode.parentNode,o=i<.12||gt.v<2?0:i>r?2:i>r*.8?1:0;if(n.style.transform=`scaleY(${i})`,n.nextElementSibling.style.bottom=Dn(r,0,1)*100+"%",a.st!==o){a.st=o,a.classList.toggle("uwaga",o===1),a.classList.toggle("zle",o===2);let l=a.lastElementChild;l.textContent=o===2?"pu\u015B\u0107!":l.dataset.n}}if(Zn.fi.style.transform=`rotate(${gt.fi*57.3}deg)`,Zn.kr.style.left=Dn((gt.s-vf())/(_e.meta-vf())*100,0,100)+"%",s-_0<.09)return;_0=s;{let n=Math.round(gt.v*3.6);Zn.v.textContent=n,Zn.v.className=n>=75?"ogien":n>=60?"szybko":""}if(Sn){let n=Math.round(Sn.s-gt.s),i=Zn.ryw;i.textContent=n>0?Sn.atak?`Rywal ucieka, ${n} m`:Sn.slaby&&n<40?`Rywal s\u0142abnie, ${n} m`:`Rywal ${n} m przed Tob\u0105`:`Prowadzisz o ${-n} m`,i.className=n>0?"gorzej":"lepiej"}Zn.czas.textContent=Bi(Ze);{let n=bi.length?je.roznica(gt.s,Ze):null,i=ve("#h-roz");i.textContent=n===null?"":ha(n),i.className=Sf(n)}Zn.dys.textContent=(Math.max(0,_e.meta-gt.s)/1e3).toFixed(1).replace(".",",")+" km do mety";let t=_e.agrafki.filter(n=>n<gt.s+4).length,e=_e.agrafki[t];Zn.agr.textContent=sr()?`Do szczytu ${Math.max(0,Math.round((Ce.j.szczyt-gt.s)/10)*10)} m`:e&&e<_e.meta?`Agrafka ${Re.numer(t-b0)} za ${Math.max(0,Math.round((e-gt.s)/10)*10)} m`:Re.koniec,Zn.agr.classList.toggle("blisko",!sr()&&!!e&&e-gt.s<25+gt.v*gt.v/5.2&&e<_e.meta),Zn.alt.textContent=Math.round(gt.y/Ce.S)+" m n.p.m.",Zn.fiv.textContent=Math.abs(Math.round(gt.fi*57.3))+"\xB0"}var b0=0,vf=()=>Ce.j.start||0;function jS(){let t=vf(),e=_e.meta-t,n=[],i=1e9,r=-1e9;for(let a=0;a<=160;a++){let o=_e.wez(t+a/160*e,{}).y;n.push(o),i=Math.min(i,o),r=Math.max(r,o)}ve("#profil path").setAttribute("d","M0,40 "+n.map((a,o)=>`L${(o/160*300).toFixed(1)},${(38-(a-i)/(r-i)*34).toFixed(1)}`).join(" ")+" L300,40Z"),ve("#profil g").innerHTML=_e.agrafki.filter(a=>a>t&&a<_e.meta).map(a=>`<line x1="${(a-t)/e*300}" x2="${(a-t)/e*300}" y1="36" y2="40"/>`).join("")}var ha=s=>(s<0?"\u2212":"+")+(Math.abs(s)>=60?Bi(Math.abs(s)):Math.abs(s).toFixed(1).replace(".",",")+" s"),Sf=s=>s===null?"":s<=0?"lepiej":"gorzej";function KS(){let s=je.p.length,t=je.d.rek?.p?.[s],e=t?Ze-t:null;je.p.push(Ze),ve("#p-nr").textContent="Punkt "+(s+1),ve("#p-czas").textContent=Bi(Ze);let n=ve("#p-roz");n.textContent=e===null?"":ha(e),n.className=Sf(e),Ie("#punkt",!0),yf=3}function $S(){if(Je){Je.klatka(1/240,gt,Ze,!0);let{nowy:l,rek0:c}=je.koniec(Ze,da);Dh.meta(Je.wynik(),Ze,{nowy:l,przed:c?c.c:null}),Ie("#punkt",!1),Ie("#hud",!1),Ie("#dotyk",!1),Ie(Mf,!0);return}let{j:s,nowy:t,rek0:e,poprz:n}=je.koniec(Ze,da);ve("#m-czas").textContent=Bi(Ze),ve("#m-info").textContent=(e?t?`Nowy rekord, o ${ha(Ze-e.c).slice(1)} szybciej.`:`${ha(Ze-e.c).slice(1)} za rekordem ${Bi(e.c)}.`:"Pierwszy przejazd zapisany.")+` Upadki: ${da}. Najszybciej ${s.v} km/h.`;let i=Sn?.t===null;Sn&&je.zapis&&Sn.wynik(i),ve("#m-ryw").textContent=Sn?i?`Rywal pokonany, ${Math.max(1,Math.round(gt.s-Sn.s))} m za Tob\u0105. Nast\u0119pnym razem pojedzie mocniej.`:`Rywal by\u0142 szybszy o ${ha(Ze-Sn.t).slice(1)}. Rewan\u017C?`:"";let r=(l,c)=>{let h=c?l-c:null;return`<td class="${Sf(h)}">${h===null?"":ha(h)}</td>`},a=[...s.p.map((l,c)=>[`Punkt ${c+1}`,l,e?.p?.[c],n?.p?.[c]]),["Meta",Ze,e?.c,n?.c]];ve("#m-tab").innerHTML=bi.length&&e?"<tr><th></th><th>czas</th><th>do rekordu</th><th>do poprzedniej</th></tr>"+a.map(([l,c,h,u])=>`<tr><td>${l}</td><td>${Bi(c)}</td>${r(c,h)}${r(c,u)}</tr>`).join(""):"";let o=je.d.hist.slice(0,5);ve("#m-hist").innerHTML=bi.length&&o.length>1?"Ostatnie: "+o.map(l=>l.c===je.d.rek.c?`<b>${Bi(l.c)}</b>`:Bi(l.c)).join(" \xB7 "):"",Ie("#punkt",!1),Ie("#hud",!1),Ie("#dotyk",!1),Ie("#meta",!0)}function ZS(){let s=gt.upadek;s.zgl=!0,da++,Hn.lup(),ve("#gleba b").textContent=s.co,ve("#gleba span").textContent=s.rada,Ie("#gleba",!0)}var pf=0;function JS(s){let t=gt.v,e=Math.floor(gt.s);if(Hn.serce(Dn((t-13)/9,0,1)*.75,96+Dn((t-10)/14,0,1)*78),pf+=t*s,pf<4||(pf-=4,t<9))return;let n=Dn((t-9)/13,0,1);for(let i of[-1,1])ls.brzeg[i][e]===2?Hn.swist(i,.1+n*.34*(Math.sign(gt.off)===i?1:.55),1500):ls.brzeg[i][e]?Hn.swist(i,(.08+n*.34)*(Math.sign(gt.off)===i?1:.5),ls.brzeg[i][e]===1?1150:520):ua&&Math.random()<.42&&Hn.swist(i,(.07+n*.3)*(.5+Math.random()*.5),700+Math.random()*500)}var nr=0;function QS(s){let t=xe==="jazda"&&!gt.upadek?Dn((gt.moc-230)/260,0,1)*.45+(1-gt.nogi)*.55:0;nr+=(t-nr)*Math.min(1,s*.7),Hn.poziom("oddech",nr*nr*1.1*Dn(1.25-gt.v/22,.15,1),.85+nr*.4),sr()&&Hn.serce(nr*.5,110+nr*70)}var fn={n:0,t:0,fps:0},y0=performance.now(),mf=0,Do=0;function w0(s){requestAnimationFrame(w0);let t=(s-y0)/1e3,e=Math.min(.05,t);if(y0=s,Do+=e,!!gt){if(xe==="jazda"){if(gt.upadek){if(gt.upadek.t+=e,Ze+=e,gt.upadek.t>1.5){let n=Math.max(4,gt.s),i=gt.nogi;gt.reset(n,.8),Je&&(gt.nogi=i),De.a=null,De.m=0,gt.v=sr()?4:Math.max(5,Math.min(11,Fi(_e,n)*.7)),gt.duch=2,Ho.wznow(n),xn.roll=0,xn.yaw=0,Ie("#gleba",!1)}}else{for(Mn.has("bot")?VS():HS(),mf+=e;mf>=1/120;)gt.krok(1/120,Ge),mf-=1/120;Ze+=e,je.probka(gt.s,Ze,gt.off,gt.przod+gt.tyl>.15,gt.v),je.p.length<bi.length&&gt.s>=bi[je.p.length]&&KS(),gt.s>=_e.meta&&(xe="meta",$S())}YS(Do),yf>0&&(yf-=e)<=0&&Ie("#punkt",!1)}else xe==="start"&&(gt.v=0);if(S0(xe==="pauza"?0:e),Si.dlonie.zegnij(gt.przod,gt.tyl),Ho.klatka(xe==="pauza"?0:e,gt,ke,si,xe==="jazda"),Sn?.klatka(xe==="pauza"?0:e,gt,Ze,xe==="jazda"||xe==="meta"),Je){let n=xe==="pauza"?0:e;Je.klatka(n,gt,Ze,xe==="jazda"||xe==="meta"),gf.klatka(n,Je.peloton.s,Je.peloton.v||0,ke),xe==="jazda"&&(Dh.klatka(n,Je,gt,_e),v0()),QS(n)}xf.klatka(e,gt,xe==="jazda"&&!gt.upadek),gt.upadek&&!gt.upadek.zgl&&ZS(),Si.lic.rysuj(Do,gt,Ce.S),ls.klatka(ke,si,Do),ua&&(ua.klatka(ke,Do),Hn.poziom("ptaki",xe==="jazda"?.5:.25)),Hn.klatka(gt,xe==="jazda"&&!gt.upadek),xe==="jazda"&&!gt.upadek&&JS(e),Ph?Ph.rysuj(Bn,tn,ke,gt,xe==="jazda",De.m):Bn.render(tn,ke),fn.n++,fn.t+=t,fn.t>1&&(fn.fps=fn.n/fn.t,fn.n=fn.t=0,!Mn.has("dpr")&&document.hasFocus()&&(fn.proba?(fn.fps<fn.proba.fps*1.07&&(ir=fn.proba.dpr,fn.stop=!0,Bo()),fn.proba=null):fn.fps<48&&ir>d0&&!fn.stop&&(fn.proba={fps:fn.fps,dpr:ir},ir=Math.max(d0,ir*.88),Bo())))}}(async()=>{try{Mn.has("dpr")&&(ir=+Mn.get("dpr"),Bo()),await Promise.all([document.fonts.load('600 20px "Barlow Condensed"'),document.fonts.load('700 20px "Barlow Condensed"')]).catch(()=>{});let[s,t,e]=await Promise.all([eh.wczytaj(Re.dat+new URL(import.meta.url).search).then(a=>(No(),a)),yg(Bn,No,ri,Re),u0(No,Re.modele)]);Ce=s,_e=Ce.droga,Ce.j.start&&!Mn.has("s")&&(_f=Ce.j.start),typeof Re.punkty=="number"&&(bi=Array.from({length:Re.punkty},(a,o)=>Math.round((Ce.j.start||0)+(_e.meta-(Ce.j.start||0))*(o+1)/(Re.punkty+1)))),tn.environment=t.env,tn.environmentIntensity=.55;let n=Math.atan2(Ce.sun.z,Ce.sun.x)/(2*Math.PI)+.5,i=.5952-n;if(tn.environmentRotation.y=i*Math.PI*2,ls=_g(Ce,t,tn,{tr:Re,post:!!Ph,obrot:i,cien:ri?1024:2048}),Re.las?(ua=new Th(Ce,tn,t,Bn,ri),uf(Ce,tn)):Ce.j.bud&&uf(Ce,tn,!0),ko=_e.agrafki.filter(a=>a<_e.meta),Re.las)for(let a=80;a<_e.meta-60;a+=5){let o=0;for(let l=-28;l<=28;l++)o+=_e.wez(a+l,Uo).k;Math.abs(o)>.56&&ko.every(l=>Math.abs(l-a)>110)&&ko.push(a)}No(),Si=Rg(tn);let r=await Lg();if(Fo=Po(Si.g),Fo.zMna(!1),No(),Re.rywal&&!Mn.has("sam")&&(Sn=new ch(_e,tn,Re.id)),Re.wyscig){b0=_e.agrafki.filter(a=>a<Ce.j.szczyt).length,Je=new uh(_e,tn,{id:Re.id,szczyt:Ce.j.szczyt,typ:Ih,zrob:(a,o)=>Po(a,o,{lekki:!0})});{let a=Je.radio.bind(Je);Je.radio=()=>{let o=a();return o&&Hn.trzask(),o}}gf=new xh(_e,tn,{telefon:ri}),Dh=new dh({rewanz:Go,zmien:BS}),n0(Ce,tn,{start:Ce.j.start,szczyt:Ce.j.szczyt,meta:_e.meta,logo:r.plecy}),qg(ve("#kolarze"),Kn,Ih.id,a=>{Ih=Kn[a];try{localStorage.setItem("zjazd.kolarz",a)}catch{}xe==="start"&&kh()})}xf=new vh(_e,tn),gt=new Ao(_e),gt.scena=(a,o)=>{let l=ls.brzeg[o][Math.floor(a)];return l===1?"Prosto w murek":l===2?"Prosto w barier\u0119":l===3?"Prosto w mur":"Prosto w ska\u0142y"},kh(),Ho=new Ah(Ce,tn,e,t,Hn,ri,ls.brzeg,Re),jS(),je=new Sh(Re.pam||Re.id,_e.meta,!Mn.has("s")&&(!Mn.has("bot")||Mn.has("zapis"))),Oo=new bh(_e,tn),(bi.length||Je)&&o0(_e,tn,bi,r.plecy,Ce.j.start),bi.length&&Oo.ustaw(je.d.ost),je.d.rek&&(ve("#rek").textContent="Tw\xF3j rekord: "+Bi(je.d.rek.c)+(je.d.hist[0]?" \xB7 ostatnio "+Bi(je.d.hist[0].c):"")),window.__gra={RT:cn,HALF:Qe,Rower:Ao,vBezp:Fi,prz:Ho,kolarz:Fo,rw:Si,rywal:Sn,wys:Je,pel:gf,ekr:Dh,KOLARZE:Kn,strz:xf,bike:gt,dr:_e,T:Ce,kam:ke,scena:tn,R:Bn,pom:fn,swiat:ls,las:ua,kamery:ko,pam:je,slad:Oo,odNowa:Go,we:Ge,get punkty(){return bi},get start0(){return _f},get stan(){return xe},get czas(){return Ze},set czas(a){Ze=a},get upadki(){return da},tyl:De,ustaw(a,o=0){De.a=null,De.m=0,gt.reset(a),Sn&&(Sn.nowa(a),Sn.v=o),Je&&Je.nowy(a,gt),gt.v=o,xn.yaw=0}},S0(1),ls.klatka(ke,si,0),ua?.klatka(ke,0),await Bn.compileAsync(tn,ke),Bn.render(tn,ke),xe="start",document.body.classList.add("gotowe"),Mn.has("bot")&&(xe="jazda",Ie("#start",!1),Ie("#hud",!0),ri&&Ie("#dotyk",!0)),window.__gotowe=!0}catch(s){console.error(s),ve("#ladunek").textContent="Nie uda\u0142o si\u0119 wczyta\u0107 gry: "+s.message,window.__blad=String(s.stack||s)}})();requestAnimationFrame(w0);
