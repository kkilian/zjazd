var im=0,Ju=1,sm=2;var nr=1,rm=2,aa=3,Ui=0,En=1,de=2,ir=0,oa=1,Qu=2,td=3,ed=4,am=5;var sr=100,om=101,lm=102,cm=103,hm=104,um=200,dm=201,fm=202,pm=203,nd=204,id=205,mm=206,gm=207,xm=208,_m=209,ym=210,vm=211,Mm=212,wm=213,Sm=214,ql=0,Xl=1,jl=2,Or=3,Yl=4,Kl=5,$l=6,Zl=7,vc=0,bm=1,Em=2,Fi=0,sd=1,rd=2,ad=3,To=4,od=5,ld=6,cd=7,Uu="attached",Tm="detached",hd=300,hs=301,Cs=302,rr=303,Ao=304,Pn=1e3,dn=1001,Br=1002,He=1003,la=1004;var Ro=1005;var Ce=1006,Mc=1007;var ei=1008;var Wn=1009,ud=1010,dd=1011,ca=1012,wc=1013,bi=1014,mn=1015,tn=1016,Sc=1017,bc=1018,ar=1020,fd=35902,pd=35899,md=1021,gd=1022,hi=1023,Li=1026,Oi=1027,or=1028,Ec=1029,zs=1030,Tc=1031;var Ac=1033,Co=33776,zo=33777,Io=33778,Po=33779,Rc=35840,Cc=35841,zc=35842,Ic=35843,Pc=36196,Lc=37492,kc=37496,Nc=37488,Dc=37489,Lo=37490,Uc=37491,Fc=37808,Oc=37809,Bc=37810,Hc=37811,Gc=37812,Vc=37813,Wc=37814,qc=37815,Xc=37816,jc=37817,Yc=37818,Kc=37819,$c=37820,Zc=37821,Jc=36492,Qc=36494,th=36495,eh=36283,nh=36284,ko=36285,ih=36286;var Vs=2300,Ws=2301,Vl=2302,Fu=2303,Ou=2400,Bu=2401,Hu=2402,Am=2500;var xd=0,No=1,ha=2,Rm=3200;var Do=0,Cm=1,us="",pe="srgb",bn="srgb-linear",Ya="linear",Pe="srgb";var Wl=7680;var zm=519,Im=512,Pm=513,Lm=514,_d=515,km=516,Nm=517,yd=518,vd=519,Md=35044,ua=35048;var wd="300 es",li=2e3,Hr=2001;function ox(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var lx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lx.Float16Array=Float16Array);function cx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dm(){let s=Gr("canvas");return s.style.display="block",s}var ap={},Vr=null;function Ka(...s){let t="THREE."+s.shift();Vr?Vr("log",t,...s):console.log(t,...s)}function Um(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xt(...s){s=Um(s);let t="THREE."+s.shift();if(Vr)Vr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function $t(...s){s=Um(s);let t="THREE."+s.shift();if(Vr)Vr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ci(...s){let t=s.join(" ");t in ap||(ap[t]=!0,Xt(...s))}function Fm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Om={[ql]:ql,[jl]:$l,[Yl]:Yl,[Or]:Kl,[Xl]:Xl,[$l]:jl,[Zl]:Zl,[Kl]:Or},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],op=1234567,Wa=Math.PI/180,qs=180/Math.PI;function Ei(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function Sd(s,t){return(s%t+t)%t}function hx(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ux(s,t,e){return s!==t?(e-s)/(t-s):0}function qa(s,t,e){return(1-e)*s+e*t}function dx(s,t,e,n){return qa(s,t,1-Math.exp(-e*n))}function fx(s,t=1){return t-Math.abs(Sd(s,t*2)-t)}function px(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function mx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function gx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function xx(s,t){return s+Math.random()*(t-s)}function _x(s){return s*(.5-Math.random())}function yx(s){s!==void 0&&(op=s);let t=op+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vx(s){return s*Wa}function Mx(s){return s*qs}function wx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Sx(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Uo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function bx(s,t,e,n,i){let r=Math.cos,a=Math.sin,l=r(e/2),o=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(l*h,o*u,o*d,l*c);break;case"YZY":s.set(o*d,l*h,o*u,l*c);break;case"ZXZ":s.set(o*u,o*d,l*h,l*c);break;case"XZX":s.set(l*h,o*p,o*f,l*c);break;case"YXY":s.set(o*f,l*h,o*p,l*c);break;case"ZYZ":s.set(o*p,o*f,l*h,l*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function sh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ed(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var da={DEG2RAD:Wa,RAD2DEG:qs,generateUUID:Ei,clamp:ue,euclideanModulo:Sd,mapLinear:hx,inverseLerp:ux,lerp:qa,damp:dx,pingpong:fx,smoothstep:px,smootherstep:mx,randInt:gx,randFloat:xx,randFloatSpread:_x,seededRandom:yx,degToRad:vx,radToDeg:Mx,isPowerOfTwo:wx,ceilPowerOfTwo:Sx,floorPowerOfTwo:Uo,setQuaternionFromProperEuler:bx,normalize:Ed,denormalize:bd},ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,l){let o=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||o!==d||c!==f||h!==p){let m=o*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-l;if(m<.9995){let M=Math.acos(m),y=Math.sin(M);g=Math.sin(g*M)/y,l=Math.sin(l*M)/y,o=o*g+d*l,c=c*g+f*l,h=h*g+p*l,u=u*g+x*l}else{o=o*g+d*l,c=c*g+f*l,h=h*g+p*l,u=u*g+x*l;let M=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=M,c*=M,h*=M,u*=M}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let l=n[i],o=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=l*p+h*u+o*f-c*d,t[e+1]=o*p+h*d+c*u-l*f,t[e+2]=c*p+h*f+l*d-o*u,t[e+3]=h*p-l*u-o*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(i/2),u=l(r/2),d=o(n/2),f=o(i/2),p=o(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],u=e[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-o)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+i*c-r*o,this._y=i*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-i*l,this._w=a*h-n*l-i*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,i=-i,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*i-l*n),h=2*(l*e-r*i),u=2*(r*n-a*e);return this.x=e+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=i+o*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=i*o-r*l,this.y=r*a-n*o,this.z=n*l-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ou.copy(this).projectOnVector(t),this.sub(ou)}reflect(t){return this.sub(ou.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ou=new U,lp=new Ee,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,o,c)}set(t,e,n,i,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],M=i[1],y=i[4],v=i[7],b=i[2],w=i[5],_=i[8];return r[0]=a*x+l*M+o*b,r[3]=a*m+l*y+o*w,r[6]=a*g+l*v+o*_,r[1]=c*x+h*M+u*b,r[4]=c*m+h*y+u*w,r[7]=c*g+h*v+u*_,r[2]=d*x+f*M+p*b,r[5]=d*m+f*y+p*w,r[8]=d*g+f*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+i*r*c-i*a*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=h*a-l*c,d=l*o-h*r,f=c*r-a*o,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(l*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*o)*x,t[5]=(i*r-l*e)*x,t[6]=f*x,t[7]=(n*o-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-i*c,i*o,-i*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lu.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lu.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lu=new se,cp=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hp=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ex(){let s={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(i.r=Fr(i.r),i.g=Fr(i.g),i.b=Fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?Ya:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[bn]:{primaries:t,whitePoint:n,transfer:Ya,toXYZ:cp,fromXYZ:hp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:cp,fromXYZ:hp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),s}var ge=Ex();function ts(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var vr,Jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vr===void 0&&(vr=Gr("canvas")),vr.width=t.width,vr.height=t.height;let i=vr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tx=0,Wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?r.push(cu(i[a].image)):r.push(cu(i[a]))}else r=cu(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function cu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Ax=0,hu=new U,fn=class s extends ki{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=dn,i=dn,r=Ce,a=ei,l=hi,o=Wn,c=s.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Ei(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pn:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pn:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=hd;fn.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,o=t.elements,c=o[0],h=o[4],u=o[8],d=o[1],f=o[5],p=o[9],x=o[2],m=o[6],g=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,b=(g+1)/2,w=(h+d)/4,_=(u+x)/4,S=(p+m)/4;return y>v&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=_/n):v>b?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=S/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=_/r,i=S/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Wr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$a=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ft=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,l,o,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,l,o,c,h,u,d,f,p,x,m)}set(t,e,n,i,r,a,l,o,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=l*h,x=l*u;e[0]=o*h,e[4]=-o*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-l*o,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*o}else if(t.order==="YXZ"){let d=o*h,f=o*u,p=c*h,x=c*u;e[0]=d+x*l,e[4]=p*l-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=f*l-p,e[6]=x+d*l,e[10]=a*o}else if(t.order==="ZXY"){let d=o*h,f=o*u,p=c*h,x=c*u;e[0]=d-x*l,e[4]=-a*u,e[8]=p+f*l,e[1]=f+p*l,e[5]=a*h,e[9]=x-d*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=l*h,x=l*u;e[0]=o*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=o*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,f=a*c,p=l*o,x=l*c;e[0]=o*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*o,f=a*c,p=l*o,x=l*c;e[0]=o*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=l*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rx,t,Cx)}lookAt(t,e,n){let i=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ys.crossVectors(n,$n),ys.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ys.crossVectors(n,$n)),ys.normalize(),ll.crossVectors($n,ys),i[0]=ys.x,i[4]=ll.x,i[8]=$n.x,i[1]=ys.y,i[5]=ll.y,i[9]=$n.y,i[2]=ys.z,i[6]=ll.z,i[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],y=n[7],v=n[11],b=n[15],w=i[0],_=i[4],S=i[8],T=i[12],A=i[1],C=i[5],N=i[9],E=i[13],R=i[2],z=i[6],k=i[10],L=i[14],F=i[3],O=i[7],G=i[11],q=i[15];return r[0]=a*w+l*A+o*R+c*F,r[4]=a*_+l*C+o*z+c*O,r[8]=a*S+l*N+o*k+c*G,r[12]=a*T+l*E+o*L+c*q,r[1]=h*w+u*A+d*R+f*F,r[5]=h*_+u*C+d*z+f*O,r[9]=h*S+u*N+d*k+f*G,r[13]=h*T+u*E+d*L+f*q,r[2]=p*w+x*A+m*R+g*F,r[6]=p*_+x*C+m*z+g*O,r[10]=p*S+x*N+m*k+g*G,r[14]=p*T+x*E+m*L+g*q,r[3]=M*w+y*A+v*R+b*F,r[7]=M*_+y*C+v*z+b*O,r[11]=M*S+y*N+v*k+b*G,r[15]=M*T+y*E+v*L+b*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=o*f-c*d,y=l*f-c*u,v=l*d-o*u,b=a*f-c*h,w=a*d-o*h,_=a*u-l*h;return e*(x*M-m*y+g*v)-n*(p*M-m*b+g*w)+i*(p*y-x*b+g*_)-r*(p*v-x*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+i*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*l-n*a,y=e*o-i*a,v=e*c-r*a,b=n*o-i*l,w=n*c-r*l,_=i*c-r*o,S=h*x-u*p,T=h*m-d*p,A=h*g-f*p,C=u*m-d*x,N=u*g-f*x,E=d*g-f*m,R=M*E-y*N+v*C+b*A-w*T+_*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/R;return t[0]=(l*E-o*N+c*C)*z,t[1]=(i*N-n*E-r*C)*z,t[2]=(x*_-m*w+g*b)*z,t[3]=(d*w-u*_-f*b)*z,t[4]=(o*A-a*E-c*T)*z,t[5]=(e*E-i*A+r*T)*z,t[6]=(m*v-p*_-g*y)*z,t[7]=(h*_-d*v+f*y)*z,t[8]=(a*N-l*A+c*S)*z,t[9]=(n*A-e*N-r*S)*z,t[10]=(p*w-x*v+g*M)*z,t[11]=(u*v-h*w-f*M)*z,t[12]=(l*T-a*C-o*S)*z,t[13]=(e*C-n*T+i*S)*z,t[14]=(x*y-p*b-m*M)*z,t[15]=(h*b-u*y+d*M)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-i*o,c*o+i*l,0,c*l+i*o,h*l+n,h*o-i*a,0,c*o-i*l,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,u=l+l,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=l*u,M=o*c,y=o*h,v=o*u,b=n.x,w=n.y,_=n.z;return i[0]=(1-(x+g))*b,i[1]=(f+v)*b,i[2]=(p-y)*b,i[3]=0,i[4]=(f-v)*w,i[5]=(1-(d+g))*w,i[6]=(m+M)*w,i[7]=0,i[8]=(p+y)*_,i[9]=(m-M)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Mr.set(i[0],i[1],i[2]).length(),l=Mr.set(i[4],i[5],i[6]).length(),o=Mr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/l,u=1/o;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,e.setFromRotationMatrix(gi),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,i,r,a,l=li,o=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(o)p=r/(a-r),x=a*r/(a-r);else if(l===li)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Hr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,l=li,o=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(o)p=1/(a-r),x=a/(a-r);else if(l===li)p=-2/(a-r),x=-(a+r)/(a-r);else if(l===Hr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mr=new U,gi=new Ft,Rx=new U(0,0,0),Cx=new U(1,1,1),ys=new U,ll=new U,$n=new U,up=new Ft,dp=new Ee,on=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],l=i[8],o=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return up.makeRotationFromQuaternion(t),this.setFromRotationMatrix(up,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dp.setFromEuler(this),this.setFromQuaternion(dp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zx=0,fp=new U,wr=new Ee,ji=new Ft,cl=new U,za=new U,Ix=new U,Px=new Ee,pp=new U(1,0,0),mp=new U(0,1,0),gp=new U(0,0,1),xp={type:"added"},Lx={type:"removed"},Sr={type:"childadded",child:null},uu={type:"childremoved",child:null},du=!0,fu=!0,Xe=class s extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new on,n=new Ee,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new se}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=du,this.matrixWorldAutoUpdate=fu,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(pp,t)}rotateY(t){return this.rotateOnAxis(mp,t)}rotateZ(t){return this.rotateOnAxis(gp,t)}translateOnAxis(t,e){return fp.copy(t).applyQuaternion(this.quaternion),this.position.add(fp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pp,t)}translateY(t){return this.translateOnAxis(mp,t)}translateZ(t){return this.translateOnAxis(gp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cl.copy(t):cl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(za,cl,this.up):ji.lookAt(cl,za,this.up),this.quaternion.setFromRotationMatrix(ji),i&&(ji.extractRotation(i.matrixWorld),wr.setFromRotationMatrix(ji),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xp),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lx),uu.child=t,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xp),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,t,Ix),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,Px,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(t.shapes,u)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));i.material=l}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];i.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),du}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),du=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fu=t}};Xe.DEFAULT_UP=new U(0,1,0);var oe=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},kx={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return l!==null&&(l.visible=i!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Us={h:0,s:0,l:0};function pu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=Sd(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pu(a,r,t+1/3),this.g=pu(a,r,t),this.b=pu(a,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=Bm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return ge.workingToColorSpace(In.copy(this),t),Math.round(ue(In.r*255,0,255))*65536+Math.round(ue(In.g*255,0,255))*256+Math.round(ue(In.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(In.copy(this),e);let n=In.r,i=In.g,r=In.b,a=Math.max(n,i,r),l=Math.min(n,i,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(i-r)/u+(i<r?6:0);break;case i:o=(r-n)/u+2;break;case r:o=(n-i)/u+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=pe){ge.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,i=In.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Us),xi.s===0&&(xi.h=Us.h),Us.s===0&&(Us.h=xi.h);let n=qa(xi.h,Us.h,e),i=qa(xi.s,Us.s,e),r=qa(xi.l,Us.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new xt;xt.NAMES=Bm;var Ja=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var es=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new U,Yi=new U,mu=new U,Ki=new U,br=new U,Er=new U,_p=new U,gu=new U,xu=new U,_u=new U,yu=new le,vu=new le,Mu=new le,Xr=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_i.subVectors(t,e),i.cross(_i);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){_i.subVectors(i,e),Yi.subVectors(n,e),mu.subVectors(t,e);let a=_i.dot(_i),l=_i.dot(Yi),o=_i.dot(mu),c=Yi.dot(Yi),h=Yi.dot(mu),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*o-l*h)*d,p=(a*h-l*o)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,i,r,a,l,o){return this.getBarycoord(t,e,n,i,Ki)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ki.x),o.addScaledVector(a,Ki.y),o.addScaledVector(l,Ki.z),o)}static getInterpolatedAttribute(t,e,n,i,r,a){return yu.setScalar(0),vu.setScalar(0),Mu.setScalar(0),yu.fromBufferAttribute(t,e),vu.fromBufferAttribute(t,n),Mu.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(yu,r.x),a.addScaledVector(vu,r.y),a.addScaledVector(Mu,r.z),a}static isFrontFacing(t,e,n,i){return _i.subVectors(n,e),Yi.subVectors(t,e),_i.cross(Yi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),_i.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,l;br.subVectors(i,n),Er.subVectors(r,n),gu.subVectors(t,n);let o=br.dot(gu),c=Er.dot(gu);if(o<=0&&c<=0)return e.copy(n);xu.subVectors(t,i);let h=br.dot(xu),u=Er.dot(xu);if(h>=0&&u<=h)return e.copy(i);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(br,a);_u.subVectors(t,r);let f=br.dot(_u),p=Er.dot(_u);if(p>=0&&f<=p)return e.copy(r);let x=f*c-o*p;if(x<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(Er,l);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return _p.subVectors(r,i),l=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(_p,l);let g=1/(m+x+d);return a=x*g,l=d*g,e.copy(n).addScaledVector(br,a).addScaledVector(Er,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},On=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hl.copy(n.boundingBox)),hl.applyMatrix4(t.matrixWorld),this.union(hl)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ia),ul.subVectors(this.max,Ia),Tr.subVectors(t.a,Ia),Ar.subVectors(t.b,Ia),Rr.subVectors(t.c,Ia),!wu(Nx,Tr,Ar,Rr,ul)))return!1;vs.subVectors(Ar,Tr),Ms.subVectors(Rr,Ar),Fs.subVectors(Tr,Rr);let e=[0,-vs.z,vs.y,0,-Ms.z,Ms.y,0,-Fs.z,Fs.y,vs.z,0,-vs.x,Ms.z,0,-Ms.x,Fs.z,0,-Fs.x,-vs.y,vs.x,0,-Ms.y,Ms.x,0,-Fs.y,Fs.x,0];return wu(e,Tr,Ar,Rr,ul)?(dl.crossVectors(vs,Ms),e=[dl.x,dl.y,dl.z],wu(e,Tr,Ar,Rr,ul)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new U,new U,new U,new U,new U,new U,new U,new U],yi=new U,hl=new On,Tr=new U,Ar=new U,Rr=new U,vs=new U,Ms=new U,Fs=new U,Ia=new U,ul=new U,dl=new U,Os=new U,Nx=[1,0,0,0,1,0,0,0,1];function wu(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Os.fromArray(s,r);let l=i.x*Math.abs(Os.x)+i.y*Math.abs(Os.y)+i.z*Math.abs(Os.z),o=t.dot(Os),c=e.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var an=new U,fl=new ft,Dx=0,Jt=class extends ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Md,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fl.fromBufferAttribute(this,e),fl.applyMatrix3(t),this.setXY(e,fl.x,fl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.array)}};var jr=class extends Jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends Jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends Jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ux=new On,Pa=new U,Su=new U,Ln=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ux.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);let e=Pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Pa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(Su)),this.expandByPoint(Pa.copy(t.center).sub(Su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fx=0,oi=new Ft,bu=new Xe,Cr=new U,Zn=new On,La=new On,zi=new U,pl=new U,ml=new U,Kt=class s extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ox(t)?Yr:jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return bu.lookAt(t),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(pl.addVectors(this.boundingBox.min,Zn.min),ml.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(pl),this.boundingBox.expandByPoint(ml)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];La.setFromBufferAttribute(l),this.morphTargetsRelative?(pl.addVectors(Zn.min,La.min),ml.addVectors(Zn.max,La.max),Zn.expandByPoint(pl),Zn.expandByPoint(ml)):(Zn.expandByPoint(La.min),Zn.expandByPoint(La.max))}Zn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)zi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(zi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)zi.fromBufferAttribute(l,c),o&&(Cr.fromBufferAttribute(t,c),zi.add(Cr)),i=Math.max(i,n.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)l[T]=new U,o[T]=new U;let h=new U,u=new U,d=new U,f=new ft,p=new ft,x=new ft,m=new U,g=new U;function M(T,A,C){c[T]=c[A]=c[C]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,C),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),l[T].add(m),l[A].add(m),l[C].add(m),o[T].add(g),o[A].add(g),o[C].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,A=y.length;T<A;++T){let C=y[T],N=C.start,E=C.count;for(let R=N,z=Math.min(t.count,N+E);R<z;R+=3)M(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new U,b=new U,w=new U,_=new U;function S(T){w.fromBufferAttribute(i,T),_.copy(w);let A=l[T];v.copy(A),v.sub(w.multiplyScalar(w.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),b.crossVectors(_,A);let N=b.dot(o[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,N)}for(let T=0,A=n.count;T<A;++T)c[T]&&S(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,r=new U,a=new U,l=new U,o=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zi.fromBufferAttribute(t,e),zi.normalize(),t.setXYZ(e,zi.x,zi.y,zi.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),f=0,p=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?f=o[x]*l.data.stride+l.offset:f=o[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Jt(d,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let l in i){let o=i[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);o.push(f)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let i={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[o]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Md,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ei()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Fn=new U,bs=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?sh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Jt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.data.array)}},Eu=new U,Ox=new U,Bx=new se,vi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Eu.subVectors(n,e).cross(Ox.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Eu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bx.getNormalMatrix(t),i=this.coplanarPoint(Eu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hx=0,kn=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=oa,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nd,this.blendDst=id,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Kr=class extends kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zr,ka=new U,Ir=new U,Pr=new U,Lr=new ft,Na=new ft,Hm=new Ft,gl=new U,Da=new U,xl=new U,vp=new ft,Tu=new ft,Mp=new ft,Qa=class extends Xe{constructor(t=new Kr){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new Kt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xs(e,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new bs(n,3,0,!1)),zr.setAttribute("uv",new bs(n,2,3,!1))}this.geometry=zr,this.material=t,this.center=new ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),Hm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Pr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;_l(gl.set(-.5,-.5,0),Pr,a,Ir,i,r),_l(Da.set(.5,-.5,0),Pr,a,Ir,i,r),_l(xl.set(.5,.5,0),Pr,a,Ir,i,r),vp.set(0,0),Tu.set(1,0),Mp.set(1,1);let l=t.ray.intersectTriangle(gl,Da,xl,!1,ka);if(l===null&&(_l(Da.set(-.5,.5,0),Pr,a,Ir,i,r),Tu.set(0,1),l=t.ray.intersectTriangle(gl,xl,Da,!1,ka),l===null))return;let o=t.ray.origin.distanceTo(ka);o<t.near||o>t.far||e.push({distance:o,point:ka.clone(),uv:Xr.getInterpolation(ka,gl,Da,xl,vp,Tu,Mp,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function _l(s,t,e,n,i,r){Lr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Na.x=r*Lr.x-i*Lr.y,Na.y=i*Lr.x+r*Lr.y):Na.copy(Lr),s.copy(t),s.x+=Na.x,s.y+=Na.y,s.applyMatrix4(Hm)}var Zi=new U,Au=new U,yl=new U,vl=new U,js=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Au.copy(t).add(e).multiplyScalar(.5),yl.copy(e).sub(t).normalize(),vl.copy(this.origin).sub(Au);let r=t.distanceTo(e)*.5,a=-this.direction.dot(yl),l=vl.dot(this.direction),o=-vl.dot(yl),c=vl.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*o-l,d=a*l-o,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d=-r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d<=-p?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+c):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Au).addScaledVector(yl,d),f}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let n=Zi.dot(this.direction),i=Zi.dot(Zi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(l=(t.min.z-d.z)*u,o=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,o=(t.min.z-d.z)*u),n>o||l>i)||((l>n||n!==n)&&(n=l),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,M=n.y-a.y,y=n.z-a.z,v=Math.abs(o),b=Math.abs(c),w=Math.abs(h),_,S,T,A,C,N,E,R,z,k,L,F;if(v>=b&&v>=w?(T=o,N=u,z=p,F=g,o>=0?(_=c,S=h,A=d,C=f,E=x,R=m,k=M,L=y):(_=h,S=c,A=f,C=d,E=m,R=x,k=y,L=M)):b>=w?(T=c,N=d,z=x,F=M,c>=0?(_=h,S=o,A=f,C=u,E=m,R=p,k=y,L=g):(_=o,S=h,A=u,C=f,E=p,R=m,k=g,L=y)):(T=h,N=f,z=m,F=y,h>=0?(_=o,S=c,A=u,C=d,E=p,R=x,k=g,L=M):(_=c,S=o,A=d,C=u,E=x,R=p,k=M,L=g)),T===0)return null;let O=_/T,G=S/T,q=1/T,X=A-O*N,Q=C-G*N,H=E-O*z,j=R-G*z,nt=k-O*F,tt=L-G*F,Z=nt*j-tt*H,rt=X*tt-Q*nt,yt=H*Q-j*X;if(i){if(Z<0||rt<0||yt<0)return null}else if((Z<0||rt<0||yt<0)&&(Z>0||rt>0||yt>0))return null;let _t=Z+rt+yt;if(_t===0)return null;let wt=q*(Z*N+rt*z+yt*F);return(_t>0?wt<0:wt>0)?null:this.at(wt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wp=new Ft,Bs=new js,Ml=new Ln,Sp=new U,wl=new U,Sl=new U,bl=new U,bp=new U,Ep=new U,Tp=new U,El=new ft,Tl=new ft,Al=new ft,Ru=new le,Rl=new le,Ap=new U,Cl=new U,zt=class extends Xe{constructor(t=new Kt,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],l=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Rl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=o[c];u!==0&&(Ru.fromBufferAttribute(a[c],e),l?Rl.addScaledVector(Ru,u):Rl.addScaledVector(Ru.sub(n),u))}n.add(Rl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(Ml.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ml,Sp)===null||Bs.origin.distanceToSquared(Sp)>(t.far-t.near)**2))&&(wp.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(wp),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,b=y;v<b;v+=3){let w=l.getX(v),_=l.getX(v+1),S=l.getX(v+2);i=zl(this,g,t,n,c,h,u,w,_,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=l.getX(m),y=l.getX(m+1),v=l.getX(m+2);i=zl(this,a,t,n,c,h,u,M,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,b=y;v<b;v+=3){let w=v,_=v+1,S=v+2;i=zl(this,g,t,n,c,h,u,w,_,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=m,y=m+1,v=m+2;i=zl(this,a,t,n,c,h,u,M,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Gx(s,t,e,n,i,r,a,l){let o;if(t.side===En?o=n.intersectTriangle(a,r,i,!0,l):o=n.intersectTriangle(i,r,a,t.side===Ui,l),o===null)return null;Cl.copy(l),Cl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Cl);return c<e.near||c>e.far?null:{distance:c,point:Cl.clone(),object:s}}function zl(s,t,e,n,i,r,a,l,o,c){s.getVertexAttribute("position",l,wl),s.getVertexAttribute("position",o,Sl),s.getVertexAttribute("position",c,bl);let h=Gx(s,t,e,n,wl,Sl,bl,Ap);if(h){let u=new U;Xr.getBarycoord(Ap,wl,Sl,bl,u),i&&(s.getVertexAttribute("uv",l,El),s.getVertexAttribute("uv",o,Tl),s.getVertexAttribute("uv",c,Al),h.uv=new ft().addScaledVector(El,u.x).addScaledVector(Tl,u.y).addScaledVector(Al,u.z)),r&&(s.getVertexAttribute("uv1",l,El),s.getVertexAttribute("uv1",o,Tl),s.getVertexAttribute("uv1",c,Al),h.uv1=new ft().addScaledVector(El,u.x).addScaledVector(Tl,u.y).addScaledVector(Al,u.z)),a&&(s.getVertexAttribute("normal",l,bp),s.getVertexAttribute("normal",o,Ep),s.getVertexAttribute("normal",c,Tp),h.normal=new U().addScaledVector(bp,u.x).addScaledVector(Ep,u.y).addScaledVector(Tp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new U,materialIndex:0};Xr.getNormal(wl,Sl,bl,d.normal),h.face=d,h.barycoord=u}return h}var Ua=new le,Rp=new le,Cp=new le,zp=new le,Fa=new le,Il=new U,Cu=new Ln,Ip=new Ft,zu=new js,to=class extends zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uu,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Il),this.boundingBox.expandByPoint(Il)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Il),this.boundingSphere.expandByPoint(Il)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cu.copy(this.boundingSphere),Cu.applyMatrix4(i),t.ray.intersectsSphere(Cu)!==!1&&(Ip.copy(i).invert(),zu.copy(t.ray).applyMatrix4(Ip),!(this.boundingBox!==null&&zu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Fa.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Fa),n.x=Fa.x,n.y=Fa.y,n.z=Fa.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Rp.fromBufferAttribute(i.attributes.skinIndex,t),Cp.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Ua.copy(e),e.set(0,0,0,0)):(Ua.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ua.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Cp.getComponent(r);if(a!==0){let l=Rp.getComponent(r);zp.copy(Ua).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),e.addScaledVector(zp,a)}}return e.isVector4&&(e.w=Ua.w),e.applyMatrix4(this.bindMatrixInverse)}},$r=class extends Xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mi=class extends fn{constructor(t=null,e=1,n=1,i,r,a,l,o,c=He,h=He,u,d){super(null,a,l,o,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pp=new Ft,Vx=new Ft,eo=class s{constructor(t=[],e=[]){this.uuid=Ei(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Xt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let l=t[r]?t[r].matrixWorld:Vx;Pp.multiplyMatrices(l,e[r]),Pp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Mi(e,t,t,hi,mn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Xt("Skeleton: No bone found with UUID:",r),a=new $r),this.bones.push(a),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let l=n[i];t.boneInverses.push(l.toArray())}return t}},Jn=class extends Jt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new Ft,Lp=new Ft,Pl=[],kp=new On,Wx=new Ft,Oa=new zt,Ba=new Ln,je=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),kp.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(kp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Ba.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=i[a+l]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,kr),Lp.multiplyMatrices(n,kr),Oa.matrixWorld=Lp,Oa.raycast(t,Pl);for(let a=0,l=Pl.length;a<l;a++){let o=Pl[a];o.instanceId=r,o.object=this,e.push(o)}Pl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(i*this.count),i,this.count,or,mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=i*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new Ln,qx=new ft(.5,.5),Ll=new U,Es=class{constructor(t=new vi,e=new vi,n=new vi,i=new vi,r=new vi,a=new vi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(i),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li,n=!1){let i=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],y=r[13],v=r[14],b=r[15];if(i[0].setComponents(c-a,f-h,g-p,b-M).normalize(),i[1].setComponents(c+a,f+h,g+p,b+M).normalize(),i[2].setComponents(c+l,f+u,g+x,b+y).normalize(),i[3].setComponents(c-l,f-u,g-x,b-y).normalize(),n)i[4].setComponents(o,d,m,v).normalize(),i[5].setComponents(c-o,f-d,g-m,b-v).normalize();else if(i[4].setComponents(c-o,f-d,g-m,b-v).normalize(),e===li)i[5].setComponents(c+o,f+d,g+m,b+v).normalize();else if(e===Hr)i[5].setComponents(o,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=qx.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ll.x=i.normal.x>0?t.max.x:t.min.x,Ll.y=i.normal.y>0?t.max.y:t.min.y,Ll.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Np=new Ft,ec=class s{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Np.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Es),n[i].setFromProjectionMatrix(Np,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Es),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ni=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},nc=new U,ic=new U,Dp=new Ft,Ha=new js,kl=new Ln,Iu=new U,Up=new U,Ys=class extends Xe{constructor(t=new Kt,e=new Ni){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)nc.fromBufferAttribute(e,i-1),ic.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=nc.distanceTo(ic);t.setAttribute("lineDistance",new Gt(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(i),kl.radius+=r,t.ray.intersectsSphere(kl)===!1)return;Dp.copy(i).invert(),Ha.copy(t.ray).applyMatrix4(Dp);let l=r/i.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),M=h.getX(x+1),y=Nl(this,t,Ha,o,g,M,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Nl(this,t,Ha,o,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=Nl(this,t,Ha,o,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Nl(this,t,Ha,o,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Nl(s,t,e,n,i,r,a){let l=s.geometry.attributes.position;if(nc.fromBufferAttribute(l,i),ic.fromBufferAttribute(l,r),e.distanceSqToSegment(nc,ic,Iu,Up)>n)return;Iu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Iu);if(!(c<t.near||c>t.far))return{distance:c,point:Up.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Fp=new U,Op=new U,ns=class extends Ys{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Fp.fromBufferAttribute(e,i),Op.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fp.distanceTo(Op);t.setAttribute("lineDistance",new Gt(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},no=class extends Ys{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Zr=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bp=new Ft,Gu=new js,Dl=new Ln,Ul=new U,io=class extends Xe{constructor(t=new Kt,e=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(i),Dl.radius+=r,t.ray.intersectsSphere(Dl)===!1)return;Bp.copy(i).invert(),Gu.copy(t.ray).applyMatrix4(Bp);let l=r/i.getMaxScaleOnAxis(),o=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Ul.fromBufferAttribute(u,m),Hp(Ul,m,o,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Ul.fromBufferAttribute(u,p),Hp(Ul,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let l=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Hp(s,t,e,n,i,r,a){let l=Gu.distanceSqToPoint(s);if(l<e){let o=new U;Gu.closestPointToPoint(s,o),o.applyMatrix4(n);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var so=class extends fn{constructor(t=[],e=hs,n,i,r,a,l,o,c,h){super(t,e,n,i,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ge=class extends fn{constructor(t,e,n,i,r,a,l,o,c){super(t,e,n,i,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends fn{constructor(t,e,n=bi,i,r,a,l=He,o=He,c,h=Li,u=1){if(h!==Li&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ro=class extends is{constructor(t,e=bi,n=hs,i,r,a=He,l=He,o,c=Li){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ao=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class s extends Kt{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let l=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function p(x,m,g,M,y,v,b,w,_,S,T){let A=v/_,C=b/S,N=v/2,E=b/2,R=w/2,z=_+1,k=S+1,L=0,F=0,O=new U;for(let G=0;G<k;G++){let q=G*C-E;for(let X=0;X<z;X++){let Q=X*A-N;O[x]=Q*M,O[m]=q*y,O[g]=R,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[g]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(X/_),u.push(1-G/S),L+=1}}for(let G=0;G<S;G++)for(let q=0;q<_;q++){let X=d+q+z*G,Q=d+q+z*(G+1),H=d+(q+1)+z*(G+1),j=d+(q+1)+z*G;o.push(X,Q,j),o.push(Q,H,j),F+=6}l.addGroup(f,F,T),f+=F,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wn=class s extends Kt{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2));function M(){let v=new U,b=new U,w=0,_=(e-t)/n;for(let S=0;S<=r;S++){let T=[],A=S/r,C=A*(e-t)+t;for(let N=0;N<=i;N++){let E=N/i,R=E*o+l,z=Math.sin(R),k=Math.cos(R);b.x=C*z,b.y=-A*n+m,b.z=C*k,u.push(b.x,b.y,b.z),v.set(z,_,k).normalize(),d.push(v.x,v.y,v.z),f.push(E,1-A),T.push(p++)}x.push(T)}for(let S=0;S<i;S++)for(let T=0;T<r;T++){let A=x[T][S],C=x[T+1][S],N=x[T+1][S+1],E=x[T][S+1];(t>0||T!==0)&&(h.push(A,C,E),w+=3),(e>0||T!==r-1)&&(h.push(C,N,E),w+=3)}c.addGroup(g,w,0),g+=w}function y(v){let b=p,w=new ft,_=new U,S=0,T=v===!0?t:e,A=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let C=p;for(let N=0;N<=i;N++){let R=N/i*o+l,z=Math.cos(R),k=Math.sin(R);_.x=T*k,_.y=m*A,_.z=T*z,u.push(_.x,_.y,_.z),d.push(0,A,0),w.x=z*.5+.5,w.y=k*.5*A+.5,f.push(w.x,w.y),p++}for(let N=0;N<i;N++){let E=b+N,R=C+N;v===!0?h.push(R,R+1,E):h.push(R+1,R,E),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sc=class s extends Kt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];l(i),c(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let y=new U,v=new U,b=new U;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],v),f(e[w+2],b),o(y,v,b,M)}function o(M,y,v,b){let w=b+1,_=[];for(let S=0;S<=w;S++){_[S]=[];let T=M.clone().lerp(v,S/w),A=y.clone().lerp(v,S/w),C=w-S;for(let N=0;N<=C;N++)N===0&&S===w?_[S][N]=T:_[S][N]=T.clone().lerp(A,N/C)}for(let S=0;S<w;S++)for(let T=0;T<2*(w-S)-1;T++){let A=Math.floor(T/2);T%2===0?(d(_[S][A+1]),d(_[S+1][A]),d(_[S][A])):(d(_[S][A+1]),d(_[S+1][A+1]),d(_[S+1][A]))}}function c(M){let y=new U;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let M=new U;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let v=m(M)/2/Math.PI+.5,b=g(M)/Math.PI+.5;a.push(v,1-b)}p(),u()}function u(){for(let M=0;M<a.length;M+=6){let y=a[M+0],v=a[M+2],b=a[M+4],w=Math.max(y,v,b),_=Math.min(y,v,b);w>.9&&_<.1&&(y<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){let v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let M=new U,y=new U,v=new U,b=new U,w=new ft,_=new ft,S=new ft;for(let T=0,A=0;T<r.length;T+=9,A+=6){M.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),w.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),b.copy(M).add(y).add(v).divideScalar(3);let C=m(b);x(w,A+0,M,C),x(_,A+2,y,C),x(S,A+4,v,C)}}function x(M,y,v,b){b<0&&M.x===1&&(a[y]=M.x-1),v.x===0&&v.z===0&&(a[y]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(i=Math.floor(l+(o-l)/2),c=n[i]-a,c<0)l=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),l=this.getPoint(r),o=e||(a.isVector2?new ft:new U);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,i=[],r=[],a=[],l=new U,o=new Ft;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],l),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(i[f-1],i[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ue(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(l.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends Qn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new ft){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,f=c-this.aY;o=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rc=class extends Jr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Td(){let s=0,t=0,e=0,n=0;function i(r,a,l,o){s=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){i(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,u){let d=(a-r)/c-(l-r)/(c+h)+(l-a)/h,f=(l-a)/h-(o-a)/(h+u)+(o-l)/u;d*=h,f*=h,i(a,l,d,f)},calc:function(r){let a=r*r,l=a*r;return s+t*r+e*a+n*l}}}var Gp=new U,Vp=new U,Pu=new Td,Lu=new Td,ku=new Td,Ts=class extends Qn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=i[(l-1)%r]:(Vp.subVectors(i[0],i[1]).add(i[0]),c=Vp);let u=i[l%r],d=i[(l+1)%r];if(this.closed||l+2<r?h=i[(l+2)%r]:(Gp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Gp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Pu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Lu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),ku.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Lu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ku.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Pu.calc(o),Lu.calc(o),ku.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wp(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,l=s*s,o=s*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*s+e}function Xx(s,t){let e=1-s;return e*e*t}function jx(s,t){return 2*(1-s)*s*t}function Yx(s,t){return s*s*t}function Xa(s,t,e,n){return Xx(s,t)+jx(s,e)+Yx(s,n)}function Kx(s,t){let e=1-s;return e*e*e*t}function $x(s,t){let e=1-s;return 3*e*e*s*t}function Zx(s,t){return 3*(1-s)*s*s*t}function Jx(s,t){return s*s*s*t}function ja(s,t,e,n,i){return Kx(s,t)+$x(s,e)+Zx(s,n)+Jx(s,i)}var oo=class extends Qn{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){let n=e,i=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ja(t,i.x,r.x,a.x,l.x),ja(t,i.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends Qn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ja(t,i.x,r.x,a.x,l.x),ja(t,i.y,r.y,a.y,l.y),ja(t,i.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends Qn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends Qn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Qn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Xa(t,i.x,r.x,a.x),Xa(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Qn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Xa(t,i.x,r.x,a.x),Xa(t,i.y,r.y,a.y),Xa(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),l=r-a,o=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Wp(l,o.x,c.x,h.x,u.x),Wp(l,o.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ft().fromArray(i))}return this}},lc=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:Ts,CubicBezierCurve:oo,CubicBezierCurve3:ac,EllipseCurve:Jr,LineCurve:lo,LineCurve3:oc,QuadraticBezierCurve:co,QuadraticBezierCurve3:ho,SplineCurve:uo}),cc=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new lc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},fo=class extends cc{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new lo(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new co(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let l=new oo(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,l,o),this}absellipse(t,e,n,i,r,a,l,o){let c=new Jr(t,e,n,i,r,a,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qr=class extends fo{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new fo().fromJSON(i))}return this}};function Qx(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Gm(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=s_(s,t,r,e)),s.length>80*e){l=s[0],o=s[1];let h=l,u=o;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<l&&(l=f),p<o&&(o=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return po(r,a,e,l,o,c,0),a}function Gm(s,t,e,n,i){let r;if(i===m_(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=qp(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=qp(a/n|0,s[a],s[a+1],r);return r&&ta(r,r.next)&&(go(r),r=r.next),r}function Ks(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ta(e,e.next)||qe(e.prev,e,e.next)===0)){if(go(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function po(s,t,e,n,i,r,a){if(!s)return;!a&&r&&c_(s,n,i,r);let l=s;for(;s.prev!==s.next;){let o=s.prev,c=s.next;if(r?e_(s,n,i,r):t_(s)){t.push(o.i,s.i,c.i),go(s),s=c.next,l=c.next;continue}if(s=c,s===l){a?a===1?(s=n_(Ks(s),t),po(s,t,e,n,i,r,2)):a===2&&i_(s,t,e,n,i,r):po(Ks(s),t,e,n,i,r,1);break}}}function t_(s){let t=s.prev,e=s,n=s.next;if(qe(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,l=t.y,o=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(l,o,c),d=Math.max(i,r,a),f=Math.max(l,o,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ga(i,l,r,o,a,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function e_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(qe(i,r,a)>=0)return!1;let l=i.x,o=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(l,o,c),p=Math.min(h,u,d),x=Math.max(l,o,c),m=Math.max(h,u,d),g=Vu(f,p,t,e,n),M=Vu(x,m,t,e,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=g&&v&&v.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Ga(l,h,o,u,c,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&Ga(l,h,o,u,c,d,v.x,v.y)&&qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Ga(l,h,o,u,c,d,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&Ga(l,h,o,u,c,d,v.x,v.y)&&qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function n_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ta(n,i)&&Wm(n,e,e.next,i)&&mo(n,i)&&mo(i,n)&&(t.push(n.i,e.i,i.i),go(e),go(e.next),e=s=i),e=e.next}while(e!==s);return Ks(e)}function i_(s,t,e,n,i,r){let a=s;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&d_(a,l)){let o=qm(a,l);a=Ks(a,a.next),o=Ks(o,o.next),po(a,t,e,n,i,r,0),po(o,t,e,n,i,r,0);return}l=l.next}a=a.next}while(a!==s)}function s_(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:s.length,c=Gm(s,l,o,n,!1);c===c.next&&(c.steiner=!0),i.push(u_(c))}i.sort(r_);for(let r=0;r<i.length;r++)e=a_(i[r],e);return e}function r_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function a_(s,t){let e=o_(s,t);if(!e)return t;let n=qm(e,s);return Ks(n,n.next),Ks(e,e.next)}function o_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(ta(s,e))return e;do{if(ta(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&Vm(i<c?n:r,i,o,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);mo(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&l_(a,e)))&&(a=e,h=u)}e=e.next}while(e!==l);return a}function l_(s,t){return qe(s.prev,s,t.prev)<0&&qe(t.next,s,s.next)<0}function c_(s,t,e,n){let i=s;do i.z===0&&(i.z=Vu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,h_(i)}function h_(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,l--):(i=a,a=a.nextZ,o--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Vu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function u_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Vm(s,t,e,n,i,r,a,l){return(i-a)*(t-l)>=(s-a)*(r-l)&&(s-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(i-a)*(n-l)}function Ga(s,t,e,n,i,r,a,l){return!(s===a&&t===l)&&Vm(s,t,e,n,i,r,a,l)}function d_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!f_(s,t)&&(mo(s,t)&&mo(t,s)&&p_(s,t)&&(qe(s.prev,s,t.prev)||qe(s,t.prev,t))||ta(s,t)&&qe(s.prev,s,s.next)>0&&qe(t.prev,t,t.next)>0)}function qe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ta(s,t){return s.x===t.x&&s.y===t.y}function Wm(s,t,e,n){let i=Ol(qe(s,t,e)),r=Ol(qe(s,t,n)),a=Ol(qe(e,n,s)),l=Ol(qe(e,n,t));return!!(i!==r&&a!==l||i===0&&Fl(s,e,t)||r===0&&Fl(s,n,t)||a===0&&Fl(e,s,n)||l===0&&Fl(e,t,n))}function Fl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ol(s){return s>0?1:s<0?-1:0}function f_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Wm(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function mo(s,t){return qe(s.prev,s,s.next)<0?qe(s,t,s.next)>=0&&qe(s,s.prev,t)>=0:qe(s,t,s.prev)<0||qe(s,s.next,t)<0}function p_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function qm(s,t){let e=Wu(s.i,s.x,s.y),n=Wu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qp(s,t,e,n){let i=Wu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function go(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m_(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var qu=class{static triangulate(t,e,n=2){return Qx(t,e,n)}},Gs=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Xp(t),jp(n,t);let a=t.length;e.forEach(Xp);for(let o=0;o<e.length;o++)i.push(a),a+=e[o].length,jp(n,e[o]);let l=qu.triangulate(n,i);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Xp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function jp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var xo=class s extends Kt{constructor(t=new Qr([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let l=0,o=t.length;l<o;l++){let c=t[l];a(c)}this.setAttribute("position",new Gt(i,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function a(l){let o=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:g_,y,v=!1,b,w,_,S;if(g){y=g.getSpacedPoints(h),v=!0,d=!1;let Y=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,Y),w=new U,_=new U,S=new U}d||(m=0,f=0,p=0,x=0);let T=l.extractPoints(c),A=T.shape,C=T.holes;!Gs.isClockWise(A)&&(A=A.reverse());for(let Y=0,it=C.length;Y<it;Y++){let ut=C[Y];Gs.isClockWise(ut)&&(C[Y]=ut.reverse())}function E(Y){let ut=10000000000000001e-36,ht=Y[0];for(let dt=1;dt<=Y.length;dt++){let Nt=dt%Y.length,vt=Y[Nt],Dt=vt.x-ht.x,Yt=vt.y-ht.y,ae=Dt*Dt+Yt*Yt,W=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(ht.x),Math.abs(ht.y)),sn=ut*W*W;if(ae<=sn){Y.splice(Nt,1),dt--;continue}ht=vt}}E(A),C.forEach(E);let R=C.length,z=A;for(let Y=0;Y<R;Y++){let it=C[Y];A=A.concat(it)}function k(Y,it,ut){return it||$t("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(it,ut)}let L=A.length;function F(Y,it,ut){let ht,dt,Nt,vt=Y.x-it.x,Dt=Y.y-it.y,Yt=ut.x-Y.x,ae=ut.y-Y.y,W=vt*vt+Dt*Dt,sn=vt*ae-Dt*Yt;if(Math.abs(sn)>Number.EPSILON){let _e=Math.sqrt(W),Ue=Math.sqrt(Yt*Yt+ae*ae),St=it.x-Dt/_e,Ze=it.y+vt/_e,Zt=ut.x-ae/Ue,ee=ut.y+Yt/Ue,D=((Zt-St)*ae-(ee-Ze)*Yt)/(vt*ae-Dt*Yt);ht=St+vt*D-Y.x,dt=Ze+Dt*D-Y.y;let I=ht*ht+dt*dt;if(I<=2)return new ft(ht,dt);Nt=Math.sqrt(I/2)}else{let _e=!1;vt>Number.EPSILON?Yt>Number.EPSILON&&(_e=!0):vt<-Number.EPSILON?Yt<-Number.EPSILON&&(_e=!0):Math.sign(Dt)===Math.sign(ae)&&(_e=!0),_e?(ht=-Dt,dt=vt,Nt=Math.sqrt(W)):(ht=vt,dt=Dt,Nt=Math.sqrt(W/2))}return new ft(ht/Nt,dt/Nt)}let O=[];for(let Y=0,it=z.length,ut=it-1,ht=Y+1;Y<it;Y++,ut++,ht++)ut===it&&(ut=0),ht===it&&(ht=0),O[Y]=F(z[Y],z[ut],z[ht]);let G=[],q,X=O.concat();for(let Y=0,it=R;Y<it;Y++){let ut=C[Y];q=[];for(let ht=0,dt=ut.length,Nt=dt-1,vt=ht+1;ht<dt;ht++,Nt++,vt++)Nt===dt&&(Nt=0),vt===dt&&(vt=0),q[ht]=F(ut[ht],ut[Nt],ut[vt]);G.push(q),X=X.concat(q)}let Q;if(m===0)Q=Gs.triangulateShape(z,C);else{let Y=[],it=[];for(let ut=0;ut<m;ut++){let ht=ut/m,dt=f*Math.cos(ht*Math.PI/2),Nt=p*Math.sin(ht*Math.PI/2)+x;for(let vt=0,Dt=z.length;vt<Dt;vt++){let Yt=k(z[vt],O[vt],Nt);rt(Yt.x,Yt.y,-dt),ht===0&&Y.push(Yt)}for(let vt=0,Dt=R;vt<Dt;vt++){let Yt=C[vt];q=G[vt];let ae=[];for(let W=0,sn=Yt.length;W<sn;W++){let _e=k(Yt[W],q[W],Nt);rt(_e.x,_e.y,-dt),ht===0&&ae.push(_e)}ht===0&&it.push(ae)}}Q=Gs.triangulateShape(Y,it)}let H=Q.length,j=p+x;for(let Y=0;Y<L;Y++){let it=d?k(A[Y],X[Y],j):A[Y];v?(_.copy(b.normals[0]).multiplyScalar(it.x),w.copy(b.binormals[0]).multiplyScalar(it.y),S.copy(y[0]).add(_).add(w),rt(S.x,S.y,S.z)):rt(it.x,it.y,0)}for(let Y=1;Y<=h;Y++)for(let it=0;it<L;it++){let ut=d?k(A[it],X[it],j):A[it];v?(_.copy(b.normals[Y]).multiplyScalar(ut.x),w.copy(b.binormals[Y]).multiplyScalar(ut.y),S.copy(y[Y]).add(_).add(w),rt(S.x,S.y,S.z)):rt(ut.x,ut.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let it=Y/m,ut=f*Math.cos(it*Math.PI/2),ht=p*Math.sin(it*Math.PI/2)+x;for(let dt=0,Nt=z.length;dt<Nt;dt++){let vt=k(z[dt],O[dt],ht);rt(vt.x,vt.y,u+ut)}for(let dt=0,Nt=C.length;dt<Nt;dt++){let vt=C[dt];q=G[dt];for(let Dt=0,Yt=vt.length;Dt<Yt;Dt++){let ae=k(vt[Dt],q[Dt],ht);v?rt(ae.x,ae.y+y[h-1].y,y[h-1].x+ut):rt(ae.x,ae.y,u+ut)}}}nt(),tt();function nt(){let Y=i.length/3;if(d){let it=0,ut=L*it;for(let ht=0;ht<H;ht++){let dt=Q[ht];yt(dt[2]+ut,dt[1]+ut,dt[0]+ut)}it=h+m*2,ut=L*it;for(let ht=0;ht<H;ht++){let dt=Q[ht];yt(dt[0]+ut,dt[1]+ut,dt[2]+ut)}}else{for(let it=0;it<H;it++){let ut=Q[it];yt(ut[2],ut[1],ut[0])}for(let it=0;it<H;it++){let ut=Q[it];yt(ut[0]+L*h,ut[1]+L*h,ut[2]+L*h)}}n.addGroup(Y,i.length/3-Y,0)}function tt(){let Y=i.length/3,it=0;Z(z,it),it+=z.length;for(let ut=0,ht=C.length;ut<ht;ut++){let dt=C[ut];Z(dt,it),it+=dt.length}n.addGroup(Y,i.length/3-Y,1)}function Z(Y,it){let ut=Y.length;for(;--ut>=0;){let ht=ut,dt=ut-1;dt<0&&(dt=Y.length-1);for(let Nt=0,vt=h+m*2;Nt<vt;Nt++){let Dt=L*Nt,Yt=L*(Nt+1),ae=it+ht+Dt,W=it+dt+Dt,sn=it+dt+Yt,_e=it+ht+Yt;_t(ae,W,sn,_e)}}}function rt(Y,it,ut){o.push(Y),o.push(it),o.push(ut)}function yt(Y,it,ut){wt(Y),wt(it),wt(ut);let ht=i.length/3,dt=M.generateTopUV(n,i,ht-3,ht-2,ht-1);Vt(dt[0]),Vt(dt[1]),Vt(dt[2])}function _t(Y,it,ut,ht){wt(Y),wt(it),wt(ht),wt(it),wt(ut),wt(ht);let dt=i.length/3,Nt=M.generateSideWallUV(n,i,dt-6,dt-3,dt-2,dt-1);Vt(Nt[0]),Vt(Nt[1]),Vt(Nt[3]),Vt(Nt[1]),Vt(Nt[2]),Vt(Nt[3])}function wt(Y){i.push(o[Y*3+0]),i.push(o[Y*3+1]),i.push(o[Y*3+2])}function Vt(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return x_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new lc[i.type]().fromJSON(i)),new s(n,t.options)}},g_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],l=t[n*3],o=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ft(r,a),new ft(l,o),new ft(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],l=t[e*3+1],o=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new ft(a,1-o),new ft(c,1-u),new ft(d,1-p),new ft(x,1-g)]:[new ft(l,1-o),new ft(h,1-u),new ft(f,1-p),new ft(m,1-g)]}};function x_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _o=class s extends sc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ti=class s extends Kt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(i),c=l+1,h=o+1,u=t/l,d=e/o,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*d-a;for(let y=0;y<c;y++){let v=y*u-r;p.push(v,-M,0),x.push(0,0,1),m.push(y/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let M=0;M<l;M++){let y=M+c*g,v=M+c*(g+1),b=M+1+c*(g+1),w=M+1+c*g;f.push(y,v,w),f.push(v,b,w)}this.setIndex(f),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var $s=class s extends Kt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],y=g/n,v=a+y*l,b=t*Math.cos(v),w=Math.sqrt(t*t-b*b),_=0;g===0&&a===0?_=.5/e:g===n&&o===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let T=S/e,A=i+T*r;u.x=-w*Math.cos(A),u.y=b,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+_,1-y),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let y=h[g][M+1],v=h[g][M],b=h[g+1][M],w=h[g+1][M+1];(g!==0||a>0)&&f.push(y,v,w),(g!==n-1||o<Math.PI)&&f.push(v,b,w)}this.setIndex(f),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ea=class s extends Kt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let x=0;x<=n;x++){let m=a+x/n*l;for(let g=0;g<=i;g++){let M=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,M=(i+1)*(x-1)+m-1,y=(i+1)*(x-1)+m,v=(i+1)*x+m;o.push(g,M,v),o.push(M,y,v)}this.setIndex(o),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Zs=class s extends Kt{constructor(t=new ho(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new U,o=new U,c=new ft,h=new U,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(f,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),g()}function m(y){h=t.getPointAt(y/e,h);let v=a.normals[y],b=a.binormals[y];for(let w=0;w<=i;w++){let _=w/i*Math.PI*2,S=Math.sin(_),T=-Math.cos(_);o.x=T*v.x+S*b.x,o.y=T*v.y+S*b.y,o.z=T*v.z+S*b.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=h.x+n*o.x,l.y=h.y+n*o.y,l.z=h.z+n*o.z,u.push(l.x,l.y,l.z)}}function g(){for(let y=1;y<=e;y++)for(let v=1;v<=i;v++){let b=(i+1)*(y-1)+(v-1),w=(i+1)*y+(v-1),_=(i+1)*y+v,S=(i+1)*(y-1)+v;p.push(b,w,S),p.push(w,_,S)}}function M(){for(let y=0;y<=e;y++)for(let v=0;v<=i;v++)c.x=y/e,c.y=v/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new lc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function lr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Yp(i))i.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Yp(i[0])){let r=[];for(let a=0,l=i.length;a<l;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Nn(s){let t={};for(let e=0;e<s.length;e++){let n=lr(s[e]);for(let i in n)t[i]=n[i]}return t}function Yp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function __(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ad(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Xm={clone:lr,merge:Nn},y_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y_,this.fragmentShader=v_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=__(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new se().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hc=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ut=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bn=class extends Ut{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var na=class extends kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=vc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ia=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Va(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function M_(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Kp(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let l=e[r]*t;for(let o=0;o!==t;++o)i[a++]=s[l+o]}return i}function w_(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}var Di=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let l=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dc=class extends Di{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ou,endingEnd:Ou}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,l=i[r],o=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case Bu:r=t,l=2*e-n;break;case Hu:r=i.length-2,l=e+i[r]-i[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Bu:a=t,o=2*n-e;break;case Hu:a=1,o=n+i[1]-i[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*x+.5*p,v=f*m-f*x;for(let b=0;b!==l;++b)r[b]=g*a[h+b]+M*a[c+b]+y*a[o+b]+v*a[u+b];return r}},fc=class extends Di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*u+a[o+d]*h;return r}},pc=class extends Di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},mc=class extends Di{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==l;++m)r[m]=a[c+m]*x+a[o+m]*p;return r}let d=l*2,f=t-1;for(let p=0;p!==l;++p){let x=a[c+p],m=a[o+p],g=f*d+p*2,M=u[g],y=u[g+1],v=t*d+p*2,b=h[v],w=h[v+1],_=b_(n,e,M,b,i);r[p]=jm(_,x,y,w,m)}return r}};function jm(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function S_(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function b_(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let l=jm(r,t,e,n,i)-s;if(Math.abs(l)<1e-10)break;let o=S_(r,t,e,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Va(t.settings)&&(n.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new mc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vs:e=this.InterpolantFactoryMethodDiscrete;break;case Ws:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break;case Fu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return Fu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Va(this.settings)&&($p(this.settings.inTangents,t),$p(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Va(this.settings)&&(Zp(this.settings.inTangents,t),Zp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){$t("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){$t("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(i!==void 0&&cx(i))for(let l=0,o=i.length;l!==o;++l){let c=i[l];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vl,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(i)o=!0;else{let u=l*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let u=l*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Va(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function $p(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Zp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Ws;var ss=class extends Vn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Vs;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};yo.prototype.ValueTypeName="color";var rs=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};rs.prototype.ValueTypeName="number";var gc=class extends Di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(i-e),c=t*l;for(let h=c+l;c!==h;c+=4)Ee.slerpFlat(r,0,a,c-l,a,c,o);return r}},as=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}};as.prototype.ValueTypeName="quaternion";as.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Vn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Vs;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};As.prototype.ValueTypeName="vector";var vo=class{constructor(t="",e=-1,n=[],i=Am){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,l=n.length;a!==l;++a)e.push(T_(n[a]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Vn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=M_(o);o=Kp(o,1,h),c=Kp(c,1,h),!i&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new rs(".morphTargetInfluences["+e[l].name+"]",o,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=t.length;l<o;l++){let c=t[l],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let l in i)a.push(this.CreateFromMorphTargetSequence(l,i[l],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function E_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rs;case"vector":case"vector2":case"vector3":case"vector4":return As;case"color":return yo;case"quaternion":return as;case"bool":case"boolean":return ss;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function T_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=E_(s.type);if(s.times===void 0){let n=[],i=[];w_(s.keys,n,i,"value"),s.times=n,s.values=i}let e;return t.parse!==void 0?e=t.parse(s):e=new t(s.name,s.times,s.values,s.interpolation),Va(s.settings)&&(e.settings={inTangents:Ss(s.settings.inTangents,Float32Array),outTangents:Ss(s.settings.outTangents,Float32Array)}),e}var Pi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Jp(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Jp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Jp(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var xc=class{constructor(t,e,n){let i=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ym=new xc,wi=class{constructor(t){this.manager=t!==void 0?t:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji={},Xu=class extends Error{constructor(t,e){super(t),this.response=e}},Js=class extends wi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Pi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Ji[t]!==void 0){Ji[t].push({onLoad:e,onProgress:n,onError:i});return}Ji[t]=[],Ji[t].push({onLoad:e,onProgress:n,onError:i});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ji[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){M();function M(){u.read().then(({done:y,value:v})=>{if(y)g.close();else{x+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,_=h.length;w<_;w++){let S=h[w];S.onProgress&&S.onProgress(b)}g.enqueue(v),M()}},y=>{g.error(y)})}}});return new Response(m)}else throw new Xu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Pi.add(`file:${t}`,c);let h=Ji[t];delete Ji[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ji[t];if(h===void 0)throw this.manager.itemError(t),c;delete Ji[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nr=new WeakMap,_c=class extends wi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Pi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Nr.get(a);u===void 0&&(u=[],Nr.set(a,u)),u.push({onLoad:e,onError:i})}return a}let l=Gr("img");function o(){h(),e&&e(this);let u=Nr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Nr.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Pi.remove(`image:${t}`);let d=Nr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Pi.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Mo=class extends wi{constructor(t){super(t)}load(t,e,n,i){let r=this,a=new Mi,l=new Js(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(t,function(o){let c;try{c=r.parse(o)}catch(h){i!==void 0?i(h):$t(h);return}r._applyTexData(a,c),e&&e(a,c)},n,i),a}createDataTexture(t){let e=new Mi;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:dn,t.wrapT=e.wrapT!==void 0?e.wrapT:dn,t.magFilter=e.magFilter!==void 0?e.magFilter:Ce,t.minFilter=e.minFilter!==void 0?e.minFilter:Ce,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=ei),e.mipmapCount===1&&(t.minFilter=Ce),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Qs=class extends wi{constructor(t){super(t)}load(t,e,n,i){let r=new fn,a=new _c(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},tr=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},er=class extends tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nu=new Ft,Qp=new U,tm=new U,sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qp),tm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,l=i?i.w/r.y:1,o=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Nu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bl=new U,Hl=new Ee,Ii=new U,wo=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bl,Hl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,Hl,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Bl,Hl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,Hl,Ii.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ws=new U,em=new ft,nm=new ft,un=class extends wo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,em,nm),e.subVectors(nm,em)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/o,e-=a.offsetY*n/c,i*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ju=class extends sa{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=qs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},So=class extends tr{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ju}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Yu=class extends sa{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},bo=class extends tr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Si=class extends wo{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,l=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ku=class extends sa{constructor(){super(new Si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cs=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Du=new WeakMap,Eo=class extends wi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Pi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Du.has(a)===!0?(i&&i(Du.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(t,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Du.set(o,c),Pi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Pi.add(`image-bitmap:${t}`,o),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=-90,Ur=1,ra=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new un(Dr,Ur,t,e);i.layers=this.layers,this.add(i);let r=new un(Dr,Ur,t,e);r.layers=this.layers,this.add(r);let a=new un(Dr,Ur,t,e);a.layers=this.layers,this.add(a);let l=new un(Dr,Ur,t,e);l.layers=this.layers,this.add(l);let o=new un(Dr,Ur,t,e);o.layers=this.layers,this.add(o);let c=new un(Dr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yc=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rd="\\[\\]\\.:\\/",A_=new RegExp("["+Rd+"]","g"),Cd="[^"+Rd+"]",R_="[^"+Rd.replace("\\.","")+"]",C_=/((?:WC+[\/:])*)/.source.replace("WC",Cd),z_=/(WCOD+)?/.source.replace("WCOD",R_),I_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cd),P_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cd),L_=new RegExp("^"+C_+z_+I_+P_+"$"),k_=["material","materials","bones","map"],Gl=["__proto__","constructor","prototype"],$u=class{constructor(t,e,n){let i=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A_,"")}static parseTrackName(t){let e=L_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);k_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gl.includes(n)||Gl.includes(e.objectIndex)||Gl.includes(i)||Gl.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=$u;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LS=new Float32Array(1);var Zu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};var Qi=N_();function N_(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,i[o]=24,i[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,i[o]=-c-1,i[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,i[o]=13,i[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,i[o]=24,i[o|256]=24):(n[o]=31744,n[o|256]=64512,i[o]=13,i[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:l}}function D_(s){Math.abs(s)>65504&&Xt("DataUtils.toHalfFloat(): Value out of range."),s=ue(s,-65504,65504),Qi.floatView[0]=s;let t=Qi.uint32View[0],e=t>>23&511;return Qi.baseTable[e]+((t&8388607)>>Qi.shiftTable[e])}function U_(s){let t=s>>10;return Qi.uint32View[0]=Qi.mantissaTable[Qi.offsetTable[t]+(s&1023)]+Qi.exponentTable[t],Qi.floatView[0]}var Rs=class{static toHalfFloat(t){return D_(t)}static fromHalfFloat(t){return U_(t)}};function zd(s,t,e,n){let i=F_(n);switch(e){case md:return s*t;case or:return s*t/i.components*i.byteLength;case Ec:return s*t/i.components*i.byteLength;case zs:return s*t*2/i.components*i.byteLength;case Tc:return s*t*2/i.components*i.byteLength;case gd:return s*t*3/i.components*i.byteLength;case hi:return s*t*4/i.components*i.byteLength;case Ac:return s*t*4/i.components*i.byteLength;case Co:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Io:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cc:case Ic:return Math.max(s,16)*Math.max(t,8)/4;case Rc:case zc:return Math.max(s,8)*Math.max(t,8)/2;case Pc:case Lc:case Nc:case Dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case kc:case Lo:case Uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $c:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jc:case Qc:case th:return Math.ceil(s/4)*Math.ceil(t/4)*16;case eh:case nh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ko:case ih:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F_(s){switch(s){case Wn:case ud:return{byteLength:1,components:1};case ca:case dd:case tn:return{byteLength:2,components:1};case Sc:case bc:return{byteLength:2,components:4};case bi:case wc:case mn:return{byteLength:4,components:1};case fd:case pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function g0(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function B_(s){let t=new WeakMap;function e(o,c){let h=o.array,u=o.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var H_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G_=`#ifdef USE_ALPHAHASH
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
#endif`,V_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j_=`#ifdef USE_AOMAP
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
#endif`,Y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K_=`#ifdef USE_BATCHING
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
#endif`,$_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ty=`#ifdef USE_IRIDESCENCE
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
#endif`,ey=`#ifdef USE_BUMPMAP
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hy=`#define PI 3.141592653589793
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
} // validated`,uy=`vec3 transformedNormal = objectNormal;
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
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,py=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,my=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gy="gl_FragColor = linearToOutputTexel( gl_FragColor );",xy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_y=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,by=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ay=`#ifdef USE_GRADIENTMAP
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
}`,Ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Py=`#ifdef USE_ANISOTROPY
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
#endif`,Ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ny=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uy=`PhysicalMaterial material;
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
#endif`,Fy=`uniform sampler2D dfgLUT;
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
}`,Oy=`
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$y=`#if defined( USE_POINTS_UV )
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
#endif`,Zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tv=`#if defined( USE_MORPHCOLORS )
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
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`#ifdef USE_MORPHTARGETS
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
#endif`,iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cv=`#ifdef USE_NORMALMAP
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
#endif`,hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ev=`float getShadowMask() {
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
}`,Tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cv=`#ifdef USE_SKINNING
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
#endif`,zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hv=`uniform sampler2D t2D;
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`uniform float backgroundBlurriness;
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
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
}`,jv=`#if DEPTH_PACKING == 3200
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
}`,Yv=`#define DISTANCE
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
}`,Kv=`#define DISTANCE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`uniform float scale;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,e1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define LAMBERT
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
}`,s1=`#define MATCAP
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
}`,r1=`#define MATCAP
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
}`,a1=`#define NORMAL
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
}`,o1=`#define NORMAL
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
}`,l1=`#define PHONG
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
}`,c1=`#define PHONG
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
}`,h1=`#define STANDARD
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
}`,u1=`#define STANDARD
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
}`,d1=`#define TOON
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
}`,f1=`#define TOON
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
}`,p1=`uniform float size;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,x1=`uniform vec3 color;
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
}`,_1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:H_,alphahash_pars_fragment:G_,alphamap_fragment:V_,alphamap_pars_fragment:W_,alphatest_fragment:q_,alphatest_pars_fragment:X_,aomap_fragment:j_,aomap_pars_fragment:Y_,batching_pars_vertex:K_,batching_vertex:$_,begin_vertex:Z_,beginnormal_vertex:J_,bsdfs:Q_,iridescence_fragment:ty,bumpmap_pars_fragment:ey,clipping_planes_fragment:ny,clipping_planes_pars_fragment:iy,clipping_planes_pars_vertex:sy,clipping_planes_vertex:ry,color_fragment:ay,color_pars_fragment:oy,color_pars_vertex:ly,color_vertex:cy,common:hy,defaultnormal_vertex:uy,displacementmap_pars_vertex:dy,displacementmap_vertex:fy,emissivemap_fragment:py,emissivemap_pars_fragment:my,colorspace_fragment:gy,colorspace_pars_fragment:xy,envmap_fragment:_y,envmap_common_pars_fragment:yy,envmap_pars_fragment:vy,envmap_pars_vertex:My,envmap_physical_pars_fragment:Py,envmap_vertex:wy,fog_vertex:Sy,fog_pars_vertex:by,fog_fragment:Ey,fog_pars_fragment:Ty,gradientmap_pars_fragment:Ay,lightmap_pars_fragment:Ry,lights_lambert_fragment:Cy,lights_lambert_pars_fragment:zy,lights_pars_begin:Iy,lights_toon_fragment:Ly,lights_toon_pars_fragment:ky,lights_phong_fragment:Ny,lights_phong_pars_fragment:Dy,lights_physical_fragment:Uy,lights_physical_pars_fragment:Fy,lights_fragment_begin:Oy,lights_fragment_maps:By,lights_fragment_end:Hy,lightprobes_pars_fragment:Gy,logdepthbuf_fragment:Vy,logdepthbuf_pars_fragment:Wy,logdepthbuf_pars_vertex:qy,logdepthbuf_vertex:Xy,map_fragment:jy,map_pars_fragment:Yy,map_particle_fragment:Ky,map_particle_pars_fragment:$y,metalnessmap_fragment:Zy,metalnessmap_pars_fragment:Jy,morphinstance_vertex:Qy,morphcolor_vertex:tv,morphnormal_vertex:ev,morphtarget_pars_vertex:nv,morphtarget_vertex:iv,normal_fragment_begin:sv,normal_fragment_maps:rv,normal_pars_fragment:av,normal_pars_vertex:ov,normal_vertex:lv,normalmap_pars_fragment:cv,clearcoat_normal_fragment_begin:hv,clearcoat_normal_fragment_maps:uv,clearcoat_pars_fragment:dv,iridescence_pars_fragment:fv,opaque_fragment:pv,packing:mv,premultiplied_alpha_fragment:gv,project_vertex:xv,dithering_fragment:_v,dithering_pars_fragment:yv,roughnessmap_fragment:vv,roughnessmap_pars_fragment:Mv,shadowmap_pars_fragment:wv,shadowmap_pars_vertex:Sv,shadowmap_vertex:bv,shadowmask_pars_fragment:Ev,skinbase_vertex:Tv,skinning_pars_vertex:Av,skinning_vertex:Rv,skinnormal_vertex:Cv,specularmap_fragment:zv,specularmap_pars_fragment:Iv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Lv,transmission_fragment:kv,transmission_pars_fragment:Nv,uv_pars_fragment:Dv,uv_pars_vertex:Uv,uv_vertex:Fv,worldpos_vertex:Ov,background_vert:Bv,background_frag:Hv,backgroundCube_vert:Gv,backgroundCube_frag:Vv,cube_vert:Wv,cube_frag:qv,depth_vert:Xv,depth_frag:jv,distance_vert:Yv,distance_frag:Kv,equirect_vert:$v,equirect_frag:Zv,linedashed_vert:Jv,linedashed_frag:Qv,meshbasic_vert:t1,meshbasic_frag:e1,meshlambert_vert:n1,meshlambert_frag:i1,meshmatcap_vert:s1,meshmatcap_frag:r1,meshnormal_vert:a1,meshnormal_frag:o1,meshphong_vert:l1,meshphong_frag:c1,meshphysical_vert:h1,meshphysical_frag:u1,meshtoon_vert:d1,meshtoon_frag:f1,points_vert:p1,points_frag:m1,shadow_vert:g1,shadow_frag:x1,sprite_vert:_1,sprite_frag:y1},Bo=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new so(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ke(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:ir});r.uniforms.tEquirect.value=e;let a=new zt(i,r),l=e.minFilter;return e.minFilter===ei&&(e.minFilter=Ce),new ra(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},oh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ra(1,10,null),this._boxMesh=new zt(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hs||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=$m(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Km(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$m(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lh(s,t,e){return new Bo(s,{minFilter:ei,generateMipmaps:t,type:tn,colorSpace:bn,depthBuffer:e})}function ma(s,t,e){return new Gn({name:s,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:En,blending:ir,depthTest:!1,depthWrite:!1})}function Km(s){return ma(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $m(s){return ma(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v1=256,Zm=256,M1=512,Ld=class{constructor(t){this._cubeMapGenerator=new oh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Uo(6/r),16),v1),l=Math.min(2*a,Zm),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lh(a,!1,!1),n.texture.minFilter=Ce);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=w1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===hs||t.mapping===Cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Uo(i),Zm),M1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function w1(){return ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Hi={basic:{uniforms:Nn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Nn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Nn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Nn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Nn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new xt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Nn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Nn([Lt.points,Lt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Nn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Nn([Lt.common,Lt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Nn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Nn([Lt.sprite,Lt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Nn([Lt.common,Lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Nn([Lt.lights,Lt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Hi.physical={uniforms:Nn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var rh={r:0,b:0,g:0},S1=new Ft,x0=new se;x0.set(-1,0,0,0,1,0,0,0,1);function b1(s,t,e,n,i,r){let a=new xt(0),l=i===!0?0:1,o,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let _=w.mapping;(_===hs||_===Cs||_===rr||_===Ao)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=t.get(w)}return w}function m(b){let w=b.background,_=f.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(b,_));let S=b.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==S){let T=w.image;if(!(T&&(w.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new Ld(s)),_.renderTarget=p.fromTexture(w,S,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(b){let w=!1,_=x(b);_===null?y(a,l):_&&_.isColor&&(y(_,1),w=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(b,w){let _=x(w);_&&_.isCubeTexture?(c===void 0&&(c=new zt(new ke(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:lr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(x0),c.material.toneMapped=ge.getTransfer(_.colorSpace)!==Pe,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new zt(new ti(2,2),new Gn({name:"BackgroundMaterial",uniforms:lr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=ge.getTransfer(_.colorSpace)!==Pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(o.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),o.layers.enableAll(),b.unshift(o,o.geometry,o.material,0,0,null))}function y(b,w){b.getRGB(rh,Ad(s)),e.buffers.color.setClear(rh.r,rh.g,rh.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),l=w,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,y(a,l)},render:g,addToRenderList:M,dispose:v}}function E1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function l(C,N,E,R,z){let k=!1,L=u(C,R,E,N);r!==L&&(r=L,c(r.object)),k=f(C,R,E,z),k&&p(C,R,E,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(C,N,E,R),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,N,E,R){let z=R.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let L=C.isInstancedMesh===!0?C.id:0,F=k[L];F===void 0&&(F={},k[L]=F);let O=F[E.id];O===void 0&&(O={},F[E.id]=O);let G=O[z];return G===void 0&&(G=d(o()),O[z]=G),G}function d(C){let N=[],E=[],R=[];for(let z=0;z<e;z++)N[z]=0,E[z]=0,R[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:E,attributeDivisors:R,object:C,attributes:{},index:null}}function f(C,N,E,R){let z=r.attributes,k=N.attributes,L=0,F=E.getAttributes();for(let O in F)if(F[O].location>=0){let q=z[O],X=k[O];if(X===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),q===void 0||q.attribute!==X||X&&q.data!==X.data)return!0;L++}return r.attributesNum!==L||r.index!==R}function p(C,N,E,R){let z={},k=N.attributes,L=0,F=E.getAttributes();for(let O in F)if(F[O].location>=0){let q=k[O];q===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));let X={};X.attribute=q,q&&q.data&&(X.data=q.data),z[O]=X,L++}r.attributes=z,r.attributesNum=L,r.index=R}function x(){let C=r.newAttributes;for(let N=0,E=C.length;N<E;N++)C[N]=0}function m(C){g(C,0)}function g(C,N){let E=r.newAttributes,R=r.enabledAttributes,z=r.attributeDivisors;E[C]=1,R[C]===0&&(s.enableVertexAttribArray(C),R[C]=1),z[C]!==N&&(s.vertexAttribDivisor(C,N),z[C]=N)}function M(){let C=r.newAttributes,N=r.enabledAttributes;for(let E=0,R=N.length;E<R;E++)N[E]!==C[E]&&(s.disableVertexAttribArray(E),N[E]=0)}function y(C,N,E,R,z,k,L){L===!0?s.vertexAttribIPointer(C,N,E,z,k):s.vertexAttribPointer(C,N,E,R,z,k)}function v(C,N,E,R){x();let z=R.attributes,k=E.getAttributes(),L=N.defaultAttributeValues;for(let F in k){let O=k[F];if(O.location>=0){let G=z[F];if(G===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),G!==void 0){let q=G.normalized,X=G.itemSize,Q=t.get(G);if(Q===void 0)continue;let H=Q.buffer,j=Q.type,nt=Q.bytesPerElement,tt=j===s.INT||j===s.UNSIGNED_INT||G.gpuType===wc;if(G.isInterleavedBufferAttribute){let Z=G.data,rt=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,yt=G.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let _t=0;_t<O.locationSize;_t++)g(O.location+_t,Z.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _t=0;_t<O.locationSize;_t++)m(O.location+_t);s.bindBuffer(s.ARRAY_BUFFER,H);for(let _t=0;_t<O.locationSize;_t++)y(O.location+_t,X/O.locationSize,j,q,rt*nt,(yt+X/O.locationSize*_t)*nt,tt)}else{if(G.isInstancedBufferAttribute){for(let Z=0;Z<O.locationSize;Z++)g(O.location+Z,G.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Z=0;Z<O.locationSize;Z++)m(O.location+Z);s.bindBuffer(s.ARRAY_BUFFER,H);for(let Z=0;Z<O.locationSize;Z++)y(O.location+Z,X/O.locationSize,j,q,X*nt,X/O.locationSize*Z*nt,tt)}}else if(L!==void 0){let q=L[F];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(O.location,q);break;case 3:s.vertexAttrib3fv(O.location,q);break;case 4:s.vertexAttrib4fv(O.location,q);break;default:s.vertexAttrib1fv(O.location,q)}}}}M()}function b(){T();for(let C in n){let N=n[C];for(let E in N){let R=N[E];for(let z in R){let k=R[z];for(let L in k)h(k[L].object),delete k[L];delete R[z]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let E in N){let R=N[E];for(let z in R){let k=R[z];for(let L in k)h(k[L].object),delete k[L];delete R[z]}}delete n[C.id]}function _(C){for(let N in n){let E=n[N];for(let R in E){let z=E[R];if(z[C.id]===void 0)continue;let k=z[C.id];for(let L in k)h(k[L].object),delete k[L];delete z[C.id]}}}function S(C){for(let N in n){let E=n[N],R=C.isInstancedMesh===!0?C.id:0,z=E[R];if(z!==void 0){for(let k in z){let L=z[k];for(let F in L)h(L[F].object),delete L[F];delete z[k]}delete E[R],Object.keys(E).length===0&&delete n[N]}}}function T(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:T,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function T1(s,t,e){let n;function i(o){n=o}function r(o,c){s.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(s.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function A1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==hi&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let S=_===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Wn&&_!==mn&&!S&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,maxSamples:b,samples:w}}function R1(s){let t=this,e=null,n=0,i=!1,r=!1,a=new vi,l=new se,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,y=M*4,v=g.clippingState||null;o.value=v,v=h(p,d,y,f);for(let b=0;b!==y;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=o.value,p!==!0||m===null){let g=f+x*4,M=d.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,v=f;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(M,l),a.normal.toArray(m,v),m[v+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Jm=256,C1=3,z1=20,_0=256,y0=16,I1=3,P1=new U,L1=new xt,pa=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:l=P1}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,p=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(L1));let m=new ra(n,i,h);return m.position.copy(l),m.update(o,t),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jm,Uo(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Cs?this._setSize(t.image.length===0?Jm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lh(t,!1,!1),n=Math.log2(t)-C1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k1(),this._integrationMaterial=N1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/y0);for(let a=0;a<=n;a++){let l=s.lodToRoughness(a,n);if(a>n-I1)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(_0*Math.pow(l,4)))+.5:0;i.roughness.value=l,i.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=D1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function k1(){return ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_0}u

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
	`)}function N1(){return ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y0}},`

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
	`)}function D1(){return ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z1}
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
	`)}function U1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===rr||f===Ao)if(t.has(d)){let p=t.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Bo(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),l(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===rr||f===Ao,x=f===hs||f===Cs;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new pa(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||x&&M&&o(M)?(n===null&&(n=new pa(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function l(d,f){return f===rr?d.mapping=hs:f===Ao&&(d.mapping=Cs),d}function o(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function F1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ci("WebGLRenderer: "+n+" extension not supported."),i}}}function O1(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",l),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,y=m.count>=65535?Yr:jr,v=new y(Math.ceil(M/3)*6,1),b=v.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,T=0;S<M;S+=3){let A=_[S+0],C=_[S+1],N=_[S+2];b[T++]=A,b[T++]=C,b[T++]=C,b[T++]=N,b[T++]=N,b[T++]=A}}else{g=m.version;for(let _=0,S=0;_<M;_+=3){let T=_+0,A=_+1,C=_+2;b[S++]=T,b[S++]=A,b[S++]=A,b[S++]=C,b[S++]=C,b[S++]=T}}v.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,v)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function B1(s,t,e){let n;function i(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function H1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=l*(r/3);break;case s.LINES:e.lines+=l*(r/2);break;case s.LINE_STRIP:e.lines+=l*(r-1);break;case s.LINE_LOOP:e.lines+=l*r;break;case s.POINTS:e.points+=l*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function G1(s,t,e){let n=new WeakMap,i=new le;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let T=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=l.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*u),_=new $a(w,v,b,u);_.type=mn,_.needsUpdate=!0;let S=y*4;for(let A=0;A<u;A++){let C=m[A],N=g[A],E=M[A],R=v*b*4*A;for(let z=0;z<C.count;z++){let k=z*S;f===!0&&(i.fromBufferAttribute(C,z),w[R+k+0]=i.x,w[R+k+1]=i.y,w[R+k+2]=i.z,w[R+k+3]=0),p===!0&&(i.fromBufferAttribute(N,z),w[R+k+4]=i.x,w[R+k+5]=i.y,w[R+k+6]=i.z,w[R+k+7]=0),x===!0&&(i.fromBufferAttribute(E,z),w[R+k+8]=i.x,w[R+k+9]=i.y,w[R+k+10]=i.z,w[R+k+11]=E.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new ft(v,b)},n.set(l,d),l.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",c)}o.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function V1(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var W1={[sd]:"LINEAR_TONE_MAPPING",[rd]:"REINHARD_TONE_MAPPING",[ad]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[ld]:"AGX_TONE_MAPPING",[cd]:"NEUTRAL_TONE_MAPPING",[od]:"CUSTOM_TONE_MAPPING"};function q1(s,t,e,n,i,r){let a=new pn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Kt;h.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let u=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new zt(h,u),f=new Si(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,y=[],v=!1,b=performance.now();this.setSize=function(w,_){a.setSize(w,_),l!==null&&l.setSize(w,_),o!==null&&o.setSize(w,_);for(let S=0;S<y.length;S++){let T=y[S];T.setSize&&T.setSize(w,_)}},this.setEffects=function(w){y=w,v=y.length>0&&y[0].isRenderPass===!0;let _=a.width,S=a.height;y.length>0&&l===null&&(l=new pn(_,S,{type:tn,depthBuffer:!1,stencilBuffer:!1}),o=new pn(_,S,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&y.some(A=>A.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new is(_,S),r===!0&&(c.format=Oi,c.type=ar)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let A=0;A<y.length;A++){let C=y[A];C.setSize&&C.setSize(_,S),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===Fi&&y.length===0)return!1;if(M=_,_!==null){let S=_.width,T=_.height;(a.width!==S||a.height!==T)&&this.setSize(S,T)}return v===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Fi,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=g,m=!0;let _=performance.now(),S=(_-b)/1e3;b=_;let T=a,A=l;for(let C=0;C<y.length;C++){let N=y[C];N.enabled!==!1&&(N.render(w,A,T,S),N.needsSwap!==!1&&(T=A,A=A===l?o:l))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},ge.getTransfer(p)===Pe&&(u.defines.SRGB_TRANSFER="");let C=W1[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,w.setRenderTarget(M),w.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var v0=new fn,M0=new is(1,1),w0=new ro(1),S0=new $a,b0=new tc,E0=new so,Qm=[],t0=[],e0=new Float32Array(16),n0=new Float32Array(9),i0=new Float32Array(4);function ga(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Qm[i];if(r===void 0&&(r=new Float32Array(i),Qm[i]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,s[a].toArray(r,l)}return r}function gn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function xn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function hh(s,t){let e=t0[t];e===void 0&&(e=new Int32Array(t),t0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function X1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function j1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2fv(this.addr,t),xn(e,t)}}function Y1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;s.uniform3fv(this.addr,t),xn(e,t)}}function K1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4fv(this.addr,t),xn(e,t)}}function $1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;i0.set(n),s.uniformMatrix2fv(this.addr,!1,i0),xn(e,n)}}function Z1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;n0.set(n),s.uniformMatrix3fv(this.addr,!1,n0),xn(e,n)}}function J1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;e0.set(n),s.uniformMatrix4fv(this.addr,!1,e0),xn(e,n)}}function Q1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function tM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2iv(this.addr,t),xn(e,t)}}function eM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;s.uniform3iv(this.addr,t),xn(e,t)}}function nM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4iv(this.addr,t),xn(e,t)}}function iM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function sM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;s.uniform2uiv(this.addr,t),xn(e,t)}}function rM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;s.uniform3uiv(this.addr,t),xn(e,t)}}function aM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;s.uniform4uiv(this.addr,t),xn(e,t)}}function uh(s){return s.version===0&&(s.compareFunction=vd,s.needsUpdate=!0),s}function oM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=uh(M0):r=v0,e.setTexture2D(t||r,i)}function lM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||b0,i)}function cM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=uh(w0):r=E0,e.setTextureCube(t||r,i)}function hM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||S0,i)}function uM(s){switch(s){case 5126:return X1;case 35664:return j1;case 35665:return Y1;case 35666:return K1;case 35674:return $1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return Q1;case 35667:case 35671:return tM;case 35668:case 35672:return eM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}function dM(s,t){s.uniform1fv(this.addr,t)}function fM(s,t){let e=ga(t,this.size,2);s.uniform2fv(this.addr,e)}function pM(s,t){let e=ga(t,this.size,3);s.uniform3fv(this.addr,e)}function mM(s,t){let e=ga(t,this.size,4);s.uniform4fv(this.addr,e)}function gM(s,t){let e=ga(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xM(s,t){let e=ga(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function _M(s,t){let e=ga(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function yM(s,t){s.uniform1iv(this.addr,t)}function vM(s,t){s.uniform2iv(this.addr,t)}function MM(s,t){s.uniform3iv(this.addr,t)}function wM(s,t){s.uniform4iv(this.addr,t)}function SM(s,t){s.uniform1uiv(this.addr,t)}function bM(s,t){s.uniform2uiv(this.addr,t)}function EM(s,t){s.uniform3uiv(this.addr,t)}function TM(s,t){s.uniform4uiv(this.addr,t)}function AM(s,t,e){let n=this.cache,i=t.length,r=hh(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=uh(M0):a=v0;for(let l=0;l!==i;++l)e.setTexture2D(t[l]||a,r[l])}function RM(s,t,e){let n=this.cache,i=t.length,r=hh(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||b0,r[a])}function CM(s,t,e){let n=this.cache,i=t.length,r=hh(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=uh(w0):a=E0;for(let l=0;l!==i;++l)e.setTextureCube(t[l]||a,r[l])}function zM(s,t,e){let n=this.cache,i=t.length,r=hh(e,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||S0,r[a])}function IM(s){switch(s){case 5126:return dM;case 35664:return fM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return xM;case 35676:return _M;case 5124:case 35670:return yM;case 35667:case 35671:return vM;case 35668:case 35672:return MM;case 35669:case 35673:return wM;case 5125:return SM;case 36294:return bM;case 36295:return EM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return zM}}var kd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=uM(e.type)}},Nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=IM(e.type)}},Dd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let l=i[r];l.setValue(t,e[l.id],n)}}},Id=/(\w+)(\])?(\[|\.)?/g;function s0(s,t){s.seq.push(t),s.map[t.id]=t}function PM(s,t,e){let n=s.name,i=n.length;for(Id.lastIndex=0;;){let r=Id.exec(n),a=Id.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===i){s0(e,c===void 0?new kd(l,s,t):new Nd(l,s,t));break}else{let u=e.map[l];u===void 0&&(u=new Dd(l),s0(e,u)),e=u}}}var fa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);PM(l,o,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function r0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var LM=37297,kM=0;function NM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var a0=new se;function DM(s){ge._getMatrix(a0,ge.workingColorSpace,s);let t=`mat3( ${a0.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case Ya:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function o0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+NM(s.getShaderSource(t),l)}else return r}function UM(s,t){let e=DM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var FM={[sd]:"Linear",[rd]:"Reinhard",[ad]:"Cineon",[To]:"ACESFilmic",[ld]:"AgX",[cd]:"Neutral",[od]:"Custom"};function OM(s,t){let e=FM[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ah=new U;function BM(){ge.getLuminanceCoefficients(ah);let s=ah.x.toFixed(4),t=ah.y.toFixed(4),e=ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function GM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function VM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,l=1;r.type===s.FLOAT_MAT2&&(l=2),r.type===s.FLOAT_MAT3&&(l=3),r.type===s.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:l}}return e}function Oo(s){return s!==""}function l0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function c0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var WM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(s){return s.replace(WM,qM)}function qM(s,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ud(e)}var XM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h0(s){return s.replace(XM,jM)}function jM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function u0(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var YM={[nr]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function KM(s){return YM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $M={[Cs]:"ENVMAP_MODE_REFRACTION"};function ZM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":$M[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var JM={[vc]:"ENVMAP_BLENDING_MULTIPLY",[bm]:"ENVMAP_BLENDING_MIX",[Em]:"ENVMAP_BLENDING_ADD"};function QM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":JM[s.combine]||"ENVMAP_BLENDING_NONE"}function tw(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=KM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ZM(e),u=QM(e),d=HM(e),f=GM(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),m.length>0&&(m+=`
`)):(x=[u0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),m=[u0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?ce.tonemapping_pars_fragment:"",e.toneMapping!==Fi?OM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,UM("linearToOutputTexel",e.outputColorSpace),BM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),a=Ud(a),a=l0(a,e),a=c0(a,e),l=Ud(l),l=l0(l,e),l=c0(l,e),a=h0(a),l=h0(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+a,y=g+m+l,v=r0(i,i.VERTEX_SHADER,M),b=r0(i,i.FRAGMENT_SHADER,y);i.attachShader(p,v),i.attachShader(p,b),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(A){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(v)||"",E=i.getShaderInfoLog(b)||"",R=C.trim(),z=N.trim(),k=E.trim(),L=!0,F=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,b);else{let O=o0(i,v,"vertex"),G=o0(i,b,"fragment");$t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+O+`
`+G)}else R!==""?Xt("WebGLProgram: Program Info Log:",R):(z===""||k==="")&&(F=!1);F&&(A.diagnostics={runnable:L,programLog:R,vertexShader:{log:z,prefix:x},fragmentShader:{log:k,prefix:m}})}i.deleteShader(v),i.deleteShader(b),_=new fa(i,p),S=VM(i,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(p,LM)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var ew=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Od(t),e.set(t,n)),n}},Od=class{constructor(t){this.id=ew++,this.code=t,this.usedTimes=0}};function nw(s){return s===zs||s===Lo||s===ko}function iw(s,t,e,n,i,r){let a=new Za,l=new Fd,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return o.add(_),_===0?"uv":`uv${_}`}function p(_,S,T,A,C,N){let E=A.fog,R=C.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,L=t.get(_.envMap||z,k),F=d[_.type],O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let G=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,q=G!==void 0?G.length:0,X=0;R.morphAttributes.position!==void 0&&(X=1),R.morphAttributes.normal!==void 0&&(X=2),R.morphAttributes.color!==void 0&&(X=3);let Q,H,j,nt;if(F){let Pt=Hi[F];Q=Pt.vertexShader,H=Pt.fragmentShader}else{Q=_.vertexShader,H=_.fragmentShader;let Pt=l.getVertexShaderStage(_),fe=l.getFragmentShaderStage(_);l.update(_,Pt,fe),j=Pt.id,nt=fe.id}let tt=s.getRenderTarget(),Z=s.state.buffers.depth.getReversed(),rt=C.isInstancedMesh===!0,yt=C.isBatchedMesh===!0,_t=!!_.map,wt=!!_.matcap,Vt=!!L,Y=Vt&&L.isPMREMTexture===!0,it=!!_.aoMap,ut=!!_.lightMap,ht=!!_.bumpMap&&_.wireframe===!1,dt=!!_.normalMap,Nt=!!_.displacementMap,vt=!!_.emissiveMap,Dt=!!_.metalnessMap,Yt=!!_.roughnessMap,ae=_.anisotropy>0,W=_.clearcoat>0,sn=_.diffuseRoughness>0,_e=_.dispersion>0,Ue=_.retroreflectivity>0,St=_.iridescence>0,Ze=_.sheen>0,Zt=_.transmission>0,ee=ae&&!!_.anisotropyMap,D=W&&!!_.clearcoatMap,I=W&&!!_.clearcoatNormalMap,K=W&&!!_.clearcoatRoughnessMap,pt=sn&&!!_.diffuseRoughnessMap,ct=St&&!!_.iridescenceMap,bt=St&&!!_.iridescenceThicknessMap,Tt=Ze&&!!_.sheenColorMap,at=Ze&&!!_.sheenRoughnessMap,ot=!!_.specularMap,Et=!!_.specularColorMap,Ot=!!_.specularIntensityMap,B=Zt&&!!_.transmissionMap,st=Zt&&!!_.thicknessMap,mt=!!_.gradientMap,Mt=!!_.alphaMap,Ct=_.alphaTest>0,It=!!_.alphaHash,Qt=!!_.extensions,gt=Fi;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(gt=s.toneMapping);let he=Y?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,qt={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:Q,fragmentShader:H,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:yt,batchingColor:yt&&C._colorsTexture!==null,instancing:rt,instancingColor:rt&&C.instanceColor!==null,instancingMorph:rt&&C.morphTexture!==null,outputColorSpace:tt===null?s.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:_t,matcap:wt,envMap:Vt,envMapMode:Vt&&L.mapping,envMapPMREM:Y,envMapMaxLod:Y?he.length-1:null,envMapSize:Y?he[0].width:null,aoMap:it,lightMap:ut,bumpMap:ht,normalMap:dt,displacementMap:Nt,emissiveMap:vt,normalMapObjectSpace:dt&&_.normalMapType===Cm,normalMapTangentSpace:dt&&_.normalMapType===Do,packedNormalMap:dt&&_.normalMapType===Do&&nw(_.normalMap.format),metalnessMap:Dt,roughnessMap:Yt,anisotropy:ae,anisotropyMap:ee,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:I,clearcoatRoughnessMap:K,diffuseRoughness:sn,diffuseRoughnessMap:pt,dispersion:_e,retroreflection:Ue,iridescence:St,iridescenceMap:ct,iridescenceThicknessMap:bt,sheen:Ze,sheenColorMap:Tt,sheenRoughnessMap:at,specularMap:ot,specularColorMap:Et,specularIntensityMap:Ot,transmission:Zt,transmissionMap:B,thicknessMap:st,gradientMap:mt,opaque:_.transparent===!1&&_.blending===oa&&_.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Ct,alphaHash:It,combine:_.combine,mapUv:_t&&f(_.map.channel),aoMapUv:it&&f(_.aoMap.channel),lightMapUv:ut&&f(_.lightMap.channel),bumpMapUv:ht&&f(_.bumpMap.channel),normalMapUv:dt&&f(_.normalMap.channel),displacementMapUv:Nt&&f(_.displacementMap.channel),emissiveMapUv:vt&&f(_.emissiveMap.channel),metalnessMapUv:Dt&&f(_.metalnessMap.channel),roughnessMapUv:Yt&&f(_.roughnessMap.channel),anisotropyMapUv:ee&&f(_.anisotropyMap.channel),clearcoatMapUv:D&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:I&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(_.sheenRoughnessMap.channel),specularMapUv:ot&&f(_.specularMap.channel),specularColorMapUv:Et&&f(_.specularColorMap.channel),specularIntensityMapUv:Ot&&f(_.specularIntensityMap.channel),transmissionMapUv:B&&f(_.transmissionMap.channel),thicknessMapUv:st&&f(_.thicknessMap.channel),alphaMapUv:Mt&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(dt||ae),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!R.attributes.uv&&(_t||Mt),fog:!!E,useFog:_.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:X,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:_t&&_.map.isVideoTexture===!0&&ge.getTransfer(_.map.colorSpace)===Pe,decodeVideoTextureEmissive:vt&&_.emissiveMap.isVideoTexture===!0&&ge.getTransfer(_.emissiveMap.colorSpace)===Pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===de,flipSided:_.side===En,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=o.has(1),qt.vertexUv2s=o.has(2),qt.vertexUv3s=o.has(3),o.clear(),qt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)S.push(T),S.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let S=d[_.type],T;if(S){let A=Hi[S];T=Xm.clone(A.uniforms)}else T=_.uniforms;return T}function y(_,S){let T=h.get(S);return T!==void 0?++T.usedTimes:(T=new tw(s,S,_,i),c.push(T),h.set(S,T)),T}function v(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){l.remove(_)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:y,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:w}}function sw(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let l=s.get(a);return l===void 0&&(l={},s.set(a,l)),l}function n(a){s.delete(a)}function i(a,l,o){s.get(a)[l]=o}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function rw(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function d0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function f0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,p,x,m,g){let M=s[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=a(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=g),t++,M}function o(d,f,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let y=l(d,f,p,x,m,g);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):e.push(y)}function c(d,f,p,x,m,g){let M=l(d,f,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||rw),n.length>1&&n.sort(f||d0),i.length>1&&i.sort(f||d0)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:h}}function aw(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new f0,s.set(n,[a])):i>=r.length?(a=new f0,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ow(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new xt};break;case"SpotLight":e={position:new U,direction:new U,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function lw(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var cw=0;function hw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function uw(s){let t=new ow,e=lw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,r=new Ft,a=new Ft;function l(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,M=0,y=0,v=0,b=0,w=0,_=0,S=0,T=0;c.sort(hw);for(let C=0,N=c.length;C<N;C++){let E=c[C],R=E.color,z=E.intensity,k=E.distance,L=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===zs?L=E.shadow.map.texture:L=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=R.r*z,u+=R.g*z,d+=R.b*z;else if(E.isSunLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,G=e.get(E);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=L;let q=O.getViewportCount();for(let X=0;X<q;X++)n.sunShadowMatrix[x+X]=O.getMatrix(X),n.sunShadowCascade[x+X]=O._cascadeData[X];x+=q,p++}n.sun[f]=F,f++}else if(E.isDirectionalLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,G=e.get(E);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=E.shadow.matrix,b++}n.directional[m]=F,m++}else if(E.isSpotLight){let F=t.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(R).multiplyScalar(z),F.distance=k,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,n.spot[M]=F;let O=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,O.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[M]=O.matrix,E.castShadow){let G=e.get(E);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,n.spotShadow[M]=G,n.spotShadowMap[M]=L,_++}M++}else if(E.isRectAreaLight){let F=t.get(E);F.color.copy(R).multiplyScalar(z),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),n.rectArea[y]=F,y++}else if(E.isPointLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){let O=E.shadow,G=e.get(E);G.shadowIntensity=O.intensity,G.shadowBias=O.bias,G.shadowNormalBias=O.normalBias,G.shadowRadius=O.radius,G.shadowMapSize=O.mapSize,G.shadowCameraNear=O.camera.near,G.shadowCameraFar=O.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=E.shadow.matrix,w++}n.point[g]=F,g++}else if(E.isHemisphereLight){let F=t.get(E);F.skyColor.copy(E.color).multiplyScalar(z),F.groundColor.copy(E.groundColor).multiplyScalar(z),n.hemi[v]=F,v++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==M||A.rectAreaLength!==y||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==b||A.numPointShadows!==w||A.numSpotShadows!==_||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=y,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=M,A.rectAreaLength=y,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=b,A.numPointShadows=w,A.numSpotShadows=_,A.numSpotMaps=S,n.version=cw++)}function o(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let v=c[M];if(v.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),d++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:n}}function p0(s){let t=new uw(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function l(u){n.push(u)}function o(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function dw(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),l;return a===void 0?(l=new p0(s),t.set(i,[l])):r>=a.length?(l=new p0(s),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var fw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pw=`uniform sampler2D shadow_pass;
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
}`,mw=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],gw=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],m0=new Ft,Fo=new U,Pd=new U;function xw(s,t,e){let n=new Es,i=new ft,r=new ft,a=new le,l=new ia,o=new uc,c={},h=e.maxTextureSize,u={[Ui]:En,[En]:Ui,[de]:de},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:fw,fragmentShader:pw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Kt;p.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let g=this.type;this.render=function(w,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===rm&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let T=s.getRenderTarget(),A=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ir),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let E=g!==this.type;E&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(z=>z.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,z=w.length;R<z;R++){let k=w[R],L=k.shadow;if(L===void 0){Xt("WebGLShadowMap:",k,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let F=L.getFrameExtents();i.multiply(F),r.copy(L.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/F.x),i.x=r.x*F.x,L.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/F.y),i.y=r.y*F.y,L.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(L.camera._reversedDepth=O,L.map===null||E===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===aa){if(k.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new pn(i.x,i.y,{format:zs,type:tn,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),L.map.texture.name=k.name+".shadowMap",L.map.depthTexture=new is(i.x,i.y,mn),L.map.depthTexture.name=k.name+".shadowMapDepth",L.map.depthTexture.format=Li,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=He,L.map.depthTexture.magFilter=He}else k.isPointLight?(L.map=new Bo(i.x),L.map.depthTexture=new ro(i.x,bi)):(L.map=new pn(i.x,i.y),L.map.depthTexture=new is(i.x,i.y,bi)),L.map.depthTexture.name=k.name+".shadowMap",L.map.depthTexture.format=Li,this.type===nr?(L.map.depthTexture.compareFunction=O?yd:_d,L.map.depthTexture.minFilter=Ce,L.map.depthTexture.magFilter=Ce):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=He,L.map.depthTexture.magFilter=He);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==i.x||L.map.height!==i.y)&&L.map.setSize(i.x,i.y);let G=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();k.isPointLight!==!0&&L.updateMatrices(k,S);let q=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:S.layers;for(let X=0;X<G;X++){let Q=L.getCamera(X);if(k.isPointLight){let H=L.camera,j=L.matrix,nt=k.distance||H.far;nt!==H.far&&(H.far=nt,H.updateProjectionMatrix()),Fo.setFromMatrixPosition(k.matrixWorld),H.position.copy(Fo),Pd.copy(H.position),Pd.add(mw[X]),H.up.copy(gw[X]),H.lookAt(Pd),H.updateMatrixWorld(),j.makeTranslation(-Fo.x,-Fo.y,-Fo.z),m0.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),L._frustum.setFromProjectionMatrix(m0,H.coordinateSystem,H.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)s.setRenderTarget(L.map,X),s.clear();else{X===0&&(s.setRenderTarget(L.map),s.clear());let H=L.getViewport(X);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),N.viewport(a)}n=L.getFrustum(X),v(_,S,Q,k,q,this.type)}L.isPointLightShadow!==!0&&this.type===aa&&M(L,S),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(T,A,C)};function M(w,_){let S=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new pn(i.x,i.y,{format:zs,type:tn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,S,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,S,f,x,null)}function y(w,_,S,T){let A=null,C=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=S.isPointLight===!0?o:l,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=A.uuid,E=_.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let z=R[E];z===void 0&&(z=A.clone(),R[E]=z,_.addEventListener("dispose",b)),A=z}if(A.visible=_.visible,A.wireframe=_.wireframe,T===aa?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=S}return A}function v(w,_,S,T,A,C){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===aa)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let R=t.update(w),z=w.material;if(Array.isArray(z)){let k=R.groups;for(let L=0,F=k.length;L<F;L++){let O=k[L],G=z[O.materialIndex];if(G&&G.visible){let q=y(w,G,T,C);w.onBeforeShadow(s,w,_,S,R,q,O),s.renderBufferDirect(S,null,R,q,w,O),w.onAfterShadow(s,w,_,S,R,q,O)}}}else if(z.visible){let k=y(w,z,T,C);w.onBeforeShadow(s,w,_,S,R,k,null),s.renderBufferDirect(S,null,R,k,w,null),w.onAfterShadow(s,w,_,S,R,k,null)}}let E=w.children;for(let R=0,z=E.length;R<z;R++)v(E[R],_,S,T,A,C)}function b(w){w.target.removeEventListener("dispose",b);for(let S in c){let T=c[S],A=w.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function _w(s,t){function e(){let B=!1,st=new le,mt=null,Mt=new le(0,0,0,0);return{setMask:function(Ct){mt!==Ct&&!B&&(s.colorMask(Ct,Ct,Ct,Ct),mt=Ct)},setLocked:function(Ct){B=Ct},setClear:function(Ct,It,Qt,gt,he){he===!0&&(Ct*=gt,It*=gt,Qt*=gt),st.set(Ct,It,Qt,gt),Mt.equals(st)===!1&&(s.clearColor(Ct,It,Qt,gt),Mt.copy(st))},reset:function(){B=!1,mt=null,Mt.set(-1,0,0,0)}}}function n(){let B=!1,st=!1,mt=null,Mt=null,Ct=null;return{setReversed:function(It){if(st!==It){let Qt=t.get("EXT_clip_control");It?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),st=It;let gt=Ct;Ct=null,this.setClear(gt)}},getReversed:function(){return st},setTest:function(It){It?Z(s.DEPTH_TEST):rt(s.DEPTH_TEST)},setMask:function(It){mt!==It&&!B&&(s.depthMask(It),mt=It)},setFunc:function(It){if(st&&(It=Om[It]),Mt!==It){switch(It){case ql:s.depthFunc(s.NEVER);break;case Xl:s.depthFunc(s.ALWAYS);break;case jl:s.depthFunc(s.LESS);break;case Or:s.depthFunc(s.LEQUAL);break;case Yl:s.depthFunc(s.EQUAL);break;case Kl:s.depthFunc(s.GEQUAL);break;case $l:s.depthFunc(s.GREATER);break;case Zl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Mt=It}},setLocked:function(It){B=It},setClear:function(It){Ct!==It&&(Ct=It,st&&(It=1-It),s.clearDepth(It))},reset:function(){B=!1,mt=null,Mt=null,Ct=null,st=!1}}}function i(){let B=!1,st=null,mt=null,Mt=null,Ct=null,It=null,Qt=null,gt=null,he=null;return{setTest:function(qt){B||(qt?Z(s.STENCIL_TEST):rt(s.STENCIL_TEST))},setMask:function(qt){st!==qt&&!B&&(s.stencilMask(qt),st=qt)},setFunc:function(qt,Pt,fe){(mt!==qt||Mt!==Pt||Ct!==fe)&&(s.stencilFunc(qt,Pt,fe),mt=qt,Mt=Pt,Ct=fe)},setOp:function(qt,Pt,fe){(It!==qt||Qt!==Pt||gt!==fe)&&(s.stencilOp(qt,Pt,fe),It=qt,Qt=Pt,gt=fe)},setLocked:function(qt){B=qt},setClear:function(qt){he!==qt&&(s.clearStencil(qt),he=qt)},reset:function(){B=!1,st=null,mt=null,Mt=null,Ct=null,It=null,Qt=null,gt=null,he=null}}}let r=new e,a=new n,l=new i,o={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,y=null,v=null,b=null,w=null,_=null,S=new xt(0,0,0),T=0,A=!1,C=null,N=null,E=null,R=null,z=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,F=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=F>=2);let G=null,q={},X=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),H=new le().fromArray(X),j=new le().fromArray(Q);function nt(B,st,mt,Mt){let Ct=new Uint8Array(4),It=s.createTexture();s.bindTexture(B,It),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<mt;Qt++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,Mt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(st+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return It}let tt={};tt[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),tt[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),tt[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Z(s.DEPTH_TEST),a.setFunc(Or),dt(!1),Nt(Ju),Z(s.CULL_FACE),ut(ir);function Z(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function rt(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function yt(B,st){return B===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===st&&d[s.READ_FRAMEBUFFER]===st?!1:(s.bindFramebuffer(s.FRAMEBUFFER,st),d[s.DRAW_FRAMEBUFFER]=st,d[s.READ_FRAMEBUFFER]=st,!0):d[B]===st?!1:(s.bindFramebuffer(B,st),d[B]=st,!0)}function _t(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),d[B]||null}function wt(B,st){let mt=p,Mt=!1;if(B){mt=f.get(st),mt===void 0&&(mt=[],f.set(st,mt));let Ct=B.textures;if(mt.length!==Ct.length||mt[0]!==s.COLOR_ATTACHMENT0){for(let It=0,Qt=Ct.length;It<Qt;It++)mt[It]=s.COLOR_ATTACHMENT0+It;mt.length=Ct.length,Mt=!0}}else mt[0]!==s.BACK&&(mt[0]=s.BACK,Mt=!0);Mt&&s.drawBuffers(mt)}function Vt(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let Y={[sr]:s.FUNC_ADD,[om]:s.FUNC_SUBTRACT,[lm]:s.FUNC_REVERSE_SUBTRACT};Y[cm]=s.MIN,Y[hm]=s.MAX;let it={[um]:s.ZERO,[dm]:s.ONE,[fm]:s.SRC_COLOR,[nd]:s.SRC_ALPHA,[ym]:s.SRC_ALPHA_SATURATE,[xm]:s.DST_COLOR,[mm]:s.DST_ALPHA,[pm]:s.ONE_MINUS_SRC_COLOR,[id]:s.ONE_MINUS_SRC_ALPHA,[_m]:s.ONE_MINUS_DST_COLOR,[gm]:s.ONE_MINUS_DST_ALPHA,[vm]:s.CONSTANT_COLOR,[Mm]:s.ONE_MINUS_CONSTANT_COLOR,[wm]:s.CONSTANT_ALPHA,[Sm]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(B,st,mt,Mt,Ct,It,Qt,gt,he,qt){if(B===ir){m===!0&&(rt(s.BLEND),m=!1);return}if(m===!1&&(Z(s.BLEND),m=!0),B!==am){if(B!==g||qt!==A){if((M!==sr||b!==sr)&&(s.blendEquation(s.FUNC_ADD),M=sr,b=sr),qt)switch(B){case oa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qu:s.blendFunc(s.ONE,s.ONE);break;case td:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ed:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:$t("WebGLState: Invalid blending: ",B);break}else switch(B){case oa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case td:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ed:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",B);break}y=null,v=null,w=null,_=null,S.set(0,0,0),T=0,g=B,A=qt}return}Ct=Ct||st,It=It||mt,Qt=Qt||Mt,(st!==M||Ct!==b)&&(s.blendEquationSeparate(Y[st],Y[Ct]),M=st,b=Ct),(mt!==y||Mt!==v||It!==w||Qt!==_)&&(s.blendFuncSeparate(it[mt],it[Mt],it[It],it[Qt]),y=mt,v=Mt,w=It,_=Qt),(gt.equals(S)===!1||he!==T)&&(s.blendColor(gt.r,gt.g,gt.b,he),S.copy(gt),T=he),g=B,A=!1}function ht(B,st){B.side===de?rt(s.CULL_FACE):Z(s.CULL_FACE);let mt=B.side===En;st&&(mt=!mt),dt(mt),B.blending===oa&&B.transparent===!1?ut(ir):ut(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Mt=B.stencilWrite;l.setTest(Mt),Mt&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Dt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function dt(B){C!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),C=B)}function Nt(B){B!==im?(Z(s.CULL_FACE),B!==N&&(B===Ju?s.cullFace(s.BACK):B===sm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):rt(s.CULL_FACE),N=B}function vt(B){B!==E&&(L&&s.lineWidth(B),E=B)}function Dt(B,st,mt){B?(Z(s.POLYGON_OFFSET_FILL),(R!==st||z!==mt)&&(R=st,z=mt,a.getReversed()&&(st=-st,mt=-mt),s.polygonOffset(st,mt))):rt(s.POLYGON_OFFSET_FILL)}function Yt(B){B?Z(s.SCISSOR_TEST):rt(s.SCISSOR_TEST)}function ae(B){B===void 0&&(B=s.TEXTURE0+k-1),G!==B&&(s.activeTexture(B),G=B)}function W(B,st,mt){mt===void 0&&(G===null?mt=s.TEXTURE0+k-1:mt=G);let Mt=q[mt];Mt===void 0&&(Mt={type:void 0,texture:void 0},q[mt]=Mt),(Mt.type!==B||Mt.texture!==st)&&(G!==mt&&(s.activeTexture(mt),G=mt),s.bindTexture(B,st||tt[B]),Mt.type=B,Mt.texture=st)}function sn(){let B=q[G];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function _e(){try{s.compressedTexImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function Ue(){try{s.compressedTexImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function St(){try{s.texSubImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function Ze(){try{s.texSubImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function Zt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function ee(){try{s.compressedTexSubImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function D(){try{s.texStorage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function I(){try{s.texStorage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function K(){try{s.texImage2D(...arguments)}catch(B){$t("WebGLState:",B)}}function pt(){try{s.texImage3D(...arguments)}catch(B){$t("WebGLState:",B)}}function ct(B){return u[B]!==void 0?u[B]:s.getParameter(B)}function bt(B,st){u[B]!==st&&(s.pixelStorei(B,st),u[B]=st)}function Tt(B){H.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),H.copy(B))}function at(B){j.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),j.copy(B))}function ot(B,st){let mt=c.get(st);mt===void 0&&(mt=new WeakMap,c.set(st,mt));let Mt=mt.get(B);Mt===void 0&&(Mt=s.getUniformBlockIndex(st,B.name),s.uniformBlockBinding(st,Mt,Mt),mt.set(B,Mt))}function Et(B,st,mt){let Ct=c.get(st).get(B);o[Ct]!==mt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ct,mt),o[Ct]=mt)}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,q={},d={},o={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,y=null,v=null,b=null,w=null,_=null,S=new xt(0,0,0),T=0,A=!1,C=null,N=null,E=null,R=null,z=null,H.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Z,disable:rt,bindFramebuffer:yt,getBoundFramebuffer:_t,drawBuffers:wt,useProgram:Vt,setBlending:ut,setMaterial:ht,setFlipSided:dt,setCullFace:Nt,setLineWidth:vt,setPolygonOffset:Dt,setScissorTest:Yt,activeTexture:ae,bindTexture:W,unbindTexture:sn,compressedTexImage2D:_e,compressedTexImage3D:Ue,texImage2D:K,texImage3D:pt,pixelStorei:bt,getParameter:ct,updateUBOMapping:ot,uniformBlockBinding:Et,texStorage2D:D,texStorage3D:I,texSubImage2D:St,texSubImage3D:Ze,compressedTexSubImage2D:Zt,compressedTexSubImage3D:ee,scissor:Tt,viewport:at,reset:Ot}}function yw(s,t,e,n,i,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,I){return m?new OffscreenCanvas(D,I):Gr("canvas")}function M(D,I,K){let pt=1,ct=ee(D);if((ct.width>K||ct.height>K)&&(pt=K/Math.max(ct.width,ct.height)),pt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let bt=Math.floor(pt*ct.width),Tt=Math.floor(pt*ct.height);d===void 0&&(d=g(bt,Tt));let at=I?g(bt,Tt):d;return at.width=bt,at.height=Tt,at.getContext("2d").drawImage(D,0,0,bt,Tt),Xt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+bt+"x"+Tt+")."),at}else return"data"in D&&Xt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),D;return D}function y(D){return D.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){s.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,I,K,pt,ct,bt=!1){if(D!==null){if(s[D]!==void 0)return s[D];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Tt;pt&&(Tt=t.get("EXT_texture_norm16"),Tt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=I;if(I===s.RED&&(K===s.FLOAT&&(at=s.R32F),K===s.HALF_FLOAT&&(at=s.R16F),K===s.UNSIGNED_BYTE&&(at=s.R8),K===s.UNSIGNED_SHORT&&Tt&&(at=Tt.R16_EXT),K===s.SHORT&&Tt&&(at=Tt.R16_SNORM_EXT)),I===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(at=s.R8UI),K===s.UNSIGNED_SHORT&&(at=s.R16UI),K===s.UNSIGNED_INT&&(at=s.R32UI),K===s.BYTE&&(at=s.R8I),K===s.SHORT&&(at=s.R16I),K===s.INT&&(at=s.R32I)),I===s.RG&&(K===s.FLOAT&&(at=s.RG32F),K===s.HALF_FLOAT&&(at=s.RG16F),K===s.UNSIGNED_BYTE&&(at=s.RG8),K===s.UNSIGNED_SHORT&&Tt&&(at=Tt.RG16_EXT),K===s.SHORT&&Tt&&(at=Tt.RG16_SNORM_EXT)),I===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(at=s.RG8UI),K===s.UNSIGNED_SHORT&&(at=s.RG16UI),K===s.UNSIGNED_INT&&(at=s.RG32UI),K===s.BYTE&&(at=s.RG8I),K===s.SHORT&&(at=s.RG16I),K===s.INT&&(at=s.RG32I)),I===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(at=s.RGB8UI),K===s.UNSIGNED_SHORT&&(at=s.RGB16UI),K===s.UNSIGNED_INT&&(at=s.RGB32UI),K===s.BYTE&&(at=s.RGB8I),K===s.SHORT&&(at=s.RGB16I),K===s.INT&&(at=s.RGB32I)),I===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),K===s.UNSIGNED_INT&&(at=s.RGBA32UI),K===s.BYTE&&(at=s.RGBA8I),K===s.SHORT&&(at=s.RGBA16I),K===s.INT&&(at=s.RGBA32I)),I===s.RGB&&(K===s.UNSIGNED_SHORT&&Tt&&(at=Tt.RGB16_EXT),K===s.SHORT&&Tt&&(at=Tt.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(at=s.R11F_G11F_B10F)),I===s.RGBA){let ot=bt?Ya:ge.getTransfer(ct);K===s.FLOAT&&(at=s.RGBA32F),K===s.HALF_FLOAT&&(at=s.RGBA16F),K===s.UNSIGNED_BYTE&&(at=ot===Pe?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Tt&&(at=Tt.RGBA16_EXT),K===s.SHORT&&Tt&&(at=Tt.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(D,I){let K;return D?I===null||I===bi||I===ar?K=s.DEPTH24_STENCIL8:I===mn?K=s.DEPTH32F_STENCIL8:I===ca&&(K=s.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===bi||I===ar?K=s.DEPTH_COMPONENT24:I===mn?K=s.DEPTH_COMPONENT32F:I===ca&&(K=s.DEPTH_COMPONENT16),K}function S(D,I){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==He&&D.minFilter!==Ce?Math.log2(Math.max(I.width,I.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?I.mipmaps.length:1}function T(D){let I=new WeakRef(D);n.get(D).__ref=I,p.add(I),x.register(D,I,I)}function A(D){let I=n.get(D).__ref;I!==void 0&&(p.delete(I),x.unregister(I))}function C(D){E(D.target)}function N(D){R(D.target)}function E(D){D.removeEventListener("dispose",C),A(D),k(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function R(D){D.removeEventListener("dispose",N),A(D),F(D)}function z(){for(let D of p){let I=D.deref();I!==void 0&&(I.isRenderTarget===!0?R(I):E(I))}p.clear(),u.clear()}function k(D){let I=n.get(D);if(I.__webglInit===void 0)return;let K=D.source,pt=f.get(K);if(pt){let ct=pt[I.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&L(D),Object.keys(pt).length===0&&f.delete(K)}n.remove(D)}function L(D){let I=n.get(D);s.deleteTexture(I.__webglTexture);let K=D.source,pt=f.get(K);delete pt[I.__cacheKey],a.memory.textures--}function F(D){let I=n.get(D);I.__depthDisposeCallback&&I.__depthDisposeCallback();let K=D.depthTexture;if(K&&K.renderTarget===D&&E(K),D.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(I.__webglFramebuffer[ct]))for(let bt=0;bt<I.__webglFramebuffer[ct].length;bt++)s.deleteFramebuffer(I.__webglFramebuffer[ct][bt]);else s.deleteFramebuffer(I.__webglFramebuffer[ct]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[ct])}else{if(Array.isArray(I.__webglFramebuffer))for(let ct=0;ct<I.__webglFramebuffer.length;ct++)s.deleteFramebuffer(I.__webglFramebuffer[ct]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ct=0;ct<I.__webglColorRenderbuffer.length;ct++)I.__webglColorRenderbuffer[ct]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[ct]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let pt=D.textures;for(let ct=0,bt=pt.length;ct<bt;ct++){let Tt=n.get(pt[ct]);Tt.__webglTexture&&(s.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(pt[ct])}n.remove(D)}let O=0;function G(){O=0}function q(){return O}function X(D){O=D}function Q(){let D=O;return D>=i.maxTextures&&Xt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,D}function H(D){let I=[];return I.push(D.wrapS),I.push(D.wrapT),I.push(D.wrapR||0),I.push(D.magFilter),I.push(D.minFilter),I.push(D.anisotropy),I.push(D.internalFormat),I.push(D.format),I.push(D.type),I.push(D.generateMipmaps),I.push(D.mipmapsAutoUpdate),I.push(D.premultiplyAlpha),I.push(D.flipY),I.push(D.unpackAlignment),I.push(D.colorSpace),I.join()}function j(D,I){let K=n.get(D);if(D.isVideoTexture&&Ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let pt=D.image;if(pt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(K,D,I);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+I)}function nt(D,I){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){ut(K,D,I);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+I)}function tt(D,I){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){ut(K,D,I);return}e.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+I)}function Z(D,I){let K=n.get(D);if(D.version>0&&K.__version!==D.version){ht(K,D,I);return}e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+I)}let rt={[Pn]:s.REPEAT,[dn]:s.CLAMP_TO_EDGE,[Br]:s.MIRRORED_REPEAT},yt={[He]:s.NEAREST,[la]:s.NEAREST_MIPMAP_NEAREST,[Ro]:s.NEAREST_MIPMAP_LINEAR,[Ce]:s.LINEAR,[Mc]:s.LINEAR_MIPMAP_NEAREST,[ei]:s.LINEAR_MIPMAP_LINEAR},_t={[Im]:s.NEVER,[vd]:s.ALWAYS,[Pm]:s.LESS,[_d]:s.LEQUAL,[Lm]:s.EQUAL,[yd]:s.GEQUAL,[km]:s.GREATER,[Nm]:s.NOTEQUAL};function wt(D,I){let K=I.magFilter,pt=I.minFilter;if(I.type===mn&&I.format!==Li&&I.format!==Oi&&t.has("OES_texture_float_linear")===!1&&((K!==He||pt!==He&&pt!==la)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=He,pt=pt!==He&&pt!==Ce&&I.mipmaps.length>0?la:He),s.texParameteri(D,s.TEXTURE_WRAP_S,rt[I.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,rt[I.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,rt[I.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,yt[K]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,yt[pt]),I.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,_t[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===He||I.minFilter!==Ro&&I.minFilter!==ei||I.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Vt(D,I){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,I.addEventListener("dispose",C),T(I));let pt=I.source,ct=f.get(pt);ct===void 0&&(ct={},f.set(pt,ct));let bt=H(I);if(bt!==D.__cacheKey){ct[bt]===void 0&&(ct[bt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ct[bt].usedTimes++;let Tt=ct[D.__cacheKey];Tt!==void 0&&(ct[D.__cacheKey].usedTimes--,Tt.usedTimes===0&&L(I)),D.__cacheKey=bt,D.__webglTexture=ct[bt].texture}return K}function Y(D,I,K){return Math.floor(Math.floor(D/K)/I)}function it(D,I,K,pt){let bt=D.updateRanges;if(bt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,I.width,I.height,K,pt,I.data);else{bt.sort((Ot,B)=>Ot.start-B.start);let Tt=0;for(let Ot=1;Ot<bt.length;Ot++){let B=bt[Tt],st=bt[Ot],mt=B.start+B.count,Mt=Y(st.start,I.width,4),Ct=Y(B.start,I.width,4);st.start<=mt+1&&Mt===Ct&&Y(st.start+st.count-1,I.width,4)===Mt?B.count=Math.max(B.count,st.start+st.count-B.start):(++Tt,bt[Tt]=st)}bt.length=Tt+1;let at=e.getParameter(s.UNPACK_ROW_LENGTH),ot=e.getParameter(s.UNPACK_SKIP_PIXELS),Et=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,I.width);for(let Ot=0,B=bt.length;Ot<B;Ot++){let st=bt[Ot],mt=Math.floor(st.start/4),Mt=Math.ceil(st.count/4),Ct=mt%I.width,It=Math.floor(mt/I.width),Qt=Mt,gt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,It),e.texSubImage2D(s.TEXTURE_2D,0,Ct,It,Qt,gt,K,pt,I.data)}D.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,at),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function ut(D,I,K){let pt=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(pt=s.TEXTURE_3D);let ct=Vt(D,I),bt=I.source;e.bindTexture(pt,D.__webglTexture,s.TEXTURE0+K);let Tt=n.get(bt);if(bt.version!==Tt.__version||ct===!0){if(e.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let gt=ge.getPrimaries(ge.workingColorSpace),he=I.colorSpace===us?null:ge.getPrimaries(I.colorSpace),qt=I.colorSpace===us||gt===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment);let ot=M(I.image,!1,i.maxTextureSize);ot=Zt(I,ot);let Et=r.convert(I.format,I.colorSpace),Ot=r.convert(I.type),B=w(I.internalFormat,Et,Ot,I.normalized,I.colorSpace,I.isVideoTexture);wt(pt,I);let st,mt=I.mipmaps,Mt=I.isVideoTexture!==!0,Ct=Tt.__version===void 0||ct===!0,It=bt.dataReady,Qt=S(I,ot);if(I.isDepthTexture)B=_(I.format===Oi,I.type),Ct&&(Mt?e.texStorage2D(s.TEXTURE_2D,1,B,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,B,ot.width,ot.height,0,Et,Ot,null));else if(I.isDataTexture)if(mt.length>0){Mt&&Ct&&e.texStorage2D(s.TEXTURE_2D,Qt,B,mt[0].width,mt[0].height);for(let gt=0,he=mt.length;gt<he;gt++)st=mt[gt],Mt?It&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,st.width,st.height,Et,Ot,st.data):e.texImage2D(s.TEXTURE_2D,gt,B,st.width,st.height,0,Et,Ot,st.data);I.generateMipmaps=!1}else Mt?(Ct&&e.texStorage2D(s.TEXTURE_2D,Qt,B,ot.width,ot.height),It&&it(I,ot,Et,Ot)):e.texImage2D(s.TEXTURE_2D,0,B,ot.width,ot.height,0,Et,Ot,ot.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Mt&&Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,B,mt[0].width,mt[0].height,ot.depth);for(let gt=0,he=mt.length;gt<he;gt++)if(st=mt[gt],I.format!==hi)if(Et!==null)if(Mt){if(It)if(I.layerUpdates.size>0){let qt=zd(st.width,st.height,I.format,I.type);for(let Pt of I.layerUpdates){let fe=st.data.subarray(Pt*qt/st.data.BYTES_PER_ELEMENT,(Pt+1)*qt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,Pt,st.width,st.height,1,Et,fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,st.width,st.height,ot.depth,Et,st.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,B,st.width,st.height,ot.depth,0,st.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?It&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,st.width,st.height,ot.depth,Et,Ot,st.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,B,st.width,st.height,ot.depth,0,Et,Ot,st.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Mt&&Ct&&e.texStorage2D(s.TEXTURE_2D,Qt,B,mt[0].width,mt[0].height);for(let gt=0,he=mt.length;gt<he;gt++)st=mt[gt],I.format!==hi?Et!==null?Mt?It&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,st.width,st.height,Et,st.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,B,st.width,st.height,0,st.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?It&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,st.width,st.height,Et,Ot,st.data):e.texImage2D(s.TEXTURE_2D,gt,B,st.width,st.height,0,Et,Ot,st.data)}else if(I.isDataArrayTexture)if(Mt){if(Ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,B,ot.width,ot.height,ot.depth),It)if(I.layerUpdates.size>0){let gt=zd(ot.width,ot.height,I.format,I.type);for(let he of I.layerUpdates){let qt=ot.data.subarray(he*gt/ot.data.BYTES_PER_ELEMENT,(he+1)*gt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ot.width,ot.height,1,Et,Ot,qt)}I.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Et,Ot,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,B,ot.width,ot.height,ot.depth,0,Et,Ot,ot.data);else if(I.isData3DTexture)Mt?(Ct&&e.texStorage3D(s.TEXTURE_3D,Qt,B,ot.width,ot.height,ot.depth),It&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Et,Ot,ot.data)):e.texImage3D(s.TEXTURE_3D,0,B,ot.width,ot.height,ot.depth,0,Et,Ot,ot.data);else if(I.isFramebufferTexture){if(Ct)if(Mt)e.texStorage2D(s.TEXTURE_2D,Qt,B,ot.width,ot.height);else{let gt=ot.width,he=ot.height;for(let qt=0;qt<Qt;qt++)e.texImage2D(s.TEXTURE_2D,qt,B,gt,he,0,Et,Ot,null),gt>>=1,he>>=1}}else if(I.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let gt=s.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==gt){gt.appendChild(ot),u.add(I),gt.onpaint=fe=>{let rn=fe.changedElements;for(let pi of u)rn.includes(pi.image)&&(pi.needsUpdate=!0)},gt.requestPaint();return}let he;try{he=gt.getElementImageDefaultSize(ot)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;gt.requestPaint();return}let qt=Math.ceil(he.width),Pt=Math.ceil(he.height);if(qt===0||Pt===0)return;(Ct||D.__width!==qt||D.__height!==Pt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,qt,Pt,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=qt,D.__height=Pt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ot,{width:qt,height:Pt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(mt.length>0){if(Mt&&Ct){let gt=ee(mt[0]);e.texStorage2D(s.TEXTURE_2D,Qt,B,gt.width,gt.height)}for(let gt=0,he=mt.length;gt<he;gt++)st=mt[gt],Mt?It&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Et,Ot,st):e.texImage2D(s.TEXTURE_2D,gt,B,Et,Ot,st);I.generateMipmaps=!1}else if(Mt){if(Ct){let gt=ee(ot);e.texStorage2D(s.TEXTURE_2D,Qt,B,gt.width,gt.height)}It&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Ot,ot)}else e.texImage2D(s.TEXTURE_2D,0,B,Et,Ot,ot);y(I)&&I.mipmapsAutoUpdate===!0&&v(pt),Tt.__version=bt.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function ht(D,I,K){if(I.image.length!==6)return;let pt=Vt(D,I),ct=I.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+K);let bt=n.get(ct);if(ct.version!==bt.__version||pt===!0){e.activeTexture(s.TEXTURE0+K);let Tt=ge.getPrimaries(ge.workingColorSpace),at=I.colorSpace===us?null:ge.getPrimaries(I.colorSpace),ot=I.colorSpace===us||Tt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Et=I.isCompressedTexture||I.image[0].isCompressedTexture,Ot=I.image[0]&&I.image[0].isDataTexture,B=[];for(let Pt=0;Pt<6;Pt++)!Et&&!Ot?B[Pt]=M(I.image[Pt],!0,i.maxCubemapSize):B[Pt]=Ot?I.image[Pt].image:I.image[Pt],B[Pt]=Zt(I,B[Pt]);let st=B[0],mt=r.convert(I.format,I.colorSpace),Mt=r.convert(I.type),Ct=w(I.internalFormat,mt,Mt,I.normalized,I.colorSpace),It=I.isVideoTexture!==!0,Qt=bt.__version===void 0||pt===!0,gt=ct.dataReady,he=S(I,st);wt(s.TEXTURE_CUBE_MAP,I);let qt;if(I.isDepthTexture){if(Ct=_(I.format===Oi,I.type),Qt)if(It)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ct,st.width,st.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,st.width,st.height,0,mt,Mt,null)}else if(Et){It&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,he,Ct,st.width,st.height);for(let Pt=0;Pt<6;Pt++){qt=B[Pt].mipmaps;for(let fe=0;fe<qt.length;fe++){let rn=qt[fe];I.format!==hi?mt!==null?It?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,0,0,rn.width,rn.height,mt,rn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,Ct,rn.width,rn.height,0,rn.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,0,0,rn.width,rn.height,mt,Mt,rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,Ct,rn.width,rn.height,0,mt,Mt,rn.data)}}}else{if(qt=I.mipmaps,It&&Qt){qt.length>0&&he++;let Pt=ee(B[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,he,Ct,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Ot){It?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,B[Pt].width,B[Pt].height,mt,Mt,B[Pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,B[Pt].width,B[Pt].height,0,mt,Mt,B[Pt].data);for(let fe=0;fe<qt.length;fe++){let pi=qt[fe].image[Pt].image;It?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,0,0,pi.width,pi.height,mt,Mt,pi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,Ct,pi.width,pi.height,0,mt,Mt,pi.data)}}else{It?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,mt,Mt,B[Pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,mt,Mt,B[Pt]);for(let fe=0;fe<qt.length;fe++){let rn=qt[fe];It?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,0,0,mt,Mt,rn.image[Pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,Ct,mt,Mt,rn.image[Pt])}}}y(I)&&I.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),bt.__version=ct.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function dt(D,I,K,pt,ct,bt){let Tt=r.convert(K.format,K.colorSpace),at=r.convert(K.type),ot=w(K.internalFormat,Tt,at,K.normalized,K.colorSpace),Et=n.get(I),Ot=n.get(K);if(Ot.__renderTarget=I,!Et.__hasExternalTextures){let B=Math.max(1,I.width>>bt),st=Math.max(1,I.height>>bt);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,bt,ot,B,st,I.depth,0,Tt,at,null):e.texImage2D(ct,bt,ot,B,st,0,Tt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),St(I)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ct,Ot.__webglTexture,0,Ue(I)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,ct,Ot.__webglTexture,bt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(D,I,K){if(s.bindRenderbuffer(s.RENDERBUFFER,D),I.depthBuffer){let pt=I.depthTexture,ct=pt&&pt.isDepthTexture?pt.type:null,bt=_(I.stencilBuffer,ct),Tt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;St(I)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue(I),bt,I.width,I.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue(I),bt,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,bt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,D)}else{let pt=I.textures;for(let ct=0;ct<pt.length;ct++){let bt=pt[ct],Tt=r.convert(bt.format,bt.colorSpace),at=r.convert(bt.type),ot=w(bt.internalFormat,Tt,at,bt.normalized,bt.colorSpace);St(I)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue(I),ot,I.width,I.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue(I),ot,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,ot,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(D,I,K){let pt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(I.depthTexture);ct.__renderTarget=I;let bt=pt?I.depthTexture.image[0]:I.depthTexture.image;(!ct.__webglTexture||bt.width!==I.width||bt.height!==I.height)&&(bt.width=I.width,bt.height=I.height,I.depthTexture.needsUpdate=!0),pt?Z(I.depthTexture,0):j(I.depthTexture,0);let Tt=ct.__webglTexture,at=Ue(I),ot=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,Et=I.depthTexture.format===Oi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(I.depthTexture.format===Li)St(I)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,ot,Tt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,Et,ot,Tt,0);else if(I.depthTexture.format===Oi)St(I)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,ot,Tt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,Et,ot,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(D){let I=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==D.depthTexture){let pt=D.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),pt){let ct=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,pt.removeEventListener("dispose",ct)};pt.addEventListener("dispose",ct),I.__depthDisposeCallback=ct}I.__boundDepthTexture=pt}if(D.depthTexture&&!I.__autoAllocateDepthBuffer)if(K)for(let pt=0;pt<6;pt++)vt(I.__webglFramebuffer[pt],D,pt);else D.texture.mipmaps.length>0?vt(I.__webglFramebuffer[0],D,0):vt(I.__webglFramebuffer,D,0);else if(K){I.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[pt]),I.__webglDepthbuffer[pt]===void 0)I.__webglDepthbuffer[pt]=s.createRenderbuffer(),Nt(I.__webglDepthbuffer[pt],D,!1);else{let ct=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=I.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,bt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),Nt(I.__webglDepthbuffer,D,!1);else{let ct=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,bt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Yt(D,I,K){let pt=n.get(D);I!==void 0&&dt(pt.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&Dt(D)}function ae(D){let I=D.texture,K=n.get(D),pt=n.get(I);D.addEventListener("dispose",N),T(D);let ct=D.textures,bt=D.isWebGLCubeRenderTarget===!0,Tt=ct.length>1;if(Tt||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=I.version,a.memory.textures++),bt){K.__webglFramebuffer=[];for(let at=0;at<6;at++)if(I.mipmaps.length>0){K.__webglFramebuffer[at]=[];for(let ot=0;ot<I.mipmaps.length;ot++)K.__webglFramebuffer[at][ot]=s.createFramebuffer()}else K.__webglFramebuffer[at]=s.createFramebuffer()}else{if(I.mipmaps.length>0){K.__webglFramebuffer=[];for(let at=0;at<I.mipmaps.length;at++)K.__webglFramebuffer[at]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let at=0,ot=ct.length;at<ot;at++){let Et=n.get(ct[at]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&St(D)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let at=0;at<ct.length;at++){let ot=ct[at];K.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let Et=r.convert(ot.format,ot.colorSpace),Ot=r.convert(ot.type),B=w(ot.internalFormat,Et,Ot,ot.normalized,ot.colorSpace,D.isXRRenderTarget===!0),st=Ue(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,st,B,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,K.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),Nt(K.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(bt){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),wt(s.TEXTURE_CUBE_MAP,I);for(let at=0;at<6;at++)if(I.mipmaps.length>0)for(let ot=0;ot<I.mipmaps.length;ot++)dt(K.__webglFramebuffer[at][ot],D,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else dt(K.__webglFramebuffer[at],D,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);y(I)?v(s.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let at=0,ot=ct.length;at<ot;at++){let Et=ct[at],Ot=n.get(Et),B=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(B,Ot.__webglTexture),wt(B,Et),dt(K.__webglFramebuffer,D,Et,s.COLOR_ATTACHMENT0+at,B,0),y(Et)&&v(B)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(at=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,pt.__webglTexture),wt(at,I),I.mipmaps.length>0)for(let ot=0;ot<I.mipmaps.length;ot++)dt(K.__webglFramebuffer[ot],D,I,s.COLOR_ATTACHMENT0,at,ot);else dt(K.__webglFramebuffer,D,I,s.COLOR_ATTACHMENT0,at,0);y(I)?v(at):I.mipmaps.length>0&&s.texParameteri(at,s.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Dt(D)}function W(D){let I=D.textures;for(let K=0,pt=I.length;K<pt;K++){let ct=I[K];if(y(ct)&&ct.mipmapsAutoUpdate===!0){let bt=b(D),Tt=n.get(ct).__webglTexture;e.bindTexture(bt,Tt),v(bt),e.unbindTexture()}}}let sn=[];function _e(D){if(D.samples>0){if(St(D)===!1){let I=D.textures,K=D.width,pt=D.height,ct=s.COLOR_BUFFER_BIT,bt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(D),at=I.length>1;if(at)for(let Et=0;Et<I.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Et=0;Et<I.length;Et++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let Ot=n.get(I[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ot,0)}s.blitFramebuffer(0,0,K,pt,0,0,K,pt,ct,s.NEAREST),o===!0&&(sn.length=0,sn.push(s.COLOR_ATTACHMENT0+Et),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&sn.push(bt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,sn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let Et=0;Et<I.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let Ot=n.get(I[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&o){let I=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function Ue(D){return Math.min(i.maxSamples,D.samples)}function St(D){let I=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Ze(D){let I=a.render.frame;h.get(D)!==I&&(h.set(D,I),D.update())}function Zt(D,I){let K=D.colorSpace,pt=D.format,ct=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==bn&&K!==us&&(ge.getTransfer(K)===Pe?(pt!==hi||ct!==Wn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",K)),I}function ee(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=G,this.getTextureUnits=q,this.setTextureUnits=X,this.setTexture2D=j,this.setTexture2DArray=nt,this.setTexture3D=tt,this.setTextureCube=Z,this.rebindTextures=Yt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=St,this.dispose=z}function vw(s,t){function e(n,i=us){let r,a=ge.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===Sc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ud)return s.BYTE;if(n===dd)return s.SHORT;if(n===ca)return s.UNSIGNED_SHORT;if(n===wc)return s.INT;if(n===bi)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===tn)return s.HALF_FLOAT;if(n===md)return s.ALPHA;if(n===gd)return s.RGB;if(n===hi)return s.RGBA;if(n===Li)return s.DEPTH_COMPONENT;if(n===Oi)return s.DEPTH_STENCIL;if(n===or)return s.RED;if(n===Ec)return s.RED_INTEGER;if(n===zs)return s.RG;if(n===Tc)return s.RG_INTEGER;if(n===Ac)return s.RGBA_INTEGER;if(n===Co||n===zo||n===Io||n===Po)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===zc||n===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Lc||n===kc||n===Nc||n===Dc||n===Lo||n===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pc||n===Lc)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nc)return r.COMPRESSED_R11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Oc||n===Bc||n===Hc||n===Gc||n===Vc||n===Wc||n===qc||n===Xc||n===jc||n===Yc||n===Kc||n===$c||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===Qc||n===th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===nh||n===ko||n===ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Mw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ww=`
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

}`,Bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Gn({vertexShader:Mw,fragmentShader:ww,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hd=class extends ki{constructor(t,e){super();let n=this,i=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Bd,g={},M=e.getContextAttributes(),y=null,v=null,b=[],w=[],_=new ft,S=null,T=null,A=new un;A.viewport=new le;let C=new un;C.viewport=new le;let N=[A,C],E=new yc,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=b[H];return j===void 0&&(j=new qr,b[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=b[H];return j===void 0&&(j=new qr,b[H]=j),j.getGripSpace()},this.getHand=function(H){let j=b[H];return j===void 0&&(j=new qr,b[H]=j),j.getHandSpace()};function k(H){let j=w.indexOf(H.inputSource);if(j===-1)return;let nt=b[j];nt!==void 0&&(nt.update(H.inputSource,H.frame,c||a),nt.dispatchEvent({type:H.type,data:H.inputSource}))}function L(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",F);for(let H=0;H<b.length;H++){let j=w[H];j!==null&&(w[H]=null,b[H].disconnect(j))}R=null,z=null,m.reset();for(let H in g)delete g[H];if(t.setRenderTarget(y),f=null,d=null,u=null,i=null,v=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),T!==null){let H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){l=H,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",L),i.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,tt=null,Z=null;M.depth&&(Z=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=M.stencil?Oi:Li,tt=M.stencil?ar:bi);let rt={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(rt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new pn(d.textureWidth,d.textureHeight,{format:hi,type:Wn,depthTexture:new is(d.textureWidth,d.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new pn(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await i.requestReferenceSpace(l),Q.setContext(i),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(H){for(let j=0;j<H.removed.length;j++){let nt=H.removed[j],tt=w.indexOf(nt);tt>=0&&(w[tt]=null,b[tt].disconnect(nt))}for(let j=0;j<H.added.length;j++){let nt=H.added[j],tt=w.indexOf(nt);if(tt===-1){for(let rt=0;rt<b.length;rt++)if(rt>=w.length){w.push(nt),tt=rt;break}else if(w[rt]===null){w[rt]=nt,tt=rt;break}if(tt===-1)break}let Z=b[tt];Z&&Z.connect(nt)}}function O(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let j=H.near,nt=H.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),E.near=C.near=A.near=j,E.far=C.far=A.far=nt,(R!==E.near||z!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,z=E.far),E.layers.mask=H.layers.mask|6,A.layers.mask=E.layers.mask&-5,C.layers.mask=E.layers.mask&-3;let tt=H.parent,Z=E.cameras;O(E,tt);for(let rt=0;rt<Z.length;rt++)O(Z[rt],tt);E.projectionMatrix.copy(A.projectionMatrix),E.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),G(H,E,tt)};function G(H,j,nt){nt===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(nt.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=qs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(H){o=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(H){return g[H]};let q=null;function X(H,j){if(h=j.getViewerPose(c||a),p=j,h!==null){let nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let tt=!1;nt.length!==E.cameras.length&&(E.cameras.length=0,tt=!0);for(let _t=0;_t<nt.length;_t++){let wt=nt[_t],Vt=null;if(f!==null)Vt=f.getViewport(wt);else{let it=u.getViewSubImage(d,wt);Vt=it.viewport,_t===0&&(t.setRenderTargetTextures(v,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(v))}let Y=N[_t];Y===void 0&&(Y=new un,Y.layers.enable(_t),Y.viewport=new le,N[_t]=Y),Y.matrix.fromArray(wt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(wt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),_t===0&&(E.matrix.copy(Y.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),tt===!0&&E.cameras.push(Y)}let Z=i.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let _t=u.getDepthInformation(nt[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,i.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let _t=0;_t<nt.length;_t++){let wt=nt[_t].camera;if(wt){let Vt=g[wt];Vt||(Vt=new ao,g[wt]=Vt);let Y=u.getCameraImage(wt);Vt.sourceTexture=Y}}}}for(let nt=0;nt<b.length;nt++){let tt=w[nt],Z=b[nt];tt!==null&&Z!==void 0&&Z.update(tt,j,c||a)}q&&q(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let Q=new g0;Q.setAnimationLoop(X),this.setAnimationLoop=function(H){q=H},this.dispose=function(){}}},Sw=new Ft,T0=new se;T0.set(-1,0,0,0,1,0,0,0,1);function bw(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ad(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,M,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Sw.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(T0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,M,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ew(s,t,e,n){let i={},r={};function a(M,y){let v=y.program;n.uniformBlockBinding(M,v,i[M.id])}function l(M,y){let v=i[M.id];v===void 0&&(p(M),v=o(M),i[M.id]=v,M.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(M,b);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function o(M){let y=s.createBuffer(),v=M.__size,b=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,v,b),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(M){let y=i[M.id],v=M.uniforms,b=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,_=v.length;w<_;w++){let S=v[w];if(Array.isArray(S))for(let T=0,A=S.length;T<A;T++)h(S[T],w,T,b);else h(S,w,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,y,v,b){if(d(M,y,v,b)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let S=0;for(let T=0;T<_.length;T++){let A=_[T],C=x(A,!0);u(A,M.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,M.__data)}}function u(M,y,v){typeof M=="number"||typeof M=="boolean"?y[v]=M:M.isMatrix3?(y[v]=M.elements[0],y[v+1]=M.elements[1],y[v+2]=M.elements[2],y[v+3]=0,y[v+4]=M.elements[3],y[v+5]=M.elements[4],y[v+6]=M.elements[5],y[v+7]=0,y[v+8]=M.elements[6],y[v+9]=M.elements[7],y[v+10]=M.elements[8],y[v+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-v),v):M.toArray(y,v)}function d(M,y,v,b){let w=M.value,_=y+"_"+v;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);let S=b[_],T=!1;for(let A=0;A<w.length;A++)f(w[A],S,A)===!0&&(T=!0);return T}return f(w,b,_)}function f(M,y,v){if(y[v]===void 0)return typeof M=="number"||typeof M=="boolean"?y[v]=M:ArrayBuffer.isView(M)?y[v]=M.slice():y[v]=M.clone(),!0;{let b=y[v];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return y[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function p(M){let y=M.uniforms,v=0,b=16;for(let _=0,S=y.length;_<S;_++){let T=Array.isArray(y[_])?y[_]:[y[_]];for(let A=0,C=T.length;A<C;A++){let N=T[A],E=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(y[_])||Array.isArray(N.value),z=v;for(let L=0,F=E.length;L<F;L++){let O=E[L],G=x(O,R),q=v%b,X=q%G.boundary,Q=q+X;v+=X,Q!==0&&b-Q<G.storage&&(v+=b-Q),L===0&&(z=v),v+=G.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((v-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let w=v%b;return w>0&&(v+=b-w),M.__size=v,M.__cache={},this}function x(M,y){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(M){let y=M.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:l,dispose:g}}var Tw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function Aw(){return Bi===null&&(Bi=new Mi(Tw,16,16,zs,tn),Bi.name="DFG_LUT",Bi.minFilter=Ce,Bi.magFilter=Ce,Bi.wrapS=dn,Bi.wrapT=dn,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var ch=class{constructor(t={}){let{canvas:e=Dm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Ac,Tc,Ec]),g=new Set([Wn,bi,ca,ar,Sc,bc]),M=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,_=[],S=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,N=null,E=null,R=null,z=null;this._outputColorSpace=pe;let k=0,L=0,F=null,O=-1,G=null,q=new le,X=new le,Q=null,H=new xt(0),j=0,nt=e.width,tt=e.height,Z=1,rt=null,yt=null,_t=new le(0,0,nt,tt),wt=new le(0,0,nt,tt),Vt=!1,Y=new Es,it=new ec,ut=!1,ht=!1,dt=new Ft,Nt=new U,vt=new le,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function ae(){return F===null?Z:1}let W=n;function sn(P,V){return e.getContext(P,V)}let _e,Ue,St,Ze,Zt,ee,D,I,K,pt,ct,bt,Tt,at,ot,Et,Ot,B,st,mt,Mt,Ct,It;try{let P={alpha:!0,depth:i,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),W===null){let V="webgl2";if(W=sn(V,P),W===null)throw sn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(P){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),$t("WebGLRenderer: "+P.message),P}function Qt(){_e=new F1(W),_e.init(),Mt=new vw(W,_e),Ue=new A1(W,_e,t,Mt),St=new _w(W,_e),Ue.reversedDepthBuffer&&d&&St.buffers.depth.setReversed(!0),E=W.createFramebuffer(),R=W.createFramebuffer(),z=W.createFramebuffer(),Ze=new H1(W),Zt=new sw,ee=new yw(W,_e,St,Zt,Ue,Mt,Ze),D=new U1(A),I=new B_(W),Ct=new E1(W,I),K=new O1(W,I,Ze,Ct),pt=new V1(W,K,I,Ct,Ze),B=new G1(W,Ue,ee),ot=new R1(Zt),ct=new iw(A,D,_e,Ue,Ct,ot),bt=new bw(A,Zt),Tt=new aw,at=new dw(_e),Ot=new b1(A,D,St,pt,p,o),Et=new xw(A,pt,Ue),It=new Ew(W,Ze,Ue,St),st=new T1(W,_e,Ze),mt=new B1(W,_e,Ze),Ze.programs=ct.programs,A.capabilities=Ue,A.extensions=_e,A.properties=Zt,A.renderLists=Tt,A.shadowMap=Et,A.state=St,A.info=Ze}x!==Wn&&(T=new q1(x,e.width,e.height,l,i,r));let gt=new Hd(A,W);this.xr=gt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let P=_e.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=_e.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(P){P===void 0||P===Z||(Z=P,this.setSize(nt,tt,!1))},this.getSize=function(P){return P.set(nt,tt)},this.setSize=function(P,V,et=!0){if(gt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=P,tt=V,e.width=Math.floor(P*Z),e.height=Math.floor(V*Z),et===!0&&(e.style.width=P+"px",e.style.height=V+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(nt*Z,tt*Z).floor()},this.setDrawingBufferSize=function(P,V,et){nt=P,tt=V,Z=et,e.width=Math.floor(P*et),e.height=Math.floor(V*et),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.setEffects=function(P){if(x===Wn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let V=0;V<P.length;V++)if(P[V].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(_t)},this.setViewport=function(P,V,et,$){P.isVector4?_t.set(P.x,P.y,P.z,P.w):_t.set(P,V,et,$),St.viewport(q.copy(_t).multiplyScalar(ae()).round())},this.getScissor=function(P){return P.copy(wt)},this.setScissor=function(P,V,et,$){P.isVector4?wt.set(P.x,P.y,P.z,P.w):wt.set(P,V,et,$),St.scissor(X.copy(wt).multiplyScalar(ae()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(P){St.setScissorTest(Vt=P)},this.setOpaqueSort=function(P){rt=P},this.setTransparentSort=function(P){yt=P},this.getClearColor=function(P){return P.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,et=!0){let $=0;if(P){let J=!1;if(F!==null){let At=F.texture.format;J=m.has(At)}if(J){let At=F.texture.type,Bt=g.has(At),Rt=Ot.getClearColor(),kt=Ot.getClearAlpha(),jt=Rt.r,te=Rt.g,Me=Rt.b;Bt?(M[0]=jt,M[1]=te,M[2]=Me,M[3]=kt,W.clearBufferuiv(W.COLOR,0,M)):(y[0]=jt,y[1]=te,y[2]=Me,y[3]=kt,W.clearBufferiv(W.COLOR,0,y))}else $|=W.COLOR_BUFFER_BIT}V&&($|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&($|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&W.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),N=P},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),T!==null&&T.dispose(),Ot.dispose(),Tt.dispose(),at.dispose(),ee.dispose(),Zt.dispose(),D.dispose(),pt.dispose(),K.dispose(),Ct.dispose(),It.dispose(),ct.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",$f),gt.removeEventListener("sessionend",Zf),ks.stop()};function he(P){P.preventDefault(),Ka("WebGLRenderer: Context Lost."),C=!0}function qt(){Ka("WebGLRenderer: Context Restored."),C=!1;let P=Ze.autoReset,V=Et.enabled,et=Et.autoUpdate,$=Et.needsUpdate,J=Et.type;Qt(),Ze.autoReset=P,Et.enabled=V,Et.autoUpdate=et,Et.needsUpdate=$,Et.type=J}function Pt(P){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function fe(P){let V=P.target;V.removeEventListener("dispose",fe),rn(V)}function rn(P){pi(P),Zt.remove(P)}function pi(P){let V=Zt.get(P).programs;V!==void 0&&(V.forEach(function(et){ct.releaseProgram(et)}),(P.isShaderMaterial||P.isNodeMaterial)&&ct.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,et,$,J,At){V===null&&(V=Dt);let Bt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Rt=sx(P,V,et,$,J);St.setMaterial($,Bt);let kt=et.index,jt=1;if($.wireframe===!0){if(kt=K.getWireframeAttribute(et),kt===void 0)return;jt=2}let te=et.drawRange,Me=et.attributes.position,Wt=te.start*jt,ye=(te.start+te.count)*jt;At!==null&&(Wt=Math.max(Wt,At.start*jt),ye=Math.min(ye,(At.start+At.count)*jt)),kt!==null?(Wt=Math.max(Wt,0),ye=Math.min(ye,kt.count)):Me!=null&&(Wt=Math.max(Wt,0),ye=Math.min(ye,Me.count));let Je=ye-Wt;if(Je<0||Je===1/0)return;Ct.setup(J,$,Rt,et,kt);let Be,Fe=st;if(kt!==null&&(Be=I.get(kt),Fe=mt,Fe.setIndex(Be)),J.isMesh)$.wireframe===!0?(St.setLineWidth($.wireframeLinewidth*ae()),Fe.setMode(W.LINES)):Fe.setMode(W.TRIANGLES);else if(J.isLine){let Rn=$.linewidth;Rn===void 0&&(Rn=1),St.setLineWidth(Rn*ae()),J.isLineSegments?Fe.setMode(W.LINES):J.isLineLoop?Fe.setMode(W.LINE_LOOP):Fe.setMode(W.LINE_STRIP)}else J.isPoints?Fe.setMode(W.POINTS):J.isSprite&&Fe.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Fe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Rn=J._multiDrawStarts,Ht=J._multiDrawCounts,Un=J._multiDrawCount,Re=kt?I.get(kt).bytesPerElement:1,Ns=Zt.get($).currentProgram.getUniforms();for(let Cn=0;Cn<Un;Cn++)Ns.setValue(W,"_gl_DrawID",Cn),Fe.render(Rn[Cn]/Re,Ht[Cn])}else if(J.isInstancedMesh)Fe.renderInstances(Wt,Je,J.count);else if(et.isInstancedBufferGeometry){let Rn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ht=Math.min(et.instanceCount,Rn);Fe.renderInstances(Wt,Je,Ht)}else Fe.render(Wt,Je)};function Kf(P,V,et,$){N!==null&&P.isNodeMaterial&&N.setObject($,P),ut===!0&&ot.setState(P,et,!1),P.transparent===!0&&P.side===de&&P.forceSinglePass===!1?(P.side=En,P.needsUpdate=!0,Ca(P,V,$),P.side=Ui,P.needsUpdate=!0,Ca(P,V,$),P.side=de):Ca(P,V,$)}this.compile=function(P,V,et=null){et===null&&(et=P),N!==null&&N.renderStart(P,V,et),w=at.get(et),w.init(V),S.push(w),et.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),P!==et&&P.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),ht=this.localClippingEnabled,ut=ot.init(this.clippingPlanes,ht),ut===!0&&ot.setGlobalState(this.clippingPlanes,V),N!==null&&Et.render(w.state.shadowsArray,et,V);let $=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let At=J.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){let Rt=At[Bt];Kf(Rt,et,V,J),$.add(Rt)}else Kf(At,et,V,J),$.add(At)}),w=S.pop(),N!==null&&N.renderEnd(),$},this.compileAsync=function(P,V,et=null){let $=this.compile(P,V,et);return new Promise(J=>{function At(){if($.forEach(function(Bt){let kt=Zt.get(Bt).currentProgram;(kt===void 0||kt.isReady())&&$.delete(Bt)}),$.size===0){J(P);return}setTimeout(At,10)}_e.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let ru=null;function nx(P){ru&&ru(P)}function $f(){ks.stop()}function Zf(){ks.start()}let ks=new g0;ks.setAnimationLoop(nx),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(P){ru=P,gt.setAnimationLoop(P),P===null?ks.stop():ks.start()},gt.addEventListener("sessionstart",$f),gt.addEventListener("sessionend",Zf),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(P,V);let et=gt.enabled===!0&&gt.isPresenting===!0,$=T!==null&&(F===null||et)&&T.begin(A,F);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(V),V=gt.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,V,F),w=at.get(P,S.length),w.init(V),w.state.textureUnits=ee.getTextureUnits(),S.push(w),dt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?it.setFromArrayCamera(V):Y.setFromProjectionMatrix(dt,li,V.reversedDepth),ht=this.localClippingEnabled,ut=ot.init(this.clippingPlanes,ht),b=Tt.get(P,_.length),b.init(),_.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Bt=A.xr.getDepthSensingMesh();Bt!==null&&au(Bt,V,-1/0,A.sortObjects)}au(P,V,0,A.sortObjects),b.finish(),N!==null&&N.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(rt,yt),Yt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Yt&&Ot.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),ut===!0&&ot.beginShadows();let J=w.state.shadowsArray;if(Et.render(J,P,V),ut===!0&&ot.endShadows(),($&&T.hasRenderPass())===!1){let Bt=b.opaque,Rt=b.transmissive;if(w.setupLights(),V.isArrayCamera){let kt=V.cameras;if(Rt.length>0)for(let jt=0,te=kt.length;jt<te;jt++){let Me=kt[jt];Qf(Bt,Rt,P,Me)}Yt&&Ot.render(P);for(let jt=0,te=kt.length;jt<te;jt++){let Me=kt[jt];Jf(b,P,Me,Me.viewport)}}else Rt.length>0&&Qf(Bt,Rt,P,V),Yt&&Ot.render(P),Jf(b,P,V)}F!==null&&L===0&&(ee.updateMultisampleRenderTarget(F),ee.updateRenderTargetMipmap(F)),$&&T.end(A),P.isScene===!0&&P.onAfterRender(A,P,V),Ct.resetDefaultState(),O=-1,G=null,S.pop(),S.length>0?(w=S[S.length-1],ee.setTextureUnits(w.state.textureUnits),ut===!0&&ot.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,N!==null&&N.renderEnd()};function au(P,V,et,$){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)et=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){let Bt=V.isArrayCamera?it:Y;if(!P.frustumCulled||P.intersectsFrustum(Bt)){$&&vt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(dt);let Rt=pt.update(P),kt=P.material;kt.visible&&b.push(P,Rt,kt,et,vt.z,null,V)}}else if(P.isMesh||P.isLine||P.isPoints){let Bt=V.isArrayCamera?it:Y;if(!P.frustumCulled||P.intersectsFrustum(Bt)){let Rt=pt.update(P),kt=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),vt.copy(P.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),vt.copy(Rt.boundingSphere.center)),vt.applyMatrix4(P.matrixWorld).applyMatrix4(dt)),Array.isArray(kt)){let jt=Rt.groups;for(let te=0,Me=jt.length;te<Me;te++){let Wt=jt[te],ye=kt[Wt.materialIndex];ye&&ye.visible&&b.push(P,Rt,ye,et,vt.z,Wt,V)}}else kt.visible&&b.push(P,Rt,kt,et,vt.z,null,V)}}}let At=P.children;for(let Bt=0,Rt=At.length;Bt<Rt;Bt++)au(At[Bt],V,et,$)}function Jf(P,V,et,$){let{opaque:J,transmissive:At,transparent:Bt}=P;w.setupLightsView(et),ut===!0&&ot.setGlobalState(A.clippingPlanes,et),$&&St.viewport(q.copy($)),J.length>0&&al(J,V,et),At.length>0&&al(At,V,et),Bt.length>0&&al(Bt,V,et),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Qf(P,V,et,$){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let Wt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new pn(1,1,{generateMipmaps:!0,type:Wt?tn:Wn,minFilter:ei,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let At=w.state.transmissionRenderTarget[$.id],Bt=$.viewport||q;At.setSize(Bt.z*A.transmissionResolutionScale,Bt.w*A.transmissionResolutionScale);let Rt=A.getRenderTarget(),kt=A.getActiveCubeFace(),jt=A.getActiveMipmapLevel();A.setRenderTarget(At),A.getClearColor(H),j=A.getClearAlpha(),j<1&&A.setClearColor(16777215,.5),A.clear(),Yt&&Ot.render(et);let te=A.toneMapping;A.toneMapping=Fi;let Me=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),ut===!0&&ot.setGlobalState(A.clippingPlanes,$),al(P,et,$),ee.updateMultisampleRenderTarget(At),ee.updateRenderTargetMipmap(At),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ye=0,Je=V.length;ye<Je;ye++){let Be=V[ye],{object:Fe,geometry:Rn,material:Ht,group:Un}=Be;if(Ht.side===de&&Fe.layers.test($.layers)){let Re=Ht.side;Ht.side=En,Ht.needsUpdate=!0,tp(Fe,et,$,Rn,Ht,Un),Ht.side=Re,Ht.needsUpdate=!0,Wt=!0}}Wt===!0&&(ee.updateMultisampleRenderTarget(At),ee.updateRenderTargetMipmap(At))}A.setRenderTarget(Rt,kt,jt),A.setClearColor(H,j),Me!==void 0&&($.viewport=Me),A.toneMapping=te}function al(P,V,et){let $=V.isScene===!0?V.overrideMaterial:null;for(let J=0,At=P.length;J<At;J++){let Bt=P[J],{object:Rt,geometry:kt,group:jt}=Bt,te=Bt.material;te.allowOverride===!0&&$!==null&&(te=$),Rt.layers.test(et.layers)&&tp(Rt,V,et,kt,te,jt)}}function tp(P,V,et,$,J,At){N!==null&&J.isNodeMaterial&&N.setObject(P,J),P.onBeforeRender(A,V,et,$,J,At),P.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(A,V,et,$,P,At),J.transparent===!0&&J.side===de&&J.forceSinglePass===!1?(J.side=En,J.needsUpdate=!0,A.renderBufferDirect(et,V,$,J,P,At),J.side=Ui,J.needsUpdate=!0,A.renderBufferDirect(et,V,$,J,P,At),J.side=de):A.renderBufferDirect(et,V,$,J,P,At),P.onAfterRender(A,V,et,$,J,At)}function ep(P){let V=0;for(let et of P)et.texture!==null&&V++;return V}function Ca(P,V,et){V.isScene!==!0&&(V=Dt);let $=Zt.get(P),J=w.state.lights,At=w.state.shadowsArray,Bt=J.state.version,Rt=ct.getParameters(P,J.state,At,V,et,w.state.lightProbeGridArray),kt=ct.getProgramCacheKey(Rt),jt=$.programs;$.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?V.environment:null,$.fog=V.fog;let te=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;$.envMap=D.get(P.envMap||$.environment,te),$.envMapRotation=$.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,jt===void 0&&(P.addEventListener("dispose",fe),jt=new Map,$.programs=jt,$.programVariants=new Map);let Me=jt.get(kt);if(Me!==void 0){if($.currentProgram===Me&&$.lightsStateVersion===Bt)return ip(P,Rt),Me}else Rt.uniforms=ct.getUniforms(P),N!==null&&P.isNodeMaterial&&N.build(P,et,Rt),P.onBeforeCompile(Rt,A),Me=ct.acquireProgram(Rt,kt),jt.set(kt,Me),$.uniforms=Rt.uniforms;let Wt=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Wt.clippingPlanes=ot.uniform),ip(P,Rt),$.needsLights=ax(P),$.lightsStateVersion=Bt,$.needsLights&&(Wt.ambientLightColor.value=J.state.ambient,Wt.sunLights.value=J.state.sun,Wt.sunLightShadows.value=J.state.sunShadow,Wt.directionalLights.value=J.state.directional,Wt.directionalLightShadows.value=J.state.directionalShadow,Wt.spotLights.value=J.state.spot,Wt.spotLightShadows.value=J.state.spotShadow,Wt.rectAreaLights.value=J.state.rectArea,Wt.ltc_1.value=J.state.rectAreaLTC1,Wt.ltc_2.value=J.state.rectAreaLTC2,Wt.pointLights.value=J.state.point,Wt.pointLightShadows.value=J.state.pointShadow,Wt.hemisphereLights.value=J.state.hemi,Wt.sunShadowMatrix.value=J.state.sunShadowMatrix,Wt.sunShadowCascade.value=J.state.sunShadowCascade,Wt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Wt.spotLightMatrix.value=J.state.spotLightMatrix,Wt.spotLightMap.value=J.state.spotLightMap,Wt.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=ep(w.state.lightProbeGridArray),$.currentProgram=Me,$.uniformsList=null,Me}function ix(P,V,et,$,J){let At=Zt.get(P),Bt=At.currentProgram.id+","+$+","+J,Rt=At.programVariants.get(Bt);return Rt===void 0?(Rt=Ca(P,V,et),At.programVariants.set(Bt,Rt)):(At.currentProgram=Rt,At.uniformsList=null,At.outputColorSpace=$,At.toneMapping=J),Rt}function np(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=fa.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function ip(P,V){let et=Zt.get(P);et.outputColorSpace=V.outputColorSpace,et.batching=V.batching,et.batchingColor=V.batchingColor,et.instancing=V.instancing,et.instancingColor=V.instancingColor,et.instancingMorph=V.instancingMorph,et.skinning=V.skinning,et.morphTargets=V.morphTargets,et.morphNormals=V.morphNormals,et.morphColors=V.morphColors,et.morphTargetsCount=V.morphTargetsCount,et.numClippingPlanes=V.numClippingPlanes,et.numIntersection=V.numClipIntersection,et.vertexAlphas=V.vertexAlphas,et.vertexTangents=V.vertexTangents,et.toneMapping=V.toneMapping}function sx(P,V,et,$,J){V.isScene!==!0&&(V=Dt),ee.resetTextureUnits();let At=V.fog,Bt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?V.environment:null,Rt=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ge.workingColorSpace,kt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,jt=D.get($.envMap||Bt,kt),te=$.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Me=!!et.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Wt=!!et.morphAttributes.position,ye=!!et.morphAttributes.normal,Je=!!et.morphAttributes.color,Be=Fi;$.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Be=A.toneMapping);let Fe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Rn=Fe!==void 0?Fe.length:0,Ht=Zt.get($),Un=w.state.lights;if(ut===!0&&(ht===!0||P!==G)){let Ve=P===G&&$.id===O;ot.setState($,P,Ve)}let Re=!1,Ns=!1;$.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Un.state.version||J.isBatchedMesh&&Ht.batching===!1||!J.isBatchedMesh&&Ht.batching===!0||J.isBatchedMesh&&Ht.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ht.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ht.instancing===!1||!J.isInstancedMesh&&Ht.instancing===!0||J.isSkinnedMesh&&Ht.skinning===!1||!J.isSkinnedMesh&&Ht.skinning===!0||J.isInstancedMesh&&Ht.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ht.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ht.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ht.instancingMorph===!1&&J.morphTexture!==null||Ht.envMap!==jt||$.fog===!0&&Ht.fog!==At||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ot.numPlanes||Ht.numIntersection!==ot.numIntersection)||Ht.vertexAlphas!==te||Ht.vertexTangents!==Me||Ht.morphTargets!==Wt||Ht.morphNormals!==ye||Ht.morphColors!==Je||Ht.morphTargetsCount!==Rn||Ht.numLightProbeGrids!==ep(w.state.lightProbeGridArray)?Re=!0:(Ht.outputColorSpace!==Rt||Ht.toneMapping!==Be)&&(Ns=!0):(Re=!0,Ht.__version=$.version);let Cn=Ht.currentProgram;(Re===!0||Ns===!0)&&(Cn=Ns===!0?ix($,V,J,Rt,Be):Ca($,V,J),N&&$.isNodeMaterial&&N.onUpdateProgram($,Cn,Ht));let ol=!1,_s=!1,Ds=!1,Se=Cn.getUniforms(),Mn=Ht.uniforms;if(St.useProgram(Cn.program)&&(ol=!0,_s=!0,Ds=!0),$.id!==O&&(O=$.id,_s=!0),ol||G!==P){St.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Se.setValue(W,"projectionMatrix",P.projectionMatrix),Se.setValue(W,"viewMatrix",P.matrixWorldInverse);let hn=Se.map.cameraPosition;hn!==void 0&&hn.setValue(W,Nt.setFromMatrixPosition(P.matrixWorld)),Ue.logarithmicDepthBuffer&&Se.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Se.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),G!==P&&(G=P,_s=!0,Ds=!0)}if(Ht.needsLights&&(Un.state.sunShadowMap.length>0&&Se.setValue(W,"sunShadowMap",Un.state.sunShadowMap,ee),Un.state.directionalShadowMap.length>0&&Se.setValue(W,"directionalShadowMap",Un.state.directionalShadowMap,ee),Un.state.spotShadowMap.length>0&&Se.setValue(W,"spotShadowMap",Un.state.spotShadowMap,ee),Un.state.pointShadowMap.length>0&&Se.setValue(W,"pointShadowMap",Un.state.pointShadowMap,ee)),J.isSkinnedMesh){Se.setOptional(W,J,"bindMatrix"),Se.setOptional(W,J,"bindMatrixInverse");let Ve=J.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Se.setValue(W,"boneTexture",Ve.boneTexture,ee))}J.isBatchedMesh&&(Se.setOptional(W,J,"batchingTexture"),Se.setValue(W,"batchingTexture",J._matricesTexture,ee),Se.setOptional(W,J,"batchingIdTexture"),Se.setValue(W,"batchingIdTexture",J._indirectTexture,ee),Se.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&Se.setValue(W,"batchingColorTexture",J._colorsTexture,ee));let mi=et.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&B.update(J,et,Cn),(_s||Ht.receiveShadow!==J.receiveShadow)&&(Ht.receiveShadow=J.receiveShadow,Se.setValue(W,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&V.environment!==null&&(Mn.envMapIntensity.value=V.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=Aw()),_s){if(Se.setValue(W,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&rx(Mn,Ds),At&&$.fog===!0&&bt.refreshFogUniforms(Mn,At),bt.refreshMaterialUniforms(Mn,$,Z,tt,w.state.transmissionRenderTarget[P.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Ve=v,hn=0;for(let Ci of w.state.lightProbeGridArray)Ci.texture!==null&&(Ve.textures[hn]=Ci.texture,Ve.min[hn]=Ci.boundingBox.min,Ve.max[hn]=Ci.boundingBox.max,Ve.resolution[hn]=Ci.resolution,Ve.intensity[hn]=Ci.intensity,hn++);for(let Ci in Ve)Ve[Ci].length=hn;Mn.probesSH.value=Ve.textures,Mn.probesMin.value=Ve.min,Mn.probesMax.value=Ve.max,Mn.probesResolution.value=Ve.resolution,Mn.probesIntensity.value=Ve.intensity}fa.upload(W,np(Ht),Mn,ee)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(fa.upload(W,np(Ht),Mn,ee),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Se.setValue(W,"center",J.center),Se.setValue(W,"modelViewMatrix",J.modelViewMatrix),Se.setValue(W,"normalMatrix",J.normalMatrix),Se.setValue(W,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){let Ve=$.uniformsGroups;for(let hn=0,Ci=Ve.length;hn<Ci;hn++){let rp=Ve[hn];It.update(rp,Cn),It.bind(rp,Cn)}}return Cn}function rx(P,V){P.ambientLightColor.needsUpdate=V,P.sunLights.needsUpdate=V,P.sunLightShadows.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function ax(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(P,V,et){let $=Zt.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Zt.get(P.texture).__webglTexture=V,Zt.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:et,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){let et=Zt.get(P);et.__webglFramebuffer=V,et.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,et=0){F=P,k=V,L=et;let $=null,J=!1,At=!1;if(P){let Rt=Zt.get(P);if(Rt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(W.FRAMEBUFFER,Rt.__webglFramebuffer),q.copy(P.viewport),X.copy(P.scissor),Q=P.scissorTest,St.viewport(q),St.scissor(X),St.setScissorTest(Q),O=-1;return}else if(Rt.__webglFramebuffer===void 0)ee.setupRenderTarget(P);else if(Rt.__hasExternalTextures)ee.rebindTextures(P,Zt.get(P.texture).__webglTexture,Zt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let te=P.depthTexture;if(Rt.__boundDepthTexture!==te){if(te!==null&&Zt.has(te)&&(P.width!==te.image.width||P.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(P)}}let kt=P.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(At=!0);let jt=Zt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(jt[V])?$=jt[V][et]:$=jt[V],J=!0):P.samples>0&&ee.useMultisampledRTT(P)===!1?$=Zt.get(P).__webglMultisampledFramebuffer:Array.isArray(jt)?$=jt[et]:$=jt,q.copy(P.viewport),X.copy(P.scissor),Q=P.scissorTest}else q.copy(_t).multiplyScalar(Z).round(),X.copy(wt).multiplyScalar(Z).round(),Q=Vt;if(et!==0&&($=E),St.bindFramebuffer(W.FRAMEBUFFER,$)&&St.drawBuffers(P,$),St.viewport(q),St.scissor(X),St.setScissorTest(Q),J){let Rt=Zt.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,Rt.__webglTexture,et)}else if(At){let Rt=V;for(let kt=0;kt<P.textures.length;kt++){let jt=Zt.get(P.textures[kt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+kt,jt.__webglTexture,et,Rt)}}else if(P!==null&&et!==0){let Rt=Zt.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rt.__webglTexture,et)}O=-1};function sp(P){let V=Zt.get(P);return(V.__readFormat!==P.format||V.__readType!==P.type)&&(V.__readFormat=P.format,V.__readType=P.type,V.__formatReadable=Ue.textureFormatReadable(P.format),V.__typeReadable=Ue.textureTypeReadable(P.type)),V}this.readRenderTargetPixels=function(P,V,et,$,J,At,Bt,Rt=0){if(!(P&&P.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Bt!==void 0&&(kt=kt[Bt]),Array.isArray(kt)&&(kt=kt[0]),kt){let jt=St.getBoundFramebuffer(W.READ_FRAMEBUFFER);St.bindFramebuffer(W.READ_FRAMEBUFFER,kt);try{let te=P.textures[Rt],Me=te.format,Wt=te.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Rt);let ye=sp(te);if(ye.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-$&&et>=0&&et<=P.height-J&&W.readPixels(V,et,$,J,Mt.convert(Me),Mt.convert(Wt),At)}finally{St.bindFramebuffer(W.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(P,V,et,$,J,At,Bt,Rt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Zt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Bt!==void 0&&(kt=kt[Bt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(V>=0&&V<=P.width-$&&et>=0&&et<=P.height-J){let jt=St.getBoundFramebuffer(W.READ_FRAMEBUFFER);St.bindFramebuffer(W.READ_FRAMEBUFFER,kt);let te=P.textures[Rt],Me=te.format,Wt=te.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Rt);let ye=sp(te);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Je),W.bufferData(W.PIXEL_PACK_BUFFER,At.byteLength,W.STREAM_READ),W.readPixels(V,et,$,J,Mt.convert(Me),Mt.convert(Wt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(W.READ_FRAMEBUFFER,jt);let Be=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Fm(W,Be,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Je),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,At),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Je),W.deleteSync(Be),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,et=0){let $=Math.pow(2,-et),J=Math.floor(P.image.width*$),At=Math.floor(P.image.height*$),Bt=V!==null?V.x:0,Rt=V!==null?V.y:0;ee.setTexture2D(P,0),St.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,et,0,0,Bt,Rt,J,At),St.unbindTexture()},this.copyTextureToTexture=function(P,V,et=null,$=null,J=0,At=0){let Bt,Rt,kt,jt,te,Me,Wt,ye,Je,Be=P.isCompressedTexture?P.mipmaps[At]:P.image;if(et!==null)Bt=et.max.x-et.min.x,Rt=et.max.y-et.min.y,kt=et.isBox3?et.max.z-et.min.z:1,jt=et.min.x,te=et.min.y,Me=et.isBox3?et.min.z:0;else{let Se=Math.pow(2,-J);Bt=Math.floor(P.width*Se),Rt=Math.floor(P.height*Se),P.isDataArrayTexture?kt=Be.depth:P.isData3DTexture?kt=Math.floor(Be.depth*Se):kt=1,jt=0,te=0,Me=0}$!==null?(Wt=$.x,ye=$.y,Je=$.z):(Wt=0,ye=0,Je=0);let Fe=Mt.convert(V.format),Rn=Mt.convert(V.type),Ht;V.isData3DTexture?(ee.setTexture3D(V,0),Ht=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ee.setTexture2DArray(V,0),Ht=W.TEXTURE_2D_ARRAY):(ee.setTexture2D(V,0),Ht=W.TEXTURE_2D),St.activeTexture(W.TEXTURE0),St.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),St.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),St.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let Un=St.getParameter(W.UNPACK_ROW_LENGTH),Re=St.getParameter(W.UNPACK_IMAGE_HEIGHT),Ns=St.getParameter(W.UNPACK_SKIP_PIXELS),Cn=St.getParameter(W.UNPACK_SKIP_ROWS),ol=St.getParameter(W.UNPACK_SKIP_IMAGES);St.pixelStorei(W.UNPACK_ROW_LENGTH,Be.width),St.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Be.height),St.pixelStorei(W.UNPACK_SKIP_PIXELS,jt),St.pixelStorei(W.UNPACK_SKIP_ROWS,te),St.pixelStorei(W.UNPACK_SKIP_IMAGES,Me);let _s=P.isDataArrayTexture||P.isData3DTexture,Ds=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){let Se=Zt.get(P),Mn=Zt.get(V),mi=Zt.get(Se.__renderTarget),Ve=Zt.get(Mn.__renderTarget);St.bindFramebuffer(W.READ_FRAMEBUFFER,mi.__webglFramebuffer),St.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let hn=0;hn<kt;hn++)_s&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Zt.get(P).__webglTexture,J,Me+hn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Zt.get(V).__webglTexture,At,Je+hn)),W.blitFramebuffer(jt,te,jt+Bt,te+Rt,Wt,ye,Wt+Bt,ye+Rt,W.DEPTH_BUFFER_BIT,W.NEAREST);St.bindFramebuffer(W.READ_FRAMEBUFFER,null),St.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Zt.has(P)){let Se=Zt.get(P),Mn=Zt.get(V);St.bindFramebuffer(W.READ_FRAMEBUFFER,R),St.bindFramebuffer(W.DRAW_FRAMEBUFFER,z);for(let mi=0;mi<kt;mi++)_s?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Se.__webglTexture,J,Me+mi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Se.__webglTexture,J),Ds?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mn.__webglTexture,At,Je+mi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mn.__webglTexture,At),J!==0?W.blitFramebuffer(jt,te,jt+Bt,te+Rt,Wt,ye,Wt+Bt,ye+Rt,W.COLOR_BUFFER_BIT,W.NEAREST):Ds?W.copyTexSubImage3D(Ht,At,Wt,ye,Je+mi,jt,te,Bt,Rt):W.copyTexSubImage2D(Ht,At,Wt,ye,jt,te,Bt,Rt);St.bindFramebuffer(W.READ_FRAMEBUFFER,null),St.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ds?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(Ht,At,Wt,ye,Je,Bt,Rt,kt,Fe,Rn,Be.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(Ht,At,Wt,ye,Je,Be.width,Be.height,kt,Fe,Be.data):W.texSubImage3D(Ht,At,Wt,ye,Je,Bt,Rt,kt,Fe,Rn,Be):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,At,Wt,ye,Bt,Rt,Fe,Rn,Be.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,At,Wt,ye,Be.width,Be.height,Fe,Be.data):W.texSubImage2D(W.TEXTURE_2D,At,Wt,ye,Bt,Rt,Fe,Rn,Be);St.pixelStorei(W.UNPACK_ROW_LENGTH,Un),St.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Re),St.pixelStorei(W.UNPACK_SKIP_PIXELS,Ns),St.pixelStorei(W.UNPACK_SKIP_ROWS,Cn),St.pixelStorei(W.UNPACK_SKIP_IMAGES,ol),At===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(Ht),St.unbindTexture()},this.initRenderTarget=function(P){Zt.get(P).__webglFramebuffer===void 0&&ee.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ee.setTextureCube(P,0):P.isData3DTexture?ee.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ee.setTexture2DArray(P,0):ee.setTexture2D(P,0),St.unbindTexture()},this.resetState=function(){k=0,L=0,F=null,St.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var dh=class{constructor(){this.rt=new pn(4,4,{type:tn,samples:4}),this.k=new Si(-1,1,1,-1,0,1),this.sc=new es,this.v=new U,this.sila=0,this.m=new Gn({depthTest:!1,depthWrite:!1,uniforms:{t:{value:this.rt.texture},c:{value:new ft(.5,.5)},s:{value:0},asp:{value:1.6},rol:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D t; uniform vec2 c; uniform float s, asp, rol;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec2 d = u-c; float r = length(d*vec2(asp,1.)); vec2 q = (u-vec2(.5,-.05))*vec2(asp*.95,1.05); float reka = smoothstep(.30,.52,length(q)); float w = smoothstep(.16,.95,r)*s*reka;
  vec3 k = vec3(0.); if (w < .002) k = texture2D(t,u).rgb; else { float j = h(gl_FragCoord.xy)-.5; for (int i=0;i<10;i++) { float a = (float(i)+j)/9.-.5; k += min(texture2D(t, u - d*w*a).rgb, vec3(6.)); } k /= 10.; }
  vec2 e = u-.5; k *= 1.-dot(e,e)*(.30+.5*s); float g = dot(k,vec3(.2126,.7152,.0722)); k = mix(vec3(g), k, 1.10); gl_FragColor = vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.sc.add(new zt(new ti(2,2),this.m))}rozmiar(t){let e=t.domElement.width,n=t.domElement.height;this.rt.setSize(e,n),this.m.uniforms.asp.value=e/n}rysuj(t,e,n,i,r,a=0){let l=r&&!i.upadek?Math.min(.3,Math.max(0,(i.v-7)/16)*.26)*(1-.45*a):0;this.sila+=(l-this.sila)*.08;let o=this.v.set(Math.cos(i.th),i.spadek*.8,Math.sin(i.th)).multiplyScalar(60).add(n.position).project(n),c=this.m.uniforms;o.z<1&&c.c.value.set(Math.min(1.1,Math.max(-.1,o.x*.5+.5)),Math.min(.9,Math.max(.2,o.y*.5+.5))),c.s.value=this.sila,t.setRenderTarget(this.rt),t.render(e,n),t.setRenderTarget(null),t.render(this.sc,this.k)}};var fh=class extends Mo{constructor(t){super(t),this.type=tn}parse(t){let a=function(S,T){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(T||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(T||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(T||""))}},u=function(S,T,A){T=T||1024;let N=S.pos,E=-1,R=0,z="",k=String.fromCharCode.apply(null,new Uint16Array(S.subarray(N,N+128)));for(;0>(E=k.indexOf(`
`))&&R<T&&N<S.byteLength;)z+=k,R+=k.length,N+=128,k=String.fromCharCode.apply(null,new Uint16Array(S.subarray(N,N+128)));return-1<E?(A!==!1&&(S.pos+=R+E+1),z+k.slice(0,E)):!1},d=function(S){let T=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,E=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,R={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},z,k;for((S.pos>=S.byteLength||!(z=u(S)))&&a(1,"no header found"),(k=z.match(T))||a(3,"bad initial token"),R.valid|=1,R.programtype=k[1],R.string+=z+`
`;z=u(S),z!==!1;){if(R.string+=z+`
`,z.charAt(0)==="#"){R.comments+=z+`
`;continue}if((k=z.match(A))&&(R.gamma=parseFloat(k[1])),(k=z.match(C))&&(R.exposure=parseFloat(k[1])),(k=z.match(N))&&(R.valid|=2,R.format=k[1]),(k=z.match(E))&&(R.valid|=4,R.height=parseInt(k[1],10),R.width=parseInt(k[2],10)),R.valid&2&&R.valid&4)break}return R.valid&2||a(3,"missing format specifier"),R.valid&4||a(3,"missing image size specifier"),R},f=function(S,T,A){let C=T;if(C<8||C>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);C!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");let N=new Uint8Array(4*T*A);N.length||a(4,"unable to allocate buffer space");let E=0,R=0,z=4*C,k=new Uint8Array(4),L=new Uint8Array(z),F=A;for(;F>0&&R<S.byteLength;){R+4>S.byteLength&&a(1),k[0]=S[R++],k[1]=S[R++],k[2]=S[R++],k[3]=S[R++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=C)&&a(3,"bad rgbe scanline format");let O=0,G;for(;O<z&&R<S.byteLength;){G=S[R++];let X=G>128;if(X&&(G-=128),(G===0||O+G>z)&&a(3,"bad scanline data"),X){let Q=S[R++];for(let H=0;H<G;H++)L[O++]=Q}else L.set(S.subarray(R,R+G),O),O+=G,R+=G}let q=C;for(let X=0;X<q;X++){let Q=0;N[E]=L[X+Q],Q+=C,N[E+1]=L[X+Q],Q+=C,N[E+2]=L[X+Q],Q+=C,N[E+3]=L[X+Q],E+=4}F--}return N},p=function(S,T,A,C){let N=S[T+3],E=Math.pow(2,N-128)/255;A[C+0]=S[T+0]*E,A[C+1]=S[T+1]*E,A[C+2]=S[T+2]*E,A[C+3]=1},x=function(S,T,A,C){let N=S[T+3],E=Math.pow(2,N-128)/255;A[C+0]=Rs.toHalfFloat(Math.min(S[T+0]*E,65504)),A[C+1]=Rs.toHalfFloat(Math.min(S[T+1]*E,65504)),A[C+2]=Rs.toHalfFloat(Math.min(S[T+2]*E,65504)),A[C+3]=Rs.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let g=d(m),M=g.width,y=g.height,v=f(m.subarray(m.pos),M,y),b,w,_;switch(this.type){case mn:_=v.length/4;let S=new Float32Array(_*4);for(let A=0;A<_;A++)p(v,A*4,S,A*4);b=S,w=mn;break;case tn:_=v.length/4;let T=new Uint16Array(_*4);for(let A=0;A<_;A++)x(v,A*4,T,A*4);b=T,w=tn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:y,data:b,header:g.string,gamma:g.gamma,exposure:g.exposure,type:w,colorSpace:bn,minFilter:Ce,magFilter:Ce,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Ye=(s,t,e)=>Math.min(e,Math.max(t,s)),ph=class{constructor(t,e,n){this.d=t,this.n=t.length/7,this.meta=e,this.agrafki=n}wez(t,e={}){t=Ye(t,0,this.n-1.001);let n=Math.floor(t),i=t-n,r=this.d,a=n*7,l=a+7,o=c=>r[a+c]+(r[l+c]-r[a+c])*i;return e.x=o(0),e.y=o(1),e.z=o(2),e.th=o(3),e.k=o(4),e.hw=o(5),e.bank=o(6),e.spadek=r[l+1]-r[a+1],e}punkt(t,e,n={}){return this.wez(t,n),n.px=n.x-Math.sin(n.th)*e,n.pz=n.z+Math.cos(n.th)*e,n.py=n.y+n.bank*e,n}rzut(t,e,n,i=14){let r=1e9,a=0,l=this.d,o=Math.max(0,Math.floor(n-i)),c=Math.min(this.n-2,Math.ceil(n+i));for(let x=o;x<=c;x++){let m=(l[x*7]-t)**2+(l[x*7+2]-e)**2;m<r&&(r=m,a=x)}let h=Ye(a,1,this.n-2),u=Math.cos(l[h*7+3]),d=Math.sin(l[h*7+3]),f=t-l[h*7],p=e-l[h*7+2];return{s:h+Ye(f*u+p*d,-1,1),off:-f*d+p*u}}},qn={goral:{id:"goral",nazwa:"G\xF3ral",opis:"Lekki. Ucieka pod g\xF3r\u0119, w d\xF3\u0142 si\u0119 broni.",waga:68,cda:.293,tuck:.087,tempo:398,mocniej:.36,calosc:1.7,zapas:25,obroty:12,gora:5,dol:2},zjazdowiec:{id:"zjazdowiec",nazwa:"Zjazdowiec",opis:"Ci\u0119\u017Cki i szybki. Przetrwaj podjazd, odr\xF3b w d\xF3\u0142.",waga:86,cda:.26,tuck:.1,tempo:450,mocniej:.34,calosc:1.72,zapas:23.5,obroty:18,gora:2,dol:5},wszechstronny:{id:"wszechstronny",nazwa:"Wszechstronny",opis:"Bez s\u0142abych stron. Liczy si\u0119 chwila ataku.",waga:78,cda:.29,tuck:.095,tempo:432,mocniej:.35,calosc:1.7,zapas:24,obroty:14.5,gora:3,dol:3}},A0=12,Gd=.38,mh=()=>({nogi:1,sufit:1,glebia:0,bomba:0,pusto:!1});function Vd(s,t,e,n,i,r,a,l){let o,c=()=>{t.bomba=t.glebia<.04?0:4+(A0-4)*t.glebia,t.sufit=Math.max(.7,t.sufit-.3*t.glebia),t.glebia=0};return t.glebia>0&&!n&&c(),t.bomba>0?(t.bomba=Math.max(0,t.bomba-l),o=n||e>0?.65*Math.min(1,n?1:e*2):0):n?(o=s.calosc,t.nogi<=0&&(t.glebia+=l/A0,o-=.3*t.glebia,t.glebia>=1&&(t.glebia=1,c()))):(o=e<=.5?e*2:1+(e-.5)*2*s.mocniej*(.5+.5*Math.min(1,t.nogi/.25)),t.pusto&&(o=Math.min(o,.8))),o=Math.min(o,i)*Ye(1-(a-s.obroty)/6,0,1),t.nogi=Ye(t.nogi+l*(o>1.01?-(((o-1)/.35)**1.3)/s.zapas:.0105*(1-o)+.011*r-.0016*o*(1-r)),0,t.sufit),t.pusto=t.nogi<(t.pusto?.2:.004),o*s.tempo}var Rw={szybko:9,wolno:1.4,prog:.35,powrot:3.2,kontra:12,w0:14};function gh(s,t){for(let e of s.tlum||[])if(t>e.od-15&&t<e.do)return t<e.od?e.pol+(e.od-t)*.12:e.pol;return 0}var Wd=(s,t,e)=>t<.03?0:Ye((e?50:56)+s*4.4+(t-1)*(e?12:34),48,118),Ho=class{constructor(t,e=null){this.dr=t,this.p={},this.typ=(typeof e=="string"?qn[e]:e)||null,this.reset(4)}reset(t,e=1.4){let n=this.typ&&this.upadek?{nogi:this.nogi,sufit:this.sufit}:null,i=this.dr.punkt(t,e,this.p);Object.assign(this,{x:i.px,y:i.py,z:i.pz,th:i.th,s:t,off:e,v:2,fi:0,dfi:0,przod:0,tyl:0,tuck:0,...mh(),puls:96,poslizg:0,uniesienie:0,trzesie:0,korba:0,moc:0,upadek:null,kolo:null,naKole:null,hol:0,zaKolem:0,proca:0,kadencja:0,stojka:!1,stoi:0,spadek:i.spadek,blokTyl:!1,granP:.7,granT:.9,oslona:0,ster:0,ax:0,otarcie:0,klepie:0},n)}krok(t,e){if(this.upadek)return;let n=this.dr,i=n.wez(this.s,this.p),r=Math.max(this.v,.01),a=Math.abs(this.off)-i.hw,l=a>0,o=l?.75:1.12,c=(tt,Z,rt,yt)=>tt+Ye(Z-tt,-yt*t,rt*t);this.przod=c(this.przod,e.przod,this.przod<.72?2.4:.3,7),this.tyl=c(this.tyl,e.tyl,this.tyl<.6?2.6:.42,7),this.tuck=c(this.tuck,e.tuck&&e.przod+e.tyl<.1&&!(this.typ&&e.pedal>0&&r<this.typ.obroty+2)?1:0,2.6,4);let h=Math.atan(i.spadek),u=Math.cos(h),d=this.typ,f=d?d.waga:80,p=(d?d.cda-d.tuck*this.tuck:.29-.095*this.tuck)*(1-(d?Gd+.1*this.hol:.32)*this.oslona),x=.5*1*p*r*r/f,m=0;d?m=this.pedaluj(d,t,e,r,i.spadek):e.pedal>0&&this.tuck<.5&&Math.abs(this.fi)<.42&&(m=330*e.pedal*(.35+.65*this.nogi)*Ye(1-(r-16)/6,0,1)),this.moc=m,d||(this.nogi=Ye(this.nogi+t*(m>20?-.035*m/330:.022+.02*this.tuck),0,1)),this.puls+=((m>20?d&&m<d.tempo*1.03?156:172:118)+r*1.1+(this.przod+this.tyl)*6-this.puls)*t*.09;let g=Math.min(m/Math.max(r,2.5)/f,3.2);d?(this.stoi+=((this.stojka?1:0)-this.stoi)*Math.min(1,t*4),this.kadencja+=(Wd(r,m/d.tempo,this.stojka)-this.kadencja)*Math.min(1,t*6),this.korba+=t*this.kadencja/60*Math.PI*2):m>20&&(this.korba+=t*Ye(r/2.1/2.6,.7,2)*Math.PI*2);let M=r*r*Math.abs(i.k)*.6,y=Math.sqrt(Math.max(.12,1-(Math.min(M,o*9.81)/(o*9.81))**2)),v=this.przod*7.8,b=o*9.81*.98*y,w=this.tyl*4.6,_=Ye(1-v/(9.81*.78),.06,1),S=o*9.81*.46*_,T=this.przod>.3;this.blokTyl=!T&&w>S&&r>1.5&&this.tyl>.1,w=Math.min(w,this.blokTyl?S*.72:S),v>b?(this.nadP=(this.nadP||0)+t,v=b):this.nadP=0;let A=-9.81*Math.sin(h)*(d&&h>0?1-.18*this.hol:1)+g-x-.005*9.81*u*(l?7:1)-(r>.05?v+w:0);this.ax=A,this.v=Math.max(d&&h>0&&this.przod+this.tyl<.1?Math.min(1.5,this.v+t):0,this.v+A*t);let C=5.5*u+9.81*Math.sin(h)*.45+3.3*this.tyl,N=v-C;if(this.uniesienie=Ye(this.uniesienie+(N>0?N*.42:N*.9-1.4)*t,0,1.2),this.uniesienie>.95&&r>2)return this.padnij("Przez kierownic\u0119","Sam przedni przewraca. Oba naraz s\u0105 bezpieczne.");this.granP=Math.min(C/7.8,Math.abs(this.fi)>.4?b/7.8:1.2),this.granT=T?1.2:S/4.6;let E=Math.atan(o*.98);this.akt=Math.abs(e.skret)>.1?1:Math.max(0,(this.akt??1)-t/6);let R=Rw,z=e.skret,k=this.ster,L;e.wprost?L=14:z*k<0||Math.abs(k)<.001&&z?L=R.kontra:Math.abs(z)<Math.abs(k)?L=R.powrot:L=Math.abs(k)<R.prog?R.szybko:R.wolno,this.ster+=Ye(z-k,-L*t,L*t);let F=Ye(.16+r*.075,.2,E),O=this.ster*F,G=Ye(R.w0-r*.13,5,14);this.dfi+=((O-this.fi)*G*G-2*.92*G*this.dfi)*t,this.fi+=this.dfi*t;let q=9.81*Math.tan(this.fi)/Math.max(r*r,5.2);q=Ye(q,-.3,.3);let X=r*r*Math.abs(q),Q=Math.hypot(X,l?A*.6:v*.9)/(o*9.81);if(this.poslizg+=((Q>.97?(Q-.97)*5:0)+(this.blokTyl?.2+Math.abs(this.fi)*1.4:0)-this.poslizg*2.6)*t,this.nadP>.9&&Math.abs(this.fi)>.5)return this.padnij("Uciek\u0142o przednie ko\u0142o","W pochyleniu nie dokr\u0119caj przedniego.");if(this.poslizg>.95)return this.padnij(this.blokTyl?"Zarzuci\u0142o ty\u0142":"Zabrak\u0142o przyczepno\u015Bci",this.blokTyl?"Tylny si\u0119 zablokowa\u0142. Hamuj przed zakr\u0119tem.":"Za szybko w zakr\u0119t.");this.th+=r*q*(1-.35*Ye(this.poslizg,0,1))*t,this.x+=Math.cos(this.th)*r*t,this.z+=Math.sin(this.th)*r*t;let H=n.rzut(this.x,this.z,this.s);this.s=H.s,this.off=H.off;let j=n.punkt(this.s,this.off,this.p);if(this.spadek=j.spadek,this.y=j.py,this.trzesie=l?Ye(r/14,0,1):Ye((r-11)/34,0,.4),this.otarcie=Math.max(0,this.otarcie-t*3),this.typ){let tt=gh(n,this.s),Z=Math.sign(this.off),rt=tt?Math.abs(this.off)-(tt-.3):0;if(this.klepie=Ye(this.klepie+(rt>0?5:-2.5)*t,0,1),rt>0){let yt=Math.min(rt,(.6+rt*5)*t),_t=Math.atan2(Math.sin(this.th-j.th),Math.cos(this.th-j.th));this.x+=Math.sin(j.th)*yt*Z,this.z-=Math.cos(j.th)*yt*Z,this.off-=yt*Z,_t*Z>0&&(this.th-=_t*Math.min(1,5*t)),this.v*=1-Math.min(.5,.12+rt*.5)*t}}let nt=j.hw+.55-.25;if(Math.abs(this.off)>nt){let tt=Math.sign(this.off),Z=this.th-j.th;Z=Math.atan2(Math.sin(Z),Math.cos(Z));let rt=r*Math.sin(Z)*tt;if(rt>7.2)return this.padnij(this.scena?.(this.s,tt)||"Poza drog\u0105","Hamuj wcze\u015Bniej, na prostej.",tt);let yt=n.punkt(this.s,nt*tt*.995);this.x=yt.px,this.z=yt.pz,this.th=j.th+Math.min(0,Z*tt)*tt,this.v*=1-Ye(1.5*t+Math.max(0,rt)*.045,0,.3),this.otarcie=1,this.fi*tt>0&&(this.fi*=.9,this.dfi=0)}}pedaluj(t,e,n,i,r){let a=r>0||i<6.6,l=Ye(n.pedal,0,1),o=!!n.calosc,c=9;n.calosc===void 0&&(l=l?1:a?.5:0),(n.przod+n.tyl>.1||this.przod+this.tyl>.25||Math.abs(this.fi)>(a?.85:.42)||!a&&this.tuck>.5)&&(l=0,a||(o=!1)),this.kolo&&!o&&l<=.56&&r>-.03&&(c=Ye(1-(i-this.kolo.v-(this.kolo.m-3.4)*.6)*1.6,0,1)),this.stojka=o&&this.bomba<=0;let h=Vd(t,this,l,o,c,this.oslona*(1+this.hol),i,e);return this.oslona>.6?this.zaKolem+=e:this.oslona<.35&&(this.zaKolem>2&&r>.02&&(this.proca=2.5),this.zaKolem=0),this.proca>0&&(this.proca-=e,h>20&&(h+=t.tempo*.12)),h}padnij(t,e,n=0){this.upadek={co:t,rada:e,strona:n,v:this.v,t:0}}};function Gi(s,t,e=5.6,n=3.2){let i=40,r={};for(let a=0;a<110;a+=3){s.wez(t+a,r);let l=Math.sqrt(e/Math.max(Math.abs(r.k)*.86,.003));i=Math.min(i,Math.sqrt(l*l+2*n*Math.max(0,a-3)))}return i}var Go=(s,t,e)=>new U(s,t,e),I0=(s,t)=>{let e=new Kt;return e.setAttribute("position",new Gt(s,3)),e.setIndex(t),e.computeVertexNormals(),e},R0=new Ut({color:10986394,roughness:.92,side:de}),C0=new Ut({color:5597564,roughness:.5,metalness:.4});function P0(s,t,e,n){let i=s.droga,r={},a=[],l=[],o=w=>{let _=w.hw;return[[-_-1.5,-1.25],[-_-1.5,.2],[-_-.12,.2],[-_-.02,-.02],[-_-.02,-.25],[_+.02,-.25],[_+.02,-.02],[_+.12,.2],[_+1.5,.2],[_+1.5,-1.25]]},c=0,h=10;for(let w=Math.floor(e)-2;w<=Math.ceil(n)+2;w++,c++){i.wez(w,r);for(let[_,S]of o(r))a.push(r.x-Math.sin(r.th)*_,r.y+S,r.z+Math.cos(r.th)*_);if(c)for(let _=0;_<h;_++){if(_===4)continue;let S=(c-1)*h+_,T=(c-1)*h+(_+1)%h;l.push(S,T,S+h,T,T+h,S+h)}}let u=new zt(I0(a,l).toNonIndexed(),R0);u.geometry.computeVertexNormals(),u.castShadow=u.receiveShadow=!0,t.add(u);let d=2,f=Math.floor((n-e)/d)+1,p=new je(new ke(.06,1.1,.06),C0,f*2),x=new je(new ke(d+.02,.05,.05),C0,f*8),m=new Ft,g=new Ee,M=new on(0,0,0,"YXZ"),y=Go(1,1,1),v=0,b=0;for(let w=0;w<f;w++)for(let _ of[-1,1]){let S=e+w*d;i.wez(S,r);let T=_*(r.hw+1.35),A=r.x-Math.sin(r.th)*T,C=r.z+Math.cos(r.th)*T;g.setFromEuler(M.set(0,-r.th,Math.atan(r.spadek))),p.setMatrixAt(v++,m.compose(Go(A,r.y+.75,C),g,y));for(let N of[.45,.72,.99,1.3])x.setMatrixAt(b++,m.compose(Go(A+Math.cos(r.th)*d/2,r.y+N+r.spadek*d/2,C+Math.sin(r.th)*d/2),g,y))}for(let w of[p,x])w.castShadow=!0,w.frustumCulled=!1,t.add(w);for(let w=e+24;w<n-12;w+=27){i.wez(w,r);let _=s.wys(r.x,r.z)-1,S=r.y-1.1-_;if(S<1.5)continue;let T=new zt(new ke(1.3,S,r.hw*1.5),R0);T.position.set(r.x,_+S/2,r.z),T.rotation.y=-r.th,T.castShadow=T.receiveShadow=!0,t.add(T)}}function L0(s,t){let e=s.j.siatki[0],n=s.d.woda,i=s.H[0],r=[],a=[],l=new Map,o=(u,d)=>{let f=u*e.nx+d,p=l.get(f);return p===void 0&&(l.set(f,p=r.length/3),r.push(e.x+d*e.d,i[f]+.14,e.z+u*e.d)),p};for(let u=0;u<e.nz-1;u++)for(let d=0;d<e.nx-1;d++)if(n[u*e.nx+d]){let f=o(u,d),p=o(u+1,d),x=o(u,d+1),m=o(u+1,d+1);a.push(f,p,m,f,m,x)}if(!a.length)return;let c=new Kt;c.setAttribute("position",new Gt(r,3)),c.setAttribute("normal",new Gt(r.map((u,d)=>d%3===1?1:0),3)),c.setIndex(a);let h=new zt(c,new Ut({color:3363148,roughness:.14,metalness:.1}));h.receiveShadow=!0,t.add(h)}function z0(s,t,e,n,i,r,a){let l=[],o=[],c=0;for(let u=1;u<t.length;u++){let[d,f]=t[u-1],[p,x]=t[u],m=Math.hypot(p-d,x-f),g=(p-d)/m,M=(x-f)/m;for(let y=0;y<m;y+=4){let v=d+g*y,b=f+M*y,w=s.wys(v,b)+n;for(let _ of[-1,1])l.push(v-M*(e+_*i),w,b+g*(e+_*i));if(c++){let _=(c-2)*2;o.push(_,_+2,_+1,_+1,_+2,_+3)}}}if(c<2)return;let h=new zt(I0(l,o),r);h.receiveShadow=!0,a.add(h)}function k0(s,t){let e=s.j.siatki[0],n=new Ut({color:7037271,roughness:1,side:de}),i=new Ut({color:7297612,roughness:.45,metalness:.7,side:de});for(let r of s.j.tory){let a=r.filter(([l,o])=>l>e.x+5&&o>e.z+5&&l<e.x+(e.nx-5)*e.d&&o<e.z+(e.nz-5)*e.d);if(!(a.length<2)){z0(s,a,0,.12,1.7,n,t);for(let l of[-.72,.72])z0(s,a,l,.3,.05,i,t)}}}function N0(s,t){let e=s.j.slupy;if(!e.length)return;let n=new je(new wn(.11,.16,9,8).translate(0,4.2,0),new Ut({color:9209208,roughness:.95}),e.length),i=new Ft,r=[];e.forEach(([a,l],o)=>n.setMatrixAt(o,i.makeTranslation(a,s.wys(a,l),l))),n.castShadow=!0,n.frustumCulled=!1,t.add(n);for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++){let o=Math.hypot(e[a][0]-e[l][0],e[a][1]-e[l][1]);if(o<15||o>62)continue;let c=Go(e[a][0],s.wys(...e[a])+8.4,e[a][1]),h=Go(e[l][0],s.wys(...e[l])+8.4,e[l][1]);for(let u=0;u<8;u++)for(let d of[u/8,(u+1)/8]){let f=c.clone().lerp(h,d);r.push(f.x,f.y-4*d*(1-d)*.9,f.z)}}r.length&&t.add(new ns(new Kt().setAttribute("position",new Gt(r,3)),new Ni({color:2106410,transparent:!0,opacity:.7})))}function cr(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},l=s[0].morphTargetsRelative,o=new Kt;o.morphTargetsRelative=l;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}o.setIndex(u)}for(let h in r){let u=D0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=D0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function D0(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?mn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new Jt(a,e,n),o=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=o/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);l.setComponent(d+u,p,x)}}else a.set(h.array,o);o+=h.count*e}return i!==void 0&&(l.gpuType=i),l}var Cw=new Float64Array(1),_T=new Int32Array(Cw.buffer);function qd(s,t){if(t===xd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===ha||t===No){let e=s.getIndex();if(e===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);s.setIndex(r),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===ha)for(let r=1;r<=n;r++)i.push(e.getX(0)),i.push(e.getX(r)),i.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(e.getX(r)),i.push(e.getX(r+1)),i.push(e.getX(r+2))):(i.push(e.getX(r+2)),i.push(e.getX(r+1)),i.push(e.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var We=s=>{let t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)};var xa=(s,t,e,n=!0)=>{let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"));let r=new Ge(i);return r.colorSpace=pe,r.anisotropy=4,n&&(r.wrapS=r.wrapT=Pn),r},zw=s=>new xt(s),Ti=class{constructor(t){this.T=t,this.P=[],this.N=[],this.L=[],this.U=[],this.C=[],this.I=[]}czw(t,e,n,i,r,a,l=[1,1,1]){let{P:o,N:c,L:h,U:u,C:d,I:f}=this,p=o.length/3,x=this.T.swiatlo(t[0]+r[0]*1.2,t[2]+r[2]*1.2),m=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],g=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],M=(m[1]*g[2]-m[2]*g[1])*r[0]+(m[2]*g[0]-m[0]*g[2])*r[1]+(m[0]*g[1]-m[1]*g[0])*r[2];for(let[y,v]of[t,e,n,i].entries())o.push(...v),c.push(...r),h.push(x[0],Math.max(x[1],130)),u.push(a[y*2],a[y*2+1]),d.push(...l);return M>0?f.push(p,p+1,p+2,p+1,p+3,p+2):f.push(p,p+2,p+1,p+1,p+2,p+3),p}siatka(t,e,n=!0){if(!this.I.length)return;let i=new Kt,r=(l,o,c,h)=>i.setAttribute(l,new Jt(o,c,h));r("position",new Float32Array(this.P),3),r("normal",new Float32Array(this.N),3),r("aL",new Uint8Array(this.L),2,!0),r("uv",new Float32Array(this.U),2),r("color",new Float32Array(this.C),3),i.setIndex(this.I),i.computeBoundingSphere();let a=new zt(i,t);return a.castShadow=n,a.receiveShadow=!0,a.matrixAutoUpdate=!1,e.add(a),a}};function U0(s,t,e,n,i){let r=xa(256,256,y=>{y.fillStyle="#b9b4a8",y.fillRect(0,0,256,256);for(let v=0;v<2600;v++){y.fillStyle=`rgba(${We(v)>.5?"255,250,240":"70,66,60"},${.03+We(v+.3)*.05})`;let b=1+We(v+.7)*7;y.fillRect(We(v*1.7)*256,We(v*2.3)*256,b,b*(1+We(v*3.1)*2))}y.fillStyle="rgba(50,46,40,.30)",y.fillRect(0,0,2,256);for(let v=0;v<9;v++){let b=We(v+40)*256;y.fillStyle="rgba(60,56,48,.10)",y.fillRect(b,0,3+We(v)*9,90+We(v+5)*160)}}),a=xa(512,512,y=>{y.fillStyle="#d8cfbd",y.fillRect(0,0,512,512),y.fillStyle="#8b857a",y.fillRect(0,236,512,14),y.fillStyle="#5a4634",y.fillRect(0,250,512,34),y.fillStyle="#efe7d4",y.font='700 24px "Barlow Condensed", sans-serif',y.fillText("SOUVENIR  \xB7  SPORT  \xB7  BAR",110,276),y.fillStyle="#23211f",y.fillRect(14,290,484,222);let v=["#c8322b","#e7b32f","#2f64b4","#f1efe8","#3a8a55","#d9668f","#1d1d20","#e2732c"];for(let b=0;b<2;b++)for(let w=0;w<17;w++){if(w>11&&w<15)continue;y.fillStyle=v[Math.floor(We(w*3.7+b*11)*8)];let _=22+w*28;y.fillRect(_,306+b*92,20,62),y.fillRect(_-5,308+b*92,30,18)}y.fillStyle="#6d5a45";for(let b of[10,350,426,496])y.fillRect(b,286,7,226);y.fillStyle="#38485a",y.fillRect(357,300,69,212)}),l=i(new Ut({map:r,roughness:.95,vertexColors:!0,shadowSide:de}),"",{},{},"mur"),o=i(new Ut({map:a,roughness:.8,vertexColors:!0,shadowSide:de}),"",{},{},"mur"),c=new Ti(s),h=new Ti(s),u=new Ti(s),d=new Ti(s),f=new Ti(s);for(let y of s.j.sciany){let v=0,b=y.m===0?c:y.m===2?u:h,w=y.p,_=.42;for(let S=0;S<w.length-1;S++){let[T,A,C,N,E,R]=w[S],[z,k,L,F,O,G]=w[S+1],q=Math.hypot(z-T,k-A),X=[-(E+O)/2,0,-(R+G)/2],Q=.06,H=.92+.1*We(S+y.p.length),j=.4,nt=y.m===2?v/5.4:v*_,tt=y.m===2?(v+q)/5.4:(v+q)*_,Z=y.m===2?[0,0,1,1]:[0,0,(N-C)*_,(F-L)*_];if(N-C<.5&&F-L<.5){v+=q;continue}let rt=y.m===2?C+.35:C,yt=y.m===2?L+.35:L,_t=y.m===0?[1.3,1.28,1.24]:[H,H,H];b.czw([T,rt,A],[z,yt,k],[T,N+Q,A],[z,F+Q,k],X,[nt,Z[0],tt,Z[1],nt,Z[2],tt,Z[3]],_t);let wt=(Y,it,ut)=>[w[Y][0]+w[Y][4]*it,ut,w[Y][1]+w[Y][5]*it];h.czw(wt(S,-.05,N+Q),wt(S+1,-.05,F+Q),wt(S,j,N+Q),wt(S+1,j,F+Q),[0,1,0],[nt,0,tt,0,nt,.2,tt,.2],[1.06,1.05,1.03]),h.czw(wt(S,-.05,N-.1),wt(S+1,-.05,F-.1),wt(S,-.05,N+Q),wt(S+1,-.05,F+Q),X,[nt,0,tt,0,nt,.1,tt,.1],[.98,.97,.95]);let Vt=Y=>{let[it,,ut]=wt(Y,3,0);return s.wys(it,ut)+.04};d.czw(wt(S,j,N+Q-.02),wt(S+1,j,F+Q-.02),wt(S,3,Vt(S)),wt(S+1,3,Vt(S+1)),[0,1,0],[0,0,0,0,0,0,0,0]),y.m===2&&f.czw(wt(S,.1,N),wt(S+1,.1,F),wt(S,.1,N+1.1),wt(S+1,.1,F+1.1),X,[v/2,0,(v+q)/2,0,v/2,1,(v+q)/2,1],[.8,.82,.84]),v+=q}}c.siatka(e,t),h.siatka(l,t),u.siatka(o,t),d.siatka(n,t,!1);let p=xa(256,128,y=>{y.clearRect(0,0,256,128),y.fillStyle="#c9ced1",y.fillRect(0,4,256,8),y.fillRect(0,112,256,6);for(let v=0;v<16;v++)y.fillRect(v*16+6,4,4,112);y.fillRect(0,0,8,128)}),x=i(new Ut({map:p,alphaTest:.4,side:de,roughness:.5,metalness:.4,vertexColors:!0}),"",{},{},"mur"),m={};for(let[y,v,b]of s.j.plotki||[])for(let w=v;w<b-1;w+=2.06){let _=.68+.05*We(w),S=.68+.05*We(w+9),T=[w,w+2.02].map((C,N)=>{s.droga.wez(C,m);let E=y*(m.hw+(N?S:_));return[m.x-Math.sin(m.th)*E,m.y+m.bank*E,m.z+Math.cos(m.th)*E]}),A=[Math.sin(m.th)*y,0,-Math.cos(m.th)*y];f.czw([T[0][0],T[0][1]+.06,T[0][2]],[T[1][0],T[1][1]+.06,T[1][2]],[T[0][0],T[0][1]+1.1,T[0][2]],[T[1][0],T[1][1]+1.1,T[1][2]],A,[0,0,1,0,0,1,1,1]);for(let C of T)f.czw([C[0]-A[0]*.3,C[1]+.03,C[2]-A[2]*.3],[C[0]+A[0]*.3,C[1]+.03,C[2]+A[2]*.3],[C[0]-A[0]*.3,C[1]+.09,C[2]-A[2]*.3],[C[0]+A[0]*.3,C[1]+.09,C[2]+A[2]*.3],[A[2],0,-A[0]],[.01,.1,.02,.1,.01,.8,.02,.8])}f.siatka(x,t);let g=new Ti(s),M={k:[.8,.72,.56],c:[.52,.03,.025],n:[.035,.09,.34]};for(let[y,v,b,w,_,S,T,A]of s.j.markizy||[]){let C=(k,L,F,O)=>[k+S*F,_+O,L+T*F],N=M[A],E=[S*.35,.94,T*.35],R=[S,0,T],z=[0,0,0,0,0,0,0,0];g.czw(C(y,v,2,2.2),C(b,w,2,2.2),C(y,v,.02,2.85),C(b,w,.02,2.85),E,z,N),g.czw(C(y,v,2,1.94),C(b,w,2,1.94),C(y,v,2,2.2),C(b,w,2,2.2),R,z,N.map(k=>k*.85))}g.siatka(i(new Ut({roughness:.9,side:de,vertexColors:!0}),"",{},{},"mur"),t)}function F0(s,t){let e=(x,m,g,M,y,v)=>{x.fillStyle="#f2eee2",x.fillRect(m-6,g-6,M+12,y+12);let b=x.createLinearGradient(0,g,0,g+y);if(b.addColorStop(0,"#5d7286"),b.addColorStop(1,"#26323e"),x.fillStyle=b,x.fillRect(m,g,M,y),x.fillStyle="#e9e4d6",x.fillRect(m+M/2-3,g,6,y),x.fillRect(m,g+y*.34,M,5),v){x.fillStyle="#5a3a26";for(let w of[m-44,m+M+8]){x.fillRect(w,g-4,36,y+8),x.fillStyle="#4a2f1f";for(let _=0;_<9;_++)x.fillRect(w+4,g+4+_*y/9,28,3);x.fillStyle="#5a3a26"}}},n=(x,m,g)=>{x.fillStyle="#ffffff",x.fillRect(0,0,m,g);for(let M=0;M<500;M++)x.fillStyle=`rgba(90,80,70,${.015+We(M)*.03})`,x.fillRect(We(M*1.3)*m,We(M*2.9)*g,2+We(M*4)*14,2+We(M*5)*9)},i=xa(256,256,x=>{n(x,256,256),e(x,84,70,88,118,!0)}),r=xa(256,256,x=>{n(x,256,256),x.fillStyle="#8d877c",x.fillRect(0,206,256,50),e(x,62,52,132,138,!1)}),a=x=>(x.wrapT=dn,x),l=new Ut({map:i,roughness:.9,vertexColors:!0}),o=new Ut({map:a(r),roughness:.9,vertexColors:!0}),c=new Ut({roughness:.72,metalness:.1,vertexColors:!0,side:de}),h={"Hotel Genziana":14464151,"Hotel Passo Stelvio":14472904,"Hotel Pirovano Quarto":14076852,"Sport Hotel Cristallo":14930854,"Albergo Folgore":15131092},u=[14867661,14274232,13617338,15063485],d=new Map,f=x=>{let m=Math.floor(x.v[0]/300)+","+Math.floor(x.v[1]/300);return d.has(m)||d.set(m,[new Ti(s),new Ti(s),new Ti(s)]),d.get(m)};for(let x of s.j.bryly){let[m,g,M]=f(x),y=x.nb,v=z=>[x.v[z*3],x.v[z*3+2],x.v[z*3+1]],b=zw(h[x.n]||u[x.id%4]),w=[b.r,b.g,b.b],_=Math.max(1,Math.round(x.w/2.9)),S=x.w/_,T=x.y0+S,A=[];for(let z=0;z<y;z++){let k=v((z+y-1)%y),L=v((z+1)%y),F=Math.hypot(L[0]-k[0],L[2]-k[2])||1;A.push([(L[2]-k[2])/F,-(L[0]-k[0])/F])}for(let z=0;z<y;z++){let k=(z+1)%y,L=v(z),F=v(k),O=x.g[z],G=x.g[k],q=Math.hypot(F[0]-L[0],F[2]-L[2]),X=[(F[2]-L[2])/q,0,-(F[0]-L[0])/q],Q=q>1.6?1:.06,H=Math.min(T,L[1]),j=Math.min(T,F[1]);m.czw([L[0],O,L[2]],[F[0],G,F[2]],[L[0],H,L[2]],[F[0],j,F[2]],X,[0,(O-x.y0)/S,Q,(G-x.y0)/S,0,(H-x.y0)/S,Q,(j-x.y0)/S],w),(L[1]>T||F[1]>T)&&g.czw([L[0],H,L[2]],[F[0],j,F[2]],L,F,X,[0,0,Q,0,0,(L[1]-T)/S,Q,(F[1]-T)/S],w);let nt=(tt,Z,rt)=>[tt[0]+A[Z][0]*.45,tt[1]+rt,tt[2]+A[Z][1]*.45];M.czw(nt(L,z,-.24),nt(F,k,-.24),nt(L,z,.04),nt(F,k,.04),X,[0,0,0,0,0,0,0,0],[.05,.038,.03])}let C=M.P.length/3,N=x.v.length/3,E=new Float32Array(N*3),R=Array.from({length:N},(z,k)=>{let L=v(k);return k<y?[L[0]+A[k][0]*.45,L[1]+.04,L[2]+A[k][1]*.45]:[L[0],L[1]+.04,L[2]]});for(let z=0;z<x.t.length;z+=3){let[k,L,F]=[x.t[z],x.t[z+1],x.t[z+2]],O=R[k],G=R[L].map((H,j)=>H-O[j]),q=R[F].map((H,j)=>H-O[j]),X=[G[1]*q[2]-G[2]*q[1],G[2]*q[0]-G[0]*q[2],G[0]*q[1]-G[1]*q[0]],Q=X[1]<0?-1:1;for(let H of[k,L,F])for(let j=0;j<3;j++)E[H*3+j]+=X[j]*Q;Q>0?M.I.push(C+k,C+L,C+F):M.I.push(C+k,C+F,C+L)}for(let z=0;z<N;z++){let k=Math.hypot(E[z*3],E[z*3+1],E[z*3+2])||1;M.P.push(...R[z]),M.N.push(E[z*3]/k,E[z*3+1]/k||1,E[z*3+2]/k),M.L.push(255,255),M.U.push(0,0),M.C.push(...[0,1,2].map(L=>(x.c[z*3+L]/255)**2.2*.95))}}let p=new oe;p.name="domy",t.add(p);for(let[x,m,g]of d.values())x.siatka(o,p),m.siatka(l,p),g.siatka(c,p)}function O0(s,t,e,n){let i=s.droga,r={1:[],"-1":[]},a=[],l=new Ft,o=new on,c=(h,u,d,f,p,x,m,g)=>{let M=new ke(h,u,d);M.applyMatrix4(l.makeRotationFromEuler(o.set(0,-m-Math.PI/2,0)).setPosition(f,p,x)),g.push(M)};for(let[h,u]of s.j.szewrony){let d=i.punkt(h,u,{}),f=i.wez(h-14,{}).th,p=u<0?1:-1,x=Math.max(s.wys(d.px,d.pz)+1.1,d.y+.75),m=s.wys(d.px,d.pz)-.3;c(.6,.6,.03,d.px,x,d.pz,f,r[p]),c(.05,x-m,.05,d.px-Math.cos(f)*-.03,(x+m)/2,d.pz-Math.sin(f)*-.03,f,a)}for(let h of[1,-1])if(r[h].length){let u=new zt(cr(r[h]),e[h]);u.castShadow=!0,t.add(u)}if(s.j.tablica){let[h,u]=s.j.tablica,d=i.punkt(h,u,{}),f=i.wez(h-20,{}).th,p=s.wys(d.px,d.pz),x=xa(1024,512,g=>{g.fillStyle="#f4f3ee",g.fillRect(0,0,1024,512),g.strokeStyle="#14161a",g.lineWidth=12,g.strokeRect(22,22,980,468),g.fillStyle="#14161a",g.textAlign="center",g.font='700 128px "Barlow Condensed", sans-serif',g.fillText("PASSO DELLO",512,150),g.fillText("STELVIO",512,272),g.font='600 74px "Barlow Condensed", sans-serif',g.fillText("Stilfser Joch",512,366),g.fillText("m 2758 s.l.m.",512,452);for(let M=0;M<70;M++){let y=We(M)*6.28,v=512+Math.cos(y)*(330+We(M+3)*170),b=256+Math.sin(y)*(170+We(M+5)*75);g.fillStyle=`hsl(${We(M+9)*360},${40+We(M+1)*45}%,${35+We(M+2)*35}%)`,g.save(),g.translate(v,b),g.rotate(We(M+7)-.5),M%3?g.fillRect(-15,-10,30,20):(g.beginPath(),g.arc(0,0,13,0,7),g.fill()),g.restore()}},!1),m=new zt(new ke(3,1.5,.06),[n,n,n,n,new Ut({map:x,roughness:.6}),n]);m.position.set(d.px,p+2.1,d.pz),m.rotation.y=-f-Math.PI/2,m.castShadow=!0,t.add(m);for(let g of[-1.2,1.2])c(.09,2.7,.09,d.px-Math.sin(f)*g-Math.cos(f)*-.08,p+1.2,d.pz+Math.cos(f)*g-Math.sin(f)*-.08,f,a)}if(a.length){let h=new zt(cr(a),n);h.castShadow=!0,t.add(h)}}var B0=s=>{let t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)},xh=class{constructor(t,e,n){this.T=t,this.dr=t.droga,this.mat=e,this.kolory=n,this.k=new Map}kub(t){let e=Math.floor(t/240);return this.k.has(e)||this.k.set(e,{P:[],N:[],L:[],U:[],C:[],I:[]}),this.k.get(e)}pas(t,e,n,i,r=1,a=0){let l=this.kub(t[0]),o={},c=l.P.length/3,h=[];for(let u=0;u<t.length;u++){let d=t[u];this.dr.wez(d,o);let f=[n,i].map(v=>typeof v=="function"?v(u,o):v),p=f.map(([v,b,w])=>{let _=e*(o.hw+v);return[o.x-Math.sin(o.th)*_,w??o.y+o.bank*e*(o.hw+Math.min(v,.5))+b,o.z+Math.cos(o.th)*_]});h.push(p);let x=this.T.swiatlo(o.x-Math.sin(o.th)*e*o.hw,o.z+Math.cos(o.th)*e*o.hw),m=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]),g=(p[1][0]-p[0][0])*-Math.sin(o.th)*e+(p[1][2]-p[0][2])*Math.cos(o.th)*e,M=p[1][1]-p[0][1],y=Math.hypot(g,M)||1;for(let v=0;v<2;v++)l.P.push(...p[v]),l.N.push(-Math.sin(o.th)*e*M/y,-g/y,Math.cos(o.th)*e*M/y),l.L.push(x[0],Math.max(x[1],120)),l.U.push(d*.42,(v?m:0)*.42+(f[0][1]||0)*.42),l.C.push(r,r,r*.99)}for(let u=0;u<t.length-1;u++){let d=c+u*2;e>0?l.I.push(d,d+2,d+1,d+1,d+2,d+3):l.I.push(d,d+1,d+2,d+1,d+3,d+2)}}bok(t,e,n,i,r,a,l,o){let c=this.kub(t),h=this.dr.wez(t,{}),u=c.P.length/3,d=this.T.swiatlo(h.x,h.z),f=n?1:-1;for(let[p,x]of[[i,a],[r,a],[i,l],[r,l]]){let m=e*(h.hw+p);c.P.push(h.x-Math.sin(h.th)*m,h.y+h.bank*e*(h.hw+.5)+x,h.z+Math.cos(h.th)*m),c.N.push(Math.cos(h.th)*f,0,Math.sin(h.th)*f),c.L.push(d[0],Math.max(d[1],120)),c.U.push(p*.42,x*.42),c.C.push(o,o,o)}e*f>0?c.I.push(u,u+2,u+1,u+1,u+2,u+3):c.I.push(u,u+1,u+2,u+1,u+3,u+2)}gotowe(t,e=!0){for(let n of this.k.values()){let i=new Kt,r=(l,o,c,h)=>i.setAttribute(l,new Jt(o,c,h));r("position",new Float32Array(n.P),3),r("normal",new Float32Array(n.N),3),r("aL",new Uint8Array(n.L),2,!0),r("uv",new Float32Array(n.U),2),this.kolory&&r("color",new Float32Array(n.C),3),i.setIndex(n.I),i.computeBoundingSphere();let a=new zt(i,this.mat);a.castShadow=e,a.receiveShadow=!0,a.matrixAutoUpdate=!1,t.add(a)}}},H0=(s,t,e)=>{let n=Math.max(1,Math.ceil((t-s)/e));return Array.from({length:n+1},(i,r)=>s+(t-s)*r/n)};function G0(s){let t=s.droga.n,e={"-1":new Uint8Array(t),1:new Uint8Array(t)};for(let[n,i,r]of s.j.opor)e[n].fill(3,i,r+1);for(let[n,i,r,a=0]of s.j.mury)a<.5&&e[n].fill(1,Math.max(0,Math.floor(i)-1),Math.ceil(r)+1);for(let[n,i,r]of[...s.j.bariery||[],...s.j.plotki||[]])e[n].fill(2,Math.floor(i),Math.ceil(r));return e}function V0(s,t,e,n){let i=s.droga,r=new xh(s,e,!0),a=new xh(s,n,!1),l={"-1":null,1:null},o=[];for(let[c,h,u,d=0,f=0]of s.j.mury){if(u>i.n-3)continue;let p=.9+.2*B0(h),x=.76+.07*B0(h+7),m=H0(h,u,1.3),g=d||f?(y,v)=>b=>[y+d+(f-d)*b/(m.length-1),v]:(y,v)=>[y,v];r.pas(m,c,g(.6,x),g(.55,-.3),p*.96),r.pas(m,c,g(.54,x+.11),g(.54,x),p*1.3),r.pas(m,c,g(1.06,x+.11),g(.54,x+.11),p*1.3),r.pas(m,c,g(1.06,x),g(1.06,x+.11),p*1.25),r.pas(m,c,g(1.08,-.1),g(1.02,x),p);for(let[y,v]of[[h,!1],[u,!0]]){let b=v?f:d;r.bok(y,c,v,.55+b,1.06+b,-.05,x+.11,p*1.05)}let M=l[c];M&&h-M[2]<1.6&&!M[3]==!(d||f)?(M[2]=u,M[4]=f):o.push(l[c]=[c,h,u,d,f])}for(let[c,h,u,d,f]of o){let p=H0(h,u,1.25),x=g=>d+(f-d)*g/(p.length-1),m=(g,M)=>{let y=c*(M.hw+1.75+x(g)),v=s.wys(M.x-Math.sin(M.th)*y,M.z+Math.cos(M.th)*y),b=M.y+M.bank*c*(M.hw+.5),w=Math.max(.5,b-v+.5);return[1.09+x(g)+Math.min(.55,w*.1),0,b-w]};r.pas(p,c,m,g=>[1.09+x(g),.01],.93),r.pas(p,c,g=>[1.09+x(g),.01],g=>[.48+x(g),.005],1.1)}for(let[c,h,u,d]of s.j.opor){let f=d.map((m,g)=>h+g);if(f.length<3||u>i.n-3)continue;let p=m=>Math.max(.25,d[m]*Math.min(1,(m+.5)/3,(d.length-.5-m)/3)),x=m=>.62+.13*p(m);r.pas(f,c,m=>[x(m),p(m)],[.62,-.3],.95),r.pas(f,c,m=>[x(m)+.38,p(m)+.03],m=>[x(m),p(m)],1.25),a.pas(f,c,(m,g)=>{let M=c*(g.hw+3.3);return[3.3,0,s.wys(g.x-Math.sin(g.th)*M,g.z+Math.cos(g.th)*M)+.03]},m=>[x(m)+.38,p(m)+.02])}r.gotowe(t),a.gotowe(t,!1)}function W0(s,t){let e=s.droga,n=(c,h,u)=>{let d=document.createElement("canvas");d.width=c,d.height=h,u(d.getContext("2d"));let f=new Ge(d);return f.colorSpace=pe,f.anisotropy=4,new Ut({map:f,roughness:.5})},i=new Ut({color:9409168,roughness:.6,metalness:.3}),r=new wn(.03,.03,1,8),a={};for(let c of[-1,1])a[c]=n(128,128,h=>{h.fillStyle="#15181d",h.fillRect(0,0,128,128),h.fillStyle="#f2f2ee",h.beginPath();for(let[u,d]of[[30,8],[68,8],[112,64],[68,120],[30,120],[74,64]])h.lineTo(c>0?u:128-u,d);h.fill()});s.j.szewrony&&O0(s,t,a,i);let l=new Map,o=(c,h)=>{h.clearGroups(),l.has(c)||l.set(c,[]),l.get(c).push(h)};e.agrafki.forEach((c,h)=>{if(c>e.meta||s.j.numery+h<1)return;let u=Math.sign(e.wez(c,{}).k),d=e.wez(c-15,{}).th,f=n(192,224,p=>{p.fillStyle="#f3f2ec",p.fillRect(0,0,192,224),p.fillStyle="#14161a",p.textAlign="center",p.font='700 124px "Barlow Condensed", sans-serif',p.fillText(s.j.numery+h+"\xB0",100,112),p.font='600 42px "Barlow Condensed", sans-serif',p.fillText("Kehre",96,160),p.fillText("tornante",96,202)});for(let[p,x,m,g,M]of[[c-9,a[u],.8,.8,1.5],[c-3.5,a[u],.8,.8,1.5],[c+2,a[u],.8,.8,1.5],[c-14,f,.62,.72,1.75]]){let y=s.j.opor.find(E=>E[0]===-u&&p>=E[1]&&p<=E[2]),v=y&&y[3][Math.floor(p)-y[1]]||0,b=e.punkt(p,-u*(e.wez(p,{}).hw+(v?.95:1.45)),{}),w=new ke(m,g,.03),_=Math.max(.6,b.py-s.wys(b.px,b.pz)+.3),S=v?v+.75:M,T=r.clone(),A=new Ft().makeRotationY(-d-Math.PI/2).setPosition(b.px,b.py,b.pz);w.translate(0,S,0),T.scale(1,v?.9:M+_,1).translate(0,v?v+.4:(M-_)/2,-.04);for(let E of[w,T])E.applyMatrix4(A);let C=[...w.index.array],N=w.clone();N.setIndex(C.slice(24,30)),w.setIndex([...C.slice(0,24),...C.slice(30)]),o(x,N),o(i,w),o(i,T)}});for(let[c,h]of l){let u=new zt(cr(h),c);u.castShadow=!0,u.matrixAutoUpdate=!1,t.add(u)}}var ui=64,_h=256;function q0(s,t,e,n,i,r=1){let a=s.j.siatki[0],l=s.H[0],o=s.d.e0,c=s.d.l0,h=a.nx,u={},d=[],f=(y,v,b)=>{let w=y*h+v,_=l[w];if(b===1||o[w]>20+b*3.2)return _;for(let S=Math.max(0,y-b);S<=Math.min(a.nz-1,y+b);S++)for(let T=Math.max(0,v-b);T<=Math.min(h-1,v+b);T++)_=Math.min(_,l[S*h+T]);return _},p=(y,v)=>u[y+","+v]||=(()=>{let b=[],w=v+1,_=(y+1)*w;for(let C=0;C<y;C++)for(let N=0;N<v;N++){let E=C*w+N;C+N&1?b.push(E,E+w,E+1,E+1,E+w,E+w+1):b.push(E,E+w,E+w+1,E,E+w+1,E+1)}let S=_,T=(C,N)=>{for(let E=0;E<C.length-1;E++){let R=C[E],z=C[E+1],k=S+E,L=k+1;N?b.push(R,z,k,z,L,k):b.push(R,k,z,z,k,L)}S+=C.length},A=(C,N)=>Array.from({length:C},(E,R)=>N(R));return T(A(w,C=>C),!0),T(A(w,C=>y*w+C),!1),T(A(y+1,C=>C*w),!1),T(A(y+1,C=>C*w+v),!0),new Jt(new Uint16Array(b),1)})(),x=(y,v,b,w,_)=>{let S=b/_,T=w/_,A=T+1,C=(S+1)*A,N=C+2*A+2*(S+1),E=new Float32Array(N*3),R=new Int8Array(N*4),z=new Uint8Array(N*2),k=Math.max(2,_),L=_>2?[-_/3,0,_/3].map(Math.round):[0];for(let X=0;X<=S;X++)for(let Q=0;Q<=T;Q++){let H=y+X*_,j=v+Q*_,nt=X*A+Q;E[nt*3]=a.x+j*a.d,E[nt*3+1]=f(H,j,_),E[nt*3+2]=a.z+H*a.d,n(l,h,a.nz,H,j,a.d,k,R,nt*4);let tt=0,Z=0;for(let rt of L)for(let yt of L){let _t=(Math.min(a.nz-1,Math.max(0,H+rt))*h+Math.min(h-1,Math.max(0,j+yt)))*2;tt+=c[_t],Z+=c[_t+1]}z[nt*2]=tt/L.length**2,z[nt*2+1]=Z/L.length**2}let F=C,O=_*.9+.3,G=X=>{E[F*3]=E[X*3],E[F*3+1]=E[X*3+1]-O,E[F*3+2]=E[X*3+2];for(let Q=0;Q<4;Q++)R[F*4+Q]=R[X*4+Q];z[F*2]=z[X*2],z[F*2+1]=z[X*2+1],F++};for(let X=0;X<A;X++)G(X);for(let X=0;X<A;X++)G(S*A+X);for(let X=0;X<=S;X++)G(X*A);for(let X=0;X<=S;X++)G(X*A+T);let q=new zt(i(E,R,z,p(S,T)),e);return q.receiveShadow=!0,q.matrixAutoUpdate=!1,q.visible=!1,t.add(q),q};for(let y=0;y<a.nz-1;y+=_h)for(let v=0;v<h-1;v+=_h){let b=Math.min(_h,a.nz-1-y),w=Math.min(_h,h-1-v),_=[];for(let S=y;S<y+b;S+=ui)for(let T=v;T<v+w;T+=ui){let A=255;for(let N=0;N<=ui;N+=2)for(let E=0;E<=ui;E+=2)A=Math.min(A,o[(S+N)*h+T+E]);let C=A<76?1:A<180?2:4;_.push({i:S,q:T,di:ui,dq:ui,p:C===1?[x(S,T,ui,ui,1),x(S,T,ui,ui,2)]:[x(S,T,ui,ui,C)]})}d.push({i:y,q:v,di:b,dq:w,kafle:_,p:[x(y,v,b,w,4),x(y,v,b,w,8)],w:0})}let m=[110,250,850].map(y=>y*r),g=(y,v,b)=>Math.hypot(Math.max(0,a.x+y.q*a.d-v,v-a.x-(y.q+y.dq)*a.d),Math.max(0,a.z+y.i*a.d-b,b-a.z-(y.i+y.di)*a.d)),M=(y,v)=>y.forEach((b,w)=>{b.visible=w===v});return y=>{let{x:v,z:b}=y.position;for(let w of d){let _=g(w,v,b),S=w.st??9,T=_<m[1]*(S===0?1.06:1)?0:_<m[2]*(S<=1?1.04:1)?1:2;if(T!==w.st&&(w.st=T,M(w.p,T-1),T))for(let A of w.kafle)A.st=-1,M(A.p,-1);if(!T)for(let A of w.kafle){let C=A.p.length>1&&g(A,v,b)>m[0]*(A.st===0?1.08:1)?1:0;C!==A.st&&(A.st=C,M(A.p,C))}}}}var Y0=ce;Y0.fog_fragment=`#ifdef USE_FOG
  float fogFactor = 1.0 - exp( - fogDensity * vFogDepth );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;var Is=(s,t,e)=>{if(!s.includes(t))throw new Error("shader: brak "+t);return s.replace(t,e)};function hr(s,t="",e={},n={},i=""){return s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=Is(Is(r.vertexShader,"#include <common>",`#include <common>
attribute vec2 aL; varying vec2 vL;`+(e.deklV||"")),"#include <begin_vertex>",`#include <begin_vertex>
vL = aL;`+t);let a=Is(r.fragmentShader,"#include <common>",`#include <common>
varying vec2 vL; float gCien = 1., gAo = 1.;`+(e.dekl||""));a=Is(a,"#include <lights_fragment_begin>",Is(Y0.lights_fragment_begin,"getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= vL.x * gCien;")),a=Is(a,"#include <aomap_fragment>","reflectedLight.indirectDiffuse *= vL.y * gAo; reflectedLight.indirectSpecular *= vL.y * vL.y * gAo;"),e.kolor&&(a=Is(a,"#include <map_fragment>",e.kolor)),e.normalna&&(a=Is(a,"#include <normal_fragment_maps>",e.normalna)),r.fragmentShader=a},s.customProgramCacheKey=()=>i||"wyp",s}var yh=class s{static async wczytaj(t){let e=await fetch(t);if(!e.ok)throw new Error("teren "+e.status);let n=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=new Uint32Array(n,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,i))),a={};for(let l of r.dane)a[l.n]=new{uint16:Uint16Array,uint8:Uint8Array,float32:Float32Array}[l.t](n,4+i+l.o,l.k.reduce((o,c)=>o*c,1));return new s(r,a)}constructor(t,e){this.j=t,this.d=e,this.sun=new U(...t.sun),this.S=t.S,this.H=t.siatki.map((n,i)=>{let r=new Float32Array(n.nx*n.nz),a=(n.mx-n.mn)/65535,l=e["h"+i];if(!l){let o=e["r"+i],c=r.length,h=n.nx;l=new Uint16Array(c);for(let u=0;u<c;u++){let d=o[u]<<8|o[c+u],f=d>>>1^-(d&1),p=u%h;l[u]=f+(p?l[u-1]:0)+(u>=h?l[u-h]-(p?l[u-h-1]:0):0)}}for(let o=0;o<l.length;o++)r[o]=n.mn+l[o]*a;return r}),this.droga=new ph(e.droga,t.meta,t.agrafki)}wys(t,e){let n=this.j.siatki[0],i=0,r=(t-n.x)/n.d,a=(e-n.z)/n.d;(r<0||a<0||r>=n.nx-1||a>=n.nz-1)&&(n=this.j.siatki[1],i=1,r=Math.min(n.nx-1.01,Math.max(0,(t-n.x)/n.d)),a=Math.min(n.nz-1.01,Math.max(0,(e-n.z)/n.d)));let l=Math.floor(r),o=Math.floor(a),c=r-l,h=a-o,u=this.H[i],d=o*n.nx+l;return(u[d]*(1-c)+u[d+1]*c)*(1-h)+(u[d+n.nx]*(1-c)+u[d+n.nx+1]*c)*h}swiatlo(t,e){let n=this.j.siatki[0],i=Math.min(n.nx-1,Math.max(0,Math.round((t-n.x)/n.d))),r=Math.min(n.nz-1,Math.max(0,Math.round((e-n.z)/n.d))),a=(r*n.nx+i)*2;return[this.d.l0[a],this.d.l0[a+1]]}};function Xd(s,t,e,n,i,r,a,l,o){let c=Math.max(0,i-a),h=Math.min(t-1,i+a),u=Math.max(0,n-a),d=Math.min(e-1,n+a),f=(s[n*t+h]-s[n*t+c])/((h-c)*r),p=(s[d*t+i]-s[u*t+i])/((d-u)*r),x=127/Math.hypot(f,1,p);l[o]=-f*x,l[o+1]=x,l[o+2]=-p*x}var Vo=(s,t,e,n)=>{let i=new Kt;return i.setAttribute("position",new Jt(s,3)),i.setAttribute("normal",new Jt(t,t instanceof Int8Array?4:3,t instanceof Int8Array)),i.setAttribute("aL",new Jt(e,2,!0)),i.setIndex(n),i.computeBoundingSphere(),i},X0=`
float h21(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float sz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return sz(p)*.5+sz(p*2.13+7.1)*.28+sz(p*4.3-3.7)*.15+sz(p*9.1)*.07; }
vec3 nm(vec4 t){ return t.xyz*2.-1.; }`,Iw=`uniform float uOrt; uniform sampler2D tO0,tO1; uniform vec4 uO0,uO1;
vec4 ortM(vec2 p){ vec2 a=(p-uO0.xy)*uO0.zw, b=(p-uO1.xy)*uO1.zw; vec4 c=texture2D(tO0,vec2(a.x,1.-a.y)), d=texture2D(tO1,vec2(b.x,1.-b.y)); vec2 e=min(a,1.-a), f=min(b,1.-b); d.a*=smoothstep(0.,.02,min(f.x,f.y)); return mix(d,c,smoothstep(0.,.02,min(e.x,e.y))*c.a); }
const vec3 AT=vec3(0.1710,0.1240,0.0273), AP=vec3(0.2990,0.2238,0.1516), AS=vec3(0.2320,0.1461,0.0839);
float szcz(vec2 u){ return dot(texture2D(tSkala,u).rgb,vec3(1.))/dot(AS,vec3(1.)); }`,j0=`uniform float uLas; uniform sampler2D tLas; uniform vec4 uLG;
float lasM(vec2 p){ if (uLas<.5) return 0.; vec2 q=(p-uLG.xy)*uLG.zw; float w=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.); return mix(1., smoothstep(.3,.7,texture2D(tLas,q).r), w); }`;function K0(s,t,e,n){let i={},r=s.j,a=s.droga,l=n.tr,o=r.las,c=new Mi(o?s.d.las:new Uint8Array(1),o?o.nx:1,o?o.nz:1,or);c.minFilter=c.magFilter=Ce,c.needsUpdate=!0;let h={uLas:{value:o?1:0},tLas:{value:c},uLG:{value:o?new le(o.x-o.d/2,o.z-o.d/2,1/(o.nx*o.d),1/(o.nz*o.d)):new le}},u=r.ort&&t.ort0,d={uOrt:{value:u?1:0},tO0:{value:t.ort0||c},tO1:{value:t.ort1||c},uO0:{value:new le},uO1:{value:new le}};u&&r.ort.forEach(([E,R,z,k],L)=>d["uO"+L].value.set(E,R,1/z,1/k));let f={value:0},p={tTrawa:{value:t.trawa},nTrawa:{value:t.trawaN},tSkala:{value:t.skala},nSkala:{value:t.skalaN},tPiarg:{value:t.piarg},nPiarg:{value:t.piargN},uS:{value:s.S},tLisc:{value:t.lisc||t.piarg},nLisc:{value:t.liscN||t.piargN},...h,...d};if(r.plac){let E=r.plac,R=new Mi(s.d.plac,E.nx,E.nz,or);R.minFilter=R.magFilter=Ce,R.unpackAlignment=1,R.needsUpdate=!0,p.tLas={value:R},p.tLisc={value:t.asfalt},p.nLisc={value:t.asfaltN},p.uPG={value:new le(E.x,E.z,1/(E.nx*E.d),1/(E.nz*E.d))}}let x=hr(new Ut({roughness:.95,metalness:0}),`
vW = position; vNW = normal;`,{deklV:"varying vec3 vW; varying vec3 vNW;",dekl:"varying vec3 vW; varying vec3 vNW; uniform sampler2D tTrawa,nTrawa,tSkala,nSkala,tPiarg,nPiarg,tLisc,nLisc; uniform float uS; vec3 gN;"+X0+j0+Iw+(r.plac?`
uniform vec4 uPG; float placM(vec2 p){ vec2 q=(p-uPG.xy)*uPG.zw; return step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.)*smoothstep(.35,.65,texture2D(tLas,q).r); }`:""),kolor:`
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
${r.plac?`      if (ort.a < .995) kol = mix(mix(vec3(dot(kol, vec3(.3,.6,.1))), kol, .45)*vec3(1.06,.97,.80)*.92, kol, ort.a); // poza zdj\u0119ciem p\xF3\u017Ane lato, tak samo zgaszone jak na nim
`:""}      // daleko: lasy w dolinie, \u015Bnieg na graniach
      float las = smoothstep(2230.,2080., alt+(m3-.5)*260.+(m1-.5)*120.)*smoothstep(700.,1500.,dl)*(1.-smoothstep(.34,.5,st))*(1.-ort.a); kol = mix(kol, vec3(.030,.052,.026)*(0.7+m2), las*.92);
      if (uLas > .5) { las = 0.; float ko = wl*smoothstep(230.,420.,dl), ci = wl*(1.-ko); gAo = 1.-.42*ci; if (ko > .01) { float bu = fb(vW.xz*.13); vec2 bq = vW.xz*.16; kol = mix(kol, mix(vec3(.022,.042,.014), vec3(.078,.118,.036), bu)*(.75+.5*m3), ko); pertT = mix(pertT, vec3(sz(bq-vec2(.3,0.))-sz(bq+vec2(.3,0.)), 0., sz(bq-vec2(0.,.3))-sz(bq+vec2(0.,.3)))*1.5, ko); } float cd = ci*smoothstep(38.,58.,dl); if (cd > .01) gCien = mix(1., .16+.84*smoothstep(.52,.72,fb(vW.xz*.30)), cd); }
      float sn = smoothstep(2920.,3120., alt+(m1-.5)*420.+(m2-.5)*140. - N.z*120.)*(1.-smoothstep(.30,.52,st+(m2-.5)*.25)); kol = mix(kol, vec3(.86,.90,.96), sn); pertT *= 1.-.85*max(sn,las);
${r.plac?`      float pc = placM(vW.xz); if (pc > .01) { vec3 a = texture2D(tLisc, uv*.36).rgb, b = texture2D(tLisc, uv*.057+.4).rgb; float g = dot(a,vec3(.333)), gb = dot(b,vec3(.333)); vec3 q = vec3(.245,.243,.24)*mix(1., (.45+g*2.6)*(.6+gb*1.9), .75)*(.84+.30*fb(uv*.11)); float pk = abs(sz(uv*.42+fb(uv*1.7)*1.3)-.5); q = mix(q, vec3(.035), (1.-smoothstep(.004,.012,pk))*step(.56,sz(uv*.07+9.))*(1.-smoothstep(10.,42.,dl))*.35); kol = mix(kol, q, pc); pertT = mix(pertT, vec3(nm(texture2D(nLisc, uv*.36)).xy*.9*(1.-smoothstep(20.,70.,dl)),0.).xzy, pc); }
`:""}      diffuseColor.rgb = kol; gN = normalize(N + pertT*.95);`,normalna:"normal = normalize((viewMatrix*vec4(gN,0.)).xyz);"},p,r.plac?"teren-plac":"teren"),m=r.plac?q0(s,e,x,Xd,Vo,n.cien<2048?.75:1):null;if(!m){let E=r.siatki[0],R=s.H[0],z=s.d.e0,k=s.d.l0,L=64,F=(E.nx-1)/L,O=(E.nz-1)/L,G=new Uint8Array(F*O);for(let Q=0;Q<O;Q++)for(let H=0;H<F;H++){let j=255;for(let nt=0;nt<=L;nt+=2)for(let tt=0;tt<=L;tt+=2)j=Math.min(j,z[(Q*L+nt)*E.nx+H*L+tt]);G[Q*F+H]=j<76?1:j<180?2:4}let q=(Q,H)=>Q<0||H<0||Q>=O||H>=F?4:G[Q*F+H],X={};for(let Q of[1,2,4]){let H=L/Q,j=new Uint16Array(H*H*6),nt=0;for(let tt=0;tt<H;tt++)for(let Z=0;Z<H;Z++){let rt=tt*(H+1)+Z;tt+Z&1?j.set([rt,rt+H+1,rt+1,rt+1,rt+H+1,rt+H+2],nt):j.set([rt,rt+H+1,rt+H+2,rt,rt+H+2,rt+1],nt),nt+=6}X[Q]=new Jt(j,1)}for(let Q=0;Q<O;Q++)for(let H=0;H<F;H++){let j=G[Q*F+H],nt=L/j+1,tt=new Float32Array(nt*nt*3),Z=new Int8Array(nt*nt*4),rt=new Uint8Array(nt*nt*2);for(let _t=0;_t<nt;_t++)for(let wt=0;wt<nt;wt++){let Vt=Q*L+_t*j,Y=H*L+wt*j,it=_t*nt+wt,ut=R[Vt*E.nx+Y],ht=(dt,Nt)=>{if(dt<=j)return;let vt=Nt?wt*j:_t*j,Dt=vt%dt;if(!Dt)return;let Yt=vt-Dt,ae=Dt/dt;ut=Nt?R[Vt*E.nx+H*L+Yt]*(1-ae)+R[Vt*E.nx+H*L+Yt+dt]*ae:R[(Q*L+Yt)*E.nx+Y]*(1-ae)+R[(Q*L+Yt+dt)*E.nx+Y]*ae};_t===0?ht(q(Q-1,H),!0):_t===nt-1&&ht(q(Q+1,H),!0),wt===0?ht(q(Q,H-1),!1):wt===nt-1&&ht(q(Q,H+1),!1),tt[it*3]=E.x+Y*E.d,tt[it*3+1]=ut,tt[it*3+2]=E.z+Vt*E.d,Xd(R,E.nx,E.nz,Vt,Y,E.d,Math.max(2,j),Z,it*4),rt[it*2]=k[(Vt*E.nx+Y)*2],rt[it*2+1]=k[(Vt*E.nx+Y)*2+1]}let yt=new zt(Vo(tt,Z,rt,X[j]),x);yt.receiveShadow=!0,yt.matrixAutoUpdate=!1,e.add(yt)}}for(let E of[1,2]){let R=r.siatki[E],z=r.siatki[E-1],k=s.H[E],L=s.d["w"+E],F=s.d["l"+E],O=new Int32Array(R.nx*R.nz).fill(-1),G=[0,0,0,0],q=z.x+(z.nx-1)*z.d,X=z.z+(z.nz-1)*z.d,Q,H,j,nt,tt=(yt,_t)=>{let wt=yt*R.nx+_t;return O[wt]<0&&(O[wt]=Q.length/3,Q.push(R.x+_t*R.d,k[wt],R.z+yt*R.d),Xd(k,R.nx,R.nz,yt,_t,R.d,1,G,0),H.push(G[0],G[1],G[2],0),j.push(F[wt*2],F[wt*2+1])),O[wt]},Z=x.clone();Z.onBeforeCompile=x.onBeforeCompile,Z.customProgramCacheKey=x.customProgramCacheKey,Z.polygonOffset=!0,Z.polygonOffsetFactor=E*2,Z.polygonOffsetUnits=E*8;let rt=m?48:1e5;for(let yt=0;yt<R.nz-1;yt+=rt)for(let _t=0;_t<R.nx-1;_t+=rt){Q=[],H=[],j=[],nt=[];let wt=Math.min(R.nz-1,yt+rt),Vt=Math.min(R.nx-1,_t+rt);if(m)for(let it=yt;it<=wt;it++)O.fill(-1,it*R.nx+_t,it*R.nx+Vt+1);for(let it=yt;it<wt;it++)for(let ut=_t;ut<Vt;ut++){if(!L[it*R.nx+ut])continue;let ht=R.x+ut*R.d,dt=R.z+it*R.d;if(ht>z.x+2&&ht+R.d<q-2&&dt>z.z+2&&dt+R.d<X-2)continue;let Nt=tt(it,ut),vt=tt(it+1,ut),Dt=tt(it,ut+1),Yt=tt(it+1,ut+1);nt.push(Nt,vt,Yt,Nt,Yt,Dt)}if(!nt.length)continue;let Y=new zt(Vo(new Float32Array(Q),new Int8Array(H),new Uint8Array(j),new Jt(new Uint32Array(nt),1)),Z);Y.frustumCulled=!!m,Y.matrixAutoUpdate=!m,e.add(Y)}}let g=hr(new Ut({roughness:.86}),`
vW = position; vNW = normal; vD = aD;`+(r.plac?" vP = aP;":""),{deklV:"attribute vec3 aD; varying vec3 vD; varying vec3 vW; varying vec3 vNW;"+(r.plac?"attribute float aP; varying float vP;":""),dekl:(r.plac?`varying float vP; uniform vec2 uOs[${r.osie.length}];`:"")+"varying vec3 vD; varying vec3 vW; varying vec3 vNW; uniform sampler2D tAsf,nAsf,tPiarg,nPiarg; uniform float uLin, uKr; vec3 gN; float gR;"+X0+j0,kolor:`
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
${r.plac?`      { float wOs = 0.; for (int i = 0; i < ${r.osie.length}; i++) wOs = max(wOs, step(uOs[i].x, s)*step(s, uOs[i].y)); sr = wOs*(1.-smoothstep(.065,.065+aa, ao)); kr *= mix(1., step(fract(s*.5),.5), step(.5, vP)); }
`:""}      kol = mix(kol, vec3(.74,.735,.71), max(kr,sr)*zuz*.92*step(uLin, s));
      // postrz\u0119piony brzeg w \u017Cwir
      float kraw = smoothstep(-.16,.10, ao-hw+(fb(uv*3.1)-.5)*.55); ${r.plac?"kraw *= 1.-smoothstep(.4,.6,vP); ":""}vec3 zw = texture2D(tPiarg, uv*.33).rgb; zw = mix(zw, vec3(dot(zw,vec3(.333))), .6)*1.5; kol = mix(kol, zw*vec3(1.,.97,.92), kraw);
      if (uLas > .5) { float wl = lasM(uv), li = wl*smoothstep(-1.2,-.1,ao-hw)*smoothstep(.54,.62,fb(uv*5.)); kol = mix(kol, vec3(.17,.105,.05)*(.7+.6*g), li*.8); kol *= mix(vec3(1.), vec3(.66,.58,.46), kraw*wl); gAo = 1.-.30*wl; gCien = mix(1., .16+.84*smoothstep(.50,.72,fb(uv*.26)), wl*smoothstep(38.,58.,dl)); }
      vec3 n1 = nm(texture2D(nAsf, uv*.36)), n2 = nm(texture2D(nPiarg, uv*.33)); vec2 np = mix(n1.xy*.9, n2.xy*1.1, kraw)*(1.-smoothstep(20.,70.,dl));
      diffuseColor.rgb = kol; gN = normalize(normalize(vNW)+vec3(np.x,0.,np.y));`,normalna:"normal = normalize((viewMatrix*vec4(gN,0.)).xyz);"},{...r.osie?{uOs:{value:r.osie.map(E=>new ft(...E))}}:{},uKr:{value:r.mury?.48:0},uLin:{value:r.linie??-1},tAsf:{value:t.asfalt},nAsf:{value:t.asfaltN},tPiarg:p.tPiarg,nPiarg:p.nPiarg,...h},r.plac?"droga-plac":"droga"),M=r.mury?G0(s):{"-1":new Uint8Array(a.n),1:new Uint8Array(a.n)};{let E=(O,G)=>r.mury&&M[O][G]===1,R=(O,G)=>[-O-(E(-1,G)?.62:1.35),-O-.5,-O,-O/2,0,O/2,O,O+.5,O+(E(1,G)?.62:1.35)],k=m?120:60,L={},F=(r.placy||[]).reduce((O,[G,q,X])=>(O[G].fill(1,q,X),O),{"-1":new Uint8Array(a.n),1:new Uint8Array(a.n)});for(let O=0;O<a.n-2;O+=k){let G=Math.min(k,a.n-2-O)+1,q=new Float32Array(G*9*3),X=new Float32Array(G*9*3),Q=new Uint8Array(G*9*2),H=new Float32Array(G*9*3),j=new Float32Array(G*9),nt=[];for(let rt=0;rt<G;rt++){a.wez(O+rt,L);let yt=L.hw,_t=L.th,wt=L.spadek;R(yt,O+rt).forEach((Vt,Y)=>{let it=rt*9+Y,ut=L.x-Math.sin(_t)*Vt,ht=L.z+Math.cos(_t)*Vt,dt=Y===0||Y===8;q[it*3]=ut,q[it*3+1]=L.y+L.bank*Math.max(-yt-.5,Math.min(yt+.5,Vt))-(dt&&!E(Y?1:-1,O+rt)?F[Y?1:-1][O+rt]?.04:.42:0)+.02,j[it]=F[Y<4?-1:1][O+rt],q[it*3+2]=ht;let Nt=-Math.cos(_t)*wt+Math.sin(_t)*L.bank,vt=-Math.sin(_t)*wt-Math.cos(_t)*L.bank,Dt=Math.hypot(Nt,1,vt);X[it*3]=Nt/Dt,X[it*3+1]=1/Dt,X[it*3+2]=vt/Dt;let Yt=s.swiatlo(ut,ht);Q[it*2]=Yt[0],Q[it*2+1]=Math.max(Yt[1],150),H[it*3]=Vt,H[it*3+1]=O+rt,H[it*3+2]=yt,rt<G-1&&Y<8&&nt.push(it,it+1,it+9,it+1,it+9+1,it+9)})}let tt=Vo(q,X,Q,nt);tt.setAttribute("aD",new Jt(H,3)),r.plac&&tt.setAttribute("aP",new Jt(j,1));let Z=new zt(tt,g);Z.receiveShadow=!0,Z.matrixAutoUpdate=!1,e.add(Z)}}let y=hr(new Ut({map:t.mur||null,normalMap:t.murN||null,roughness:.95,shadowSide:de,color:new xt(1.2,1.18,1.16),normalScale:new ft(.7,.7),vertexColors:!!r.mury}),"",{},{},"mur"),v=hr(new Ut({color:11844027,roughness:.42,metalness:.75,side:de}),"",{},{},"bar"),b=[],w={},_=(E,R,z,k,L,F)=>{let O=[],G=[],q=[],X=[],Q=[];for(let[nt,tt]of k){let Z=O.length/3,rt=Math.hypot(nt[0]-tt[0],nt[1]-tt[1]);for(let yt=E;yt<=R;yt++){a.wez(yt,w);let _t=[];for(let Y of[nt,tt]){let it=z*(w.hw+Y[0]),ut=w.x-Math.sin(w.th)*it,ht=w.z+Math.cos(w.th)*it;_t.push([ut,w.y+w.bank*it+Y[1],ht]),O.push(..._t[_t.length-1]);let dt=s.swiatlo(w.x-Math.sin(w.th)*z*w.hw,w.z+Math.cos(w.th)*z*w.hw);q.push(dt[0],dt[1])}let wt=z*(tt[1]-nt[1]),Vt=tt[0]-nt[0];if(G.push(...[0,1].flatMap(()=>[Math.sin(w.th)*wt/rt,Vt/rt,-Math.cos(w.th)*wt/rt])),X.push(yt*F,nt[1]*F+nt[0],yt*F,tt[1]*F+tt[0]),yt<R){let Y=Z+(yt-E)*2;z<0?Q.push(Y,Y+2,Y+1,Y+1,Y+2,Y+3):Q.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}}}let H=Vo(new Float32Array(O),new Float32Array(G),new Uint8Array(q),Q);H.setAttribute("uv",new Jt(new Float32Array(X),2));let j=new zt(H,L);j.castShadow=j.receiveShadow=!0,j.matrixAutoUpdate=!1,e.add(j)};if(r.mury){V0(s,e,y,x),r.sciany&&U0(s,e,y,x,hr),r.bryly&&F0(s,e);for(let[E,R,z,k]of r.bariery||[]){_(R,z,E,[[[.66,.42],[.58,.49]],[[.58,.49],[.58,.55]],[[.58,.55],[.65,.6]],[[.65,.6],[.58,.65]],[[.58,.65],[.58,.71]],[[.58,.71],[.66,.78]]].map(L=>L.map(([F,O])=>[F+k,O])),v,.5);for(let L=R;L<=z;L+=3)b.push([L,E,k])}}else for(let E of[-1,1]){let R=new Uint8Array(a.n);for(let z=0;z<a.n-2;z++){let k=a.punkt(z,0,w),L=E*(k.hw+8),F=s.wys(k.x-Math.sin(k.th)*L,k.z+Math.cos(k.th)*L);R[z]=k.y-F>1.5?1:0}for(let[z,k]of r.mosty||[])R.fill(0,Math.floor(z)-1,Math.ceil(k)+2);for(let z=1,k=-99;z<a.n;z++)R[z]&&(z-k<16&&R.fill(1,k,z),k=z);for(let z=0;z<a.n-3;){if(!R[z]){z++;continue}let k=z;for(;k<a.n-3&&R[k];)k++;if(k-z>9)for(let L=z;L<k;){let F=a.agrafki.some(q=>Math.abs(q-L)<34),O=F?34:45+L*7919%60,G=Math.min(k,L+O);M[E].fill(2,L,G);{_(L,G,E,[[[.66,.42],[.58,.49]],[[.58,.49],[.58,.55]],[[.58,.55],[.65,.6]],[[.65,.6],[.58,.65]],[[.58,.65],[.58,.71]],[[.58,.71],[.66,.78]]],v,.5);for(let q=L;q<=G;q+=3)b.push([q,E])}L=G}z=k+1}}{let E=new ke(.09,.95,.12),R=new je(E,new Ut({color:9278100,roughness:.6,metalness:.5}),b.length),z=new Ft,k=new Ee,L=new U(0,1,0),F=new U(1,1,1);b.forEach(([O,G,q=0],X)=>{a.wez(O,w);let Q=G*(w.hw+.74+q);z.compose(new U(w.x-Math.sin(w.th)*Q,w.y+w.bank*Q+.3,w.z+Math.cos(w.th)*Q),k.setFromAxisAngle(L,-w.th),F),R.setMatrixAt(X,z)}),R.castShadow=!0,R.frustumCulled=!1,e.add(R)}for(let[E,R]of r.mosty||[]){for(let z of[-1,1])M[z].fill(2,Math.floor(E),Math.ceil(R));P0(s,e,E,R)}if(s.d.woda&&L0(s,e),r.tory&&k0(s,e),r.slupy&&N0(s,e),i.brzeg=M,r.plac){let E=r.plac;s.plac=(R,z)=>{let k=Math.floor(R-E.x),L=Math.floor(z-E.z);return k>=0&&L>=0&&k<E.nx&&L<E.nz&&s.d.plac[L*E.nx+k]>60}}if(u){let E=t.ort0.image,R=1750,z=Math.round(R*E.height/E.width),k=document.createElement("canvas");k.width=R,k.height=z;let L=k.getContext("2d",{willReadFrequently:!0});L.drawImage(E,0,0,R,z);let F=L.getImageData(0,0,R,z).data,[O,G,q,X]=r.ort[0],Q=H=>(H/255)**2.2;s.barwa=(H,j)=>{let nt=(Math.min(z-1,Math.max(0,Math.floor((j-G)/X*z)))*R+Math.min(R-1,Math.max(0,Math.floor((H-O)/q*R))))*4;return[Q(F[nt]),Q(F[nt+1]),Q(F[nt+2])]}}let S=a.agrafki.filter(E=>E<a.meta).length;r.mury?W0(s,e):a.agrafki.forEach(E=>{if(E>a.meta)return;let R=Math.sign(a.wez(E,{}).k),z=document.createElement("canvas");z.width=z.height=128;let k=z.getContext("2d");k.fillStyle="#c4161c",k.fillRect(0,0,128,128),k.fillStyle="#f6f3ea",k.beginPath();for(let[q,X]of[[24,10],[62,10],[108,64],[62,118],[24,118],[70,64]])k.lineTo(R>0?q:128-q,X);k.fill();let L=new Ge(z);L.colorSpace=pe,L.anisotropy=4;let F=a.wez(E-15,{}).th,O=[0,0,0,0,1,0].map(q=>new Ut(q?{map:L,roughness:.5}:{color:10132118})),G=new Ut({color:10133407,metalness:.6,roughness:.5});for(let q of[E-9,E-3,E+3]){let X=a.punkt(q,-R*(a.wez(q,{}).hw+1.7),{}),Q=new oe,H=new zt(new ke(.85,.85,.04),O),j=new zt(new wn(.03,.03,2,8),G);H.position.y=1.25,j.position.set(0,.5,-.05),Q.add(H,j),Q.position.set(X.px,X.py-.1,X.pz),Q.rotation.y=-F-Math.PI/2,Q.traverse(nt=>{nt.castShadow=!0}),e.add(Q)}}),i.ileAgrafek=S;let T=new Gn({side:En,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:{t:{value:t.niebo},obr:{value:n.obrot},jas:{value:n.post?1.75:1}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); }",fragmentShader:`varying vec3 d; uniform sampler2D t; uniform float obr, jas; void main(){ vec3 n = normalize(d); float u = atan(n.z,n.x)/6.2831853+.5+obr; float v = acos(clamp(n.y,-1.,1.))/3.14159265*2048./1100.; vec2 q = vec2(u, 1.-min(v,.995)); vec3 c = texture2D(t, q).rgb; gl_FragColor = vec4(c*jas,1.);
#include <colorspace_fragment>
  }`}),A=new zt(new $s(100,48,32),T);A.frustumCulled=!1,A.renderOrder=-1,e.add(A),e.fog=new Ja(11125470,l.las?1/9e3:1/17e3);let C=new ls(16773596,3.5);C.castShadow=!0,C.shadow.mapSize.set(n.cien,n.cien);let N=C.shadow.camera;return N.left=N.bottom=-38,N.right=N.top=38,N.near=1,N.far=220,C.shadow.bias=-6e-4,C.shadow.normalBias=.05,e.add(C,C.target,new er(12900596,11773326,1.25)),i.sun=C,i.klatka=(E,R,z)=>{f.value=z,m?.(E);let k=C.target.position;k.copy(E.position).addScaledVector(R,22),k.x=Math.round(k.x*4)/4,k.y=Math.round(k.y*4)/4,k.z=Math.round(k.z*4)/4,C.position.copy(k).addScaledVector(s.sun,110)},i.zegar=f,i}async function $0(s,t,e,n){let i=new Qs,r=Math.min(e?4:8,s.capabilities.getMaxAnisotropy()),a={},l={trawa:"aerial_grass_rock_Diffuse",trawaN:"aerial_grass_rock_nor_gl",skala:"rock_face_03_Diffuse",skalaN:"rock_face_03_nor_gl",piarg:"rocky_trail_Diffuse",piargN:"rocky_trail_nor_gl",asfalt:"asphalt_01_Diffuse",asfaltN:"asphalt_01_nor_gl",niebo:"niebo",...n.murki?{mur:"mur_stelvio_Diffuse",murN:"mur_stelvio_nor_gl"}:{},...n.las?{lisc:"brown_mud_leaves_01_Diffuse",liscN:"brown_mud_leaves_01_nor_gl",koraS:"pine_bark_Diffuse",koraB:"bark_brown_02_Diffuse"}:{}};(n.ort||[]).forEach((h,u)=>{l["ort"+u]=h}),await Promise.all(Object.entries(l).map(async([h,u])=>{let d=await i.loadAsync(`t/${u}.webp`);d.wrapS=d.wrapT=Pn,d.anisotropy=r,h.endsWith("N")||(d.colorSpace=pe),h.startsWith("ort")&&(d.wrapS=d.wrapT=dn),h==="niebo"&&(d.wrapT=dn,d.generateMipmaps=!1,d.minFilter=Ce),a[h]=d,t()}));let o=await new fh().loadAsync("t/niebo_1k.hdr");o.mapping=rr;let c=new pa(s);return a.env=c.fromEquirectangular(o).texture,o.dispose(),c.dispose(),t(),a}function vh(s){let t=new Map,e=new Map,n=s.clone();return Z0(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=t.get(i),l=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=l.map(function(o){return e.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Z0(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Z0(s.children[n],t.children[n],e)}var ds=class extends wi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Qd(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new ef(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new sf(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new Jd(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new hf(e)}),this.register(function(e){return new cf(e)}),this.register(function(e){return new $d(e)}),this.register(function(e){return new Mh(e,xe.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Mh(e,xe.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new pf(e)})}load(t,e,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=cs.extractUrlBase(t);a=cs.resolveURL(c,this.path)}else a=cs.extractUrlBase(t);this.manager.itemStart(t);let l=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},o=new Js(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(c){try{r.parse(c,a,function(h){e(h),r.manager.itemEnd(t)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,a={},l={},o=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(o.decode(new Uint8Array(t,0,4))===ng){try{a[xe.KHR_BINARY_GLTF]=new mf(t)}catch(u){i&&i(u);return}r=JSON.parse(a[xe.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new wf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case xe.KHR_MATERIALS_UNLIT:a[u]=new Zd;break;case xe.KHR_DRACO_MESH_COMPRESSION:a[u]=new gf(r,this.dracoLoader);break;case xe.KHR_TEXTURE_TRANSFORM:a[u]=new xf;break;case xe.KHR_MESH_QUANTIZATION:a[u]=new _f;break;default:d.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function Pw(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}function Ke(s,t,e){let n=s.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$d=class{constructor(t){this.parser=t,this.name=xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new xt(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],bn);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new ls(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new bo(h),c.distance=u;break;case"spot":c=new So(h),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Vi(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=e.createUniqueName(o.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(e.cache,l,o)})}},Zd=class{constructor(){this.name=xe.KHR_MATERIALS_UNLIT}getMaterialType(){return ln}extendParams(t,e,n){let i=[];t.color=new xt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],bn),t.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,pe))}return Promise.all(i)}},Jd=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Qd=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ft(r,r)}return Promise.all(i)}},tf=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},ef=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},nf=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},sf=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new xt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],bn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,pe)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},rf=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},af=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new xt().setRGB(r[0],r[1],r[2],bn),Promise.all(i)}},of=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_IOR}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},lf=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new xt().setRGB(r[0],r[1],r[2],bn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,pe)),Promise.all(i)}},cf=class{constructor(t){this.parser=t,this.name=xe.EXT_MATERIALS_BUMP}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},hf=class{constructor(t){this.parser=t,this.name=xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ke(this.parser,t,this.name)!==null?Bn:null}extendMaterialParams(t,e){let n=Ke(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},uf=class{constructor(t){this.parser=t,this.name=xe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},df=class{constructor(t){this.parser=t,this.name=xe.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],l=i.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(t,a.source,o)}},ff=class{constructor(t){this.parser=t,this.name=xe.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],l=i.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(t,a.source,o)}},Mh=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},pf=class{constructor(t){this.name=xe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(h=>(o[c]=h,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(t)),Promise.all(l).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Ft,m=new U,g=new Ee,M=new U(1,1,1),y=new je(p.geometry,p.material,d);for(let b=0;b<d;b++)o.TRANSLATION&&m.fromBufferAttribute(o.TRANSLATION,b),o.ROTATION&&g.fromBufferAttribute(o.ROTATION,b),o.SCALE&&M.fromBufferAttribute(o.SCALE,b),y.setMatrixAt(b,x.compose(m,g,M));let v=null;for(let b in o)if(b==="_COLOR_0"){let w=o[b];y.instanceColor=new Jn(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(v===null){let _=y.geometry;v=new Kt,v.name=_.name;for(let S in _.attributes)v.setAttribute(S,_.attributes[S]);for(let S in _.morphAttributes)v.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&v.setIndex(_.index),v.morphTargetsRelative=_.morphTargetsRelative;for(let S of _.groups)v.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(v.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(v.boundingSphere=_.boundingSphere.clone()),v.drawRange.start=_.drawRange.start,v.drawRange.count=_.drawRange.count,v.userData=Object.assign({},_.userData),y.geometry=v}let w=o[b];v.setAttribute(b,new Jn(w.array,w.itemSize,w.normalized))}Xe.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ng="glTF",Wo=12,J0={JSON:1313821514,BIN:5130562},mf=class{constructor(t){this.name=xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ng)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Wo,r=new DataView(t,Wo),a=0;for(;a<i;){let l=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===J0.JSON){let c=new Uint8Array(t,Wo+a,l);this.content=n.decode(c)}else if(o===J0.BIN){let c=Wo+a;this.body=t.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,l={},o={},c={};for(let h in a){let u=vf[h]||h.toLowerCase();l[u]=a[h]}for(let h in t.attributes){let u=vf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[t.attributes[h]],f=_a[d.componentType];c[u]=f.name,o[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=o[p];m!==void 0&&(x.normalized=m)}u(f)},l,c,bn,d)})})}},xf=class{constructor(){this.name=xe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},_f=class{constructor(){this.name=xe.KHR_MESH_QUANTIZATION}},wh=class extends Di{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,p=t*c,x=p-c,m=-2*f+3*d,g=f-d,M=1-m,y=g-d+u;for(let v=0;v!==l;v++){let b=a[x+v+l],w=a[x+v+o]*h,_=a[p+v+l],S=a[p+v]*h;r[v]=M*b+y*w+m*_+g*S}return r}},Lw=new Ee,yf=class extends wh{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return Lw.fromArray(r).normalize().toArray(r),r}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_a={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Q0={9728:He,9729:Ce,9984:la,9985:Mc,9986:Ro,9987:ei},tg={33071:dn,33648:Br,10497:Pn},jd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kw={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Vs},Yd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Nw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ui})),s.DefaultMaterial}function ur(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Vi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Dw(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],l=[],o=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;l.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;o.push(d)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Uw(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Fw(s){let t,e=s.extensions&&s.extensions[xe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Kd(e.attributes):t=s.indices+":"+Kd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Kd(s.targets[n]);return t}function Kd(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Mf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ow(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Bw=new Ft,wf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Pw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Qs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Eo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Js(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ur(r,l,i),Vi(l,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();t(l)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let a=e[i].joints;for(let l=0,o=a.length;l<o;l++)t[a[l]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,h]of a.children.entries())r(h,l.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[xe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(cs.resolveURL(e.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let a=jd[i.type],l=_a[i.componentType],o=i.normalized===!0,c=new l(i.count*a);return Promise.resolve(new Jt(c,a,o))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],o=jd[i.type],c=_a[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*o,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(f&&f!==u){let g=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,y=e.cache.get(M);y||(x=new c(l,g*f,i.count*f/h),y=new Xs(x,f/h),e.cache.add(M,y)),m=new bs(y,o,d%f/h,p)}else l===null?x=new c(i.count*o):x=new c(l,d,i.count*o),m=new Jt(x,o,p);if(i.sparse!==void 0){let g=jd.SCALAR,M=_a[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,b=new M(a[1],y,i.sparse.count*g),w=new c(a[2],v,i.sparse.count*o);l!==null&&(m=new Jt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,S=b.length;_<S;_++){let T=b[_];if(m.setX(T,w[_*o]),o>=2&&m.setY(T,w[_*o+1]),o>=3&&m.setZ(T,w[_*o+2]),o>=4&&m.setW(T,w[_*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(t,r,l)}loadTextureImage(t,e,n){let i=this,r=this.json,a=r.textures[t],l=r.images[e],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Q0[d.magFilter]||Ce,h.minFilter=Q0[d.minFilter]||ei,h.wrapS=tg[d.wrapS]||Pn,h.wrapT=tg[d.wrapT]||Pn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==He&&h.minFilter!==Ce,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let a=i.images[t],l=self.URL||self.webkitURL,o=a.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return o=l.createObjectURL(f),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(o).then(function(d){return new Promise(function(f,p){let x=f;e.isImageBitmapLoader===!0&&(x=function(m){let g=new fn(m);g.needsUpdate=!0,f(g)}),e.load(cs.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&l.revokeObjectURL(o),Vi(d,a),d.userData.mimeType=a.mimeType||Ow(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[xe.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[xe.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(a);a=r.extensions[xe.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,o)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Zr,kn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(t.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Ni,kn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(i||r||a){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}t.material=n}getMaterialType(){return Ut}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],a,l={},o=r.extensions||{},c=[];if(o[xe.KHR_MATERIALS_UNLIT]){let u=i[xe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(l,r,e))}else{let u=r.pbrMetallicRoughness||{};if(l.color=new xt(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],bn),l.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(l,"map",u.baseColorTexture,pe)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,l)})))}r.doubleSided===!0&&(l.side=de);let h=r.alphaMode||Yd.OPAQUE;if(h===Yd.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===Yd.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ln&&(c.push(e.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new ft(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;l.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==ln&&(c.push(e.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ln){let u=r.emissiveFactor;l.emissive=new xt().setRGB(u[0],u[1],u[2],bn)}return r.emissiveTexture!==void 0&&a!==ln&&c.push(e.assignTexture(l,"emissiveMap",r.emissiveTexture,pe)),Promise.all(c).then(function(){let u=new a(l);return r.name&&(u.name=r.name),Vi(u,r),e.associations.set(u,{materials:t}),r.extensions&&ur(i,u,r),u})}createUniqueName(t){let e=Oe.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(l){return n[xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,e).then(function(o){return eg(o,l,e)})}let a=[];for(let l=0,o=t.length;l<o;l++){let c=t[l],h=Fw(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[xe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=eg(new Kt,c,e),c.mode===di.TRIANGLE_STRIP?d=d.then(f=>qd(f,No)):c.mode===di.TRIANGLE_FAN&&(d=d.then(f=>qd(f,ha))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],a=r.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let h=a[o].material===void 0?Nw(this.cache):this.getDependency("material",a[o].material);l.push(h)}return l.push(e.loadGeometries(a)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),h=o[o.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=a[f],g,M=c[f];if(m.mode===di.TRIANGLES||m.mode===di.TRIANGLE_STRIP||m.mode===di.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&v?new to(x,M):new zt(x,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===di.LINES)g=new ns(x,M);else if(m.mode===di.LINE_STRIP)g=new Ys(x,M);else if(m.mode===di.LINE_LOOP)g=new no(x,M);else if(m.mode===di.POINTS)g=new io(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Uw(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),Vi(g,r),m.extensions&&ur(i,g,m),e.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&ur(i,u[0],r),u[0];let d=new oe;r.extensions&&ur(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new un(da.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Si(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Vi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,l=[],o=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){l.push(u);let d=new Ft;r!==null&&d.fromArray(r.array,c*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new eo(l,o)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,a=[],l=[],o=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,M=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",g)),o.push(this.getDependency("accessor",M)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let y=0,v=d.length;y<v;y++){let b=d[y],w=f[y],_=p[y],S=x[y],T=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let A=n._createAnimationTracks(b,w,_,S,T);if(A)for(let C=0;C<A.length;C++)g.push(A[C])}let M=new vo(r,void 0,g);return Vi(M,i),M})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=i.weights.length;o<c;o++)l.morphTargetInfluences[o]=i.weights[o]}),a})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),a=[],l=i.children||[];for(let c=0,h=l.length;c<h;c++)a.push(n.getDependency("node",l[c]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),o]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Bw)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new U().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?i.createUniqueName(r.name):"",l=[],o=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return o&&l.push(o),r.camera!==void 0&&l.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){l.push(c)}),this.nodeCache[t]=Promise.all(l).then(function(c){let h;if(r.isBone===!0?h=new $r:c.length>1?h=new oe:c.length===1?h=c[0]:h=new Xe,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Vi(h,r),r.extensions&&ur(n,h,r),r.matrix!==void 0){let u=new Ft;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new oe;n.name&&(r.name=i.createUniqueName(n.name)),Vi(r,n),n.extensions&&ur(e,r,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(i.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let h=0,u=o.length;h<u;h++){let d=o[h];d.parent!==null?r.add(vh(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof kn||d instanceof fn)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){let a=[],l=t.name?t.name:t.uuid,o=[];function c(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}Ps[r.path]===Ps.weights?(c(t),t.isGroup&&t.children.forEach(c)):o.push(l);let h;switch(Ps[r.path]){case Ps.weights:h=rs;break;case Ps.rotation:h=as;break;case Ps.translation:case Ps.scale:h=As;break;default:n.itemSize===1?h=rs:h=As;break}let u=i.interpolation!==void 0?kw[i.interpolation]:Ws,d=this._getArrayFromAccessor(n);for(let f=0,p=o.length;f<p;f++){let x=new h(o[f]+"."+Ps[r.path],e.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Mf(e.constructor),i=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof as?yf:wh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hw(s,t,e){let n=t.attributes,i=new On;if(n.POSITION!==void 0){let l=e.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(i.set(new U(o[0],o[1],o[2]),new U(c[0],c[1],c[2])),l.normalized){let h=Mf(_a[l.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let l=new U,o=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Mf(_a[d.componentType]);o.multiplyScalar(x)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}s.boundingBox=i;let a=new Ln;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function eg(s,t,e){let n=t.attributes,i=[];function r(a,l){return e.getDependency("accessor",a).then(function(o){s.setAttribute(l,o)})}for(let a in n){let l=vf[a]||a.toLowerCase();l in s.attributes||i.push(r(n[a],l))}if(t.indices!==void 0&&!s.index){let a=e.getDependency("accessor",t.indices).then(function(l){s.setIndex(l)});i.push(a)}return ge.workingColorSpace!==bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ge.workingColorSpace}" not supported.`),Vi(s,t),Hw(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Dw(s,t.targets,e):s})}var ne=(s,t,e)=>new U(s,t,e);function sg(s,{wyscig:t=!1}={}){let e=new oe,n=new oe;e.rotation.order="YXZ",s.add(e),e.add(n);let i=new Ut({color:1381914,roughness:.82}),r=new Ut({color:789518,roughness:.7}),a=new Ut({color:1711136,roughness:.32,metalness:.35}),l=new Ut({color:9409947,roughness:.28,metalness:.9}),o=new Ut({color:13120078,roughness:.28,metalness:.15}),c=.97,h=-.5;n.position.set(0,c,h);let u=(R,z,k,L=24)=>{let F=new zt(new Zs(new Ts(R),L,z,10),k);return F.castShadow=!0,F},d=[];n.add(u([ne(-.09,0,0),ne(.09,0,0)],.0158,a,4));for(let R of[-1,1]){n.add(u([ne(R*.08,0,0),ne(R*.15,0,-.002),ne(R*.195,-.002,-.02),ne(R*.207,-.008,-.065),ne(R*.212,-.035,-.098),ne(R*.216,-.08,-.098),ne(R*.22,-.118,-.06),ne(R*.222,-.13,-.01),ne(R*.224,-.13,.05)],.0162,i,40));let z=u([ne(R*.199,-.01,-.028),ne(R*.2085,.012,-.095),ne(R*.211,.03,-.135),ne(R*.211,.052,-.152)],.0195,r,16);z.scale.set(1,1,1),n.add(z);let k=new zt(new $s(.0205,14,10),r);k.position.set(R*.211,.054,-.153),n.add(k);let L=new oe;L.position.set(R*.212,.022,-.15),L.add(u([ne(0,0,0),ne(R*.003,-.03,-.018),ne(R*.007,-.075,-.012),ne(R*.013,-.115,.008)],.0065,l,14)),n.add(L),d.push(L),n.add(u([ne(R*.195,-.006,-.05),ne(R*.12,-.045,-.1),ne(R*.04,-.06,-.07),ne(0,-.16,-.03)],.0024,r,20))}let f=u([ne(0,0,0),ne(0,-.004,.06),ne(0,-.012,.115)],.0175,a,8);n.add(f);let p=new zt(new wn(.019,.021,.05,18),a);p.position.set(0,-.02,.118),n.add(p);let x=document.createElement("canvas");x.width=200,x.height=280;let m=x.getContext("2d"),g=new Ge(x);g.colorSpace=pe;let M=new oe;M.position.set(0,.026,-.055),M.rotation.x=.42,M.add(new zt(new ke(.056,.012,.086),r));let y=new zt(new ti(.047,.066),new ln({map:g,toneMapped:!1}));y.rotation.x=-Math.PI/2,y.position.y=.0065,M.add(y),n.add(M);let v=new oe;v.position.set(0,.34-c,-.13);let b=new zt(new ea(.327,.0135,10,64),r),w=new zt(new ea(.298,.013,8,64),a);w.scale.z=.9,b.rotation.y=w.rotation.y=Math.PI/2,v.add(b,w);let _=[];for(let R=0;R<20;R++){let z=R/20*Math.PI*2;_.push(ne(0,0,0),ne(0,Math.sin(z)*.29,Math.cos(z)*.29))}v.add(new ns(new Kt().setFromPoints(_),new Ni({color:10133669,transparent:!0,opacity:.5}))),b.castShadow=!0,n.add(v);for(let R of[-1,1])n.add(u([ne(R*.032,-.24,-.015),ne(R*.046,-.42,-.05),ne(R*.05,-.63,-.13)],.011,o,10));n.add(u([ne(0,-.04,.11),ne(0,-.24,0)],.021,o,6));let S=new zt(new ke(.085,.04,.035),o);S.position.set(0,-.245,-.015),n.add(S),e.add(u([ne(0,.86,-.38),ne(0,.8,.1),ne(0,.79,.35)],.018,o,6));for(let R of[...e.children,...n.children])R!==n&&R!==M&&(R.visible=!1);let T=[],A={zegnij(){}},C=t?new Sf(e):null;C&&T.push(C.o),new ds().loadAsync("m/dlon.glb").then(R=>{let z=F=>{let O=new oe,G=F<0?R.scene:vh(R.scene),q={};G.updateMatrixWorld(!0),G.traverse(ht=>{(ht.isBone||ht.name.includes("finger")||ht.name.includes("thumb")||ht.name==="wrist")&&(q[ht.name]=ht)}),G.traverse(ht=>{if(!ht.isMesh)return;ht.frustumCulled=!1,ht.castShadow=!0;let dt=ht.geometry.attributes.position;if(!ht.geometry.attributes.color){let Nt=new Float32Array(dt.count*3),vt=new xt(1710879);for(let Dt=0;Dt<dt.count;Dt++){let Yt=vt;Nt.set([Yt.r,Yt.g,Yt.b],Dt*3)}ht.geometry.setAttribute("color",new Jt(Nt,3))}ht.material=new Ut({vertexColors:!0,roughness:.72})});let X=new U(0,0,1),Q={};for(let[ht,dt]of[["index-finger",[.62,.85,.5]],["middle-finger",[1.05,1.25,.7]],["ring-finger",[1.15,1.35,.8]],["pinky-finger",[1.15,1.35,.8]]]){let Nt=["phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"].map(vt=>q[ht+"-"+vt]);Q[ht]={ch:Nt,p:Nt.map(vt=>vt.position.clone()),q:Nt.map(vt=>vt.quaternion.clone()),kc:dt}}let H=new Ee,j=new Ee,nt=new U,tt=(ht,dt)=>{let Nt=Q[ht];j.identity();for(let vt=0;vt<4;vt++)vt&&(nt.copy(Nt.p[vt]).sub(Nt.p[vt-1]).applyQuaternion(j),Nt.ch[vt].position.copy(Nt.ch[vt-1].position).add(nt)),vt<3&&j.multiply(H.setFromAxisAngle(X,Nt.kc[vt]+dt*(vt===0?.18:.28))),Nt.ch[vt].quaternion.copy(j).multiply(Nt.q[vt])};for(let ht in Q)tt(ht,0);{let ht=["metacarpal","phalanx-proximal","phalanx-distal","tip"].map(Dt=>q["thumb-"+Dt]||q["thumb-phalanx-"+Dt]),dt=ht.map(Dt=>Dt.position.clone()),Nt=ht.map(Dt=>Dt.quaternion.clone()),vt=new U(-.12,1,.18).normalize();j.identity();for(let Dt=0;Dt<4;Dt++)Dt&&(nt.copy(dt[Dt]).sub(dt[Dt-1]).applyQuaternion(j),ht[Dt].position.copy(ht[Dt-1].position).add(nt)),j.multiply(H.setFromAxisAngle(vt,[-.35,-.55,-.45,0][Dt])),ht[Dt].quaternion.copy(j).multiply(Nt[Dt])}let Z=new Ft().makeBasis(ne(0,-1,0),ne(0,0,1),ne(-1,0,0));G.position.set(0,0,0);let rt=new oe;rt.applyMatrix4(Z),G.position.set(.034,-.012,-.012),rt.add(G),O.add(rt),O.rotation.set(.3,-.1,.26),O.position.set(-.205,.066,-.083);let yt=new oe;yt.scale.x=F<0?1:-1,yt.add(O);let _t=new Ut({color:12171186,roughness:.85}),wt=new Ut({color:1710879,roughness:.8}),Vt=(ht,dt,Nt,vt,Dt)=>{let Yt=ht.distanceTo(dt),ae=new zt(new wn(vt,Nt,Yt,18,1),Dt);return ae.position.copy(ht).lerp(dt,.5),ae.quaternion.setFromUnitVectors(ne(0,1,0),dt.clone().sub(ht).normalize()),ae.scale.z=.86,ae.castShadow=!0,ae},Y=ne(-.214,.058,-.034),it=ne(-.226,.088,.03),ut=ne(-.262,.075,.3);return T.push(yt),yt.position.set(0,-.225,-.06),t||yt.add(Vt(Y,it,.0275,.032,wt),Vt(it,ut,.033,.043,_t)),n.add(yt),tt},k=z(-1),L=z(1);A.zegnij=(F,O)=>{k("index-finger",F),L("index-finger",O)}}).catch(R=>console.warn("d\u0142onie",R));let N=(R,z)=>{n.position.set(-Math.sin(R)*c,Math.cos(R)*c,h),n.rotation.z=R,C.uloz(n,z)};C&&N(0,0);let E=0;return{g:e,st:n,klamki:d,kolo:v,dlonie:A,uloz:C&&N,zOczu(R){for(let z of T)z.visible=R},lic:{rysuj(R,z,k){R-E<.2||(E=R,m.fillStyle="#dfe5dc",m.fillRect(0,0,200,280),m.fillStyle="#10140f",m.textAlign="center",m.font='700 128px "Barlow Condensed", sans-serif',m.fillText(Math.round(z.v*3.6),100,118),m.font='600 26px "Barlow Condensed", sans-serif',m.fillText("km/h",100,146),m.fillRect(14,160,172,2),m.font='700 54px "Barlow Condensed", sans-serif',m.fillText((z.spadek*100).toFixed(0)+"%",52,216),m.fillText(Math.round(z.y/k),142,216),m.font='600 22px "Barlow Condensed", sans-serif',m.fillText("spadek",52,244),m.fillText("m n.p.m.",142,244),g.needsUpdate=!0)}}}}var dr=40,Wi=18,Sh=[[0,.0265,.021],[.05,.029,.0235],[.16,.036,.031],[.3,.0435,.039],[.4,.0425,.039],[.47,.039,.038],[.53,.04,.04],[.66,.0475,.046],[.82,.0535,.052],[1,.058,.056]],ig=(s,t)=>{let e=0;for(;e<Sh.length-2&&Sh[e+1][0]<s;)e++;let n=Sh[e],i=Sh[e+1],r=(s-n[0])/(i[0]-n[0]),a=r*r*(3-2*r);return n[t]+(i[t]-n[t])*a},Sf=class{constructor(t){let e=(dr+1)*(Wi+1),n=[];for(let i=0;i<dr;i++)for(let r=0;r<Wi;r++){let a=i*(Wi+1)+r,l=a+Wi+1;n.push(a,a+1,l,l,a+1,l+1)}this.o=new oe,t.add(this.o),this.r=[-1,1].map(i=>{let r=new Kt,a=new Float32Array(e*3),l=new xt(12894649),o=new xt(1382172),c=new xt(1450815),h=new xt(14256808),u=new xt;r.setIndex(n);for(let f of["position","normal"])r.setAttribute(f,new Jt(new Float32Array(e*3),3).setUsage(ua));for(let f=0;f<=dr;f++)for(let p=0;p<=Wi;p++){let x=f/dr;u.copy(x<.075?o:l),x>.075&&x<.15?u.copy(c):x>.15&&x<.18&&u.copy(h),a.set([u.r,u.g,u.b],(f*(Wi+1)+p)*3)}r.setAttribute("color",new Jt(a,3));let d=new zt(r,new Ut({vertexColors:!0,roughness:.82}));return d.frustumCulled=!1,d.castShadow=d.receiveShadow=!0,this.o.add(d),{s:i,o:d,W:ne(0,0,0),E:ne(0,0,0),B:ne(0,0,0)}}),this.v=Array.from({length:6},()=>ne(0,0,0))}uloz(t,e){t.updateMatrix();let[n,i,r,a,l,o]=this.v;for(let{s:c,o:h,W:u,E:d,B:f}of this.r){u.set(c*.213,-.168,-.09).applyMatrix4(t.matrix),f.set(c*(.245+.02*e),1.215+.05*e,.06-.1*e);let p=a.subVectors(f,u).length(),x=p*.505,m=p*.53,g=(x*x-m*m+p*p)/(2*p),M=Math.sqrt(Math.max(0,x*x-g*g));a.divideScalar(p),o.set(c*.85,-.5,.1),o.addScaledVector(a,-o.dot(a)).normalize(),d.copy(u).addScaledVector(a,g).addScaledVector(o,M);let y=h.geometry.attributes.position,v=h.geometry.attributes.normal,b=0;for(let _=0;_<=dr;_++){let S=_/dr,T=Math.min(1,Math.max(0,(S-.36)/.24)),A=T*T*(3-2*T);S<.5?n.copy(u).lerp(d,S*2):n.copy(d).lerp(f,S*2-1),n.addScaledVector(o,-.022*p*(1-Math.abs(2*T-1))),i.subVectors(d,u).normalize(),r.subVectors(f,d).normalize(),i.lerp(r,A).normalize(),r.set(0,1,0).cross(i).normalize(),l.crossVectors(i,r).normalize();let C=ig(S,1),N=ig(S,2);for(let E=0;E<=Wi;E++,b++){let R=E/Wi*Math.PI*2,z=Math.cos(R),k=Math.sin(R),L=S>.1?1+.028*Math.sin(S*95+1.7*Math.sin(R*2+S*9))*(.35+1.1*Math.exp(-(((S-.5)/.1)**2)))+.012*Math.sin(S*41+R*3):1;y.setXYZ(b,n.x+(r.x*z*C+l.x*k*N)*L,n.y+(r.y*z*C+l.y*k*N)*L,n.z+(r.z*z*C+l.z*k*N)*L)}}h.geometry.computeVertexNormals();let w=Wi+1;for(let _=0;_<=dr;_++){let S=_*w,T=S+Wi;a.set(v.getX(S)+v.getX(T),v.getY(S)+v.getY(T),v.getZ(S)+v.getZ(T)).normalize(),v.setXYZ(S,a.x,a.y,a.z),v.setXYZ(T,a.x,a.y,a.z)}y.needsUpdate=v.needsUpdate=!0}}};var rg={start:[0,3.378],atak_kozica:[3.678,2.438],atak_swistak:[6.416,2.245],atak_kamikadze:[8.961,2.436],atak_kula:[11.697,2.387],tempo_zegarek:[14.384,3.371],pusc_nogi:[18.055,2.29],pusc_dol:[20.645,2.558],atak_dziura:[23.503,2.874],atak_kolo:[26.677,2.72],kolo_kozica:[29.697,1.722],kolo_swistak:[31.718,1.659],kolo_kamikadze:[33.678,2.811],kolo_kula:[36.789,2.478],kolo_zegarek:[39.567,1.662],odpada:[41.529,1.696],odpada_kamikadze:[43.525,2.568],odpada_kula:[46.393,2.488],bomba_kozica:[49.181,2.675],bomba_swistak:[52.156,2.283],szeroko:[54.739,2.474],szeroko_kamikadze:[57.513,2.751],szeroko_kula:[60.564,2.077],nogi_sa:[62.941,2.308],nogi_puste:[65.549,2.474],glebia:[68.323,3.05],bomba_ja:[71.673,2.292],tunel_wejdz:[74.265,2.701],tunel_kolo:[77.266,2.623],tunel_pierwszy:[80.189,2.756],sto:[83.245,2.36],premia_1:[85.905,2.978],premia_2:[89.183,2.295],premia_dalej:[91.778,2.864],zapas_5:[94.942,2.996],zapas_10:[98.239,3.032],strata_5:[101.571,2.292],strata_10:[104.163,2.769],strata_20:[107.232,3.039],prowadzisz:[110.571,1.914],plecy_kamikadze:[112.785,2.407],plecy:[115.492,2.546],blisko:[118.338,2.244],peleton_20:[120.882,2.201],peleton_10:[123.383,2.025],peleton_ma:[125.708,2.176],peleton_dziura:[128.184,2.382],peleton_lapie:[130.866,2.177],winda_masz:[133.343,2.279],winda_idzie:[135.923,2.11],winda_koniec:[138.332,2.464],winda_wraca:[141.097,2.267],winda_odpadl:[143.664,2.024],kilometr_przod:[145.988,3.096],kilometr_tyl:[149.384,2.53],finisz:[152.213,2.071],upadek:[154.585,2.018],meta_1:[156.902,2.359],meta_podium:[159.561,1.915],meta_dalej:[161.776,1.691]};var bh=class{start(){if(this.c)return this.c.resume();queueMicrotask(()=>this.nagrania(this.lista||["muu1","muu2","dzwonki","koza","owca","silnik","autobus","klakson","klaksonbus","kamienie","gleba"]));let t=this.c=new(window.AudioContext||window.webkitAudioContext),e=t.sampleRate*3,n=this.szum=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0),r=0;for(let u=0;u<e;u++)r=r*.97+(Math.random()*2-1)*.3,i[u]=r;let a=this.gl=t.createGain();a.gain.value=.8;let l=t.createDynamicsCompressor();a.connect(l),l.connect(t.destination),this.wyj=t.createGain(),this.wyj.connect(l);let o=(u,d,f,p)=>{let x=t.createBufferSource();x.buffer=n,x.loop=!0,x.playbackRate.value=p;let m=t.createBiquadFilter();m.type=u,m.frequency.value=d,m.Q.value=f;let g=t.createGain();return g.gain.value=0,x.connect(m),m.connect(g),g.connect(a),x.start(0,Math.random()*2),{fl:m,g}};this.wiatr=o("bandpass",420,.5,1),this.gwizd=o("bandpass",1500,3,1.3),this.opona=o("lowpass",260,.7,.8),this.klocek=o("bandpass",2600,9,2),this.szur=o("bandpass",900,.8,1.6),this.klik=t.currentTime;let c=this.ck=t.createBuffer(1,220,t.sampleRate),h=c.getChannelData(0);for(let u=0;u<220;u++)h[u]=(Math.random()*2-1)*Math.exp(-u/26)}klatka(t,e){let n=this.c;if(!n)return;let i=n.currentTime,r=e?t.v:0,a=(o,c)=>o.setTargetAtTime(c,i,.08),l=r/22;if(a(this.wiatr.g.gain,Math.min(2.1,l*l*(1.45-.4*t.tuck)*(1-.4*(t.oslona||0))*(.86+.28*Math.sin(i*2.3)*Math.sin(i*.71)))),a(this.wiatr.fl.frequency,300+r*34),a(this.gwizd.g.gain,Math.min(.5,l**3*.36)),a(this.gwizd.fl.frequency,900+r*50),a(this.opona.g.gain,Math.min(.7,r/26)),a(this.klocek.g.gain,e&&r>1?(t.przod*.28+t.tyl*.12)*Math.min(1,r/8):0),a(this.klocek.fl.frequency,1700+r*45),a(this.szur.g.gain,e?Math.min(1.4,(t.blokTyl?.9:0)+t.trzesie*(Math.abs(t.off)>t.p.hw?1.1:0)+t.otarcie*.8+(t.poslizg>.4?.5:0)):0),e&&r>1.5&&t.moc<5){let o=1/Math.min(170,r/2.1*22);for(this.klik=Math.max(this.klik,i);this.klik<i+.05;){let c=n.createBufferSource();c.buffer=this.ck;let h=n.createGain();h.gain.value=.1/(1+r*.05),c.connect(h),h.connect(this.gl),c.start(this.klik),this.klik+=o}}}swist(t,e,n=1100){let i=this.c;if(!i)return;let r=i.currentTime,a=i.createBufferSource(),l=i.createBiquadFilter(),o=i.createGain(),c=i.createStereoPanner();a.buffer=this.szum,l.type="bandpass",l.Q.value=1.1,l.frequency.setValueAtTime(n*1.5,r),l.frequency.exponentialRampToValueAtTime(n*.55,r+.16),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(e,r+.035),o.gain.exponentialRampToValueAtTime(1e-4,r+.19),c.pan.value=t*.85,a.connect(l),l.connect(o),o.connect(c),c.connect(this.gl),a.start(r,Math.random()*2,.22)}serce(t,e){let n=this.c;if(!n||t<.03)return;let i=n.currentTime;if(!(i<(this.sT||0))){this.sT=i+60/e;for(let[r,a]of[[0,1],[.13,.62]]){let l=n.createOscillator(),o=n.createGain();l.frequency.setValueAtTime(74,i+r),l.frequency.exponentialRampToValueAtTime(38,i+r+.12),o.gain.setValueAtTime(1e-4,i+r),o.gain.exponentialRampToValueAtTime(t*a,i+r+.012),o.gain.exponentialRampToValueAtTime(1e-4,i+r+.17),l.connect(o),o.connect(this.gl),l.start(i+r),l.stop(i+r+.2)}}}async nagrania(t){this.b={};let e=this.c;await Promise.all(t.map(async n=>{try{this.b[n]=await e.decodeAudioData(await(await fetch(`d/${n}.mp3`)).arrayBuffer())}catch(i){console.warn("d\u017Awi\u0119k",n,i.message)}}))}graj(t,e=1,n=1){let i=this.c,r=this.b?.[t];if(!r)return;let a=i.createBufferSource(),l=i.createGain();a.buffer=r,a.playbackRate.value=n,l.gain.value=e,a.connect(l),l.connect(this.gl),a.start()}petla(t){let e=this,n,i;return{ust(r,a){let l=e.b?.[t];if(!n){if(!l||r<.01)return;n=e.c.createBufferSource(),n.buffer=l,n.loop=!0,i=e.c.createGain(),i.gain.value=0,n.connect(i),i.connect(e.gl),n.start(0,Math.random()*l.duration)}i.gain.setTargetAtTime(r,e.c.currentTime,.08),n.playbackRate.setTargetAtTime(a,e.c.currentTime,.1)},stop(){n&&(i.gain.setTargetAtTime(0,e.c.currentTime,.1),n.stop(e.c.currentTime+.6),n=null)}}}poziom(t,e,n=1){((this.tla??={})[t]??=this.petla(t)).ust(e,n)}tlum(t,e){let n=this.c,i=this.b?.tlum;if(i){if(!this.tl){if(t+e<.02)return;this.tl=[-.8,.8].map(r=>{let a=n.createBufferSource(),l=n.createBiquadFilter(),o=n.createGain(),c=n.createStereoPanner();return a.buffer=i,a.loop=!0,a.playbackRate.value=r<0?1:.97,l.type="lowpass",o.gain.value=0,c.pan.value=r,a.connect(l),l.connect(o),o.connect(c),c.connect(this.gl),a.start(0,Math.random()*i.duration),{f:l,g:o}})}[t,e].forEach((r,a)=>{this.tl[a].g.gain.setTargetAtTime(r*r*.9,n.currentTime,.15),this.tl[a].f.frequency.setTargetAtTime(700+r*9e3,n.currentTime,.15)})}}mow(t){let e=this.c,n=this.b?.radio,i=rg[t];if(this.trzask(),!n||!i)return;let r=e.currentTime+.12,a=e.createBufferSource(),l=e.createGain();this.glos?.stop(),a.buffer=n,l.gain.value=1.15,a.connect(l),l.connect(this.wyj),a.start(r,i[0],i[1]),this.glos=a,this.gl.gain.setTargetAtTime(this.cicho?0:.5,r,.05),this.gl.gain.setTargetAtTime(this.cicho?0:.8,r+i[1],.25)}trzask(){let t=this.c;if(!t)return;let e=t.currentTime,n=t.createBufferSource(),i=t.createBiquadFilter(),r=t.createGain();n.buffer=this.szum,n.playbackRate.value=2.4,i.type="bandpass",i.frequency.value=1900,i.Q.value=1.4,r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.5,e+.01),r.gain.setValueAtTime(.5,e+.05),r.gain.exponentialRampToValueAtTime(1e-4,e+.13),n.connect(i),i.connect(r),r.connect(this.gl),n.start(e,Math.random()*2,.16)}lup(){let t=this.c;if(!t)return;let e=t.createBufferSource();e.buffer=this.szum,e.playbackRate.value=.5;let n=t.createGain(),i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=700,n.gain.setValueAtTime(3,t.currentTime),n.gain.exponentialRampToValueAtTime(.001,t.currentTime+.9),e.connect(i),i.connect(n),n.connect(this.gl),e.start(0,0,1),this.graj("gleba",.9)}cisza(t){this.cicho=t,this.gl&&(this.gl.gain.cancelScheduledValues(0),this.gl.gain.value=t?0:.8,this.wyj.gain.value=t?0:1)}};var Ls=null,Ai=new xt,bf=async s=>{let t=new Image;return t.src=`t/${s}.webp`,await t.decode(),t};function Eh(s,t){let e=document.createElement("canvas");e.width=s.width,e.height=s.height;let n=e.getContext("2d");n.drawImage(s,0,0),t&&(n.globalCompositeOperation="source-in",n.fillStyle=t,n.fillRect(0,0,e.width,e.height));let i=new Ge(e);return i.flipY=!1,i.colorSpace=pe,i.anisotropy=8,i}async function hg(s=!1){let[t,e,n,i]=await Promise.all([new ds().loadAsync("m/kolarz.glb"),bf("znak-kask"),bf("znak-rower"),bf("znak-plecy"),s&&Rh()]);return Ls={gl:t.scene,kask:e,rower:n,plecy:i},Ls}function Xo(s,t=null,{lekki:e=!1,numer:n=0,drugi:i=null,nogi:r=!1,kokpit:a=null}={}){if(e)return $w(s,t??16184298,i,n);let l=new oe,o=new oe,c=new oe,h=new oe,u=Eh(Ls.kask),d={znak_l:u,znak_p:u,znak_rower:Eh(Ls.rower),znak_plecy:Eh(Ls.plecy,t?"#f6f3ea":null)};l.add(o,c),s.add(l),h.position.set(0,.34,-.629),o.add(h);for(let x of Ls.gl.children){let m=x.clone();m.traverse(g=>{if(g.isMesh){if(g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,d[m.name]){g.material=new Ut({map:d[m.name],transparent:!0,depthWrite:!1,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),g.castShadow=!1;return}if(g.material=g.material.clone(),g.material.vertexColors=!0,t&&m.name==="kolarz_mat"){let M=g.geometry=g.geometry.clone(),y=M.attributes.color,v=M.attributes.position,b=new Float32Array(y.count*3),w=new xt(t);for(let _=0;_<y.count;_++){Ai.setRGB(y.getX(_),y.getY(_),y.getZ(_));let S=Math.max(Ai.r,Ai.g,Ai.b),T=Math.min(Ai.r,Ai.g,Ai.b);S>.12&&(S-T)/S<.16&&Ai.multiply(w),b.set([Ai.r,Ai.g,Ai.b],_*3)}M.setAttribute("color",new Jt(b,3))}}}),m.name.startsWith("kolo")?(m.position.sub(h.position),h.add(m)):(m.name.startsWith("rower")||m.name==="znak_rower"?o:c).add(m)}let f=0,p=r?jw(l,o,c,a):null;return{g:l,rower:o,czlowiek:c,krok:p?.krok,oko:p?.oko,zMna(x){p?p.zMna(x):c.visible=x},klatka(x,m,g){p?.klatka(x,m,g),h.rotation.x-=m.v/.34*x,f+=(da.clamp(m.fi*2.2,-1,1)-f)*Math.min(1,x*6),c.position.x=f*.018,c.rotation.z=-f*.045}}}var va=null,Gw=null,Rh=()=>Gw??=new ds().loadAsync("m/kolarz-lekki.glb").then(s=>{va={};for(let t of s.scene.children)va[t.name]=Ww(t.geometry);return va}),Tf=s=>va[s],[ug,qT,Ef,XT,dg,jT,fg,Vw,pg,mg]=[0,1,2,3,4,5,6,7,8,9],Th=[.97,.03],fr={1:{k:[.72,-.05],a:[.36,.225],o:[.27,.1435]},[-1]:{k:[.795,-.235],a:[.395,-.075],o:[.27,-.2015]}},ag=.3,og=.442,qo=(s,t,e)=>{let n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},lg=(s,t)=>{let e=t[0]-s[0],n=t[1]-s[1],i=Math.hypot(e,n);return[e/i,n/i,i]};function gg(s,t,e,n,i,r){if(n===fg||n===Vw||n===pg)return;let a=n===Ef||t>1.06&&e<-.36&&Math.abs(s)<.1&&n!==mg;if(i[r*4+3]=a?.34:qo(-.62,.02,e),a||e<-.42||t>1)return;let l=fr[s>0?1:-1],o=lg(Th,l.k),c=lg(l.k,l.a),h=((t-Th[0])*o[0]+(e-Th[1])*o[1])/o[2],u=o[0]+c[0],d=o[1]+c[1],f=Math.hypot(u,d);i[r*4]=qo(.04,.62,h)*qo(0,.04,Math.abs(s)),i[r*4+1]=qo(-.05,.05,((t-l.k[0])*u+(e-l.k[1])*d)/f),i[r*4+2]=n===dg||n===ug&&t<.45?1:qo(-.03,.03,(t-l.a[0])*c[0]+(e-l.a[1])*c[1])}function Ww(s){let t=s.attributes.position,e=s.attributes._czesc,n=t.count,i=new Float32Array(n*4),r=new Float32Array(n*2),a=new Float32Array(n*3),l=s.attributes.color;for(let o=0;o<n;o++){let c=e.getX(o);r[o*2]=c,r[o*2+1]=e.getY(o)/100;for(let h=0;h<3;h++)a[o*3+h]=l.getComponent(o,h)**2;gg(t.getX(o),t.getY(o),t.getZ(o),c,i,o)}return s.setAttribute("aK",new Jt(i,4)),s.setAttribute("aR",new Jt(r,2)),s.setAttribute("color",new Jt(a,3)),s.deleteAttribute("_czesc"),s}function qw(s,t){let e=s.attributes.position,n=e.count,i=new Float32Array(n*4),r=new Float32Array(n*2),a=t.startsWith("rower"),l=null;if(a){let o=new Int32Array(n).map((f,p)=>p),c=f=>{for(;o[f]!==f;)f=o[f]=o[o[f]];return f},h=new Map,u=s.index.array;for(let f=0;f<n;f++){let p=[e.getX(f),e.getY(f),e.getZ(f)].map(x=>Math.round(x*5e3)).join();h.has(p)?o[c(f)]=c(h.get(p)):h.set(p,f)}for(let f=0;f<u.length;f+=3)o[c(u[f])]=c(u[f+1]),o[c(u[f+1])]=c(u[f+2]);let d=new Map;for(let f=0;f<n;f++){let p=c(f),x=e.getY(f),m=e.getZ(f),g=d.get(p);g?(g[0]=Math.min(g[0],x),g[1]=Math.max(g[1],x),g[2]=Math.min(g[2],m),g[3]=Math.max(g[3],m)):d.set(p,[x,x,m,m])}l=f=>{let p=d.get(c(f));return Math.hypot((p[0]+p[1])/2-.27,(p[2]+p[3])/2+.029)<.012}}for(let o=0;o<n;o++){let c=e.getY(o),h=a?l(o)?pg:fg:t==="kolarz_polysk"?c>.6?Ef:dg:t==="znak_plecy"?mg:t==="kolarz_mat"?ug:Ef;r[o*2]=h,gg(e.getX(o),c,e.getZ(o),h,i,o)}return s.setAttribute("aK",new Jt(i,4)),s.setAttribute("aR",new Jt(r,2)),s}var cg={dy:.05,dz:-.15},Xw=`
  { float ciemny = 1.-smoothstep(.05,.09,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))), udo = ciemny*step(.35,vNog)*step(.5,vRp.y); // spodenki: granat z boku, r\xF3\u017Cowa lam\xF3wka, napis wzd\u0142u\u017C uda
    float bok = smoothstep(.028,.032,vUd.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.0116,.0245,.075), udo*bok); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72,.24,.40), udo*(1.-smoothstep(.0012,.0022,abs(vUd.y-.030))));
    vec2 q = vec2((vUd.x-.085)/.150, vUd.z*(vUd.y+.004)/.026+.5); if (q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80,.78,.74), udo*texture2D(tU, q).a*.92); }`;function jw(s,t,e,n){let i={iR:{value:new le},iA:{value:new xt},iB:{value:new xt},iN:{value:31},iO:{value:new U},tU:{value:Eh(Ls.rower,"#f6f3ea")}},r=new Ma(0),a=[];r.f=0;let l=!0;s.traverse(c=>{if(!c.isMesh)return;let h=Ls.gl.children.find(u=>u.name===c.name||u.name===c.parent?.name)?.name||"";/^(kolarz_metal|znak_(l|p|plecy))$/.test(h)&&a.push(c),!(!/^(kolarz_|rower_(polysk|metal)|znak_)/.test(h)||h==="znak_rower")&&(c.geometry=qw(c.geometry.clone(),h),_g(c.material,i,h==="kolarz_mat"?"pelny-cialo":"pelny",u=>{u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 iO; uniform sampler2D tU; varying float vNog; varying vec3 vUd, vRp;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (iO.x > .5 && vNog < .22) discard;`).replace("#include <color_fragment>",`#include <color_fragment>${h==="kolarz_mat"?Xw:""}`)}),c.material.defines={...c.material.defines,PELNY:1},c.castShadow&&(c.customDepthMaterial=yg({...i,iO:{value:new U}},!0)))});let o={p:0,x:0,y:0,z:0,pochyl:0,fov:80};return{krok:r,oko:o,zMna(c){l=c;for(let h of a)h.visible=c},klatka(c,h,u){r.klatka(c,h.v,h.spadek,{pedal:h.moc>20,fi:h.fi,korba:h.korba??null,stoi:h.stoi??0,slaby:h.bomba>0});let d=r.w,f=r.st;i.iR.value.set(r.f,f,0,0),l?i.iO.value.set(0,0,0):i.iO.value.set(1,cg.dy*(1-f),cg.dz*(1-.9*f)),t.rotation.z=d,n?.uloz?.(d,f),o.p+=((u?1:0)-o.p)*(1-Math.exp(-c*1.8));let p=o.p;o.x=-d*.22,o.y=.09*p+.05*f,o.z=-.12*p+.08*f,o.pochyl=-.19*p}}}var fs=s=>`vec2(${s.map(t=>t.toFixed(4)).join(",")})`,xg=`attribute vec4 aK; attribute vec2 aR; varying vec3 vRp; varying vec4 vRk;
#ifdef USE_INSTANCING
attribute vec4 iR; attribute vec3 iA, iB; attribute float iN;
#else
uniform vec4 iR; uniform vec3 iA, iB; uniform float iN;
#endif
varying vec3 vA, vB; varying float vN;
#ifdef PELNY
uniform vec3 iO; varying float vNog; varying vec3 vUd;
#endif
vec2 zm(vec2 a, vec2 b){ return vec2(a.x*b.x-a.y*b.y, a.x*b.y+a.y*b.x); }
vec2 zd(vec2 a, vec2 b){ return vec2(a.x*b.x+a.y*b.y, a.y*b.x-a.x*b.y)/dot(b,b); }
vec2 zo(float f){ return vec2(cos(f), -sin(f)); }
// iR: k\u0105t korby, stanie w peda\u0142ach 0..1, k\u0105t ko\u0142a, przechy\u0142 cia\u0142a
void ruch(inout vec3 p, inout vec3 n){
  vRp = p; vA = iA; vB = iB; vN = iN; float r = aR.x; vRk = vec4(step(8.5,r), step(1.5,r)*step(r,3.5), aR.y, step(1.5,r)*step(r,2.5)); float f = iR.x, st = iR.y, boki = 1.;
  if (r > 5.5 && r < 8.5) { if (r > 6.5) { bool ko = r < 7.5; vec2 o = ko ? vec2(.34,-.629) : ${fs([.27,-.029])}, q = zo(ko ? iR.z : f); p.yz = o + zm(p.yz-o, q); n.yz = zm(n.yz, q); } }
  else {
    float s = p.x > 0. ? 1. : -1., a = f + (s > 0. ? 4.712389 : 1.570796); bool P = s > 0.; vec2 H0 = ${fs(Th)}, K0 = P ? ${fs(fr[1].k)} : ${fs(fr[-1].k)}, A0 = P ? ${fs(fr[1].a)} : ${fs(fr[-1].a)}, O0 = P ? ${fs(fr[1].o)} : ${fs(fr[-1].o)};
    vec2 un = vec2(.105+.012*cos(2.*f), -.13)*st, H1 = H0 + un + vec2(.010*cos(a),0.), O1 = ${fs([.27,-.029])} + .1725*vec2(cos(a), -sin(a));
    float pa = .22*cos(a)*cos(a) - .10*cos(a) + .10*st; vec2 qF = zo(pa), A1 = O1 + zm(A0-O0, qF), d = A1-H1; float D = length(d), k = max(1., D/${((ag+og)*.992).toFixed(4)}), lu = ${ag.toFixed(3)}*k, lp = ${og.toFixed(3)}*k, e = (lu*lu-lp*lp+D*D)/(2.*D); d /= D; vec2 K1 = H1 + d*e + vec2(-d.y,d.x)*sqrt(max(0.,lu*lu-e*e));
    #ifdef PELNY
    { vec2 h = normalize(K0-H0), c = p.yz-H0; float przod = dot(c, vec2(h.y,-h.x)); vUd = vec3(dot(c,h), (abs(p.x)-.093)+(przod > 0. ? 0. : 9.), s); }
    #endif
    vec2 qU = zd(K1-H1, K0-H0), qP = zd(A1-K1, A0-K0), t = p.yz + un*aK.w, m = n.yz; float ko = sin(f+.6);
    t = mix(t, H1+zm(p.yz-H0,qU), aK.x); t = mix(t, K1+zm(p.yz-K0,qP), aK.y); t = mix(t, A1+zm(p.yz-A0,qF), aK.z);
    m = mix(m, zm(m,normalize(qU)), aK.x); m = mix(m, zm(n.yz,normalize(qP)), aK.y); m = mix(m, zm(n.yz,qF), aK.z); p.yz = t; n.yz = m; float nog = max(aK.x,max(aK.y,aK.z));
    p.x += (1.-nog)*aK.w*(iR.w*(.018+.05*(p.y-.9)) - ko*(.012+.03*st)); boki = mix(1.-smoothstep(0.,.5,aK.w), mix(.25,mix(.7,1.,aK.z),aK.y), nog);
  }
  #ifdef PELNY
  vNog = r > 5.5 && r < 8.5 ? 1. : max(aK.x, max(aK.y, aK.z)); if (r > 5.5 && r < 8.5) boki = 0.; else p.yz += iO.yz; // ram\u0105 ko\u0142ysze grupa, bo ko\u0142a nie maj\u0105 tych atrybut\xF3w
  #endif
  float w = boki*(.015+.095*st)*sin(f+.6)*step(.05,st); p.xy = vec2(p.x*cos(w)-p.y*sin(w), p.x*sin(w)+p.y*cos(w));
}`,ya=null,Ah=[11,24,37,52,68,73,81,95,102,115,126,133,141,154,162,177,183,191,204,213,12,25,38,53,69,74,82,96,103,116,127,0];function Yw(){if(ya)return ya;let s=document.createElement("canvas");s.width=1024,s.height=384;let t=s.getContext("2d");return t.textAlign="center",t.textBaseline="middle",Ah.forEach((e,n)=>{let i=n%8*128,r=Math.floor(n/8)*96;t.fillStyle=e?"#f6f3ea":"#fff",t.fillRect(i,r,128,96),t.fillStyle="#12151c",t.font='700 92px "Barlow Condensed", sans-serif',e&&t.fillText(e,i+64,r+53,112)}),ya=new Ge(s),ya.colorSpace=pe,ya.anisotropy=8,ya}function _g(s,t,e,n){return s.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+xg).replace("#include <beginnormal_vertex>","vec3 objectNormal = normal, pozR = position; ruch(pozR, objectNormal);").replace("#include <begin_vertex>","vec3 transformed = pozR;"),n?.(i)},s.customProgramCacheKey=()=>e,s}function yg(s,t){let e=new ia;return e.onBeforeCompile=n=>{Object.assign(n.uniforms,s),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+xg).replace("#include <begin_vertex>","vec3 transformed = position, nieN = vec3(0.,1.,0.); ruch(transformed, nieN);")},e.customProgramCacheKey=()=>t?"pelny-cien":"kolarz-cien",t&&(e.defines={...e.defines,PELNY:1}),e}function Af(s={}){let t={tN:{value:Yw()},...s},e=new Ut({vertexColors:!0,roughness:.7,metalness:.04,side:de});return _g(e,t,"lekki",n=>{n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRp, vA, vB; varying vec4 vRk; varying float vN; uniform sampler2D tN;`).replace("#include <color_fragment>",`
      vec3 kB = vColor.rgb; { // koszulka w kolorze, r\u0119kawy i pas w drugim; na dole plec\xF3w bia\u0142y numer
        float rek = step(vRp.z,-.235)*step(-.605,vRp.z)*max(step(.145,abs(vRp.x)), step(vRp.y,1.10)), pas = step(abs(vRp.z+.235),.032), gl = step(abs(vRp.x),.018); vec3 str = mix(vA, vB, max(rek, pas)), ka = mix(vA, vB, gl);
        float spod = 1.11-.75*max(0.,-vRp.z-.01)-vRp.y; spod = smoothstep(-.0015,.0015,spod)*step(-.42,vRp.z); kB = mix(kB, kB*mix(str*1.12, vec3(.019,.019,.021), spod), step(.5,vRk.x)); kB = mix(kB, kB*mix(vA,ka,vRk.w)*1.1, step(.5,vRk.y));
        vec2 q = vec2(vRp.x/.150+.5, (-vRp.z-.015)/.115); if (vRk.x > .5 && vRp.y > 1.0 && vN < 30.5 && q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { float i = floor(vN+.5); kB = texture2D(tN, (vec2(mod(i,8.), 3.-floor(i/8.))+q)/vec2(8.,4.)).rgb*.92; }
      } diffuseColor.rgb *= kB;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vRk.z, .2, 1.);")}),{m:e,g:yg(t)}}var Ma=class{constructor(t=Math.random()){this.f=t*6.28,this.z=t,this.st=0,this.k=0,this.zg=0,this.t=t*40}klatka(t,e,n,{atak:i=!1,slaby:r=!1,fi:a=0,pedal:l=null,korba:o=null,stoi:c=null}={}){let h=l??(e>.4&&(n>-.012||e<6||i&&e<13)&&Math.abs(a)<.3),u=0;o!==null&&(u=o-(this.kb??o),this.kb=o,h=u>1e-5&&u<2);let d=c===null&&h&&n>.035&&!r&&Math.sin((this.t+=t)*.34+this.z*20)>.72;h?this.f+=o!==null?u:t*6.283*Math.min(1.75,Math.max(.75,e/3.5*(r?.8:1))):t&&(this.f+=(Math.ceil(this.f/Math.PI-.02)*Math.PI-this.f)*Math.min(1,t*4));let f=!h&&o===null?0:c!==null?Math.max(c,h?.06:0):h?i?1:d?.8:r?.22:.1:0;return this.st+=(f-this.st)*Math.min(1,t*3.5),this.k=(this.k+e/.34*t)%6.2832,this.zg+=(Math.min(1,Math.max(-1,a*2.2))+(r&&h?Math.sin(this.f)*.8:0)-this.zg)*Math.min(1,t*6),this.f>628.3&&(this.f-=628.3185),this}get w(){return this.st>.05?(.015+.095*this.st)*Math.sin(this.f+.6):0}},Kw=0;function $w(s,t,e,n){n||=Ah[Kw++%10];let i=new oe,r=new xt(t),a=new Ma,l={iR:{value:new le},iA:{value:r},iB:{value:e===null?r.clone().lerp(new xt(16184298),.85):new xt(e)},iN:{value:Math.max(0,Ah.indexOf(n)<0?31:Ah.indexOf(n))}},{m:o,g:c}=Af(l),h=new zt(new Kt,o);return h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,h.customDepthMaterial=c,i.add(h),s.add(i),va?h.geometry=va.bliski:(h.visible=!1,Rh().then(u=>{h.geometry=u.bliski,h.visible=!0})),{g:i,rower:h,czlowiek:h,krok:a,zMna(u){h.visible=u},klatka(u,d){a.klatka(u,d.v,Math.tan(i.rotation.x/.95),{atak:d.atak,slaby:d.slaby,fi:d.fi,korba:d.korba??null,stoi:d.stoi??null,pedal:d.moc===void 0?null:d.moc>20}),l.iR.value.set(a.f,a.st,a.k,a.zg)}}}var ni=(s,t,e)=>Math.min(e,Math.max(t,s)),Ch=class{constructor(t,e,n){this.dr=t,this.id=n,this.poz=0;try{this.poz=ni(+localStorage.getItem(`zjazd.${n}.rywal`)||0,-4,10)}catch{}e&&(this.k=Xo(e,10228278),this.k.g.rotation.order="YXZ"),this.p={},this.q={},this.nowa(4)}nowa(t){this.s=Math.min(this.dr.meta-1,t+16),this.off=-.6,this.v=0,this.fi=0,this.vf=0,this.t=null,this.sily=1,this.atak=this.slaby=!1,this.klatka(0,null,0,!1)}wynik(t){this.poz=ni(this.poz+(t?1:-1),-4,10);try{localStorage.setItem(`zjazd.${this.id}.rywal`,this.poz)}catch{}}klatka(t,e,n,i){let r=this.dr;if(i&&t>0){r.wez(this.s,this.p);let o=this.s-e.s,c=-9.81*Math.sin(Math.atan(this.p.spadek))-.5*.27*this.v*this.v/80-.05,h=this.poz,u=ni(1+h/4,0,1),d=o>-5&&o<15&&e.v>4;this.sily<=0?this.slaby=!0:this.sily>.45&&(this.slaby=!1),this.atak=d&&!this.slaby,this.sily=ni(this.sily+t*(this.atak?-1/(10.6+h*.8):this.slaby?1/22:o>18?1/45:1/90),0,1);let f=o<-5?ni(-o/40,.3,1):0,p=(.94+.02*h)*(this.atak?1.1:this.slaby?.9:1)*(1+.17*f),x=Gi(r,this.s+2,6.4,4)*p,m=((this.slaby?110:282+6*h-(115-5*h)*ni(this.s/r.meta*1.25-.25,0,1))+(this.atak?60:0)*u+f*70*u-45*(1-u))*ni(1-(this.v-16)/6,0,1),g=this.v+(c+m/80/Math.max(this.v,2.4))*t;this.v=Math.max(0,g>x?Math.max(x,this.v-6.5*t):g);{let b=36+3*h;o>b&&(this.v=Math.min(this.v,Math.max(3.5,Math.min(x,17)*(e.akt>0?.4:.78),e.v*(1-ni((o-b)/110,0,.35))+.9)))}this.s+=this.v*t,r.wez(this.s+6+this.v*.5,this.q);let M=ni(this.q.k*16,-1,1)*(this.p.hw-1.1);if(Math.abs(o)<9&&Math.abs(M-e.off)<1.25){let b=e.off>0?-1:1;M=e.off+b*1.5}M=ni(M,-(this.p.hw-.6),this.p.hw-.6);let y=ni((M-this.off)*1.3,-1.7,1.7);this.off+=y*t*Math.min(1,this.v/5);let v=Math.atan(this.v*this.v*this.p.k/9.81)*.9+y*.07;this.fi+=(ni(v,-.8,.8)-this.fi)*Math.min(1,t*7),this.t===null&&this.s>=r.meta&&(this.t=n),e.oslona=ni(e.oslona+((o>1.5&&o<16&&Math.abs(this.off-e.off)<1?1:0)-e.oslona)*t*3,0,1)}let a=r.punkt(this.s,this.off,this.p);if(!this.k)return;let l=this.k.g;l.visible=!e||Math.abs(this.s-e.s)<260,l.position.set(a.px,a.py,a.pz),l.rotation.set(Math.atan(a.spadek)*.95,-a.th-Math.PI/2,-this.fi),this.k.klatka(t,this)}};var ve=(s,t,e)=>Math.min(e,Math.max(t,s)),zh=(s,t,e)=>s+(t-s)*e,Zw=[{id:"kozica",nazwa:"Kozica",typ:"goral",kolor:14172959,dol:.81,wpadka:.15},{id:"swistak",nazwa:"\u015Awistak",typ:"goral",kolor:3112271,dol:.79,wpadka:.15},{id:"kamikadze",nazwa:"Kamikadze",typ:"zjazdowiec",kolor:14723085,dol:.9,wpadka:.65},{id:"kula",nazwa:"Kula",typ:"zjazdowiec",kolor:2056112,dol:.855,wpadka:.3},{id:"zegarek",nazwa:"Zegarek",typ:"wszechstronny",kolor:8011672,dol:.83,wpadka:.1}],en={grupa:5.2,dzien:.012,dop:1,dobry:1.05,luz:.3,luzOd:.8,luzDo:9,poscig:.08,towarzysz:.86,kryzys:[.8,.6],ciagnie:15,tempoWindy:1.17,zyskWindy:.08,peleton:45,naSzczycie:25,naMecie:13},jo={start:"Sze\u015Bciu z przodu, peleton goni. Siadaj komu\u015B na ko\u0142o.",atak_kozica:"Kozica atakuje! Siadaj na ko\u0142o!",atak_swistak:"\u015Awistak skacze! Siadaj na ko\u0142o!",atak_kamikadze:"Kamikadze rusza w d\xF3\u0142! Trzymaj jego ko\u0142o!",atak_kula:"Kula rusza w d\xF3\u0142! Trzymaj jej ko\u0142o!",tempo_zegarek:"Zegarek dyktuje r\xF3wne tempo. To jest ko\u0142o dla Ciebie.",pusc_nogi:"Atakuj\u0105. Nie go\u0144, jed\u017A swoje.",pusc_dol:"Atakuj\u0105. Pu\u015B\u0107 ich, swoje odrobisz w d\xF3\u0142.",atak_dziura:"Jest dziura! Nie ogl\u0105daj si\u0119, doci\u0105gnij!",atak_kolo:"Siedz\u0105 Ci na kole. Odpu\u015B\u0107 i skocz jeszcze raz.",kolo_kozica:"Kozica wiezie si\u0119 na Twoim kole.",kolo_swistak:"\u015Awistak wiezie si\u0119 na Twoim kole.",kolo_kamikadze:"Kamikadze wiezie si\u0119 na Twoim kole. Zgub go teraz.",kolo_kula:"Kula wiezie si\u0119 na Twoim kole. Zgub j\u0105 teraz.",kolo_zegarek:"Zegarek wiezie si\u0119 na Twoim kole.",odpada:"Jeden odpada. Nie czekaj.",odpada_kamikadze:"Kamikadze odpada! Do\u0142\xF3\u017C, bo w d\xF3\u0142 wr\xF3ci!",odpada_kula:"Kula odpada! Do\u0142\xF3\u017C, bo w d\xF3\u0142 wr\xF3ci!",bomba_kozica:"Kozica przesadzi\u0142a! Teraz, jed\u017A!",bomba_swistak:"\u015Awistak przesadzi\u0142! Teraz, jed\u017A!",szeroko:"Szeroko w agrafce! Bierz go, teraz!",szeroko_kamikadze:"Kamikadze szeroko w agrafce! Teraz!",szeroko_kula:"Kula szeroko w agrafce! Teraz!",nogi_sa:"Nogi masz pe\u0142ne. Czekaj na sw\xF3j moment.",nogi_puste:"Nogi puste. Siadaj na ko\u0142o i oddychaj.",glebia:"Jeszcze troch\u0119! Jeszcze troch\u0119! Doci\u0105gnij!",bomba_ja:"Odci\u0119\u0142o. Kr\u0119\u0107 lekko, to minie.",tunel_wejdz:"Za chwil\u0119 zw\u0119\u017Cenie! Na czo\u0142o, teraz!",tunel_kolo:"Zaraz zw\u0119\u017Cenie w t\u0142umie. Nie zgub ko\u0142a!",tunel_pierwszy:"Masz pierwsze miejsce w t\u0142umie! Nikt Ci\u0119 nie minie!",sto:"Sto metr\xF3w do premii! Wszystko, co masz!",premia_1:"Premia jest Twoja! S\u0142yszysz ich? A teraz w d\xF3\u0142!",premia_2:"Drugie miejsce na premii. Teraz w d\xF3\u0142!",premia_dalej:"Szczyt. Oddychaj. Etap wygrywa si\u0119 na dole.",zapas_5:"Pi\u0119\u0107 sekund zapasu. P\u0142ynnie, bez szarpania.",zapas_10:"Dziesi\u0119\u0107 sekund zapasu! P\u0142ynnie, bez szarpania.",strata_5:"Pi\u0119\u0107 sekund do czo\u0142a. Odrabiaj na hamowaniach.",strata_10:"Dziesi\u0119\u0107 sekund do czo\u0142a. Jeszcze ich dopadniesz!",strata_20:"Dwadzie\u015Bcia sekund do czo\u0142a. Po kolei, jeden za drugim.",prowadzisz:"Prowadzisz! Spokojna g\u0142owa!",plecy_kamikadze:"Kamikadze na plecach! Zamknij \u015Brodek!",plecy:"Siedzi Ci na plecach! Zamknij \u015Brodek!",blisko:"Masz go na wyci\u0105gni\u0119cie r\u0119ki. Cierpliwie.",peleton_20:"Peleton dwadzie\u015Bcia sekund. Nie zwalniaj.",peleton_10:"Peleton dziesi\u0119\u0107 sekund! Jed\u017A!",peleton_ma:"Peleton dojecha\u0142. Trzymaj si\u0119 z przodu!",peleton_dziura:"Znowu masz dziur\u0119 nad peletonem! Jed\u017A!",peleton_lapie:"Peleton \u0142yka kolejnego. Nie daj si\u0119.",winda_masz:"Masz Wind\u0119. Zawo\u0142aj, to poci\u0105gnie.",winda_idzie:"Winda wychodzi! Siadaj mu na ko\u0142o!",winda_koniec:"Winda dalej nie jedzie. Teraz ju\u017C sam charakter.",winda_wraca:"Winda czeka na Ciebie. Bierz jego ko\u0142o!",winda_odpadl:"Winda zosta\u0142 z ty\u0142u. Jedziesz bez niego.",kilometr_przod:"Ostatni kilometr i prowadzisz! Nie ogl\u0105daj si\u0119!",kilometr_tyl:"Ostatni kilometr! Masz nogi, to teraz!",finisz:"Trzysta metr\xF3w! Teraz albo wcale!",upadek:"Wstawaj, nic si\u0119 nie sta\u0142o! Jed\u017A!",meta_1:"Jest! Masz to! Ucieczka udana!",meta_podium:"Podium! \u015Awietna robota!",meta_dalej:"Meta. Ju\u017C wiem, gdzie to odrobimy."},ps=s=>`${Math.max(.1,s).toFixed(1).replace(".",",")} s`,Ih=class{constructor(t,e,{id:n,szczyt:i,typ:r,zrob:a,ziarno:l}={}){this.dr=t,this.id=n,this.szczyt=i,this.typ=(typeof r=="string"?qn[r]:r)||qn.wszechstronny,this.ziarno=l,this.p={},this.q={},this.poz=0;try{this.poz=ve(+localStorage.getItem(`zjazd.${n}.poziom`)||0,-4,10)}catch{}let o=t.n,c=t.d;this.vb=new Float32Array(o),this.sr=new Float32Array(o);for(let u=0;u<o;u++){this.vb[u]=Gi(t,u+2,6.4,4);let d=Math.max(0,u-12),f=Math.min(o-1,u+12);this.sr[u]=(c[f*7+1]-c[d*7+1])/(f-d)}this.wz=this.wzorzec();let h=(u,d)=>{let f=e&&a?a(e,u.kolor,d==="goral"):null;return f&&(f.g.rotation.order="YXZ"),{...u,k:f,T:qn[d],gracz:!1,cz:new Float32Array(o)}};this.ja={id:"gracz",nazwa:"Ty",typ:this.typ.id,kolor:16184298,gracz:!0,cz:new Float32Array(o)},this.ry=Zw.map(u=>h(u,u.typ)),this.w=h({id:"winda",nazwa:"Winda",typ:"wszechstronny",kolor:16184298,pomocnik:!0},"wszechstronny"),this.w.T={...qn.wszechstronny,mocniej:.8,calosc:2.4},this.pomocnik={nazwa:"Winda",kolor:16184298,zostalo:3,ciagnie:!1,sek:0,s:0,off:0,odpadl:!1},this.jada=[this.ja,...this.ry],this.wsz=[...this.jada,this.w],this.nowy(4,null)}wzorzec(){let t=new Float32Array(this.dr.n),e=qn.wszechstronny,n=.04,i=this.szczyt,r=6;for(let a=0;i<this.dr.n-2&&a<1500;a+=n){let l=Math.floor(i),o=this.dr.d[l*7+8]-this.dr.d[l*7+1],c=this.vb[l]*.84,h=r<c-1?e.tempo*ve(1-(r-e.obroty)/6,0,1):0;r=Math.max(3,Math.min(c<r?Math.max(c,r-6.5*n):c,r+(-9.81*Math.sin(Math.atan(o))-.049+h/r/e.waga-.5*(e.cda-e.tuck*.6)*r*r/e.waga)*n)),i+=r*n;for(let u=l;u<=i&&u<t.length;u++)t[u]=r}return t}los(){return(this.z=this.z*16807%2147483647)/2147483647}ok(t,e){return t+(e-t)*this.los()}nowy(t,e,n=this.ziarno){this.z=n?1+n*7919%2147483645:1+Math.floor(Math.random()*2147483645);for(let o=0;o<5;o++)this.los();this.start=t,this.czas=0,this.premia=null,this.kom=[],this.ostR=-9,this.wyn=null,this.poSzczycie=null,this.zryw=null,this.mocno=0,this.zHolu=0,this.klasa=1.03,this.ja.typ=this.typ.id,this.byl={},this.slad={pust:null,kolo:0,pod:0,upadki:[],ataki:[],pelne:0,bomby:[],nogiSz:1},this.tunel=this.dr.tlum?.[0]?.od??this.szczyt-170;let i=this.szczyt-t,r=-1;this.stromo=t+i*.5;for(let o=Math.round(t+i*.42);o<t+i*.62;o++){let c=0;for(let h=0;h<80;h+=8)c+=this.sr[Math.min(this.dr.n-1,o+h)];c>r&&(r=c,this.stromo=o)}let a={swistak:[4.4,-1.7],kozica:[7.4,.1],kamikadze:[9.4,-1.4],kula:[11.8,.05],zegarek:[14,-1.1],winda:[-3,-.9]},l=en.dzien+this.ok(-.06,.045);for(let o of this.wsz){let[c,h]=a[o.id]||[0,0];Object.assign(o,mh(),{s:t+c,v:e?e.v:0,off:1.4+h+(o.gracz?0:this.ok(-.1,.1)),fi:0,vf:0,atak:!1,stojka:!1,stoi:0,slaby:!1,t:null,tSzczyt:t>this.szczyt?0:null,korba:this.los()*6,kadencja:0,moc:0,tuck:0,oslona:0,spadek:0,miejsce:1,strata:0}),o.do=Math.floor(o.s);for(let u=0;u<=o.do;u++)o.cz[u]=(u-o.s)/5.3}e&&(this.ja.s=e.s,this.ja.off=e.off,Object.assign(e,mh(),{kolo:null,naKole:null,hol:0,oslona:0})),this.pierwszy=this.los()<.6?"swistak":"kozica";for(let o of this.wsz)o.gracz||Object.assign(o,{tryb:"grupa",ile:this.ok(0,5),zmianaPo:this.ok(11,16),strona:0,tS:0,cel:null,dno:this.los()<.2?0:this.ok(.08,.2),forma:o.dol+l+this.ok(-.025,.025)+.014*this.poz,dl:0,falaT:0,fala:1,luz:o.typ==="goral"?this.ok(0,4):this.ok(0,7),kryzys:9,przestrzal:this.los()<o.wpadka?this.ok(o.id==="kamikadze"?.35:.1,.93):9,postoj:0,sprint:this.ok(.15,.4),ustap:0,plan:this.plan(o,i).filter(c=>c.s>t+20),blad:this.los()<.55?this.ok(.12,.9):9,odp:0,wP:!1,lapany:!1,zr:null,tz:null,dyk:0,przesada:this.los()<(o.typ==="goral"?.35:0)?this.ok(.45,1):0});for(let o of en.kryzys)this.los()<o&&(this.ry[[0,0,1,1,4][Math.floor(this.los()*5)]].kryzys=this.ok(.15,.6));Object.assign(this.pomocnik,{zostalo:3,ciagnie:!1,sek:0,odpadl:!1}),Object.assign(this.w,{tryb:"za",forma:.9,czeka:!1}),this.peloton={s:t-en.peleton*5.3,v:5.3,sek:en.peleton,zlapal:!1},this.progi=[20,10],t<this.szczyt&&this.mow("start",1),this.klatka(0,e,0,!1)}plan(t,e){let n=this.start,i=this.szczyt,r=this.tunel,a=this.pierwszy===t.id?[{s:n+this.ok(250,350),dl:this.ok(8,11)}]:[];return t.id==="kozica"?[...a,{s:this.stromo+this.ok(-30,40),dl:this.ok(14,20)},{s:r-this.ok(25,60),dl:10,calosc:!0}]:t.id==="swistak"?[...a,{s:r-this.ok(60,130),dl:15},{s:r-this.ok(5,30),dl:9,calosc:!0}]:t.id==="kamikadze"?[{s:i+this.ok(5,40),dl:this.ok(9,14)}]:t.id==="kula"?[{s:i+this.ok(60,260),dl:this.ok(8,12)}]:[]}klatka(t,e,n,i){let r=this.ja,a=this.w;if(e&&(r.s=e.s,r.v=e.upadek?0:e.v,r.off=e.off,r.nogi=e.nogi,r.fi=e.fi,r.moc=e.moc,r.slaby=e.pusto||e.bomba>0,r.stojka=!!e.stojka),i&&t>0&&e){let l=Math.ceil(t/.021),o=t/l;for(let c=1;c<=l;c++)this.krok(o,e,n-t+o*c);this.sledz(t,e,n)}else if(e&&this.czas===0)for(let l of this.wsz)l.gracz||(l.v=e.v);this.pomocnik.s=a.s,this.pomocnik.off=a.off;for(let l of this.wsz){if(!l.k)continue;let o=this.dr.punkt(l.s,l.off,this.p),c=l.k.g;c.visible=Math.abs(l.s-r.s)<420&&!(l.pomocnik&&this.pomocnik.odpadl&&l.s<r.s-60),c.position.set(o.px,o.py,o.pz),c.rotation.set(Math.atan(o.spadek)*.95,-o.th-Math.PI/2,-l.fi),l.k.klatka(t,l)}}krok(t,e,n){let i=this.ja,r=this.dr,a=this.w;this.czas=n;let l=null,o=0,c=null;for(let d of this.wsz){let f=d.s-i.s,p=Math.abs(d.off-i.off);if(d===i||f<=.5||f>9)continue;let x=ve((f-1.2)/.8,0,1)*ve((8-f)/2.5,0,1)*ve((1.05-p)/.35,0,1);x>o&&(o=x,c=d),(p<.85||d.tryb==="zmiana"&&p<1.9&&f<5)&&!(d===a&&a.tryb!=="ciagnie")&&(!l||f<l.m)&&(l={v:d.v,m:f})}e.oslona=ve(e.oslona+(o-e.oslona)*t*3,0,1),e.kolo=l,e.naKole=o>.4?c.nazwa:e.oslona<.3?null:e.naKole,this.zHolu+=t*e.hol,e.hol+=((c===a&&a.tryb==="ciagnie"?o:0)-e.hol)*Math.min(1,t*3);let h=this.typ,u=e.moc>h.tempo*1.14&&i.s<this.szczyt;if(this.mocno=u?this.mocno+t:0,i.atak=this.mocno>.4,(this.mocno>1||e.hol>.6&&a.tryb==="ciagnie"&&i.s<this.szczyt)&&!(this.zryw?.kto===i&&n-this.zryw.t<9)&&(this.zryw={kto:i,t:n}),this.kompan=null,i.s<this.szczyt&&i.tSzczyt===null){let d=null,f=!1;for(let p of this.ry){let x=p.s-i.s;(x<0?x>-14:x<5)&&(f=!0),x>0&&p.s<this.szczyt&&(!d||p.s<d.s)&&(d=p)}!f&&d&&d.s-i.s<90&&(this.kompan=d)}for(let d of this.ry)this.jedz(d,t,n,e);if(this.winda(t,n,e),!e.upadek)for(let d of this.wsz){if(d===i)continue;let f=d.s-i.s;if(Math.abs(f)>1.8)continue;f>0&&f<1.75&&Math.abs(d.off-i.off)<.5&&e.v>d.v&&(e.v>d.v+1.2&&(e.otarcie=Math.max(e.otarcie,.5)),e.v=Math.max(d.v,e.v-14*t));let p=i.off-d.off,x=.5-Math.abs(p);if(Math.abs(f)<1.5&&x>0&&Math.abs(i.off)<r.wez(i.s,this.q).hw){let m=Math.sign(p||1)*Math.min(x,1.6*t);e.x-=Math.sin(this.q.th)*m,e.z+=Math.cos(this.q.th)*m,i.off+=m,e.otarcie=Math.max(e.otarcie,.3)}}for(let d of this.wsz){let f=Math.min(r.n-1,Math.floor(d.s));for(;d.do<f;)d.cz[++d.do]=n;d!==a&&(d.tSzczyt===null&&d.s>=this.szczyt&&(d.tSzczyt=n,(this.premia||=[]).push({nazwa:d.nazwa,kolor:d.kolor,gracz:d.gracz}),d.gracz&&this.naSzczycie()),d.t===null&&d.s>=r.meta&&(d.t=n,d.gracz&&this.naMecie()))}this.gon(t,n)}jedz(t,e,n,i){let r=this.dr,a=r.wez(t.s,this.p),l=Math.min(r.n-1,Math.floor(t.s)),o=t.T,c=this.ja,h=a.spadek;t.spadek=h;let u=null,d=1e9,f=1e9;for(let T of this.wsz){if(T===t)continue;let A=T.s-t.s;A>0&&A<d?(d=A,u=T):A<=0&&!T.gracz&&!T.pomocnik&&-A<f&&(f=-A)}let p=t.s-c.s,x=t.s>this.szczyt||h<-.02,m=c.t===null&&t.s>c.s?n-this.kiedy(t,c.s)+this.zHolu*en.zyskWindy:0;t.slaby=t.pusto||t.bomba>0,t.falaT-=e,t.falaT<=0&&(t.falaT=this.ok(4,8),t.fala=this.ok(.975,1.02));let g=i.akt>0?ve((m-t.luz*en.luzOd)/en.luzDo,0,1)*(t.s>this.szczyt?ve((en.dobry-this.klasa)/.1,0,1):1):0,M=c.t===null&&t.s<c.s&&this.miejsce===1?ve(4-(n-this.kiedy(c,t.s))/4,0,1):0,y=0,v=9,b=60,w,_=!1,S=!1;if(t.t!==null)b=Math.max(4.5,this.vb[l]*.8-(t.s-r.meta)*.06),w=1.2;else if(x){let T=(t.s-this.szczyt)/(r.meta-this.szczyt),A=t.s>r.meta-1e3,C=(t.forma*(1-en.dop*ve(en.dobry-this.klasa,0,.16))+en.poscig*M-(T>t.kryzys?.18:0)+(A&&t.nogi>.2?.03:0))*t.fala*(1-en.luz*g);T>t.blad&&(t.blad=9,t.dl=this.ok(2.2,3.6)),t.dl>0&&(t.dl-=e,C*=.72),T>t.przestrzal&&this.vb[l]<8.5&&(t.przestrzal=9,t.postoj=this.ok(2.6,4.4),t.szer=-Math.sign(a.k||1),p>0&&p<130&&this.mow(jo["szeroko_"+t.id]?"szeroko_"+t.id:"szeroko",3)),this.atakuj(t,e,n),t.atak&&(C*=1.03),b=this.vb[l]*C,t.postoj>0&&(t.postoj-=e,b=Math.min(b,2.2)),t.v>b-1?v=0:t.nogi>(t.atak||A?0:t.sprint+.25*g)&&t.v<o.obroty+2&&(y=1),_=!0,w=t.postoj>0?t.szer*(a.hw-.6):ve(r.wez(t.s+6+t.v*.5,this.q).k*16,-1,1)*(a.hw-1.1)}else{this.atakuj(t,e,n),this.reaguj(t,n),b=this.vb[l]*.97;let T=(t.s-this.start)/(this.szczyt-this.start),A=d>9||u.tryb==="zmiana";if(w=ve(1.1-r.wez(t.s+7,this.q).k*5,-(a.hw-.9),a.hw-.9),t.tryb==="atak")y=1,S=t.calosc,_=!0;else if(t.tryb==="goni"){let C=t.cel.s-t.s;t.nogi<t.dno||C>42||n-t.odK>40?t.tryb="tempo":(y=C>2.4?ve((C-2.4)*.35+(t.cel.v-t.v)*.8,0,1):0,S=t.cel.stojka&&C>3.5&&t.nogi>.35&&t.typ!=="zjazdowiec",_=u!==t.cel||C>5,C<4&&!t.cel.atak&&n-t.odK>5&&(t.tryb="tempo"))}else if(t.tryb==="zmiana")t.ile+=e,(f>7&&d>2.3&&(p>3||p<0)&&Math.abs(t.off-u?.off)<.6||t.ile>14)&&(t.tryb="grupa",t.ile=0),f<7?w-=1.6:p>0&&p<3.4?w=t.off:u&&(w=u.off);else if(t.tryb==="grupa")A?(t.ile+=e,t.ile>t.zmianaPo&&f<5&&(t.tryb="zmiana",t.ile=0,t.zmianaPo=this.ok(11,16))):t.ile=0,(t.id==="zegarek"&&T>.3||d>14&&d<160)&&(t.tryb="tempo");else if(t.tryb==="tempo"){_=!0;let C=t.typ==="zjazdowiec"?.5:t.typ==="goral"?.35:T>.75?.4:2;d>3&&d<45&&t.nogi>C&&(y=.3),t.id==="zegarek"&&!t.dyk&&p>2&&p<25&&n>30&&(t.dyk=1,this.mow("tempo_zegarek",1))}if(y===0&&!A&&t.tryb!=="zmiana"){let C=u.v-t.v+(d-2.4)*.5;C>0&&t.nogi>.3&&d<9&&(y=ve(C*.5,0,.4)),(u.gracz||u.pomocnik)&&u.v<this.wGrupie(t.s)-.3&&d<5&&(_=!0)}if(y===0){let C=o.waga*en.grupa/o.tempo;t.tryb==="grupa"&&t.v>4&&(v=C),t.tryb==="zmiana"&&(v=C*(t.ile>1.8||f>4?.88:1))}v*=1+.006*this.poz-.05*g,t.s<this.start+250&&p>12&&!t.atak&&(b=Math.min(b,Math.max(n<20?2.4:this.wGrupie(t.s)*.8,c.v+.3-(p-12)*.12))),t===this.kompan&&!t.atak&&(b=Math.min(b,Math.max(this.wGrupie(t.s)*en.towarzysz,c.v+(4-p)*.08))),gh(r,t.s)&&!(u&&u.v<3.2)&&(_=!1)}this.poprzek(t,e,w,a,x,_,u,d,i),t.ustap&&(b=Math.min(b,Math.max(3,t.v-t.ustap))),this.rusz(t,e,b,t.bomba>0?.5:.5+.5*y,S,v,x&&y===0,a)}rusz(t,e,n,i,r,a,l,o){let c=t.T,h=this.dr,u=o.spadek,d=0;for(let y of this.wsz){let v=y.s-t.s;if(y===t||v<=0||v>12)continue;let b=Math.abs(y.off-t.off);b<1.05&&(d=Math.max(d,ve((8-v)/2.5,0,1))),b<(y.tryb==="zmiana"?.6:.78)&&(n=Math.min(n,Math.max(0,y.v+(v-2.1-(u<-.02?y.v*.06:0))*(v<2.1?2.5:.9))))}t.oslona+=(d-t.oslona)*Math.min(1,e*3),t.tuck+=((l&&t.v>c.obroty&&t.v<n-.5?1:0)-t.tuck)*Math.min(1,e*3),t.v>n&&(a=Math.min(a,ve(1-(t.v-n)*3,0,1)));let f=t.bomba,p=Vd(c,t,i,r,a,t.oslona,t.v,e);if(t.stojka=r&&t.bomba<=0,t.stoi+=((t.stojka?1:0)-t.stoi)*Math.min(1,e*4),t.bomba>f+1&&!t.pomocnik){let y=t.s-this.ja.s;y>-8&&y<70&&jo["bomba_"+t.id]&&this.mow("bomba_"+t.id,3)}let x=Math.atan(u),m=-9.81*Math.sin(x)+Math.min(p/Math.max(t.v,2.5)/c.waga,3.2)-.5*(c.cda-c.tuck*t.tuck)*(1-Gd*t.oslona)*t.v*t.v/c.waga-.049*Math.cos(x),g=t.v+m*e;t.v=Math.max(0,g>n?Math.max(n,t.v-6.5*e):g),t.moc=p,t.kadencja+=(Wd(t.v,p/c.tempo,t.stojka)-t.kadencja)*Math.min(1,e*6),t.korba+=e*t.kadencja/60*Math.PI*2,t.s=Math.min(h.n-3,t.s+t.v*e);let M=Math.atan(t.v*t.v*o.k/9.81)*.9+t.vf*.07;t.fi+=(ve(M,-.8,.8)-t.fi)*Math.min(1,e*7)}wGrupie(t){return en.grupa/(9.81*Math.max(.01,this.sr[ve(Math.floor(t),0,this.dr.n-1)])+.1)}atakuj(t,e,n){if(t.atak){t.zostalo-=e;let r=t.calosc?0:t.dno;(t.zostalo<=0||t.nogi<=r&&!(t.calosc&&t.glebia<t.przesada)||t.typ==="goral"&&t.s>this.szczyt+15)&&(t.atak=t.calosc=!1,t.tryb="tempo");return}let i=t.plan[0];!i||t.s<i.s||(t.plan.shift(),!(t.nogi<(i.calosc?.06:.35)||t.bomba>0)&&(i.calosc&&this.wsz.some(r=>r.s>t.s+26&&!r.pomocnik)||(t.atak=!0,t.tryb="atak",t.calosc=!!i.calosc,t.zostalo=i.dl+(i.calosc?12*t.przesada:0),t.s<this.szczyt&&(this.zryw={kto:t,t:n},i.calosc||this.slad.ataki.push({nazwa:t.nazwa,s:this.ja.s,nogi:this.ja.nogi,r:t})),this.mowAtak(t))))}reaguj(t,e){let n=this.zryw;if(!n||n.kto===t||n===t.zr)return;if(t.tz!==n){t.tz=n,t.zegarT=e+this.ok(.5,1.3);return}if(e<t.zegarT||n.kto.s<t.s-2&&e-n.t<12||(t.zr=n,t.atak))return;let i=n.kto.s-t.s,r=(t.s-this.start)/(this.szczyt-this.start);if(i<-6||i>40)return;let a=n.kto.gracz&&t.nogi>.4?t.typ==="goral"?.9:t.id==="zegarek"?.5:.35:t.typ==="goral"?t.nogi>.5?.7:.15:t.typ==="zjazdowiec"?t.nogi>.6&&r>.72?.25:.08:.1;this.los()<a?(t.tryb="goni",t.cel=n.kto,t.odK=e,t.dno=this.ok(.15,.4)):t.tryb!=="zmiana"&&(i>6||r>.38)&&(t.tryb="tempo")}poprzek(t,e,n,i,r,a,l,o,c){let h=this.ja,u=gh(this.dr,t.s),d=Math.min(i.hw-.55,u?u-.4:9),f=-d,p=d;if(t.tS-=e,u&&(n=ve(n,-.5,.5)),!r&&l&&o<9&&!a&&l.tryb!=="zmiana"&&(n=l.off),l&&o<3.5+Math.max(0,t.v-l.v)*1.6+(a?1.5:0)&&(a||l.tryb==="zmiana")&&Math.abs(n-l.off)<1.15){if(t.tS<=0||!t.strona){let y=l.off+d,v=d-l.off,b=t.off<l.off?-1:1;(b<0?y:v)<1.1&&(b=-b);for(let w of this.wsz)if(w!==t&&w!==l&&Math.abs(w.s-t.s-1)<3.5&&Math.abs(w.off-l.off-b*1.15)<.8){b=-b;break}(b<0?y:v)>=1?(t.strona=b,t.tS=1.6):t.strona=0}n=t.strona?l.off+t.strona*1.2:l.off}else t.tS<=0&&(t.strona=0);let x=t.s-h.s;if(!t.pomocnik&&!u&&x>0&&x<(r?9:4.5)&&c.v>t.v+(r?-.5:.5)&&Math.abs(n-h.off)<1.2){let y=h.off>0?-1:1;n=h.off+(Math.abs(t.off-h.off)>.5?Math.sign(t.off-h.off):y)*1.3}let m=0;for(let y of this.wsz){if(y===t)continue;let v=y.s-t.s,b=t.off-y.off;if(v>2.1||v<(y.gracz?t.pomocnik?-2.2:-3.1:-2.1)||Math.abs(b)<.5&&Math.abs(v)>1.75)continue;let w=Math.abs(b)>.05?Math.sign(b):y.off>0?-1:1,_=y.off+w*(y.gracz?.95:.82);w<0?p=Math.min(p,_):f=Math.max(f,_),(_*w>d||f>p)&&v>-.6&&(m=Math.max(m,.5,t.v-y.v+.7))}f>p?n=ve((f+p)/2,-d,d):n=ve(ve(n,f,p),-d,d),t.ustap=m;let g=t.off<f-.02||t.off>p+.02,M=g?2.6:r||t.tryb==="idzie"?1.7:.9;t.vf=ve((n-t.off)*(g?5:1.3),-M,M)*Math.min(1,t.v/4),t.off+=t.vf*e,Math.abs(t.off)>d&&(t.off-=Math.sign(t.off)*Math.min(Math.abs(t.off)-d,1.4*e))}pomoc(t=!1){let e=this.w,n=this.pomocnik;return n.odpadl||n.zostalo<1||n.ciagnie||e.tryb==="idzie"||this.ja.t!==null||Math.abs(e.s-this.ja.s)>45?!1:(n.zostalo--,n.ciagnie=!0,n.sek=en.ciagnie,e.tryb="idzie",e.szuka=0,e.odT=this.czas,this.mow(t?"winda_wraca":"winda_idzie",4),!0)}winda(t,e,n){let i=this.w,r=this.pomocnik,a=this.ja,l=this.dr,o=l.wez(i.s,this.p),c=Math.min(l.n-1,Math.floor(i.s)),h=i.s-a.s,u=i.s>this.szczyt||o.spadek<-.02,d=!!n.upadek;i.spadek=o.spadek,i.slaby=r.odpadl;let f,p,x=9,m=this.vb[c]*(u?ve(.86+(this.klasa-1)*.8,.74,.96):.97);i.nogi=i.sufit=1,i.pusto=!1,i.glebia=i.bomba=0,d?(r.ciagnie&&(r.ciagnie=!1,r.zostalo++,i.tryb="za"),i.czeka=r.zostalo>0):i.czeka&&(i.czeka=!1,Math.abs(h)<45&&this.pomoc(!0));let g=u?ve(l.wez(i.s+6+i.v*.5,this.q).k*16,-1,1)*(o.hw-1.1):ve(.9-l.wez(i.s+7,this.q).k*5,-(o.hw-.9),o.hw-.9);if(r.odpadl)f=u?m*.8:4.2,p=o.hw-.7,x=.8;else if(i.tryb==="idzie"){if(f=a.v+ve((3.6-h)*1.3,.8,3.4),(i.szuka-=t)<=0){i.szuka=1.2;let v=o.hw-.55,b=o.hw-.55;for(let w of this.wsz){let _=w.s-i.s;w===i||_<-1||_>7||(w.off<a.off+.3&&(v=Math.min(v,w.off+o.hw-.55)),w.off>a.off-.3&&(b=Math.min(b,o.hw-.55-w.off)))}i.strona=b>=v?1:-1,i.tor=i.strona>0?o.hw-.55-Math.max(0,b-1.1)*.6:-(o.hw-.55)+Math.max(0,v-1.1)*.6}p=h<2.3?i.tor:a.off,h>2.4?(i.tryb="ciagnie",i.tor=i.off):e-i.odT>14&&(i.tryb="za",i.strona=0,r.ciagnie=!1,r.zostalo++)}else if(i.tryb==="ciagnie"){r.sek-=t;let v=this.typ.tempo/this.typ.waga*en.tempoWindy*ve(n.moc/this.typ.tempo,1,1.32),b=u?60:v/(9.81*Math.max(.012,this.sr[c])+.11);f=Math.min(b,a.v+(3.7-h)*.9+(u?.3:.15)),i.tor=zh(i.tor??i.off,g,Math.min(1,t*.8)),p=i.tor,r.sek<=0&&(r.sek=0,r.ciagnie=!1,i.tryb="schodzi",i.strona=0,r.zostalo===0&&(r.odpadl=!0,this.mow("winda_koniec",3)))}else if(i.tryb==="schodzi")f=Math.max(3,a.v-1.3),i.strona||=a.off>.2?-1:1,p=a.off+i.strona*1.25,h<-2.4&&(i.tryb="za",i.strona=0);else{let v=this.ry.some(w=>w.s<a.s-.6&&w.s>a.s-4&&Math.abs(w.off-a.off)<.9),b=v?-5.6:-2.9;f=d?ve((b-h)*.8,0,6):a.v+(b-h)*.6,p=h>-1.5?a.off+(i.off>a.off?1.2:-1.2):Math.abs(h)<12?a.off:g,h<-140&&!d&&(r.odpadl=!0,this.mow("winda_odpadl",2))}i.tryb!=="ciagnie"&&i.tryb!=="idzie"&&(i.tor=i.off);let M=null,y=1e9;for(let v of this.wsz){let b=v.s-i.s;v!==i&&b>0&&b<y&&(y=b,M=v)}this.poprzek(i,t,p,o,u,i.tryb==="idzie"||i.tryb==="ciagnie"||M!==a,M,y,n),i.ustap&&(f=Math.min(f,Math.max(2.5,i.v-i.ustap))),f=Math.max(0,Math.min(f,m)),i.v>f-.05&&(x=Math.min(x,ve((9.81*Math.max(0,o.spadek)+.1)*i.T.waga*f/i.T.tempo*(1-(i.v-f)*2),0,1.6))),this.rusz(i,t,f,1,i.tryb==="idzie"&&!u,x,u&&i.v>12,o)}gon(t,e){let n=this.peloton,i=this.ja,r=this.szczyt,a=ve(Math.floor(n.s),0,this.dr.n-1);if(i.t!==null&&n.zlapal)return;let l=99,o=0;for(let f of this.ry)f.wP&&o++;if(o>1&&n.sek>8)for(let f of this.ry)!f.wP&&f.t===null&&f.s<i.s&&f.s-n.s<14&&(l=Math.min(l,f.v+(f.s-n.s-7)*.3));let c=n.s<r?zh(en.peleton,en.naSzczycie,ve((n.s-this.start)/(r-this.start),0,1)):zh(en.naSzczycie,en.naMecie,ve((n.s-r)/(this.dr.meta-r),0,1)),h=n.s<r,u=n.s<0?5.5:this.sr[a]>-.02?ve(5.5/(9.81*Math.max(0,this.sr[a])+.08),4,11):this.vb[a]*.9,d=Math.min(u*ve(1+(n.sek-c)*(h?.011:.024),h?.95:.74,h?1.05:1.06),17,l);n.v+=ve(d-n.v,-6*t,1.2*t),n.s+=n.v*t,n.s>i.s-5&&(n.s=i.s-5,n.v=i.v,!n.zlapal&&e>5&&(n.zlapal=!0,this.mow("peleton_ma",4))),n.sek=Math.max(0,e-(n.s<=this.start?(n.s-this.start)/5.3:this.kiedy(i,n.s))),n.zlapal&&n.sek>4&&(n.zlapal=!1,this.mow("peleton_dziura",3));for(let f of this.ry)f.t===null&&f.s<n.s+2?(f.wP||(f.wP=!0,n.sek>2&&!f.lapany&&(f.lapany=!0,this.mow("peleton_lapie",1))),f.s=n.s+2,f.v=Math.max(f.v,n.v)):f.s>n.s+12&&(f.wP=!1)}kiedy(t,e){let n=Math.floor(e);return n<0?(e-t.cz[0])/5.3:n+1>t.do?t.t!==null&&e>=this.dr.meta?t.t:this.czas:zh(t.cz[n],t.cz[n+1],e-n)}tabela(){let t=[...this.jada].sort((n,i)=>(n.t??1e9)-(i.t??1e9)||i.s-n.s),e=t[0];return t.forEach((n,i)=>{n.miejsce=i+1,n.strata=i===0?0:n.t!==null?n.t-e.t:Math.max(0,this.czas-this.kiedy(e,Math.min(n.s,this.dr.meta)))}),t}get miejsce(){let t=this.ja,e=1;for(let n of this.ry)(t.t!==null?n.t!==null&&n.t<t.t:n.t!==null||n.s>t.s)&&e++;return e}obok(t){let e=this.ja,n=null,i=1e9;for(let r of this.ry){let a=(r.s-e.s)*t;a>0&&a<i&&(i=a,n=r)}return n&&{nazwa:n.nazwa,kolor:n.kolor,m:i,sek:Math.max(0,this.czas-(t>0?this.kiedy(n,e.s):this.kiedy(e,n.s)))}}get przod(){return this.obok(1)}get tyl(){return this.obok(-1)}mow(t,e=1){if(!jo[t]||this.ja.t!==null&&!t.startsWith("meta"))return;let n=t.split("_")[0];this.kom=this.kom.filter(i=>i.waga>e||i.t!==n&&e<3),this.kom.push({t:n,klucz:t,tekst:jo[t],waga:e,o:this.czas})}radio(){this.kom=this.kom.filter(n=>this.czas-n.o<2.5+n.waga*2);let t=this.kom[0],e=this.ja;return!t||this.czas-this.ostR<7&&t.t!=="meta"||e.t===null&&t.waga<4&&e.s>this.szczyt&&(this.poSzczycie&&this.czas<this.poSzczycie||Math.abs(e.fi)>.3||this.vb[Math.min(this.dr.n-1,Math.floor(e.s+e.v))]<e.v*1.1)?null:(this.kom.shift(),this.ostR=this.czas,{t:t.t,klucz:t.klucz,tekst:t.tekst})}mowAtak(t){let e=t.s-this.ja.s;if(t.s>this.szczyt){e>-12&&e<60&&this.mow("atak_"+t.id,2);return}e<-15||e>60||t.calosc||this.mow(e>30||this.ja.nogi<.35?"pusc_nogi":this.typ.id==="zjazdowiec"&&this.szczyt-t.s<350?"pusc_dol":"atak_"+t.id,2)}naSzczycie(){let t=this.premia.length;this.slad.nogiSz=this.ja.nogi,this.mow(t===1?"premia_1":t===2?"premia_2":"premia_dalej",4),this.poSzczycie=this.czas+13}naMecie(){let t=this.miejsce;this.kom=[],this.mow(t===1?"meta_1":t<4?"meta_podium":"meta_dalej",4)}sledz(t,e,n){let i=this.ja,r=this.slad,a=this.byl,l=this.szczyt,o=this.pomocnik;if(i.t!==null)return;let c=this.miejsce,h=(d,f=1,p=1e9)=>{n-(a[d]??-1e9)<p||(a[d]=n,this.mow(d,f))};e.upadek&&!a.lezy&&(r.upadki.push(i.s),this.mow("upadek",3)),a.lezy=!!e.upadek,e.glebia>.12&&h("glebia",4,60),e.bomba>1&&!(a.bylaB>1)&&(r.bomby.push(i.s),this.mow("bomba_ja",3)),a.bylaB=e.bomba;let u=null;for(let d of this.ry){let f=i.s-d.s;f>1.2&&f<5.5&&Math.abs(d.off-i.off)<.8&&(u=d)}if(a.wieziony=u&&u===a.kto?(a.wieziony||0)+t:0,a.kto=u,i.s<l){if(r.pod+=t,e.oslona>.5&&(r.kolo+=t),a.wieziony>6&&a.kolejne!==u.id&&(a.kolejne=u.id,this.mow("kolo_"+u.id,1)),r.pust===null&&(e.pusto||e.glebia>0)&&(r.pust={s:i.s,t:n}),e.pusto&&!this.mocno&&h("nogi_puste",2,45),this.mocno>9){let f=this.tyl;f&&f.sek>1.2&&c===1?h("atak_dziura",2):u&&h("atak_kolo",2,40)}n>45&&i.s<this.tunel-250&&i.nogi>.95&&this.mocno===0&&h("nogi_sa"),o.zostalo===3&&n>28&&i.s<l-200&&h("winda_masz",1);let d=this.dr.tlum?.length;d&&i.s>this.tunel-130&&i.s<this.tunel&&h(this.typ.id==="zjazdowiec"||i.nogi<.3?"tunel_kolo":"tunel_wejdz",3),d&&i.s>this.tunel+15&&c===1&&h("tunel_pierwszy",3),i.s>l-105&&c<4&&i.nogi>.1&&h("sto",2);for(let f of this.ry)!f.odp&&f.s<i.s-15&&f.s>i.s-60&&f.v<i.v&&n>25&&(f.odp=1,this.mow(jo["odpada_"+f.id]?"odpada_"+f.id:"odpada",1))}else{if(i.nogi>.85&&(r.pelne+=t),this.poSzczycie&&n>this.poSzczycie){let p=this.luka(i.s);this.poSzczycie=null,Math.abs(p)>2.5&&this.mow(p<0?p<-7.5?"zapas_10":"zapas_5":p<7.5?"strata_5":p<15?"strata_10":"strata_20",3)}let d=this.tyl,f=this.przod;d&&d.sek<.9&&i.s>l+200&&n-(a.plecy||0)>70&&(a.plecy=n,this.mow(d.nazwa==="Kamikadze"?"plecy_kamikadze":"plecy",1)),a.zaKims=f&&f.sek<1.6?(a.zaKims||0)+t:0,a.zaKims>9&&h("blisko",1,130),i.s>this.dr.meta-1e3&&h(c===1?"kilometr_przod":"kilometr_tyl",3),i.s>this.dr.meta-300&&Math.min(f?.sek??9,d?.sek??9)<3&&h("finisz",4),a.pr=c===1?(a.pr||0)+t:0,a.pr>2.5&&n>i.tSzczyt+20&&i.s<this.dr.meta-1e3&&h("prowadzisz",2,90)}for(;this.progi.length&&this.peloton.sek<this.progi[0];)this.mow("peleton_"+this.progi.shift(),this.progi.length?1:2);i.s>l+30&&(this.klasa+=(ve(e.v/this.wz[Math.min(this.dr.n-1,Math.floor(i.s))],0,1.4)-this.klasa)*Math.min(1,t/25))}zapisz(){let t=this.miejsce;this.poz=ve(this.poz+(t===1?1:t===2?0:t===3?-.5:-1),-4,10);try{localStorage.setItem(`zjazd.${this.id}.poziom`,this.poz)}catch{}}wynik(){if(this.wyn)return this.wyn;let t=this.ja,e=this.tabela();if(t.t!==null)for(let i of e)i.t===null&&(i.strata=Math.max(0,t.t+(this.czas-this.kiedy(t,i.s))-e[0].t));let n={miejsce:this.miejsce,podium:this.miejsce<4,strata:t.strata,premiaMiejsce:(this.premia||[]).findIndex(i=>i.gracz)+1||null,peleton:this.peloton.zlapal,tabela:e.map(({id:i,nazwa:r,typ:a,kolor:l,gracz:o,t:c,tSzczyt:h,miejsce:u,strata:d})=>({id:i,nazwa:r,typ:a,kolor:l,gracz:o,t:c,tSzczyt:h,miejsce:u,strata:d})),zdanie:this.rada()};return t.t!==null&&(this.wyn=n),n}luka(t){let e=1e9;for(let n of this.ry)e=Math.min(e,this.kiedy(n,t));return this.kiedy(this.ja,t)-e}agrafka(t){let e=this.dr.agrafki.filter(i=>i>this.szczyt),n=0;return e.forEach((i,r)=>{Math.abs(i-t)<Math.abs(e[n]-t)&&(n=r)}),n+1}rada(){let t=this.slad,e=this.szczyt,n=this.dr.meta,i=this.luka(e),r=this.luka(n-1),a=[],l=u=>Math.round((e-u)/10)*10,o=this.pomocnik.zostalo;if(this.miejsce===1)return i<-2?`Wygrana z podjazdu: ${ps(-i)} zapasu na szczycie i nikt ju\u017C nie doszed\u0142.`:i>1.5?`Wygrana na zje\u017Adzie: na szczycie ${ps(i)} straty, na mecie nikogo z przodu.`:"Wygrana na hamowaniach: na szczycie wszyscy razem, na mecie tylko Ty.";if(t.bomby.length&&l(t.bomby[0])>40){let u=i-this.luka(t.bomby[0]);u>1&&a.push([u+2,`Odci\u0119\u0142o ${l(t.bomby[0])} m przed szczytem i od tego miejsca uciek\u0142o ${ps(u)}. Na ca\u0142o\u015B\u0107 dopiero przy samej premii.`])}if(t.pust&&l(t.pust.s)>50){let u=i-this.luka(t.pust.s);u>1&&a.push([u+1.5,`Nogi sko\u0144czy\u0142y si\u0119 ${l(t.pust.s)} m przed szczytem i od tego miejsca uciek\u0142o ${ps(u)}. Atakuj p\xF3\u017Aniej.`])}for(let u of t.ataki){let d=p=>this.kiedy(this.ja,p)-this.kiedy(u.r,p),f=d(Math.min(e,u.s+170))-d(u.s);f>2.5&&a.push([f,`${u.nazwa} odje\u017Cd\u017Ca ${l(u.s)} m przed szczytem i robi si\u0119 z tego ${ps(f)}. `+(o>1?"Wtedy wo\u0142aj Wind\u0119.":u.nogi>.5?"Nogi by\u0142y, trzymaj wtedy ko\u0142o.":"Zabrak\u0142o n\xF3g, wcze\u015Bniej chowaj si\u0119 na kole.")])}t.nogiSz>.7&&i>2&&a.push([i*.7,`Na szczycie nogi prawie pe\u0142ne, a czo\u0142\xF3wka ${ps(i)} z przodu. ${this.typ.id==="zjazdowiec"?"Mocniej na ostatnich 200 m podjazdu.":"Mocniej na ostatnich 300 m podjazdu."}`]),t.kolo<t.pod*.25&&i>2&&a.push([i*.6,"Prawie ca\u0142y podjazd bez os\u0142ony. Na kole nogi wracaj\u0105 kilka razy szybciej."]);for(let u of t.upadki){let d=this.luka(Math.min(n-1,u+80))-this.luka(Math.max(0,u-5));a.push([d,`Upadek ${u>e?`przy agrafce ${this.agrafka(u)}`:"na podje\u017Adzie"} kosztuje ${ps(d)}. Bez niego jest walka o czo\u0142\xF3wk\u0119.`])}t.pelne>80&&r>i+2&&a.push([(r-i)*.6,`Na zje\u017Adzie nogi pe\u0142ne przez ${Math.round(t.pelne/10)*10} s, czyli nieu\u017Cyte. Mocniej na ka\u017Cdym wyj\u015Bciu z agrafki.`]);let c=0,h=0;for(let u=e+20;u<n-260;u+=40){let d=this.luka(u+250)-this.luka(u);d>h&&(h=d,c=u+125)}return h>1&&a.push([h,`Najwi\u0119cej uciek\u0142o przy agrafce ${this.agrafka(c)}: ${ps(h)}. Hamuj tam mocniej, ale kr\xF3cej.`]),a.sort((u,d)=>d[0]-u[0]),(r<2?`Do wygranej ${ps(r)}. `:"")+(a.length?a[0][1]:"Jeden dobry atak robi r\xF3\u017Cnic\u0119.")}};var cn=s=>document.querySelector(s),vg=s=>"#"+(s??16184298).toString(16).padStart(6,"0"),Cf=(s,t=1)=>s.toFixed(t).replace(".",","),Mg=s=>`${Math.floor(s/60)}:${Cf(s%60).padStart(4,"0")}`,Yo=s=>s>=60?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`:s>=20?`${Math.round(s)} s`:s<.15?"obok":`${Cf(Math.max(0,s))} s`,si=(s,t)=>{s.textContent!==t&&(s.textContent=t)},Jw=["goral","wszechstronny","zjazdowiec"];function Sg(s,t,e,n){let i=Jw.map(o=>t[o]).filter(Boolean),r=(o,c)=>`<span class="pas"><em>${o}</em><i style="--ile:${c}"></i></span>`;s.setAttribute("role","radiogroup"),s.setAttribute("aria-label","Wyb\xF3r kolarza"),cn("#ruszaj").textContent="Jad\u0119 w ucieczk\u0119",s.innerHTML=i.map((o,c)=>`<button type="button" role="radio" data-id="${o.id}"><kbd>${c+1}</kbd><b>${o.nazwa}</b><small>${o.opis}</small>${r("pod g\xF3r\u0119",o.gora)}${r("w d\xF3\u0142",o.dol)}</button>`).join("");let a=o=>{e=o;for(let c of s.children){let h=c.dataset.id===o;c.setAttribute("aria-checked",h),c.tabIndex=h?0:-1}},l=o=>{o!==e&&(a(o),n?.(o))};a(t[e]?e:"wszechstronny"),s.addEventListener("click",o=>{let c=o.target.closest("button");c&&(l(c.dataset.id),c.blur())}),addEventListener("keydown",o=>{if(o.repeat||!cn("#start").classList.contains("jest"))return;let c=["1","2","3"].indexOf(o.key);c>=0&&i[c]&&l(i[c].id)})}var Rf=class{constructor(){this.mrok=cn("#mrok"),this.sm=cn("#smugi"),this.x=this.sm.getContext("2d"),this.gra=cn("#gra"),this.m=this.b=this.o=this.f=this.t=0,this.filtr="",this.spok=matchMedia("(prefers-reduced-motion: reduce)"),this.L=Array.from({length:30},(t,e)=>({st:e%2?1:-1,kat:0,u:Math.random(),w:1}));for(let t of this.L)this.nowa(t)}nowa(t){t.kat=-.35+Math.random()*1.05,t.w=.5+Math.random(),t.tempo=.8+Math.random()*.6}klatka(t,e){let n=!!e.upadek,i=n?0:e.glebia||0,r=this.spok.matches;this.t+=t;let a=n?0:i>0?.55+.45*i:bg(e)?.34:0;this.m+=(a-this.m)*Math.min(1,t*(a>this.m?2.4:1.5)),this.f+=t*(1.8+1.1*i);{let o=this.m,c=this.f%1,h=r?0:Math.exp(-8*c)+(c>.27?.6*Math.exp(-8*(c-.27)):0),u=this.mrok.style;o<.01?u.visibility="hidden":(u.visibility="visible",u.opacity=Math.min(1,o*(1.02+.2*h)).toFixed(3),u.transform=`scale(${(1.36-.42*o-.05*h*o).toFixed(4)})`)}this.b+=((e.bomba>0&&!n?1:0)-this.b)*Math.min(1,t*1.6);{let o=Math.round(this.b*20)/20,c=o?`saturate(${(1-.64*o).toFixed(2)}) contrast(${(1-.12*o).toFixed(3)}) brightness(${(1+.05*o).toFixed(3)})`:"",h=this.gra.style;c!==this.filtr&&(h.filter=this.filtr=c);let u=this.t,d=r?0:this.b;h.transform=d>.02?`scale(${1+.034*d}) translate(${(Math.sin(u*1.3)*.5*d).toFixed(3)}%,${(Math.sin(u*.9)*.4*d).toFixed(3)}%) rotate(${(Math.sin(u*1.1)*.6*d).toFixed(3)}deg)`:""}let l=n||r?0:(e.oslona||0)*Math.min(1,e.v/7);this.o+=(l-this.o)*Math.min(1,t*3),this.rysuj(t,e.v)}rysuj(t,e){let{sm:n,x:i,o:r}=this;if(r<.04){n.style.display!=="none"&&(n.style.display="none");return}n.style.display!=="block"&&(n.style.display="block");let a=Math.round(innerWidth/2),l=Math.round(innerHeight/2);(n.width!==a||n.height!==l)&&(n.width=a,n.height=l),i.clearRect(0,0,a,l),i.strokeStyle="#fff",i.lineCap="round";let o=a/2,c=l*.38,h=Math.max(a*.62,l*.7);for(let u of this.L){u.u+=t*u.tempo*(.35+e*.05),u.u>1&&(u.u=0,this.nowa(u));let d=y=>h*(.34+.86*y*y),f=u.kat,p=Math.cos(f)*u.st,x=Math.sin(f),m=d(u.u),g=d(u.u+.1+.05*u.w),M=Math.sin(u.u*Math.PI);i.globalAlpha=r*M*.42,i.lineWidth=.5+1.5*u.u*u.w,i.beginPath(),i.moveTo(o+p*m,c+x*m),i.quadraticCurveTo(o+p*(m+g)/2,c+x*(m+g)/2-3*u.w,o+p*g,c+x*g),i.stroke()}}zero(){this.m=this.b=this.o=0,this.filtr=this.gra.style.filter=this.gra.style.transform="",this.mrok.style.visibility="hidden",this.sm.style.display="none"}},bg=s=>!!s.stojka,wg="zjazd.podp",Qw={kolo:["Jedziesz na kole. Nogi wracaj\u0105.",0],puste:["Nogi puste. Pu\u015B\u0107 i siadaj na kole.",0],winda:["E: Winda wychodzi na prz\xF3d i ci\u0105gnie.","Winda: wychodzi na prz\xF3d i ci\u0105gnie."]},Ph=class{constructor({rewanz:t,zmien:e}={}){let n=i=>{let r=cn("#w-"+i);return{e:r,i:r.querySelector("i"),b:r.querySelector("b"),s:r.querySelector("span")}};this.p=n("przod"),this.ja=n("ja"),this.t=n("tyl"),this.pel=n("pel"),this.n=n("nogi"),this.r=n("radio"),this.zegar=9,this.rT=0,this.m=0,this.nogi=1,this.s=0,this.czucie=new Rf,this.win=[...document.querySelectorAll(".w-win")].map(i=>({e:i,u:[...i.querySelectorAll("u")],s:i.querySelector("strong")})),this.dot=cn("#dotyk"),this.pedal=cn("#dotyk .p4"),this.odPedalu=9,this.jazda=0,this.stoi=0;try{this.znane=new Set(JSON.parse(localStorage.getItem(wg)||"[]"))}catch{this.znane=new Set}si(cn("#w-start"),document.body.classList.contains("dotyk")?"stukaj w peda\u0142":"\u2191 peda\u0142uj"),cn("#wm-rew").addEventListener("click",()=>t?.()),cn("#wm-zm").addEventListener("click",()=>e?.())}pokaz(t){for(let e of[this.n.e,cn("#w-kol")])e.classList.toggle("ukryj",!t);t||this.cisza()}cisza(){this.rT=0,this.r.e.classList.remove("jest"),this.czucie.zero(),cn("#w-start").classList.remove("jest")}sasiad(t,e,n){si(t.b,e?e.nazwa:n),si(t.s,e?Yo(e.sek):""),t.i.style.background=e?vg(e.kolor):"none",t.e.classList.toggle("pusto",!e)}zna(t){if(this.znane.has(t))return!0;this.znane.add(t);try{localStorage.setItem(wg,JSON.stringify([...this.znane]))}catch{}return!1}mow(t,e,n=4){si(this.r.s,t),this.r.e.classList.toggle("rada",e),this.r.e.classList.add("jest"),this.rT=n}klatka(t,e,n,i){n.s<this.s-60&&(this.cisza(),this.m=this.jazda=this.stoi=0);let r=this.s;this.s=n.s,this.jazda+=t;let a=Math.min(1,Math.max(0,n.nogi)),l=n.glebia||0,o=n.bomba||0;this.nogi+=((l>0&&!o?1-l:a)-this.nogi)*Math.min(1,t*10),this.n.i.style.transform=`scaleX(${this.nogi.toFixed(4)})`,this.czucie.klatka(t,n);{let g=document.body.classList.contains("podjazd");this.odPedalu=this.pedal.classList.contains("on")?0:this.odPedalu+t;let M=g||this.uklad&&this.odPedalu<.9;M!==this.uklad&&this.dot.classList.toggle("pod",this.uklad=M)}if(this.znane.has("pedal")||(n.moc>20?(this.krecil=(this.krecil||0)+t)>.35&&(this.zna("pedal"),cn("#w-start").classList.remove("jest")):(this.stoi+=t)>.5&&!n.upadek&&cn("#w-start").classList.add("jest")),this.rT>0&&((this.rT-=t)<=0||r<e.szczyt&&n.s>=e.szczyt)&&(this.rT=0,this.r.e.classList.remove("jest")),(this.zegar+=t)<.12)return;this.zegar=0;let c=!!n.naKole&&(n.oslona||0)>.3,h=e.pomocnik,u=h&&!h.odpadl&&(h.zostalo>0||h.ciagnie),d=bg(n);{let g=this.n.e.classList,M=Math.min(1,n.sufit??1),y=a>(this.n0??a)+1e-4,v=o>0?"bomba":l>0?"glebia":d?"calosc":a<.25?"malo":c?"kolo":"";for(let b of["bomba","glebia","calosc","malo","kolo"])g.toggle(b,b===v);g.toggle("zero",v==="malo"&&a<.08),g.toggle("rosnie",y&&!o&&a<M-.01),this.n0=a,this.n.e.querySelector("s").style.width=M<.995?(100-M*100).toFixed(1)+"%":"0",si(this.n.b,o>0?`bomba, ${Math.ceil(o)} s`:l>0?"na rezerwie":d?"na ca\u0142o\u015B\u0107":a<.08?"nogi puste":c?"na kole":a<.25?"na ko\u0144c\xF3wce":"nogi")}for(let g of this.win)g.e.classList.toggle("jest",!!u),u&&(g.e.classList.toggle("ciagnie",!!h.ciagnie),g.u.forEach((M,y)=>M.classList.toggle("pelna",y<h.zostalo)),si(g.s,h.ciagnie?String(Math.ceil(h.sek||0)):""));let f=e.miejsce;if(this.nowe=f===this.kand?this.nowe+1:0,this.kand=f,f!==this.m&&(!this.m||this.nowe>=3)){if(si(this.ja.b,f+"."),si(this.ja.s,"z "+e.jada.filter(g=>!g.pomocnik).length),this.m){let g=f<this.m?"awans":"spadek",M=this.ja.e;M.classList.remove("awans","spadek"),M.offsetWidth,M.classList.add(g)}this.m=f}f===this.m&&(this.sasiad(this.p,e.przod,"droga wolna"),this.sasiad(this.t,e.tyl,"pusto za Tob\u0105"));{let g=e.peloton,M=g.zlapal;si(this.pel.b,M?"peleton Ci\u0119 ma":"peleton"),si(this.pel.s,M?"":Yo(g.sek)),this.pel.e.classList.toggle("blisko",M||g.sek<10)}if(h?.ciagnie&&this.zna("winda"),this.naK=c?(this.naK||0)+.12:0,this.rT>0)return;let p=document.body.classList.contains("podjazd"),x=a<.08&&!l&&!d?"puste":this.naK>.9&&p?"kolo":p&&u&&(this.jazda>14&&a<.7||this.jazda>28)?"winda":null;if(x&&!this.zna(x)){let[g,M]=Qw[x];return this.mow(M&&document.body.classList.contains("dotyk")?M:g,!0,4.5)}let m=e.radio();m&&this.mow(m.tekst,!1)}meta(t,e,n){this.cisza();let{miejsce:i,tabela:r,zdanie:a,peleton:l}=t,o=r.filter(h=>h.tSzczyt!=null).sort((h,u)=>h.tSzczyt-u.tSzczyt)[0];si(cn("#wm-m b"),i+"."),si(cn("#wm-m span"),l?"miejsce, z peletonem":i===1?"miejsce, ucieczka udana":"miejsce"),cn("#wm-tab").innerHTML=r.map((h,u)=>`<tr${h.gracz?' class="ja"':""}><td>${h.miejsce??u+1}.</td><td><i style="background:${vg(h.kolor)}"></i>${h.nazwa}${h===o?"<em>premia g\xF3rska</em>":""}</td><td>${u?"+"+(h.strata<.15?Cf(h.strata,2)+" s":Yo(h.strata)):h.t!=null?Mg(h.t):"pierwszy"}</td></tr>`).join(""),si(cn("#wm-zd"),a||"");let c=n?.przed;cn("#wm-czas").innerHTML=`Tw\xF3j czas <b>${Mg(e)}</b>`+(c==null?", pierwszy zapisany.":n.nowy?`, rekord lepszy o ${Yo(c-e)}.`:`, do rekordu ${Yo(e-c)}.`)}};var Eg=s=>()=>(s=s*1664525+1013904223>>>0,s/4294967296),wa=s=>{let t=new Ge(s);return t.colorSpace=pe,t.anisotropy=8,t},pr=(s,t)=>{let e=document.createElement("canvas");return e.width=Math.round(s),e.height=Math.round(t),[e,e.getContext("2d")]},tS={A:[[[0,1],[.5,0],[1,1]],[[.2,.66],[.8,.66]]],D:[[[.05,0],[.05,1],[.6,.95],[.95,.7],[.95,.3],[.6,.05],[.05,0]]],E:[[[.95,0],[.05,0],[.05,1],[.95,1]],[[.05,.5],[.75,.48]]],F:[[[.95,0],[.05,0],[.05,1]],[[.05,.48],[.75,.48]]],G:[[[.95,.15],[.6,0],[.2,.1],[0,.5],[.2,.9],[.6,1],[.95,.85],[.95,.55],[.55,.55]]],H:[[[.05,0],[.05,1]],[[.95,0],[.95,1]],[[.05,.5],[.95,.5]]],I:[[[.5,0],[.5,1]]],J:[[[.35,0],[.9,0],[.9,.75],[.65,1],[.3,.97],[.08,.75]]],L:[[[.05,0],[.05,1],[.95,1]]],O:[[[.5,0],[.15,.15],[.02,.5],[.15,.85],[.5,1],[.85,.85],[.98,.5],[.85,.15],[.5,0]]],P:[[[.05,1],[.05,0],[.65,.02],[.95,.25],[.65,.52],[.05,.55]]],R:[[[.05,1],[.05,0],[.65,.02],[.95,.25],[.65,.5],[.05,.54]],[[.45,.54],[.98,1]]],S:[[[.92,.14],[.55,0],[.12,.12],[.1,.36],[.5,.5],[.9,.64],[.88,.9],[.45,1],[.05,.86]]],V:[[[0,0],[.5,1],[1,0]]],Z:[[[.05,0],[.95,0],[.05,1],[.98,1]]],"!":[[[.5,0],[.5,.68]],[[.5,.93],[.5,1]]]},eS={I:.35,"!":.35,J:.8,L:.85};function nS(s,t,e,n,i){let r=(l,o)=>{let c=[];for(let u=1;u<l.length;u++){let[d,f]=[l[u-1],l[u]],p=Math.hypot(f[0]-d[0],f[1]-d[1]),x=Math.max(2,Math.round(p/9));for(let m=u>1?1:0;m<=x;m++)c.push([d[0]+(f[0]-d[0])*m/x,d[1]+(f[1]-d[1])*m/x])}let h=n()*9;c.forEach((u,d)=>{u[0]+=Math.sin(d*.35+h)*o*.09,u[1]+=Math.cos(d*.31+h)*o*.07}),s.lineCap=s.lineJoin="round";for(let[u,d]of[[1,.8],[.82,.7]])s.globalAlpha=d,s.lineWidth=o*u,s.beginPath(),c.forEach((f,p)=>p?s.lineTo(...f):s.moveTo(...f)),s.stroke();s.globalAlpha=.55;for(let u=0;u<c.length*.5;u++){let d=c[Math.floor(n()*c.length)],f=n()*6.3,p=o*(.5+n()*.22);s.beginPath(),s.arc(d[0]+Math.cos(f)*p,d[1]+Math.sin(f)*p,o*(.03+n()*.07),0,7),s.fill()}};s.strokeStyle=s.fillStyle="#f4f2ea";let a=34;if(Array.isArray(i))i.forEach((l,o)=>{let c=(e-2*a)/i.length,h=[...l].map(m=>eS[m]||1),u=h.reduce((m,g)=>m+g,0)+(l.length-1)*.28,d=(t-2*a)/u,f=Math.min(d*.3,c*.12,46),p=a,x=n()*6;[...l].forEach((m,g)=>{let M=(n()-.5)*.1,y=Math.sin(x+g*1.3)*c*.035+(n()-.5)*c*.04,v=.93+n()*.12,b=a+o*c+f*.3+y,w=d*h[g],_=(c-f*.6-(i.length>1?22:0))*v;for(let S of tS[m])r(S.map(([T,A])=>[p+f*.35+T*(w-f*.7)+(A-.5)*M*w+(n()-.5)*7,b+A*_+(n()-.5)*9]),f*(.88+n()*.24));p+=d*(h[g]+.28)})});else if(i==="strzalka")for(let l of[0,.36])r([[t*.16,e*(.46+l)],[t*.5,e*(.12+l)],[t*.84,e*(.45+l)]],48);else if(i==="kreski")for(let l=0;l<5;l++)r([[t*(.14+l*.18+(n()-.5)*.05),e*(.92-n()*.05)],[t*(.13+l*.18+(n()-.5)*.07),e*(.08+n()*.08)]],40);else r([[.5,.92],[.12,.5],[.08,.26],[.24,.1],[.42,.14],[.5,.3],[.58,.14],[.78,.1],[.93,.27],[.87,.5],[.5,.92]].map(([l,o])=>[l*t,o*e]),42);s.globalCompositeOperation="destination-out",s.fillStyle="#000";for(let l=0;l<9e3;l++){s.globalAlpha=.25+n()*.6;let o=.6+n()*n()*3.4;s.beginPath(),s.ellipse(n()*t,n()*e,o,o*(.6+n()*.5),0,0,7),s.fill()}for(let l of[.24+n()*.1,.66+n()*.1]){let o=s.createLinearGradient((l-.12)*t,0,(l+.12)*t,0);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.5,"rgba(0,0,0,1)"),o.addColorStop(1,"rgba(0,0,0,0)"),s.globalAlpha=.34,s.fillStyle=o,s.fillRect(0,0,t,e)}s.strokeStyle="#000";for(let l=0;l<60;l++){s.globalAlpha=.3+n()*.4,s.lineWidth=.6+n()*2;let o=n()*t,c=n()*e;s.beginPath(),s.moveTo(o,c),s.lineTo(o+(n()-.5)*40,c+30+n()*120),s.stroke()}s.globalAlpha=1,s.globalCompositeOperation="source-over"}var kf=[["ALLEZ"],["FORZA"],["DAJESZ"],"strzalka",["HOP","HOP"],["ALLEZ","ALLEZ"],"kreski",["VAI!"],["FORZA!"],["DAJESZ!"],"serce",["GO","GO"]],[zf,Tg,Ag,Ko,Rg,Cg,Lh,zg,Ig,Pg,If,iS]=kf.keys(),sS=[[905,zf,.9,3.2,4.6],[850,Ko,.3,1.9,3.6],[790,Ag,.6,3.6,4.8],[735,Lh,1.4,2,3],[690,Tg,-.4,3.3,4.8],[630,Rg,1.1,2.4,5.2],[575,Ko,1.2,1.8,3.4],[525,Cg,.2,3.4,6.4],[470,iS,1,2.2,4.8],[425,Pg,.3,3.8,5],[375,If,1.3,1.9,3],[330,Ig,.2,3.6,4.8],[285,Lh,-1.2,1.9,3],[265,zg,1,2.6,4.4],[225,zf,-.5,3.4,4.8],[190,Ko,1,1.9,3.4],[165,Ag,.4,3.8,5],[135,Rg,-1,2.3,4.8],[122,If,1.5,1.7,2.8],[112,Ko,.1,1.9,3.2],[100,Tg,.6,3.4,4.6],[90,If,-1,1.7,2.6],[76,Cg,-.3,3.6,6],[66,zg,.5,2.8,4],[56,Lh,0,2.6,3],[46,Ko,-.3,2.1,3.6],[38,Ig,.2,3.6,4.4],[27,Pg,.1,4,5],[16,zf,0,3.8,4.6],[8,Lh,0,3,2.6]];function rS(s,t,e,n){let[r,a]=pr(2048,1536);kf.forEach((m,g)=>{let[M,y]=pr(512,512);nS(y,512,512,Eg(g*7919+3),m),a.drawImage(M,g%4*512,Math.floor(g/4)*512)});let l=s.droga,o=[],c=[],h=[],u=[],d=[],f=Eg(41);for(let[m,g,M,y,v]of sS){let b=v*(Array.isArray(kf[g])?1.35:1.05),w=n-m;if(w<e+14)continue;let _=l.wez(w,{}).hw,S=Math.min(y,2*_-.9),T=Math.min(_-.3-S/2,Math.max(-_+.3+S/2,M)),A=(f()-.5)*.16,C=o.length/3,N=4,E=Math.ceil(b),R=g%4/4,z=1-Math.floor(g/4)/3,k=.82+f()*.18;for(let L=0;L<=E;L++)for(let F=0;F<=N;F++){let O=L/E,G=F/N,q=l.punkt(w+(O-.5)*b+(G-.5)*S*A*1.4,T+(G-.5)*S+(O-.5)*b*A*.5,{}),X=s.swiatlo(q.px,q.pz);o.push(q.px,q.py+.03,q.pz),c.push(R+(.004+G*.992)/4,z-(.004+(1-O)*.992)/3),h.push(X[0],Math.max(X[1],120)),u.push(k,k,k)}for(let L=0;L<E;L++)for(let F=0;F<N;F++){let O=C+L*(N+1)+F;d.push(O,O+1,O+N+1,O+1,O+N+2,O+N+1)}}if(!d.length)return;let p=new Kt;p.setAttribute("position",new Gt(o,3)),p.setAttribute("normal",new Gt(o.map((m,g)=>g%3===1?1:0),3)),p.setAttribute("uv",new Gt(c,2)),p.setAttribute("color",new Gt(u,3)),p.setAttribute("aL",new Jt(new Uint8Array(h),2,!0)),p.setIndex(d);let x=new zt(p,hr(new Ut({map:wa(r),vertexColors:!0,transparent:!0,opacity:.86,depthWrite:!1,roughness:.85,side:de,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),"",{},{},"farba"));return x.receiveShadow=!0,x.renderOrder=1,t.add(x),x}function aS(s,t,e){let n=s.droga,i=n.punkt(e,0,{}),r=i.hw,a=new oe;a.position.set(i.px,i.py,i.pz),a.rotation.y=-i.th-Math.PI/2,t.add(a);let l=[-1,1].map(S=>{let T=n.punkt(e,S*(r+.75),{});return Math.max(-.9,Math.min(.5,s.wys(T.px,T.pz)-i.py))-.15}),o=r+.75,c=(S,T)=>new U(S,T,0),h=new Ts([c(-o,l[0]),c(-o,2),c(-o,3.9),c(-o*.8,5.35),c(-o*.4,5.95),c(0,6.05),c(o*.4,5.95),c(o*.8,5.35),c(o,3.9),c(o,2),c(o,l[1])]),u=120,d=new Zs(h,u,.36,18),f=d.attributes.position,p=new Float32Array(f.count*3),x=new xt(12850716),m=new xt(15855334),g=new U;for(let S=0;S<=u;S++){let T=S/u*24,A=.955+.045*Math.abs(Math.sin(T*Math.PI)),C=Math.floor(T)%6===2?m:x;h.getPointAt(S/u,g);for(let N=0;N<=18;N++){let E=S*19+N;f.setXYZ(E,g.x+(f.getX(E)-g.x)*A,g.y+(f.getY(E)-g.y)*A,f.getZ(E)*A),p.set([C.r,C.g,C.b],E*3)}}d.setAttribute("color",new Jt(p,3)),d.computeVertexNormals(),a.add(new zt(d,new Ut({vertexColors:!0,roughness:.42})));let[M,y]=pr(512,448),v=new Kt,b=1.45,w=2.35,_=5.62;return y.fillStyle="#c4161c",y.fillRect(0,0,512,448),y.fillStyle="#fffdf6",y.textAlign="center",y.textBaseline="middle",y.font=`700 190px ${$o}`,y.fillText("1 KM",256,122),v.setAttribute("position",new Gt([-b,_,.03,b,_,.03,0,_-w,.03,b,_,-.03,-b,_,-.03,0,_-w,-.03],3)),v.setAttribute("uv",new Gt([0,1,1,1,.5,0,0,1,1,1,.5,0],2)),v.setIndex([0,2,1,3,5,4]),v.computeVertexNormals(),a.add(new zt(v,new Ut({map:wa(M),roughness:.7,emissive:7997966,emissiveIntensity:.35}))),a.traverse(S=>{S.castShadow=!0}),a}var $o='"Barlow Condensed", sans-serif',Pf="#f7a8c4",Lg="#16233f",Lf="#f6f3ea",kh=(s,t=.6)=>new Ut({roughness:t,...s.isTexture?{map:s}:{color:s}});function kg(s,t,{start:e=0,szczyt:n,meta:i,logo:r}={}){if(!n)return;let a=s.droga;rS(s,t,e,n),i-1e3>n&&aS(s,t,i-1e3);let l=(M,y)=>{let v=a.punkt(M,y,{}),b=new oe;return b.position.set(v.px,v.py-.1,v.pz),b.rotation.y=-v.th-Math.PI/2,t.add(b),b},o=M=>M.traverse(y=>{y.castShadow=!0}),c=kh(1450815,.7),h=(M,y,v,b=c)=>new zt(new ke(M,y,.06),[b,b,b,b,kh(v),b]),u=a.wez(n,{}).hw,d=2*u+1.9,f=l(n,0),[p,x]=pr(256,1024);x.fillStyle=Lf,x.fillRect(0,0,256,1024),x.fillStyle="#f28ab0";for(let M=0;M<16;M++)for(let y=0;y<4;y++)x.beginPath(),x.ellipse((y+(M%2?.5:0))*64+16,M*64+32,15,21,0,0,7),x.fill();let m=wa(p);m.wrapS=Pn;let g=kh(m,.5);for(let M of[-1,1]){let y=new zt(new wn(.19,.19,6.3,18),g);y.position.set(M*(u+.8),3.15,0),f.add(y)}{let[M,y]=pr(d*150,172.5);y.fillStyle=Lg,y.fillRect(0,0,M.width,M.height),y.fillStyle=Pf,y.textAlign="center",y.textBaseline="middle";let v=M.height*.84;y.font=`700 ${v}px ${$o}`;let b=y.measureText("PREMIA G\xD3RSKA").width;b>M.width*.92&&(v*=M.width*.92/b,y.font=`700 ${v}px ${$o}`),y.fillText("PREMIA G\xD3RSKA",M.width/2,M.height*.55);let w=h(d,1.15,wa(M));w.position.y=4.7,f.add(w)}if(r){let[M,y]=pr(1400,1400/d);y.fillStyle=Lf,y.fillRect(0,0,M.width,M.height);let v=Math.min(1180,M.height*.8*r.width/r.height),b=v*r.height/r.width;y.drawImage(r,(1400-v)/2,(M.height-b)/2,v,b);let w=h(d,1,wa(M),kh(16184298));w.position.y=5.8,f.add(w)}o(f);{let M=[],y=[],v=[],b=new xt(15895216),w=new xt(16184298),_=u-.1,S=16;for(let C=0;C<2;C++)for(let N=0;N<S;N++){let E=M.length/3,R=(C+N)%2?b:w;for(let[z,k]of[[N,C],[N+1,C],[N+1,C+1],[N,C+1]]){let L=a.punkt(n+k*.5,-_+z/S*2*_,{});M.push(L.px,L.py+.035,L.pz),y.push(R.r,R.g,R.b)}v.push(E,E+1,E+2,E,E+2,E+3)}let T=new Kt;T.setAttribute("position",new Gt(M,3)),T.setAttribute("color",new Gt(y,3)),T.setAttribute("normal",new Gt(M.map((C,N)=>N%3===1?1:0),3)),T.setIndex(v);let A=new zt(T,new Ut({vertexColors:!0,roughness:.8,side:de,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));A.receiveShadow=!0,t.add(A)}for(let[M,y]of[[1e3,"1 km"],[500,"500 m"],[200,"200 m"]]){let v=n-M;if(v<e+25)continue;let b=a.wez(v,{}),w=[1,-1].map(R=>{let z=a.punkt(v,R*(b.hw+1.15),{});return{st:R,dy:s.wys(z.px,z.pz)-z.py}}).sort((R,z)=>Math.abs(R.dy)-Math.abs(z.dy)),{st:_,dy:S}=w[0],T=l(v,_*(b.hw+1.15)),A=Math.min(.6,S)+.1,[C,N]=pr(256,300);N.fillStyle=Lg,N.fillRect(0,0,256,300),N.fillStyle=Pf,N.textAlign="center",N.font=`700 108px ${$o}`,N.fillText(y,128,132),N.fillStyle=Lf,N.font=`600 52px ${$o}`,N.fillText("do szczytu",128,206),N.fillStyle=Pf,N.beginPath(),N.moveTo(76,278),N.lineTo(128,226),N.lineTo(180,278),N.fill();let E=h(1.02,1.2,wa(C));E.position.y=Math.max(0,A)+2.05,T.add(E);for(let R of[-.4,.4]){let z=Math.max(0,A)+1.5-A+.8,k=new zt(new wn(.035,.035,z,8),g);k.position.set(R,Math.max(0,A)+1.5-z/2,-.02),T.add(k)}T.rotation.y+=_*-.12,o(T)}}var oS=9.81,Nh=(s,t,e)=>Math.min(e,Math.max(t,s)),Nf=s=>{let t=Math.sin(s*127.1+31.7)*43758.5453;return t-Math.floor(t)},Ng=[1,2,2,3,3,3,3,2,2,1],Dg=[[1614024,862794],[15222828,16052452],[2071130,15913274],[15759384,2764602],[3819972,15330548],[15909402,1842982],[12066642,9425128]],Ug=8,lS=26,Dh=class{constructor(t,e,{telefon:n=!1}={}){this.dr=t,this.scena=e,this.k=[];let i=0,r=0,a=n?Ng.slice(0,7):Ng;for(let l of a){for(let o=0;o<l;o++,r++)this.k.push({ds:i+Nf(r)*.9,bok:(l===1?0:(o/(l-1)-.5)*2)*(l===3?1:.62),z:Nf(r+50),od:0,kr:new Ma(Nf(r+90)),kol:Dg[Math.floor(r*3.7)%Dg.length].map(c=>new xt(c)),nr:r%30,fi:0,odl:r});i+=2.5}this.kol=[...this.k],this.dl=i,this.p={},this.q={},this.M=new Ft,this.e=new on(0,0,0,"YXZ"),this.Q=new Ee,this.P=new U,this.S=new U,this.sl=new U(.4,1,.3),Rh().then(()=>this.buduj())}buduj(){let t=this.k.length,e=(l,o,c)=>{let h=Tf(l)||Tf("bliski"),u=new Kt;u.setIndex(h.index);for(let g in h.attributes)u.setAttribute(g,h.attributes[g]);let d={iR:4,iA:3,iB:3,iN:1},f={};for(let g in d)f[g]=new Jn(new Float32Array(o*d[g]),d[g]),f[g].setUsage(ua),u.setAttribute(g,f[g]);let{m:p,g:x}=Af(),m=new je(u,p,o);return m.customDepthMaterial=x,m.castShadow=c,m.receiveShadow=c,m.frustumCulled=!1,m.count=0,m.instanceMatrix.setUsage(ua),this.scena.add(m),{o:m,t:f,n:0}};this.bl=e("bliski",Ug,!0),this.da=e("daleki",t,!1);let n=document.createElement("canvas");n.width=64,n.height=128;let i=n.getContext("2d"),r=i.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,"rgba(14,20,34,.62)"),r.addColorStop(.45,"rgba(14,20,34,.42)"),r.addColorStop(1,"rgba(14,20,34,0)"),i.setTransform(30,0,0,62,32,64),i.fillStyle=r,i.fillRect(-2,-2,4,4),this.ci=new je(new ti(1.15,2.3).rotateX(-Math.PI/2),new ln({map:new Ge(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),t),this.ci.frustumCulled=!1,this.ci.count=0,this.scena.add(this.ci);let a=this.scena.children.find(l=>l.isDirectionalLight);a&&this.sl.copy(a.position).sub(a.target.position).normalize()}klatka(t,e,n,i){if(!this.bl)return;let{bl:r,da:a,ci:l,dr:o,p:c,P:h,S:u,M:d,Q:f,e:p,sl:x}=this,m=o.wez(e-this.dl/2,c),g=Math.hypot(m.x-i.position.x,m.z-i.position.z)>900;r.n=a.n=0;let M=0;if(!g&&e>1){this.kol.sort((y,v)=>y.odl-v.odl);for(let y of this.kol){let v=e-y.ds-Math.sin(y.kr.t*.13+y.z*9)*.5;if(v<.5)continue;o.wez(v+4,this.q);let b=Nh(this.q.k*13,-1,1),w=this.q.hw,_=Math.min(w-.8,1.9),S=Nh(b*(w-_*.7-.8)+y.bok*_*(1-.3*Math.abs(b))+Math.sin(y.kr.t*.21+y.z*30)*.12,-(w-.6),w-.6),T=o.punkt(v,S+y.od,c),A=i.position.x-T.px,C=i.position.z-T.pz,N=A*Math.cos(T.th)+C*Math.sin(T.th),E=-A*Math.sin(T.th)+C*Math.cos(T.th)+y.od,R=y.odl=Math.hypot(A,C,i.position.y-T.py),z=N>-3&&N<7&&Math.abs(E)<1.05&&R<9?E>0?E-1.05:E+1.05:0;y.od+=(z-y.od)*Math.min(1,t*2.6);let k=Math.atan(n*n*T.k/oS)*.9;y.fi+=(Nh(k,-.75,.75)-y.fi)*Math.min(1,t*6),y.kr.klatka(t,n,T.spadek,y);let L=R<lS&&r.n<Ug?r:a,F=L.n++,O=1+.3*Nh((R-60)/120,0,1);p.set(Math.atan(T.spadek)*.95,-T.th-Math.PI/2,-y.fi),f.setFromEuler(p),L.o.setMatrixAt(F,d.compose(h.set(T.px,T.py,T.pz),f,u.setScalar(O)));let G=L.t;G.iR.setXYZW(F,y.kr.f,y.kr.st,y.kr.k,y.kr.zg),G.iA.setXYZ(F,y.kol[0].r,y.kol[0].g,y.kol[0].b),G.iB.setXYZ(F,y.kol[1].r,y.kol[1].g,y.kol[1].b),G.iN.setX(F,y.nr),L===a&&(h.x-=x.x*.55/Math.max(.4,x.y),h.z-=x.z*.55/Math.max(.4,x.y),h.y+=.05,p.z=-T.bank,f.setFromEuler(p),l.setMatrixAt(M++,d.compose(h,f,u)))}}for(let y of[r,a])if(y.o.count=y.n,y.o.visible=y.n>0,y.n){y.o.instanceMatrix.needsUpdate=!0;for(let v in y.t)y.t[v].needsUpdate=!0}l.count=M,l.visible=M>0,l.instanceMatrix.needsUpdate=!0}};var Uh=5,Fh=22,Oh=class{constructor(t,e){this.dr=t,this.vb=new Float32Array(Math.ceil(t.n/Uh)+1);for(let l=0;l<this.vb.length;l++)this.vb[l]=Gi(t,l*Uh,8.2,5.2);let n=.95,i=.55,r=.42,a=new Kt;a.setAttribute("position",new Gt([-n,0,i,0,0,-i,n,0,i,n,0,i+r,0,0,-i+r,-n,0,i+r],3)),a.setIndex([0,4,1,0,5,4,1,4,2,2,4,3]),this.m=new je(a,new ln({transparent:!0,opacity:.86,depthWrite:!1,side:de,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Fh),this.m.frustumCulled=!1,this.m.renderOrder=2,e.add(this.m),this.M=new Ft,this.e=new on(0,0,0,"YXZ"),this.q=new Ee,this.P=new U,this.S=new U,this.a=new xt(16756782),this.b=new xt(16719634),this.c=new xt,this.p={},this.sila=new Float32Array(Fh),this.i0=0}klatka(t,e,n){let i=Math.ceil((e.s+7)/Uh);if(i!==this.i0){let r=i-this.i0,a=this.sila.slice();for(let l=0;l<Fh;l++)this.sila[l]=a[l+r]||0;this.i0=i}for(let r=0;r<Fh;r++){let a=i+r,l=a*Uh,o=e.v/(this.vb[a]||99),c=n&&l<this.dr.meta&&e.v>6?Math.min(1,Math.max(0,(o-.94)/.07)):0;this.sila[r]+=(c-this.sila[r])*Math.min(1,t*9);let h=this.sila[r];if(h<.03)this.M.makeScale(0,0,0);else{let u=this.dr.punkt(l,1.1,this.p);this.e.set(Math.atan(u.spadek),-u.th-Math.PI/2,-u.bank),this.q.setFromEuler(this.e),this.M.compose(this.P.set(u.px,u.py+.045,u.pz),this.q,this.S.set(h,1,h)),this.m.setColorAt(r,this.c.copy(this.a).lerp(this.b,Math.min(1,Math.max(0,(o-1)/.14))))}this.m.setMatrixAt(r,this.M)}this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}};var Bh={rownica:{id:"rownica",dat:"teren-rownica.dat",nad:"Ustro\u0144",nazwa:"R\xF3wnica",npm:"750 m n.p.m.",opis:"Prawdziwa droga metr w metr: rze\u017Aba, zakr\u0119ty i drzewa z pomiar\xF3w. 370 metr\xF3w w d\xF3\u0142, meta na wiadukcie nad Wis\u0142\u0105.",skrot:"4,8 km przez las",numer:s=>s+1,koniec:"Do mety",stada:[],pusto:!0,autobus:0,murki:!1,las:!0,rywal:!0,modele:[],dzwieki:["ptaki","gleba"],punkty:5,pam:"rownica2"},stelvio:{id:"stelvio",dat:"teren.dat",nad:"Passo dello",nazwa:"Stelvio",npm:"2757 m n.p.m.",opis:"Prawdziwa droga metr w metr: rze\u017Aba, kolory ziemi i kamienne murki z pomiar\xF3w. 370 metr\xF3w w d\xF3\u0142, czterna\u015Bcie agrafek z czterdziestu o\u015Bmiu.",skrot:"4,4 km, 14 agrafek",numer:s=>s+1,koniec:"Ostatnia prosta",stada:[],pusto:!0,autobus:0,murki:!0,las:!1,rywal:!0,modele:[],dzwieki:["gleba"],punkty:5,pam:"stelvio2",ort:["stelvio-blisko","stelvio-szeroko"]},ucieczka:{id:"ucieczka",dat:"teren-ucieczka.dat",nad:"Etap g\xF3rski",nazwa:"Ucieczka",npm:"Passo dello Stelvio, 2757 m",opis:"Sze\u015Bciu z przodu, peleton goni. Trzy agrafki pod g\xF3r\u0119 od strony Bormio, premia na prze\u0142\u0119czy i zjazd do mety.",skrot:"wy\u015Bcig, 1 + 4,4 km",numer:s=>s+1,koniec:"Ostatnia prosta",stada:[],pusto:!0,autobus:0,murki:!0,las:!1,rywal:!1,wyscig:!0,modele:[],dzwieki:["gleba","oddech","tlum","smiglo","bieg","lancuch","gong","radio"],punkty:[],pam:"ucieczka1",ort:["ucieczka-blisko","ucieczka-szeroko"]}};var Hh=class{constructor(t,e,n){this.k=`zjazd.${t}.jazdy`,this.zapis=n,this.n=Math.ceil(e/2)+1,this.d={w:1,rek:null,ost:null,hist:[]};try{let i=JSON.parse(localStorage.getItem(this.k));i?.w===1&&(this.d=i);let r=+localStorage.getItem(`zjazd.${t}.rekord`);!this.d.rek&&r&&(this.d.rek={c:r,t:null,p:null})}catch{}this.nowa()}nowa(){this.b={i:-1,t:[],o:[],h:[]},this.p=[],this.vmax=0}probka(t,e,n,i,r){let a=this.b,l=Math.min(this.n-1,Math.floor(t/2));if(this.vmax=Math.max(this.vmax,r),l!==a.i){l<a.i&&(a.i=l-1);for(let o=a.i+1;o<=l;o++)a.t[o]=Math.round(e*100),a.o[o]=Math.round(n*100),a.h[o]=i?1:0;a.i=l}}roznica(t,e){let n=this.d.rek?.t;if(!n)return null;let i=Math.min(n.length-2,Math.floor(t/2)),r=Math.min(1,t/2-i);return i<0?null:e-(n[i]+(n[i+1]-n[i])*r)/100}slad(){let t=this.b;return{o:t.o.slice(0,t.i+1),h:t.h.slice(0,t.i+1)}}porzuc(){this.b.i*2>150&&(this.d.ost=this.slad(),this.zapisz())}koniec(t,e){let n=this.d.rek,i=this.d.hist[0]||null,r=!n||t<n.c,a={d:new Date().toISOString(),c:t,u:e,v:Math.round(this.vmax*3.6),p:this.p.slice()};return this.d.ost=this.slad(),r&&(this.d.rek={c:t,t:this.b.t.slice(0,this.b.i+1),p:a.p}),this.d.hist=[a,...this.d.hist].slice(0,8),this.zapisz(),{j:a,nowy:r,rek0:n,poprz:i}}zapisz(){if(this.zapis)try{localStorage.setItem(this.k,JSON.stringify(this.d))}catch{}}};var cS=(s,t,e,n,i)=>{let r=document.createElement("canvas");r.width=t,r.height=e;let a=r.getContext("2d");a.fillStyle=n,a.fillRect(0,0,t,e),a.fillStyle=i,a.font=`700 ${e*.82}px "Barlow Condensed", sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText(s,t/2,e*.55);let l=new Ge(r);return l.colorSpace=pe,l.anisotropy=4,l};function Fg(s,t,e,n,i,r){let a=[],l=[],o=[],c=new xt(i),h=new xt(r),u=s.wez(t,{}).hw-.1;for(let p=0;p<2;p++)for(let x=0;x<n;x++){let m=a.length/3,g=(p+x)%2?c:h;for(let[M,y]of[[x,p],[x+1,p],[x+1,p+1],[x,p+1]]){let v=s.punkt(t+y*e,-u+M/n*2*u,{});a.push(v.px,v.py+.035,v.pz),l.push(g.r,g.g,g.b)}o.push(m,m+1,m+2,m,m+2,m+3)}let d=new Kt;d.setAttribute("position",new Gt(a,3)),d.setAttribute("color",new Gt(l,3)),d.setAttribute("normal",new Gt(a.map((p,x)=>x%3===1?1:0),3)),d.setIndex(o);let f=new zt(d,new Ut({vertexColors:!0,roughness:.8,side:de,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return f.receiveShadow=!0,f}function Og(s,t,e,n,i){let r=new Ut({color:15895216,roughness:.5}),a=new Ut({color:16184298,roughness:.5}),l=new Ut({color:1450815,roughness:.7}),o=(u,d,f,p,x)=>{let m=new Ut({map:cS(u,Math.round(d*160),Math.round(f*160),p,x),roughness:.6});return new zt(new ke(d,f,.06),[l,l,l,l,m,l])},c=(u,d)=>{let f=s.punkt(u,d,{}),p=new oe;return p.position.set(f.px,f.py-.1,f.pz),p.rotation.y=-f.th-Math.PI/2,t.add(p),p},h=u=>u.traverse(d=>{d.castShadow=!0});e.forEach((u,d)=>{let f=s.wez(u,{}).hw;t.add(Fg(s,u,.32,14,15895216,16184298));for(let p of[-1,1]){let x=c(u,p*(f+.75));for(let g=0;g<5;g++){let M=new zt(new wn(.045,.045,.5,10),g%2?a:r);M.position.y=.25+g*.5,x.add(M)}let m=o(String(d+1),.62,.62,"#f7a8c4","#16233f");m.position.y=2.7,x.add(m),h(x)}});for(let[u,d]of[[s.meta,"META"],...i?[[i+9,"START"]]:[]]){let f=s.wez(u,{}).hw;t.add(Fg(s,u,.55,16,1052688,16184298));let p=c(u,0);for(let m of[-1,1]){let g=new zt(new wn(.11,.11,6.3,14),r);g.position.set(m*(f+.8),3.15,0),p.add(g)}let x=o(d,2*f+1.9,1.15,"#16233f","#f7a8c4");if(x.position.y=4.7,p.add(x),n){let m=2*f+1.9,g=1,M=document.createElement("canvas");M.width=1400,M.height=Math.round(1400*g/m);let y=M.getContext("2d");y.fillStyle="#f6f3ea",y.fillRect(0,0,M.width,M.height);let v=1180,b=v*n.height/n.width;y.drawImage(n,(1400-v)/2,(M.height-b)/2,v,b);let w=new Ge(M);w.colorSpace=pe,w.anisotropy=8;let _=new zt(new ke(m,g,.06),[a,a,a,a,new Ut({map:w,roughness:.6}),a]);_.position.y=5.8,p.add(_)}h(p)}}var Gh=class{constructor(t,e){this.dr=t,this.m=new zt(new Kt,new ln({vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1,side:de,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.m.frustumCulled=!1,this.m.visible=!1,this.m.renderOrder=1,this.tak=!0,e.add(this.m)}ustaw(t){if(!t||t.o.length<20)return;let e=t.o.length,n=new Float32Array(e*6),i=new Float32Array(e*6),r=[],a=new xt(16230596),l=new xt(16722452),o={};for(let h=0;h<e;h++){let u=(t.o[Math.max(0,h-1)]+t.o[h]*2+t.o[Math.min(e-1,h+1)])/400,d=t.h[h]?l:a;if([-.075,.075].forEach((f,p)=>{this.dr.punkt(h*2,u+f,o),n.set([o.px,o.py+.04,o.pz],h*6+p*3),i.set([d.r,d.g,d.b],h*6+p*3)}),h<e-1){let f=h*2;r.push(f,f+1,f+2,f+1,f+3,f+2)}}this.m.geometry.dispose();let c=this.m.geometry=new Kt;c.setAttribute("position",new Jt(n,3)),c.setAttribute("color",new Jt(i,3)),c.setIndex(r),this.jest=!0,this.m.visible=this.tak}przelacz(){this.tak=!this.tak,this.m.visible=this.tak&&!!this.jest}};var Hg=s=>()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Te=(s,t,e)=>new U(s,t,e);function Wh(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"));let i=new Ge(n);return i.colorSpace=pe,i.anisotropy=4,i}var hS=s=>Wh(256,256,t=>{t.lineCap="round";let e=(n,i,r,a,l)=>{t.strokeStyle=`hsl(${78+s()*26},${30+s()*16}%,${l}%)`,t.beginPath(),t.moveTo(n,i),t.lineTo(n+Math.cos(r)*a,i+Math.sin(r)*a),t.stroke()};t.strokeStyle="#3b2c1e",t.lineWidth=5,t.beginPath(),t.moveTo(0,128),t.lineTo(238,128),t.stroke();for(let n=0;n<46;n++){let i=.02+.95*n/46,r=i*244,a=n%2?1:-1,l=((1-i)**.5*104+8)*(.38+s()*.74),o=a*(.55+s()*.6);for(let c=0;c<l;c+=2.2){let h=r+Math.cos(o)*c,u=128+Math.sin(o)*c;t.lineWidth=2.1;for(let d of[-1,1])e(h,u,o+d*(.6+s()*.4),8+s()*6,8+s()*11+c/l*11)}}for(let n=0;n<238;n+=1.6)for(let i of[-1,1])t.lineWidth=2,e(n,128,i*(.7+s()*.4),10+s()*5,9+s()*12)}),uS=s=>Wh(512,512,t=>{for(let e=0;e<1050;e++){let n=s()*6.283,i=Math.sqrt(s())*226*(.8+.2*Math.sin(n*5+1)),r=256+Math.cos(n)*i,a=256+Math.sin(n)*i,l=10+s()*9,o=e/1050;t.save(),t.translate(r,a),t.rotate(s()*6.283),t.fillStyle=`hsl(${80+s()*24},${28+s()*16}%,${13+o*16+s()*9}%)`,t.beginPath(),t.moveTo(-l,0),t.quadraticCurveTo(0,-l*.72,l,0),t.quadraticCurveTo(0,l*.72,-l,0),t.fill(),t.restore()}}),Sa=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}karta(t,e,n,i,r,a,l,o){let c=this.p.length/3;for(let[h,u]of[[0,-1],[1,-1],[1,1],[0,1]]){let d=t.clone().addScaledVector(e,h*i).addScaledVector(n,u*r/2),f=a(d),p=h?o:l;this.p.push(d.x,d.y,d.z),this.n.push(f.x,f.y,f.z),this.u.push(h,(u+1)/2),this.c.push(p,p,p)}this.i.push(c,c+1,c+2,c,c+2,c+3)}walec(t,e,n,i,r,a,l=7){let o=e.clone().sub(t).normalize(),c=Math.abs(o.y)>.9?Te(1,0,0):Te(0,1,0),h=c.clone().cross(o).normalize(),u=o.clone().cross(h),d=this.p.length/3,f=t.distanceTo(e);for(let[p,x,m,g]of[[t,n,0,r],[e,i,f,a]])for(let M=0;M<=l;M++){let y=M/l*6.2832,v=h.clone().multiplyScalar(Math.cos(y)).addScaledVector(u,Math.sin(y));this.p.push(p.x+v.x*x,p.y+v.y*x,p.z+v.z*x),this.n.push(v.x,v.y,v.z),this.u.push(M/l*2,m*.45),this.c.push(g,g,g)}for(let p=0;p<l;p++)this.i.push(d+p,d+p+1,d+l+1+p,d+p+1,d+l+2+p,d+l+1+p)}geo(){let t=new Kt;return t.setAttribute("position",new Gt(this.p,3)),t.setAttribute("normal",new Gt(this.n,3)),t.setAttribute("uv",new Gt(this.u,2)),t.setAttribute("color",new Gt(this.c,3)),t.setIndex(this.i),t}};function Bg(s,t,e,n){let i=new Sa,r=new Sa;i.walec(Te(0,-.6,0),Te(0,t*.5,0),.3,.17,.34,.5),i.walec(Te(0,t*.5,0),Te(0,t*.99,0),.17,.02,.5,.8,5);let a=Math.round((t-e)/.82),l=s()*6;for(let o=0;o<a;o++){let c=o/a,h=e+(t-e-.5)*c,u=n*(1-h/t)**.8*(.82+s()*.3)+.45,d=c>.85?4:8;for(let f=0;f<d;f++){l+=6.2832/d+s()*.3;let p=-.16-.4*(1-c)+s()*.12,x=Te(Math.cos(l)*Math.cos(p),Math.sin(p),Math.sin(l)*Math.cos(p)),m=Te(-Math.sin(l),0,Math.cos(l)),g=m.clone().cross(x),M=b=>Te(b.x,0,b.z).normalize().multiplyScalar(.75).add(Te(0,.65,0)).normalize(),y=.42+.58*c,v=(f%2?1:-1)*(.35+s()*.55);r.karta(Te(0,h+s()*.5,0),x,m.clone().multiplyScalar(Math.cos(v)).addScaledVector(g,Math.sin(v)),u,u*.5+.3,M,y*.36,y*(.85+s()*.3))}}return r.karta(Te(0,t-1.5,0),Te(0,1,0),Te(1,0,0),1.7,.8,()=>Te(0,1,0),1,1),{pien:i.geo(),lisc:r.geo(),H:t,W:n*2.3}}function Vh(s,t,e,n,i,r){let a=new Sa,l=new Sa,o=t*.014,c=Te((s()-.5)*.8,t*.45,(s()-.5)*.8),h=Te(c.x*1.8,t*.8,c.z*1.8);a.walec(Te(0,-.6,0),c,o,o*.7,.42,.5),a.walec(c,h,o*.7,o*.2,.5,.7,6);let u=Te(c.x*1.2,(t+e)/2,c.z*1.2),d=(t-e)/2;for(let f=0;f<6;f++){let p=f*1.05+s(),x=e+(t-e)*(.05+.1*f),m=Te(c.x*x/t*1.5,x,c.z*x/t*1.5);a.walec(m,Te(m.x+Math.cos(p)*n*.7,x+t*.13,m.z+Math.sin(p)*n*.7),o*.3,o*.08,.45,.6,4)}for(let f=0;f<i;f++){let p=f*2.39996,x=1-2*(f+.5)/i,m=Math.sqrt(1-x*x),g=.6+.38*s(),M=Te(u.x+Math.cos(p)*m*n*g,u.y+x*d*g,u.z+Math.sin(p)*m*n*g),y=Te(s()-.5,(s()-.5)*.8,s()-.5).normalize(),v=Te(s()-.5,s()-.5,s()-.5).cross(y).normalize(),b=r*(.8+s()*.45),w=Math.min(1,.42+.36*(x*g+1)/2*1.6)*(.86+s()*.22);M.addScaledVector(y,-b/2),l.karta(M,y,v,b,b,_=>_.clone().sub(u).multiply(Te(1/n,.9/d,1/n)).add(Te(0,.35,0)).normalize(),w,w)}return{pien:a.geo(),lisc:l.geo(),H:t,W:(n+r*.5)*2.1}}var qh=class{constructor(t,e,n,i,r){this.T=t,this.scena=e;let a=t.S,l=Hg(4807),o=hS(l),c=uS(l),h=t.j.siatki[0],u=t.j.las,d=t.d.las,f=t.droga;this.blisko=r?38:62,this.uB={value:this.blisko},this.uK={value:Te(0,0,0)},this.uT={value:0};let p=E=>{E.uniforms.uT=this.uT,E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 iw = vec3(0.);
#ifdef USE_INSTANCING
iw = instanceMatrix[3].xyz;
#endif
transformed += vec3(sin(uT*1.1+iw.x*.3+position.y*.35), 0., cos(uT*.9+iw.z*.3+position.x*.4))*.006*position.y*length(position.xz);`),E.fragmentShader=E.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")},x=(E,R)=>{let z=new na({map:E,color:R,alphaTest:.42,side:de,vertexColors:!0});return z.onBeforeCompile=p,z},m=(E,R)=>new na({map:E,color:R,vertexColors:!0}),g=x(o,new xt(1.75,1.75,1.25)),M=x(c,new xt(1.7,1.75,1.25)),y=m(n.koraS,16777215),v=m(n.koraB,new xt(1.5,1.55,1.5));this.rodz=[[Bg(l,25,6.5,3.2),g,y],[Bg(l,19,1,3.2),g,y],[Vh(l,25,9,5,60,4),M,v],[Vh(l,21,5,4.4,54,3.7),M,v],[Vh(l,8.5,1.1,2.3,32,2.1),M,v],[Vh(l,2.3,.1,1.25,17,1.2),M,v]],this.obrazki(i);let b=(E,R)=>{let z=Math.round((E-u.x)/u.d),k=Math.round((R-u.z)/u.d);return z>=0&&k>=0&&z<u.nx&&k<u.nz&&d[k*u.nx+z]>127},w=(E,R)=>(t.d.e0[Math.round((R-h.z)/h.d)*h.nx+Math.round((E-h.x)/h.d)]-20)/4,_=(h.nx-1)*h.d,S=(h.nz-1)*h.d,T=[];for(let E=0;E<f.n;E+=14)T.push(f.d[E*7],f.d[E*7+2]);let A=(E,R)=>Math.sin(E*.021+1.3)*Math.cos(R*.017)+Math.sin(E*.007-R*.011)*.8,C=[],N=(E,R,z,k,L)=>C.push(E,t.wys(E,R)-.15,R,l()*6.283,k,z,L);if(t.d.drzewa){let E=t.d.drzewa,R=this.rodz.map(([z])=>z.H);for(let z=0;z<E.length;z+=4){let k=h.x+E[z]/16,L=h.z+E[z+1]/16,F=E[z+3];r&&w(k,L)>56&&l()<.3||N(k,L,F,E[z+2]/200/R[F],.82+l()*.34)}for(let z=0;z<f.n-2;z+=r?6:3)for(let k of[-1,1]){if(l()<.5)continue;let L=f.punkt(z+l()*3,0,{}),F=k*(L.hw+3.2+l()*22),O=L.x-Math.sin(L.th)*F,G=L.z+Math.cos(L.th)*F;b(O,G)&&w(O,G)>2.4&&N(O,G,4,.35+l()*.6,.74+l()*.3)}}else{let E=r?7.4:6;for(let R=4;R<S-4;R+=E)for(let z=4;z<_-4;z+=E){let k=h.x+z+(l()-.5)*E*.95,L=h.z+R+(l()-.5)*E*.95,F=l(),O=l(),G=l();if(!b(k,L)){F<.006&&w(k,L)>6&&N(k,L,O<.5?1:3,a*(.6+G*.4),1.1);continue}let q=w(k,L);if(q<2.6)continue;let X=q;if(q>57){let j=1e9;for(let nt=0;nt<T.length;nt+=2){let tt=(T[nt]-k)**2+(T[nt+1]-L)**2;tt<j&&(j=tt)}if(X=Math.sqrt(j),X>110&&F>(r?.22:.38))continue}let Q=A(k,L)+(O-.5)*1.5>.15,H=Q?G<.3?1:0:G<.28?3:2;q<6&&G>.45?H=Q?1:4:G>.86&&(H=4),N(k,L,H,a*(.74+l()*.42)*(X>110?1.22:1),.82+l()*.32)}}for(let E=0;E<f.n-2;E+=r?5:2.6)for(let R of[-1,1]){if(l()<.35)continue;let z=f.punkt(E+l()*2,0,{}),k=R*(z.hw+2.7+l()*l()*7),L=z.x-Math.sin(z.th)*k,F=z.z+Math.cos(z.th)*k;b(L,F)&&w(L,F)>1.1&&N(L,F,5,a*(.5+l()*.65),.8+l()*.4)}this.d=new Float32Array(C),this.n=C.length/7,this.siatka(),this.blisk()}obrazki(t){let e=this.rodz.length,n=256,i=512,r=this.rt=new pn(n*e,i,{type:tn,generateMipmaps:!0,minFilter:ei,magFilter:Ce,samples:4}),a=new es,l=new ls(16773596,2.5);l.position.set(.5,1,.75),a.add(l,new er(12900596,11773326,1.5));let o=new Si,c=t.getClearColor(new xt),h=t.getClearAlpha(),u=t.autoClear;t.setRenderTarget(r),t.setClearColor(0,0),t.clear(),t.autoClear=!1,this.rodz.forEach(([d,f,p],x)=>{let m=new oe;m.add(new zt(d.pien,p),new zt(d.lisc,f)),a.add(m),o.left=-d.W/2,o.right=d.W/2,o.bottom=0,o.top=d.H*1.02,o.near=-30,o.far=30,o.updateProjectionMatrix(),r.viewport.set(x*n,0,n,i),r.scissor.set(x*n,0,n,i),r.scissorTest=!0,t.setRenderTarget(r),t.render(a,o),a.remove(m)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(c,h),t.autoClear=u,r.texture.generateMipmaps=!0}siatka(){let t=this.rodz.length,e=new ti(1,1).translate(0,.5,0),n=new ln({map:this.rt.texture,side:de,alphaTest:.4});n.onBeforeCompile=c=>{c.uniforms.uK=this.uK,c.uniforms.uB=this.uB,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uK; uniform float uB; attribute vec4 aD;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv = vec2(((aD.w > 0. ? uv.x : 1.-uv.x)+aD.z)/${t}., uv.y);`).replace("#include <project_vertex>","vec3 iw = instanceMatrix[3].xyz, dk = uK-iw; float dd = length(dk.xz); vec2 pr = vec2(dk.z,-dk.x)/max(dd,.01); vec3 wp = iw + vec3(pr.x*position.x*aD.x, position.y*aD.y, pr.y*position.x*aD.x)*step(uB, dd); vec4 mvPosition = viewMatrix*vec4(wp,1.); gl_Position = projectionMatrix*mvPosition;"),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`vec4 tk = texture2D(map, vMapUv); vec2 px = vMapUv*vec2(${256*t}.,512.); float lod = max(0.,.5*log2(max(dot(dFdx(px),dFdx(px)),dot(dFdy(px),dFdy(px))))); float al = tk.a*(1.+lod*.30); diffuseColor.rgb *= tk.rgb/max(tk.a,.02); diffuseColor.a = al;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.a = 1.;`)};let i=new Map,r=this.d,a=200;this.kom=new Map;for(let c=0;c<this.n;c++){let h=r[c*7],u=r[c*7+2],d=Math.floor(h/a)+","+Math.floor(u/a),f=Math.floor(h/40)*4096+Math.floor(u/40);(i.get(d)||i.set(d,[]).get(d)).push(c),(this.kom.get(f)||this.kom.set(f,[]).get(f)).push(c)}let l=new Ft,o=new xt;for(let c of i.values()){let h=e.clone(),u=new Float32Array(c.length*4),d=new je(h,n,c.length),f=new On;c.forEach((p,x)=>{let m=p*7,g=this.rodz[r[m+5]][0],M=r[m+4];u[x*4]=g.W*M,u[x*4+1]=g.H*1.02*M,u[x*4+2]=r[m+5],u[x*4+3]=r[m+3]>3.14?1:-1,d.setMatrixAt(x,l.makeTranslation(r[m],r[m+1],r[m+2]));let y=r[m+6];d.setColorAt(x,o.setRGB(y*1.02,y,y*.94)),f.expandByPoint(Te(r[m],r[m+1],r[m+2]))}),h.setAttribute("aD",new Jn(u,4)),d.boundingSphere=f.getBoundingSphere(new Ln),d.boundingSphere.radius+=34,d.matrixAutoUpdate=!1,this.scena.add(d)}}blisk(){this.bl=this.rodz.map(([t,e,n],i)=>{let r=i===5?420:460,a=new je(t.pien,n,r),l=new je(t.lisc,e,r);for(let o of[a,l])o.castShadow=i!==5,o.frustumCulled=!1,o.count=0,o.setColorAt(0,new xt(1,1,1)),this.scena.add(o);return[a,l,r]}),this.ost=Te(1e9,0,0)}klatka(t,e){this.uT.value=e,this.uK.value.copy(t.position);let n=t.position;if((n.x-this.ost.x)**2+(n.z-this.ost.z)**2<25)return;this.ost.copy(n);let i=this.d,r=this.blisko+6,a=this.rodz.map(()=>0),l=new Ft,o=new Ee,c=Te(0,1,0),h=Te(0,0,0),u=Te(1,1,1),d=new xt;for(let f=Math.floor((n.x-r)/40);f<=Math.floor((n.x+r)/40);f++)for(let p=Math.floor((n.z-r)/40);p<=Math.floor((n.z+r)/40);p++)for(let x of this.kom.get(f*4096+p)||[]){let m=x*7;if((i[m]-n.x)**2+(i[m+2]-n.z)**2>r*r)continue;let g=i[m+5],[M,y,v]=this.bl[g];if(a[g]>=v)continue;l.compose(h.set(i[m],i[m+1],i[m+2]),o.setFromAxisAngle(c,i[m+3]),u.setScalar(i[m+4])),M.setMatrixAt(a[g],l),y.setMatrixAt(a[g],l);let b=i[m+6];d.setRGB(b*1.02,b,b*.94),M.setColorAt(a[g],d),y.setColorAt(a[g]++,d)}this.bl.forEach(([f,p],x)=>{for(let m of[f,p])m.count=a[x],m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0})}};function Df(s,t,e){let n=new oe;n.name="domy",t.add(n);let i=Hg(77),r=s.droga,a=Wh(256,256,p=>{for(let x=0;x<16;x++)p.fillStyle=`hsl(${24+i()*8},${32+i()*10}%,${19+i()*9}%)`,p.fillRect(0,x*16,256,15),p.fillStyle="rgba(0,0,0,.5)",p.fillRect(0,x*16+15,256,1)}),l=Wh(256,256,p=>{for(let x=0;x<16;x++)for(let m=0;m<17;m++)p.fillStyle=`hsl(${8+i()*10},${22+i()*12}%,${15+i()*8}%)`,p.fillRect(m*16-x%2*8,x*16,15,15)});for(let p of[a,l])p.wrapS=p.wrapT=Pn;let o=new Ut(e?{color:13617338,roughness:.95}:{map:a,roughness:.9}),c=new Ut({map:l,roughness:.85,side:de}),h=new Ut({color:14275524,roughness:.95}),u=new Ut({color:1911349,roughness:.15,metalness:.4}),d=new Ut({color:15328470,roughness:.8});for(let p of s.j.bud||[]){let x=p.pkt,m=0,g=0;for(let tt=1;tt<x.length;tt++){let Z=x[tt][0]-x[tt-1][0],rt=x[tt][1]-x[tt-1][1],yt=Math.hypot(Z,rt);yt>g&&(g=yt,m=Math.atan2(rt,Z))}let M=Math.cos(m),y=Math.sin(m),v=1e9,b=-1e9,w=1e9,_=-1e9;for(let[tt,Z]of x){let rt=tt*M+Z*y,yt=-tt*y+Z*M;v=Math.min(v,rt),b=Math.max(b,rt),w=Math.min(w,yt),_=Math.max(_,yt)}let S=b-v,T=_-w;if(S<4||T<3)continue;let A=(v+b)/2,C=(w+_)/2,N=A*M-C*y,E=A*y+C*M;if(Math.abs(r.rzut(N,E,p.s,60).off)<Math.hypot(S,T)/2+4)continue;let R=-m;T>S&&([S,T]=[T,S],R-=Math.PI/2);let z=1e9;for(let tt of[-1,1])for(let Z of[-1,1])z=Math.min(z,s.wys(N+tt*S*.35,E+Z*T*.35));let k=new oe,L=S*T>170,F=p.h>3?Math.min(T*.5,p.h*.42,6.5):Math.min(T*.62,6.5),O=p.h>3?Math.max(2.5,p.h-F):L?5.6:3.2,G=(tt,Z,rt,yt,_t,wt,Vt)=>{let Y=new zt(new ke(tt,Z,rt),yt);return Y.position.set(_t,wt,Vt),Y.castShadow=Y.receiveShadow=!0,k.add(Y),Y};G(S,5,T,h,0,-1.1,0);let q=G(S*.985,O-1.4,T*.985,o,0,1.4+(O-1.4)/2,0);{let tt=q.geometry.attributes.uv;for(let Z=0;Z<tt.count;Z++)tt.setXY(Z,tt.getX(Z)*2,tt.getY(Z)*(O-1.4)/3)}let X=new Qr([new ft(-T/2,0),new ft(T/2,0),new ft(0,F)]),Q=new zt(new xo(X,{depth:S*.97,bevelEnabled:!1}),o);Q.geometry.scale(1,1,1),Q.rotation.y=Math.PI/2,Q.position.set(-S*.485,O,0),Q.castShadow=!0;{let tt=Q.geometry.attributes.uv;for(let Z=0;Z<tt.count;Z++)tt.setXY(Z,tt.getX(Z)/5,tt.getY(Z)/3)}k.add(Q);let H=Math.hypot(T/2,F)+.9,j=Math.atan2(F,T/2);for(let tt of[-1,1]){let Z=new zt(new ke(S+1.6,.16,H),c),rt=Z.geometry.attributes.uv;for(let yt=0;yt<rt.count;yt++)rt.setXY(yt,rt.getX(yt)*S/5,rt.getY(yt)*H/5);Z.rotation.x=tt*j,Z.position.set(0,O+F-Math.sin(j)*(H/2)+.12,tt*Math.cos(j)*(H/2)),Z.castShadow=Z.receiveShadow=!0,k.add(Z)}let nt=Math.max(2,Math.floor(S/3));for(let tt=0;tt<(p.h>3?Math.max(1,Math.floor((O-.6)/2.6)):L?2:1);tt++)for(let Z=0;Z<nt;Z++)for(let rt of[-1,1]){let yt=(Z+.5)/nt*S-S/2,_t=2.35+tt*2.6;_t+.7>O||(G(1.15,1.25,.08,d,yt,_t,rt*T/2),G(.95,1.05,.1,u,yt,_t,rt*(T/2+.01)))}G(.7,2.2,.7,h,S*.2,O+F*.8,T*.12),k.position.set(N,z,E),k.rotation.y=R,n.add(k)}let f=new Map;n.updateMatrixWorld(!0),n.traverse(p=>{if(!p.isMesh)return;let x=p.matrixWorld.elements,m=Math.floor(x[12]/300)+","+Math.floor(x[14]/300)+","+p.material.uuid;f.has(m)||f.set(m,{m:p.material,l:[]});let g=p.geometry.index?p.geometry.toNonIndexed():p.geometry.clone();g.applyMatrix4(p.matrixWorld);for(let M of Object.keys(g.attributes))["position","normal","uv"].includes(M)||g.deleteAttribute(M);g.clearGroups(),f.get(m).l.push(g)}),n.clear();for(let{m:p,l:x}of f.values()){let m=new zt(cr(x),p);m.castShadow=p!==u,m.receiveShadow=!0,m.matrixAutoUpdate=!1,n.add(m)}}var ie=(s,t)=>s+Math.random()*(t-s),mr=s=>s[Math.floor(Math.random()*s.length)],gr=(s,t,e)=>Math.min(e,Math.max(t,s)),dS={krowa1:1,krowa2:0,krowa3:1,krowa4:1,koza:1,owca:1,sedan:1,peugeot:1,autobus:1,jelen:1};async function Vg(s,t){let e=new ds,n={};return await Promise.all(Object.entries(dS).filter(([i])=>t.includes(i)).map(async([i,r])=>{let a=await e.loadAsync(`m/${i}.glb`);a.scene.updateMatrixWorld(!0);let l=[];a.scene.traverse(o=>{if(!o.isMesh)return;let c=o.geometry.clone().applyMatrix4(o.matrixWorld);r&&c.rotateY(Math.PI),o.material.metalness=Math.min(o.material.metalness,.3),o.material.envMapIntensity=1,l.push([c,o.material])}),n[i]=l,s?.()})),n}var Gg={value:0};function fS(s,t){let e=s.clone(),n={uF:{value:0},uA:{value:0}};return e.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uF, uA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
    float nz = clamp(1.-position.y/${(t*.46).toFixed(3)},0.,1.), fz = uF + (position.z<0.?0.:3.14) + (position.x<0.?0.:3.14) + (position.z<0.?0.:.7);
    transformed.z += sin(fz)*nz*uA*${(t*.17).toFixed(3)}; transformed.y += max(0.,cos(fz))*nz*uA*${(t*.05).toFixed(3)};
    float gl = smoothstep(${(-t*.42).toFixed(3)},${(-t*.8).toFixed(3)},position.z); transformed.y += sin(uF*2.)*gl*uA*.03;`)},e.customProgramCacheKey=()=>"nogi"+t,e.userData.u=n,e}var pS={sedan:{L:4.1,W:1.65,v:10.5,dz:"silnik",nazwa:"Czo\u0142\xF3wka z autem"},peugeot:{L:3.9,W:1.75,v:12,dz:"silnik",nazwa:"Czo\u0142\xF3wka z autem"},autobus:{L:9.2,W:2.5,v:7.5,dz:"autobus",nazwa:"Czo\u0142\xF3wka z autobusem"}},mS={krowa:{mod:["krowa1","krowa2","krowa3","krowa4"],h:1.4,L:2.3,W:.75,v:.75,dz:["muu1","muu2"],co:"Krowa",rada:"S\u0142yszysz dzwonki? Zwolnij."},koza:{mod:["koza"],h:.86,L:1.2,W:.4,v:2.3,dz:["koza"],co:"Koza",rada:"Kozy biegaj\u0105. Patrz, dok\u0105d id\u0105."},owca:{mod:["owca"],h:.76,L:1.2,W:.5,v:.9,dz:["owca"],co:"Owca",rada:"Omijaj stado od ty\u0142u."},jelen:{mod:["jelen"],h:1.2,L:1.5,W:.45,v:3,dz:[],co:"Jele\u0144",rada:"Za pierwszym zwykle biegnie drugi."}},Xh=class{constructor(t,e,n,i,r,a,l,o){Object.assign(this,{tr:o,brzeg:l,T:t,dr:t.droga,scena:e,modele:n,dz:r,telefon:a,auta:[],zwierz:[],kam:[],strefy:[],pyl:[],q:{},tA:0});let c=this.geoK=[0,1,2].map(p=>{let x=new _o(1,3),m=x.attributes.position,g=new U,M=[...Array(9)].map(()=>new U(ie(-1,1),ie(-1,1),ie(-1,1)).normalize());for(let y=0;y<m.count;y++){g.fromBufferAttribute(m,y).normalize();let v=1;for(let b of M)v=Math.min(v,(.66+p*.05)/Math.max(.2,g.dot(b)));m.setXYZ(y,g.x*v,g.y*v*.8,g.z*v)}return x.computeVertexNormals(),x});this.matK=new Ut({map:i.skala,normalMap:i.skalaN,roughness:.95}),this.matK.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float sg = dot(diffuseColor.rgb, vec3(.333)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(sg)*vec3(1.03,1.,.95), .7)*1.75;`)};let h=document.createElement("canvas");h.width=h.height=64;let u=h.getContext("2d"),d=u.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,"rgba(255,255,255,.7)"),d.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=d,u.fillRect(0,0,64,64);let f=new Ge(h);for(let p=0;p<46;p++){let x=new Qa(new Kr({map:f,color:13615787,transparent:!0,depthWrite:!1,opacity:0}));x.visible=!1,e.add(x),this.pyl.push({s:x,t:9,v:new U})}this.ziele\u0144(c),this.nowaGra()}grunt(t,e,n){let i=this.dr.rzut(t,e,n,16),r=this.dr.wez(i.s,this.q);return{off:i.off,s:i.s,y:Math.abs(i.off)<r.hw+.7?r.y+r.bank*i.off:this.T.wys(t,e),hw:r.hw}}prosto(t,e=26){let n=0;for(let i=-e;i<=e;i+=4)n=Math.max(n,Math.abs(this.dr.wez(t+i,this.q).k));return n<.03}nowaGra(){for(let i of[this.auta,this.zwierz,this.kam]){for(let r of i)this.scena.remove(r.g),r.gl?.stop();i.length=0}if(this.strefy.length=0,this.tA=4,this.tr.pusto)return;let t=this.dr.meta,e=this.tr.stada;e.forEach((i,r)=>{let a=240+(t-420)*r/e.length,l=a+(t-420)/e.length-60,o=ie(a,l);for(let h=0;h<40&&!this.prosto(o,34);h++)o=ie(a,l);let c=i==="krowa"?2+Math.floor(Math.random()*3):i==="jelen"?2+Math.floor(Math.random()*2):4;for(let h=0;h<c;h++)this.dodajZw(i,o+ie(-9,9),h)});let n=[];for(let i=160;i<t-120;i+=12)for(let r of[-1,1]){let a=this.dr.wez(i,this.q),l=r*(a.hw+9);this.T.wys(a.x-Math.sin(a.th)*l,a.z+Math.cos(a.th)*l)-a.y>5.5&&this.prosto(i,16)&&n.push([i,r])}for(let i=0;i<6&&n.length;i++){let r=mr(n);this.strefy.every(a=>Math.abs(a.s-r[0])>260)&&this.zwierz.every(a=>Math.abs(a.s0-r[0])>60)&&this.strefy.push({s:r[0],st:r[1],poszlo:!1})}}bryla(t,e){let n=new oe,i=[];for(let[r,a]of this.modele[t]){let l=e?fS(a,e):a;e&&i.push(l.userData.u);let o=new zt(r,l);o.castShadow=!0,o.receiveShadow=!e,n.add(o)}return n.rotation.order="YXZ",this.scena.add(n),{g:n,us:i}}wznow(t){for(let e=this.auta.length-1;e>=0;e--){let n=this.auta[e],i=n.s-t;i>-20&&i<(n.kier>0?90:45)&&(this.scena.remove(n.g),n.gl?.stop(),this.auta.splice(e,1))}for(let e of this.zwierz){let n=e.s-t;if(n>-5&&n<32){let i=Math.sign(e.off)||-1;e.off=i*(this.dr.wez(e.s,this.q).hw+.1),e.kier=i,e.obr=1.45,e.vc=e.v=0,e.tz=9}}for(let e of this.kam)e.spi&&e.s>t-5&&e.s<t+30&&(e.t=99)}limZw(t,e){return this.brzeg[Math.sign(t.off)||1][Math.floor(t.s)]?e+.45-t.R.L/2:e+1.1}dodajZw(t,e,n){let i=mS[t],{g:r,us:a}=this.bryla(mr(i.mod),i.h),l=Math.random()<.5?-1:1,o=this.dr.wez(e,this.q),c=this.brzeg[l][Math.floor(e)]?o.hw+.4-i.L/2:o.hw+1.4;this.zwierz.push({g:r,us:a,R:i,rod:t,s0:e,s:e,off:l*ie(o.hw*.1,c),kier:-l,v:0,vc:0,f:ie(0,6),tz:ie(0,3),rusz:!1,obr:ie(-.5,.5),dzw:ie(0,5)})}dodajAuto(t,e,n){if(this.tr.pusto)return;let i=this.auta.filter(f=>f.kier>0).length===0&&Math.random()<.28,r=t.s+(i?ie(190,320):ie(330,640));if(r>this.dr.meta-90||r<130||this.auta.some(f=>Math.abs(f.s-r)<45))return;let a=this.dr.wez(r,{}),l=a.x-e.position.x,o=a.z-e.position.z,c=Math.hypot(l,o);if(c<260&&(l*n.x+o*n.z)/c>.3)return;let h=Math.random()<this.tr.autobus?"autobus":mr(["sedan","peugeot","sedan"]),u=pS[h],{g:d}=this.bryla(h);if(h!=="autobus"){let f=mr([16777215,16771529,15967386,12574916,16777215]);d.children.forEach(p=>{p.material=p.material.clone(),p.material.color.multiply(new xt(f))})}this.auta.push({g:d,A:u,s:r,kier:i?1:-1,v:u.v*.8,gl:this.dz.petla(u.dz),tk:0})}uderz(t,e,n,i,r,a){let l=t.x-e,o=t.z-n,c=Math.cos(i),h=Math.sin(i),u=l*c+o*h,d=-l*h+o*c;return Math.abs(u)<r/2+.45&&Math.abs(d)<a/2+.24}klatka(t,e,n,i,r){r||(t=0),e.duch=Math.max(0,(e.duch||0)-t);let a=this.dr,l=r&&!e.upadek&&!e.duch;this.tA-=t,this.tA<0&&(this.tA=1.2,this.auta.length<(this.telefon?2:4)&&this.dodajAuto(e,n,i));for(let c=this.auta.length-1;c>=0;c--){let h=this.auta[c],u=a.wez(h.s,this.q),d=h.s-e.s,f=h.kier<0?e.off<.1:!1,p=Math.min(h.A.v,Math.sqrt(2.1/Math.max(Math.abs(u.k),.004))),x=a.wez(h.s+h.kier*14,{}).k;p=Math.min(p,Math.sqrt(2.6/Math.max(Math.abs(x),.004))),h.kier<0&&d>0&&d<34&&f&&(p=1.5),h.kier>0&&d<0&&d>-16&&(p=Math.min(p,e.v*.9));for(let w of this.zwierz)Math.abs(w.off)<4.4&&(w.s-h.s)*h.kier>0&&(w.s-h.s)*h.kier<16+h.A.L/2&&(p=0);for(let w of this.auta)w!==h&&w.kier===h.kier&&(w.s-h.s)*h.kier>0&&(w.s-h.s)*h.kier<16&&(p=Math.min(p,w.v*.9));h.v+=gr(p-h.v,-5*t,2.2*t),h.s+=h.kier*h.v*t;let m=h.kier*(Math.abs(u.k)>.05?1.95:1.72),g=h.A.L*.3,M=a.punkt(h.s+h.kier*g,m,{}),y=a.punkt(h.s-h.kier*g,m,{}),v=Math.atan2(M.pz-y.pz,M.px-y.px);h.g.position.set((M.px+y.px)/2,(M.py+y.py)/2+.02,(M.pz+y.pz)/2),h.g.rotation.set(Math.atan2(M.py-y.py,2*g),-v-Math.PI/2,-M.bank*h.kier*.8);let b=Math.hypot(h.g.position.x-e.x,h.g.position.z-e.z);h.gl?.ust(gr(1.1-b/75,0,1)**2*.9,.85+h.v/h.A.v*.3+gr((d>0?1:-1)*e.v/140,-.1,.12)),h.tk-=t,l&&h.kier<0&&f&&d>4&&d<52&&h.tk<0&&(h.tk=4,this.dz.graj(h.A.dz==="autobus"?"klaksonbus":"klakson",.8)),l&&b<9&&this.uderz(e,h.g.position.x,h.g.position.z,v,h.A.L,h.A.W)&&e.padnij(h.kier<0?h.A.nazwa:h.A.dz==="autobus"?"W ty\u0142 autobusu":"W ty\u0142 auta",h.kier<0?"Trzymaj si\u0119 prawej, zw\u0142aszcza w zakr\u0119cie.":"Wyprzedzaj na prostej, gdy widzisz drog\u0119."),(d<-45||d>760||h.s<60)&&(this.scena.remove(h.g),h.gl?.stop(),this.auta.splice(c,1))}let o=999;for(let c of this.zwierz){let h=c.s-e.s;if(c.g.visible=Math.abs(h)<420,!c.g.visible)continue;let u=a.wez(c.s,this.q),d=this.limZw(c,u.hw);h<105&&h>-10&&(c.rusz=!0),c.tz-=t,c.tz<0&&(c.tz=ie(2.2,5.5),c.vc=c.rusz&&Math.random()<.78?c.R.v*ie(.7,1.25):0,Math.random()<.2&&(c.obr=ie(-.5,.5))),Math.abs(c.off)>d&&Math.sign(c.off)===c.kier&&(c.kier*=-1,c.vc=0,c.tz=ie(1,4)),c.v+=gr(c.vc-c.v,-1.5*t,1.5*t),c.off+=c.kier*c.v*Math.cos(c.obr)*t,c.s+=c.v*Math.sin(c.obr)*t*.6;let f=a.punkt(c.s,c.off,{}),p=Math.abs(c.off)>u.hw+.5?Math.max(f.py-.1,Math.min(f.py+.8,this.T.wys(f.px,f.pz))):f.py,m=-(f.th+c.kier*Math.PI/2-c.obr*c.kier)-Math.PI/2-c.g.rotation.y;m=Math.atan2(Math.sin(m),Math.cos(m)),c.g.rotation.y+=t?m*Math.min(1,t*2.2):m,c.g.position.set(f.px,p,f.pz),c.f+=t*(c.v/c.R.h*6.2);for(let M of c.us)M.uF.value=c.f,M.uA.value=gr(c.v/c.R.v*1.1,0,1);let g=Math.hypot(f.px-e.x,f.pz-e.z);c.rod==="krowa"&&(o=Math.min(o,g)),c.dzw-=t,l&&g<42&&c.dzw<0&&(c.dzw=ie(5,12),this.dz.graj(mr(c.R.dz),gr(1-g/55,.1,.8),ie(.9,1.1))),l&&g<3&&this.uderz(e,f.px,f.pz,-c.g.rotation.y-Math.PI/2,c.R.L,c.R.W)&&(e.padnij(c.R.co,c.R.rada),this.dz.graj(mr(c.R.dz),1,1.12))}if(this.dz.poziom("dzwonki",gr(1.15-o/95,0,1)**1.6*.8),l){for(let c of this.strefy)if(!c.poszlo&&c.s-e.s<26+e.v*3.1&&c.s>e.s+12){c.poszlo=!0,this.dz.graj("kamienie",.9);let h=5+Math.floor(Math.random()*3);for(let u=0;u<h;u++)this.dodajKam(c,u)}}for(let c=this.kam.length-1;c>=0;c--){let h=this.kam[c],u=h.g;if(h.op>0){h.op-=t;continue}if(!h.spi&&t)for(let f=0;f<2;f++){let p=t/2,x=u.position;h.v.y-=9.81*p,x.addScaledVector(h.v,p);let m=this.grunt(x.x,x.z,h.s);h.s=m.s;let g=m.y+h.r*.72;if(x.y<g){x.y=g;let y=.7,v=-(this.grunt(x.x+y,x.z,h.s).y-this.grunt(x.x-y,x.z,h.s).y)/(2*y),b=-(this.grunt(x.x,x.z+y,h.s).y-this.grunt(x.x,x.z-y,h.s).y)/(2*y),w=Math.hypot(v,1,b),_=(h.v.x*v+h.v.y+h.v.z*b)/w;if(_<0){let S=-(1+(_<-1?.38:0))*_/w;h.v.x+=v*S,h.v.y+=S,h.v.z+=b*S;let T=Math.abs(m.off)<m.hw?1.1:.35;h.v.multiplyScalar(1-T*p*(_<-1?6:1)),_<-1.6&&this.dym(x,h.r,Math.min(1,-_/6))}}h.o.set(h.v.z,0,-h.v.x).multiplyScalar(1/h.r);let M=h.o.length();M>.05&&(h.qd.setFromAxisAngle(h.o.multiplyScalar(1/M),M*p*.8),u.quaternion.premultiply(h.qd))}if(h.t+=t,h.t>2&&h.v.length()<.5&&(h.spi=!0),h.s<e.s-60||h.t>60){this.scena.remove(u),this.kam.splice(c,1);continue}let d=Math.hypot(u.position.x-e.x,u.position.z-e.z);l&&d<h.r+.22&&u.position.y-e.y<1.7&&u.position.y>e.y-.8&&(h.r>.15?e.padnij("Kamie\u0144","Patrz na zbocze i zostaw sobie miejsce."):e.trzesie=1)}for(let c of this.pyl)c.t<1&&(c.t+=t*.9,c.s.position.addScaledVector(c.v,t),c.s.material.opacity=(1-c.t)*.45*c.m,c.s.scale.setScalar(c.r*(1+c.t*3)),c.t>=1&&(c.s.visible=!1));for(let c of this.kepy||[])c.visible=Math.abs(c.userData.s-e.s)<150||c.userData.c.distanceToSquared(n.position)<9025;Gg.value+=t}dym(t,e,n){for(let i=0;i<2;i++){let r=this.pyl.find(a=>a.t>=1);if(!r)return;r.t=0,r.m=n,r.r=e*1.6,r.s.position.copy(t),r.v.set(ie(-.6,.6),ie(.2,1),ie(-.6,.6)),r.s.visible=!0}}dodajKam(t,e){let n=t.s+ie(-7,7),i=this.dr.wez(n,{}),r=t.st*(i.hw+ie(6.5,11)),a=i.x-Math.sin(i.th)*r,l=i.z+Math.cos(i.th)*r,o=e===0?ie(.42,.6):ie(.12,.36),c=new zt(mr(this.geoK),this.matK);c.scale.setScalar(o),c.castShadow=!0,c.position.set(a,this.T.wys(a,l)+ie(.4,2.5),l),c.quaternion.random(),this.scena.add(c);let h=ie(1.5,3.8)*-t.st;this.kam.push({g:c,r:o,s:n,t:0,op:e*ie(.05,.22),spi:!1,v:new U(-Math.sin(i.th)*h+ie(-.8,.8),0,Math.cos(i.th)*h+ie(-.8,.8)),o:new U,qd:new Ee}),this.dym(c.position,o,.8)}ziele\u0144(t){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d");for(let w=0;w<46;w++){let _=128+ie(-56,56),S=ie(90,236),T=ie(-52,52),A=ie(3,6.5),C=ie(0,1),N=i.createLinearGradient(0,256,0,256-S);N.addColorStop(0,"#46512a"),N.addColorStop(1,C<.3?"#c3b471":C<.7?"#8c9c4a":"#a5ab5e"),i.fillStyle=N,i.beginPath(),i.moveTo(_-A,256),i.quadraticCurveTo(_-A*.4+T*.3,256-S*.55,_+T,256-S),i.quadraticCurveTo(_+A*.8+T*.3,256-S*.5,_+A,256),i.fill()}let r=new Ge(n);r.colorSpace=pe,r.anisotropy=4;let a=[],l=[],o=[];for(let w=0;w<3;w++){let _=w/3*Math.PI,S=Math.cos(_)*.5,T=Math.sin(_)*.5,A=w*4;a.push(-S,0,-T,S,0,T,S,.8,T,-S,.8,-T),l.push(0,0,1,0,1,1,0,1),o.push(A,A+1,A+2,A,A+2,A+3)}let c=new Kt;c.setAttribute("position",new Gt(a,3)),c.setAttribute("uv",new Gt(l,2)),c.setAttribute("normal",new Gt(a.map((w,_)=>_%3===1?1:0),3)),c.setIndex(o);let h=new Ut({map:r,alphaTest:.38,side:de,roughness:1});h.onBeforeCompile=w=>{w.uniforms.uT=Gg,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 iw = instanceMatrix[3].xyz; transformed.x += sin(uT*2.1+iw.x*.7+iw.z*.4)*.07*position.y; transformed.z += cos(uT*1.7+iw.z*.8)*.05*position.y;`),w.fragmentShader=w.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;")};let u=new Ft,d=new Ee,f=new on,p=new U,x=new U,m=new xt;this.kepy=[];let g=this.dr,M=this.T,y=70,v=this.telefon?130:this.T.barwa?620:330,b=(w,_,S)=>{let T=M.j.siatki[0],A=Math.round((w-T.x)/T.d),C=Math.round((_-T.z)/T.d);return A>=0&&C>=0&&A<T.nx&&C<T.nz&&M.d.e0[C*T.nx+A]>20+S*4&&!M.plac?.(w,_)};for(let w=0;w<g.n-y;w+=y){let _=g.wez(w+y/2,{}),S=new je(c,h,v),T=t.map(E=>new je(E,this.matK,26)),A=0,C=[0,0,0],N=(E,R,z)=>{let k=w+Math.random()*y,L=g.wez(k,this.q),F=Math.random()<.5?-1:1,O=E+(R-E)*Math.random()**1.8,G=F*(L.hw+O),q=L.x-Math.sin(L.th)*G,X=L.z+Math.cos(L.th)*G,Q=g.rzut(q,X,k,60);if(Math.abs(Q.off)<E+g.wez(Q.s,this.q).hw-.2)return!1;for(let Z of g.agrafki)if(Math.abs(Z-k)<160){let rt=g.rzut(q,X,2*Z-k,40),yt=g.wez(rt.s,this.q);if(Math.hypot(yt.x-q,yt.z-X)<yt.hw+E)return!1}if(M.barwa&&!b(q,X,this.brzeg[F][Math.floor(k)]===3?3:1.6))return!1;let H=M.wys(q,X),j=.8,nt=M.wys(q+j,X)-M.wys(q-j,X),tt=M.wys(q,X+j)-M.wys(q,X-j);return p.set(q,H,X),z(Math.hypot(nt,tt)/(2*j),M.swiatlo(q,X))};for(let E=0;E<v*2&&A<v;E++)N(1.15,15,(R,z)=>{if(R>.95||R>.6&&Math.random()<.6)return;let k=M.barwa?.(p.x,p.z),L=k?ie(.14,.4):ie(.28,.72);if(k&&(k[1]-k[2])/(k[1]+.02)<ie(.3,.62))return;u.compose(p,d.setFromEuler(f.set(ie(-.15,.15),ie(0,6.3),ie(-.15,.15))),x.set(L*ie(.9,1.6),L,L*ie(.9,1.6))),S.setMatrixAt(A,u);let F=(.45+.55*z[0]/255)*ie(.8,1.15);S.setColorAt(A++,k?m.setRGB(k[0]/.3*F,k[1]/.33*F,k[2]/.1*F*.8):this.tr.las?m.setRGB(F*ie(.5,.68),F*.68,F*.44):m.setRGB(F*ie(.9,1.15),F,F*.85))});for(let E=0;E<90;E++)N(1.3,20,(R,z)=>{let k=E%3;if(C[k]>=26||R>.75)return;let L=M.barwa?.(p.x,p.z),F=Math.random()**3*(L?.28:1.1)+(L?.06:.1);if(L&&(L[1]-L[2])/(L[1]+.02)>.55)return;p.y-=F*.25,u.compose(p,d.random(),x.setScalar(F)),T[k].setMatrixAt(C[k],u);let O=.4+.6*z[0]/255;T[k].setColorAt(C[k]++,L?m.setRGB(L[0]*1.7*O,L[1]*1.7*O,L[2]*1.75*O):this.tr.las?m.setRGB(O*.6,O*.6,O*.5):m.setRGB(O,O*.985,O*.96))});S.count=A,T.forEach((E,R)=>{E.count=C[R],E.castShadow=!0});for(let E of[S,...T])E.receiveShadow=!0,E.userData={s:w+y/2,c:new U(_.x,_.y,_.z)},E.computeBoundingSphere(),E.visible=!1,this.scena.add(E),this.kepy.push(E)}}};var we=s=>document.querySelector(s),Tn=new URLSearchParams(location.search),ai=matchMedia("(pointer: coarse)").matches||Tn.has("dotyk"),vn=(s,t,e)=>Math.min(e,Math.max(t,s)),ze=Bh[Tn.get("trasa")]||Bh.rownica;document.title="Zjazd: "+ze.nazwa;we("#t-nad").textContent=ze.nad;we("#t-naz").textContent=ze.nazwa;we("#t-npm").textContent=ze.npm;we("#t-opis").textContent=ze.opis;we("#trasy").innerHTML=Object.values(Bh).map(s=>`<a href="?trasa=${s.id}"${s===ze?' aria-current="page"':""}><b>${s.nazwa}</b><span>${s.skrot}</span></a>`).join("");ai&&document.body.classList.add("dotyk");ze.wyscig&&document.body.classList.add("wyscig");var gS=we("canvas#gra"),Kn=new ch({canvas:gS,antialias:!0,powerPreference:"high-performance"});Kn.toneMapping=To;Kn.toneMappingExposure=.92;Kn.shadowMap.enabled=!0;Kn.shadowMap.type=nr;var nn=new es,Ie=new un(66,1,.06,42e3);Ie.rotation.order="YXZ";var Qh=ai||Tn.has("bezpost")?null:new dh,yr=Math.min(devicePixelRatio||1,ai?1.5:1.35),Wg=ai?.8:.75;function il(){Kn.setPixelRatio(yr),Kn.setSize(innerWidth,innerHeight,!1),Qh?.rozmiar(Kn),Ie.aspect=innerWidth/innerHeight,Ie.updateProjectionMatrix()}addEventListener("resize",il);il();var be={skret:0,przod:0,tyl:0,pedal:0,tuck:!1},Dn=new Set,yn=new bh;yn.lista=ze.dzwieki;var el={ArrowLeft:"L",KeyA:"L",ArrowRight:"P",KeyD:"P",Space:"przod",ArrowDown:"tyl",KeyS:"tyl",ArrowUp:"pedal",KeyW:"pedal",ShiftLeft:"tuck",ShiftRight:"tuck"};addEventListener("keydown",s=>{el[s.code]&&(s.preventDefault(),Dn.add(el[s.code])),!s.repeat&&(el[s.code]==="pedal"&&jf(),s.code==="KeyE"&&re==="jazda"&&Ae?.pomoc?.(),re==="start"&&(s.code==="Space"||s.code==="Enter")?(Dn.clear(),Jg()):re==="meta"&&(s.code==="Space"||s.code==="Enter")?(Dn.clear(),rl()):s.code==="KeyR"&&re!=="start"?rl():s.code==="KeyL"?nl?.przelacz():s.code==="KeyM"?(Uf=!Uf,yn.cisza(Uf)):(s.code==="Escape"||s.code==="KeyP")&&(re==="jazda"||re==="pauza")&&su(re==="jazda"))});addEventListener("keyup",s=>{el[s.code]&&Dn.delete(el[s.code])});addEventListener("blur",()=>{Dn.clear(),re==="jazda"&&!Tn.has("bot")&&su(!0)});var Ra=null,tu=0,eu=we("#ster");eu.addEventListener("pointerdown",s=>{Ra={id:s.pointerId,x:s.clientX},eu.setPointerCapture(s.pointerId),we("#galka").style.cssText=`display:block;left:${s.clientX}px;top:${s.clientY}px`});eu.addEventListener("pointermove",s=>{Ra?.id===s.pointerId&&(tu=vn((s.clientX-Ra.x)/62,-1,1),we("#galka i").style.transform=`translateX(${tu*34}px)`)});for(let s of["pointerup","pointercancel"])eu.addEventListener(s,t=>{Ra?.id===t.pointerId&&(Ra=null,tu=0,we("#galka").style.display="none",we("#galka i").style.transform="")});for(let s of document.querySelectorAll("[data-k]")){let t=s.dataset.k;s.addEventListener("pointerdown",e=>{e.preventDefault(),s.setPointerCapture(e.pointerId),t==="pomoc"?re==="jazda"&&Ae?.pomoc?.():Dn.add(t),t==="pedal"&&jf(),s.classList.add("on")});for(let e of["pointerup","pointercancel"])s.addEventListener(e,()=>{Dn.delete(t),s.classList.remove("on")})}document.addEventListener("contextmenu",s=>s.preventDefault());var re="laduje",Uf=!1,Le,me,gs,lt,fi,sl,Ea,An,Ae,nu,Hf,Gf,Ta,Qo=[],Qe=0,Aa=0;var Sn={yaw:0,pitch:0,roll:0,y:1.42,tr:0},Vf=+(Tn.get("s")||4),$e,nl,Wf=0,Ri=Array.isArray(ze.punkty)?ze.punkty:[],qg=0,xS=ze.modele.length+17,Zo=()=>{qg++,we("#pasek i").style.width=Math.min(100,qg/xS*100)+"%"},qi=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0").replace(".",",")}`,Ne=(s,t)=>we(s).classList.toggle("jest",t),Xf=ze.wyscig?"#wmeta":"#meta",Zh=qn[Tn.get("kolarz")]||qn[localStorage.getItem("zjazd.kolarz")]||qn.wszechstronny;function iu(s=Vf){lt.reset(s),An?.nowa(s),Ae&&(lt.typ=Ae.typ=Zh,Ae.nowy(s,lt),Zg())}var Xi=()=>!!Ae&&lt.s<Le.j.szczyt,Zg=()=>document.body.classList.toggle("podjazd",Xi());function Jg(){yn.start(),re="jazda",Ne("#start",!1),Ne("#hud",!0),ai&&(Ne("#dotyk",!0),document.documentElement.requestFullscreen?.().catch(()=>{}),screen.orientation?.lock?.("landscape").catch(()=>{}))}function rl(){re!=="meta"&&$e.porzuc(),$e.nowa(),Ri.length&&nl.ustaw($e.d.ost),Ne("#punkt",!1),De.a=null,De.m=0,Qe=0,Aa=0,_r.gong=!1,iu(),sl.nowaGra(),re="jazda",Ne("#hud",!0),ai&&Ne("#dotyk",!0),Ne(Xf,!1),Ne("#pauza",!1),Ne("#gleba",!1)}function _S(){re="start",ms.m=1,$e.nowa(),iu(),Ne("#hud",!1),Ne("#dotyk",!1),Ne(Xf,!1),Ne("#start",!0)}function su(s){re=s?"pauza":"jazda",Ne("#pauza",s)}we("#ruszaj").addEventListener("click",Jg);we("#jeszcze").addEventListener("click",rl);we("#wroc").addEventListener("click",()=>su(!1));we("#stop").addEventListener("click",()=>su(!0));var Yn={t:[],moc:0,pad:[]};function jf(){let s=performance.now()/1e3;Yn.t=Yn.t.filter(t=>s-t<1.6).slice(-4),Yn.t.push(s)}function yS(s,t){let e=performance.now()/1e3,n=Yn.t.length,i=n?e-Yn.t[n-1]:9,r=t?.5:0;if(n>1&&i<.62){let a=Math.min((n-1)/Math.max(.05,Yn.t[n-1]-Yn.t[0]),1/Math.max(i,.01));r=Math.max(r,vn(.5+(a-1.7)/2.6*.5,.32,1))}else n&&i<.4&&(r=Math.max(r,.4));return Yn.moc+=(r-Yn.moc)*Math.min(1,s*(r>Yn.moc?9:4)),Yn.moc<.03?0:Yn.moc}function vS(s=0){if(be.skret=vn((Dn.has("P")?1:0)-(Dn.has("L")?1:0)+tu,-1,1),be.wprost=Ra!==null,be.przod=Dn.has("przod")?1:0,be.tyl=Dn.has("tyl")?1:0,be.tuck=Dn.has("tuck"),be.calosc=!1,Ae){let e=Xi(),n=Dn.has("tuck");be.tuck=n&&!e,be.calosc=Dn.has("calosc")||n&&e,be.pedal=yS(s,Dn.has("pedal"))}else be.pedal=Dn.has("pedal")?1:lt.v<5.5&&!be.przod&&!be.tyl?.7:0;let t=navigator.getGamepads?.().find(e=>e?.connected);if(t){let e=t.axes[0];Math.abs(e)>.08&&(be.skret=vn(e*1.1,-1,1),be.wprost=!0),be.przod=Math.max(be.przod,t.buttons[7]?.value||0),be.tyl=Math.max(be.tyl,t.buttons[6]?.value||0);let n=r=>!!t.buttons[r]?.pressed,i=r=>{let a=n(r)&&!Yn.pad[r];return Yn.pad[r]=n(r),a};Ae?(i(0)&&jf(),n(0)&&(be.pedal=Math.max(be.pedal,.5)),i(3)&&Ae.pomoc?.(),n(5)&&(Xi()?be.calosc=!0:be.tuck=!0)):(n(0)&&(be.pedal=1),n(5)&&(be.tuck=!0))}}var MS={};function wS(){let s=Math.max(5,lt.v*.7),t=me.wez(lt.s+s,MS),e=me.punkt(lt.s+s,1+Math.sign(t.k)*Math.min(1,Math.abs(t.k)*14)*.9,{}),n=Math.atan2(e.pz-lt.z,e.px-lt.x)-lt.th,i=Math.atan2(Math.sin(n),Math.cos(n)),r=Math.atan(2*Math.sin(i)/s*lt.v**2/9.81),a=Gi(me,lt.s+2)*.92;be.skret=vn((r-lt.fi)*3,-1,1),be.przod=lt.v>a*1.05?.8:0,be.tyl=lt.v>a?.8:0,be.pedal=lt.v<Math.min(a-2,12)?1:0,be.tuck=lt.v<a-5&&lt.v>11,Xi()&&(be.pedal=Le.j.szczyt-lt.s<260&&lt.nogi>.2?1:.5)}var Jh=matchMedia("(prefers-reduced-motion: reduce)").matches||Tn.has("zoczu"),De={m:0,a:null,th:0},Xn=new U,jh=new U,Xg=new U(0,1,0),SS=new U(0,0,1),Yh=new Ft,Jo=new Ee,jg=new Ee,ms={m:0,k:0},jn=new U,tl={},Yg={},Kh={};var $h=0;function Qg(s){let t=lt,e=t.th,n=-Math.sin(e),i=Math.cos(e),r=Math.atan(t.spadek);jn.set(Math.cos(e),0,Math.sin(e));let a=fi.g;a.position.set(t.x,t.y,t.z),a.rotation.set(r*.95,-e-Math.PI/2,-t.fi);let l=vn(9.81*Math.tan(t.fi)/Math.max(t.v*t.v,9)*.9,-.42,.42);fi.st.rotation.y=-l*.12-t.ster*.035,fi.kolo.rotation.x-=t.v/.34*s,fi.klamki[0].rotation.x=t.przod*.26,fi.klamki[1].rotation.x=t.tyl*.26;let o=7+t.v*.62;me.punkt(t.s,0,Kh),me.punkt(t.s+o,0,tl);let c=Math.atan2(tl.pz-Kh.pz,tl.px-Kh.px)-Kh.th;c=vn(Math.atan2(Math.sin(c),Math.cos(c))*.7+t.ster*.05,-1.05,1.05);let h=Math.atan2(tl.py-t.y,o),u=1-Math.exp(-s*6.5);Sn.yaw+=(c-Sn.yaw)*u,Sn.pitch+=(r*.55+h*.45-.13-t.przod*.035+t.tuck*.035-t.uniesienie*.5-Sn.pitch)*(1-Math.exp(-s*8)),Sn.roll+=(-t.fi*.52-Sn.roll)*(1-Math.exp(-s*11)),Sn.y+=(1.36-.24*t.tuck-.03*t.przod-Sn.y)*u,$h+=s*(9+t.v);let d=t.trzesie*(Ae?1-.45*t.oslona:1)+(t.blokTyl?.5:0)+t.otarcie*.7,f=.0016*Math.min(1,t.v/18),p=Math.sin($h*2.9)*f+Math.sin($h*7.3)*f*.6+(Math.random()-.5)*d*.03,x=Sn.y,m=Math.sin(t.fi)*x*.86,g=.02+t.tuck*.1;if(!t.upadek)Ie.position.set(t.x+n*m+jn.x*g,t.y+Math.cos(t.fi)*x*.98+.02+p-g*.08,t.z+i*m+jn.z*g),Ie.rotation.set(Sn.pitch+(Math.random()-.5)*d*.006,-(e+Sn.yaw)-Math.PI/2,Sn.roll+(t.blokTyl?Math.sin($h*1.7)*.02:0));else{let w=t.upadek,_=Math.min(1,w.t/.55),S=1-(1-_)**2,T=w.strona||Math.sign(t.fi)||1,A=w.v*.55*(1-Math.exp(-w.t*1.5))/1.5,C=w.co==="Przez kierownic\u0119",N=t.x+jn.x*A,E=t.z+jn.z*A;w.strona&&(N-=Math.sin(me.wez(t.s,Yg).th)*T*A*.5,E+=Math.cos(Yg.th)*T*A*.5);let R=Math.max(Le.wys(N,E),t.y-60);Ie.position.set(N,Math.max(R+.22,t.y+1.42*(1-S)+.24*S),E),Ie.rotation.set(Sn.pitch-(C?Math.sin(Math.min(1,w.t/.8)*Math.PI)*1.2:0)+S*.12,-(e+Sn.yaw*(1-S))-Math.PI/2-T*S*.35,Sn.roll-T*S*1.25),a.rotation.z=-t.fi-T*S*1.35,a.position.x+=jn.x*A*.7,a.position.z+=jn.z*A*.7}if(!t.upadek)if(De.a===null){let w=Qo.find(_=>t.s>_-13-t.v*1.15&&t.s<_+10);w!==void 0&&re==="jazda"&&!Jh&&(De.a=w)}else(t.s>De.a+19||t.s<De.a-60)&&(De.a=null);De.m=vn(De.m+(De.a!==null?1.75:-1.6)*s,0,1);let M=t.th-De.th;M=Math.atan2(Math.sin(M),Math.cos(M)),De.th=De.m>0?De.th+M*(1-Math.exp(-s*3.4)):t.th;let y=De.m>.24;if(Ea.zMna(y),fi.zOczu(!y),Ea.klatka(s,t),De.m>0){let w=De.m*De.m*(3-2*De.m),_=Math.cos(De.th),S=Math.sin(De.th),T=Ie.aspect<1?4.8:3.5;Xn.set(a.position.x-_*T,0,a.position.z-S*T),Xn.y=Math.max(a.position.y+2.2-t.spadek*2.2,Le.wys(Xn.x,Xn.z)+.75),jh.set(a.position.x+jn.x*1.5,a.position.y+.92,a.position.z+jn.z*1.5),Yh.lookAt(Xn,jh,Xg),Jo.setFromRotationMatrix(Yh),jg.setFromAxisAngle(SS,-t.fi*.24),Jo.multiply(jg),Xn.x+=(Math.random()-.5)*t.trzesie*.02,Ie.position.lerp(Xn,w),Ie.position.y+=Math.sin(w*Math.PI)*.55,Ie.quaternion.slerp(Jo,w)}if(Ae){let w=re==="start"||re==="meta"?1:0;if(ms.m=Jh&&!w?0:vn(ms.m+(w?re==="start"?9:.55:-.5)*s,0,1),ms.m>0){let _=ms.m*ms.m*(3-2*ms.m),S=Ie.aspect<1,T=re==="meta",A=t.th+(T?2.5:3.75)+Math.sin(xs*.11)*(Jh?0:.3),C=T?7.5:S?12:8.2;ms.m>.2&&(Ea.zMna(!0),fi.zOczu(!1)),Xn.set(t.x+Math.cos(A)*C,0,t.z+Math.sin(A)*C),Xn.y=Math.max(t.y+(T?2.6:2.3)+Math.sin(xs*.17)*.3,Le.wys(Xn.x,Xn.z)+.9);let N=T?0:4.5,E=T||S||ai?0:3.2;jh.set(t.x+jn.x*N+n*E,t.y+(S?-1.1:.7),t.z+jn.z*N+i*E),Yh.lookAt(Xn,jh,Xg),Jo.setFromRotationMatrix(Yh),Ie.position.lerp(Xn,_),Ie.quaternion.slerp(Jo,_)}}let v=Ie.aspect<1,b=Math.max((v?82:63)+vn(t.v-6,0,21)*(v?.9:1.25),Xi()?v?88:74:0);Math.abs(b-Ie.fov)>.05&&(Ie.fov+=(b-Ie.fov)*u,Ie.updateProjectionMatrix())}var Kg=0,ri=Object.fromEntries(["v","czas","dys","agr","alt","pz","tz","fi","fiv","kr","ryw"].map(s=>[s,we("#h-"+s)]));function bS(s){for(let[n,i,r]of[[ri.pz,lt.przod,lt.granP],[ri.tz,lt.tyl,lt.granT]]){let a=n.parentNode.parentNode,l=i<.12||lt.v<2?0:i>r?2:i>r*.8?1:0;if(n.style.transform=`scaleY(${i})`,n.nextElementSibling.style.bottom=vn(r,0,1)*100+"%",a.st!==l){a.st=l,a.classList.toggle("uwaga",l===1),a.classList.toggle("zle",l===2);let o=a.lastElementChild;o.textContent=l===2?"pu\u015B\u0107!":o.dataset.n}}if(ri.fi.style.transform=`rotate(${lt.fi*57.3}deg)`,ri.kr.style.left=vn((lt.s-qf())/(me.meta-qf())*100,0,100)+"%",s-Kg<.09)return;Kg=s;{let n=Math.round(lt.v*3.6);ri.v.textContent=n,ri.v.className=n>=75?"ogien":n>=60?"szybko":""}if(An){let n=Math.round(An.s-lt.s),i=ri.ryw;i.textContent=n>0?An.atak?`Rywal ucieka, ${n} m`:An.slaby&&n<40?`Rywal s\u0142abnie, ${n} m`:`Rywal ${n} m przed Tob\u0105`:`Prowadzisz o ${-n} m`,i.className=n>0?"gorzej":"lepiej"}ri.czas.textContent=qi(Qe);{let n=Ri.length?$e.roznica(lt.s,Qe):null,i=we("#h-roz");i.textContent=n===null?"":ba(n),i.className=Yf(n)}ri.dys.textContent=(Math.max(0,me.meta-lt.s)/1e3).toFixed(1).replace(".",",")+" km do mety";let t=me.agrafki.filter(n=>n<lt.s+4).length,e=me.agrafki[t];ri.agr.textContent=Xi()?`Do szczytu ${Math.max(0,Math.round((Le.j.szczyt-lt.s)/10)*10)} m`:e&&e<me.meta?`Agrafka ${ze.numer(t-tx)} za ${Math.max(0,Math.round((e-lt.s)/10)*10)} m`:ze.koniec,ri.agr.classList.toggle("blisko",!Xi()&&!!e&&e-lt.s<25+lt.v*lt.v/5.2&&e<me.meta),ri.alt.textContent=Math.round(lt.y/Le.S)+" m n.p.m.",ri.fiv.textContent=Math.abs(Math.round(lt.fi*57.3))+"\xB0"}var tx=0,qf=()=>Le.j.start||0;function ES(){let t=qf(),e=me.meta-t,n=[],i=1e9,r=-1e9;for(let a=0;a<=160;a++){let l=me.wez(t+a/160*e,{}).y;n.push(l),i=Math.min(i,l),r=Math.max(r,l)}we("#profil path").setAttribute("d","M0,40 "+n.map((a,l)=>`L${(l/160*300).toFixed(1)},${(38-(a-i)/(r-i)*34).toFixed(1)}`).join(" ")+" L300,40Z"),we("#profil g").innerHTML=me.agrafki.filter(a=>a>t&&a<me.meta).map(a=>`<line x1="${(a-t)/e*300}" x2="${(a-t)/e*300}" y1="36" y2="40"/>`).join("")}var ba=s=>(s<0?"\u2212":"+")+(Math.abs(s)>=60?qi(Math.abs(s)):Math.abs(s).toFixed(1).replace(".",",")+" s"),Yf=s=>s===null?"":s<=0?"lepiej":"gorzej";function TS(){let s=$e.p.length,t=$e.d.rek?.p?.[s],e=t?Qe-t:null;$e.p.push(Qe),we("#p-nr").textContent="Punkt "+(s+1),we("#p-czas").textContent=qi(Qe);let n=we("#p-roz");n.textContent=e===null?"":ba(e),n.className=Yf(e),Ne("#punkt",!0),Wf=3}function AS(){if(Ae){Ae.klatka(1/240,lt,Qe,!0);let{nowy:o,rek0:c}=$e.koniec(Qe,Aa);nu.meta(Ae.wynik(),Qe,{nowy:o,przed:c?c.c:null}),Ne("#punkt",!1),Ne("#hud",!1),Ne("#dotyk",!1),Ne(Xf,!0);return}let{j:s,nowy:t,rek0:e,poprz:n}=$e.koniec(Qe,Aa);we("#m-czas").textContent=qi(Qe),we("#m-info").textContent=(e?t?`Nowy rekord, o ${ba(Qe-e.c).slice(1)} szybciej.`:`${ba(Qe-e.c).slice(1)} za rekordem ${qi(e.c)}.`:"Pierwszy przejazd zapisany.")+` Upadki: ${Aa}. Najszybciej ${s.v} km/h.`;let i=An?.t===null;An&&$e.zapis&&An.wynik(i),we("#m-ryw").textContent=An?i?`Rywal pokonany, ${Math.max(1,Math.round(lt.s-An.s))} m za Tob\u0105. Nast\u0119pnym razem pojedzie mocniej.`:`Rywal by\u0142 szybszy o ${ba(Qe-An.t).slice(1)}. Rewan\u017C?`:"";let r=(o,c)=>{let h=c?o-c:null;return`<td class="${Yf(h)}">${h===null?"":ba(h)}</td>`},a=[...s.p.map((o,c)=>[`Punkt ${c+1}`,o,e?.p?.[c],n?.p?.[c]]),["Meta",Qe,e?.c,n?.c]];we("#m-tab").innerHTML=Ri.length&&e?"<tr><th></th><th>czas</th><th>do rekordu</th><th>do poprzedniej</th></tr>"+a.map(([o,c,h,u])=>`<tr><td>${o}</td><td>${qi(c)}</td>${r(c,h)}${r(c,u)}</tr>`).join(""):"";let l=$e.d.hist.slice(0,5);we("#m-hist").innerHTML=Ri.length&&l.length>1?"Ostatnie: "+l.map(o=>o.c===$e.d.rek.c?`<b>${qi(o.c)}</b>`:qi(o.c)).join(" \xB7 "):"",Ne("#punkt",!1),Ne("#hud",!1),Ne("#dotyk",!1),Ne("#meta",!0)}function RS(){let s=lt.upadek;s.zgl=!0,Aa++,yn.lup(),we("#gleba b").textContent=s.co,we("#gleba span").textContent=s.rada,Ne("#gleba",!0)}var Ff=0;function CS(s){let t=lt.v,e=Math.floor(lt.s);if(yn.serce(vn((t-13)/9,0,1)*.75,96+vn((t-10)/14,0,1)*78),Ff+=t*s,Ff<4||(Ff-=4,t<9))return;let n=vn((t-9)/13,0,1);for(let i of[-1,1])gs.brzeg[i][e]===2?yn.swist(i,.1+n*.34*(Math.sign(lt.off)===i?1:.55),1500):gs.brzeg[i][e]?yn.swist(i,(.08+n*.34)*(Math.sign(lt.off)===i?1:.5),gs.brzeg[i][e]===1?1150:520):Ta&&Math.random()<.42&&yn.swist(i,(.07+n*.3)*(.5+Math.random()*.5),700+Math.random()*500)}var _r={n:0,t:0,gong:!1},Of=null,xr=0;function zS(s){let t=re==="jazda"&&!lt.upadek?vn((lt.moc-230)/260,0,1)*.45+(1-lt.nogi)*.55:0;xr+=(t-xr)*Math.min(1,s*.7),yn.poziom("oddech",xr*xr*1.1*vn(1.25-lt.v/22,.15,1),.85+xr*.4),Xi()&&yn.serce(Math.max(xr*.5,(lt.glebia||0)*.9),110+xr*70);let e=re==="jazda"&&!lt.upadek,n=e?vn((lt.moc-180)/420,0,1):0;yn.poziom("lancuch",n*.35*vn(1.3-lt.v/14,0,1),.8+lt.v*.035),yn.poziom("smiglo",re==="pauza"?0:Xi()?2.2:.8);let i=Math.floor(lt.v/1.7+(be.pedal>.75?.5:0));e&&lt.moc>60&&i!==_r.n&&xs-_r.t>1.1&&(_r.n=i,_r.t=xs,yn.graj("bieg",.5,.94+Math.random()*.12)),e&&!_r.gong&&lt.s>me.meta-1e3&&(_r.gong=!0,yn.graj("gong",.7)),Of&&yn.tlum(Of.halasL||0,Of.halasP||0)}function IS(s){lt.v=Math.max(0,lt.v-(lt.v>9?5:2.6)*s),lt.s=Math.min(me.n-40,lt.s+lt.v*s),lt.off+=(1.2-lt.off)*s;let t=me.punkt(lt.s,lt.off,lt.p);lt.x=t.px,lt.y=t.py,lt.z=t.pz,lt.th=t.th,lt.spadek=t.spadek,lt.fi*=1-Math.min(1,s*4),lt.przod=lt.tyl=lt.moc=0}var _n={n:0,t:0,fps:0},$g=performance.now(),Bf=0,xs=0;function PS(){if(!Ae||re!=="jazda"||Jh||lt.upadek)return 1;let s=me.meta-lt.s;return s>16||s<0?1:Ae.jada.some(t=>!t.gracz&&!t.pomocnik&&t.t===null&&Math.abs(t.s-lt.s)<7)?.42:1}function ex(s){requestAnimationFrame(ex);let t=(s-$g)/1e3,e=Math.min(.05,t)*PS();if($g=s,xs+=e,!!lt){if(re==="jazda"){if(lt.upadek){if(lt.upadek.t+=e,Qe+=e,lt.upadek.t>1.5){let n=Math.max(4,lt.s),i=lt.nogi;lt.reset(n,.8),Ae&&(lt.nogi=i),De.a=null,De.m=0,lt.v=Xi()?4:Math.max(5,Math.min(11,Gi(me,n)*.7)),lt.duch=2,sl.wznow(n),Sn.roll=0,Sn.yaw=0,Ne("#gleba",!1)}}else{for(Tn.has("bot")?wS():vS(e),Bf+=e;Bf>=1/120;)lt.krok(1/120,be),Bf-=1/120;Qe+=e,$e.probka(lt.s,Qe,lt.off,lt.przod+lt.tyl>.15,lt.v),$e.p.length<Ri.length&&lt.s>=Ri[$e.p.length]&&TS(),lt.s>=me.meta&&(re="meta",AS())}bS(xs),Wf>0&&(Wf-=e)<=0&&Ne("#punkt",!1)}else re==="start"?lt.v=0:re==="meta"&&Ae&&IS(e);if(Qg(re==="pauza"?0:e),fi.dlonie.zegnij(lt.przod,lt.tyl),sl.klatka(re==="pauza"?0:e,lt,Ie,jn,re==="jazda"),An?.klatka(re==="pauza"?0:e,lt,Qe,re==="jazda"||re==="meta"),Ae){let n=re==="pauza"?0:e;Ae.klatka(n,lt,Qe,re==="jazda"||re==="meta"),Hf.klatka(n,Ae.peloton.s,Ae.peloton.v||0,Ie);for(let i of Ae.wsz)i.k?.g.visible&&Xn.copy(i.k.g.position).setY(i.k.g.position.y+1).distanceToSquared(Ie.position)<(De.m>.3||ms.m>.3?6.5:.9)&&(i.k.g.visible=!1);re==="jazda"&&(nu.klatka(n,Ae,lt,me),Zg()),zS(n)}Gf.klatka(e,lt,re==="jazda"&&!lt.upadek),lt.upadek&&!lt.upadek.zgl&&RS(),fi.lic.rysuj(xs,lt,Le.S),gs.klatka(Ie,jn,xs),Ta&&(Ta.klatka(Ie,xs),yn.poziom("ptaki",re==="jazda"?.5:.25)),yn.klatka(lt,re==="jazda"&&!lt.upadek),re==="jazda"&&!lt.upadek&&CS(e),Qh?Qh.rysuj(Kn,nn,Ie,lt,re==="jazda",De.m):Kn.render(nn,Ie),_n.n++,_n.t+=t,_n.t>1&&(_n.fps=_n.n/_n.t,_n.n=_n.t=0,!Tn.has("dpr")&&document.hasFocus()&&(_n.proba?(_n.fps<_n.proba.fps*1.07&&(yr=_n.proba.dpr,_n.stop=!0,il()),_n.proba=null):_n.fps<48&&yr>Wg&&!_n.stop&&(_n.proba={fps:_n.fps,dpr:yr},yr=Math.max(Wg,yr*.88),il())))}}(async()=>{try{Tn.has("dpr")&&(yr=+Tn.get("dpr"),il()),await Promise.all([document.fonts.load('600 20px "Barlow Condensed"'),document.fonts.load('700 20px "Barlow Condensed"')]).catch(()=>{});let[s,t,e]=await Promise.all([yh.wczytaj(ze.dat+new URL(import.meta.url).search).then(a=>(Zo(),a)),$0(Kn,Zo,ai,ze),Vg(Zo,ze.modele)]);Le=s,me=Le.droga,Le.j.start&&!Tn.has("s")&&(Vf=Le.j.start),typeof ze.punkty=="number"&&(Ri=Array.from({length:ze.punkty},(a,l)=>Math.round((Le.j.start||0)+(me.meta-(Le.j.start||0))*(l+1)/(ze.punkty+1)))),nn.environment=t.env,nn.environmentIntensity=.55;let n=Math.atan2(Le.sun.z,Le.sun.x)/(2*Math.PI)+.5,i=.5952-n;if(nn.environmentRotation.y=i*Math.PI*2,gs=K0(Le,t,nn,{tr:ze,post:!!Qh,obrot:i,cien:ai?1024:2048}),ze.las?(Ta=new qh(Le,nn,t,Kn,ai),Df(Le,nn)):Le.j.bud&&Df(Le,nn,!0),Qo=me.agrafki.filter(a=>a<me.meta),ze.las)for(let a=80;a<me.meta-60;a+=5){let l=0;for(let o=-28;o<=28;o++)l+=me.wez(a+o,tl).k;Math.abs(l)>.56&&Qo.every(o=>Math.abs(o-a)>110)&&Qo.push(a)}Zo(),fi=sg(nn);let r=await hg(!!ze.wyscig);if(Ea=Xo(fi.g),Ea.zMna(!1),Zo(),ze.rywal&&!Tn.has("sam")&&(An=new Ch(me,nn,ze.id)),ze.wyscig){tx=me.agrafki.filter(a=>a<Le.j.szczyt).length,Ae=new Ih(me,nn,{id:ze.id,szczyt:Le.j.szczyt,typ:Zh,zrob:(a,l)=>Xo(a,l,{lekki:!0})});{let a=Ae.radio.bind(Ae);Ae.radio=()=>{let l=a();return l&&yn.mow(l.klucz),l}}Hf=new Dh(me,nn,{telefon:ai}),nu=new Ph({rewanz:rl,zmien:_S}),kg(Le,nn,{start:Le.j.start,szczyt:Le.j.szczyt,meta:me.meta,logo:r.plecy}),Sg(we("#kolarze"),qn,Zh.id,a=>{Zh=qn[a];try{localStorage.setItem("zjazd.kolarz",a)}catch{}re==="start"&&iu()})}Gf=new Oh(me,nn),lt=new Ho(me),lt.scena=(a,l)=>{let o=gs.brzeg[l][Math.floor(a)];return o===1?"Prosto w murek":o===2?"Prosto w barier\u0119":o===3?"Prosto w mur":"Prosto w ska\u0142y"},iu(),sl=new Xh(Le,nn,e,t,yn,ai,gs.brzeg,ze),ES(),$e=new Hh(ze.pam||ze.id,me.meta,!Tn.has("s")&&(!Tn.has("bot")||Tn.has("zapis"))),nl=new Gh(me,nn),(Ri.length||Ae)&&Og(me,nn,Ri,r.plecy,Le.j.start),Ri.length&&nl.ustaw($e.d.ost),$e.d.rek&&(we("#rek").textContent="Tw\xF3j rekord: "+qi($e.d.rek.c)+($e.d.hist[0]?" \xB7 ostatnio "+qi($e.d.hist[0].c):"")),window.__gra={RT:pn,HALF:tn,Rower:Ho,vBezp:Gi,prz:sl,kolarz:Ea,rw:fi,rywal:An,wys:Ae,pel:Hf,ekr:nu,KOLARZE:qn,strz:Gf,bike:lt,dr:me,T:Le,kam:Ie,scena:nn,R:Kn,pom:_n,swiat:gs,las:Ta,kamery:Qo,pam:$e,slad:nl,odNowa:rl,we:be,get punkty(){return Ri},get start0(){return Vf},get stan(){return re},get czas(){return Qe},set czas(a){Qe=a},get upadki(){return Aa},tyl:De,ustaw(a,l=0){De.a=null,De.m=0,lt.reset(a),An&&(An.nowa(a),An.v=l),Ae&&Ae.nowy(a,lt),lt.v=l,Sn.yaw=0}},Qg(1),gs.klatka(Ie,jn,0),Ta?.klatka(Ie,0),await Kn.compileAsync(nn,Ie),Kn.render(nn,Ie),re="start",document.body.classList.add("gotowe"),Tn.has("bot")&&(re="jazda",Ne("#start",!1),Ne("#hud",!0),ai&&Ne("#dotyk",!0)),window.__gotowe=!0}catch(s){console.error(s),we("#ladunek").textContent="Nie uda\u0142o si\u0119 wczyta\u0107 gry: "+s.message,window.__blad=String(s.stack||s)}})();requestAnimationFrame(ex);
