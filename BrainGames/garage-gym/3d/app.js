var Kg=Object.defineProperty;var Zg=(i,e)=>{for(var t in e)Kg(i,t,{get:e[t],enumerable:!0})};var Jg=0,Yd=1,jg=2;var fm=1,$u=2,vs=3,ns=0,yn=1,Dt=2,$s=0,yo=1,Ii=2,qd=3,Xl=4,e0=5,kr=100,t0=101,n0=102,i0=103,s0=104,r0=200,o0=201,a0=202,l0=203,Uh=204,Oh=205,c0=206,h0=207,u0=208,f0=209,d0=210,p0=211,m0=212,g0=213,A0=214,Hh=0,zh=1,Gh=2,wo=3,Vh=4,Wh=5,Qh=6,Xh=7,dm=0,v0=1,x0=2,Ks=0,y0=1,_0=2,M0=3,Ku=4,b0=5,w0=6,E0=7,$d="attached",S0="detached",pm=300,Eo=301,So=302,Ta=303,Yh=304,xc=306,Kn=1e3,ys=1001,Ca=1002,Wn=1003,Zu=1004;var vo=1005;var Gn=1006,ba=1007;var Pi=1008;var bs=1009,mm=1010,gm=1011,Ra=1012,Ju=1013,Ur=1014,di=1015,ka=1016,ju=1017,ef=1018,To=1020,Am=35902,vm=1021,xm=1022,Vn=1023,ym=1024,_m=1025,_o=1026,Co=1027,tf=1028,nf=1029,Mm=1030,sf=1031;var rf=1033,zl=33776,Gl=33777,Vl=33778,Wl=33779,qh=35840,$h=35841,Kh=35842,Zh=35843,Jh=36196,jh=37492,eu=37496,tu=37808,nu=37809,iu=37810,su=37811,ru=37812,ou=37813,au=37814,lu=37815,cu=37816,hu=37817,uu=37818,fu=37819,du=37820,pu=37821,Ql=36492,mu=36494,gu=36495,bm=36283,Au=36284,vu=36285,xu=36286;var Ro=2300,Po=2301,rh=2302,Kd=2400,Zd=2401,Jd=2402,T0=2500;var wm=0,yc=1,Fa=2,C0=3200,R0=3201;var Em=0,P0=1,En="",un="srgb",Tn="srgb-linear",_c="linear",Vt="srgb";var Jr=7680;var jd=519,I0=512,L0=513,D0=514,Sm=515,B0=516,N0=517,k0=518,F0=519,yu=35044;var ep="300 es",_s=2e3,Yl=2001,Zs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tp=1234567,wa=Math.PI/180,Io=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Nn(i,e,t){return Math.max(e,Math.min(t,i))}function of(i,e){return(i%e+e)%e}function U0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function O0(i,e,t){return i!==e?(t-i)/(e-i):0}function Ea(i,e,t){return(1-t)*i+t*e}function H0(i,e,t,n){return Ea(i,e,1-Math.exp(-t*n))}function z0(i,e=1){return e-Math.abs(of(i,e*2)-e)}function G0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function V0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function W0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Q0(i,e){return i+Math.random()*(e-i)}function X0(i){return i*(.5-Math.random())}function Y0(i){i!==void 0&&(tp=i);let e=tp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q0(i){return i*wa}function $0(i){return i*Io}function K0(i){return(i&i-1)===0&&i!==0}function Z0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function J0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function j0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tm={DEG2RAD:wa,RAD2DEG:Io,generateUUID:qi,clamp:Nn,euclideanModulo:of,mapLinear:U0,inverseLerp:O0,lerp:Ea,damp:H0,pingpong:z0,smoothstep:G0,smootherstep:V0,randInt:W0,randFloat:Q0,randFloatSpread:X0,seededRandom:Y0,degToRad:q0,radToDeg:$0,isPowerOfTwo:K0,ceilPowerOfTwo:Z0,floorPowerOfTwo:J0,setQuaternionFromProperEuler:j0,normalize:Ht,denormalize:Yi},Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],A=s[0],m=s[3],p=s[6],y=s[1],_=s[4],v=s[7],C=s[2],b=s[5],P=s[8];return r[0]=o*A+a*y+l*C,r[3]=o*m+a*_+l*b,r[6]=o*p+a*v+l*P,r[1]=c*A+h*y+u*C,r[4]=c*m+h*_+u*b,r[7]=c*p+h*v+u*P,r[2]=f*A+d*y+g*C,r[5]=f*m+d*_+g*b,r[8]=f*p+d*v+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=u*A,e[1]=(s*c-h*n)*A,e[2]=(a*n-s*o)*A,e[3]=f*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-a*t)*A,e[6]=d*A,e[7]=(n*l-c*t)*A,e[8]=(o*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oh.makeScale(e,t)),this}rotate(e){return this.premultiply(oh.makeRotation(-e)),this}translate(e,t){return this.premultiply(oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oh=new ut;function Cm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eA(){let i=Pa("canvas");return i.style.display="block",i}var np={};function _a(i){i in np||(np[i]=!0,console.warn(i))}function tA(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function nA(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function iA(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var wt={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Vt&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Vt&&(i.r=Mo(i.r),i.g=Mo(i.g),i.b=Mo(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===En?_c:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ip=[.64,.33,.3,.6,.15,.06],sp=[.2126,.7152,.0722],rp=[.3127,.329],op=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ap=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);wt.define({[Tn]:{primaries:ip,whitePoint:rp,transfer:_c,toXYZ:op,fromXYZ:ap,luminanceCoefficients:sp,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:ip,whitePoint:rp,transfer:Vt,toXYZ:op,fromXYZ:ap,luminanceCoefficients:sp,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});var jr,_u=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{jr===void 0&&(jr=Pa("canvas")),jr.width=e.width,jr.height=e.height;let n=jr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=jr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sA=0,ql=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sA++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ah(s[o].image)):r.push(ah(s[o]))}else r=ah(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ah(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_u.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rA=0,Sn=class i extends Zs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ys,s=ys,r=Gn,o=Pi,a=Vn,l=bs,c=i.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rA++}),this.uuid=qi(),this.name="",this.source=new ql(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=pm;Sn.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],A=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-A)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+A)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,C=(p+1)/2,b=(h+f)/4,P=(u+A)/4,D=(g+m)/4;return _>v&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=P/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=D/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-A)*(u-A)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-A)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mu=class extends Zs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ql(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ws=class extends Mu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$l=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bu=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],A=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=A;return}if(u!==A||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*A,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let C=Math.sqrt(_),b=Math.atan2(C,p*y);m=Math.sin(m*b)/C,a=Math.sin(a*b)/C}let v=a*y;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+A*v,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lh=new I,lp=new Je,Li=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),fl.subVectors(this.max,ha),eo.subVectors(e.a,ha),to.subVectors(e.b,ha),no.subVectors(e.c,ha),zs.subVectors(to,eo),Gs.subVectors(no,to),Rr.subVectors(eo,no);let t=[0,-zs.z,zs.y,0,-Gs.z,Gs.y,0,-Rr.z,Rr.y,zs.z,0,-zs.x,Gs.z,0,-Gs.x,Rr.z,0,-Rr.x,-zs.y,zs.x,0,-Gs.y,Gs.x,0,-Rr.y,Rr.x,0];return!ch(t,eo,to,no,fl)||(t=[1,0,0,0,1,0,0,0,1],!ch(t,eo,to,no,fl))?!1:(dl.crossVectors(zs,Gs),t=[dl.x,dl.y,dl.z],ch(t,eo,to,no,fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fs=[new I,new I,new I,new I,new I,new I,new I,new I],Wi=new I,ul=new Li,eo=new I,to=new I,no=new I,zs=new I,Gs=new I,Rr=new I,ha=new I,fl=new I,dl=new I,Pr=new I;function ch(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pr.fromArray(i,r);let a=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),l=e.dot(Pr),c=t.dot(Pr),h=n.dot(Pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var oA=new Li,ua=new I,hh=new I,pi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):oA.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ua,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(hh)),this.expandByPoint(ua.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ds=new I,uh=new I,pl=new I,Vs=new I,fh=new I,ml=new I,dh=new I,Lo=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uh.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),Vs.copy(this.origin).sub(uh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pl),a=Vs.dot(this.direction),l=-Vs.dot(pl),c=Vs.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let A=1/h;u*=A,f*=A,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uh).addScaledVector(pl,f),d}intersectSphere(e,t){ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,s,r){fh.subVectors(t,e),ml.subVectors(n,e),dh.crossVectors(fh,ml);let o=this.direction.dot(dh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vs.subVectors(this.origin,e);let l=a*this.direction.dot(ml.crossVectors(Vs,ml));if(l<0)return null;let c=a*this.direction.dot(fh.cross(Vs));if(c<0||l+c>o)return null;let h=-a*Vs.dot(dh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,A,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,A,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,A,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=A,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/io.setFromMatrixColumn(e,0).length(),r=1/io.setFromMatrixColumn(e,1).length(),o=1/io.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,A=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-A*c,t[9]=-a*l,t[2]=A-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,A=c*u;t[0]=f+A*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=A+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,A=c*u;t[0]=f-A*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=A-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,A=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+A,t[1]=l*u,t[5]=A*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,A=a*c;t[0]=l*h,t[4]=A-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-A*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,A=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+A,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=A*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aA,e,lA)}lookAt(e,t,n){let s=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Ws.crossVectors(n,ui),Ws.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Ws.crossVectors(n,ui)),Ws.normalize(),gl.crossVectors(ui,Ws),s[0]=Ws.x,s[4]=gl.x,s[8]=ui.x,s[1]=Ws.y,s[5]=gl.y,s[9]=ui.y,s[2]=Ws.z,s[6]=gl.z,s[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],A=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],C=n[15],b=s[0],P=s[4],D=s[8],M=s[12],x=s[1],T=s[5],B=s[9],N=s[13],k=s[2],O=s[6],F=s[10],q=s[14],z=s[3],U=s[7],te=s[11],ce=s[15];return r[0]=o*b+a*x+l*k+c*z,r[4]=o*P+a*T+l*O+c*U,r[8]=o*D+a*B+l*F+c*te,r[12]=o*M+a*N+l*q+c*ce,r[1]=h*b+u*x+f*k+d*z,r[5]=h*P+u*T+f*O+d*U,r[9]=h*D+u*B+f*F+d*te,r[13]=h*M+u*N+f*q+d*ce,r[2]=g*b+A*x+m*k+p*z,r[6]=g*P+A*T+m*O+p*U,r[10]=g*D+A*B+m*F+p*te,r[14]=g*M+A*N+m*q+p*ce,r[3]=y*b+_*x+v*k+C*z,r[7]=y*P+_*T+v*O+C*U,r[11]=y*D+_*B+v*F+C*te,r[15]=y*M+_*N+v*q+C*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],A=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+A*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],A=e[13],m=e[14],p=e[15],y=u*m*c-A*f*c+A*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*A*c-g*u*c+g*a*d-o*A*d-h*a*p+o*u*p,C=g*u*l-h*A*l-g*a*f+o*A*f+h*a*m-o*u*m,b=t*y+n*_+s*v+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/b;return e[0]=y*P,e[1]=(A*f*r-u*m*r-A*s*d+n*m*d+u*s*p-n*f*p)*P,e[2]=(a*m*r-A*l*r+A*s*c-n*m*c-a*s*p+n*l*p)*P,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*P,e[4]=_*P,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*P,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*P,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*P,e[8]=v*P,e[9]=(g*u*r-h*A*r-g*n*d+t*A*d+h*n*p-t*u*p)*P,e[10]=(o*A*r-g*a*r+g*n*c-t*A*c-o*n*p+t*a*p)*P,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*P,e[12]=C*P,e[13]=(h*A*s-g*u*s+g*n*f-t*A*f-h*n*m+t*u*m)*P,e[14]=(g*a*s-o*A*s-g*n*l+t*A*l+o*n*m-t*a*m)*P,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,A=o*h,m=o*u,p=a*u,y=l*c,_=l*h,v=l*u,C=n.x,b=n.y,P=n.z;return s[0]=(1-(A+p))*C,s[1]=(d+v)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+_)*P,s[9]=(m-y)*P,s[10]=(1-(f+A))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=io.set(s[0],s[1],s[2]).length(),o=io.set(s[4],s[5],s[6]).length(),a=io.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qi.copy(this);let c=1/r,h=1/o,u=1/a;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=h,Qi.elements[5]*=h,Qi.elements[6]*=h,Qi.elements[8]*=u,Qi.elements[9]*=u,Qi.elements[10]*=u,t.setFromRotationMatrix(Qi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=_s){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===_s)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Yl)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=_s){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,A;if(a===_s)g=(o+r)*u,A=-2*u;else if(a===Yl)g=r*u,A=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=A,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},io=new I,Qi=new it,aA=new I(0,0,0),lA=new I(1,1,1),Ws=new I,gl=new I,ui=new I,cp=new it,hp=new Je,Di=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hp.setFromEuler(this),this.setFromQuaternion(hp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Kl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cA=0,up=new I,so=new Je,ps=new it,Al=new I,fa=new I,hA=new I,uA=new Je,fp=new I(1,0,0),dp=new I(0,1,0),pp=new I(0,0,1),mp={type:"added"},fA={type:"removed"},ro={type:"childadded",child:null},ph={type:"childremoved",child:null},Kt=class i extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cA++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Di,n=new Je,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new ut}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(fp,e)}rotateY(e){return this.rotateOnAxis(dp,e)}rotateZ(e){return this.rotateOnAxis(pp,e)}translateOnAxis(e,t){return up.copy(e).applyQuaternion(this.quaternion),this.position.add(up.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fp,e)}translateY(e){return this.translateOnAxis(dp,e)}translateZ(e){return this.translateOnAxis(pp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Al.copy(e):Al.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(fa,Al,this.up):ps.lookAt(Al,fa,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),so.setFromRotationMatrix(ps),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mp),ro.child=e,this.dispatchEvent(ro),ro.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fA),ph.child=e,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mp),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,hA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,uA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new I(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new I,ms=new I,mh=new I,gs=new I,oo=new I,ao=new I,gp=new I,gh=new I,Ah=new I,vh=new I,xh=new St,yh=new St,_h=new St,Ys=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xi.subVectors(e,t),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xi.subVectors(s,t),ms.subVectors(n,t),mh.subVectors(e,t);let o=Xi.dot(Xi),a=Xi.dot(ms),l=Xi.dot(mh),c=ms.dot(ms),h=ms.dot(mh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(o,gs.y),l.addScaledVector(a,gs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return xh.setScalar(0),yh.setScalar(0),_h.setScalar(0),xh.fromBufferAttribute(e,t),yh.fromBufferAttribute(e,n),_h.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xh,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(_h,r.z),o}static isFrontFacing(e,t,n,s){return Xi.subVectors(n,t),ms.subVectors(e,t),Xi.cross(ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Xi.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;oo.subVectors(s,n),ao.subVectors(r,n),gh.subVectors(e,n);let l=oo.dot(gh),c=ao.dot(gh);if(l<=0&&c<=0)return t.copy(n);Ah.subVectors(e,s);let h=oo.dot(Ah),u=ao.dot(Ah);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(oo,o);vh.subVectors(e,r);let d=oo.dot(vh),g=ao.dot(vh);if(g>=0&&d<=g)return t.copy(r);let A=d*c-l*g;if(A<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ao,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return gp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(gp,a);let p=1/(m+A+f);return o=A*p,a=f*p,t.copy(n).addScaledVector(oo,o).addScaledVector(ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},vl={h:0,s:0,l:0};function Mh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=of(e,1),t=Nn(t,0,1),n=Nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Mh(o,r,e+1/3),this.g=Mh(o,r,e),this.b=Mh(o,r,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=Rm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return wt.fromWorkingColorSpace(zn.copy(this),e),Math.round(Nn(zn.r*255,0,255))*65536+Math.round(Nn(zn.g*255,0,255))*256+Math.round(Nn(zn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=un){wt.fromWorkingColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qs),this.setHSL(Qs.h+e,Qs.s+t,Qs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qs),e.getHSL(vl);let n=Ea(Qs.h,vl.h,t),s=Ea(Qs.s,vl.s,t),r=Ea(Qs.l,vl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new me;me.NAMES=Rm;var dA=0,ii=class extends Zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dA++}),this.uuid=qi(),this.name="",this.blending=yo,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uh,this.blendDst=Oh,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yo&&(n.blending=this.blending),this.side!==ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uh&&(n.blendSrc=this.blendSrc),this.blendDst!==Oh&&(n.blendDst=this.blendDst),this.blendEquation!==kr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zt=class extends ii{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=dm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gn=new I,xl=new Ze,$t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yu&&(e.usage=this.usage),e}};var Zl=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Jl=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},pA=0,Ri=new it,bh=new Kt,lo=new I,fi=new Li,da=new Li,wn=new I,Wt=class i extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pA++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cm(e)?Jl:Zl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return bh.lookAt(e),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];da.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(fi.min,da.min),fi.expandByPoint(wn),wn.addVectors(fi.max,da.max),fi.expandByPoint(wn)):(fi.expandByPoint(da.min),fi.expandByPoint(da.max))}fi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(lo.fromBufferAttribute(e,c),wn.add(lo)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new I,l[D]=new I;let c=new I,h=new I,u=new I,f=new Ze,d=new Ze,g=new Ze,A=new I,m=new I;function p(D,M,x){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(A.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[D].add(A),a[M].add(A),a[x].add(A),l[D].add(m),l[M].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,M=y.length;D<M;++D){let x=y[D],T=x.start,B=x.count;for(let N=T,k=T+B;N<k;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new I,v=new I,C=new I,b=new I;function P(D){C.fromBufferAttribute(s,D),b.copy(C);let M=a[D];_.copy(M),_.sub(C.multiplyScalar(C.dot(M))).normalize(),v.crossVectors(b,M);let T=v.dot(l[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,T)}for(let D=0,M=y.length;D<M;++D){let x=y[D],T=x.start,B=x.count;for(let N=T,k=T+B;N<k;N+=3)P(e.getX(N+0)),P(e.getX(N+1)),P(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),A=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let A=0,m=l.length;A<m;A++){a.isInterleavedBufferAttribute?d=l[A]*a.data.stride+a.offset:d=l[A]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new $t(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ap=new it,Ir=new Lo,yl=new pi,vp=new I,_l=new I,Ml=new I,bl=new I,wh=new I,wl=new I,xp=new I,El=new I,Oe=class extends Kt{constructor(e=new Wt,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){wl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(wh.fromBufferAttribute(u,e),o?wl.addScaledVector(wh,h):wl.addScaledVector(wh.sub(t),h))}t.add(wl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),Ir.copy(e.ray).recast(e.near),!(yl.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(yl,vp)===null||Ir.origin.distanceToSquared(vp)>(e.far-e.near)**2))&&(Ap.copy(r).invert(),Ir.copy(e.ray).applyMatrix4(Ap),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,C=_;v<C;v+=3){let b=a.getX(v),P=a.getX(v+1),D=a.getX(v+2);s=Sl(this,p,e,n,c,h,u,b,P,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let m=g,p=A;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Sl(this,o,e,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,C=_;v<C;v+=3){let b=v,P=v+1,D=v+2;s=Sl(this,p,e,n,c,h,u,b,P,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let m=g,p=A;m<p;m+=3){let y=m,_=m+1,v=m+2;s=Sl(this,o,e,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function mA(i,e,t,n,s,r,o,a){let l;if(e.side===yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ns,a),l===null)return null;El.copy(a),El.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(El);return c<t.near||c>t.far?null:{distance:c,point:El.clone(),object:i}}function Sl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,_l),i.getVertexPosition(l,Ml),i.getVertexPosition(c,bl);let h=mA(i,e,t,n,_l,Ml,bl,xp);if(h){let u=new I;Ys.getBarycoord(xp,_l,Ml,bl,u),s&&(h.uv=Ys.getInterpolatedAttribute(s,a,l,c,u,new Ze)),r&&(h.uv1=Ys.getInterpolatedAttribute(r,a,l,c,u,new Ze)),o&&(h.normal=Ys.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};Ys.getNormal(_l,Ml,bl,f.normal),h.face=f,h.barycoord=u}return h}var mi=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function g(A,m,p,y,_,v,C,b,P,D,M){let x=v/P,T=C/D,B=v/2,N=C/2,k=b/2,O=P+1,F=D+1,q=0,z=0,U=new I;for(let te=0;te<F;te++){let ce=te*T-N;for(let ye=0;ye<O;ye++){let Xe=ye*x-B;U[A]=Xe*y,U[m]=ce*_,U[p]=k,c.push(U.x,U.y,U.z),U[A]=0,U[m]=0,U[p]=b>0?1:-1,h.push(U.x,U.y,U.z),u.push(ye/P),u.push(1-te/D),q+=1}}for(let te=0;te<D;te++)for(let ce=0;ce<P;ce++){let ye=f+ce+O*te,Xe=f+ce+O*(te+1),ee=f+(ce+1)+O*(te+1),j=f+(ce+1)+O*te;l.push(ye,Xe,j),l.push(Xe,ee,j),z+=6}a.addGroup(d,z,M),d+=z,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Do(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function $n(i){let e={};for(let t=0;t<i.length;t++){let n=Do(i[t]);for(let s in n)e[s]=n[s]}return e}function gA(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var AA={clone:Do,merge:$n},vA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends ii{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vA,this.fragmentShader=xA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Do(e.uniforms),this.uniformsGroups=gA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jl=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=_s}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xs=new I,yp=new Ze,_p=new Ze,xn=class extends jl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,yp,_p),t.subVectors(_p,yp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},co=-90,ho=1,wu=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(co,ho,e,t);s.layers=this.layers,this.add(s);let r=new xn(co,ho,e,t);r.layers=this.layers,this.add(r);let o=new xn(co,ho,e,t);o.layers=this.layers,this.add(o);let a=new xn(co,ho,e,t);a.layers=this.layers,this.add(a);let l=new xn(co,ho,e,t);l.layers=this.layers,this.add(l);let c=new xn(co,ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===_s)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ec=class extends Sn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Eo,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eu=class extends ws{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ec(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Do(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:$s});r.uniforms.tEquirect.value=t;let o=new Oe(s,r),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Gn),new wu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Eh=new I,yA=new I,_A=new ut,xs=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Eh.subVectors(n,t).cross(yA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Eh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_A.getNormalMatrix(e),s=this.coplanarPoint(Eh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lr=new pi,Tl=new I,Ia=class{constructor(e=new xs,t=new xs,n=new xs,s=new xs,r=new xs,o=new xs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_s){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],A=s[10],m=s[11],p=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+y).normalize(),n[3].setComponents(l-o,f-h,m-g,v-y).normalize(),n[4].setComponents(l-a,f-u,m-A,v-_).normalize(),t===_s)n[5].setComponents(l+a,f+u,m+A,v+_).normalize();else if(t===Yl)n[5].setComponents(a,u,A,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Tl.x=s.normal.x>0?e.max.x:e.min.x,Tl.y=s.normal.y>0?e.max.y:e.min.y,Tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Im(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function MA(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],A=u[d];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++f,u[f]=A)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let A=u[d];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var rn=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],A=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-y,0),A.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),C=y+1+c*(p+1),b=y+1+c*p;d.push(_,v,b),d.push(v,C,b)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(A,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},bA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wA=`#ifdef USE_ALPHAHASH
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
#endif`,EA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,SA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,CA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RA=`#ifdef USE_AOMAP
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
#endif`,PA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IA=`#ifdef USE_BATCHING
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
#endif`,LA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,DA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,BA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,NA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kA=`#ifdef USE_IRIDESCENCE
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
#endif`,FA=`#ifdef USE_BUMPMAP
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
#endif`,UA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,GA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,VA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,WA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QA=`#if defined( USE_COLOR_ALPHA )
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
#endif`,XA=`#define PI 3.141592653589793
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
} // validated`,YA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qA=`vec3 transformedNormal = objectNormal;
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
#endif`,$A=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,KA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ZA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jA="gl_FragColor = linearToOutputTexel( gl_FragColor );",ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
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
#endif`,nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hv=`#ifdef USE_GRADIENTMAP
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
}`,uv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pv=`uniform bool receiveShadow;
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
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yv=`PhysicalMaterial material;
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
#endif`,_v=`struct PhysicalMaterial {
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
}`,Mv=`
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
#endif`,bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,wv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ev=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lv=`#if defined( USE_POINTS_UV )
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
#endif`,Dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qv=`#ifdef USE_NORMALMAP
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
#endif`,Xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ax=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`#include <common>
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
}`,Rx=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ux=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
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
}`,Hx=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,Qx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,$x=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,jx=`uniform vec3 color;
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
}`,ey=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:bA,alphahash_pars_fragment:wA,alphamap_fragment:EA,alphamap_pars_fragment:SA,alphatest_fragment:TA,alphatest_pars_fragment:CA,aomap_fragment:RA,aomap_pars_fragment:PA,batching_pars_vertex:IA,batching_vertex:LA,begin_vertex:DA,beginnormal_vertex:BA,bsdfs:NA,iridescence_fragment:kA,bumpmap_pars_fragment:FA,clipping_planes_fragment:UA,clipping_planes_pars_fragment:OA,clipping_planes_pars_vertex:HA,clipping_planes_vertex:zA,color_fragment:GA,color_pars_fragment:VA,color_pars_vertex:WA,color_vertex:QA,common:XA,cube_uv_reflection_fragment:YA,defaultnormal_vertex:qA,displacementmap_pars_vertex:$A,displacementmap_vertex:KA,emissivemap_fragment:ZA,emissivemap_pars_fragment:JA,colorspace_fragment:jA,colorspace_pars_fragment:ev,envmap_fragment:tv,envmap_common_pars_fragment:nv,envmap_pars_fragment:iv,envmap_pars_vertex:sv,envmap_physical_pars_fragment:mv,envmap_vertex:rv,fog_vertex:ov,fog_pars_vertex:av,fog_fragment:lv,fog_pars_fragment:cv,gradientmap_pars_fragment:hv,lightmap_pars_fragment:uv,lights_lambert_fragment:fv,lights_lambert_pars_fragment:dv,lights_pars_begin:pv,lights_toon_fragment:gv,lights_toon_pars_fragment:Av,lights_phong_fragment:vv,lights_phong_pars_fragment:xv,lights_physical_fragment:yv,lights_physical_pars_fragment:_v,lights_fragment_begin:Mv,lights_fragment_maps:bv,lights_fragment_end:wv,logdepthbuf_fragment:Ev,logdepthbuf_pars_fragment:Sv,logdepthbuf_pars_vertex:Tv,logdepthbuf_vertex:Cv,map_fragment:Rv,map_pars_fragment:Pv,map_particle_fragment:Iv,map_particle_pars_fragment:Lv,metalnessmap_fragment:Dv,metalnessmap_pars_fragment:Bv,morphinstance_vertex:Nv,morphcolor_vertex:kv,morphnormal_vertex:Fv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Ov,normal_fragment_begin:Hv,normal_fragment_maps:zv,normal_pars_fragment:Gv,normal_pars_vertex:Vv,normal_vertex:Wv,normalmap_pars_fragment:Qv,clearcoat_normal_fragment_begin:Xv,clearcoat_normal_fragment_maps:Yv,clearcoat_pars_fragment:qv,iridescence_pars_fragment:$v,opaque_fragment:Kv,packing:Zv,premultiplied_alpha_fragment:Jv,project_vertex:jv,dithering_fragment:ex,dithering_pars_fragment:tx,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ox,shadowmask_pars_fragment:ax,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:fx,specularmap_pars_fragment:dx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:Ax,uv_pars_fragment:vx,uv_pars_vertex:xx,uv_vertex:yx,worldpos_vertex:_x,background_vert:Mx,background_frag:bx,backgroundCube_vert:wx,backgroundCube_frag:Ex,cube_vert:Sx,cube_frag:Tx,depth_vert:Cx,depth_frag:Rx,distanceRGBA_vert:Px,distanceRGBA_frag:Ix,equirect_vert:Lx,equirect_frag:Dx,linedashed_vert:Bx,linedashed_frag:Nx,meshbasic_vert:kx,meshbasic_frag:Fx,meshlambert_vert:Ux,meshlambert_frag:Ox,meshmatcap_vert:Hx,meshmatcap_frag:zx,meshnormal_vert:Gx,meshnormal_frag:Vx,meshphong_vert:Wx,meshphong_frag:Qx,meshphysical_vert:Xx,meshphysical_frag:Yx,meshtoon_vert:qx,meshtoon_frag:$x,points_vert:Kx,points_frag:Zx,shadow_vert:Jx,shadow_frag:jx,sprite_vert:ey,sprite_frag:ty},Ce={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ts={basic:{uniforms:$n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:$n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new me(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:$n([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:$n([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:$n([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new me(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:$n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:$n([Ce.points,Ce.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:$n([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:$n([Ce.common,Ce.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:$n([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:$n([Ce.sprite,Ce.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:$n([Ce.common,Ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:$n([Ce.lights,Ce.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ts.physical={uniforms:$n([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Cl={r:0,b:0,g:0},Dr=new Di,ny=new it;function iy(i,e,t,n,s,r,o){let a=new me(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function A(y){let _=!1,v=g(y);v===null?p(a,l):v&&v.isColor&&(p(v,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===xc)?(h===void 0&&(h=new Oe(new mi(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Do(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,b,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Dr.copy(_.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(Dr)),h.material.toneMapped=wt.getTransfer(v.colorSpace)!==Vt,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Oe(new rn(2,2),new si({name:"BackgroundMaterial",uniforms:Do(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=wt.getTransfer(v.colorSpace)!==Vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Cl,Pm(i)),n.buffers.color.setClear(Cl.r,Cl.g,Cl.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:A,addToRenderList:m}}function sy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,T,B,N,k){let O=!1,F=u(N,B,T);r!==F&&(r=F,c(r.object)),O=d(x,N,B,k),O&&g(x,N,B,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(x,T,B,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,T,B){let N=B.wireframe===!0,k=n[x.id];k===void 0&&(k={},n[x.id]=k);let O=k[T.id];O===void 0&&(O={},k[T.id]=O);let F=O[N];return F===void 0&&(F=f(l()),O[N]=F),F}function f(x){let T=[],B=[],N=[];for(let k=0;k<t;k++)T[k]=0,B[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:B,attributeDivisors:N,object:x,attributes:{},index:null}}function d(x,T,B,N){let k=r.attributes,O=T.attributes,F=0,q=B.getAttributes();for(let z in q)if(q[z].location>=0){let te=k[z],ce=O[z];if(ce===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(ce=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(ce=x.instanceColor)),te===void 0||te.attribute!==ce||ce&&te.data!==ce.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(x,T,B,N){let k={},O=T.attributes,F=0,q=B.getAttributes();for(let z in q)if(q[z].location>=0){let te=O[z];te===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(te=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(te=x.instanceColor));let ce={};ce.attribute=te,te&&te.data&&(ce.data=te.data),k[z]=ce,F++}r.attributes=k,r.attributesNum=F,r.index=N}function A(){let x=r.newAttributes;for(let T=0,B=x.length;T<B;T++)x[T]=0}function m(x){p(x,0)}function p(x,T){let B=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;B[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),k[x]!==T&&(i.vertexAttribDivisor(x,T),k[x]=T)}function y(){let x=r.newAttributes,T=r.enabledAttributes;for(let B=0,N=T.length;B<N;B++)T[B]!==x[B]&&(i.disableVertexAttribArray(B),T[B]=0)}function _(x,T,B,N,k,O,F){F===!0?i.vertexAttribIPointer(x,T,B,k,O):i.vertexAttribPointer(x,T,B,N,k,O)}function v(x,T,B,N){A();let k=N.attributes,O=B.getAttributes(),F=T.defaultAttributeValues;for(let q in O){let z=O[q];if(z.location>=0){let U=k[q];if(U===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(U=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(U=x.instanceColor)),U!==void 0){let te=U.normalized,ce=U.itemSize,ye=e.get(U);if(ye===void 0)continue;let Xe=ye.buffer,ee=ye.type,j=ye.bytesPerElement,xe=ee===i.INT||ee===i.UNSIGNED_INT||U.gpuType===Ju;if(U.isInterleavedBufferAttribute){let re=U.data,_e=re.stride,Ie=U.offset;if(re.isInstancedInterleavedBuffer){for(let qe=0;qe<z.locationSize;qe++)p(z.location+qe,re.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let qe=0;qe<z.locationSize;qe++)m(z.location+qe);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let qe=0;qe<z.locationSize;qe++)_(z.location+qe,ce/z.locationSize,ee,te,_e*j,(Ie+ce/z.locationSize*qe)*j,xe)}else{if(U.isInstancedBufferAttribute){for(let re=0;re<z.locationSize;re++)p(z.location+re,U.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let re=0;re<z.locationSize;re++)m(z.location+re);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let re=0;re<z.locationSize;re++)_(z.location+re,ce/z.locationSize,ee,te,ce*j,ce/z.locationSize*re*j,xe)}}else if(F!==void 0){let te=F[q];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(z.location,te);break;case 3:i.vertexAttrib3fv(z.location,te);break;case 4:i.vertexAttrib4fv(z.location,te);break;default:i.vertexAttrib1fv(z.location,te)}}}}y()}function C(){D();for(let x in n){let T=n[x];for(let B in T){let N=T[B];for(let k in N)h(N[k].object),delete N[k];delete T[B]}delete n[x]}}function b(x){if(n[x.id]===void 0)return;let T=n[x.id];for(let B in T){let N=T[B];for(let k in N)h(N[k].object),delete N[k];delete T[B]}delete n[x.id]}function P(x){for(let T in n){let B=n[T];if(B[x.id]===void 0)continue;let N=B[x.id];for(let k in N)h(N[k].object),delete N[k];delete B[x.id]}}function D(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:P,initAttributes:A,enableAttribute:m,disableUnusedAttributes:y}}function ry(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let A=0;A<u;A++)g+=h[A]*f[A];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function oy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Vn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let D=P===ka&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==bs&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==di&&!D)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:b}}function ay(i){let e=this,t=null,n=0,s=!1,r=!1,o=new xs,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,A=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=h(g,f,_,d);for(let C=0;C!==_;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let A=u!==null?u.length:0,m=null;if(A!==0){if(m=l.value,g!==!0||m===null){let p=d+A*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==A;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}function ly(i){let e=new WeakMap;function t(o,a){return a===Ta?o.mapping=Eo:a===Yh&&(o.mapping=So),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ta||a===Yh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Eu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Bo=class extends jl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xo=4,Mp=[.125,.215,.35,.446,.526,.582],Fr=20,Sh=new Bo,bp=new me,Th=null,Ch=0,Rh=0,Ph=!1,Nr=(1+Math.sqrt(5))/2,uo=1/Nr,wp=[new I(-Nr,uo,0),new I(Nr,uo,0),new I(-uo,0,Nr),new I(uo,0,Nr),new I(0,Nr,-uo),new I(0,Nr,uo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],No=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Th=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Th,Ch,Rh),this._renderer.xr.enabled=Ph,e.scissorTest=!1,Rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Eo||e.mapping===So?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Th=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:ka,format:Vn,colorSpace:Tn,depthBuffer:!1},s=Ep(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ep(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cy(r)),this._blurMaterial=hy(r,e,t)}return s}_compileMaterial(e){let t=new Oe(this._lodPlanes[0],e);this._renderer.compile(t,Sh)}_sceneToCubeUV(e,t,n,s){let a=new xn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(bp),h.toneMapping=Ks,h.autoClear=!1;let d=new Zt({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Oe(new mi,d),A=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,A=!0):(d.color.copy(bp),A=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Rl(s,y*_,p>2?_:0,_,_),h.setRenderTarget(s),A&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Eo||e.mapping===So;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Rl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Sh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wp[(s-r-1)%wp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Oe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fr-1),A=r/g,m=isFinite(r)?1+Math.floor(h*A):Fr;m>Fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fr}`);let p=[],y=0;for(let P=0;P<Fr;++P){let D=P/A,M=Math.exp(-D*D/2);p.push(M),P===0?y+=M:P<m&&(y+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],C=3*v*(s>_-xo?s-_+xo:0),b=4*(this._cubeSize-v);Rl(t,C,b,3*v,2*v),l.setRenderTarget(t),l.render(u,Sh)}};function cy(i){let e=[],t=[],n=[],s=i,r=i-xo+1+Mp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-xo?l=Mp[o-i+xo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,A=3,m=2,p=1,y=new Float32Array(A*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){let P=b%3*2/3-1,D=b>2?0:-1,M=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];y.set(M,A*g*b),_.set(f,m*g*b);let x=[b,b,b,b,b,b];v.set(x,p*g*b)}let C=new Wt;C.setAttribute("position",new $t(y,A)),C.setAttribute("uv",new $t(_,m)),C.setAttribute("faceIndex",new $t(v,p)),e.push(C),s>xo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ep(i,e,t){let n=new ws(i,e,t);return n.texture.mapping=xc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hy(i,e,t){let n=new Float32Array(Fr),s=new I(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:af(),fragmentShader:`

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
		`,blending:$s,depthTest:!1,depthWrite:!1})}function Sp(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:af(),fragmentShader:`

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
		`,blending:$s,depthTest:!1,depthWrite:!1})}function Tp(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$s,depthTest:!1,depthWrite:!1})}function af(){return`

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
	`}function uy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ta||l===Yh,h=l===Eo||l===So;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new No(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new No(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_a("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dy(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let A=f.morphAttributes[g];for(let m=0,p=A.length;m<p;m++)e.remove(A[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let A=d[g];for(let m=0,p=A.length;m<p;m++)e.update(A[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,A=0;if(d!==null){let y=d.array;A=d.version;for(let _=0,v=y.length;_<v;_+=3){let C=y[_+0],b=y[_+1],P=y[_+2];f.push(C,b,b,P,P,C)}}else if(g!==void 0){let y=g.array;A=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let C=_+0,b=_+1,P=_+2;f.push(C,b,b,P,P,C)}}else return;let m=new(Cm(f)?Jl:Zl)(f,1);m.version=A;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function py(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,A){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],A[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,A,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*A[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function my(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gy(i,e,t){let n=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),A===!0&&(_=3);let v=a.attributes.position.count*_,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*C*4*u),P=new $l(b,v,C,u);P.type=di,P.needsUpdate=!0;let D=_*4;for(let x=0;x<u;x++){let T=m[x],B=p[x],N=y[x],k=v*C*4*x;for(let O=0;O<T.count;O++){let F=O*D;d===!0&&(s.fromBufferAttribute(T,O),b[k+F+0]=s.x,b[k+F+1]=s.y,b[k+F+2]=s.z,b[k+F+3]=0),g===!0&&(s.fromBufferAttribute(B,O),b[k+F+4]=s.x,b[k+F+5]=s.y,b[k+F+6]=s.z,b[k+F+7]=0),A===!0&&(s.fromBufferAttribute(N,O),b[k+F+8]=s.x,b[k+F+9]=s.y,b[k+F+10]=s.z,b[k+F+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new Ze(v,C)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let A=0;A<c.length;A++)d+=c[A];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ay(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var tc=class extends Sn{constructor(e,t,n,s,r,o,a,l,c,h=_o){if(h!==_o&&h!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_o&&(n=Ur),n===void 0&&h===Co&&(n=To),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wn,this.minFilter=l!==void 0?l:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Lm=new Sn,Cp=new tc(1,1),Dm=new $l,Bm=new bu,Nm=new ec,Rp=[],Pp=[],Ip=new Float32Array(16),Lp=new Float32Array(9),Dp=new Float32Array(4);function Ho(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rp[s];if(r===void 0&&(r=new Float32Array(s),Rp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mc(i,e){let t=Pp[e];t===void 0&&(t=new Int32Array(e),Pp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function My(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;Dp.set(n),i.uniformMatrix2fv(this.addr,!1,Dp),Mn(t,n)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;Lp.set(n),i.uniformMatrix3fv(this.addr,!1,Lp),Mn(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(_n(t,n))return;Ip.set(n),i.uniformMatrix4fv(this.addr,!1,Ip),Mn(t,n)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function Ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cp.compareFunction=Sm,r=Cp):r=Lm,t.setTexture2D(e||r,s)}function By(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bm,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Nm,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dm,s)}function Fy(i){switch(i){case 5126:return vy;case 35664:return xy;case 35665:return yy;case 35666:return _y;case 35674:return My;case 35675:return by;case 35676:return wy;case 5124:case 35670:return Ey;case 35667:case 35671:return Sy;case 35668:case 35672:return Ty;case 35669:case 35673:return Cy;case 5125:return Ry;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return By;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return ky}}function Uy(i,e){i.uniform1fv(this.addr,e)}function Oy(i,e){let t=Ho(e,this.size,2);i.uniform2fv(this.addr,t)}function Hy(i,e){let t=Ho(e,this.size,3);i.uniform3fv(this.addr,t)}function zy(i,e){let t=Ho(e,this.size,4);i.uniform4fv(this.addr,t)}function Gy(i,e){let t=Ho(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vy(i,e){let t=Ho(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wy(i,e){let t=Ho(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qy(i,e){i.uniform1iv(this.addr,e)}function Xy(i,e){i.uniform2iv(this.addr,e)}function Yy(i,e){i.uniform3iv(this.addr,e)}function qy(i,e){i.uniform4iv(this.addr,e)}function $y(i,e){i.uniform1uiv(this.addr,e)}function Ky(i,e){i.uniform2uiv(this.addr,e)}function Zy(i,e){i.uniform3uiv(this.addr,e)}function Jy(i,e){i.uniform4uiv(this.addr,e)}function jy(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Lm,r[o])}function e_(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bm,r[o])}function t_(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Nm,r[o])}function n_(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Dm,r[o])}function i_(i){switch(i){case 5126:return Uy;case 35664:return Oy;case 35665:return Hy;case 35666:return zy;case 35674:return Gy;case 35675:return Vy;case 35676:return Wy;case 5124:case 35670:return Qy;case 35667:case 35671:return Xy;case 35668:case 35672:return Yy;case 35669:case 35673:return qy;case 5125:return $y;case 36294:return Ky;case 36295:return Zy;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}var Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fy(t.type)}},Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i_(t.type)}},Cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function Bp(i,e){i.seq.push(e),i.map[e.id]=e}function s_(i,e,t){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bp(t,c===void 0?new Su(a,i,e):new Tu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Cu(a),Bp(t,u)),t=u}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);s_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Np(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var r_=37297,o_=0;function a_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kp=new ut;function l_(i){wt._getMatrix(kp,wt.workingColorSpace,i);let e=`mat3( ${kp.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case _c:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+a_(i.getShaderSource(e),o)}else return s}function c_(i,e){let t=l_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function h_(i,e){let t;switch(e){case y0:t="Linear";break;case _0:t="Reinhard";break;case M0:t="Cineon";break;case Ku:t="ACESFilmic";break;case w0:t="AgX";break;case E0:t="Neutral";break;case b0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pl=new I;function u_(){wt.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function d_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function p_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ma(i){return i!==""}function Up(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Op(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(i){return i.replace(m_,A_)}var g_=new Map;function A_(i,e){let t=pt[e];if(t===void 0){let n=g_.get(e);if(n!==void 0)t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ru(t)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(i){return i.replace(v_,x_)}function x_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function y_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$u?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vs&&(e="SHADOWMAP_TYPE_VSM"),e}function __(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Eo:case So:e="ENVMAP_TYPE_CUBE";break;case xc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function M_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case So:e="ENVMAP_MODE_REFRACTION";break}return e}function b_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dm:e="ENVMAP_BLENDING_MULTIPLY";break;case v0:e="ENVMAP_BLENDING_MIX";break;case x0:e="ENVMAP_BLENDING_ADD";break}return e}function w_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function E_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=y_(t),c=__(t),h=M_(t),u=b_(t),f=w_(t),d=f_(t),g=d_(r),A=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ma).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ma).join(`
`),p.length>0&&(p+=`
`)):(m=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),p=[zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ks?"#define TONE_MAPPING":"",t.toneMapping!==Ks?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ks?h_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,c_("linearToOutputTexel",t.outputColorSpace),u_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),o=Ru(o),o=Up(o,t),o=Op(o,t),a=Ru(a),a=Up(a,t),a=Op(a,t),o=Hp(o),a=Hp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ep?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ep?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+a,C=Np(s,s.VERTEX_SHADER,_),b=Np(s,s.FRAGMENT_SHADER,v);s.attachShader(A,C),s.attachShader(A,b),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function P(T){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(A).trim(),N=s.getShaderInfoLog(C).trim(),k=s.getShaderInfoLog(b).trim(),O=!0,F=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,C,b);else{let q=Fp(s,C,"vertex"),z=Fp(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+q+`
`+z)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||k==="")&&(F=!1);F&&(T.diagnostics={runnable:O,programLog:B,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(C),s.deleteShader(b),D=new bo(s,A),M=p_(s,A)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(A,r_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o_++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=C,this.fragmentShader=b,this}var S_=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Iu(e),t.set(e,n)),n}},Iu=class{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}};function T_(i,e,t,n,s,r,o){let a=new Kl,l=new Pu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,x,T,B,N){let k=B.fog,O=N.geometry,F=M.isMeshStandardMaterial?B.environment:null,q=(M.isMeshStandardMaterial?t:e).get(M.envMap||F),z=q&&q.mapping===xc?q.image.height:null,U=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ce=te!==void 0?te.length:0,ye=0;O.morphAttributes.position!==void 0&&(ye=1),O.morphAttributes.normal!==void 0&&(ye=2),O.morphAttributes.color!==void 0&&(ye=3);let Xe,ee,j,xe;if(U){let Pt=ts[U];Xe=Pt.vertexShader,ee=Pt.fragmentShader}else Xe=M.vertexShader,ee=M.fragmentShader,l.update(M),j=l.getVertexShaderID(M),xe=l.getFragmentShaderID(M);let re=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,qe=N.isBatchedMesh===!0,ht=!!M.map,et=!!M.matcap,Xt=!!q,V=!!M.aoMap,In=!!M.lightMap,se=!!M.bumpMap,ve=!!M.normalMap,Re=!!M.displacementMap,nt=!!M.emissiveMap,Qe=!!M.metalnessMap,L=!!M.roughnessMap,w=M.anisotropy>0,$=M.clearcoat>0,oe=M.dispersion>0,ue=M.iridescence>0,ie=M.sheen>0,Ve=M.transmission>0,Te=w&&!!M.anisotropyMap,Le=$&&!!M.clearcoatMap,Mt=$&&!!M.clearcoatNormalMap,Ae=$&&!!M.clearcoatRoughnessMap,ke=ue&&!!M.iridescenceMap,je=ue&&!!M.iridescenceThicknessMap,st=ie&&!!M.sheenColorMap,De=ie&&!!M.sheenRoughnessMap,At=!!M.specularMap,rt=!!M.specularColorMap,kt=!!M.specularIntensityMap,H=Ve&&!!M.transmissionMap,we=Ve&&!!M.thicknessMap,ne=!!M.gradientMap,ae=!!M.alphaMap,Ee=M.alphaTest>0,be=!!M.alphaHash,ot=!!M.extensions,an=Ks;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(an=i.toneMapping);let vn={shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:Xe,fragmentShader:ee,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:qe,batchingColor:qe&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Tn,alphaToCoverage:!!M.alphaToCoverage,map:ht,matcap:et,envMap:Xt,envMapMode:Xt&&q.mapping,envMapCubeUVHeight:z,aoMap:V,lightMap:In,bumpMap:se,normalMap:ve,displacementMap:f&&Re,emissiveMap:nt,normalMapObjectSpace:ve&&M.normalMapType===P0,normalMapTangentSpace:ve&&M.normalMapType===Em,metalnessMap:Qe,roughnessMap:L,anisotropy:w,anisotropyMap:Te,clearcoat:$,clearcoatMap:Le,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Ae,dispersion:oe,iridescence:ue,iridescenceMap:ke,iridescenceThicknessMap:je,sheen:ie,sheenColorMap:st,sheenRoughnessMap:De,specularMap:At,specularColorMap:rt,specularIntensityMap:kt,transmission:Ve,transmissionMap:H,thicknessMap:we,gradientMap:ne,opaque:M.transparent===!1&&M.blending===yo&&M.alphaToCoverage===!1,alphaMap:ae,alphaTest:Ee,alphaHash:be,combine:M.combine,mapUv:ht&&A(M.map.channel),aoMapUv:V&&A(M.aoMap.channel),lightMapUv:In&&A(M.lightMap.channel),bumpMapUv:se&&A(M.bumpMap.channel),normalMapUv:ve&&A(M.normalMap.channel),displacementMapUv:Re&&A(M.displacementMap.channel),emissiveMapUv:nt&&A(M.emissiveMap.channel),metalnessMapUv:Qe&&A(M.metalnessMap.channel),roughnessMapUv:L&&A(M.roughnessMap.channel),anisotropyMapUv:Te&&A(M.anisotropyMap.channel),clearcoatMapUv:Le&&A(M.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&A(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&A(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&A(M.iridescenceMap.channel),iridescenceThicknessMapUv:je&&A(M.iridescenceThicknessMap.channel),sheenColorMapUv:st&&A(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&A(M.sheenRoughnessMap.channel),specularMapUv:At&&A(M.specularMap.channel),specularColorMapUv:rt&&A(M.specularColorMap.channel),specularIntensityMapUv:kt&&A(M.specularIntensityMap.channel),transmissionMapUv:H&&A(M.transmissionMap.channel),thicknessMapUv:we&&A(M.thicknessMap.channel),alphaMapUv:ae&&A(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ve||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(ht||ae),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ye,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:an,decodeVideoTexture:ht&&M.map.isVideoTexture===!0&&wt.getTransfer(M.map.colorSpace)===Vt,decodeVideoTextureEmissive:nt&&M.emissiveMap.isVideoTexture===!0&&wt.getTransfer(M.emissiveMap.colorSpace)===Vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Dt,flipSided:M.side===yn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ot&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&M.extensions.multiDraw===!0||qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vn.vertexUv1s=c.has(1),vn.vertexUv2s=c.has(2),vn.vertexUv3s=c.has(3),c.clear(),vn}function p(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)x.push(T),x.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(y(x,M),_(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function y(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function _(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let x=g[M.type],T;if(x){let B=ts[x];T=AA.clone(B.uniforms)}else T=M.uniforms;return T}function C(M,x){let T;for(let B=0,N=h.length;B<N;B++){let k=h[B];if(k.cacheKey===x){T=k,++T.usedTimes;break}}return T===void 0&&(T=new E_(i,x,M,r),h.push(T)),T}function b(M){if(--M.usedTimes===0){let x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:b,releaseShaderCache:P,programs:h,dispose:D}}function C_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function R_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,A,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:A,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=A,p.group=m),e++,p}function a(u,f,d,g,A,m){let p=o(u,f,d,g,A,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,A,m){let p=o(u,f,d,g,A,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||R_),n.length>1&&n.sort(f||Gp),s.length>1&&s.sort(f||Gp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function P_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vp,i.set(n,[o])):s>=r.length?(o=new Vp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function I_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new me};break;case"SpotLight":t={position:new I,direction:new I,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function L_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var D_=0;function B_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N_(i){let e=new I_,t=L_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new it,o=new it;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,A=0,m=0,p=0,y=0,_=0,v=0,C=0,b=0,P=0;c.sort(B_);for(let M=0,x=c.length;M<x;M++){let T=c[M],B=T.color,N=T.intensity,k=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=B.r*N,u+=B.g*N,f+=B.b*N;else if(T.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(T.sh.coefficients[F],N);P++}else if(T.isDirectionalLight){let F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,z=t.get(T);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=T.shadow.matrix,y++}n.directional[d]=F,d++}else if(T.isSpotLight){let F=e.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(B).multiplyScalar(N),F.distance=k,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,n.spot[A]=F;let q=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,q.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[A]=q.matrix,T.castShadow){let z=t.get(T);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.spotShadow[A]=z,n.spotShadowMap[A]=O,v++}A++}else if(T.isRectAreaLight){let F=e.get(T);F.color.copy(B).multiplyScalar(N),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=F,m++}else if(T.isPointLight){let F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){let q=T.shadow,z=t.get(T);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=F,g++}else if(T.isHemisphereLight){let F=e.get(T);F.skyColor.copy(T.color).multiplyScalar(N),F.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==A||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==_||D.numSpotShadows!==v||D.numSpotMaps!==C||D.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=A,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=P,D.directionalLength=d,D.pointLength=g,D.spotLength=A,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=_,D.numSpotShadows=v,D.numSpotMaps=C,D.numLightProbes=P,n.version=D_++)}function l(c,h){let u=0,f=0,d=0,g=0,A=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[A];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),A++}}}return{setup:a,setupView:l,state:n}}function Wp(i){let e=new N_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function k_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wp(i),e.set(s,[a])):r>=o.length?(a=new Wp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lu=class extends ii{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=C0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Du=class extends ii{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`;function O_(i,e,t){let n=new Ia,s=new Ze,r=new Ze,o=new St,a=new Lu({depthPacking:R0}),l=new Du,c={},h=t.maxTextureSize,u={[ns]:yn,[yn]:ns,[Dt]:Dt},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:F_,fragmentShader:U_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Oe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fm;let p=this.type;this.render=function(b,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),x=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),B=i.state;B.setBlending($s),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=p!==vs&&this.type===vs,k=p===vs&&this.type!==vs;for(let O=0,F=b.length;O<F;O++){let q=b[O],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let U=z.getFrameExtents();if(s.multiply(U),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,z.mapSize.y=r.y)),z.map===null||N===!0||k===!0){let ce=this.type!==vs?{minFilter:Wn,magFilter:Wn}:{};z.map!==null&&z.map.dispose(),z.map=new ws(s.x,s.y,ce),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let te=z.getViewportCount();for(let ce=0;ce<te;ce++){let ye=z.getViewport(ce);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),B.viewport(o),z.updateMatrices(q,ce),n=z.getFrustum(),v(P,D,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===vs&&y(z,D),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,x,T)};function y(b,P){let D=e.update(A);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ws(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(P,null,D,f,A,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(P,null,D,d,A,null)}function _(b,P,D,M){let x=null,T=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)x=T;else if(x=D.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let B=x.uuid,N=P.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let O=k[N];O===void 0&&(O=x.clone(),k[N]=O,P.addEventListener("dispose",C)),x=O}if(x.visible=P.visible,x.wireframe=P.wireframe,M===vs?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:u[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let B=i.properties.get(x);B.light=D}return x}function v(b,P,D,M,x){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===vs)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);let N=e.update(b),k=b.material;if(Array.isArray(k)){let O=N.groups;for(let F=0,q=O.length;F<q;F++){let z=O[F],U=k[z.materialIndex];if(U&&U.visible){let te=_(b,U,M,x);b.onBeforeShadow(i,b,P,D,N,te,z),i.renderBufferDirect(D,null,N,te,b,z),b.onAfterShadow(i,b,P,D,N,te,z)}}}else if(k.visible){let O=_(b,k,M,x);b.onBeforeShadow(i,b,P,D,N,O,null),i.renderBufferDirect(D,null,N,O,b,null),b.onAfterShadow(i,b,P,D,N,O,null)}}let B=b.children;for(let N=0,k=B.length;N<k;N++)v(B[N],P,D,M,x)}function C(b){b.target.removeEventListener("dispose",C);for(let D in c){let M=c[D],x=b.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var H_={[Hh]:zh,[Gh]:Qh,[Vh]:Xh,[wo]:Wh,[zh]:Hh,[Qh]:Gh,[Xh]:Vh,[Wh]:wo};function z_(i,e){function t(){let H=!1,we=new St,ne=null,ae=new St(0,0,0,0);return{setMask:function(Ee){ne!==Ee&&!H&&(i.colorMask(Ee,Ee,Ee,Ee),ne=Ee)},setLocked:function(Ee){H=Ee},setClear:function(Ee,be,ot,an,vn){vn===!0&&(Ee*=an,be*=an,ot*=an),we.set(Ee,be,ot,an),ae.equals(we)===!1&&(i.clearColor(Ee,be,ot,an),ae.copy(we))},reset:function(){H=!1,ne=null,ae.set(-1,0,0,0)}}}function n(){let H=!1,we=!1,ne=null,ae=null,Ee=null;return{setReversed:function(be){if(we!==be){let ot=e.get("EXT_clip_control");we?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);let an=Ee;Ee=null,this.setClear(an)}we=be},getReversed:function(){return we},setTest:function(be){be?re(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(be){ne!==be&&!H&&(i.depthMask(be),ne=be)},setFunc:function(be){if(we&&(be=H_[be]),ae!==be){switch(be){case Hh:i.depthFunc(i.NEVER);break;case zh:i.depthFunc(i.ALWAYS);break;case Gh:i.depthFunc(i.LESS);break;case wo:i.depthFunc(i.LEQUAL);break;case Vh:i.depthFunc(i.EQUAL);break;case Wh:i.depthFunc(i.GEQUAL);break;case Qh:i.depthFunc(i.GREATER);break;case Xh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=be}},setLocked:function(be){H=be},setClear:function(be){Ee!==be&&(we&&(be=1-be),i.clearDepth(be),Ee=be)},reset:function(){H=!1,ne=null,ae=null,Ee=null,we=!1}}}function s(){let H=!1,we=null,ne=null,ae=null,Ee=null,be=null,ot=null,an=null,vn=null;return{setTest:function(Pt){H||(Pt?re(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Pt){we!==Pt&&!H&&(i.stencilMask(Pt),we=Pt)},setFunc:function(Pt,ci,wi){(ne!==Pt||ae!==ci||Ee!==wi)&&(i.stencilFunc(Pt,ci,wi),ne=Pt,ae=ci,Ee=wi)},setOp:function(Pt,ci,wi){(be!==Pt||ot!==ci||an!==wi)&&(i.stencilOp(Pt,ci,wi),be=Pt,ot=ci,an=wi)},setLocked:function(Pt){H=Pt},setClear:function(Pt){vn!==Pt&&(i.clearStencil(Pt),vn=Pt)},reset:function(){H=!1,we=null,ne=null,ae=null,Ee=null,be=null,ot=null,an=null,vn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,A=!1,m=null,p=null,y=null,_=null,v=null,C=null,b=null,P=new me(0,0,0),D=0,M=!1,x=null,T=null,B=null,N=null,k=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=q>=2);let U=null,te={},ce=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Xe=new St().fromArray(ce),ee=new St().fromArray(ye);function j(H,we,ne,ae){let Ee=new Uint8Array(4),be=i.createTexture();i.bindTexture(H,be),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<ne;ot++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(we+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return be}let xe={};xe[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(wo),se(!1),ve(Yd),re(i.CULL_FACE),V($s);function re(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function _e(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Ie(H,we){return u[H]!==we?(i.bindFramebuffer(H,we),u[H]=we,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=we),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=we),!0):!1}function qe(H,we){let ne=d,ae=!1;if(H){ne=f.get(we),ne===void 0&&(ne=[],f.set(we,ne));let Ee=H.textures;if(ne.length!==Ee.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let be=0,ot=Ee.length;be<ot;be++)ne[be]=i.COLOR_ATTACHMENT0+be;ne.length=Ee.length,ae=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ae=!0);ae&&i.drawBuffers(ne)}function ht(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let et={[kr]:i.FUNC_ADD,[t0]:i.FUNC_SUBTRACT,[n0]:i.FUNC_REVERSE_SUBTRACT};et[i0]=i.MIN,et[s0]=i.MAX;let Xt={[r0]:i.ZERO,[o0]:i.ONE,[a0]:i.SRC_COLOR,[Uh]:i.SRC_ALPHA,[d0]:i.SRC_ALPHA_SATURATE,[u0]:i.DST_COLOR,[c0]:i.DST_ALPHA,[l0]:i.ONE_MINUS_SRC_COLOR,[Oh]:i.ONE_MINUS_SRC_ALPHA,[f0]:i.ONE_MINUS_DST_COLOR,[h0]:i.ONE_MINUS_DST_ALPHA,[p0]:i.CONSTANT_COLOR,[m0]:i.ONE_MINUS_CONSTANT_COLOR,[g0]:i.CONSTANT_ALPHA,[A0]:i.ONE_MINUS_CONSTANT_ALPHA};function V(H,we,ne,ae,Ee,be,ot,an,vn,Pt){if(H===$s){A===!0&&(_e(i.BLEND),A=!1);return}if(A===!1&&(re(i.BLEND),A=!0),H!==e0){if(H!==m||Pt!==M){if((p!==kr||v!==kr)&&(i.blendEquation(i.FUNC_ADD),p=kr,v=kr),Pt)switch(H){case yo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.ONE,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,_=null,C=null,b=null,P.set(0,0,0),D=0,m=H,M=Pt}return}Ee=Ee||we,be=be||ne,ot=ot||ae,(we!==p||Ee!==v)&&(i.blendEquationSeparate(et[we],et[Ee]),p=we,v=Ee),(ne!==y||ae!==_||be!==C||ot!==b)&&(i.blendFuncSeparate(Xt[ne],Xt[ae],Xt[be],Xt[ot]),y=ne,_=ae,C=be,b=ot),(an.equals(P)===!1||vn!==D)&&(i.blendColor(an.r,an.g,an.b,vn),P.copy(an),D=vn),m=H,M=!1}function In(H,we){H.side===Dt?_e(i.CULL_FACE):re(i.CULL_FACE);let ne=H.side===yn;we&&(ne=!ne),se(ne),H.blending===yo&&H.transparent===!1?V($s):V(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let ae=H.stencilWrite;a.setTest(ae),ae&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),nt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(H){x!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),x=H)}function ve(H){H!==Jg?(re(i.CULL_FACE),H!==T&&(H===Yd?i.cullFace(i.BACK):H===jg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),T=H}function Re(H){H!==B&&(F&&i.lineWidth(H),B=H)}function nt(H,we,ne){H?(re(i.POLYGON_OFFSET_FILL),(N!==we||k!==ne)&&(i.polygonOffset(we,ne),N=we,k=ne)):_e(i.POLYGON_OFFSET_FILL)}function Qe(H){H?re(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function L(H){H===void 0&&(H=i.TEXTURE0+O-1),U!==H&&(i.activeTexture(H),U=H)}function w(H,we,ne){ne===void 0&&(U===null?ne=i.TEXTURE0+O-1:ne=U);let ae=te[ne];ae===void 0&&(ae={type:void 0,texture:void 0},te[ne]=ae),(ae.type!==H||ae.texture!==we)&&(U!==ne&&(i.activeTexture(ne),U=ne),i.bindTexture(H,we||xe[H]),ae.type=H,ae.texture=we)}function $(){let H=te[U];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function oe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function je(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(H){Xe.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Xe.copy(H))}function De(H){ee.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ee.copy(H))}function At(H,we){let ne=c.get(we);ne===void 0&&(ne=new WeakMap,c.set(we,ne));let ae=ne.get(H);ae===void 0&&(ae=i.getUniformBlockIndex(we,H.name),ne.set(H,ae))}function rt(H,we){let ae=c.get(we).get(H);l.get(we)!==ae&&(i.uniformBlockBinding(we,ae,H.__bindingPointIndex),l.set(we,ae))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},U=null,te={},u={},f=new WeakMap,d=[],g=null,A=!1,m=null,p=null,y=null,_=null,v=null,C=null,b=null,P=new me(0,0,0),D=0,M=!1,x=null,T=null,B=null,N=null,k=null,Xe.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:_e,bindFramebuffer:Ie,drawBuffers:qe,useProgram:ht,setBlending:V,setMaterial:In,setFlipSided:se,setCullFace:ve,setLineWidth:Re,setPolygonOffset:nt,setScissorTest:Qe,activeTexture:L,bindTexture:w,unbindTexture:$,compressedTexImage2D:oe,compressedTexImage3D:ue,texImage2D:ke,texImage3D:je,updateUBOMapping:At,uniformBlockBinding:rt,texStorage2D:Mt,texStorage3D:Ae,texSubImage2D:ie,texSubImage3D:Ve,compressedTexSubImage2D:Te,compressedTexSubImage3D:Le,scissor:st,viewport:De,reset:kt}}function Qp(i,e,t,n){let s=G_(n);switch(t){case vm:return i*e;case ym:return i*e;case _m:return i*e*2;case tf:return i*e/s.components*s.byteLength;case nf:return i*e/s.components*s.byteLength;case Mm:return i*e*2/s.components*s.byteLength;case sf:return i*e*2/s.components*s.byteLength;case xm:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case rf:return i*e*4/s.components*s.byteLength;case zl:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $h:case Zh:return Math.max(i,16)*Math.max(e,8)/4;case qh:case Kh:return Math.max(i,8)*Math.max(e,8)/2;case Jh:case jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case iu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case su:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ou:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case du:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ql:case mu:case gu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bm:case Au:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vu:case xu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G_(i){switch(i){case bs:case mm:return{byteLength:1,components:1};case Ra:case gm:case ka:return{byteLength:2,components:1};case ju:case ef:return{byteLength:2,components:4};case Ur:case Ju:case di:return{byteLength:4,components:1};case Am:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function V_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return d?new OffscreenCanvas(L,w):Pa("canvas")}function A(L,w,$){let oe=1,ue=Qe(L);if((ue.width>$||ue.height>$)&&(oe=$/Math.max(ue.width,ue.height)),oe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ie=Math.floor(oe*ue.width),Ve=Math.floor(oe*ue.height);u===void 0&&(u=g(ie,Ve));let Te=w?g(ie,Ve):u;return Te.width=ie,Te.height=Ve,Te.getContext("2d").drawImage(L,0,0,ie,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ie+"x"+Ve+")."),Te}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,w,$,oe,ue=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie=w;if(w===i.RED&&($===i.FLOAT&&(ie=i.R32F),$===i.HALF_FLOAT&&(ie=i.R16F),$===i.UNSIGNED_BYTE&&(ie=i.R8)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.R8UI),$===i.UNSIGNED_SHORT&&(ie=i.R16UI),$===i.UNSIGNED_INT&&(ie=i.R32UI),$===i.BYTE&&(ie=i.R8I),$===i.SHORT&&(ie=i.R16I),$===i.INT&&(ie=i.R32I)),w===i.RG&&($===i.FLOAT&&(ie=i.RG32F),$===i.HALF_FLOAT&&(ie=i.RG16F),$===i.UNSIGNED_BYTE&&(ie=i.RG8)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RG8UI),$===i.UNSIGNED_SHORT&&(ie=i.RG16UI),$===i.UNSIGNED_INT&&(ie=i.RG32UI),$===i.BYTE&&(ie=i.RG8I),$===i.SHORT&&(ie=i.RG16I),$===i.INT&&(ie=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),$===i.UNSIGNED_INT&&(ie=i.RGB32UI),$===i.BYTE&&(ie=i.RGB8I),$===i.SHORT&&(ie=i.RGB16I),$===i.INT&&(ie=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),$===i.UNSIGNED_INT&&(ie=i.RGBA32UI),$===i.BYTE&&(ie=i.RGBA8I),$===i.SHORT&&(ie=i.RGBA16I),$===i.INT&&(ie=i.RGBA32I)),w===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),w===i.RGBA){let Ve=ue?_c:wt.getTransfer(oe);$===i.FLOAT&&(ie=i.RGBA32F),$===i.HALF_FLOAT&&(ie=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ie=Ve===Vt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(L,w){let $;return L?w===null||w===Ur||w===To?$=i.DEPTH24_STENCIL8:w===di?$=i.DEPTH32F_STENCIL8:w===Ra&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ur||w===To?$=i.DEPTH_COMPONENT24:w===di?$=i.DEPTH_COMPONENT32F:w===Ra&&($=i.DEPTH_COMPONENT16),$}function C(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Wn&&L.minFilter!==Gn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function b(L){let w=L.target;w.removeEventListener("dispose",b),D(w),w.isVideoTexture&&h.delete(w)}function P(L){let w=L.target;w.removeEventListener("dispose",P),x(w)}function D(L){let w=n.get(L);if(w.__webglInit===void 0)return;let $=L.source,oe=f.get($);if(oe){let ue=oe[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(L),Object.keys(oe).length===0&&f.delete($)}n.remove(L)}function M(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let $=L.source,oe=f.get($);delete oe[w.__cacheKey],o.memory.textures--}function x(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(w.__webglFramebuffer[oe]))for(let ue=0;ue<w.__webglFramebuffer[oe].length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[oe][ue]);else i.deleteFramebuffer(w.__webglFramebuffer[oe]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[oe])}else{if(Array.isArray(w.__webglFramebuffer))for(let oe=0;oe<w.__webglFramebuffer.length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[oe]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let oe=0;oe<w.__webglColorRenderbuffer.length;oe++)w.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[oe]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let $=L.textures;for(let oe=0,ue=$.length;oe<ue;oe++){let ie=n.get($[oe]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove($[oe])}n.remove(L)}let T=0;function B(){T=0}function N(){let L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function k(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function O(L,w){let $=n.get(L);if(L.isVideoTexture&&Re(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let oe=L.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee($,L,w);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function F(L,w){let $=n.get(L);if(L.version>0&&$.__version!==L.version){ee($,L,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function q(L,w){let $=n.get(L);if(L.version>0&&$.__version!==L.version){ee($,L,w);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function z(L,w){let $=n.get(L);if(L.version>0&&$.__version!==L.version){j($,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}let U={[Kn]:i.REPEAT,[ys]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},te={[Wn]:i.NEAREST,[Zu]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},ce={[I0]:i.NEVER,[F0]:i.ALWAYS,[L0]:i.LESS,[Sm]:i.LEQUAL,[D0]:i.EQUAL,[k0]:i.GEQUAL,[B0]:i.GREATER,[N0]:i.NOTEQUAL};function ye(L,w){if(w.type===di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Gn||w.magFilter===ba||w.magFilter===vo||w.magFilter===Pi||w.minFilter===Gn||w.minFilter===ba||w.minFilter===vo||w.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,U[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,U[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,U[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,te[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,te[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Wn||w.minFilter!==vo&&w.minFilter!==Pi||w.type===di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Xe(L,w){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",b));let oe=w.source,ue=f.get(oe);ue===void 0&&(ue={},f.set(oe,ue));let ie=k(w);if(ie!==L.__cacheKey){ue[ie]===void 0&&(ue[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ue[ie].usedTimes++;let Ve=ue[L.__cacheKey];Ve!==void 0&&(ue[L.__cacheKey].usedTimes--,Ve.usedTimes===0&&M(w)),L.__cacheKey=ie,L.__webglTexture=ue[ie].texture}return $}function ee(L,w,$){let oe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=i.TEXTURE_3D);let ue=Xe(L,w),ie=w.source;t.bindTexture(oe,L.__webglTexture,i.TEXTURE0+$);let Ve=n.get(ie);if(ie.version!==Ve.__version||ue===!0){t.activeTexture(i.TEXTURE0+$);let Te=wt.getPrimaries(wt.workingColorSpace),Le=w.colorSpace===En?null:wt.getPrimaries(w.colorSpace),Mt=w.colorSpace===En||Te===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Ae=A(w.image,!1,s.maxTextureSize);Ae=nt(w,Ae);let ke=r.convert(w.format,w.colorSpace),je=r.convert(w.type),st=_(w.internalFormat,ke,je,w.colorSpace,w.isVideoTexture);ye(oe,w);let De,At=w.mipmaps,rt=w.isVideoTexture!==!0,kt=Ve.__version===void 0||ue===!0,H=ie.dataReady,we=C(w,Ae);if(w.isDepthTexture)st=v(w.format===Co,w.type),kt&&(rt?t.texStorage2D(i.TEXTURE_2D,1,st,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,st,Ae.width,Ae.height,0,ke,je,null));else if(w.isDataTexture)if(At.length>0){rt&&kt&&t.texStorage2D(i.TEXTURE_2D,we,st,At[0].width,At[0].height);for(let ne=0,ae=At.length;ne<ae;ne++)De=At[ne],rt?H&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,De.width,De.height,ke,je,De.data):t.texImage2D(i.TEXTURE_2D,ne,st,De.width,De.height,0,ke,je,De.data);w.generateMipmaps=!1}else rt?(kt&&t.texStorage2D(i.TEXTURE_2D,we,st,Ae.width,Ae.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae.width,Ae.height,ke,je,Ae.data)):t.texImage2D(i.TEXTURE_2D,0,st,Ae.width,Ae.height,0,ke,je,Ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){rt&&kt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,st,At[0].width,At[0].height,Ae.depth);for(let ne=0,ae=At.length;ne<ae;ne++)if(De=At[ne],w.format!==Vn)if(ke!==null)if(rt){if(H)if(w.layerUpdates.size>0){let Ee=Qp(De.width,De.height,w.format,w.type);for(let be of w.layerUpdates){let ot=De.data.subarray(be*Ee/De.data.BYTES_PER_ELEMENT,(be+1)*Ee/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,be,De.width,De.height,1,ke,ot)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,De.width,De.height,Ae.depth,ke,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,st,De.width,De.height,Ae.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,De.width,De.height,Ae.depth,ke,je,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,st,De.width,De.height,Ae.depth,0,ke,je,De.data)}else{rt&&kt&&t.texStorage2D(i.TEXTURE_2D,we,st,At[0].width,At[0].height);for(let ne=0,ae=At.length;ne<ae;ne++)De=At[ne],w.format!==Vn?ke!==null?rt?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,De.width,De.height,ke,De.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,st,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?H&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,De.width,De.height,ke,je,De.data):t.texImage2D(i.TEXTURE_2D,ne,st,De.width,De.height,0,ke,je,De.data)}else if(w.isDataArrayTexture)if(rt){if(kt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,st,Ae.width,Ae.height,Ae.depth),H)if(w.layerUpdates.size>0){let ne=Qp(Ae.width,Ae.height,w.format,w.type);for(let ae of w.layerUpdates){let Ee=Ae.data.subarray(ae*ne/Ae.data.BYTES_PER_ELEMENT,(ae+1)*ne/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,Ae.width,Ae.height,1,ke,je,Ee)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,ke,je,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,st,Ae.width,Ae.height,Ae.depth,0,ke,je,Ae.data);else if(w.isData3DTexture)rt?(kt&&t.texStorage3D(i.TEXTURE_3D,we,st,Ae.width,Ae.height,Ae.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,ke,je,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,st,Ae.width,Ae.height,Ae.depth,0,ke,je,Ae.data);else if(w.isFramebufferTexture){if(kt)if(rt)t.texStorage2D(i.TEXTURE_2D,we,st,Ae.width,Ae.height);else{let ne=Ae.width,ae=Ae.height;for(let Ee=0;Ee<we;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,st,ne,ae,0,ke,je,null),ne>>=1,ae>>=1}}else if(At.length>0){if(rt&&kt){let ne=Qe(At[0]);t.texStorage2D(i.TEXTURE_2D,we,st,ne.width,ne.height)}for(let ne=0,ae=At.length;ne<ae;ne++)De=At[ne],rt?H&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ke,je,De):t.texImage2D(i.TEXTURE_2D,ne,st,ke,je,De);w.generateMipmaps=!1}else if(rt){if(kt){let ne=Qe(Ae);t.texStorage2D(i.TEXTURE_2D,we,st,ne.width,ne.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,je,Ae)}else t.texImage2D(i.TEXTURE_2D,0,st,ke,je,Ae);m(w)&&p(oe),Ve.__version=ie.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function j(L,w,$){if(w.image.length!==6)return;let oe=Xe(L,w),ue=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);let ie=n.get(ue);if(ue.version!==ie.__version||oe===!0){t.activeTexture(i.TEXTURE0+$);let Ve=wt.getPrimaries(wt.workingColorSpace),Te=w.colorSpace===En?null:wt.getPrimaries(w.colorSpace),Le=w.colorSpace===En||Ve===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Mt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ae=w.image[0]&&w.image[0].isDataTexture,ke=[];for(let ae=0;ae<6;ae++)!Mt&&!Ae?ke[ae]=A(w.image[ae],!0,s.maxCubemapSize):ke[ae]=Ae?w.image[ae].image:w.image[ae],ke[ae]=nt(w,ke[ae]);let je=ke[0],st=r.convert(w.format,w.colorSpace),De=r.convert(w.type),At=_(w.internalFormat,st,De,w.colorSpace),rt=w.isVideoTexture!==!0,kt=ie.__version===void 0||oe===!0,H=ue.dataReady,we=C(w,je);ye(i.TEXTURE_CUBE_MAP,w);let ne;if(Mt){rt&&kt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,At,je.width,je.height);for(let ae=0;ae<6;ae++){ne=ke[ae].mipmaps;for(let Ee=0;Ee<ne.length;Ee++){let be=ne[Ee];w.format!==Vn?st!==null?rt?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee,0,0,be.width,be.height,st,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee,At,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee,0,0,be.width,be.height,st,De,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee,At,be.width,be.height,0,st,De,be.data)}}}else{if(ne=w.mipmaps,rt&&kt){ne.length>0&&we++;let ae=Qe(ke[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,At,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Ae){rt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ke[ae].width,ke[ae].height,st,De,ke[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,At,ke[ae].width,ke[ae].height,0,st,De,ke[ae].data);for(let Ee=0;Ee<ne.length;Ee++){let ot=ne[Ee].image[ae].image;rt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee+1,0,0,ot.width,ot.height,st,De,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee+1,At,ot.width,ot.height,0,st,De,ot.data)}}else{rt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,st,De,ke[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,At,st,De,ke[ae]);for(let Ee=0;Ee<ne.length;Ee++){let be=ne[Ee];rt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee+1,0,0,st,De,be.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee+1,At,st,De,be.image[ae])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),ie.__version=ue.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function xe(L,w,$,oe,ue,ie){let Ve=r.convert($.format,$.colorSpace),Te=r.convert($.type),Le=_($.internalFormat,Ve,Te,$.colorSpace),Mt=n.get(w),Ae=n.get($);if(Ae.__renderTarget=w,!Mt.__hasExternalTextures){let ke=Math.max(1,w.width>>ie),je=Math.max(1,w.height>>ie);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ie,Le,ke,je,w.depth,0,Ve,Te,null):t.texImage2D(ue,ie,Le,ke,je,0,Ve,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ve(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ue,Ae.__webglTexture,0,se(w)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ue,Ae.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(L,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let oe=w.depthTexture,ue=oe&&oe.isDepthTexture?oe.type:null,ie=v(w.stencilBuffer,ue),Ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=se(w);ve(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,ie,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,L)}else{let oe=w.textures;for(let ue=0;ue<oe.length;ue++){let ie=oe[ue],Ve=r.convert(ie.format,ie.colorSpace),Te=r.convert(ie.type),Le=_(ie.internalFormat,Ve,Te,ie.colorSpace),Mt=se(w);$&&ve(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Le,w.width,w.height):ve(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,Le,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Le,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(w.depthTexture);oe.__renderTarget=w,(!oe.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let ue=oe.__webglTexture,ie=se(w);if(w.depthTexture.format===_o)ve(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(w.depthTexture.format===Co)ve(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ie(L){let w=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let oe=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){let ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",ue)};oe.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=oe}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");_e(w.__webglFramebuffer,L)}else if($){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=i.createRenderbuffer(),re(w.__webglDepthbuffer[oe],L,!1);else{let ue=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),re(w.__webglDepthbuffer,L,!1);else{let oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(L,w,$){let oe=n.get(L);w!==void 0&&xe(oe.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ie(L)}function ht(L){let w=L.texture,$=n.get(L),oe=n.get(w);L.addEventListener("dispose",P);let ue=L.textures,ie=L.isWebGLCubeRenderTarget===!0,Ve=ue.length>1;if(Ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=w.version,o.memory.textures++),ie){$.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[Te]=[];for(let Le=0;Le<w.mipmaps.length;Le++)$.__webglFramebuffer[Te][Le]=i.createFramebuffer()}else $.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let Te=0;Te<w.mipmaps.length;Te++)$.__webglFramebuffer[Te]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ve)for(let Te=0,Le=ue.length;Te<Le;Te++){let Mt=n.get(ue[Te]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ve(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Te=0;Te<ue.length;Te++){let Le=ue[Te];$.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Te]);let Mt=r.convert(Le.format,Le.colorSpace),Ae=r.convert(Le.type),ke=_(Le.internalFormat,Mt,Ae,Le.colorSpace,L.isXRRenderTarget===!0),je=se(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,ke,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,$.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),re($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),ye(i.TEXTURE_CUBE_MAP,w);for(let Te=0;Te<6;Te++)if(w.mipmaps&&w.mipmaps.length>0)for(let Le=0;Le<w.mipmaps.length;Le++)xe($.__webglFramebuffer[Te][Le],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Le);else xe($.__webglFramebuffer[Te],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Te=0,Le=ue.length;Te<Le;Te++){let Mt=ue[Te],Ae=n.get(Mt);t.bindTexture(i.TEXTURE_2D,Ae.__webglTexture),ye(i.TEXTURE_2D,Mt),xe($.__webglFramebuffer,L,Mt,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),m(Mt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,oe.__webglTexture),ye(Te,w),w.mipmaps&&w.mipmaps.length>0)for(let Le=0;Le<w.mipmaps.length;Le++)xe($.__webglFramebuffer[Le],L,w,i.COLOR_ATTACHMENT0,Te,Le);else xe($.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,Te,0);m(w)&&p(Te),t.unbindTexture()}L.depthBuffer&&Ie(L)}function et(L){let w=L.textures;for(let $=0,oe=w.length;$<oe;$++){let ue=w[$];if(m(ue)){let ie=y(L),Ve=n.get(ue).__webglTexture;t.bindTexture(ie,Ve),p(ie),t.unbindTexture()}}}let Xt=[],V=[];function In(L){if(L.samples>0){if(ve(L)===!1){let w=L.textures,$=L.width,oe=L.height,ue=i.COLOR_BUFFER_BIT,ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(L),Te=w.length>1;if(Te)for(let Le=0;Le<w.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Le=0;Le<w.length;Le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[Le]);let Mt=n.get(w[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,$,oe,0,0,$,oe,ue,i.NEAREST),l===!0&&(Xt.length=0,V.length=0,Xt.push(i.COLOR_ATTACHMENT0+Le),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Xt.push(ie),V.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Le=0;Le<w.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[Le]);let Mt=n.get(w[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,Mt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function se(L){return Math.min(s.maxSamples,L.samples)}function ve(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Re(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function nt(L,w){let $=L.colorSpace,oe=L.format,ue=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Tn&&$!==En&&(wt.getTransfer($)===Vt?(oe!==Vn||ue!==bs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=B,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=qe,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=In,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ve}function W_(i,e){function t(n,s=En){let r,o=wt.getTransfer(s);if(n===bs)return i.UNSIGNED_BYTE;if(n===ju)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ef)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Am)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mm)return i.BYTE;if(n===gm)return i.SHORT;if(n===Ra)return i.UNSIGNED_SHORT;if(n===Ju)return i.INT;if(n===Ur)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===ka)return i.HALF_FLOAT;if(n===vm)return i.ALPHA;if(n===xm)return i.RGB;if(n===Vn)return i.RGBA;if(n===ym)return i.LUMINANCE;if(n===_m)return i.LUMINANCE_ALPHA;if(n===_o)return i.DEPTH_COMPONENT;if(n===Co)return i.DEPTH_STENCIL;if(n===tf)return i.RED;if(n===nf)return i.RED_INTEGER;if(n===Mm)return i.RG;if(n===sf)return i.RG_INTEGER;if(n===rf)return i.RGBA_INTEGER;if(n===zl||n===Gl||n===Vl||n===Wl)if(o===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qh||n===$h||n===Kh||n===Zh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$h)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jh||n===jh||n===eu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jh||n===jh)return o===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eu)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu||n===hu||n===uu||n===fu||n===du||n===pu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tu)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nu)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===iu)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===su)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ru)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ou)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===au)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lu)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cu)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hu)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uu)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fu)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===du)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pu)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===mu||n===gu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bm||n===Au||n===vu||n===xu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===To?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Bu=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q_={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,n),p=this._getHandJoint(c,A);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Sn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new si({vertexShader:X_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends Zs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,A=new Nu,m=t.getContextAttributes(),p=null,y=null,_=[],v=[],C=new Ze,b=null,P=new xn;P.viewport=new St;let D=new xn;D.viewport=new St;let M=[P,D],x=new Bu,T=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let j=_[ee];return j===void 0&&(j=new Sa,_[ee]=j),j.getTargetRaySpace()},this.getControllerGrip=function(ee){let j=_[ee];return j===void 0&&(j=new Sa,_[ee]=j),j.getGripSpace()},this.getHand=function(ee){let j=_[ee];return j===void 0&&(j=new Sa,_[ee]=j),j.getHandSpace()};function N(ee){let j=v.indexOf(ee.inputSource);if(j===-1)return;let xe=_[j];xe!==void 0&&(xe.update(ee.inputSource,ee.frame,c||o),xe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",O);for(let ee=0;ee<_.length;ee++){let j=v[ee];j!==null&&(v[ee]=null,_[ee].disconnect(j))}T=null,B=null,A.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ws(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:bs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,xe=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=m.stencil?Co:_o,xe=m.stencil?To:Ur);let _e={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(_e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ws(f.textureWidth,f.textureHeight,{format:Vn,type:bs,depthTexture:new tc(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function O(ee){for(let j=0;j<ee.removed.length;j++){let xe=ee.removed[j],re=v.indexOf(xe);re>=0&&(v[re]=null,_[re].disconnect(xe))}for(let j=0;j<ee.added.length;j++){let xe=ee.added[j],re=v.indexOf(xe);if(re===-1){for(let Ie=0;Ie<_.length;Ie++)if(Ie>=v.length){v.push(xe),re=Ie;break}else if(v[Ie]===null){v[Ie]=xe,re=Ie;break}if(re===-1)break}let _e=_[re];_e&&_e.connect(xe)}}let F=new I,q=new I;function z(ee,j,xe){F.setFromMatrixPosition(j.matrixWorld),q.setFromMatrixPosition(xe.matrixWorld);let re=F.distanceTo(q),_e=j.projectionMatrix.elements,Ie=xe.projectionMatrix.elements,qe=_e[14]/(_e[10]-1),ht=_e[14]/(_e[10]+1),et=(_e[9]+1)/_e[5],Xt=(_e[9]-1)/_e[5],V=(_e[8]-1)/_e[0],In=(Ie[8]+1)/Ie[0],se=qe*V,ve=qe*In,Re=re/(-V+In),nt=Re*-V;if(j.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(nt),ee.translateZ(Re),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),_e[10]===-1)ee.projectionMatrix.copy(j.projectionMatrix),ee.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Qe=qe+Re,L=ht+Re,w=se-nt,$=ve+(re-nt),oe=et*ht/L*Qe,ue=Xt*ht/L*Qe;ee.projectionMatrix.makePerspective(w,$,oe,ue,Qe,L),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function U(ee,j){j===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(j.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let j=ee.near,xe=ee.far;A.texture!==null&&(A.depthNear>0&&(j=A.depthNear),A.depthFar>0&&(xe=A.depthFar)),x.near=D.near=P.near=j,x.far=D.far=P.far=xe,(T!==x.near||B!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,B=x.far),P.layers.mask=ee.layers.mask|2,D.layers.mask=ee.layers.mask|4,x.layers.mask=P.layers.mask|D.layers.mask;let re=ee.parent,_e=x.cameras;U(x,re);for(let Ie=0;Ie<_e.length;Ie++)U(_e[Ie],re);_e.length===2?z(x,P,D):x.projectionMatrix.copy(P.projectionMatrix),te(ee,x,re)};function te(ee,j,xe){xe===null?ee.matrix.copy(j.matrixWorld):(ee.matrix.copy(xe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(j.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(j.projectionMatrix),ee.projectionMatrixInverse.copy(j.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Io*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(x)};let ce=null;function ye(ee,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let re=!1;xe.length!==x.cameras.length&&(x.cameras.length=0,re=!0);for(let Ie=0;Ie<xe.length;Ie++){let qe=xe[Ie],ht=null;if(d!==null)ht=d.getViewport(qe);else{let Xt=u.getViewSubImage(f,qe);ht=Xt.viewport,Ie===0&&(e.setRenderTargetTextures(y,Xt.colorTexture,f.ignoreDepthValues?void 0:Xt.depthStencilTexture),e.setRenderTarget(y))}let et=M[Ie];et===void 0&&(et=new xn,et.layers.enable(Ie),et.viewport=new St,M[Ie]=et),et.matrix.fromArray(qe.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(qe.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ht.x,ht.y,ht.width,ht.height),Ie===0&&(x.matrix.copy(et.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),re===!0&&x.cameras.push(et)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let Ie=u.getDepthInformation(xe[0]);Ie&&Ie.isValid&&Ie.texture&&A.init(e,Ie,s.renderState)}}for(let xe=0;xe<_.length;xe++){let re=v[xe],_e=_[xe];re!==null&&_e!==void 0&&_e.update(re,j,c||o)}ce&&ce(ee,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Xe=new Im;Xe.setAnimationLoop(ye),this.setAnimationLoop=function(ee){ce=ee},this.dispose=function(){}}},Br=new Di,q_=new it;function $_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),A(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Br.copy(v),Br.x*=-1,Br.y*=-1,Br.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),m.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(Br)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function A(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(y,C);let b=e.render.frame;r[y.id]!==b&&(f(y),r[y.id]=b)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),C=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,P=v.length;b<P;b++){let D=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,x=D.length;M<x;M++){let T=D[M];if(d(T,b,M,C)===!0){let B=T.__offset,N=Array.isArray(T.value)?T.value:[T.value],k=0;for(let O=0;O<N.length;O++){let F=N[O],q=A(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,B+k,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,k),k+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,C){let b=y.value,P=_+"_"+v;if(C[P]===void 0)return typeof b=="number"||typeof b=="boolean"?C[P]=b:C[P]=b.clone(),!0;{let D=C[P];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return C[P]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function g(y){let _=y.uniforms,v=0,C=16;for(let P=0,D=_.length;P<D;P++){let M=Array.isArray(_[P])?_[P]:[_[P]];for(let x=0,T=M.length;x<T;x++){let B=M[x],N=Array.isArray(B.value)?B.value:[B.value];for(let k=0,O=N.length;k<O;k++){let F=N[k],q=A(F),z=v%C,U=z%q.boundary,te=z+U;v+=U,te!==0&&C-te<q.storage&&(v+=C-te),B.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=q.storage}}}let b=v%C;return b>0&&(v+=C-b),y.__size=v,y.__cache={},this}function A(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var nc=class{constructor(e={}){let{canvas:t=eA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),A=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=Ks,this.toneMappingExposure=1;let v=this,C=!1,b=0,P=0,D=null,M=-1,x=null,T=new St,B=new St,N=null,k=new me(0),O=0,F=t.width,q=t.height,z=1,U=null,te=null,ce=new St(0,0,F,q),ye=new St(0,0,F,q),Xe=!1,ee=new Ia,j=!1,xe=!1,re=new it,_e=new it,Ie=new I,qe=new St,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function Xt(){return D===null?z:1}let V=n;function In(E,G){return t.getContext(E,G)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",be,!1),V===null){let G="webgl2";if(V=In(G,E),V===null)throw In(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let se,ve,Re,nt,Qe,L,w,$,oe,ue,ie,Ve,Te,Le,Mt,Ae,ke,je,st,De,At,rt,kt,H;function we(){se=new fy(V),se.init(),rt=new W_(V,se),ve=new oy(V,se,e,rt),Re=new z_(V,se),ve.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),nt=new my(V),Qe=new C_,L=new V_(V,se,Re,Qe,ve,rt,nt),w=new ly(v),$=new uy(v),oe=new MA(V),kt=new sy(V,oe),ue=new dy(V,oe,nt,kt),ie=new Ay(V,ue,oe,nt),st=new gy(V,ve,L),Ae=new ay(Qe),Ve=new T_(v,w,$,se,ve,kt,Ae),Te=new $_(v,Qe),Le=new P_,Mt=new k_(se),je=new iy(v,w,$,Re,ie,d,l),ke=new O_(v,ie,ve),H=new K_(V,nt,ve,Re),De=new ry(V,se,nt),At=new py(V,se,nt),nt.programs=Ve.programs,v.capabilities=ve,v.extensions=se,v.properties=Qe,v.renderLists=Le,v.shadowMap=ke,v.state=Re,v.info=nt}we();let ne=new ku(v,V);this.xr=ne,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(F,q,!1))},this.getSize=function(E){return E.set(F,q)},this.setSize=function(E,G,K=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,q=G,t.width=Math.floor(E*z),t.height=Math.floor(G*z),K===!0&&(t.style.width=E+"px",t.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(F*z,q*z).floor()},this.setDrawingBufferSize=function(E,G,K){F=E,q=G,z=K,t.width=Math.floor(E*K),t.height=Math.floor(G*K),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(ce)},this.setViewport=function(E,G,K,Z){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,G,K,Z),Re.viewport(T.copy(ce).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(ye)},this.setScissor=function(E,G,K,Z){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,G,K,Z),Re.scissor(B.copy(ye).multiplyScalar(z).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(E){Re.setScissorTest(Xe=E)},this.setOpaqueSort=function(E){U=E},this.setTransparentSort=function(E){te=E},this.getClearColor=function(E){return E.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(E=!0,G=!0,K=!0){let Z=0;if(E){let W=!1;if(D!==null){let fe=D.texture.format;W=fe===rf||fe===sf||fe===nf}if(W){let fe=D.texture.type,Pe=fe===bs||fe===Ur||fe===Ra||fe===To||fe===ju||fe===ef,ze=je.getClearColor(),Se=je.getClearAlpha(),Ye=ze.r,Ke=ze.g,Be=ze.b;Pe?(g[0]=Ye,g[1]=Ke,g[2]=Be,g[3]=Se,V.clearBufferuiv(V.COLOR,0,g)):(A[0]=Ye,A[1]=Ke,A[2]=Be,A[3]=Se,V.clearBufferiv(V.COLOR,0,A))}else Z|=V.COLOR_BUFFER_BIT}G&&(Z|=V.DEPTH_BUFFER_BIT),K&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Le.dispose(),Mt.dispose(),Qe.dispose(),w.dispose(),$.dispose(),ie.dispose(),kt.dispose(),H.dispose(),Ve.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",il),ne.removeEventListener("sessionend",ei),ti.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=nt.autoReset,G=ke.enabled,K=ke.autoUpdate,Z=ke.needsUpdate,W=ke.type;we(),nt.autoReset=E,ke.enabled=G,ke.autoUpdate=K,ke.needsUpdate=Z,ke.type=W}function be(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ot(E){let G=E.target;G.removeEventListener("dispose",ot),an(G)}function an(E){vn(E),Qe.remove(E)}function vn(E){let G=Qe.get(E).programs;G!==void 0&&(G.forEach(function(K){Ve.releaseProgram(K)}),E.isShaderMaterial&&Ve.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,K,Z,W,fe){G===null&&(G=ht);let Pe=W.isMesh&&W.matrixWorld.determinant()<0,ze=sa(E,G,K,Z,W);Re.setMaterial(Z,Pe);let Se=K.index,Ye=1;if(Z.wireframe===!0){if(Se=ue.getWireframeAttribute(K),Se===void 0)return;Ye=2}let Ke=K.drawRange,Be=K.attributes.position,Rt=Ke.start*Ye,Gt=(Ke.start+Ke.count)*Ye;fe!==null&&(Rt=Math.max(Rt,fe.start*Ye),Gt=Math.min(Gt,(fe.start+fe.count)*Ye)),Se!==null?(Rt=Math.max(Rt,0),Gt=Math.min(Gt,Se.count)):Be!=null&&(Rt=Math.max(Rt,0),Gt=Math.min(Gt,Be.count));let Ft=Gt-Rt;if(Ft<0||Ft===1/0)return;kt.setup(W,Z,ze,K,Se);let hn,It=De;if(Se!==null&&(hn=oe.get(Se),It=At,It.setIndex(hn)),W.isMesh)Z.wireframe===!0?(Re.setLineWidth(Z.wireframeLinewidth*Xt()),It.setMode(V.LINES)):It.setMode(V.TRIANGLES);else if(W.isLine){let Ge=Z.linewidth;Ge===void 0&&(Ge=1),Re.setLineWidth(Ge*Xt()),W.isLineSegments?It.setMode(V.LINES):W.isLineLoop?It.setMode(V.LINE_LOOP):It.setMode(V.LINE_STRIP)}else W.isPoints?It.setMode(V.POINTS):W.isSprite&&It.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)It.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))It.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ge=W._multiDrawStarts,Ei=W._multiDrawCounts,xt=W._multiDrawCount,Un=Se?oe.get(Se).bytesPerElement:1,Us=Qe.get(Z).currentProgram.getUniforms();for(let Xn=0;Xn<xt;Xn++)Us.setValue(V,"_gl_DrawID",Xn),It.render(Ge[Xn]/Un,Ei[Xn])}else if(W.isInstancedMesh)It.renderInstances(Rt,Ft,W.count);else if(K.isInstancedBufferGeometry){let Ge=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ei=Math.min(K.instanceCount,Ge);It.renderInstances(Rt,Ft,Ei)}else It.render(Rt,Ft)};function Pt(E,G,K){E.transparent===!0&&E.side===Dt&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,Mr(E,G,K),E.side=ns,E.needsUpdate=!0,Mr(E,G,K),E.side=Dt):Mr(E,G,K)}this.compile=function(E,G,K=null){K===null&&(K=E),p=Mt.get(K),p.init(G),_.push(p),K.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),E!==K&&E.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Z=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let fe=W.material;if(fe)if(Array.isArray(fe))for(let Pe=0;Pe<fe.length;Pe++){let ze=fe[Pe];Pt(ze,K,W),Z.add(ze)}else Pt(fe,K,W),Z.add(fe)}),_.pop(),p=null,Z},this.compileAsync=function(E,G,K=null){let Z=this.compile(E,G,K);return new Promise(W=>{function fe(){if(Z.forEach(function(Pe){Qe.get(Pe).currentProgram.isReady()&&Z.delete(Pe)}),Z.size===0){W(E);return}setTimeout(fe,10)}se.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let ci=null;function wi(E){ci&&ci(E)}function il(){ti.stop()}function ei(){ti.start()}let ti=new Im;ti.setAnimationLoop(wi),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(E){ci=E,ne.setAnimationLoop(E),E===null?ti.stop():ti.start()},ne.addEventListener("sessionstart",il),ne.addEventListener("sessionend",ei),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(G),G=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,G,D),p=Mt.get(E,_.length),p.init(G),_.push(p),_e.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ee.setFromProjectionMatrix(_e),xe=this.localClippingEnabled,j=Ae.init(this.clippingPlanes,xe),m=Le.get(E,y.length),m.init(),y.push(m),ne.enabled===!0&&ne.isPresenting===!0){let fe=v.xr.getDepthSensingMesh();fe!==null&&_r(fe,G,-1/0,v.sortObjects)}_r(E,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(U,te),et=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,et&&je.addToRenderList(m,E),this.info.render.frame++,j===!0&&Ae.beginShadows();let K=p.state.shadowsArray;ke.render(K,E,G),j===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,W=m.transmissive;if(p.setupLights(),G.isArrayCamera){let fe=G.cameras;if(W.length>0)for(let Pe=0,ze=fe.length;Pe<ze;Pe++){let Se=fe[Pe];rl(Z,W,E,Se)}et&&je.render(E);for(let Pe=0,ze=fe.length;Pe<ze;Pe++){let Se=fe[Pe];sl(m,E,Se,Se.viewport)}}else W.length>0&&rl(Z,W,E,G),et&&je.render(E),sl(m,E,G);D!==null&&(L.updateMultisampleRenderTarget(D),L.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(v,E,G),kt.resetDefaultState(),M=-1,x=null,_.pop(),_.length>0?(p=_[_.length-1],j===!0&&Ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function _r(E,G,K,Z){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ee.intersectsSprite(E)){Z&&qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);let Pe=ie.update(E),ze=E.material;ze.visible&&m.push(E,Pe,ze,K,qe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ee.intersectsObject(E))){let Pe=ie.update(E),ze=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qe.copy(E.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),qe.copy(Pe.boundingSphere.center)),qe.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(ze)){let Se=Pe.groups;for(let Ye=0,Ke=Se.length;Ye<Ke;Ye++){let Be=Se[Ye],Rt=ze[Be.materialIndex];Rt&&Rt.visible&&m.push(E,Pe,Rt,K,qe.z,Be)}}else ze.visible&&m.push(E,Pe,ze,K,qe.z,null)}}let fe=E.children;for(let Pe=0,ze=fe.length;Pe<ze;Pe++)_r(fe[Pe],G,K,Z)}function sl(E,G,K,Z){let W=E.opaque,fe=E.transmissive,Pe=E.transparent;p.setupLightsView(K),j===!0&&Ae.setGlobalState(v.clippingPlanes,K),Z&&Re.viewport(T.copy(Z)),W.length>0&&Kr(W,G,K),fe.length>0&&Kr(fe,G,K),Pe.length>0&&Kr(Pe,G,K),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function rl(E,G,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new ws(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?ka:bs,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let fe=p.state.transmissionRenderTarget[Z.id],Pe=Z.viewport||T;fe.setSize(Pe.z,Pe.w);let ze=v.getRenderTarget();v.setRenderTarget(fe),v.getClearColor(k),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),et&&je.render(K);let Se=v.toneMapping;v.toneMapping=Ks;let Ye=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),j===!0&&Ae.setGlobalState(v.clippingPlanes,Z),Kr(E,K,Z),L.updateMultisampleRenderTarget(fe),L.updateRenderTargetMipmap(fe),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Be=0,Rt=G.length;Be<Rt;Be++){let Gt=G[Be],Ft=Gt.object,hn=Gt.geometry,It=Gt.material,Ge=Gt.group;if(It.side===Dt&&Ft.layers.test(Z.layers)){let Ei=It.side;It.side=yn,It.needsUpdate=!0,Zr(Ft,K,Z,hn,It,Ge),It.side=Ei,It.needsUpdate=!0,Ke=!0}}Ke===!0&&(L.updateMultisampleRenderTarget(fe),L.updateRenderTargetMipmap(fe))}v.setRenderTarget(ze),v.setClearColor(k,O),Ye!==void 0&&(Z.viewport=Ye),v.toneMapping=Se}function Kr(E,G,K){let Z=G.isScene===!0?G.overrideMaterial:null;for(let W=0,fe=E.length;W<fe;W++){let Pe=E[W],ze=Pe.object,Se=Pe.geometry,Ye=Z===null?Pe.material:Z,Ke=Pe.group;ze.layers.test(K.layers)&&Zr(ze,G,K,Se,Ye,Ke)}}function Zr(E,G,K,Z,W,fe){E.onBeforeRender(v,G,K,Z,W,fe),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(v,G,K,Z,E,fe),W.transparent===!0&&W.side===Dt&&W.forceSinglePass===!1?(W.side=yn,W.needsUpdate=!0,v.renderBufferDirect(K,G,Z,W,E,fe),W.side=ns,W.needsUpdate=!0,v.renderBufferDirect(K,G,Z,W,E,fe),W.side=Dt):v.renderBufferDirect(K,G,Z,W,E,fe),E.onAfterRender(v,G,K,Z,W,fe)}function Mr(E,G,K){G.isScene!==!0&&(G=ht);let Z=Qe.get(E),W=p.state.lights,fe=p.state.shadowsArray,Pe=W.state.version,ze=Ve.getParameters(E,W.state,fe,G,K),Se=Ve.getProgramCacheKey(ze),Ye=Z.programs;Z.environment=E.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(E.isMeshStandardMaterial?$:w).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",ot),Ye=new Map,Z.programs=Ye);let Ke=Ye.get(Se);if(Ke!==void 0){if(Z.currentProgram===Ke&&Z.lightsStateVersion===Pe)return wr(E,ze),Ke}else ze.uniforms=Ve.getUniforms(E),E.onBeforeCompile(ze,v),Ke=Ve.acquireProgram(ze,Se),Ye.set(Se,Ke),Z.uniforms=ze.uniforms;let Be=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=Ae.uniform),wr(E,ze),Z.needsLights=Jc(E),Z.lightsStateVersion=Pe,Z.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.lightProbe.value=W.state.probe,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.directionalShadowMap.value=W.state.directionalShadowMap,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotShadowMap.value=W.state.spotShadowMap,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMap.value=W.state.pointShadowMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=Ke,Z.uniformsList=null,Ke}function br(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=bo.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function wr(E,G){let K=Qe.get(E);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function sa(E,G,K,Z,W){G.isScene!==!0&&(G=ht),L.resetTextureUnits();let fe=G.fog,Pe=Z.isMeshStandardMaterial?G.environment:null,ze=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Tn,Se=(Z.isMeshStandardMaterial?$:w).get(Z.envMap||Pe),Ye=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ke=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Be=!!K.morphAttributes.position,Rt=!!K.morphAttributes.normal,Gt=!!K.morphAttributes.color,Ft=Ks;Z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ft=v.toneMapping);let hn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,It=hn!==void 0?hn.length:0,Ge=Qe.get(Z),Ei=p.state.lights;if(j===!0&&(xe===!0||E!==x)){let hi=E===x&&Z.id===M;Ae.setState(Z,E,hi)}let xt=!1;Z.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Ei.state.version||Ge.outputColorSpace!==ze||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==Se||Z.fog===!0&&Ge.fog!==fe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Ae.numPlanes||Ge.numIntersection!==Ae.numIntersection)||Ge.vertexAlphas!==Ye||Ge.vertexTangents!==Ke||Ge.morphTargets!==Be||Ge.morphNormals!==Rt||Ge.morphColors!==Gt||Ge.toneMapping!==Ft||Ge.morphTargetsCount!==It)&&(xt=!0):(xt=!0,Ge.__version=Z.version);let Un=Ge.currentProgram;xt===!0&&(Un=Mr(Z,G,W));let Us=!1,Xn=!1,Os=!1,yt=Un.getUniforms(),Si=Ge.uniforms;if(Re.useProgram(Un.program)&&(Us=!0,Xn=!0,Os=!0),Z.id!==M&&(M=Z.id,Xn=!0),Us||x!==E){Re.buffers.depth.getReversed()?(re.copy(E.projectionMatrix),nA(re),iA(re),yt.setValue(V,"projectionMatrix",re)):yt.setValue(V,"projectionMatrix",E.projectionMatrix),yt.setValue(V,"viewMatrix",E.matrixWorldInverse);let R=yt.map.cameraPosition;R!==void 0&&R.setValue(V,Ie.setFromMatrixPosition(E.matrixWorld)),ve.logarithmicDepthBuffer&&yt.setValue(V,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&yt.setValue(V,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Xn=!0,Os=!0)}if(W.isSkinnedMesh){yt.setOptional(V,W,"bindMatrix"),yt.setOptional(V,W,"bindMatrixInverse");let hi=W.skeleton;hi&&(hi.boneTexture===null&&hi.computeBoneTexture(),yt.setValue(V,"boneTexture",hi.boneTexture,L))}W.isBatchedMesh&&(yt.setOptional(V,W,"batchingTexture"),yt.setValue(V,"batchingTexture",W._matricesTexture,L),yt.setOptional(V,W,"batchingIdTexture"),yt.setValue(V,"batchingIdTexture",W._indirectTexture,L),yt.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&yt.setValue(V,"batchingColorTexture",W._colorsTexture,L));let Er=K.morphAttributes;if((Er.position!==void 0||Er.normal!==void 0||Er.color!==void 0)&&st.update(W,K,Un),(Xn||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,yt.setValue(V,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Si.envMap.value=Se,Si.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(Si.envMapIntensity.value=G.environmentIntensity),Xn&&(yt.setValue(V,"toneMappingExposure",v.toneMappingExposure),Ge.needsLights&&ol(Si,Os),fe&&Z.fog===!0&&Te.refreshFogUniforms(Si,fe),Te.refreshMaterialUniforms(Si,Z,z,q,p.state.transmissionRenderTarget[E.id]),bo.upload(V,br(Ge),Si,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(bo.upload(V,br(Ge),Si,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&yt.setValue(V,"center",W.center),yt.setValue(V,"modelViewMatrix",W.modelViewMatrix),yt.setValue(V,"normalMatrix",W.normalMatrix),yt.setValue(V,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let hi=Z.uniformsGroups;for(let R=0,Q=hi.length;R<Q;R++){let J=hi[R];H.update(J,Un),H.bind(J,Un)}}return Un}function ol(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Jc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,G,K){Qe.get(E.texture).__webglTexture=G,Qe.get(E.depthTexture).__webglTexture=K;let Z=Qe.get(E);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,G){let K=Qe.get(E);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,K=0){D=E,b=G,P=K;let Z=!0,W=null,fe=!1,Pe=!1;if(E){let Se=Qe.get(E);if(Se.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(V.FRAMEBUFFER,null),Z=!1;else if(Se.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(Se.__hasExternalTextures)L.rebindTextures(E,Qe.get(E.texture).__webglTexture,Qe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Be=E.depthTexture;if(Se.__boundDepthTexture!==Be){if(Be!==null&&Qe.has(Be)&&(E.width!==Be.image.width||E.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}let Ye=E.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Pe=!0);let Ke=Qe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ke[G])?W=Ke[G][K]:W=Ke[G],fe=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?W=Qe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ke)?W=Ke[K]:W=Ke,T.copy(E.viewport),B.copy(E.scissor),N=E.scissorTest}else T.copy(ce).multiplyScalar(z).floor(),B.copy(ye).multiplyScalar(z).floor(),N=Xe;if(Re.bindFramebuffer(V.FRAMEBUFFER,W)&&Z&&Re.drawBuffers(E,W),Re.viewport(T),Re.scissor(B),Re.setScissorTest(N),fe){let Se=Qe.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Se.__webglTexture,K)}else if(Pe){let Se=Qe.get(E.texture),Ye=G||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Se.__webglTexture,K||0,Ye)}M=-1},this.readRenderTargetPixels=function(E,G,K,Z,W,fe,Pe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0&&(ze=ze[Pe]),ze){Re.bindFramebuffer(V.FRAMEBUFFER,ze);try{let Se=E.texture,Ye=Se.format,Ke=Se.type;if(!ve.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Z&&K>=0&&K<=E.height-W&&V.readPixels(G,K,Z,W,rt.convert(Ye),rt.convert(Ke),fe)}finally{let Se=D!==null?Qe.get(D).__webglFramebuffer:null;Re.bindFramebuffer(V.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(E,G,K,Z,W,fe,Pe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0&&(ze=ze[Pe]),ze){let Se=E.texture,Ye=Se.format,Ke=Se.type;if(!ve.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=E.width-Z&&K>=0&&K<=E.height-W){Re.bindFramebuffer(V.FRAMEBUFFER,ze);let Be=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Be),V.bufferData(V.PIXEL_PACK_BUFFER,fe.byteLength,V.STREAM_READ),V.readPixels(G,K,Z,W,rt.convert(Ye),rt.convert(Ke),0);let Rt=D!==null?Qe.get(D).__webglFramebuffer:null;Re.bindFramebuffer(V.FRAMEBUFFER,Rt);let Gt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await tA(V,Gt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Be),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,fe),V.deleteBuffer(Be),V.deleteSync(Gt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,G=null,K=0){E.isTexture!==!0&&(_a("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1]);let Z=Math.pow(2,-K),W=Math.floor(E.image.width*Z),fe=Math.floor(E.image.height*Z),Pe=G!==null?G.x:0,ze=G!==null?G.y:0;L.setTexture2D(E,0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,Pe,ze,W,fe),Re.unbindTexture()},this.copyTextureToTexture=function(E,G,K=null,Z=null,W=0){E.isTexture!==!0&&(_a("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1],G=arguments[2],W=arguments[3]||0,K=null);let fe,Pe,ze,Se,Ye,Ke,Be,Rt,Gt,Ft=E.isCompressedTexture?E.mipmaps[W]:E.image;K!==null?(fe=K.max.x-K.min.x,Pe=K.max.y-K.min.y,ze=K.isBox3?K.max.z-K.min.z:1,Se=K.min.x,Ye=K.min.y,Ke=K.isBox3?K.min.z:0):(fe=Ft.width,Pe=Ft.height,ze=Ft.depth||1,Se=0,Ye=0,Ke=0),Z!==null?(Be=Z.x,Rt=Z.y,Gt=Z.z):(Be=0,Rt=0,Gt=0);let hn=rt.convert(G.format),It=rt.convert(G.type),Ge;G.isData3DTexture?(L.setTexture3D(G,0),Ge=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),Ge=V.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),Ge=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let Ei=V.getParameter(V.UNPACK_ROW_LENGTH),xt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Un=V.getParameter(V.UNPACK_SKIP_PIXELS),Us=V.getParameter(V.UNPACK_SKIP_ROWS),Xn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ft.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ft.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Se),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ye),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ke);let Os=E.isDataArrayTexture||E.isData3DTexture,yt=G.isDataArrayTexture||G.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Si=Qe.get(E),Er=Qe.get(G),hi=Qe.get(Si.__renderTarget),R=Qe.get(Er.__renderTarget);Re.bindFramebuffer(V.READ_FRAMEBUFFER,hi.__webglFramebuffer),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,R.__webglFramebuffer);for(let Q=0;Q<ze;Q++)Os&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qe.get(E).__webglTexture,W,Ke+Q),E.isDepthTexture?(yt&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Qe.get(G).__webglTexture,W,Gt+Q),V.blitFramebuffer(Se,Ye,fe,Pe,Be,Rt,fe,Pe,V.DEPTH_BUFFER_BIT,V.NEAREST)):yt?V.copyTexSubImage3D(Ge,W,Be,Rt,Gt+Q,Se,Ye,fe,Pe):V.copyTexSubImage2D(Ge,W,Be,Rt,Gt+Q,Se,Ye,fe,Pe);Re.bindFramebuffer(V.READ_FRAMEBUFFER,null),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else yt?E.isDataTexture||E.isData3DTexture?V.texSubImage3D(Ge,W,Be,Rt,Gt,fe,Pe,ze,hn,It,Ft.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Ge,W,Be,Rt,Gt,fe,Pe,ze,hn,Ft.data):V.texSubImage3D(Ge,W,Be,Rt,Gt,fe,Pe,ze,hn,It,Ft):E.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,W,Be,Rt,fe,Pe,hn,It,Ft.data):E.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,W,Be,Rt,Ft.width,Ft.height,hn,Ft.data):V.texSubImage2D(V.TEXTURE_2D,W,Be,Rt,fe,Pe,hn,It,Ft);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ei),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,xt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Un),V.pixelStorei(V.UNPACK_SKIP_ROWS,Us),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Xn),W===0&&G.generateMipmaps&&V.generateMipmap(Ge),Re.unbindTexture()},this.copyTextureToTexture3D=function(E,G,K=null,Z=null,W=0){return E.isTexture!==!0&&(_a("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,E=arguments[2],G=arguments[3],W=arguments[4]||0),_a('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,G,K,Z,W)},this.initRenderTarget=function(E){Qe.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),Re.unbindTexture()},this.resetState=function(){b=0,P=0,D=null,Re.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _s}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var sc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new me(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rc=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qn=new I,Or=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ri=class extends ii{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fo,pa=new I,po=new I,mo=new I,go=new Ze,ma=new Ze,km=new it,Il=new I,ga=new I,Ll=new I,Xp=new Ze,Lh=new Ze,Yp=new Ze,gi=class extends Kt{constructor(e=new ri){if(super(),this.isSprite=!0,this.type="Sprite",fo===void 0){fo=new Wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ko(t,5);fo.setIndex([0,1,2,0,2,3]),fo.setAttribute("position",new Or(n,3,0,!1)),fo.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=fo,this.material=e,this.center=new Ze(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),po.setFromMatrixScale(this.matrixWorld),km.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&po.multiplyScalar(-mo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Dl(Il.set(-.5,-.5,0),mo,o,po,s,r),Dl(ga.set(.5,-.5,0),mo,o,po,s,r),Dl(Ll.set(.5,.5,0),mo,o,po,s,r),Xp.set(0,0),Lh.set(1,0),Yp.set(1,1);let a=e.ray.intersectTriangle(Il,ga,Ll,!1,pa);if(a===null&&(Dl(ga.set(-.5,.5,0),mo,o,po,s,r),Lh.set(0,1),a=e.ray.intersectTriangle(Il,Ll,ga,!1,pa),a===null))return;let l=e.ray.origin.distanceTo(pa);l<e.near||l>e.far||t.push({distance:l,point:pa.clone(),uv:Ys.getInterpolation(pa,Il,ga,Ll,Xp,Lh,Yp,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Dl(i,e,t,n,s,r){go.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ma.x=r*go.x-s*go.y,ma.y=s*go.x+r*go.y):ma.copy(go),i.copy(e),i.x+=ma.x,i.y+=ma.y,i.applyMatrix4(km)}var qp=new I,$p=new St,Kp=new St,Z_=new I,Zp=new it,Bl=new I,Dh=new pi,Jp=new it,Bh=new Lo,Fo=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$d,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bl),this.boundingBox.expandByPoint(Bl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bl),this.boundingSphere.expandByPoint(Bl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dh.copy(this.boundingSphere),Dh.applyMatrix4(s),e.ray.intersectsSphere(Dh)!==!1&&(Jp.copy(s).invert(),Bh.copy(e.ray).applyMatrix4(Jp),!(this.boundingBox!==null&&Bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$d?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===S0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;$p.fromBufferAttribute(s.attributes.skinIndex,e),Kp.fromBufferAttribute(s.attributes.skinWeight,e),qp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Kp.getComponent(r);if(o!==0){let a=$p.getComponent(r);Zp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Z_.copy(qp).applyMatrix4(Zp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},La=class extends Kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Es=class extends Sn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Wn,h=Wn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jp=new it,J_=new it,oc=class i{constructor(e=[],t=[]){this.uuid=qi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:J_;jp.multiplyMatrices(a,t[r]),jp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Es(t,e,e,Vn,di);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new La),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ai=class extends $t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ao=new it,em=new it,Nl=[],tm=new Li,j_=new it,Aa=new Oe,va=new pi,$i=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ao),tm.copy(e.boundingBox).applyMatrix4(Ao),this.boundingBox.union(tm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ao),va.copy(e.boundingSphere).applyMatrix4(Ao),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),e.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ao),em.multiplyMatrices(n,Ao),Aa.matrixWorld=em,Aa.raycast(e,Nl);for(let o=0,a=Nl.length;o<a;o++){let l=Nl[o];l.instanceId=r,l.object=this,t.push(l)}Nl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(s*this.count),s,this.count,tf,di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Js=class extends ii{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ac=new I,lc=new I,nm=new it,xa=new Lo,kl=new pi,Nh=new I,im=new I,js=class extends Kt{constructor(e=new Wt,t=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ac.fromBufferAttribute(t,s-1),lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ac.distanceTo(lc);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(s),kl.radius+=r,e.ray.intersectsSphere(kl)===!1)return;nm.copy(s).invert(),xa.copy(e.ray).applyMatrix4(nm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let A=d,m=g-1;A<m;A+=c){let p=h.getX(A),y=h.getX(A+1),_=Fl(this,e,xa,l,p,y);_&&t.push(_)}if(this.isLineLoop){let A=h.getX(g-1),m=h.getX(d),p=Fl(this,e,xa,l,A,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let A=d,m=g-1;A<m;A+=c){let p=Fl(this,e,xa,l,A,A+1);p&&t.push(p)}if(this.isLineLoop){let A=Fl(this,e,xa,l,g-1,d);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fl(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(ac.fromBufferAttribute(o,s),lc.fromBufferAttribute(o,r),t.distanceSqToSegment(ac,lc,Nh,im)>n)return;Nh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Nh);if(!(l<e.near||l>e.far))return{distance:l,point:im.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var sm=new I,rm=new I,Hr=class extends js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sm.fromBufferAttribute(t,s),rm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sm.distanceTo(rm);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},cc=class extends js{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Da=class extends ii{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},om=new it,Fu=new Lo,Ul=new pi,Ol=new I,hc=class extends Kt{constructor(e=new Wt,t=new Da){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(s),Ul.radius+=r,e.ray.intersectsSphere(Ul)===!1)return;om.copy(s).invert(),Fu.copy(e.ray).applyMatrix4(om);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,A=d;g<A;g++){let m=c.getX(g);Ol.fromBufferAttribute(u,m),am(Ol,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,A=d;g<A;g++)Ol.fromBufferAttribute(u,g),am(Ol,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function am(i,e,t,n,s,r,o){let a=Fu.distanceSqToPoint(i);if(a<t){let l=new I;Fu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Uo=class extends Sn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var uc=class i extends Wt{constructor(e=[new Ze(0,-.5),new Ze(.5,0),new Ze(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Nn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new I,f=new Ze,d=new I,g=new I,A=new I,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,A.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(A.x,A.y,A.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),l.push(d.x,d.y,d.z),A.copy(g)}for(let y=0;y<=t;y++){let _=n+y*h*s,v=Math.sin(_),C=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*C,o.push(u.x,u.y,u.z),f.x=y/t,f.y=b/(e.length-1),a.push(f.x,f.y);let P=l[3*b+0]*v,D=l[3*b+1],M=l[3*b+0]*C;c.push(P,D,M)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,C=v,b=v+e.length,P=v+e.length+1,D=v+1;r.push(C,b,D),r.push(P,D,b)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var er=class i extends Wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new Ze;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vi=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,A=[],m=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function y(){let v=new I,C=new I,b=0,P=(t-e)/n;for(let D=0;D<=r;D++){let M=[],x=D/r,T=x*(t-e)+e;for(let B=0;B<=s;B++){let N=B/s,k=N*l+a,O=Math.sin(k),F=Math.cos(k);C.x=T*O,C.y=-x*n+m,C.z=T*F,u.push(C.x,C.y,C.z),v.set(O,P,F).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-x),M.push(g++)}A.push(M)}for(let D=0;D<s;D++)for(let M=0;M<r;M++){let x=A[M][D],T=A[M+1][D],B=A[M+1][D+1],N=A[M][D+1];(e>0||M!==0)&&(h.push(x,T,N),b+=3),(t>0||M!==r-1)&&(h.push(T,B,N),b+=3)}c.addGroup(p,b,0),p+=b}function _(v){let C=g,b=new Ze,P=new I,D=0,M=v===!0?e:t,x=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;let T=g;for(let B=0;B<=s;B++){let k=B/s*l+a,O=Math.cos(k),F=Math.sin(k);P.x=M*F,P.y=m*x,P.z=M*O,u.push(P.x,P.y,P.z),f.push(0,x,0),b.x=O*.5+.5,b.y=F*.5*x+.5,d.push(b.x,b.y),g++}for(let B=0;B<s;B++){let N=C+B,k=T+B;v===!0?h.push(k,k+1,N):h.push(k+1,k,N),D+=3}c.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zr=class i extends vi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ki=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,f=new I,d=[],g=[],A=[],m=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let b=C/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),A.push(f.x,f.y,f.z),m.push(b+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=h[p][y+1],v=h[p][y],C=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&d.push(_,v,b),(p!==n-1||l<Math.PI)&&d.push(v,C,b)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(A,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fc=class i extends Wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let A=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(A),u.y=(e+t*Math.cos(m))*Math.sin(A),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(A),h.y=e*Math.sin(A),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let A=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(A,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $e=class extends ii{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Em,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends $e{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Hl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function eM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function lm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Fm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var tr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uu=class extends tr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kd,endingEnd:Kd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zd:r=e,a=2*t-n;break;case Jd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zd:o=e,l=2*n-t;break;case Jd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),A=g*g,m=A*g,p=-f*m+2*f*A-f*g,y=(1+f)*m+(-1.5-2*f)*A+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*A+.5*g,v=d*m-d*A;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+y*o[c+C]+_*o[l+C]+v*o[u+C];return r}},Ou=class extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Hu=class extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hl(t,this.TimeBufferType),this.values=Hl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hl(e.times,Array),values:Hl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ro:t=this.InterpolantFactoryMethodDiscrete;break;case Po:t=this.InterpolantFactoryMethodLinear;break;case rh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&eM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let A=t[u+g];if(A!==t[f+g]||A!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Po;var nr=class extends Bi{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Ro;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Bi{};dc.prototype.ValueTypeName="color";var Ss=class extends Bi{};Ss.prototype.ValueTypeName="number";var zu=class extends tr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ts=class extends Bi{InterpolantFactoryMethodLinear(e){return new zu(this.times,this.values,this.getValueSize(),e)}};Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Bi{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Ro;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Bi{};Cs.prototype.ValueTypeName="vector";var pc=class{constructor(e="",t=-1,n=[],s=T0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(iM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Bi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=tM(l);l=lm(l,1,h),c=lm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ss(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,A){if(d.length!==0){let m=[],p=[];Fm(d,m,p,g),m.length!==0&&A.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let A=0;A<f[g].morphTargets.length;A++)d[f[g].morphTargets[A]]=-1;for(let A in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let _=f[g];m.push(_.time),p.push(_.morphTarget===A?1:0)}s.push(new Ss(".morphTargetInfluence["+A+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Cs,d+".position",f,"pos",s),n(Ts,d+".quaternion",f,"rot",s),n(Cs,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function nM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ss;case"vector":case"vector2":case"vector3":case"vector4":return Cs;case"color":return dc;case"quaternion":return Ts;case"bool":case"boolean":return nr;case"string":return ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function iM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=nM(i.type);if(i.times===void 0){let t=[],n=[];Fm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var qs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Gu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},sM=new Gu,Rs=class{constructor(e){this.manager=e!==void 0?e:sM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var As={},Vu=class extends Error{constructor(e,t){super(e),this.response=t}},Ba=class extends Rs{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(As[e]!==void 0){As[e].push({onLoad:t,onProgress:n,onError:s});return}As[e]=[],As[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=As[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,A=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{A+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:A,total:d});for(let b=0,P=h.length;b<P;b++){let D=h[b];D.onProgress&&D.onProgress(C)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Vu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{qs.add(e,c);let h=As[e];delete As[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=As[e];if(h===void 0)throw this.manager.itemError(e),c;delete As[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Wu=class extends Rs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=qs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Pa("img");function l(){h(),qs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Ps=class extends Rs{constructor(e){super(e)}load(e,t,n,s){let r=new Sn,o=new Wu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Oo=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},mc=class extends Oo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kh=new it,cm=new I,hm=new I,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(cm),hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hm),t.updateMatrixWorld(),kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qu=class extends Na{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Io*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},gc=class extends Oo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Qu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},um=new it,ya=new I,Fh=new I,Xu=class extends Na{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ya.setFromMatrixPosition(e.matrixWorld),n.position.copy(ya),Fh.copy(n.position),Fh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fh),n.updateMatrixWorld(),s.makeTranslation(-ya.x,-ya.y,-ya.z),um.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(um)}},Ac=class extends Oo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yu=class extends Na{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends Oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vc=class extends Rs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=qs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return qs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),qs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});qs.add(e,l),r.manager.itemStart(e)}};var lf="\\[\\]\\.:\\/",rM=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",oM="[^"+lf.replace("\\.","")+"]",aM=/((?:WC+[\/:])*)/.source.replace("WC",cf),lM=/(WCOD+)?/.source.replace("WCOD",oM),cM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),hM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),uM=new RegExp("^"+aM+lM+cM+hM+"$"),fM=["material","materials","bones","map"],qu=class{constructor(e,t,n){let s=n||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rM,"")}static parseTrackName(e){let t=uM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=qu;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ib=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Is(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Wt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Um(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let A=0;A<o[h].length;++A)d.push(o[h][A][f]);let g=Um(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Um(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new $t(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let A=h.getComponent(f,g);a.setComponent(f+u,g,A)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function hf(i,e){if(e===wm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Fa||e===yc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Fa)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Fe=(i,e,t=0)=>new I(-e,t,-i),Nt=(i,e,t,n={})=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Uo(s);return r.colorSpace=un,r.anisotropy=n.aniso||4,n.repeat&&(r.wrapS=r.wrapT=Kn,r.repeat.set(n.repeat[0],n.repeat[1])),r},nn=(i,e)=>i+Math.random()*(e-i);function xi(i,e,t,n,s,r=[1,1],o=null){let a=[i,e,t,n].map(h=>Fe(h[0],h[1],h[2]||0)),l=new Wt;l.setAttribute("position",new ct([a[0],a[1],a[2],a[0],a[2],a[3]].flatMap(h=>[h.x,h.y,h.z]),3));let c=o?[o[0],o[1],o[2],o[0],o[2],o[3]]:[[0,0],[r[0],0],[r[0],r[1]],[0,0],[r[0],r[1]],[0,r[1]]];return l.setAttribute("uv",new ct(c.flat(),2)),l.computeVertexNormals(),new Oe(l,s)}var ff=10;function dM(){let t="#ff0000",n="#00ff00",s="#0000ff",r="#000000",o="#ffffff",a=document.createElement("canvas");a.width=64*ff,a.height=128;let l=a.getContext("2d"),c=(g,A,m,p,y)=>{l.fillStyle=y,l.beginPath(),l.ellipse(g,A,m,p,0,0,7),l.fill()},h=(g,A,m,p,y)=>{l.fillStyle=y,l.fillRect(g,A,m,p)},u=(g,A,m,p)=>{let y=32-A/2,_=32+A/2;l.fillStyle=t,l.beginPath(),l.moveTo(y,g+6),l.quadraticCurveTo(y,g,y+6,g),l.lineTo(_-6,g),l.quadraticCurveTo(_,g,_,g+6),l.lineTo(32+p/2,m),l.lineTo(32-p/2,m),l.closePath(),l.fill()},f=(g,A,m)=>{c(32,g-3,A*1.05,A*1.1,m?t:s),m&&h(32-A*1.3,g-2,A*2.6,3,t),c(32,g+1,A*.9,A*1.05,n)};for(let g=0;g<ff;g++){if(l.save(),l.translate(g*64,0),l.beginPath(),l.rect(0,0,64,128),l.clip(),g===1&&l.transform(1,0,-.1,1,7,0),g<4||g===8)h(13,76,38,14,r),h(17,88,12,40,r),h(35,88,12,40,r),h(28,26,8,6,n),u(32,42,80,34),f(17,10,g===3),g===2&&h(35,58,6,8,o),g===8&&(l.clearRect(0,70,64,58),l.fillStyle=r,l.beginPath(),l.roundRect(6,68,52,36,14),l.fill(),h(10,100,44,28,r),h(12,30,9,14,t),h(43,30,9,14,t),h(17,20,7,10,n),h(40,20,7,10,n),h(22,12,20,14,r),h(28,16,6,6,o));else{if(h(20,70,11,57,r),h(33,70,11,57,r),h(29,26,6,6,n),u(31,34,72,26),f(18,8.5,g===7),g===5){let A="#8c0000";h(25,27,14,5,A),h(25,32,5,22,A),h(34,32,5,13,A);for(let m=35;m<52;m+=6)h(25,m,5,2,o);for(let m=35;m<44;m+=6)h(34,m,5,2,o)}g===6&&(h(13,6,7,28,t),h(44,6,7,28,t),c(16.5,6,4,4.5,n),c(47.5,6,4,4.5,n)),g===9&&(h(14,40,36,10,t),h(15,42,6,7,n),h(43,42,6,7,n))}l.restore()}let d=new Uo(a);return d.colorSpace=En,d.anisotropy=4,d}var Ua={uSunE:{value:new I(0,0,1)},uLit:{value:new I(1,0,.5)},uNear:{value:0}},Hm=`uniform vec3 uSunE, uLit; uniform float uNear;
float sRoof(vec3 p, vec3 L){ if (L.z < 0.002) return 1.0; float t = (28.4 - p.z) / L.z; if (t <= 0.0) return 0.0; vec2 q = p.xy + L.xy * t;
  float f = step(52.5, q.x) * step(-42.5, q.y) * step(q.y, 150.0);
  float xa = mix(-41.5, -74.5, uNear); f = max(f, uNear * step(q.x, -52.5) * step(-42.5, q.y) * step(q.y, 150.0));
  f = max(f, step(q.y, -20.5) * step(xa, q.x) * step(q.x, 74.5)); return max(f, step(125.5, q.y) * step(xa, q.x) * step(q.x, 74.5)); }
float standLight(vec3 p){
  float deep = max(max(clamp((p.x - 52.5) / 21.5, 0.0, 1.0) * step(39.0, p.x), uNear * clamp((-52.5 - p.x) / 21.5, 0.0, 1.0) * step(p.x, -39.0)), max(clamp((-20.5 - p.y) / 21.5, 0.0, 1.0) * step(p.y, -7.0), clamp((p.y - 125.5) / 21.5, 0.0, 1.0) * step(112.0, p.y)));
  float ao = 1.0 - 0.3 * deep, day = ao * mix(mix(uLit.z, 1.0, 1.0 - sRoof(p, uSunE)), 0.86, uLit.y);
  float fl = 4.0 - sRoof(p, normalize(vec3(66.0, -36.0, 41.0) - p)) - sRoof(p, normalize(vec3(66.0, 141.0, 41.0) - p)) - sRoof(p, normalize(vec3(-66.0, -36.0, 41.0) - p)) - sRoof(p, normalize(vec3(-66.0, 141.0, 41.0) - p));
  return mix(day, ao * (0.55 + 0.225 * min(fl, 2.0)), uLit.x); }`,wc=i=>(i.onBeforeCompile=e=>{Object.assign(e.uniforms,Ua),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec4 swp = modelMatrix * vec4(transformed, 1.0); vSE = vec3(-swp.z, -swp.x, swp.y); }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSE;
`+Hm).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= standLight(vSE);`)},i.customProgramCacheKey=()=>"standlit1",i);function pM(i){let e=s=>new me(s),t={uTime:{value:0},uMove:{value:1},uGoalT:{value:-1},uMissT:{value:-1},uSkinA:{value:e("#f3cdb0")},uSkinB:{value:e("#4a2c19")},uHairA:{value:e("#120c09")},uHairB:{value:e("#b38a4d")},uGrey:{value:e("#9a9a9a")},uDark:{value:e("#1a1c22")},uWhite:{value:e("#eeeeee")}},n=new $e({map:i,roughness:1,metalness:0,alphaTest:.5,side:Dt});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,Ua),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMisc; attribute vec2 aExtra; attribute float aCheer; uniform float uTime, uMove, uGoalT, uMissT; varying vec4 vMisc; varying float vStand;
`+Hm).replace("#include <uv_vertex>",["#include <uv_vertex>","float phC = aMisc.z, gC = uGoalT < 0.0 ? 0.0 : smoothstep(phC * 0.5, phC * 0.5 + 0.3, uGoalT) * (1.0 - smoothstep(3.0 + phC * 1.5, 4.2 + phC * 1.5, uGoalT));","float mC = uMissT < 0.0 ? 0.0 : smoothstep(phC * 0.2, phC * 0.2 + 0.25, uMissT) * (1.0 - smoothstep(0.9 + phC * 0.6, 1.7 + phC * 0.6, uMissT));","float cheer = gC * aCheer, ooh = mC * aCheer, seatedC = step(aExtra.y, 0.4);","vMapUv.x = (vMapUv.x + mix(aExtra.x, 6.0, step(0.5, cheer))) / "+ff.toFixed(1)+"; vMisc = aMisc;"].join(`
`)).replace("#include <defaultnormal_vertex>","vec3 transformedNormal = normalize(vec3(0.0, 0.35, 1.0));").replace("#include <project_vertex>",["vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);","vec2 sc = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)) * mix(1.0, 1.346, cheer * seatedC); sc.y *= 1.0 + 0.1 * ooh * seatedC;","float ph = aMisc.z * 6.2832, mv = 0.2 + 0.8 * aExtra.y;","float sway = sin(uTime * (0.8 + aMisc.z * 0.7) + ph) * 0.04 * position.y * mv * uMove, bob = max(0.0, sin(uTime * 2.4 + ph * 3.0)) * 0.03 * aExtra.y * uMove + cheer * max(0.0, sin(uGoalT * 6.5 + ph)) * 0.18;","mvPosition.xy += vec2(position.x * sc.x + sway, position.y * sc.y + bob); gl_Position = projectionMatrix * mvPosition;","{ vec4 iw = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); vStand = standLight(vec3(-iw.z, -iw.x, iw.y + 0.8)); }"].join(`
`)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMisc; varying float vStand; uniform vec3 uSkinA, uSkinB, uHairA, uHairB, uGrey, uDark, uWhite;`).replace("#include <map_fragment>",["vec4 m = texture2D(map, vMapUv); if (m.a < 0.5) discard;","vec3 skin = mix(uSkinA, uSkinB, vMisc.x * vMisc.x), hair = mix(mix(uHairA, uHairB, min(vMisc.y, 1.0)), uGrey, step(1.15, vMisc.y));","vec3 col = vColor * m.r + skin * m.g + hair * m.b + uDark * max(0.0, 1.0 - m.r - m.g - m.b); col = mix(col, uWhite, step(1.5, m.r + m.g + m.b));","diffuseColor = vec4(col * vMisc.w * vStand, 1.0);"].join(`
`)).replace("#include <color_fragment>","")},{mat:n,U:t}}function Om(i){let s=df(i,"#30343d",.5),r=df(s,"#000000",.35);return Nt(1024,64,(o,a,l)=>{o.fillStyle="#434955",o.fillRect(0,0,a,l),o.fillStyle="#20242b",o.fillRect(0,l-7,a,7);for(let c=0;c<32;c++){let h=c*32;if(c===15||c===16){o.fillStyle="#3a404b",o.fillRect(h,0,32,l),o.fillStyle="#5d636e",o.fillRect(h,0,32,3),o.fillStyle="#23272f",o.fillRect(h,l-7,32,3);continue}o.fillStyle=s,o.beginPath(),o.roundRect(h+3,4,26,32,5),o.fill(),o.fillStyle=r,o.fillRect(h+4,36,24,10)}},{repeat:[1,1],aniso:8})}var df=(i,e,t)=>"#"+new me(i).lerp(new me(e),t).getHexString();function mM(i,e){return Nt(512,96,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s);let r=t.createLinearGradient(0,0,0,s);r.addColorStop(0,"rgba(255,255,255,.22)"),r.addColorStop(.3,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,n,s),t.shadowColor="rgba(255,255,255,.55)",t.shadowBlur=14,t.fillStyle="rgba(255,255,255,.94)",t.font="700 58px Oswald, Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e,n/2,s/2+2),t.shadowBlur=0,t.fillStyle="rgba(0,0,0,.16)";for(let o=0;o<s;o+=3)t.fillRect(0,o,n,1)})}function gM(i){return Nt(1360,2100,r=>{for(let l=0;l<105;l+=5)r.fillStyle=Math.floor(l/5)%2===0?i?"#3c9a49":"#3a9646":i?"#2f7f3b":"#2f823c",r.fillRect(0,2100-(l+5)*20,1360,101);for(let l=0;l<10;l++)l%2&&(r.fillStyle="rgba(255,255,255,.03)",r.fillRect(l*6.8*20,0,136,2100));for(let l=0;l<2600;l++){r.fillStyle=`rgba(${Math.random()<.5?"255,255,230":"0,20,0"},${nn(.02,.06)})`;let c=nn(.6,2.4)*20;r.beginPath(),r.ellipse(nn(0,1360),nn(0,2100),c,c*nn(.5,1),0,0,7),r.fill()}for(let[l,c,h]of[[680,2040,140],[680,60,140],[680,1050,80]]){let u=r.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,"rgba(150,130,70,.42)"),u.addColorStop(1,"rgba(150,130,70,0)"),r.fillStyle=u,r.fillRect(l-h,c-h,2*h,2*h)}for(let l=0;l<70;l++){r.fillStyle=`rgba(120,95,50,${nn(.06,.16)})`;let c=nn(.25,.9)*20;r.beginPath(),r.ellipse(nn(0,1360),nn(0,2100),c,c*nn(.5,1),nn(0,3),0,7),r.fill()}let o=r.getImageData(0,0,1360,2100),a=o.data;for(let l=0;l<a.length;l+=4){let c=(Math.random()-.5)*20;a[l]+=c,a[l+1]+=c,a[l+2]+=c*.6}r.putImageData(o,0,0)},{aniso:16})}function AM(){return Nt(68,105,(i,e,t)=>{for(let n=0;n<105;n+=5)i.fillStyle=Math.floor(n/5)%2===0?"#a8a8a8":"#d8d8d8",i.fillRect(0,t-(n+5),e,6)},{aniso:1})}function vM(){let i=Nt(256,256,(e,t,n)=>{e.fillStyle="#808080",e.fillRect(0,0,t,n);for(let s=0;s<9e3;s++)e.fillStyle=`rgba(${Math.random()<.5?255:0},${Math.random()<.5?255:0},${Math.random()<.5?255:0},${nn(.25,.6)})`,e.fillRect(nn(0,t),nn(0,n),1,nn(1,4))},{repeat:[136,210],aniso:4});return i.colorSpace=En,i}function xM(){let e=new Uint8Array(262144),t=(c,h)=>{let u=new Float32Array(65536);for(let[f,d]of c){let g=new Float32Array(f*f).map(()=>Math.random());for(let A=0;A<256;A++)for(let m=0;m<256;m++){let p=m*f/256,y=A*f/256,_=Math.floor(p),v=Math.floor(y),C=p-_,b=y-v,P=C*C*(3-2*C),D=b*b*(3-2*b),M=g[v*f+_],x=g[v*f+(_+1)%f],T=g[(v+1)%f*f+_],B=g[(v+1)%f*f+(_+1)%f],N=(M+(x-M)*P)*(1-D)+(T+(B-T)*P)*D;h&&(N=1-Math.abs(2*N-1)),u[A*256+m]+=N*d}}return u},n=c=>{let h=Array.from(c.keys()).sort((f,d)=>c[f]-c[d]),u=new Float32Array(c.length);return h.forEach((f,d)=>{u[f]=d/(c.length-1)}),u},s=t([[8,.5],[16,.27],[32,.15],[64,.08]],!1),r=t([[16,.55],[32,.3],[64,.15]],!0),o=n(s.map((c,h)=>c*.86+r[h]*.14)),a=n(r);for(let c=0;c<256*256;c++)e[c*4]=255*o[c],e[c*4+1]=255*a[c],e[c*4+2]=128,e[c*4+3]=255;let l=new Es(e,256,256,Vn);return l.wrapS=l.wrapT=Kn,l.magFilter=Gn,l.minFilter=Pi,l.generateMipmaps=!0,l.needsUpdate=!0,l}function yM(){let e=new Float32Array(4800),t=new Float32Array(800*2);for(let o=0;o<800;o++){let a=nn(-8,8),l=nn(-2.5,-18),c=Math.random(),h=.1+-l*.011;e.set([a,0,l,a-.03,-h,l],o*6),t[o*2]=t[o*2+1]=c}let n=new Wt;n.setAttribute("position",new $t(e,3)),n.setAttribute("ph",new $t(t,1));let s=new si({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"attribute float ph; uniform float t; varying float vz; void main(){ vec3 p = position; float h = 10.0; p.y += 5.0 - mod(ph * h + t * (9.0 + ph * 5.0), h); vz = -p.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",fragmentShader:"varying float vz; void main(){ float a = .3 * smoothstep(2.0, 4.5, vz) * (1.0 - smoothstep(12.0, 18.0, vz)); gl_FragColor = vec4(.82, .87, .96, a); }"}),r=new Hr(n,s);return r.frustumCulled=!1,r.renderOrder=6,r.visible=!1,r}function _M(i,e){let t=i==="night"||i==="half",n=i==="park",s=e==="rain",r=e==="dusk"&&!t,o={night:t,park:n,stands:!n,floods:t,crowd:i==="half"?.35:.93,stars:t&&!s,sun:!t&&!s,rain:s,wet:s,sky:["#04060b",null,"#1a2130"],hemi:["#c4d0e6","#1e3a22",.6],key:["#fff4dc",1.7,[66,-36,41],[0,20,0]],key2:["#eef0ff",1],key3:["#fff4dc",.55],fog:["#0b0f18",90,420],exposure:1.1,grass:"#2e7f3e",sunCol:"#fff6dc",cl:[.24,.18,1500,6,2],clLit:"#726c68",clDark:"#403c3a",glow:"#3a465e"};return t||Object.assign(o,{sky:["#3f82d2",null,"#c6e1f5"],hemi:["#d2e4ff","#4f7d3c",.8],key:["#fff1d6",2.6,[-40,-70,55],[0,45,0]],key2:["#dfe8ff",.35],key3:["#ffffff",.2],fog:["#b7d1e8",n?220:160,n?900:700],exposure:1,grass:n?"#3f7d37":"#2f8a40",cl:[.32,.14,1200,8,3.5],clLit:"#ffffff",clDark:"#9aa5b4",glow:"#000000"}),r&&Object.assign(o,{sky:["#4a4f8c","#e3875a","#f4c08c"],hemi:["#f2c4a4","#4a5a30",1.05],key:["#ffb878",2.4,[120,100,18],[0,45,0]],key2:["#9a8cd8",.45],key3:["#ffd0a0",.3],fog:["#d8a98a",130,650],exposure:1.05,sunCol:"#ffc080",cl:[.36,.14,1500,6,3.5],clLit:"#ffc08e",clDark:"#8a7894"}),s&&(t?Object.assign(o,{sky:["#05070a",null,"#121620"],hemi:["#a8b4c8","#1a2a1e",.55],fog:["#0b0f16",60,320],cl:[.9,.3,600,14,1.5],clLit:"#4c505a",clDark:"#2a2d34",glow:"#343c50"}):Object.assign(o,{sky:["#56636f",null,"#9ea9b4"],hemi:["#c8d0d8","#3e5a36",.9],key:["#e4eaf0",1.1,[-20,30,100],[0,45,0]],key2:["#d0d8e0",.3],key3:["#ffffff",.15],fog:["#8c98a4",90,420],exposure:1,cl:[.9,.3,650,14,1.5],clLit:"#a4adb6",clDark:"#5c646e"})),o.rim=t?s?1.5:1.2:0,o.spec=s?.3:r?.5:.2,o}var pf={value:1},mf={value:new Es(new Uint8Array([128,128,128,255]),1,1)},zm={value:1};mf.value.needsUpdate=!0;new Ps().loadAsync(new URL("grass_detail.jpg",import.meta.url).href).then(i=>{i.wrapS=i.wrapT=Kn,i.colorSpace=En,i.anisotropy=16,mf.value=i}).catch(()=>{});var Gm={value:.2},Vm={value:1},MM=new me("#3c9a49"),bM=new me("#2f7f3b"),wM=`float ggH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ggN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(ggH(i), ggH(i + vec2(1.0, 0.0)), f.x), mix(ggH(i + vec2(0.0, 1.0)), ggH(i + vec2(1.0, 1.0)), f.x), f.y); }
`,uf=(i,e)=>(i.onBeforeCompile=t=>{t.uniforms.uSat=pf,t.uniforms.uDet=mf,t.uniforms.uDetOn=zm,t.uniforms.uSpec=Gm,e&&Object.assign(t.uniforms,{uSurr:Vm,uSurrA:{value:MM},uSurrB:{value:bM}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vDW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDW = (modelMatrix * vec4(transformed, 1.0)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSat; uniform sampler2D uDet; uniform float uDetOn; uniform float uSpec; varying vec2 vDW;`+(e?`
uniform float uSurr; uniform vec3 uSurrA; uniform vec3 uSurrB;
`+wM:"")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
{ vec3 gt = mix(vec3(1.0), diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), 1e-3), .6) * uSpec; reflectedLight.directSpecular *= gt; reflectedLight.indirectSpecular *= gt; }`).replace("#include <color_fragment>",`#include <color_fragment>
`+(e?`{ float y = -vDW.x / 10.0, w = fwidth(y) + 1e-4, f = fract(y), s = smoothstep(.5 - w, .5 + w, f) - smoothstep(1.0 - w, 1.0, f) + smoothstep(0.0, w, f) - 1.0; vec2 q = vDW / .06; float n = .2 * (ggN(vDW / 2.2) - .5) + .12 * (ggN(vDW / .9 + 17.0) - .5) + .08 * (ggN(q) - .5) * (1.0 - smoothstep(.35, .9, length(fwidth(q)))); vec3 c = mix(uSurrA, uSurrB, clamp(s, 0.0, 1.0)) * (1.0 + n); diffuseColor.rgb = mix(diffuseColor.rgb, c, uSurr); }
`:"")+`{ float l = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat); }
diffuseColor.rgb *= mix(1.0, 2.0 * texture2D(uDet, vDW * 1.0).r, uDetOn);`)},i.customProgramCacheKey=()=>e?"sat3dhs":"sat3dh",i);function Wm(i,e,t={}){let n=e.ta?e.ta[2].shirt:"#d62f2a",s=e.td?e.td[2].shirt:"#1f5fd6",r=new qt;i.add(r);let o={top:{value:new me("#04060b")},mid:{value:new me("#0f131d")},bot:{value:new me("#1a2130")},uNoise:{value:xM()},uTime:{value:0},uSun:{value:new I(0,1,0)},uSunCol:{value:new me("#fff6dc")},uSunOn:{value:0},uCl:{value:new St(.3,.3,1500,6)},uClLit:{value:new me("#ffffff")},uClDark:{value:new me("#9aa6b6")},uGlow:{value:new me("#000000")},uLampK:{value:new I(0,18,1)},uStars:{value:0},uRelief:{value:6}},a=new si({side:yn,depthWrite:!1,uniforms:o,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uClLit; uniform vec3 uClDark; uniform vec3 uGlow;
        uniform vec3 uLampK; uniform float uSunOn; uniform float uStars; uniform float uTime; uniform vec4 uCl; uniform float uRelief; uniform sampler2D uNoise; varying vec3 vW;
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
          
          
          
          float yc = max(y, .012), t0 = uCl.z / yc, th = 1.0 - uCl.x, e = .03;
          vec2 q = (cameraPosition.xz + d.xz * t0 + vec2(1.0, .35) * uTime * uCl.w) / 3500.0;
          
          
          float det = texture2D(uNoise, q * 2.7 + vec2(.13, .71)).g - .5, wisp = texture2D(uNoise, q * 7.3 + vec2(.41, .27)).g - .5;
          float D = texture2D(uNoise, q).r + det * .06, Ds = textureLod(uNoise, q, 2.0).r, Dx = textureLod(uNoise, q + vec2(e, 0.0), 2.0).r, Dz = textureLod(uNoise, q + vec2(0.0, e), 2.0).r;
          float span = max(1.0 - th, .2), h = smoothstep(th, th + span, Ds), hx = smoothstep(th, th + span, Dx), hz = smoothstep(th, th + span, Dz);
          D += wisp * .07 * (1.0 - smoothstep(th, th + span * .5, D));
          float rf = uRelief * (1.0 - .6 * smoothstep(.3, .8, y));   
          vec3 N = normalize(vec3(-(hx - h) * rf, 1.0, -(hz - h) * rf)), L = normalize(vec3(uSun.x, max(uSun.y, .25), uSun.z));
          float lit = clamp(.68 + .5 * dot(N, L) - h * .3 * smoothstep(.15, .6, y), 0.0, 1.15);
          lit = mix(max(lit, .95), lit, smoothstep(.05, .45, h));   
          vec3 cc = mix(uClDark, uClLit, lit) + uSunCol * pow(sd, 10.0) * (1.0 - h) * .6 * uSunOn + uGlow * 1.6 * exp(-y * 4.0);
          float haze = 1.0 - exp(-t0 / 16000.0), a = smoothstep(th - uCl.y * .3, th + uCl.y, D) * smoothstep(0.0, 0.05, y) * (1.0 - haze * .8);
          c += vec3(.85, .9, 1.0) * star * uStars * smoothstep(.04, .3, y) * (1.0 - a);
          c = mix(c, cc, a);
          
          
          if (uLampK.x > 0.0){ float g = 0.0;
            for (int i = 0; i < 4; i++){ vec3 P = vec3(i < 2 ? 36.0 : -141.0, 41.0, (i == 0 || i == 2) ? -66.0 : 66.0), Ld = normalize(P - cameraPosition); float q = max(dot(d, Ld), 0.0);
              g += pow(q, uLampK.y) * .55 + pow(q, uLampK.y * 9.0) * .9; }
            c += vec3(1.0, .93, .8) * g * uLampK.x * uLampK.z; }
          gl_FragColor = vec4(c, 1.0); }`}),l=new Oe(new Ki(700,32,16),a);l.position.set(0,-40,0),r.add(l);let c=Nt(128,128,(R,Q,J)=>{let Y=R.createRadialGradient(64,64,2,64,64,64);Y.addColorStop(0,"rgba(255,248,225,.9)"),Y.addColorStop(.25,"rgba(255,240,210,.35)"),Y.addColorStop(1,"rgba(255,240,210,0)"),R.fillStyle=Y,R.fillRect(0,0,Q,J)}),h=new gi(new ri({map:c,transparent:!0,opacity:.95,depthWrite:!1,fog:!1,blending:Ii}));h.scale.set(140,140,1),r.add(h);let u=new gi(new ri({map:c,transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:Ii}));u.scale.set(420,420,1),r.add(u);let f=vM(),d=f.clone();d.repeat.set(380,315),d.needsUpdate=!0;let g=uf(new $e({color:"#2e7f3e",roughness:.95,metalness:0,bumpMap:d,bumpScale:.35}),!0),A=xi([-70,-7.5],[120,-7.5],[120,150],[-70,150],g);A.receiveShadow=!0,r.add(A);let m=xi([t.near?-400:-70,-130],[400,-130],[400,260],[t.near?-400:-70,260],uf(new $e({color:"#2e7f3e",roughness:1})));m.position.y=-.02,r.add(m);let p=AM();p.colorSpace=En;let y=uf(new $e({map:gM(!0),roughness:1,roughnessMap:p,metalness:0,bumpMap:f,bumpScale:.35})),_=xi([-34,0,.01],[34,0,.01],[34,105,.01],[-34,105,.01],y);_.receiveShadow=!0,r.add(_);let v=Nt(256,256,(R,Q,J)=>{R.fillStyle="#f7f7f7",R.fillRect(0,0,Q,J);for(let Y=0;Y<9e3;Y++)R.fillStyle=Math.random()<.5?"rgba(255,255,240,.55)":"rgba(0,40,0,.16)",R.fillRect(nn(0,Q),nn(0,J),1,nn(2,6))},{repeat:[68*2.2,105*2.2],aniso:8});v.colorSpace=En;let C=xi([-34,0,.014],[34,0,.014],[34,105,.014],[-34,105,.014],new Zt({map:v,transparent:!0,blending:Xl,depthWrite:!1}));r.add(C);{let R=v.image,Q=R.getContext("2d").getImageData(0,0,R.width,R.height).data,J=[0,0,0];for(let Ne=0;Ne<Q.length;Ne+=4)J[0]+=Q[Ne],J[1]+=Q[Ne+1],J[2]+=Q[Ne+2];let Y=Q.length/4,pe=R.getContext("2d");pe.fillStyle=`rgb(${J.map(Ne=>Math.round(Ne/Y)).join(",")})`,pe.fillRect(0,0,R.width,R.height),v.needsUpdate=!0}let b=[],P=.12,D=.02,M=[],x=[],T=[],B=[],N=0,k=(R,Q,J,Y)=>{let pe=J-R,Ne=Y-Q,gt=Math.hypot(pe,Ne)||1,dt=-Ne/gt,vt=pe/gt,bt=Fe(dt,vt,0),ln=dt*P/2,Ue=vt*P/2;for(let[lt,Ln,Yt]of[[R-ln,Q-Ue,-1],[J-ln,Y-Ue,-1],[J+ln,Y+Ue,1],[R+ln,Q+Ue,1]]){let dn=Fe(lt,Ln,D);M.push(dn.x,dn.y,dn.z),x.push(bt.x,bt.y,bt.z),T.push(Yt)}B.push(N,N+1,N+2,N,N+2,N+3),N+=4},O=(R,Q,J,Y,pe,Ne=24)=>{for(let gt=0;gt<Ne;gt++){let dt=Y+(pe-Y)*gt/Ne,vt=Y+(pe-Y)*(gt+1)/Ne;k(R+J*Math.cos(dt),Q+J*Math.sin(dt),R+J*Math.cos(vt),Q+J*Math.sin(vt))}};k(-34,0,34,0),k(-34,105,34,105),k(-34,0,-34,105),k(34,0,34,105),k(-34,52.5,34,52.5);let F=new $e({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1});for(let[R,Q]of[[0,1],[105,-1]]){k(-20.16,R,-20.16,R+Q*16.5),k(20.16,R,20.16,R+Q*16.5),k(-20.16,R+Q*16.5,20.16,R+Q*16.5),k(-9.16,R,-9.16,R+Q*5.5),k(9.16,R,9.16,R+Q*5.5),k(-9.16,R+Q*5.5,9.16,R+Q*5.5),O(0,R+Q*11,9.15,Q>0?36.87*Math.PI/180:Math.PI+36.87*Math.PI/180,Q>0?(36.87+106.26)*Math.PI/180:Math.PI+(36.87+106.26)*Math.PI/180,48);let J=new Oe(new er(.11,20),F);J.position.copy(Fe(0,R+Q*11,D)),J.rotation.x=-Math.PI/2,J.receiveShadow=!0,r.add(J)}O(0,52.5,9.15,0,Math.PI*2,96);{let R=new Oe(new er(.11,20),F);R.position.copy(Fe(0,52.5,D)),R.rotation.x=-Math.PI/2,R.receiveShadow=!0,r.add(R)}O(-34,0,1,0,Math.PI/2,8),O(34,0,1,Math.PI/2,Math.PI,8),O(-34,105,1,-Math.PI/2,0,8),O(34,105,1,Math.PI,Math.PI*1.5,8);let q=new Wt;q.setAttribute("position",new ct(M,3)),q.setAttribute("normal",new ct(M.map((R,Q)=>Q%3===1?1:0),3)),q.setAttribute("aN",new ct(x,3)),q.setAttribute("aSide",new ct(T,1)),q.setIndex(B);let z={uViewH:{value:1500},uMinPx:{value:2},uHalf:{value:P/2}},U=new $e({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1,side:Dt});U.onBeforeCompile=R=>{Object.assign(R.uniforms,z),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; attribute float aSide; uniform float uViewH, uMinPx, uHalf; varying float vCov;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec4 mv = modelViewMatrix * vec4(transformed, 1.0); float px = 2.0 * max(1.0, -mv.z) / (projectionMatrix[1][1] * uViewH); float hf = max(uHalf, uMinPx * px); transformed += aN * aSide * (hf - uHalf); vCov = uHalf / hf; }`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vCov;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vCov;`)},U.customProgramCacheKey=()=>"pitchlines";let te=new Oe(q,U);te.receiveShadow=!0,te.frustumCulled=!1,te.renderOrder=1,r.add(te);let ce={uTime:{value:0},uGoalT:{value:-1},uFlagH:{value:new me(n)},uFlagA:{value:new me(s)}},ye=R=>{let Q=new $e({color:R||"#ffffff",roughness:.85,metalness:0,side:Dt});return Q.onBeforeCompile=J=>{Object.assign(J.uniforms,ce),J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
attribute float aPh, aAmp, aTeam, aKind; attribute vec3 aAxis; uniform float uTime, uGoalT; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <begin_vertex>",["#include <begin_vertex>","float u = uv.x, g = uGoalT < 0.0 ? 0.0 : smoothstep(0.0, 0.3, uGoalT) * (1.0 - smoothstep(3.5, 5.0, uGoalT)), w = uTime * (6.0 + 3.0 * g) + aPh, A = aAmp * (1.0 + g);","transformed += objectNormal * (sin(u * 8.0 - w) * 0.06 + sin(u * 13.0 - w * 1.7) * 0.025) * u * A;","transformed += aAxis * sin(uTime * (1.5 + g) + aPh) * 0.15 * (0.5 + u) * step(-0.5, aKind);","vFuv = uv; vTeam = aTeam; vKind = aKind;"].join(`
`)),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uFlagH, uFlagA; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <color_fragment>",`#include <color_fragment>
float glow = .45; if (vKind > 1.5 && vKind < 2.5){ diffuseColor.rgb = vec3(.16, .15, .14); glow = 0.0; } else if (vKind > -0.5){ vec3 fc = mix(uFlagH, uFlagA, vTeam); float lum = dot(fc, vec3(.3, .59, .11));
  vec3 cc = lum > .55 ? vec3(.07, .09, .16) : vec3(.95); vec2 f = vFuv; float m = vKind > 2.5 ? 1.0 - smoothstep(.2, .22, length((f - .5) * vec2(1.5, 1.0))) : vKind > 0.5 ? step(.5, fract(f.x * 2.0)) : step(.36, f.y) * step(f.y, .64);
  fc = mix(fc, cc, m); float e = min(min(f.x, 1.0 - f.x) * 1.5, min(f.y, 1.0 - f.y)); fc *= .78 + .22 * smoothstep(.0, .045, e); diffuseColor.rgb = fc; glow = mix(.4, .12, smoothstep(.4, .9, dot(fc, vec3(.3, .59, .11)))); }
totalEmissiveRadiance += diffuseColor.rgb * glow;`)},Q.customProgramCacheKey=()=>"flagcloth",Q},Xe=(R,Q,J,Y,pe,Ne)=>{let gt=R.attributes.position.count,dt=(vt,bt=1)=>new ct(new Array(gt*bt).fill(0).map((ln,Ue)=>bt===1?vt:vt[Ue%3]),bt);return R.setAttribute("aPh",dt(Q)),R.setAttribute("aAmp",dt(J)),R.setAttribute("aTeam",dt(Y)),R.setAttribute("aKind",dt(pe)),R.setAttribute("aAxis",dt(Ne,3)),R},ee=(R,Q)=>{let J=new Oe(new vi(.02,.025,1.5,6),new $e({color:"#e9e4d8"}));J.position.copy(Fe(R,Q,.75)),r.add(J);let Y=new rn(.45,.3,8,4);Q<50&&Y.scale(-1,1,1);let pe=new Oe(Xe(Y,Math.random()*6.28,1,0,-1,[0,0,0]),ye("#f2c21b"));pe.position.copy(Fe(R,Q+(Q>50?-.225:.225),1.32)),pe.frustumCulled=!1,r.add(pe)};ee(34,0),ee(34,105),ee(-34,105),t.near&&ee(-34,0);let j=new qt;r.add(j);let xe=!!t.near;Ua.uNear.value=xe?1:0;let re=-7.5,_e=-42,Ie=150,qe=xe?-74:-41.5,ht=74,et=wc(new $e({map:Om(n),roughness:1,side:Dt})),Xt=wc(new $e({color:"#3a4150",roughness:1,side:Dt})),V=wc(new $e({color:"#2a303c",roughness:1,side:Dt})),In=Nt(256,512,(R,Q,J)=>{let Y=R.createLinearGradient(0,J,0,0);Y.addColorStop(0,"#454a53"),Y.addColorStop(1,"#7c828c"),R.fillStyle=Y,R.fillRect(0,0,Q,J),R.fillStyle="rgba(30,34,41,.45)";for(let pe=0;pe<J;pe+=32)R.fillRect(0,pe,Q,4);R.fillStyle="#9aa0a9",R.fillRect(0,0,9,J),R.fillStyle="#2a2e36",R.fillRect(9,0,3,J),R.fillStyle="#b9bdc4";for(let pe=64;pe<J;pe+=128)R.fillRect(122,pe,12,14)},{repeat:[1,1],aniso:8}),se=Nt(256,512,(R,Q,J)=>{R.fillStyle="#000000",R.fillRect(0,0,Q,J),R.fillStyle="#fff6e0";for(let Y=64;Y<J;Y+=128)R.fillRect(123,Y+1,10,12)},{aniso:8}),ve={uRoof:{value:new Ze(.62,0)},uRoofGlow:{value:se}},Re=new Zt({map:In,side:Dt});Re.onBeforeCompile=R=>{Object.assign(R.uniforms,ve),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uRoof; uniform sampler2D uRoofGlow;`).replace("#include <opaque_fragment>",`outgoingLight = outgoingLight * uRoof.x + texture2D(uRoofGlow, vMapUv).rgb * uRoof.y;
#include <opaque_fragment>`)},Re.customProgramCacheKey=()=>"roof160";let nt=new $e({color:"#5d636e",roughness:.8,side:Dt}),Qe=wc(new $e({map:Nt(64,64,(R,Q,J)=>{let Y=R.createLinearGradient(0,J,0,0);Y.addColorStop(0,"#16181d"),Y.addColorStop(1,"#050608"),R.fillStyle=Y,R.fillRect(0,0,Q,J),R.fillStyle="#5e646f",R.fillRect(0,0,6,J),R.fillRect(Q-6,0,6,J),R.fillStyle="#80868f",R.fillRect(0,J-7,Q,7)}),roughness:1,side:Dt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),L=[],w=document.createElement("canvas");w.width=512*5,w.height=96;let $=new Uo(w);$.colorSpace=un,$.wrapS=Kn,$.anisotropy=8;let oe=new Zt({map:$,color:new me(.86,.86,.86),side:Dt}),ue=[],ie=[],Ve=new Map,Te=R=>{let Q=Ve.get(R);return Q==null&&(Q=Math.random(),Ve.set(R,Q)),Q},Le=(R,Q,J,Y)=>Y===0||Y===3?Q<-7.5-J||Q>112.5+J:R>39.5+J||xe&&R<-39.5-J,Mt=(R,Q,J,Y,pe,Ne,gt,dt)=>{let vt=Math.hypot(Y-J,Ne-pe),bt=Math.round(vt/.85),ln=Math.hypot(Q(0)[0]-R(0)[0],Q(0)[1]-R(0)[1]),Ue=Math.round(ln/.5);for(let lt=0;lt<bt;lt++){let Ln=(lt+.3)/bt,Yt=J+(Y-J)*Ln,dn=pe+(Ne-pe)*Ln,Dn=R(Yt),ji=Q(Yt);for(let Sr=0;Sr<Ue;Sr++){let es=(Sr+.5)*ln/Ue,zi=es%16;if(zi>7.4&&zi<8.6||!gt&&Yt>7.2&&Yt<11.3&&es%32>14.5&&es%32<17.5)continue;let ra=es/ln,oa=Dn[0]+(ji[0]-Dn[0])*ra,On=Dn[1]+(ji[1]-Dn[1])*ra;if(Le(oa,On,Yt,dt))continue;let Tr=nn(-.11,.11),al=nn(-.05,.05);ie.push({x:oa+(dt===0||dt===3?al:Tr),y:On+(dt===0||dt===3?Tr:al),z:dn+nn(-.03,.06),u:es,len:ln,rf:(lt+.5)/bt,upper:gt,stand:dt,row:lt,r0:(Te(dt+"|"+gt+"|"+lt+"|"+Math.floor(es/2.1))+Math.random()*.16)%1,r1:Math.random(),r2:Math.random()})}}return bt},Ae=(R,Q,J)=>{let Y=(Ue,lt,Ln,Yt,dn,Dn)=>j.add(xi([...R(Ue),Ln],[...Q(Ue),Ln],[...Q(lt),Yt],[...R(lt),Yt],dn,Dn)),pe=Math.hypot(Q(0)[0]-R(0)[0],Q(0)[1]-R(0)[1]);Y(0,0,0,1.1,Xt),Y(0,18.5,1.1,12,et,[pe/16,Mt(R,Q,0,18.5,1.1,12,!1,J)]),Y(18.5,20.5,12,13.5,V),Y(20.5,34.5,13.5,24,et,[pe/16,Mt(R,Q,20.5,34.5,13.5,24,!0,J)]),Y(34.5,34.5,24,29.2,Xt);let Ne=Ue=>J===0?[39.5+Ue,-7.5-Ue]:J===3?[-39.5-Ue,-7.5-Ue]:xe?[-39.5-Ue,R(Ue)[1]]:R(Ue),gt=Ue=>J===0?[39.5+Ue,112.5+Ue]:J===3?[-39.5-Ue,112.5+Ue]:[39.5+Ue,Q(Ue)[1]],dt=Ue=>(J===0||J===3?Ue[1]:Ue[0])/12;j.add(xi([...Ne(35),29.2],[...gt(35),29.2],[...gt(13),27.6],[...Ne(13),27.6],Re,0,[[dt(Ne(35)),0],[dt(gt(35)),0],[dt(gt(13)),1],[dt(Ne(13)),1]])),j.add(xi([...Ne(13),27.6],[...gt(13),27.6],[...gt(13),29.3],[...Ne(13),29.3],nt));let vt=(Ue,lt,Ln)=>{let Yt=R(lt),dn=Q(lt),Dn=Ue/pe;return[Yt[0]+(dn[0]-Yt[0])*Dn,Yt[1]+(dn[1]-Yt[1])*Dn,Ln]},bt=Ue=>1.1+10.9*Ue/18.5;for(let Ue=16;Ue<pe-2;Ue+=32){let lt=vt(Ue,9.2,0);Le(lt[0],lt[1],9.2,J)||L.push(xi(vt(Ue-1.45,7.25,bt(7.25)+.03),vt(Ue+1.45,7.25,bt(7.25)+.03),vt(Ue+1.45,11.25,bt(11.25)+.03),vt(Ue-1.45,11.25,bt(11.25)+.03),Qe).geometry)}let ln=J!==2&&J!==3;for(let Ue=0,lt=J*2;Ue+6.8<=pe;Ue+=7,lt++){let Ln=vt(Ue+3.5,19.3,0);if(Le(Ln[0],Ln[1],19.3,J)||Le(...vt(Ue+.1,19.3,0).slice(0,2),19.3,J)||Le(...vt(Ue+6.9,19.3,0).slice(0,2),19.3,J))continue;let Yt=xi(vt(Ue,18.45,12.5),vt(Ue+7,18.45,12.5),vt(Ue+7,18.45,13.9),vt(Ue,18.45,13.9),oe).geometry,dn=Yt.attributes.uv,Dn=lt%5;for(let ji=0;ji<dn.count;ji++)dn.setX(ji,(Dn+(ln?1-dn.getX(ji):dn.getX(ji)))/5);ue.push(Yt)}};Ae(R=>[39.5+R,_e],R=>[39.5+R,Ie],0),Ae(R=>[qe,re-R],R=>[ht,re-R],1),Ae(R=>[qe,112.5+R],R=>[ht,112.5+R],2),xe&&Ae(R=>[-39.5-R,_e],R=>[-39.5-R,Ie],3),j.add(new Oe(Is(L),Qe));let ke=new $e({color:"#b8c8d8",roughness:.15,metalness:0,transparent:!0,opacity:.32,side:Dt,depthWrite:!1}),je=new $e({color:"#1d222c",roughness:.7}),st=new $e({color:"#262c38",roughness:.9}),De=(R,Q,J,Y)=>ie.push(Object.assign({x:R,y:Q,z:J,u:0,len:1,rf:0,upper:!1,stand:9,row:-1,r0:Math.random(),r1:Math.random(),r2:Math.random()},Y));for(let[R,Q]of[[38.5,"h"],[57.5,"a"]]){let J=R+9;j.add(xi([37.5,R,2.05],[37.5,J,2.05],[39.5,J,2.35],[39.5,R,2.35],ke));for(let Ne of[R,J])j.add(xi([37.5,Ne,0],[39.5,Ne,0],[39.5,Ne,2.35],[37.5,Ne,2.05],ke));j.add(xi([39.4,R,1.1],[39.4,J,1.1],[39.4,J,2.35],[39.4,R,2.35],je));let Y=new Oe(new mi(9.1,.07,.07),je);Y.position.copy(Fe(37.5,R+4.5,2.05)),j.add(Y);let pe=new Oe(new mi(8.6,.06,.5),st);pe.position.copy(Fe(39,R+4.5,.42)),j.add(pe);for(let Ne=0;Ne<9;Ne++)De(39,R+.55+Ne*.98,0,{blk:Ne<3?4:5,team:Q,frame:Ne<3?[0,1][Ne%2]:[0,1,3][Ne%3],sy:1.3*nn(.95,1.05),standing:!1});De(37.2,R+4+(Q==="h"?0:1),0,{blk:4,team:Q,frame:9,sy:1.78,standing:!0})}De(37.3,52.5,0,{blk:7,team:"h",frame:9,sy:1.76,standing:!0});let At=[],rt=ie.length,kt=["#1a1d23","#23272f","#2d313b","#373c47","#454b58","#283754","#43302a","#5a5f69","#24372b","#45334a","#7a7f88","#b4b8bf"].map(R=>new me(R)),H=new Float32Array(rt*4),we=new Float32Array(rt*2),ne=new Float32Array(rt);ie.forEach((R,Q)=>{if(R.blk!=null){R.sx=R.sy/2,H.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),1],Q*4),we.set([R.frame,R.standing?.5:.15],Q*2),ne[Q]=(R.blk===4||R.blk===5)&&R.team==="h"?1:0;return}R.blk=R.row===0&&!R.upper&&R.u%12<.5?3:R.stand===0&&R.u>R.len-26||R.stand===2&&R.u>R.len-30?1:R.stand===0&&R.u>R.len*.3&&R.u<R.len*.62?2:0;let J=R.blk===3||Math.random()<(R.blk===1?.5:R.stand===1?.4:.15),Y=Math.random();R.frame=J?Y<.5?4:Y<.62?5:Y<.67?6:Y<.82?7:9:Y<.6?0:Y<.8?1:Y<.88?2:3,R.sy=(J?1.75:1.3)*nn(.92,1.06)*(Math.random()<.07?.72:1),R.sx=R.sy/2,H.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),nn(.85,1.05)],Q*4),we.set([R.frame,J?1:.25],Q*2),ne[Q]=R.blk===0||R.blk===2&&Math.random()<.5?1:0});let ae=new rn(1,1).translate(0,.5,0);ae.setAttribute("aMisc",new Ai(H,4)),ae.setAttribute("aExtra",new Ai(we,2)),ae.setAttribute("aCheer",new Ai(ne,1));let Ee=pM(dM()),be=new $i(ae,Ee.mat,rt);be.frustumCulled=!1,j.add(be);let ot=new it,an=new Je,vn=new I,Pt=new me,ci=R=>{ie.forEach((Q,J)=>{let Y=Q.stand===9?Q.blk===6&&R<.9?.4:1:R>=.9?R:R*(Q.upper?.45:1.5)*(1.25-.7*Q.rf)*(Q.blk===3?3:1),pe=Q.r0<Y;vn.set(pe?Q.sx:0,pe?Q.sy:0,1),ot.compose(Fe(Q.x,Q.y,Q.z),an,vn),be.setMatrixAt(J,ot)}),be.instanceMatrix.needsUpdate=!0},wi=R=>{let Q={};return R.getHSL(Q),Q.s>.45&&Q.h>.03&&Q.h<.2},il=(R,Q)=>{let J=new me(R),Y=new me(Q),pe=J.clone().lerp(new me("#ffffff"),.55),Ne=new me("#d4f52b"),gt=new me("#1a1c22"),dt={h:J.clone().lerp(gt,.55),a:Y.clone().lerp(gt,.55)},vt={h:new me(wi(J)?"#39d0ff":"#ff8a1f"),a:new me(wi(Y)?"#39d0ff":"#f2ff3d")},bt=new me("#151515"),ln=new me("#d9e34a");ie.forEach((lt,Ln)=>{let Yt=lt.r1,dn=kt[Math.floor(lt.r2*kt.length)],Dn=.66+.38*lt.r2;be.setColorAt(Ln,lt.blk===3?Ne:lt.blk===4?dt[lt.team]:lt.blk===5?vt[lt.team]:lt.blk===6?Yt<.3?ln:kt[[0,1,2,3,4,7][Math.floor(lt.r2*6)]]:lt.blk===7?bt:lt.blk===1?Yt<.45?Pt.copy(Y).multiplyScalar(Dn):dn:lt.blk===2?Yt<.12?Pt.copy(J).multiplyScalar(Dn):dn:Yt<.36?Pt.copy(J).multiplyScalar(Dn):Yt<.39?pe:dn)}),ce.uFlagH.value.copy(J).lerp(new me("#ffffff"),.1),ce.uFlagA.value.copy(Y).lerp(new me("#ffffff"),.1),be.instanceColor.needsUpdate=!0;let Ue=et.map;et.map=Om(R),Ue&&Ue.dispose()},ei={h:"",a:"",full:-1},ti=null,_r=(R,Q,J)=>{ti&&(ti.visible=J>=.9),(R!==ei.h||Q!==ei.a)&&il(R,Q),J!==ei.full&&ci(J),Object.assign(ei,{h:R,a:Q,full:J})},sl=R=>_r(R.ta?R.ta[2].shirt:ei.h,R.td?R.td[2].shirt:ei.a,ei.full);_r(n,s,.93);{let R=[],Q=ie.filter(pe=>pe.stand===1&&pe.blk===0&&!pe.upper&&pe.rf<.85&&pe.row>1),J=ie.filter(pe=>pe.blk===1&&!pe.upper&&pe.row>1);for(let pe=0;pe<20&&Q.length;pe++)R.push({p:Q.splice(Math.floor(Math.random()*Q.length),1)[0],team:0});for(let pe=0;pe<7&&J.length;pe++)R.push({p:J.splice(Math.floor(Math.random()*J.length),1)[0],team:1});let Y=R.map(({p:pe,team:Ne})=>{let gt=new rn(1.5,1,6,4),dt=pe.stand!==0,vt=dt?[0,0,-1]:[1,0,0];dt&&gt.rotateY(Math.PI/2);let bt=Fe(pe.x,pe.y,pe.z+2.15);gt.translate(bt.x+vt[0]*.75,bt.y,bt.z+vt[2]*.75);let ln=Math.random()*6.28,Ue=Math.random(),lt=new vi(.026,.03,1.75,5,1,!0);return lt.translate(bt.x,bt.y-.3,bt.z),lt.setAttribute("uv",new ct(new Float32Array(lt.attributes.position.count*2),2)),lt.deleteAttribute("normal"),lt.computeVertexNormals(),[Xe(gt,ln,2,Ne,Ue<.4?1:Ue<.7?0:3,vt),Xe(lt,ln,2,Ne,2,vt)]}).flat();Y.length&&(ti=new Oe(Is(Y),ye()),ti.frustumCulled=!1,ti.visible=ei.full>=.9,j.add(ti))}let rl=["WATCH THE KICK","FAIR PLAY","OFFSIDE TRAINER","LAW 11","STAY IN LINE"],Kr=["#e3a512","#14306b","#202631","#c21d2f","#0f5f4a"],Zr=rl.map((R,Q)=>new Zt({map:mM(Kr[Q],R),side:Dt})),Mr=[];{let R=w.getContext("2d");Zr.forEach((Q,J)=>R.drawImage(Q.map.image,J*512,0,512,96)),$.needsUpdate=!0,j.add(new Oe(Is(ue),oe))}let br=(R,Q,J)=>{let Y=xi([R[0],R[1],0],[Q[0],Q[1],0],[Q[0],Q[1],.9],[R[0],R[1],.9],Zr[J%5]);Y.userData.i=J,Mr.push(Y),j.add(Y)},wr=0;for(let R=-31;R<38;R+=6)br([Math.min(38,R+6),-5.5],[R,-5.5],wr++);for(let R=-5.5;R<110;R+=6)br([38,R+6],[38,R],wr++);if(xe){br([-31,-5.5],[-37,-5.5],wr++);for(let R=-5.5;R<110;R+=6)br([-38,R],[-38,R+6],wr++)}let sa=0,ol=0,Jc=Nt(128,64,(R,Q,J)=>{R.fillStyle="#14181f",R.fillRect(0,0,Q,J);for(let Y=0;Y<2;Y++)for(let pe=0;pe<5;pe++){let Ne=R.createRadialGradient(12+pe*26,16+Y*32,1,12+pe*26,16+Y*32,11);Ne.addColorStop(0,"#fffdf2"),Ne.addColorStop(.5,"#fff2c8"),Ne.addColorStop(1,"rgba(255,240,200,0)"),R.fillStyle=Ne,R.fillRect(0,0,Q,J)}}),E=[],G=new qt,K=new qt;j.add(G,K);let Z=new si({transparent:!0,depthWrite:!1,blending:Ii,side:Dt,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vUv; void main(){ float a = pow(vUv.y, 2.2) * .12; gl_FragColor = vec4(1.0, .96, .86, a); }"}),W=new $e({color:"#232832",roughness:.9});for(let[R,Q]of[[66,-36],[66,141],[-66,-36],[-66,141]]){let J=new Oe(new vi(.35,.6,40,8),new $e({color:"#2a2f3a"}));J.position.copy(Fe(R,Q,20)),j.add(J);let Y=new Oe(new rn(7,3.5),new Zt({map:Jc}));Y.position.copy(Fe(R,Q,41)),Y.lookAt(Fe(0,52.5,0)),G.add(Y);let pe=new Oe(new mi(7,3.5,.5),W);pe.position.copy(Fe(R,Q,41)),pe.lookAt(Fe(0,52.5,0)),K.add(pe);let Ne=new gi(new ri({map:c,blending:Ii,depthWrite:!1,transparent:!0,opacity:.85}));Ne.scale.set(36,36,1),Ne.position.copy(Fe(R,Q,41)),G.add(Ne);let gt=new Oe(new zr(34,80,24,1,!0),Z),dt=Fe(R,Q,41),vt=Fe(R*.15,Q<50?14:92,0),bt=vt.clone().sub(dt).normalize();gt.position.copy(dt).addScaledVector(bt,40),gt.quaternion.setFromUnitVectors(new I(0,-1,0),bt),G.add(gt),E.push(Fe(R,Q,41))}let fe=new qt;fe.visible=!1,r.add(fe);let Pe=()=>{};{let R=[];for(let de=-70;de<140;de+=4.2){let tt=Math.abs(Math.sin(de*78.233));R.push([47+tt*4,de,tt])}for(let de=-38;de<47;de+=4.2){let tt=Math.abs(Math.sin(de*51.71));R.push([de,-12-tt*4,tt])}if(xe){for(let de=-70;de<140;de+=4.2){let tt=Math.abs(Math.sin(de*41.37));R.push([-47-tt*4,de,tt])}for(let de=-43;de<47;de+=4.2){let tt=Math.abs(Math.sin(de*23.19));R.push([de,117+tt*4,tt])}}let Q=6,J=new $i(new vi(.14,.3,1,7),new $e({color:"#4e3a2a",roughness:1}),R.length),Y=new $i(new Ki(1,12,9),new $e({color:"#ffffff",roughness:.95}),R.length*Q),pe=new it,Ne=new me,gt=["#5aa34a","#4c9a41","#68b052","#54a04a"],dt=["#2f6b2c","#2a6329","#357230"],vt=new Di,bt=new Je,ln=new Je,Ue=[],lt=[],Ln=[],Yt=[],dn=[],Dn=[[0,0,.25,1,1],[.75,.3,-.15,.78,0],[-.7,-.35,-.1,.74,0],[.2,-.8,-.3,.66,0],[-.3,.8,-.25,.62,0],[0,0,.95,.62,1]];R.forEach(([de,tt,Ut],pn)=>{let Ti=pn%5===2,Yn=(Ti?4.6:2.6)+Ut*1.3,Bt=(Ti?2.6:1.8)+Ut,sn=Yn+Bt*.55;vt.set((Ut-.5)*.14,0,Math.sin(pn*3.7)*.07),bt.setFromEuler(vt),pe.compose(Fe(de,tt,Yn/2),bt,new I(1,Yn,1)),J.setMatrixAt(pn,pe),Dn.forEach(([Bn,Gi,ni,sh,ca],Ci)=>{let Vi=Bt*sh,Cr=Fe(de+Bn*Bt*.6,tt+Gi*Bt*.6,sn+ni*Bt*.6);pe.compose(Cr,ln,new I(Vi*.8,Vi*.82*.8,Vi*.8)),Y.setMatrixAt(pn*Q+Ci,pe),lt.push(pe.clone()),pe.compose(Cr,ln,new I(Vi,Vi*.82,Vi)),Ln.push(pe.clone()),dn.push(Ne.set(ca?gt[(pn+Ci)%gt.length]:dt[(pn+Ci)%dt.length]).clone()),Y.setColorAt(pn*Q+Ci,Ne.set(dt[(pn+Ci)%dt.length]).multiplyScalar(.72)),Yt.push(Ne.clone()),Ue.push([Cr,Vi,ca,pn,Fe(de,tt,sn)])})}),Y.receiveShadow=!0,fe.add(J,Y);let ji=Nt(256,256,(de,tt,Ut)=>{de.clearRect(0,0,tt,Ut);for(let pn=0;pn<300;pn++){let Ti=Math.random()*6.283,Yn=Math.pow(Math.random(),.6)*100,Bt=18+Math.random()*16,sn=170+Math.random()*85|0;de.save(),de.translate(128+Math.cos(Ti)*Yn,128+Math.sin(Ti)*Yn*.92),de.rotate(Math.random()*6.283),de.fillStyle=`rgb(${sn*(.9+Math.random()*.1)|0},${sn},${sn*(.78+Math.random()*.14)|0})`,de.beginPath(),de.ellipse(0,0,Bt/2,Bt*(.2+Math.random()*.07),0,0,7),de.fill(),de.strokeStyle="rgba(40,50,30,.35)",de.lineWidth=1,de.beginPath(),de.moveTo(-Bt/2,0),de.lineTo(Bt/2,0),de.stroke(),de.restore()}},{aniso:4}),Sr=new $e({map:ji,alphaTest:.45,alphaToCoverage:!0,side:Dt,roughness:.85,metalness:0});Sr.onBeforeCompile=de=>{de.uniforms.uTime=ce.uTime,de.vertexShader=de.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; attribute float aPh; uniform float uTime;`).replace("#include <defaultnormal_vertex>","vec3 transformedNormal = normalMatrix * aN;").replace("#include <project_vertex>",["vec4 ic = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); float sc = length(instanceMatrix[0].xyz);","vec2 lp = mat2(cos(aPh), sin(aPh), -sin(aPh), cos(aPh)) * position.xy * sc + vec2(sin(uTime * 1.3 + aPh), cos(uTime * 1.1 + aPh * 1.7)) * .035 * sc;","vec4 mvPosition = viewMatrix * ic; mvPosition.xy += lp; gl_Position = projectionMatrix * mvPosition;"].join(`
`)),de.fragmentShader=de.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(.16, .2, .1);`)},Sr.customProgramCacheKey=()=>"leafcard";let es=Ue.reduce((de,[,tt])=>de+Math.round(14+12*tt),0),zi=new $i(new rn(1,1),Sr,es),ra=new Float32Array(es*3),oa=new Float32Array(es),On=new I,Tr=new I,al=new I(0,1,0),Vd=new I(0,0,1),jc=new Je,eh=new I,Wd=new I,aa=0;for(let[de,tt,Ut,pn,Ti]of Ue){let Yn=Math.round(14+12*tt),Bt=Ne.set(Ut?gt[pn%gt.length]:dt[pn%dt.length]).clone();for(let sn=0;sn<Yn;sn++){do On.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);while(On.lengthSq()>1||On.lengthSq()<.05);On.normalize(),On.y<-.8&&(On.y=-On.y*.5),eh.set(On.x*tt,On.y*tt*.82,On.z*tt).multiplyScalar(.86+Math.random()*.24).add(de),Tr.copy(eh).sub(Ti).normalize().multiplyScalar(.55).addScaledVector(On,.45).addScaledVector(al,.15).normalize(),ra.set([Tr.x,Tr.y,Tr.z],aa*3),oa[aa]=Math.random()*6.283,jc.setFromUnitVectors(Vd,Wd.copy(On).add(new I(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(.9)).normalize()),bt.setFromAxisAngle(Vd,Math.random()*6.283),jc.multiply(bt);let Bn=tt*(.55+Math.random()*.3);pe.compose(eh,jc,Wd.set(Bn,Bn,Bn)),zi.setMatrixAt(aa,pe);let Gi=.62+.38*(On.y*.5+.5),ni=(.88+Math.random()*.24)*Gi;zi.setColorAt(aa,Ne.copy(Bt).multiplyScalar(ni)),aa++}}zi.geometry.setAttribute("aN",new Ai(ra,3)),zi.geometry.setAttribute("aPh",new Ai(oa,1)),zi.frustumCulled=!1,fe.add(zi),Pe=de=>{zi.visible!==de&&(zi.visible=de,lt.forEach((tt,Ut)=>{Y.setMatrixAt(Ut,de?tt:Ln[Ut]),Y.setColorAt(Ut,de?Yt[Ut]:dn[Ut])}),Y.instanceMatrix.needsUpdate=!0,Y.instanceColor.needsUpdate=!0)};let Xg=Nt(256,128,(de,tt,Ut)=>{de.fillStyle="#1f4a1d",de.fillRect(0,0,tt,Ut);for(let pn=0;pn<2600;pn++){let Ti=Math.random()*tt,Yn=Math.random()*Ut,Bt=.72+Math.random()*.5+(1-Yn/Ut)*.25,sn=4+Math.random()*5;de.fillStyle=`rgb(${46*Bt|0},${98*Bt|0},${40*Bt|0})`,de.save(),de.translate(Ti,Yn),de.rotate(Math.random()*6.283),de.beginPath(),de.ellipse(0,0,sn/2,sn/4,0,0,7),de.fill(),de.restore()}},{aniso:8}),ll=new $i(new mi(1,1,1),new $e({map:Xg,roughness:1}),xe?200:100),la=0;for(let de=-70;de<140&&la<100;de+=2.1){let tt=Math.abs(Math.sin(de*12.9)),Ut=1.1+tt*.5;pe.compose(Fe(40.5+tt*.3,de,Ut/2),ln,new I(2.3,Ut,1.4+tt*.4)),ll.setMatrixAt(la++,pe)}if(xe)for(let de=-70;de<140&&la<200;de+=2.1){let tt=Math.abs(Math.sin(de*17.3)),Ut=1.1+tt*.5;pe.compose(Fe(-40.5-tt*.3,de,Ut/2),ln,new I(2.3,Ut,1.4+tt*.4)),ll.setMatrixAt(la++,pe)}ll.count=la,fe.add(ll);let Yg=Nt(2048,256,(de,tt,Ut)=>{let pn=(Bt,sn,Bn,Gi)=>{for(let ni of[-tt,0,tt])de.fillStyle=Gi,de.beginPath(),de.arc(Bt+ni,sn,Bn,0,7),de.fill()},Ti=(Bt,sn,Bn,Gi,ni,sh,ca)=>{let Ci=Bt;for(let Vi=0;Vi<ca;Vi++){let Cr=Vi/ca*tt,Hs=Bn+Math.random()*(Gi-Bn);Ci+=(Math.random()-.5)*sn,Ci=Math.max(Bt-sn*2,Math.min(Bt+sn*2,Ci)),pn(Cr,Ci+Hs,Hs,ni),de.fillStyle=ni,de.fillRect(Cr-Hs,Ci+Hs,2*Hs,Ut),pn(Cr-Hs*.25,Ci+Hs*.7,Hs*.55,sh)}};Ti(70,10,12,24,"#7fa596","rgba(150,185,165,.55)",150),Ti(112,12,10,22,"#3f6d43","rgba(110,160,90,.45)",190);for(let Bt=0;Bt<2600;Bt++){let sn=128+Math.random()*(Ut-128),Bn=6+Math.random()*11,Gi=(sn-128)/(Ut-128),ni=(.7+Math.random()*.45)*(1-.35*Gi);pn(Math.random()*tt,sn,Bn,`rgb(${58*ni|0},${102*ni|0},${62*ni|0})`)}for(let Bt=0;Bt<140;Bt++){let sn=Math.random()*tt;for(let Bn of[-tt,0,tt])de.fillStyle="rgba(30,26,20,.5)",de.fillRect(sn+Bn,205+Math.random()*20,2,Ut)}for(let Bt=0;Bt<26;Bt++){let sn=Math.random()*tt,Bn=9+Math.random()*8,Gi=96+Math.random()*30;for(let ni of[-tt,0,tt])de.fillStyle="#3a663f",de.beginPath(),de.ellipse(sn+ni,Gi,Bn*.7,Bn*2.1,0,0,7),de.fill()}let Yn=de.createLinearGradient(0,150,0,Ut);Yn.addColorStop(0,"rgba(40,70,42,0)"),Yn.addColorStop(1,"rgba(40,70,42,.55)"),de.fillStyle=Yn,de.globalCompositeOperation="source-atop",de.fillRect(0,150,tt,Ut-150),de.globalCompositeOperation="source-over"},{repeat:[5,1]}),cl=new Zt({map:Yg,transparent:!0,opacity:.92,side:Dt,depthWrite:!1}),Qd=new Oe(new rn(900,18),cl);Qd.position.copy(Fe(200,45,8)),fe.add(Qd);let th=new Oe(new rn(700,16),cl);th.position.copy(Fe(60,-180,7)),th.rotation.y=Math.PI/2,fe.add(th);let nh=new Oe(new rn(700,16),cl);if(nh.position.copy(Fe(60,262,7)),nh.rotation.y=Math.PI/2,fe.add(nh),xe){let de=new Oe(new rn(900,18),cl);de.position.copy(Fe(-200,45,8)),fe.add(de)}let Xd=new $i(new vi(.03,.03,1.2,5),new $e({color:"#c8ccd0"}),74),qg=0;for(let de=-80;de<140;de+=3)pe.compose(Fe(37.5,de,.6),new Je,new I(1,1,1)),Xd.setMatrixAt(qg++,pe);fe.add(Xd);let $g=new js(new Wt().setFromPoints([Fe(37.5,-80,1.2),Fe(37.5,140,1.2)]),new Js({color:"#d8dce0",transparent:!0,opacity:.7}));fe.add($g);let hl=new Oe(new mi(3,2,3),new $e({color:"#1f5fd6",roughness:.8}));hl.position.copy(Fe(41.5,30,1)),hl.castShadow=!0,b.push(hl),fe.add(hl);let ih=new Oe(new zr(2.4,1.2,4),new $e({color:"#2a6ae0",roughness:.8}));ih.position.copy(Fe(41.5,30,2.6)),ih.rotation.y=Math.PI/4,fe.add(ih)}let ze=new mc("#c4d0e6","#1e3a22",.6);i.add(ze);let Se=new sr("#fff4dc",1.7);Se.position.copy(Fe(66,-36,41)),Se.target.position.copy(Fe(0,20,0)),i.add(Se,Se.target),Se.castShadow=!0,Se.shadow.mapSize.set(2048,2048),Se.shadow.bias=-4e-4,Se.shadow.normalBias=.04;{let R=Se.shadow.camera;R.left=-50,R.right=50,R.top=48,R.bottom=-48,R.near=10,R.far=190,R.updateProjectionMatrix()}let Ye=new sr("#eef0ff",1);Ye.position.copy(Fe(-66,141,41)),Ye.target.position.copy(Fe(0,30,0)),i.add(Ye,Ye.target);let Ke=new sr("#fff4dc",.55);Ke.position.copy(Fe(-66,-36,41)),Ke.target.position.copy(Fe(0,10,0)),i.add(Ke,Ke.target);for(let R of[Ye,Ke]){R.shadow.mapSize.set(1536,1536),R.shadow.bias=-5e-4,R.shadow.normalBias=.04;let Q=R.shadow.camera;Q.left=-50,Q.right=50,Q.top=48,Q.bottom=-48,Q.near=10,Q.far=190,Q.updateProjectionMatrix()}let Be={v:new I,M:new it,H:54},Rt=(R,Q)=>{let J=R.shadow.camera;J.position.copy(R.position),J.lookAt(R.target.position),J.updateMatrixWorld(!0),Be.M.copy(J.matrixWorld).invert();let Y=1e9,pe=-1e9,Ne=Math.max(-6,Q-45),gt=Math.min(111,Q+45);for(let[bt,ln,Ue]of[[-34,Ne,0],[34,Ne,0],[-34,gt,0],[34,gt,0],[-34,Ne,3],[34,Ne,3],[-34,gt,3],[34,gt,3]])Be.v.copy(Fe(bt,ln,Ue)).applyMatrix4(Be.M),Y=Math.min(Y,Be.v.y),pe=Math.max(pe,Be.v.y);let dt=Be.H/R.shadow.mapSize.y,vt=Math.round((Y+pe)/2/dt)*dt;J.bottom=vt-Be.H/2,J.top=vt+Be.H/2,J.updateProjectionMatrix()},Gt=R=>{for(let Q of[Se,Ye,Ke])Q.castShadow&&Rt(Q,R)};i.fog=new sc("#0b0f18",90,420);let Ft=yM(),hn={venue:"",wx:""},It=R=>{let Q=R.venue||"night",J=R.wx||"clear";if(_r(R.ta?R.ta[2].shirt:ei.h,R.td?R.td[2].shirt:ei.a,Q==="half"?.35:.93),Q===hn.venue&&J===hn.wx)return hn.exposure;Object.assign(hn,{venue:Q,wx:J});let Y=_M(Q,J),pe=Y.sky[1]||df(Y.sky[2],Y.sky[0],.35);if(o.top.value.set(Y.sky[0]),o.mid.value.set(pe),o.bot.value.set(Y.sky[2]),o.uCl.value.set(...Y.cl.slice(0,4)),o.uRelief.value=Y.cl[4],o.uClLit.value.set(Y.clLit),o.uClDark.value.set(Y.clDark),o.uGlow.value.set(Y.glow),o.uLampK.value.set(Y.floods?Y.rain?.3:.22:0,Y.rain?10:18,1),o.uStars.value=Y.stars?1:0,o.uSunOn.value=Y.sun?1:0,o.uSunCol.value.set(Y.sunCol),Ye.castShadow=Ke.castShadow=Y.floods&&yt.high,j.visible=Y.stands,fe.visible=Y.park,G.visible=Y.floods,K.visible=!Y.floods,ze.color.set(Y.hemi[0]),ze.groundColor.set(Y.hemi[1]),ze.intensity=Y.hemi[2],Se.color.set(Y.key[0]),Se.intensity=Y.key[1],Se.position.copy(Fe(...Y.key[2])),Se.target.position.copy(Fe(...Y.key[3])),Se.target.updateMatrixWorld(),Ye.color.set(Y.key2[0]),Ye.intensity=Y.key2[1],Ke.color.set(Y.key3[0]),Ke.intensity=Y.key3[1],i.fog.color.set(Y.fog[0]),i.fog.near=Y.fog[1],i.fog.far=Y.fog[2],h.visible=Y.sun,Y.sun){let Ne=Fe(...Y.key[2]).sub(Fe(...Y.key[3])).normalize();o.uSun.value.copy(Ne),h.position.copy(Ne.multiplyScalar(640)).add(new I(0,-40,0)),h.material.color.set(Y.sunCol),h.scale.setScalar(J==="dusk"?220:140),u.position.copy(h.position),u.material.color.set(Y.sunCol),u.scale.setScalar(J==="dusk"?640:420)}return u.visible=Y.sun,g.color.set(Y.grass),Vm.value=Y.park?.5:1,m.material.color.set(Y.park?"#3a6e33":Y.grass),y.roughness=Y.wet?.6:1,g.roughness=Y.wet?.8:.95,Gm.value=Y.spec,Ft.visible=Y.rain,Ua.uSunE.value.set(Y.key[2][0]-Y.key[3][0],Y.key[2][1]-Y.key[3][1],Y.key[2][2]-Y.key[3][2]).normalize(),Ua.uLit.value.set(Y.night?1:0,Y.rain&&!Y.night?1:0,J==="dusk"&&!Y.night?.62:.7),ve.uRoof.value.set(Y.night?.3:J==="dusk"?.42:Y.rain?.55:.62,Y.night?1.6:0),hn.rim=Y.rim,hn.exposure=Y.exposure},Ge=null,Ei=0,xt="",Un=-1,Us=R=>{xt=R,Un=-1},Xn=(R,Q)=>{Q!=null&&Gt(Q),xt&&Un<0&&(Un=R);let J=xt?R-Un:-1;if(Ee.U.uGoalT.value=xt==="goal"?J:-1,Ee.U.uMissT.value=xt==="miss"?J:-1,J>7&&(xt=""),R-ol>6&&(ol=R,sa++,$.offset.x=sa%5/5,Mr.forEach(Y=>Y.material=Zr[(Y.userData.i+sa)%5])),Ge&&R-Ei>.07&&(Ge.visible=!1,Ge=null),!Ge&&G.visible&&j.visible&&Math.random()<.008){let Y=At[Math.floor(Math.random()*At.length)];Y&&(ei.full>=.9||Y.ph.r<.4)&&(Ge=Y,Ge.visible=!0,Ei=R)}Ft.visible&&(Ft.material.uniforms.t.value=R),Ee.U.uTime.value=R,o.uTime.value=R,ce.uTime.value=R,ce.uGoalT.value=Ee.U.uGoalT.value},Os=EM(r),yt={high:!0,sshadow:!0},Si=(R,Q)=>{R.shadow.mapSize.x!==Q&&(R.shadow.mapSize.set(Q,Q),R.shadow.map&&(R.shadow.map.dispose(),R.shadow.map=null))},Er=R=>{Object.assign(yt,R),Si(Se,yt.high?(yt.mapPx||0)>=2400?4096:(yt.mapPx||0)>=900?3072:2048:1024),Ye.castShadow=Ke.castShadow=G.visible&&yt.high,Ee.U.uMove.value=yt.high?1:0,C.visible=yt.high,zm.value=yt.high?1:0,Pe(!!yt.high),R.sat!=null&&(pf.value=R.sat);for(let Q of Os.bars.concat(b))Q.castShadow=yt.sshadow};return It(e),{group:r,goal:Os,lights:E,recolor:sl,setVenue:It,tick:Xn,rain:Ft,setFlashes:R=>{At.length=0,At.push(...R)},setGfx:Er,key:Se,uSat:pf,react:Us,view:R=>{z.uViewH.value=R},get venue(){return hn.venue},get rim(){return hn.rim}}}function EM(i){let e=new $e({color:"#f8f8f8",roughness:.4}),t=.06,n=[],s=(v,C,b=t)=>{let P=Fe(...v),D=Fe(...C),M=P.distanceTo(D),x=new Oe(new vi(b,b,M,10),e);return x.position.copy(P).add(D).multiplyScalar(.5),x.quaternion.setFromUnitVectors(new I(0,1,0),D.clone().sub(P).normalize()),x.castShadow=x.receiveShadow=!0,i.add(x),n.push(x),x};s([-3.66,0,0],[-3.66,0,2.5]),s([3.66,0,0],[3.66,0,2.5]),s([-3.72,0,2.44],[3.72,0,2.44]),s([-3.66,-2,0],[-3.66,-1.6,2.2],.035),s([3.66,-2,0],[3.66,-1.6,2.2],.035),s([-3.66,-1.6,2.2],[3.66,-1.6,2.2],.03),s([-3.66,-2,0],[3.66,-2,0],.03),s([-3.66,0,2.44],[-3.66,-1.6,2.2],.03),s([3.66,0,2.44],[3.66,-1.6,2.2],.03);let r=[],o=[],a=(v,C)=>{r.push(v,C)},l=24,c=8,h=6,u=(v,C)=>[v,-2+.4*C,2.2*C];for(let v=0;v<=l;v++){let C=-3.66+7.32*v/l;for(let b=0;b<c;b++)a(u(C,b/c),u(C,(b+1)/c))}for(let v=0;v<=c;v++)for(let C=0;C<l;C++)a(u(-3.66+7.32*C/l,v/c),u(-3.66+7.32*(C+1)/l,v/c));let f=(v,C)=>[v,-1.6*C,2.44-.24*C];for(let v=0;v<=l;v++){let C=-3.66+7.32*v/l;for(let b=0;b<h;b++)a(f(C,b/h),f(C,(b+1)/h))}for(let v=1;v<h;v++)for(let C=0;C<l;C++)a(f(-3.66+7.32*C/l,v/h),f(-3.66+7.32*(C+1)/l,v/h));let d=6,g=8,A=(v,C,b)=>[v,-2*C+.4*C*b,b*(2.44-.24*C)];for(let v of[-3.66,3.66]){for(let C=1;C<=d;C++){let b=C/d;for(let P=0;P<g;P++)a(A(v,b,P/g),A(v,b,(P+1)/g))}for(let C=1;C<=g;C++){let b=C/g;for(let P=0;P<d;P++)a(A(v,P/d,b),A(v,(P+1)/d,b))}}let m=new Float32Array(r.length*3);r.forEach((v,C)=>{let b=Fe(...v);m[C*3]=b.x,m[C*3+1]=b.y,m[C*3+2]=b.z,o.push(v)});let p=new Wt;p.setAttribute("position",new $t(m,3));let y=new Hr(p,new Js({color:"#ffffff",transparent:!0,opacity:.32,depthWrite:!1}));return i.add(y),{net:y,billow:(v,C,b)=>{let P=p.attributes.position.array;for(let D=0;D<o.length;D++){let M=o[D];if(M[1]>-1.59||M[1]<-2.01)continue;let x=v?v*Math.exp(-(((M[0]-C)/1.4)**2)-((M[2]-b)/1.1)**2):0,T=Fe(M[0],M[1]-x,M[2]);P[D*3]=T.x,P[D*3+1]=T.y,P[D*3+2]=T.z}p.attributes.position.needsUpdate=!0,y.material.opacity=v?.45:.32},bars:n}}var Ec=[1,1.25,1.5,2,2.5,3];function gf(i,e){let t=Math.max(0,Ec.filter(s=>s<=Math.max(1,e||1)+.01).length-1),n=Ec.findIndex(s=>Math.abs(s-(i||0))<.01);return n<0&&(n=Ec.indexOf(2)),n=Math.min(n,t),{i:n,top:t,cap:t,floor:0,lite:!1,n:0,t:0,skip:0,down:null,helped:!1,last:null,get pr(){return Ec[this.i]},tick(s){if(!(!(s>0)||s>1.2)){if(this.skip<1.5){this.skip+=s;return}this.n++,this.t+=s}},next(){let s=this.t>=2&&this.n>=6?this.n/this.t:null;if(this.n=0,this.t=0,this.skip=0,s==null)return!1;this.last=s;let r=this.i,o=this.lite;if(this.down){let a=this.down;if(this.down=null,s<a.fps*1.1)return this.i=a.from,this.floor=a.from,this.cap=a.cap,this.i!==r;this.helped=!0}return s<40&&this.i>this.floor?(this.down={from:this.i,fps:s,cap:this.cap},this.cap=this.i-1,this.i--):s<30&&this.i===0&&(this.helped||this.top===0)?this.lite=!0:s>=55&&this.i<this.cap&&this.i++,this.i!==r||this.lite!==o}}}var Ha=class extends Rs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Ff(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=rr.extractUrlBase(e);o=rr.resolveURL(c,this.path)}else o=rr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ba(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$m){try{o[_t.KHR_BINARY_GLTF]=new Uf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Qf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case _t.KHR_MATERIALS_UNLIT:o[u]=new _f;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[u]=new Of(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[u]=new Hf;break;case _t.KHR_MESH_QUANTIZATION:o[u]=new zf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function SM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yf=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Tn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new sr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ac(h),c.distance=u;break;case"spot":c=new gc(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ls(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},_f=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return Zt}extendParams(e,t,n){let s=[];e.color=new me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,un))}return Promise.all(s)}},Mf=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},bf=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ze(a,a)}return Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Sf=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,un)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Tf=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(a[0],a[1],a[2],Tn),Promise.all(r)}},Rf=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(a[0],a[1],a[2],Tn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,un)),Promise.all(r)}},If=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Bf=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Nf=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},kf=class{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Ff=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Ni.TRIANGLES&&c.mode!==Ni.TRIANGLE_STRIP&&c.mode!==Ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let A=new it,m=new I,p=new Je,y=new I(1,1,1),_=new $i(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),_.setMatrixAt(v,A.compose(m,p,y));for(let v in l)if(v==="_COLOR_0"){let C=l[v];_.instanceColor=new Ai(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Kt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},$m="glTF",Oa=12,Qm={JSON:1313821514,BIN:5130562},Uf=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$m)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Oa,r=new DataView(e,Oa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Qm.JSON){let c=new Uint8Array(e,Oa+o,a);this.content=n.decode(c)}else if(l===Qm.BIN){let c=Oa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Of=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Vf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Vf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=zo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let A=d.attributes[g],m=l[g];m!==void 0&&(A.normalized=m)}u(d)},a,c,Tn,f)})})}},Hf=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},zf=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},Sc=class extends tr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,A=g-c,m=-2*d+3*f,p=d-f,y=1-m,_=p-f+u;for(let v=0;v!==a;v++){let C=o[A+v+a],b=o[A+v+l]*h,P=o[g+v+a],D=o[g+v]*h;r[v]=y*C+_*b+m*P+p*D}return r}},TM=new Je,Gf=class extends Sc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return TM.fromArray(r).normalize().toArray(r),r}},Ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xm={9728:Wn,9729:Gn,9984:Zu,9985:ba,9986:vo,9987:Pi},Ym={33071:ys,33648:Ca,10497:Kn},Af={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},or={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},CM={CUBICSPLINE:void 0,LINEAR:Po,STEP:Ro},vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ns})),i.DefaultMaterial}function Gr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ls(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function PM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function IM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function LM(i){let e,t=i.extensions&&i.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xf(t.attributes):e=i.indices+":"+xf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xf(i.targets[n]);return e}function xf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function DM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var BM=new it,Qf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new SM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Ps(this.options.manager):this.textureLoader=new vc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ba(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Gr(r,a,s),Ls(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(rr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Af[s.type],a=zo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new $t(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Af[s.type],c=zo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,A,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(y);_||(A=new c(a,p*d,s.count*d/h),_=new ko(A,d/h),t.cache.add(y,_)),m=new Or(_,l,f%d/h,g)}else a===null?A=new c(s.count*l):A=new c(a,f,s.count*l),m=new $t(A,l,g);if(s.sparse!==void 0){let p=Af.SCALAR,y=zo[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,C=new y(o[1],_,s.sparse.count*p),b=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new $t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,D=C.length;P<D;P++){let M=C[P];if(m.setX(M,b[P*l]),l>=2&&m.setY(M,b[P*l+1]),l>=3&&m.setZ(M,b[P*l+2]),l>=4&&m.setW(M,b[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Xm[f.magFilter]||Gn,h.minFilter=Xm[f.minFilter]||Pi,h.wrapS=Ym[f.wrapS]||Kn,h.wrapT=Ym[f.wrapT]||Kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wn&&h.minFilter!==Gn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(A){let m=new Sn(A);m.needsUpdate=!0,f(m)}),t.load(rr.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ls(u,o),u.userData.mimeType=o.mimeType||DM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Da,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Js,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return $e}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let u=s[_t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Tn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,un)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Dt);let h=r.alphaMode||vf.OPAQUE;if(h===vf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===vf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Zt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ze(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Zt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Zt){let u=r.emissiveFactor;a.emissive=new me().setRGB(u[0],u[1],u[2],Tn)}return r.emissiveTexture!==void 0&&o!==Zt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,un)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ls(u,r),t.associations.set(u,{materials:e}),r.extensions&&Gr(s,u,r),u})}createUniqueName(e){let t=tn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return qm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=LM(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=qm(new Wt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?RM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let A=h[d],m=o[d],p,y=c[d];if(m.mode===Ni.TRIANGLES||m.mode===Ni.TRIANGLE_STRIP||m.mode===Ni.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Fo(A,y):new Oe(A,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ni.TRIANGLE_STRIP?p.geometry=hf(p.geometry,yc):m.mode===Ni.TRIANGLE_FAN&&(p.geometry=hf(p.geometry,Fa));else if(m.mode===Ni.LINES)p=new Hr(A,y);else if(m.mode===Ni.LINE_STRIP)p=new js(A,y);else if(m.mode===Ni.LINE_LOOP)p=new cc(A,y);else if(m.mode===Ni.POINTS)p=new hc(A,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&IM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ls(p,r),m.extensions&&Gr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Gr(s,u[0],r),u[0];let f=new qt;r.extensions&&Gr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xn(Tm.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Bo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ls(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new it;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oc(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],A=d.target,m=A.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;A.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(A))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],A=u[3],m=u[4],p=[];for(let y=0,_=f.length;y<_;y++){let v=f[y],C=d[y],b=g[y],P=A[y],D=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let M=n._createAnimationTracks(v,C,b,P,D);if(M)for(let x=0;x<M.length;x++)p.push(M[x])}return new pc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,BM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new La:c.length>1?h=new qt:c.length===1?h=c[0]:h=new Kt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ls(h,r),r.extensions&&Gr(n,h,r),r.matrix!==void 0){let u=new it;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new qt;n.name&&(r.name=s.createUniqueName(n.name)),Ls(r,n),n.extensions&&Gr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof ii||f instanceof Sn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];or[r.path]===or.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(or[r.path]){case or.weights:c=Ss;break;case or.rotation:c=Ts;break;case or.position:case or.scale:c=Cs;break;default:switch(n.itemSize){case 1:c=Ss;break;case 2:case 3:default:c=Cs;break}break}let h=s.interpolation!==void 0?CM[s.interpolation]:Po,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+or[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ts?Gf:Sc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function NM(i,e,t){let n=e.attributes,s=new Li;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let h=Wf(zo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let A=Wf(zo[f.componentType]);l.multiplyScalar(A)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new pi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function qm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Vf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return wt.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Ls(i,e),NM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?PM(i,e.targets,t):i})}function Km(i){let e=new Map,t=new Map,n=i.clone();return Zm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zm(i.children[n],e.children[n],t)}var jm=["hipL","hipR","kneeL","kneeR","ankleL","ankleR","toeL","toeR","spine1","spine2","chest","neck","headTop","shL","shR","elbL","elbR","wrL","wrR","handL","handR"],eg={walk:{n:36,stride:1.408,v:1.261,ank:.0747,d:"AADbAwAAGACc/2kAHgCS/67/xv8J/kUA9AAl/sD/+P6F/CAAbwF5/L7/bP9Q/BwA7gGR/K//BwBxAAYAHADgAAgALABRAQEAIwCwAQAAPwBuAvf/KwCWAbkA+f91AT7/JQCFAAAB2P9NAFT/kwDg/xsBEACP/zb/ygCN/ykBLAAx/yj/AQDZA/z/FwCb/2gAHgCT/63/vP8K/kgA+AAo/sP/0/6V/CkAWQF2/Mn/Q/9Y/CEA2gGA/Lv/BwBxAAYAHADgAAkALABRAQEAJACwAQAAQABuAvf/KgCWAbkA+v91AT//JACFAAAB2P9NAFX/kgDg/x0BDgCP/zn/ygCN/ysBKAAw/yr/BgDZA/j/GACc/2kAHwCT/67/uP8M/ksA/QAr/sf/uf6k/DIAOQFy/M//If9c/CUAuwFr/Mn/BgBxAAYAGgDgAAkAKgBRAQIAIQCwAQEAPwBuAvj/KACWAboA9/91AT//IQCFAP8A1f9NAFb/jQDf/x0BBwCO/zr/wwCM/ywBIAAv/yz/CwDeA/X/GQCY/2UAIACW/6r/wf8G/ksA+gAs/sf/ov63/D0AHAFw/M//+/5f/CYAnQFa/NL/BgBxAAYAGQDgAAgAKABRAQAAHwCxAf//PgBuAvb/JgCXAbgA9f90AT7/HQCFAPoA1f9MAFT/hgDd/xgBBACM/zn/ugCJ/ycBGwAs/yv/EQDhA/L/GwCY/2QAIACX/6n/2/8B/k8A9gAr/sj/nv7N/EQA9wBu/NL/3v5k/CIAdAFN/Nj/BQBxAAYAFwDgAAgAJABSAQAAGwCxAf//OwBvAvb/IQCXAbgA8P90AT7/FQCEAPYA0v9MAFT/eQDZ/xQB//+M/zj/qgCD/yQBFQAr/yr/FQDlA+3/HQCW/2IAIQCZ/6f//f/7/VcA7gAo/sz/rP7f/EwA0ABs/Nn/zP5p/CYASwFF/OP/BABxAAcAFgDgAAgAIwBSAQEAGACxAQAAOABvAvj/HwCXAbkA7/91AT//DACDAPMA0v9MAFT/bQDW/xIBAACM/zj/nQB//yEBFwAs/yr/FADfA+r/HgCT/14AIQCc/6P/DwD3/V0A5wAo/tD/pv76/EoAsABu/OH///6j/DgAKgFC/Oz/BQBxAAcAFgDgAAgAIgBSAQEAFwCxAQEAOABvAvn/HACWAboA7/91AT//BACCAPEA1v9MAFD/YADS/w0BBQCN/zX/jgB6/xwBHQAt/yf/FQDpA+f/HwCS/1wAIACe/6L/PwD2/WUAzQAe/tP/yP4Q/UgAiABm/Of/Ev+v/CkAAQE3/PL/BABxAAcAFgDgAAcAIgBSAQIAFgCxAQIANwBvAvr/GQCUAbsA8f94AUD//v+AAO8A3P9OAE3/WADO/wkBDwCQ/zH/hQB1/xcBKQAw/yP/FADxA+X/IACS/1sAIACf/6D/eAD+/WwAuQAX/tX/Df8E/U8AYQBi/Or/JP+K/DIA2gAz/PP/BABxAAcAFgDgAAgAIgBSAQMAGACxAQMAOgBvAvz/GQCTAb0A9P95AUD/+/9+AOwA5P9PAEr/UQDK/wUBHQCS/y3/fABw/xEBOQAz/x7/EQD0A+P/IQCR/1oAIACg/6D/mwAG/m8AqAAS/tj/O//+/E4APgBh/O3/ZP+G/DwAtgAx/PX/BABxAAcAFgDgAAgAIQBSAQQAFwCxAQUAOwBuAv//FgCRAb4A9f96AUH/9f98AOgA6v9QAEf/RwDG/wEBKQCV/yn/cABr/w0BSQA4/xr/DgDzA+P/IQCR/1oAHwCg/5//uAAQ/m8AmAAN/tn/av/y/E4AGABi/O3/o/+B/EEAkQAy/PT/BABxAAYAFQDgAAcAIABSAQUAFgCxAQYAPABuAgAAEgCRAb8A9v97AUH/7v97AOMA8f9RAEL/PADD//oANwCZ/yT/YgBn/wYBWgA9/xT/CwDyA+P/IgCQ/1gAHwCh/57/1AAa/mwAhwAK/tj/pf/a/E8A9v9j/O7/8/92/EgAbwAz/PT/BABxAAYAFgDgAAcAIQBSAQUAFwCxAQcAPQBuAgIAEACPAb8A+f99AUH/6v95AOAA+P9SAD7/NADA//UARwCd/yD/WQBj/wABbgBD/xD/CADwA+T/IgCP/1cAHgCi/53/6AAj/mcAdAAG/tf/5v+//FEA0/9l/O7/QwBo/E4ASwA0/PL/BABxAAUAFgDgAAYAIQBSAQUAFwCxAQcAPgBuAgIADQCOAb8A/P9+AUH/4v94ANwA//9TADn/KgC+/+8AVwCj/xr/TgBg//kAhABM/wv/BQDvA+b/IwCO/1YAHACi/5z/9QAp/mEAXwAD/tT/IwCl/FUAsP9o/O3/jQBf/FYAKAA2/PD/BABxAAUAFgDgAAQAIgBSAQQAGACxAQYAPwBvAgMADQCNAb4A//9/AUD/3v94ANgABwBVADP/JAC8/+kAZwCo/xb/RwBe//IAlwBS/wf/AQDsA+f/IwCO/1UAGwCj/5z//QAs/lwASgAA/tP/agCN/FkAjf9r/Oz/3gBZ/F0ABQA5/O7/BQBxAAQAFwDgAAQAJABSAQQAGgCxAQcAQQBuAgMADgCNAb4AAwCAAUD/2v93ANUADwBWAC//HQC6/+QAdgCu/xL/PwBc/+sAqgBa/wP//v/qA+j/IgCN/1UAGgCj/5v/+wAr/lYALwD+/dH/tQB3/GAAaP9t/Ov/MAFX/GQA3/87/O3/BQBxAAQAGADgAAMAJQBSAQQAGwCxAQcAQgBuAgQADgCMAb4ABwCAAUD/1v93ANMAFQBXACz/FAC4/98AhAC0/w//MwBZ/+UAuwBi/wH//v/qA+r/IgCN/1QAGACj/5v/8gAl/lAAEgD9/c7/9gBs/GIARP9w/Or/dQFg/GMAuv87/Ov/BQBxAAQAGADgAAMAJQBSAQQAHACxAQcAQQBuAgQADQCMAb4ACACBAUD/0P94ANEAHQBYACn/DgC4/9wAkAC4/w3/LQBZ/+IAyQBn//7+/f/mA+z/IgCM/1MAFwCj/5r/7AAg/k0A+f///cv/MAFt/GAAIP92/Oj/rwF0/F4Alf8//Oj/BgBxAAQAGADgAAMAJgBSAQQAHACxAQYAQQBuAgQADQCMAb4ACQCBAT//zf94AM8AIwBYACf/BwC3/9kAmQC7/wr/JABX/98A1QBt//v+/v/jA+//IgCM/1MAFQCj/5r/5gAd/kwA5////cj/TwFx/FcA/f6A/OT/zAGF/FcAcP9F/OT/BgBxAAQAGADgAAIAJgBSAQMAHACxAQYAPwBvAgMADQCMAb0ACQCAAT7/y/95AMwAJABYACb/BQC4/9cAnAC9/wj/IgBY/90A2ABv//n+///fA/P/IQCM/1QAFgCj/5v/4wAc/kkA2/8A/sf/SAFu/E0A2f6Q/N3/xgF+/E4AR/9N/N//BgBxAAMAGADgAAIAJgBSAQMAHACxAQUAPwBvAgIADQCMAb0ACgCAAT7/yv95AMoAJwBYACb/+/+2/9QAoAC+/wf/FABU/9kA3QBw//j+AwDdA/f/IgCN/1QAGACj/5v/5QAd/kMA1/8B/sT/LAFp/EAAvP6j/NX/qwFv/D8AIv9U/Nr/BQBxAAMAFgDgAAIAIwBSAQIAGgCxAQQAOwBvAgAACQCNAbwACACAAT3/xv96AMgAJQBYACX/9f+2/9MAnQC8/wb/DQBU/9gA2gBv//b+CwDfA/3/IgCP/1cAGgCh/53/4gAe/kAA2f/+/cL/DwFn/DsAof65/M3/jAFa/C0A+P5b/Nb/AwBxAAMAEwDhAAEAHwBSAQEAEwCxAQMANQBvAv7/AwCOAbsABAB/ATz/w/96AMcAIgBXACb/7v+1/9IAlwC5/wX/BABS/9gA0QBr//T+EwDgAwEAIgCS/1oAHQCf/6D/3gAf/kIA8v/5/cD/7wBm/DkAm/7S/Mf/agFM/CYA1f5h/NH/AQBxAAMAEADhAAMAGQBTAQIADQCyAQQALwBvAv7//P+OAbsA/v9+ATz/v/95AMgAGgBVACr/6P+0/9QAigC1/wf//P9R/9sAwgBk//X+GADiAwUAIgCS/1sAHgCe/6H/2QAc/kIAFgD2/bv/yQBj/DMArP7o/MP/QgFH/CAAwP5r/Mz/AQBxAAMADgDhAAMAFwBTAQIACQCxAQQAKwBvAvz/+f+OAbsA+/9+AT3/vv95AMkAFABVAC7/6P+0/9kAfgCx/wn//f9R/+EAswBf//b+GgDmAwgAJQCW/14AHgCc/6P/ygAY/kEAQgD1/bj/oQBh/C0AyP78/MH/GgFC/BoAuv59/MP/AQBxAAMADwDhAAQAFwBTAQMACQCxAQUAKABwAvz/+/+OAbwA+f99AT7/v/95AMwADQBUADP/6/+1/94AcgCt/w7/AgBT/+cApQBZ//v+GQDoAwoAJACZ/2IAHwCZ/6f/ugAV/j8AbgD4/bn/eQBh/CgA6v4N/cb/8gBA/BcA3f6O/L//AABxAAMADgDhAAUAGABTAQQACgCxAQUAKABwAv3///+PAb4A9v99AT//yP95ANIACQBTADj/9f+1/+UAaACo/xT/DABT/+4AlwBS/wL/GQDrAwsAJACa/2MAIQCY/6j/qAAR/j0AlAAA/rj/UwBg/CQAE/8S/cz/zAA+/BUAG/+T/L7/AABxAAQADgDhAAYAFwBTAQQACgCxAQUAKABwAv3/AQCPAb0A8/98AT//zf96ANcABgBSADz/+/+2/+oAXgCj/xj/EwBU//QAigBM/wb/FwDuAwwAIwCa/2MAIgCY/6j/lQAL/joAtgAL/rj/LwBf/CIAQv8I/c//qAA7/BQAWf+M/MH/AABxAAQADgDhAAYAFwBTAQQACwCxAQUAKgBwAv3/AwCQAb0A8f97AT//1f96ANwAAABRAED/CgC5//MAUwCg/x3/JQBY//8AfABH/wv/EwDtAwwAJACa/2MAIQCZ/6j/iAAI/jgA1AAY/rr/DQBh/B8AeP/2/ND/hQA7/BUApv+A/MP/AABxAAQADwDhAAYAGABTAQQACwCxAQQALABvAvz/BgCRAb0A7v96AUD/3v97AOIA9/9QAET/GwC8//wARgCc/yL/OQBd/woBbQBC/xH/EADqAwwAIwCb/2QAIQCX/6n/dgAF/jcA7QAk/rv/6P9k/B0AtP/c/ND/YAA9/BQA+/9z/MP/AQBxAAQADwDhAAYAGABTAQMADACxAQMALQBvAvr/CQCSAbwA7f95AT//5P98AOgA8P9PAEb/JgDA/wEBPACZ/yX/RwBh/w4BYQA//xX/DADmAwwAIgCc/2UAIgCX/6r/ZgAD/jcAAQEv/rz/yf9o/BwA+P/B/NL/QQA//BQAUwBp/MH/AQBxAAUAEADhAAcAGwBSAQIADwCxAQIALwBvAvr/DwCTAbwA7f94AT//7/9+AO4A6/9OAEj/PADG/woBNACX/yn/YgBq/xgBWAA8/xn/CQDlAwsAIQCc/2YAIgCW/6v/TgAB/jgADgE2/rz/o/9r/BsAQQCk/NH/GwBC/BUAqQBd/Lr/AwBxAAUAEwDgAAcAHwBSAQIAEwCxAQIAMgBvAvr/FQCUAbsA7/94AT//+f+AAPQA5v9OAEv/TgDL/w8BLQCW/yz/eQBx/x0BUAA6/xz/BQDjAwoAHwCc/2cAIQCV/6z/NQAA/joAFAE6/r3/gv9u/BsAjgCM/M//+v9E/BYA/wBV/LP/BABxAAUAFQDgAAcAIQBSAQIAFwCxAQIANQBvAvn/GgCUAbsA8f93AT//AQCBAPkA4P9NAE3/XQDQ/xUBJQCV/y7/iwB4/yMBRwA4/x//AwDjAwkAHgCc/2gAHwCU/63/FwAA/jwAEQE4/r3/Yv9v/BoA3gB6/Mn/2f9E/BYAVAFQ/Kz/BABxAAUAFwDgAAcAJQBSAQEAGgCxAQAAOABvAvj/IACVAbkA8/92AT7/DgCDAPwA3P9NAE//bwDW/xgBIACU/zH/oAB//yYBQgA4/yH/AQDhAwYAHACb/2cAHQCU/6z/9/8B/j4ACAEz/r//O/9z/BsAJwF1/MT/sv9H/BgAowFb/Kr/BgBxAAUAGQDgAAcAKABRAQAAHwCxAQAAOwBvAvf/JACVAbkA9f92AT7/FgCEAP4A3P9NAFH/fgDa/xoBGwCS/zL/sQCF/ygBOgA1/yP/AADeAwQAGgCc/2kAHgCT/67/1/8G/kIA/QAr/sD/F/97/BwAWwF3/L//jf9L/BkA2wF//Kn/BgBxAAUAGgDgAAcAKgBRAQAAIACwAQAAPABvAvf/KACWAbkA9/91AT7/HgCFAP8A2/9NAFL/iQDd/xsBFQCQ/zT/vwCK/ykBMgAy/yX/"},jog:{n:36,stride:2.303,v:2.879,ank:.1009,d:"AAAPBAAAHwCc/2EAGQCQ/7D/t/8U/lIAsAAT/s7/Ff50/XEAuQBa/PT/8P37/FwAMgEf/O7/FwB5AP//PADvAPv/XQBnAez/XwDGAez/XgCHAuf/ZgCvAaUAMQCXATr/7f+rAO8AXv+9AGH/tABvALUALQB8AF3/GAFQAJgAlABbAFv//P//A///IACa/18AGgCR/6//1/8M/lUAsgAV/tH/Jv6e/XcAhABf/P//9v0o/WgA/wAn/Pf/GAB5AP//PwDuAPr/YQBmAev/YwDFAer/ZACGAub/ZwCvAaQANwCVATj/5f+vAO8Abv+yAFr/qgBlALsAPwB5AFv/DAFAAKIAqABcAFv/+f/uA/3/IgCZ/14AGwCT/63//v8G/lwAsQAW/tf/RP7C/XoARwBr/AUACv5Q/XEAwAAw/Pr/GQB5AP//QADuAPn/YwBlAen/ZQDEAej/ZwCFAuP/aACwAaIAOwCTATb/3P+0AOsAgP+kAFL/ngBdAMAAVAB1AFj//wAyAKsAvgBdAFv/9P/eA/z/IwCV/1gAGwCX/6j/KgAA/mYApwAY/tr/a/7f/XwAEAB6/AwALv5v/XQAhwA8/Pn/GwB4AP//RADtAPf/aQBkAeb/agDCAeT/bQCDAt//awCwAZ4ARQCQATL/1f+4AOQAmv+UAEb/lABVAMMAcABzAFT/8wAjALIA2wBiAFv/7P/UA/z/IACR/1QAGgCb/6P/XQAB/nQAkgAV/tn/nP7r/XoA2v+F/BAAYP57/XIATwBH/Pj/HQB4AP//SADrAPX/bgBiAeT/bwDBAd//cwCCAtr/bgCxAZoATQCMAS7/zf++ANoAt/+EADn/iABPAMQAjwBzAFD/5QAYALgA+wBqAFz/5//UA/3/HwCS/1UAGQCZ/6T/jQAN/n0AcgAL/tf/zf7n/XUAof+I/BEAmP5z/W4AFABH/PX/HgB4AP//SwDrAPb/cgBhAeT/dADAAd7/eACAAtj/bQCxAZoAVwCKAS3/v//FANQA1P94ADP/dwBPAMUArAB4AFL/0wAUAL4AGAF4AGL/4f/XA/3/HQCR/1QAGACa/6T/uAAc/oUASwAD/tb//P7W/XEAaP+L/BAA1P5d/WkA2P9F/PT/IAB3AP//TQDqAPX/dABgAeT/dgC/Ad//fACAAtb/ZgCyAZoAYgCIASz/rf/MAM4A5f9zADL/ZQBUAMMAuwCHAFb/wQAYAL4AJwGRAGj/3v/eA///HACP/1MAFwCb/6L/2QAq/ocAIAAB/tb/Jv+7/WkALP+T/A0AFP89/WIAl/9F/PT/IAB3AP7/TQDqAPT/dQBgAeT/dwC/Ad//fACAAtT/XQCzAZgAbACHASr/mv/TAMcA9P9xADH/UwBcAMAAyACWAFr/sAAhALwAMQGpAG//3v/sAwIAGwCO/1IAFwCc/6H/7wA2/oIA9/8B/tT/Tv+Q/WAA9v6c/AUAVP8R/VoAWv9C/PT/IAB3APz/TADqAPL/cwBhAeT/dQDAAd//ewCAAtL/UQC0AZcAdACHASn/hv/ZAL0A//9wAC//QABiALsAzwCjAF//nQAmALkANwG9AHf/4f//AwUAGACO/1IAGACc/6L//wBA/ncA0f8E/tD/gP9X/VYAyf6j/Pv/n//b/FIAHv86/PP/HwB3APv/SwDrAPD/cQBiAeP/cgDBAd7/eACBAtD/RwC0AZQAeACIASj/dP/eALEABgBwACz/LgBlALYA0gCrAGT/iwAoALgAOQHIAH//5v8QBAkAFwCO/1QAGgCb/6P/AwFE/nAAsP8J/sz/sP8g/U0ApP6q/PD/6P+s/EsA5P4y/O//HgB4APr/SADsAO//bQBjAeL/bADCAd7/cgCDAs//OwC2AZIAeACJASf/Y//iAKQACABxACf/HQBnALEA0gCtAGf/eQApALcAOAHKAIf/7f8dBAwAFQCP/1YAHACa/6X/AgFF/moAkP8R/sb/5v/r/EUAg/6y/OL/MgCE/EMAqv4w/OT/HAB4APn/RADtAO3/ZwBlAeH/ZgDEAdz/bACEAs3/MAC3AZAAdwCKASb/U//mAJgABgBzACP/DABoAK0AzwCsAGr/aAAqALcANAHJAI7/9P8pBA4AFACQ/1cAHQCZ/6b/+wBA/mYAdP8Z/sH/HwC7/EAAYv6+/NX/fQBi/D4Adf43/NX/GgB4APj/PwDuAO3/YABmAeL/XwDFAd7/ZwCGAs3/JAC3AY8AdACNASf/Q//pAJAAAgB2AB7/+/9rAKsAygCrAG7/VwAsALkALwHFAJb/+v8xBBEAEgCQ/1gAHQCY/6f/7wA6/mAAYv8g/r//XQCU/D8AP/7S/Mn/xgBM/DsAQ/5K/Mn/GAB5APj/PADvAO3/XABnAeL/WgDGAd//YgCHAs//HAC4AY8AdACNASf/OP/sAIoAAAB4ABn/8f9uAKsAyACnAHH/TQAvALsAKwG/AJ3///80BBEAEQCP/1cAHgCZ/6b/5QAz/lwAWf8l/r7/mAB7/EEAH/7t/L//CQE+/DwAH/5l/MD/GAB5APj/OwDvAO3/WwBoAeT/VwDHAeD/YACHAtH/FwC4AY8AdgCOASn/Mf/tAIkAAAB6ABX/7P9xAKwAxgCkAHX/SQAzAL0AKQG6AKX/AgAzBBIAEQCP/1YAHgCa/6X/3AAs/lkAW/8k/sD/wwBv/EIABP4M/bT/OgE9/EAAA/6E/Lv/GAB5APn/OgDvAO//WgBoAeb/VgDHAeP/XwCHAtP/FAC3AZEAdQCPASv/L//rAIoA//98ABL/6/9yAK4AwwCgAHj/SQA1AMAAJgGyAKz/BgAtBBIAEQCO/1YAHwCb/6X/1QAo/lkAaP8e/sT/1wBr/EMA9f0u/av/UAE+/EYA6v2n/Lv/FwB5APv/OQDwAPP/WQBpAer/VQDHAej/XQCIAtf/FAC3AZYAdACRAS//Lv/qAJAAAAB+ABL/7f90ALMAxACaAH7/TQA5AMUAJgGpALT/BwAhBBEAEgCP/1YAIQCb/6b/0wAn/lsAf/8W/sr/1QBq/EQA8v1U/af/TgE9/EMA2v3Q/Lv/FQB6AP3/NgDwAPb/WABpAe7/VgDIAez/XQCIAtz/FQC2AZsAcwCTATP/MP/oAJcA+/+BABb/8v91ALgAwQCSAIL/UwA8AMgAJAGbALj/CAAQBBAAFACR/1kAJQCa/6j/0wAp/mAAm/8M/s//vwBs/EMA+f2A/aX/NgE6/DsA0v3//Ln/FQB5AP7/OADwAPr/WABpAfP/VgDIAfL/XgCIAuL/FgCzAaIAcQCWATj/Nf/gAKMA9f+GABz/+v9zAL8AvACLAIf/XQA8AM0AIAGOALz/BwD8Aw4AFQCS/1oAJwCa/6n/1wAr/mUAvv8C/tL/kQBz/EIADv6q/av/BwFD/DEA3/0s/bn/FQB5AAAAOADwAP7/WABpAfn/VwDIAfn/YACIAur/GQCxAaoAbgCYAT7/PP/aALEA7/+JACT/BQB0AMcAuACBAIv/aQBBANEAHQF9AL//BgDoAw4AFgCV/10AKgCZ/6z/1QAr/mQA6P/6/c3/VgCA/DwAMP7R/a//zgBT/C0A+v1U/bX/FQB5AAIAOgDwAAIAWwBoAf3/WgDHAf3/YwCIAu7/IACvAbAAbACZAUL/S//RAL4A5f+OAC3/GQB0AMsAsAB0AI3/fwBFANEAFgFoAL3/AgDaAw8AFwCb/2MAKQCT/7L/wQAo/mEAGADw/cH/FgCM/DEAXf7o/bb/jwBf/C0AIv5s/bb/FgB5AAIAPADvAAYAYABnAQIAYADGAQQAaACHAvb/KwCsAbcAbgCaAUj/Zv/DAM4A3v+TADz/NgBvANEAqQBiAI//ngBFANMADwFJALj/+//RAw8AGgCd/2UAJgCR/7T/qQAf/lkATgDy/bX/2f+U/C0Akv7w/b3/UgBl/C4AV/51/bv/GAB5AAIAPwDuAAcAYwBnAQQAZQDFAQgAbQCGAvr/MgCoAbwAbgCdAUv/gf+yANsA0/+bAEf/UwBoANYAmwBTAI7/vABDANMA/wAvALH/8//NAxAAFwCc/2QAJACR/7P/jQAV/lUAgQD+/av/o/+Z/C0Axv7r/cP/GgBn/DAAlv5r/b//GQB5AAEAQQDuAAUAZgBmAQMAaADFAQcAcgCGAvv/OQCnAbwAbQCeAUr/m/+nAN8AxP+kAEz/bwBpANIAigBOAIf/2QBJAMwA7QAkAKX/7v/RAxAAGACc/2UAIgCQ/7P/awAN/lIArQAO/qb/af+f/CwA9v7U/cv/3v9m/DAA0/5Q/cn/GgB5AAIAQwDuAAYAaQBlAQIAawDEAQYAdQCFAvv/RQCnAbwAagCdAUn/tf+gAN4As/+rAEz/igBvAM0AdwBQAID/9QBXAMQA2QAiAJv/6f/bAxAAFwCc/2UAIQCP/7P/RgAI/k8A0AAg/qX/Nf+l/CwAJv+u/dH/pf9j/C0AF/8m/dL/GwB5AAIARQDtAAUAawBlAQAAbgDEAQMAdgCFAvn/UQCmAbsAYgCcAUj/yf+cANwAoP+xAEr/ngB3AMcAZQBUAHr/CQFlALwAxwAlAJL/6f/oAw8AFwCd/2UAIACP/7T/IQAH/k4A5wAt/qz/BP+u/C4AUv98/df/av9f/CoAW//0/Nr/GwB5AAIARADtAAUAaQBlAf7/bADEAQAAdACFAvf/WACnAboAVwCcAUf/1/+aAN0Ajf+4AEn/qwB/AMIAUQBZAHX/FQFyALQAswApAIv/7P/4Aw4AGQCd/2UAHwCP/7T/+/8I/k8A8wA2/rP/1P63/DIAgv9E/d3/Lv9a/CYAp//B/OL/GgB5AAMAQgDuAAUAZgBmAfz/aADFAf7/cACGAvT/XQCoAbkATACcAUf/3/+bAOAAeP+/AEv/sQCFAL4APABfAHH/GgF6AK4AngAvAIT/7P8IBAwAGgCb/2MAHACP/7L/4P8K/lIA+gA9/rz/s/69/DcAvP8K/eP/+v5S/CcA+f+R/On/GgB5AAMAQgDuAAUAZABmAfv/ZgDFAfz/bgCGAvL/YQCpAbcAQwCcAUf/5v+cAOUAaf/EAFD/tQCHALwALABhAG7/HQF9AKgAjgAwAH3/7/8WBAkAGgCa/2EAGQCQ/7D/x/8N/lQA9gA9/sH/m/7A/EEA+P/U/Ob/x/5I/DEATABp/Or/GwB5AAQAQQDuAAUAYgBmAfr/YgDFAfv/aQCGAvD/ZACrAbUAOwCaAUf/7P+fAOsAWv/IAFb/uQCIALsAHQBlAGz/IAF9AKIAfwAzAHf/9/8iBAgAGgCZ/2AAGACR/6//qP8U/lYA6wA3/sP/e/7J/EkANQCk/Ob/k/5L/DgAmgBK/Of/GwB5AAMAQADvAAMAXgBnAff/XADGAfj/YgCHAu7/YwCrAbIAMQCaAUb/7v+hAPMATP/NAFv/uACHALoADwBpAGr/HQF6AJ4AcAA3AHL/+/8sBAYAGwCZ/2AAFQCQ/6//lf8b/lgA3AAu/sb/Xf7Z/FAAdgCA/OT/Zv5b/DwA5wA1/OT/GAB5AAMAPADvAAMAWwBoAfb/WgDGAfb/XwCHAu3/ZACtAbAALgCaAUX/8P+lAPgASP/OAGD/uACHALoACwBtAGj/HAF4AJsAbQA8AGz///8yBAUAGgCa/2EAFACP/7H/i/8f/lgAyQAi/sr/Qf7x/FUArwBo/OP/R/5y/EAAKAEs/OH/GQB5AAIAPQDvAAEAWwBoAfT/WQDGAfX/XACHAuz/ZQCuAa4ALACZAUT/8/+nAPwARf/OAGX/uQCEALkACgByAGb/HAFzAJgAbQBEAGf///8yBAMAGgCb/2IAFACO/7L/h/8i/lkAuQAY/s3/KP4M/V4A1gBe/OT/MP6N/EwAVQEw/N3/GgB5AAIAPwDvAAAAXgBnAfL/XADGAfT/XQCHAuz/aQCuAawALQCYAUP/9v+pAPwAR//OAGn/uwCBALkADgB3AGb/HQFtAJcAcQBMAGX/AQArBAIAGwCc/2MAFgCN/7P/iv8i/lgAsAAS/s7/FP4s/WgA4ABb/Of/FP6t/FQAXwEv/N7/GAB5AAEAPADvAP7/XQBnAfD/XADGAfD/WwCHAuv/aQCuAakALQCYAUD/9f+qAPoAS//LAGj/uQB9ALcAFAB6AGP/HAFmAJUAeABSAGD/AAAgBAEAHQCc/2IAFwCO/7L/nP8c/lUArwAS/tD/D/5O/W8A1gBa/O3//v3R/FoAUwEo/OP/GAB5AAAAPQDvAP3/XgBnAe7/XgDGAe7/XQCHAur/aQCuAacAMACYAT3/8v+qAPUAVP/FAGb/uAB2ALYAIAB8AGH/GwFcAJcAhQBXAF7/"},run:{n:36,stride:2.905,v:4.1,ank:.0892,d:"AADmAwAAIACg/2UAGQCM/7X/of8g/l8A8wAx/s7/7f24/XEA/gB7/BEAmP1Z/WYAegFG/A0AGQB5AP7/QADuAPv/YQBmAe3/YwDFAe7/ZQCGAun/ZACvAaYAOgCVATr/IwCXAPMAXf/GAFz/4AC+AJMAGwBgAEf/PwHSAGMAegAtADz//f/aAwAAIwCg/2QAGwCO/7T/y/8U/mcA9QAz/tL/EP7O/XMAswCD/B4Avf1u/WoALQFL/BIAGwB4AP7/QwDtAPr/ZABlAez/ZwDEAe7/aQCFAun/ZQCuAaYAPwCVATn/HQCXAO4Acf+2AFj/4QCmAJUAMwBXAEX/QwGtAGgAlAAoADz/+f/OA/7/JQCd/2AAGwCQ/7D/+P8L/nEA7wAz/tn/Ov7d/XgAbwCS/CIA6v17/W8A5gBU/BIAHAB4AP7/RQDtAPr/ZwBlAe3/awDEAe7/bQCFAur/ZgCtAaYARACVATn/EgCXAOcAiv+lAFP/2wCMAJgAUQBQAEb/QAGHAHEAtAAlAD//8//FA/z/IgCX/1sAHACV/6v/LQAF/n4A2AAs/t7/b/7d/XsAJQCe/CYAJP53/XEAmgBc/BMAHQB4AP//SADsAPn/awBkAez/bwDDAe3/cQCEAuj/aQCsAaUASQCTATj/CACZAN0Apv+TAEr/0gB0AJsAcgBNAEb/OAFiAHkA2QAqAET/7P/AA/v/HQCV/1oAHACW/6n/ZgAM/ogAtwAf/uT/qv7T/XwA4P+j/CoAbv5j/XQAUQBd/BIAHgB4AP//SgDrAPn/bwBiAev/cwDBAev/dQCCAuj/bACsAaQAUACRATf//P+eANUAxf+EAEP/xABiAJ8AlwBUAEj/KAFDAIQAAAE8AEv/6P/CA/r/GwCV/1sAHgCW/6r/mAAb/o8AjQAQ/uf/4f6+/XoAmP+n/CwAuP5G/XgABgBc/BEAHwB3AP//TADrAPr/cgBiAez/dQDBAev/dwCCAuf/aQCtAaQAWACPATb/6v+lAM8A4P96AD7/rgBaAKMAtQBmAE3/EQE0AI0AIAFcAFT/5P/FA/r/GQCT/1oAGwCW/6n/wgAt/pMAWwAG/ub/F/+g/XUAUP+u/CoAA/8k/XoAuf9d/BAAIQB3AP//TgDqAPr/cwBiAe3/dgDBAez/eACCAuf/ZACtAaQAYACPATb/0v+uAM0A+f9zADv/lQBbAKYAzQB8AFT/9gAyAJIANgGAAGD/5P/PA/v/GgCS/1cAGQCY/6b/5AA//pEAJAAD/uP/Uv90/W8ACv+4/CQAWP/3/HcAa/9d/BEAIQB3AP7/TgDqAPj/dABiAe3/dgDBAe7/dgCCAuf/WgCtAaQAagCQATX/uP+4AMoADAByADr/egBgAKgA2QCYAFr/2wA1AJcAQAGrAGr/6P/cA/3/GwCQ/1UAFQCY/6X/+QBM/ogA7P8G/t3/if9C/WYAyP7D/BgArP/L/HAAHf9a/BAAIAB3APz/SwDrAPX/cABjAez/cgDCAe7/cACDAuf/TgCsAaIAbgCSATX/nf/BAMIAGABzADf/XQBmAKkA2wCyAF//vgA4AJwAPQHRAHP/7f/pA///GQCP/1QAFgCZ/6T/BQFW/n8Auv8P/tX/yf8N/V0Akf7P/AkABACh/GYA0/5Z/AwAHwB4APv/SQDsAPP/bABkAez/bQDDAe7/agCEAuf/QwCtAaAAcACTATT/hf/LALcAHQB0ADD/RABrAKkA1gDEAF//owA7AKEAMwHsAHf/9f/0AwEAGACP/1UAFwCZ/6X/CQFb/ngAiv8d/s3/CwDb/FQAZf7Z/PP/WQB+/FsAgf5V/Pr/HAB4APr/RADtAPL/ZQBmAev/ZQDFAe7/YgCGAuf/NQCuAZ4AbgCVATP/bf/VAKkAHQB3ACj/KgBvAKgAzADTAF//iAA8AKcAIwECAXv//f/9AwIAFQCQ/1YAGQCZ/6b/BgFc/nIAXP8z/sb/UgCx/E0AO/7q/N//sgBn/E8APf5i/Ob/GgB4APr/PwDuAPL/XwBoAe3/XgDHAfD/WwCHAuj/KgCuAZ4AbACYATX/Wf/dAJ4AHgB6AB3/EwB1AKkAwgDhAF//cABAAK4AEwEUAYD/BAAHBAIAEgCQ/1cAGgCY/6f//QBY/msAOP9I/r//mACR/EkAEv4E/c7/AwFZ/EQAA/59/Nn/GwB4APn/PwDvAPL/XABpAe7/WADHAfP/VQCIAur/IgCsAaAAagCaATf/Sv/jAJUAGgB/ABX/AQB5AKsAtADsAF7/XABEALYAAQEiAYP/CQAOBAIADwCP/1gAGwCY/6f/8gBS/mUAMP9P/r3/1gB+/EYA8P0m/b7/RgFT/D0A1v2h/Mz/HAB4APr/PwDvAPP/WwBpAfD/VQDHAfX/UQCIAu3/HgCrAaEAagCcATn/Qf/oAI8AGACDAAz/9v9+AK0AqwDwAF7/UQBIAL0A9QAmAYf/DQARBAEADgCO/1YAHACa/6b/5wBL/l0AOf9L/r///gB1/EAA2P1M/bD/cgFU/EEAsf3K/L3/GwB4APv/PgDvAPX/WgBpAfH/VADHAfb/TwCIAu//HACsAaIAawCbATr/QP/qAIsAEACGAAX/9P+AAK4AowDuAF7/TQBKAMAA7AAhAYr/EAAPBAEADQCN/1UAHQCa/6X/3wBH/lgAS/9C/sT/DQFx/DgAzf12/ab/gAFR/D4Alv35/Kv/GwB4AP3/PQDvAPf/WABpAfP/UgDIAfj/TQCIAvH/GgCsAaQAaACbATz/QP/oAIsAAQCLAAL/9P9+ALAAmgDmAF3/TgBJAMMA5gAUAYv/EgAKBAAADgCO/1YAHwCa/6b/2QBE/lcAY/82/sn/BQFt/DAAz/2h/Z//dwFM/C4Aiv0s/Z3/GQB5AP7/PADwAPr/WABqAfb/UgDIAfv/TgCIAvX/GgCtAaYAaACbAT7/Rf/jAJEA8/+SAAP/+v97ALMAlQDZAF//VABHAMQA5gD8AI3/FAABBP//EQCQ/1gAIQCa/6j/0QBA/lYAhP8m/sr/5wBm/CYA4f3K/Zr/VgE+/B0AjP1g/ZD/GAB5AP//OwDwAPz/WABpAfn/VADIAf//TwCJAvj/GwCsAaoAaQCdAUL/T//YAJwA5P+ZAAf/BwB0ALcAkgDJAGD/YwBCAMUA6QDgAI3/FADzA/3/FACR/1kAIwCa/6j/yQA9/lYArP8Z/sj/tABh/B8AAP7y/Zz/IwE6/BMAov2S/Y7/GAB5AAAAOwDwAAAAWQBpAf7/VgDIAQQAUgCIAv3/HQCqAbAAaQCfAUf/W//MAKoA1f+iAA//GABvALwAjAC4AGL/dwBBAMUA6ADCAIz/EwDmA/z/FQCS/1sAJQCZ/6r/vwA5/lUA2P8N/r//bABk/BkAKv4R/qL/2gA9/A4Ayf20/ZD/FwB5AAIAOwDwAAQAWgBpAQIAWQDIAQkAVgCIAgEAIwCpAbYAaACgAUz/cP+/ALgAyP+oABj/MgBsAL4AhwChAGP/lABDAMEA5gCdAIn/EADaA/z/FQCW/18AJQCV/67/qwA0/lIACAAC/q7/HgBt/BEAW/4k/qb/jABE/A4A+/3F/Zb/GAB5AAMAPADvAAgAXABpAQYAWwDHAQ0AWwCIAgUAKQCnAbwAZAChAU//if+wAMYAuP+uACT/UgBsAL4AewCGAGP/tgBKALoA3AByAIL/CgDSA/r/FACb/2UAIgCQ/7T/iQAs/lEAQAD9/Zr/0v91/A8Alf4l/q3/PQBK/BEAOP7C/aH/GQB5AAQAPQDvAAsAXABoAQsAXQDHARMAXwCIAgsAMACkAcMAXwCkAVX/p/+fANUAq/+1ADP/dABuAMAAbABsAGP/2wBVALYAzQBIAHz/AgDNA/r/FACc/2YAIgCP/7X/ZAAh/k8AegAF/or/iv97/BAA0P4a/rT/8/9L/BUAfP6v/a7/GgB5AAQAPwDuAAsAXwBoAQwAYADHARQAZACHAg0ANwCiAcYAXwClAVf/yP+RAN4Anv+9AD7/mAB3ALwAWwBZAGD/AAFpAKsAuQAnAHD//f/PA/z/EwCc/2YAIACO/7X/OAAY/k0ArAAU/n7/P/+C/A8ABf/+/br/pP9L/BUAxP6G/bP/GgB5AAMAPwDuAAsAYABoAQkAYQDHARIAZgCHAgsAPQCjAcQAWwCjAVT/5/+KAN8Aiv/GAEb/twCLALMAQwBTAFr/IAGLAJwAoAAZAGT/+v/VA/3/FQCc/2YAHgCO/7X/CgAT/ksA1gAn/nv/+v6N/A8AOf/U/b//V/9L/BIAEP9S/bn/GgB5AAMAPwDvAAkAXwBoAQYAYADHAQ0AZQCIAgkAQQClAcEAVACiAVH/AQCGAN8Adf/PAEz/zgCkAKoAKwBUAFb/NAGzAI8AhgAWAFz/+v/eA///EACh/2wAIgCK/7z/1v8Y/lEA9gAz/nr/uf6c/BEAav+i/cX/C/9N/A0AYv8a/b7/GAB5AAIAPADvAAkAXABoAQMAXQDHAQgAYgCIAgQARQCoAb4ASQCfAU3/FgCGAN4AYP/WAFD/2wC/AKIAFABVAFT/PgHcAIQAbwAUAFX/+v/nAwAAEwCh/2sAHwCK/7v/rf8d/lIADgFC/oT/hf6o/BMAo/9p/cn/xf5L/AcAu//k/MH/GAB5AAMAOgDvAAcAWQBpAf//WQDIAQMAXgCJAv7/SwCrAboAPgCdAUr/KACHAN4ATf/bAFX/5ADYAJwAAABXAFL/QgEAAXsAWgAWAFH//f/wA///FgCg/2kAHACL/7n/iP8j/lMAHgFO/pD/Wv6y/BoA5P8w/dL/fv5G/AoAGQCz/Mb/FgB5AAMANwDwAAcAVQBpAfz/VQDIAf//WgCJAvn/UACtAbcAMgCbAUj/NQCJAOEAOv/gAFv/5gDuAJkA7f9bAFL/PgEgAXUARwAYAE3/AQD5A///GACf/2gAGACL/7j/ZP8u/lQAJgFV/pr/Mf6//CIALgD4/NX/Of5M/BAAfACK/MX/FQB5AAMANADwAAUAUQBpAfj/TwDIAfr/VQCJAvX/UgCvAbIAJwCaAUb/PwCMAOYAKv/lAF//4wABAZUA3f9gAFH/NAE8AWwANwAdAEr/BgAFBAEAFwCe/2cAFQCK/7f/SP82/lYAIQFT/qL/C/7R/C0AegDE/Nb/BP5d/BkA3ABp/MT/FgB5AAIANADwAAMATgBpAfP/TADIAfT/UQCJAvD/VQCzAawAHgCVAUL/RQCRAOsAHP/mAGL/3QARAZAA0P9iAE//KQFQAWIAKgAgAEX/BwAMBAIAFgCe/2cAEwCK/7f/NP8+/lcAFwFL/qv/5f3r/DcAyACd/NL/1P14/CEAOQFW/MD/GAB5AAEANwDwAAAATwBpAe//SwDHAe7/UACIAuv/WAC1AaYAGwCSAT7/TQCVAPAAF//lAGT/2wAaAYwAzP9kAE3/IgFcAVoAJgAkAEL/CQAQBAMAFgCg/2kAEwCI/7r/KP9G/lkACwFA/rT/xv0K/UQADwGG/ND/qf2Y/CwAiQFR/L7/GQB5AAEAOQDwAP//UgBoAez/TQDGAez/UgCHAuj/XQC2AaMAHACQATz/TwCXAPQAGP/kAGf/2wAaAYkAzv9mAE3/IAFcAVMAKQAnAED/CgAOBAMAFwCi/2sAFACG/7z/J/9K/loA/QA0/r3/sf0q/VEAPQF8/NL/hv28/DUAvAFV/Lv/GQB5AP//OQDvAP7/UwBoAev/UADGAev/UgCHAub/XgC2AaIAHwCQATv/SACZAPcAHv/iAGn/2QATAYcA1f9nAEz/IQFQAVAAMQAqAD7/CwALBAMAFwCh/2oAFQCI/7v/NP9C/lgA8AAs/sT/qP1L/V0AUgF4/Nr/cf3h/D8A0QFY/MH/GQB5AP//OgDvAPz/VgBoAer/UwDGAen/VACHAuX/YAC1AaEAIwCRATn/PwCZAPYAJ//eAGj/2gAEAYYA3/9nAEv/JwE6AU4AOwArADz/CAADBAMAGQCg/2gAFwCK/7j/Uf81/lUA5QAo/sr/sf1v/WcASwF1/Or/b/0J/U4AygFQ/NT/GgB5AP7/PQDvAPv/WgBnAen/WADFAen/WQCGAuT/YQCzAaEAKgCRATj/NQCZAPQANf/XAGT/3ADxAIYA7/9kAEj/MAEcAU8ATAAqADr/BAD2AwIAHQCf/2UAGQCN/7X/dv8o/lcA6AAs/sz/yf2V/W0AMAF2/Pz/fv0y/VkArgFI/PL/GgB5AP7/PwDuAPr/XgBmAer/XwDFAer/YACGAuX/YwCyAaIAMwCTATf/LQCYAPIASP/PAGD/4gDYAIsABABhAEb/PAH4AFgAYgAqADn/"}},Xf={};function Jm(i){let e=eg[i];if(!e)return null;let t=Uint8Array.from(atob(e.d),o=>o.charCodeAt(0)),n=new DataView(t.buffer),s=jm.length+1,r=new Float32Array(e.n*s*3);for(let o=0,a=0;o<e.n;o++){let l=o*s*3;for(let c=0;c<3;c++)r[l+c]=n.getInt16(a+c*2,!0)/1e3;a+=6;for(let c=1;c<s;c++){for(let h=0;h<3;h++)r[l+c*3+h]=r[l+h]+n.getInt16(a+h*2,!0)/1e3;a+=6}}return Xf[i]={n:e.n,F:r,NJ:s,stride:e.stride,v:e.v,ank:e.ank}}var yi={joints:["pelvis",...jm],cycles:Object.keys(eg),cyc:i=>Xf[i]||Jm(i),cycle(i,e,t,n=1){let s=Xf[i]||Jm(i);if(!s)return null;e=(e%1+1)%1;let r=e*s.n,o=Math.floor(r)%s.n,a=(o+1)%s.n,l=r-Math.floor(r),c=s.NJ,h=s.F;t=t||{};for(let u=0;u<c;u++){let f=o*c*3+u*3,d=a*c*3+u*3,g=t[yi.joints[u]]||(t[yi.joints[u]]=[0,0,0]);for(let A=0;A<3;A++){let m=(h[f+A]*(1-l)+h[d+A]*l)*n;g[A]=n===1?m:g[A]+m}}return t}};var Ds={uHC:{value:0},uRim:{value:0},uRimCol:{value:new me("#d6e2ff")},uGround:{value:1}},FM=.8701,UM=!(typeof location<"u"&&/[?&]run=arms\b/.test(location.search)),Qn=Math.PI/180,mt=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),tg=(i,e,t)=>({x:i.x+(e.x-i.x)*t,y:i.y+(e.y-i.y)*t}),za=new URL(".",import.meta.url).href,Yf=null,qf=null;function kc(i,e){let t=new Ha,n=s=>new Promise((r,o)=>t.load(za+s,r,void 0,o));return Yf=Yf||(async()=>{let s=new Ps,[r,o,a]=await Promise.all([n("human_m.glb"),s.loadAsync(za+"skinmask.png"),s.loadAsync(za+"skinmask2.png")]);for(let l of[o,a])l.colorSpace=En,l.flipY=!1,l.anisotropy=4;return{man:r,fem:null,mask:o,mask2:a,hairTex:i1()}})(),Yf.then(async s=>(i&&!s.fem&&(qf=qf||n("human_f.glb").catch(()=>null),s.fem=await qf),e&&(s.pro=await OM(),s.pro.mode=e==="one"?"one":"all"),s))}var Tc=["short01","short02","short04","afro01"],$f=null;function OM(){return $f=$f||(async()=>{let i=new Ha,e=new Ps,t=g=>new Promise((A,m)=>i.load(za+"pro/"+g,A,void 0,m)),n=async(g,A)=>{let m=await e.loadAsync(za+"pro/"+g);return m.flipY=!1,m.colorSpace=En,m.anisotropy=8,A&&(m.wrapS=m.wrapT=Kn),m},s=g=>{let A=null;return g.scene.traverse(m=>{m.isMesh&&!A&&(A=m.geometry)}),A},[r,o,a,l,c,h,u,...f]=await Promise.all([n("skin_light.webp"),n("skin_dark.webp"),n("fabric.webp",!0),t("brow.glb"),t("lash.glb"),n("brow.webp"),n("lash.webp"),...Tc.map(g=>t("hair_"+g+".glb")),...Tc.map(g=>n("hair_"+g+".webp",!0))]),d={};return Tc.forEach((g,A)=>{d[g]={geo:s(f[A]),tex:f[Tc.length+A]}}),{skin:[r,o],fabric:a,brow:{geo:s(l),tex:h},lash:{geo:s(c),tex:u},hair:d,env:null,mode:"one"}})(),$f}function Fc(i){let e=new No(i);e.compileEquirectangularShader();let t=s=>{let a=new Float32Array(131072),l=s?[[40,26],[-40,26],[140,26],[-140,26]]:[[55,48]];for(let u=0;u<128;u++)for(let f=0;f<256;f++){let d=(f/256-.5)*2*Math.PI,g=(.5-(u+.5)/128)*Math.PI,A;if(g>0){let p=Math.min(1,g/(Math.PI/2));A=s?[.014+.012*(1-p),.018+.014*(1-p),.034+.026*(1-p)]:[.26+.5*(1-p),.45+.4*(1-p),.9+.1*(1-p)]}else if(g>-6*Qn){let p=.7+.3*Math.sin(g*600);A=s?[.05*p,.05*p,.065*p]:[.3*p,.31*p,.35*p]}else{let y=1-.45*Math.min(1,-g/(Math.PI/2));A=s?[.06*y,.13*y,.05*y]:[.17*y,.34*y,.12*y]}for(let[p,y]of l){let _=p*Qn,v=y*Qn,C=Math.atan2(Math.sin(d-_),Math.cos(d-_)),b=Math.hypot(C*Math.cos(g),g-v),P=Math.exp(-(b*b)/(2*.028*.028))*(s?9:7),D=Math.exp(-b/.22)*(s?.25:.35);A=[A[0]+P+D,A[1]+P*.97+D*.95,A[2]+P*.9+D*.85]}let m=(u*256+f)*4;a[m]=A[0],a[m+1]=A[1],a[m+2]=A[2],a[m+3]=1}let c=new Es(a,256,128,Vn,di);c.mapping=Ta,c.colorSpace=Tn,c.needsUpdate=!0;let h=e.fromEquirectangular(c);return c.dispose(),h.texture},n={day:t(!1),night:t(!0)};return e.dispose(),n}var HM=/^(upperarm|lowerarm|hand|index|middle|pinky|ring|thumb)/,zM=/^(hand|index|middle|pinky|ring|thumb)/,Cc=[["walk",1.261],["jog",2.879],["run",4.1]];function GM(i){let e=i.replace(/_(l|r)$/,"");return e==="Head"||e==="neck_01"?8:/^spine|^clavicle/.test(e)?1:e==="upperarm"?2:e==="lowerarm"?3:zM.test(e)?9:e==="pelvis"?4:e==="thigh"?5:e==="calf"?6:e==="foot"||e==="ball"?7:1}function VM(i,e,t){if(e===2||e===3||e===9)return 0;let n=t.uCut.value,s=t.uHip.value,r=t.uNeck.value,o=t.uLong.value>.5,a=h=>Math.min(1,Math.max(0,h)),l=e===8?i.y<r+.012-Math.max(0,i.z)*.6?1:0:e===1||e===4?i.y>s+n.x?1:2:e===5?i.y>s-n.y||o?2:0:e===6?i.y<t.uAnkle.value+.06?4:i.y>t.uKnee.value-n.z&&!o?0:3:e===7?i.y<t.uAnkle.value+.06?4:3:1,c=l===1||l===6?.012:l===2?.009:l===3?.003:l===4||l===5?.006:0;return l===1&&(e===1||e===4)&&(c+=.006*a(1-(i.y-s-n.x)/.05)),l===2&&e===5&&(c+=.004*a(1-(i.y-(s-n.y))/.04)),l===1?c*a((r-.03-i.y)/.06):c}var ng=`
uniform vec3 uShirt, uShirt2, uShorts, uSocks, uBoot, uSkin, uHair, uTrim, uBand, uGlove, uLip, uScalp, uShortsTrim, uSockTrim; uniform float uPat, uLs, uGk, uScalpW, uLong, uHC, uRim; uniform vec3 uRimCol; uniform vec3 uSole, uBootAcc; uniform float uFootY, uHeelZ, uToeZ, uFootX; uniform vec4 uCut; uniform float uArmW, uCapt;   
uniform float uHip, uKnee, uAnkle, uNeck, uHipX, uHipZ, uTorZ, uHairH, uBeardW, uBrowW, uBrowT; uniform vec3 uSh, uArm, uBrow, uBeard; uniform sampler2D uMask, uMask2;
varying vec3 vRest; varying vec2 vKUv; flat varying float vGroup;
int kitPart(vec3 r, float g){
  int gi = int(g + .5);
  if (gi == 8) return r.y < uNeck + .012 - max(0.0, r.z) * .6 ? 1 : 0;   
  if (gi == 1 || gi == 4) return r.y > uHip + uCut.x ? 1 : 2;
  if (gi == 2){ float t = dot(vec3(abs(r.x), r.y, r.z) - uSh, uArm); return (t < uCut.w || uLs > .5 || uGk > .5) ? 1 : 0; }
  if (gi == 3) return (uLs > .5 || uGk > .5) ? 6 : 0;
  if (gi == 9) return uGk > .5 ? 5 : 0;
  if (gi == 5) return (r.y > uHip - uCut.y || uLong > .5) ? 2 : 0;   
  if (gi == 6) return r.y < uAnkle + .06 ? 4 : (r.y > uKnee - uCut.z && uLong < .5 ? 0 : 3);
  if (gi == 7) return r.y < uAnkle + .06 ? 4 : 3;
  return 1;
}
float kitThick(int p){ return (p == 1 || p == 6) ? .012 : p == 2 ? .009 : p == 3 ? .003 : (p == 4 || p == 5) ? .006 : 0.0; }

float kitFlare(int p, vec3 r, float g){ int gi = int(g + .5);
  if (p == 1 && (gi == 1 || gi == 4)) return .006 * clamp(1.0 - (r.y - uHip - uCut.x) / .05, 0.0, 1.0);
  if (p == 2 && gi == 5) return .004 * clamp(1.0 - (r.y - (uHip - uCut.y)) / .04, 0.0, 1.0);
  return 0.0; }`,WM=`

float kPxW = .001;
float kAA(float d){ return clamp(.5 - d / kPxW, 0.0, 1.0); }
float kBand(float x, float hw){ float h = .5 * kPxW; return clamp((min(x + h, hw) - max(x - h, -hw)) / kPxW, 0.0, 1.0); }

vec3 bootColor(vec3 r){
  float yS = r.y - uFootY, zl = max(uToeZ - uHeelZ, .01), zf = clamp((r.z - uHeelZ) / zl, 0.0, 1.0), ax = abs(abs(r.x) - uFootX);
  vec3 c = uBoot;
  float sw = yS - (.052 - .024 * zf), hw = .005 + .007 * zf, inZ = kAA((.1 - zf) * zl) * kAA((zf - .92) * zl);   
  c = mix(c, uBootAcc, kBand(sw, hw + .004) * inZ); c = mix(c, uSole, kBand(sw, hw) * inZ);
  if (r.y > uAnkle - .03 && zf > .4 && zf < .78 && ax < .014) c *= mix(1.0, .82, kBand(mod(r.z - uHeelZ + .006, .018) - .009, .003));   
  float kn = .06 * clamp(1.0 - kPxW / .0035, 0.0, 1.0);   
  c = mix(c, c * .8 * (1.0 + kn * sin((r.y - uAnkle) * 900.0)), kAA(uAnkle + .012 - r.y));   
  c *= mix(1.0, .92, kAA((.9 - zf) * zl));   
  vec3 so = uSole;   
  if (yS < .005){ vec2 q = vec2(ax, r.z - uHeelZ); float sd = min(min(length(q - vec2(.016, .03)), length(q - vec2(.024, .13))), min(length(q - vec2(.03, .165)), length(q - vec2(.022, .20))));
    so = mix(so, uBootAcc, kAA(sd - .006)); }
  return mix(c, so, kAA(yS - .016 - .012 * smoothstep(.84, 1.0, zf)));
}
vec3 kitColor0(int part){
  vec3 r = vRest; float pat = uHC > .5 ? 0.0 : uPat;   
  if (part == 0) return uSkin; if (part == 5) return uGlove; if (part == 4) return bootColor(r); if (part == 6) return uGk > .5 ? uShirt : uShirt2;
  if (part == 3) return mix(uSocks, uSockTrim, kBand(r.y - uKnee + .145, .015));
  if (part == 2){ vec3 sc = mix(uShorts, uShortsTrim, kBand(r.z - uHipZ, .012) * kAA(uHipX - abs(r.x)) * kAA(r.y - uHip - .03));   
    if (uLong < .5) sc *= mix(1.0, .8, kAA(r.y - (uHip - uCut.y + .012)));   
    return sc * mix(.68, 1.0, clamp((uHip + uCut.x - r.y) / .035, 0.0, 1.0)); }   
  vec3 c = uShirt;
  
  
  float az = atan(r.x / .16, (r.z - uTorZ) / .11);
  if (pat == 1.0) c = mix(c, uTrim, kBand((mod((r.y - uHip - .05) / .11 - .5, 2.0) - 1.0) * .11, .055));   
  else if (pat == 2.0) c = mix(c, uShirt2, kBand((mod(az * 1.9099 + .5, 2.0) - 1.0) * .0838, .0419));   
  else if (pat == 3.0) c = mix(c, uTrim, kBand((fract(az * 2.8648 + .5) - .5) * .0559, .006));   
  else if (pat == 4.0) c = mix(c, uTrim, kBand((az * .16 * .9 + (r.y - (uNeck - .25)) * .6) / 1.08, .05 / 1.08) * kAA((abs(az) - 1.45) * .11));   
  if (uHC < .5 && pat != 1.0) c = mix(c, uBand, kBand(r.y - uNeck + .275, .035) * kAA(.02 - r.z));
  float vn = r.y - (uNeck - .055); c = mix(c, uTrim, kBand(abs(r.x) - (.01 + .045 * clamp(vn / .055, 0.0, 1.0)), .01) * kAA(-vn) * kAA(.01 - r.z));   
  if (int(vGroup + .5) == 2){ float t = dot(vec3(abs(r.x), r.y, r.z) - uSh, uArm); c = mix(c, uTrim, kBand(t - uCut.w + .015, .01)); if (uCapt > .5) c = mix(c, vec3(1.0, .82, .12), kBand(t - .046, .016)); }   
  c *= mix(1.0, .88, kAA(r.y - uHip - .12) * kAA(abs(r.x) - .2) * kAA(r.z + .03));
  if (int(vGroup + .5) == 1 || int(vGroup + .5) == 4) c *= mix(1.0, .74, kAA(r.y - (uHip + uCut.x + .012)));   
  return c;
}

int kitEdge(vec3 r, float g, int p, out float d){
  int gi = int(g + .5); d = 1.0;
  if (gi == 8){ d = abs(uNeck + .012 - max(0.0, r.z) * .6 - r.y); return p == 1 ? 0 : 1; }
  if (gi == 1 || gi == 4){ d = abs(r.y - uHip - uCut.x); return p == 1 ? 2 : 1; }
  if (gi == 2){ if (uLs > .5 || uGk > .5) return -1; d = abs(dot(vec3(abs(r.x), r.y, r.z) - uSh, uArm) - uCut.w); return p == 1 ? 0 : 1; }
  if (gi == 5){ if (uLong > .5) return -1; d = abs(r.y - uHip + uCut.y); return p == 2 ? 0 : 2; }
  if (gi == 6){ float a = abs(r.y - uAnkle - .06), b = uLong > .5 ? 9.0 : abs(r.y - uKnee + uCut.z); if (a < b){ d = a; return p == 4 ? 3 : 4; } d = b; return p == 0 ? 3 : 0; }
  if (gi == 7){ d = abs(r.y - uAnkle - .06); return p == 4 ? 3 : 4; }
  return -1; }

vec3 kitColor(int part){ vec3 c = kitColor0(part); if (uHC > .5 && (part == 1 || part == 2 || part == 3 || part == 6)){ float l = dot(c, vec3(.3, .59, .11)); c = clamp(mix(vec3(l), c, 1.5), 0.0, 1.0); c = mix(c, step(.5, c), .25); } return c; }
vec3 kitColorAA(int p){ vec3 c = kitColor(p); float d; int o = kitEdge(vRest, vGroup, p, d); if (o >= 0 && d < .5 * kPxW) c = mix(kitColor(o), c, .5 + d / kPxW); return c; }`,QM=`{ float rimN = pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 2.5);
  vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); rimN *= .45 + .55 * saturate(dot(geometryNormal, upV) * .6 + .5);
  reflectedLight.indirectDiffuse += uRim * rimN * uRimCol * (.4 + .6 * diffuseColor.rgb); }`,Lc=`
uniform float uGround; varying float vGY;`,rg=`
vGY = (modelMatrix * vec4(transformed, 1.0)).y;`,og=`{ float gh = max(vGY, 0.0); outgoingLight *= mix(1.0, mix(.38, 1.0, smoothstep(.004, .034, gh)) * mix(.78, 1.0, smoothstep(.03, .15, gh)), uGround); }
`;function ig(i,e){return i.onBeforeCompile=t=>{t.uniforms.uGround=Ds.uGround,t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+Lc).replace("#include <project_vertex>","#include <project_vertex>"+rg),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+Lc).replace("#include <opaque_fragment>",og+"#include <opaque_fragment>")},i.customProgramCacheKey=()=>e,i}var sg="varying vec3 vRestN;",XM=`
uniform sampler2D uSkinD, uFab; uniform float uCalfX, uCalfZ, uNeckZ, uSkinBump, uLipW;
float gSkin = 0.0;
float proFab(vec3 r, vec3 n){ vec3 w = n * n; w /= (w.x + w.y + w.z + 1e-4); float s = 62.5;   
  return texture2D(uFab, r.yz * s).r * w.x + texture2D(uFab, r.xz * s).r * w.y + texture2D(uFab, r.xy * s).r * w.z; }
float proSeam(vec3 r, vec3 n, int gi){
  if (gi == 1 || gi == 4) return smoothstep(.90, .97, abs(n.x)) * step(r.y, uNeck - .06) * step(uHip + uCut.x + .015, r.y);   
  if (gi == 2){ float t = dot(vec3(abs(r.x), r.y, r.z) - uSh, uArm); return 1.0 - smoothstep(.003, .008, abs(t - .012)); }    
  if (gi == 5) return smoothstep(.86, .95, abs(n.x)) * step(uHip - uCut.y + .02, r.y);                                       
  return 0.0; }
float proHeight(int p, vec3 r, vec3 n, int gi){
  if (p == 0) return (texture2D(uSkinD, vKUv).g - .5) * uSkinBump;
  if (p == 4 || p == 5) return 0.0;
  float h = (proFab(r, n) - .5) * .7;
  float rib = clamp(1.0 - kPxW / .003, 0.0, 1.0);   
  if (p == 3) h = .45 * rib * sin(atan(r.z - uCalfZ, abs(r.x) - uCalfX) * 64.0);
  else if (p == 1 && gi == 8) h = .5 * rib * sin(atan(r.x, r.z - uNeckZ) * 72.0);
  else if (gi == 2){ vec3 d = vec3(abs(r.x), r.y, r.z) - uSh; float t = dot(d, uArm); if (p == 1 && t > uCut.w - .025){ d -= uArm * t; h = .5 * rib * sin(atan(d.y, d.z) * 48.0); } }
  if (p != 3) h += .3 * sin(r.y * 55.0 + r.x * 30.0) * sin(r.x * 70.0 - r.z * 25.0 + r.y * 15.0);
  return (h - .9 * proSeam(r, n, gi)) * .0012; }
vec3 proNormal(vec3 surfPos, vec3 surfNorm, float h, float faceDirection){
  vec3 dpx = dFdx(surfPos), dpy = dFdy(surfPos); vec2 dh = vec2(dFdx(h) / max(length(dpx), 1e-6), dFdy(h) / max(length(dpy), 1e-6));
  vec3 sx = normalize(dpx), sy = normalize(dpy), R1 = cross(sy, surfNorm), R2 = cross(surfNorm, sx); float fDet = dot(sx, R1) * faceDirection;
  return normalize(abs(fDet) * surfNorm - sign(fDet) * (dh.x * R1 + dh.y * R2)); }`,YM=`
void RE_Direct_Pro(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight){
  RE_Direct_Physical(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  if (gSkin > 0.0){ float d = dot(geometryNormal, directLight.direction); float wrap = saturate((d + .55) / 1.55) - saturate(d);
    reflectedLight.directDiffuse += directLight.color * BRDF_Lambert(material.diffuseColor) * wrap * vec3(1.0, .42, .3) * .8 * gSkin; } }
#undef RE_Direct
#define RE_Direct RE_Direct_Pro`,qM="gSkin = kPart == 0 ? 1.0 : 0.0; if (kPart == 0) kc *= texture2D(uSkinD, vKUv).rgb * 2.0; else if (kPart != 4 && kPart != 5){ kc *= .86 + .28 * proFab(vRest, vRestN); kc *= 1.0 - .45 * proSeam(vRest, vRestN, int(vGroup + .5)); }",$M=`#include <normal_fragment_maps>
{ float ph = proHeight(kPart, vRest, vRestN, int(vGroup + .5)); normal = proNormal(-vViewPosition, normal, ph, faceDirection); }`,KM=()=>{let i=pt.lights_physical_fragment;for(let e of["material.sheenColor = sheenColor;","material.clearcoat = clearcoat;"])i.includes(e)||console.warn("pro: three changed",e);return i.replace("material.sheenColor = sheenColor;","material.sheenColor = (kPart == 1 || kPart == 2 || kPart == 3 || kPart == 6) ? sheenColor : vec3(0.0);").replace("material.clearcoat = clearcoat;","material.clearcoat = kPart == 4 ? clearcoat : 0.0;")},Ic=["#f1c7a5","#e0ac85","#c68863","#a0663f","#7a4a2a","#5b3620"];function ZM(i,e){let t=(i.boot||"#111318").toLowerCase(),n=((i.num||0)*5+((i.skin||"#000000").charCodeAt(4)||0)+((i.hair||"#000000").charCodeAt(3)||0))%3;return e==="press"?{boot:t,sole:is(t,"#000000",.4),acc:t}:t==="#111318"?{boot:"#15171b",sole:"#f4f4f2",acc:["#d8ff2e","#ff6a1a","#2fb7ff"][n]}:t==="#f2f2f2"?{boot:"#f4f4f2",sole:"#15171b",acc:["#ff3d9e","#2fb7ff","#d8ff2e"][n]}:t==="#ff4fa3"?{boot:"#ff3d9e",sole:"#f4f4f2",acc:["#15171b","#2a4cff","#d8ff2e"][n]}:t==="#29d3ff"?{boot:"#2a4cff",sole:"#f4f4f2",acc:["#ff2fa0","#d8ff2e","#ff6a1a"][n]}:t==="#ffb000"?{boot:"#ff8a1a",sole:"#15171b",acc:["#f4f4f2","#2a4cff","#d8ff2e"][n]}:t==="#7cf04f"?{boot:"#7cf04f",sole:"#15171b",acc:["#f4f4f2","#ff2fa0","#2a4cff"][n]}:{boot:t,sole:is(t,"#000000",.4),acc:is(t,"#ffffff",.5)}}function is(i,e,t){let n=new me(i),s=new me(e);return"#"+n.lerp(s,t).getHexString()}var cn=i=>new I(i[0],i[1],i[2]),Dc=class{constructor(e,t,n,s){this.P=t,this.E=s,this.scene=new qt,e.add(this.scene),this.list=[],this.shared=new Set([n.mask,n.mask2,n.hairTex]),this.shadowTex=Nt(64,64,h=>{let u=h.createRadialGradient(32,32,2,32,32,30);u.addColorStop(0,"rgba(0,0,0,.3)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,64,64)});let r=t.ta?t.ta[2]:s.KIT.att,o=t.td?t.td[2]:s.KIT.def,a=n.pro||null,l=t.vic?"victim":"receiver";if(this.pro=a,a){this.env=t.venue==="day"||t.venue==="park"?a.env.day:a.env.night;for(let h of Object.values(a.hair))this.shared.add(h.geo),this.shared.add(h.tex);for(let h of["brow","lash"])this.shared.add(a[h].geo),this.shared.add(a[h].tex);this.shared.add(a.fabric);for(let h of a.skin)this.shared.add(h);this.footTex=Nt(64,32,h=>{h.scale(2,1);let u=h.createRadialGradient(16,16,1,16,16,16);u.addColorStop(0,"rgba(0,0,0,.86)"),u.addColorStop(.45,"rgba(0,0,0,.66)"),u.addColorStop(.75,"rgba(0,0,0,.22)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,32,32)})}let c=(h,u,f)=>{if(!h)return;let d=h.role||f;this.list.push(new Bc(this,h,h.kit||u,d,n,a&&(a.mode==="all"||d===l)?a:null))};t.defs.forEach((h,u)=>c(h,o,"def"+(u+1))),c(t.gk,s.KIT.gk,"gk"),t.atts.forEach((h,u)=>c(h,r,h===t.rec?"receiver":"att"+(u+1))),c(t.passer,r,"passer"),(t.extras||[]).forEach((h,u)=>c(h,r,t.pk?"kicker":"extra"+(u+1))),(t.officials||[]).forEach(h=>c(h,h.kit,"ar")),this.hdr=t.scene==="corner"||t.scene==="throwflick"||!!t.hdr;for(let h of[/^def/,/^(att|receiver|passer)/]){let u=this.list.find(f=>h.test(f.role));u&&(u.U.uCapt.value=1)}}dispose(){let e=this.shared,t=new Set;this.scene.traverse(n=>{n.isSkinnedMesh&&n.name==="Eyes"&&t.add(n.geometry)}),this.scene.traverse(n=>{if(n.isMesh){n.geometry&&!t.has(n.geometry)&&!e.has(n.geometry)&&n.geometry.dispose();for(let s of[].concat(n.material||[])){for(let r of["map","bumpMap","roughnessMap"]){let o=s[r];o&&o!==this.shadowTex&&o!==this.footTex&&!e.has(o)&&o.dispose()}s.dispose()}}}),this.shadowTex.dispose(),this.footTex&&this.footTex.dispose(),this.scene.parent?.remove(this.scene),this.list=[]}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}update(e,t){let n=this._t==null?.016666666666666666:Math.max(0,Math.min(.1,(performance.now()-this._now)/1e3));this._t=e,this._now=performance.now();for(let s of this.list)s.update(e,n,t)}outlineCheck(e){let t=[];for(let n of this.list){let s=n.nearest(),r=this.E.leadPart(n.p,e);t.push({role:n.role,lead:r.n,leadY:r.y,rigY:s.y,rigPart:s.part,gap:s.y-r.y,rigZ:s.z,leadZ:r.z})}return t}},Bc=class{constructor(e,t,n,s,r,o){this.o=e,this.p=t,this.kit=n,this.role=s,this.E=e.E,this.P=e.P,this.mask=r.mask,this.mask2=r.mask2,this.hairTex=r.hairTex,this.pro=o||null,this.env=o?e.env:null;let a=t.fem&&r.fem?r.fem:r.man,l=a.userData;this.model=Km(a.scene),this.group=new qt,this.group.add(this.model),e.scene.add(this.group),this.bones={},this.model.traverse(d=>{d.isBone&&(this.bones[d.name]=d),d.isSkinnedMesh&&(d.frustumCulled=!1)});let c=Ic.indexOf(t.skin),h=this.eth={african:c<0?0:[0,0,.35,.7,1,1][c],asian:c>=0&&c<=2&&(t.num||0)%3===0?.9:0};this.J={};for(let[d,g]of Object.entries(l.joints)){let A=g.head.slice(),m=g.tail.slice();for(let p of["african","asian"]){let y=l.jointsMorph[p][d];for(let _=0;_<3;_++)A[_]+=h[p]*y.h[_],m[_]+=h[p]*y.t[_]}this.J[d]={head:A,tail:m,dir:cn(m).sub(cn(A)).normalize()}}if(this.J.eye=l.eye,this.J.mouth=l.mouth,this.J.top=l.top,h.african||h.asian){for(let[d,g]of Object.entries(this.bones)){let A=g.parent&&g.parent.isBone?this.J[g.parent.name].head:[0,0,0];g.position.set(this.J[d].head[0]-A[0],this.J[d].head[1]-A[1],this.J[d].head[2]-A[2])}this.model.updateMatrixWorld(!0),this.model.traverse(d=>{d.isSkinnedMesh&&(d.skeleton.boneInverses=d.skeleton.bones.map(g=>g.matrixWorld.clone().invert()),d.bind(d.skeleton,d.matrixWorld),d.morphTargetInfluences&&(d.morphTargetInfluences=[h.african,h.asian]))})}if(this.model.updateMatrixWorld(!0),this.paint(),this.face(),this.hands(),this.sc=1.748/l.top,this.model.scale.setScalar(this.sc),this.shadow=new Oe(new rn(1,1),new Zt({map:e.shadowTex,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.015,this.shadow.scale.set(1.1,.9,1),this.group.add(this.shadow),this.pro){this.shadow.material.opacity=.6,this.footSh={};for(let d of["l","r"]){let g=new Oe(new rn(1,1),new Zt({map:e.footTex,transparent:!0,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=.012,g.scale.set(.34,.15,1),g.renderOrder=1,this.group.add(g),this.footSh[d]=g}}this.hdg=null,this.worldQ={},this.ph0=Math.random()*6.28,this.lift=0,this.look=0;let u=this.J,f=(d,g)=>cn(u[g].head).sub(cn(u[d].head)).length();if(this.legK=(f("thigh_l","calf_l")+f("calf_l","foot_l"))*this.sc/.94,this.applyPose(this.E.pose(0,0,1,0),0,1,0),this.model.updateMatrixWorld(!0),this.footOff=-this.lowest()+(this.role==="press"?0:.008),this.model.position.y=this.footOff,this.footSh){this.model.updateMatrixWorld(!0);let d=new I;this.bones.foot_l.getWorldPosition(d),this.group.worldToLocal(d),this.footRest=d.y}}lowest(){let e=this.J,t=this.sc,n=new I,s=9;for(let r of["ball_l","ball_r","foot_l","foot_r"]){let o=this.bones[r];o&&(o.getWorldPosition(n),this.group.worldToLocal(n),s=Math.min(s,n.y-(r.startsWith("ball")?e.ball_l.head[1]:e.foot_l.head[1])*t))}return s}paint(){let e=this.p,t=this.kit,n=t===this.E.KIT.gk||t===this.E.KIT.gk2,s=!!e.ls,r=t.trim||"#ffffff",o=this.J,a=e.hs||0,l=is(t.shirt,t.trim&&t.trim!==t.shirt?t.trim:"#ffffff",.4),c=new I,h=e.skin||"#e0ac85",u=e.hair||"#1b1410",f={hoops:1,stripes:2,pin:3,sash:4},d=T=>({value:new me(T)}),g=(T,B)=>{let N=new me(T),k=new me(B);return Math.abs(N.r-k.r)+Math.abs(N.g-k.g)+Math.abs(N.b-k.b)>.45},A=t.plain?t.shorts:g(r,t.shorts)?r:g(t.shirt,t.shorts)?t.shirt:"#ffffff",m=t.plain?t.socks:g(r,t.socks)?r:g(t.shirt,t.socks)?t.shirt:t.shorts;this.bootLk=ZM(e,this.role);let p=this.role==="press"?0:(e.num||0)*31+(e.skin||"#000000").charCodeAt(1)*7+(e.hair||"#000000").charCodeAt(2)*3>>>0,y=this.role==="press"?[.05,.24,.06,.12]:[[.04,.05,.065][p%3],[.21,.24,.27][(p>>2)%3],[.03,.06,.1][(p>>4)%3],[.1,.12,.145][(p>>6)%3]],_=this.role==="press"?0:[-.004,0,.004,.008][(p>>8)%4];this.U={uShirt:d(t.shirt),uShirt2:d(t.shirt2||t.shirt),uShorts:d(t.shorts),uSocks:d(t.socks),uShortsTrim:d(A),uSockTrim:d(m),uBoot:d(this.bootLk.boot),uSole:d(this.bootLk.sole),uBootAcc:d(this.bootLk.acc),uFootY:{value:0},uHeelZ:{value:-.05},uToeZ:{value:.2},uFootX:{value:.09},uCut:{value:new St(...y)},uArmW:{value:_},uCapt:{value:0},uSkin:d(h),uHair:d(u),uTrim:d(r),uBand:d(l),uGlove:d("#f2f2f2"),uLip:d(is(h,"#7a2a2a",.4)),uScalp:d(a===1?is(u,h,.5):is(u,"#000000",.12)),uScalpW:{value:this.pro?e.fem&&a>=3?1:.4:1},uBrow:d(is(u,h,.22)),uBrowW:{value:this.pro?.3:e.fem?.88:.95},uBrowT:{value:e.fem?.3:.12},uHairH:{value:this.pro?0:a===1?.0015:.004},uMask2:{value:this.mask2},uBeard:d(is(u,h,.45)),uBeardW:{value:!e.fem&&((e.num||0)*7+(e.skin||"").charCodeAt(3))%4===0?.35:0},uPat:{value:f[t.pat]||0},uLs:{value:s?1:0},uGk:{value:n?1:0},uLong:{value:t.long?1:0},uHip:{value:o.thigh_l.head[1]},uKnee:{value:o.calf_l.head[1]},uAnkle:{value:o.foot_l.head[1]},uNeck:{value:o.neck_01.head[1]},uHipX:{value:o.thigh_l.head[0]},uHipZ:{value:o.thigh_l.head[2]},uTorZ:{value:o.spine_03.head[2]},uSh:{value:cn(o.upperarm_l.head)},uArm:{value:o.upperarm_l.dir.clone()},uMask:{value:this.mask},uSkinD:{value:this.pro?this.pro.skin[Ic.indexOf(h)>=3?1:0]:null},uFab:{value:this.pro?this.pro.fabric:null},uCalfX:{value:Math.abs(o.calf_l.head[0])},uCalfZ:{value:o.calf_l.head[2]},uNeckZ:{value:o.neck_01.head[2]},uSkinBump:{value:.0025},uLipW:{value:this.pro?.5:1},uHC:Ds.uHC,uRim:Ds.uRim,uRimCol:Ds.uRimCol,uGround:Ds.uGround},this.pro&&e.fem&&a>=3&&this.U.uScalp.value.multiplyScalar(1.8);let v=o.neck_01.head[1],C=o.thigh_l.head[1],b=this.depth={chest:-9,chestLo:-9,back:9,thigh:-9},P=[],D={y:9,z0:9,z1:-9,x:0,n:0};this.parts=[],this.model.traverse(T=>{if(!T.isSkinnedMesh)return;if(T.castShadow=T.receiveShadow=!0,T.name==="Eyes"){T.castShadow=!1;let j=T.material=T.material.clone();j.roughness=this.pro?.12:.25,j.metalness=0,this.env&&(j.envMap=this.env,j.envMapIntensity=.8);let xe={value:new me(this.irisColor())};j.onBeforeCompile=re=>{re.uniforms.uIris=xe,re.fragmentShader=re.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uIris;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float ir = smoothstep(.06, .25, (diffuseColor.r - diffuseColor.b) / max(diffuseColor.r, .02)); float lum = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, uIris * (lum / .22), ir); }`)},j.customProgramCacheKey=()=>"iris3d";return}T.userData.caster=!0,T.geometry=T.geometry.clone(),T.skeleton.update();let B=!!this.pro,N=B?new Zn({roughness:.62,metalness:0,vertexColors:!0,sheen:.08,sheenRoughness:.6,sheenColor:new me("#ffffff"),clearcoat:.7,clearcoatRoughness:.22,envMap:this.env,envMapIntensity:this.P.venue==="day"||this.P.venue==="park"?.35:.6}):new $e({roughness:.62,metalness:0,vertexColors:!0}),k=this.U,O=`kPxW = max(max(length(dFdx(vRest)), length(dFdy(vRest))), 1e-5);
int kPart = kitPart(vRest, vGroup); vec3 kc = kitColorAA(kPart);
if (kPart == 0){ vec4 mk = texture2D(uMask, vKUv); vec3 m2 = texture2D(uMask2, vKUv).rgb; kc = mix(kc, uBeard, m2.r * uBeardW); kc = mix(kc, uLip, mk.g); kc = mix(kc, uBrow, smoothstep(uBrowT, uBrowT + .4, mk.b) * uBrowW); kc = mix(kc, uScalp, mk.r * uScalpW); kc *= (1.0 - .14 * mk.a) * (1.0 - .55 * m2.g) * vColor.rgb; }
diffuseColor.rgb *= kc;`;N.onBeforeCompile=j=>{Object.assign(j.uniforms,k),j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest; attribute float aGroup;`+ng+Lc+(B?sg:"")).replace("#include <project_vertex>","#include <project_vertex>"+rg).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf) * .75; if (k > 0.0){ float cx = sign(aRest.x) * uFootX; objectNormal = normalize(mix(objectNormal, normalize(vec3((aRest.x - cx) * 7.0, 1.0, (zf - .74) * 3.0)), k)); } }`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = aRest; vGroup = aGroup; vKUv = uv;`+(B?" vRestN = normal;":"")+`
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf); float cx = sign(aRest.x) * uFootX; transformed.x -= (aRest.x - cx) * .3 * k; }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
int kp = kitPart(aRest, aGroup); float kth = kitThick(kp) + kitFlare(kp, aRest, aGroup);
if (int(aGroup + .5) == 2 || int(aGroup + .5) == 3) kth += uArmW;
if (kp == 1) kth *= clamp((uNeck - .03 - aRest.y) / .06, 0.0, 1.0);
if (kp == 0 && int(aGroup + .5) == 8) kth += uHairH * texture2D(uMask, uv).r;
transformed += objectNormal * kth;`),j.fragmentShader=j.fragmentShader.replace("#include <common>","#include <common>"+ng+WM+Lc+(B?sg+XM:"")).replace("#include <opaque_fragment>",og+"#include <opaque_fragment>").replace("#include <color_fragment>",B?O.replace("vec3 kc = kitColorAA(kPart);","vec3 kc = kitColorAA(kPart); "+qM).replace("kc = mix(kc, uLip, mk.g);","kc = mix(kc, uLip, mk.g * uLipW);"):O).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(B?"if (kPart == 0) roughnessFactor = .46; else if (kPart == 4) roughnessFactor = .34; else roughnessFactor = .74;":"if (kPart == 0) roughnessFactor = .5; else if (kPart == 4) roughnessFactor = .3;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+QM),B&&(j.fragmentShader=j.fragmentShader.replace("#include <normal_fragment_maps>",$M).replace("#include <lights_physical_pars_fragment>","#include <lights_physical_pars_fragment>"+YM).replace("#include <lights_physical_fragment>",KM()))},N.customProgramCacheKey=()=>B?"kit3dpro4":"kit3d4",T.material=N;let F=T.geometry,q=F.attributes.skinIndex,z=F.attributes.skinWeight,U=F.attributes.position.count,te=new Float32Array(U*3),ce=new Float32Array(U),ye=new Uint8Array(U),Xe=new Float32Array(U),ee=T.skeleton.bones;for(let j=0;j<U;j++){let xe=0,re=-1;for(let qe=0;qe<4;qe++){let ht=z.getComponent(j,qe);ht>re&&(re=ht,xe=q.getComponent(j,qe))}T.getVertexPosition(j,c);let _e=ee[xe].name,Ie=GM(_e);te[j*3]=c.x,te[j*3+1]=c.y,te[j*3+2]=c.z,ce[j]=Ie,ye[j]=HM.test(_e)?1:0,Xe[j]=VM(c,Ie,k),(Ie===1||Ie===4)&&(Math.abs(c.x-.062)<.03&&c.y>v-.115&&c.y<v-.065&&(b.chest=Math.max(b.chest,c.z)),Math.abs(c.x)<.09&&c.y>v-.31&&c.y<v-.24&&(b.chestLo=Math.max(b.chestLo,c.z)),Math.abs(c.x)<.1&&c.y>v-.27&&c.y<v-.08&&(b.back=Math.min(b.back,c.z))),Ie===5&&c.x<-.05&&c.x>-.13&&c.y>C-.09&&c.y<C+.01&&(b.thigh=Math.max(b.thigh,c.z)),Ie===7&&(D.y=Math.min(D.y,c.y),D.z0=Math.min(D.z0,c.z),D.z1=Math.max(D.z1,c.z),D.x+=Math.abs(c.x),D.n++),_e==="Head"&&P.push([c.x,c.y,c.z])}F.setAttribute("aRest",new $t(te,3)),F.setAttribute("aGroup",new $t(ce,1)),this.parts.push({mesh:T,arm:ye,cloth:Xe})}),b.chest>-9&&b.back<9&&(this.U.uTorZ.value=(b.chest+b.back)/2),this.fb=D,D.n&&(this.U.uFootY.value=D.y,this.U.uHeelZ.value=D.z0,this.U.uToeZ.value=D.z1,this.U.uFootX.value=D.x/D.n);let M=Math.max(...P.map(T=>T[1])),x=(T,B=.03)=>{let N={front:-9,back:9,half:0};for(let[k,O,F]of P)Math.abs(O-(M-T))>.012||(N.back=Math.min(N.back,F),N.half=Math.max(N.half,Math.abs(k)),Math.abs(k)<B&&(N.front=Math.max(N.front,F)));return N};this.head={top:M,skull:x(.04),skull2:x(.07),mid:x(M-o.eye[1],.1)}}pin(e,t,n,s){let r=this.bones[e];if(!r)return;let o=new it().copy(r.matrixWorld).invert(),a=new Je;return r.getWorldQuaternion(a),t.position.copy(n).applyMatrix4(o),t.quaternion.copy(a).invert(),s&&t.quaternion.multiply(s),r.add(t),t}irisColor(){let e=this.p,t=Ic.indexOf(e.skin),n=((e.num||0)*13+(e.hair||"").charCodeAt(2))%5;return t>=3||t<0?["#3a2314","#4a2a16","#2d1a0e","#4a2a16","#5a3a1a"][n]:["#5a3a1a","#6b4b20","#5d7a8a","#4e7a5a","#3a2314"][n]}face(){let e=this.p,t=this.kit,n=e.skin||"#e0ac85",s=e.hair||"#1b1410",r=e.hs||0,o=t.trim||"#ffffff",a=(U,te,ce)=>new I(U,te,ce),l=this.J,c=this.head,h=c.top,u=l.eye[1],f=(c.mid.front+c.mid.back)/2,d=Math.max(c.skull.half,c.skull2.half)+.003,g=h-u+.002,A=(c.mid.front-c.mid.back)/2+.002,m=new $e({color:s,map:this.hairTex,bumpMap:this.hairTex,bumpScale:.0025,roughness:.8,vertexColors:!0}),p=Math.acos(Math.min(.95,.062/g))/Qn,y=74,_=112,v=this.pro?new $e({color:new me(s).multiplyScalar(3.2*.72/(this.hairTex.userData.mean||.8)),map:this.hairTex,bumpMap:this.hairTex,bumpScale:.0015,roughness:.68,vertexColors:!0,envMap:this.env,envMapIntensity:.4}):null,C=(U,te=p,ce=_,ye=y,Xe=m)=>{let ee=new Oe(n1(d,g,A,U,te*Qn,ye*Qn,ce*Qn,e.num||1),Xe);return ee.castShadow=!0,ee.userData.caster=!0,this.pin("Head",ee,a(0,u,f))},b=(U,te)=>.009*(1-mt((te-.35)/.65))+.0015*Math.max(0,Math.cos(U))*(1-mt(te/.3))+.0015,P=(U,te)=>.007*(1-mt((te-.7)/.3))+.0015,D=e.fem&&r>=3;this.pro?(this.proFace(a(0,u,f),A,d,g,D),D&&(this.sleek=C(P,p,r===3?100:128,r===3?70:76,v))):r===2?(this.hairBig=C((U,te)=>.034*(1-mt((te-.75)/.25))+.003,60,118,80),this.hairR=A+.034):r===0?C(b):r===3?C(e.fem?P:b,p,100,70):(r===4||r===5)&&C(P,p,128,76);let M=U=>{let te=U.attributes.position.count;return U.setAttribute("color",new ct(new Float32Array(te*3).fill(1),3)),U},x=(U,te,ce=1)=>{let ye=M(new Ki(U,14,10));ye.scale(1,ce,1);let Xe=new Oe(ye,v||m);return Xe.castShadow=!0,Xe.userData.caster=!0,this.pin("Head",Xe,te)};if(this.knots=[],r===3){let U=x(.028,a(0,h+.012,f-.035),.8);U&&this.knots.push({m:U,base:U.position.clone(),k:.35})}if(r===5){let U=x(.036,a(0,h-.045,c.mid.back-.015),.85);U&&this.knots.push({m:U,base:U.position.clone(),k:.45})}if(r===4){this.tailPin=this.pin("Head",new Kt,a(0,h-.075,c.mid.back+.002)),this.tailRest=new I(0,-Math.cos(.4),-Math.sin(.4));let U=v||m;this.tail=[0,1].map(te=>{let ye=new Oe(s1(te,.085),U);return ye.castShadow=!0,ye.userData.caster=!0,ye.userData.len=.085,this.o.scene.add(ye),ye}),this.pin("Head",new Oe(new fc(.0125,.0042,6,18),new $e({color:"#16161a",roughness:.45})),a(0,h-.075,c.mid.back+.002),new Je().setFromAxisAngle(new I(1,0,0),Math.PI/2+.25))}let T=this.depth,B=String(e.num||0),N='Oswald, Impact, "Arial Narrow", sans-serif',k=l.neck_01.head[1],O=l.thigh_l.head[1],F=(U,te,ce,ye)=>{U.font="700 "+ce+"px "+N;let Xe=U.measureText(te).width;Xe>ye&&(U.font="700 "+Math.floor(ce*ye/Xe)+"px "+N)},q=U=>Nt(128,160,(te,ce,ye)=>{te.fillStyle=o,F(te,U,136,112),te.textAlign="center",te.textBaseline="middle",te.fillText(U,ce/2,ye/2+6)}),z=(U,te,ce,ye,Xe,ee)=>{let j=new Oe(new rn(U,te),new $e({map:ce,transparent:!0,roughness:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return j.renderOrder=1,this.pin(ye,j,Xe,ee)};if(e.num&&!t.plain&&T.back<9&&z(.2,.25,q(B),"spine_03",a(0,k-.195,T.back-.016),new Je().setFromAxisAngle(new I(0,1,0),Math.PI)),this.fb&&this.fb.n&&this.role!=="press"){let U=this.fb,te=ig(new $e({color:this.bootLk.acc,roughness:.4}),"ground1"),ce=l.ball_l.head[2],ye=[[.03,.016,.012],[.13,.024,.012],[.165,.03,.012],[.2,.022,.011]];this.studs=[];for(let[Xe,ee]of[["l",1],["r",-1]]){let j=ee*U.x/U.n,xe={foot:[],ball:[]};for(let[re,_e,Ie]of ye)for(let qe of[-1,1]){let ht=new zr(.0065,Ie,6);ht.rotateX(Math.PI);let et=U.z0+re;ht.translate(j+qe*_e,U.y-Ie/2+.003,et),(et>ce-.01?xe.ball:xe.foot).push(ht)}for(let[re,_e]of[["foot_"+Xe,xe.foot],["ball_"+Xe,xe.ball]]){if(!_e.length)continue;let Ie=new Oe(Is(_e),te);Ie.castShadow=!1,Ie.userData.caster=!1;let qe=this.pin(re,Ie,a(0,0,0));qe&&this.studs.push(qe)}}}if(T.chest>-9&&!t.plain){let U=new Oe(new er(.026,18),new $e({color:o,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}));this.pin("spine_03",U,a(.062,k-.09,T.chest+.014));let te=new Oe(new er(.015,14),new $e({color:t.shirt2||t.shirt,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}));this.pin("spine_03",te,a(.062,k-.09,T.chest+.016))}T.chestLo>-9&&t.pat!=="hoops"&&t.sponsor&&z(.19,.05,Nt(304,80,(U,te,ce)=>{U.fillStyle=t.plain?"#15161a":o;let ye=t.sponsor;F(U,ye,54,280),U.textAlign="center",U.textBaseline="middle",U.fillText(ye,te/2,ce/2+2)}),"spine_02",a(0,k-.275,T.chestLo+.016)),e.num&&!t.plain&&T.thigh>-9&&z(.055,.07,q(B),"pelvis",a(-.09,O-.04,T.thigh+.012))}proFace(e,t,n,s,r){let o=this.p,a=this.pro,l=o.hs||0,c=o.hair||"#1b1410",h=o.skin||"#e0ac85",u=this.parts[0].mesh,f=u.parent,d=this.eth,g=(P,D,M)=>{let x=new Fo(P.geo,D);return x.frustumCulled=!1,x.castShadow=M,x.receiveShadow=!0,x.userData.caster=M,f.add(x),x.bind(u.skeleton,u.bindMatrix),x.updateMorphTargets(),x.morphTargetInfluences&&x.morphTargetInfluences.length>=2&&(x.morphTargetInfluences[0]=d.african,x.morphTargetInfluences[1]=d.asian),x},A=l===2?"afro01":l===1?"short02":l===0?"short01":"short04",m=a.hair[A];r||(this.hairMesh=g(m,t1(new $e({map:m.tex,color:new me(c).multiplyScalar(3.2),alphaTest:.4,alphaToCoverage:!0,side:Dt,roughness:.68,bumpMap:m.tex,bumpScale:.0015,envMap:this.env,envMapIntensity:.4}),this.hairU={uLag:{value:new I},uHC:{value:e.clone()},uHR:{value:new I(n,s,t)}}),!0)),r||(this.hairAmp={short01:.2,short02:.04,short04:.3,afro01:.1}[A]),l===2&&(this.hairBig=this.pin("Head",new Kt,e),this.hairR=t+.034),g(a.brow,new $e({map:a.brow.tex,color:is(c,h,.2),alphaTest:.25,side:Dt,roughness:.75,transparent:!0,depthWrite:!1}),!1).renderOrder=2,g(a.lash,new $e({map:a.lash.tex,color:"#1a1512",alphaTest:.25,side:Dt,roughness:.7,transparent:!0,depthWrite:!1}),!1).renderOrder=2;let p=this.fb;if(!p||!p.n||this.role==="press")return;let y=u.geometry,_=y.attributes.aRest,v=y.attributes.aGroup,C=this.J.ball_l.head[2],b=ig(new $e({color:this.bootLk.sole,roughness:.5,envMap:this.env,envMapIntensity:.3}),"ground1env");for(let[P,D]of[["l",1],["r",-1]]){let M={foot:[],ball:[]};for(let x=0;x<_.count;x++){if(v.getX(x)!==7)continue;let T=_.getX(x),B=_.getY(x),N=_.getZ(x);Math.sign(T)!==D||B>p.y+.028||(N>C-.012?M.ball:M.foot).push([T,N])}for(let[x,T]of[["foot_"+P,M.foot],["ball_"+P,M.ball]]){if(T.length<3)continue;let B=new Oe(e1(jM(T),p.y+.006,p.y-.005,.003),b);B.castShadow=!0,B.userData.caster=!0,this.pin(x,B,new I(0,0,0));let N=B.geometry.attributes.position,k=new Set,O=[];for(let F=0;F<N.count;F++){if(N.getY(F)>p.y-.0045)continue;let q=N.getX(F).toFixed(4)+","+N.getZ(F).toFixed(4);k.has(q)||(k.add(q),O.push(N.getX(F),N.getY(F),N.getZ(F)))}(this.soleB||(this.soleB=[])).push({m:B,pts:O})}}}soleLow(){let e=this._sv||(this._sv=new I),t=9;for(let{m:n,pts:s}of this.soleB){let r=n.matrixWorld;for(let o=0;o<s.length;o+=3)e.set(s[o],s[o+1],s[o+2]).applyMatrix4(r),e.y<t&&(t=e.y)}return t-this.group.position.y}hands(){let e=this.J,t=this.role==="gk",n=(r,o)=>new Je().setFromAxisAngle(r,o);this.fing=[];let s={index:[[.22,.32,.22],[.95,1.25,.7]],middle:[[.3,.42,.28],[1.05,1.3,.7]],ring:[[.38,.5,.32],[1.1,1.3,.7]],pinky:[[.46,.58,.36],[1.15,1.3,.7]]};for(let r of["l","r"]){let o=e["index_01_"+r],a=e["middle_01_"+r],l=e["pinky_01_"+r],c=e["thumb_01_"+r];if(!o||!a||!l||!c)continue;let h=o.dir.clone(),u=cn(o.head).sub(cn(l.head)).normalize(),f=h.clone().cross(u).normalize();f.dot(cn(c.head).sub(cn(o.head)))<0&&f.negate();for(let m of["index","middle","ring","pinky"]){let p=e[`${m}_01_${r}`]&&e[`${m}_01_${r}`].dir;if(!p)continue;let y=-Math.atan2(a.dir.clone().cross(p).dot(f),a.dir.dot(p))*(t?.45:.8),_=p.clone().applyQuaternion(n(f,y));["01","02","03"].forEach((v,C)=>{let b=this.bones[`${m}_${v}_${r}`];if(!b)return;let P=C?e[b.name].dir:_,D=P.clone().cross(f).normalize(),M=s[m][0][C]*(t?.7:1),x=t?M*1.2:s[m][1][C],T=C?null:n(f,y),B=n(D,M),N=n(D,x);T&&(B.multiply(T),N.multiply(T)),this.fing.push({b,R:B,G:N}),b.quaternion.copy(B)})}let d=this.bones["thumb_01_"+r],g=this.bones["thumb_02_"+r],A=this.bones["thumb_03_"+r];if(d){let m=y=>{let _=e[y+"_02_"+r];return _?new Je().setFromUnitVectors(c.dir,cn(_.head).sub(cn(c.head)).normalize()):new Je},p=new Je;this.fing.push({b:d,R:p.clone().slerp(m("index"),.5),G:p.clone().slerp(m("middle"),t?.4:.62)})}for(let[m,p,y]of[[g,.2,.45],[A,.22,.55]]){if(!m)continue;let _=e[m.name].dir.clone().cross(f).normalize();this.fing.push({b:m,R:n(_,p),G:n(_,t?p*1.2:y)})}}for(let r of this.fing)r.b.quaternion.copy(r.R);this.gripK=0,this.model.updateMatrixWorld(!0)}fingers(e,t){let n=t>0?1-Math.exp(-t/.12):1;this.gripK+=(e-this.gripK)*n;let s=this.gripK;if(this.fing)for(let r of this.fing)r.b.quaternion.slerpQuaternions(r.R,r.G,s)}heading(e){let t=this.E,n=this.P,s=this.p,r=0,o=0;for(let C=0;C<6;C++){let b=t.vel(s,e-C*.05);r+=b.vx,o+=b.vy}r/=6,o/=6;let a=Math.hypot(r,o),l=s.official?mt((a-1)/1.1):mt((a-.3)/.9),c=0,h=s.face===-1?1:-1;if(s.keepHdg&&this.hdg&&(c=this.hdg.x,h=this.hdg.y),s.official&&(c=-Math.sign(s.x)||1,h=0),n.pk&&e<n.pk.tk+.1&&this.role!=="kicker"&&this.role!=="gk"){let C=t.at(s,e);c=-C.x,h=11-C.y;let b=Math.hypot(c,h)||1;c/=b,h/=b}let u=a?r/a:0,f=a?o/a:0,d=a>.001&&u*c+f*h<-.3?mt((a-1.4)/1):1,g=Math.atan2(c*f-h*u,c*u+h*f);if(Math.abs(g)>2.8){let C=t.at(s,e),b=t.facing?C.x-s.x+(s.ph0!=null?s.ph0:s.x):C.x;Math.abs(b)>.5&&(g=Math.abs(g)*Math.sign(h*b||1))}let A=l*d*g;s.official&&(A=Math.max(-.87,Math.min(.87,A)));let m=Math.atan2(h,c)+A,p=Math.cos(m),y=Math.sin(m),_=this.kickInfo(e);_&&_.u>0&&(p=p*(1-_.u)+_.dx*_.u,y=y*(1-_.u)+_.dy*_.u);let v=Math.hypot(p,y)||1;return{x:p/v,y:y/v,sp:a,vx:r,vy:o}}kickInfo(e){let t=this.E,n=this.P,s=this.p,r=n.shot,o=null;if(r&&r.r===s&&e>r.ts-.5&&e<r.ts+.75?o=r.ts:s.kickAt!=null&&e>s.kickAt-.5&&e<s.kickAt+.75&&(o=s.kickAt),o==null)return null;let a=t.ballAt(n,o+.02),l=t.ballAt(n,o+.22),c=l.x-a.x,h=l.y-a.y,u=Math.hypot(c,h)||1;c/=u,h/=u;let f=e<o-.2?mt((e-o+.5)/.3):e<o+.35?1:1-mt((e-o-.35)/.4);return(!this._ki||this._ki.a!==o)&&(this._ki={a:o,style:r&&r.r===s&&o===r.ts?"inst":t.kickStyle(n,o),v:t.pspd(s,o-.15)}),{a:o,u:f,dx:c,dy:h,k:(e-o+.3)/.75,style:this._ki.style,v:this._ki.v}}kickSetup(e){if(this._ks&&this._ks.a===e.a)return this._ks;let t=this.E,n=this.P,s=this.p,r=e.a,o=t.at(s,r),a=t.ballAt(n,r-.001),l=a.x-o.x,c=a.y-o.y,h=l*e.dx+c*e.dy,u=l*e.dy-c*e.dx,f=u>=0?0:1,d=Math.sign(this.J.thigh_r.head[0])||-1,g=this.J[f?"thigh_l":"thigh_r"].head[0]*this.sc,A=t.pose(e.v,t.phase(s,r),1,0);t.kickPose(A,.4,e.v,1,f,e.style);let m=A.legs[f],p=m.ft.x+(m.toe.x-m.ft.x)*(e.style==="side"?.35:.8),y=g-(e.style==="side"?Math.sign(g)*.05:0),_=u*d-y,v=h-.11-p,C=Math.max(-.2,Math.min(.2,_/.9));return this._ks={a:r,foot:f,lat:C,sx:Math.max(-.45,Math.min(.45,_-C*.9)),sz:Math.max(-.45,Math.min(.45,v))}}update(e,t,n){this.tPlay=e;let s=this.E,r=this.P,o=this.p,a=s.at(o,e),l=this.heading(e);if(this.hT!=null&&(e<this.hT-1e-6||e-this.hT>.25)&&(this.hdg=null,this.pAng=null,this.omega=0),!this.hdg)this.hdg={x:l.x,y:l.y};else{let se=1-Math.exp(-t/.09);this.hdg.x+=(l.x-this.hdg.x)*se,this.hdg.y+=(l.y-this.hdg.y)*se;let ve=Math.hypot(this.hdg.x,this.hdg.y)||1;this.hdg.x/=ve,this.hdg.y/=ve}if(this.group.position.copy(Fe(a.x,a.y,0)),this.group.rotation.y=Math.atan2(-this.hdg.y,-this.hdg.x),this.studs&&n&&n.cam){let se=n.cam.position.distanceTo(this.group.position)<30;if(se!==this.studsOn){this.studsOn=se;for(let ve of this.studs)ve.visible=se}}let c=s.pspd(o,e),h=s.phase(o,e),u=(s.pspd(o,e)-s.pspd(o,e-.12))/.12,f=this.kickInfo(e),d=f?this.kickSetup(f):null,g=f&&f.k>0&&f.k<1?mt(f.k/.14)*(1-mt((f.k-.86)/.14)):0,A=Math.hypot(l.vx,l.vy),m=A>.3?(l.vx*this.hdg.x+l.vy*this.hdg.y)/A:1,p=A>.3&&Math.sign(this.hdg.x*l.vy-this.hdg.y*l.vx)||1,y=A>.3?Math.acos(Math.max(-1,Math.min(1,m))):0,_=g,v=mt((y-115*Qn)/(45*Qn)),C=mt((y-35*Qn)/(45*Qn)),b=this.rk=s.readyPh?s.readyK?s.readyK(o,e):1:0,P=this.gT==null?-1:e-this.gT,D=!(P>=0&&P<.25),M=s.moPose?b:this.judgedFade(e,.2),x=this.gE||(this.gE={});this.gT=e;let T=(se,ve,Re,nt=Re)=>{let Qe=D||x[se]==null?ve:Math.max(x[se]-nt*P,Math.min(x[se]+Re*P,ve));return x[se]=ve+(Qe-ve)*M},B=T("spd",c,12),N=T("bk",v,1/.3),k=T("wl",C*(1-v)*p,5),O=Math.abs(k),F=k>0?1:k<0?-1:p,q=N*(1-_),z=(O+C*v*_*(1-M))*(1-_),U=s.pose(B,h,1,u,b>0?{t:e,ph0:s.readyPh(o),k:(1-g)*b,bk:q*b}:null);f&&f.k>0&&f.k<1&&(s.kickPose(U,f.k,f.v,1,d.foot,f.style),U.legs[d.foot].lat=d.lat);let te=s.actPose?U.arms.map(se=>[se.el.x,se.el.y,se.hd.x,se.hd.y]):null,ce=U.armOut||0,ye=s.actPose?U.legs.map(se=>[se.kn.x,se.kn.y,se.ft.x,se.ft.y]):null,Xe=[U.hip.x,U.hip.y,U.lean];s.actPose&&s.actPose(U,o,e);{let se=Math.abs((U.armOut||0)-ce)*20;te&&U.arms.forEach((ve,Re)=>{let nt=te[Re];nt&&(se=Math.max(se,Math.hypot(ve.el.x-nt[0],ve.el.y-nt[1])*20,Math.hypot(ve.hd.x-nt[2],ve.hd.y-nt[3])*20))}),this.armAct=Math.min(1,se),ye&&U.legs.forEach((ve,Re)=>{let nt=ye[Re];nt&&(se=Math.max(se,Math.hypot(ve.kn.x-nt[0],ve.kn.y-nt[1])*20,Math.hypot(ve.ft.x-nt[2],ve.ft.y-nt[3])*20))}),se=Math.max(se,Math.hypot(U.hip.x-Xe[0],U.hip.y-Xe[1])*20,Math.abs(U.lean-Xe[2])*8),this.act=Math.min(1,se)}let ee=mt((B-.25)/.7);ee<1&&(U.lean+=(1-ee)*.012*Math.sin(e*1.3+this.ph0));{let se=Math.atan2(this.hdg.y,this.hdg.x),ve=this.pAng==null?0:se-this.pAng;ve=Math.atan2(Math.sin(ve),Math.cos(ve)),this.pAng=se;let Re=t>0?ve/t:0;this.omega=(this.omega||0)+(Re-(this.omega||0))*(1-Math.exp(-t/.15))}let j=Math.max(-.2,Math.min(.2,-.03*this.omega*c))*ee,xe=0;if(this.role==="gk"&&!(f&&f.k>0&&f.k<1)){let se=s.ballAt(r,e),ve=mt((38-Math.hypot(se.x,se.y))/12)*(1-mt((c-.8)/1.2));this.gkS!=null&&t>0&&t<.1&&(ve=Math.max(this.gkS-t/.25,Math.min(this.gkS+t/.25,ve))),this.gkS=ve,ve>0&&r1(U,ve),xe=ve}else this.gkS=0;let re=(1-_)*(1-z)*(1-q)*(1-(this.act||0))*(1-xe)*T("run",mt((B-.7)/.6),4,20),_e=null;re>0&&o.act&&s.moPose&&(re*=Math.max(mt((-e-.15)/.3),mt((e-1.2)/.6))),re>.002?_e=this.runSample(B,h):re=0,this.runArm=_e&&!s.moPose?{S:_e,w:re}:null;let Ie=f&&f.k>0&&f.k<1,qe=Ie?0:Math.cos(h)*(3+4*Math.min(1,B/7))*Qn*(1-z)*mt((B-.3)/1.2);if(this.applyPose(U,z,F,(1-ee)*.02*Math.sin(e*.9+this.ph0)+j,qe,ee,U.bk!=null?Math.max(0,q-U.bk):q),_e&&s.moPose)this.moApply(_e,re,"r");else if(_e&&UM){let se=this.judgedFade(e);se>.002&&this.moApply(_e,re*se,"r")}let ht=0;if(s.moPose){let se=s.moPose(o,e);se&&se.w>0&&(this.moApply(se.S,se.w,"m"),ht=se.w)}!ht&&this.moOn&&(this.moOn=!1,this.shadow.position.set(0,.015,0)),this.fingers(this.role==="gk"?0:o.flag?1:mt((c-1.6)/3.5)*(1-ht),t),this.lookAR=0;{let se=s.reactOf(r,o,e);if(se){let ve=se.k,Re=se.w;se.pose==="up1"?(this.armUp("r",ve,Re),this.lookAR=ve):se.pose==="up2"?(this.armUp("r",ve,Re),this.armUp("l",ve,-Re)):se.pose==="head"?this.armsHead(ve):se.pose==="out"&&(this.armsOut(ve),this.lookAR=ve*.8)}}if(o.letRun!=null){let se=mt((e-o.letRun)/.3)*(1-mt((e-o.letRun-1.1)/.4));se>0&&(this.armUp("r",se*.7),this.armUp("l",se*.7))}{let se=s.ballAt(r,e),ve=se.x-a.x,Re=se.y-a.y,nt=Math.hypot(ve,Re)||1,Qe=(ve*this.hdg.x+Re*this.hdg.y)/nt,L=(this.hdg.x*Re-this.hdg.y*ve)/nt,w=nt<.6?0:Math.max(-1.05,Math.min(1.05,Math.atan2(L,Qe)))*(1-.6*mt((c-4)/3))*(Ie?1-mt(f.k/.2):1);if(this.lookAR>0){let ie=s.SIDE.x-a.x,Ve=Math.abs(ie)||1,Te=Math.max(-1.05,Math.min(1.05,Math.atan2(-this.hdg.y*ie/Ve,ie*this.hdg.x/Ve)));w=w*(1-this.lookAR)+Te*this.lookAR}w*=1-ht,this.look+=(w-this.look)*(1-Math.exp(-t/.25));let $=new Je().setFromAxisAngle(Pc,this.look*.65),oe=new Je().setFromAxisAngle(Pc,this.look*.35),ue=U.kick?.42*U.kick.look:0;this.bones.Head.quaternion.multiply($).multiply(new Je().setFromAxisAngle(Rc,ue*.7)),this.bones.neck_01.quaternion.multiply(oe).multiply(new Je().setFromAxisAngle(Rc,ue*.3))}this.hdrUp=0,this.o.hdr&&this.role==="passer"&&e>-.45&&e<.5&&this.header((e+.45)/.95);{let se=d&&!this.role.startsWith("def")&&this.role!=="gk"?mt((e-f.a+.5)/.35)*(1-mt((e-f.a-.255)/.35)):0;this.model.position.x=d?d.sx*se:0,this.model.position.z=d?d.sz*se:0}this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0);let et,Xt=.18;if(this.soleB&&!ht&&b>.999&&!this.diving&&!(this.act>.01)){let se=this.soleLow()-this.lift-(this.hdrUp||0);et=se<-.002?-.002-se:c<2.2&&se>.013?.013-se:0,Xt=.1,et-this.lift>.01&&(this.lift=et-.01)}else{let se=this.lowest()-this.lift;et=se<-.01?-se-.01:0,ht>0&&et-this.lift>.02&&(this.lift=et-.02)}if(this.lift+=(et-this.lift)*(1-Math.exp(-t/(et>this.lift?.04:Xt))),Math.abs(this.lift)>1e-4&&(this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0)),this.shadow.scale.set(1.1+.25*ee,.9,1),this.footSh){let se=new I,ve=new I;for(let Re of["l","r"]){let nt=this.footSh[Re];this.bones["foot_"+Re].getWorldPosition(se),this.group.worldToLocal(se),this.bones["ball_"+Re].getWorldPosition(ve),this.group.worldToLocal(ve);let Qe=ve.x-se.x,L=ve.z-se.z;nt.position.set((se.x+ve.x)/2+Qe*.35,.012,(se.z+ve.z)/2+L*.35),nt.rotation.set(-Math.PI/2,0,Math.atan2(-L,Qe)),nt.material.opacity=Math.max(0,1-(Math.min(se.y,ve.y)-this.footRest)/.14)}}let V=this.role==="gk"&&o._dive&&e>=o._dive.t0?o._dive:null;V?this.dive(e-V.t0,Math.sign(-this.hdg.y*V.side)||1):this.diving&&(this.diving=!1,this.model.quaternion.identity(),this.shadow.position.x=0,this.model.updateMatrixWorld(!0));let In=(U.body&&Math.abs(U.body.roll)>.001?U.body.roll:0)*(1-ht);Math.abs(In)>.001?this.roll(In):this.rolled&&(this.rolled=!1,this.model.quaternion.identity(),this.model.updateMatrixWorld(!0)),this.hairStep(e),o.flag&&this.flagStep(e,l)}flagStep(e,t){let n=this.p,s=this.E,r=this.P;if(!this.flagM){let b=Nt(64,48,(O,F,q)=>{for(let z=0;z<4;z++)for(let U=0;U<3;U++)O.fillStyle=(z+U)%2?"#f5cf1c":"#de2026",O.fillRect(z*F/4,U*q/3,F/4,q/3)}),P=6,D=5,M=new rn(1,1,D,P),x=new Oe(M,new $e({map:b,roughness:.8,side:Dt,emissive:"#ffffff",emissiveMap:b,emissiveIntensity:.12})),T=new Oe(new vi(.011,.011,.58,8),new $e({color:"#202226",roughness:.5}));for(let O of[x,T])O.castShadow=!0,O.userData.caster=!0,this.o.scene.add(O);x.frustumCulled=!1;let B=s.rRef?s.rRef(r,0):{x:0,y:52.5},N=s.at(n,0),k=(B.y-N.y)*(-Math.sign(n.x)||1)>=0;this.flagM={cloth:x,pole:T,s:k?"l":"r",NA:P,NB:D,e:new I,t:null}}let o=this.flagM,a=o.s,l=new I,c=new I,h=new I;this.bones["hand_"+a].getWorldPosition(l),(this.bones["middle_01_"+a]||this.bones["hand_"+a]).getWorldPosition(c),this.bones["lowerarm_"+a].getWorldPosition(h);let u=l.clone().sub(h).normalize(),f=l.clone().lerp(c,.85),d=u.multiplyScalar(.55).add(new I(0,-1,0)).normalize(),g=Fe(t.vx,t.vy,0),A=Math.hypot(t.vx,t.vy),m=g.lengthSq()>.04?g.normalize().negate():null;m||(m=o.e.lengthSq()?o.e.clone():Fe(0,-1,0)),o.t==null||e<o.t-1e-6||e-o.t>.25?o.e.copy(m):o.e.lerp(m,.12),o.t=e,m=o.e.clone().sub(d.clone().multiplyScalar(o.e.dot(d))),m.lengthSq()<1e-6&&(m=Fe(0,-1,0)),m.normalize();let p=d.clone().cross(m).normalize(),y=o.cloth.geometry.attributes.position,_=.012+.02*Math.min(1,A/5),v=e*(5+A*1.6),C=new I;for(let b=0;b<=o.NA;b++)for(let P=0;P<=o.NB;P++){let D=b/o.NA,M=P/o.NB,x=b*(o.NB+1)+P;C.copy(f).addScaledVector(d,.1+D*.36+M*M*.03).addScaledVector(m,M*.3).addScaledVector(p,Math.sin(M*6-v+D*1.5)*_*M),y.setXYZ(x,C.x,C.y,C.z)}y.needsUpdate=!0,o.cloth.geometry.computeVertexNormals(),o.pole.position.copy(f).addScaledVector(d,.23),o.pole.quaternion.setFromUnitVectors(Pc,d)}hairStep(e){let t=this.hT==null?-1:e-this.hT;this.hT=e;let n=this.bones.Head,s=n.getWorldPosition(new I),r=!this.hS||t<0||t>.25;r&&(this.hS={o:new I,ov:new I,p:s.clone(),v:new I,tail:null,warm:!1});let o=this.hS,a=t>0&&!r?t:0;if(a>0){let l=s.clone().sub(o.p).divideScalar(a),c=o.warm?l.clone().sub(o.v).divideScalar(a):new I;c.y*=.4,c.length()>40&&c.setLength(40),o.p.copy(s),o.v.copy(l),o.warm=!0;let h=Math.ceil(a/(1/120)),u=a/h,f=2*Math.PI*4.5,d=.4;for(let g=0;g<h;g++)o.ov.addScaledVector(o.o,-f*f*u).addScaledVector(o.ov,-2*d*f*u).addScaledVector(c,-u),o.o.addScaledVector(o.ov,u);o.o.length()>.025&&o.o.setLength(.025)}if(this.hairU){let l=this.hairMesh,c=new ut().setFromMatrix4(l.matrixWorld).invert();this.hairU.uLag.value.copy(o.o).applyMatrix3(c).multiplyScalar(this.hairAmp||0)}if(this.knots&&this.knots.length){let l=n.getWorldQuaternion(new Je).invert(),c=o.o.clone().applyQuaternion(l).divideScalar(this.sc);for(let h of this.knots)h.m.position.copy(h.base).addScaledVector(c,h.k)}this.tail&&this.tailStep(o,a,r)}tailStep(e,t,n){let s=this.tailPin.getWorldPosition(new I),r=this.tailPin.getWorldQuaternion(new Je),o=this.tail.map(m=>m.userData.len*this.sc),a=new I(0,-1,0),l=new I(0,0,1).applyQuaternion(r),c=this.tailRest.clone().applyQuaternion(r).addScaledVector(a,.6).normalize();(n||!e.tail)&&(e.tail={o1:new I,v1:new I,o2:new I,v2:new I,p:s.clone(),v:new I,warm:!1});let h=e.tail;if(t>0){let m=s.clone().sub(h.p).divideScalar(t),p=h.warm?m.clone().sub(h.v).divideScalar(t):new I;p.y*=.5,p.length()>40&&p.setLength(40),h.p.copy(s),h.v.copy(m),h.warm=!0;let y=Math.ceil(t/(1/120)),_=t/y,v=2*Math.PI*1.6,C=.25,b=2*Math.PI*2.2,P=.2,D=new I,M=new I;for(let x=0;x<y;x++)D.copy(h.o1).multiplyScalar(-v*v).addScaledVector(h.v1,-2*C*v),h.v1.addScaledVector(D,_).addScaledVector(p,-_),h.o1.addScaledVector(h.v1,_),M.copy(h.o2).multiplyScalar(-b*b).addScaledVector(h.v2,-2*P*b).sub(D),h.v2.addScaledVector(M,_),h.o2.addScaledVector(h.v2,_);h.o1.length()>.8*o[0]&&h.o1.setLength(.8*o[0]),h.o2.length()>.9*o[1]&&h.o2.setLength(.9*o[1])}let u=m=>{let p=m.dot(l)+.15;return p>0&&m.addScaledVector(l,-p).normalize(),m},f=u(c.clone().multiplyScalar(o[0]).add(h.o1).normalize()),d=s.clone().addScaledVector(f,o[0]),g=u(f.clone().addScaledVector(a,.3).normalize().multiplyScalar(o[1]).add(h.o2).normalize()),A=new Je;for(let[m,p,y]of[[this.tail[0],s,f],[this.tail[1],d,g]])m.position.copy(p),m.quaternion.copy(A.setFromUnitVectors(a,y)),m.scale.setScalar(this.sc)}runSample(e,t){let n=this.runBuf||(this.runBuf={}),s=this.runA||(this.runA={}),r=this.runB||(this.runB={}),o=this.J,a=this.sc;this.Lt==null&&(this.Lt=cn(o.calf_l.head).distanceTo(cn(o.thigh_l.head))*a,this.Lc=cn(o.foot_l.head).distanceTo(cn(o.calf_l.head))*a,this.ankRest=o.foot_l.head[1]*a,this.ballRest=o.ball_l.head[1]*a,this.runDy={});let l=this.E.moPose?1:(this.Lt+this.Lc)/FM;if(this.runAG==null){let B=9,N=9,k=new I;for(let{m:O,pts:F}of this.soleB||[]){let q=O.parent&&O.parent.name;if(q!=="foot_l"&&q!=="ball_l")continue;O.updateMatrix();let z=o[q].head[1];for(let U=0;U<F.length;U+=3)k.set(F[U],F[U+1],F[U+2]).applyMatrix4(O.matrix),q==="ball_l"?N=Math.min(N,z+k.y):B=Math.min(B,z+k.y)}this.runAG=B<8?this.ankRest-this.footOff-B*a:this.ankRest,this.runBG=N<8?this.ballRest-this.footOff-N*a:this.ballRest}let c=this.runAG,h=this.runBG,u=B=>{if(this.runDy[B])return this.runDy[B];let N=yi.cyc(B),k={},O={L:-9,R:-9};for(let F=0;F<N.n;F++){yi.cycle(B,F/N.n,k);for(let q of["L","R"])O[q]=Math.max(O[q],c-k["ankle"+q][1]*l,h-k["toe"+q][1]*l)}for(let F of["L","R"])O[F]+=.008;return this.runDy[B]={b:Math.max(O.L,O.R),L:O.L,R:O.R}},f=0;for(;f<Cc.length-2&&e>Cc[f+1][1];)f++;let[d,g]=Cc[f],[A,m]=Cc[f+1],p=Math.max(0,Math.min(1,(e-g)/(m-g))),y=t/(2*Math.PI);yi.cycle(d,y,s),yi.cycle(A,y,r);let _=yi.cyc(d),v=yi.cyc(A);for(let B of yi.joints){let N=s[B],k=r[B],O=n[B]||(n[B]=[0,0,0]);for(let F=0;F<3;F++)O[F]=N[F]+(k[F]-N[F])*p}if(l!==1){let B=n.pelvis[0];for(let N of yi.joints){let k=n[N];k[0]=B+(k[0]-B)*l,k[1]*=l,k[2]*=l}}let C=(1.6+.36*e)/((_.stride+(v.stride-_.stride)*p)*l),b=u(d),P=u(A),D=B=>b[B]+(P[B]-b[B])*p,M=n.pelvis[0];for(let B of yi.joints){let N=/^(ankle|toe)/.test(B)?B.slice(-1):"b";n[B][1]+=D(N)}let x=0,T=(this.Lt+this.Lc)*Math.cos((11-3*mt((e-2)/3))*Qn);for(let B of["L","R"]){let N=n["ankle"+B],k=n["toe"+B],O=n["hip"+B],F=M+(N[0]-M)*C,q=F-N[0];N[0]=F,k[0]+=q;let z=Math.min((N[1]-c)/.04,(k[1]-h)/.03),U=1-mt((z-.6)/.4);if(U>0){let te=Math.hypot(N[0]-O[0],N[2]-O[2]);x=Math.max(x,U*(O[1]-N[1]-Math.sqrt(Math.max(0,T*T-te*te))))}}if(x=Math.max(0,Math.min(.08,x)),x>0)for(let B of yi.joints)/^(ankle|toe)/.test(B)||(n[B][1]-=x);for(let B of["L","R"])this.knee(n["hip"+B],n["knee"+B],n["ankle"+B],n["toe"+B]);return n}judgedFade(e,t=.85){let n=mt((Math.abs(e)-.12)/t),s=this.P.two&&this.P.two.t2;return s!=null&&(n=Math.min(n,mt((Math.abs(e-s)-.12)/t))),n}knee(e,t,n,s){let r=this.Lt,o=this.Lc,a=n[0]-e[0],l=n[1]-e[1],c=n[2]-e[2],h=Math.hypot(a,l,c),u=r+o-.002;if(h>u){let b=u/h,P=n[0],D=n[1],M=n[2];n[0]=e[0]+a*b,n[1]=e[1]+l*b,n[2]=e[2]+c*b,s[0]+=n[0]-P,s[1]+=n[1]-D,s[2]+=n[2]-M,a*=b,l*=b,c*=b,h=u}let f=a/h,d=l/h,g=c/h,A=(r*r-o*o+h*h)/(2*h),m=Math.sqrt(Math.max(0,r*r-A*A)),p=t[0]-e[0],y=t[1]-e[1],_=t[2]-e[2],v=p*f+y*d+_*g;p-=v*f,y-=v*d,_-=v*g;let C=Math.hypot(p,y,_);C<1e-4&&(p=1-f*f,y=-f*d,_=-f*g,C=Math.hypot(p,y,_)||1),t[0]=e[0]+f*A+p/C*m,t[1]=e[1]+d*A+y/C*m,t[2]=e[2]+g*A+_/C*m}moApply(e,t,n=""){let s=this.bones,r=this.J,o=this.worldQ,a=this.sc,l=x=>new I(x[2],x[1],x[0]),c=(x,T)=>l(e[T]).sub(l(e[x])).normalize(),h=(x,T)=>x.clone().sub(T.clone().multiplyScalar(x.dot(T))),u=(x,T,B,N)=>{let k=new Je().setFromUnitVectors(x,T);if(!N)return k;let O=h(B.clone().applyQuaternion(k),T),F=h(N,T);return O.lengthSq()<1e-4||F.lengthSq()<1e-4?k:(O.normalize(),F.normalize(),new Je().setFromAxisAngle(T,Math.atan2(O.clone().cross(F).dot(T),O.dot(F))).multiply(k))},f=this.slSg||(this.slSg={}),d=(x,T)=>{let B=s[x];if(!B)return;let N=B.parent&&B.parent.isBone?o[B.parent.name]:Vr,k=o[x]||N.clone().multiply(B.quaternion),O;if(t>=.999)O=T.clone();else{let F=k.dot(T),q=n+x;(f[q]==null||t<.05||t>.95||Math.abs(F)>.9)&&(f[q]=F<0?-1:1);let z=f[q],U=F*z;if(O=new Je,U>.9995)O.set(k.x+(T.x*z-k.x)*t,k.y+(T.y*z-k.y)*t,k.z+(T.z*z-k.z)*t,k.w+(T.w*z-k.w)*t).normalize();else{let te=Math.acos(Math.max(-1,U)),ce=Math.sin(te);if(ce<1e-4)O.copy(k);else{let ye=Math.sin((1-t)*te)/ce,Xe=Math.sin(t*te)/ce*z;O.set(k.x*ye+T.x*Xe,k.y*ye+T.y*Xe,k.z*ye+T.z*Xe,k.w*ye+T.w*Xe)}}}B.quaternion.copy(N.clone().invert().multiply(O)),o[x]=O},g=cn(r.thigh_l.head).sub(cn(r.thigh_r.head)).normalize(),A=l(e.hipL).sub(l(e.hipR)).normalize(),m=l(e.shL).sub(l(e.shR)).normalize();d("pelvis",u(cn(r.spine_01.head).sub(cn(r.pelvis.head)).normalize(),c("pelvis","spine1"),g,A)),d("spine_01",u(r.spine_01.dir,c("spine1","spine2"),g,A.clone().lerp(m,.35).normalize())),d("spine_02",u(r.spine_02.dir,c("spine2","chest"),g,A.clone().lerp(m,.7).normalize())),d("spine_03",u(cn(r.neck_01.head).sub(cn(r.spine_03.head)).normalize(),c("spine2","neck"),g,m)),d("neck_01",u(r.neck_01.dir,c("chest","neck"),g,m)),d("Head",u(r.Head.dir,c("neck","headTop"),g,m));let p=(x,T)=>{let B=o[s[x].parent.name]||Vr;return new Je().setFromUnitVectors(r[x].dir.clone().applyQuaternion(B).normalize(),T).multiply(B)},y=this.twMem||(this.twMem={}),_=this.twT||(this.twT={}),v=this.tPlay-(_[n]==null?-1e9:_[n]),C=v>0&&v<.1;_[n]=this.tPlay;let b=(x,T,B)=>{let N=mt((B.length()-.15)/.3),k=ar.clone().applyQuaternion(p(x,T));N>0&&k.multiplyScalar(1-N).add(B.clone().normalize().multiplyScalar(N)),k.addScaledVector(T,-k.dot(T));let O=y[n+x],F=O&&O.clone().addScaledVector(T,-O.dot(T));if(F&&C&&F.lengthSq()>1e-4)if(F.normalize(),k.lengthSq()<.04)k=F.clone();else{let q=k.clone().normalize(),z=Math.atan2(F.clone().cross(q).dot(T),F.dot(q)),U=720*Qn*v;Math.abs(z)>U&&(k=F.clone().applyAxisAngle(T,Math.sign(z)*U))}return y[n+x]=k.lengthSq()>1e-8?k.clone().normalize():O,k};for(let[x,T,B,N,k]of[["l","shL","elbL","wrL","handL"],["r","shR","elbR","wrR","handR"]]){d("clavicle_"+x,u(r["clavicle_"+x].dir,c("chest",T)));let O=c(T,B),F=c(B,N),q=h(F,O),z=b("upperarm_"+x,O,q),U=O.clone().cross(z);d("upperarm_"+x,u(r["upperarm_"+x].dir,O,ar,z)),d("lowerarm_"+x,new Je().setFromAxisAngle(F,(x==="l"?30:-30)*Qn).multiply(u(r["lowerarm_"+x].dir,F,r["lowerarm_"+x].dir.clone().cross(ar).normalize(),U))),d("hand_"+x,p("hand_"+x,c(N,k)))}for(let[x,T,B,N,k]of[["l","hipL","kneeL","ankleL","toeL"],["r","hipR","kneeR","ankleR","toeR"]]){let O=c(T,B),F=c(B,N),q=h(F,O).negate(),z=b("thigh_"+x,O,q);d("thigh_"+x,u(r["thigh_"+x].dir,O,ar,z)),d("calf_"+x,u(r["calf_"+x].dir,F,r["calf_"+x].dir.clone().cross(ar).normalize(),O.clone().cross(z))),d("foot_"+x,p("foot_"+x,c(N,k)));let U=s["ball_"+x];U&&(o["ball_"+x]=o["foot_"+x].clone().multiply(U.quaternion))}let P=cn(r.thigh_l.head).add(cn(r.thigh_r.head)).multiplyScalar(.5),D=P.sub(cn(r.pelvis.head)).applyQuaternion(o.pelvis),M=l(e.hipL).add(l(e.hipR)).multiplyScalar(.5/a);s.pelvis.position.lerp(M.sub(D),t),this.shadow.position.set(M.x*a*t,.015,M.z*a*t),this.moOn=!0}legTo(e,t,n,s){let r=this.bones,o=this.J,a=this.worldQ,l=r["thigh_"+e],c=r["calf_"+e],h=l.parent&&l.parent.isBone&&a[l.parent.name]||Vr,u=new Je().setFromUnitVectors(o["thigh_"+e].dir,new I(...n).normalize());this.blendQ(l.quaternion,h.clone().invert().multiply(u),t,"lT"+e),a["thigh_"+e]=h.clone().multiply(l.quaternion);let f=new Je().setFromUnitVectors(o["calf_"+e].dir,new I(...s).normalize());this.blendQ(c.quaternion,a["thigh_"+e].clone().invert().multiply(f),t,"lC"+e),a["calf_"+e]=a["thigh_"+e].clone().multiply(c.quaternion)}blendQ(e,t,n,s){if(n>=.999)return e.copy(t);let r=this.slSg||(this.slSg={}),o=e.dot(t);(r[s]==null||n<.05||n>.95||Math.abs(o)>.9)&&(r[s]=o<0?-1:1);let a=r[s],l=o*a;if(l>.9995)return e.set(e.x+(t.x*a-e.x)*n,e.y+(t.y*a-e.y)*n,e.z+(t.z*a-e.z)*n,e.w+(t.w*a-e.w)*n).normalize();let c=Math.acos(Math.max(-1,l)),h=Math.sin(c);if(h<1e-4)return e;let u=Math.sin((1-n)*c)/h,f=Math.sin(n*c)/h*a;return e.set(e.x*u+t.x*f,e.y*u+t.y*f,e.z*u+t.z*f,e.w*u+t.w*f)}dive(e,t){let n=this.bones,s=this.model,r=mt(e/.5)*1.45,o=Math.sin(Math.PI*Math.min(1,e/.7))*.32,a=mt(e/.3);this.armTo("r",a,[t*.05,1,.3],[0,1,.25]),this.armTo("l",a,[t*.05,1,.3],[0,1,.25]),this.legTo(t>0?"l":"r",a,[-t*.12,-1,.05],[-t*.12,-1,.1]),this.legTo(t>0?"r":"l",a,[-t*.3,-.9,.2],[-t*.2,-.55,-.8]),s.quaternion.identity(),s.updateMatrixWorld(!0);let l=new I,c=new I;n.thigh_l.getWorldPosition(l),n.thigh_r.getWorldPosition(c),l.add(c).multiplyScalar(.5),this.group.worldToLocal(l);let h=l.y+o+(.22-l.y)*mt((e-.35)/.35),u=new Je().setFromAxisAngle(ar,-r*t),f=l.clone().sub(s.position),d=f.clone().applyQuaternion(u);s.quaternion.copy(u),s.position.set(l.x+t*.15*mt(e/.5)-d.x,h-d.y,l.z-d.z),s.updateMatrixWorld(!0),this.shadow.scale.set(1.1+1.3*Math.sin(r),.9,1),this.shadow.position.x=t*.5*Math.sin(r),this.diving=!0}roll(e){let t=this.bones,n=this.model;n.quaternion.identity(),n.updateMatrixWorld(!0);let s=new I,r=new I;t.thigh_l.getWorldPosition(s),t.thigh_r.getWorldPosition(r),s.add(r).multiplyScalar(.5),this.group.worldToLocal(s);let o=new Je().setFromAxisAngle(ar,e),a=s.clone().sub(n.position),l=a.clone().applyQuaternion(o);n.quaternion.copy(o),n.position.set(s.x-l.x,s.y-l.y,s.z-l.z),n.updateMatrixWorld(!0),this.rolled=!0,this.shadow.scale.set(1.1+.9*Math.abs(Math.sin(e)),.9,1)}applyPose(e,t,n,s,r=0,o=0,a=0){let l=this.bones,c=this.J,h=this.worldQ,u=this.sc,f=v=>new Je().setFromAxisAngle(Rc,v),d=v=>new Je().setFromAxisAngle(ar,v),g=v=>{let C=l[v],b=C.parent&&C.parent.isBone?h[C.parent.name]:Vr;return h[v]=b.clone().multiply(C.quaternion)},A=v=>new Je().setFromAxisAngle(Pc,v),m=(v,C)=>{let b=l[v];if(!b)return;let P=b.parent&&b.parent.isBone?h[b.parent.name]:Vr;b.quaternion.copy(P.clone().invert().multiply(C)),g(v)},p=(v,C)=>new Je().setFromUnitVectors(v,C),y=(v,C)=>new I(v.x,-Math.cos(C),Math.sin(C)).normalize();g("root");{let v=c.thigh_l.head,C=c.pelvis.head,b=e.hip.y*(this.legK||1);l.pelvis.position.set(C[0],C[1]+(b/u-v[1]),C[2]+(e.hip.x/u-v[2])),m("pelvis",A(r).multiply(d(s)))}let _=e.lean;["spine_01","spine_02","spine_03"].forEach((v,C)=>m(v,A(r*[.4,-.2,-.8][C]).multiply(f(_))));for(let v of["neck_01","Head"])m(v,f(_*.45));for(let v of["clavicle_l","clavicle_r"])m(v,A(-r*.9).multiply(f(_)));[["r",0],["l",1]].forEach(([v,C])=>{let b=e.legs[C],P=e.hip,D=Math.atan2(b.kn.x-P.x,P.y-b.kn.y),M=2*D*a*(1-(e.ready||0)),x=D-M,T=Math.atan2(b.ft.x-b.kn.x,b.kn.y-b.ft.y)-M,B=Math.atan2(b.toe.x-b.ft.x,b.ft.y-b.toe.y)-M,N=this.rk!=null?this.rk:this.E.readyPh?1:0,k=(x-T)/2*N,O=N,F=(x-k)*t*n+(b.lat||0),q=1-t,z=c["thigh_"+v].dir,U=c["calf_"+v].dir,te=c["foot_"+v].dir,ce=Math.atan2(te.z,-te.y);m("thigh_"+v,d(F).multiply(p(z,y(z,x*q+k*t)))),m("calf_"+v,d(F).multiply(p(U,y(U,T*q-k*t+x*t*.5*(1-O))))),m("foot_"+v,d(F).multiply(p(te,y(te,ce+(B-ce)*q+JM*t)))),g("ball_"+v)}),[["r",0,-1],["l",1,1]].forEach(([v,C,b])=>{let P=e.arms[C],D=e.sh,M={x:P.el.x-D.x,y:P.el.y-D.y},x={x:P.hd.x-P.el.x,y:P.hd.y-P.el.y},T=Math.max(-1,Math.min(1,(P.hd.x-D.x)/.3))*o,B=(e.armOut||0)+(P.out||0),N=1-(this.armAct||0),k=new I(b*(.16-.075*N+B-.04*T),M.y,M.x).normalize(),O=new I(b*(.06-.03*N+B*.8-.2*Math.max(0,T)+.06*Math.max(0,-T)),x.y,x.x).normalize(),F=this.runArm;if(F){let z=F.S,U=v==="r"?"R":"L",te=z["sh"+U],ce=z["elb"+U],ye=z["wr"+U];k.lerp(new I(ce[2]-te[2],ce[1]-te[1],ce[0]-te[0]).normalize(),F.w).normalize(),O.lerp(new I(ye[2]-ce[2],ye[1]-ce[1],ye[0]-ce[0]).normalize(),F.w).normalize()}m("upperarm_"+v,p(c["upperarm_"+v].dir,k));let q=h["upperarm_"+v];m("lowerarm_"+v,new Je().setFromAxisAngle(O,(v==="l"?18:-18)*Qn).multiply(p(c["lowerarm_"+v].dir.clone().applyQuaternion(q).normalize(),O)).multiply(q)),g("hand_"+v)})}armTo(e,t,n,s){let r=this.bones,o=this.J,a=this.worldQ,l=a["clavicle_"+e]||Vr,c=new Je().setFromUnitVectors(o["upperarm_"+e].dir,new I(...n).normalize());this.blendQ(r["upperarm_"+e].quaternion,l.clone().invert().multiply(c),t,"aU"+e),a["upperarm_"+e]=l.clone().multiply(r["upperarm_"+e].quaternion);let h=a["upperarm_"+e],u=new Je().setFromUnitVectors(o["lowerarm_"+e].dir,new I(...s).normalize());this.blendQ(r["lowerarm_"+e].quaternion,h.clone().invert().multiply(u),t,"aF"+e)}armUp(e,t,n=0){let s=e==="r"?-1:1;this.armTo(e,t,[s*.3,1,.12],[s*(.22+.3*n),1,.06-.1*Math.abs(n)])}armsHead(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.6,.7,.3],[-n*.95,.2,-.15])}}armsOut(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.92,-.3,.22],[n*.7,-.05,.7])}}header(e){let t=this.bones,n=e<.3?-.12*Math.sin(Math.PI*e/.3):e<.85?.38*Math.sin(Math.PI*(e-.3)/.55):0;this.hdrUp=n;let s=e<.45?-.35*mt((e-.25)/.2):e<.6?-.35+.9*mt((e-.45)/.15):.55*(1-mt((e-.6)/.3)),r=new Je().setFromAxisAngle(Rc,s);t.Head.quaternion.multiply(r),t.neck_01.quaternion.multiply(r)}nearest(){let e=new I,t=null;for(let{mesh:a,arm:l,cloth:c}of this.parts){a.skeleton.update();let h=a.geometry.attributes.position.count;for(let u=0;u<h;u+=2){if(l[u])continue;a.getVertexPosition(u,e),e.applyMatrix4(a.matrixWorld);let f=-e.x-c[u]*this.sc;(!t||f<t.y)&&(t={y:f,z:e.y,i:u,mesh:a})}}let n=t.mesh.geometry.attributes.skinIndex,s=t.mesh.geometry.attributes.skinWeight,r=0,o=-1;for(let a=0;a<4;a++){let l=s.getComponent(t.i,a);l>o&&(o=l,r=n.getComponent(t.i,a))}if(t.part=t.mesh.skeleton.bones[r].name,this.hairBig){this.hairBig.getWorldPosition(e);let a=-e.x-this.hairR*this.sc;a<t.y&&(t={y:a,z:e.y,part:"hair"})}return t}},Nc=class{constructor(e,t,n){this.E=n,this.scene=new qt,e.add(this.scene),this.list=[],this.flashes=[],this.shadowTex=Nt(64,64,m=>{let p=m.createRadialGradient(32,32,2,32,32,30);p.addColorStop(0,"rgba(0,0,0,.3)"),p.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=p,m.fillRect(0,0,64,64)});let s={E:n,P:{},scene:this.scene,shadowTex:this.shadowTex,hdr:!1},r=(m,p)=>m+Math.random()*(p-m),o=m=>m[Math.floor(Math.random()*m.length)],a=new $e({color:"#1d1f24",roughness:.7}),l=new $e({color:"#e9e3d4",roughness:.6}),c=Nt(128,128,(m,p,y)=>{let _=m.createRadialGradient(64,64,2,64,64,64);_.addColorStop(0,"rgba(255,248,225,.9)"),_.addColorStop(.25,"rgba(255,240,210,.35)"),_.addColorStop(1,"rgba(255,240,210,0)"),m.fillStyle=_,m.fillRect(0,0,p,y)}),h={x:0,y:.5},u=.2,f={x:Math.sin(u)*.52,y:h.y+Math.cos(u)*.52},d=m=>({kn:{x:.4+m,y:.47},ft:{x:.43+m,y:.04},toe:{x:.58+m,y:.02}}),g=()=>({el:{x:f.x+.1,y:f.y-.24},hd:{x:f.x+.2,y:f.y+.12},out:-.09}),A={hip:h,lean:u,sh:f,legs:[d(.02),d(-.02)],arms:[g(),g()],armOut:0};for(let m=-16;m<=16.01;m+=r(2,3.4)){if(Math.abs(m)<4.8)continue;let p=m+r(-.2,.2),y=-3.4+r(-.5,.5),_=p*r(-.1,.5),v=r(4,16),C=Math.random()<.4,b=C?"#d9e34a":o(["#3a4252","#6b7280","#3d5a9a","#8e95a3","#7a6a4f","#2f6b5a","#1f2430"]),P=o(["#1a1c22","#2b2f3a","#4a4336","#1f2a3a"]),D={shirt:b,shirt2:b,shorts:P,socks:P,trim:b,plain:!0,long:!0,sponsor:C?"PRESS":""},M={x:p,y,vx:0,vy:0,skin:o(Ic),hair:o(["#1b1410","#2b1d14","#4a3020","#6b4a2a","#151515"]),num:1+Math.floor(Math.random()*30),hs:o([0,0,0,1,3]),ls:!0,boot:"#1b1d22",cap:Math.random()<.6,lens:r(.3,.5),r:Math.random(),yaw:Math.atan2(v-y,_-p)},x=new Bc(s,M,D,"press",t);x.applyPose(A,0,1,0),x.model.position.y=0,x.model.updateMatrixWorld(!0),x.model.position.y=-x.lowest(),x.model.updateMatrixWorld(!0),x.model.traverse(re=>{re.isMesh&&re.name!=="Body"&&(re.castShadow=!1,re.userData.caster=!1)});let T=re=>{let _e=new I;return x.bones[re].getWorldPosition(_e),x.group.worldToLocal(_e)},B=T("hand_l"),N=T("hand_r"),k=T("thigh_l"),O=T("thigh_r"),F=T("Head"),q=B.clone().add(N).multiplyScalar(.5);q.z+=.05,q.y=F.y-.02;let z=Math.min(k.y,O.y)-.09,U=(k.z+O.z)/2-.02,te=(re,_e,Ie)=>new mi(re,_e,Ie),ce=(re,_e,Ie=10)=>new vi(re,re,_e,Ie),ye=[Math.PI,1.05,-1.05].map(re=>{let _e=Math.hypot(.2,z),Ie=Math.atan2(.2,z);return ce(.012,_e,6).rotateX(-Ie).rotateY(re).translate(Math.sin(re)*.1,z/2,U+Math.cos(re)*.1)}),Xe=Is([ce(.16,.035,12).translate(0,z,U),...ye,te(.15,.1,.08).translate(q.x,q.y,q.z),ce(.062,.05,14).rotateX(Math.PI/2).translate(q.x,q.y,q.z+.07+M.lens),ce(.012,q.y,6).translate(q.x,q.y/2,q.z+.04+M.lens*.6)]),ee=ce(.05,M.lens,14).rotateX(Math.PI/2).translate(q.x,q.y,q.z+.04+M.lens/2),j=new Oe(Is([Xe,ee],!0),[a,l]);if(j.castShadow=!1,x.group.add(j),M.cap){let re=x.head,_e=Math.max(re.skull.half,re.skull2.half)+.012,Ie=(re.mid.front+re.mid.back)/2,qe=new $e({color:o(["#1a1c22","#2b2f3a","#8a1c1c","#f2f2f2","#1f3d6b","#d9e34a"]),roughness:.85}),ht=Is([ce(_e,.045,16).translate(0,0,0),te(_e*1.3,.012,.11).translate(0,-.016,_e*.9)]);x.pin("Head",new Oe(ht,qe),new I(0,re.top+.004,Ie))}let xe=new gi(new ri({map:c,blending:Ii,depthWrite:!1,transparent:!0,opacity:.9}));xe.scale.set(2.4,2.4,1),xe.position.set(q.x,q.y+.1,q.z+.12),xe.visible=!1,xe.ph=M,x.group.add(xe),this.flashes.push(xe),x.group.position.copy(Fe(p,y,0)),x.hdg={x:Math.cos(M.yaw),y:Math.sin(M.yaw)},x.group.rotation.y=Math.atan2(-x.hdg.y,-x.hdg.x),x.shadow.scale.set(1,1,1),this.list.push(x)}this.full=.93}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}setFull(e){this.full=e;for(let t of this.list)t.group.visible=e>=.9||t.p.r<.4}update(e,t){if(!e)return;let n=1-Math.exp(-t/.4);for(let s of this.list){let r=s.p,a=Math.atan2(e.y-r.y,e.x-r.x)-r.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));let l=r.yaw+Math.max(-.95,Math.min(.95,a)),c=Math.atan2(s.hdg.y,s.hdg.x),h=l-c;h=Math.atan2(Math.sin(h),Math.cos(h)),c+=h*n,s.hdg={x:Math.cos(c),y:Math.sin(c)},s.group.rotation.y=Math.atan2(-s.hdg.y,-s.hdg.x)}}},Rc=new I(1,0,0),Pc=new I(0,1,0),ar=new I(0,0,1),Vr=new Je,JM=.2;function jM(i){let e=i.slice().sort((r,o)=>r[0]-o[0]||r[1]-o[1]),t=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[];for(let r of e){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}let s=[];for(let r=e.length-1;r>=0;r--){let o=e[r];for(;s.length>=2&&t(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return n.pop(),s.pop(),n.concat(s)}function e1(i,e,t,n){let s=0,r=0;for(let[u,f]of i)s+=u,r+=f;s/=i.length,r/=i.length;let o=i.map(([u,f])=>{let d=u-s,g=f-r,A=Math.hypot(d,g)||1;return[u+d/A*n,f+g/A*n]}),a=[],l=o.length,c=(u,f,d)=>a.push(...u,...f,...d);for(let u=0;u<l;u++){let[f,d]=o[u],[g,A]=o[(u+1)%l];c([f,e,d],[f,t,d],[g,t,A]),c([f,e,d],[g,t,A],[g,e,A]),c([s,t,r],[g,t,A],[f,t,d])}let h=new Wt;return h.setAttribute("position",new ct(a,3)),h.computeVertexNormals(),h}function t1(i,e){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uLag; uniform vec3 uHC; uniform vec3 uHR;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
{ float e = length((position - uHC) / uHR); transformed += uLag * smoothstep(.98, 1.3, e) * smoothstep(uHC.y - .02, uHC.y + .1, position.y); }`)},i.customProgramCacheKey=()=>"hairsway1",i}function n1(i,e,t,n,s,r,o,a=1,l=40,c=14){let h=[],u=[],f=[],d=[],g=[],A=a*9301+49297,m=()=>(A=(A*9301+49297)%233280,A/233280);for(let y=0;y<=l;y++){let _=y/l*Math.PI*2,v=Math.cos(_),C=Math.max(0,v)**2,b=Math.max(0,-v)**2,P=s*C+o*b+r*(1-C-b);for(let D=0;D<=c;D++){let M=D/c,x=1-mt((M-.78)/.22),T=n(_,M)*x+(y<l?(m()-.5)*.003*x:0),B=P*M,N=Math.sin(B),k=(i+T)*N*Math.sin(_),O=(e+T)*Math.cos(B),F=(t+T)*N*v;h.push(k,O,F);let q=new I(k/((i+T)*(i+T)),O/((e+T)*(e+T)),F/((t+T)*(t+T))).normalize();u.push(q.x,q.y,q.z),f.push(k/i*2.5,F/t*2.5-O/e*1.5);let z=1-.3*mt((M-.55)/.45);d.push(z,z,z)}}for(let y=0;y<=c;y++){let _=y*3,v=(l*(c+1)+y)*3;h[v]=h[_],h[v+1]=h[_+1],h[v+2]=h[_+2]}for(let y=0;y<l;y++)for(let _=0;_<c;_++){let v=y*(c+1)+_,C=v+c+1;g.push(v,v+1,C,C,v+1,C+1)}let p=new Wt;return p.setAttribute("position",new ct(h,3)),p.setAttribute("normal",new ct(u,3)),p.setAttribute("uv",new ct(f,2)),p.setAttribute("color",new ct(d,3)),p.setIndex(g),p}function i1(){let i=Nt(512,512,(e,t,n)=>{e.fillStyle="#ffffff",e.fillRect(0,0,t,n);let s=7,r=()=>(s=(s*9301+49297)%233280,s/233280);for(let o=0;o<6400;o++){let a=r()*t,l=80+r()*240,c=r()*n,h=(r()-.5)*20,u=150+Math.floor(r()*90);e.strokeStyle=`rgb(${u},${u},${u})`,e.lineWidth=.6+r()*1.2,e.globalAlpha=.55;for(let f of[-n,0,n])e.beginPath(),e.moveTo(a,c+f),e.lineTo(a+h,c+l+f),e.stroke()}});i.wrapS=i.wrapT=Kn,i.colorSpace=En,i.anisotropy=8;try{let e=i.image.getContext("2d").getImageData(0,0,512,512).data,t=0;for(let n=0;n<e.length;n+=4)t+=e[n];i.userData.mean=t/(e.length/4)/255}catch{i.userData.mean=.8}return i}function s1(i,e){let t=i===0?[[-.06,0],[-.05,.009],[-.02,.014],[0,.016],[.15,.021],[.35,.025],[.6,.027],[.85,.026],[1,.024],[1.08,.019],[1.14,.011],[1.17,0]]:[[-.14,0],[-.11,.012],[-.06,.019],[0,.023],[.25,.021],[.5,.017],[.75,.011],[.9,.0065],[1,.003],[1.05,0]],n=new uc(t.slice().reverse().map(([l,c])=>new Ze(c,-l*e)),18),s=n.attributes.position,r=n.attributes.uv,o=s.count,a=new Float32Array(o*3);for(let l=0;l<o;l++){let c=-s.getY(l)/e;r.setXY(l,r.getX(l)*2,(-s.getY(l)+i*e)/.09);let h=i===0?.7+.3*mt(c/.35):1;a[l*3]=a[l*3+1]=a[l*3+2]=h}return n.setAttribute("color",new ct(a,3)),n}function r1(i,e){let s={x:i.hip.x,y:i.hip.y-.08*e};for(let h of i.legs){let u=h.ft.x-s.x,f=h.ft.y-s.y,d=Math.hypot(u,f),g=.47+.47-.004;d>g&&(u*=g/d,f*=g/d,d=g);let A=Math.atan2(f,u),m=Math.acos(Math.max(-1,Math.min(1,(.47*.47+d*d-.47*.47)/(2*.47*d)))),p=A+m;h.kn={x:s.x+Math.cos(p)*.47,y:s.y+Math.sin(p)*.47},h.ft={x:s.x+u,y:s.y+f}}i.hip=s,i.lean+=.2*e;let r={x:s.x+Math.sin(i.lean)*.52,y:s.y+Math.cos(i.lean)*.52},o=i.sh;i.sh=r,i.head={x:r.x+Math.sin(i.lean)*.2,y:r.y+.2};let a=h=>({x:h.x+r.x-o.x,y:h.y+r.y-o.y}),l={x:r.x+.14,y:r.y-.3},c={x:r.x+.3,y:r.y-.46};i.arms=i.arms.map(h=>({el:tg(a(h.el),l,e),hd:tg(a(h.hd),c,e)})),i.armOut=.13*e}var o1=.125;var ag=new I(0,1,0),Ga=new I;function lg(){return{last:null,lastT:null,z:0,w:new I,air:!1}}function cg(i,e,t,n,s,r){let o=i.lastT==null?0:s-i.lastT;if(i.last&&(o<0||o>.25)&&(i.last=null,i.w.set(0,0,0),i.air=!1),i.last&&o>1e-4){Ga.copy(t).sub(i.last).setY(0);let a=Ga.length(),l=(n-i.z)/o;if(n<.03&&Math.abs(l)<.6)a>1e-5?i.w.copy(ag).cross(Ga).normalize().multiplyScalar(a/o1/o):i.w.multiplyScalar(Math.exp(-o*6)),i.air=!1;else{if(!i.air){let h=a>1e-5?ag.clone().cross(Ga).normalize():new I(1,0,0);i.w.copy(h).multiplyScalar(l>3?-44:19),i.air=!0}i.w.multiplyScalar(Math.exp(-o*.15))}let c=Math.min(.45,i.w.length()*o);c>1e-6&&e.rotateOnWorldAxis(Ga.copy(i.w).normalize(),c)}if(i.last=(i.last||new I).copy(t),i.lastT=s,i.z=n,r){let a=1+Math.min(n,5)*.12;r.scale.set(a,a,1),r.material.opacity=Math.max(.12,1-n*.3)}}var ad={};Zg(ad,{M:()=>ge,away:()=>Go,bankVer:()=>od,call:()=>id,codeFromLink:()=>Hc,create:()=>Jf,join:()=>jf,leave:()=>Vo,link:()=>rd,me:()=>l1,myName:()=>Kf,oppName:()=>Bs,other:()=>Zi,poll:()=>cr,ready:()=>nd,serverNow:()=>Wr,setName:()=>Zf,start:()=>td,startAt:()=>sd,stopPoll:()=>hr,watch:()=>ed});var hg=new URLSearchParams(location.search),a1=hg.get("api")||(/netlify\.app$/.test(location.hostname)?"/api/match":"https://aroffside-trainer.netlify.app/api/match"),ug="gg3d.name",ge={on:!1,code:"",pid:"",token:"",name:"",L:2,n:10,set:null,host:"",st:null,offset:0,alone:!1,timer:0,onState:null,err:"",rtt:null,late:0},Kf=()=>{try{return localStorage.getItem(ug)||""}catch{return""}},Zf=i=>{ge.name=i;try{localStorage.setItem(ug,i)}catch{}};async function lr(i,e){let t=Date.now(),n=await fetch(a1,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({op:i,...e})}),s=null;try{s=await n.json()}catch{}if(!n.ok)throw new Error(s&&s.error?s.error:"The match server did not answer ("+n.status+")");let r=Date.now()-t;return s&&s.now&&(ge.rtt==null||r<=ge.rtt+40)&&(ge.rtt=r,ge.offset=s.now-(t+Date.now())/2),s}var Uc=()=>({code:ge.code,pid:ge.pid,token:ge.token}),Wr=()=>Date.now()+ge.offset,Zi=()=>ge.st&&ge.st.players?ge.st.players[ge.pid==="A"?"B":"A"]:null,l1=()=>ge.st&&ge.st.players?ge.st.players[ge.pid]:null,Bs=()=>Zi()&&Zi().name||ge.host||"your friend",Go=()=>{let i=Zi();return!i||i.gone||Wr()-i.seen>3e4};async function Jf(i,e,t,n,s){Zf(i);let r=await lr("create",{name:i,L:e,n:t,set:n,ver:s});return Object.assign(ge,{on:!0,watching:!1,code:r.code,pid:"A",rtt:null,token:r.token,L:e,n:t,set:n,host:i,st:null,alone:!1,err:""}),r}async function jf(i,e,t){Zf(e);let n=await lr("join",{code:i,name:e,ver:t});return Object.assign(ge,{on:!0,watching:!1,code:n.code,pid:"B",rtt:null,token:n.token,L:n.L,n:n.n,set:n.set,host:n.host,st:null,alone:!1,err:""}),n}async function ed(i){hr();let e=await lr("watch",{code:i});return Object.assign(ge,{on:!0,watching:!0,code:e.code,pid:"",token:"",rtt:null,L:e.L,n:e.n,set:e.set,host:"",st:e,alone:!1,err:""}),e}var td=()=>lr("start",Uc()).then(Oc),nd=i=>lr("ready",{...Uc(),i}).then(Oc),id=(i,e,t)=>lr("call",{...Uc(),i,res:e,score:t}).then(Oc);async function Vo(){let i=ge.on;if(hr(),ge.on=!1,i&&ge.code&&ge.pid)try{await lr("leave",Uc())}catch{}ge.code="",ge.st=null,ge.watching=!1}function Oc(i){return ge.st=i,ge.onState&&ge.onState(i),i}function cr(i){hr();let e=async()=>{if(ge.on){try{Oc(await lr("state",{code:ge.code})),ge.err=""}catch(t){ge.err=t.message}ge.on&&(ge.timer=setTimeout(e,i))}};e()}function hr(){clearTimeout(ge.timer),ge.timer=0}var sd=i=>ge.st&&ge.st.startAt&&ge.st.startAt[i]!=null?ge.st.startAt[i]:null,rd=()=>{let i=location.hostname,e=location.origin+location.pathname.replace(/[^/]*$/,"");return(/netlify\.app$/.test(i)?e:/^(127\.0\.0\.1|localhost)$/.test(i)?e+"3d.html":"https://aroffside-trainer.netlify.app/")+"?m="+ge.code},Hc=()=>(hg.get("m")||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4);function od(i){let e=2166136261,t=JSON.stringify(i);for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619)>>>0;return e.toString(16)}var he=i=>document.querySelector(i),Ui=i=>[...document.querySelectorAll(i)],Me={genClip,offSet,at,vel,pspd,facing,poseOn,phase,pose,readyPh,kickPose,kickStyle,appealsOf,reactOf,leadPart,arLineY,arPos,ballAt,planShot,revealMargin,explain,playFacts,arCam,offPoints,rankOf,rankBadge,secondView,offReview,offWeakHtml,sfxKick,sfxShot,sfxUp,sfxPost,liveLineY,OFF_LV,OFS_BANK,RANKS,SIDE,LENS,KIT,offSig,OFS_SHOW:typeof OFS_SHOW<"u"?OFS_SHOW:[]},vg=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),xg='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.2 2.4-5 3.4-7.4.5 1.6 1.4 2.4 2.4 2.8C11.6 7 13 4.6 15.4 3c-.4 3 1.4 4.8 2.4 6.8.6 1.2.2 2.6.2 3.6 0 4-2.6 7.6-6 7.6z"/></svg>',We=S.offside;We.level=We.level||2;We.xp=We.xp||0;We.best=We.best||0;We.sessions=We.sessions||[];We.seen=We.seen||[];We.flagged=We.flagged||[];save();We.setN=[5,10,20,30].includes(We.setN)?We.setN:10;var md=i=>i===10?We.best||0:(We.bests||{})[i]||0,c1=(i,e)=>{i===10?We.best=e:(We.bests=We.bests||{})[i]=e},le={plays:[],idx:0,res:[],score:0,streak:0,bestStreak:0,banked:!0},Ed=(i,e,t)=>i+e+"-"+(t>>>0).toString(36).toUpperCase(),ur=typeof OFS_OLD<"u"?OFS_OLD:{},Sd=(i,e)=>Object.keys(ur).find(t=>ur[t][0]===i&&ur[t][2]===e),el=i=>{let e=i&&typeof OFS_NO<"u"&&OFS_NO[i.L+":"+i.seed];if(e)return String(e);let t=i&&Sd(i.L,i.seed);return t?t+" \xB7 RETIRED":i&&i.seed!=null?Ed("O",i.L,i.seed):""},yg=i=>{if(!i)return null;let e=typeof OFS_NO<"u"&&Object.keys(OFS_NO).find(t=>OFS_NO[t]===i);return e?e.split(":").map(Number):ur[i]?[ur[i][0],ur[i][2]]:null},Jt=new URLSearchParams(location.search),Ya=yg(+Jt.get("clip")),rs=+Jt.get("seed")||(Ya?Ya[1]:0),Wo=Jt.get("kind"),h1=+Jt.get("L")||(Ya?Ya[0]:0),ld=Jt.get("venue"),cd=Jt.get("wx"),hd=Jt.get("pro"),fr=(Jt.get("clips")||"").split(/[\s,]+/).filter(Boolean).slice(0,30).map(i=>({no:String(+i||i),at:yg(+i)})),Td=()=>fr.length?fr.filter(i=>i.at).map(i=>i.no):Ya?[String(+Jt.get("clip"))]:[],Tt={on:!1,code:"",shown:-1,revealed:-1,at:null,log:[]},Et={on:!1,names:["",""],score:[0,0],picks:[null,null],log:[]},Cd=()=>{let i=Td();return i.length?i.length===1?`From your link: clip ${i[0]}.`:`From your link: clips ${i.slice(0,-1).join(", ")} and ${i[i.length-1]}, in that order.`:""},fg=()=>{let i=fr.filter(e=>e.at).map(e=>_g(e.at[0],e.at[1])).filter(Boolean);return i.length&&i.every(e=>e.L===i[0].L)?i:[]},_g=(i,e)=>{let t=Me.OFS_BANK[i].find(l=>l[1]===e);if(!t){let l=Sd(i,e);l&&(t=[ur[l][1],e])}if(!t)return null;let[n,s,r,o,a]=t[0].split("|");return Me.genClip(i,{kind:n,off:s==="1",two:r==="-"?void 0:r==="1",n:+o,fem:a==="1"},t[1])},as=Jt.get("app")==="1",u1=()=>{save(),Vo(),location.href="./#test"},ki=he("#app"),Jn=he("#view"),Hi=he("#gl"),kn=new nc({canvas:Hi,antialias:!0,powerPreference:"high-performance"});kn.setPixelRatio(Math.min(2,window.devicePixelRatio||1));kn.outputColorSpace=un;kn.toneMapping=Ku;kn.toneMappingExposure=1.1;kn.shadowMap.enabled=!0;kn.shadowMap.type=$u;var jn=new rc;jn.background=new me("#0a0e17");var jt=new xn(40,1,.5,900),Fn=Wm(jn,{});jn.add(jt);jt.add(Fn.rain);var on=390,en=540,X=null,dr=null,zt=null,bi=null,Mi=null,He="home",ft=0,Yo=0,dg=0,Mg=0,Jo=!1,gd=0,Cn=[],ai=[1/0,1/0],Ar=null,pr=null,li=null,qa=0,Wc=2,Pn=2,Ot=!1,fn=!1;function Rd(){!X||X.throwIn||Me.arCam(X,on,en)}function ta(){let i=on,e=en,t=!!(X&&X.throwIn),n=X&&X._kz?X._kz.z1:1,s=Me.SIDE.x,r=Me.SIDE.h,o=Math.min(i,e*(i>e?1.05:.74))*(i>e?Me.LENS.land:Me.LENS.port)*Me.SIDE.f*n,a=e*(i>e?t?.16:.36:t?.12:.44)-o*r/(34-s);return{f:o,hor:a,camX:s,camH:Me.SIDE.h}}var qo=()=>on*(X&&X.keeperPlay?.34:.58),Ad=i=>$a(X._cam.ar,i),$a=(i,e)=>{let t=X._cam,n=Math.max(0,Math.min(t.N-1.001,(e+7)/t.DT)),s=Math.floor(n);return i[s]+(i[s+1]-i[s])*(n-s)};function Pd(){let i=Jn.getBoundingClientRect(),e=Math.max(200,Math.round(i.width)),t=Math.max(160,Math.round(i.height));e===on&&t===en||(on=e,en=t,kn.setSize(on,en,!1),Fn.view(en*kn.getPixelRatio()),Fn.setGfx({mapPx:Math.max(on,en)}),Rd())}var bg=0,Qo=1,wg=0,Id=0,Ld=Me.SIDE.x,Dd=Me.SIDE.h,Bd=!1;function Ns(i,e,t,n=t.f,s=t.hor){Id=i,bg=e,Qo=n,wg=s,Ld=t.camX,Dd=t.camH,Bd=!1,jt.position.copy(Fe(t.camX,i,t.camH)),jt.rotation.set(0,0,0),jt.fov=2*Math.atan(en/(2*n))*180/Math.PI,jt.aspect=on/en,jt.setViewOffset(on,en,on/2-e,en/2-s,on,en),jt.updateProjectionMatrix()}var _i=(i,e,t=0)=>{if(Bd){let s=Fe(i,e,t),r=Math.max(.5,s.distanceTo(jt.position)),o=s.project(jt);return{x:(o.x+1)/2*on,y:(1-o.y)/2*en,s:Qo/r,d:r}}let n=Math.max(.5,i-Ld);return{x:bg-Qo*(e-Id)/n,y:wg+Qo*(Dd-t)/n,s:Qo/n,d:n}};function Ka(i,e,t,n=1){Bd=!0,Qo=t.f*n,Dd=t.camH,Ld=i.x,Id=i.y,jt.position.copy(Fe(i.x,i.y,t.camH)),jt.lookAt(Fe(e.x,e.y,e.z==null?1:e.z)),jt.fov=2*Math.atan(en/(2*t.f*n))*180/Math.PI,jt.aspect=on/en,jt.clearViewOffset(),jt.updateProjectionMatrix(),jt.updateMatrixWorld()}var na=()=>!!(X&&X.pk&&!X.var);function Nd(i){let e=Me.ballAt(X,i),t=vg((i-(X.pk.ta-.1))/.4),n={x:0,y:5.8,z:.3};return{x:n.x+(e.x-n.x)*t,y:n.y+(e.y-n.y)*t,z:n.z+((e.z||0)+.2-n.z)*t}}function Xr(i){let e=ta();na()?Ka(Me.arPos(X,i),Nd(i),e):X.throwIn?Ns(X.camFix,qo(),e):Ns($a(X._cam.ar,i),$a(X._cam.cxp,i),e)}function f1(i){let e=ta();Ns(24+9*Math.sin(i/11e3),on*.5,e)}var d1=Nt(512,256,(i,e,t)=>{i.fillStyle="#f6f7f9",i.fillRect(0,0,e,t);let n=(a,l,c,h,u)=>{i.strokeStyle=u,i.lineWidth=h,i.lineCap="round",i.beginPath();for(let f=-20;f<=e+20;f+=4){let d=c+l*Math.sin(f/e*Math.PI*4+a);f===-20?i.moveTo(f,d):i.lineTo(f,d)}i.stroke()},s=[[0,72,128,26],[Math.PI,72,128,26]];s.forEach(a=>n(a[0],a[1],a[2],a[3]+5,"#d8232a")),s.forEach(a=>n(a[0],a[1],a[2],a[3],"#15171c"));let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");s.forEach(a=>{o.strokeStyle="#000",o.lineWidth=a[3]-5,o.lineCap="round",o.beginPath();for(let l=-20;l<=e+20;l+=4){let c=a[2]+a[1]*Math.sin(l/e*Math.PI*4+a[0]);l===-20?o.moveTo(l,c):o.lineTo(l,c)}o.stroke()}),o.globalCompositeOperation="source-in",o.strokeStyle="#e0b85a",o.lineWidth=1.7;for(let a=-t;a<e+t;a+=6)o.beginPath(),o.moveTo(a,0),o.lineTo(a+t*.8,t),o.stroke();for(let a=-t;a<e+t;a+=23)o.beginPath(),o.moveTo(a+t,0),o.lineTo(a,t),o.stroke();i.globalAlpha=.9,i.drawImage(r,0,0),i.globalAlpha=1,i.strokeStyle="rgba(0,0,0,.08)",i.lineWidth=2;for(let a=0;a<4;a++)i.beginPath(),i.arc(a*128+64,a%2?40:216,34,0,7),i.stroke()}),tl=new qt;jn.add(tl);var Eg=.125,Xc=new Oe(new Ki(Eg,24,16),new $e({map:d1,roughness:.35}));Xc.castShadow=!0;tl.add(Xc);tl.add(new Oe(new Ki(Eg*1.12,24,16),new Zt({color:"#000",side:yn})));var p1=Nt(128,128,i=>{i.strokeStyle="#ffd21a",i.lineWidth=7,i.beginPath(),i.arc(64,64,56,0,7),i.stroke()}),Qr=new gi(new ri({map:p1,transparent:!0,depthWrite:!1,depthTest:!1}));Qr.renderOrder=5;jn.add(Qr);var Sg=Nt(64,64,i=>{let e=i.createRadialGradient(32,32,2,32,32,30);e.addColorStop(0,"rgba(0,0,0,.5)"),e.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}),Za=new Oe(new rn(.5,.5),new Zt({map:Sg,transparent:!0,opacity:.45,depthWrite:!1}));Za.rotation.x=-Math.PI/2;Za.position.y=.012;jn.add(Za);var zc=new qt;jn.add(zc);var m1=new Zt({map:Sg,transparent:!0,opacity:.34,depthWrite:!1});function g1(){let i=zt?zt.list:[];for(;zc.children.length<i.length;){let e=new Oe(new rn(1,.85),m1);e.rotation.x=-Math.PI/2,e.renderOrder=1,zc.add(e)}zc.children.forEach((e,t)=>{let n=i[t];if(e.visible=!!n,n){let s=n.group.position;e.position.set(s.x,.025,s.z)}})}var Ja=null,pg=lg();function A1(i,e){let t=X?Me.ballAt(X,i):{x:0,y:11,z:0},n=Fe(t.x,t.y,(t.z||0)+.11);tl.position.copy(n),Ja||(pg.last=null),Ja=n.clone();let s=_i(t.x,t.y);if(Za.position.set(n.x,.012,n.z),cg(pg,Xc,n,t.z||0,i,Za),e!=null&&e<1.1){let r=e/.55%1,o=Math.max(2.8,.14*s.s),a=(o*1.8+3+r*10)/s.s;Qr.visible=!0,Qr.position.copy(n),Qr.scale.set(a*2.3,a*2.3,1),Qr.material.opacity=1-r}else Qr.visible=!1;return t}var v1=i=>new Zt({color:i,transparent:!0,opacity:.95,depthWrite:!1}),bn=new qt;jn.add(bn);bn.visible=!1;function Va(i,e,t,n,s){let r=new qt,o=v1(t),a=Fe(i.x,i.y,.03),l=Fe(e.x,e.y,.03),c=l.clone().sub(a),h=c.length();c.normalize();let u=Math.atan2(-c.z,c.x),f=new Je().setFromAxisAngle(new I(0,1,0),u);for(let d=0;d<h;d+=n+s){let g=Math.min(h,d+n),A=new Oe(new rn(g-d,.12),o);A.quaternion.setFromAxisAngle(new I(1,0,0),-Math.PI/2).premultiply(f),A.position.copy(a).addScaledVector(c,(d+g)/2),A.userData.u=d/h,r.add(A)}return r}var x1=Nt(64,4,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,0);n.addColorStop(0,"#000"),n.addColorStop(.5,"#fff"),n.addColorStop(1,"#000"),i.fillStyle=n,i.fillRect(0,0,e,t)});function ud(i,e,t,n){let s=new Oe(new rn(.8,Math.abs(t-e)),new Zt({color:n,transparent:!0,opacity:.3,alphaMap:x1,depthWrite:!1,blending:Ii}));s.rotation.x=-Math.PI/2,s.position.copy(Fe((e+t)/2,i,.028)),s.renderOrder=2,s.userData.u=0;let r=new qt;return r.add(s),r}var y1=Nt(8,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.55,"rgba(255,255,255,.75)"),n.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=n,i.fillRect(0,0,e,t)}),kd=[0,1].map(i=>{let e=new gi(new ri({map:y1,color:i?"#ffd21a":"#5ea0ff",transparent:!0,depthWrite:!1,blending:Ii}));return e.center.set(.5,0),e.visible=!1,e.renderOrder=4,jn.add(e),e}),mg=Nt(128,128,i=>{i.lineWidth=9,i.strokeStyle="#fff",i.beginPath(),i.arc(64,64,54,0,7),i.stroke()}),Yc=[new gi(new ri({map:mg,color:"#5ea0ff",transparent:!0,depthTest:!1})),new gi(new ri({map:mg,color:"#ffd21a",transparent:!0,depthTest:!1}))];Yc.forEach(i=>{i.renderOrder=6,i.visible=!1,jn.add(i)});function xr(){bn.children.forEach(i=>i.children.forEach(e=>e.geometry.dispose())),bn.clear(),bn.visible=!1,Yc.forEach(i=>i.visible=!1),kd.forEach(i=>i.visible=!1)}function _1(i){if(xr(),bn.userData.marks=!1,i.kind==="vis"){bn.add(Va({x:i.los.x1,y:i.los.y1},{x:i.los.x2,y:i.los.y2},"#ffffff",.5,.4)),bn.children[0].children.forEach(t=>t.userData.u=0),bn.add(Va({x:34,y:i.yD},{x:-34,y:i.yD},"#5ea0ff",.9,.55)),bn.add(ud(i.yD,-34,34,"#5ea0ff"));return}if(!i.dPart||!i.aPart)return;let e=[Math.max(-34,Math.min(i.dPart.x,i.aPart.x)-9),Math.min(34,Math.max(i.dPart.x,i.aPart.x)+9)];bn.add(Va({x:e[1],y:i.yD},{x:e[0],y:i.yD},"#5ea0ff",.9,.55)),bn.add(Va({x:e[1],y:i.aPart.y},{x:e[0],y:i.aPart.y},"#ffd21a",.35,.45)),bn.add(ud(i.yD,e[0],e[1],"#5ea0ff")),bn.add(ud(i.aPart.y,e[0],e[1],"#ffd21a")),[i.dPart,i.aPart].forEach((t,n)=>{Yc[n].position.copy(Fe(t.x,t.y,t.z||.11)),kd[n].position.copy(Fe(t.x,t.y,.02))}),bn.userData.marks=!0}var jo=Va({x:34,y:0},{x:-34,y:0},"#5ea0ff",.9,.55);jo.visible=!1;jn.add(jo);function M1(){let i=lineOn()&&!!X&&["live","await","replay"].includes(He);jo.visible=i,i&&(jo.position.x=-Me.liveLineY(X,ft))}function fd(i){bn.visible=i>0,bn.children.forEach(e=>e.children.forEach(t=>{t.visible=t.userData.u<=i})),kd.forEach(e=>{e.visible=i>0&&bn.userData.marks,e.scale.set(.16,1.7*Math.max(.001,i),1)}),Yc.forEach(e=>{e.visible=i>0&&bn.userData.marks;let t=_i(-e.position.z,-e.position.x,e.position.y),n=Math.max(6,.28*t.s)/t.s;e.scale.set(n*2.4,n*2.4,1)})}var Tg="gg3d.gfx",b1={q:"auto",pr:0,pshadow:!0,sshadow:!0,sat:"normal",hc:!1},w1={muted:.72,normal:1,vivid:1.25},Qt=Object.assign({},b1);try{Object.assign(Qt,JSON.parse(localStorage.getItem(Tg)||"{}"))}catch{}delete Qt.measured;var Gc=()=>{try{localStorage.setItem(Tg,JSON.stringify(Qt))}catch{}},Fi=gf(Qt.pr,window.devicePixelRatio||1),qc=()=>Qt.q==="auto"?Fi.lite?"low":"high":Qt.q,Fd=()=>hd!=null?hd==="0"?"":hd:qc()==="low"?"":"1";function $o(){let i=qc()==="high",e=window.devicePixelRatio||1;kn.setPixelRatio(Qt.q==="auto"&&!Fi.lite?Math.min(Fi.pr,e):Math.min(i?3:1.25,e)),kn.setSize(on,en,!1),Fn.view(en*kn.getPixelRatio()),Fn.setGfx({high:i,sshadow:Qt.sshadow,sat:w1[Qt.sat]||1,mapPx:Math.max(on,en)}),Ds.uHC.value=Qt.hc?1:0,zt&&zt.setShadows(Qt.pshadow),Mi&&Mi.setShadows(Qt.sshadow),Xc.castShadow=Qt.pshadow}var ks=0;function E1(i){!(He==="live"||He==="finish"||He==="home"&&Lt.on)||!(i>0)||(Jo&&Fi.tick(i),i<=.5&&(ks=ks?ks+(1/i-ks)*.05:1/i))}function S1(){if(Qt.q!=="auto")return;let i=Fi.lite;Fi.next()&&(Qt.pr=Fi.pr,Gc(),$o(),Fi.lite&&!i&&An("Picture set to Low for this session, for a steady frame rate",!0))}var Cg=he("#gfxs");function Vc(){let i=(t,n,s,r,o)=>`<div class="lvl-row"><span class="kicker">${n}</span><div class="lvl" id="${t}">${s.map((a,l)=>`<button class="${a===r?"on":""}" data-v="${a}">${o[l]}</button>`).join("")}</div></div>`,e=(t,n)=>`<button class="sw ${Qt[t]?"on":""}" data-k="${t}"><span>${n}</span><i></i></button>`;Cg.innerHTML=`<div class="kicker">Picture</div>${i("gq","Quality",["auto","low","high"],Qt.q,["Auto","Low","High"])}${i("gs","Pitch colour",["muted","normal","vivid"],Qt.sat,["Muted","Normal","Vivid"])}${e("pshadow","Player shadows")}${e("sshadow","Stadium shadows")}${e("hc","High-contrast kits")}<div class="gfps">Frame rate <b id="gfps">${ks?Math.round(ks):"\u2013"}</b>${Qt.q==="auto"?Fi.lite?" \xB7 Auto is on Low for this session":` \xB7 Auto sharpness ${Fi.pr}x`:""}</div><button class="b ghost" id="gx">Done</button>`,Ui("#gq button").forEach(t=>t.onclick=()=>{Qt.q=t.dataset.v,Qt.q==="auto"&&(Fi=gf(Qt.pr,window.devicePixelRatio||1)),Gc(),$o(),Vc()}),Ui("#gs button").forEach(t=>t.onclick=()=>{Qt.sat=t.dataset.v,Gc(),$o(),Vc()}),Ui("#gfxs .sw").forEach(t=>t.onclick=()=>{Qt[t.dataset.k]=!Qt[t.dataset.k],Gc(),$o(),Vc()}),he("#gx").onclick=()=>mr(!1)}function mr(i){mr.on=i,Cg.hidden=!i,he("#gfx").classList.toggle("on",i),clearInterval(mr.t),i&&(Vc(),mr.t=setInterval(()=>{let e=he("#gfps");e&&ks&&(e.textContent=Math.round(ks))},500))}var vd=he("#dim"),Qa=he("#fx");function vr(){vd.classList.remove("show")}var Xo=!1;try{Xo=localStorage.getItem("gg3d.help")==="open"}catch{}var ea=he("#hud"),mn=he("#msg"),ls=he("#help"),hs=he("#bot"),oi=he("#ov"),cs=he("#goal"),Oi=he("#again"),Ji=he("#sum"),dd=he("#ofHud"),ia=he("#sub"),nl=he("#home"),pd=he("#facts"),T1=he("#factsP"),yr=i=>{let e=i&&i.length?"<em>The play</em><dl>"+i.map(([n,s])=>`<dt>${n}</dt><dd>${s}</dd>`).join("")+"</dl>":"";for(let n of[pd,T1])n&&(n.innerHTML=e);let t=e?i.map(([n,s])=>`<i>${n}</i> ${s}`).join(" \xB7 "):"";requestAnimationFrame(()=>{let n=mn.querySelector(".mfacts");t?(n||(n=document.createElement("span"),n.className="mfacts",mn.appendChild(n)),n.innerHTML=t):n&&n.remove(),e&&pd&&(pd.style.top=mn.offsetTop+mn.offsetHeight+6+"px")})},Rg=(i,e)=>{let t=e?X.two.t2:0;yr(X.kind||X.throwIn||na()?null:Me.playFacts(i,e,Ad(t)-Me.revealMargin(i,t).dY))},gg=null;function C1(i){let e=X&&He!=="home"?"CLIP "+el(X):"";if(e!==gg&&(gg=e,he("#clipno").textContent=e),!X||X.venue==="park"||He==="home"){ea.innerHTML="";return}let t=X.min!=null?X.min:67,n=Math.floor(((i+30)%60+60)%60);ea.innerHTML=`<span class="live">LIVE</span><i style="background:${X.ta[2].shirt}"></i><span class="tm">${X.ta[0]}</span><span class="sc">${X.score}</span><span class="tm">${X.td[0]}</span><i style="background:${X.td[2].shirt}"></i><span class="clk">${t}:${String(n).padStart(2,"0")}</span>`}function Fs(){if(Tt.on){dd.innerHTML=`<div class="hud-rk"><span>Watching \xB7 ${Ct(Tt.code)}</span></div><div class="hud-pl">PLAY <b>${Math.min(le.idx+1,le.plays.length)}</b>/${le.plays.length}</div><div></div>`;return}if(Et.on){dd.innerHTML=`<div class="hud-du">${Ct(Et.names[0])}<b>${Et.score[0]}</b></div><div class="hud-pl">PLAY <b>${Math.min(le.idx+1,le.plays.length)}</b>/${le.plays.length}</div><div class="hud-du r"><b>${Et.score[1]}</b>${Ct(Et.names[1])}</div>`;return}let i=Me.rankOf(We.xp+(le.banked?0:le.score));dd.innerHTML=`${ge.on?K1():`<div class="hud-rk">${Me.rankBadge(i.i,22)}<span>${i.r.n}</span></div>`}<div class="hud-pl">PLAY <b>${Math.min(le.idx+1,le.plays.length)}</b>/${le.plays.length}</div><div class="hud-sc"><span class="hud-st ${le.streak>=2?"on":""}" style="--fs:${(1+Math.min(le.streak,8)*.07).toFixed(2)};--fg:${Math.min(le.streak,8)*1.2}px">${xg}${le.streak}</span><b id="ofSc">${le.score.toLocaleString()}</b></div>`}function Ko(i,e){let t=he("#loading");t.hidden=!i,e&&(t.textContent=e)}function R1(i,e,t,n){let s=document.createElement("div");s.className="pop "+(t?"good":"bad"),s.innerHTML=t?`<b>+${i}</b>${e.length?`<span>${e.join(" \xB7 ")}</span>`:""}`:`<b>0</b><span>${n?"Streak lost":"No points"}</span>`,Jn.appendChild(s),Jn.classList.remove("fl-good","fl-bad"),Jn.offsetWidth,Jn.classList.add(t?"fl-good":"fl-bad"),setTimeout(()=>s.remove(),1700);try{navigator.vibrate&&navigator.vibrate(t?18:[70,50,70])}catch{}let r=he("#ofSc"),o=le.score-i,a=performance.now(),l=c=>{let h=Math.min(1,(c-a)/600);r&&(r.textContent=Math.round(o+i*h).toLocaleString()),h<1&&requestAnimationFrame(l)};i&&requestAnimationFrame(l)}var Wa=[],xd=0;function $r(i=140){let e=Qa.width=Jn.clientWidth,t=Qa.height=Jn.clientHeight,n=["#ffd21a","#ffffff","#3ddc84","#5ea0ff","#ff6a5a"];for(let s=0;s<i;s++)Wa.push({x:e/2+(Math.random()-.5)*e*.3,y:t*.45,vx:(Math.random()-.5)*10,vy:-5-Math.random()*9,r:3+Math.random()*4,a:Math.random()*7,va:(Math.random()-.5)*.3,c:n[s%n.length],life:1});xd||(xd=requestAnimationFrame(Pg))}function Pg(){let i=Qa.getContext("2d"),e=Qa.width,t=Qa.height;i.clearRect(0,0,e,t),Wa=Wa.filter(n=>n.life>0&&n.y<t+20);for(let n of Wa)n.vy+=.22,n.x+=n.vx,n.y+=n.vy,n.vx*=.99,n.a+=n.va,n.life-=.011,i.save(),i.translate(n.x,n.y),i.rotate(n.a),i.globalAlpha=Math.max(0,Math.min(1,n.life*1.6)),i.fillStyle=n.c,i.fillRect(-n.r,-n.r*.6,n.r*2,n.r*1.2),i.restore();xd=Wa.length?requestAnimationFrame(Pg):0}function P1(i,e){let t=document.createElement("div");t.className="banner",t.innerHTML=`<i>${xg}</i><b>${i}</b><span>Streak ${e} \xB7 x${(1+Math.min(e,5)*.1).toFixed(1)} points</span>`,Jn.appendChild(t),setTimeout(()=>t.remove(),1900)}var I1=(i,e,t)=>`<div class="rk">${Me.rankBadge(i.i,t)}<div class="rkbar"><div class="rkt"><b>${i.r.n}</b><span>${i.next?`${(i.next.xp-e).toLocaleString()} pts to ${i.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(i.pct*100)}%"></i></div><div class="rkl">${Me.RANKS.map((n,s)=>`<span class="${s<=i.i?"on":""}">${n.n}</span>`).join("")}</div></div></div>`,Lt={on:!1,gen:0,i:0,t0:null,stop:2,busy:!1,still:!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)};function L1(){let i=Me.OFS_SHOW;Lt.on||as||!i.length||(Lt.on=!0,Lt.gen++,Lt.i=Jt.get("show")!=null?+Jt.get("show"):Math.floor(Math.random()*i.length),Ig(Lt.gen))}function $c(){Hi.classList.remove("fade"),Jn.classList.remove("demo"),Lt.on&&(Lt.on=!1,Lt.gen++,Lt.busy=!1,zt&&(zt.dispose(),zt=null),X=null)}async function Ig(i){Lt.busy=!0;let e=Me.OFS_SHOW,[t,n,s]=e[Lt.i++%e.length],[r,o,a,l,c]=n.split("|"),h=Me.genClip(t,{kind:r,off:o==="1",two:a==="-"?void 0:a==="1",n:+l,fem:c==="1"},s),u;try{u=await kc(h.women,Fd()),u.pro&&!u.pro.env&&(u.pro.env=Fc(kn))}catch(f){console.error(f),i===Lt.gen&&(Lt.on=!1,Lt.gen++,Lt.busy=!1,Hi.classList.remove("fade"));return}i!==Lt.gen||He!=="home"||(bi=u,X=h,dr=Me.OFF_LV[X.L],fn=X.kind==="vis"||X.kind==="law",Ot=!!X.two,Pn=X.before,!fn&&!X.throwIn&&!X.shot&&Me.planShot(X,-9),X._react=null,Fn.react(""),Hd(),Lt.stop=X.stop?X.stop:fn?1.9:Ot?X.two.t2+1.4:dr.after,Lt.t0=null,ft=-Pn,Ja=null,Lt.busy=!1)}function D1(i){if(Lt.still){ft=0,Xr(0);return}Lt.t0==null?(Jo&&(Lt.t0=i),ft=-Pn):ft=Math.min(Lt.stop+.5,(i-Lt.t0)/1e3-Pn),Hi.classList.toggle("fade",Lt.t0==null||ft>Lt.stop),Xr(ft),ft>=Lt.stop+.45&&!Lt.busy&&Ig(Lt.gen)}he("#demo").onclick=()=>{He==="home"&&Jn.classList.contains("demo")&&Yr()};var B1={1:"Gaps of 1.5 to 3 m, slower runs.",2:"Gaps of half a metre to 1.5 m, quicker runs.",3:"Gaps down to a few cm, sprints, decoys. Counts double."},N1=()=>{let i=e=>{let t=e.classList.toggle("open");e.querySelector(".fhead").setAttribute("aria-expanded",String(t))};Ui("#home .fold > .fhead").forEach(e=>{e.onclick=()=>i(e.parentNode),e.onkeydown=t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),t.stopPropagation(),i(e.parentNode))}}),Ui("#home [data-fold]").forEach(e=>e.onclick=()=>i(he("#"+e.dataset.fold)))};function Rn(i){if(as&&i!==!0)return u1();He="home",ki.classList.add("home"),ki.classList.remove("play"),ia.textContent="Assistant referee simulator",Vo(),Et.on=!1,ki.classList.remove("duel"),Tt.on=!1,ki.classList.remove("watch"),he("#wbar").hidden=!0,Lt.on||(zt&&(zt.dispose(),zt=null),X=null),xr(),oi.innerHTML="",vr(),mn.className="",yr(null),Ji.hidden=!0,cs.className="goalb",ea.innerHTML="",Hi.onclick=null;let e=Me.rankOf(We.xp),t=We.sessions.slice(-4).reverse(),n=We.sessions.filter(a=>a.level===We.level),s=n.length?Math.round(n.slice(-3).reduce((a,l)=>a+l.ok/l.n,0)/Math.min(3,n.length)*100):null,r=md(We.setN);nl.innerHTML=`<div class="card setup"><div class="lvl-row"><span class="kicker">Level</span><div class="lvl" id="lv">${[1,2,3].map(a=>`<button class="${a===We.level?"on":""}" data-l="${a}">${Me.OFF_LV[a].name}</button>`).join("")}</div></div>
    <p class="lvd" id="lvd">${Cd()||B1[We.level]}</p>
    <div class="lvl-row"><span class="kicker">Plays</span><div class="lvl" id="pn">${[5,10,20,30].map(a=>`<button class="${a===We.setN?"on":""}" data-n="${a}">${a}</button>`).join("")}</div></div></div>
    <div class="card fold" id="car"><div class="fhead" role="button" tabindex="0" aria-expanded="false" aria-label="Your rank and how points work">${I1(e,We.xp,30)}<i class="chev" aria-hidden="true"></i></div>
      <div class="fbody"><p class="blurb">Sets of 5, 10, 20 or 30 plays, half offside and half onside. Right calls score points. Fast calls, tight calls and streaks score more, and Hard counts double. Points build your rank from Grassroots to FIFA.</p></div></div>
    <div class="fnote"><span>${r?`Best ${We.setN}-play set: <b>${r.toLocaleString()}</b> pts`:"Your rank, from Grassroots to FIFA"}</span><button class="lnk" type="button" data-fold="car">How points work \u203A</button></div>
    <div class="card fold" id="vsCard"><div class="fhead frow" role="button" tabindex="0" aria-expanded="false"><span class="ic" aria-hidden="true">VS</span><span class="ft"><b>Play a friend</b><small>The same ${We.setN} plays, live, on two phones</small></span><i class="chev" aria-hidden="true"></i></div>
      <div class="fbody"><p class="blurb">Highest score wins. One phone creates the match, the other joins with its code.</p><div class="vs-row"><button class="b go" id="vsNew">Create a match</button><button class="b ghost" id="vsJoin">Join with code</button></div>
      <p class="blurb">Showing it on Zoom or a big screen? Open Watch a match there with the code.</p><div class="vs-row"><button class="b ghost" id="vsWatch">Watch a match</button></div></div></div>
    ${as?"":`<a class="card frow xlink" id="xref" href="${/3d\.html$/.test(location.pathname)?"ref.html":"referee.html"}"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="4" y="3.5" width="9.5" height="13.5" rx="1.6" fill="#f5cf1c" transform="rotate(-12 8.75 10.25)"/><rect x="10.5" y="6.5" width="9.5" height="13.5" rx="1.6" fill="#e0262b" transform="rotate(10 15.25 13.25)"/></svg></span><span class="ft"><b>Referee Simulator</b><small>Fouls, cards and DOGSO from the referee's own eyes</small></span><i class="chev" aria-hidden="true"></i></a>`}
    ${s!=null?`<div class="tbest">Recent accuracy at ${Me.OFF_LV[We.level].name}: <b>${s}%</b></div>`:""}${Me.offWeakHtml(We)}
    ${t.length?`<div class="hist">${t.map(a=>`<div><span>${new Date(a.date+"T12:00").toLocaleDateString("default",{month:"short",day:"numeric"})} \xB7 ${Me.OFF_LV[a.level].name}</span><b>${a.ok}/${a.n}</b><small>${a.score!=null?a.score.toLocaleString()+" pts \xB7 ":""}${a.fe} flag \xB7 ${a.me} missed</small></div>`).join("")}</div>`:""}
    ${typeof GG<"u"&&GG?'<a class="applink" href="./#test">Garage Gym app</a>':""}`,Ui("#lv button").forEach(a=>a.onclick=()=>{We.level=+a.dataset.l,save(),Rn()}),Ui("#pn button").forEach(a=>a.onclick=()=>{We.setN=+a.dataset.n,save(),Rn()}),he("#vsNew").onclick=()=>Xa("new"),he("#vsJoin").onclick=()=>Xa("join"),he("#vsWatch").onclick=()=>kg(),N1();let o=Td().length||We.setN;if(L1(),Jn.classList.add("demo"),he("#start").textContent=`\u25B6 Start ${o} play${o===1?"":"s"}`,!Rn.linked){Rn.linked=!0;let a=Hc();a.length===4&&Xa("join",a)}}var yd=od(Me.OFS_BANK),Lg=i=>{let[e,t,n,s,r]=i.split("|");return{kind:e,off:t==="1",two:n==="-"?void 0:n==="1",n:+s,fem:r==="1"}},Ct=i=>String(i||"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Xa(i,e=""){He="home",Jn.classList.remove("demo");let t=Kf();nl.innerHTML=`<div class="card lobby"><div class="kicker">Head to head</div>
    <p class="blurb">${i==="new"?`${fg().length?Cd():`You pick the plays: ${Me.OFF_LV[We.level].name}, ${We.setN} plays.`} Your friend joins with a code.`:"Type the code your friend gave you."}</p>
    <label>Your name<input id="vsName" maxlength="16" autocomplete="nickname" value="${Ct(t)}" placeholder="Name"></label>
    ${i==="join"?`<label>Match code<input id="vsCode" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${Ct(e)}" placeholder="ABCD"></label>`:""}
    <p class="blurb vserr" id="vsErr"></p>
    <div class="vs-row"><button class="b ghost" id="vsBack">Back</button><button class="b go" id="vsGo">${i==="new"?"Create match":"Join match"}</button></div></div>`,he("#vsBack").onclick=Rn;let n=async()=>{let s=he("#vsName").value.trim().slice(0,16);if(!s){he("#vsName").focus();return}let r=he("#vsGo");r.disabled=!0,he("#vsErr").textContent="";try{if(i==="new"){let o=fg(),a=o.length?o[0].L:We.level,l=o.length?o:Me.offSet(a,We.setN),c=l.length;save(),await Jf(s,a,c,l.map(h=>[Me.offSig(h.slot),h.seed]),yd),le.plays=l}else{let o=he("#vsCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(o.length!==4){he("#vsCode").focus(),r.disabled=!1;return}let a=await jf(o,s,yd);le.plays=a.set.map(([l,c])=>Me.genClip(a.L,Lg(l),c)),We.seen=(We.seen||[]).concat(le.plays.map(l=>a.L+":"+l.seed)).slice(-600),save()}q1()}catch(o){he("#vsErr").textContent=o.message,r.disabled=!1}};he("#vsGo").onclick=n,(he("#vsCode")||he("#vsName")).onkeydown=s=>{s.key==="Enter"&&n()},he("#vsName").focus()}var Dg=()=>fn?X&&X.onLabel||"Goal stands":"Play on",Bg=i=>i.kind==="vis"?i.off?"Interfering with an opponent":"Not interfering with an opponent":i.kind!=="law"?"":i.sub==="wait"?i.off?"Interfering with play":"Not involved in play":/^(deflect|rebound|save)$/.test(i.sub)&&i.off?"Gaining an advantage":i.sub==="deliberate"?"Deliberate play by an opponent":"";function k1(i){He="home",Jn.classList.remove("demo");let e=i||Et.names,t=Td();nl.innerHTML=`<div class="card lobby"><div class="kicker">Two players, one screen</div>
    <p class="blurb">Share this screen. When a play stops, both players show their call, then tap each one's call here. The answer and the reason follow.</p>
    <label>Player 1<input id="dA" maxlength="14" autocomplete="off" value="${Ct(e[0])}" placeholder="Name"></label>
    <label>Player 2<input id="dB" maxlength="14" autocomplete="off" value="${Ct(e[1])}" placeholder="Name"></label>
    <p class="blurb">${t.length?Cd():`${Me.OFF_LV[We.level].name}, ${We.setN} plays.`}</p>
    <div class="vs-row"><button class="b ghost" id="dBack">Back</button><button class="b go" id="dGo">Start challenge</button></div></div>`,he("#dBack").onclick=Rn;let n=()=>{let s=he("#dA").value.trim().slice(0,14)||"Player 1",r=he("#dB").value.trim().slice(0,14)||"Player 2";Et.names=[s,r],Et.on=!0,ki.classList.add("duel"),Ng(),Yr()};he("#dGo").onclick=n,["#dA","#dB"].forEach(s=>he(s).onkeydown=r=>{r.key==="Enter"&&n()}),he("#dA").focus()}function Ng(){Et.score=[0,0],Et.picks=[null,null],Et.log=[]}function F1(i){let e=le.plays.length,t=!!(fr.length||rs||Wo);le.plays=le.plays.filter(n=>!n.two),t&&le.plays.length<e&&An("Two-touch plays are left out of a one-screen challenge",!0);for(let n=0;(!t||!le.plays.length)&&le.plays.length<e&&n<8;n++)le.plays=le.plays.concat(Me.offSet(i,e).filter(s=>!s.two&&!le.plays.some(r=>r.L===s.L&&r.seed===s.seed))).slice(0,e)}var U1=()=>{hs.innerHTML=Et.names.map((i,e)=>`<div class="drow"><span class="dname">${Ct(i)}</span><button class="b flag dbtn" data-p="${e}" data-f="1" disabled>\u2691 Offside</button><button class="b on dbtn" data-p="${e}" data-f="0" disabled>${Dg()}</button></div>`).join(""),Ui("#bot .dbtn").forEach(i=>i.onclick=()=>O1(+i.dataset.p,i.dataset.f==="1")),qr()};function O1(i,e){Cn.length||ai[0]===1/0||(Et.picks[i]=e,Ui(`#bot .dbtn[data-p="${i}"]`).forEach(t=>{let n=t.dataset.f==="1"===e;t.classList.toggle("pick",n),t.classList.toggle("unpick",!n)}),Et.picks[0]!==null&&Et.picks[1]!==null&&H1())}function H1(){let i=(performance.now()-ai[0])/1e3,e=Et.picks.map(t=>t===!!X.off);Cn.push({flag:!!X.off,rt:i}),e.forEach((t,n)=>{t&&Et.score[n]++}),Et.log.push({no:el(X),off:!!X.off,on:Dg(),crit:Bg(X),picks:Et.picks.slice(),ok:e,verdict:""}),li=[{ok:!0,bod:!1,kind:"ok",rt:i,k:X.key||"play",p:0}],qr(),Fs(),e[0]&&e[1]&&setTimeout(()=>$r(90),450),He==="finish"?pr=gr:He==="await"||fn?gr():Kc(gr)}function z1(i){let e=Et.log[Et.log.length-1];if(!e)return;e.verdict=i.verdict;let t=Et.names.filter((s,r)=>e.ok[r]),n=t.length===2?"Both spotted it":t.length?`Good call, ${Ct(t[0])}`:"A tricky one";mn.className="show "+(t.length?"good":"duel0"),mn.innerHTML=`${e.crit?`<em>${e.crit}</em>`:""}<b>${n}</b><span>${i.verdict}${fn?"":" at the pass"}</span><span class="dcalls">${Et.names.map((s,r)=>`<i class="${e.ok[r]?"ok":""}">${e.ok[r]?"\u2713 ":""}${Ct(s)}: ${e.picks[r]?"Offside":e.on}</i>`).join("")}</span>`}function G1(){He="results",ia.textContent="Challenge result",zt&&(zt.dispose(),zt=null),X=null,xr(),oi.innerHTML="",vr(),mn.className="",yr(null),cs.className="goalb",ea.innerHTML="",Hi.onclick=null,Fs();let i=Et.log.length,[e,t]=Et.score,[n,s]=Et.names.map(Ct),r=e===t?e===i?"Perfect, both of you.":"All square. Well played, both.":`${e>t?n:s} takes it. Well played, both.`;Ji.hidden=!1,Ji.innerHTML=`<em>Two players, one screen</em><div class="dres"><div><span>${n}</span><b>${e}</b><small>of ${i}</small></div><div><span>${s}</span><b>${t}</b><small>of ${i}</small></div></div><p class="dhead">${r}</p>
    <div class="dlog">${Et.log.map(o=>`<div><span>Clip ${Ct(o.no)}</span><b>${Ct(o.verdict||(o.off?"Offside":o.on))}</b><small>${o.crit?`<i>${o.crit}</i>`:""}${Et.names.map((a,l)=>o.ok[l]?"\u2713 "+Ct(a):"").filter(Boolean).join(" \xB7 ")||"A tricky one"}</small></div>`).join("")}</div>`,us(fr.length||rs?"Play again runs the same clips.":"Play again for a new set."),Oi.hidden=!0,hs.innerHTML='<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">Play again</button>',he("#bDone").onclick=Rn,he("#bAgain").onclick=()=>{Ng(),Yr()},e+t&&setTimeout(()=>$r(160),300)}var Ag=(i,e,t)=>e?"Offside":i.kind==="vis"||i.kind==="law"?i.onLabel||"Goal stands":t?"Onside":"Play on",V1=(i,e)=>`<span class="key">${i.kind==="vis"?`<i class="k3"></i>Keeper's line of sight <i class="k2"></i>Attacker in question`:i.kind==="law"?'<i class="k1"></i>Second-last defender <i class="k2"></i>Attacker in question':`<i class="k1"></i>${e.dPart&&e.dPart.n==="ball"?"The ball":"Second-last defender"} <i class="k2"></i>Attacker's nearest part`}</span>`;function kg(i=""){He="home",Jn.classList.remove("demo"),nl.innerHTML=`<div class="card lobby"><div class="kicker">Watch a match</div>
    <p class="blurb">For Zoom or a big screen. Type the code of a friend match. This screen shows each play as both players see it, their names underneath, and the answer once both have called.</p>
    <label>Match code<input id="wCode" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${Ct(i)}" placeholder="ABCD"></label>
    <p class="blurb vserr" id="vsErr"></p>
    <div class="vs-row"><button class="b ghost" id="wBack">Back</button><button class="b go" id="wGo">Watch</button></div></div>`,he("#wBack").onclick=Rn;let e=async()=>{let t=he("#wCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(t.length!==4){he("#wCode").focus();return}let n=he("#wGo");n.disabled=!0,he("#vsErr").textContent="";try{await W1(t)}catch(s){ge.on=!1,hr(),he("#vsErr")&&(he("#vsErr").textContent=s.message,n.disabled=!1)}};he("#wGo").onclick=e,he("#wCode").onkeydown=t=>{t.key==="Enter"&&e()},he("#wCode").focus()}async function W1(i){let e=await ed(i);if(e.ver!==yd)throw new Error("This screen has a different version of the trainer from the match. Reload the page, then try again");le.plays=e.set.map(([t,n])=>Me.genClip(e.L,Lg(t),n)),le.idx=0,le.res=[],le.score=0,le.streak=0,le.bestStreak=0,le.banked=!0,Object.assign(Tt,{on:!0,code:i,shown:-1,revealed:-1,at:null,log:[]}),ki.classList.add("watch"),$c(),ki.classList.remove("home"),ki.classList.add("play"),us(""),hs.innerHTML="",Oi.hidden=!0,Ji.hidden=!0,Ko(!0,"Loading players\u2026");try{bi=await kc(le.plays.some(t=>t.women),Fd()),bi.pro&&!bi.pro.env&&(bi.pro.env=Fc(kn))}catch(t){console.error(t),Ko(!0,"Could not load the player models: "+t.message);return}Ko(!1),Fg(0),ge.onState=_d,cr(700),_d(ge.st)}function Fg(i){le.idx=i,Tt.shown=i,Tt.at=null,X=le.plays[i],dr=Me.OFF_LV[X.L],fn=X.kind==="vis"||X.kind==="law",Ot=!!X.two,Pn=X.before,!fn&&!X.throwIn&&!X.shot&&Me.planShot(X,-9),X._react=null,Fn.react(""),Wc=X.stop?X.stop:fn?1.9:Ot?X.two.t2+1.4:dr.after,Cn=[],ai=[1/0,1/0],Ar=null,pr=null,li=null,qa=0,Zc=null,Zo=null,Ja=null,Hd(),ia.textContent=`Watching \xB7 Play ${i+1} of ${le.plays.length} \xB7 ${dr.name}`,mn.className="",yr(null),mn.innerHTML="",oi.innerHTML="",cs.className="goalb",Ji.hidden=!0,Oi.hidden=!0,hs.innerHTML="",Fs(),us(X.help?X.help:fn?"A shot is coming. Is there an offside offence, or does the goal stand?":Ot?"Two passes on this play. Judge each one as if play went on.":"Watch the pass. Where was the receiver when the ball was played?",!0),He="wait",ft=-Pn,Od()}function _d(i){if(!Tt.on||He==="results"||!i||!i.players)return;let e=i.startAt||{},t=he("#loading"),n=-1;for(let o in e)n=Math.max(n,+o);if(n>Tt.shown&&n<le.plays.length&&(Tt.shown>=0&&!Tt.log[Tt.shown]&&Ug(Tt.shown),Fg(n)),He==="wait"){if(n===Tt.shown&&Tt.at==null){Tt.at=e[n];let o=n,a=()=>{Tt.shown!==o||He!=="wait"||(t.hidden=!0,ja(-Pn,Math.min(1200,Math.max(0,Wr()-Tt.at))))},l=()=>{if(Tt.shown!==o||He!=="wait")return;let c=Tt.at-Wr();if(c<=0)return a();t.hidden=!1,t.innerHTML=`<b>${Math.ceil(c/500)}</b>`,setTimeout(l,Math.min(250,c))};l()}else if(Tt.at==null){let o=i.players.A,a=i.players.B;t.hidden=!1,t.innerHTML=ge.err?`Connection trouble: ${Ct(ge.err)}<br><small>Still trying\u2026</small>`:!o||!a?"Waiting for both players to join\u2026":i.started?"Next play coming up\u2026":`Waiting for ${Ct(o.name)} to start\u2026`}}let s=Tt.shown,r=s>=0&&["A","B"].every(o=>{let a=i.players[o];return!a||a.gone||a.res&&a.res[s]});He==="await"&&Tt.revealed<s&&r&&Q1(),Od()}function Ug(i){let e=le.plays[i],t=ge.st,n=e.kind==="vis"||e.kind==="law",s=!!e.two,r=["A","B"].map(a=>{let l=t&&t.players[a];return l&&l.res&&l.res[i]||null}),o={verdict:e.off?"Offside":Ag(e,!1,s)};try{o=Me.explain(e,"ok",1,n,0)}catch{}return Tt.log[i]={no:el(e),crit:Bg(e),verdict:o.verdict,ok:r.map(a=>!!a&&a.length>0&&a.every(l=>l.ok)),calls:r.map(a=>a?a.map(l=>Ag(e,l.flag,s)):null)}}function Q1(){let i=Tt.shown,e=Ug(i);Tt.revealed=i,os.views=[X].concat(Ot?[{...Me.secondView(X),off:X.two.off,margin:X.two.margin,tie:X.two.tie,hand:X.two.hand}]:[]),li=os.views.map(()=>({ok:!0,bod:!1,kind:"ok",rt:1}));let t=ge.st,n=["A","B"].map(h=>t.players[h]&&t.players[h].res&&t.players[h].res[i]||[]),s=Ot&&n.some(h=>h[1]&&!h[1].ok)&&!n.some(h=>h[0]&&!h[0].ok)?1:0,r=os.views[s],o=Me.explain(r,"ok",1,fn,s);os.k=s,Gd(r,s?X.two.t2:0,performance.now()),Rg(r,s);let a=Ud(),l=a.filter((h,u)=>e.ok[u]),c=l.length===2?"Both spotted it":l.length?`Good call, ${Ct(l[0])}`:"A tricky one";mn.className="show "+(l.length?"good":"duel0"),mn.innerHTML=`${e.crit?`<em>${e.crit}</em>`:""}<b>${c}</b><span>${Ot?`Pass ${s+1}: `:""}${o.verdict}${fn?"":" at the pass"}</span>`,ls.classList.remove("fold"),ls.innerHTML=`${o.text||""}<br>${V1(X,r)}`,X1(),Od()}var Ud=()=>{let i=ge.st;return["A","B"].map((e,t)=>i&&i.players[e]?i.players[e].name:"Player "+(t+1))};function X1(){let i=Tt.revealed>=le.plays.length-1;hs.innerHTML=`<button class="b ghost" id="bRe">\u21BA Replay</button>${i?'<button class="b go" id="wRes">See results</button>':'<p class="wnext">The next play starts when both players tap Next.</p>'}`,he("#bRe").onclick=Wg,he("#wRes")&&(he("#wRes").onclick=Y1)}function Od(){let i=he("#wbar");if(!Tt.on||He==="results"){i.hidden=!0;return}let e=ge.st,t=Tt.shown,n=Tt.revealed===t?Tt.log[t]:null,s=Ud(),r=(o,a)=>{let l=e&&e.players[o],c=l&&l.res&&l.res[t],h=Tt.log.filter(f=>f&&f.ok[a]).length,u=n?n.ok[a]?`<i class="ok">\u2713 ${(n.calls[a]||[]).join(", ")}</i>`:`<i>${n.calls[a]?n.calls[a].join(", "):"No call"}</i>`:l?l.gone?"<i>Left</i>":c?'<i class="in">Locked in</i>':e.started?"<i>Watching</i>":"<i>Joined</i>":"<i>Not joined</i>";return`<div class="wp${a?" r":""}"><b>${h}</b><div><span class="wn">${Ct(s[a])}</span>${u}</div></div>`};i.hidden=!1,i.innerHTML=r("A",0)+`<div class="wc">PLAY ${Math.max(1,t+1)} OF ${le.plays.length}</div>`+r("B",1)}function Y1(){He="results",ia.textContent="Match result",zt&&(zt.dispose(),zt=null),X=null,xr(),oi.innerHTML="",vr(),mn.className="",yr(null),cs.className="goalb",ea.innerHTML="",Hi.onclick=null;let i=Ud();ge.onState=null,Vo(),he("#wbar").hidden=!0,Fs();let e=le.plays.length,[t,n]=i.map(Ct),s=Tt.log.filter(a=>a&&a.ok[0]).length,r=Tt.log.filter(a=>a&&a.ok[1]).length,o=s===r?s===e?"Perfect, both of you.":"All square. Well played, both.":`${s>r?t:n} takes it. Well played, both.`;Ji.hidden=!1,Ji.innerHTML=`<em>Head to head</em><div class="dres"><div><span>${t}</span><b>${s}</b><small>of ${e} right</small></div><div><span>${n}</span><b>${r}</b><small>of ${e} right</small></div></div><p class="dhead">${o}</p>
    <div class="dlog">${Tt.log.map(a=>a?`<div><span>Clip ${Ct(a.no)}</span><b>${Ct(a.verdict)}</b><small>${a.crit?`<i>${a.crit}</i>`:""}${[t,n].map((l,c)=>a.ok[c]?"\u2713 "+l:"").filter(Boolean).join(" \xB7 ")||"A tricky one"}</small></div>`:"").join("")}</div>`,us(""),Oi.hidden=!0,hs.innerHTML='<button class="b ghost" id="bDone">Done</button>',he("#bDone").onclick=Rn,s+r&&setTimeout(()=>$r(160),300)}function q1(){let i=ge.pid==="A",e=()=>{let t=Zi(),n=ge.st;nl.innerHTML=`<div class="card lobby"><div class="kicker">Head to head \xB7 ${Me.OFF_LV[ge.L].name} \xB7 ${ge.n} plays</div>
      ${i?`<div class="code">${ge.code}</div><p class="blurb">Your friend opens the trainer, taps Join with code and types this. Or send the link. To show the match on Zoom or a big screen, open Watch a match there with this code.</p><div class="vs-row"><button class="b ghost" id="vsShare">Send link</button></div>`:""}
      <div class="who"><span class="you">${Ct(ge.name)} (you)</span><span class="${t?"in":"wait"}">${t?Ct(t.name)+" is in":"Waiting for a friend to join\u2026"}</span></div>
      <p class="blurb vserr" id="vsErr">${Ct(ge.err)}</p>
      <div class="vs-row"><button class="b ghost" id="vsBack">Cancel</button>${i?`<button class="b go" id="vsStart" ${t?"":"disabled"}>Start</button>`:`<button class="b go" disabled>${t?Ct(ge.host)+" starts":"Waiting\u2026"}</button>`}</div></div>`,he("#vsBack").onclick=Rn,he("#vsShare")&&(he("#vsShare").onclick=async()=>{let s=rd(),r="Offside Trainer head to head. Code "+ge.code;try{navigator.share?await navigator.share({title:"Offside Trainer",text:r,url:s}):(await navigator.clipboard.writeText(r+" "+s),An("Link copied"))}catch{}}),he("#vsStart")&&(he("#vsStart").onclick=async()=>{he("#vsStart").disabled=!0;try{await td()}catch(s){he("#vsErr").textContent=s.message,he("#vsStart").disabled=!1}}),n&&n.started&&(ge.onState=null,hr(),zg())};ge.onState=e,e(),cr(1500)}function $1(){let i=he("#loading"),e=Date.now(),t=!1;i.hidden=!1,i.innerHTML=`Waiting for ${Ct(Bs())}\u2026`;let n=()=>{if(t)return;let s=sd(le.idx);if(s!=null){t=!0,ge.onState=Md,cr(2e3);let r=()=>{i.hidden=!0,ge.late=Wr()-s,ja(-Pn,Math.min(1200,Math.max(0,ge.late)))},o=()=>{let a=s-Wr();if(a<=0)return r();i.innerHTML=`<b>${Math.ceil(a/500)}</b>`,setTimeout(o,Math.min(250,a))};i.innerHTML="Both ready",setTimeout(o,300);return}ge.err&&Date.now()-e>6e3?i.innerHTML=`Connection trouble: ${Ct(ge.err)}<br><small>Still trying\u2026</small>`:Go()&&Date.now()-e>2e4?(i.innerHTML=`${Ct(Bs())} has gone quiet.<br><button class="b go" id="vsAlone">Play on alone</button>`,he("#vsAlone").onclick=()=>{ge.alone=!0,ge.onState=Md,cr(4e3),i.hidden=!0,ja(-Pn)}):i.innerHTML=`Waiting for ${Ct(Bs())}\u2026`};ge.onState=n,nd(le.idx).then(n).catch(n),cr(700)}function Md(){Qc(),(He==="feedback"||He==="reveal"||He==="replay")&&Og(),He==="results"&&Hg()}function K1(){let i=Zi(),e=i&&i.res&&i.res[le.idx],t=Go();return`<div class="hud-vs ${e?"called":""} ${t?"away":""}"><span>${Ct(Bs())}</span><b>${(i&&i.score||0).toLocaleString()}</b><small>${e?"called":t?"away":""}</small></div>`}function Qc(){ge.on&&Fs()}function Og(){let i=he("#vsfb");if(!i)return;let e=Zi(),t=e&&e.res&&e.res[le.idx];if(!t){i.innerHTML=`<span class="muted">${Ct(Bs())} ${Go()?"is away":"has not called yet"}</span>`;return}i.innerHTML=t.map((n,s)=>`<span class="${n.ok?"good":"bad"}">${Ct(Bs())}${t.length>1?" pass "+(s+1):""}: ${n.flag?"Offside":"Play on"} \xB7 ${n.rt.toFixed(2)} s \xB7 ${n.ok?"\u2713 +"+n.pts:"\u2717"}</span>`).join(" ")}function Hg(){let i=he("#vsres");if(!i||!ge.on)return;let e=Zi(),t=e&&e.score||0,n=!!(e&&(e.done||e.gone)),s=Go(),r=e?!n&&!s?`${Ct(e.name)} is still playing\u2026`:le.score>t?"You win":le.score<t?`${Ct(e.name)} wins`:"A draw":"No opponent";i.className="vsres "+(!n&&!s?"":le.score>t?"win":le.score<t?"lose":"draw"),i.innerHTML=`<em>Head to head</em><b>${le.score.toLocaleString()} \u2013 ${t.toLocaleString()}</b><span>${r}</span>`,(n||s)&&!i.dataset.done&&(i.dataset.done="1",hr(),le.score>t&&setTimeout(()=>$r(200),200))}async function Yr(){let i=h1||We.level;if(fr.length){let e=fr.filter(t=>!t.at).map(t=>t.no);le.plays=fr.filter(t=>t.at).map(t=>_g(t.at[0],t.at[1])).filter(Boolean),e.length&&An((e.length>1?"Clips ":"Clip ")+e.join(", ")+" not found",!0),le.plays.length||(le.plays=Me.offSet(i,as?10:We.setN),save())}else if(rs||Wo){let e=Me.OFS_BANK[i].find(t=>rs?t[1]===rs:t[0].startsWith(Wo));if(!e&&rs){let t=Sd(i,rs);t&&(e=[ur[t][1],rs])}if(!e&&!Wo)An("Clip "+(Jt.get("clip")||Ed("O",i,rs))+" not found",!0),le.plays=Me.offSet(i,as?10:We.setN);else if(!e&&Wo)le.plays=[Me.genClip(i,{kind:Wo,off:Jt.get("off")==="1",n:+(Jt.get("n")||3),fem:Jt.get("fem")==="1"},rs||1)];else{e=e||Me.OFS_BANK[i][0];let[t,n,s,r,o]=e[0].split("|");le.plays=[Me.genClip(i,{kind:t,off:n==="1",two:s==="-"?void 0:s==="1",n:+r,fem:o==="1"},e[1])]}}else Jt.get("clip")&&An("Clip "+Jt.get("clip")+" not found",!0),le.plays=Me.offSet(i,as?10:We.setN),save();Et.on&&F1(i),(ld||cd||Jt.get("appeal"))&&le.plays.forEach(e=>{ld&&(e.venue=ld),cd&&(e.wx=cd),Jt.get("appeal")&&(e.appeal=+Jt.get("appeal"))}),await zg()}async function zg(){$c(),le.idx=0,le.res=[],le.score=0,le.streak=0,le.bestStreak=0,le.banked=!1,Qc(),ki.classList.remove("home"),ki.classList.add("play"),Fs(),us(""),hs.innerHTML="",Oi.hidden=!0,Ko(!0,"Loading players\u2026");try{bi=await kc(le.plays.some(i=>i.women),Fd()),bi.pro&&!bi.pro.env&&(bi.pro.env=Fc(kn))}catch(i){console.error(i),Ko(!0,"Could not load the player models: "+i.message);return}Ko(!1),zd()}var Gg=i=>{hs.innerHTML=`<button class="b flag" id="bFlag" disabled>\u2691 Offside${Ot?`<small>Pass ${i}</small>`:""}</button><button class="b on" id="bOn" disabled>${fn?X.onLabel||"Goal stands":Ot?`Onside<small>Pass ${i}</small>`:"Play on"}</button>`,he("#bFlag").onclick=()=>bd(!0),he("#bOn").onclick=()=>bd(!1),qr()},qr=()=>{if(Et.on){let s=!Cn.length&&ai[0]<1/0;Ui("#bot .dbtn").forEach(r=>r.disabled=!s);return}let i=Cn.length,e=i<(Ot?2:1)&&ai[i]<1/0,t=he("#bFlag"),n=he("#bOn");t&&(t.disabled=!e),n&&(n.disabled=!e)};function Hd(){S1(),kn.toneMappingExposure=Fn.setVenue(X),Ds.uRim.value=Fn.rim,zt&&zt.dispose(),zt=new Dc(jn,X,bi,Me),zt.setShadows(Qt.pshadow),Jo=!1,Rd(),xr(),Mi||(Mi=new Nc(jn,bi,Me),Fn.setFlashes(Mi.flashes),Mi.setShadows(Qt.sshadow)),Mi.setFull(Math.min(qc()==="high"?1:.5,(X.venue||"night")==="half"?.35:.93)),Mi.scene.visible=X.venue!=="park"}function zd(){if($c(),X=le.plays[le.idx],dr=Me.OFF_LV[X.L],fn=X.kind==="vis"||X.kind==="law",Ot=!!X.two,Pn=X.before,!fn&&!X.throwIn&&!X.shot&&Me.planShot(X,-9),X._react=null,Fn.react(""),Wc=X.stop?X.stop:fn?1.9:Ot?X.two.t2+1.4:dr.after,Cn=[],ai=[1/0,1/0],Ar=null,pr=null,li=null,qa=0,Zc=null,Zo=null,Ja=null,Hd(),ia.textContent=`Play ${le.idx+1} of ${le.plays.length} \xB7 ${dr.name} \xB7 ${X.n} v ${X.n}${Ot?" \xB7 2 touches":""}`,mn.className="",yr(null),mn.innerHTML="",oi.innerHTML="",cs.className="goalb",Ji.hidden=!0,Fs(),us(X.help?X.help:fn?"A shot is coming. Is there an offside offence, or does the goal stand?":Ot?"Two passes on this play. Judge each one as if play went on.":"Watch the pass. Where was the receiver when the ball was played?",!0),Et.picks=[null,null],Et.on?U1():Gg(1),Oi.hidden=!1,Oi.disabled=!0,ge.on&&!ge.alone)return He="wait",ft=-Pn,$1();ja(-Pn)}var ss=null;function ja(i,e=0){ss={a:i>=0,b:Ot&&i>=X.two.t2,x:(X.ticks||[]).map(t=>i>=t)},He="live",gd=i,Yo=Jo||ge.on&&!ge.alone?performance.now()-e-(i+Pn)*1e3:null,xr(),oi.innerHTML="",vr(),mn.className="",yr(null),cs.className="goalb",Fn.goal.billow(0),Hi.onclick=null,Oi.disabled=!0}var Z1=()=>{let i=he("#flagup");i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),setTimeout(()=>i.classList.remove("show"),1700)};function bd(i){let e=Cn.length;if(e>=(Ot?2:1)||ai[e]===1/0)return;if(Cn.push({flag:i,rt:(performance.now()-ai[e])/1e3}),i&&(Z1(),!fn&&(He==="live"||He==="finish")&&(X._react=(X._react||[]).concat([{kind:"flag",t0:ft}]))),Cn.length<2&&Ot){Gg(2),He==="await"&&us("Now pass 2.");return}qr(),li=Cn.map((r,o)=>{let a=o?X.two.off:X.off,l=o?X.two.margin:X.margin,c=a&&!r.flag&&!fn&&l<.2,h=r.flag===a||c;return{ok:h,bod:c,kind:c?"bod":h?"ok":r.flag?"flag":"miss",rt:r.rt,k:X.key||"play",p:Ot?o+1:0}});let t=0,n=[],s=!1;li.forEach((r,o)=>{let a=o?{kind:X.kind,margin:X.two.margin}:X,l=Me.offPoints(r,a,X.L,le.streak);r.ok?(le.streak++,le.bestStreak=Math.max(le.bestStreak,le.streak)):(le.streak>=2&&(s=!0),le.streak=0),r.pts=l.pts,t+=l.pts,l.tags.forEach(c=>{n.includes(c)||n.push(c)}),r.no=el(X),le.res.push(r)}),le.score+=t,Fs(),R1(t,n,li.some(r=>r.ok),s),ge.on&&(Qc(),id(le.idx,li.map((r,o)=>({flag:Cn[o].flag,ok:r.ok,pts:r.pts,rt:r.rt,kind:r.kind})),le.score).then(Qc).catch(()=>{})),[5,8,10].includes(le.streak)&&setTimeout(()=>$r(le.streak===10?220:140),450),[3,5,8,10].includes(le.streak)&&setTimeout(()=>P1(le.streak===10?"PERFECT 10":le.streak===8?"UNSTOPPABLE":le.streak===5?"ON FIRE":"3 IN A ROW",le.streak),450),He==="finish"?pr=gr:He==="await"||fn?gr():Kc(gr)}function Kc(i){let e=X.shot,t=$a(X._cam.ar,ft),n=$a(X._cam.cxp,ft);Ar={S:e,t0:ft,y0:t,cx0:n,cy:t,tEnd:Math.max(ft+.8,e.ts+e.d+(e.goal?1.25:1)),shown:!1,done:i},He="finish",Hi.onclick=()=>Vg()}function Vg(){if(He!=="finish")return;let i=Ar;He="await",Hi.onclick=null,setTimeout(()=>cs.className="goalb",500),i.done()}function J1(i,e){let t=Ar,n=ft,s=Me.ballAt(X,n),r=Math.max(s.y-3.5,3.2),o=Math.min(1,(n-t.t0)/.5);t.cy+=(t.y0+(r-t.y0)*o-t.cy)*(1-Math.exp(-e/.18));let a=vg((n-t.t0)/.6),l=ta();na()?Ka(Me.arPos(X,n),Nd(n),l):Ns(t.cy,t.cx0+(qo()-t.cx0)*a,l);let c=t.S,h=n-c.ts-c.d;c.goal&&h>0&&Fn.goal.billow(.75*Math.exp(-h*2.6)*Math.min(1,h/.12)*(1+.25*Math.sin(h*22)*Math.exp(-h*4)),c.C.x,c.z),!t.shown&&n>=c.ts+c.d&&(t.shown=!0,X._react=(X._react||[]).concat([{kind:c.goal?"goal":"miss",t0:n}]),Fn.react(c.goal?"goal":"miss"),Me.sfxShot(c.goal),cs.textContent=c.goal?"GOAL!":c.z>2.6?"OVER THE BAR":"WIDE",cs.className="goalb show"+(c.goal?" in":"")),n>=t.tEnd&&Vg()}function wd(){if(Tt.on){_d(ge.st);return}if(pr){let i=pr;pr=null,i();return}us(Cn.length<(Ot?2:1)?Ot&&Cn.length?"Now pass 2.":"Make your call.":""),Oi.disabled=!1}var os={views:[],k:0};function gr(){He="feedback",Hi.onclick=null,Oi.hidden=!0,os.views=[X].concat(Ot?[{...Me.secondView(X),off:X.two.off,margin:X.two.margin,tie:X.two.tie,hand:X.two.hand}]:[]);let i=t=>{let n=os.views[t],s=t?X.two.t2:0,r=li[t],o=Me.explain(n,r.kind,r.rt,fn,t);os.k=t,Gd(n,s,performance.now()),Rg(n,t);let a=r.bod?"\u2713 Flag down, good call":r.ok?"\u2713 Correct":r.kind==="flag"?"\u2717 Flag error":"\u2717 Missed offside",l=[Ot?`${li.filter(c=>c.ok).length} of 2 right`:"",qa?`watched ${qa+1} times`:""].filter(Boolean).join(" \xB7 ");mn.className="show "+(r.ok?"good":"bad"),mn.innerHTML=`${l?`<em>${l}</em>`:""}<b>${Ot?`Pass ${t+1}: `:""}${a}</b><span>${o.verdict}${fn?"":" at the pass"} \xB7 ${r.rt.toFixed(2)} s</span>`,ls.classList.remove("fold"),ls.innerHTML=`${o.text||(r.rt<.6?"Quick and right.":"Right call.")}<br><span class="key">${X.kind==="vis"?`<i class="k3"></i>Keeper's line of sight <i class="k2"></i>Attacker in question`:X.kind==="law"?'<i class="k1"></i>Second-last defender <i class="k2"></i>Attacker in question':`<i class="k1"></i>${n.dPart.n==="ball"?"The ball":"Second-last defender"} <i class="k2"></i>Attacker's nearest part`}</span>${ge.on?'<div id="vsfb"></div>':""}`,Og(),Et.on&&z1(o),Ui(".pass button").forEach(c=>c.classList.toggle("on",+c.dataset.k===t))},e=le.idx>=le.plays.length-1;hs.innerHTML=`${Ot?'<div class="lvl two pass"><button data-k="0">Pass 1</button><button data-k="1">Pass 2</button></div>':""}<button class="b ghost" id="bRe">\u21BA Replay</button><button class="b go" id="bNext">${e?"See results":"Next play"}</button>${X.seed!=null&&!Et.on?'<button class="rep" id="bRep">Report this clip</button>':""}`,Ui(".pass button").forEach(t=>t.onclick=()=>i(+t.dataset.k)),he("#bRe").onclick=Wg,he("#bRep")&&(he("#bRep").onclick=()=>{We.flagged=(We.flagged||[]).concat([X.L+":"+X.seed]),save();let t=Ed("O",X.L,X.seed),n=el(X);try{navigator.clipboard.writeText("Offside Trainer clip "+n+(n!==t?" ("+t+")":"")).catch(()=>{})}catch{}let s=he("#bRep");s.disabled=!0,s.innerHTML=`Reported <b>clip ${n}</b>, copied. Send the number with what looked wrong. You won't see this clip again.`}),he("#bNext").onclick=()=>{e?(Et.on?G1:tb)():(le.idx++,zd())},i(li.findIndex(t=>!t.ok)>=0?li.findIndex(t=>!t.ok):0)}var Zc=null;function Gd(i,e,t){Zc={V:i,t:e,start:t},He="reveal",_1(i),ft=e}function j1(i){let{V:e,t,start:n}=Zc,s=Math.min(1,(i-n)/450),r=Math.min(1,(i-n)/750),o=1-Math.pow(1-r,3),a=ta();if(ft=t,X.throwIn){Ns(X.camFix,qo(),a),fd(1-Math.pow(1-s,3)),oi.innerHTML="",vr();return}if(X.kind==="vis"||X.kind==="law"){Ns(Ad(t),qo(),a),fd(1-Math.pow(1-s,3)),oi.innerHTML="",vr();return}let l=Ad(t),c=qo(),h=na(),u=h?Me.arPos(X,t):null,f=h?{x:(e.aPart.x+e.dPart.x)/2,y:(e.aPart.y+e.dPart.y)/2,z:.9}:null;h?Ka(u,f,a):Ns(l,c,a);let d=_i(e.aPart.x,e.aPart.y),g=_i(e.dPart.x,e.dPart.y),A=Math.min(_i(e.aPart.x,e.aPart.y,1.9).y,_i(e.dPart.x,e.dPart.y,1.9).y),m=Math.max(d.y,g.y),p=(d.x+g.x)/2,y=(A+m)/2,_=Math.max(1,Math.min(1.6,on*.8/Math.max(1,Math.abs(d.x-g.x)+3*d.s),en*.45/Math.max(1,m-A))),v=1+(_-1)*o,C=p+(on/2-p)*o,b=y+(en*.56-y)*o;if(C=Math.min(p*v,Math.max(on-(on-p)*v,C)),b=Math.min(y*v,Math.max(en-(en-y)*v,b)),h){Ka(u,f,a,v);let ce=_i(e.aPart.x,e.aPart.y),ye=_i(e.dPart.x,e.dPart.y);C=(ce.x+ye.x)/2,b=(Math.min(_i(e.aPart.x,e.aPart.y,1.9).y,_i(e.dPart.x,e.dPart.y,1.9).y)+Math.max(ce.y,ye.y))/2}else Ns(l,C+(c-p)*v,a,a.f*v,b+(a.hor-y)*v);fd(1-Math.pow(1-s,3));let P=Me.revealMargin(e,t),D=Math.round(Math.abs(P.m)*100),M=!!e.off,x=D===0||e.tie?"LEVEL \xB7 ONSIDE":(M?"OFFSIDE BY ":"ONSIDE BY ")+D+" CM",T=h?Math.max(-30,Math.min(e.dPart.x,e.aPart.x)-4):Math.max(-34,Math.min(e.dPart.x,e.aPart.x)-9),B=_i(T,P.aY),N=_i(T,P.dY),k=Math.min(en-40,Math.max(B.y,N.y)+8),O=Math.max(70,Math.min(on-70,(B.x+N.x)/2)),F=Math.min(en-18,Math.max(B.y,N.y)+30);oi.firstChild||(oi.innerHTML='<svg><path stroke="rgba(255,255,255,.95)" stroke-width="2" fill="none"/></svg><div class="lbl"></div>');let q=oi.firstChild,z=oi.lastChild;q.setAttribute("width",on),q.setAttribute("height",en),q.style.opacity=Math.min(1,o*1.6),q.firstChild.setAttribute("d",`M${B.x},${k-6} V${k} H${N.x} V${k-6}`),z.className="lbl "+(M&&D?"off":"on")+(o>.55?" in":""),z.textContent=x;let U=z.offsetWidth*.6+6;z.style.left=Math.max(U,Math.min(on-U,O))+"px",z.style.top=F+"px";let te=Math.max(150,Math.abs(d.x-g.x)*v/2+130);vd.style.background=`radial-gradient(circle at ${C}px ${b}px, rgba(0,0,0,0) ${te}px, rgba(0,0,0,.5) ${te*2.1}px)`,vd.classList.add("show")}var Zo=null;function Wg(){He!=="replay"&&(oi.innerHTML="",vr(),xr(),mn.classList.add("hide"),he("#wipe").className="wipe show",setTimeout(()=>he("#wipe").className="wipe",1300),Zo={start:performance.now(),from:-1.2,to:X.stop?X.stop-.2:X.kind==="vis"?1.3:Ot?X.two.t2+1:1},He="replay")}function eb(i){let e=Zo.from+(i-Zo.start)/1e3*.4;if(e>=Zo.to){mn.classList.remove("hide"),Gd(os.views[os.k],os.k?X.two.t2:0,i-750);return}ft=e,Xr(e)}function tb(){He="results";let i=le.res,e=i.length,t=i.filter(g=>g.ok).length,n=i.filter(g=>g.kind==="flag").length,s=i.filter(g=>g.kind==="miss").length,r=i.reduce((g,A)=>g+A.rt,0)/Math.max(1,e),o=le.plays[0].L,a=We.xp,l=Me.rankOf(a);We.xp=a+le.score,le.banked=!0;let c=Me.rankOf(We.xp),h=le.score>md(e);h&&c1(e,le.score),We.sessions.push({date:today(),level:o,view:"3d",n:e,ok:t,fe:n,me:s,rt:+r.toFixed(2),score:le.score,streak:le.bestStreak,plays:i.map(g=>[g.k||"play",g.ok?1:0]),...ge.on?{vs:Bs(),os:Zi()&&Zi().score||0}:{}}),We.sessions=We.sessions.slice(-60),save();let u=n>s?"Most of your misses were flags on onside players. That is the flash-lag effect. Expert assistants learn to wait a beat and trust the line.":s>n?"Most of your misses were late offsides. Get square to the line before the pass and watch the kick.":e===t?"Perfect set. Go again, or move up a level.":"Your misses were split evenly. Keep training; feedback is what improves accuracy.",f=c.i>l.i;ia.textContent="Results",Fs(),zt&&(zt.dispose(),zt=null),X=null,xr(),oi.innerHTML="",vr(),mn.className="",yr(null),cs.className="goalb",ea.innerHTML="",Hi.onclick=null,Ji.hidden=!1,Ji.innerHTML=`${ge.on?'<div id="vsres" class="vsres"></div>':""}${f?`<div class="up">${Me.rankBadge(c.i,54)}<div><em>Promoted</em><b>${c.r.n}</b></div></div>`:""}
    ${h?'<div class="ribbon">New best</div>':""}<em>Set score</em><div class="score">${le.score.toLocaleString()}</div>
    <div class="stats"><div><b>${t}/${e}</b>right</div><div><b>${le.bestStreak}</b>best streak</div><div><b>${r.toFixed(2)} s</b>avg call</div></div>
    <div class="stats"><div><b>${n}</b>flag errors</div><div><b>${s}</b>missed offsides</div><div><b>${md(e).toLocaleString()}</b>best set</div></div>
    <div class="rk">${Me.rankBadge(c.i,26)}<div class="rkbar"><div class="rkt"><b>${c.r.n}</b><span>${c.next?`${(c.next.xp-We.xp).toLocaleString()} to ${c.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(l.i===c.i?l.pct*100:0)}%"></i></div></div></div>
    ${Me.offReview(i)}${Me.offWeakHtml(We)}`,requestAnimationFrame(()=>setTimeout(()=>{let g=Ji.querySelector(".bar i");g&&(g.style.width=Math.round(c.pct*100)+"%")},60)),us(u),Oi.hidden=!0,f&&Me.sfxUp(),(f||h)&&setTimeout(()=>$r(f?220:140),300);let d=t>=9&&o<3?o+1:0;if(hs.innerHTML=ge.on?'<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">New match</button>':`<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">Go again</button>${d?`<button class="rep up" id="bUp">Move up to ${Me.OFF_LV[d].name}</button>`:""}`,ge.on){Hg(),ge.onState=Md,cr(2e3),he("#bDone").onclick=Rn,he("#bAgain").onclick=()=>{Vo(),Rn(!0),Xa("new")};return}he("#bDone").onclick=Rn,he("#bAgain").onclick=Yr,d&&(he("#bUp").onclick=()=>{We.level=d,save(),Yr()})}function Qg(i){Mg=requestAnimationFrame(Qg);let e=(i-dg)/1e3,t=Math.min(.05,Math.max(0,e));if(dg=i,E1(e),He==="home"&&Lt.on&&X)D1(i);else if(He==="home"||He==="results")f1(i);else if(He==="live"||He==="finish")Yo==null?(Jo&&(Yo=i-(gd+Pn)*1e3),ft=gd):ft=(i-Yo)/1e3-Pn,He==="live"&&(ss&&!ss.a&&ft>=0&&(ss.a=!0,Me.sfxKick()),ss&&Ot&&!ss.b&&ft>=X.two.t2&&(ss.b=!0,Me.sfxKick()),ss&&X.ticks&&X.ticks.forEach((s,r)=>{r&&!ss.x[r]&&ft>=s&&(ss.x[r]=!0,(X.tickKind&&X.tickKind[r]==="post"?Me.sfxPost:Me.sfxKick)())}),ai[0]===1/0&&ft>=0&&Cn.length===0&&(ai[0]=i,qr()),Ot&&ai[1]===1/0&&ft>=X.two.t2&&Cn.length<=1&&(ai[1]=i,qr()),ft>=Wc?!fn&&X.shot?Kc(wd):(He="await",ft=Wc,wd()):Xr(ft)),He==="finish"&&J1(i,t);else if(He==="await"){let s=ta();na()?Ka(Me.arPos(X,ft),Nd(ft),s):Ar?Ns(Ar.cy,qo(),s):Xr(ft)}else He==="reveal"?j1(i):He==="replay"?eb(i):He==="wait"&&Xr(ft);let n=He==="live";if(M1(),A1(ft,n?ft+Pn:null),zt&&zt.update(ft,{shot:X&&X.shot,mode:He,cam:jt}),Mi&&X){let s=i/1e3;Mi.update(Me.ballAt(X,ft),Math.min(.1,s-(Mi.last||s))),Mi.last=s}g1(),C1(ft),Fn.tick(i/1e3,-jt.position.x),kn.render(jn,jt),Jo=!0}Oi.onclick=()=>{Cn.length>=(Ot?2:1)||(qa++,Cn.length===0&&(ai[0]=1/0),Cn.length<=1&&(ai[1]=1/0),Ar=null,pr=null,X._react=null,Fn.react(""),qr(),ja(-1),us("Watching again. Same play."))};function us(i,e=!1){ls.textContent=i,ls.classList.toggle("fold",e&&!!i),ls.classList.toggle("open",Xo)}ls.onclick=()=>{if(ls.classList.contains("fold")){Xo=!Xo,ls.classList.toggle("open",Xo);try{localStorage.setItem("gg3d.help",Xo?"open":"closed")}catch{}}};function An(i,e){let t=he("#note"),n=An.q||(An.q=[]),s=An.c;if(e&&s&&s.keep){i!==s.txt&&!n.includes(i)&&n.push(i);return}!e&&s&&s.keep&&s.txt&&n.unshift(s.txt),clearTimeout(An.h),t.textContent=i,t.classList.add("show"),An.c={txt:i,keep:!!e},An.h=setTimeout(()=>{t.classList.remove("show"),An.c=null,n.length&&(An.c={txt:null,keep:!0},An.h=setTimeout(()=>{An.c=null,An(n.shift(),!0)},260))},e?3e3:1500)}{let i=he("#line"),e=()=>{i.innerHTML=ic("line")+"<span>Line</span>",i.classList.toggle("on",lineOn())};i.onclick=()=>{setLine(!lineOn()),e(),An(lineOn()?"Offside line on":"Offside line off")},e()}{let i=he("#snd"),e=()=>{i.innerHTML=sndIc(),i.classList.toggle("on",soundOn())};i.onclick=()=>{setSound(!soundOn()),e(),soundOn()&&audioUnlock(),An(soundOn()?"Sound on":"Sound off")},e(),["pointerdown","keydown"].forEach(t=>document.addEventListener(t,()=>{soundOn()&&audioUnlock()},{passive:!0}))}{let i=he("#gfx");i.innerHTML=ic("gfx"),i.onclick=()=>mr(!mr.on)}he("#x").onclick=Rn;as&&(he("#x").textContent="\u2715 Back to app",ki.classList.remove("home"),ki.classList.add("play"));document.addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey||/INPUT|TEXTAREA|SELECT/.test(i.target.tagName))return;let e=i.key.toLowerCase();if((e===" "||e==="enter")&&i.target.closest&&i.target.closest("#home button, #home [role=button], #demo button"))return;let t=n=>{let s=he(n);return s&&!s.disabled&&!s.hidden&&s.offsetParent!==null?(s.click(),!0):!1};e==="f"?t("#bFlag"):e===" "?(t("#bOn")||t("#start")||t("#bAgain"))&&i.preventDefault():e==="r"?t("#bRe")||t("#again"):e==="n"||e==="enter"?t("#bNext")||t("#start"):e==="l"?he("#line").click():e==="escape"&&mr(!1)});new ResizeObserver(()=>requestAnimationFrame(Pd)).observe(Jn);window.addEventListener("orientationchange",()=>setTimeout(Pd,450));$o();Pd();Mg=requestAnimationFrame(Qg);{let i=Jt.get("vs");if(i==="new"||i==="join")Rn(!0),Xa(i,i==="join"?Hc():"");else if(Jt.get("watch")!=null&&!as)Rn(!0),kg((Jt.get("watch")||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4));else if(Jt.get("duel")!=null&&!as){Rn(!0);let e=Jt.get("duel").split(",").map(t=>t.trim()).filter(t=>t&&t!=="1");k1([e[0]||"",e[1]||""])}else as||Jt.get("auto")?Yr():Rn()}window.__dbg={gfx:Qt,get au(){return Fi},note:An,gfxLevel:qc,applyGfx:$o,gfxOpen:mr,renderer:kn,STAD:Fn,KITFX:Ds,get pro(){return bi&&bi.pro},get fps(){return ks},get P(){return X},get press(){return Mi},E:Me,confetti:$r,cam:jt,scene:jn,ST:We,G:le,get lineY(){return jo.visible?-jo.position.x:null},get players(){return zt},show:Lt,pr:_i,lens:ta,setMode:i=>He=i,get mode(){return He},get t(){return ft},start:Yr,answer:bd,feedback:()=>gr(),vs:ge,mt:ad,passAt:()=>performance.timeOrigin+Yo+Pn*1e3+ge.offset,seek:i=>{Yo=performance.now()-(i+Pn)*1e3},setT:i=>{He="freeze",ft=i},feedbackNow:()=>{li||(li=[{ok:!0,bod:!1,kind:"ok",rt:.5}].concat(Ot?[{ok:!0,bod:!1,kind:"ok",rt:.5}]:[])),gr()},finishAt:i=>{ft=i,Kc(wd)},outline:()=>zt&&zt.outlineCheck(ft),arPos:i=>Me.arPos(X,i),pkFree:na,camAt:i=>{He="freeze",ft=i,Xr(i)},audit:i=>($c(),X=i,He="freeze",Rd(),{W:on,H:en}),play:i=>{le.plays=[i],le.idx=0,zd()},closeup:(i,e=0,t=4,n=1.2,s=.9)=>{He="freeze";let r=i==="ball"?{group:tl,role:i}:zt.list.find(a=>a.role===i),o=r.group.position.clone();return i==="ball"&&(s=o.y,n=o.y+.22),jt.clearViewOffset(),jt.fov=35,jt.aspect=on/en,jt.updateProjectionMatrix(),jt.position.set(o.x+Math.sin(e)*t,n,o.z+Math.cos(e)*t),jt.lookAt(o.x,s,o.z),r}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
