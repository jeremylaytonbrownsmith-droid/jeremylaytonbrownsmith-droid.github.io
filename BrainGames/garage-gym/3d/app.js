var Wg=Object.defineProperty;var Qg=(i,e)=>{for(var t in e)Wg(i,t,{get:e[t],enumerable:!0})};var Xg=0,kd=1,Yg=2;var rm=1,Wu=2,ls=3,Gi=0,gn=1,Lt=2,ks=0,to=1,mi=2,Od=3,Il=4,qg=5,xr=100,$g=101,Kg=102,Zg=103,Jg=104,jg=200,e0=201,t0=202,n0=203,Sh=204,Eh=205,i0=206,s0=207,r0=208,o0=209,a0=210,l0=211,c0=212,h0=213,u0=214,Th=0,Ch=1,Rh=2,ro=3,Ph=4,Ih=5,Lh=6,Dh=7,om=0,f0=1,d0=2,Os=0,p0=1,m0=2,g0=3,Qu=4,A0=5,v0=6,x0=7,Hd="attached",y0="detached",am=300,oo=301,ao=302,ha=303,Bh=304,ac=306,Hn=1e3,hs=1001,ua=1002,Fn=1003,Xu=1004;var jr=1005;var Nn=1006,sa=1007;var pi=1008;var ds=1009,lm=1010,cm=1011,fa=1012,Yu=1013,_r=1014,ni=1015,ya=1016,qu=1017,$u=1018,lo=1020,hm=35902,um=1021,fm=1022,Un=1023,dm=1024,pm=1025,no=1026,co=1027,Ku=1028,Zu=1029,mm=1030,Ju=1031;var ju=1033,El=33776,Tl=33777,Cl=33778,Rl=33779,Nh=35840,Uh=35841,Fh=35842,kh=35843,Oh=36196,Hh=37492,zh=37496,Gh=37808,Vh=37809,Wh=37810,Qh=37811,Xh=37812,Yh=37813,qh=37814,$h=37815,Kh=37816,Zh=37817,Jh=37818,jh=37819,eu=37820,tu=37821,Pl=36492,nu=36494,iu=36495,gm=36283,su=36284,ru=36285,ou=36286;var ho=2300,uo=2301,Vc=2302,zd=2400,Gd=2401,Vd=2402,_0=2500;var Am=0,lc=1,_a=2,M0=3200,b0=3201;var vm=0,w0=1,bn="",rn="srgb",Sn="srgb-linear",cc="linear",Ot="srgb";var Br=7680;var Wd=519,S0=512,E0=513,T0=514,xm=515,C0=516,R0=517,P0=518,I0=519,au=35044;var Qd="300 es",us=2e3,Ll=2001,Hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,ra=Math.PI/180,fo=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function pn(i,e,t){return Math.max(e,Math.min(t,i))}function ef(i,e){return(i%e+e)%e}function L0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function D0(i,e,t){return i!==e?(t-i)/(e-i):0}function oa(i,e,t){return(1-t)*i+t*e}function B0(i,e,t,n){return oa(i,e,1-Math.exp(-t*n))}function N0(i,e=1){return e-Math.abs(ef(i,e*2)-e)}function U0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function F0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function k0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function O0(i,e){return i+Math.random()*(e-i)}function H0(i){return i*(.5-Math.random())}function z0(i){i!==void 0&&(Xd=i);let e=Xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function G0(i){return i*ra}function V0(i){return i*fo}function W0(i){return(i&i-1)===0&&i!==0}function Q0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function X0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Y0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Li(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ym={DEG2RAD:ra,RAD2DEG:fo,generateUUID:Di,clamp:pn,euclideanModulo:ef,mapLinear:L0,inverseLerp:D0,lerp:oa,damp:B0,pingpong:N0,smoothstep:U0,smootherstep:F0,randInt:k0,randFloat:O0,randFloatSpread:H0,seededRandom:z0,degToRad:G0,radToDeg:V0,isPowerOfTwo:W0,ceilPowerOfTwo:Q0,floorPowerOfTwo:X0,setQuaternionFromProperEuler:Y0,normalize:Bt,denormalize:Li},Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],A=s[0],m=s[3],p=s[6],x=s[1],M=s[4],v=s[7],T=s[2],b=s[5],C=s[8];return r[0]=o*A+a*x+l*T,r[3]=o*m+a*M+l*b,r[6]=o*p+a*v+l*C,r[1]=c*A+h*x+u*T,r[4]=c*m+h*M+u*b,r[7]=c*p+h*v+u*C,r[2]=f*A+d*x+g*T,r[5]=f*m+d*M+g*b,r[8]=f*p+d*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=u*A,e[1]=(s*c-h*n)*A,e[2]=(a*n-s*o)*A,e[3]=f*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-a*t)*A,e[6]=d*A,e[7]=(n*l-c*t)*A,e[8]=(o*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new tt;function _m(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function q0(){let i=da("canvas");return i.style.display="block",i}var Yd={};function na(i){i in Yd||(Yd[i]=!0,console.warn(i))}function $0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function K0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Z0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vt={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ot&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ot&&(i.r=io(i.r),i.g=io(i.g),i.b=io(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bn?cc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function io(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qd=[.64,.33,.3,.6,.15,.06],$d=[.2126,.7152,.0722],Kd=[.3127,.329],Zd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);vt.define({[Sn]:{primaries:qd,whitePoint:Kd,transfer:cc,toXYZ:Zd,fromXYZ:Jd,luminanceCoefficients:$d,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:qd,whitePoint:Kd,transfer:Ot,toXYZ:Zd,fromXYZ:Jd,luminanceCoefficients:$d,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var Nr,lu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nr===void 0&&(Nr=da("canvas")),Nr.width=e.width,Nr.height=e.height;let n=Nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},J0=0,Dl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qc(s[o].image)):r.push(Qc(s[o]))}else r=Qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var j0=0,wn=class i extends Hs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hs,s=hs,r=Nn,o=pi,a=Un,l=ds,c=i.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Di(),this.name="",this.source=new Dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==am)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=am;wn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],A=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-A)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+A)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,T=(p+1)/2,b=(h+f)/4,C=(u+A)/4,L=(g+m)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=C/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=L/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-A)*(u-A)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-A)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cu=class extends Hs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Dl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ps=class extends cu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bl=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hu=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],A=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=A;return}if(u!==A||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*A,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),b=Math.atan2(T,p*x);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}let v=a*x;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+A*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new P,jd=new Ze,gi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qo),Ka.subVectors(this.max,Qo),Ur.subVectors(e.a,Qo),Fr.subVectors(e.b,Qo),kr.subVectors(e.c,Qo),Ps.subVectors(Fr,Ur),Is.subVectors(kr,Fr),fr.subVectors(Ur,kr);let t=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-fr.z,fr.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,fr.z,0,-fr.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-fr.y,fr.x,0];return!Yc(t,Ur,Fr,kr,Ka)||(t=[1,0,0,0,1,0,0,0,1],!Yc(t,Ur,Fr,kr,Ka))?!1:(Za.crossVectors(Ps,Is),t=[Za.x,Za.y,Za.z],Yc(t,Ur,Fr,kr,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ns=[new P,new P,new P,new P,new P,new P,new P,new P],Ri=new P,$a=new gi,Ur=new P,Fr=new P,kr=new P,Ps=new P,Is=new P,fr=new P,Qo=new P,Ka=new P,Za=new P,dr=new P;function Yc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){dr.fromArray(i,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),h=n.dot(dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var eA=new gi,Xo=new P,qc=new P,ii=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):eA.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(qc)),this.expandByPoint(Xo.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},is=new P,$c=new P,Ja=new P,Ls=new P,Kc=new P,ja=new P,Zc=new P,po=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$c.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),Ls.copy(this.origin).sub($c);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ja),a=Ls.dot(this.direction),l=-Ls.dot(Ja),c=Ls.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let A=1/h;u*=A,f*=A,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($c).addScaledVector(Ja,f),d}intersectSphere(e,t){is.subVectors(e.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){Kc.subVectors(t,e),ja.subVectors(n,e),Zc.crossVectors(Kc,ja);let o=this.direction.dot(Zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ls.subVectors(this.origin,e);let l=a*this.direction.dot(ja.crossVectors(Ls,ja));if(l<0)return null;let c=a*this.direction.dot(Kc.cross(Ls));if(c<0||l+c>o)return null;let h=-a*Ls.dot(Zc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,A,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,A,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,A,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=A,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,A=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-A*c,t[9]=-a*l,t[2]=A-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,A=c*u;t[0]=f+A*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=A+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,A=c*u;t[0]=f-A*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=A-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,A=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+A,t[1]=l*u,t[5]=A*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,A=a*c;t[0]=l*h,t[4]=A-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-A*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,A=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+A,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=A*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tA,e,nA)}lookAt(e,t,n){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ds.crossVectors(n,ei),Ds.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ds.crossVectors(n,ei)),Ds.normalize(),el.crossVectors(ei,Ds),s[0]=Ds.x,s[4]=el.x,s[8]=ei.x,s[1]=Ds.y,s[5]=el.y,s[9]=ei.y,s[2]=Ds.z,s[6]=el.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],A=n[6],m=n[10],p=n[14],x=n[3],M=n[7],v=n[11],T=n[15],b=s[0],C=s[4],L=s[8],_=s[12],y=s[1],I=s[5],B=s[9],N=s[13],F=s[2],q=s[6],G=s[10],k=s[14],U=s[3],te=s[7],re=s[11],fe=s[15];return r[0]=o*b+a*y+l*F+c*U,r[4]=o*C+a*I+l*q+c*te,r[8]=o*L+a*B+l*G+c*re,r[12]=o*_+a*N+l*k+c*fe,r[1]=h*b+u*y+f*F+d*U,r[5]=h*C+u*I+f*q+d*te,r[9]=h*L+u*B+f*G+d*re,r[13]=h*_+u*N+f*k+d*fe,r[2]=g*b+A*y+m*F+p*U,r[6]=g*C+A*I+m*q+p*te,r[10]=g*L+A*B+m*G+p*re,r[14]=g*_+A*N+m*k+p*fe,r[3]=x*b+M*y+v*F+T*U,r[7]=x*C+M*I+v*q+T*te,r[11]=x*L+M*B+v*G+T*re,r[15]=x*_+M*N+v*k+T*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],A=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+A*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],A=e[13],m=e[14],p=e[15],x=u*m*c-A*f*c+A*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*A*c-g*u*c+g*a*d-o*A*d-h*a*p+o*u*p,T=g*u*l-h*A*l-g*a*f+o*A*f+h*a*m-o*u*m,b=t*x+n*M+s*v+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=x*C,e[1]=(A*f*r-u*m*r-A*s*d+n*m*d+u*s*p-n*f*p)*C,e[2]=(a*m*r-A*l*r+A*s*c-n*m*c-a*s*p+n*l*p)*C,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*C,e[4]=M*C,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*C,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*C,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*C,e[8]=v*C,e[9]=(g*u*r-h*A*r-g*n*d+t*A*d+h*n*p-t*u*p)*C,e[10]=(o*A*r-g*a*r+g*n*c-t*A*c-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*C,e[12]=T*C,e[13]=(h*A*s-g*u*s+g*n*f-t*A*f-h*n*m+t*u*m)*C,e[14]=(g*a*s-o*A*s-g*n*l+t*A*l+o*n*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,A=o*h,m=o*u,p=a*u,x=l*c,M=l*h,v=l*u,T=n.x,b=n.y,C=n.z;return s[0]=(1-(A+p))*T,s[1]=(d+v)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+p))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(g+M)*C,s[9]=(m-x)*C,s[10]=(1-(f+A))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Or.set(s[0],s[1],s[2]).length(),o=Or.set(s[4],s[5],s[6]).length(),a=Or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pi.copy(this);let c=1/r,h=1/o,u=1/a;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,t.setFromRotationMatrix(Pi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=us){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===us)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ll)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=us){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,A;if(a===us)g=(o+r)*u,A=-2*u;else if(a===Ll)g=r*u,A=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=A,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Or=new P,Pi=new $e,tA=new P(0,0,0),nA=new P(1,1,1),Ds=new P,el=new P,ei=new P,ep=new $e,tp=new Ze,Ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ep,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tp.setFromEuler(this),this.setFromQuaternion(tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var Nl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},iA=0,np=new P,Hr=new Ze,ss=new $e,tl=new P,Yo=new P,sA=new P,rA=new Ze,ip=new P(1,0,0),sp=new P(0,1,0),rp=new P(0,0,1),op={type:"added"},oA={type:"removed"},zr={type:"childadded",child:null},Jc={type:"childremoved",child:null},Qt=class i extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iA++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Ai,n=new Ze,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new tt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(ip,e)}rotateY(e){return this.rotateOnAxis(sp,e)}rotateZ(e){return this.rotateOnAxis(rp,e)}translateOnAxis(e,t){return np.copy(e).applyQuaternion(this.quaternion),this.position.add(np.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ip,e)}translateY(e){return this.translateOnAxis(sp,e)}translateZ(e){return this.translateOnAxis(rp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tl.copy(e):tl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Yo,tl,this.up):ss.lookAt(tl,Yo,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(ss),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(op),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oA),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(op),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,sA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,rA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new P(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new P,rs=new P,jc=new P,os=new P,Gr=new P,Vr=new P,ap=new P,eh=new P,th=new P,nh=new P,ih=new Mt,sh=new Mt,rh=new Mt,Us=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ii.subVectors(s,t),rs.subVectors(n,t),jc.subVectors(e,t);let o=Ii.dot(Ii),a=Ii.dot(rs),l=Ii.dot(jc),c=rs.dot(rs),h=rs.dot(jc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(o,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,n),rh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ih,r.x),o.addScaledVector(sh,r.y),o.addScaledVector(rh,r.z),o}static isFrontFacing(e,t,n,s){return Ii.subVectors(n,t),rs.subVectors(e,t),Ii.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ii.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Gr.subVectors(s,n),Vr.subVectors(r,n),eh.subVectors(e,n);let l=Gr.dot(eh),c=Vr.dot(eh);if(l<=0&&c<=0)return t.copy(n);th.subVectors(e,s);let h=Gr.dot(th),u=Vr.dot(th);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Gr,o);nh.subVectors(e,r);let d=Gr.dot(nh),g=Vr.dot(nh);if(g>=0&&d<=g)return t.copy(r);let A=d*c-l*g;if(A<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Vr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ap.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(ap,a);let p=1/(m+A+f);return o=A*p,a=f*p,t.copy(n).addScaledVector(Gr,o).addScaledVector(Vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},nl={h:0,s:0,l:0};function oh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=ef(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=oh(o,r,e+1/3),this.g=oh(o,r,e),this.b=oh(o,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Mm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return vt.fromWorkingColorSpace(Bn.copy(this),e),Math.round(pn(Bn.r*255,0,255))*65536+Math.round(pn(Bn.g*255,0,255))*256+Math.round(pn(Bn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(Bn.copy(this),t);let n=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=rn){vt.fromWorkingColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,s=Bn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+t,Bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bs),e.getHSL(nl);let n=oa(Bs.h,nl.h,t),s=oa(Bs.s,nl.s,t),r=oa(Bs.l,nl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new ge;ge.NAMES=Mm;var aA=0,Yn=class extends Hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aA++}),this.uuid=Di(),this.name="",this.blending=to,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=Eh,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sh&&(n.blendSrc=this.blendSrc),this.blendDst!==Eh&&(n.blendDst=this.blendDst),this.blendEquation!==xr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xt=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=om,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var un=new P,il=new Se,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)il.fromBufferAttribute(this,t),il.applyMatrix3(e),this.setXY(t,il.x,il.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==au&&(e.usage=this.usage),e}};var Ul=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fl=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},lA=0,di=new $e,ah=new Qt,Wr=new P,ti=new gi,qo=new gi,Mn=new P,Yt=class i extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lA++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_m(e)?Fl:Ul)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ti.min,qo.min),ti.expandByPoint(Mn),Mn.addVectors(ti.max,qo.max),ti.expandByPoint(Mn)):(ti.expandByPoint(qo.min),ti.expandByPoint(qo.max))}ti.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(e,c),Mn.add(Wr)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new P,l[L]=new P;let c=new P,h=new P,u=new P,f=new Se,d=new Se,g=new Se,A=new P,m=new P;function p(L,_,y){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(A.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[L].add(A),a[_].add(A),a[y].add(A),l[L].add(m),l[_].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,_=x.length;L<_;++L){let y=x[L],I=y.start,B=y.count;for(let N=I,F=I+B;N<F;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new P,v=new P,T=new P,b=new P;function C(L){T.fromBufferAttribute(s,L),b.copy(T);let _=a[L];M.copy(_),M.sub(T.multiplyScalar(T.dot(_))).normalize(),v.crossVectors(b,_);let I=v.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,I)}for(let L=0,_=x.length;L<_;++L){let y=x[L],I=y.start,B=y.count;for(let N=I,F=I+B;N<F;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),A=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let A=0,m=l.length;A<m;A++){a.isInterleavedBufferAttribute?d=l[A]*a.data.stride+a.offset:d=l[A]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lp=new $e,pr=new po,sl=new ii,cp=new P,rl=new P,ol=new P,al=new P,lh=new P,ll=new P,hp=new P,cl=new P,ke=class extends Qt{constructor(e=new Yt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ll.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(lh.fromBufferAttribute(u,e),o?ll.addScaledVector(lh,h):ll.addScaledVector(lh.sub(t),h))}t.add(ll)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(sl.containsPoint(pr.origin)===!1&&(pr.intersectSphere(sl,cp)===null||pr.origin.distanceToSquared(cp)>(e.far-e.near)**2))&&(lp.copy(r).invert(),pr.copy(e.ray).applyMatrix4(lp),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=M;v<T;v+=3){let b=a.getX(v),C=a.getX(v+1),L=a.getX(v+2);s=hl(this,p,e,n,c,h,u,b,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let m=g,p=A;m<p;m+=3){let x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=hl(this,o,e,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=M;v<T;v+=3){let b=v,C=v+1,L=v+2;s=hl(this,p,e,n,c,h,u,b,C,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let m=g,p=A;m<p;m+=3){let x=m,M=m+1,v=m+2;s=hl(this,o,e,n,c,h,u,x,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function cA(i,e,t,n,s,r,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Gi,a),l===null)return null;cl.copy(a),cl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(cl);return c<t.near||c>t.far?null:{distance:c,point:cl.clone(),object:i}}function hl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,rl),i.getVertexPosition(l,ol),i.getVertexPosition(c,al);let h=cA(i,e,t,n,rl,ol,al,hp);if(h){let u=new P;Us.getBarycoord(hp,rl,ol,al,u),s&&(h.uv=Us.getInterpolatedAttribute(s,a,l,c,u,new Se)),r&&(h.uv1=Us.getInterpolatedAttribute(r,a,l,c,u,new Se)),o&&(h.normal=Us.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Us.getNormal(rl,ol,al,f.normal),h.face=f,h.barycoord=u}return h}var si=class i extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(A,m,p,x,M,v,T,b,C,L,_){let y=v/C,I=T/L,B=v/2,N=T/2,F=b/2,q=C+1,G=L+1,k=0,U=0,te=new P;for(let re=0;re<G;re++){let fe=re*I-N;for(let ze=0;ze<q;ze++){let ne=ze*y-B;te[A]=ne*x,te[m]=fe*M,te[p]=F,c.push(te.x,te.y,te.z),te[A]=0,te[m]=0,te[p]=b>0?1:-1,h.push(te.x,te.y,te.z),u.push(ze/C),u.push(1-re/L),k+=1}}for(let re=0;re<L;re++)for(let fe=0;fe<C;fe++){let ze=f+fe+q*re,ne=f+fe+q*(re+1),Y=f+(fe+1)+q*(re+1),$=f+(fe+1)+q*re;l.push(ze,ne,$),l.push(ne,Y,$),U+=6}a.addGroup(d,U,_),d+=U,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=mo(i[t]);for(let s in n)e[s]=n[s]}return e}function hA(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var uA={clone:mo,merge:On},fA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fA,this.fragmentShader=dA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=hA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},kl=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=us}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ns=new P,up=new Se,fp=new Se,mn=class extends kl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,up,fp),t.subVectors(fp,up)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qr=-90,Xr=1,uu=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Qr,Xr,e,t);s.layers=this.layers,this.add(s);let r=new mn(Qr,Xr,e,t);r.layers=this.layers,this.add(r);let o=new mn(Qr,Xr,e,t);o.layers=this.layers,this.add(o);let a=new mn(Qr,Xr,e,t);a.layers=this.layers,this.add(a);let l=new mn(Qr,Xr,e,t);l.layers=this.layers,this.add(l);let c=new mn(Qr,Xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===us)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ll)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ol=class extends wn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:oo,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fu=class extends ps{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ol(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:mo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:ks});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=Nn),new uu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ch=new P,pA=new P,mA=new tt,cs=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ch.subVectors(n,t).cross(pA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ch),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mA.getNormalMatrix(e),s=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mr=new ii,ul=new P,pa=class{constructor(e=new cs,t=new cs,n=new cs,s=new cs,r=new cs,o=new cs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=us){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],A=s[10],m=s[11],p=s[12],x=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+x).normalize(),n[3].setComponents(l-o,f-h,m-g,v-x).normalize(),n[4].setComponents(l-a,f-u,m-A,v-M).normalize(),t===us)n[5].setComponents(l+a,f+u,m+A,v+M).normalize();else if(t===Ll)n[5].setComponents(a,u,A,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){return mr.center.set(0,0,0),mr.radius=.7071067811865476,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ul.x=s.normal.x>0?e.max.x:e.min.x,ul.y=s.normal.y>0?e.max.y:e.min.y,ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gA(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],A=u[d];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++f,u[f]=A)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let A=u[d];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var an=class i extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],A=[],m=[];for(let p=0;p<h;p++){let x=p*f-o;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-x,0),A.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let M=x+c*p,v=x+c*(p+1),T=x+1+c*(p+1),b=x+1+c*p;d.push(M,v,b),d.push(v,T,b)}this.setIndex(d),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(A,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},AA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vA=`#ifdef USE_ALPHAHASH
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
#endif`,xA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_A=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,MA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bA=`#ifdef USE_AOMAP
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
#endif`,wA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,SA=`#ifdef USE_BATCHING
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
#endif`,EA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,TA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,RA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,PA=`#ifdef USE_IRIDESCENCE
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
#endif`,IA=`#ifdef USE_BUMPMAP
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
#endif`,LA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,DA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,UA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,FA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,OA=`#if defined( USE_COLOR_ALPHA )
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
#endif`,HA=`#define PI 3.141592653589793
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
} // validated`,zA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,GA=`vec3 transformedNormal = objectNormal;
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
#endif`,VA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,WA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,QA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YA="gl_FragColor = linearToOutputTexel( gl_FragColor );",qA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$A=`#ifdef USE_ENVMAP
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
#endif`,KA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ZA=`#ifdef USE_ENVMAP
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
#endif`,JA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jA=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sv=`#ifdef USE_GRADIENTMAP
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
}`,rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`struct PhysicalMaterial {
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
}`,gv=`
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_v=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Iv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ov=`#ifdef USE_NORMALMAP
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
#endif`,Hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tx=`float getShadowMask() {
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
}`,nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,wx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Lx=`#define LAMBERT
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
}`,Dx=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,Nx=`#define MATCAP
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
}`,Ux=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,zx=`#define STANDARD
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
}`,Gx=`#define TOON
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
}`,Vx=`#define TOON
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
}`,Wx=`uniform float size;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,Yx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:AA,alphahash_pars_fragment:vA,alphamap_fragment:xA,alphamap_pars_fragment:yA,alphatest_fragment:_A,alphatest_pars_fragment:MA,aomap_fragment:bA,aomap_pars_fragment:wA,batching_pars_vertex:SA,batching_vertex:EA,begin_vertex:TA,beginnormal_vertex:CA,bsdfs:RA,iridescence_fragment:PA,bumpmap_pars_fragment:IA,clipping_planes_fragment:LA,clipping_planes_pars_fragment:DA,clipping_planes_pars_vertex:BA,clipping_planes_vertex:NA,color_fragment:UA,color_pars_fragment:FA,color_pars_vertex:kA,color_vertex:OA,common:HA,cube_uv_reflection_fragment:zA,defaultnormal_vertex:GA,displacementmap_pars_vertex:VA,displacementmap_vertex:WA,emissivemap_fragment:QA,emissivemap_pars_fragment:XA,colorspace_fragment:YA,colorspace_pars_fragment:qA,envmap_fragment:$A,envmap_common_pars_fragment:KA,envmap_pars_fragment:ZA,envmap_pars_vertex:JA,envmap_physical_pars_fragment:cv,envmap_vertex:jA,fog_vertex:ev,fog_pars_vertex:tv,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:sv,lightmap_pars_fragment:rv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:lv,lights_toon_fragment:hv,lights_toon_pars_fragment:uv,lights_phong_fragment:fv,lights_phong_pars_fragment:dv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:Av,lights_fragment_end:vv,logdepthbuf_fragment:xv,logdepthbuf_pars_fragment:yv,logdepthbuf_pars_vertex:_v,logdepthbuf_vertex:Mv,map_fragment:bv,map_pars_fragment:wv,map_particle_fragment:Sv,map_particle_pars_fragment:Ev,metalnessmap_fragment:Tv,metalnessmap_pars_fragment:Cv,morphinstance_vertex:Rv,morphcolor_vertex:Pv,morphnormal_vertex:Iv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Dv,normal_fragment_begin:Bv,normal_fragment_maps:Nv,normal_pars_fragment:Uv,normal_pars_vertex:Fv,normal_vertex:kv,normalmap_pars_fragment:Ov,clearcoat_normal_fragment_begin:Hv,clearcoat_normal_fragment_maps:zv,clearcoat_pars_fragment:Gv,iridescence_pars_fragment:Vv,opaque_fragment:Wv,packing:Qv,premultiplied_alpha_fragment:Xv,project_vertex:Yv,dithering_fragment:qv,dithering_pars_fragment:$v,roughnessmap_fragment:Kv,roughnessmap_pars_fragment:Zv,shadowmap_pars_fragment:Jv,shadowmap_pars_vertex:jv,shadowmap_vertex:ex,shadowmask_pars_fragment:tx,skinbase_vertex:nx,skinning_pars_vertex:ix,skinning_vertex:sx,skinnormal_vertex:rx,specularmap_fragment:ox,specularmap_pars_fragment:ax,tonemapping_fragment:lx,tonemapping_pars_fragment:cx,transmission_fragment:hx,transmission_pars_fragment:ux,uv_pars_fragment:fx,uv_pars_vertex:dx,uv_vertex:px,worldpos_vertex:mx,background_vert:gx,background_frag:Ax,backgroundCube_vert:vx,backgroundCube_frag:xx,cube_vert:yx,cube_frag:_x,depth_vert:Mx,depth_frag:bx,distanceRGBA_vert:wx,distanceRGBA_frag:Sx,equirect_vert:Ex,equirect_frag:Tx,linedashed_vert:Cx,linedashed_frag:Rx,meshbasic_vert:Px,meshbasic_frag:Ix,meshlambert_vert:Lx,meshlambert_frag:Dx,meshmatcap_vert:Bx,meshmatcap_frag:Nx,meshnormal_vert:Ux,meshnormal_frag:Fx,meshphong_vert:kx,meshphong_frag:Ox,meshphysical_vert:Hx,meshphysical_frag:zx,meshtoon_vert:Gx,meshtoon_frag:Vx,points_vert:Wx,points_frag:Qx,shadow_vert:Xx,shadow_frag:Yx,sprite_vert:qx,sprite_frag:$x},we={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},zi={basic:{uniforms:On([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:On([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ge(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:On([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:On([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:On([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ge(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:On([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:On([we.points,we.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:On([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:On([we.common,we.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:On([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:On([we.sprite,we.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:On([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:On([we.lights,we.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};zi.physical={uniforms:On([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var fl={r:0,b:0,g:0},gr=new Ai,Kx=new $e;function Zx(i,e,t,n,s,r,o){let a=new ge(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function A(x){let M=!1,v=g(x);v===null?p(a,l):v&&v.isColor&&(p(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===ac)?(h===void 0&&(h=new ke(new si(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:mo(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gr.copy(M.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(gr)),h.material.toneMapped=vt.getTransfer(v.colorSpace)!==Ot,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ke(new an(2,2),new qn({name:"BackgroundMaterial",uniforms:mo(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=vt.getTransfer(v.colorSpace)!==Ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(fl,bm(i)),n.buffers.color.setClear(fl.r,fl.g,fl.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:A,addToRenderList:m}}function Jx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,I,B,N,F){let q=!1,G=u(N,B,I);r!==G&&(r=G,c(r.object)),q=d(y,N,B,F),q&&g(y,N,B,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(y,I,B,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,I,B){let N=B.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let q=F[I.id];q===void 0&&(q={},F[I.id]=q);let G=q[N];return G===void 0&&(G=f(l()),q[N]=G),G}function f(y){let I=[],B=[],N=[];for(let F=0;F<t;F++)I[F]=0,B[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:N,object:y,attributes:{},index:null}}function d(y,I,B,N){let F=r.attributes,q=I.attributes,G=0,k=B.getAttributes();for(let U in k)if(k[U].location>=0){let re=F[U],fe=q[U];if(fe===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(fe=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(fe=y.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function g(y,I,B,N){let F={},q=I.attributes,G=0,k=B.getAttributes();for(let U in k)if(k[U].location>=0){let re=q[U];re===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(re=y.instanceColor));let fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),F[U]=fe,G++}r.attributes=F,r.attributesNum=G,r.index=N}function A(){let y=r.newAttributes;for(let I=0,B=y.length;I<B;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let B=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;B[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),F[y]!==I&&(i.vertexAttribDivisor(y,I),F[y]=I)}function x(){let y=r.newAttributes,I=r.enabledAttributes;for(let B=0,N=I.length;B<N;B++)I[B]!==y[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function M(y,I,B,N,F,q,G){G===!0?i.vertexAttribIPointer(y,I,B,F,q):i.vertexAttribPointer(y,I,B,N,F,q)}function v(y,I,B,N){A();let F=N.attributes,q=B.getAttributes(),G=I.defaultAttributeValues;for(let k in q){let U=q[k];if(U.location>=0){let te=F[k];if(te===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),te!==void 0){let re=te.normalized,fe=te.itemSize,ze=e.get(te);if(ze===void 0)continue;let ne=ze.buffer,Y=ze.type,$=ze.bytesPerElement,ue=Y===i.INT||Y===i.UNSIGNED_INT||te.gpuType===Yu;if(te.isInterleavedBufferAttribute){let se=te.data,_e=se.stride,Te=te.offset;if(se.isInstancedInterleavedBuffer){for(let Qe=0;Qe<U.locationSize;Qe++)p(U.location+Qe,se.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Qe=0;Qe<U.locationSize;Qe++)m(U.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Qe=0;Qe<U.locationSize;Qe++)M(U.location+Qe,fe/U.locationSize,Y,re,_e*$,(Te+fe/U.locationSize*Qe)*$,ue)}else{if(te.isInstancedBufferAttribute){for(let se=0;se<U.locationSize;se++)p(U.location+se,te.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let se=0;se<U.locationSize;se++)m(U.location+se);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let se=0;se<U.locationSize;se++)M(U.location+se,fe/U.locationSize,Y,re,fe*$,fe/U.locationSize*se*$,ue)}}else if(G!==void 0){let re=G[k];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(U.location,re);break;case 3:i.vertexAttrib3fv(U.location,re);break;case 4:i.vertexAttrib4fv(U.location,re);break;default:i.vertexAttrib1fv(U.location,re)}}}}x()}function T(){L();for(let y in n){let I=n[y];for(let B in I){let N=I[B];for(let F in N)h(N[F].object),delete N[F];delete I[B]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let B in I){let N=I[B];for(let F in N)h(N[F].object),delete N[F];delete I[B]}delete n[y.id]}function C(y){for(let I in n){let B=n[I];if(B[y.id]===void 0)continue;let N=B[y.id];for(let F in N)h(N[F].object),delete N[F];delete B[y.id]}}function L(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:A,enableAttribute:m,disableUnusedAttributes:x}}function jx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let A=0;A<u;A++)g+=h[A]*f[A];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ey(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===ya&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ds&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ni&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:b}}function ty(i){let e=this,t=null,n=0,s=!1,r=!1,o=new cs,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,A=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,M=x*4,v=p.clippingState||null;l.value=v,v=h(g,f,M,d);for(let T=0;T!==M;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let A=u!==null?u.length:0,m=null;if(A!==0){if(m=l.value,g!==!0||m===null){let p=d+A*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==A;++M,v+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}function ny(i){let e=new WeakMap;function t(o,a){return a===ha?o.mapping=oo:a===Bh&&(o.mapping=ao),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ha||a===Bh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new fu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var go=class extends kl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eo=4,dp=[.125,.215,.35,.446,.526,.582],yr=20,hh=new go,pp=new ge,uh=null,fh=0,dh=0,ph=!1,vr=(1+Math.sqrt(5))/2,Yr=1/vr,mp=[new P(-vr,Yr,0),new P(vr,Yr,0),new P(-Yr,0,vr),new P(Yr,0,vr),new P(0,vr,-Yr),new P(0,vr,Yr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Ao=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){uh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,fh,dh),this._renderer.xr.enabled=ph,e.scissorTest=!1,dl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===oo||e.mapping===ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:ya,format:Un,colorSpace:Sn,depthBuffer:!1},s=gp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iy(r)),this._blurMaterial=sy(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,hh)}_sceneToCubeUV(e,t,n,s){let a=new mn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(pp),h.toneMapping=Os,h.autoClear=!1;let d=new Xt({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new ke(new si,d),A=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,A=!0):(d.color.copy(pp),A=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;dl(s,x*M,p>2?M:0,M,M),h.setRenderTarget(s),A&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===oo||e.mapping===ao;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ap());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;dl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,hh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mp[(s-r-1)%mp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*yr-1),A=r/g,m=isFinite(r)?1+Math.floor(h*A):yr;m>yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yr}`);let p=[],x=0;for(let C=0;C<yr;++C){let L=C/A,_=Math.exp(-L*L/2);p.push(_),C===0?x+=_:C<m&&(x+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let v=this._sizeLods[s],T=3*v*(s>M-eo?s-M+eo:0),b=4*(this._cubeSize-v);dl(t,T,b,3*v,2*v),l.setRenderTarget(t),l.render(u,hh)}};function iy(i){let e=[],t=[],n=[],s=i,r=i-eo+1+dp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-eo?l=dp[o-i+eo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,A=3,m=2,p=1,x=new Float32Array(A*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){let C=b%3*2/3-1,L=b>2?0:-1,_=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];x.set(_,A*g*b),M.set(f,m*g*b);let y=[b,b,b,b,b,b];v.set(y,p*g*b)}let T=new Yt;T.setAttribute("position",new Wt(x,A)),T.setAttribute("uv",new Wt(M,m)),T.setAttribute("faceIndex",new Wt(v,p)),e.push(T),s>eo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gp(i,e,t){let n=new ps(i,e,t);return n.texture.mapping=ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function sy(i,e,t){let n=new Float32Array(yr),s=new P(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tf(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function Ap(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tf(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function vp(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ks,depthTest:!1,depthWrite:!1})}function tf(){return`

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
	`}function ry(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ha||l===Bh,h=l===oo||l===ao;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ao(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ao(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function oy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&na("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ay(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let A=f.morphAttributes[g];for(let m=0,p=A.length;m<p;m++)e.remove(A[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let A=d[g];for(let m=0,p=A.length;m<p;m++)e.update(A[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,A=0;if(d!==null){let x=d.array;A=d.version;for(let M=0,v=x.length;M<v;M+=3){let T=x[M+0],b=x[M+1],C=x[M+2];f.push(T,b,b,C,C,T)}}else if(g!==void 0){let x=g.array;A=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){let T=M+0,b=M+1,C=M+2;f.push(T,b,b,C,C,T)}}else return;let m=new(_m(f)?Fl:Ul)(f,1);m.version=A;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ly(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,A){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],A[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,A,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*A[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hy(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),A===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*T*4*u),C=new Bl(b,v,T,u);C.type=ni,C.needsUpdate=!0;let L=M*4;for(let y=0;y<u;y++){let I=m[y],B=p[y],N=x[y],F=v*T*4*y;for(let q=0;q<I.count;q++){let G=q*L;d===!0&&(s.fromBufferAttribute(I,q),b[F+G+0]=s.x,b[F+G+1]=s.y,b[F+G+2]=s.z,b[F+G+3]=0),g===!0&&(s.fromBufferAttribute(B,q),b[F+G+4]=s.x,b[F+G+5]=s.y,b[F+G+6]=s.z,b[F+G+7]=0),A===!0&&(s.fromBufferAttribute(N,q),b[F+G+8]=s.x,b[F+G+9]=s.y,b[F+G+10]=s.z,b[F+G+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Se(v,T)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let A=0;A<c.length;A++)d+=c[A];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function uy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Hl=class extends wn{constructor(e,t,n,s,r,o,a,l,c,h=no){if(h!==no&&h!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===no&&(n=_r),n===void 0&&h===co&&(n=lo),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sm=new wn,xp=new Hl(1,1),Em=new Bl,Tm=new hu,Cm=new Ol,yp=[],_p=[],Mp=new Float32Array(16),bp=new Float32Array(9),wp=new Float32Array(4);function Mo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yp[s];if(r===void 0&&(r=new Float32Array(s),yp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function An(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hc(i,e){let t=_p[e];t===void 0&&(t=new Int32Array(e),_p[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(An(t,n))return;wp.set(n),i.uniformMatrix2fv(this.addr,!1,wp),vn(t,n)}}function Ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(An(t,n))return;bp.set(n),i.uniformMatrix3fv(this.addr,!1,bp),vn(t,n)}}function vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(An(t,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),vn(t,n)}}function xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function by(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xp.compareFunction=xm,r=xp):r=Sm,t.setTexture2D(e||r,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tm,s)}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cm,s)}function Py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Em,s)}function Iy(i){switch(i){case 5126:return fy;case 35664:return dy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return Ay;case 35676:return vy;case 5124:case 35670:return xy;case 35667:case 35671:return yy;case 35668:case 35672:return _y;case 35669:case 35673:return My;case 5125:return by;case 36294:return wy;case 36295:return Sy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Py}}function Ly(i,e){i.uniform1fv(this.addr,e)}function Dy(i,e){let t=Mo(e,this.size,2);i.uniform2fv(this.addr,t)}function By(i,e){let t=Mo(e,this.size,3);i.uniform3fv(this.addr,t)}function Ny(i,e){let t=Mo(e,this.size,4);i.uniform4fv(this.addr,t)}function Uy(i,e){let t=Mo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fy(i,e){let t=Mo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ky(i,e){let t=Mo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Oy(i,e){i.uniform1iv(this.addr,e)}function Hy(i,e){i.uniform2iv(this.addr,e)}function zy(i,e){i.uniform3iv(this.addr,e)}function Gy(i,e){i.uniform4iv(this.addr,e)}function Vy(i,e){i.uniform1uiv(this.addr,e)}function Wy(i,e){i.uniform2uiv(this.addr,e)}function Qy(i,e){i.uniform3uiv(this.addr,e)}function Xy(i,e){i.uniform4uiv(this.addr,e)}function Yy(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Sm,r[o])}function qy(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tm,r[o])}function $y(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cm,r[o])}function Ky(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Em,r[o])}function Zy(i){switch(i){case 5126:return Ly;case 35664:return Dy;case 35665:return By;case 35666:return Ny;case 35674:return Uy;case 35675:return Fy;case 35676:return ky;case 5124:case 35670:return Oy;case 35667:case 35671:return Hy;case 35668:case 35672:return zy;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Wy;case 36295:return Qy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Ky}}var du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iy(t.type)}},pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zy(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Sp(i,e){i.seq.push(e),i.map[e.id]=e}function Jy(i,e,t){let n=i.name,s=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),o=mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sp(t,c===void 0?new du(a,i,e):new pu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new mu(a),Sp(t,u)),t=u}}}var so=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Jy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ep(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jy=37297,e_=0;function t_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Tp=new tt;function n_(i){vt._getMatrix(Tp,vt.workingColorSpace,i);let e=`mat3( ${Tp.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case cc:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+t_(i.getShaderSource(e),o)}else return s}function i_(i,e){let t=n_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s_(i,e){let t;switch(e){case p0:t="Linear";break;case m0:t="Reinhard";break;case g0:t="Cineon";break;case Qu:t="ACESFilmic";break;case v0:t="AgX";break;case x0:t="Neutral";break;case A0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new P;function r_(){vt.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),e=pl.y.toFixed(4),t=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function a_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ia(i){return i!==""}function Rp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(i){return i.replace(c_,u_)}var h_=new Map;function u_(i,e){let t=it[e];if(t===void 0){let n=h_.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gu(t)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(i){return i.replace(f_,d_)}function d_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function p_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ls&&(e="SHADOWMAP_TYPE_VSM"),e}function m_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case oo:case ao:e="ENVMAP_TYPE_CUBE";break;case ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ao:e="ENVMAP_MODE_REFRACTION";break}return e}function A_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case om:e="ENVMAP_BLENDING_MULTIPLY";break;case f0:e="ENVMAP_BLENDING_MIX";break;case d0:e="ENVMAP_BLENDING_ADD";break}return e}function v_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function x_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=p_(t),c=m_(t),h=g_(t),u=A_(t),f=v_(t),d=o_(t),g=a_(r),A=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ia).join(`
`),p.length>0&&(p+=`
`)):(m=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),p=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Os?"#define TONE_MAPPING":"",t.toneMapping!==Os?it.tonemapping_pars_fragment:"",t.toneMapping!==Os?s_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,i_("linearToOutputTexel",t.outputColorSpace),r_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),o=gu(o),o=Rp(o,t),o=Pp(o,t),a=gu(a),a=Rp(a,t),a=Pp(a,t),o=Ip(o),a=Ip(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+m+o,v=x+p+a,T=Ep(s,s.VERTEX_SHADER,M),b=Ep(s,s.FRAGMENT_SHADER,v);s.attachShader(A,T),s.attachShader(A,b),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function C(I){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(A).trim(),N=s.getShaderInfoLog(T).trim(),F=s.getShaderInfoLog(b).trim(),q=!0,G=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,T,b);else{let k=Cp(s,T,"vertex"),U=Cp(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+k+`
`+U)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||F==="")&&(G=!1);G&&(I.diagnostics={runnable:q,programLog:B,vertexShader:{log:N,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(T),s.deleteShader(b),L=new so(s,A),_=l_(s,A)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(A,jy)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e_++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=T,this.fragmentShader=b,this}var y_=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function __(i,e,t,n,s,r,o){let a=new Nl,l=new Au,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,I,B,N){let F=B.fog,q=N.geometry,G=_.isMeshStandardMaterial?B.environment:null,k=(_.isMeshStandardMaterial?t:e).get(_.envMap||G),U=k&&k.mapping===ac?k.image.height:null,te=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fe=re!==void 0?re.length:0,ze=0;q.morphAttributes.position!==void 0&&(ze=1),q.morphAttributes.normal!==void 0&&(ze=2),q.morphAttributes.color!==void 0&&(ze=3);let ne,Y,$,ue;if(te){let Rt=zi[te];ne=Rt.vertexShader,Y=Rt.fragmentShader}else ne=_.vertexShader,Y=_.fragmentShader,l.update(_),$=l.getVertexShaderID(_),ue=l.getFragmentShaderID(_);let se=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Te=N.isInstancedMesh===!0,Qe=N.isBatchedMesh===!0,yt=!!_.map,st=!!_.matcap,zt=!!k,W=!!_.aoMap,Ln=!!_.lightMap,ut=!!_.bumpMap,ct=!!_.normalMap,Xe=!!_.displacementMap,Ft=!!_.emissiveMap,Ge=!!_.metalnessMap,D=!!_.roughnessMap,w=_.anisotropy>0,K=_.clearcoat>0,ae=_.dispersion>0,ce=_.iridescence>0,ie=_.sheen>0,He=_.transmission>0,ye=w&&!!_.anisotropyMap,Ie=K&&!!_.clearcoatMap,ft=K&&!!_.clearcoatNormalMap,me=K&&!!_.clearcoatRoughnessMap,Le=ce&&!!_.iridescenceMap,Ye=ce&&!!_.iridescenceThicknessMap,qe=ie&&!!_.sheenColorMap,Pe=ie&&!!_.sheenRoughnessMap,rt=!!_.specularMap,Je=!!_.specularColorMap,It=!!_.specularIntensityMap,H=He&&!!_.transmissionMap,Me=He&&!!_.thicknessMap,ee=!!_.gradientMap,oe=!!_.alphaMap,be=_.alphaTest>0,Ee=!!_.alphaHash,je=!!_.extensions,en=Os;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(en=i.toneMapping);let hn={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:ne,fragmentShader:Y,defines:_.defines,customVertexShaderID:$,customFragmentShaderID:ue,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Qe,batchingColor:Qe&&N._colorsTexture!==null,instancing:Te,instancingColor:Te&&N.instanceColor!==null,instancingMorph:Te&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Sn,alphaToCoverage:!!_.alphaToCoverage,map:yt,matcap:st,envMap:zt,envMapMode:zt&&k.mapping,envMapCubeUVHeight:U,aoMap:W,lightMap:Ln,bumpMap:ut,normalMap:ct,displacementMap:f&&Xe,emissiveMap:Ft,normalMapObjectSpace:ct&&_.normalMapType===w0,normalMapTangentSpace:ct&&_.normalMapType===vm,metalnessMap:Ge,roughnessMap:D,anisotropy:w,anisotropyMap:ye,clearcoat:K,clearcoatMap:Ie,clearcoatNormalMap:ft,clearcoatRoughnessMap:me,dispersion:ae,iridescence:ce,iridescenceMap:Le,iridescenceThicknessMap:Ye,sheen:ie,sheenColorMap:qe,sheenRoughnessMap:Pe,specularMap:rt,specularColorMap:Je,specularIntensityMap:It,transmission:He,transmissionMap:H,thicknessMap:Me,gradientMap:ee,opaque:_.transparent===!1&&_.blending===to&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:be,alphaHash:Ee,combine:_.combine,mapUv:yt&&A(_.map.channel),aoMapUv:W&&A(_.aoMap.channel),lightMapUv:Ln&&A(_.lightMap.channel),bumpMapUv:ut&&A(_.bumpMap.channel),normalMapUv:ct&&A(_.normalMap.channel),displacementMapUv:Xe&&A(_.displacementMap.channel),emissiveMapUv:Ft&&A(_.emissiveMap.channel),metalnessMapUv:Ge&&A(_.metalnessMap.channel),roughnessMapUv:D&&A(_.roughnessMap.channel),anisotropyMapUv:ye&&A(_.anisotropyMap.channel),clearcoatMapUv:Ie&&A(_.clearcoatMap.channel),clearcoatNormalMapUv:ft&&A(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&A(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&A(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&A(_.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&A(_.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&A(_.sheenRoughnessMap.channel),specularMapUv:rt&&A(_.specularMap.channel),specularColorMapUv:Je&&A(_.specularColorMap.channel),specularIntensityMapUv:It&&A(_.specularIntensityMap.channel),transmissionMapUv:H&&A(_.transmissionMap.channel),thicknessMapUv:Me&&A(_.thicknessMap.channel),alphaMapUv:oe&&A(_.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ct||w),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(yt||oe),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ze,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:en,decodeVideoTexture:yt&&_.map.isVideoTexture===!0&&vt.getTransfer(_.map.colorSpace)===Ot,decodeVideoTextureEmissive:Ft&&_.emissiveMap.isVideoTexture===!0&&vt.getTransfer(_.emissiveMap.colorSpace)===Ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:je&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&_.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return hn.vertexUv1s=c.has(1),hn.vertexUv2s=c.has(2),hn.vertexUv3s=c.has(3),c.clear(),hn}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)y.push(I),y.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(x(y,_),M(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function x(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let y=g[_.type],I;if(y){let B=zi[y];I=uA.clone(B.uniforms)}else I=_.uniforms;return I}function T(_,y){let I;for(let B=0,N=h.length;B<N;B++){let F=h[B];if(F.cacheKey===y){I=F,++I.usedTimes;break}}return I===void 0&&(I=new x_(i,y,_,r),h.push(I)),I}function b(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function C(_){l.remove(_)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:h,dispose:L}}function M_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function b_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Dp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,A,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:A,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=A,p.group=m),e++,p}function a(u,f,d,g,A,m){let p=o(u,f,d,g,A,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,A,m){let p=o(u,f,d,g,A,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||b_),n.length>1&&n.sort(f||Dp),s.length>1&&s.sort(f||Dp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function w_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Bp,i.set(n,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function S_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ge};break;case"SpotLight":t={position:new P,direction:new P,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function E_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var T_=0;function C_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R_(i){let e=new S_,t=E_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new $e,o=new $e;function a(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,A=0,m=0,p=0,x=0,M=0,v=0,T=0,b=0,C=0;c.sort(C_);for(let _=0,y=c.length;_<y;_++){let I=c[_],B=I.color,N=I.intensity,F=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*N,u+=B.g*N,f+=B.b*N;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],N);C++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,U=t.get(I);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=I.shadow.matrix,x++}n.directional[d]=G,d++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(B).multiplyScalar(N),G.distance=F,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[A]=G;let k=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,k.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[A]=k.matrix,I.castShadow){let U=t.get(I);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,n.spotShadow[A]=U,n.spotShadowMap[A]=q,v++}A++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(B).multiplyScalar(N),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let k=I.shadow,U=t.get(I);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(N),G.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==A||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==x||L.numPointShadows!==M||L.numSpotShadows!==v||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=A,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,L.directionalLength=d,L.pointLength=g,L.spotLength=A,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=x,L.numPointShadows=M,L.numSpotShadows=v,L.numSpotMaps=T,L.numLightProbes=C,n.version=T_++)}function l(c,h){let u=0,f=0,d=0,g=0,A=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=n.hemi[A];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),A++}}}return{setup:a,setupView:l,state:n}}function Np(i){let e=new R_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function P_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Np(i),e.set(s,[a])):r>=o.length?(a=new Np(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xu=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yu=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`;function D_(i,e,t){let n=new pa,s=new Se,r=new Se,o=new Mt,a=new xu({depthPacking:b0}),l=new yu,c={},h=t.maxTextureSize,u={[Gi]:gn,[gn]:Gi,[Lt]:Lt},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:I_,fragmentShader:L_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rm;let p=this.type;this.render=function(b,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ks),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=p!==ls&&this.type===ls,F=p===ls&&this.type!==ls;for(let q=0,G=b.length;q<G;q++){let k=b[q],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let te=U.getFrameExtents();if(s.multiply(te),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,U.mapSize.y=r.y)),U.map===null||N===!0||F===!0){let fe=this.type!==ls?{minFilter:Fn,magFilter:Fn}:{};U.map!==null&&U.map.dispose(),U.map=new ps(s.x,s.y,fe),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let re=U.getViewportCount();for(let fe=0;fe<re;fe++){let ze=U.getViewport(fe);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),B.viewport(o),U.updateMatrices(k,fe),n=U.getFrustum(),v(C,L,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===ls&&x(U,L),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,I)};function x(b,C){let L=e.update(A);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ps(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,A,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,L,d,A,null)}function M(b,C,L,_){let y=null,I=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)y=I;else if(y=L.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let B=y.uuid,N=C.uuid,F=c[B];F===void 0&&(F={},c[B]=F);let q=F[N];q===void 0&&(q=y.clone(),F[N]=q,C.addEventListener("dispose",T)),y=q}if(y.visible=C.visible,y.wireframe=C.wireframe,_===ls?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=i.properties.get(y);B.light=L}return y}function v(b,C,L,_,y){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===ls)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);let N=e.update(b),F=b.material;if(Array.isArray(F)){let q=N.groups;for(let G=0,k=q.length;G<k;G++){let U=q[G],te=F[U.materialIndex];if(te&&te.visible){let re=M(b,te,_,y);b.onBeforeShadow(i,b,C,L,N,re,U),i.renderBufferDirect(L,null,N,re,b,U),b.onAfterShadow(i,b,C,L,N,re,U)}}}else if(F.visible){let q=M(b,F,_,y);b.onBeforeShadow(i,b,C,L,N,q,null),i.renderBufferDirect(L,null,N,q,b,null),b.onAfterShadow(i,b,C,L,N,q,null)}}let B=b.children;for(let N=0,F=B.length;N<F;N++)v(B[N],C,L,_,y)}function T(b){b.target.removeEventListener("dispose",T);for(let L in c){let _=c[L],y=b.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var B_={[Th]:Ch,[Rh]:Lh,[Ph]:Dh,[ro]:Ih,[Ch]:Th,[Lh]:Rh,[Dh]:Ph,[Ih]:ro};function N_(i,e){function t(){let H=!1,Me=new Mt,ee=null,oe=new Mt(0,0,0,0);return{setMask:function(be){ee!==be&&!H&&(i.colorMask(be,be,be,be),ee=be)},setLocked:function(be){H=be},setClear:function(be,Ee,je,en,hn){hn===!0&&(be*=en,Ee*=en,je*=en),Me.set(be,Ee,je,en),oe.equals(Me)===!1&&(i.clearColor(be,Ee,je,en),oe.copy(Me))},reset:function(){H=!1,ee=null,oe.set(-1,0,0,0)}}}function n(){let H=!1,Me=!1,ee=null,oe=null,be=null;return{setReversed:function(Ee){if(Me!==Ee){let je=e.get("EXT_clip_control");Me?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);let en=be;be=null,this.setClear(en)}Me=Ee},getReversed:function(){return Me},setTest:function(Ee){Ee?se(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(Ee){ee!==Ee&&!H&&(i.depthMask(Ee),ee=Ee)},setFunc:function(Ee){if(Me&&(Ee=B_[Ee]),oe!==Ee){switch(Ee){case Th:i.depthFunc(i.NEVER);break;case Ch:i.depthFunc(i.ALWAYS);break;case Rh:i.depthFunc(i.LESS);break;case ro:i.depthFunc(i.LEQUAL);break;case Ph:i.depthFunc(i.EQUAL);break;case Ih:i.depthFunc(i.GEQUAL);break;case Lh:i.depthFunc(i.GREATER);break;case Dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=Ee}},setLocked:function(Ee){H=Ee},setClear:function(Ee){be!==Ee&&(Me&&(Ee=1-Ee),i.clearDepth(Ee),be=Ee)},reset:function(){H=!1,ee=null,oe=null,be=null,Me=!1}}}function s(){let H=!1,Me=null,ee=null,oe=null,be=null,Ee=null,je=null,en=null,hn=null;return{setTest:function(Rt){H||(Rt?se(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Rt){Me!==Rt&&!H&&(i.stencilMask(Rt),Me=Rt)},setFunc:function(Rt,Wn,Ei){(ee!==Rt||oe!==Wn||be!==Ei)&&(i.stencilFunc(Rt,Wn,Ei),ee=Rt,oe=Wn,be=Ei)},setOp:function(Rt,Wn,Ei){(Ee!==Rt||je!==Wn||en!==Ei)&&(i.stencilOp(Rt,Wn,Ei),Ee=Rt,je=Wn,en=Ei)},setLocked:function(Rt){H=Rt},setClear:function(Rt){hn!==Rt&&(i.clearStencil(Rt),hn=Rt)},reset:function(){H=!1,Me=null,ee=null,oe=null,be=null,Ee=null,je=null,en=null,hn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,A=!1,m=null,p=null,x=null,M=null,v=null,T=null,b=null,C=new ge(0,0,0),L=0,_=!1,y=null,I=null,B=null,N=null,F=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,k=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),G=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),G=k>=2);let te=null,re={},fe=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),ne=new Mt().fromArray(fe),Y=new Mt().fromArray(ze);function $(H,Me,ee,oe){let be=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(H,Ee),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<ee;je++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Me+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Ee}let ue={};ue[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(ro),ut(!1),ct(kd),se(i.CULL_FACE),W(ks);function se(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function _e(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Te(H,Me){return u[H]!==Me?(i.bindFramebuffer(H,Me),u[H]=Me,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function Qe(H,Me){let ee=d,oe=!1;if(H){ee=f.get(Me),ee===void 0&&(ee=[],f.set(Me,ee));let be=H.textures;if(ee.length!==be.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,je=be.length;Ee<je;Ee++)ee[Ee]=i.COLOR_ATTACHMENT0+Ee;ee.length=be.length,oe=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ee)}function yt(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let st={[xr]:i.FUNC_ADD,[$g]:i.FUNC_SUBTRACT,[Kg]:i.FUNC_REVERSE_SUBTRACT};st[Zg]=i.MIN,st[Jg]=i.MAX;let zt={[jg]:i.ZERO,[e0]:i.ONE,[t0]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[a0]:i.SRC_ALPHA_SATURATE,[r0]:i.DST_COLOR,[i0]:i.DST_ALPHA,[n0]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[o0]:i.ONE_MINUS_DST_COLOR,[s0]:i.ONE_MINUS_DST_ALPHA,[l0]:i.CONSTANT_COLOR,[c0]:i.ONE_MINUS_CONSTANT_COLOR,[h0]:i.CONSTANT_ALPHA,[u0]:i.ONE_MINUS_CONSTANT_ALPHA};function W(H,Me,ee,oe,be,Ee,je,en,hn,Rt){if(H===ks){A===!0&&(_e(i.BLEND),A=!1);return}if(A===!1&&(se(i.BLEND),A=!0),H!==qg){if(H!==m||Rt!==_){if((p!==xr||v!==xr)&&(i.blendEquation(i.FUNC_ADD),p=xr,v=xr),Rt)switch(H){case to:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFunc(i.ONE,i.ONE);break;case Od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,M=null,T=null,b=null,C.set(0,0,0),L=0,m=H,_=Rt}return}be=be||Me,Ee=Ee||ee,je=je||oe,(Me!==p||be!==v)&&(i.blendEquationSeparate(st[Me],st[be]),p=Me,v=be),(ee!==x||oe!==M||Ee!==T||je!==b)&&(i.blendFuncSeparate(zt[ee],zt[oe],zt[Ee],zt[je]),x=ee,M=oe,T=Ee,b=je),(en.equals(C)===!1||hn!==L)&&(i.blendColor(en.r,en.g,en.b,hn),C.copy(en),L=hn),m=H,_=!1}function Ln(H,Me){H.side===Lt?_e(i.CULL_FACE):se(i.CULL_FACE);let ee=H.side===gn;Me&&(ee=!ee),ut(ee),H.blending===to&&H.transparent===!1?W(ks):W(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let oe=H.stencilWrite;a.setTest(oe),oe&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ft(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(H){y!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),y=H)}function ct(H){H!==Xg?(se(i.CULL_FACE),H!==I&&(H===kd?i.cullFace(i.BACK):H===Yg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),I=H}function Xe(H){H!==B&&(G&&i.lineWidth(H),B=H)}function Ft(H,Me,ee){H?(se(i.POLYGON_OFFSET_FILL),(N!==Me||F!==ee)&&(i.polygonOffset(Me,ee),N=Me,F=ee)):_e(i.POLYGON_OFFSET_FILL)}function Ge(H){H?se(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function D(H){H===void 0&&(H=i.TEXTURE0+q-1),te!==H&&(i.activeTexture(H),te=H)}function w(H,Me,ee){ee===void 0&&(te===null?ee=i.TEXTURE0+q-1:ee=te);let oe=re[ee];oe===void 0&&(oe={type:void 0,texture:void 0},re[ee]=oe),(oe.type!==H||oe.texture!==Me)&&(te!==ee&&(i.activeTexture(ee),te=ee),i.bindTexture(H,Me||ue[H]),oe.type=H,oe.texture=Me)}function K(){let H=re[te];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function He(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ye(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qe(H){ne.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ne.copy(H))}function Pe(H){Y.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Y.copy(H))}function rt(H,Me){let ee=c.get(Me);ee===void 0&&(ee=new WeakMap,c.set(Me,ee));let oe=ee.get(H);oe===void 0&&(oe=i.getUniformBlockIndex(Me,H.name),ee.set(H,oe))}function Je(H,Me){let oe=c.get(Me).get(H);l.get(Me)!==oe&&(i.uniformBlockBinding(Me,oe,H.__bindingPointIndex),l.set(Me,oe))}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,re={},u={},f=new WeakMap,d=[],g=null,A=!1,m=null,p=null,x=null,M=null,v=null,T=null,b=null,C=new ge(0,0,0),L=0,_=!1,y=null,I=null,B=null,N=null,F=null,ne.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:_e,bindFramebuffer:Te,drawBuffers:Qe,useProgram:yt,setBlending:W,setMaterial:Ln,setFlipSided:ut,setCullFace:ct,setLineWidth:Xe,setPolygonOffset:Ft,setScissorTest:Ge,activeTexture:D,bindTexture:w,unbindTexture:K,compressedTexImage2D:ae,compressedTexImage3D:ce,texImage2D:Le,texImage3D:Ye,updateUBOMapping:rt,uniformBlockBinding:Je,texStorage2D:ft,texStorage3D:me,texSubImage2D:ie,texSubImage3D:He,compressedTexSubImage2D:ye,compressedTexSubImage3D:Ie,scissor:qe,viewport:Pe,reset:It}}function Up(i,e,t,n){let s=U_(n);switch(t){case um:return i*e;case dm:return i*e;case pm:return i*e*2;case Ku:return i*e/s.components*s.byteLength;case Zu:return i*e/s.components*s.byteLength;case mm:return i*e*2/s.components*s.byteLength;case Ju:return i*e*2/s.components*s.byteLength;case fm:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case ju:return i*e*4/s.components*s.byteLength;case El:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uh:case kh:return Math.max(i,16)*Math.max(e,8)/4;case Nh:case Fh:return Math.max(i,8)*Math.max(e,8)/2;case Oh:case Hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $h:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case eu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pl:case nu:case iu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gm:case su:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ru:case ou:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function U_(i){switch(i){case ds:case lm:return{byteLength:1,components:1};case fa:case cm:case ya:return{byteLength:2,components:1};case qu:case $u:return{byteLength:2,components:4};case _r:case Yu:case ni:return{byteLength:4,components:1};case hm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function F_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return d?new OffscreenCanvas(D,w):da("canvas")}function A(D,w,K){let ae=1,ce=Ge(D);if((ce.width>K||ce.height>K)&&(ae=K/Math.max(ce.width,ce.height)),ae<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ie=Math.floor(ae*ce.width),He=Math.floor(ae*ce.height);u===void 0&&(u=g(ie,He));let ye=w?g(ie,He):u;return ye.width=ie,ye.height=He,ye.getContext("2d").drawImage(D,0,0,ie,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ie+"x"+He+")."),ye}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,w,K,ae,ce=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ie=w;if(w===i.RED&&(K===i.FLOAT&&(ie=i.R32F),K===i.HALF_FLOAT&&(ie=i.R16F),K===i.UNSIGNED_BYTE&&(ie=i.R8)),w===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.R8UI),K===i.UNSIGNED_SHORT&&(ie=i.R16UI),K===i.UNSIGNED_INT&&(ie=i.R32UI),K===i.BYTE&&(ie=i.R8I),K===i.SHORT&&(ie=i.R16I),K===i.INT&&(ie=i.R32I)),w===i.RG&&(K===i.FLOAT&&(ie=i.RG32F),K===i.HALF_FLOAT&&(ie=i.RG16F),K===i.UNSIGNED_BYTE&&(ie=i.RG8)),w===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RG8UI),K===i.UNSIGNED_SHORT&&(ie=i.RG16UI),K===i.UNSIGNED_INT&&(ie=i.RG32UI),K===i.BYTE&&(ie=i.RG8I),K===i.SHORT&&(ie=i.RG16I),K===i.INT&&(ie=i.RG32I)),w===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),K===i.UNSIGNED_INT&&(ie=i.RGB32UI),K===i.BYTE&&(ie=i.RGB8I),K===i.SHORT&&(ie=i.RGB16I),K===i.INT&&(ie=i.RGB32I)),w===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),K===i.UNSIGNED_INT&&(ie=i.RGBA32UI),K===i.BYTE&&(ie=i.RGBA8I),K===i.SHORT&&(ie=i.RGBA16I),K===i.INT&&(ie=i.RGBA32I)),w===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),w===i.RGBA){let He=ce?cc:vt.getTransfer(ae);K===i.FLOAT&&(ie=i.RGBA32F),K===i.HALF_FLOAT&&(ie=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ie=He===Ot?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(D,w){let K;return D?w===null||w===_r||w===lo?K=i.DEPTH24_STENCIL8:w===ni?K=i.DEPTH32F_STENCIL8:w===fa&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_r||w===lo?K=i.DEPTH_COMPONENT24:w===ni?K=i.DEPTH_COMPONENT32F:w===fa&&(K=i.DEPTH_COMPONENT16),K}function T(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Fn&&D.minFilter!==Nn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function b(D){let w=D.target;w.removeEventListener("dispose",b),L(w),w.isVideoTexture&&h.delete(w)}function C(D){let w=D.target;w.removeEventListener("dispose",C),y(w)}function L(D){let w=n.get(D);if(w.__webglInit===void 0)return;let K=D.source,ae=f.get(K);if(ae){let ce=ae[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&_(D),Object.keys(ae).length===0&&f.delete(K)}n.remove(D)}function _(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let K=D.source,ae=f.get(K);delete ae[w.__cacheKey],o.memory.textures--}function y(D){let w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let ce=0;ce<w.__webglFramebuffer[ae].length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ae][ce]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=D.textures;for(let ae=0,ce=K.length;ae<ce;ae++){let ie=n.get(K[ae]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(K[ae])}n.remove(D)}let I=0;function B(){I=0}function N(){let D=I;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),I+=1,D}function F(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function q(D,w){let K=n.get(D);if(D.isVideoTexture&&Xe(D),D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){let ae=D.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(K,D,w);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+w)}function G(D,w){let K=n.get(D);if(D.version>0&&K.__version!==D.version){Y(K,D,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+w)}function k(D,w){let K=n.get(D);if(D.version>0&&K.__version!==D.version){Y(K,D,w);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+w)}function U(D,w){let K=n.get(D);if(D.version>0&&K.__version!==D.version){$(K,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+w)}let te={[Hn]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},re={[Fn]:i.NEAREST,[Xu]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[sa]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},fe={[S0]:i.NEVER,[I0]:i.ALWAYS,[E0]:i.LESS,[xm]:i.LEQUAL,[T0]:i.EQUAL,[P0]:i.GEQUAL,[C0]:i.GREATER,[R0]:i.NOTEQUAL};function ze(D,w){if(w.type===ni&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Nn||w.magFilter===sa||w.magFilter===jr||w.magFilter===pi||w.minFilter===Nn||w.minFilter===sa||w.minFilter===jr||w.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,te[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,te[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,te[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,re[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,re[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fn||w.minFilter!==jr&&w.minFilter!==pi||w.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ne(D,w){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",b));let ae=w.source,ce=f.get(ae);ce===void 0&&(ce={},f.set(ae,ce));let ie=F(w);if(ie!==D.__cacheKey){ce[ie]===void 0&&(ce[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ce[ie].usedTimes++;let He=ce[D.__cacheKey];He!==void 0&&(ce[D.__cacheKey].usedTimes--,He.usedTimes===0&&_(w)),D.__cacheKey=ie,D.__webglTexture=ce[ie].texture}return K}function Y(D,w,K){let ae=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=i.TEXTURE_3D);let ce=ne(D,w),ie=w.source;t.bindTexture(ae,D.__webglTexture,i.TEXTURE0+K);let He=n.get(ie);if(ie.version!==He.__version||ce===!0){t.activeTexture(i.TEXTURE0+K);let ye=vt.getPrimaries(vt.workingColorSpace),Ie=w.colorSpace===bn?null:vt.getPrimaries(w.colorSpace),ft=w.colorSpace===bn||ye===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let me=A(w.image,!1,s.maxTextureSize);me=Ft(w,me);let Le=r.convert(w.format,w.colorSpace),Ye=r.convert(w.type),qe=M(w.internalFormat,Le,Ye,w.colorSpace,w.isVideoTexture);ze(ae,w);let Pe,rt=w.mipmaps,Je=w.isVideoTexture!==!0,It=He.__version===void 0||ce===!0,H=ie.dataReady,Me=T(w,me);if(w.isDepthTexture)qe=v(w.format===co,w.type),It&&(Je?t.texStorage2D(i.TEXTURE_2D,1,qe,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,qe,me.width,me.height,0,Le,Ye,null));else if(w.isDataTexture)if(rt.length>0){Je&&It&&t.texStorage2D(i.TEXTURE_2D,Me,qe,rt[0].width,rt[0].height);for(let ee=0,oe=rt.length;ee<oe;ee++)Pe=rt[ee],Je?H&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Pe.width,Pe.height,Le,Ye,Pe.data):t.texImage2D(i.TEXTURE_2D,ee,qe,Pe.width,Pe.height,0,Le,Ye,Pe.data);w.generateMipmaps=!1}else Je?(It&&t.texStorage2D(i.TEXTURE_2D,Me,qe,me.width,me.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,Le,Ye,me.data)):t.texImage2D(i.TEXTURE_2D,0,qe,me.width,me.height,0,Le,Ye,me.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Je&&It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,qe,rt[0].width,rt[0].height,me.depth);for(let ee=0,oe=rt.length;ee<oe;ee++)if(Pe=rt[ee],w.format!==Un)if(Le!==null)if(Je){if(H)if(w.layerUpdates.size>0){let be=Up(Pe.width,Pe.height,w.format,w.type);for(let Ee of w.layerUpdates){let je=Pe.data.subarray(Ee*be/Pe.data.BYTES_PER_ELEMENT,(Ee+1)*be/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Ee,Pe.width,Pe.height,1,Le,je)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Pe.width,Pe.height,me.depth,Le,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,qe,Pe.width,Pe.height,me.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Pe.width,Pe.height,me.depth,Le,Ye,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,qe,Pe.width,Pe.height,me.depth,0,Le,Ye,Pe.data)}else{Je&&It&&t.texStorage2D(i.TEXTURE_2D,Me,qe,rt[0].width,rt[0].height);for(let ee=0,oe=rt.length;ee<oe;ee++)Pe=rt[ee],w.format!==Un?Le!==null?Je?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,Pe.width,Pe.height,Le,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,qe,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?H&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Pe.width,Pe.height,Le,Ye,Pe.data):t.texImage2D(i.TEXTURE_2D,ee,qe,Pe.width,Pe.height,0,Le,Ye,Pe.data)}else if(w.isDataArrayTexture)if(Je){if(It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,qe,me.width,me.height,me.depth),H)if(w.layerUpdates.size>0){let ee=Up(me.width,me.height,w.format,w.type);for(let oe of w.layerUpdates){let be=me.data.subarray(oe*ee/me.data.BYTES_PER_ELEMENT,(oe+1)*ee/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,me.width,me.height,1,Le,Ye,be)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Le,Ye,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,me.width,me.height,me.depth,0,Le,Ye,me.data);else if(w.isData3DTexture)Je?(It&&t.texStorage3D(i.TEXTURE_3D,Me,qe,me.width,me.height,me.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Le,Ye,me.data)):t.texImage3D(i.TEXTURE_3D,0,qe,me.width,me.height,me.depth,0,Le,Ye,me.data);else if(w.isFramebufferTexture){if(It)if(Je)t.texStorage2D(i.TEXTURE_2D,Me,qe,me.width,me.height);else{let ee=me.width,oe=me.height;for(let be=0;be<Me;be++)t.texImage2D(i.TEXTURE_2D,be,qe,ee,oe,0,Le,Ye,null),ee>>=1,oe>>=1}}else if(rt.length>0){if(Je&&It){let ee=Ge(rt[0]);t.texStorage2D(i.TEXTURE_2D,Me,qe,ee.width,ee.height)}for(let ee=0,oe=rt.length;ee<oe;ee++)Pe=rt[ee],Je?H&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Le,Ye,Pe):t.texImage2D(i.TEXTURE_2D,ee,qe,Le,Ye,Pe);w.generateMipmaps=!1}else if(Je){if(It){let ee=Ge(me);t.texStorage2D(i.TEXTURE_2D,Me,qe,ee.width,ee.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,Ye,me)}else t.texImage2D(i.TEXTURE_2D,0,qe,Le,Ye,me);m(w)&&p(ae),He.__version=ie.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function $(D,w,K){if(w.image.length!==6)return;let ae=ne(D,w),ce=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);let ie=n.get(ce);if(ce.version!==ie.__version||ae===!0){t.activeTexture(i.TEXTURE0+K);let He=vt.getPrimaries(vt.workingColorSpace),ye=w.colorSpace===bn?null:vt.getPrimaries(w.colorSpace),Ie=w.colorSpace===bn||He===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ft=w.isCompressedTexture||w.image[0].isCompressedTexture,me=w.image[0]&&w.image[0].isDataTexture,Le=[];for(let oe=0;oe<6;oe++)!ft&&!me?Le[oe]=A(w.image[oe],!0,s.maxCubemapSize):Le[oe]=me?w.image[oe].image:w.image[oe],Le[oe]=Ft(w,Le[oe]);let Ye=Le[0],qe=r.convert(w.format,w.colorSpace),Pe=r.convert(w.type),rt=M(w.internalFormat,qe,Pe,w.colorSpace),Je=w.isVideoTexture!==!0,It=ie.__version===void 0||ae===!0,H=ce.dataReady,Me=T(w,Ye);ze(i.TEXTURE_CUBE_MAP,w);let ee;if(ft){Je&&It&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,rt,Ye.width,Ye.height);for(let oe=0;oe<6;oe++){ee=Le[oe].mipmaps;for(let be=0;be<ee.length;be++){let Ee=ee[be];w.format!==Un?qe!==null?Je?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,0,0,Ee.width,Ee.height,qe,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,rt,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,0,0,Ee.width,Ee.height,qe,Pe,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be,rt,Ee.width,Ee.height,0,qe,Pe,Ee.data)}}}else{if(ee=w.mipmaps,Je&&It){ee.length>0&&Me++;let oe=Ge(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,rt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(me){Je?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Le[oe].width,Le[oe].height,qe,Pe,Le[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,rt,Le[oe].width,Le[oe].height,0,qe,Pe,Le[oe].data);for(let be=0;be<ee.length;be++){let je=ee[be].image[oe].image;Je?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,0,0,je.width,je.height,qe,Pe,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,rt,je.width,je.height,0,qe,Pe,je.data)}}else{Je?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,qe,Pe,Le[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,rt,qe,Pe,Le[oe]);for(let be=0;be<ee.length;be++){let Ee=ee[be];Je?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,0,0,qe,Pe,Ee.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be+1,rt,qe,Pe,Ee.image[oe])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),ie.__version=ce.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ue(D,w,K,ae,ce,ie){let He=r.convert(K.format,K.colorSpace),ye=r.convert(K.type),Ie=M(K.internalFormat,He,ye,K.colorSpace),ft=n.get(w),me=n.get(K);if(me.__renderTarget=w,!ft.__hasExternalTextures){let Le=Math.max(1,w.width>>ie),Ye=Math.max(1,w.height>>ie);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ie,Ie,Le,Ye,w.depth,0,He,ye,null):t.texImage2D(ce,ie,Ie,Le,Ye,0,He,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ce,me.__webglTexture,0,ut(w)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ce,me.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(D,w,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let ae=w.depthTexture,ce=ae&&ae.isDepthTexture?ae.type:null,ie=v(w.stencilBuffer,ce),He=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=ut(w);ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,ie,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,D)}else{let ae=w.textures;for(let ce=0;ce<ae.length;ce++){let ie=ae[ce],He=r.convert(ie.format,ie.colorSpace),ye=r.convert(ie.type),Ie=M(ie.internalFormat,He,ye,ie.colorSpace),ft=ut(w);K&&ct(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Ie,w.width,w.height):ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(w.depthTexture);ae.__renderTarget=w,(!ae.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);let ce=ae.__webglTexture,ie=ut(w);if(w.depthTexture.format===no)ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(w.depthTexture.format===co)ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Te(D){let w=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let ae=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",ce)};ae.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=ae}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");_e(w.__webglFramebuffer,D)}else if(K){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=i.createRenderbuffer(),se(w.__webglDepthbuffer[ae],D,!1);else{let ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),se(w.__webglDepthbuffer,D,!1);else{let ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(D,w,K){let ae=n.get(D);w!==void 0&&ue(ae.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Te(D)}function yt(D){let w=D.texture,K=n.get(D),ae=n.get(w);D.addEventListener("dispose",C);let ce=D.textures,ie=D.isWebGLCubeRenderTarget===!0,He=ce.length>1;if(He||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=w.version,o.memory.textures++),ie){K.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[ye]=[];for(let Ie=0;Ie<w.mipmaps.length;Ie++)K.__webglFramebuffer[ye][Ie]=i.createFramebuffer()}else K.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let ye=0;ye<w.mipmaps.length;ye++)K.__webglFramebuffer[ye]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(He)for(let ye=0,Ie=ce.length;ye<Ie;ye++){let ft=n.get(ce[ye]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ct(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ye=0;ye<ce.length;ye++){let Ie=ce[ye];K.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ye]);let ft=r.convert(Ie.format,Ie.colorSpace),me=r.convert(Ie.type),Le=M(Ie.internalFormat,ft,me,Ie.colorSpace,D.isXRRenderTarget===!0),Ye=ut(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Le,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,K.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),se(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ze(i.TEXTURE_CUBE_MAP,w);for(let ye=0;ye<6;ye++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ie=0;Ie<w.mipmaps.length;Ie++)ue(K.__webglFramebuffer[ye][Ie],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ie);else ue(K.__webglFramebuffer[ye],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let ye=0,Ie=ce.length;ye<Ie;ye++){let ft=ce[ye],me=n.get(ft);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),ze(i.TEXTURE_2D,ft),ue(K.__webglFramebuffer,D,ft,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),m(ft)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ye=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ae.__webglTexture),ze(ye,w),w.mipmaps&&w.mipmaps.length>0)for(let Ie=0;Ie<w.mipmaps.length;Ie++)ue(K.__webglFramebuffer[Ie],D,w,i.COLOR_ATTACHMENT0,ye,Ie);else ue(K.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,ye,0);m(w)&&p(ye),t.unbindTexture()}D.depthBuffer&&Te(D)}function st(D){let w=D.textures;for(let K=0,ae=w.length;K<ae;K++){let ce=w[K];if(m(ce)){let ie=x(D),He=n.get(ce).__webglTexture;t.bindTexture(ie,He),p(ie),t.unbindTexture()}}}let zt=[],W=[];function Ln(D){if(D.samples>0){if(ct(D)===!1){let w=D.textures,K=D.width,ae=D.height,ce=i.COLOR_BUFFER_BIT,ie=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(D),ye=w.length>1;if(ye)for(let Ie=0;Ie<w.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ie=0;Ie<w.length;Ie++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[Ie]);let ft=n.get(w[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,K,ae,0,0,K,ae,ce,i.NEAREST),l===!0&&(zt.length=0,W.length=0,zt.push(i.COLOR_ATTACHMENT0+Ie),D.depthBuffer&&D.resolveDepthBuffer===!1&&(zt.push(ie),W.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Ie=0;Ie<w.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,He.__webglColorRenderbuffer[Ie]);let ft=n.get(w[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,ft,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ut(D){return Math.min(s.maxSamples,D.samples)}function ct(D){let w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(D){let w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function Ft(D,w){let K=D.colorSpace,ae=D.format,ce=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Sn&&K!==bn&&(vt.getTransfer(K)===Ot?(ae!==Un||ce!==ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}function Ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=B,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=Qe,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Ln,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ct}function k_(i,e){function t(n,s=bn){let r,o=vt.getTransfer(s);if(n===ds)return i.UNSIGNED_BYTE;if(n===qu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$u)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lm)return i.BYTE;if(n===cm)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===Yu)return i.INT;if(n===_r)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===ya)return i.HALF_FLOAT;if(n===um)return i.ALPHA;if(n===fm)return i.RGB;if(n===Un)return i.RGBA;if(n===dm)return i.LUMINANCE;if(n===pm)return i.LUMINANCE_ALPHA;if(n===no)return i.DEPTH_COMPONENT;if(n===co)return i.DEPTH_STENCIL;if(n===Ku)return i.RED;if(n===Zu)return i.RED_INTEGER;if(n===mm)return i.RG;if(n===Ju)return i.RG_INTEGER;if(n===ju)return i.RGBA_INTEGER;if(n===El||n===Tl||n===Cl||n===Rl)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===El)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===El)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nh||n===Uh||n===Fh||n===kh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oh||n===Hh||n===zh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oh||n===Hh)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gh||n===Vh||n===Wh||n===Qh||n===Xh||n===Yh||n===qh||n===$h||n===Kh||n===Zh||n===Jh||n===jh||n===eu||n===tu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$h)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===nu||n===iu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gm||n===su||n===ru||n===ou)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _u=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Vt=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},O_={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,n),p=this._getHandJoint(c,A);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new wn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qn({vertexShader:H_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Hs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,A=new Mu,m=t.getContextAttributes(),p=null,x=null,M=[],v=[],T=new Se,b=null,C=new mn;C.viewport=new Mt;let L=new mn;L.viewport=new Mt;let _=[C,L],y=new _u,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=M[Y];return $===void 0&&($=new aa,M[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=M[Y];return $===void 0&&($=new aa,M[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=M[Y];return $===void 0&&($=new aa,M[Y]=$),$.getHandSpace()};function N(Y){let $=v.indexOf(Y.inputSource);if($===-1)return;let ue=M[$];ue!==void 0&&(ue.update(Y.inputSource,Y.frame,c||o),ue.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<M.length;Y++){let $=v[Y];$!==null&&(v[Y]=null,M[Y].disconnect($))}I=null,B=null,A.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,x=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let $={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ps(d.framebufferWidth,d.framebufferHeight,{format:Un,type:ds,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let $=null,ue=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=m.stencil?co:no,ue=m.stencil?lo:_r);let _e={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ps(f.textureWidth,f.textureHeight,{format:Un,type:ds,depthTexture:new Hl(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function q(Y){for(let $=0;$<Y.removed.length;$++){let ue=Y.removed[$],se=v.indexOf(ue);se>=0&&(v[se]=null,M[se].disconnect(ue))}for(let $=0;$<Y.added.length;$++){let ue=Y.added[$],se=v.indexOf(ue);if(se===-1){for(let Te=0;Te<M.length;Te++)if(Te>=v.length){v.push(ue),se=Te;break}else if(v[Te]===null){v[Te]=ue,se=Te;break}if(se===-1)break}let _e=M[se];_e&&_e.connect(ue)}}let G=new P,k=new P;function U(Y,$,ue){G.setFromMatrixPosition($.matrixWorld),k.setFromMatrixPosition(ue.matrixWorld);let se=G.distanceTo(k),_e=$.projectionMatrix.elements,Te=ue.projectionMatrix.elements,Qe=_e[14]/(_e[10]-1),yt=_e[14]/(_e[10]+1),st=(_e[9]+1)/_e[5],zt=(_e[9]-1)/_e[5],W=(_e[8]-1)/_e[0],Ln=(Te[8]+1)/Te[0],ut=Qe*W,ct=Qe*Ln,Xe=se/(-W+Ln),Ft=Xe*-W;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ft),Y.translateZ(Xe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),_e[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Ge=Qe+Xe,D=yt+Xe,w=ut-Ft,K=ct+(se-Ft),ae=st*yt/D*Ge,ce=zt*yt/D*Ge;Y.projectionMatrix.makePerspective(w,K,ae,ce,Ge,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,ue=Y.far;A.texture!==null&&(A.depthNear>0&&($=A.depthNear),A.depthFar>0&&(ue=A.depthFar)),y.near=L.near=C.near=$,y.far=L.far=C.far=ue,(I!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,B=y.far),C.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,y.layers.mask=C.layers.mask|L.layers.mask;let se=Y.parent,_e=y.cameras;te(y,se);for(let Te=0;Te<_e.length;Te++)te(_e[Te],se);_e.length===2?U(y,C,L):y.projectionMatrix.copy(C.projectionMatrix),re(Y,y,se)};function re(Y,$,ue){ue===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(ue.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(y)};let fe=null;function ze(Y,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let se=!1;ue.length!==y.cameras.length&&(y.cameras.length=0,se=!0);for(let Te=0;Te<ue.length;Te++){let Qe=ue[Te],yt=null;if(d!==null)yt=d.getViewport(Qe);else{let zt=u.getViewSubImage(f,Qe);yt=zt.viewport,Te===0&&(e.setRenderTargetTextures(x,zt.colorTexture,f.ignoreDepthValues?void 0:zt.depthStencilTexture),e.setRenderTarget(x))}let st=_[Te];st===void 0&&(st=new mn,st.layers.enable(Te),st.viewport=new Mt,_[Te]=st),st.matrix.fromArray(Qe.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Qe.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(yt.x,yt.y,yt.width,yt.height),Te===0&&(y.matrix.copy(st.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),se===!0&&y.cameras.push(st)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let Te=u.getDepthInformation(ue[0]);Te&&Te.isValid&&Te.texture&&A.init(e,Te,s.renderState)}}for(let ue=0;ue<M.length;ue++){let se=v[ue],_e=M[ue];se!==null&&_e!==void 0&&_e.update(se,$,c||o)}fe&&fe(Y,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let ne=new wm;ne.setAnimationLoop(ze),this.setAnimationLoop=function(Y){fe=Y},this.dispose=function(){}}},Ar=new Ai,G_=new $e;function V_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),A(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,Ar.copy(v),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),m.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(Ar)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function A(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){let v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(x,T);let b=e.render.frame;r[x.id]!==b&&(f(x),r[x.id]=b)}function h(x){let M=u();x.__bindingPointIndex=M;let v=i.createBuffer(),T=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let M=s[x.id],v=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,C=v.length;b<C;b++){let L=Array.isArray(v[b])?v[b]:[v[b]];for(let _=0,y=L.length;_<y;_++){let I=L[_];if(d(I,b,_,T)===!0){let B=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],F=0;for(let q=0;q<N.length;q++){let G=N[q],k=A(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,B+F,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,F),F+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,v,T){let b=x.value,C=M+"_"+v;if(T[C]===void 0)return typeof b=="number"||typeof b=="boolean"?T[C]=b:T[C]=b.clone(),!0;{let L=T[C];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return T[C]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function g(x){let M=x.uniforms,v=0,T=16;for(let C=0,L=M.length;C<L;C++){let _=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,I=_.length;y<I;y++){let B=_[y],N=Array.isArray(B.value)?B.value:[B.value];for(let F=0,q=N.length;F<q;F++){let G=N[F],k=A(G),U=v%T,te=U%k.boundary,re=U+te;v+=te,re!==0&&T-re<k.storage&&(v+=T-re),B.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=k.storage}}}let b=v%T;return b>0&&(v+=T-b),x.__size=v,x.__cache={},this}function A(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){let M=x.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var zl=class{constructor(e={}){let{canvas:t=q0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),A=new Int32Array(4),m=null,p=null,x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Os,this.toneMappingExposure=1;let v=this,T=!1,b=0,C=0,L=null,_=-1,y=null,I=new Mt,B=new Mt,N=null,F=new ge(0),q=0,G=t.width,k=t.height,U=1,te=null,re=null,fe=new Mt(0,0,G,k),ze=new Mt(0,0,G,k),ne=!1,Y=new pa,$=!1,ue=!1,se=new $e,_e=new $e,Te=new P,Qe=new Mt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function zt(){return L===null?U:1}let W=n;function Ln(E,z){return t.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),W===null){let z="webgl2";if(W=Ln(z,E),W===null)throw Ln(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ut,ct,Xe,Ft,Ge,D,w,K,ae,ce,ie,He,ye,Ie,ft,me,Le,Ye,qe,Pe,rt,Je,It,H;function Me(){ut=new oy(W),ut.init(),Je=new k_(W,ut),ct=new ey(W,ut,e,Je),Xe=new N_(W,ut),ct.reverseDepthBuffer&&f&&Xe.buffers.depth.setReversed(!0),Ft=new cy(W),Ge=new M_,D=new F_(W,ut,Xe,Ge,ct,Je,Ft),w=new ny(v),K=new ry(v),ae=new gA(W),It=new Jx(W,ae),ce=new ay(W,ae,Ft,It),ie=new uy(W,ce,ae,Ft),qe=new hy(W,ct,D),me=new ty(Ge),He=new __(v,w,K,ut,ct,It,me),ye=new V_(v,Ge),Ie=new w_,ft=new P_(ut),Ye=new Zx(v,w,K,Xe,ie,d,l),Le=new D_(v,ie,ct),H=new W_(W,Ft,ct,Xe),Pe=new jx(W,ut,Ft),rt=new ly(W,ut,Ft),Ft.programs=He.programs,v.capabilities=ct,v.extensions=ut,v.properties=Ge,v.renderLists=Ie,v.shadowMap=Le,v.state=Xe,v.info=Ft}Me();let ee=new bu(v,W);this.xr=ee,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(G,k,!1))},this.getSize=function(E){return E.set(G,k)},this.setSize=function(E,z,Z=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,k=z,t.width=Math.floor(E*U),t.height=Math.floor(z*U),Z===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(G*U,k*U).floor()},this.setDrawingBufferSize=function(E,z,Z){G=E,k=z,U=Z,t.width=Math.floor(E*Z),t.height=Math.floor(z*Z),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(fe)},this.setViewport=function(E,z,Z,J){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,z,Z,J),Xe.viewport(I.copy(fe).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(ze)},this.setScissor=function(E,z,Z,J){E.isVector4?ze.set(E.x,E.y,E.z,E.w):ze.set(E,z,Z,J),Xe.scissor(B.copy(ze).multiplyScalar(U).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){Xe.setScissorTest(ne=E)},this.setOpaqueSort=function(E){te=E},this.setTransparentSort=function(E){re=E},this.getClearColor=function(E){return E.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(E=!0,z=!0,Z=!0){let J=0;if(E){let O=!1;if(L!==null){let pe=L.texture.format;O=pe===ju||pe===Ju||pe===Zu}if(O){let pe=L.texture.type,Ae=pe===ds||pe===_r||pe===fa||pe===lo||pe===qu||pe===$u,Ce=Ye.getClearColor(),Re=Ye.getClearAlpha(),Ve=Ce.r,et=Ce.g,Fe=Ce.b;Ae?(g[0]=Ve,g[1]=et,g[2]=Fe,g[3]=Re,W.clearBufferuiv(W.COLOR,0,g)):(A[0]=Ve,A[1]=et,A[2]=Fe,A[3]=Re,W.clearBufferiv(W.COLOR,0,A))}else J|=W.COLOR_BUFFER_BIT}z&&(J|=W.DEPTH_BUFFER_BIT),Z&&(J|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ie.dispose(),ft.dispose(),Ge.dispose(),w.dispose(),K.dispose(),ie.dispose(),It.dispose(),H.dispose(),He.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Qn),ee.removeEventListener("sessionend",ji),Ti.stop()};function oe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=Ft.autoReset,z=Le.enabled,Z=Le.autoUpdate,J=Le.needsUpdate,O=Le.type;Me(),Ft.autoReset=E,Le.enabled=z,Le.autoUpdate=Z,Le.needsUpdate=J,Le.type=O}function Ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function je(E){let z=E.target;z.removeEventListener("dispose",je),en(z)}function en(E){hn(E),Ge.remove(E)}function hn(E){let z=Ge.get(E).programs;z!==void 0&&(z.forEach(function(Z){He.releaseProgram(Z)}),E.isShaderMaterial&&He.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Z,J,O,pe){z===null&&(z=yt);let Ae=O.isMesh&&O.matrixWorld.determinant()<0,Ce=Wa(E,z,Z,J,O);Xe.setMaterial(J,Ae);let Re=Z.index,Ve=1;if(J.wireframe===!0){if(Re=ce.getWireframeAttribute(Z),Re===void 0)return;Ve=2}let et=Z.drawRange,Fe=Z.attributes.position,dt=et.start*Ve,_t=(et.start+et.count)*Ve;pe!==null&&(dt=Math.max(dt,pe.start*Ve),_t=Math.min(_t,(pe.start+pe.count)*Ve)),Re!==null?(dt=Math.max(dt,0),_t=Math.min(_t,Re.count)):Fe!=null&&(dt=Math.max(dt,0),_t=Math.min(_t,Fe.count));let kt=_t-dt;if(kt<0||kt===1/0)return;It.setup(O,J,Ce,Z,Re);let cn,Et=Pe;if(Re!==null&&(cn=ae.get(Re),Et=rt,Et.setIndex(cn)),O.isMesh)J.wireframe===!0?(Xe.setLineWidth(J.wireframeLinewidth*zt()),Et.setMode(W.LINES)):Et.setMode(W.TRIANGLES);else if(O.isLine){let De=J.linewidth;De===void 0&&(De=1),Xe.setLineWidth(De*zt()),O.isLineSegments?Et.setMode(W.LINES):O.isLineLoop?Et.setMode(W.LINE_LOOP):Et.setMode(W.LINE_STRIP)}else O.isPoints?Et.setMode(W.POINTS):O.isSprite&&Et.setMode(W.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Et.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Et.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let De=O._multiDrawStarts,Xn=O._multiDrawCounts,Tt=O._multiDrawCount,jn=Re?ae.get(Re).bytesPerElement:1,es=Ge.get(J).currentProgram.getUniforms();for(let nn=0;nn<Tt;nn++)es.setValue(W,"_gl_DrawID",nn),Et.render(De[nn]/jn,Xn[nn])}else if(O.isInstancedMesh)Et.renderInstances(dt,kt,O.count);else if(Z.isInstancedBufferGeometry){let De=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Xn=Math.min(Z.instanceCount,De);Et.renderInstances(dt,kt,Xn)}else Et.render(dt,kt)};function Rt(E,z,Z){E.transparent===!0&&E.side===Lt&&E.forceSinglePass===!1?(E.side=gn,E.needsUpdate=!0,lr(E,z,Z),E.side=Gi,E.needsUpdate=!0,lr(E,z,Z),E.side=Lt):lr(E,z,Z)}this.compile=function(E,z,Z=null){Z===null&&(Z=E),p=ft.get(Z),p.init(z),M.push(p),Z.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==Z&&E.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let J=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let pe=O.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let Ce=pe[Ae];Rt(Ce,Z,O),J.add(Ce)}else Rt(pe,Z,O),J.add(pe)}),M.pop(),p=null,J},this.compileAsync=function(E,z,Z=null){let J=this.compile(E,z,Z);return new Promise(O=>{function pe(){if(J.forEach(function(Ae){Ge.get(Ae).currentProgram.isReady()&&J.delete(Ae)}),J.size===0){O(E);return}setTimeout(pe,10)}ut.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Wn=null;function Ei(E){Wn&&Wn(E)}function Qn(){Ti.stop()}function ji(){Ti.start()}let Ti=new wm;Ti.setAnimationLoop(Ei),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(E){Wn=E,ee.setAnimationLoop(E),E===null?Ti.stop():Ti.start()},ee.addEventListener("sessionstart",Qn),ee.addEventListener("sessionend",ji),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(z),z=ee.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,z,L),p=ft.get(E,M.length),p.init(z),M.push(p),_e.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Y.setFromProjectionMatrix(_e),ue=this.localClippingEnabled,$=me.init(this.clippingPlanes,ue),m=Ie.get(E,x.length),m.init(),x.push(m),ee.enabled===!0&&ee.isPresenting===!0){let pe=v.xr.getDepthSensingMesh();pe!==null&&zo(pe,z,-1/0,v.sortObjects)}zo(E,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(te,re),st=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,st&&Ye.addToRenderList(m,E),this.info.render.frame++,$===!0&&me.beginShadows();let Z=p.state.shadowsArray;Le.render(Z,E,z),$===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,O=m.transmissive;if(p.setupLights(),z.isArrayCamera){let pe=z.cameras;if(O.length>0)for(let Ae=0,Ce=pe.length;Ae<Ce;Ae++){let Re=pe[Ae];Va(J,O,E,Re)}st&&Ye.render(E);for(let Ae=0,Ce=pe.length;Ae<Ce;Ae++){let Re=pe[Ae];Ga(m,E,Re,Re.viewport)}}else O.length>0&&Va(J,O,E,z),st&&Ye.render(E),Ga(m,E,z);L!==null&&(D.updateMultisampleRenderTarget(L),D.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(v,E,z),It.resetDefaultState(),_=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],$===!0&&me.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function zo(E,z,Z,J){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){J&&Qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);let Ae=ie.update(E),Ce=E.material;Ce.visible&&m.push(E,Ae,Ce,Z,Qe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){let Ae=ie.update(E),Ce=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Qe.copy(E.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Qe.copy(Ae.boundingSphere.center)),Qe.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(Ce)){let Re=Ae.groups;for(let Ve=0,et=Re.length;Ve<et;Ve++){let Fe=Re[Ve],dt=Ce[Fe.materialIndex];dt&&dt.visible&&m.push(E,Ae,dt,Z,Qe.z,Fe)}}else Ce.visible&&m.push(E,Ae,Ce,Z,Qe.z,null)}}let pe=E.children;for(let Ae=0,Ce=pe.length;Ae<Ce;Ae++)zo(pe[Ae],z,Z,J)}function Ga(E,z,Z,J){let O=E.opaque,pe=E.transmissive,Ae=E.transparent;p.setupLightsView(Z),$===!0&&me.setGlobalState(v.clippingPlanes,Z),J&&Xe.viewport(I.copy(J)),O.length>0&&Rs(O,z,Z),pe.length>0&&Rs(pe,z,Z),Ae.length>0&&Rs(Ae,z,Z),Xe.buffers.depth.setTest(!0),Xe.buffers.depth.setMask(!0),Xe.buffers.color.setMask(!0),Xe.setPolygonOffset(!1)}function Va(E,z,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new ps(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?ya:ds,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let pe=p.state.transmissionRenderTarget[J.id],Ae=J.viewport||I;pe.setSize(Ae.z,Ae.w);let Ce=v.getRenderTarget();v.setRenderTarget(pe),v.getClearColor(F),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),st&&Ye.render(Z);let Re=v.toneMapping;v.toneMapping=Os;let Ve=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),$===!0&&me.setGlobalState(v.clippingPlanes,J),Rs(E,Z,J),D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe),ut.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Fe=0,dt=z.length;Fe<dt;Fe++){let _t=z[Fe],kt=_t.object,cn=_t.geometry,Et=_t.material,De=_t.group;if(Et.side===Lt&&kt.layers.test(J.layers)){let Xn=Et.side;Et.side=gn,Et.needsUpdate=!0,Go(kt,Z,J,cn,Et,De),Et.side=Xn,Et.needsUpdate=!0,et=!0}}et===!0&&(D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe))}v.setRenderTarget(Ce),v.setClearColor(F,q),Ve!==void 0&&(J.viewport=Ve),v.toneMapping=Re}function Rs(E,z,Z){let J=z.isScene===!0?z.overrideMaterial:null;for(let O=0,pe=E.length;O<pe;O++){let Ae=E[O],Ce=Ae.object,Re=Ae.geometry,Ve=J===null?Ae.material:J,et=Ae.group;Ce.layers.test(Z.layers)&&Go(Ce,z,Z,Re,Ve,et)}}function Go(E,z,Z,J,O,pe){E.onBeforeRender(v,z,Z,J,O,pe),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,z,Z,J,E,pe),O.transparent===!0&&O.side===Lt&&O.forceSinglePass===!1?(O.side=gn,O.needsUpdate=!0,v.renderBufferDirect(Z,z,J,O,E,pe),O.side=Gi,O.needsUpdate=!0,v.renderBufferDirect(Z,z,J,O,E,pe),O.side=Lt):v.renderBufferDirect(Z,z,J,O,E,pe),E.onAfterRender(v,z,Z,J,O,pe)}function lr(E,z,Z){z.isScene!==!0&&(z=yt);let J=Ge.get(E),O=p.state.lights,pe=p.state.shadowsArray,Ae=O.state.version,Ce=He.getParameters(E,O.state,pe,z,Z),Re=He.getProgramCacheKey(Ce),Ve=J.programs;J.environment=E.isMeshStandardMaterial?z.environment:null,J.fog=z.fog,J.envMap=(E.isMeshStandardMaterial?K:w).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",je),Ve=new Map,J.programs=Ve);let et=Ve.get(Re);if(et!==void 0){if(J.currentProgram===et&&J.lightsStateVersion===Ae)return Lr(E,Ce),et}else Ce.uniforms=He.getUniforms(E),E.onBeforeCompile(Ce,v),et=He.acquireProgram(Ce,Re),Ve.set(Re,et),J.uniforms=Ce.uniforms;let Fe=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=me.uniform),Lr(E,Ce),J.needsLights=Qa(E),J.lightsStateVersion=Ae,J.needsLights&&(Fe.ambientLightColor.value=O.state.ambient,Fe.lightProbe.value=O.state.probe,Fe.directionalLights.value=O.state.directional,Fe.directionalLightShadows.value=O.state.directionalShadow,Fe.spotLights.value=O.state.spot,Fe.spotLightShadows.value=O.state.spotShadow,Fe.rectAreaLights.value=O.state.rectArea,Fe.ltc_1.value=O.state.rectAreaLTC1,Fe.ltc_2.value=O.state.rectAreaLTC2,Fe.pointLights.value=O.state.point,Fe.pointLightShadows.value=O.state.pointShadow,Fe.hemisphereLights.value=O.state.hemi,Fe.directionalShadowMap.value=O.state.directionalShadowMap,Fe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Fe.spotShadowMap.value=O.state.spotShadowMap,Fe.spotLightMatrix.value=O.state.spotLightMatrix,Fe.spotLightMap.value=O.state.spotLightMap,Fe.pointShadowMap.value=O.state.pointShadowMap,Fe.pointShadowMatrix.value=O.state.pointShadowMatrix),J.currentProgram=et,J.uniformsList=null,et}function Vo(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=so.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Lr(E,z){let Z=Ge.get(E);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Wa(E,z,Z,J,O){z.isScene!==!0&&(z=yt),D.resetTextureUnits();let pe=z.fog,Ae=J.isMeshStandardMaterial?z.environment:null,Ce=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Sn,Re=(J.isMeshStandardMaterial?K:w).get(J.envMap||Ae),Ve=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,et=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Fe=!!Z.morphAttributes.position,dt=!!Z.morphAttributes.normal,_t=!!Z.morphAttributes.color,kt=Os;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(kt=v.toneMapping);let cn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Et=cn!==void 0?cn.length:0,De=Ge.get(J),Xn=p.state.lights;if($===!0&&(ue===!0||E!==y)){let V=E===y&&J.id===_;me.setState(J,E,V)}let Tt=!1;J.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Xn.state.version||De.outputColorSpace!==Ce||O.isBatchedMesh&&De.batching===!1||!O.isBatchedMesh&&De.batching===!0||O.isBatchedMesh&&De.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&De.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&De.instancing===!1||!O.isInstancedMesh&&De.instancing===!0||O.isSkinnedMesh&&De.skinning===!1||!O.isSkinnedMesh&&De.skinning===!0||O.isInstancedMesh&&De.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&De.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&De.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&De.instancingMorph===!1&&O.morphTexture!==null||De.envMap!==Re||J.fog===!0&&De.fog!==pe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==me.numPlanes||De.numIntersection!==me.numIntersection)||De.vertexAlphas!==Ve||De.vertexTangents!==et||De.morphTargets!==Fe||De.morphNormals!==dt||De.morphColors!==_t||De.toneMapping!==kt||De.morphTargetsCount!==Et)&&(Tt=!0):(Tt=!0,De.__version=J.version);let jn=De.currentProgram;Tt===!0&&(jn=lr(J,z,O));let es=!1,nn=!1,cr=!1,Gt=jn.getUniforms(),Ci=De.uniforms;if(Xe.useProgram(jn.program)&&(es=!0,nn=!0,cr=!0),J.id!==_&&(_=J.id,nn=!0),es||y!==E){Xe.buffers.depth.getReversed()?(se.copy(E.projectionMatrix),K0(se),Z0(se),Gt.setValue(W,"projectionMatrix",se)):Gt.setValue(W,"projectionMatrix",E.projectionMatrix),Gt.setValue(W,"viewMatrix",E.matrixWorldInverse);let j=Gt.map.cameraPosition;j!==void 0&&j.setValue(W,Te.setFromMatrixPosition(E.matrixWorld)),ct.logarithmicDepthBuffer&&Gt.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Gt.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,nn=!0,cr=!0)}if(O.isSkinnedMesh){Gt.setOptional(W,O,"bindMatrix"),Gt.setOptional(W,O,"bindMatrixInverse");let V=O.skeleton;V&&(V.boneTexture===null&&V.computeBoneTexture(),Gt.setValue(W,"boneTexture",V.boneTexture,D))}O.isBatchedMesh&&(Gt.setOptional(W,O,"batchingTexture"),Gt.setValue(W,"batchingTexture",O._matricesTexture,D),Gt.setOptional(W,O,"batchingIdTexture"),Gt.setValue(W,"batchingIdTexture",O._indirectTexture,D),Gt.setOptional(W,O,"batchingColorTexture"),O._colorsTexture!==null&&Gt.setValue(W,"batchingColorTexture",O._colorsTexture,D));let R=Z.morphAttributes;if((R.position!==void 0||R.normal!==void 0||R.color!==void 0)&&qe.update(O,Z,jn),(nn||De.receiveShadow!==O.receiveShadow)&&(De.receiveShadow=O.receiveShadow,Gt.setValue(W,"receiveShadow",O.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Ci.envMap.value=Re,Ci.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&z.environment!==null&&(Ci.envMapIntensity.value=z.environmentIntensity),nn&&(Gt.setValue(W,"toneMappingExposure",v.toneMappingExposure),De.needsLights&&Hc(Ci,cr),pe&&J.fog===!0&&ye.refreshFogUniforms(Ci,pe),ye.refreshMaterialUniforms(Ci,J,U,k,p.state.transmissionRenderTarget[E.id]),so.upload(W,Vo(De),Ci,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(so.upload(W,Vo(De),Ci,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Gt.setValue(W,"center",O.center),Gt.setValue(W,"modelViewMatrix",O.modelViewMatrix),Gt.setValue(W,"normalMatrix",O.normalMatrix),Gt.setValue(W,"modelMatrix",O.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let V=J.uniformsGroups;for(let j=0,X=V.length;j<X;j++){let ve=V[j];H.update(ve,jn),H.bind(ve,jn)}}return jn}function Hc(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Qa(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,z,Z){Ge.get(E.texture).__webglTexture=z,Ge.get(E.depthTexture).__webglTexture=Z;let J=Ge.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){let Z=Ge.get(E);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Z=0){L=E,b=z,C=Z;let J=!0,O=null,pe=!1,Ae=!1;if(E){let Re=Ge.get(E);if(Re.__useDefaultFramebuffer!==void 0)Xe.bindFramebuffer(W.FRAMEBUFFER,null),J=!1;else if(Re.__webglFramebuffer===void 0)D.setupRenderTarget(E);else if(Re.__hasExternalTextures)D.rebindTextures(E,Ge.get(E.texture).__webglTexture,Ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Fe=E.depthTexture;if(Re.__boundDepthTexture!==Fe){if(Fe!==null&&Ge.has(Fe)&&(E.width!==Fe.image.width||E.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(E)}}let Ve=E.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ae=!0);let et=Ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(et[z])?O=et[z][Z]:O=et[z],pe=!0):E.samples>0&&D.useMultisampledRTT(E)===!1?O=Ge.get(E).__webglMultisampledFramebuffer:Array.isArray(et)?O=et[Z]:O=et,I.copy(E.viewport),B.copy(E.scissor),N=E.scissorTest}else I.copy(fe).multiplyScalar(U).floor(),B.copy(ze).multiplyScalar(U).floor(),N=ne;if(Xe.bindFramebuffer(W.FRAMEBUFFER,O)&&J&&Xe.drawBuffers(E,O),Xe.viewport(I),Xe.scissor(B),Xe.setScissorTest(N),pe){let Re=Ge.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,Re.__webglTexture,Z)}else if(Ae){let Re=Ge.get(E.texture),Ve=z||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Re.__webglTexture,Z||0,Ve)}_=-1},this.readRenderTargetPixels=function(E,z,Z,J,O,pe,Ae){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce){Xe.bindFramebuffer(W.FRAMEBUFFER,Ce);try{let Re=E.texture,Ve=Re.format,et=Re.type;if(!ct.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-J&&Z>=0&&Z<=E.height-O&&W.readPixels(z,Z,J,O,Je.convert(Ve),Je.convert(et),pe)}finally{let Re=L!==null?Ge.get(L).__webglFramebuffer:null;Xe.bindFramebuffer(W.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(E,z,Z,J,O,pe,Ae){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ce=Ce[Ae]),Ce){let Re=E.texture,Ve=Re.format,et=Re.type;if(!ct.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-J&&Z>=0&&Z<=E.height-O){Xe.bindFramebuffer(W.FRAMEBUFFER,Ce);let Fe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Fe),W.bufferData(W.PIXEL_PACK_BUFFER,pe.byteLength,W.STREAM_READ),W.readPixels(z,Z,J,O,Je.convert(Ve),Je.convert(et),0);let dt=L!==null?Ge.get(L).__webglFramebuffer:null;Xe.bindFramebuffer(W.FRAMEBUFFER,dt);let _t=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await $0(W,_t,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Fe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,pe),W.deleteBuffer(Fe),W.deleteSync(_t),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,Z=0){E.isTexture!==!0&&(na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);let J=Math.pow(2,-Z),O=Math.floor(E.image.width*J),pe=Math.floor(E.image.height*J),Ae=z!==null?z.x:0,Ce=z!==null?z.y:0;D.setTexture2D(E,0),W.copyTexSubImage2D(W.TEXTURE_2D,Z,0,0,Ae,Ce,O,pe),Xe.unbindTexture()},this.copyTextureToTexture=function(E,z,Z=null,J=null,O=0){E.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],z=arguments[2],O=arguments[3]||0,Z=null);let pe,Ae,Ce,Re,Ve,et,Fe,dt,_t,kt=E.isCompressedTexture?E.mipmaps[O]:E.image;Z!==null?(pe=Z.max.x-Z.min.x,Ae=Z.max.y-Z.min.y,Ce=Z.isBox3?Z.max.z-Z.min.z:1,Re=Z.min.x,Ve=Z.min.y,et=Z.isBox3?Z.min.z:0):(pe=kt.width,Ae=kt.height,Ce=kt.depth||1,Re=0,Ve=0,et=0),J!==null?(Fe=J.x,dt=J.y,_t=J.z):(Fe=0,dt=0,_t=0);let cn=Je.convert(z.format),Et=Je.convert(z.type),De;z.isData3DTexture?(D.setTexture3D(z,0),De=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(D.setTexture2DArray(z,0),De=W.TEXTURE_2D_ARRAY):(D.setTexture2D(z,0),De=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);let Xn=W.getParameter(W.UNPACK_ROW_LENGTH),Tt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),jn=W.getParameter(W.UNPACK_SKIP_PIXELS),es=W.getParameter(W.UNPACK_SKIP_ROWS),nn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,kt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,kt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Re),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ve),W.pixelStorei(W.UNPACK_SKIP_IMAGES,et);let cr=E.isDataArrayTexture||E.isData3DTexture,Gt=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Ci=Ge.get(E),R=Ge.get(z),V=Ge.get(Ci.__renderTarget),j=Ge.get(R.__renderTarget);Xe.bindFramebuffer(W.READ_FRAMEBUFFER,V.__webglFramebuffer),Xe.bindFramebuffer(W.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let X=0;X<Ce;X++)cr&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.get(E).__webglTexture,O,et+X),E.isDepthTexture?(Gt&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.get(z).__webglTexture,O,_t+X),W.blitFramebuffer(Re,Ve,pe,Ae,Fe,dt,pe,Ae,W.DEPTH_BUFFER_BIT,W.NEAREST)):Gt?W.copyTexSubImage3D(De,O,Fe,dt,_t+X,Re,Ve,pe,Ae):W.copyTexSubImage2D(De,O,Fe,dt,_t+X,Re,Ve,pe,Ae);Xe.bindFramebuffer(W.READ_FRAMEBUFFER,null),Xe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Gt?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(De,O,Fe,dt,_t,pe,Ae,Ce,cn,Et,kt.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(De,O,Fe,dt,_t,pe,Ae,Ce,cn,kt.data):W.texSubImage3D(De,O,Fe,dt,_t,pe,Ae,Ce,cn,Et,kt):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,O,Fe,dt,pe,Ae,cn,Et,kt.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,O,Fe,dt,kt.width,kt.height,cn,kt.data):W.texSubImage2D(W.TEXTURE_2D,O,Fe,dt,pe,Ae,cn,Et,kt);W.pixelStorei(W.UNPACK_ROW_LENGTH,Xn),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Tt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,jn),W.pixelStorei(W.UNPACK_SKIP_ROWS,es),W.pixelStorei(W.UNPACK_SKIP_IMAGES,nn),O===0&&z.generateMipmaps&&W.generateMipmap(De),Xe.unbindTexture()},this.copyTextureToTexture3D=function(E,z,Z=null,J=null,O=0){return E.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,E=arguments[2],z=arguments[3],O=arguments[4]||0),na('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,Z,J,O)},this.initRenderTarget=function(E){Ge.get(E).__webglFramebuffer===void 0&&D.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?D.setTextureCube(E,0):E.isData3DTexture?D.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?D.setTexture2DArray(E,0):D.setTexture2D(E,0),Xe.unbindTexture()},this.resetState=function(){b=0,C=0,L=null,Xe.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Gl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vl=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kn=new P,Mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Li(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$n=class extends Yn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,$o=new P,$r=new P,Kr=new P,Zr=new Se,Ko=new Se,Rm=new $e,ml=new P,Zo=new P,gl=new P,Fp=new Se,gh=new Se,kp=new Se,ri=class extends Qt{constructor(e=new $n){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new Yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vo(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Mr(n,3,0,!1)),qr.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=qr,this.material=e,this.center=new Se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),Rm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-Kr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Al(ml.set(-.5,-.5,0),Kr,o,$r,s,r),Al(Zo.set(.5,-.5,0),Kr,o,$r,s,r),Al(gl.set(.5,.5,0),Kr,o,$r,s,r),Fp.set(0,0),gh.set(1,0),kp.set(1,1);let a=e.ray.intersectTriangle(ml,Zo,gl,!1,$o);if(a===null&&(Al(Zo.set(-.5,.5,0),Kr,o,$r,s,r),gh.set(0,1),a=e.ray.intersectTriangle(ml,gl,Zo,!1,$o),a===null))return;let l=e.ray.origin.distanceTo($o);l<e.near||l>e.far||t.push({distance:l,point:$o.clone(),uv:Us.getInterpolation($o,ml,Zo,gl,Fp,gh,kp,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Al(i,e,t,n,s,r){Zr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ko.x=r*Zr.x-s*Zr.y,Ko.y=s*Zr.x+r*Zr.y):Ko.copy(Zr),i.copy(e),i.x+=Ko.x,i.y+=Ko.y,i.applyMatrix4(Rm)}var Op=new P,Hp=new Mt,zp=new Mt,Q_=new P,Gp=new $e,vl=new P,Ah=new ii,Vp=new $e,vh=new po,xo=class extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hd,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vl),this.boundingBox.expandByPoint(vl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vl),this.boundingSphere.expandByPoint(vl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ah.copy(this.boundingSphere),Ah.applyMatrix4(s),e.ray.intersectsSphere(Ah)!==!1&&(Vp.copy(s).invert(),vh.copy(e.ray).applyMatrix4(Vp),!(this.boundingBox!==null&&vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Hp.fromBufferAttribute(s.attributes.skinIndex,e),zp.fromBufferAttribute(s.attributes.skinWeight,e),Op.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=zp.getComponent(r);if(o!==0){let a=Hp.getComponent(r);Gp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Q_.copy(Op).applyMatrix4(Gp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ma=class extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ms=class extends wn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Fn,h=Fn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wp=new $e,X_=new $e,Wl=class i{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:X_;Wp.multiplyMatrices(a,t[r]),Wp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ms(t,e,e,Un,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ma),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Bi=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new $e,Qp=new $e,xl=[],Xp=new gi,Y_=new $e,Jo=new ke,jo=new ii,Vi=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Y_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),Xp.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),jo.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),e.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),Qp.multiplyMatrices(n,Jr),Jo.matrixWorld=Qp,Jo.raycast(e,xl);for(let o=0,a=xl.length;o<a;o++){let l=xl[o];l.instanceId=r,l.object=this,t.push(l)}xl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ms(new Float32Array(s*this.count),s,this.count,Ku,ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var zs=class extends Yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ql=new P,Xl=new P,Yp=new $e,ea=new po,yl=new ii,xh=new P,qp=new P,Gs=class extends Qt{constructor(e=new Yt,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ql.fromBufferAttribute(t,s-1),Xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ql.distanceTo(Xl);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,e.ray.intersectsSphere(yl)===!1)return;Yp.copy(s).invert(),ea.copy(e.ray).applyMatrix4(Yp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let A=d,m=g-1;A<m;A+=c){let p=h.getX(A),x=h.getX(A+1),M=_l(this,e,ea,l,p,x);M&&t.push(M)}if(this.isLineLoop){let A=h.getX(g-1),m=h.getX(d),p=_l(this,e,ea,l,A,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let A=d,m=g-1;A<m;A+=c){let p=_l(this,e,ea,l,A,A+1);p&&t.push(p)}if(this.isLineLoop){let A=_l(this,e,ea,l,g-1,d);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _l(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ql.fromBufferAttribute(o,s),Xl.fromBufferAttribute(o,r),t.distanceSqToSegment(Ql,Xl,xh,qp)>n)return;xh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xh);if(!(l<e.near||l>e.far))return{distance:l,point:qp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var $p=new P,Kp=new P,br=class extends Gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$p.fromBufferAttribute(t,s),Kp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$p.distanceTo(Kp);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yl=class extends Gs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ga=class extends Yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zp=new $e,wu=new po,Ml=new ii,bl=new P,ql=class extends Qt{constructor(e=new Yt,t=new ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,e.ray.intersectsSphere(Ml)===!1)return;Zp.copy(s).invert(),wu.copy(e.ray).applyMatrix4(Zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,A=d;g<A;g++){let m=c.getX(g);bl.fromBufferAttribute(u,m),Jp(bl,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,A=d;g<A;g++)bl.fromBufferAttribute(u,g),Jp(bl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jp(i,e,t,n,s,r,o){let a=wu.distanceSqToPoint(i);if(a<t){let l=new P;wu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yo=class extends wn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Se:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],o=[],a=new P,l=new $e;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Aa=class extends vi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Su=class extends Aa{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var wl=new P,yh=new nf,_h=new nf,Mh=new nf,Eu=class extends vi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(wl.subVectors(s[0],s[1]).add(s[0]),c=wl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),A=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);A<1e-4&&(A=1),g<1e-4&&(g=A),m<1e-4&&(m=A),yh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,A,m),_h.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,A,m),Mh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,A,m)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),_h.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Mh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(yh.calc(l),_h.calc(l),Mh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function q_(i,e){let t=1-i;return t*t*e}function $_(i,e){return 2*(1-i)*i*e}function K_(i,e){return i*i*e}function la(i,e,t,n){return q_(i,e)+$_(i,t)+K_(i,n)}function Z_(i,e){let t=1-i;return t*t*t*e}function J_(i,e){let t=1-i;return 3*t*t*i*e}function j_(i,e){return 3*(1-i)*i*i*e}function eM(i,e){return i*i*i*e}function ca(i,e,t,n,s){return Z_(i,e)+J_(i,t)+j_(i,n)+eM(i,s)}var $l=class extends vi{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tu=class extends vi{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y),ca(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends vi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends vi{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends vi{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ru=class extends vi{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y),la(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(jp(a,l.x,c.x,h.x,u.x),jp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},em=Object.freeze({__proto__:null,ArcCurve:Su,CatmullRomCurve3:Eu,CubicBezierCurve:$l,CubicBezierCurve3:Tu,EllipseCurve:Aa,LineCurve:Kl,LineCurve3:Cu,QuadraticBezierCurve:Zl,QuadraticBezierCurve3:Ru,SplineCurve:Jl}),Pu=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new em[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new em[s.type]().fromJSON(s))}return this}},Iu=class extends Pu{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Kl(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zl(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new $l(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Aa(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lu=class i extends Yt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new P,f=new Se,d=new P,g=new P,A=new P,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,A.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(A.x,A.y,A.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),l.push(d.x,d.y,d.z),A.copy(g)}for(let x=0;x<=t;x++){let M=n+x*h*s,v=Math.sin(M),T=Math.cos(M);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*T,o.push(u.x,u.y,u.z),f.x=x/t,f.y=b/(e.length-1),a.push(f.x,f.y);let C=l[3*b+0]*v,L=l[3*b+1],_=l[3*b+0]*T;c.push(C,L,_)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let v=M+x*e.length,T=v,b=v+e.length,C=v+e.length+1,L=v+1;r.push(T,b,L),r.push(C,L,b)}this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},jl=class i extends Lu{constructor(e=1,t=1,n=4,s=8){let r=new Iu;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Vs=class i extends Yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ni=class i extends Yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,A=[],m=n/2,p=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(d,2));function x(){let v=new P,T=new P,b=0,C=(t-e)/n;for(let L=0;L<=r;L++){let _=[],y=L/r,I=y*(t-e)+e;for(let B=0;B<=s;B++){let N=B/s,F=N*l+a,q=Math.sin(F),G=Math.cos(F);T.x=I*q,T.y=-y*n+m,T.z=I*G,u.push(T.x,T.y,T.z),v.set(q,C,G).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-y),_.push(g++)}A.push(_)}for(let L=0;L<s;L++)for(let _=0;_<r;_++){let y=A[_][L],I=A[_+1][L],B=A[_+1][L+1],N=A[_][L+1];(e>0||_!==0)&&(h.push(y,I,N),b+=3),(t>0||_!==r-1)&&(h.push(I,B,N),b+=3)}c.addGroup(p,b,0),p+=b}function M(v){let T=g,b=new Se,C=new P,L=0,_=v===!0?e:t,y=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let I=g;for(let B=0;B<=s;B++){let F=B/s*l+a,q=Math.cos(F),G=Math.sin(F);C.x=_*G,C.y=m*y,C.z=_*q,u.push(C.x,C.y,C.z),f.push(0,y,0),b.x=q*.5+.5,b.y=G*.5*y+.5,d.push(b.x,b.y),g++}for(let B=0;B<s;B++){let N=T+B,F=I+B;v===!0?h.push(F,F+1,N):h.push(F+1,F,N),L+=3}c.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class i extends Ni{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ui=class i extends Yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],g=[],A=[],m=[];for(let p=0;p<=n;p++){let x=[],M=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let b=T/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),A.push(f.x,f.y,f.z),m.push(b+v,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let M=h[p][x+1],v=h[p][x],T=h[p+1][x],b=h[p+1][x+1];(p!==0||o>0)&&d.push(M,v,b),(p!==n-1||l<Math.PI)&&d.push(v,T,b)}this.setIndex(d),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(A,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ke=class extends Yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vm,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends Ke{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Sl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function tm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Pm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Du=class extends Ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zd,endingEnd:zd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gd:r=e,a=2*t-n;break;case Vd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gd:o=e,l=2*n-t;break;case Vd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),A=g*g,m=A*g,p=-f*m+2*f*A-f*g,x=(1+f)*m+(-1.5-2*f)*A+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*A+.5*g,v=d*m-d*A;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+x*o[c+T]+M*o[l+T]+v*o[u+T];return r}},Bu=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Nu=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sl(t,this.TimeBufferType),this.values=Sl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sl(e.times,Array),values:Sl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Du(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case Vc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&tM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let A=t[u+g];if(A!==t[f+g]||A!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=uo;var Qs=class extends xi{constructor(e,t,n){super(e,t,n)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=ho;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends xi{};ec.prototype.ValueTypeName="color";var gs=class extends xi{};gs.prototype.ValueTypeName="number";var Uu=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},As=class extends xi{InterpolantFactoryMethodLinear(e){return new Uu(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends xi{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=ho;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends xi{};vs.prototype.ValueTypeName="vector";var tc=class{constructor(e="",t=-1,n=[],s=_0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Di(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(sM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(xi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=nM(l);l=tm(l,1,h),c=tm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new gs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,A){if(d.length!==0){let m=[],p=[];Pm(d,m,p,g),m.length!==0&&A.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let A=0;A<f[g].morphTargets.length;A++)d[f[g].morphTargets[A]]=-1;for(let A in d){let m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){let M=f[g];m.push(M.time),p.push(M.morphTarget===A?1:0)}s.push(new gs(".morphTargetInfluence["+A+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(vs,d+".position",f,"pos",s),n(As,d+".quaternion",f,"rot",s),n(vs,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function iM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gs;case"vector":case"vector2":case"vector3":case"vector4":return vs;case"color":return ec;case"quaternion":return As;case"bool":case"boolean":return Qs;case"string":return Xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function sM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=iM(i.type);if(i.times===void 0){let t=[],n=[];Pm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Fs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},rM=new Fu,xs=class{constructor(e){this.manager=e!==void 0?e:rM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},ku=class extends Error{constructor(e,t){super(e),this.response=t}},va=class extends xs{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:s});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=as[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,A=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:M,value:v})=>{if(M)p.close();else{A+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:A,total:d});for(let b=0,C=h.length;b<C;b++){let L=h[b];L.onProgress&&L.onProgress(T)}p.enqueue(v),x()}},M=>{p.error(M)})}}});return new Response(m)}else throw new ku(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Fs.add(e,c);let h=as[e];delete as[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=as[e];if(h===void 0)throw this.manager.itemError(e),c;delete as[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ou=class extends xs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=da("img");function l(){h(),Fs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ys=class extends xs{constructor(e){super(e)}load(e,t,n,s){let r=new wn,o=new Ou(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_o=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nc=class extends _o{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bh=new $e,nm=new P,im=new P,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pa,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(nm),im.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(im),t.updateMatrixWorld(),bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hu=class extends xa{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=fo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},sc=class extends _o{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Hu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},sm=new $e,ta=new P,wh=new P,zu=class extends xa{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ta.setFromMatrixPosition(e.matrixWorld),n.position.copy(ta),wh.copy(n.position),wh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wh),n.updateMatrixWorld(),s.makeTranslation(-ta.x,-ta.y,-ta.z),sm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sm)}},rc=class extends _o{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gu=class extends xa{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var oc=class extends xs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Fs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Fs.add(e,l),r.manager.itemStart(e)}};var sf="\\[\\]\\.:\\/",oM=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",aM="[^"+sf.replace("\\.","")+"]",lM=/((?:WC+[\/:])*)/.source.replace("WC",rf),cM=/(WCOD+)?/.source.replace("WCOD",aM),hM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),uM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),fM=new RegExp("^"+lM+cM+hM+uM+"$"),dM=["material","materials","bones","map"],Vu=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(oM,"")}static parseTrackName(e){let t=fM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Vu;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function _s(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Yt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Im(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let A=0;A<o[h].length;++A)d.push(o[h][A][f]);let g=Im(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Im(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let A=h.getComponent(f,g);a.setComponent(f+u,g,A)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function of(i,e){if(e===Am)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===_a||e===lc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===_a)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Oe=(i,e,t=0)=>new P(-e,t,-i),Ht=(i,e,t,n={})=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new yo(s);return r.colorSpace=rn,r.anisotropy=n.aniso||4,n.repeat&&(r.wrapS=r.wrapT=Hn,r.repeat.set(n.repeat[0],n.repeat[1])),r},Nt=(i,e)=>i+Math.random()*(e-i);function oi(i,e,t,n,s,r=[1,1],o=null){let a=[i,e,t,n].map(h=>Oe(h[0],h[1],h[2]||0)),l=new Yt;l.setAttribute("position",new lt([a[0],a[1],a[2],a[0],a[2],a[3]].flatMap(h=>[h.x,h.y,h.z]),3));let c=o?[o[0],o[1],o[2],o[0],o[2],o[3]]:[[0,0],[r[0],0],[r[0],r[1]],[0,0],[r[0],r[1]],[0,r[1]]];return l.setAttribute("uv",new lt(c.flat(),2)),l.computeVertexNormals(),new ke(l,s)}var lf=10;function pM(){let t="#ff0000",n="#00ff00",s="#0000ff",r="#000000",o="#ffffff",a=document.createElement("canvas");a.width=64*lf,a.height=128;let l=a.getContext("2d"),c=(g,A,m,p,x)=>{l.fillStyle=x,l.beginPath(),l.ellipse(g,A,m,p,0,0,7),l.fill()},h=(g,A,m,p,x)=>{l.fillStyle=x,l.fillRect(g,A,m,p)},u=(g,A,m,p)=>{let x=32-A/2,M=32+A/2;l.fillStyle=t,l.beginPath(),l.moveTo(x,g+6),l.quadraticCurveTo(x,g,x+6,g),l.lineTo(M-6,g),l.quadraticCurveTo(M,g,M,g+6),l.lineTo(32+p/2,m),l.lineTo(32-p/2,m),l.closePath(),l.fill()},f=(g,A,m)=>{c(32,g-3,A*1.05,A*1.1,m?t:s),m&&h(32-A*1.3,g-2,A*2.6,3,t),c(32,g+1,A*.9,A*1.05,n)};for(let g=0;g<lf;g++){if(l.save(),l.translate(g*64,0),l.beginPath(),l.rect(0,0,64,128),l.clip(),g===1&&l.transform(1,0,-.1,1,7,0),g<4||g===8)h(13,76,38,14,r),h(17,88,12,40,r),h(35,88,12,40,r),h(28,26,8,6,n),u(32,42,80,34),f(17,10,g===3),g===2&&h(35,58,6,8,o),g===8&&(l.clearRect(0,70,64,58),l.fillStyle=r,l.beginPath(),l.roundRect(6,68,52,36,14),l.fill(),h(10,100,44,28,r),h(12,30,9,14,t),h(43,30,9,14,t),h(17,20,7,10,n),h(40,20,7,10,n),h(22,12,20,14,r),h(28,16,6,6,o));else{if(h(20,70,11,57,r),h(33,70,11,57,r),h(29,26,6,6,n),u(31,34,72,26),f(18,8.5,g===7),g===5){let A="#8c0000";h(25,27,14,5,A),h(25,32,5,22,A),h(34,32,5,13,A);for(let m=35;m<52;m+=6)h(25,m,5,2,o);for(let m=35;m<44;m+=6)h(34,m,5,2,o)}g===6&&(h(13,6,7,28,t),h(44,6,7,28,t),c(16.5,6,4,4.5,n),c(47.5,6,4,4.5,n)),g===9&&(h(14,40,36,10,t),h(15,42,6,7,n),h(43,42,6,7,n))}l.restore()}let d=new yo(a);return d.colorSpace=bn,d.anisotropy=4,d}var dc={uSunE:{value:new P(0,0,1)},uLit:{value:new P(1,0,.5)}},Dm=`uniform vec3 uSunE, uLit;
float sRoof(vec3 p, vec3 L){ if (L.z < 0.002) return 1.0; float t = (28.4 - p.z) / L.z; if (t <= 0.0) return 0.0; vec2 q = p.xy + L.xy * t;
  float f = step(52.5, q.x) * step(-42.5, q.y) * step(q.y, 150.0);
  f = max(f, step(q.y, -20.5) * step(-41.5, q.x) * step(q.x, 74.5)); return max(f, step(125.5, q.y) * step(-41.5, q.x) * step(q.x, 74.5)); }
float standLight(vec3 p){
  float deep = max(clamp((p.x - 52.5) / 21.5, 0.0, 1.0) * step(39.0, p.x), max(clamp((-20.5 - p.y) / 21.5, 0.0, 1.0) * step(p.y, -7.0), clamp((p.y - 125.5) / 21.5, 0.0, 1.0) * step(112.0, p.y)));
  float ao = 1.0 - 0.3 * deep, day = ao * mix(mix(uLit.z, 1.0, 1.0 - sRoof(p, uSunE)), 0.86, uLit.y);
  float fl = 4.0 - sRoof(p, normalize(vec3(66.0, -36.0, 41.0) - p)) - sRoof(p, normalize(vec3(66.0, 141.0, 41.0) - p)) - sRoof(p, normalize(vec3(-66.0, -36.0, 41.0) - p)) - sRoof(p, normalize(vec3(-66.0, 141.0, 41.0) - p));
  return mix(day, ao * (0.55 + 0.225 * min(fl, 2.0)), uLit.x); }`,fc=i=>(i.onBeforeCompile=e=>{Object.assign(e.uniforms,dc),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec4 swp = modelMatrix * vec4(transformed, 1.0); vSE = vec3(-swp.z, -swp.x, swp.y); }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSE;
`+Dm).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= standLight(vSE);`)},i.customProgramCacheKey=()=>"standlit1",i);function mM(i){let e=s=>new ge(s),t={uTime:{value:0},uMove:{value:1},uGoalT:{value:-1},uMissT:{value:-1},uSkinA:{value:e("#f3cdb0")},uSkinB:{value:e("#4a2c19")},uHairA:{value:e("#120c09")},uHairB:{value:e("#b38a4d")},uGrey:{value:e("#9a9a9a")},uDark:{value:e("#1a1c22")},uWhite:{value:e("#eeeeee")}},n=new Ke({map:i,roughness:1,metalness:0,alphaTest:.5,side:Lt});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,dc),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMisc; attribute vec2 aExtra; attribute float aCheer; uniform float uTime, uMove, uGoalT, uMissT; varying vec4 vMisc; varying float vStand;
`+Dm).replace("#include <uv_vertex>",["#include <uv_vertex>","float phC = aMisc.z, gC = uGoalT < 0.0 ? 0.0 : smoothstep(phC * 0.5, phC * 0.5 + 0.3, uGoalT) * (1.0 - smoothstep(3.0 + phC * 1.5, 4.2 + phC * 1.5, uGoalT));","float mC = uMissT < 0.0 ? 0.0 : smoothstep(phC * 0.2, phC * 0.2 + 0.25, uMissT) * (1.0 - smoothstep(0.9 + phC * 0.6, 1.7 + phC * 0.6, uMissT));","float cheer = gC * aCheer, ooh = mC * aCheer, seatedC = step(aExtra.y, 0.4);","vMapUv.x = (vMapUv.x + mix(aExtra.x, 6.0, step(0.5, cheer))) / "+lf.toFixed(1)+"; vMisc = aMisc;"].join(`
`)).replace("#include <defaultnormal_vertex>","vec3 transformedNormal = normalize(vec3(0.0, 0.35, 1.0));").replace("#include <project_vertex>",["vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);","vec2 sc = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)) * mix(1.0, 1.346, cheer * seatedC); sc.y *= 1.0 + 0.1 * ooh * seatedC;","float ph = aMisc.z * 6.2832, mv = 0.2 + 0.8 * aExtra.y;","float sway = sin(uTime * (0.8 + aMisc.z * 0.7) + ph) * 0.04 * position.y * mv * uMove, bob = max(0.0, sin(uTime * 2.4 + ph * 3.0)) * 0.03 * aExtra.y * uMove + cheer * max(0.0, sin(uGoalT * 6.5 + ph)) * 0.18;","mvPosition.xy += vec2(position.x * sc.x + sway, position.y * sc.y + bob); gl_Position = projectionMatrix * mvPosition;","{ vec4 iw = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); vStand = standLight(vec3(-iw.z, -iw.x, iw.y + 0.8)); }"].join(`
`)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMisc; varying float vStand; uniform vec3 uSkinA, uSkinB, uHairA, uHairB, uGrey, uDark, uWhite;`).replace("#include <map_fragment>",["vec4 m = texture2D(map, vMapUv); if (m.a < 0.5) discard;","vec3 skin = mix(uSkinA, uSkinB, vMisc.x * vMisc.x), hair = mix(mix(uHairA, uHairB, min(vMisc.y, 1.0)), uGrey, step(1.15, vMisc.y));","vec3 col = vColor * m.r + skin * m.g + hair * m.b + uDark * max(0.0, 1.0 - m.r - m.g - m.b); col = mix(col, uWhite, step(1.5, m.r + m.g + m.b));","diffuseColor = vec4(col * vMisc.w * vStand, 1.0);"].join(`
`)).replace("#include <color_fragment>","")},{mat:n,U:t}}function Lm(i){let s=cf(i,"#30343d",.5),r=cf(s,"#000000",.35);return Ht(1024,64,(o,a,l)=>{o.fillStyle="#434955",o.fillRect(0,0,a,l),o.fillStyle="#20242b",o.fillRect(0,l-7,a,7);for(let c=0;c<32;c++){let h=c*32;if(c===15||c===16){o.fillStyle="#3a404b",o.fillRect(h,0,32,l),o.fillStyle="#5d636e",o.fillRect(h,0,32,3),o.fillStyle="#23272f",o.fillRect(h,l-7,32,3);continue}o.fillStyle=s,o.beginPath(),o.roundRect(h+3,4,26,32,5),o.fill(),o.fillStyle=r,o.fillRect(h+4,36,24,10)}},{repeat:[1,1],aniso:8})}var cf=(i,e,t)=>"#"+new ge(i).lerp(new ge(e),t).getHexString();function gM(i,e){return Ht(512,96,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s);let r=t.createLinearGradient(0,0,0,s);r.addColorStop(0,"rgba(255,255,255,.22)"),r.addColorStop(.3,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,n,s),t.shadowColor="rgba(255,255,255,.55)",t.shadowBlur=14,t.fillStyle="rgba(255,255,255,.94)",t.font="700 58px Oswald, Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e,n/2,s/2+2),t.shadowBlur=0,t.fillStyle="rgba(0,0,0,.16)";for(let o=0;o<s;o+=3)t.fillRect(0,o,n,1)})}function AM(i){return Ht(1360,2100,r=>{for(let l=0;l<105;l+=5)r.fillStyle=Math.floor(l/5)%2===0?i?"#3c9a49":"#3a9646":i?"#2f7f3b":"#2f823c",r.fillRect(0,2100-(l+5)*20,1360,101);for(let l=0;l<10;l++)l%2&&(r.fillStyle="rgba(255,255,255,.03)",r.fillRect(l*6.8*20,0,136,2100));for(let l=0;l<2600;l++){r.fillStyle=`rgba(${Math.random()<.5?"255,255,230":"0,20,0"},${Nt(.02,.06)})`;let c=Nt(.6,2.4)*20;r.beginPath(),r.ellipse(Nt(0,1360),Nt(0,2100),c,c*Nt(.5,1),0,0,7),r.fill()}for(let[l,c,h]of[[680,2040,140],[680,60,140],[680,1050,80]]){let u=r.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,"rgba(150,130,70,.42)"),u.addColorStop(1,"rgba(150,130,70,0)"),r.fillStyle=u,r.fillRect(l-h,c-h,2*h,2*h)}for(let l=0;l<70;l++){r.fillStyle=`rgba(120,95,50,${Nt(.06,.16)})`;let c=Nt(.25,.9)*20;r.beginPath(),r.ellipse(Nt(0,1360),Nt(0,2100),c,c*Nt(.5,1),Nt(0,3),0,7),r.fill()}for(let l=0;l<9e4;l++)r.fillStyle=Math.random()<.5?"rgba(210,240,180,.18)":"rgba(0,30,0,.2)",r.fillRect(Nt(0,1360),Nt(0,2100),1,Nt(2,5));let o=r.getImageData(0,0,1360,2100),a=o.data;for(let l=0;l<a.length;l+=4){let c=(Math.random()-.5)*20;a[l]+=c,a[l+1]+=c,a[l+2]+=c*.6}r.putImageData(o,0,0)},{aniso:16})}function vM(){return Ht(68,105,(i,e,t)=>{for(let n=0;n<105;n+=5)i.fillStyle=Math.floor(n/5)%2===0?"#a8a8a8":"#d8d8d8",i.fillRect(0,t-(n+5),e,6)},{aniso:1})}function xM(){let i=Ht(256,256,(e,t,n)=>{e.fillStyle="#808080",e.fillRect(0,0,t,n);for(let s=0;s<9e3;s++)e.fillStyle=`rgba(${Math.random()<.5?255:0},${Math.random()<.5?255:0},${Math.random()<.5?255:0},${Nt(.25,.6)})`,e.fillRect(Nt(0,t),Nt(0,n),1,Nt(1,4))},{repeat:[136,210],aniso:4});return i.colorSpace=bn,i}function yM(){let e=new Uint8Array(262144),t=(c,h)=>{let u=new Float32Array(65536);for(let[f,d]of c){let g=new Float32Array(f*f).map(()=>Math.random());for(let A=0;A<256;A++)for(let m=0;m<256;m++){let p=m*f/256,x=A*f/256,M=Math.floor(p),v=Math.floor(x),T=p-M,b=x-v,C=T*T*(3-2*T),L=b*b*(3-2*b),_=g[v*f+M],y=g[v*f+(M+1)%f],I=g[(v+1)%f*f+M],B=g[(v+1)%f*f+(M+1)%f],N=(_+(y-_)*C)*(1-L)+(I+(B-I)*C)*L;h&&(N=1-Math.abs(2*N-1)),u[A*256+m]+=N*d}}return u},n=c=>{let h=Array.from(c.keys()).sort((f,d)=>c[f]-c[d]),u=new Float32Array(c.length);return h.forEach((f,d)=>{u[f]=d/(c.length-1)}),u},s=t([[8,.5],[16,.27],[32,.15],[64,.08]],!1),r=t([[16,.55],[32,.3],[64,.15]],!0),o=n(s.map((c,h)=>c*.86+r[h]*.14)),a=n(r);for(let c=0;c<256*256;c++)e[c*4]=255*o[c],e[c*4+1]=255*a[c],e[c*4+2]=128,e[c*4+3]=255;let l=new ms(e,256,256,Un);return l.wrapS=l.wrapT=Hn,l.magFilter=Nn,l.minFilter=pi,l.generateMipmaps=!0,l.needsUpdate=!0,l}function _M(){let e=new Float32Array(4800),t=new Float32Array(800*2);for(let o=0;o<800;o++){let a=Nt(-8,8),l=Nt(-2.5,-18),c=Math.random(),h=.1+-l*.011;e.set([a,0,l,a-.03,-h,l],o*6),t[o*2]=t[o*2+1]=c}let n=new Yt;n.setAttribute("position",new Wt(e,3)),n.setAttribute("ph",new Wt(t,1));let s=new qn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"attribute float ph; uniform float t; varying float vz; void main(){ vec3 p = position; float h = 10.0; p.y += 5.0 - mod(ph * h + t * (9.0 + ph * 5.0), h); vz = -p.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",fragmentShader:"varying float vz; void main(){ float a = .3 * smoothstep(2.0, 4.5, vz) * (1.0 - smoothstep(12.0, 18.0, vz)); gl_FragColor = vec4(.82, .87, .96, a); }"}),r=new br(n,s);return r.frustumCulled=!1,r.renderOrder=6,r.visible=!1,r}function MM(i,e){let t=i==="night"||i==="half",n=i==="park",s=e==="rain",r=e==="dusk"&&!t,o={night:t,park:n,stands:!n,floods:t,crowd:i==="half"?.35:.93,stars:t&&!s,sun:!t&&!s,rain:s,wet:s,sky:["#04060b",null,"#1a2130"],hemi:["#c4d0e6","#1e3a22",.6],key:["#fff4dc",1.7,[66,-36,41],[0,20,0]],key2:["#eef0ff",1],key3:["#fff4dc",.55],fog:["#0b0f18",90,420],exposure:1.1,grass:"#2e7f3e",sunCol:"#fff6dc",cl:[.24,.18,1500,6,2],clLit:"#726c68",clDark:"#403c3a",glow:"#3a465e"};return t||Object.assign(o,{sky:["#3f82d2",null,"#c6e1f5"],hemi:["#d2e4ff","#4f7d3c",.8],key:["#fff1d6",2.6,[-40,-70,55],[0,45,0]],key2:["#dfe8ff",.35],key3:["#ffffff",.2],fog:["#b7d1e8",n?220:160,n?900:700],exposure:1,grass:n?"#3f7d37":"#2f8a40",cl:[.32,.14,1200,8,3.5],clLit:"#ffffff",clDark:"#9aa5b4",glow:"#000000"}),r&&Object.assign(o,{sky:["#4a4f8c","#e3875a","#f4c08c"],hemi:["#f2c4a4","#4a5a30",1.05],key:["#ffb878",2.4,[120,100,18],[0,45,0]],key2:["#9a8cd8",.45],key3:["#ffd0a0",.3],fog:["#d8a98a",130,650],exposure:1.05,sunCol:"#ffc080",cl:[.36,.14,1500,6,3.5],clLit:"#ffc08e",clDark:"#8a7894"}),s&&(t?Object.assign(o,{sky:["#05070a",null,"#121620"],hemi:["#a8b4c8","#1a2a1e",.55],fog:["#0b0f16",60,320],cl:[.9,.3,600,14,1.5],clLit:"#4c505a",clDark:"#2a2d34",glow:"#343c50"}):Object.assign(o,{sky:["#56636f",null,"#9ea9b4"],hemi:["#c8d0d8","#3e5a36",.9],key:["#e4eaf0",1.1,[-20,30,100],[0,45,0]],key2:["#d0d8e0",.3],key3:["#ffffff",.15],fog:["#8c98a4",90,420],exposure:1,cl:[.9,.3,650,14,1.5],clLit:"#a4adb6",clDark:"#5c646e"})),o.rim=t?s?1.5:1.2:0,o.spec=s?.3:r?.5:.2,o}var hf={value:1},uf={value:new ms(new Uint8Array([128,128,128,255]),1,1)},Bm={value:1};uf.value.needsUpdate=!0;new ys().loadAsync(new URL("grass_detail.jpg",import.meta.url).href).then(i=>{i.wrapS=i.wrapT=Hn,i.colorSpace=bn,i.anisotropy=16,uf.value=i}).catch(()=>{});var Nm={value:.2},af=i=>(i.onBeforeCompile=e=>{e.uniforms.uSat=hf,e.uniforms.uDet=uf,e.uniforms.uDetOn=Bm,e.uniforms.uSpec=Nm,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vDW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDW = (modelMatrix * vec4(transformed, 1.0)).xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSat; uniform sampler2D uDet; uniform float uDetOn; uniform float uSpec; varying vec2 vDW;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
{ vec3 gt = mix(vec3(1.0), diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), 1e-3), .6) * uSpec; reflectedLight.directSpecular *= gt; reflectedLight.indirectSpecular *= gt; }`).replace("#include <color_fragment>",`#include <color_fragment>
{ float l = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat); }
diffuseColor.rgb *= mix(1.0, 2.0 * texture2D(uDet, vDW * 1.0).r, uDetOn);`)},i.customProgramCacheKey=()=>"sat3dh",i);function Um(i,e,t={}){let n=e.ta?e.ta[2].shirt:"#d62f2a",s=e.td?e.td[2].shirt:"#1f5fd6",r=new Vt;i.add(r);let o={top:{value:new ge("#04060b")},mid:{value:new ge("#0f131d")},bot:{value:new ge("#1a2130")},uNoise:{value:yM()},uTime:{value:0},uSun:{value:new P(0,1,0)},uSunCol:{value:new ge("#fff6dc")},uSunOn:{value:0},uCl:{value:new Mt(.3,.3,1500,6)},uClLit:{value:new ge("#ffffff")},uClDark:{value:new ge("#9aa6b6")},uGlow:{value:new ge("#000000")},uStars:{value:0},uRelief:{value:6}},a=new qn({side:gn,depthWrite:!1,uniforms:o,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uClLit; uniform vec3 uClDark; uniform vec3 uGlow;
        uniform float uSunOn; uniform float uStars; uniform float uTime; uniform vec4 uCl; uniform float uRelief; uniform sampler2D uNoise; varying vec3 vW;
        float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main(){
          vec3 d = normalize(vW - cameraPosition); float y = d.y;
          vec3 c = mix(bot, mid, smoothstep(-0.05, 0.14, y)); c = mix(c, top, smoothstep(0.14, 0.55, y));
          float sd = max(dot(d, uSun), 0.0);
          c += uSunCol * (pow(sd, 14.0) * .1 + pow(sd, 90.0) * .28) * uSunOn;
          c += uGlow * exp(-max(y, 0.0) * 6.0);
          vec2 sp = vec2(atan(-d.x, -d.z), asin(clamp(y, -1.0, 1.0))) * 114.59, ce = floor(sp), f = fract(sp) - .5;
          float px = clamp(max(fwidth(sp.x), fwidth(sp.y)), .03, .25), hs = h21(ce), o1 = h21(ce + 17.3) - .5, o2 = h21(ce + 41.9) - .5;
          float star = step(.955, hs) * (hs - .955) / .045 * smoothstep(px * 1.4, 0.0, length(f - vec2(o1, o2) * .6)) * (.75 + .25 * sin(uTime * (2.0 + hs * 9.0) + hs * 70.0));
          // the cloud deck: each pixel's ray meets it at the cloud base, so clouds shrink and flatten toward the horizon. A cloud's thickness
          // (how far its density is over the cover line) is treated as its height, and the slope of that height lights it like relief: the
          // side toward the sun bright, the far side and the thick middle grey, so every cloud reads as a rounded heap
          float yc = max(y, .012), t0 = uCl.z / yc, th = 1.0 - uCl.x, e = .012;
          vec2 q = (cameraPosition.xz + d.xz * t0 + vec2(1.0, .35) * uTime * uCl.w) / 3500.0;
          float det = texture2D(uNoise, q * 2.7 + vec2(.13, .71)).g - .5;
          float D = texture2D(uNoise, q).r + det * .06, Dx = texture2D(uNoise, q + vec2(e, 0.0)).r + det * .06, Dz = texture2D(uNoise, q + vec2(0.0, e)).r + det * .06;
          float span = max(1.0 - th, .2), h = smoothstep(th, th + span, D), hx = smoothstep(th, th + span, Dx), hz = smoothstep(th, th + span, Dz);
          float rf = uRelief * (1.0 - .6 * smoothstep(.3, .8, y));   // overhead we see the flat base, so less relief
          vec3 N = normalize(vec3(-(hx - h) * rf, 1.0, -(hz - h) * rf)), L = normalize(vec3(uSun.x, max(uSun.y, .25), uSun.z));
          float lit = clamp(.68 + .5 * dot(N, L) - h * .3 * smoothstep(.15, .6, y), 0.0, 1.15);
          vec3 cc = mix(uClDark, uClLit, lit) + uSunCol * pow(sd, 10.0) * (1.0 - h) * .6 * uSunOn + uGlow * 1.6 * exp(-y * 4.0);
          float haze = 1.0 - exp(-t0 / 16000.0), a = smoothstep(th - uCl.y * .3, th + uCl.y, D) * smoothstep(0.0, 0.05, y) * (1.0 - haze * .8);
          c += vec3(.85, .9, 1.0) * star * uStars * smoothstep(.04, .3, y) * (1.0 - a);
          c = mix(c, cc, a);
          gl_FragColor = vec4(c, 1.0); }`}),l=new ke(new Ui(700,32,16),a);l.position.set(0,-40,0),r.add(l);let c=Ht(128,128,(R,V,j)=>{let X=R.createRadialGradient(64,64,2,64,64,64);X.addColorStop(0,"rgba(255,248,225,.9)"),X.addColorStop(.25,"rgba(255,240,210,.35)"),X.addColorStop(1,"rgba(255,240,210,0)"),R.fillStyle=X,R.fillRect(0,0,V,j)}),h=new ri(new $n({map:c,transparent:!0,opacity:.95,depthWrite:!1,fog:!1,blending:mi}));h.scale.set(140,140,1),r.add(h);let u=new ri(new $n({map:c,transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:mi}));u.scale.set(420,420,1),r.add(u);let f=xM(),d=f.clone();d.repeat.set(380,315),d.needsUpdate=!0;let g=af(new Ke({color:"#2e7f3e",roughness:.95,metalness:0,bumpMap:d,bumpScale:.35})),A=oi([-70,-7.5],[120,-7.5],[120,150],[-70,150],g);A.receiveShadow=!0,r.add(A);let m=oi([-70,-130],[400,-130],[400,260],[-70,260],af(new Ke({color:"#2e7f3e",roughness:1})));m.position.y=-.02,r.add(m);let p=vM();p.colorSpace=bn;let x=af(new Ke({map:AM(!0),roughness:1,roughnessMap:p,metalness:0,bumpMap:f,bumpScale:.35})),M=oi([-34,0,.01],[34,0,.01],[34,105,.01],[-34,105,.01],x);M.receiveShadow=!0,r.add(M);let v=Ht(256,256,(R,V,j)=>{R.fillStyle="#f7f7f7",R.fillRect(0,0,V,j);for(let X=0;X<9e3;X++)R.fillStyle=Math.random()<.5?"rgba(255,255,240,.55)":"rgba(0,40,0,.16)",R.fillRect(Nt(0,V),Nt(0,j),1,Nt(2,6))},{repeat:[68*2.2,105*2.2],aniso:8});v.colorSpace=bn;let T=oi([-34,0,.014],[34,0,.014],[34,105,.014],[-34,105,.014],new Xt({map:v,transparent:!0,blending:Il,depthWrite:!1}));r.add(T);{let R=v.image,V=R.getContext("2d").getImageData(0,0,R.width,R.height).data,j=[0,0,0];for(let Be=0;Be<V.length;Be+=4)j[0]+=V[Be],j[1]+=V[Be+1],j[2]+=V[Be+2];let X=V.length/4,ve=R.getContext("2d");ve.fillStyle=`rgb(${j.map(Be=>Math.round(Be/X)).join(",")})`,ve.fillRect(0,0,R.width,R.height),v.needsUpdate=!0}let b=[],C=.12,L=.02,_=[],y=[],I=[],B=[],N=0,F=(R,V,j,X)=>{let ve=j-R,Be=X-V,ot=Math.hypot(ve,Be)||1,At=-Be/ot,pt=ve/ot,Pt=Oe(At,pt,0),fn=At*C/2,We=pt*C/2;for(let[ht,yn,Zt]of[[R-fn,V-We,-1],[j-fn,X-We,-1],[j+fn,X+We,1],[R+fn,V+We,1]]){let sn=Oe(ht,yn,L);_.push(sn.x,sn.y,sn.z),y.push(Pt.x,Pt.y,Pt.z),I.push(Zt)}B.push(N,N+1,N+2,N,N+2,N+3),N+=4},q=(R,V,j,X,ve,Be=24)=>{for(let ot=0;ot<Be;ot++){let At=X+(ve-X)*ot/Be,pt=X+(ve-X)*(ot+1)/Be;F(R+j*Math.cos(At),V+j*Math.sin(At),R+j*Math.cos(pt),V+j*Math.sin(pt))}};F(-34,0,34,0),F(-34,105,34,105),F(-34,0,-34,105),F(34,0,34,105),F(-34,52.5,34,52.5);let G=new Ke({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1});for(let[R,V]of[[0,1],[105,-1]]){F(-20.16,R,-20.16,R+V*16.5),F(20.16,R,20.16,R+V*16.5),F(-20.16,R+V*16.5,20.16,R+V*16.5),F(-9.16,R,-9.16,R+V*5.5),F(9.16,R,9.16,R+V*5.5),F(-9.16,R+V*5.5,9.16,R+V*5.5),q(0,R+V*11,9.15,V>0?36.87*Math.PI/180:Math.PI+36.87*Math.PI/180,V>0?(36.87+106.26)*Math.PI/180:Math.PI+(36.87+106.26)*Math.PI/180,48);let j=new ke(new Vs(.11,20),G);j.position.copy(Oe(0,R+V*11,L)),j.rotation.x=-Math.PI/2,j.receiveShadow=!0,r.add(j)}q(0,52.5,9.15,0,Math.PI*2,96);{let R=new ke(new Vs(.11,20),G);R.position.copy(Oe(0,52.5,L)),R.rotation.x=-Math.PI/2,R.receiveShadow=!0,r.add(R)}q(-34,0,1,0,Math.PI/2,8),q(34,0,1,Math.PI/2,Math.PI,8),q(-34,105,1,-Math.PI/2,0,8),q(34,105,1,Math.PI,Math.PI*1.5,8);let k=new Yt;k.setAttribute("position",new lt(_,3)),k.setAttribute("normal",new lt(_.map((R,V)=>V%3===1?1:0),3)),k.setAttribute("aN",new lt(y,3)),k.setAttribute("aSide",new lt(I,1)),k.setIndex(B);let U={uViewH:{value:1500},uMinPx:{value:2},uHalf:{value:C/2}},te=new Ke({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1,side:Lt});te.onBeforeCompile=R=>{Object.assign(R.uniforms,U),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; attribute float aSide; uniform float uViewH, uMinPx, uHalf; varying float vCov;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec4 mv = modelViewMatrix * vec4(transformed, 1.0); float px = 2.0 * max(1.0, -mv.z) / (projectionMatrix[1][1] * uViewH); float hf = max(uHalf, uMinPx * px); transformed += aN * aSide * (hf - uHalf); vCov = uHalf / hf; }`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vCov;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vCov;`)},te.customProgramCacheKey=()=>"pitchlines";let re=new ke(k,te);re.receiveShadow=!0,re.frustumCulled=!1,re.renderOrder=1,r.add(re);let fe={uTime:{value:0},uGoalT:{value:-1},uFlagH:{value:new ge(n)},uFlagA:{value:new ge(s)}},ze=R=>{let V=new Ke({color:R||"#ffffff",roughness:.85,metalness:0,side:Lt});return V.onBeforeCompile=j=>{Object.assign(j.uniforms,fe),j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
attribute float aPh, aAmp, aTeam, aKind; attribute vec3 aAxis; uniform float uTime, uGoalT; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <begin_vertex>",["#include <begin_vertex>","float u = uv.x, g = uGoalT < 0.0 ? 0.0 : smoothstep(0.0, 0.3, uGoalT) * (1.0 - smoothstep(3.5, 5.0, uGoalT)), w = uTime * (6.0 + 3.0 * g) + aPh, A = aAmp * (1.0 + g);","transformed += objectNormal * (sin(u * 8.0 - w) * 0.06 + sin(u * 13.0 - w * 1.7) * 0.025) * u * A;","transformed += aAxis * sin(uTime * (1.5 + g) + aPh) * 0.15 * (0.5 + u) * step(-0.5, aKind);","vFuv = uv; vTeam = aTeam; vKind = aKind;"].join(`
`)),j.fragmentShader=j.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uFlagH, uFlagA; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <color_fragment>",`#include <color_fragment>
if (vKind > -0.5){ vec3 fc = mix(uFlagH, uFlagA, vTeam); if (vKind > 0.5) fc = mix(fc, vec3(0.95), step(0.5, fract(vFuv.x * 2.0))); diffuseColor.rgb = fc; } totalEmissiveRadiance += diffuseColor.rgb * 0.45;`)},V.customProgramCacheKey=()=>"flagcloth",V},ne=(R,V,j,X,ve,Be)=>{let ot=R.attributes.position.count,At=(pt,Pt=1)=>new lt(new Array(ot*Pt).fill(0).map((fn,We)=>Pt===1?pt:pt[We%3]),Pt);return R.setAttribute("aPh",At(V)),R.setAttribute("aAmp",At(j)),R.setAttribute("aTeam",At(X)),R.setAttribute("aKind",At(ve)),R.setAttribute("aAxis",At(Be,3)),R},Y=(R,V)=>{let j=new ke(new Ni(.02,.025,1.5,6),new Ke({color:"#e9e4d8"}));j.position.copy(Oe(R,V,.75)),r.add(j);let X=new an(.45,.3,8,4);V<50&&X.scale(-1,1,1);let ve=new ke(ne(X,Math.random()*6.28,1,0,-1,[0,0,0]),ze("#f2c21b"));ve.position.copy(Oe(R,V+(V>50?-.225:.225),1.32)),ve.frustumCulled=!1,r.add(ve)};Y(34,0),Y(34,105),Y(-34,105);let $=new Vt;r.add($);let ue=-7.5,se=-42,_e=150,Te=-41.5,Qe=74,yt=fc(new Ke({map:Lm(n),roughness:1,side:Lt})),st=fc(new Ke({color:"#3a4150",roughness:1,side:Lt})),zt=fc(new Ke({color:"#2a303c",roughness:1,side:Lt})),W=Ht(256,512,(R,V,j)=>{let X=R.createLinearGradient(0,j,0,0);X.addColorStop(0,"#454a53"),X.addColorStop(1,"#7c828c"),R.fillStyle=X,R.fillRect(0,0,V,j),R.fillStyle="rgba(30,34,41,.45)";for(let ve=0;ve<j;ve+=32)R.fillRect(0,ve,V,4);R.fillStyle="#9aa0a9",R.fillRect(0,0,9,j),R.fillStyle="#2a2e36",R.fillRect(9,0,3,j),R.fillStyle="#b9bdc4";for(let ve=64;ve<j;ve+=128)R.fillRect(122,ve,12,14)},{repeat:[1,1],aniso:8}),Ln=Ht(256,512,(R,V,j)=>{R.fillStyle="#000000",R.fillRect(0,0,V,j),R.fillStyle="#fff6e0";for(let X=64;X<j;X+=128)R.fillRect(123,X+1,10,12)},{aniso:8}),ut={uRoof:{value:new Se(.62,0)},uRoofGlow:{value:Ln}},ct=new Xt({map:W,side:Lt});ct.onBeforeCompile=R=>{Object.assign(R.uniforms,ut),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uRoof; uniform sampler2D uRoofGlow;`).replace("#include <opaque_fragment>",`outgoingLight = outgoingLight * uRoof.x + texture2D(uRoofGlow, vMapUv).rgb * uRoof.y;
#include <opaque_fragment>`)},ct.customProgramCacheKey=()=>"roof160";let Xe=new Ke({color:"#5d636e",roughness:.8,side:Lt}),Ft=fc(new Ke({map:Ht(64,64,(R,V,j)=>{let X=R.createLinearGradient(0,j,0,0);X.addColorStop(0,"#16181d"),X.addColorStop(1,"#050608"),R.fillStyle=X,R.fillRect(0,0,V,j),R.fillStyle="#5e646f",R.fillRect(0,0,6,j),R.fillRect(V-6,0,6,j),R.fillStyle="#80868f",R.fillRect(0,j-7,V,7)}),roughness:1,side:Lt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Ge=[],D=document.createElement("canvas");D.width=512*5,D.height=96;let w=new yo(D);w.colorSpace=rn,w.wrapS=Hn,w.anisotropy=8;let K=new Xt({map:w,color:new ge(.86,.86,.86),side:Lt}),ae=[],ce=[],ie=new Map,He=R=>{let V=ie.get(R);return V==null&&(V=Math.random(),ie.set(R,V)),V},ye=(R,V,j,X)=>X===0?V<-7.5-j||V>112.5+j:R>39.5+j,Ie=(R,V,j,X,ve,Be,ot,At)=>{let pt=Math.hypot(X-j,Be-ve),Pt=Math.round(pt/.85),fn=Math.hypot(V(0)[0]-R(0)[0],V(0)[1]-R(0)[1]),We=Math.round(fn/.5);for(let ht=0;ht<Pt;ht++){let yn=(ht+.3)/Pt,Zt=j+(X-j)*yn,sn=ve+(Be-ve)*yn,_n=R(Zt),ui=V(Zt);for(let hr=0;hr<We;hr++){let ts=(hr+.5)*fn/We,Xa=ts%16;if(Xa>7.4&&Xa<8.6||!ot&&Zt>7.2&&Zt<11.3&&ts%32>14.5&&ts%32<17.5)continue;let Ya=ts/fn,ur=_n[0]+(ui[0]-_n[0])*Ya,Dr=_n[1]+(ui[1]-_n[1])*Ya;if(ye(ur,Dr,Zt,At))continue;let St=Nt(-.11,.11),dn=Nt(-.05,.05);ce.push({x:ur+(At===0?dn:St),y:Dr+(At===0?St:dn),z:sn+Nt(-.03,.06),u:ts,len:fn,rf:(ht+.5)/Pt,upper:ot,stand:At,row:ht,r0:(He(At+"|"+ot+"|"+ht+"|"+Math.floor(ts/2.1))+Math.random()*.16)%1,r1:Math.random(),r2:Math.random()})}}return Pt},ft=(R,V,j)=>{let X=(We,ht,yn,Zt,sn,_n)=>$.add(oi([...R(We),yn],[...V(We),yn],[...V(ht),Zt],[...R(ht),Zt],sn,_n)),ve=Math.hypot(V(0)[0]-R(0)[0],V(0)[1]-R(0)[1]);X(0,0,0,1.1,st),X(0,18.5,1.1,12,yt,[ve/16,Ie(R,V,0,18.5,1.1,12,!1,j)]),X(18.5,20.5,12,13.5,zt),X(20.5,34.5,13.5,24,yt,[ve/16,Ie(R,V,20.5,34.5,13.5,24,!0,j)]),X(34.5,34.5,24,29.2,st);let Be=We=>j===0?[39.5+We,-7.5-We]:R(We),ot=We=>j===0?[39.5+We,112.5+We]:[39.5+We,V(We)[1]],At=We=>(j===0?We[1]:We[0])/12;$.add(oi([...Be(35),29.2],[...ot(35),29.2],[...ot(13),27.6],[...Be(13),27.6],ct,0,[[At(Be(35)),0],[At(ot(35)),0],[At(ot(13)),1],[At(Be(13)),1]])),$.add(oi([...Be(13),27.6],[...ot(13),27.6],[...ot(13),29.3],[...Be(13),29.3],Xe));let pt=(We,ht,yn)=>{let Zt=R(ht),sn=V(ht),_n=We/ve;return[Zt[0]+(sn[0]-Zt[0])*_n,Zt[1]+(sn[1]-Zt[1])*_n,yn]},Pt=We=>1.1+10.9*We/18.5;for(let We=16;We<ve-2;We+=32){let ht=pt(We,9.2,0);ye(ht[0],ht[1],9.2,j)||Ge.push(oi(pt(We-1.45,7.25,Pt(7.25)+.03),pt(We+1.45,7.25,Pt(7.25)+.03),pt(We+1.45,11.25,Pt(11.25)+.03),pt(We-1.45,11.25,Pt(11.25)+.03),Ft).geometry)}let fn=j!==2;for(let We=0,ht=j*2;We+6.8<=ve;We+=7,ht++){let yn=pt(We+3.5,19.3,0);if(ye(yn[0],yn[1],19.3,j)||ye(...pt(We+.1,19.3,0).slice(0,2),19.3,j)||ye(...pt(We+6.9,19.3,0).slice(0,2),19.3,j))continue;let Zt=oi(pt(We,18.45,12.5),pt(We+7,18.45,12.5),pt(We+7,18.45,13.9),pt(We,18.45,13.9),K).geometry,sn=Zt.attributes.uv,_n=ht%5;for(let ui=0;ui<sn.count;ui++)sn.setX(ui,(_n+(fn?1-sn.getX(ui):sn.getX(ui)))/5);ae.push(Zt)}};ft(R=>[39.5+R,se],R=>[39.5+R,_e],0),ft(R=>[Te,ue-R],R=>[Qe,ue-R],1),ft(R=>[Te,112.5+R],R=>[Qe,112.5+R],2),$.add(new ke(_s(Ge),Ft));let me=new Ke({color:"#b8c8d8",roughness:.15,metalness:0,transparent:!0,opacity:.32,side:Lt,depthWrite:!1}),Le=new Ke({color:"#1d222c",roughness:.7}),Ye=new Ke({color:"#262c38",roughness:.9}),qe=(R,V,j,X)=>ce.push(Object.assign({x:R,y:V,z:j,u:0,len:1,rf:0,upper:!1,stand:9,row:-1,r0:Math.random(),r1:Math.random(),r2:Math.random()},X));for(let[R,V]of[[38.5,"h"],[57.5,"a"]]){let j=R+9;$.add(oi([37.5,R,2.05],[37.5,j,2.05],[39.5,j,2.35],[39.5,R,2.35],me));for(let Be of[R,j])$.add(oi([37.5,Be,0],[39.5,Be,0],[39.5,Be,2.35],[37.5,Be,2.05],me));$.add(oi([39.4,R,1.1],[39.4,j,1.1],[39.4,j,2.35],[39.4,R,2.35],Le));let X=new ke(new si(9.1,.07,.07),Le);X.position.copy(Oe(37.5,R+4.5,2.05)),$.add(X);let ve=new ke(new si(8.6,.06,.5),Ye);ve.position.copy(Oe(39,R+4.5,.42)),$.add(ve);for(let Be=0;Be<9;Be++)qe(39,R+.55+Be*.98,0,{blk:Be<3?4:5,team:V,frame:Be<3?[0,1][Be%2]:[0,1,3][Be%3],sy:1.3*Nt(.95,1.05),standing:!1});qe(37.2,R+4+(V==="h"?0:1),0,{blk:4,team:V,frame:9,sy:1.78,standing:!0})}qe(37.3,52.5,0,{blk:7,team:"h",frame:9,sy:1.76,standing:!0});let Pe=[],rt=ce.length,Je=["#1a1d23","#23272f","#2d313b","#373c47","#454b58","#283754","#43302a","#5a5f69","#24372b","#45334a","#7a7f88","#b4b8bf"].map(R=>new ge(R)),It=new Float32Array(rt*4),H=new Float32Array(rt*2),Me=new Float32Array(rt);ce.forEach((R,V)=>{if(R.blk!=null){R.sx=R.sy/2,It.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),1],V*4),H.set([R.frame,R.standing?.5:.15],V*2),Me[V]=(R.blk===4||R.blk===5)&&R.team==="h"?1:0;return}R.blk=R.row===0&&!R.upper&&R.u%12<.5?3:R.stand===0&&R.u>R.len-26||R.stand===2&&R.u>R.len-30?1:R.stand===0&&R.u>R.len*.3&&R.u<R.len*.62?2:0;let j=R.blk===3||Math.random()<(R.blk===1?.5:R.stand===1?.4:.15),X=Math.random();R.frame=j?X<.5?4:X<.62?5:X<.67?6:X<.82?7:9:X<.6?0:X<.8?1:X<.88?2:3,R.sy=(j?1.75:1.3)*Nt(.92,1.06)*(Math.random()<.07?.72:1),R.sx=R.sy/2,It.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),Nt(.85,1.05)],V*4),H.set([R.frame,j?1:.25],V*2),Me[V]=R.blk===0||R.blk===2&&Math.random()<.5?1:0});let ee=new an(1,1).translate(0,.5,0);ee.setAttribute("aMisc",new Bi(It,4)),ee.setAttribute("aExtra",new Bi(H,2)),ee.setAttribute("aCheer",new Bi(Me,1));let oe=mM(pM()),be=new Vi(ee,oe.mat,rt);be.frustumCulled=!1,$.add(be);let Ee=new $e,je=new Ze,en=new P,hn=new ge,Rt=R=>{ce.forEach((V,j)=>{let X=V.stand===9?V.blk===6&&R<.9?.4:1:R>=.9?R:R*(V.upper?.45:1.5)*(1.25-.7*V.rf)*(V.blk===3?3:1),ve=V.r0<X;en.set(ve?V.sx:0,ve?V.sy:0,1),Ee.compose(Oe(V.x,V.y,V.z),je,en),be.setMatrixAt(j,Ee)}),be.instanceMatrix.needsUpdate=!0},Wn=R=>{let V={};return R.getHSL(V),V.s>.45&&V.h>.03&&V.h<.2},Ei=(R,V)=>{let j=new ge(R),X=new ge(V),ve=j.clone().lerp(new ge("#ffffff"),.55),Be=new ge("#d4f52b"),ot=new ge("#1a1c22"),At={h:j.clone().lerp(ot,.55),a:X.clone().lerp(ot,.55)},pt={h:new ge(Wn(j)?"#39d0ff":"#ff8a1f"),a:new ge(Wn(X)?"#39d0ff":"#f2ff3d")},Pt=new ge("#151515"),fn=new ge("#d9e34a");ce.forEach((ht,yn)=>{let Zt=ht.r1,sn=Je[Math.floor(ht.r2*Je.length)],_n=.66+.38*ht.r2;be.setColorAt(yn,ht.blk===3?Be:ht.blk===4?At[ht.team]:ht.blk===5?pt[ht.team]:ht.blk===6?Zt<.3?fn:Je[[0,1,2,3,4,7][Math.floor(ht.r2*6)]]:ht.blk===7?Pt:ht.blk===1?Zt<.45?hn.copy(X).multiplyScalar(_n):sn:ht.blk===2?Zt<.12?hn.copy(j).multiplyScalar(_n):sn:Zt<.36?hn.copy(j).multiplyScalar(_n):Zt<.39?ve:sn)}),fe.uFlagH.value.copy(j).lerp(new ge("#ffffff"),.1),fe.uFlagA.value.copy(X).lerp(new ge("#ffffff"),.1),be.instanceColor.needsUpdate=!0;let We=yt.map;yt.map=Lm(R),We&&We.dispose()},Qn={h:"",a:"",full:-1},ji=null,Ti=(R,V,j)=>{ji&&(ji.visible=j>=.9),(R!==Qn.h||V!==Qn.a)&&Ei(R,V),j!==Qn.full&&Rt(j),Object.assign(Qn,{h:R,a:V,full:j})},zo=R=>Ti(R.ta?R.ta[2].shirt:Qn.h,R.td?R.td[2].shirt:Qn.a,Qn.full);Ti(n,s,.93);{let R=[],V=ce.filter(ve=>ve.stand===1&&ve.blk===0&&!ve.upper&&ve.rf<.85&&ve.row>1),j=ce.filter(ve=>ve.blk===1&&!ve.upper&&ve.row>1);for(let ve=0;ve<20&&V.length;ve++)R.push({p:V.splice(Math.floor(Math.random()*V.length),1)[0],team:0});for(let ve=0;ve<7&&j.length;ve++)R.push({p:j.splice(Math.floor(Math.random()*j.length),1)[0],team:1});let X=R.map(({p:ve,team:Be})=>{let ot=new an(1.5,1,6,4),At=ve.stand!==0,pt=At?[0,0,-1]:[1,0,0];At&&ot.rotateY(Math.PI/2);let Pt=Oe(ve.x,ve.y,ve.z+2.15);return ot.translate(Pt.x+pt[0]*.75,Pt.y,Pt.z+pt[2]*.75),ne(ot,Math.random()*6.28,2,Be,Math.random()<.4?1:0,pt)});X.length&&(ji=new ke(_s(X),ze()),ji.frustumCulled=!1,ji.visible=Qn.full>=.9,$.add(ji))}let Ga=["WATCH THE KICK","FAIR PLAY","OFFSIDE TRAINER","LAW 11","STAY IN LINE"],Va=["#e3a512","#14306b","#202631","#c21d2f","#0f5f4a"],Rs=Ga.map((R,V)=>new Xt({map:gM(Va[V],R),side:Lt})),Go=[];{let R=D.getContext("2d");Rs.forEach((V,j)=>R.drawImage(V.map.image,j*512,0,512,96)),w.needsUpdate=!0,$.add(new ke(_s(ae),K))}let lr=(R,V,j)=>{let X=oi([R[0],R[1],0],[V[0],V[1],0],[V[0],V[1],.9],[R[0],R[1],.9],Rs[j%5]);X.userData.i=j,Go.push(X),$.add(X)},Vo=0;for(let R=-31;R<38;R+=6)lr([Math.min(38,R+6),-5.5],[R,-5.5],Vo++);for(let R=-5.5;R<110;R+=6)lr([38,R+6],[38,R],Vo++);let Lr=0,Wa=0,Hc=Ht(128,64,(R,V,j)=>{R.fillStyle="#14181f",R.fillRect(0,0,V,j);for(let X=0;X<2;X++)for(let ve=0;ve<5;ve++){let Be=R.createRadialGradient(12+ve*26,16+X*32,1,12+ve*26,16+X*32,11);Be.addColorStop(0,"#fffdf2"),Be.addColorStop(.5,"#fff2c8"),Be.addColorStop(1,"rgba(255,240,200,0)"),R.fillStyle=Be,R.fillRect(0,0,V,j)}}),Qa=[],E=new Vt,z=new Vt;$.add(E,z);let Z=new qn({transparent:!0,depthWrite:!1,blending:mi,side:Lt,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vUv; void main(){ float a = pow(vUv.y, 2.2) * .12; gl_FragColor = vec4(1.0, .96, .86, a); }"}),J=new Ke({color:"#232832",roughness:.9});for(let[R,V]of[[66,-36],[66,141],[-66,-36],[-66,141]]){let j=new ke(new Ni(.35,.6,40,8),new Ke({color:"#2a2f3a"}));j.position.copy(Oe(R,V,20)),$.add(j);let X=new ke(new an(7,3.5),new Xt({map:Hc}));X.position.copy(Oe(R,V,41)),X.lookAt(Oe(0,52.5,0)),E.add(X);let ve=new ke(new si(7,3.5,.5),J);ve.position.copy(Oe(R,V,41)),ve.lookAt(Oe(0,52.5,0)),z.add(ve);let Be=new ri(new $n({map:c,blending:mi,depthWrite:!1,transparent:!0,opacity:.85}));Be.scale.set(36,36,1),Be.position.copy(Oe(R,V,41)),E.add(Be);let ot=new ke(new wr(34,80,24,1,!0),Z),At=Oe(R,V,41),pt=Oe(R*.15,V<50?14:92,0),Pt=pt.clone().sub(At).normalize();ot.position.copy(At).addScaledVector(Pt,40),ot.quaternion.setFromUnitVectors(new P(0,-1,0),Pt),E.add(ot),Qa.push(Oe(R,V,41))}let O=new Vt;O.visible=!1,r.add(O);{let R=[];for(let St=-70;St<140;St+=4.2){let dn=Math.abs(Math.sin(St*78.233));R.push([47+dn*4,St,dn])}for(let St=-38;St<47;St+=4.2){let dn=Math.abs(Math.sin(St*51.71));R.push([St,-12-dn*4,dn])}let V=6,j=new Vi(new Ni(.14,.3,1,7),new Ke({color:"#4e3a2a",roughness:1}),R.length),X=new Vi(new Ui(1,12,9),new Ke({color:"#ffffff",roughness:.95}),R.length*V),ve=new $e,Be=new ge,ot=["#5aa34a","#4c9a41","#68b052","#54a04a"],At=["#2f6b2c","#2a6329","#357230"],pt=new Ai,Pt=new Ze,fn=new Ze,We=[[0,0,.25,1,1],[.75,.3,-.15,.78,0],[-.7,-.35,-.1,.74,0],[.2,-.8,-.3,.66,0],[-.3,.8,-.25,.62,0],[0,0,.95,.62,1]];R.forEach(([St,dn,Oi],fi)=>{let Hi=fi%5===2,zc=(Hi?4.6:2.6)+Oi*1.3,Wo=(Hi?2.6:1.8)+Oi,kg=zc+Wo*.55;pt.set((Oi-.5)*.14,0,Math.sin(fi*3.7)*.07),Pt.setFromEuler(pt),ve.compose(Oe(St,dn,zc/2),Pt,new P(1,zc,1)),j.setMatrixAt(fi,ve),We.forEach(([Og,Hg,zg,Gg,Vg],qa)=>{let Gc=Wo*Gg;ve.compose(Oe(St+Og*Wo*.6,dn+Hg*Wo*.6,kg+zg*Wo*.6),fn,new P(Gc,Gc*.82,Gc)),X.setMatrixAt(fi*V+qa,ve),X.setColorAt(fi*V+qa,Be.set(Vg?ot[(fi+qa)%ot.length]:At[(fi+qa)%At.length]))})}),X.receiveShadow=!0,O.add(j,X);let ht=new Vi(new si(1,1,1),new Ke({color:"#2b5a27",roughness:1}),100),yn=0;for(let St=-70;St<140&&yn<100;St+=2.1){let dn=Math.abs(Math.sin(St*12.9)),Oi=1.1+dn*.5;ve.compose(Oe(40.5+dn*.3,St,Oi/2),fn,new P(2.3,Oi,1.4+dn*.4)),ht.setMatrixAt(yn++,ve)}ht.count=yn,O.add(ht);let Zt=Ht(1024,128,(St,dn,Oi)=>{St.fillStyle="#35603f",St.beginPath(),St.moveTo(0,Oi);let fi=70;for(let Hi=0;Hi<=dn;Hi+=8)fi+=(Math.random()-.5)*16,fi=Math.max(28,Math.min(96,fi)),St.lineTo(Hi,fi);St.lineTo(dn,Oi),St.closePath(),St.fill(),St.fillStyle="rgba(0,0,0,.14)";for(let Hi=0;Hi<dn;Hi+=14)St.fillRect(Hi,36,7,Oi)},{repeat:[5,1]}),sn=new Xt({map:Zt,transparent:!0,opacity:.92,side:Lt,depthWrite:!1}),_n=new ke(new an(900,18),sn);_n.position.copy(Oe(200,45,8)),O.add(_n);let ui=new ke(new an(700,16),sn);ui.position.copy(Oe(60,-180,7)),ui.rotation.y=Math.PI/2,O.add(ui);let hr=new ke(new an(700,16),sn);hr.position.copy(Oe(60,262,7)),hr.rotation.y=Math.PI/2,O.add(hr);let ts=new Vi(new Ni(.03,.03,1.2,5),new Ke({color:"#c8ccd0"}),74),Xa=0;for(let St=-80;St<140;St+=3)ve.compose(Oe(37.5,St,.6),new Ze,new P(1,1,1)),ts.setMatrixAt(Xa++,ve);O.add(ts);let Ya=new Gs(new Yt().setFromPoints([Oe(37.5,-80,1.2),Oe(37.5,140,1.2)]),new zs({color:"#d8dce0",transparent:!0,opacity:.7}));O.add(Ya);let ur=new ke(new si(3,2,3),new Ke({color:"#1f5fd6",roughness:.8}));ur.position.copy(Oe(41.5,30,1)),ur.castShadow=!0,b.push(ur),O.add(ur);let Dr=new ke(new wr(2.4,1.2,4),new Ke({color:"#2a6ae0",roughness:.8}));Dr.position.copy(Oe(41.5,30,2.6)),Dr.rotation.y=Math.PI/4,O.add(Dr)}let pe=new nc("#c4d0e6","#1e3a22",.6);i.add(pe);let Ae=new Ys("#fff4dc",1.7);Ae.position.copy(Oe(66,-36,41)),Ae.target.position.copy(Oe(0,20,0)),i.add(Ae,Ae.target),Ae.castShadow=!0,Ae.shadow.mapSize.set(2048,2048),Ae.shadow.bias=-4e-4,Ae.shadow.normalBias=.04;{let R=Ae.shadow.camera;R.left=-50,R.right=50,R.top=48,R.bottom=-48,R.near=10,R.far=190,R.updateProjectionMatrix()}let Ce=new Ys("#eef0ff",1);Ce.position.copy(Oe(-66,141,41)),Ce.target.position.copy(Oe(0,30,0)),i.add(Ce,Ce.target);let Re=new Ys("#fff4dc",.55);Re.position.copy(Oe(-66,-36,41)),Re.target.position.copy(Oe(0,10,0)),i.add(Re,Re.target);for(let R of[Ce,Re]){R.shadow.mapSize.set(1536,1536),R.shadow.bias=-5e-4,R.shadow.normalBias=.04;let V=R.shadow.camera;V.left=-50,V.right=50,V.top=48,V.bottom=-48,V.near=10,V.far=190,V.updateProjectionMatrix()}let Ve={v:new P,M:new $e,H:54},et=(R,V)=>{let j=R.shadow.camera;j.position.copy(R.position),j.lookAt(R.target.position),j.updateMatrixWorld(!0),Ve.M.copy(j.matrixWorld).invert();let X=1e9,ve=-1e9,Be=Math.max(-6,V-45),ot=Math.min(111,V+45);for(let[Pt,fn,We]of[[-34,Be,0],[34,Be,0],[-34,ot,0],[34,ot,0],[-34,Be,3],[34,Be,3],[-34,ot,3],[34,ot,3]])Ve.v.copy(Oe(Pt,fn,We)).applyMatrix4(Ve.M),X=Math.min(X,Ve.v.y),ve=Math.max(ve,Ve.v.y);let At=Ve.H/R.shadow.mapSize.y,pt=Math.round((X+ve)/2/At)*At;j.bottom=pt-Ve.H/2,j.top=pt+Ve.H/2,j.updateProjectionMatrix()},Fe=R=>{for(let V of[Ae,Ce,Re])V.castShadow&&et(V,R)};i.fog=new Gl("#0b0f18",90,420);let dt=_M(),_t={venue:"",wx:""},kt=R=>{let V=R.venue||"night",j=R.wx||"clear";if(Ti(R.ta?R.ta[2].shirt:Qn.h,R.td?R.td[2].shirt:Qn.a,V==="half"?.35:.93),V===_t.venue&&j===_t.wx)return _t.exposure;Object.assign(_t,{venue:V,wx:j});let X=MM(V,j),ve=X.sky[1]||cf(X.sky[2],X.sky[0],.35);if(o.top.value.set(X.sky[0]),o.mid.value.set(ve),o.bot.value.set(X.sky[2]),o.uCl.value.set(...X.cl.slice(0,4)),o.uRelief.value=X.cl[4],o.uClLit.value.set(X.clLit),o.uClDark.value.set(X.clDark),o.uGlow.value.set(X.glow),o.uStars.value=X.stars?1:0,o.uSunOn.value=X.sun?1:0,o.uSunCol.value.set(X.sunCol),Ce.castShadow=Re.castShadow=X.floods&&nn.high,$.visible=X.stands,O.visible=X.park,E.visible=X.floods,z.visible=!X.floods,pe.color.set(X.hemi[0]),pe.groundColor.set(X.hemi[1]),pe.intensity=X.hemi[2],Ae.color.set(X.key[0]),Ae.intensity=X.key[1],Ae.position.copy(Oe(...X.key[2])),Ae.target.position.copy(Oe(...X.key[3])),Ae.target.updateMatrixWorld(),Ce.color.set(X.key2[0]),Ce.intensity=X.key2[1],Re.color.set(X.key3[0]),Re.intensity=X.key3[1],i.fog.color.set(X.fog[0]),i.fog.near=X.fog[1],i.fog.far=X.fog[2],h.visible=X.sun,X.sun){let Be=Oe(...X.key[2]).sub(Oe(...X.key[3])).normalize();o.uSun.value.copy(Be),h.position.copy(Be.multiplyScalar(640)).add(new P(0,-40,0)),h.material.color.set(X.sunCol),h.scale.setScalar(j==="dusk"?220:140),u.position.copy(h.position),u.material.color.set(X.sunCol),u.scale.setScalar(j==="dusk"?640:420)}return u.visible=X.sun,g.color.set(X.grass),m.material.color.set(X.park?"#3a6e33":X.grass),x.roughness=X.wet?.6:1,g.roughness=X.wet?.8:.95,Nm.value=X.spec,dt.visible=X.rain,dc.uSunE.value.set(X.key[2][0]-X.key[3][0],X.key[2][1]-X.key[3][1],X.key[2][2]-X.key[3][2]).normalize(),dc.uLit.value.set(X.night?1:0,X.rain&&!X.night?1:0,j==="dusk"&&!X.night?.62:.7),ut.uRoof.value.set(X.night?.3:j==="dusk"?.42:X.rain?.55:.62,X.night?1.6:0),_t.rim=X.rim,_t.exposure=X.exposure},cn=null,Et=0,De="",Xn=-1,Tt=R=>{De=R,Xn=-1},jn=(R,V)=>{V!=null&&Fe(V),De&&Xn<0&&(Xn=R);let j=De?R-Xn:-1;if(oe.U.uGoalT.value=De==="goal"?j:-1,oe.U.uMissT.value=De==="miss"?j:-1,j>7&&(De=""),R-Wa>6&&(Wa=R,Lr++,w.offset.x=Lr%5/5,Go.forEach(X=>X.material=Rs[(X.userData.i+Lr)%5])),cn&&R-Et>.07&&(cn.visible=!1,cn=null),!cn&&E.visible&&$.visible&&Math.random()<.008){let X=Pe[Math.floor(Math.random()*Pe.length)];X&&(Qn.full>=.9||X.ph.r<.4)&&(cn=X,cn.visible=!0,Et=R)}dt.visible&&(dt.material.uniforms.t.value=R),oe.U.uTime.value=R,o.uTime.value=R,fe.uTime.value=R,fe.uGoalT.value=oe.U.uGoalT.value},es=bM(r),nn={high:!0,sshadow:!0},cr=(R,V)=>{R.shadow.mapSize.x!==V&&(R.shadow.mapSize.set(V,V),R.shadow.map&&(R.shadow.map.dispose(),R.shadow.map=null))},Gt=R=>{Object.assign(nn,R),cr(Ae,nn.high?(nn.mapPx||0)>=2400?4096:(nn.mapPx||0)>=900?3072:2048:1024),Ce.castShadow=Re.castShadow=E.visible&&nn.high,oe.U.uMove.value=nn.high?1:0,T.visible=nn.high,Bm.value=nn.high?1:0,R.sat!=null&&(hf.value=R.sat);for(let V of es.bars.concat(b))V.castShadow=nn.sshadow};return kt(e),{group:r,goal:es,lights:Qa,recolor:zo,setVenue:kt,tick:jn,rain:dt,setFlashes:R=>{Pe.length=0,Pe.push(...R)},setGfx:Gt,key:Ae,uSat:hf,react:Tt,view:R=>{U.uViewH.value=R},get venue(){return _t.venue},get rim(){return _t.rim}}}function bM(i){let e=new Ke({color:"#f8f8f8",roughness:.4}),t=.06,n=[],s=(v,T,b=t)=>{let C=Oe(...v),L=Oe(...T),_=C.distanceTo(L),y=new ke(new Ni(b,b,_,10),e);return y.position.copy(C).add(L).multiplyScalar(.5),y.quaternion.setFromUnitVectors(new P(0,1,0),L.clone().sub(C).normalize()),y.castShadow=y.receiveShadow=!0,i.add(y),n.push(y),y};s([-3.66,0,0],[-3.66,0,2.5]),s([3.66,0,0],[3.66,0,2.5]),s([-3.72,0,2.44],[3.72,0,2.44]),s([-3.66,-2,0],[-3.66,-1.6,2.2],.035),s([3.66,-2,0],[3.66,-1.6,2.2],.035),s([-3.66,-1.6,2.2],[3.66,-1.6,2.2],.03),s([-3.66,-2,0],[3.66,-2,0],.03),s([-3.66,0,2.44],[-3.66,-1.6,2.2],.03),s([3.66,0,2.44],[3.66,-1.6,2.2],.03);let r=[],o=[],a=(v,T)=>{r.push(v,T)},l=24,c=8,h=6,u=(v,T)=>[v,-2+.4*T,2.2*T];for(let v=0;v<=l;v++){let T=-3.66+7.32*v/l;for(let b=0;b<c;b++)a(u(T,b/c),u(T,(b+1)/c))}for(let v=0;v<=c;v++)for(let T=0;T<l;T++)a(u(-3.66+7.32*T/l,v/c),u(-3.66+7.32*(T+1)/l,v/c));let f=(v,T)=>[v,-1.6*T,2.44-.24*T];for(let v=0;v<=l;v++){let T=-3.66+7.32*v/l;for(let b=0;b<h;b++)a(f(T,b/h),f(T,(b+1)/h))}for(let v=1;v<h;v++)for(let T=0;T<l;T++)a(f(-3.66+7.32*T/l,v/h),f(-3.66+7.32*(T+1)/l,v/h));let d=6,g=8,A=(v,T,b)=>[v,-2*T+.4*T*b,b*(2.44-.24*T)];for(let v of[-3.66,3.66]){for(let T=1;T<=d;T++){let b=T/d;for(let C=0;C<g;C++)a(A(v,b,C/g),A(v,b,(C+1)/g))}for(let T=1;T<=g;T++){let b=T/g;for(let C=0;C<d;C++)a(A(v,C/d,b),A(v,(C+1)/d,b))}}let m=new Float32Array(r.length*3);r.forEach((v,T)=>{let b=Oe(...v);m[T*3]=b.x,m[T*3+1]=b.y,m[T*3+2]=b.z,o.push(v)});let p=new Yt;p.setAttribute("position",new Wt(m,3));let x=new br(p,new zs({color:"#ffffff",transparent:!0,opacity:.32,depthWrite:!1}));return i.add(x),{net:x,billow:(v,T,b)=>{let C=p.attributes.position.array;for(let L=0;L<o.length;L++){let _=o[L];if(_[1]>-1.59||_[1]<-2.01)continue;let y=v?v*Math.exp(-(((_[0]-T)/1.4)**2)-((_[2]-b)/1.1)**2):0,I=Oe(_[0],_[1]-y,_[2]);C[L*3]=I.x,C[L*3+1]=I.y,C[L*3+2]=I.z}p.attributes.position.needsUpdate=!0,x.material.opacity=v?.45:.32},bars:n}}var ba=class extends xs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Lf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=qs.extractUrlBase(e);o=qs.resolveURL(c,this.path)}else o=qs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new va(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===zm){try{o[mt.KHR_BINARY_GLTF]=new Df(e)}catch(u){s&&s(u);return}r=JSON.parse(o[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Hf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:o[u]=new gf;break;case mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Bf(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:o[u]=new Nf;break;case mt.KHR_MESH_QUANTIZATION:o[u]=new Uf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function wM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mf=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Sn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ys(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new rc(h),c.distance=u;break;case"spot":c=new sc(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ms(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},gf=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let s=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,rn))}return Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},vf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(a,a)}return Promise.all(r)}},xf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},yf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},_f=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,rn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Mf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},bf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(a[0],a[1],a[2],Sn),Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(a[0],a[1],a[2],Sn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,rn)),Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Tf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Rf=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Pf=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},If=class{constructor(e){this.name=mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Lf=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==yi.TRIANGLES&&c.mode!==yi.TRIANGLE_STRIP&&c.mode!==yi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let A=new $e,m=new P,p=new Ze,x=new P(1,1,1),M=new Vi(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&x.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,A.compose(m,p,x));for(let v in l)if(v==="_COLOR_0"){let T=l[v];M.instanceColor=new Bi(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Qt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},zm="glTF",Ma=12,Fm={JSON:1313821514,BIN:5130562},Df=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ma,r=new DataView(e,Ma),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Fm.JSON){let c=new Uint8Array(e,Ma+o,a);this.content=n.decode(c)}else if(l===Fm.BIN){let c=Ma+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=kf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=kf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=bo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let A=d.attributes[g],m=l[g];m!==void 0&&(A.normalized=m)}u(d)},a,c,Sn,f)})})}},Nf=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Uf=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},pc=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,A=g-c,m=-2*d+3*f,p=d-f,x=1-m,M=p-f+u;for(let v=0;v!==a;v++){let T=o[A+v+a],b=o[A+v+l]*h,C=o[g+v+a],L=o[g+v]*h;r[v]=x*T+M*b+m*C+p*L}return r}},SM=new Ze,Ff=class extends pc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return SM.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},km={9728:Fn,9729:Nn,9984:Xu,9985:sa,9986:jr,9987:pi},Om={33071:hs,33648:ua,10497:Hn},ff={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},EM={CUBICSPLINE:void 0,LINEAR:uo,STEP:ho},df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function TM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ke({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gi})),i.DefaultMaterial}function Sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ms(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function CM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function RM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function PM(i){let e,t=i.extensions&&i.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pf(t.attributes):e=i.indices+":"+pf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pf(i.targets[n]);return e}function pf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Of(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function IM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var LM=new $e,Hf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ys(this.options.manager):this.textureLoader=new oc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new va(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Sr(r,a,s),Ms(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(qs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ff[s.type],a=bo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Wt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=ff[s.type],c=bo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,A,m;if(d&&d!==u){let p=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(x);M||(A=new c(a,p*d,s.count*d/h),M=new vo(A,d/h),t.cache.add(x,M)),m=new Mr(M,l,f%d/h,g)}else a===null?A=new c(s.count*l):A=new c(a,f,s.count*l),m=new Wt(A,l,g);if(s.sparse!==void 0){let p=ff.SCALAR,x=bo[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new x(o[1],M,s.sparse.count*p),b=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,L=T.length;C<L;C++){let _=T[C];if(m.setX(_,b[C*l]),l>=2&&m.setY(_,b[C*l+1]),l>=3&&m.setZ(_,b[C*l+2]),l>=4&&m.setW(_,b[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=km[f.magFilter]||Nn,h.minFilter=km[f.minFilter]||pi,h.wrapS=Om[f.wrapS]||Hn,h.wrapT=Om[f.wrapT]||Hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Fn&&h.minFilter!==Nn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(A){let m=new wn(A);m.needsUpdate=!0,f(m)}),t.load(qs.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ms(u,o),u.userData.mimeType=o.mimeType||IM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ga,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new zs,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ke}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[mt.KHR_MATERIALS_UNLIT]){let u=s[mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Sn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,rn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let h=r.alphaMode||df.OPAQUE;if(h===df.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===df.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Xt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Xt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Xt){let u=r.emissiveFactor;a.emissive=new ge().setRGB(u[0],u[1],u[2],Sn)}return r.emissiveTexture!==void 0&&o!==Xt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,rn)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ms(u,r),t.associations.set(u,{materials:e}),r.extensions&&Sr(s,u,r),u})}createUniqueName(e){let t=Jt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Hm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=PM(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Hm(new Yt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?TM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let A=h[d],m=o[d],p,x=c[d];if(m.mode===yi.TRIANGLES||m.mode===yi.TRIANGLE_STRIP||m.mode===yi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new xo(A,x):new ke(A,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===yi.TRIANGLE_STRIP?p.geometry=of(p.geometry,lc):m.mode===yi.TRIANGLE_FAN&&(p.geometry=of(p.geometry,_a));else if(m.mode===yi.LINES)p=new br(A,x);else if(m.mode===yi.LINE_STRIP)p=new Gs(A,x);else if(m.mode===yi.LINE_LOOP)p=new Yl(A,x);else if(m.mode===yi.POINTS)p=new ql(A,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&RM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ms(p,r),m.extensions&&Sr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Sr(s,u[0],r),u[0];let f=new Vt;r.extensions&&Sr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mn(ym.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new go(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ms(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new $e;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wl(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],A=d.target,m=A.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;A.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(A))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],A=u[3],m=u[4],p=[];for(let x=0,M=f.length;x<M;x++){let v=f[x],T=d[x],b=g[x],C=A[x],L=m[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let _=n._createAnimationTracks(v,T,b,C,L);if(_)for(let y=0;y<_.length;y++)p.push(_[y])}return new tc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,LM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ma:c.length>1?h=new Vt:c.length===1?h=c[0]:h=new Qt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ms(h,r),r.extensions&&Sr(n,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Vt;n.name&&(r.name=s.createUniqueName(n.name)),Ms(r,n),n.extensions&&Sr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Yn||f instanceof wn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];$s[r.path]===$s.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch($s[r.path]){case $s.weights:c=gs;break;case $s.rotation:c=As;break;case $s.position:case $s.scale:c=vs;break;default:switch(n.itemSize){case 1:c=gs;break;case 2:case 3:default:c=vs;break}break}let h=s.interpolation!==void 0?EM[s.interpolation]:uo,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+$s[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Of(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof As?Ff:pc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function DM(i,e,t){let n=e.attributes,s=new gi;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=Of(bo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let A=Of(bo[f.componentType]);l.multiplyScalar(A)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new ii;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Hm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=kf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return vt.workingColorSpace!==Sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),Ms(i,e),DM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?CM(i,e.targets,t):i})}function Gm(i){let e=new Map,t=new Map,n=i.clone();return Vm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vm(i.children[n],e.children[n],t)}var Qm=["hipL","hipR","kneeL","kneeR","ankleL","ankleR","toeL","toeR","spine1","spine2","chest","neck","headTop","shL","shR","elbL","elbR","wrL","wrR","handL","handR"],Xm={walk:{n:36,stride:1.408,v:1.261,ank:.0747,d:"AADbAwAAGACc/2kAHgCS/67/xv8J/kUA9AAl/sD/+P6F/CAAbwF5/L7/bP9Q/BwA7gGR/K//BwBxAAYAHADgAAgALABRAQEAIwCwAQAAPwBuAvf/KwCWAbkA+f91AT7/JQCFAAAB2P9NAFT/kwDg/xsBEACP/zb/ygCN/ykBLAAx/yj/AQDZA/z/FwCb/2gAHgCT/63/vP8K/kgA+AAo/sP/0/6V/CkAWQF2/Mn/Q/9Y/CEA2gGA/Lv/BwBxAAYAHADgAAkALABRAQEAJACwAQAAQABuAvf/KgCWAbkA+v91AT//JACFAAAB2P9NAFX/kgDg/x0BDgCP/zn/ygCN/ysBKAAw/yr/BgDZA/j/GACc/2kAHwCT/67/uP8M/ksA/QAr/sf/uf6k/DIAOQFy/M//If9c/CUAuwFr/Mn/BgBxAAYAGgDgAAkAKgBRAQIAIQCwAQEAPwBuAvj/KACWAboA9/91AT//IQCFAP8A1f9NAFb/jQDf/x0BBwCO/zr/wwCM/ywBIAAv/yz/CwDeA/X/GQCY/2UAIACW/6r/wf8G/ksA+gAs/sf/ov63/D0AHAFw/M//+/5f/CYAnQFa/NL/BgBxAAYAGQDgAAgAKABRAQAAHwCxAf//PgBuAvb/JgCXAbgA9f90AT7/HQCFAPoA1f9MAFT/hgDd/xgBBACM/zn/ugCJ/ycBGwAs/yv/EQDhA/L/GwCY/2QAIACX/6n/2/8B/k8A9gAr/sj/nv7N/EQA9wBu/NL/3v5k/CIAdAFN/Nj/BQBxAAYAFwDgAAgAJABSAQAAGwCxAf//OwBvAvb/IQCXAbgA8P90AT7/FQCEAPYA0v9MAFT/eQDZ/xQB//+M/zj/qgCD/yQBFQAr/yr/FQDlA+3/HQCW/2IAIQCZ/6f//f/7/VcA7gAo/sz/rP7f/EwA0ABs/Nn/zP5p/CYASwFF/OP/BABxAAcAFgDgAAgAIwBSAQEAGACxAQAAOABvAvj/HwCXAbkA7/91AT//DACDAPMA0v9MAFT/bQDW/xIBAACM/zj/nQB//yEBFwAs/yr/FADfA+r/HgCT/14AIQCc/6P/DwD3/V0A5wAo/tD/pv76/EoAsABu/OH///6j/DgAKgFC/Oz/BQBxAAcAFgDgAAgAIgBSAQEAFwCxAQEAOABvAvn/HACWAboA7/91AT//BACCAPEA1v9MAFD/YADS/w0BBQCN/zX/jgB6/xwBHQAt/yf/FQDpA+f/HwCS/1wAIACe/6L/PwD2/WUAzQAe/tP/yP4Q/UgAiABm/Of/Ev+v/CkAAQE3/PL/BABxAAcAFgDgAAcAIgBSAQIAFgCxAQIANwBvAvr/GQCUAbsA8f94AUD//v+AAO8A3P9OAE3/WADO/wkBDwCQ/zH/hQB1/xcBKQAw/yP/FADxA+X/IACS/1sAIACf/6D/eAD+/WwAuQAX/tX/Df8E/U8AYQBi/Or/JP+K/DIA2gAz/PP/BABxAAcAFgDgAAgAIgBSAQMAGACxAQMAOgBvAvz/GQCTAb0A9P95AUD/+/9+AOwA5P9PAEr/UQDK/wUBHQCS/y3/fABw/xEBOQAz/x7/EQD0A+P/IQCR/1oAIACg/6D/mwAG/m8AqAAS/tj/O//+/E4APgBh/O3/ZP+G/DwAtgAx/PX/BABxAAcAFgDgAAgAIQBSAQQAFwCxAQUAOwBuAv//FgCRAb4A9f96AUH/9f98AOgA6v9QAEf/RwDG/wEBKQCV/yn/cABr/w0BSQA4/xr/DgDzA+P/IQCR/1oAHwCg/5//uAAQ/m8AmAAN/tn/av/y/E4AGABi/O3/o/+B/EEAkQAy/PT/BABxAAYAFQDgAAcAIABSAQUAFgCxAQYAPABuAgAAEgCRAb8A9v97AUH/7v97AOMA8f9RAEL/PADD//oANwCZ/yT/YgBn/wYBWgA9/xT/CwDyA+P/IgCQ/1gAHwCh/57/1AAa/mwAhwAK/tj/pf/a/E8A9v9j/O7/8/92/EgAbwAz/PT/BABxAAYAFgDgAAcAIQBSAQUAFwCxAQcAPQBuAgIAEACPAb8A+f99AUH/6v95AOAA+P9SAD7/NADA//UARwCd/yD/WQBj/wABbgBD/xD/CADwA+T/IgCP/1cAHgCi/53/6AAj/mcAdAAG/tf/5v+//FEA0/9l/O7/QwBo/E4ASwA0/PL/BABxAAUAFgDgAAYAIQBSAQUAFwCxAQcAPgBuAgIADQCOAb8A/P9+AUH/4v94ANwA//9TADn/KgC+/+8AVwCj/xr/TgBg//kAhABM/wv/BQDvA+b/IwCO/1YAHACi/5z/9QAp/mEAXwAD/tT/IwCl/FUAsP9o/O3/jQBf/FYAKAA2/PD/BABxAAUAFgDgAAQAIgBSAQQAGACxAQYAPwBvAgMADQCNAb4A//9/AUD/3v94ANgABwBVADP/JAC8/+kAZwCo/xb/RwBe//IAlwBS/wf/AQDsA+f/IwCO/1UAGwCj/5z//QAs/lwASgAA/tP/agCN/FkAjf9r/Oz/3gBZ/F0ABQA5/O7/BQBxAAQAFwDgAAQAJABSAQQAGgCxAQcAQQBuAgMADgCNAb4AAwCAAUD/2v93ANUADwBWAC//HQC6/+QAdgCu/xL/PwBc/+sAqgBa/wP//v/qA+j/IgCN/1UAGgCj/5v/+wAr/lYALwD+/dH/tQB3/GAAaP9t/Ov/MAFX/GQA3/87/O3/BQBxAAQAGADgAAMAJQBSAQQAGwCxAQcAQgBuAgQADgCMAb4ABwCAAUD/1v93ANMAFQBXACz/FAC4/98AhAC0/w//MwBZ/+UAuwBi/wH//v/qA+r/IgCN/1QAGACj/5v/8gAl/lAAEgD9/c7/9gBs/GIARP9w/Or/dQFg/GMAuv87/Ov/BQBxAAQAGADgAAMAJQBSAQQAHACxAQcAQQBuAgQADQCMAb4ACACBAUD/0P94ANEAHQBYACn/DgC4/9wAkAC4/w3/LQBZ/+IAyQBn//7+/f/mA+z/IgCM/1MAFwCj/5r/7AAg/k0A+f///cv/MAFt/GAAIP92/Oj/rwF0/F4Alf8//Oj/BgBxAAQAGADgAAMAJgBSAQQAHACxAQYAQQBuAgQADQCMAb4ACQCBAT//zf94AM8AIwBYACf/BwC3/9kAmQC7/wr/JABX/98A1QBt//v+/v/jA+//IgCM/1MAFQCj/5r/5gAd/kwA5////cj/TwFx/FcA/f6A/OT/zAGF/FcAcP9F/OT/BgBxAAQAGADgAAIAJgBSAQMAHACxAQYAPwBvAgMADQCMAb0ACQCAAT7/y/95AMwAJABYACb/BQC4/9cAnAC9/wj/IgBY/90A2ABv//n+///fA/P/IQCM/1QAFgCj/5v/4wAc/kkA2/8A/sf/SAFu/E0A2f6Q/N3/xgF+/E4AR/9N/N//BgBxAAMAGADgAAIAJgBSAQMAHACxAQUAPwBvAgIADQCMAb0ACgCAAT7/yv95AMoAJwBYACb/+/+2/9QAoAC+/wf/FABU/9kA3QBw//j+AwDdA/f/IgCN/1QAGACj/5v/5QAd/kMA1/8B/sT/LAFp/EAAvP6j/NX/qwFv/D8AIv9U/Nr/BQBxAAMAFgDgAAIAIwBSAQIAGgCxAQQAOwBvAgAACQCNAbwACACAAT3/xv96AMgAJQBYACX/9f+2/9MAnQC8/wb/DQBU/9gA2gBv//b+CwDfA/3/IgCP/1cAGgCh/53/4gAe/kAA2f/+/cL/DwFn/DsAof65/M3/jAFa/C0A+P5b/Nb/AwBxAAMAEwDhAAEAHwBSAQEAEwCxAQMANQBvAv7/AwCOAbsABAB/ATz/w/96AMcAIgBXACb/7v+1/9IAlwC5/wX/BABS/9gA0QBr//T+EwDgAwEAIgCS/1oAHQCf/6D/3gAf/kIA8v/5/cD/7wBm/DkAm/7S/Mf/agFM/CYA1f5h/NH/AQBxAAMAEADhAAMAGQBTAQIADQCyAQQALwBvAv7//P+OAbsA/v9+ATz/v/95AMgAGgBVACr/6P+0/9QAigC1/wf//P9R/9sAwgBk//X+GADiAwUAIgCS/1sAHgCe/6H/2QAc/kIAFgD2/bv/yQBj/DMArP7o/MP/QgFH/CAAwP5r/Mz/AQBxAAMADgDhAAMAFwBTAQIACQCxAQQAKwBvAvz/+f+OAbsA+/9+AT3/vv95AMkAFABVAC7/6P+0/9kAfgCx/wn//f9R/+EAswBf//b+GgDmAwgAJQCW/14AHgCc/6P/ygAY/kEAQgD1/bj/oQBh/C0AyP78/MH/GgFC/BoAuv59/MP/AQBxAAMADwDhAAQAFwBTAQMACQCxAQUAKABwAvz/+/+OAbwA+f99AT7/v/95AMwADQBUADP/6/+1/94AcgCt/w7/AgBT/+cApQBZ//v+GQDoAwoAJACZ/2IAHwCZ/6f/ugAV/j8AbgD4/bn/eQBh/CgA6v4N/cb/8gBA/BcA3f6O/L//AABxAAMADgDhAAUAGABTAQQACgCxAQUAKABwAv3///+PAb4A9v99AT//yP95ANIACQBTADj/9f+1/+UAaACo/xT/DABT/+4AlwBS/wL/GQDrAwsAJACa/2MAIQCY/6j/qAAR/j0AlAAA/rj/UwBg/CQAE/8S/cz/zAA+/BUAG/+T/L7/AABxAAQADgDhAAYAFwBTAQQACgCxAQUAKABwAv3/AQCPAb0A8/98AT//zf96ANcABgBSADz/+/+2/+oAXgCj/xj/EwBU//QAigBM/wb/FwDuAwwAIwCa/2MAIgCY/6j/lQAL/joAtgAL/rj/LwBf/CIAQv8I/c//qAA7/BQAWf+M/MH/AABxAAQADgDhAAYAFwBTAQQACwCxAQUAKgBwAv3/AwCQAb0A8f97AT//1f96ANwAAABRAED/CgC5//MAUwCg/x3/JQBY//8AfABH/wv/EwDtAwwAJACa/2MAIQCZ/6j/iAAI/jgA1AAY/rr/DQBh/B8AeP/2/ND/hQA7/BUApv+A/MP/AABxAAQADwDhAAYAGABTAQQACwCxAQQALABvAvz/BgCRAb0A7v96AUD/3v97AOIA9/9QAET/GwC8//wARgCc/yL/OQBd/woBbQBC/xH/EADqAwwAIwCb/2QAIQCX/6n/dgAF/jcA7QAk/rv/6P9k/B0AtP/c/ND/YAA9/BQA+/9z/MP/AQBxAAQADwDhAAYAGABTAQMADACxAQMALQBvAvr/CQCSAbwA7f95AT//5P98AOgA8P9PAEb/JgDA/wEBPACZ/yX/RwBh/w4BYQA//xX/DADmAwwAIgCc/2UAIgCX/6r/ZgAD/jcAAQEv/rz/yf9o/BwA+P/B/NL/QQA//BQAUwBp/MH/AQBxAAUAEADhAAcAGwBSAQIADwCxAQIALwBvAvr/DwCTAbwA7f94AT//7/9+AO4A6/9OAEj/PADG/woBNACX/yn/YgBq/xgBWAA8/xn/CQDlAwsAIQCc/2YAIgCW/6v/TgAB/jgADgE2/rz/o/9r/BsAQQCk/NH/GwBC/BUAqQBd/Lr/AwBxAAUAEwDgAAcAHwBSAQIAEwCxAQIAMgBvAvr/FQCUAbsA7/94AT//+f+AAPQA5v9OAEv/TgDL/w8BLQCW/yz/eQBx/x0BUAA6/xz/BQDjAwoAHwCc/2cAIQCV/6z/NQAA/joAFAE6/r3/gv9u/BsAjgCM/M//+v9E/BYA/wBV/LP/BABxAAUAFQDgAAcAIQBSAQIAFwCxAQIANQBvAvn/GgCUAbsA8f93AT//AQCBAPkA4P9NAE3/XQDQ/xUBJQCV/y7/iwB4/yMBRwA4/x//AwDjAwkAHgCc/2gAHwCU/63/FwAA/jwAEQE4/r3/Yv9v/BoA3gB6/Mn/2f9E/BYAVAFQ/Kz/BABxAAUAFwDgAAcAJQBSAQEAGgCxAQAAOABvAvj/IACVAbkA8/92AT7/DgCDAPwA3P9NAE//bwDW/xgBIACU/zH/oAB//yYBQgA4/yH/AQDhAwYAHACb/2cAHQCU/6z/9/8B/j4ACAEz/r//O/9z/BsAJwF1/MT/sv9H/BgAowFb/Kr/BgBxAAUAGQDgAAcAKABRAQAAHwCxAQAAOwBvAvf/JACVAbkA9f92AT7/FgCEAP4A3P9NAFH/fgDa/xoBGwCS/zL/sQCF/ygBOgA1/yP/AADeAwQAGgCc/2kAHgCT/67/1/8G/kIA/QAr/sD/F/97/BwAWwF3/L//jf9L/BkA2wF//Kn/BgBxAAUAGgDgAAcAKgBRAQAAIACwAQAAPABvAvf/KACWAbkA9/91AT7/HgCFAP8A2/9NAFL/iQDd/xsBFQCQ/zT/vwCK/ykBMgAy/yX/"},jog:{n:36,stride:2.303,v:2.879,ank:.1009,d:"AAAPBAAAHwCc/2EAGQCQ/7D/t/8U/lIAsAAT/s7/Ff50/XEAuQBa/PT/8P37/FwAMgEf/O7/FwB5AP//PADvAPv/XQBnAez/XwDGAez/XgCHAuf/ZgCvAaUAMQCXATr/7f+rAO8AXv+9AGH/tABvALUALQB8AF3/GAFQAJgAlABbAFv//P//A///IACa/18AGgCR/6//1/8M/lUAsgAV/tH/Jv6e/XcAhABf/P//9v0o/WgA/wAn/Pf/GAB5AP//PwDuAPr/YQBmAev/YwDFAer/ZACGAub/ZwCvAaQANwCVATj/5f+vAO8Abv+yAFr/qgBlALsAPwB5AFv/DAFAAKIAqABcAFv/+f/uA/3/IgCZ/14AGwCT/63//v8G/lwAsQAW/tf/RP7C/XoARwBr/AUACv5Q/XEAwAAw/Pr/GQB5AP//QADuAPn/YwBlAen/ZQDEAej/ZwCFAuP/aACwAaIAOwCTATb/3P+0AOsAgP+kAFL/ngBdAMAAVAB1AFj//wAyAKsAvgBdAFv/9P/eA/z/IwCV/1gAGwCX/6j/KgAA/mYApwAY/tr/a/7f/XwAEAB6/AwALv5v/XQAhwA8/Pn/GwB4AP//RADtAPf/aQBkAeb/agDCAeT/bQCDAt//awCwAZ4ARQCQATL/1f+4AOQAmv+UAEb/lABVAMMAcABzAFT/8wAjALIA2wBiAFv/7P/UA/z/IACR/1QAGgCb/6P/XQAB/nQAkgAV/tn/nP7r/XoA2v+F/BAAYP57/XIATwBH/Pj/HQB4AP//SADrAPX/bgBiAeT/bwDBAd//cwCCAtr/bgCxAZoATQCMAS7/zf++ANoAt/+EADn/iABPAMQAjwBzAFD/5QAYALgA+wBqAFz/5//UA/3/HwCS/1UAGQCZ/6T/jQAN/n0AcgAL/tf/zf7n/XUAof+I/BEAmP5z/W4AFABH/PX/HgB4AP//SwDrAPb/cgBhAeT/dADAAd7/eACAAtj/bQCxAZoAVwCKAS3/v//FANQA1P94ADP/dwBPAMUArAB4AFL/0wAUAL4AGAF4AGL/4f/XA/3/HQCR/1QAGACa/6T/uAAc/oUASwAD/tb//P7W/XEAaP+L/BAA1P5d/WkA2P9F/PT/IAB3AP//TQDqAPX/dABgAeT/dgC/Ad//fACAAtb/ZgCyAZoAYgCIASz/rf/MAM4A5f9zADL/ZQBUAMMAuwCHAFb/wQAYAL4AJwGRAGj/3v/eA///HACP/1MAFwCb/6L/2QAq/ocAIAAB/tb/Jv+7/WkALP+T/A0AFP89/WIAl/9F/PT/IAB3AP7/TQDqAPT/dQBgAeT/dwC/Ad//fACAAtT/XQCzAZgAbACHASr/mv/TAMcA9P9xADH/UwBcAMAAyACWAFr/sAAhALwAMQGpAG//3v/sAwIAGwCO/1IAFwCc/6H/7wA2/oIA9/8B/tT/Tv+Q/WAA9v6c/AUAVP8R/VoAWv9C/PT/IAB3APz/TADqAPL/cwBhAeT/dQDAAd//ewCAAtL/UQC0AZcAdACHASn/hv/ZAL0A//9wAC//QABiALsAzwCjAF//nQAmALkANwG9AHf/4f//AwUAGACO/1IAGACc/6L//wBA/ncA0f8E/tD/gP9X/VYAyf6j/Pv/n//b/FIAHv86/PP/HwB3APv/SwDrAPD/cQBiAeP/cgDBAd7/eACBAtD/RwC0AZQAeACIASj/dP/eALEABgBwACz/LgBlALYA0gCrAGT/iwAoALgAOQHIAH//5v8QBAkAFwCO/1QAGgCb/6P/AwFE/nAAsP8J/sz/sP8g/U0ApP6q/PD/6P+s/EsA5P4y/O//HgB4APr/SADsAO//bQBjAeL/bADCAd7/cgCDAs//OwC2AZIAeACJASf/Y//iAKQACABxACf/HQBnALEA0gCtAGf/eQApALcAOAHKAIf/7f8dBAwAFQCP/1YAHACa/6X/AgFF/moAkP8R/sb/5v/r/EUAg/6y/OL/MgCE/EMAqv4w/OT/HAB4APn/RADtAO3/ZwBlAeH/ZgDEAdz/bACEAs3/MAC3AZAAdwCKASb/U//mAJgABgBzACP/DABoAK0AzwCsAGr/aAAqALcANAHJAI7/9P8pBA4AFACQ/1cAHQCZ/6b/+wBA/mYAdP8Z/sH/HwC7/EAAYv6+/NX/fQBi/D4Adf43/NX/GgB4APj/PwDuAO3/YABmAeL/XwDFAd7/ZwCGAs3/JAC3AY8AdACNASf/Q//pAJAAAgB2AB7/+/9rAKsAygCrAG7/VwAsALkALwHFAJb/+v8xBBEAEgCQ/1gAHQCY/6f/7wA6/mAAYv8g/r//XQCU/D8AP/7S/Mn/xgBM/DsAQ/5K/Mn/GAB5APj/PADvAO3/XABnAeL/WgDGAd//YgCHAs//HAC4AY8AdACNASf/OP/sAIoAAAB4ABn/8f9uAKsAyACnAHH/TQAvALsAKwG/AJ3///80BBEAEQCP/1cAHgCZ/6b/5QAz/lwAWf8l/r7/mAB7/EEAH/7t/L//CQE+/DwAH/5l/MD/GAB5APj/OwDvAO3/WwBoAeT/VwDHAeD/YACHAtH/FwC4AY8AdgCOASn/Mf/tAIkAAAB6ABX/7P9xAKwAxgCkAHX/SQAzAL0AKQG6AKX/AgAzBBIAEQCP/1YAHgCa/6X/3AAs/lkAW/8k/sD/wwBv/EIABP4M/bT/OgE9/EAAA/6E/Lv/GAB5APn/OgDvAO//WgBoAeb/VgDHAeP/XwCHAtP/FAC3AZEAdQCPASv/L//rAIoA//98ABL/6/9yAK4AwwCgAHj/SQA1AMAAJgGyAKz/BgAtBBIAEQCO/1YAHwCb/6X/1QAo/lkAaP8e/sT/1wBr/EMA9f0u/av/UAE+/EYA6v2n/Lv/FwB5APv/OQDwAPP/WQBpAer/VQDHAej/XQCIAtf/FAC3AZYAdACRAS//Lv/qAJAAAAB+ABL/7f90ALMAxACaAH7/TQA5AMUAJgGpALT/BwAhBBEAEgCP/1YAIQCb/6b/0wAn/lsAf/8W/sr/1QBq/EQA8v1U/af/TgE9/EMA2v3Q/Lv/FQB6AP3/NgDwAPb/WABpAe7/VgDIAez/XQCIAtz/FQC2AZsAcwCTATP/MP/oAJcA+/+BABb/8v91ALgAwQCSAIL/UwA8AMgAJAGbALj/CAAQBBAAFACR/1kAJQCa/6j/0wAp/mAAm/8M/s//vwBs/EMA+f2A/aX/NgE6/DsA0v3//Ln/FQB5AP7/OADwAPr/WABpAfP/VgDIAfL/XgCIAuL/FgCzAaIAcQCWATj/Nf/gAKMA9f+GABz/+v9zAL8AvACLAIf/XQA8AM0AIAGOALz/BwD8Aw4AFQCS/1oAJwCa/6n/1wAr/mUAvv8C/tL/kQBz/EIADv6q/av/BwFD/DEA3/0s/bn/FQB5AAAAOADwAP7/WABpAfn/VwDIAfn/YACIAur/GQCxAaoAbgCYAT7/PP/aALEA7/+JACT/BQB0AMcAuACBAIv/aQBBANEAHQF9AL//BgDoAw4AFgCV/10AKgCZ/6z/1QAr/mQA6P/6/c3/VgCA/DwAMP7R/a//zgBT/C0A+v1U/bX/FQB5AAIAOgDwAAIAWwBoAf3/WgDHAf3/YwCIAu7/IACvAbAAbACZAUL/S//RAL4A5f+OAC3/GQB0AMsAsAB0AI3/fwBFANEAFgFoAL3/AgDaAw8AFwCb/2MAKQCT/7L/wQAo/mEAGADw/cH/FgCM/DEAXf7o/bb/jwBf/C0AIv5s/bb/FgB5AAIAPADvAAYAYABnAQIAYADGAQQAaACHAvb/KwCsAbcAbgCaAUj/Zv/DAM4A3v+TADz/NgBvANEAqQBiAI//ngBFANMADwFJALj/+//RAw8AGgCd/2UAJgCR/7T/qQAf/lkATgDy/bX/2f+U/C0Akv7w/b3/UgBl/C4AV/51/bv/GAB5AAIAPwDuAAcAYwBnAQQAZQDFAQgAbQCGAvr/MgCoAbwAbgCdAUv/gf+yANsA0/+bAEf/UwBoANYAmwBTAI7/vABDANMA/wAvALH/8//NAxAAFwCc/2QAJACR/7P/jQAV/lUAgQD+/av/o/+Z/C0Axv7r/cP/GgBn/DAAlv5r/b//GQB5AAEAQQDuAAUAZgBmAQMAaADFAQcAcgCGAvv/OQCnAbwAbQCeAUr/m/+nAN8AxP+kAEz/bwBpANIAigBOAIf/2QBJAMwA7QAkAKX/7v/RAxAAGACc/2UAIgCQ/7P/awAN/lIArQAO/qb/af+f/CwA9v7U/cv/3v9m/DAA0/5Q/cn/GgB5AAIAQwDuAAYAaQBlAQIAawDEAQYAdQCFAvv/RQCnAbwAagCdAUn/tf+gAN4As/+rAEz/igBvAM0AdwBQAID/9QBXAMQA2QAiAJv/6f/bAxAAFwCc/2UAIQCP/7P/RgAI/k8A0AAg/qX/Nf+l/CwAJv+u/dH/pf9j/C0AF/8m/dL/GwB5AAIARQDtAAUAawBlAQAAbgDEAQMAdgCFAvn/UQCmAbsAYgCcAUj/yf+cANwAoP+xAEr/ngB3AMcAZQBUAHr/CQFlALwAxwAlAJL/6f/oAw8AFwCd/2UAIACP/7T/IQAH/k4A5wAt/qz/BP+u/C4AUv98/df/av9f/CoAW//0/Nr/GwB5AAIARADtAAUAaQBlAf7/bADEAQAAdACFAvf/WACnAboAVwCcAUf/1/+aAN0Ajf+4AEn/qwB/AMIAUQBZAHX/FQFyALQAswApAIv/7P/4Aw4AGQCd/2UAHwCP/7T/+/8I/k8A8wA2/rP/1P63/DIAgv9E/d3/Lv9a/CYAp//B/OL/GgB5AAMAQgDuAAUAZgBmAfz/aADFAf7/cACGAvT/XQCoAbkATACcAUf/3/+bAOAAeP+/AEv/sQCFAL4APABfAHH/GgF6AK4AngAvAIT/7P8IBAwAGgCb/2MAHACP/7L/4P8K/lIA+gA9/rz/s/69/DcAvP8K/eP/+v5S/CcA+f+R/On/GgB5AAMAQgDuAAUAZABmAfv/ZgDFAfz/bgCGAvL/YQCpAbcAQwCcAUf/5v+cAOUAaf/EAFD/tQCHALwALABhAG7/HQF9AKgAjgAwAH3/7/8WBAkAGgCa/2EAGQCQ/7D/x/8N/lQA9gA9/sH/m/7A/EEA+P/U/Ob/x/5I/DEATABp/Or/GwB5AAQAQQDuAAUAYgBmAfr/YgDFAfv/aQCGAvD/ZACrAbUAOwCaAUf/7P+fAOsAWv/IAFb/uQCIALsAHQBlAGz/IAF9AKIAfwAzAHf/9/8iBAgAGgCZ/2AAGACR/6//qP8U/lYA6wA3/sP/e/7J/EkANQCk/Ob/k/5L/DgAmgBK/Of/GwB5AAMAQADvAAMAXgBnAff/XADGAfj/YgCHAu7/YwCrAbIAMQCaAUb/7v+hAPMATP/NAFv/uACHALoADwBpAGr/HQF6AJ4AcAA3AHL/+/8sBAYAGwCZ/2AAFQCQ/6//lf8b/lgA3AAu/sb/Xf7Z/FAAdgCA/OT/Zv5b/DwA5wA1/OT/GAB5AAMAPADvAAMAWwBoAfb/WgDGAfb/XwCHAu3/ZACtAbAALgCaAUX/8P+lAPgASP/OAGD/uACHALoACwBtAGj/HAF4AJsAbQA8AGz///8yBAUAGgCa/2EAFACP/7H/i/8f/lgAyQAi/sr/Qf7x/FUArwBo/OP/R/5y/EAAKAEs/OH/GQB5AAIAPQDvAAEAWwBoAfT/WQDGAfX/XACHAuz/ZQCuAa4ALACZAUT/8/+nAPwARf/OAGX/uQCEALkACgByAGb/HAFzAJgAbQBEAGf///8yBAMAGgCb/2IAFACO/7L/h/8i/lkAuQAY/s3/KP4M/V4A1gBe/OT/MP6N/EwAVQEw/N3/GgB5AAIAPwDvAAAAXgBnAfL/XADGAfT/XQCHAuz/aQCuAawALQCYAUP/9v+pAPwAR//OAGn/uwCBALkADgB3AGb/HQFtAJcAcQBMAGX/AQArBAIAGwCc/2MAFgCN/7P/iv8i/lgAsAAS/s7/FP4s/WgA4ABb/Of/FP6t/FQAXwEv/N7/GAB5AAEAPADvAP7/XQBnAfD/XADGAfD/WwCHAuv/aQCuAakALQCYAUD/9f+qAPoAS//LAGj/uQB9ALcAFAB6AGP/HAFmAJUAeABSAGD/AAAgBAEAHQCc/2IAFwCO/7L/nP8c/lUArwAS/tD/D/5O/W8A1gBa/O3//v3R/FoAUwEo/OP/GAB5AAAAPQDvAP3/XgBnAe7/XgDGAe7/XQCHAur/aQCuAacAMACYAT3/8v+qAPUAVP/FAGb/uAB2ALYAIAB8AGH/GwFcAJcAhQBXAF7/"},run:{n:36,stride:2.905,v:4.1,ank:.0892,d:"AADmAwAAIACg/2UAGQCM/7X/of8g/l8A8wAx/s7/7f24/XEA/gB7/BEAmP1Z/WYAegFG/A0AGQB5AP7/QADuAPv/YQBmAe3/YwDFAe7/ZQCGAun/ZACvAaYAOgCVATr/IwCXAPMAXf/GAFz/4AC+AJMAGwBgAEf/PwHSAGMAegAtADz//f/aAwAAIwCg/2QAGwCO/7T/y/8U/mcA9QAz/tL/EP7O/XMAswCD/B4Avf1u/WoALQFL/BIAGwB4AP7/QwDtAPr/ZABlAez/ZwDEAe7/aQCFAun/ZQCuAaYAPwCVATn/HQCXAO4Acf+2AFj/4QCmAJUAMwBXAEX/QwGtAGgAlAAoADz/+f/OA/7/JQCd/2AAGwCQ/7D/+P8L/nEA7wAz/tn/Ov7d/XgAbwCS/CIA6v17/W8A5gBU/BIAHAB4AP7/RQDtAPr/ZwBlAe3/awDEAe7/bQCFAur/ZgCtAaYARACVATn/EgCXAOcAiv+lAFP/2wCMAJgAUQBQAEb/QAGHAHEAtAAlAD//8//FA/z/IgCX/1sAHACV/6v/LQAF/n4A2AAs/t7/b/7d/XsAJQCe/CYAJP53/XEAmgBc/BMAHQB4AP//SADsAPn/awBkAez/bwDDAe3/cQCEAuj/aQCsAaUASQCTATj/CACZAN0Apv+TAEr/0gB0AJsAcgBNAEb/OAFiAHkA2QAqAET/7P/AA/v/HQCV/1oAHACW/6n/ZgAM/ogAtwAf/uT/qv7T/XwA4P+j/CoAbv5j/XQAUQBd/BIAHgB4AP//SgDrAPn/bwBiAev/cwDBAev/dQCCAuj/bACsAaQAUACRATf//P+eANUAxf+EAEP/xABiAJ8AlwBUAEj/KAFDAIQAAAE8AEv/6P/CA/r/GwCV/1sAHgCW/6r/mAAb/o8AjQAQ/uf/4f6+/XoAmP+n/CwAuP5G/XgABgBc/BEAHwB3AP//TADrAPr/cgBiAez/dQDBAev/dwCCAuf/aQCtAaQAWACPATb/6v+lAM8A4P96AD7/rgBaAKMAtQBmAE3/EQE0AI0AIAFcAFT/5P/FA/r/GQCT/1oAGwCW/6n/wgAt/pMAWwAG/ub/F/+g/XUAUP+u/CoAA/8k/XoAuf9d/BAAIQB3AP//TgDqAPr/cwBiAe3/dgDBAez/eACCAuf/ZACtAaQAYACPATb/0v+uAM0A+f9zADv/lQBbAKYAzQB8AFT/9gAyAJIANgGAAGD/5P/PA/v/GgCS/1cAGQCY/6b/5AA//pEAJAAD/uP/Uv90/W8ACv+4/CQAWP/3/HcAa/9d/BEAIQB3AP7/TgDqAPj/dABiAe3/dgDBAe7/dgCCAuf/WgCtAaQAagCQATX/uP+4AMoADAByADr/egBgAKgA2QCYAFr/2wA1AJcAQAGrAGr/6P/cA/3/GwCQ/1UAFQCY/6X/+QBM/ogA7P8G/t3/if9C/WYAyP7D/BgArP/L/HAAHf9a/BAAIAB3APz/SwDrAPX/cABjAez/cgDCAe7/cACDAuf/TgCsAaIAbgCSATX/nf/BAMIAGABzADf/XQBmAKkA2wCyAF//vgA4AJwAPQHRAHP/7f/pA///GQCP/1QAFgCZ/6T/BQFW/n8Auv8P/tX/yf8N/V0Akf7P/AkABACh/GYA0/5Z/AwAHwB4APv/SQDsAPP/bABkAez/bQDDAe7/agCEAuf/QwCtAaAAcACTATT/hf/LALcAHQB0ADD/RABrAKkA1gDEAF//owA7AKEAMwHsAHf/9f/0AwEAGACP/1UAFwCZ/6X/CQFb/ngAiv8d/s3/CwDb/FQAZf7Z/PP/WQB+/FsAgf5V/Pr/HAB4APr/RADtAPL/ZQBmAev/ZQDFAe7/YgCGAuf/NQCuAZ4AbgCVATP/bf/VAKkAHQB3ACj/KgBvAKgAzADTAF//iAA8AKcAIwECAXv//f/9AwIAFQCQ/1YAGQCZ/6b/BgFc/nIAXP8z/sb/UgCx/E0AO/7q/N//sgBn/E8APf5i/Ob/GgB4APr/PwDuAPL/XwBoAe3/XgDHAfD/WwCHAuj/KgCuAZ4AbACYATX/Wf/dAJ4AHgB6AB3/EwB1AKkAwgDhAF//cABAAK4AEwEUAYD/BAAHBAIAEgCQ/1cAGgCY/6f//QBY/msAOP9I/r//mACR/EkAEv4E/c7/AwFZ/EQAA/59/Nn/GwB4APn/PwDvAPL/XABpAe7/WADHAfP/VQCIAur/IgCsAaAAagCaATf/Sv/jAJUAGgB/ABX/AQB5AKsAtADsAF7/XABEALYAAQEiAYP/CQAOBAIADwCP/1gAGwCY/6f/8gBS/mUAMP9P/r3/1gB+/EYA8P0m/b7/RgFT/D0A1v2h/Mz/HAB4APr/PwDvAPP/WwBpAfD/VQDHAfX/UQCIAu3/HgCrAaEAagCcATn/Qf/oAI8AGACDAAz/9v9+AK0AqwDwAF7/UQBIAL0A9QAmAYf/DQARBAEADgCO/1YAHACa/6b/5wBL/l0AOf9L/r///gB1/EAA2P1M/bD/cgFU/EEAsf3K/L3/GwB4APv/PgDvAPX/WgBpAfH/VADHAfb/TwCIAu//HACsAaIAawCbATr/QP/qAIsAEACGAAX/9P+AAK4AowDuAF7/TQBKAMAA7AAhAYr/EAAPBAEADQCN/1UAHQCa/6X/3wBH/lgAS/9C/sT/DQFx/DgAzf12/ab/gAFR/D4Alv35/Kv/GwB4AP3/PQDvAPf/WABpAfP/UgDIAfj/TQCIAvH/GgCsAaQAaACbATz/QP/oAIsAAQCLAAL/9P9+ALAAmgDmAF3/TgBJAMMA5gAUAYv/EgAKBAAADgCO/1YAHwCa/6b/2QBE/lcAY/82/sn/BQFt/DAAz/2h/Z//dwFM/C4Aiv0s/Z3/GQB5AP7/PADwAPr/WABqAfb/UgDIAfv/TgCIAvX/GgCtAaYAaACbAT7/Rf/jAJEA8/+SAAP/+v97ALMAlQDZAF//VABHAMQA5gD8AI3/FAABBP//EQCQ/1gAIQCa/6j/0QBA/lYAhP8m/sr/5wBm/CYA4f3K/Zr/VgE+/B0AjP1g/ZD/GAB5AP//OwDwAPz/WABpAfn/VADIAf//TwCJAvj/GwCsAaoAaQCdAUL/T//YAJwA5P+ZAAf/BwB0ALcAkgDJAGD/YwBCAMUA6QDgAI3/FADzA/3/FACR/1kAIwCa/6j/yQA9/lYArP8Z/sj/tABh/B8AAP7y/Zz/IwE6/BMAov2S/Y7/GAB5AAAAOwDwAAAAWQBpAf7/VgDIAQQAUgCIAv3/HQCqAbAAaQCfAUf/W//MAKoA1f+iAA//GABvALwAjAC4AGL/dwBBAMUA6ADCAIz/EwDmA/z/FQCS/1sAJQCZ/6r/vwA5/lUA2P8N/r//bABk/BkAKv4R/qL/2gA9/A4Ayf20/ZD/FwB5AAIAOwDwAAQAWgBpAQIAWQDIAQkAVgCIAgEAIwCpAbYAaACgAUz/cP+/ALgAyP+oABj/MgBsAL4AhwChAGP/lABDAMEA5gCdAIn/EADaA/z/FQCW/18AJQCV/67/qwA0/lIACAAC/q7/HgBt/BEAW/4k/qb/jABE/A4A+/3F/Zb/GAB5AAMAPADvAAgAXABpAQYAWwDHAQ0AWwCIAgUAKQCnAbwAZAChAU//if+wAMYAuP+uACT/UgBsAL4AewCGAGP/tgBKALoA3AByAIL/CgDSA/r/FACb/2UAIgCQ/7T/iQAs/lEAQAD9/Zr/0v91/A8Alf4l/q3/PQBK/BEAOP7C/aH/GQB5AAQAPQDvAAsAXABoAQsAXQDHARMAXwCIAgsAMACkAcMAXwCkAVX/p/+fANUAq/+1ADP/dABuAMAAbABsAGP/2wBVALYAzQBIAHz/AgDNA/r/FACc/2YAIgCP/7X/ZAAh/k8AegAF/or/iv97/BAA0P4a/rT/8/9L/BUAfP6v/a7/GgB5AAQAPwDuAAsAXwBoAQwAYADHARQAZACHAg0ANwCiAcYAXwClAVf/yP+RAN4Anv+9AD7/mAB3ALwAWwBZAGD/AAFpAKsAuQAnAHD//f/PA/z/EwCc/2YAIACO/7X/OAAY/k0ArAAU/n7/P/+C/A8ABf/+/br/pP9L/BUAxP6G/bP/GgB5AAMAPwDuAAsAYABoAQkAYQDHARIAZgCHAgsAPQCjAcQAWwCjAVT/5/+KAN8Aiv/GAEb/twCLALMAQwBTAFr/IAGLAJwAoAAZAGT/+v/VA/3/FQCc/2YAHgCO/7X/CgAT/ksA1gAn/nv/+v6N/A8AOf/U/b//V/9L/BIAEP9S/bn/GgB5AAMAPwDvAAkAXwBoAQYAYADHAQ0AZQCIAgkAQQClAcEAVACiAVH/AQCGAN8Adf/PAEz/zgCkAKoAKwBUAFb/NAGzAI8AhgAWAFz/+v/eA///EACh/2wAIgCK/7z/1v8Y/lEA9gAz/nr/uf6c/BEAav+i/cX/C/9N/A0AYv8a/b7/GAB5AAIAPADvAAkAXABoAQMAXQDHAQgAYgCIAgQARQCoAb4ASQCfAU3/FgCGAN4AYP/WAFD/2wC/AKIAFABVAFT/PgHcAIQAbwAUAFX/+v/nAwAAEwCh/2sAHwCK/7v/rf8d/lIADgFC/oT/hf6o/BMAo/9p/cn/xf5L/AcAu//k/MH/GAB5AAMAOgDvAAcAWQBpAf//WQDIAQMAXgCJAv7/SwCrAboAPgCdAUr/KACHAN4ATf/bAFX/5ADYAJwAAABXAFL/QgEAAXsAWgAWAFH//f/wA///FgCg/2kAHACL/7n/iP8j/lMAHgFO/pD/Wv6y/BoA5P8w/dL/fv5G/AoAGQCz/Mb/FgB5AAMANwDwAAcAVQBpAfz/VQDIAf//WgCJAvn/UACtAbcAMgCbAUj/NQCJAOEAOv/gAFv/5gDuAJkA7f9bAFL/PgEgAXUARwAYAE3/AQD5A///GACf/2gAGACL/7j/ZP8u/lQAJgFV/pr/Mf6//CIALgD4/NX/Of5M/BAAfACK/MX/FQB5AAMANADwAAUAUQBpAfj/TwDIAfr/VQCJAvX/UgCvAbIAJwCaAUb/PwCMAOYAKv/lAF//4wABAZUA3f9gAFH/NAE8AWwANwAdAEr/BgAFBAEAFwCe/2cAFQCK/7f/SP82/lYAIQFT/qL/C/7R/C0AegDE/Nb/BP5d/BkA3ABp/MT/FgB5AAIANADwAAMATgBpAfP/TADIAfT/UQCJAvD/VQCzAawAHgCVAUL/RQCRAOsAHP/mAGL/3QARAZAA0P9iAE//KQFQAWIAKgAgAEX/BwAMBAIAFgCe/2cAEwCK/7f/NP8+/lcAFwFL/qv/5f3r/DcAyACd/NL/1P14/CEAOQFW/MD/GAB5AAEANwDwAAAATwBpAe//SwDHAe7/UACIAuv/WAC1AaYAGwCSAT7/TQCVAPAAF//lAGT/2wAaAYwAzP9kAE3/IgFcAVoAJgAkAEL/CQAQBAMAFgCg/2kAEwCI/7r/KP9G/lkACwFA/rT/xv0K/UQADwGG/ND/qf2Y/CwAiQFR/L7/GQB5AAEAOQDwAP//UgBoAez/TQDGAez/UgCHAuj/XQC2AaMAHACQATz/TwCXAPQAGP/kAGf/2wAaAYkAzv9mAE3/IAFcAVMAKQAnAED/CgAOBAMAFwCi/2sAFACG/7z/J/9K/loA/QA0/r3/sf0q/VEAPQF8/NL/hv28/DUAvAFV/Lv/GQB5AP//OQDvAP7/UwBoAev/UADGAev/UgCHAub/XgC2AaIAHwCQATv/SACZAPcAHv/iAGn/2QATAYcA1f9nAEz/IQFQAVAAMQAqAD7/CwALBAMAFwCh/2oAFQCI/7v/NP9C/lgA8AAs/sT/qP1L/V0AUgF4/Nr/cf3h/D8A0QFY/MH/GQB5AP//OgDvAPz/VgBoAer/UwDGAen/VACHAuX/YAC1AaEAIwCRATn/PwCZAPYAJ//eAGj/2gAEAYYA3/9nAEv/JwE6AU4AOwArADz/CAADBAMAGQCg/2gAFwCK/7j/Uf81/lUA5QAo/sr/sf1v/WcASwF1/Or/b/0J/U4AygFQ/NT/GgB5AP7/PQDvAPv/WgBnAen/WADFAen/WQCGAuT/YQCzAaEAKgCRATj/NQCZAPQANf/XAGT/3ADxAIYA7/9kAEj/MAEcAU8ATAAqADr/BAD2AwIAHQCf/2UAGQCN/7X/dv8o/lcA6AAs/sz/yf2V/W0AMAF2/Pz/fv0y/VkArgFI/PL/GgB5AP7/PwDuAPr/XgBmAer/XwDFAer/YACGAuX/YwCyAaIAMwCTATf/LQCYAPIASP/PAGD/4gDYAIsABABhAEb/PAH4AFgAYgAqADn/"}},zf={};function Wm(i){let e=Xm[i];if(!e)return null;let t=Uint8Array.from(atob(e.d),o=>o.charCodeAt(0)),n=new DataView(t.buffer),s=Qm.length+1,r=new Float32Array(e.n*s*3);for(let o=0,a=0;o<e.n;o++){let l=o*s*3;for(let c=0;c<3;c++)r[l+c]=n.getInt16(a+c*2,!0)/1e3;a+=6;for(let c=1;c<s;c++){for(let h=0;h<3;h++)r[l+c*3+h]=r[l+h]+n.getInt16(a+h*2,!0)/1e3;a+=6}}return zf[i]={n:e.n,F:r,NJ:s,stride:e.stride,v:e.v,ank:e.ank}}var ai={joints:["pelvis",...Qm],cycles:Object.keys(Xm),cyc:i=>zf[i]||Wm(i),cycle(i,e,t,n=1){let s=zf[i]||Wm(i);if(!s)return null;e=(e%1+1)%1;let r=e*s.n,o=Math.floor(r)%s.n,a=(o+1)%s.n,l=r-Math.floor(r),c=s.NJ,h=s.F;t=t||{};for(let u=0;u<c;u++){let f=o*c*3+u*3,d=a*c*3+u*3,g=t[ai.joints[u]]||(t[ai.joints[u]]=[0,0,0]);for(let A=0;A<3;A++){let m=(h[f+A]*(1-l)+h[d+A]*l)*n;g[A]=n===1?m:g[A]+m}}return t}};var bs={uHC:{value:0},uRim:{value:0},uRimCol:{value:new ge("#d6e2ff")},uGround:{value:1}},NM=.8701,UM=!(typeof location<"u"&&/[?&]run=arms\b/.test(location.search)),_i=Math.PI/180,gt=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),Ym=(i,e,t)=>({x:i.x+(e.x-i.x)*t,y:i.y+(e.y-i.y)*t}),wa=new URL(".",import.meta.url).href,Gf=null,Vf=null;function bc(i,e){let t=new ba,n=s=>new Promise((r,o)=>t.load(wa+s,r,void 0,o));return Gf=Gf||(async()=>{let s=new ys,[r,o,a]=await Promise.all([n("human_m.glb"),s.loadAsync(wa+"skinmask.png"),s.loadAsync(wa+"skinmask2.png")]);for(let l of[o,a])l.colorSpace=bn,l.flipY=!1,l.anisotropy=4;return{man:r,fem:null,mask:o,mask2:a,hairTex:tb()}})(),Gf.then(async s=>(i&&!s.fem&&(Vf=Vf||n("human_f.glb").catch(()=>null),s.fem=await Vf),e&&(s.pro=await FM(),s.pro.mode=e==="one"?"one":"all"),s))}var mc=["short01","short02","short04","afro01"],Wf=null;function FM(){return Wf=Wf||(async()=>{let i=new ba,e=new ys,t=g=>new Promise((A,m)=>i.load(wa+"pro/"+g,A,void 0,m)),n=async(g,A)=>{let m=await e.loadAsync(wa+"pro/"+g);return m.flipY=!1,m.colorSpace=bn,m.anisotropy=8,A&&(m.wrapS=m.wrapT=Hn),m},s=g=>{let A=null;return g.scene.traverse(m=>{m.isMesh&&!A&&(A=m.geometry)}),A},[r,o,a,l,c,h,u,...f]=await Promise.all([n("skin_light.webp"),n("skin_dark.webp"),n("fabric.webp",!0),t("brow.glb"),t("lash.glb"),n("brow.webp"),n("lash.webp"),...mc.map(g=>t("hair_"+g+".glb")),...mc.map(g=>n("hair_"+g+".webp",!0))]),d={};return mc.forEach((g,A)=>{d[g]={geo:s(f[A]),tex:f[mc.length+A]}}),{skin:[r,o],fabric:a,brow:{geo:s(l),tex:h},lash:{geo:s(c),tex:u},hair:d,env:null,mode:"one"}})(),Wf}function wc(i){let e=new Ao(i);e.compileEquirectangularShader();let t=s=>{let a=new Float32Array(131072),l=s?[[40,26],[-40,26],[140,26],[-140,26]]:[[55,48]];for(let u=0;u<128;u++)for(let f=0;f<256;f++){let d=(f/256-.5)*2*Math.PI,g=(.5-(u+.5)/128)*Math.PI,A;if(g>0){let p=Math.min(1,g/(Math.PI/2));A=s?[.014+.012*(1-p),.018+.014*(1-p),.034+.026*(1-p)]:[.26+.5*(1-p),.45+.4*(1-p),.9+.1*(1-p)]}else if(g>-6*_i){let p=.7+.3*Math.sin(g*600);A=s?[.05*p,.05*p,.065*p]:[.3*p,.31*p,.35*p]}else{let x=1-.45*Math.min(1,-g/(Math.PI/2));A=s?[.06*x,.13*x,.05*x]:[.17*x,.34*x,.12*x]}for(let[p,x]of l){let M=p*_i,v=x*_i,T=Math.atan2(Math.sin(d-M),Math.cos(d-M)),b=Math.hypot(T*Math.cos(g),g-v),C=Math.exp(-(b*b)/(2*.028*.028))*(s?9:7),L=Math.exp(-b/.22)*(s?.25:.35);A=[A[0]+C+L,A[1]+C*.97+L*.95,A[2]+C*.9+L*.85]}let m=(u*256+f)*4;a[m]=A[0],a[m+1]=A[1],a[m+2]=A[2],a[m+3]=1}let c=new ms(a,256,128,Un,ni);c.mapping=ha,c.colorSpace=Sn,c.needsUpdate=!0;let h=e.fromEquirectangular(c);return c.dispose(),h.texture},n={day:t(!1),night:t(!0)};return e.dispose(),n}var kM=/^(upperarm|lowerarm|hand|index|middle|pinky|ring|thumb)/,OM=/^(hand|index|middle|pinky|ring|thumb)/,gc=[["walk",1.261],["jog",2.879],["run",4.1]];function HM(i){let e=i.replace(/_(l|r)$/,"");return e==="Head"||e==="neck_01"?8:/^spine|^clavicle/.test(e)?1:e==="upperarm"?2:e==="lowerarm"?3:OM.test(e)?9:e==="pelvis"?4:e==="thigh"?5:e==="calf"?6:e==="foot"||e==="ball"?7:1}function zM(i,e,t){if(e===2||e===3||e===9)return 0;let n=t.uCut.value,s=t.uHip.value,r=t.uNeck.value,o=t.uLong.value>.5,a=h=>Math.min(1,Math.max(0,h)),l=e===8?i.y<r+.012-Math.max(0,i.z)*.6?1:0:e===1||e===4?i.y>s+n.x?1:2:e===5?i.y>s-n.y||o?2:0:e===6?i.y<t.uAnkle.value+.06?4:i.y>t.uKnee.value-n.z&&!o?0:3:e===7?i.y<t.uAnkle.value+.06?4:3:1,c=l===1||l===6?.012:l===2?.009:l===3?.003:l===4||l===5?.006:0;return l===1&&(e===1||e===4)&&(c+=.006*a(1-(i.y-s-n.x)/.05)),l===2&&e===5&&(c+=.004*a(1-(i.y-(s-n.y))/.04)),l===1?c*a((r-.03-i.y)/.06):c}var qm=`
uniform vec3 uShirt, uShirt2, uShorts, uSocks, uBoot, uSkin, uHair, uTrim, uBand, uGlove, uLip, uScalp, uShortsTrim, uSockTrim; uniform float uPat, uLs, uGk, uScalpW, uLong, uHC, uRim; uniform vec3 uRimCol; uniform vec3 uSole, uBootAcc; uniform float uFootY, uHeelZ, uToeZ, uFootX; uniform vec4 uCut; uniform float uArmW, uCapt;   // uCut: shirt hem below the hips, shorts length, sock top below the knee, sleeve length (v143)
uniform float uHip, uKnee, uAnkle, uNeck, uHipX, uHairH, uBeardW, uBrowW, uBrowT; uniform vec3 uSh, uArm, uBrow, uBeard; uniform sampler2D uMask, uMask2;
varying vec3 vRest; varying vec2 vKUv; flat varying float vGroup;
int kitPart(vec3 r, float g){
  int gi = int(g + .5);
  if (gi == 8) return r.y < uNeck + .012 - max(0.0, r.z) * .6 ? 1 : 0;   // the neckline: a crew neck, lower at the front
  if (gi == 1 || gi == 4) return r.y > uHip + uCut.x ? 1 : 2;
  if (gi == 2){ float t = dot(vec3(abs(r.x), r.y, r.z) - uSh, uArm); return (t < uCut.w || uLs > .5 || uGk > .5) ? 1 : 0; }
  if (gi == 3) return (uLs > .5 || uGk > .5) ? 6 : 0;
  if (gi == 9) return uGk > .5 ? 5 : 0;
  if (gi == 5) return (r.y > uHip - uCut.y || uLong > .5) ? 2 : 0;   // trousers: the shorts run on down the thigh
  if (gi == 6) return r.y < uAnkle + .06 ? 4 : (r.y > uKnee - uCut.z && uLong < .5 ? 0 : 3);
  if (gi == 7) return r.y < uAnkle + .06 ? 4 : 3;
  return 1;
}
float kitThick(int p){ return (p == 1 || p == 6) ? .012 : p == 2 ? .009 : p == 3 ? .003 : (p == 4 || p == 5) ? .006 : 0.0; }
/* the shirt hem hangs 6 mm off the shorts and the shorts hem 4 mm off the thigh, so the garments read as layers, not paint */
float kitFlare(int p, vec3 r, float g){ int gi = int(g + .5);
  if (p == 1 && (gi == 1 || gi == 4)) return .006 * clamp(1.0 - (r.y - uHip - uCut.x) / .05, 0.0, 1.0);
  if (p == 2 && gi == 5) return .004 * clamp(1.0 - (r.y - (uHip - uCut.y)) / .04, 0.0, 1.0);
  return 0.0; }`,GM=`
/* a modern boot, cut on the foot's rest bounds: a sole plate, a heel counter and a stripe sweeping up from the toe in the accent colour,
   laces on the instep, a knit collar at the top, a darker toe. The rest is the boot colour, glossy (v142) */
vec3 bootColor(vec3 r){
  float yS = r.y - uFootY, zf = clamp((r.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), ax = abs(abs(r.x) - uFootX);
  if (yS < .016 + .012 * smoothstep(.84, 1.0, zf)){   // the sole plate, thick, wrapping up over the toe as a bumper
    if (yS < .005){ vec2 q = vec2(ax, r.z - uHeelZ); float sd = min(min(length(q - vec2(.016, .03)), length(q - vec2(.024, .13))), min(length(q - vec2(.03, .165)), length(q - vec2(.022, .20))));
      if (sd < .006) return uBootAcc; }   // the stud bases, seen from under the boot
    return uSole; }
  vec3 c = uBoot;
  float sw = yS - (.052 - .024 * zf), hw = .005 + .007 * zf;   // a bold stripe, thick and low at the toe box, thinning as it sweeps up toward the heel
  if (zf > .1 && zf < .92){ if (abs(sw) < hw) c = uSole; else if (abs(sw) < hw + .004) c = uBootAcc; }
  if (r.y > uAnkle - .03 && zf > .4 && zf < .78 && ax < .014 && mod(r.z - uHeelZ, .018) < .006) c *= .82;   // laces across the instep
  if (r.y > uAnkle + .012) c = c * .8 * (1.0 + .06 * sin((r.y - uAnkle) * 900.0));   // the ribbed knit collar above the ankle
  if (zf > .9) c *= .92;   // the toe box
  return c;
}
vec3 kitColor0(int part){
  vec3 r = vRest; float pat = uHC > .5 ? 0.0 : uPat;   // high contrast: every shirt solid
  if (part == 0) return uSkin; if (part == 5) return uGlove; if (part == 4) return bootColor(r); if (part == 6) return uGk > .5 ? uShirt : uShirt2;
  if (part == 3) return (r.y > uKnee - .16 && r.y < uKnee - .13) ? uSockTrim : uSocks;
  if (part == 2){ vec3 sc = (abs(abs(r.x) - (uHipX + .075)) < .012 && r.y < uHip + .03) ? uShortsTrim : uShorts;
    if (r.y < uHip - uCut.y + .012 && uLong < .5) sc *= .8;   // a stitched hem
    return sc * mix(.68, 1.0, clamp((uHip + uCut.x - r.y) / .035, 0.0, 1.0)); }   // the shirt hem shades the top of the shorts
  vec3 c = uShirt;
  if (pat == 1.0 && mod(floor((r.y - uHip - .05) / .11), 2.0) == 1.0) c = uTrim;
  else if (pat == 2.0 && mod(floor((r.x + 1.0) / .085), 2.0) == 0.0) c = uShirt2;
  else if (pat == 3.0 && abs(mod(r.x + 1.0, .055) - .0275) < .006) c = uTrim;
  else if (pat == 4.0 && abs(r.x * .9 + (r.y - (uNeck - .25)) * .6) < .05 && r.z > -.02) c = uTrim;
  if (uHC < .5 && pat != 1.0 && r.y > uNeck - .31 && r.y < uNeck - .24 && r.z > .02) c = uBand;
  float vn = r.y - (uNeck - .055); if (vn > 0.0 && r.z > .01 && abs(abs(r.x) - (.01 + .045 * clamp(vn / .055, 0.0, 1.0))) < .01) c = uTrim;   // a V of trim along the neckline
  if (int(vGroup + .5) == 2){ float t = dot(vec3(abs(r.x), r.y, r.z) - uSh, uArm); if (t > uCut.w - .025 && t < uCut.w - .005) c = uTrim; if (uCapt > .5 && t > .03 && t < .062) c = vec3(1.0, .82, .12); }   // the sleeve trim, and the captain's armband
  if (r.y < uHip + .12 && abs(r.x) < .2 && r.z < -.03) c *= .88;
  if ((int(vGroup + .5) == 1 || int(vGroup + .5) == 4) && r.y < uHip + uCut.x + .012) c *= .74;   // a stitched hem
  return c;
}
/* high-contrast kits: shirt, shorts, socks and sleeves pushed away from grey, so two teams read apart at 60 m */
vec3 kitColor(int part){ vec3 c = kitColor0(part); if (uHC > .5 && (part == 1 || part == 2 || part == 3 || part == 6)){ float l = dot(c, vec3(.3, .59, .11)); c = clamp(mix(vec3(l), c, 1.5), 0.0, 1.0); c = mix(c, step(.5, c), .25); } return c; }`,VM=`{ float rimN = pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 2.5);
  vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); rimN *= .45 + .55 * saturate(dot(geometryNormal, upV) * .6 + .5);
  reflectedLight.indirectDiffuse += uRim * rimN * uRimCol * (.4 + .6 * diffuseColor.rgb); }`,xc=`
uniform float uGround; varying float vGY;`,Zm=`
vGY = (modelMatrix * vec4(transformed, 1.0)).y;`,Jm=`{ float gh = max(vGY, 0.0); outgoingLight *= mix(1.0, mix(.38, 1.0, smoothstep(.004, .034, gh)) * mix(.78, 1.0, smoothstep(.03, .15, gh)), uGround); }
`;function $m(i,e){return i.onBeforeCompile=t=>{t.uniforms.uGround=bs.uGround,t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+xc).replace("#include <project_vertex>","#include <project_vertex>"+Zm),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+xc).replace("#include <opaque_fragment>",Jm+"#include <opaque_fragment>")},i.customProgramCacheKey=()=>e,i}var Km="varying vec3 vRestN;",WM=`
uniform sampler2D uSkinD, uFab; uniform float uCalfX, uCalfZ, uNeckZ, uSkinBump, uLipW;
float gSkin = 0.0;
float proFab(vec3 r, vec3 n){ vec3 w = n * n; w /= (w.x + w.y + w.z + 1e-4); float s = 62.5;   // the knit tile is 1.6 cm, sampled from three sides of the rest body
  return texture2D(uFab, r.yz * s).r * w.x + texture2D(uFab, r.xz * s).r * w.y + texture2D(uFab, r.xy * s).r * w.z; }
float proSeam(vec3 r, vec3 n, int gi){
  if (gi == 1 || gi == 4) return smoothstep(.90, .97, abs(n.x)) * step(r.y, uNeck - .06) * step(uHip + uCut.x + .015, r.y);   // the shirt's side seams
  if (gi == 2){ float t = dot(vec3(abs(r.x), r.y, r.z) - uSh, uArm); return 1.0 - smoothstep(.003, .008, abs(t - .012)); }    // the sleeve set in at the shoulder
  if (gi == 5) return smoothstep(.86, .95, abs(n.x)) * step(uHip - uCut.y + .02, r.y);                                       // the shorts' side seams
  return 0.0; }
float proHeight(int p, vec3 r, vec3 n, int gi){
  if (p == 0) return (texture2D(uSkinD, vKUv).g - .5) * uSkinBump;
  if (p == 4 || p == 5) return 0.0;
  float h = (proFab(r, n) - .5) * .7;
  if (p == 3) h = .45 * sin(atan(r.z - uCalfZ, abs(r.x) - uCalfX) * 64.0);
  else if (p == 1 && gi == 8) h = .5 * sin(atan(r.x, r.z - uNeckZ) * 72.0);
  else if (gi == 2){ vec3 d = vec3(abs(r.x), r.y, r.z) - uSh; float t = dot(d, uArm); if (p == 1 && t > uCut.w - .025){ d -= uArm * t; h = .5 * sin(atan(d.y, d.z) * 48.0); } }
  if (p != 3) h += .3 * sin(r.y * 55.0 + r.x * 30.0) * sin(r.x * 70.0 - r.z * 25.0 + r.y * 15.0);
  return (h - .9 * proSeam(r, n, gi)) * .0012; }
vec3 proNormal(vec3 surfPos, vec3 surfNorm, float h, float faceDirection){
  vec3 dpx = dFdx(surfPos), dpy = dFdy(surfPos); vec2 dh = vec2(dFdx(h) / max(length(dpx), 1e-6), dFdy(h) / max(length(dpy), 1e-6));
  vec3 sx = normalize(dpx), sy = normalize(dpy), R1 = cross(sy, surfNorm), R2 = cross(surfNorm, sx); float fDet = dot(sx, R1) * faceDirection;
  return normalize(abs(fDet) * surfNorm - sign(fDet) * (dh.x * R1 + dh.y * R2)); }`,QM=`
void RE_Direct_Pro(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight){
  RE_Direct_Physical(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  if (gSkin > 0.0){ float d = dot(geometryNormal, directLight.direction); float wrap = saturate((d + .55) / 1.55) - saturate(d);
    reflectedLight.directDiffuse += directLight.color * BRDF_Lambert(material.diffuseColor) * wrap * vec3(1.0, .42, .3) * .8 * gSkin; } }
#undef RE_Direct
#define RE_Direct RE_Direct_Pro`,XM="gSkin = kPart == 0 ? 1.0 : 0.0; if (kPart == 0) kc *= texture2D(uSkinD, vKUv).rgb * 2.0; else if (kPart != 4 && kPart != 5){ kc *= .86 + .28 * proFab(vRest, vRestN); kc *= 1.0 - .45 * proSeam(vRest, vRestN, int(vGroup + .5)); }",YM=`#include <normal_fragment_maps>
{ float ph = proHeight(kPart, vRest, vRestN, int(vGroup + .5)); normal = proNormal(-vViewPosition, normal, ph, faceDirection); }`,qM=()=>{let i=it.lights_physical_fragment;for(let e of["material.sheenColor = sheenColor;","material.clearcoat = clearcoat;"])i.includes(e)||console.warn("pro: three changed",e);return i.replace("material.sheenColor = sheenColor;","material.sheenColor = (kPart == 1 || kPart == 2 || kPart == 3 || kPart == 6) ? sheenColor : vec3(0.0);").replace("material.clearcoat = clearcoat;","material.clearcoat = kPart == 4 ? clearcoat : 0.0;")},vc=["#f1c7a5","#e0ac85","#c68863","#a0663f","#7a4a2a","#5b3620"];function $M(i,e){let t=(i.boot||"#111318").toLowerCase(),n=((i.num||0)*5+((i.skin||"#000000").charCodeAt(4)||0)+((i.hair||"#000000").charCodeAt(3)||0))%3;return e==="press"?{boot:t,sole:Wi(t,"#000000",.4),acc:t}:t==="#111318"?{boot:"#15171b",sole:"#f4f4f2",acc:["#d8ff2e","#ff6a1a","#2fb7ff"][n]}:t==="#f2f2f2"?{boot:"#f4f4f2",sole:"#15171b",acc:["#ff3d9e","#2fb7ff","#d8ff2e"][n]}:t==="#ff4fa3"?{boot:"#ff3d9e",sole:"#f4f4f2",acc:["#15171b","#2a4cff","#d8ff2e"][n]}:t==="#29d3ff"?{boot:"#2a4cff",sole:"#f4f4f2",acc:["#ff2fa0","#d8ff2e","#ff6a1a"][n]}:t==="#ffb000"?{boot:"#ff8a1a",sole:"#15171b",acc:["#f4f4f2","#2a4cff","#d8ff2e"][n]}:t==="#7cf04f"?{boot:"#7cf04f",sole:"#15171b",acc:["#f4f4f2","#ff2fa0","#2a4cff"][n]}:{boot:t,sole:Wi(t,"#000000",.4),acc:Wi(t,"#ffffff",.5)}}function Wi(i,e,t){let n=new ge(i),s=new ge(e);return"#"+n.lerp(s,t).getHexString()}var ln=i=>new P(i[0],i[1],i[2]),yc=class{constructor(e,t,n,s){this.P=t,this.E=s,this.scene=new Vt,e.add(this.scene),this.list=[],this.shared=new Set([n.mask,n.mask2,n.hairTex]),this.shadowTex=Ht(64,64,h=>{let u=h.createRadialGradient(32,32,2,32,32,30);u.addColorStop(0,"rgba(0,0,0,.3)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,64,64)});let r=t.ta?t.ta[2]:s.KIT.att,o=t.td?t.td[2]:s.KIT.def,a=n.pro||null,l=t.vic?"victim":"receiver";if(this.pro=a,a){this.env=t.venue==="day"||t.venue==="park"?a.env.day:a.env.night;for(let h of Object.values(a.hair))this.shared.add(h.geo),this.shared.add(h.tex);for(let h of["brow","lash"])this.shared.add(a[h].geo),this.shared.add(a[h].tex);this.shared.add(a.fabric);for(let h of a.skin)this.shared.add(h);this.footTex=Ht(64,32,h=>{h.scale(2,1);let u=h.createRadialGradient(16,16,1,16,16,16);u.addColorStop(0,"rgba(0,0,0,.86)"),u.addColorStop(.45,"rgba(0,0,0,.66)"),u.addColorStop(.75,"rgba(0,0,0,.22)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,32,32)})}let c=(h,u,f)=>{if(!h)return;let d=h.role||f;this.list.push(new _c(this,h,h.kit||u,d,n,a&&(a.mode==="all"||d===l)?a:null))};t.defs.forEach((h,u)=>c(h,o,"def"+(u+1))),c(t.gk,s.KIT.gk,"gk"),t.atts.forEach((h,u)=>c(h,r,h===t.rec?"receiver":"att"+(u+1))),c(t.passer,r,"passer"),(t.extras||[]).forEach((h,u)=>c(h,r,t.pk?"kicker":"extra"+(u+1))),this.hdr=t.scene==="corner"||t.scene==="throwflick"||!!t.hdr;for(let h of[/^def/,/^(att|receiver|passer)/]){let u=this.list.find(f=>h.test(f.role));u&&(u.U.uCapt.value=1)}}dispose(){let e=this.shared,t=new Set;this.scene.traverse(n=>{n.isSkinnedMesh&&n.name==="Eyes"&&t.add(n.geometry)}),this.scene.traverse(n=>{if(n.isMesh){n.geometry&&!t.has(n.geometry)&&!e.has(n.geometry)&&n.geometry.dispose();for(let s of[].concat(n.material||[])){for(let r of["map","bumpMap","roughnessMap"]){let o=s[r];o&&o!==this.shadowTex&&o!==this.footTex&&!e.has(o)&&o.dispose()}s.dispose()}}}),this.shadowTex.dispose(),this.footTex&&this.footTex.dispose(),this.scene.parent?.remove(this.scene),this.list=[]}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}update(e,t){let n=this._t==null?.016666666666666666:Math.max(0,Math.min(.1,(performance.now()-this._now)/1e3));this._t=e,this._now=performance.now();for(let s of this.list)s.update(e,n,t)}outlineCheck(e){let t=[];for(let n of this.list){let s=n.nearest(),r=this.E.leadPart(n.p,e);t.push({role:n.role,lead:r.n,leadY:r.y,rigY:s.y,rigPart:s.part,gap:s.y-r.y,rigZ:s.z,leadZ:r.z})}return t}},_c=class{constructor(e,t,n,s,r,o){this.o=e,this.p=t,this.kit=n,this.role=s,this.E=e.E,this.P=e.P,this.mask=r.mask,this.mask2=r.mask2,this.hairTex=r.hairTex,this.pro=o||null,this.env=o?e.env:null;let a=t.fem&&r.fem?r.fem:r.man,l=a.userData;this.model=Gm(a.scene),this.group=new Vt,this.group.add(this.model),e.scene.add(this.group),this.bones={},this.model.traverse(d=>{d.isBone&&(this.bones[d.name]=d),d.isSkinnedMesh&&(d.frustumCulled=!1)});let c=vc.indexOf(t.skin),h=this.eth={african:c<0?0:[0,0,.35,.7,1,1][c],asian:c>=0&&c<=2&&(t.num||0)%3===0?.9:0};this.J={};for(let[d,g]of Object.entries(l.joints)){let A=g.head.slice(),m=g.tail.slice();for(let p of["african","asian"]){let x=l.jointsMorph[p][d];for(let M=0;M<3;M++)A[M]+=h[p]*x.h[M],m[M]+=h[p]*x.t[M]}this.J[d]={head:A,tail:m,dir:ln(m).sub(ln(A)).normalize()}}if(this.J.eye=l.eye,this.J.mouth=l.mouth,this.J.top=l.top,h.african||h.asian){for(let[d,g]of Object.entries(this.bones)){let A=g.parent&&g.parent.isBone?this.J[g.parent.name].head:[0,0,0];g.position.set(this.J[d].head[0]-A[0],this.J[d].head[1]-A[1],this.J[d].head[2]-A[2])}this.model.updateMatrixWorld(!0),this.model.traverse(d=>{d.isSkinnedMesh&&(d.skeleton.boneInverses=d.skeleton.bones.map(g=>g.matrixWorld.clone().invert()),d.bind(d.skeleton,d.matrixWorld),d.morphTargetInfluences&&(d.morphTargetInfluences=[h.african,h.asian]))})}if(this.model.updateMatrixWorld(!0),this.paint(),this.face(),this.hands(),this.sc=1.748/l.top,this.model.scale.setScalar(this.sc),this.shadow=new ke(new an(1,1),new Xt({map:e.shadowTex,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.015,this.shadow.scale.set(1.1,.9,1),this.group.add(this.shadow),this.pro){this.shadow.material.opacity=.6,this.footSh={};for(let d of["l","r"]){let g=new ke(new an(1,1),new Xt({map:e.footTex,transparent:!0,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=.012,g.scale.set(.34,.15,1),g.renderOrder=1,this.group.add(g),this.footSh[d]=g}}this.hdg=null,this.worldQ={},this.ph0=Math.random()*6.28,this.lift=0,this.look=0;let u=this.J,f=(d,g)=>ln(u[g].head).sub(ln(u[d].head)).length();if(this.legK=(f("thigh_l","calf_l")+f("calf_l","foot_l"))*this.sc/.94,this.applyPose(this.E.pose(0,0,1,0),0,1,0),this.model.updateMatrixWorld(!0),this.footOff=-this.lowest()+(this.role==="press"?0:.008),this.model.position.y=this.footOff,this.footSh){this.model.updateMatrixWorld(!0);let d=new P;this.bones.foot_l.getWorldPosition(d),this.group.worldToLocal(d),this.footRest=d.y}}lowest(){let e=this.J,t=this.sc,n=new P,s=9;for(let r of["ball_l","ball_r","foot_l","foot_r"]){let o=this.bones[r];o&&(o.getWorldPosition(n),this.group.worldToLocal(n),s=Math.min(s,n.y-(r.startsWith("ball")?e.ball_l.head[1]:e.foot_l.head[1])*t))}return s}paint(){let e=this.p,t=this.kit,n=t===this.E.KIT.gk||t===this.E.KIT.gk2,s=!!e.ls,r=t.trim||"#ffffff",o=this.J,a=e.hs||0,l=Wi(t.shirt,t.trim&&t.trim!==t.shirt?t.trim:"#ffffff",.4),c=new P,h=e.skin||"#e0ac85",u=e.hair||"#1b1410",f={hoops:1,stripes:2,pin:3,sash:4},d=I=>({value:new ge(I)}),g=(I,B)=>{let N=new ge(I),F=new ge(B);return Math.abs(N.r-F.r)+Math.abs(N.g-F.g)+Math.abs(N.b-F.b)>.45},A=t.plain?t.shorts:g(r,t.shorts)?r:g(t.shirt,t.shorts)?t.shirt:"#ffffff",m=t.plain?t.socks:g(r,t.socks)?r:g(t.shirt,t.socks)?t.shirt:t.shorts;this.bootLk=$M(e,this.role);let p=this.role==="press"?0:(e.num||0)*31+(e.skin||"#000000").charCodeAt(1)*7+(e.hair||"#000000").charCodeAt(2)*3>>>0,x=this.role==="press"?[.05,.24,.06,.12]:[[.04,.05,.065][p%3],[.21,.24,.27][(p>>2)%3],[.03,.06,.1][(p>>4)%3],[.1,.12,.145][(p>>6)%3]],M=this.role==="press"?0:[-.004,0,.004,.008][(p>>8)%4];this.U={uShirt:d(t.shirt),uShirt2:d(t.shirt2||t.shirt),uShorts:d(t.shorts),uSocks:d(t.socks),uShortsTrim:d(A),uSockTrim:d(m),uBoot:d(this.bootLk.boot),uSole:d(this.bootLk.sole),uBootAcc:d(this.bootLk.acc),uFootY:{value:0},uHeelZ:{value:-.05},uToeZ:{value:.2},uFootX:{value:.09},uCut:{value:new Mt(...x)},uArmW:{value:M},uCapt:{value:0},uSkin:d(h),uHair:d(u),uTrim:d(r),uBand:d(l),uGlove:d("#f2f2f2"),uLip:d(Wi(h,"#7a2a2a",.4)),uScalp:d(a===1?Wi(u,h,.5):Wi(u,"#000000",.12)),uScalpW:{value:this.pro?.4:1},uBrow:d(Wi(u,h,.22)),uBrowW:{value:this.pro?.3:e.fem?.88:.95},uBrowT:{value:e.fem?.3:.12},uHairH:{value:this.pro?0:a===1?.0015:.004},uMask2:{value:this.mask2},uBeard:d(Wi(u,h,.45)),uBeardW:{value:!e.fem&&((e.num||0)*7+(e.skin||"").charCodeAt(3))%4===0?.35:0},uPat:{value:f[t.pat]||0},uLs:{value:s?1:0},uGk:{value:n?1:0},uLong:{value:t.long?1:0},uHip:{value:o.thigh_l.head[1]},uKnee:{value:o.calf_l.head[1]},uAnkle:{value:o.foot_l.head[1]},uNeck:{value:o.neck_01.head[1]},uHipX:{value:o.thigh_l.head[0]},uSh:{value:ln(o.upperarm_l.head)},uArm:{value:o.upperarm_l.dir.clone()},uMask:{value:this.mask},uSkinD:{value:this.pro?this.pro.skin[vc.indexOf(h)>=3?1:0]:null},uFab:{value:this.pro?this.pro.fabric:null},uCalfX:{value:Math.abs(o.calf_l.head[0])},uCalfZ:{value:o.calf_l.head[2]},uNeckZ:{value:o.neck_01.head[2]},uSkinBump:{value:.0025},uLipW:{value:this.pro?.5:1},uHC:bs.uHC,uRim:bs.uRim,uRimCol:bs.uRimCol,uGround:bs.uGround};let v=o.neck_01.head[1],T=o.thigh_l.head[1],b=this.depth={chest:-9,chestLo:-9,back:9,thigh:-9},C=[],L={y:9,z0:9,z1:-9,x:0,n:0};this.parts=[],this.model.traverse(I=>{if(!I.isSkinnedMesh)return;if(I.castShadow=I.receiveShadow=!0,I.name==="Eyes"){I.castShadow=!1;let $=I.material=I.material.clone();$.roughness=this.pro?.12:.25,$.metalness=0,this.env&&($.envMap=this.env,$.envMapIntensity=.8);let ue={value:new ge(this.irisColor())};$.onBeforeCompile=se=>{se.uniforms.uIris=ue,se.fragmentShader=se.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uIris;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float ir = smoothstep(.06, .25, (diffuseColor.r - diffuseColor.b) / max(diffuseColor.r, .02)); float lum = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, uIris * (lum / .22), ir); }`)},$.customProgramCacheKey=()=>"iris3d";return}I.userData.caster=!0,I.geometry=I.geometry.clone(),I.skeleton.update();let B=!!this.pro,N=B?new zn({roughness:.62,metalness:0,vertexColors:!0,sheen:.08,sheenRoughness:.6,sheenColor:new ge("#ffffff"),clearcoat:.7,clearcoatRoughness:.22,envMap:this.env,envMapIntensity:this.P.venue==="day"||this.P.venue==="park"?.35:.6}):new Ke({roughness:.62,metalness:0,vertexColors:!0}),F=this.U,q=`int kPart = kitPart(vRest, vGroup); vec3 kc = kitColor(kPart);
if (kPart == 0){ vec4 mk = texture2D(uMask, vKUv); vec3 m2 = texture2D(uMask2, vKUv).rgb; kc = mix(kc, uBeard, m2.r * uBeardW); kc = mix(kc, uLip, mk.g); kc = mix(kc, uBrow, smoothstep(uBrowT, uBrowT + .4, mk.b) * uBrowW); kc = mix(kc, uScalp, mk.r * uScalpW); kc *= (1.0 - .14 * mk.a) * (1.0 - .55 * m2.g) * vColor.rgb; }
diffuseColor.rgb *= kc;`;N.onBeforeCompile=$=>{Object.assign($.uniforms,F),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest; attribute float aGroup;`+qm+xc+(B?Km:"")).replace("#include <project_vertex>","#include <project_vertex>"+Zm).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf) * .75; if (k > 0.0){ float cx = sign(aRest.x) * uFootX; objectNormal = normalize(mix(objectNormal, normalize(vec3((aRest.x - cx) * 7.0, 1.0, (zf - .74) * 3.0)), k)); } }`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = aRest; vGroup = aGroup; vKUv = uv;`+(B?" vRestN = normal;":"")+`
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf); float cx = sign(aRest.x) * uFootX; transformed.x -= (aRest.x - cx) * .3 * k; }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
int kp = kitPart(aRest, aGroup); float kth = kitThick(kp) + kitFlare(kp, aRest, aGroup);
if (int(aGroup + .5) == 2 || int(aGroup + .5) == 3) kth += uArmW;
if (kp == 1) kth *= clamp((uNeck - .03 - aRest.y) / .06, 0.0, 1.0);
if (kp == 0 && int(aGroup + .5) == 8) kth += uHairH * texture2D(uMask, uv).r;
transformed += objectNormal * kth;`),$.fragmentShader=$.fragmentShader.replace("#include <common>","#include <common>"+qm+GM+xc+(B?Km+WM:"")).replace("#include <opaque_fragment>",Jm+"#include <opaque_fragment>").replace("#include <color_fragment>",B?q.replace("vec3 kc = kitColor(kPart);","vec3 kc = kitColor(kPart); "+XM).replace("kc = mix(kc, uLip, mk.g);","kc = mix(kc, uLip, mk.g * uLipW);"):q).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(B?"if (kPart == 0) roughnessFactor = .46; else if (kPart == 4) roughnessFactor = .34; else roughnessFactor = .74;":"if (kPart == 0) roughnessFactor = .5; else if (kPart == 4) roughnessFactor = .3;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+VM),B&&($.fragmentShader=$.fragmentShader.replace("#include <normal_fragment_maps>",YM).replace("#include <lights_physical_pars_fragment>","#include <lights_physical_pars_fragment>"+QM).replace("#include <lights_physical_fragment>",qM()))},N.customProgramCacheKey=()=>B?"kit3dpro2":"kit3d2",I.material=N;let G=I.geometry,k=G.attributes.skinIndex,U=G.attributes.skinWeight,te=G.attributes.position.count,re=new Float32Array(te*3),fe=new Float32Array(te),ze=new Uint8Array(te),ne=new Float32Array(te),Y=I.skeleton.bones;for(let $=0;$<te;$++){let ue=0,se=-1;for(let Qe=0;Qe<4;Qe++){let yt=U.getComponent($,Qe);yt>se&&(se=yt,ue=k.getComponent($,Qe))}I.getVertexPosition($,c);let _e=Y[ue].name,Te=HM(_e);re[$*3]=c.x,re[$*3+1]=c.y,re[$*3+2]=c.z,fe[$]=Te,ze[$]=kM.test(_e)?1:0,ne[$]=zM(c,Te,F),(Te===1||Te===4)&&(Math.abs(c.x-.062)<.03&&c.y>v-.115&&c.y<v-.065&&(b.chest=Math.max(b.chest,c.z)),Math.abs(c.x)<.09&&c.y>v-.31&&c.y<v-.24&&(b.chestLo=Math.max(b.chestLo,c.z)),Math.abs(c.x)<.1&&c.y>v-.27&&c.y<v-.08&&(b.back=Math.min(b.back,c.z))),Te===5&&c.x<-.05&&c.x>-.13&&c.y>T-.09&&c.y<T+.01&&(b.thigh=Math.max(b.thigh,c.z)),Te===7&&(L.y=Math.min(L.y,c.y),L.z0=Math.min(L.z0,c.z),L.z1=Math.max(L.z1,c.z),L.x+=Math.abs(c.x),L.n++),_e==="Head"&&C.push([c.x,c.y,c.z])}G.setAttribute("aRest",new Wt(re,3)),G.setAttribute("aGroup",new Wt(fe,1)),this.parts.push({mesh:I,arm:ze,cloth:ne})}),this.fb=L,L.n&&(this.U.uFootY.value=L.y,this.U.uHeelZ.value=L.z0,this.U.uToeZ.value=L.z1,this.U.uFootX.value=L.x/L.n);let _=Math.max(...C.map(I=>I[1])),y=(I,B=.03)=>{let N={front:-9,back:9,half:0};for(let[F,q,G]of C)Math.abs(q-(_-I))>.012||(N.back=Math.min(N.back,G),N.half=Math.max(N.half,Math.abs(F)),Math.abs(F)<B&&(N.front=Math.max(N.front,G)));return N};this.head={top:_,skull:y(.04),skull2:y(.07),mid:y(_-o.eye[1],.1)}}pin(e,t,n,s){let r=this.bones[e];if(!r)return;let o=new $e().copy(r.matrixWorld).invert(),a=new Ze;return r.getWorldQuaternion(a),t.position.copy(n).applyMatrix4(o),t.quaternion.copy(a).invert(),s&&t.quaternion.multiply(s),r.add(t),t}irisColor(){let e=this.p,t=vc.indexOf(e.skin),n=((e.num||0)*13+(e.hair||"").charCodeAt(2))%5;return t>=3||t<0?["#3a2314","#4a2a16","#2d1a0e","#4a2a16","#5a3a1a"][n]:["#5a3a1a","#6b4b20","#5d7a8a","#4e7a5a","#3a2314"][n]}face(){let e=this.p,t=this.kit,n=e.skin||"#e0ac85",s=e.hair||"#1b1410",r=e.hs||0,o=t.trim||"#ffffff",a=(k,U,te)=>new P(k,U,te),l=this.J,c=this.head,h=c.top,u=l.eye[1],f=(c.mid.front+c.mid.back)/2,d=Math.max(c.skull.half,c.skull2.half)+.003,g=h-u+.002,A=(c.mid.front-c.mid.back)/2+.002,m=new Ke({color:s,map:this.hairTex,bumpMap:this.hairTex,bumpScale:.0025,roughness:.8,vertexColors:!0}),p=Math.acos(Math.min(.95,.062/g))/_i,x=74,M=112,v=(k,U=p,te=M,re=x)=>{let fe=new ke(eb(d,g,A,k,U*_i,re*_i,te*_i,e.num||1),m);return fe.castShadow=!0,fe.userData.caster=!0,this.pin("Head",fe,a(0,u,f))},T=(k,U)=>.009*(1-gt((U-.35)/.65))+.0015*Math.max(0,Math.cos(k))*(1-gt(U/.3))+.0015,b=(k,U)=>.007*(1-gt((U-.7)/.3))+.0015;this.pro?this.proFace(a(0,u,f),A,d,g):r===2?(this.hairBig=v((k,U)=>.034*(1-gt((U-.75)/.25))+.003,60,118,80),this.hairR=A+.034):r===0?v(T):r===3?v(e.fem?b:T,p,100,70):(r===4||r===5)&&v(b,p,128,76);let C=k=>{let U=k.attributes.position.count;return k.setAttribute("color",new lt(new Float32Array(U*3).fill(1),3)),k},L=(k,U,te=1)=>{let re=C(new Ui(k,14,10));re.scale(1,te,1);let fe=new ke(re,m);return fe.castShadow=!0,fe.userData.caster=!0,this.pin("Head",fe,U)};if(this.knots=[],r===3){let k=L(.028,a(0,h+.012,f-.035),.8);k&&this.knots.push({m:k,base:k.position.clone(),k:.35})}if(r===5){let k=L(.036,a(0,h-.045,c.mid.back-.015),.85);k&&this.knots.push({m:k,base:k.position.clone(),k:.45})}r===4&&(this.tailPin=this.pin("Head",new Qt,a(0,h-.075,c.mid.back+.002)),this.tailRest=new P(0,-Math.cos(.4),-Math.sin(.4)),this.tail=[[.021,.085],[.016,.085]].map(([k,U])=>{let te=C(new jl(k,U,4,10));te.translate(0,-U/2,0);let re=new ke(te,m);return re.castShadow=!0,re.userData.caster=!0,re.userData.len=U,this.o.scene.add(re),re}));let _=this.depth,y=String(e.num||0),I='Oswald, Impact, "Arial Narrow", sans-serif',B=l.neck_01.head[1],N=l.thigh_l.head[1],F=(k,U,te,re)=>{k.font="700 "+te+"px "+I;let fe=k.measureText(U).width;fe>re&&(k.font="700 "+Math.floor(te*re/fe)+"px "+I)},q=k=>Ht(128,160,(U,te,re)=>{U.fillStyle=o,F(U,k,136,112),U.textAlign="center",U.textBaseline="middle",U.fillText(k,te/2,re/2+6)}),G=(k,U,te,re,fe,ze)=>{let ne=new ke(new an(k,U),new Ke({map:te,transparent:!0,roughness:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return ne.renderOrder=1,this.pin(re,ne,fe,ze)};if(e.num&&!t.plain&&_.back<9&&G(.2,.25,q(y),"spine_03",a(0,B-.195,_.back-.016),new Ze().setFromAxisAngle(new P(0,1,0),Math.PI)),this.fb&&this.fb.n&&this.role!=="press"){let k=this.fb,U=$m(new Ke({color:this.bootLk.acc,roughness:.4}),"ground1"),te=l.ball_l.head[2],re=[[.03,.016,.012],[.13,.024,.012],[.165,.03,.012],[.2,.022,.011]];this.studs=[];for(let[fe,ze]of[["l",1],["r",-1]]){let ne=ze*k.x/k.n,Y={foot:[],ball:[]};for(let[$,ue,se]of re)for(let _e of[-1,1]){let Te=new wr(.0065,se,6);Te.rotateX(Math.PI);let Qe=k.z0+$;Te.translate(ne+_e*ue,k.y-se/2+.003,Qe),(Qe>te-.01?Y.ball:Y.foot).push(Te)}for(let[$,ue]of[["foot_"+fe,Y.foot],["ball_"+fe,Y.ball]]){if(!ue.length)continue;let se=new ke(_s(ue),U);se.castShadow=!1,se.userData.caster=!1;let _e=this.pin($,se,a(0,0,0));_e&&this.studs.push(_e)}}}if(_.chest>-9&&!t.plain){let k=new ke(new Vs(.026,18),new Ke({color:o,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}));this.pin("spine_03",k,a(.062,B-.09,_.chest+.014));let U=new ke(new Vs(.015,14),new Ke({color:t.shirt2||t.shirt,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}));this.pin("spine_03",U,a(.062,B-.09,_.chest+.016))}_.chestLo>-9&&t.pat!=="hoops"&&t.sponsor&&G(.19,.05,Ht(304,80,(k,U,te)=>{k.fillStyle=t.plain?"#15161a":o;let re=t.sponsor;F(k,re,54,280),k.textAlign="center",k.textBaseline="middle",k.fillText(re,U/2,te/2+2)}),"spine_02",a(0,B-.275,_.chestLo+.016)),e.num&&!t.plain&&_.thigh>-9&&G(.055,.07,q(y),"pelvis",a(-.09,N-.04,_.thigh+.012))}proFace(e,t,n,s){let r=this.p,o=this.pro,a=r.hs||0,l=r.hair||"#1b1410",c=r.skin||"#e0ac85",h=this.parts[0].mesh,u=h.parent,f=this.eth,d=(b,C,L)=>{let _=new xo(b.geo,C);return _.frustumCulled=!1,_.castShadow=L,_.receiveShadow=!0,_.userData.caster=L,u.add(_),_.bind(h.skeleton,h.bindMatrix),_.updateMorphTargets(),_.morphTargetInfluences&&_.morphTargetInfluences.length>=2&&(_.morphTargetInfluences[0]=f.african,_.morphTargetInfluences[1]=f.asian),_},g=a===2?"afro01":a===1?"short02":a===0?"short01":"short04",A=o.hair[g];this.hairMesh=d(A,jM(new Ke({map:A.tex,color:new ge(l).multiplyScalar(3.2),alphaTest:.4,side:Lt,roughness:.68,bumpMap:A.tex,bumpScale:.0015,envMap:this.env,envMapIntensity:.4}),this.hairU={uLag:{value:new P},uHC:{value:e.clone()},uHR:{value:new P(n,s,t)}}),!0),this.hairAmp={short01:.2,short02:.04,short04:.3,afro01:.1}[g],a===2&&(this.hairBig=this.pin("Head",new Qt,e),this.hairR=t+.034),d(o.brow,new Ke({map:o.brow.tex,color:Wi(l,c,.2),alphaTest:.25,side:Lt,roughness:.75,transparent:!0,depthWrite:!1}),!1).renderOrder=2,d(o.lash,new Ke({map:o.lash.tex,color:"#1a1512",alphaTest:.25,side:Lt,roughness:.7,transparent:!0,depthWrite:!1}),!1).renderOrder=2;let m=this.fb;if(!m||!m.n||this.role==="press")return;let p=h.geometry,x=p.attributes.aRest,M=p.attributes.aGroup,v=this.J.ball_l.head[2],T=$m(new Ke({color:this.bootLk.sole,roughness:.5,envMap:this.env,envMapIntensity:.3}),"ground1env");for(let[b,C]of[["l",1],["r",-1]]){let L={foot:[],ball:[]};for(let _=0;_<x.count;_++){if(M.getX(_)!==7)continue;let y=x.getX(_),I=x.getY(_),B=x.getZ(_);Math.sign(y)!==C||I>m.y+.028||(B>v-.012?L.ball:L.foot).push([y,B])}for(let[_,y]of[["foot_"+b,L.foot],["ball_"+b,L.ball]]){if(y.length<3)continue;let I=new ke(JM(ZM(y),m.y+.006,m.y-.005,.003),T);I.castShadow=!0,I.userData.caster=!0,this.pin(_,I,new P(0,0,0));let B=I.geometry.attributes.position,N=new Set,F=[];for(let q=0;q<B.count;q++){if(B.getY(q)>m.y-.0045)continue;let G=B.getX(q).toFixed(4)+","+B.getZ(q).toFixed(4);N.has(G)||(N.add(G),F.push(B.getX(q),B.getY(q),B.getZ(q)))}(this.soleB||(this.soleB=[])).push({m:I,pts:F})}}}soleLow(){let e=this._sv||(this._sv=new P),t=9;for(let{m:n,pts:s}of this.soleB){let r=n.matrixWorld;for(let o=0;o<s.length;o+=3)e.set(s[o],s[o+1],s[o+2]).applyMatrix4(r),e.y<t&&(t=e.y)}return t-this.group.position.y}hands(){let e=this.J,t=this.role==="gk",n=(r,o)=>new Ze().setFromAxisAngle(r,o);this.fing=[];let s={index:[[.22,.32,.22],[.95,1.25,.7]],middle:[[.3,.42,.28],[1.05,1.3,.7]],ring:[[.38,.5,.32],[1.1,1.3,.7]],pinky:[[.46,.58,.36],[1.15,1.3,.7]]};for(let r of["l","r"]){let o=e["index_01_"+r],a=e["middle_01_"+r],l=e["pinky_01_"+r],c=e["thumb_01_"+r];if(!o||!a||!l||!c)continue;let h=o.dir.clone(),u=ln(o.head).sub(ln(l.head)).normalize(),f=h.clone().cross(u).normalize();f.dot(ln(c.head).sub(ln(o.head)))<0&&f.negate();for(let m of["index","middle","ring","pinky"]){let p=e[`${m}_01_${r}`]&&e[`${m}_01_${r}`].dir;if(!p)continue;let x=-Math.atan2(a.dir.clone().cross(p).dot(f),a.dir.dot(p))*(t?.45:.8),M=p.clone().applyQuaternion(n(f,x));["01","02","03"].forEach((v,T)=>{let b=this.bones[`${m}_${v}_${r}`];if(!b)return;let C=T?e[b.name].dir:M,L=C.clone().cross(f).normalize(),_=s[m][0][T]*(t?.7:1),y=t?_*1.2:s[m][1][T],I=T?null:n(f,x),B=n(L,_),N=n(L,y);I&&(B.multiply(I),N.multiply(I)),this.fing.push({b,R:B,G:N}),b.quaternion.copy(B)})}let d=this.bones["thumb_01_"+r],g=this.bones["thumb_02_"+r],A=this.bones["thumb_03_"+r];if(d){let m=x=>{let M=e[x+"_02_"+r];return M?new Ze().setFromUnitVectors(c.dir,ln(M.head).sub(ln(c.head)).normalize()):new Ze},p=new Ze;this.fing.push({b:d,R:p.clone().slerp(m("index"),.5),G:p.clone().slerp(m("middle"),t?.4:.62)})}for(let[m,p,x]of[[g,.2,.45],[A,.22,.55]]){if(!m)continue;let M=e[m.name].dir.clone().cross(f).normalize();this.fing.push({b:m,R:n(M,p),G:n(M,t?p*1.2:x)})}}for(let r of this.fing)r.b.quaternion.copy(r.R);this.gripK=0,this.model.updateMatrixWorld(!0)}fingers(e,t){let n=t>0?1-Math.exp(-t/.12):1;this.gripK+=(e-this.gripK)*n;let s=this.gripK;if(this.fing)for(let r of this.fing)r.b.quaternion.slerpQuaternions(r.R,r.G,s)}heading(e){let t=this.E,n=this.P,s=this.p,r=0,o=0;for(let v=0;v<6;v++){let T=t.vel(s,e-v*.05);r+=T.vx,o+=T.vy}r/=6,o/=6;let a=Math.hypot(r,o),l=gt((a-.3)/.9),c=0,h=s.face===-1?1:-1;if(s.keepHdg&&this.hdg&&(c=this.hdg.x,h=this.hdg.y),n.pk&&e<n.pk.tk+.1&&this.role!=="kicker"&&this.role!=="gk"){let v=t.at(s,e);c=-v.x,h=11-v.y;let T=Math.hypot(c,h)||1;c/=T,h/=T}let u=a?r/a:0,f=a?o/a:0,d=a>.001&&u*c+f*h<-.3?gt((a-1.4)/1):1,g=Math.atan2(c*f-h*u,c*u+h*f);if(Math.abs(g)>2.8){let v=t.at(s,e),T=t.facing?v.x-s.x+(s.ph0!=null?s.ph0:s.x):v.x;Math.abs(T)>.5&&(g=Math.abs(g)*Math.sign(h*T||1))}let A=Math.atan2(h,c)+l*d*g,m=Math.cos(A),p=Math.sin(A),x=this.kickInfo(e);x&&x.u>0&&(m=m*(1-x.u)+x.dx*x.u,p=p*(1-x.u)+x.dy*x.u);let M=Math.hypot(m,p)||1;return{x:m/M,y:p/M,sp:a,vx:r,vy:o}}kickInfo(e){let t=this.E,n=this.P,s=this.p,r=n.shot,o=null;if(r&&r.r===s&&e>r.ts-.5&&e<r.ts+.75?o=r.ts:s.kickAt!=null&&e>s.kickAt-.5&&e<s.kickAt+.75&&(o=s.kickAt),o==null)return null;let a=t.ballAt(n,o+.02),l=t.ballAt(n,o+.22),c=l.x-a.x,h=l.y-a.y,u=Math.hypot(c,h)||1;c/=u,h/=u;let f=e<o-.2?gt((e-o+.5)/.3):e<o+.35?1:1-gt((e-o-.35)/.4);return(!this._ki||this._ki.a!==o)&&(this._ki={a:o,style:r&&r.r===s&&o===r.ts?"inst":t.kickStyle(n,o),v:t.pspd(s,o-.15)}),{a:o,u:f,dx:c,dy:h,k:(e-o+.3)/.75,style:this._ki.style,v:this._ki.v}}kickSetup(e){if(this._ks&&this._ks.a===e.a)return this._ks;let t=this.E,n=this.P,s=this.p,r=e.a,o=t.at(s,r),a=t.ballAt(n,r-.001),l=a.x-o.x,c=a.y-o.y,h=l*e.dx+c*e.dy,u=l*e.dy-c*e.dx,f=u>=0?0:1,d=Math.sign(this.J.thigh_r.head[0])||-1,g=this.J[f?"thigh_l":"thigh_r"].head[0]*this.sc,A=t.pose(e.v,t.phase(s,r),1,0);t.kickPose(A,.4,e.v,1,f,e.style);let m=A.legs[f],p=m.ft.x+(m.toe.x-m.ft.x)*(e.style==="side"?.35:.8),x=g-(e.style==="side"?Math.sign(g)*.05:0),M=u*d-x,v=h-.11-p,T=Math.max(-.2,Math.min(.2,M/.9));return this._ks={a:r,foot:f,lat:T,sx:Math.max(-.45,Math.min(.45,M-T*.9)),sz:Math.max(-.45,Math.min(.45,v))}}update(e,t,n){let s=this.E,r=this.P,o=this.p,a=s.at(o,e),l=this.heading(e);if(this.hT!=null&&(e<this.hT-1e-6||e-this.hT>.25)&&(this.hdg=null,this.pAng=null,this.omega=0),!this.hdg)this.hdg={x:l.x,y:l.y};else{let ne=1-Math.exp(-t/.09);this.hdg.x+=(l.x-this.hdg.x)*ne,this.hdg.y+=(l.y-this.hdg.y)*ne;let Y=Math.hypot(this.hdg.x,this.hdg.y)||1;this.hdg.x/=Y,this.hdg.y/=Y}if(this.group.position.copy(Oe(a.x,a.y,0)),this.group.rotation.y=Math.atan2(-this.hdg.y,-this.hdg.x),this.studs&&n&&n.cam){let ne=n.cam.position.distanceTo(this.group.position)<30;if(ne!==this.studsOn){this.studsOn=ne;for(let Y of this.studs)Y.visible=ne}}let c=s.pspd(o,e),h=s.phase(o,e),u=(s.pspd(o,e)-s.pspd(o,e-.12))/.12,f=this.kickInfo(e),d=f?this.kickSetup(f):null,g=f&&f.k>0&&f.k<1?gt(f.k/.14)*(1-gt((f.k-.86)/.14)):0,A=Math.hypot(l.vx,l.vy),m=A>.3?(l.vx*this.hdg.x+l.vy*this.hdg.y)/A:1,p=A>.3&&Math.sign(this.hdg.x*l.vy-this.hdg.y*l.vx)||1,x=A>.3?Math.acos(Math.max(-1,Math.min(1,m))):0,M=g,v=gt((x-115*_i)/(45*_i))*(1-M),T=gt((x-35*_i)/(45*_i))*(1-v)*(1-M),b=s.pose(c,h,1,u,s.readyPh?{t:e,ph0:s.readyPh(o),k:1-g,bk:v}:null);f&&f.k>0&&f.k<1&&(s.kickPose(b,f.k,f.v,1,d.foot,f.style),b.legs[d.foot].lat=d.lat);let C=s.actPose?b.arms.map(ne=>[ne.el.x,ne.el.y,ne.hd.x,ne.hd.y]):null,L=b.armOut||0,_=s.actPose?b.legs.map(ne=>[ne.kn.x,ne.kn.y,ne.ft.x,ne.ft.y]):null,y=[b.hip.x,b.hip.y,b.lean];s.actPose&&s.actPose(b,o,e);{let ne=Math.abs((b.armOut||0)-L)*20;C&&b.arms.forEach((Y,$)=>{let ue=C[$];ue&&(ne=Math.max(ne,Math.hypot(Y.el.x-ue[0],Y.el.y-ue[1])*20,Math.hypot(Y.hd.x-ue[2],Y.hd.y-ue[3])*20))}),this.armAct=Math.min(1,ne),_&&b.legs.forEach((Y,$)=>{let ue=_[$];ue&&(ne=Math.max(ne,Math.hypot(Y.kn.x-ue[0],Y.kn.y-ue[1])*20,Math.hypot(Y.ft.x-ue[2],Y.ft.y-ue[3])*20))}),ne=Math.max(ne,Math.hypot(b.hip.x-y[0],b.hip.y-y[1])*20,Math.abs(b.lean-y[2])*8),this.act=Math.min(1,ne)}let I=gt((c-.25)/.7);I<1&&(b.lean+=(1-I)*.012*Math.sin(e*1.3+this.ph0));{let ne=Math.atan2(this.hdg.y,this.hdg.x),Y=this.pAng==null?0:ne-this.pAng;Y=Math.atan2(Math.sin(Y),Math.cos(Y)),this.pAng=ne;let $=t>0?Y/t:0;this.omega=(this.omega||0)+($-(this.omega||0))*(1-Math.exp(-t/.15))}let B=Math.max(-.2,Math.min(.2,-.03*this.omega*c))*I,N=0;if(this.role==="gk"&&!(f&&f.k>0&&f.k<1)){let ne=s.ballAt(r,e),Y=gt((38-Math.hypot(ne.x,ne.y))/12)*(1-gt((c-.8)/1.2));Y>0&&nb(b,Y),N=Y}let F=(1-M)*(1-T)*(1-v)*(1-(this.act||0))*(1-N)*gt((c-.7)/.6),q=null;F>0&&o.act&&s.moPose&&(F*=Math.max(gt((-e-.15)/.3),gt((e-1.2)/.6))),F>.002?q=this.runSample(c,h):F=0,this.runArm=q&&!s.moPose?{S:q,w:F}:null;let G=f&&f.k>0&&f.k<1,k=G?0:Math.cos(h)*(3+4*Math.min(1,c/7))*_i*(1-T)*gt((c-.3)/1.2);if(this.applyPose(b,T,p,(1-I)*.02*Math.sin(e*.9+this.ph0)+B,k,I,b.bk!=null?0:v),q&&s.moPose)this.moApply(q,F);else if(q&&UM){let ne=this.judgedFade(e);ne>.002&&this.moApply(q,F*ne)}let U=0;if(s.moPose){let ne=s.moPose(o,e);ne&&ne.w>0&&(this.moApply(ne.S,ne.w),U=ne.w)}!U&&this.moOn&&(this.moOn=!1,this.shadow.position.set(0,.015,0)),this.fingers(this.role==="gk"?0:gt((c-1.6)/3.5)*(1-U),t),this.lookAR=0;{let ne=s.reactOf(r,o,e);if(ne){let Y=ne.k,$=ne.w;ne.pose==="up1"?(this.armUp("r",Y,$),this.lookAR=Y):ne.pose==="up2"?(this.armUp("r",Y,$),this.armUp("l",Y,-$)):ne.pose==="head"?this.armsHead(Y):ne.pose==="out"&&(this.armsOut(Y),this.lookAR=Y*.8)}}if(o.letRun!=null){let ne=gt((e-o.letRun)/.3)*(1-gt((e-o.letRun-1.1)/.4));ne>0&&(this.armUp("r",ne*.7),this.armUp("l",ne*.7))}{let ne=s.ballAt(r,e),Y=ne.x-a.x,$=ne.y-a.y,ue=Math.hypot(Y,$)||1,se=(Y*this.hdg.x+$*this.hdg.y)/ue,_e=(this.hdg.x*$-this.hdg.y*Y)/ue,Te=ue<.6?0:Math.max(-1.05,Math.min(1.05,Math.atan2(_e,se)))*(1-.6*gt((c-4)/3))*(G?1-gt(f.k/.2):1);if(this.lookAR>0){let zt=s.SIDE.x-a.x,W=Math.abs(zt)||1,Ln=Math.max(-1.05,Math.min(1.05,Math.atan2(-this.hdg.y*zt/W,zt*this.hdg.x/W)));Te=Te*(1-this.lookAR)+Ln*this.lookAR}Te*=1-U,this.look+=(Te-this.look)*(1-Math.exp(-t/.25));let Qe=new Ze().setFromAxisAngle(Qf,this.look*.65),yt=new Ze().setFromAxisAngle(Qf,this.look*.35),st=b.kick?.42*b.kick.look:0;this.bones.Head.quaternion.multiply(Qe).multiply(new Ze().setFromAxisAngle(Ac,st*.7)),this.bones.neck_01.quaternion.multiply(yt).multiply(new Ze().setFromAxisAngle(Ac,st*.3))}this.hdrUp=0,this.o.hdr&&this.role==="passer"&&e>-.45&&e<.5&&this.header((e+.45)/.95);{let ne=d&&!this.role.startsWith("def")&&this.role!=="gk"?gt((e-f.a+.5)/.35)*(1-gt((e-f.a-.255)/.35)):0;this.model.position.x=d?d.sx*ne:0,this.model.position.z=d?d.sz*ne:0}this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0);let te,re=.18;if(this.soleB&&!s.moPose&&!this.diving&&!(this.act>.01)){let ne=this.soleLow()-this.lift-(this.hdrUp||0);te=ne<-.002?-.002-ne:c<2.2&&ne>.013?.013-ne:0,re=.1}else{let ne=this.lowest()-this.lift;te=ne<-.01?-ne-.01:0}if(this.lift+=(te-this.lift)*(1-Math.exp(-t/(te>this.lift?.04:re))),Math.abs(this.lift)>1e-4&&(this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0)),this.shadow.scale.set(1.1+.25*I,.9,1),this.footSh){let ne=new P,Y=new P;for(let $ of["l","r"]){let ue=this.footSh[$];this.bones["foot_"+$].getWorldPosition(ne),this.group.worldToLocal(ne),this.bones["ball_"+$].getWorldPosition(Y),this.group.worldToLocal(Y);let se=Y.x-ne.x,_e=Y.z-ne.z;ue.position.set((ne.x+Y.x)/2+se*.35,.012,(ne.z+Y.z)/2+_e*.35),ue.rotation.set(-Math.PI/2,0,Math.atan2(-_e,se)),ue.material.opacity=Math.max(0,1-(Math.min(ne.y,Y.y)-this.footRest)/.14)}}let fe=this.role==="gk"&&o._dive&&e>=o._dive.t0?o._dive:null;fe?this.dive(e-fe.t0,Math.sign(-this.hdg.y*fe.side)||1):this.diving&&(this.diving=!1,this.model.quaternion.identity(),this.shadow.position.x=0,this.model.updateMatrixWorld(!0));let ze=(b.body&&Math.abs(b.body.roll)>.001?b.body.roll:0)*(1-U);Math.abs(ze)>.001?this.roll(ze):this.rolled&&(this.rolled=!1,this.model.quaternion.identity(),this.model.updateMatrixWorld(!0)),this.hairStep(e)}hairStep(e){let t=this.hT==null?-1:e-this.hT;this.hT=e;let n=this.bones.Head,s=n.getWorldPosition(new P),r=!this.hS||t<0||t>.25;r&&(this.hS={o:new P,ov:new P,p:s.clone(),v:new P,tail:null,warm:!1});let o=this.hS,a=t>0&&!r?t:0;if(a>0){let l=s.clone().sub(o.p).divideScalar(a),c=o.warm?l.clone().sub(o.v).divideScalar(a):new P;c.y*=.4,c.length()>40&&c.setLength(40),o.p.copy(s),o.v.copy(l),o.warm=!0;let h=Math.ceil(a/(1/120)),u=a/h,f=2*Math.PI*4.5,d=.4;for(let g=0;g<h;g++)o.ov.addScaledVector(o.o,-f*f*u).addScaledVector(o.ov,-2*d*f*u).addScaledVector(c,-u),o.o.addScaledVector(o.ov,u);o.o.length()>.025&&o.o.setLength(.025)}if(this.hairU){let l=this.hairMesh,c=new tt().setFromMatrix4(l.matrixWorld).invert();this.hairU.uLag.value.copy(o.o).applyMatrix3(c).multiplyScalar(this.hairAmp||0)}if(this.knots&&this.knots.length){let l=n.getWorldQuaternion(new Ze).invert(),c=o.o.clone().applyQuaternion(l).divideScalar(this.sc);for(let h of this.knots)h.m.position.copy(h.base).addScaledVector(c,h.k)}this.tail&&this.tailStep(o,a,r)}tailStep(e,t,n){let s=this.tailPin.getWorldPosition(new P),r=this.tailPin.getWorldQuaternion(new Ze),o=this.tail.map(m=>m.userData.len*this.sc),a=new P(0,-1,0),l=new P(0,0,1).applyQuaternion(r),c=this.tailRest.clone().applyQuaternion(r).addScaledVector(a,.6).normalize();(n||!e.tail)&&(e.tail={o1:new P,v1:new P,o2:new P,v2:new P,p:s.clone(),v:new P,warm:!1});let h=e.tail;if(t>0){let m=s.clone().sub(h.p).divideScalar(t),p=h.warm?m.clone().sub(h.v).divideScalar(t):new P;p.y*=.5,p.length()>40&&p.setLength(40),h.p.copy(s),h.v.copy(m),h.warm=!0;let x=Math.ceil(t/(1/120)),M=t/x,v=2*Math.PI*1.6,T=.25,b=2*Math.PI*2.2,C=.2,L=new P,_=new P;for(let y=0;y<x;y++)L.copy(h.o1).multiplyScalar(-v*v).addScaledVector(h.v1,-2*T*v),h.v1.addScaledVector(L,M).addScaledVector(p,-M),h.o1.addScaledVector(h.v1,M),_.copy(h.o2).multiplyScalar(-b*b).addScaledVector(h.v2,-2*C*b).sub(L),h.v2.addScaledVector(_,M),h.o2.addScaledVector(h.v2,M);h.o1.length()>.8*o[0]&&h.o1.setLength(.8*o[0]),h.o2.length()>.9*o[1]&&h.o2.setLength(.9*o[1])}let u=m=>{let p=m.dot(l)+.15;return p>0&&m.addScaledVector(l,-p).normalize(),m},f=u(c.clone().multiplyScalar(o[0]).add(h.o1).normalize()),d=s.clone().addScaledVector(f,o[0]),g=u(f.clone().addScaledVector(a,.3).normalize().multiplyScalar(o[1]).add(h.o2).normalize()),A=new Ze;for(let[m,p,x]of[[this.tail[0],s,f],[this.tail[1],d,g]])m.position.copy(p),m.quaternion.copy(A.setFromUnitVectors(a,x)),m.scale.setScalar(this.sc)}runSample(e,t){let n=this.runBuf||(this.runBuf={}),s=this.runA||(this.runA={}),r=this.runB||(this.runB={}),o=this.J,a=this.sc;this.Lt==null&&(this.Lt=ln(o.calf_l.head).distanceTo(ln(o.thigh_l.head))*a,this.Lc=ln(o.foot_l.head).distanceTo(ln(o.calf_l.head))*a,this.ankRest=o.foot_l.head[1]*a,this.ballRest=o.ball_l.head[1]*a,this.runDy={});let l=this.E.moPose?1:(this.Lt+this.Lc)/NM;if(this.runAG==null){let B=9,N=9,F=new P;if(!this.E.moPose)for(let{m:q,pts:G}of this.soleB||[]){let k=q.parent&&q.parent.name;if(k!=="foot_l"&&k!=="ball_l")continue;q.updateMatrix();let U=o[k].head[1];for(let te=0;te<G.length;te+=3)F.set(G[te],G[te+1],G[te+2]).applyMatrix4(q.matrix),k==="ball_l"?N=Math.min(N,U+F.y):B=Math.min(B,U+F.y)}this.runAG=B<8?this.ankRest-this.footOff-B*a:this.ankRest,this.runBG=N<8?this.ballRest-this.footOff-N*a:this.ballRest}let c=this.runAG,h=this.runBG,u=B=>{if(this.runDy[B])return this.runDy[B];let N=ai.cyc(B),F={},q={L:-9,R:-9};for(let G=0;G<N.n;G++){ai.cycle(B,G/N.n,F);for(let k of["L","R"])q[k]=Math.max(q[k],c-F["ankle"+k][1]*l,h-F["toe"+k][1]*l)}for(let G of["L","R"])q[G]+=.008;return this.runDy[B]={b:Math.max(q.L,q.R),L:q.L,R:q.R}},f=0;for(;f<gc.length-2&&e>gc[f+1][1];)f++;let[d,g]=gc[f],[A,m]=gc[f+1],p=Math.max(0,Math.min(1,(e-g)/(m-g))),x=t/(2*Math.PI);ai.cycle(d,x,s),ai.cycle(A,x,r);let M=ai.cyc(d),v=ai.cyc(A);for(let B of ai.joints){let N=s[B],F=r[B],q=n[B]||(n[B]=[0,0,0]);for(let G=0;G<3;G++)q[G]=N[G]+(F[G]-N[G])*p}if(l!==1){let B=n.pelvis[0];for(let N of ai.joints){let F=n[N];F[0]=B+(F[0]-B)*l,F[1]*=l,F[2]*=l}}let T=(1.6+.36*e)/((M.stride+(v.stride-M.stride)*p)*l),b=u(d),C=u(A),L=B=>b[B]+(C[B]-b[B])*p,_=n.pelvis[0];for(let B of ai.joints){let N=/^(ankle|toe)/.test(B)?B.slice(-1):"b";n[B][1]+=L(N)}let y=0,I=this.Lt+this.Lc-.006;for(let B of["L","R"]){let N=n["ankle"+B],F=n["toe"+B],q=n["hip"+B],G=_+(N[0]-_)*T,k=G-N[0];if(N[0]=G,F[0]+=k,N[1]<c+.04||F[1]<h+.03){let U=Math.hypot(N[0]-q[0],N[2]-q[2]);y=Math.max(y,q[1]-N[1]-Math.sqrt(Math.max(0,I*I-U*U)))}}if(y=Math.max(0,Math.min(.08,y)),y>0)for(let B of ai.joints)/^(ankle|toe)/.test(B)||(n[B][1]-=y);for(let B of["L","R"])this.knee(n["hip"+B],n["knee"+B],n["ankle"+B],n["toe"+B]);return n}judgedFade(e,t=.85){let n=gt((Math.abs(e)-.12)/t),s=this.P.two&&this.P.two.t2;return s!=null&&(n=Math.min(n,gt((Math.abs(e-s)-.12)/t))),n}knee(e,t,n,s){let r=this.Lt,o=this.Lc,a=n[0]-e[0],l=n[1]-e[1],c=n[2]-e[2],h=Math.hypot(a,l,c),u=r+o-.002;if(h>u){let b=u/h,C=n[0],L=n[1],_=n[2];n[0]=e[0]+a*b,n[1]=e[1]+l*b,n[2]=e[2]+c*b,s[0]+=n[0]-C,s[1]+=n[1]-L,s[2]+=n[2]-_,a*=b,l*=b,c*=b,h=u}let f=a/h,d=l/h,g=c/h,A=(r*r-o*o+h*h)/(2*h),m=Math.sqrt(Math.max(0,r*r-A*A)),p=t[0]-e[0],x=t[1]-e[1],M=t[2]-e[2],v=p*f+x*d+M*g;p-=v*f,x-=v*d,M-=v*g;let T=Math.hypot(p,x,M);T<1e-4&&(p=1-f*f,x=-f*d,M=-f*g,T=Math.hypot(p,x,M)||1),t[0]=e[0]+f*A+p/T*m,t[1]=e[1]+d*A+x/T*m,t[2]=e[2]+g*A+M/T*m}moApply(e,t){let n=this.bones,s=this.J,r=this.worldQ,o=this.sc,a=x=>new P(x[2],x[1],x[0]),l=(x,M)=>a(e[M]).sub(a(e[x])).normalize(),c=(x,M)=>x.clone().sub(M.clone().multiplyScalar(x.dot(M))),h=(x,M,v,T)=>{let b=new Ze().setFromUnitVectors(x,M);if(!T)return b;let C=c(v.clone().applyQuaternion(b),M),L=c(T,M);return C.lengthSq()<1e-4||L.lengthSq()<1e-4?b:(C.normalize(),L.normalize(),new Ze().setFromAxisAngle(M,Math.atan2(C.clone().cross(L).dot(M),C.dot(L))).multiply(b))},u=(x,M)=>{let v=n[x];if(!v)return;let T=v.parent&&v.parent.isBone?r[v.parent.name]:So,b=r[x]||T.clone().multiply(v.quaternion),C=b.clone().slerp(M,t);v.quaternion.copy(T.clone().invert().multiply(C)),r[x]=C},f=ln(s.thigh_l.head).sub(ln(s.thigh_r.head)).normalize(),d=a(e.hipL).sub(a(e.hipR)).normalize(),g=a(e.shL).sub(a(e.shR)).normalize();u("pelvis",h(ln(s.spine_01.head).sub(ln(s.pelvis.head)).normalize(),l("pelvis","spine1"),f,d)),u("spine_01",h(s.spine_01.dir,l("spine1","spine2"),f,d.clone().lerp(g,.35).normalize())),u("spine_02",h(s.spine_02.dir,l("spine2","chest"),f,d.clone().lerp(g,.7).normalize())),u("spine_03",h(s.spine_03.dir,l("spine2","chest"),f,g)),u("neck_01",h(s.neck_01.dir,l("chest","neck"),f,g)),u("Head",h(s.Head.dir,l("neck","headTop"),f,g));for(let[x,M,v,T,b]of[["l","shL","elbL","wrL","handL"],["r","shR","elbR","wrR","handR"]]){u("clavicle_"+x,h(s["clavicle_"+x].dir,l("chest",M)));let C=l(M,v),L=l(v,T),_=c(L,C);u("upperarm_"+x,h(s["upperarm_"+x].dir,C,wo,_.length()>.35?_:null)),u("lowerarm_"+x,h(s["lowerarm_"+x].dir,L)),u("hand_"+x,h(s["hand_"+x].dir,l(T,b)))}for(let[x,M,v,T,b]of[["l","hipL","kneeL","ankleL","toeL"],["r","hipR","kneeR","ankleR","toeR"]]){let C=l(M,v),L=l(v,T),_=c(L,C),y=c(C,L);u("thigh_"+x,h(s["thigh_"+x].dir,C,wo,_.length()>.3?_.negate():null)),u("calf_"+x,h(s["calf_"+x].dir,L,wo,y.length()>.3?y:null)),u("foot_"+x,h(s["foot_"+x].dir,l(T,b)));let I=n["ball_"+x];I&&(r["ball_"+x]=r["foot_"+x].clone().multiply(I.quaternion))}let A=ln(s.thigh_l.head).add(ln(s.thigh_r.head)).multiplyScalar(.5),m=A.sub(ln(s.pelvis.head)).applyQuaternion(r.pelvis),p=a(e.hipL).add(a(e.hipR)).multiplyScalar(.5/o);n.pelvis.position.lerp(p.sub(m),t),this.shadow.position.set(p.x*o*t,.015,p.z*o*t),this.moOn=!0}legTo(e,t,n,s){let r=this.bones,o=this.J,a=this.worldQ,l=r["thigh_"+e],c=r["calf_"+e],h=l.parent&&l.parent.isBone&&a[l.parent.name]||So,u=new Ze().setFromUnitVectors(o["thigh_"+e].dir,new P(...n).normalize());l.quaternion.slerp(h.clone().invert().multiply(u),t),a["thigh_"+e]=h.clone().multiply(l.quaternion);let f=new Ze().setFromUnitVectors(o["calf_"+e].dir,new P(...s).normalize());c.quaternion.slerp(a["thigh_"+e].clone().invert().multiply(f),t),a["calf_"+e]=a["thigh_"+e].clone().multiply(c.quaternion)}dive(e,t){let n=this.bones,s=this.model,r=gt(e/.5)*1.45,o=Math.sin(Math.PI*Math.min(1,e/.7))*.32,a=gt(e/.3);this.armTo("r",a,[t*.95,.9,.25],[t*.95,.95,.15]),this.armTo("l",a,[t*.95,.9,.25],[t*.95,.95,.15]),this.legTo(t>0?"l":"r",a,[t*.1,-1,.05],[t*.05,-1,.1]),this.legTo(t>0?"r":"l",a,[-t*.3,-.9,.2],[-t*.2,-.55,-.8]),s.quaternion.identity(),s.updateMatrixWorld(!0);let l=new P,c=new P;n.thigh_l.getWorldPosition(l),n.thigh_r.getWorldPosition(c),l.add(c).multiplyScalar(.5),this.group.worldToLocal(l);let h=l.y+o+(.22-l.y)*gt((e-.35)/.35),u=new Ze().setFromAxisAngle(wo,-r*t),f=l.clone().sub(s.position),d=f.clone().applyQuaternion(u);s.quaternion.copy(u),s.position.set(l.x+t*.15*gt(e/.5)-d.x,h-d.y,l.z-d.z),s.updateMatrixWorld(!0),this.shadow.scale.set(1.1+1.3*Math.sin(r),.9,1),this.shadow.position.x=t*.5*Math.sin(r),this.diving=!0}roll(e){let t=this.bones,n=this.model;n.quaternion.identity(),n.updateMatrixWorld(!0);let s=new P,r=new P;t.thigh_l.getWorldPosition(s),t.thigh_r.getWorldPosition(r),s.add(r).multiplyScalar(.5),this.group.worldToLocal(s);let o=new Ze().setFromAxisAngle(wo,e),a=s.clone().sub(n.position),l=a.clone().applyQuaternion(o);n.quaternion.copy(o),n.position.set(s.x-l.x,s.y-l.y,s.z-l.z),n.updateMatrixWorld(!0),this.rolled=!0,this.shadow.scale.set(1.1+.9*Math.abs(Math.sin(e)),.9,1)}applyPose(e,t,n,s,r=0,o=0,a=0){let l=this.bones,c=this.J,h=this.worldQ,u=this.sc,f=v=>new Ze().setFromAxisAngle(Ac,v),d=v=>new Ze().setFromAxisAngle(wo,v),g=v=>{let T=l[v],b=T.parent&&T.parent.isBone?h[T.parent.name]:So;return h[v]=b.clone().multiply(T.quaternion)},A=v=>new Ze().setFromAxisAngle(Qf,v),m=(v,T)=>{let b=l[v];if(!b)return;let C=b.parent&&b.parent.isBone?h[b.parent.name]:So;b.quaternion.copy(C.clone().invert().multiply(T)),g(v)},p=(v,T)=>new Ze().setFromUnitVectors(v,T),x=(v,T)=>new P(v.x,-Math.cos(T),Math.sin(T)).normalize();g("root");{let v=c.thigh_l.head,T=c.pelvis.head,b=e.hip.y*(this.legK||1);l.pelvis.position.set(T[0],T[1]+(b/u-v[1]),T[2]+(e.hip.x/u-v[2])),m("pelvis",A(r).multiply(d(s)))}let M=e.lean;["spine_01","spine_02","spine_03"].forEach((v,T)=>m(v,A(r*[.4,-.2,-.8][T]).multiply(f(M))));for(let v of["neck_01","Head"])m(v,f(M*.45));for(let v of["clavicle_l","clavicle_r"])m(v,A(-r*.9).multiply(f(M)));[["r",0],["l",1]].forEach(([v,T])=>{let b=e.legs[T],C=e.hip,L=Math.atan2(b.kn.x-C.x,C.y-b.kn.y),_=2*L*a*(1-(e.ready||0)),y=L-_,I=Math.atan2(b.ft.x-b.kn.x,b.kn.y-b.ft.y)-_,B=Math.atan2(b.toe.x-b.ft.x,b.ft.y-b.toe.y)-_,N=y*t*n+(b.lat||0),F=1-t,q=c["thigh_"+v].dir,G=c["calf_"+v].dir,k=c["foot_"+v].dir,U=Math.atan2(k.z,-k.y);m("thigh_"+v,d(N).multiply(p(q,x(q,y*F)))),m("calf_"+v,d(N).multiply(p(G,x(G,I*F+y*t*.5)))),m("foot_"+v,d(N).multiply(p(k,x(k,U+(B-U)*F+KM*t)))),g("ball_"+v)}),[["r",0,-1],["l",1,1]].forEach(([v,T,b])=>{let C=e.arms[T],L=e.sh,_={x:C.el.x-L.x,y:C.el.y-L.y},y={x:C.hd.x-C.el.x,y:C.hd.y-C.el.y},I=Math.max(-1,Math.min(1,(C.hd.x-L.x)/.3))*o,B=(e.armOut||0)+(C.out||0),N=1-(this.armAct||0),F=new P(b*(.16-.075*N+B-.04*I),_.y,_.x).normalize(),q=new P(b*(.06-.03*N+B*.8-.2*Math.max(0,I)+.06*Math.max(0,-I)),y.y,y.x).normalize(),G=this.runArm;if(G){let k=G.S,U=v==="r"?"R":"L",te=k["sh"+U],re=k["elb"+U],fe=k["wr"+U];F.lerp(new P(re[2]-te[2],re[1]-te[1],re[0]-te[0]).normalize(),G.w).normalize(),q.lerp(new P(fe[2]-re[2],fe[1]-re[1],fe[0]-re[0]).normalize(),G.w).normalize()}m("upperarm_"+v,p(c["upperarm_"+v].dir,F)),m("lowerarm_"+v,p(c["lowerarm_"+v].dir,q)),g("hand_"+v)})}armTo(e,t,n,s){let r=this.bones,o=this.J,a=this.worldQ,l=a["clavicle_"+e]||So,c=new Ze().setFromUnitVectors(o["upperarm_"+e].dir,new P(...n).normalize());r["upperarm_"+e].quaternion.slerp(l.clone().invert().multiply(c),t),a["upperarm_"+e]=l.clone().multiply(r["upperarm_"+e].quaternion);let h=a["upperarm_"+e],u=new Ze().setFromUnitVectors(o["lowerarm_"+e].dir,new P(...s).normalize());r["lowerarm_"+e].quaternion.slerp(h.clone().invert().multiply(u),t)}armUp(e,t,n=0){let s=e==="r"?-1:1;this.armTo(e,t,[s*.3,1,.12],[s*(.22+.3*n),1,.06-.1*Math.abs(n)])}armsHead(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.6,.7,.3],[-n*.95,.2,-.15])}}armsOut(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.92,-.3,.22],[n*.7,-.05,.7])}}header(e){let t=this.bones,n=e<.3?-.12*Math.sin(Math.PI*e/.3):e<.85?.38*Math.sin(Math.PI*(e-.3)/.55):0;this.hdrUp=n;let s=e<.45?-.35*gt((e-.25)/.2):e<.6?-.35+.9*gt((e-.45)/.15):.55*(1-gt((e-.6)/.3)),r=new Ze().setFromAxisAngle(Ac,s);t.Head.quaternion.multiply(r),t.neck_01.quaternion.multiply(r)}nearest(){let e=new P,t=null;for(let{mesh:a,arm:l,cloth:c}of this.parts){a.skeleton.update();let h=a.geometry.attributes.position.count;for(let u=0;u<h;u+=2){if(l[u])continue;a.getVertexPosition(u,e),e.applyMatrix4(a.matrixWorld);let f=-e.x-c[u]*this.sc;(!t||f<t.y)&&(t={y:f,z:e.y,i:u,mesh:a})}}let n=t.mesh.geometry.attributes.skinIndex,s=t.mesh.geometry.attributes.skinWeight,r=0,o=-1;for(let a=0;a<4;a++){let l=s.getComponent(t.i,a);l>o&&(o=l,r=n.getComponent(t.i,a))}if(t.part=t.mesh.skeleton.bones[r].name,this.hairBig){this.hairBig.getWorldPosition(e);let a=-e.x-this.hairR*this.sc;a<t.y&&(t={y:a,z:e.y,part:"hair"})}return t}},Mc=class{constructor(e,t,n){this.E=n,this.scene=new Vt,e.add(this.scene),this.list=[],this.flashes=[],this.shadowTex=Ht(64,64,m=>{let p=m.createRadialGradient(32,32,2,32,32,30);p.addColorStop(0,"rgba(0,0,0,.3)"),p.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=p,m.fillRect(0,0,64,64)});let s={E:n,P:{},scene:this.scene,shadowTex:this.shadowTex,hdr:!1},r=(m,p)=>m+Math.random()*(p-m),o=m=>m[Math.floor(Math.random()*m.length)],a=new Ke({color:"#1d1f24",roughness:.7}),l=new Ke({color:"#e9e3d4",roughness:.6}),c=Ht(128,128,(m,p,x)=>{let M=m.createRadialGradient(64,64,2,64,64,64);M.addColorStop(0,"rgba(255,248,225,.9)"),M.addColorStop(.25,"rgba(255,240,210,.35)"),M.addColorStop(1,"rgba(255,240,210,0)"),m.fillStyle=M,m.fillRect(0,0,p,x)}),h={x:0,y:.5},u=.2,f={x:Math.sin(u)*.52,y:h.y+Math.cos(u)*.52},d=m=>({kn:{x:.4+m,y:.47},ft:{x:.43+m,y:.04},toe:{x:.58+m,y:.02}}),g=()=>({el:{x:f.x+.1,y:f.y-.24},hd:{x:f.x+.2,y:f.y+.12},out:-.09}),A={hip:h,lean:u,sh:f,legs:[d(.02),d(-.02)],arms:[g(),g()],armOut:0};for(let m=-16;m<=16.01;m+=r(2,3.4)){if(Math.abs(m)<4.8)continue;let p=m+r(-.2,.2),x=-3.4+r(-.5,.5),M=p*r(-.1,.5),v=r(4,16),T=Math.random()<.4,b=T?"#d9e34a":o(["#3a4252","#6b7280","#3d5a9a","#8e95a3","#7a6a4f","#2f6b5a","#1f2430"]),C=o(["#1a1c22","#2b2f3a","#4a4336","#1f2a3a"]),L={shirt:b,shirt2:b,shorts:C,socks:C,trim:b,plain:!0,long:!0,sponsor:T?"PRESS":""},_={x:p,y:x,vx:0,vy:0,skin:o(vc),hair:o(["#1b1410","#2b1d14","#4a3020","#6b4a2a","#151515"]),num:1+Math.floor(Math.random()*30),hs:o([0,0,0,1,3]),ls:!0,boot:"#1b1d22",cap:Math.random()<.6,lens:r(.3,.5),r:Math.random(),yaw:Math.atan2(v-x,M-p)},y=new _c(s,_,L,"press",t);y.applyPose(A,0,1,0),y.model.position.y=0,y.model.updateMatrixWorld(!0),y.model.position.y=-y.lowest(),y.model.updateMatrixWorld(!0),y.model.traverse(se=>{se.isMesh&&se.name!=="Body"&&(se.castShadow=!1,se.userData.caster=!1)});let I=se=>{let _e=new P;return y.bones[se].getWorldPosition(_e),y.group.worldToLocal(_e)},B=I("hand_l"),N=I("hand_r"),F=I("thigh_l"),q=I("thigh_r"),G=I("Head"),k=B.clone().add(N).multiplyScalar(.5);k.z+=.05,k.y=G.y-.02;let U=Math.min(F.y,q.y)-.09,te=(F.z+q.z)/2-.02,re=(se,_e,Te)=>new si(se,_e,Te),fe=(se,_e,Te=10)=>new Ni(se,se,_e,Te),ze=[Math.PI,1.05,-1.05].map(se=>{let _e=Math.hypot(.2,U),Te=Math.atan2(.2,U);return fe(.012,_e,6).rotateX(-Te).rotateY(se).translate(Math.sin(se)*.1,U/2,te+Math.cos(se)*.1)}),ne=_s([fe(.16,.035,12).translate(0,U,te),...ze,re(.15,.1,.08).translate(k.x,k.y,k.z),fe(.062,.05,14).rotateX(Math.PI/2).translate(k.x,k.y,k.z+.07+_.lens),fe(.012,k.y,6).translate(k.x,k.y/2,k.z+.04+_.lens*.6)]),Y=fe(.05,_.lens,14).rotateX(Math.PI/2).translate(k.x,k.y,k.z+.04+_.lens/2),$=new ke(_s([ne,Y],!0),[a,l]);if($.castShadow=!1,y.group.add($),_.cap){let se=y.head,_e=Math.max(se.skull.half,se.skull2.half)+.012,Te=(se.mid.front+se.mid.back)/2,Qe=new Ke({color:o(["#1a1c22","#2b2f3a","#8a1c1c","#f2f2f2","#1f3d6b","#d9e34a"]),roughness:.85}),yt=_s([fe(_e,.045,16).translate(0,0,0),re(_e*1.3,.012,.11).translate(0,-.016,_e*.9)]);y.pin("Head",new ke(yt,Qe),new P(0,se.top+.004,Te))}let ue=new ri(new $n({map:c,blending:mi,depthWrite:!1,transparent:!0,opacity:.9}));ue.scale.set(2.4,2.4,1),ue.position.set(k.x,k.y+.1,k.z+.12),ue.visible=!1,ue.ph=_,y.group.add(ue),this.flashes.push(ue),y.group.position.copy(Oe(p,x,0)),y.hdg={x:Math.cos(_.yaw),y:Math.sin(_.yaw)},y.group.rotation.y=Math.atan2(-y.hdg.y,-y.hdg.x),y.shadow.scale.set(1,1,1),this.list.push(y)}this.full=.93}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}setFull(e){this.full=e;for(let t of this.list)t.group.visible=e>=.9||t.p.r<.4}update(e,t){if(!e)return;let n=1-Math.exp(-t/.4);for(let s of this.list){let r=s.p,a=Math.atan2(e.y-r.y,e.x-r.x)-r.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));let l=r.yaw+Math.max(-.95,Math.min(.95,a)),c=Math.atan2(s.hdg.y,s.hdg.x),h=l-c;h=Math.atan2(Math.sin(h),Math.cos(h)),c+=h*n,s.hdg={x:Math.cos(c),y:Math.sin(c)},s.group.rotation.y=Math.atan2(-s.hdg.y,-s.hdg.x)}}},Ac=new P(1,0,0),Qf=new P(0,1,0),wo=new P(0,0,1),So=new Ze,KM=.2;function ZM(i){let e=i.slice().sort((r,o)=>r[0]-o[0]||r[1]-o[1]),t=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[];for(let r of e){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}let s=[];for(let r=e.length-1;r>=0;r--){let o=e[r];for(;s.length>=2&&t(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return n.pop(),s.pop(),n.concat(s)}function JM(i,e,t,n){let s=0,r=0;for(let[u,f]of i)s+=u,r+=f;s/=i.length,r/=i.length;let o=i.map(([u,f])=>{let d=u-s,g=f-r,A=Math.hypot(d,g)||1;return[u+d/A*n,f+g/A*n]}),a=[],l=o.length,c=(u,f,d)=>a.push(...u,...f,...d);for(let u=0;u<l;u++){let[f,d]=o[u],[g,A]=o[(u+1)%l];c([f,e,d],[f,t,d],[g,t,A]),c([f,e,d],[g,t,A],[g,e,A]),c([s,t,r],[g,t,A],[f,t,d])}let h=new Yt;return h.setAttribute("position",new lt(a,3)),h.computeVertexNormals(),h}function jM(i,e){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uLag; uniform vec3 uHC; uniform vec3 uHR;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
{ float e = length((position - uHC) / uHR); transformed += uLag * smoothstep(.98, 1.3, e) * smoothstep(uHC.y - .02, uHC.y + .1, position.y); }`)},i.customProgramCacheKey=()=>"hairsway1",i}function eb(i,e,t,n,s,r,o,a=1,l=40,c=14){let h=[],u=[],f=[],d=[],g=[],A=a*9301+49297,m=()=>(A=(A*9301+49297)%233280,A/233280);for(let x=0;x<=l;x++){let M=x/l*Math.PI*2,v=Math.cos(M),T=Math.max(0,v)**2,b=Math.max(0,-v)**2,C=s*T+o*b+r*(1-T-b);for(let L=0;L<=c;L++){let _=L/c,y=1-gt((_-.78)/.22),I=n(M,_)*y+(x<l?(m()-.5)*.003*y:0),B=C*_,N=Math.sin(B),F=(i+I)*N*Math.sin(M),q=(e+I)*Math.cos(B),G=(t+I)*N*v;h.push(F,q,G);let k=new P(F/((i+I)*(i+I)),q/((e+I)*(e+I)),G/((t+I)*(t+I))).normalize();u.push(k.x,k.y,k.z),f.push(F/i*2.5,G/t*2.5-q/e*1.5);let U=1-.3*gt((_-.55)/.45);d.push(U,U,U)}}for(let x=0;x<=c;x++){let M=x*3,v=(l*(c+1)+x)*3;h[v]=h[M],h[v+1]=h[M+1],h[v+2]=h[M+2]}for(let x=0;x<l;x++)for(let M=0;M<c;M++){let v=x*(c+1)+M,T=v+c+1;g.push(v,v+1,T,T,v+1,T+1)}let p=new Yt;return p.setAttribute("position",new lt(h,3)),p.setAttribute("normal",new lt(u,3)),p.setAttribute("uv",new lt(f,2)),p.setAttribute("color",new lt(d,3)),p.setIndex(g),p}function tb(){let i=Ht(256,256,(e,t,n)=>{e.fillStyle="#ffffff",e.fillRect(0,0,t,n);let s=7,r=()=>(s=(s*9301+49297)%233280,s/233280);for(let o=0;o<1400;o++){let a=r()*t,l=40+r()*120,c=r()*n,h=(r()-.5)*10,u=150+Math.floor(r()*90);e.strokeStyle=`rgb(${u},${u},${u})`,e.lineWidth=.6+r()*1.2,e.globalAlpha=.55;for(let f of[-n,0,n])e.beginPath(),e.moveTo(a,c+f),e.lineTo(a+h,c+l+f),e.stroke()}});return i.wrapS=i.wrapT=Hn,i.colorSpace=bn,i}function nb(i,e){let s={x:i.hip.x,y:i.hip.y-.08*e};for(let h of i.legs){let u=h.ft.x-s.x,f=h.ft.y-s.y,d=Math.hypot(u,f),g=.47+.47-.004;d>g&&(u*=g/d,f*=g/d,d=g);let A=Math.atan2(f,u),m=Math.acos(Math.max(-1,Math.min(1,(.47*.47+d*d-.47*.47)/(2*.47*d)))),p=A+m;h.kn={x:s.x+Math.cos(p)*.47,y:s.y+Math.sin(p)*.47},h.ft={x:s.x+u,y:s.y+f}}i.hip=s,i.lean+=.2*e;let r={x:s.x+Math.sin(i.lean)*.52,y:s.y+Math.cos(i.lean)*.52},o=i.sh;i.sh=r,i.head={x:r.x+Math.sin(i.lean)*.2,y:r.y+.2};let a=h=>({x:h.x+r.x-o.x,y:h.y+r.y-o.y}),l={x:r.x+.14,y:r.y-.3},c={x:r.x+.3,y:r.y-.46};i.arms=i.arms.map(h=>({el:Ym(a(h.el),l,e),hd:Ym(a(h.hd),c,e)})),i.armOut=.13*e}var ib=.125;var jm=new P(0,1,0),Sa=new P;function eg(){return{last:null,lastT:null,z:0,w:new P,air:!1}}function tg(i,e,t,n,s,r){let o=i.lastT==null?0:s-i.lastT;if(i.last&&(o<0||o>.25)&&(i.last=null,i.w.set(0,0,0),i.air=!1),i.last&&o>1e-4){Sa.copy(t).sub(i.last).setY(0);let a=Sa.length(),l=(n-i.z)/o;if(n<.03&&Math.abs(l)<.6)a>1e-5?i.w.copy(jm).cross(Sa).normalize().multiplyScalar(a/ib/o):i.w.multiplyScalar(Math.exp(-o*6)),i.air=!1;else{if(!i.air){let h=a>1e-5?jm.clone().cross(Sa).normalize():new P(1,0,0);i.w.copy(h).multiplyScalar(l>3?-44:19),i.air=!0}i.w.multiplyScalar(Math.exp(-o*.15))}let c=Math.min(.45,i.w.length()*o);c>1e-6&&e.rotateOnWorldAxis(Sa.copy(i.w).normalize(),c)}if(i.last=(i.last||new P).copy(t),i.lastT=s,i.z=n,r){let a=1+Math.min(n,5)*.12;r.scale.set(a,a,1),r.material.opacity=Math.max(.12,1-n*.3)}}var id={};Qg(id,{M:()=>de,away:()=>Eo,bankVer:()=>nd,call:()=>jf,codeFromLink:()=>Tc,create:()=>qf,join:()=>$f,leave:()=>To,link:()=>td,me:()=>rb,myName:()=>Xf,oppName:()=>ws,other:()=>Fi,poll:()=>Zs,ready:()=>Jf,serverNow:()=>Er,setName:()=>Yf,start:()=>Zf,startAt:()=>ed,stopPoll:()=>Js,watch:()=>Kf});var ng=new URLSearchParams(location.search),sb=ng.get("api")||(/netlify\.app$/.test(location.hostname)?"/api/match":"https://aroffside-trainer.netlify.app/api/match"),ig="gg3d.name",de={on:!1,code:"",pid:"",token:"",name:"",L:2,n:10,set:null,host:"",st:null,offset:0,alone:!1,timer:0,onState:null,err:"",rtt:null,late:0},Xf=()=>{try{return localStorage.getItem(ig)||""}catch{return""}},Yf=i=>{de.name=i;try{localStorage.setItem(ig,i)}catch{}};async function Ks(i,e){let t=Date.now(),n=await fetch(sb,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({op:i,...e})}),s=null;try{s=await n.json()}catch{}if(!n.ok)throw new Error(s&&s.error?s.error:"The match server did not answer ("+n.status+")");let r=Date.now()-t;return s&&s.now&&(de.rtt==null||r<=de.rtt+40)&&(de.rtt=r,de.offset=s.now-(t+Date.now())/2),s}var Sc=()=>({code:de.code,pid:de.pid,token:de.token}),Er=()=>Date.now()+de.offset,Fi=()=>de.st&&de.st.players?de.st.players[de.pid==="A"?"B":"A"]:null,rb=()=>de.st&&de.st.players?de.st.players[de.pid]:null,ws=()=>Fi()&&Fi().name||de.host||"your friend",Eo=()=>{let i=Fi();return!i||i.gone||Er()-i.seen>3e4};async function qf(i,e,t,n,s){Yf(i);let r=await Ks("create",{name:i,L:e,n:t,set:n,ver:s});return Object.assign(de,{on:!0,watching:!1,code:r.code,pid:"A",rtt:null,token:r.token,L:e,n:t,set:n,host:i,st:null,alone:!1,err:""}),r}async function $f(i,e,t){Yf(e);let n=await Ks("join",{code:i,name:e,ver:t});return Object.assign(de,{on:!0,watching:!1,code:n.code,pid:"B",rtt:null,token:n.token,L:n.L,n:n.n,set:n.set,host:n.host,st:null,alone:!1,err:""}),n}async function Kf(i){Js();let e=await Ks("watch",{code:i});return Object.assign(de,{on:!0,watching:!0,code:e.code,pid:"",token:"",rtt:null,L:e.L,n:e.n,set:e.set,host:"",st:e,alone:!1,err:""}),e}var Zf=()=>Ks("start",Sc()).then(Ec),Jf=i=>Ks("ready",{...Sc(),i}).then(Ec),jf=(i,e,t)=>Ks("call",{...Sc(),i,res:e,score:t}).then(Ec);async function To(){let i=de.on;if(Js(),de.on=!1,i&&de.code&&de.pid)try{await Ks("leave",Sc())}catch{}de.code="",de.st=null,de.watching=!1}function Ec(i){return de.st=i,de.onState&&de.onState(i),i}function Zs(i){Js();let e=async()=>{if(de.on){try{Ec(await Ks("state",{code:de.code})),de.err=""}catch(t){de.err=t.message}de.on&&(de.timer=setTimeout(e,i))}};e()}function Js(){clearTimeout(de.timer),de.timer=0}var ed=i=>de.st&&de.st.startAt&&de.st.startAt[i]!=null?de.st.startAt[i]:null,td=()=>{let i=location.hostname,e=location.origin+location.pathname.replace(/[^/]*$/,"");return(/netlify\.app$/.test(i)?e:/^(127\.0\.0\.1|localhost)$/.test(i)?e+"3d.html":"https://aroffside-trainer.netlify.app/")+"?m="+de.code},Tc=()=>(ng.get("m")||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4);function nd(i){let e=2166136261,t=JSON.stringify(i);for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619)>>>0;return e.toString(16)}var he=i=>document.querySelector(i),bi=i=>[...document.querySelectorAll(i)],xe={genClip,offSet,at,vel,pspd,facing,poseOn,phase,pose,readyPh,kickPose,kickStyle,appealsOf,reactOf,leadPart,arLineY,arPos,ballAt,planShot,revealMargin,explain,arCam,offPoints,rankOf,rankBadge,secondView,offReview,offWeakHtml,sfxKick,sfxShot,sfxUp,sfxPost,liveLineY,OFF_LV,OFS_BANK,RANKS,SIDE,LENS,KIT,offSig,OFS_SHOW:typeof OFS_SHOW<"u"?OFS_SHOW:[]},ug=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),fg='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.2 2.4-5 3.4-7.4.5 1.6 1.4 2.4 2.4 2.8C11.6 7 13 4.6 15.4 3c-.4 3 1.4 4.8 2.4 6.8.6 1.2.2 2.6.2 3.6 0 4-2.6 7.6-6 7.6z"/></svg>',Ue=S.offside;Ue.level=Ue.level||2;Ue.xp=Ue.xp||0;Ue.best=Ue.best||0;Ue.sessions=Ue.sessions||[];Ue.seen=Ue.seen||[];Ue.flagged=Ue.flagged||[];save();Ue.setN=[5,10,20,30].includes(Ue.setN)?Ue.setN:10;var hd=i=>i===10?Ue.best||0:(Ue.bests||{})[i]||0,ob=(i,e)=>{i===10?Ue.best=e:(Ue.bests=Ue.bests||{})[i]=e},le={plays:[],idx:0,res:[],score:0,streak:0,bestStreak:0,banked:!0},yd=(i,e,t)=>i+e+"-"+(t>>>0).toString(36).toUpperCase(),js=typeof OFS_OLD<"u"?OFS_OLD:{},_d=(i,e)=>Object.keys(js).find(t=>js[t][0]===i&&js[t][2]===e),ka=i=>{let e=i&&typeof OFS_NO<"u"&&OFS_NO[i.L+":"+i.seed];if(e)return String(e);let t=i&&_d(i.L,i.seed);return t?t+" \xB7 RETIRED":i&&i.seed!=null?yd("O",i.L,i.seed):""},dg=i=>{if(!i)return null;let e=typeof OFS_NO<"u"&&Object.keys(OFS_NO).find(t=>OFS_NO[t]===i);return e?e.split(":").map(Number):js[i]?[js[i][0],js[i][2]]:null},qt=new URLSearchParams(location.search),Pa=dg(+qt.get("clip")),Xi=+qt.get("seed")||(Pa?Pa[1]:0),Co=qt.get("kind"),ab=+qt.get("L")||(Pa?Pa[0]:0),sd=qt.get("venue"),rd=qt.get("wx"),od=qt.get("pro"),er=(qt.get("clips")||"").split(/[\s,]+/).filter(Boolean).slice(0,30).map(i=>({no:String(+i||i),at:dg(+i)})),Md=()=>er.length?er.filter(i=>i.at).map(i=>i.no):Pa?[String(+qt.get("clip"))]:[],bt={on:!1,code:"",shown:-1,revealed:-1,at:null,log:[]},xt={on:!1,names:["",""],score:[0,0],picks:[null,null],log:[]},bd=()=>{let i=Md();return i.length?i.length===1?`From your link: clip ${i[0]}.`:`From your link: clips ${i.slice(0,-1).join(", ")} and ${i[i.length-1]}, in that order.`:""},sg=()=>{let i=er.filter(e=>e.at).map(e=>pg(e.at[0],e.at[1])).filter(Boolean);return i.length&&i.every(e=>e.L===i[0].L)?i:[]},pg=(i,e)=>{let t=xe.OFS_BANK[i].find(l=>l[1]===e);if(!t){let l=_d(i,e);l&&(t=[js[l][1],e])}if(!t)return null;let[n,s,r,o,a]=t[0].split("|");return xe.genClip(i,{kind:n,off:s==="1",two:r==="-"?void 0:r==="1",n:+o,fem:a==="1"},t[1])},Ts=qt.get("app")==="1",lb=()=>{save(),To(),location.href="./#test"},Mi=he("#app"),Gn=he("#view"),Si=he("#gl"),Rn=new zl({canvas:Si,antialias:!0,powerPreference:"high-performance"});Rn.setPixelRatio(Math.min(2,window.devicePixelRatio||1));Rn.outputColorSpace=rn;Rn.toneMapping=Qu;Rn.toneMappingExposure=1.1;Rn.shadowMap.enabled=!0;Rn.shadowMap.type=Wu;var Vn=new Vl;Vn.background=new ge("#0a0e17");var $t=new mn(40,1,.5,900),Pn=Um(Vn,{});Vn.add($t);$t.add(Pn.rain);var tn=390,Kt=540,Q=null,tr=null,Ut=null,hi=null,ci=null,Ne="home",nt=0,Io=0,rg=0,mg=0,Ia=!1,ud=0,En=[],Zn=[1/0,1/0],rr=null,nr=null,Jn=null,La=0,Dc=2,Cn=2,Dt=!1,on=!1;function wd(){!Q||Q.throwIn||xe.arCam(Q,tn,Kt)}function ko(){let i=tn,e=Kt,t=!!(Q&&Q.throwIn),n=Q&&Q._kz?Q._kz.z1:1,s=xe.SIDE.x,r=xe.SIDE.h,o=Math.min(i,e*(i>e?1.05:.74))*(i>e?xe.LENS.land:xe.LENS.port)*xe.SIDE.f*n,a=e*(i>e?t?.16:.36:t?.12:.44)-o*r/(34-s);return{f:o,hor:a,camX:s,camH:xe.SIDE.h}}var Lo=()=>tn*(Q&&Q.keeperPlay?.34:.58),og=i=>Da(Q._cam.ar,i),Da=(i,e)=>{let t=Q._cam,n=Math.max(0,Math.min(t.N-1.001,(e+7)/t.DT)),s=Math.floor(n);return i[s]+(i[s+1]-i[s])*(n-s)};function Sd(){let i=Gn.getBoundingClientRect(),e=Math.max(200,Math.round(i.width)),t=Math.max(160,Math.round(i.height));e===tn&&t===Kt||(tn=e,Kt=t,Rn.setSize(tn,Kt,!1),Pn.view(Kt*Rn.getPixelRatio()),Pn.setGfx({mapPx:Math.max(tn,Kt)}),wd())}var gg=0,Ro=1,Ag=0,Ed=0,Td=xe.SIDE.x,Cd=xe.SIDE.h,Rd=!1;function Ss(i,e,t,n=t.f,s=t.hor){Ed=i,gg=e,Ro=n,Ag=s,Td=t.camX,Cd=t.camH,Rd=!1,$t.position.copy(Oe(t.camX,i,t.camH)),$t.rotation.set(0,0,0),$t.fov=2*Math.atan(Kt/(2*n))*180/Math.PI,$t.aspect=tn/Kt,$t.setViewOffset(tn,Kt,tn/2-e,Kt/2-s,tn,Kt),$t.updateProjectionMatrix()}var li=(i,e,t=0)=>{if(Rd){let s=Oe(i,e,t),r=Math.max(.5,s.distanceTo($t.position)),o=s.project($t);return{x:(o.x+1)/2*tn,y:(1-o.y)/2*Kt,s:Ro/r,d:r}}let n=Math.max(.5,i-Td);return{x:gg-Ro*(e-Ed)/n,y:Ag+Ro*(Cd-t)/n,s:Ro/n,d:n}};function Ba(i,e,t,n=1){Rd=!0,Ro=t.f*n,Cd=t.camH,Td=i.x,Ed=i.y,$t.position.copy(Oe(i.x,i.y,t.camH)),$t.lookAt(Oe(e.x,e.y,e.z==null?1:e.z)),$t.fov=2*Math.atan(Kt/(2*t.f*n))*180/Math.PI,$t.aspect=tn/Kt,$t.clearViewOffset(),$t.updateProjectionMatrix(),$t.updateMatrixWorld()}var Oa=()=>!!(Q&&Q.pk&&!Q.var);function Pd(i){let e=xe.ballAt(Q,i),t=ug((i-(Q.pk.ta-.1))/.4),n={x:0,y:5.8,z:.3};return{x:n.x+(e.x-n.x)*t,y:n.y+(e.y-n.y)*t,z:n.z+((e.z||0)+.2-n.z)*t}}function Cr(i){let e=ko();Oa()?Ba(xe.arPos(Q,i),Pd(i),e):Q.throwIn?Ss(Q.camFix,Lo(),e):Ss(Da(Q._cam.ar,i),Da(Q._cam.cxp,i),e)}function cb(i){let e=ko();Ss(24+9*Math.sin(i/11e3),tn*.5,e)}var hb=Ht(512,256,(i,e,t)=>{i.fillStyle="#f6f7f9",i.fillRect(0,0,e,t);let n=(a,l,c,h,u)=>{i.strokeStyle=u,i.lineWidth=h,i.lineCap="round",i.beginPath();for(let f=-20;f<=e+20;f+=4){let d=c+l*Math.sin(f/e*Math.PI*4+a);f===-20?i.moveTo(f,d):i.lineTo(f,d)}i.stroke()},s=[[0,72,128,26],[Math.PI,72,128,26]];s.forEach(a=>n(a[0],a[1],a[2],a[3]+5,"#d8232a")),s.forEach(a=>n(a[0],a[1],a[2],a[3],"#15171c"));let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");s.forEach(a=>{o.strokeStyle="#000",o.lineWidth=a[3]-5,o.lineCap="round",o.beginPath();for(let l=-20;l<=e+20;l+=4){let c=a[2]+a[1]*Math.sin(l/e*Math.PI*4+a[0]);l===-20?o.moveTo(l,c):o.lineTo(l,c)}o.stroke()}),o.globalCompositeOperation="source-in",o.strokeStyle="#e0b85a",o.lineWidth=1.7;for(let a=-t;a<e+t;a+=6)o.beginPath(),o.moveTo(a,0),o.lineTo(a+t*.8,t),o.stroke();for(let a=-t;a<e+t;a+=23)o.beginPath(),o.moveTo(a+t,0),o.lineTo(a,t),o.stroke();i.globalAlpha=.9,i.drawImage(r,0,0),i.globalAlpha=1,i.strokeStyle="rgba(0,0,0,.08)",i.lineWidth=2;for(let a=0;a<4;a++)i.beginPath(),i.arc(a*128+64,a%2?40:216,34,0,7),i.stroke()}),Ha=new Vt;Vn.add(Ha);var vg=.125,Nc=new ke(new Ui(vg,24,16),new Ke({map:hb,roughness:.35}));Nc.castShadow=!0;Ha.add(Nc);Ha.add(new ke(new Ui(vg*1.12,24,16),new Xt({color:"#000",side:gn})));var ub=Ht(128,128,i=>{i.strokeStyle="#ffd21a",i.lineWidth=7,i.beginPath(),i.arc(64,64,56,0,7),i.stroke()}),Tr=new ri(new $n({map:ub,transparent:!0,depthWrite:!1,depthTest:!1}));Tr.renderOrder=5;Vn.add(Tr);var xg=Ht(64,64,i=>{let e=i.createRadialGradient(32,32,2,32,32,30);e.addColorStop(0,"rgba(0,0,0,.5)"),e.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}),Na=new ke(new an(.5,.5),new Xt({map:xg,transparent:!0,opacity:.45,depthWrite:!1}));Na.rotation.x=-Math.PI/2;Na.position.y=.012;Vn.add(Na);var Cc=new Vt;Vn.add(Cc);var fb=new Xt({map:xg,transparent:!0,opacity:.34,depthWrite:!1});function db(){let i=Ut?Ut.list:[];for(;Cc.children.length<i.length;){let e=new ke(new an(1,.85),fb);e.rotation.x=-Math.PI/2,e.renderOrder=1,Cc.add(e)}Cc.children.forEach((e,t)=>{let n=i[t];if(e.visible=!!n,n){let s=n.group.position;e.position.set(s.x,.025,s.z)}})}var Ua=null,ag=eg();function pb(i,e){let t=Q?xe.ballAt(Q,i):{x:0,y:11,z:0},n=Oe(t.x,t.y,(t.z||0)+.11);Ha.position.copy(n),Ua||(ag.last=null),Ua=n.clone();let s=li(t.x,t.y);if(Na.position.set(n.x,.012,n.z),tg(ag,Nc,n,t.z||0,i,Na),e!=null&&e<1.1){let r=e/.55%1,o=Math.max(2.8,.14*s.s),a=(o*1.8+3+r*10)/s.s;Tr.visible=!0,Tr.position.copy(n),Tr.scale.set(a*2.3,a*2.3,1),Tr.material.opacity=1-r}else Tr.visible=!1;return t}var mb=i=>new Xt({color:i,transparent:!0,opacity:.95,depthWrite:!1}),xn=new Vt;Vn.add(xn);xn.visible=!1;function Ea(i,e,t,n,s){let r=new Vt,o=mb(t),a=Oe(i.x,i.y,.03),l=Oe(e.x,e.y,.03),c=l.clone().sub(a),h=c.length();c.normalize();let u=Math.atan2(-c.z,c.x),f=new Ze().setFromAxisAngle(new P(0,1,0),u);for(let d=0;d<h;d+=n+s){let g=Math.min(h,d+n),A=new ke(new an(g-d,.12),o);A.quaternion.setFromAxisAngle(new P(1,0,0),-Math.PI/2).premultiply(f),A.position.copy(a).addScaledVector(c,(d+g)/2),A.userData.u=d/h,r.add(A)}return r}var gb=Ht(64,4,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,0);n.addColorStop(0,"#000"),n.addColorStop(.5,"#fff"),n.addColorStop(1,"#000"),i.fillStyle=n,i.fillRect(0,0,e,t)});function ad(i,e,t,n){let s=new ke(new an(.8,Math.abs(t-e)),new Xt({color:n,transparent:!0,opacity:.3,alphaMap:gb,depthWrite:!1,blending:mi}));s.rotation.x=-Math.PI/2,s.position.copy(Oe((e+t)/2,i,.028)),s.renderOrder=2,s.userData.u=0;let r=new Vt;return r.add(s),r}var Ab=Ht(8,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.55,"rgba(255,255,255,.75)"),n.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=n,i.fillRect(0,0,e,t)}),Id=[0,1].map(i=>{let e=new ri(new $n({map:Ab,color:i?"#ffd21a":"#5ea0ff",transparent:!0,depthWrite:!1,blending:mi}));return e.center.set(.5,0),e.visible=!1,e.renderOrder=4,Vn.add(e),e}),lg=Ht(128,128,i=>{i.lineWidth=9,i.strokeStyle="#fff",i.beginPath(),i.arc(64,64,54,0,7),i.stroke()}),Uc=[new ri(new $n({map:lg,color:"#5ea0ff",transparent:!0,depthTest:!1})),new ri(new $n({map:lg,color:"#ffd21a",transparent:!0,depthTest:!1}))];Uc.forEach(i=>{i.renderOrder=6,i.visible=!1,Vn.add(i)});function ar(){xn.children.forEach(i=>i.children.forEach(e=>e.geometry.dispose())),xn.clear(),xn.visible=!1,Uc.forEach(i=>i.visible=!1),Id.forEach(i=>i.visible=!1)}function vb(i){if(ar(),xn.userData.marks=!1,i.kind==="vis"){xn.add(Ea({x:i.los.x1,y:i.los.y1},{x:i.los.x2,y:i.los.y2},"#ffffff",.5,.4)),xn.children[0].children.forEach(t=>t.userData.u=0),xn.add(Ea({x:34,y:i.yD},{x:-34,y:i.yD},"#5ea0ff",.9,.55)),xn.add(ad(i.yD,-34,34,"#5ea0ff"));return}if(!i.dPart||!i.aPart)return;let e=[Math.max(-34,Math.min(i.dPart.x,i.aPart.x)-9),Math.min(34,Math.max(i.dPart.x,i.aPart.x)+9)];xn.add(Ea({x:e[1],y:i.yD},{x:e[0],y:i.yD},"#5ea0ff",.9,.55)),xn.add(Ea({x:e[1],y:i.aPart.y},{x:e[0],y:i.aPart.y},"#ffd21a",.35,.45)),xn.add(ad(i.yD,e[0],e[1],"#5ea0ff")),xn.add(ad(i.aPart.y,e[0],e[1],"#ffd21a")),[i.dPart,i.aPart].forEach((t,n)=>{Uc[n].position.copy(Oe(t.x,t.y,t.z||.11)),Id[n].position.copy(Oe(t.x,t.y,.02))}),xn.userData.marks=!0}var Uo=Ea({x:34,y:0},{x:-34,y:0},"#5ea0ff",.9,.55);Uo.visible=!1;Vn.add(Uo);function xb(){let i=lineOn()&&!!Q&&["live","await","replay"].includes(Ne);Uo.visible=i,i&&(Uo.position.x=-xe.liveLineY(Q,nt))}function ld(i){xn.visible=i>0,xn.children.forEach(e=>e.children.forEach(t=>{t.visible=t.userData.u<=i})),Id.forEach(e=>{e.visible=i>0&&xn.userData.marks,e.scale.set(.16,1.7*Math.max(.001,i),1)}),Uc.forEach(e=>{e.visible=i>0&&xn.userData.marks;let t=li(-e.position.z,-e.position.x,e.position.y),n=Math.max(6,.28*t.s)/t.s;e.scale.set(n*2.4,n*2.4,1)})}var yg="gg3d.gfx",yb={q:"auto",measured:"",pshadow:!0,sshadow:!0,sat:"normal",hc:!1},_b={muted:.72,normal:1,vivid:1.25},jt=Object.assign({},yb);try{Object.assign(jt,JSON.parse(localStorage.getItem(yg)||"{}"))}catch{}var Rc=()=>{try{localStorage.setItem(yg,JSON.stringify(jt))}catch{}},Oo=()=>jt.q==="auto"?jt.measured||"high":jt.q,Ld=()=>od!=null?od==="0"?"":od:Oo()==="low"?"":"1";function Do(){let i=Oo()==="high";Rn.setPixelRatio(Math.min(i?2:1.25,window.devicePixelRatio||1)),Rn.setSize(tn,Kt,!1),Pn.view(Kt*Rn.getPixelRatio()),Pn.setGfx({high:i,sshadow:jt.sshadow,sat:_b[jt.sat]||1,mapPx:Math.max(tn,Kt)}),bs.uHC.value=jt.hc?1:0,Ut&&Ut.setShadows(jt.pshadow),ci&&ci.setShadows(jt.sshadow),Nc.castShadow=jt.pshadow}var Es=0,Pc=0,Ic=0,fd=!1;function Mb(i){Ne!=="live"||i<=0||i>.5||(Es=Es?Es+(1/i-Es)*.05:1/i,Pc++,Ic+=i,!(fd||jt.q!=="auto"||Pc<20||Ic<3)&&(fd=!0,Pc/Ic<45&&Oo()==="high"&&(jt.measured="low",Rc(),Do(),$i("Picture set to Low for a steady frame rate"))))}var _g=he("#gfxs");function Lc(){let i=(t,n,s,r,o)=>`<div class="lvl-row"><span class="kicker">${n}</span><div class="lvl" id="${t}">${s.map((a,l)=>`<button class="${a===r?"on":""}" data-v="${a}">${o[l]}</button>`).join("")}</div></div>`,e=(t,n)=>`<button class="sw ${jt[t]?"on":""}" data-k="${t}"><span>${n}</span><i></i></button>`;_g.innerHTML=`<div class="kicker">Picture</div>${i("gq","Quality",["auto","low","high"],jt.q,["Auto","Low","High"])}${i("gs","Pitch colour",["muted","normal","vivid"],jt.sat,["Muted","Normal","Vivid"])}${e("pshadow","Player shadows")}${e("sshadow","Stadium shadows")}${e("hc","High-contrast kits")}<div class="gfps">Frame rate <b id="gfps">${Es?Math.round(Es):"\u2013"}</b>${jt.q==="auto"?` \xB7 Auto is on ${Oo()==="high"?"High":"Low"}`:""}</div><button class="b ghost" id="gx">Done</button>`,bi("#gq button").forEach(t=>t.onclick=()=>{jt.q=t.dataset.v,jt.q==="auto"&&(jt.measured="",fd=!1,Pc=0,Ic=0),Rc(),Do(),Lc()}),bi("#gs button").forEach(t=>t.onclick=()=>{jt.sat=t.dataset.v,Rc(),Do(),Lc()}),bi("#gfxs .sw").forEach(t=>t.onclick=()=>{jt[t.dataset.k]=!jt[t.dataset.k],Rc(),Do(),Lc()}),he("#gx").onclick=()=>ir(!1)}function ir(i){ir.on=i,_g.hidden=!i,he("#gfx").classList.toggle("on",i),clearInterval(ir.t),i&&(Lc(),ir.t=setInterval(()=>{let e=he("#gfps");e&&Es&&(e.textContent=Math.round(Es))},500))}var dd=he("#dim"),Ca=he("#fx");function or(){dd.classList.remove("show")}var Po=!1;try{Po=localStorage.getItem("gg3d.help")==="open"}catch{}var Fo=he("#hud"),In=he("#msg"),qi=he("#help"),Zi=he("#bot"),Kn=he("#ov"),Ki=he("#goal"),wi=he("#again"),ki=he("#sum"),cd=he("#ofHud"),Ho=he("#sub"),za=he("#home"),cg=null;function bb(i){let e=Q&&Ne!=="home"?"CLIP "+ka(Q):"";if(e!==cg&&(cg=e,he("#clipno").textContent=e),!Q||Q.venue==="park"||Ne==="home"){Fo.innerHTML="";return}let t=Q.min!=null?Q.min:67,n=Math.floor(((i+30)%60+60)%60);Fo.innerHTML=`<span class="live">LIVE</span><i style="background:${Q.ta[2].shirt}"></i><span class="tm">${Q.ta[0]}</span><span class="sc">${Q.score}</span><span class="tm">${Q.td[0]}</span><i style="background:${Q.td[2].shirt}"></i><span class="clk">${t}:${String(n).padStart(2,"0")}</span>`}function Cs(){if(bt.on){cd.innerHTML=`<div class="hud-rk"><span>Watching \xB7 ${wt(bt.code)}</span></div><div class="hud-pl">PLAY <b>${Math.min(le.idx+1,le.plays.length)}</b>/${le.plays.length}</div><div></div>`;return}if(xt.on){cd.innerHTML=`<div class="hud-du">${wt(xt.names[0])}<b>${xt.score[0]}</b></div><div class="hud-pl">PLAY <b>${Math.min(le.idx+1,le.plays.length)}</b>/${le.plays.length}</div><div class="hud-du r"><b>${xt.score[1]}</b>${wt(xt.names[1])}</div>`;return}let i=xe.rankOf(Ue.xp+(le.banked?0:le.score));cd.innerHTML=`${de.on?Qb():`<div class="hud-rk">${xe.rankBadge(i.i,22)}<span>${i.r.n}</span></div>`}<div class="hud-pl">PLAY <b>${Math.min(le.idx+1,le.plays.length)}</b>/${le.plays.length}</div><div class="hud-sc"><span class="hud-st ${le.streak>=2?"on":""}" style="--fs:${(1+Math.min(le.streak,8)*.07).toFixed(2)};--fg:${Math.min(le.streak,8)*1.2}px">${fg}${le.streak}</span><b id="ofSc">${le.score.toLocaleString()}</b></div>`}function Bo(i,e){let t=he("#loading");t.hidden=!i,e&&(t.textContent=e)}function wb(i,e,t,n){let s=document.createElement("div");s.className="pop "+(t?"good":"bad"),s.innerHTML=t?`<b>+${i}</b>${e.length?`<span>${e.join(" \xB7 ")}</span>`:""}`:`<b>0</b><span>${n?"Streak lost":"No points"}</span>`,Gn.appendChild(s),Gn.classList.remove("fl-good","fl-bad"),Gn.offsetWidth,Gn.classList.add(t?"fl-good":"fl-bad"),setTimeout(()=>s.remove(),1700);try{navigator.vibrate&&navigator.vibrate(t?18:[70,50,70])}catch{}let r=he("#ofSc"),o=le.score-i,a=performance.now(),l=c=>{let h=Math.min(1,(c-a)/600);r&&(r.textContent=Math.round(o+i*h).toLocaleString()),h<1&&requestAnimationFrame(l)};i&&requestAnimationFrame(l)}var Ta=[],pd=0;function Ir(i=140){let e=Ca.width=Gn.clientWidth,t=Ca.height=Gn.clientHeight,n=["#ffd21a","#ffffff","#3ddc84","#5ea0ff","#ff6a5a"];for(let s=0;s<i;s++)Ta.push({x:e/2+(Math.random()-.5)*e*.3,y:t*.45,vx:(Math.random()-.5)*10,vy:-5-Math.random()*9,r:3+Math.random()*4,a:Math.random()*7,va:(Math.random()-.5)*.3,c:n[s%n.length],life:1});pd||(pd=requestAnimationFrame(Mg))}function Mg(){let i=Ca.getContext("2d"),e=Ca.width,t=Ca.height;i.clearRect(0,0,e,t),Ta=Ta.filter(n=>n.life>0&&n.y<t+20);for(let n of Ta)n.vy+=.22,n.x+=n.vx,n.y+=n.vy,n.vx*=.99,n.a+=n.va,n.life-=.011,i.save(),i.translate(n.x,n.y),i.rotate(n.a),i.globalAlpha=Math.max(0,Math.min(1,n.life*1.6)),i.fillStyle=n.c,i.fillRect(-n.r,-n.r*.6,n.r*2,n.r*1.2),i.restore();pd=Ta.length?requestAnimationFrame(Mg):0}function Sb(i,e){let t=document.createElement("div");t.className="banner",t.innerHTML=`<i>${fg}</i><b>${i}</b><span>Streak ${e} \xB7 x${(1+Math.min(e,5)*.1).toFixed(1)} points</span>`,Gn.appendChild(t),setTimeout(()=>t.remove(),1900)}var Eb=(i,e,t)=>`<div class="rk">${xe.rankBadge(i.i,t)}<div class="rkbar"><div class="rkt"><b>${i.r.n}</b><span>${i.next?`${(i.next.xp-e).toLocaleString()} pts to ${i.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(i.pct*100)}%"></i></div><div class="rkl">${xe.RANKS.map((n,s)=>`<span class="${s<=i.i?"on":""}">${n.n}</span>`).join("")}</div></div></div>`,Ct={on:!1,gen:0,i:0,t0:null,stop:2,busy:!1,still:!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)};function Tb(){let i=xe.OFS_SHOW;Ct.on||Ts||!i.length||(Ct.on=!0,Ct.gen++,Ct.i=qt.get("show")!=null?+qt.get("show"):Math.floor(Math.random()*i.length),bg(Ct.gen))}function Fc(){Si.classList.remove("fade"),Gn.classList.remove("demo"),Ct.on&&(Ct.on=!1,Ct.gen++,Ct.busy=!1,Ut&&(Ut.dispose(),Ut=null),Q=null)}async function bg(i){Ct.busy=!0;let e=xe.OFS_SHOW,[t,n,s]=e[Ct.i++%e.length],[r,o,a,l,c]=n.split("|"),h=xe.genClip(t,{kind:r,off:o==="1",two:a==="-"?void 0:a==="1",n:+l,fem:c==="1"},s),u;try{u=await bc(h.women,Ld()),u.pro&&!u.pro.env&&(u.pro.env=wc(Rn))}catch(f){console.error(f),i===Ct.gen&&(Ct.on=!1,Ct.gen++,Ct.busy=!1,Si.classList.remove("fade"));return}i!==Ct.gen||Ne!=="home"||(hi=u,Q=h,tr=xe.OFF_LV[Q.L],on=Q.kind==="vis"||Q.kind==="law",Dt=!!Q.two,Cn=Q.before,!on&&!Q.throwIn&&!Q.shot&&xe.planShot(Q,-9),Q._react=null,Pn.react(""),Nd(),Ct.stop=Q.stop?Q.stop:on?1.9:Dt?Q.two.t2+1.4:tr.after,Ct.t0=null,nt=-Cn,Ua=null,Ct.busy=!1)}function Cb(i){if(Ct.still){nt=0,Cr(0);return}Ct.t0==null?(Ia&&(Ct.t0=i),nt=-Cn):nt=Math.min(Ct.stop+.5,(i-Ct.t0)/1e3-Cn),Si.classList.toggle("fade",Ct.t0==null||nt>Ct.stop),Cr(nt),nt>=Ct.stop+.45&&!Ct.busy&&bg(Ct.gen)}he("#demo").onclick=()=>{Ne==="home"&&Gn.classList.contains("demo")&&Rr()};var Rb={1:"Gaps of 1.5 to 3 m, slower runs.",2:"Gaps of half a metre to 1.5 m, quicker runs.",3:"Gaps down to a few cm, sprints, decoys. Counts double."},Pb=()=>{let i=e=>{let t=e.classList.toggle("open");e.querySelector(".fhead").setAttribute("aria-expanded",String(t))};bi("#home .fold > .fhead").forEach(e=>{e.onclick=()=>i(e.parentNode),e.onkeydown=t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),t.stopPropagation(),i(e.parentNode))}}),bi("#home [data-fold]").forEach(e=>e.onclick=()=>i(he("#"+e.dataset.fold)))};function Tn(i){if(Ts&&i!==!0)return lb();Ne="home",Mi.classList.add("home"),Mi.classList.remove("play"),Ho.textContent="Assistant referee simulator",To(),xt.on=!1,Mi.classList.remove("duel"),bt.on=!1,Mi.classList.remove("watch"),he("#wbar").hidden=!0,Ct.on||(Ut&&(Ut.dispose(),Ut=null),Q=null),ar(),Kn.innerHTML="",or(),In.className="",ki.hidden=!0,Ki.className="goalb",Fo.innerHTML="",Si.onclick=null;let e=xe.rankOf(Ue.xp),t=Ue.sessions.slice(-4).reverse(),n=Ue.sessions.filter(a=>a.level===Ue.level),s=n.length?Math.round(n.slice(-3).reduce((a,l)=>a+l.ok/l.n,0)/Math.min(3,n.length)*100):null,r=hd(Ue.setN);za.innerHTML=`<div class="card setup"><div class="lvl-row"><span class="kicker">Level</span><div class="lvl" id="lv">${[1,2,3].map(a=>`<button class="${a===Ue.level?"on":""}" data-l="${a}">${xe.OFF_LV[a].name}</button>`).join("")}</div></div>
    <p class="lvd" id="lvd">${bd()||Rb[Ue.level]}</p>
    <div class="lvl-row"><span class="kicker">Plays</span><div class="lvl" id="pn">${[5,10,20,30].map(a=>`<button class="${a===Ue.setN?"on":""}" data-n="${a}">${a}</button>`).join("")}</div></div></div>
    <div class="card fold" id="car"><div class="fhead" role="button" tabindex="0" aria-expanded="false" aria-label="Your rank and how points work">${Eb(e,Ue.xp,30)}<i class="chev" aria-hidden="true"></i></div>
      <div class="fbody"><p class="blurb">Sets of 5, 10, 20 or 30 plays, half offside and half onside. Right calls score points. Fast calls, tight calls and streaks score more, and Hard counts double. Points build your rank from Grassroots to FIFA.</p></div></div>
    <div class="fnote"><span>${r?`Best ${Ue.setN}-play set: <b>${r.toLocaleString()}</b> pts`:"Your rank, from Grassroots to FIFA"}</span><button class="lnk" type="button" data-fold="car">How points work \u203A</button></div>
    <div class="card fold" id="vsCard"><div class="fhead frow" role="button" tabindex="0" aria-expanded="false"><span class="ic" aria-hidden="true">VS</span><span class="ft"><b>Play a friend</b><small>The same ${Ue.setN} plays, live, on two phones</small></span><i class="chev" aria-hidden="true"></i></div>
      <div class="fbody"><p class="blurb">Highest score wins. One phone creates the match, the other joins with its code.</p><div class="vs-row"><button class="b go" id="vsNew">Create a match</button><button class="b ghost" id="vsJoin">Join with code</button></div>
      <p class="blurb">Showing it on Zoom or a big screen? Open Watch a match there with the code.</p><div class="vs-row"><button class="b ghost" id="vsWatch">Watch a match</button></div></div></div>
    ${s!=null?`<div class="tbest">Recent accuracy at ${xe.OFF_LV[Ue.level].name}: <b>${s}%</b></div>`:""}${xe.offWeakHtml(Ue)}
    ${t.length?`<div class="hist">${t.map(a=>`<div><span>${new Date(a.date+"T12:00").toLocaleDateString("default",{month:"short",day:"numeric"})} \xB7 ${xe.OFF_LV[a.level].name}</span><b>${a.ok}/${a.n}</b><small>${a.score!=null?a.score.toLocaleString()+" pts \xB7 ":""}${a.fe} flag \xB7 ${a.me} missed</small></div>`).join("")}</div>`:""}
    ${typeof GG<"u"&&GG?'<a class="applink" href="./#test">Garage Gym app</a>':""}`,bi("#lv button").forEach(a=>a.onclick=()=>{Ue.level=+a.dataset.l,save(),Tn()}),bi("#pn button").forEach(a=>a.onclick=()=>{Ue.setN=+a.dataset.n,save(),Tn()}),he("#vsNew").onclick=()=>Ra("new"),he("#vsJoin").onclick=()=>Ra("join"),he("#vsWatch").onclick=()=>Cg(),Pb();let o=Md().length||Ue.setN;if(Tb(),Gn.classList.add("demo"),he("#start").textContent=`\u25B6 Start ${o} play${o===1?"":"s"}`,!Tn.linked){Tn.linked=!0;let a=Tc();a.length===4&&Ra("join",a)}}var md=nd(xe.OFS_BANK),wg=i=>{let[e,t,n,s,r]=i.split("|");return{kind:e,off:t==="1",two:n==="-"?void 0:n==="1",n:+s,fem:r==="1"}},wt=i=>String(i||"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Ra(i,e=""){Ne="home",Gn.classList.remove("demo");let t=Xf();za.innerHTML=`<div class="card lobby"><div class="kicker">Head to head</div>
    <p class="blurb">${i==="new"?`${sg().length?bd():`You pick the plays: ${xe.OFF_LV[Ue.level].name}, ${Ue.setN} plays.`} Your friend joins with a code.`:"Type the code your friend gave you."}</p>
    <label>Your name<input id="vsName" maxlength="16" autocomplete="nickname" value="${wt(t)}" placeholder="Name"></label>
    ${i==="join"?`<label>Match code<input id="vsCode" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${wt(e)}" placeholder="ABCD"></label>`:""}
    <p class="blurb vserr" id="vsErr"></p>
    <div class="vs-row"><button class="b ghost" id="vsBack">Back</button><button class="b go" id="vsGo">${i==="new"?"Create match":"Join match"}</button></div></div>`,he("#vsBack").onclick=Tn;let n=async()=>{let s=he("#vsName").value.trim().slice(0,16);if(!s){he("#vsName").focus();return}let r=he("#vsGo");r.disabled=!0,he("#vsErr").textContent="";try{if(i==="new"){let o=sg(),a=o.length?o[0].L:Ue.level,l=o.length?o:xe.offSet(a,Ue.setN),c=l.length;save(),await qf(s,a,c,l.map(h=>[xe.offSig(h.slot),h.seed]),md),le.plays=l}else{let o=he("#vsCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(o.length!==4){he("#vsCode").focus(),r.disabled=!1;return}let a=await $f(o,s,md);le.plays=a.set.map(([l,c])=>xe.genClip(a.L,wg(l),c)),Ue.seen=(Ue.seen||[]).concat(le.plays.map(l=>a.L+":"+l.seed)).slice(-600),save()}Vb()}catch(o){he("#vsErr").textContent=o.message,r.disabled=!1}};he("#vsGo").onclick=n,(he("#vsCode")||he("#vsName")).onkeydown=s=>{s.key==="Enter"&&n()},he("#vsName").focus()}var Sg=()=>on?Q&&Q.onLabel||"Goal stands":"Play on",Eg=i=>i.kind==="vis"?i.off?"Interfering with an opponent":"Not interfering with an opponent":i.kind!=="law"?"":i.sub==="wait"?i.off?"Interfering with play":"Not involved in play":/^(deflect|rebound|save)$/.test(i.sub)&&i.off?"Gaining an advantage":i.sub==="deliberate"?"Deliberate play by an opponent":"";function Ib(i){Ne="home",Gn.classList.remove("demo");let e=i||xt.names,t=Md();za.innerHTML=`<div class="card lobby"><div class="kicker">Two players, one screen</div>
    <p class="blurb">Share this screen. When a play stops, both players show their call, then tap each one's call here. The answer and the reason follow.</p>
    <label>Player 1<input id="dA" maxlength="14" autocomplete="off" value="${wt(e[0])}" placeholder="Name"></label>
    <label>Player 2<input id="dB" maxlength="14" autocomplete="off" value="${wt(e[1])}" placeholder="Name"></label>
    <p class="blurb">${t.length?bd():`${xe.OFF_LV[Ue.level].name}, ${Ue.setN} plays.`}</p>
    <div class="vs-row"><button class="b ghost" id="dBack">Back</button><button class="b go" id="dGo">Start challenge</button></div></div>`,he("#dBack").onclick=Tn;let n=()=>{let s=he("#dA").value.trim().slice(0,14)||"Player 1",r=he("#dB").value.trim().slice(0,14)||"Player 2";xt.names=[s,r],xt.on=!0,Mi.classList.add("duel"),Tg(),Rr()};he("#dGo").onclick=n,["#dA","#dB"].forEach(s=>he(s).onkeydown=r=>{r.key==="Enter"&&n()}),he("#dA").focus()}function Tg(){xt.score=[0,0],xt.picks=[null,null],xt.log=[]}function Lb(i){let e=le.plays.length,t=!!(er.length||Xi||Co);le.plays=le.plays.filter(n=>!n.two),t&&le.plays.length<e&&$i("Two-touch plays are left out of a one-screen challenge");for(let n=0;(!t||!le.plays.length)&&le.plays.length<e&&n<8;n++)le.plays=le.plays.concat(xe.offSet(i,e).filter(s=>!s.two&&!le.plays.some(r=>r.L===s.L&&r.seed===s.seed))).slice(0,e)}var Db=()=>{Zi.innerHTML=xt.names.map((i,e)=>`<div class="drow"><span class="dname">${wt(i)}</span><button class="b flag dbtn" data-p="${e}" data-f="1" disabled>\u2691 Offside</button><button class="b on dbtn" data-p="${e}" data-f="0" disabled>${Sg()}</button></div>`).join(""),bi("#bot .dbtn").forEach(i=>i.onclick=()=>Bb(+i.dataset.p,i.dataset.f==="1")),Pr()};function Bb(i,e){En.length||Zn[0]===1/0||(xt.picks[i]=e,bi(`#bot .dbtn[data-p="${i}"]`).forEach(t=>{let n=t.dataset.f==="1"===e;t.classList.toggle("pick",n),t.classList.toggle("unpick",!n)}),xt.picks[0]!==null&&xt.picks[1]!==null&&Nb())}function Nb(){let i=(performance.now()-Zn[0])/1e3,e=xt.picks.map(t=>t===!!Q.off);En.push({flag:!!Q.off,rt:i}),e.forEach((t,n)=>{t&&xt.score[n]++}),xt.log.push({no:ka(Q),off:!!Q.off,on:Sg(),crit:Eg(Q),picks:xt.picks.slice(),ok:e,verdict:""}),Jn=[{ok:!0,bod:!1,kind:"ok",rt:i,k:Q.key||"play",p:0}],Pr(),Cs(),e[0]&&e[1]&&setTimeout(()=>Ir(90),450),Ne==="finish"?nr=sr:Ne==="await"||on?sr():kc(sr)}function Ub(i){let e=xt.log[xt.log.length-1];if(!e)return;e.verdict=i.verdict;let t=xt.names.filter((s,r)=>e.ok[r]),n=t.length===2?"Both spotted it":t.length?`Good call, ${wt(t[0])}`:"A tricky one";In.className="show "+(t.length?"good":"duel0"),In.innerHTML=`${e.crit?`<em>${e.crit}</em>`:""}<b>${n}</b><span>${i.verdict}${on?"":" at the pass"}</span><span class="dcalls">${xt.names.map((s,r)=>`<i class="${e.ok[r]?"ok":""}">${e.ok[r]?"\u2713 ":""}${wt(s)}: ${e.picks[r]?"Offside":e.on}</i>`).join("")}</span>`}function Fb(){Ne="results",Ho.textContent="Challenge result",Ut&&(Ut.dispose(),Ut=null),Q=null,ar(),Kn.innerHTML="",or(),In.className="",Ki.className="goalb",Fo.innerHTML="",Si.onclick=null,Cs();let i=xt.log.length,[e,t]=xt.score,[n,s]=xt.names.map(wt),r=e===t?e===i?"Perfect, both of you.":"All square. Well played, both.":`${e>t?n:s} takes it. Well played, both.`;ki.hidden=!1,ki.innerHTML=`<em>Two players, one screen</em><div class="dres"><div><span>${n}</span><b>${e}</b><small>of ${i}</small></div><div><span>${s}</span><b>${t}</b><small>of ${i}</small></div></div><p class="dhead">${r}</p>
    <div class="dlog">${xt.log.map(o=>`<div><span>Clip ${wt(o.no)}</span><b>${wt(o.verdict||(o.off?"Offside":o.on))}</b><small>${o.crit?`<i>${o.crit}</i>`:""}${xt.names.map((a,l)=>o.ok[l]?"\u2713 "+wt(a):"").filter(Boolean).join(" \xB7 ")||"A tricky one"}</small></div>`).join("")}</div>`,Ji(er.length||Xi?"Play again runs the same clips.":"Play again for a new set."),wi.hidden=!0,Zi.innerHTML='<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">Play again</button>',he("#bDone").onclick=Tn,he("#bAgain").onclick=()=>{Tg(),Rr()},e+t&&setTimeout(()=>Ir(160),300)}var hg=(i,e,t)=>e?"Offside":i.kind==="vis"||i.kind==="law"?i.onLabel||"Goal stands":t?"Onside":"Play on",kb=(i,e)=>`<span class="key">${i.kind==="vis"?`<i class="k3"></i>Keeper's line of sight <i class="k2"></i>Attacker in question`:i.kind==="law"?'<i class="k1"></i>Second-last defender <i class="k2"></i>Attacker in question':`<i class="k1"></i>${e.dPart&&e.dPart.n==="ball"?"The ball":"Second-last defender"} <i class="k2"></i>Attacker's nearest part`}</span>`;function Cg(i=""){Ne="home",Gn.classList.remove("demo"),za.innerHTML=`<div class="card lobby"><div class="kicker">Watch a match</div>
    <p class="blurb">For Zoom or a big screen. Type the code of a friend match. This screen shows each play as both players see it, their names underneath, and the answer once both have called.</p>
    <label>Match code<input id="wCode" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${wt(i)}" placeholder="ABCD"></label>
    <p class="blurb vserr" id="vsErr"></p>
    <div class="vs-row"><button class="b ghost" id="wBack">Back</button><button class="b go" id="wGo">Watch</button></div></div>`,he("#wBack").onclick=Tn;let e=async()=>{let t=he("#wCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(t.length!==4){he("#wCode").focus();return}let n=he("#wGo");n.disabled=!0,he("#vsErr").textContent="";try{await Ob(t)}catch(s){de.on=!1,Js(),he("#vsErr")&&(he("#vsErr").textContent=s.message,n.disabled=!1)}};he("#wGo").onclick=e,he("#wCode").onkeydown=t=>{t.key==="Enter"&&e()},he("#wCode").focus()}async function Ob(i){let e=await Kf(i);if(e.ver!==md)throw new Error("This screen has a different version of the trainer from the match. Reload the page, then try again");le.plays=e.set.map(([t,n])=>xe.genClip(e.L,wg(t),n)),le.idx=0,le.res=[],le.score=0,le.streak=0,le.bestStreak=0,le.banked=!0,Object.assign(bt,{on:!0,code:i,shown:-1,revealed:-1,at:null,log:[]}),Mi.classList.add("watch"),Fc(),Mi.classList.remove("home"),Mi.classList.add("play"),Ji(""),Zi.innerHTML="",wi.hidden=!0,ki.hidden=!0,Bo(!0,"Loading players\u2026");try{hi=await bc(le.plays.some(t=>t.women),Ld()),hi.pro&&!hi.pro.env&&(hi.pro.env=wc(Rn))}catch(t){console.error(t),Bo(!0,"Could not load the player models: "+t.message);return}Bo(!1),Rg(0),de.onState=gd,Zs(700),gd(de.st)}function Rg(i){le.idx=i,bt.shown=i,bt.at=null,Q=le.plays[i],tr=xe.OFF_LV[Q.L],on=Q.kind==="vis"||Q.kind==="law",Dt=!!Q.two,Cn=Q.before,!on&&!Q.throwIn&&!Q.shot&&xe.planShot(Q,-9),Q._react=null,Pn.react(""),Dc=Q.stop?Q.stop:on?1.9:Dt?Q.two.t2+1.4:tr.after,En=[],Zn=[1/0,1/0],rr=null,nr=null,Jn=null,La=0,Oc=null,No=null,Ua=null,Nd(),Ho.textContent=`Watching \xB7 Play ${i+1} of ${le.plays.length} \xB7 ${tr.name}`,In.className="",In.innerHTML="",Kn.innerHTML="",Ki.className="goalb",ki.hidden=!0,wi.hidden=!0,Zi.innerHTML="",Cs(),Ji(Q.help?Q.help:on?"A shot is coming. Is there an offside offence, or does the goal stand?":Dt?"Two passes on this play. Judge each one as if play went on.":"Watch the pass. Where was the receiver when the ball was played?",!0),Ne="wait",nt=-Cn,Bd()}function gd(i){if(!bt.on||Ne==="results"||!i||!i.players)return;let e=i.startAt||{},t=he("#loading"),n=-1;for(let o in e)n=Math.max(n,+o);if(n>bt.shown&&n<le.plays.length&&(bt.shown>=0&&!bt.log[bt.shown]&&Pg(bt.shown),Rg(n)),Ne==="wait"){if(n===bt.shown&&bt.at==null){bt.at=e[n];let o=n,a=()=>{bt.shown!==o||Ne!=="wait"||(t.hidden=!0,Fa(-Cn,Math.min(1200,Math.max(0,Er()-bt.at))))},l=()=>{if(bt.shown!==o||Ne!=="wait")return;let c=bt.at-Er();if(c<=0)return a();t.hidden=!1,t.innerHTML=`<b>${Math.ceil(c/500)}</b>`,setTimeout(l,Math.min(250,c))};l()}else if(bt.at==null){let o=i.players.A,a=i.players.B;t.hidden=!1,t.innerHTML=de.err?`Connection trouble: ${wt(de.err)}<br><small>Still trying\u2026</small>`:!o||!a?"Waiting for both players to join\u2026":i.started?"Next play coming up\u2026":`Waiting for ${wt(o.name)} to start\u2026`}}let s=bt.shown,r=s>=0&&["A","B"].every(o=>{let a=i.players[o];return!a||a.gone||a.res&&a.res[s]});Ne==="await"&&bt.revealed<s&&r&&Hb(),Bd()}function Pg(i){let e=le.plays[i],t=de.st,n=e.kind==="vis"||e.kind==="law",s=!!e.two,r=["A","B"].map(a=>{let l=t&&t.players[a];return l&&l.res&&l.res[i]||null}),o={verdict:e.off?"Offside":hg(e,!1,s)};try{o=xe.explain(e,"ok",1,n,0)}catch{}return bt.log[i]={no:ka(e),crit:Eg(e),verdict:o.verdict,ok:r.map(a=>!!a&&a.length>0&&a.every(l=>l.ok)),calls:r.map(a=>a?a.map(l=>hg(e,l.flag,s)):null)}}function Hb(){let i=bt.shown,e=Pg(i);bt.revealed=i,Yi.views=[Q].concat(Dt?[{...xe.secondView(Q),off:Q.two.off,margin:Q.two.margin,tie:Q.two.tie,hand:Q.two.hand}]:[]),Jn=Yi.views.map(()=>({ok:!0,bod:!1,kind:"ok",rt:1}));let t=de.st,n=["A","B"].map(h=>t.players[h]&&t.players[h].res&&t.players[h].res[i]||[]),s=Dt&&n.some(h=>h[1]&&!h[1].ok)&&!n.some(h=>h[0]&&!h[0].ok)?1:0,r=Yi.views[s],o=xe.explain(r,"ok",1,on,s);Yi.k=s,Fd(r,s?Q.two.t2:0,performance.now());let a=Dd(),l=a.filter((h,u)=>e.ok[u]),c=l.length===2?"Both spotted it":l.length?`Good call, ${wt(l[0])}`:"A tricky one";In.className="show "+(l.length?"good":"duel0"),In.innerHTML=`${e.crit?`<em>${e.crit}</em>`:""}<b>${c}</b><span>${Dt?`Pass ${s+1}: `:""}${o.verdict}${on?"":" at the pass"}</span>`,qi.classList.remove("fold"),qi.innerHTML=`${o.text||""}<br>${kb(Q,r)}`,zb(),Bd()}var Dd=()=>{let i=de.st;return["A","B"].map((e,t)=>i&&i.players[e]?i.players[e].name:"Player "+(t+1))};function zb(){let i=bt.revealed>=le.plays.length-1;Zi.innerHTML=`<button class="b ghost" id="bRe">\u21BA Replay</button>${i?'<button class="b go" id="wRes">See results</button>':'<p class="wnext">The next play starts when both players tap Next.</p>'}`,he("#bRe").onclick=Ug,he("#wRes")&&(he("#wRes").onclick=Gb)}function Bd(){let i=he("#wbar");if(!bt.on||Ne==="results"){i.hidden=!0;return}let e=de.st,t=bt.shown,n=bt.revealed===t?bt.log[t]:null,s=Dd(),r=(o,a)=>{let l=e&&e.players[o],c=l&&l.res&&l.res[t],h=bt.log.filter(f=>f&&f.ok[a]).length,u=n?n.ok[a]?`<i class="ok">\u2713 ${(n.calls[a]||[]).join(", ")}</i>`:`<i>${n.calls[a]?n.calls[a].join(", "):"No call"}</i>`:l?l.gone?"<i>Left</i>":c?'<i class="in">Locked in</i>':e.started?"<i>Watching</i>":"<i>Joined</i>":"<i>Not joined</i>";return`<div class="wp${a?" r":""}"><b>${h}</b><div><span class="wn">${wt(s[a])}</span>${u}</div></div>`};i.hidden=!1,i.innerHTML=r("A",0)+`<div class="wc">PLAY ${Math.max(1,t+1)} OF ${le.plays.length}</div>`+r("B",1)}function Gb(){Ne="results",Ho.textContent="Match result",Ut&&(Ut.dispose(),Ut=null),Q=null,ar(),Kn.innerHTML="",or(),In.className="",Ki.className="goalb",Fo.innerHTML="",Si.onclick=null;let i=Dd();de.onState=null,To(),he("#wbar").hidden=!0,Cs();let e=le.plays.length,[t,n]=i.map(wt),s=bt.log.filter(a=>a&&a.ok[0]).length,r=bt.log.filter(a=>a&&a.ok[1]).length,o=s===r?s===e?"Perfect, both of you.":"All square. Well played, both.":`${s>r?t:n} takes it. Well played, both.`;ki.hidden=!1,ki.innerHTML=`<em>Head to head</em><div class="dres"><div><span>${t}</span><b>${s}</b><small>of ${e} right</small></div><div><span>${n}</span><b>${r}</b><small>of ${e} right</small></div></div><p class="dhead">${o}</p>
    <div class="dlog">${bt.log.map(a=>a?`<div><span>Clip ${wt(a.no)}</span><b>${wt(a.verdict)}</b><small>${a.crit?`<i>${a.crit}</i>`:""}${[t,n].map((l,c)=>a.ok[c]?"\u2713 "+l:"").filter(Boolean).join(" \xB7 ")||"A tricky one"}</small></div>`:"").join("")}</div>`,Ji(""),wi.hidden=!0,Zi.innerHTML='<button class="b ghost" id="bDone">Done</button>',he("#bDone").onclick=Tn,s+r&&setTimeout(()=>Ir(160),300)}function Vb(){let i=de.pid==="A",e=()=>{let t=Fi(),n=de.st;za.innerHTML=`<div class="card lobby"><div class="kicker">Head to head \xB7 ${xe.OFF_LV[de.L].name} \xB7 ${de.n} plays</div>
      ${i?`<div class="code">${de.code}</div><p class="blurb">Your friend opens the trainer, taps Join with code and types this. Or send the link. To show the match on Zoom or a big screen, open Watch a match there with this code.</p><div class="vs-row"><button class="b ghost" id="vsShare">Send link</button></div>`:""}
      <div class="who"><span class="you">${wt(de.name)} (you)</span><span class="${t?"in":"wait"}">${t?wt(t.name)+" is in":"Waiting for a friend to join\u2026"}</span></div>
      <p class="blurb vserr" id="vsErr">${wt(de.err)}</p>
      <div class="vs-row"><button class="b ghost" id="vsBack">Cancel</button>${i?`<button class="b go" id="vsStart" ${t?"":"disabled"}>Start</button>`:`<button class="b go" disabled>${t?wt(de.host)+" starts":"Waiting\u2026"}</button>`}</div></div>`,he("#vsBack").onclick=Tn,he("#vsShare")&&(he("#vsShare").onclick=async()=>{let s=td(),r="Offside Trainer head to head. Code "+de.code;try{navigator.share?await navigator.share({title:"Offside Trainer",text:r,url:s}):(await navigator.clipboard.writeText(r+" "+s),$i("Link copied"))}catch{}}),he("#vsStart")&&(he("#vsStart").onclick=async()=>{he("#vsStart").disabled=!0;try{await Zf()}catch(s){he("#vsErr").textContent=s.message,he("#vsStart").disabled=!1}}),n&&n.started&&(de.onState=null,Js(),Dg())};de.onState=e,e(),Zs(1500)}function Wb(){let i=he("#loading"),e=Date.now(),t=!1;i.hidden=!1,i.innerHTML=`Waiting for ${wt(ws())}\u2026`;let n=()=>{if(t)return;let s=ed(le.idx);if(s!=null){t=!0,de.onState=Ad,Zs(2e3);let r=()=>{i.hidden=!0,de.late=Er()-s,Fa(-Cn,Math.min(1200,Math.max(0,de.late)))},o=()=>{let a=s-Er();if(a<=0)return r();i.innerHTML=`<b>${Math.ceil(a/500)}</b>`,setTimeout(o,Math.min(250,a))};i.innerHTML="Both ready",setTimeout(o,300);return}de.err&&Date.now()-e>6e3?i.innerHTML=`Connection trouble: ${wt(de.err)}<br><small>Still trying\u2026</small>`:Eo()&&Date.now()-e>2e4?(i.innerHTML=`${wt(ws())} has gone quiet.<br><button class="b go" id="vsAlone">Play on alone</button>`,he("#vsAlone").onclick=()=>{de.alone=!0,de.onState=Ad,Zs(4e3),i.hidden=!0,Fa(-Cn)}):i.innerHTML=`Waiting for ${wt(ws())}\u2026`};de.onState=n,Jf(le.idx).then(n).catch(n),Zs(700)}function Ad(){Bc(),(Ne==="feedback"||Ne==="reveal"||Ne==="replay")&&Ig(),Ne==="results"&&Lg()}function Qb(){let i=Fi(),e=i&&i.res&&i.res[le.idx],t=Eo();return`<div class="hud-vs ${e?"called":""} ${t?"away":""}"><span>${wt(ws())}</span><b>${(i&&i.score||0).toLocaleString()}</b><small>${e?"called":t?"away":""}</small></div>`}function Bc(){de.on&&Cs()}function Ig(){let i=he("#vsfb");if(!i)return;let e=Fi(),t=e&&e.res&&e.res[le.idx];if(!t){i.innerHTML=`<span class="muted">${wt(ws())} ${Eo()?"is away":"has not called yet"}</span>`;return}i.innerHTML=t.map((n,s)=>`<span class="${n.ok?"good":"bad"}">${wt(ws())}${t.length>1?" pass "+(s+1):""}: ${n.flag?"Offside":"Play on"} \xB7 ${n.rt.toFixed(2)} s \xB7 ${n.ok?"\u2713 +"+n.pts:"\u2717"}</span>`).join(" ")}function Lg(){let i=he("#vsres");if(!i||!de.on)return;let e=Fi(),t=e&&e.score||0,n=!!(e&&(e.done||e.gone)),s=Eo(),r=e?!n&&!s?`${wt(e.name)} is still playing\u2026`:le.score>t?"You win":le.score<t?`${wt(e.name)} wins`:"A draw":"No opponent";i.className="vsres "+(!n&&!s?"":le.score>t?"win":le.score<t?"lose":"draw"),i.innerHTML=`<em>Head to head</em><b>${le.score.toLocaleString()} \u2013 ${t.toLocaleString()}</b><span>${r}</span>`,(n||s)&&!i.dataset.done&&(i.dataset.done="1",Js(),le.score>t&&setTimeout(()=>Ir(200),200))}async function Rr(){let i=ab||Ue.level;if(er.length){let e=er.filter(t=>!t.at).map(t=>t.no);le.plays=er.filter(t=>t.at).map(t=>pg(t.at[0],t.at[1])).filter(Boolean),e.length&&$i((e.length>1?"Clips ":"Clip ")+e.join(", ")+" not found"),le.plays.length||(le.plays=xe.offSet(i,Ts?10:Ue.setN),save())}else if(Xi||Co){let e=xe.OFS_BANK[i].find(t=>Xi?t[1]===Xi:t[0].startsWith(Co));if(!e&&Xi){let t=_d(i,Xi);t&&(e=[js[t][1],Xi])}if(!e&&!Co)$i("Clip "+(qt.get("clip")||yd("O",i,Xi))+" not found"),le.plays=xe.offSet(i,Ts?10:Ue.setN);else if(!e&&Co)le.plays=[xe.genClip(i,{kind:Co,off:qt.get("off")==="1",n:+(qt.get("n")||3),fem:qt.get("fem")==="1"},Xi||1)];else{e=e||xe.OFS_BANK[i][0];let[t,n,s,r,o]=e[0].split("|");le.plays=[xe.genClip(i,{kind:t,off:n==="1",two:s==="-"?void 0:s==="1",n:+r,fem:o==="1"},e[1])]}}else qt.get("clip")&&$i("Clip "+qt.get("clip")+" not found"),le.plays=xe.offSet(i,Ts?10:Ue.setN),save();xt.on&&Lb(i),(sd||rd||qt.get("appeal"))&&le.plays.forEach(e=>{sd&&(e.venue=sd),rd&&(e.wx=rd),qt.get("appeal")&&(e.appeal=+qt.get("appeal"))}),await Dg()}async function Dg(){Fc(),le.idx=0,le.res=[],le.score=0,le.streak=0,le.bestStreak=0,le.banked=!1,Bc(),Mi.classList.remove("home"),Mi.classList.add("play"),Cs(),Ji(""),Zi.innerHTML="",wi.hidden=!0,Bo(!0,"Loading players\u2026");try{hi=await bc(le.plays.some(i=>i.women),Ld()),hi.pro&&!hi.pro.env&&(hi.pro.env=wc(Rn))}catch(i){console.error(i),Bo(!0,"Could not load the player models: "+i.message);return}Bo(!1),Ud()}var Bg=i=>{Zi.innerHTML=`<button class="b flag" id="bFlag" disabled>\u2691 Offside${Dt?`<small>Pass ${i}</small>`:""}</button><button class="b on" id="bOn" disabled>${on?Q.onLabel||"Goal stands":Dt?`Onside<small>Pass ${i}</small>`:"Play on"}</button>`,he("#bFlag").onclick=()=>vd(!0),he("#bOn").onclick=()=>vd(!1),Pr()},Pr=()=>{if(xt.on){let s=!En.length&&Zn[0]<1/0;bi("#bot .dbtn").forEach(r=>r.disabled=!s);return}let i=En.length,e=i<(Dt?2:1)&&Zn[i]<1/0,t=he("#bFlag"),n=he("#bOn");t&&(t.disabled=!e),n&&(n.disabled=!e)};function Nd(){Rn.toneMappingExposure=Pn.setVenue(Q),bs.uRim.value=Pn.rim,Ut&&Ut.dispose(),Ut=new yc(Vn,Q,hi,xe),Ut.setShadows(jt.pshadow),Ia=!1,wd(),ar(),ci||(ci=new Mc(Vn,hi,xe),Pn.setFlashes(ci.flashes),ci.setShadows(jt.sshadow)),ci.setFull(Math.min(Oo()==="high"?1:.5,(Q.venue||"night")==="half"?.35:.93)),ci.scene.visible=Q.venue!=="park"}function Ud(){if(Fc(),Q=le.plays[le.idx],tr=xe.OFF_LV[Q.L],on=Q.kind==="vis"||Q.kind==="law",Dt=!!Q.two,Cn=Q.before,!on&&!Q.throwIn&&!Q.shot&&xe.planShot(Q,-9),Q._react=null,Pn.react(""),Dc=Q.stop?Q.stop:on?1.9:Dt?Q.two.t2+1.4:tr.after,En=[],Zn=[1/0,1/0],rr=null,nr=null,Jn=null,La=0,Oc=null,No=null,Ua=null,Nd(),Ho.textContent=`Play ${le.idx+1} of ${le.plays.length} \xB7 ${tr.name} \xB7 ${Q.n} v ${Q.n}${Dt?" \xB7 2 touches":""}`,In.className="",In.innerHTML="",Kn.innerHTML="",Ki.className="goalb",ki.hidden=!0,Cs(),Ji(Q.help?Q.help:on?"A shot is coming. Is there an offside offence, or does the goal stand?":Dt?"Two passes on this play. Judge each one as if play went on.":"Watch the pass. Where was the receiver when the ball was played?",!0),xt.picks=[null,null],xt.on?Db():Bg(1),wi.hidden=!1,wi.disabled=!0,de.on&&!de.alone)return Ne="wait",nt=-Cn,Wb();Fa(-Cn)}var Qi=null;function Fa(i,e=0){Qi={a:i>=0,b:Dt&&i>=Q.two.t2,x:(Q.ticks||[]).map(t=>i>=t)},Ne="live",ud=i,Io=Ia||de.on&&!de.alone?performance.now()-e-(i+Cn)*1e3:null,ar(),Kn.innerHTML="",or(),In.className="",Ki.className="goalb",Pn.goal.billow(0),Si.onclick=null,wi.disabled=!0}var Xb=()=>{let i=he("#flagup");i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),setTimeout(()=>i.classList.remove("show"),1700)};function vd(i){let e=En.length;if(e>=(Dt?2:1)||Zn[e]===1/0)return;if(En.push({flag:i,rt:(performance.now()-Zn[e])/1e3}),i&&(Xb(),!on&&(Ne==="live"||Ne==="finish")&&(Q._react=(Q._react||[]).concat([{kind:"flag",t0:nt}]))),En.length<2&&Dt){Bg(2),Ne==="await"&&Ji("Now pass 2.");return}Pr(),Jn=En.map((r,o)=>{let a=o?Q.two.off:Q.off,l=o?Q.two.margin:Q.margin,c=a&&!r.flag&&!on&&l<.2,h=r.flag===a||c;return{ok:h,bod:c,kind:c?"bod":h?"ok":r.flag?"flag":"miss",rt:r.rt,k:Q.key||"play",p:Dt?o+1:0}});let t=0,n=[],s=!1;Jn.forEach((r,o)=>{let a=o?{kind:Q.kind,margin:Q.two.margin}:Q,l=xe.offPoints(r,a,Q.L,le.streak);r.ok?(le.streak++,le.bestStreak=Math.max(le.bestStreak,le.streak)):(le.streak>=2&&(s=!0),le.streak=0),r.pts=l.pts,t+=l.pts,l.tags.forEach(c=>{n.includes(c)||n.push(c)}),r.no=ka(Q),le.res.push(r)}),le.score+=t,Cs(),wb(t,n,Jn.some(r=>r.ok),s),de.on&&(Bc(),jf(le.idx,Jn.map((r,o)=>({flag:En[o].flag,ok:r.ok,pts:r.pts,rt:r.rt,kind:r.kind})),le.score).then(Bc).catch(()=>{})),[5,8,10].includes(le.streak)&&setTimeout(()=>Ir(le.streak===10?220:140),450),[3,5,8,10].includes(le.streak)&&setTimeout(()=>Sb(le.streak===10?"PERFECT 10":le.streak===8?"UNSTOPPABLE":le.streak===5?"ON FIRE":"3 IN A ROW",le.streak),450),Ne==="finish"?nr=sr:Ne==="await"||on?sr():kc(sr)}function kc(i){let e=Q.shot,t=Da(Q._cam.ar,nt),n=Da(Q._cam.cxp,nt);rr={S:e,t0:nt,y0:t,cx0:n,cy:t,tEnd:Math.max(nt+.8,e.ts+e.d+(e.goal?1.25:1)),shown:!1,done:i},Ne="finish",Si.onclick=()=>Ng()}function Ng(){if(Ne!=="finish")return;let i=rr;Ne="await",Si.onclick=null,setTimeout(()=>Ki.className="goalb",500),i.done()}function Yb(i,e){let t=rr,n=nt,s=xe.ballAt(Q,n),r=Math.max(s.y-3.5,3.2),o=Math.min(1,(n-t.t0)/.5);t.cy+=(t.y0+(r-t.y0)*o-t.cy)*(1-Math.exp(-e/.18));let a=ug((n-t.t0)/.6),l=ko();Oa()?Ba(xe.arPos(Q,n),Pd(n),l):Ss(t.cy,t.cx0+(Lo()-t.cx0)*a,l);let c=t.S,h=n-c.ts-c.d;c.goal&&h>0&&Pn.goal.billow(.75*Math.exp(-h*2.6)*Math.min(1,h/.12)*(1+.25*Math.sin(h*22)*Math.exp(-h*4)),c.C.x,c.z),!t.shown&&n>=c.ts+c.d&&(t.shown=!0,Q._react=(Q._react||[]).concat([{kind:c.goal?"goal":"miss",t0:n}]),Pn.react(c.goal?"goal":"miss"),xe.sfxShot(c.goal),Ki.textContent=c.goal?"GOAL!":c.z>2.6?"OVER THE BAR":"WIDE",Ki.className="goalb show"+(c.goal?" in":"")),n>=t.tEnd&&Ng()}function xd(){if(bt.on){gd(de.st);return}if(nr){let i=nr;nr=null,i();return}Ji(En.length<(Dt?2:1)?Dt&&En.length?"Now pass 2.":"Make your call.":""),wi.disabled=!1}var Yi={views:[],k:0};function sr(){Ne="feedback",Si.onclick=null,wi.hidden=!0,Yi.views=[Q].concat(Dt?[{...xe.secondView(Q),off:Q.two.off,margin:Q.two.margin,tie:Q.two.tie,hand:Q.two.hand}]:[]);let i=t=>{let n=Yi.views[t],s=t?Q.two.t2:0,r=Jn[t],o=xe.explain(n,r.kind,r.rt,on,t);Yi.k=t,Fd(n,s,performance.now());let a=r.bod?"\u2713 Flag down, good call":r.ok?"\u2713 Correct":r.kind==="flag"?"\u2717 Flag error":"\u2717 Missed offside",l=[Dt?`${Jn.filter(c=>c.ok).length} of 2 right`:"",La?`watched ${La+1} times`:""].filter(Boolean).join(" \xB7 ");In.className="show "+(r.ok?"good":"bad"),In.innerHTML=`${l?`<em>${l}</em>`:""}<b>${Dt?`Pass ${t+1}: `:""}${a}</b><span>${o.verdict}${on?"":" at the pass"} \xB7 ${r.rt.toFixed(2)} s</span>`,qi.classList.remove("fold"),qi.innerHTML=`${o.text||(r.rt<.6?"Quick and right.":"Right call.")}<br><span class="key">${Q.kind==="vis"?`<i class="k3"></i>Keeper's line of sight <i class="k2"></i>Attacker in question`:Q.kind==="law"?'<i class="k1"></i>Second-last defender <i class="k2"></i>Attacker in question':`<i class="k1"></i>${n.dPart.n==="ball"?"The ball":"Second-last defender"} <i class="k2"></i>Attacker's nearest part`}</span>${de.on?'<div id="vsfb"></div>':""}`,Ig(),xt.on&&Ub(o),bi(".pass button").forEach(c=>c.classList.toggle("on",+c.dataset.k===t))},e=le.idx>=le.plays.length-1;Zi.innerHTML=`${Dt?'<div class="lvl two pass"><button data-k="0">Pass 1</button><button data-k="1">Pass 2</button></div>':""}<button class="b ghost" id="bRe">\u21BA Replay</button><button class="b go" id="bNext">${e?"See results":"Next play"}</button>${Q.seed!=null&&!xt.on?'<button class="rep" id="bRep">Report this clip</button>':""}`,bi(".pass button").forEach(t=>t.onclick=()=>i(+t.dataset.k)),he("#bRe").onclick=Ug,he("#bRep")&&(he("#bRep").onclick=()=>{Ue.flagged=(Ue.flagged||[]).concat([Q.L+":"+Q.seed]),save();let t=yd("O",Q.L,Q.seed),n=ka(Q);try{navigator.clipboard.writeText("Offside Trainer clip "+n+(n!==t?" ("+t+")":"")).catch(()=>{})}catch{}let s=he("#bRep");s.disabled=!0,s.innerHTML=`Reported <b>clip ${n}</b>, copied. Send the number with what looked wrong. You won't see this clip again.`}),he("#bNext").onclick=()=>{e?(xt.on?Fb:Kb)():(le.idx++,Ud())},i(Jn.findIndex(t=>!t.ok)>=0?Jn.findIndex(t=>!t.ok):0)}var Oc=null;function Fd(i,e,t){Oc={V:i,t:e,start:t},Ne="reveal",vb(i),nt=e}function qb(i){let{V:e,t,start:n}=Oc,s=Math.min(1,(i-n)/450),r=Math.min(1,(i-n)/750),o=1-Math.pow(1-r,3),a=ko();if(nt=t,Q.throwIn){Ss(Q.camFix,Lo(),a),ld(1-Math.pow(1-s,3)),Kn.innerHTML="",or();return}if(Q.kind==="vis"||Q.kind==="law"){Ss(og(t),Lo(),a),ld(1-Math.pow(1-s,3)),Kn.innerHTML="",or();return}let l=og(t),c=Lo(),h=Oa(),u=h?xe.arPos(Q,t):null,f=h?{x:(e.aPart.x+e.dPart.x)/2,y:(e.aPart.y+e.dPart.y)/2,z:.9}:null;h?Ba(u,f,a):Ss(l,c,a);let d=li(e.aPart.x,e.aPart.y),g=li(e.dPart.x,e.dPart.y),A=Math.min(li(e.aPart.x,e.aPart.y,1.9).y,li(e.dPart.x,e.dPart.y,1.9).y),m=Math.max(d.y,g.y),p=(d.x+g.x)/2,x=(A+m)/2,M=Math.max(1,Math.min(1.6,tn*.8/Math.max(1,Math.abs(d.x-g.x)+3*d.s),Kt*.45/Math.max(1,m-A))),v=1+(M-1)*o,T=p+(tn/2-p)*o,b=x+(Kt*.56-x)*o;if(T=Math.min(p*v,Math.max(tn-(tn-p)*v,T)),b=Math.min(x*v,Math.max(Kt-(Kt-x)*v,b)),h){Ba(u,f,a,v);let fe=li(e.aPart.x,e.aPart.y),ze=li(e.dPart.x,e.dPart.y);T=(fe.x+ze.x)/2,b=(Math.min(li(e.aPart.x,e.aPart.y,1.9).y,li(e.dPart.x,e.dPart.y,1.9).y)+Math.max(fe.y,ze.y))/2}else Ss(l,T+(c-p)*v,a,a.f*v,b+(a.hor-x)*v);ld(1-Math.pow(1-s,3));let C=xe.revealMargin(e,t),L=Math.round(Math.abs(C.m)*100),_=!!e.off,y=L===0||e.tie?"LEVEL \xB7 ONSIDE":(_?"OFFSIDE BY ":"ONSIDE BY ")+L+" CM",I=h?Math.max(-30,Math.min(e.dPart.x,e.aPart.x)-4):Math.max(-34,Math.min(e.dPart.x,e.aPart.x)-9),B=li(I,C.aY),N=li(I,C.dY),F=Math.min(Kt-40,Math.max(B.y,N.y)+8),q=Math.max(70,Math.min(tn-70,(B.x+N.x)/2)),G=Math.min(Kt-18,Math.max(B.y,N.y)+30);Kn.firstChild||(Kn.innerHTML='<svg><path stroke="rgba(255,255,255,.95)" stroke-width="2" fill="none"/></svg><div class="lbl"></div>');let k=Kn.firstChild,U=Kn.lastChild;k.setAttribute("width",tn),k.setAttribute("height",Kt),k.style.opacity=Math.min(1,o*1.6),k.firstChild.setAttribute("d",`M${B.x},${F-6} V${F} H${N.x} V${F-6}`),U.className="lbl "+(_&&L?"off":"on")+(o>.55?" in":""),U.textContent=y;let te=U.offsetWidth*.6+6;U.style.left=Math.max(te,Math.min(tn-te,q))+"px",U.style.top=G+"px";let re=Math.max(150,Math.abs(d.x-g.x)*v/2+130);dd.style.background=`radial-gradient(circle at ${T}px ${b}px, rgba(0,0,0,0) ${re}px, rgba(0,0,0,.5) ${re*2.1}px)`,dd.classList.add("show")}var No=null;function Ug(){Ne!=="replay"&&(Kn.innerHTML="",or(),ar(),In.classList.add("hide"),he("#wipe").className="wipe show",setTimeout(()=>he("#wipe").className="wipe",1300),No={start:performance.now(),from:-1.2,to:Q.stop?Q.stop-.2:Q.kind==="vis"?1.3:Dt?Q.two.t2+1:1},Ne="replay")}function $b(i){let e=No.from+(i-No.start)/1e3*.4;if(e>=No.to){In.classList.remove("hide"),Fd(Yi.views[Yi.k],Yi.k?Q.two.t2:0,i-750);return}nt=e,Cr(e)}function Kb(){Ne="results";let i=le.res,e=i.length,t=i.filter(g=>g.ok).length,n=i.filter(g=>g.kind==="flag").length,s=i.filter(g=>g.kind==="miss").length,r=i.reduce((g,A)=>g+A.rt,0)/Math.max(1,e),o=le.plays[0].L,a=Ue.xp,l=xe.rankOf(a);Ue.xp=a+le.score,le.banked=!0;let c=xe.rankOf(Ue.xp),h=le.score>hd(e);h&&ob(e,le.score),Ue.sessions.push({date:today(),level:o,view:"3d",n:e,ok:t,fe:n,me:s,rt:+r.toFixed(2),score:le.score,streak:le.bestStreak,plays:i.map(g=>[g.k||"play",g.ok?1:0]),...de.on?{vs:ws(),os:Fi()&&Fi().score||0}:{}}),Ue.sessions=Ue.sessions.slice(-60),save();let u=n>s?"Most of your misses were flags on onside players. That is the flash-lag effect. Expert assistants learn to wait a beat and trust the line.":s>n?"Most of your misses were late offsides. Get square to the line before the pass and watch the kick.":e===t?"Perfect set. Go again, or move up a level.":"Your misses were split evenly. Keep training; feedback is what improves accuracy.",f=c.i>l.i;Ho.textContent="Results",Cs(),Ut&&(Ut.dispose(),Ut=null),Q=null,ar(),Kn.innerHTML="",or(),In.className="",Ki.className="goalb",Fo.innerHTML="",Si.onclick=null,ki.hidden=!1,ki.innerHTML=`${de.on?'<div id="vsres" class="vsres"></div>':""}${f?`<div class="up">${xe.rankBadge(c.i,54)}<div><em>Promoted</em><b>${c.r.n}</b></div></div>`:""}
    ${h?'<div class="ribbon">New best</div>':""}<em>Set score</em><div class="score">${le.score.toLocaleString()}</div>
    <div class="stats"><div><b>${t}/${e}</b>right</div><div><b>${le.bestStreak}</b>best streak</div><div><b>${r.toFixed(2)} s</b>avg call</div></div>
    <div class="stats"><div><b>${n}</b>flag errors</div><div><b>${s}</b>missed offsides</div><div><b>${hd(e).toLocaleString()}</b>best set</div></div>
    <div class="rk">${xe.rankBadge(c.i,26)}<div class="rkbar"><div class="rkt"><b>${c.r.n}</b><span>${c.next?`${(c.next.xp-Ue.xp).toLocaleString()} to ${c.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(l.i===c.i?l.pct*100:0)}%"></i></div></div></div>
    ${xe.offReview(i)}${xe.offWeakHtml(Ue)}`,requestAnimationFrame(()=>setTimeout(()=>{let g=ki.querySelector(".bar i");g&&(g.style.width=Math.round(c.pct*100)+"%")},60)),Ji(u),wi.hidden=!0,f&&xe.sfxUp(),(f||h)&&setTimeout(()=>Ir(f?220:140),300);let d=t>=9&&o<3?o+1:0;if(Zi.innerHTML=de.on?'<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">New match</button>':`<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">Go again</button>${d?`<button class="rep up" id="bUp">Move up to ${xe.OFF_LV[d].name}</button>`:""}`,de.on){Lg(),de.onState=Ad,Zs(2e3),he("#bDone").onclick=Tn,he("#bAgain").onclick=()=>{To(),Tn(!0),Ra("new")};return}he("#bDone").onclick=Tn,he("#bAgain").onclick=Rr,d&&(he("#bUp").onclick=()=>{Ue.level=d,save(),Rr()})}function Fg(i){mg=requestAnimationFrame(Fg);let e=(i-rg)/1e3,t=Math.min(.05,Math.max(0,e));if(rg=i,Mb(e),Ne==="home"&&Ct.on&&Q)Cb(i);else if(Ne==="home"||Ne==="results")cb(i);else if(Ne==="live"||Ne==="finish")Io==null?(Ia&&(Io=i-(ud+Cn)*1e3),nt=ud):nt=(i-Io)/1e3-Cn,Ne==="live"&&(Qi&&!Qi.a&&nt>=0&&(Qi.a=!0,xe.sfxKick()),Qi&&Dt&&!Qi.b&&nt>=Q.two.t2&&(Qi.b=!0,xe.sfxKick()),Qi&&Q.ticks&&Q.ticks.forEach((s,r)=>{r&&!Qi.x[r]&&nt>=s&&(Qi.x[r]=!0,(Q.tickKind&&Q.tickKind[r]==="post"?xe.sfxPost:xe.sfxKick)())}),Zn[0]===1/0&&nt>=0&&En.length===0&&(Zn[0]=i,Pr()),Dt&&Zn[1]===1/0&&nt>=Q.two.t2&&En.length<=1&&(Zn[1]=i,Pr()),nt>=Dc?!on&&Q.shot?kc(xd):(Ne="await",nt=Dc,xd()):Cr(nt)),Ne==="finish"&&Yb(i,t);else if(Ne==="await"){let s=ko();Oa()?Ba(xe.arPos(Q,nt),Pd(nt),s):rr?Ss(rr.cy,Lo(),s):Cr(nt)}else Ne==="reveal"?qb(i):Ne==="replay"?$b(i):Ne==="wait"&&Cr(nt);let n=Ne==="live";if(xb(),pb(nt,n?nt+Cn:null),Ut&&Ut.update(nt,{shot:Q&&Q.shot,mode:Ne,cam:$t}),ci&&Q){let s=i/1e3;ci.update(xe.ballAt(Q,nt),Math.min(.1,s-(ci.last||s))),ci.last=s}db(),bb(nt),Pn.tick(i/1e3,-$t.position.x),Rn.render(Vn,$t),Ia=!0}wi.onclick=()=>{En.length>=(Dt?2:1)||(La++,En.length===0&&(Zn[0]=1/0),En.length<=1&&(Zn[1]=1/0),rr=null,nr=null,Q._react=null,Pn.react(""),Pr(),Fa(-1),Ji("Watching again. Same play."))};function Ji(i,e=!1){qi.textContent=i,qi.classList.toggle("fold",e&&!!i),qi.classList.toggle("open",Po)}qi.onclick=()=>{if(qi.classList.contains("fold")){Po=!Po,qi.classList.toggle("open",Po);try{localStorage.setItem("gg3d.help",Po?"open":"closed")}catch{}}};function $i(i){let e=he("#note");e.textContent=i,e.classList.add("show"),clearTimeout($i.h),$i.h=setTimeout(()=>e.classList.remove("show"),1500)}{let i=he("#line"),e=()=>{i.innerHTML=ic("line")+"<span>Line</span>",i.classList.toggle("on",lineOn())};i.onclick=()=>{setLine(!lineOn()),e(),$i(lineOn()?"Offside line on":"Offside line off")},e()}{let i=he("#snd"),e=()=>{i.innerHTML=sndIc(),i.classList.toggle("on",soundOn())};i.onclick=()=>{setSound(!soundOn()),e(),soundOn()&&audioUnlock(),$i(soundOn()?"Sound on":"Sound off")},e(),["pointerdown","keydown"].forEach(t=>document.addEventListener(t,()=>{soundOn()&&audioUnlock()},{passive:!0}))}{let i=he("#gfx");i.innerHTML=ic("gfx"),i.onclick=()=>ir(!ir.on)}he("#x").onclick=Tn;Ts&&(he("#x").textContent="\u2715 Back to app",Mi.classList.remove("home"),Mi.classList.add("play"));document.addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey||/INPUT|TEXTAREA|SELECT/.test(i.target.tagName))return;let e=i.key.toLowerCase();if((e===" "||e==="enter")&&i.target.closest&&i.target.closest("#home button, #home [role=button], #demo button"))return;let t=n=>{let s=he(n);return s&&!s.disabled&&!s.hidden&&s.offsetParent!==null?(s.click(),!0):!1};e==="f"?t("#bFlag"):e===" "?(t("#bOn")||t("#start")||t("#bAgain"))&&i.preventDefault():e==="r"?t("#bRe")||t("#again"):e==="n"||e==="enter"?t("#bNext")||t("#start"):e==="l"?he("#line").click():e==="escape"&&ir(!1)});new ResizeObserver(()=>requestAnimationFrame(Sd)).observe(Gn);window.addEventListener("orientationchange",()=>setTimeout(Sd,450));Do();Sd();mg=requestAnimationFrame(Fg);{let i=qt.get("vs");if(i==="new"||i==="join")Tn(!0),Ra(i,i==="join"?Tc():"");else if(qt.get("watch")!=null&&!Ts)Tn(!0),Cg((qt.get("watch")||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4));else if(qt.get("duel")!=null&&!Ts){Tn(!0);let e=qt.get("duel").split(",").map(t=>t.trim()).filter(t=>t&&t!=="1");Ib([e[0]||"",e[1]||""])}else Ts||qt.get("auto")?Rr():Tn()}window.__dbg={gfx:jt,gfxLevel:Oo,applyGfx:Do,gfxOpen:ir,renderer:Rn,STAD:Pn,KITFX:bs,get pro(){return hi&&hi.pro},get fps(){return Es},get P(){return Q},get press(){return ci},E:xe,confetti:Ir,cam:$t,scene:Vn,ST:Ue,G:le,get lineY(){return Uo.visible?-Uo.position.x:null},get players(){return Ut},show:Ct,pr:li,lens:ko,setMode:i=>Ne=i,get mode(){return Ne},get t(){return nt},start:Rr,answer:vd,feedback:()=>sr(),vs:de,mt:id,passAt:()=>performance.timeOrigin+Io+Cn*1e3+de.offset,seek:i=>{Io=performance.now()-(i+Cn)*1e3},setT:i=>{Ne="freeze",nt=i},feedbackNow:()=>{Jn||(Jn=[{ok:!0,bod:!1,kind:"ok",rt:.5}].concat(Dt?[{ok:!0,bod:!1,kind:"ok",rt:.5}]:[])),sr()},finishAt:i=>{nt=i,kc(xd)},outline:()=>Ut&&Ut.outlineCheck(nt),arPos:i=>xe.arPos(Q,i),pkFree:Oa,camAt:i=>{Ne="freeze",nt=i,Cr(i)},audit:i=>(Fc(),Q=i,Ne="freeze",wd(),{W:tn,H:Kt}),play:i=>{le.plays=[i],le.idx=0,Ud()},closeup:(i,e=0,t=4,n=1.2,s=.9)=>{Ne="freeze";let r=i==="ball"?{group:Ha,role:i}:Ut.list.find(a=>a.role===i),o=r.group.position.clone();return i==="ball"&&(s=o.y,n=o.y+.22),$t.clearViewOffset(),$t.fov=35,$t.aspect=tn/Kt,$t.updateProjectionMatrix(),$t.position.set(o.x+Math.sin(e)*t,n,o.z+Math.cos(e)*t),$t.lookAt(o.x,s,o.z),r}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
