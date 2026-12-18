var Wp=0,qu=1,Xp=2;var md=1,Rh=2,Ii=3,gi=0,ln=1,Mt=2,os=0,Ar=1,Fi=2,Ju=3,Ba=4,Yp=5,Bs=100,Kp=101,qp=102,Jp=103,jp=104,Zp=200,$p=201,em=202,tm=203,vl=204,xl=205,nm=206,im=207,sm=208,rm=209,om=210,am=211,cm=212,lm=213,hm=214,yl=0,_l=1,wl=2,_r=3,Ml=4,bl=5,El=6,Tl=7,gd=0,um=1,fm=2,as=0,dm=1,pm=2,mm=3,Ph=4,gm=5,Am=6,vm=7,ju="attached",xm="detached",Ad=300,wr=301,Mr=302,Ao=303,Sl=304,ac=306,bn=1e3,Di=1001,vo=1002,yn=1003,Ih=1004;var mr=1005;var vn=1006,fo=1007;var Kn=1008;var Ni=1009,vd=1010,xd=1011,xo=1012,Lh=1013,Fs=1014,kn=1015,To=1016,Dh=1017,Bh=1018,br=1020,yd=35902,_d=1021,wd=1022,xn=1023,Md=1024,bd=1025,vr=1026,Er=1027,Uh=1028,Fh=1029,Ed=1030,Nh=1031;var kh=1033,Ra=33776,Pa=33777,Ia=33778,La=33779,Cl=35840,Rl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Bl=37496,Ul=37808,Fl=37809,Nl=37810,kl=37811,Ol=37812,Hl=37813,zl=37814,Gl=37815,Ql=37816,Vl=37817,Wl=37818,Xl=37819,Yl=37820,Kl=37821,Da=36492,ql=36494,Jl=36495,Td=36283,jl=36284,Zl=36285,$l=36286;var Tr=2300,Sr=2301,Oc=2302,Zu=2400,$u=2401,ef=2402,ym=2500;var Sd=0,cc=1,So=2,_m=3200,wm=3201;var Cd=0,Mm=1,cn="",Vt="srgb",un="srgb-linear",lc="linear",Ct="srgb";var Js=7680;var tf=519,bm=512,Em=513,Tm=514,Rd=515,Sm=516,Cm=517,Rm=518,Pm=519,eh=35044;var nf="300 es",Bi=2e3,Ua=2001,cs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sf=1234567,po=Math.PI/180,Cr=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function pn(i,e,t){return Math.max(e,Math.min(t,i))}function Oh(i,e){return(i%e+e)%e}function Im(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Lm(i,e,t){return i!==e?(t-i)/(e-i):0}function mo(i,e,t){return(1-t)*i+t*e}function Dm(i,e,t,n){return mo(i,e,1-Math.exp(-t*n))}function Bm(i,e=1){return e-Math.abs(Oh(i,e*2)-e)}function Um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Nm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function km(i,e){return i+Math.random()*(e-i)}function Om(i){return i*(.5-Math.random())}function Hm(i){i!==void 0&&(sf=i);let e=sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zm(i){return i*po}function Gm(i){return i*Cr}function Qm(i){return(i&i-1)===0&&i!==0}function Vm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pd={DEG2RAD:po,RAD2DEG:Cr,generateUUID:ai,clamp:pn,euclideanModulo:Oh,mapLinear:Im,inverseLerp:Lm,lerp:mo,damp:Dm,pingpong:Bm,smoothstep:Um,smootherstep:Fm,randInt:Nm,randFloat:km,randFloatSpread:Om,seededRandom:Hm,degToRad:zm,radToDeg:Gm,isPowerOfTwo:Qm,ceilPowerOfTwo:Vm,floorPowerOfTwo:Wm,setQuaternionFromProperEuler:Xm,normalize:bt,denormalize:oi},He=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],A=s[0],m=s[3],p=s[6],x=s[1],_=s[4],v=s[7],C=s[2],b=s[5],T=s[8];return r[0]=o*A+a*x+c*C,r[3]=o*m+a*_+c*b,r[6]=o*p+a*v+c*T,r[1]=l*A+h*x+u*C,r[4]=l*m+h*_+u*b,r[7]=l*p+h*v+u*T,r[2]=f*A+d*x+g*C,r[5]=f*m+d*_+g*b,r[8]=f*p+d*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=u*A,e[1]=(s*l-h*n)*A,e[2]=(a*n-s*o)*A,e[3]=f*A,e[4]=(h*t-s*c)*A,e[5]=(s*r-a*t)*A,e[6]=d*A,e[7]=(n*c-l*t)*A,e[8]=(o*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new Ze;function Id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ym(){let i=yo("canvas");return i.style.display="block",i}var rf={};function ho(i){i in rf||(rf[i]=!0,console.warn(i))}function Km(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function qm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Jm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var pt={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ct&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ct&&(i.r=xr(i.r),i.g=xr(i.g),i.b=xr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===cn?lc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var of=[.64,.33,.3,.6,.15,.06],af=[.2126,.7152,.0722],cf=[.3127,.329],lf=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[un]:{primaries:of,whitePoint:cf,transfer:lc,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:af,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:of,whitePoint:cf,transfer:Ct,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:af,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}});var js,th=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{js===void 0&&(js=yo("canvas")),js.width=e.width,js.height=e.height;let n=js.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=js}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jm=0,Fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?th.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zm=0,hn=class i extends cs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,s=Di,r=vn,o=Kn,a=xn,c=Ni,l=i.DEFAULT_ANISOTROPY,h=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ai(),this.name="",this.source=new Fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bn:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bn:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Ad;hn.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],A=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-A)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+A)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,C=(p+1)/2,b=(h+f)/4,T=(u+A)/4,D=(g+m)/4;return _>v&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=T/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=T/r,s=D/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-A)*(u-A)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-A)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nh=class extends cs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Fa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Na=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],A=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=A;return}if(u!==A||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*A,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let C=Math.sqrt(_),b=Math.atan2(C,p*x);m=Math.sin(m*b)/C,a=Math.sin(a*b)/C}let v=a*x;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+A*v,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new I,uf=new Ke,qn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),ea.subVectors(this.max,$r),Zs.subVectors(e.a,$r),$s.subVectors(e.b,$r),er.subVectors(e.c,$r),Zi.subVectors($s,Zs),$i.subVectors(er,$s),Ss.subVectors(Zs,er);let t=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-Ss.z,Ss.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,Ss.z,0,-Ss.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-Ss.y,Ss.x,0];return!Qc(t,Zs,$s,er,ea)||(t=[1,0,0,0,1,0,0,0,1],!Qc(t,Zs,$s,er,ea))?!1:(ta.crossVectors(Zi,$i),t=[ta.x,ta.y,ta.z],Qc(t,Zs,$s,er,ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ei=[new I,new I,new I,new I,new I,new I,new I,new I],ii=new I,$o=new qn,Zs=new I,$s=new I,er=new I,Zi=new I,$i=new I,Ss=new I,$r=new I,ea=new I,ta=new I,Cs=new I;function Qc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=e.dot(Cs),l=t.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var $m=new qn,eo=new I,Vc=new I,On=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$m.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(Vc)),this.expandByPoint(eo.copy(e.center).sub(Vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new I,Wc=new I,na=new I,es=new I,Xc=new I,ia=new I,Yc=new I,Rr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wc.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),es.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(na),a=es.dot(this.direction),c=-es.dot(na),l=es.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let A=1/h;u*=A,f*=A,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wc).addScaledVector(na,f),d}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){Xc.subVectors(t,e),ia.subVectors(n,e),Yc.crossVectors(Xc,ia);let o=this.direction.dot(Yc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,e);let c=a*this.direction.dot(ia.crossVectors(es,ia));if(c<0)return null;let l=a*this.direction.dot(Xc.cross(es));if(l<0||c+l>o)return null;let h=-a*es.dot(Yc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,A,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,A,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,A,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=A,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),o=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,A=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-A*l,t[9]=-a*c,t[2]=A-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,A=l*u;t[0]=f+A*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=A+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,A=l*u;t[0]=f-A*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=A-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,A=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+A,t[1]=c*u,t[5]=A*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,A=a*l;t[0]=c*h,t[4]=A-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-A*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,A=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+A,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=A*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eg,e,tg)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ts.crossVectors(n,Fn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ts.crossVectors(n,Fn)),ts.normalize(),sa.crossVectors(Fn,ts),s[0]=ts.x,s[4]=sa.x,s[8]=Fn.x,s[1]=ts.y,s[5]=sa.y,s[9]=Fn.y,s[2]=ts.z,s[6]=sa.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],A=n[6],m=n[10],p=n[14],x=n[3],_=n[7],v=n[11],C=n[15],b=s[0],T=s[4],D=s[8],w=s[12],y=s[1],P=s[5],U=s[9],B=s[13],N=s[2],Y=s[6],k=s[10],J=s[14],X=s[3],K=s[7],ee=s[11],ae=s[15];return r[0]=o*b+a*y+c*N+l*X,r[4]=o*T+a*P+c*Y+l*K,r[8]=o*D+a*U+c*k+l*ee,r[12]=o*w+a*B+c*J+l*ae,r[1]=h*b+u*y+f*N+d*X,r[5]=h*T+u*P+f*Y+d*K,r[9]=h*D+u*U+f*k+d*ee,r[13]=h*w+u*B+f*J+d*ae,r[2]=g*b+A*y+m*N+p*X,r[6]=g*T+A*P+m*Y+p*K,r[10]=g*D+A*U+m*k+p*ee,r[14]=g*w+A*B+m*J+p*ae,r[3]=x*b+_*y+v*N+C*X,r[7]=x*T+_*P+v*Y+C*K,r[11]=x*D+_*U+v*k+C*ee,r[15]=x*w+_*B+v*J+C*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],A=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+A*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],A=e[13],m=e[14],p=e[15],x=u*m*l-A*f*l+A*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*A*l-g*u*l+g*a*d-o*A*d-h*a*p+o*u*p,C=g*u*c-h*A*c-g*a*f+o*A*f+h*a*m-o*u*m,b=t*x+n*_+s*v+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=x*T,e[1]=(A*f*r-u*m*r-A*s*d+n*m*d+u*s*p-n*f*p)*T,e[2]=(a*m*r-A*c*r+A*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,e[4]=_*T,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*T,e[8]=v*T,e[9]=(g*u*r-h*A*r-g*n*d+t*A*d+h*n*p-t*u*p)*T,e[10]=(o*A*r-g*a*r+g*n*l-t*A*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*T,e[12]=C*T,e[13]=(h*A*s-g*u*s+g*n*f-t*A*f-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*A*s-g*n*c+t*A*c+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,A=o*h,m=o*u,p=a*u,x=c*l,_=c*h,v=c*u,C=n.x,b=n.y,T=n.z;return s[0]=(1-(A+p))*C,s[1]=(d+v)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+p))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(g+_)*T,s[9]=(m-x)*T,s[10]=(1-(f+A))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),a=tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);let l=1/r,h=1/o,u=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Bi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===Bi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ua)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h,g,A;if(a===Bi)g=(o+r)*u,A=-2*u;else if(a===Ua)g=r*u,A=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=A,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new I,si=new Ye,eg=new I(0,0,0),tg=new I(1,1,1),ts=new I,sa=new I,Fn=new I,ff=new Ye,df=new Ke,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ng=0,pf=new I,nr=new Ke,Si=new Ye,ra=new I,to=new I,ig=new I,sg=new Ke,mf=new I(1,0,0),gf=new I(0,1,0),Af=new I(0,0,1),vf={type:"added"},rg={type:"removed"},ir={type:"childadded",child:null},Kc={type:"childremoved",child:null},Bt=class i extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Jn,n=new Ke,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ze}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(mf,e)}rotateY(e){return this.rotateOnAxis(gf,e)}rotateZ(e){return this.rotateOnAxis(Af,e)}translateOnAxis(e,t){return pf.copy(e).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mf,e)}translateY(e){return this.translateOnAxis(gf,e)}translateZ(e){return this.translateOnAxis(Af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(to,ra,this.up):Si.lookAt(ra,to,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Si),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),ir.child=e,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rg),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,sg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new I(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new I,Ci=new I,qc=new I,Ri=new I,sr=new I,rr=new I,xf=new I,Jc=new I,jc=new I,Zc=new I,$c=new gt,el=new gt,tl=new gt,ss=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Ci.subVectors(n,t),qc.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(Ci),c=ri.dot(qc),l=Ci.dot(Ci),h=Ci.dot(qc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return $c.setScalar(0),el.setScalar(0),tl.setScalar(0),$c.fromBufferAttribute(e,t),el.fromBufferAttribute(e,n),tl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(el,r.y),o.addScaledVector(tl,r.z),o}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Ci.subVectors(e,t),ri.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ri.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,n),rr.subVectors(r,n),Jc.subVectors(e,n);let c=sr.dot(Jc),l=rr.dot(Jc);if(c<=0&&l<=0)return t.copy(n);jc.subVectors(e,s);let h=sr.dot(jc),u=rr.dot(jc);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(sr,o);Zc.subVectors(e,r);let d=sr.dot(Zc),g=rr.dot(Zc);if(g>=0&&d<=g)return t.copy(r);let A=d*l-c*g;if(A<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(rr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return xf.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(xf,a);let p=1/(m+A+f);return o=A*p,a=f*p,t.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},oa={h:0,s:0,l:0};function nl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var he=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Oh(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nl(o,r,e+1/3),this.g=nl(o,r,e),this.b=nl(o,r,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return pt.fromWorkingColorSpace(An.copy(this),e),Math.round(pn(An.r*255,0,255))*65536+Math.round(pn(An.g*255,0,255))*256+Math.round(pn(An.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Vt){pt.fromWorkingColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(oa);let n=mo(ns.h,oa.h,t),s=mo(ns.s,oa.s,t),r=mo(ns.l,oa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new he;he.NAMES=Ld;var og=0,In=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ai(),this.name="",this.blending=Ar,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=xl,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vl&&(n.blendSrc=this.blendSrc),this.blendDst!==xl&&(n.blendDst=this.blendDst),this.blendEquation!==Bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ot=class extends In{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new I,aa=new He,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)aa.fromBufferAttribute(this,t),aa.applyMatrix3(e),this.setXY(t,aa.x,aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eh&&(e.usage=this.usage),e}};var Oa=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ha=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ag=0,Yn=new Ye,il=new Bt,or=new I,Nn=new qn,no=new qn,an=new I,Rt=class i extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Id(e)?Ha:Oa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return il.lookAt(e),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Nn.min,no.min),Nn.expandByPoint(an),an.addVectors(Nn.max,no.max),Nn.expandByPoint(an)):(Nn.expandByPoint(no.min),Nn.expandByPoint(no.max))}Nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)an.fromBufferAttribute(a,l),c&&(or.fromBufferAttribute(e,l),an.add(or)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new I,c[D]=new I;let l=new I,h=new I,u=new I,f=new He,d=new He,g=new He,A=new I,m=new I;function p(D,w,y){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(A.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[D].add(A),a[w].add(A),a[y].add(A),c[D].add(m),c[w].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let D=0,w=x.length;D<w;++D){let y=x[D],P=y.start,U=y.count;for(let B=P,N=P+U;B<N;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new I,v=new I,C=new I,b=new I;function T(D){C.fromBufferAttribute(s,D),b.copy(C);let w=a[D];_.copy(w),_.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(b,w);let P=v.dot(c[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,P)}for(let D=0,w=x.length;D<w;++D){let y=x[D],P=y.start,U=y.count;for(let B=P,N=P+U;B<N;B+=3)T(e.getX(B+0)),T(e.getX(B+1)),T(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),A=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let A=0,m=c.length;A<m;A++){a.isInterleavedBufferAttribute?d=c[A]*a.data.stride+a.offset:d=c[A]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Dt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new Ye,Rs=new Rr,ca=new On,_f=new I,la=new I,ha=new I,ua=new I,sl=new I,fa=new I,wf=new I,da=new I,Ie=class extends Bt{constructor(e=new Rt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(sl.fromBufferAttribute(u,e),o?fa.addScaledVector(sl,h):fa.addScaledVector(sl.sub(t),h))}t.add(fa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(ca.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(ca,_f)===null||Rs.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(yf.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(yf),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,C=_;v<C;v+=3){let b=a.getX(v),T=a.getX(v+1),D=a.getX(v+2);s=pa(this,p,e,n,l,h,u,b,T,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let m=g,p=A;m<p;m+=3){let x=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=pa(this,o,e,n,l,h,u,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,C=_;v<C;v+=3){let b=v,T=v+1,D=v+2;s=pa(this,p,e,n,l,h,u,b,T,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(c.count,d.start+d.count);for(let m=g,p=A;m<p;m+=3){let x=m,_=m+1,v=m+2;s=pa(this,o,e,n,l,h,u,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function cg(i,e,t,n,s,r,o,a){let c;if(e.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===gi,a),c===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(da);return l<t.near||l>t.far?null:{distance:l,point:da.clone(),object:i}}function pa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,la),i.getVertexPosition(c,ha),i.getVertexPosition(l,ua);let h=cg(i,e,t,n,la,ha,ua,wf);if(h){let u=new I;ss.getBarycoord(wf,la,ha,ua,u),s&&(h.uv=ss.getInterpolatedAttribute(s,a,c,l,u,new He)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,c,l,u,new He)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new I,materialIndex:0};ss.getNormal(la,ha,ua,f.normal),h.face=f,h.barycoord=u}return h}var Hn=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function g(A,m,p,x,_,v,C,b,T,D,w){let y=v/T,P=C/D,U=v/2,B=C/2,N=b/2,Y=T+1,k=D+1,J=0,X=0,K=new I;for(let ee=0;ee<k;ee++){let ae=ee*P-B;for(let _e=0;_e<Y;_e++){let Oe=_e*y-U;K[A]=Oe*x,K[m]=ae*_,K[p]=N,l.push(K.x,K.y,K.z),K[A]=0,K[m]=0,K[p]=b>0?1:-1,h.push(K.x,K.y,K.z),u.push(_e/T),u.push(1-ee/D),J+=1}}for(let ee=0;ee<D;ee++)for(let ae=0;ae<T;ae++){let _e=f+ae+Y*ee,Oe=f+ae+Y*(ee+1),F=f+(ae+1)+Y*(ee+1),z=f+(ae+1)+Y*ee;c.push(_e,Oe,z),c.push(Oe,F,z),X+=6}a.addGroup(d,X,w),d+=X,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Pr(i[t]);for(let s in n)e[s]=n[s]}return e}function lg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var hg={clone:Pr,merge:Mn},ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends In{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},za=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new I,Mf=new He,bf=new He,en=class extends za{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,bf),t.subVectors(bf,Mf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ar=-90,cr=1,sh=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(ar,cr,e,t);s.layers=this.layers,this.add(s);let r=new en(ar,cr,e,t);r.layers=this.layers,this.add(r);let o=new en(ar,cr,e,t);o.layers=this.layers,this.add(o);let a=new en(ar,cr,e,t);a.layers=this.layers,this.add(a);let c=new en(ar,cr,e,t);c.layers=this.layers,this.add(c);let l=new en(ar,cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ga=class extends hn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:wr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rh=class extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ga(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:os});r.uniforms.tEquirect.value=t;let o=new Ie(s,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=vn),new sh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},rl=new I,dg=new I,pg=new Ze,Li=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rl.subVectors(n,t).cross(dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pg.getNormalMatrix(e),s=this.coplanarPoint(rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new On,ma=new I,_o=class{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],A=s[10],m=s[11],p=s[12],x=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,m-d,v-p).normalize(),n[1].setComponents(c+r,f+l,m+d,v+p).normalize(),n[2].setComponents(c+o,f+h,m+g,v+x).normalize(),n[3].setComponents(c-o,f-h,m-g,v-x).normalize(),n[4].setComponents(c-a,f-u,m-A,v-_).normalize(),t===Bi)n[5].setComponents(c+a,f+u,m+A,v+_).normalize();else if(t===Ua)n[5].setComponents(a,u,A,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],A=u[d];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++f,u[f]=A)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let A=u[d];i.bufferSubData(l,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Jt=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],A=[],m=[];for(let p=0;p<h;p++){let x=p*f-o;for(let _=0;_<l;_++){let v=_*u-r;g.push(v,-x,0),A.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let _=x+l*p,v=x+l*(p+1),C=x+1+l*(p+1),b=x+1+l*p;d.push(_,v,b),d.push(v,C,b)}this.setIndex(d),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(A,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Pg=`#ifdef USE_BUMPMAP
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iA=`#ifdef USE_GRADIENTMAP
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
}`,sA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aA=`uniform bool receiveShadow;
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
#endif`,cA=`#ifdef USE_ENVMAP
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
#endif`,lA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dA=`PhysicalMaterial material;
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
#endif`,pA=`struct PhysicalMaterial {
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
}`,mA=`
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
#endif`,gA=`#if defined( RE_IndirectDiffuse )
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
#endif`,AA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vA=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xA=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yA=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_A=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,EA=`#if defined( USE_POINTS_UV )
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
#endif`,TA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,PA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IA=`#ifdef USE_MORPHTARGETS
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
#endif`,LA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,UA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kA=`#ifdef USE_NORMALMAP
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
#endif`,OA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,GA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,WA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$A=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,O0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,G0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:gg,alphahash_pars_fragment:Ag,alphamap_fragment:vg,alphamap_pars_fragment:xg,alphatest_fragment:yg,alphatest_pars_fragment:_g,aomap_fragment:wg,aomap_pars_fragment:Mg,batching_pars_vertex:bg,batching_vertex:Eg,begin_vertex:Tg,beginnormal_vertex:Sg,bsdfs:Cg,iridescence_fragment:Rg,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Bg,color_fragment:Ug,color_pars_fragment:Fg,color_pars_vertex:Ng,color_vertex:kg,common:Og,cube_uv_reflection_fragment:Hg,defaultnormal_vertex:zg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Qg,emissivemap_fragment:Vg,emissivemap_pars_fragment:Wg,colorspace_fragment:Xg,colorspace_pars_fragment:Yg,envmap_fragment:Kg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Jg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:cA,envmap_vertex:Zg,fog_vertex:$g,fog_pars_vertex:eA,fog_fragment:tA,fog_pars_fragment:nA,gradientmap_pars_fragment:iA,lightmap_pars_fragment:sA,lights_lambert_fragment:rA,lights_lambert_pars_fragment:oA,lights_pars_begin:aA,lights_toon_fragment:lA,lights_toon_pars_fragment:hA,lights_phong_fragment:uA,lights_phong_pars_fragment:fA,lights_physical_fragment:dA,lights_physical_pars_fragment:pA,lights_fragment_begin:mA,lights_fragment_maps:gA,lights_fragment_end:AA,logdepthbuf_fragment:vA,logdepthbuf_pars_fragment:xA,logdepthbuf_pars_vertex:yA,logdepthbuf_vertex:_A,map_fragment:wA,map_pars_fragment:MA,map_particle_fragment:bA,map_particle_pars_fragment:EA,metalnessmap_fragment:TA,metalnessmap_pars_fragment:SA,morphinstance_vertex:CA,morphcolor_vertex:RA,morphnormal_vertex:PA,morphtarget_pars_vertex:IA,morphtarget_vertex:LA,normal_fragment_begin:DA,normal_fragment_maps:BA,normal_pars_fragment:UA,normal_pars_vertex:FA,normal_vertex:NA,normalmap_pars_fragment:kA,clearcoat_normal_fragment_begin:OA,clearcoat_normal_fragment_maps:HA,clearcoat_pars_fragment:zA,iridescence_pars_fragment:GA,opaque_fragment:QA,packing:VA,premultiplied_alpha_fragment:WA,project_vertex:XA,dithering_fragment:YA,dithering_pars_fragment:KA,roughnessmap_fragment:qA,roughnessmap_pars_fragment:JA,shadowmap_pars_fragment:jA,shadowmap_pars_vertex:ZA,shadowmap_vertex:$A,shadowmask_pars_fragment:e0,skinbase_vertex:t0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:o0,tonemapping_fragment:a0,tonemapping_pars_fragment:c0,transmission_fragment:l0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:f0,uv_vertex:d0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:A0,backgroundCube_frag:v0,cube_vert:x0,cube_frag:y0,depth_vert:_0,depth_frag:w0,distanceRGBA_vert:M0,distanceRGBA_frag:b0,equirect_vert:E0,equirect_frag:T0,linedashed_vert:S0,linedashed_frag:C0,meshbasic_vert:R0,meshbasic_frag:P0,meshlambert_vert:I0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:B0,meshnormal_vert:U0,meshnormal_frag:F0,meshphong_vert:N0,meshphong_frag:k0,meshphysical_vert:O0,meshphysical_frag:H0,meshtoon_vert:z0,meshtoon_frag:G0,points_vert:Q0,points_frag:V0,shadow_vert:W0,shadow_frag:X0,sprite_vert:Y0,sprite_frag:K0},xe={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},mi={basic:{uniforms:Mn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Mn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new he(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Mn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Mn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Mn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new he(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Mn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Mn([xe.points,xe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Mn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Mn([xe.common,xe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Mn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Mn([xe.sprite,xe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Mn([xe.common,xe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Mn([xe.lights,xe.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};mi.physical={uniforms:Mn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var ga={r:0,b:0,g:0},Is=new Jn,q0=new Ye;function J0(i,e,t,n,s,r,o){let a=new he(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function A(x){let _=!1,v=g(x);v===null?p(a,c):v&&v.isColor&&(p(v,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===ac)?(h===void 0&&(h=new Ie(new Hn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Pr(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Is.copy(_.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(Is)),h.material.toneMapped=pt.getTransfer(v.colorSpace)!==Ct,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ie(new Jt(2,2),new Ln({name:"BackgroundMaterial",uniforms:Pr(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=pt.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(ga,Dd(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:A,addToRenderList:m}}function j0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,P,U,B,N){let Y=!1,k=u(B,U,P);r!==k&&(r=k,l(r.object)),Y=d(y,B,U,N),Y&&g(y,B,U,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(y,P,U,B),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,U){let B=U.wireframe===!0,N=n[y.id];N===void 0&&(N={},n[y.id]=N);let Y=N[P.id];Y===void 0&&(Y={},N[P.id]=Y);let k=Y[B];return k===void 0&&(k=f(c()),Y[B]=k),k}function f(y){let P=[],U=[],B=[];for(let N=0;N<t;N++)P[N]=0,U[N]=0,B[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,P,U,B){let N=r.attributes,Y=P.attributes,k=0,J=U.getAttributes();for(let X in J)if(J[X].location>=0){let ee=N[X],ae=Y[X];if(ae===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),ee===void 0||ee.attribute!==ae||ae&&ee.data!==ae.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(y,P,U,B){let N={},Y=P.attributes,k=0,J=U.getAttributes();for(let X in J)if(J[X].location>=0){let ee=Y[X];ee===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor));let ae={};ae.attribute=ee,ee&&ee.data&&(ae.data=ee.data),N[X]=ae,k++}r.attributes=N,r.attributesNum=k,r.index=B}function A(){let y=r.newAttributes;for(let P=0,U=y.length;P<U;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){let U=r.newAttributes,B=r.enabledAttributes,N=r.attributeDivisors;U[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),N[y]!==P&&(i.vertexAttribDivisor(y,P),N[y]=P)}function x(){let y=r.newAttributes,P=r.enabledAttributes;for(let U=0,B=P.length;U<B;U++)P[U]!==y[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function _(y,P,U,B,N,Y,k){k===!0?i.vertexAttribIPointer(y,P,U,N,Y):i.vertexAttribPointer(y,P,U,B,N,Y)}function v(y,P,U,B){A();let N=B.attributes,Y=U.getAttributes(),k=P.defaultAttributeValues;for(let J in Y){let X=Y[J];if(X.location>=0){let K=N[J];if(K===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){let ee=K.normalized,ae=K.itemSize,_e=e.get(K);if(_e===void 0)continue;let Oe=_e.buffer,F=_e.type,z=_e.bytesPerElement,ce=F===i.INT||F===i.UNSIGNED_INT||K.gpuType===Lh;if(K.isInterleavedBufferAttribute){let ne=K.data,ge=ne.stride,we=K.offset;if(ne.isInstancedInterleavedBuffer){for(let Be=0;Be<X.locationSize;Be++)p(X.location+Be,ne.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Be=0;Be<X.locationSize;Be++)m(X.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let Be=0;Be<X.locationSize;Be++)_(X.location+Be,ae/X.locationSize,F,ee,ge*z,(we+ae/X.locationSize*Be)*z,ce)}else{if(K.isInstancedBufferAttribute){for(let ne=0;ne<X.locationSize;ne++)p(X.location+ne,K.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ne=0;ne<X.locationSize;ne++)m(X.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let ne=0;ne<X.locationSize;ne++)_(X.location+ne,ae/X.locationSize,F,ee,ae*z,ae/X.locationSize*ne*z,ce)}}else if(k!==void 0){let ee=k[J];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(X.location,ee);break;case 3:i.vertexAttrib3fv(X.location,ee);break;case 4:i.vertexAttrib4fv(X.location,ee);break;default:i.vertexAttrib1fv(X.location,ee)}}}}x()}function C(){D();for(let y in n){let P=n[y];for(let U in P){let B=P[U];for(let N in B)h(B[N].object),delete B[N];delete P[U]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let U in P){let B=P[U];for(let N in B)h(B[N].object),delete B[N];delete P[U]}delete n[y.id]}function T(y){for(let P in n){let U=n[P];if(U[y.id]===void 0)continue;let B=U[y.id];for(let N in B)h(B[N].object),delete B[N];delete U[y.id]}}function D(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:A,enableAttribute:m,disableUnusedAttributes:x}}function Z0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let A=0;A<u;A++)g+=h[A]*f[A];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==xn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let D=T===To&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ni&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==kn&&!D)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:b}}function ev(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Li,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,A=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,_=x*4,v=p.clippingState||null;c.value=v,v=h(g,f,_,d);for(let C=0;C!==_;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let A=u!==null?u.length:0,m=null;if(A!==0){if(m=c.value,g!==!0||m===null){let p=d+A*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==A;++_,v+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}function tv(i){let e=new WeakMap;function t(o,a){return a===Ao?o.mapping=wr:a===Sl&&(o.mapping=Mr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ao||a===Sl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new rh(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ir=class extends za{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gr=4,Ef=[.125,.215,.35,.446,.526,.582],Us=20,ol=new Ir,Tf=new he,al=null,cl=0,ll=0,hl=!1,Ds=(1+Math.sqrt(5))/2,lr=1/Ds,Sf=[new I(-Ds,lr,0),new I(Ds,lr,0),new I(-lr,0,Ds),new I(lr,0,Ds),new I(0,Ds,-lr),new I(0,Ds,lr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Lr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){al=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(al,cl,ll),this._renderer.xr.enabled=hl,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),al=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:To,format:xn,colorSpace:un,depthBuffer:!1},s=Cf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nv(r)),this._blurMaterial=iv(r,e,t)}return s}_compileMaterial(e){let t=new Ie(this._lodPlanes[0],e);this._renderer.compile(t,ol)}_sceneToCubeUV(e,t,n,s){let a=new en(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Tf),h.toneMapping=as,h.autoClear=!1;let d=new Ot({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Ie(new Hn,d),A=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,A=!0):(d.color.copy(Tf),A=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Aa(s,x*_,p>2?_:0,_,_),h.setRenderTarget(s),A&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===wr||e.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Aa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ol)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sf[(s-r-1)%Sf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Us-1),A=r/g,m=isFinite(r)?1+Math.floor(h*A):Us;m>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Us}`);let p=[],x=0;for(let T=0;T<Us;++T){let D=T/A,w=Math.exp(-D*D/2);p.push(w),T===0?x+=w:T<m&&(x+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],C=3*v*(s>_-gr?s-_+gr:0),b=4*(this._cubeSize-v);Aa(t,C,b,3*v,2*v),c.setRenderTarget(t),c.render(u,ol)}};function nv(i){let e=[],t=[],n=[],s=i,r=i-gr+1+Ef.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-gr?c=Ef[o-i+gr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,A=3,m=2,p=1,x=new Float32Array(A*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){let T=b%3*2/3-1,D=b>2?0:-1,w=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];x.set(w,A*g*b),_.set(f,m*g*b);let y=[b,b,b,b,b,b];v.set(y,p*g*b)}let C=new Rt;C.setAttribute("position",new Dt(x,A)),C.setAttribute("uv",new Dt(_,m)),C.setAttribute("faceIndex",new Dt(v,p)),e.push(C),s>gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cf(i,e,t){let n=new ki(i,e,t);return n.texture.mapping=ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function iv(i,e,t){let n=new Float32Array(Us),s=new I(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Rf(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Pf(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function sv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ao||c===Sl,h=c===wr||c===Mr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Lr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Lr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function rv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let A=f.morphAttributes[g];for(let m=0,p=A.length;m<p;m++)e.remove(A[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let A=d[g];for(let m=0,p=A.length;m<p;m++)e.update(A[m],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,A=0;if(d!==null){let x=d.array;A=d.version;for(let _=0,v=x.length;_<v;_+=3){let C=x[_+0],b=x[_+1],T=x[_+2];f.push(C,b,b,T,T,C)}}else if(g!==void 0){let x=g.array;A=g.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let C=_+0,b=_+1,T=_+2;f.push(C,b,b,T,T,C)}}else return;let m=new(Id(f)?Ha:Oa)(f,1);m.version=A;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function av(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,A){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],A[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,A,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*A[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lv(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),A===!0&&(_=3);let v=a.attributes.position.count*_,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*C*4*u),T=new Na(b,v,C,u);T.type=kn,T.needsUpdate=!0;let D=_*4;for(let y=0;y<u;y++){let P=m[y],U=p[y],B=x[y],N=v*C*4*y;for(let Y=0;Y<P.count;Y++){let k=Y*D;d===!0&&(s.fromBufferAttribute(P,Y),b[N+k+0]=s.x,b[N+k+1]=s.y,b[N+k+2]=s.z,b[N+k+3]=0),g===!0&&(s.fromBufferAttribute(U,Y),b[N+k+4]=s.x,b[N+k+5]=s.y,b[N+k+6]=s.z,b[N+k+7]=0),A===!0&&(s.fromBufferAttribute(B,Y),b[N+k+8]=s.x,b[N+k+9]=s.y,b[N+k+10]=s.z,b[N+k+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new He(v,C)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let A=0;A<l.length;A++)d+=l[A];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Qa=class extends hn{constructor(e,t,n,s,r,o,a,c,l,h=vr){if(h!==vr&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vr&&(n=Fs),n===void 0&&h===Er&&(n=br),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:yn,this.minFilter=c!==void 0?c:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ud=new hn,If=new Qa(1,1),Fd=new Na,Nd=new ih,kd=new Ga,Lf=[],Df=[],Bf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hc(i,e){let t=Df[e];t===void 0&&(t=new Int32Array(e),Df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),nn(t,n)}}function gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),nn(t,n)}}function Av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),nn(t,n)}}function vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(If.compareFunction=Rd,r=If):r=Ud,t.setTexture2D(e||r,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nd,s)}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kd,s)}function Rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fd,s)}function Pv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return Av;case 5124:case 35670:return vv;case 35667:case 35671:return xv;case 35668:case 35672:return yv;case 35669:case 35673:return _v;case 5125:return wv;case 36294:return Mv;case 36295:return bv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Rv}}function Iv(i,e){i.uniform1fv(this.addr,e)}function Lv(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function Dv(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Bv(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function Uv(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fv(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nv(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kv(i,e){i.uniform1iv(this.addr,e)}function Ov(i,e){i.uniform2iv(this.addr,e)}function Hv(i,e){i.uniform3iv(this.addr,e)}function zv(i,e){i.uniform4iv(this.addr,e)}function Gv(i,e){i.uniform1uiv(this.addr,e)}function Qv(i,e){i.uniform2uiv(this.addr,e)}function Vv(i,e){i.uniform3uiv(this.addr,e)}function Wv(i,e){i.uniform4uiv(this.addr,e)}function Xv(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ud,r[o])}function Yv(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Nd,r[o])}function Kv(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||kd,r[o])}function qv(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fd,r[o])}function Jv(i){switch(i){case 5126:return Iv;case 35664:return Lv;case 35665:return Dv;case 35666:return Bv;case 35674:return Uv;case 35675:return Fv;case 35676:return Nv;case 5124:case 35670:return kv;case 35667:case 35671:return Ov;case 35668:case 35672:return Hv;case 35669:case 35673:return zv;case 5125:return Gv;case 36294:return Qv;case 36295:return Vv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return qv}}var oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pv(t.type)}},ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jv(t.type)}},ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ul=/(\w+)(\])?(\[|\.)?/g;function Nf(i,e){i.seq.push(e),i.map[e.id]=e}function jv(i,e,t){let n=i.name,s=n.length;for(ul.lastIndex=0;;){let r=ul.exec(n),o=ul.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nf(t,l===void 0?new oh(a,i,e):new ah(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ch(a),Nf(t,u)),t=u}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);jv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zv=37297,$v=0;function ex(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Of=new Ze;function tx(i){pt._getMatrix(Of,pt.workingColorSpace,i);let e=`mat3( ${Of.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case lc:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ex(i.getShaderSource(e),o)}else return s}function nx(i,e){let t=tx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ix(i,e){let t;switch(e){case dm:t="Linear";break;case pm:t="Reinhard";break;case mm:t="Cineon";break;case Ph:t="ACESFilmic";break;case Am:t="AgX";break;case vm:t="Neutral";break;case gm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var va=new I;function sx(){pt.getLuminanceCoefficients(va);let i=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function ox(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ax(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function uo(i){return i!==""}function zf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(i){return i.replace(cx,hx)}var lx=new Map;function hx(i,e){let t=et[e];if(t===void 0){let n=lx.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return lh(t)}var ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(i){return i.replace(ux,fx)}function fx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function dx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===md?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function px(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Mr:e="ENVMAP_TYPE_CUBE";break;case ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mr:e="ENVMAP_MODE_REFRACTION";break}return e}function gx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gd:e="ENVMAP_BLENDING_MULTIPLY";break;case um:e="ENVMAP_BLENDING_MIX";break;case fm:e="ENVMAP_BLENDING_ADD";break}return e}function Ax(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=dx(t),l=px(t),h=mx(t),u=gx(t),f=Ax(t),d=rx(t),g=ox(r),A=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(m=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==as?"#define TONE_MAPPING":"",t.toneMapping!==as?et.tonemapping_pars_fragment:"",t.toneMapping!==as?ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,nx("linearToOutputTexel",t.outputColorSpace),sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),o=lh(o),o=zf(o,t),o=Gf(o,t),a=lh(a),a=zf(a,t),a=Gf(a,t),o=Qf(o),a=Qf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+o,v=x+p+a,C=kf(s,s.VERTEX_SHADER,_),b=kf(s,s.FRAGMENT_SHADER,v);s.attachShader(A,C),s.attachShader(A,b),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function T(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(A).trim(),B=s.getShaderInfoLog(C).trim(),N=s.getShaderInfoLog(b).trim(),Y=!0,k=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,C,b);else{let J=Hf(s,C,"vertex"),X=Hf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+J+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||N==="")&&(k=!1);k&&(P.diagnostics={runnable:Y,programLog:U,vertexShader:{log:B,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(C),s.deleteShader(b),D=new yr(s,A),w=ax(s,A)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(A,Zv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$v++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=C,this.fragmentShader=b,this}var xx=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}};function yx(i,e,t,n,s,r,o){let a=new ka,c=new hh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,y,P,U,B){let N=U.fog,Y=B.geometry,k=w.isMeshStandardMaterial?U.environment:null,J=(w.isMeshStandardMaterial?t:e).get(w.envMap||k),X=J&&J.mapping===ac?J.image.height:null,K=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ee=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ae=ee!==void 0?ee.length:0,_e=0;Y.morphAttributes.position!==void 0&&(_e=1),Y.morphAttributes.normal!==void 0&&(_e=2),Y.morphAttributes.color!==void 0&&(_e=3);let Oe,F,z,ce;if(K){let yt=mi[K];Oe=yt.vertexShader,F=yt.fragmentShader}else Oe=w.vertexShader,F=w.fragmentShader,c.update(w),z=c.getVertexShaderID(w),ce=c.getFragmentShaderID(w);let ne=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),we=B.isInstancedMesh===!0,Be=B.isBatchedMesh===!0,it=!!w.map,tt=!!w.matcap,Ut=!!J,Q=!!w.aoMap,dn=!!w.lightMap,st=!!w.bumpMap,at=!!w.normalMap,ze=!!w.displacementMap,Tt=!!w.emissiveMap,Fe=!!w.metalnessMap,L=!!w.roughnessMap,M=w.anisotropy>0,q=w.clearcoat>0,re=w.dispersion>0,oe=w.iridescence>0,ie=w.sheen>0,Le=w.transmission>0,me=M&&!!w.anisotropyMap,Te=q&&!!w.clearcoatMap,lt=q&&!!w.clearcoatNormalMap,ue=q&&!!w.clearcoatRoughnessMap,Se=oe&&!!w.iridescenceMap,Ve=oe&&!!w.iridescenceThicknessMap,Xe=ie&&!!w.sheenColorMap,Ee=ie&&!!w.sheenRoughnessMap,rt=!!w.specularMap,qe=!!w.specularColorMap,wt=!!w.specularIntensityMap,H=Le&&!!w.transmissionMap,Ae=Le&&!!w.thicknessMap,te=!!w.gradientMap,se=!!w.alphaMap,ve=w.alphaTest>0,ye=!!w.alphaHash,Je=!!w.extensions,kt=as;w.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(kt=i.toneMapping);let Kt={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:Oe,fragmentShader:F,defines:w.defines,customVertexShaderID:z,customFragmentShaderID:ce,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Be,batchingColor:Be&&B._colorsTexture!==null,instancing:we,instancingColor:we&&B.instanceColor!==null,instancingMorph:we&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:un,alphaToCoverage:!!w.alphaToCoverage,map:it,matcap:tt,envMap:Ut,envMapMode:Ut&&J.mapping,envMapCubeUVHeight:X,aoMap:Q,lightMap:dn,bumpMap:st,normalMap:at,displacementMap:f&&ze,emissiveMap:Tt,normalMapObjectSpace:at&&w.normalMapType===Mm,normalMapTangentSpace:at&&w.normalMapType===Cd,metalnessMap:Fe,roughnessMap:L,anisotropy:M,anisotropyMap:me,clearcoat:q,clearcoatMap:Te,clearcoatNormalMap:lt,clearcoatRoughnessMap:ue,dispersion:re,iridescence:oe,iridescenceMap:Se,iridescenceThicknessMap:Ve,sheen:ie,sheenColorMap:Xe,sheenRoughnessMap:Ee,specularMap:rt,specularColorMap:qe,specularIntensityMap:wt,transmission:Le,transmissionMap:H,thicknessMap:Ae,gradientMap:te,opaque:w.transparent===!1&&w.blending===Ar&&w.alphaToCoverage===!1,alphaMap:se,alphaTest:ve,alphaHash:ye,combine:w.combine,mapUv:it&&A(w.map.channel),aoMapUv:Q&&A(w.aoMap.channel),lightMapUv:dn&&A(w.lightMap.channel),bumpMapUv:st&&A(w.bumpMap.channel),normalMapUv:at&&A(w.normalMap.channel),displacementMapUv:ze&&A(w.displacementMap.channel),emissiveMapUv:Tt&&A(w.emissiveMap.channel),metalnessMapUv:Fe&&A(w.metalnessMap.channel),roughnessMapUv:L&&A(w.roughnessMap.channel),anisotropyMapUv:me&&A(w.anisotropyMap.channel),clearcoatMapUv:Te&&A(w.clearcoatMap.channel),clearcoatNormalMapUv:lt&&A(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&A(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&A(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&A(w.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&A(w.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&A(w.sheenRoughnessMap.channel),specularMapUv:rt&&A(w.specularMap.channel),specularColorMapUv:qe&&A(w.specularColorMap.channel),specularIntensityMapUv:wt&&A(w.specularIntensityMap.channel),transmissionMapUv:H&&A(w.transmissionMap.channel),thicknessMapUv:Ae&&A(w.thicknessMap.channel),alphaMapUv:se&&A(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(at||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(it||se),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:_e,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:it&&w.map.isVideoTexture===!0&&pt.getTransfer(w.map.colorSpace)===Ct,decodeVideoTextureEmissive:Tt&&w.emissiveMap.isVideoTexture===!0&&pt.getTransfer(w.emissiveMap.colorSpace)===Ct,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Mt,flipSided:w.side===ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Je&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&w.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(x(y,w),_(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function x(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function _(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let y=g[w.type],P;if(y){let U=mi[y];P=hg.clone(U.uniforms)}else P=w.uniforms;return P}function C(w,y){let P;for(let U=0,B=h.length;U<B;U++){let N=h[U];if(N.cacheKey===y){P=N,++P.usedTimes;break}}return P===void 0&&(P=new vx(i,y,w,r),h.push(P)),P}function b(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function T(w){c.remove(w)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:D}}function _x(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,A,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:A,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=A,p.group=m),e++,p}function a(u,f,d,g,A,m){let p=o(u,f,d,g,A,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,A,m){let p=o(u,f,d,g,A,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||wx),n.length>1&&n.sort(f||Wf),s.length>1&&s.sort(f||Wf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Mx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Xf,i.set(n,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new he};break;case"SpotLight":t={position:new I,direction:new I,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Tx=0;function Sx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cx(i){let e=new bx,t=Ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Ye,o=new Ye;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,A=0,m=0,p=0,x=0,_=0,v=0,C=0,b=0,T=0;l.sort(Sx);for(let w=0,y=l.length;w<y;w++){let P=l[w],U=P.color,B=P.intensity,N=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],B);T++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=P.shadow.matrix,x++}n.directional[d]=k,d++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(U).multiplyScalar(B),k.distance=N,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[A]=k;let J=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,J.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[A]=J.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[A]=X,n.spotShadowMap[A]=Y,v++}A++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(U).multiplyScalar(B),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=k,m++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let J=P.shadow,X=t.get(P);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(B),k.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==A||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==x||D.numPointShadows!==_||D.numSpotShadows!==v||D.numSpotMaps!==C||D.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=A,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,D.directionalLength=d,D.pointLength=g,D.spotLength=A,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=x,D.numPointShadows=_,D.numSpotShadows=v,D.numSpotMaps=C,D.numLightProbes=T,n.version=Tx++)}function c(l,h){let u=0,f=0,d=0,g=0,A=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[A];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),A++}}}return{setup:a,setupView:c,state:n}}function Yf(i){let e=new Cx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Rx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yf(i),e.set(s,[a])):r>=o.length?(a=new Yf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fh=class extends In{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dh=class extends In{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Lx(i,e,t){let n=new _o,s=new He,r=new He,o=new gt,a=new fh({depthPacking:wm}),c=new dh,l={},h=t.maxTextureSize,u={[gi]:ln,[ln]:gi,[Mt]:Mt},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Px,fragmentShader:Ix}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=md;let p=this.type;this.render=function(b,T,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(os),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==Ii&&this.type===Ii,N=p===Ii&&this.type!==Ii;for(let Y=0,k=b.length;Y<k;Y++){let J=b[Y],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let K=X.getFrameExtents();if(s.multiply(K),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,X.mapSize.y=r.y)),X.map===null||B===!0||N===!0){let ae=this.type!==Ii?{minFilter:yn,magFilter:yn}:{};X.map!==null&&X.map.dispose(),X.map=new ki(s.x,s.y,ae),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ee=X.getViewportCount();for(let ae=0;ae<ee;ae++){let _e=X.getViewport(ae);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),U.viewport(o),X.updateMatrices(J,ae),n=X.getFrustum(),v(T,D,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===Ii&&x(X,D),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,P)};function x(b,T){let D=e.update(A);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ki(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,D,f,A,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,D,d,A,null)}function _(b,T,D,w){let y=null,P=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)y=P;else if(y=D.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let U=y.uuid,B=T.uuid,N=l[U];N===void 0&&(N={},l[U]=N);let Y=N[B];Y===void 0&&(Y=y.clone(),N[B]=Y,T.addEventListener("dispose",C)),y=Y}if(y.visible=T.visible,y.wireframe=T.wireframe,w===Ii?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let U=i.properties.get(y);U.light=D}return y}function v(b,T,D,w,y){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Ii)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);let B=e.update(b),N=b.material;if(Array.isArray(N)){let Y=B.groups;for(let k=0,J=Y.length;k<J;k++){let X=Y[k],K=N[X.materialIndex];if(K&&K.visible){let ee=_(b,K,w,y);b.onBeforeShadow(i,b,T,D,B,ee,X),i.renderBufferDirect(D,null,B,ee,b,X),b.onAfterShadow(i,b,T,D,B,ee,X)}}}else if(N.visible){let Y=_(b,N,w,y);b.onBeforeShadow(i,b,T,D,B,Y,null),i.renderBufferDirect(D,null,B,Y,b,null),b.onAfterShadow(i,b,T,D,B,Y,null)}}let U=b.children;for(let B=0,N=U.length;B<N;B++)v(U[B],T,D,w,y)}function C(b){b.target.removeEventListener("dispose",C);for(let D in l){let w=l[D],y=b.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var Dx={[yl]:_l,[wl]:El,[Ml]:Tl,[_r]:bl,[_l]:yl,[El]:wl,[Tl]:Ml,[bl]:_r};function Bx(i,e){function t(){let H=!1,Ae=new gt,te=null,se=new gt(0,0,0,0);return{setMask:function(ve){te!==ve&&!H&&(i.colorMask(ve,ve,ve,ve),te=ve)},setLocked:function(ve){H=ve},setClear:function(ve,ye,Je,kt,Kt){Kt===!0&&(ve*=kt,ye*=kt,Je*=kt),Ae.set(ve,ye,Je,kt),se.equals(Ae)===!1&&(i.clearColor(ve,ye,Je,kt),se.copy(Ae))},reset:function(){H=!1,te=null,se.set(-1,0,0,0)}}}function n(){let H=!1,Ae=!1,te=null,se=null,ve=null;return{setReversed:function(ye){if(Ae!==ye){let Je=e.get("EXT_clip_control");Ae?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let kt=ve;ve=null,this.setClear(kt)}Ae=ye},getReversed:function(){return Ae},setTest:function(ye){ye?ne(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(ye){te!==ye&&!H&&(i.depthMask(ye),te=ye)},setFunc:function(ye){if(Ae&&(ye=Dx[ye]),se!==ye){switch(ye){case yl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=ye}},setLocked:function(ye){H=ye},setClear:function(ye){ve!==ye&&(Ae&&(ye=1-ye),i.clearDepth(ye),ve=ye)},reset:function(){H=!1,te=null,se=null,ve=null,Ae=!1}}}function s(){let H=!1,Ae=null,te=null,se=null,ve=null,ye=null,Je=null,kt=null,Kt=null;return{setTest:function(yt){H||(yt?ne(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(yt){Ae!==yt&&!H&&(i.stencilMask(yt),Ae=yt)},setFunc:function(yt,Cn,ei){(te!==yt||se!==Cn||ve!==ei)&&(i.stencilFunc(yt,Cn,ei),te=yt,se=Cn,ve=ei)},setOp:function(yt,Cn,ei){(ye!==yt||Je!==Cn||kt!==ei)&&(i.stencilOp(yt,Cn,ei),ye=yt,Je=Cn,kt=ei)},setLocked:function(yt){H=yt},setClear:function(yt){Kt!==yt&&(i.clearStencil(yt),Kt=yt)},reset:function(){H=!1,Ae=null,te=null,se=null,ve=null,ye=null,Je=null,kt=null,Kt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,A=!1,m=null,p=null,x=null,_=null,v=null,C=null,b=null,T=new he(0,0,0),D=0,w=!1,y=null,P=null,U=null,B=null,N=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=J>=2);let K=null,ee={},ae=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),Oe=new gt().fromArray(ae),F=new gt().fromArray(_e);function z(H,Ae,te,se){let ve=new Uint8Array(4),ye=i.createTexture();i.bindTexture(H,ye),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<te;Je++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(Ae+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ye}let ce={};ce[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(_r),st(!1),at(qu),ne(i.CULL_FACE),Q(os);function ne(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function ge(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function we(H,Ae){return u[H]!==Ae?(i.bindFramebuffer(H,Ae),u[H]=Ae,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ae),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Be(H,Ae){let te=d,se=!1;if(H){te=f.get(Ae),te===void 0&&(te=[],f.set(Ae,te));let ve=H.textures;if(te.length!==ve.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Je=ve.length;ye<Je;ye++)te[ye]=i.COLOR_ATTACHMENT0+ye;te.length=ve.length,se=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,se=!0);se&&i.drawBuffers(te)}function it(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let tt={[Bs]:i.FUNC_ADD,[Kp]:i.FUNC_SUBTRACT,[qp]:i.FUNC_REVERSE_SUBTRACT};tt[Jp]=i.MIN,tt[jp]=i.MAX;let Ut={[Zp]:i.ZERO,[$p]:i.ONE,[em]:i.SRC_COLOR,[vl]:i.SRC_ALPHA,[om]:i.SRC_ALPHA_SATURATE,[sm]:i.DST_COLOR,[nm]:i.DST_ALPHA,[tm]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[rm]:i.ONE_MINUS_DST_COLOR,[im]:i.ONE_MINUS_DST_ALPHA,[am]:i.CONSTANT_COLOR,[cm]:i.ONE_MINUS_CONSTANT_COLOR,[lm]:i.CONSTANT_ALPHA,[hm]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(H,Ae,te,se,ve,ye,Je,kt,Kt,yt){if(H===os){A===!0&&(ge(i.BLEND),A=!1);return}if(A===!1&&(ne(i.BLEND),A=!0),H!==Yp){if(H!==m||yt!==w){if((p!==Bs||v!==Bs)&&(i.blendEquation(i.FUNC_ADD),p=Bs,v=Bs),yt)switch(H){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.ONE,i.ONE);break;case Ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ba:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ba:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,_=null,C=null,b=null,T.set(0,0,0),D=0,m=H,w=yt}return}ve=ve||Ae,ye=ye||te,Je=Je||se,(Ae!==p||ve!==v)&&(i.blendEquationSeparate(tt[Ae],tt[ve]),p=Ae,v=ve),(te!==x||se!==_||ye!==C||Je!==b)&&(i.blendFuncSeparate(Ut[te],Ut[se],Ut[ye],Ut[Je]),x=te,_=se,C=ye,b=Je),(kt.equals(T)===!1||Kt!==D)&&(i.blendColor(kt.r,kt.g,kt.b,Kt),T.copy(kt),D=Kt),m=H,w=!1}function dn(H,Ae){H.side===Mt?ge(i.CULL_FACE):ne(i.CULL_FACE);let te=H.side===ln;Ae&&(te=!te),st(te),H.blending===Ar&&H.transparent===!1?Q(os):Q(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let se=H.stencilWrite;a.setTest(se),se&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Tt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(H){y!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),y=H)}function at(H){H!==Wp?(ne(i.CULL_FACE),H!==P&&(H===qu?i.cullFace(i.BACK):H===Xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),P=H}function ze(H){H!==U&&(k&&i.lineWidth(H),U=H)}function Tt(H,Ae,te){H?(ne(i.POLYGON_OFFSET_FILL),(B!==Ae||N!==te)&&(i.polygonOffset(Ae,te),B=Ae,N=te)):ge(i.POLYGON_OFFSET_FILL)}function Fe(H){H?ne(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function L(H){H===void 0&&(H=i.TEXTURE0+Y-1),K!==H&&(i.activeTexture(H),K=H)}function M(H,Ae,te){te===void 0&&(K===null?te=i.TEXTURE0+Y-1:te=K);let se=ee[te];se===void 0&&(se={type:void 0,texture:void 0},ee[te]=se),(se.type!==H||se.texture!==Ae)&&(K!==te&&(i.activeTexture(te),K=te),i.bindTexture(H,Ae||ce[H]),se.type=H,se.texture=Ae)}function q(){let H=ee[K];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xe(H){Oe.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Oe.copy(H))}function Ee(H){F.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),F.copy(H))}function rt(H,Ae){let te=l.get(Ae);te===void 0&&(te=new WeakMap,l.set(Ae,te));let se=te.get(H);se===void 0&&(se=i.getUniformBlockIndex(Ae,H.name),te.set(H,se))}function qe(H,Ae){let se=l.get(Ae).get(H);c.get(Ae)!==se&&(i.uniformBlockBinding(Ae,se,H.__bindingPointIndex),c.set(Ae,se))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,ee={},u={},f=new WeakMap,d=[],g=null,A=!1,m=null,p=null,x=null,_=null,v=null,C=null,b=null,T=new he(0,0,0),D=0,w=!1,y=null,P=null,U=null,B=null,N=null,Oe.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ge,bindFramebuffer:we,drawBuffers:Be,useProgram:it,setBlending:Q,setMaterial:dn,setFlipSided:st,setCullFace:at,setLineWidth:ze,setPolygonOffset:Tt,setScissorTest:Fe,activeTexture:L,bindTexture:M,unbindTexture:q,compressedTexImage2D:re,compressedTexImage3D:oe,texImage2D:Se,texImage3D:Ve,updateUBOMapping:rt,uniformBlockBinding:qe,texStorage2D:lt,texStorage3D:ue,texSubImage2D:ie,texSubImage3D:Le,compressedTexSubImage2D:me,compressedTexSubImage3D:Te,scissor:Xe,viewport:Ee,reset:wt}}function Kf(i,e,t,n){let s=Ux(n);switch(t){case _d:return i*e;case Md:return i*e;case bd:return i*e*2;case Uh:return i*e/s.components*s.byteLength;case Fh:return i*e/s.components*s.byteLength;case Ed:return i*e*2/s.components*s.byteLength;case Nh:return i*e*2/s.components*s.byteLength;case wd:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case kh:return i*e*4/s.components*s.byteLength;case Ra:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Il:return Math.max(i,16)*Math.max(e,8)/4;case Cl:case Pl:return Math.max(i,8)*Math.max(e,8)/2;case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Da:case ql:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Td:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ux(i){switch(i){case Ni:case vd:return{byteLength:1,components:1};case xo:case xd:case To:return{byteLength:2,components:1};case Dh:case Bh:return{byteLength:2,components:4};case Fs:case Lh:case kn:return{byteLength:4,components:1};case yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Fx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,M){return d?new OffscreenCanvas(L,M):yo("canvas")}function A(L,M,q){let re=1,oe=Fe(L);if((oe.width>q||oe.height>q)&&(re=q/Math.max(oe.width,oe.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ie=Math.floor(re*oe.width),Le=Math.floor(re*oe.height);u===void 0&&(u=g(ie,Le));let me=M?g(ie,Le):u;return me.width=ie,me.height=Le,me.getContext("2d").drawImage(L,0,0,ie,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ie+"x"+Le+")."),me}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,M,q,re,oe=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie=M;if(M===i.RED&&(q===i.FLOAT&&(ie=i.R32F),q===i.HALF_FLOAT&&(ie=i.R16F),q===i.UNSIGNED_BYTE&&(ie=i.R8)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.R8UI),q===i.UNSIGNED_SHORT&&(ie=i.R16UI),q===i.UNSIGNED_INT&&(ie=i.R32UI),q===i.BYTE&&(ie=i.R8I),q===i.SHORT&&(ie=i.R16I),q===i.INT&&(ie=i.R32I)),M===i.RG&&(q===i.FLOAT&&(ie=i.RG32F),q===i.HALF_FLOAT&&(ie=i.RG16F),q===i.UNSIGNED_BYTE&&(ie=i.RG8)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RG8UI),q===i.UNSIGNED_SHORT&&(ie=i.RG16UI),q===i.UNSIGNED_INT&&(ie=i.RG32UI),q===i.BYTE&&(ie=i.RG8I),q===i.SHORT&&(ie=i.RG16I),q===i.INT&&(ie=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),q===i.UNSIGNED_INT&&(ie=i.RGB32UI),q===i.BYTE&&(ie=i.RGB8I),q===i.SHORT&&(ie=i.RGB16I),q===i.INT&&(ie=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),q===i.UNSIGNED_INT&&(ie=i.RGBA32UI),q===i.BYTE&&(ie=i.RGBA8I),q===i.SHORT&&(ie=i.RGBA16I),q===i.INT&&(ie=i.RGBA32I)),M===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),M===i.RGBA){let Le=oe?lc:pt.getTransfer(re);q===i.FLOAT&&(ie=i.RGBA32F),q===i.HALF_FLOAT&&(ie=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ie=Le===Ct?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(L,M){let q;return L?M===null||M===Fs||M===br?q=i.DEPTH24_STENCIL8:M===kn?q=i.DEPTH32F_STENCIL8:M===xo&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fs||M===br?q=i.DEPTH_COMPONENT24:M===kn?q=i.DEPTH_COMPONENT32F:M===xo&&(q=i.DEPTH_COMPONENT16),q}function C(L,M){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==yn&&L.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function b(L){let M=L.target;M.removeEventListener("dispose",b),D(M),M.isVideoTexture&&h.delete(M)}function T(L){let M=L.target;M.removeEventListener("dispose",T),y(M)}function D(L){let M=n.get(L);if(M.__webglInit===void 0)return;let q=L.source,re=f.get(q);if(re){let oe=re[M.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&w(L),Object.keys(re).length===0&&f.delete(q)}n.remove(L)}function w(L){let M=n.get(L);i.deleteTexture(M.__webglTexture);let q=L.source,re=f.get(q);delete re[M.__cacheKey],o.memory.textures--}function y(L){let M=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(M.__webglFramebuffer[re]))for(let oe=0;oe<M.__webglFramebuffer[re].length;oe++)i.deleteFramebuffer(M.__webglFramebuffer[re][oe]);else i.deleteFramebuffer(M.__webglFramebuffer[re]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[re])}else{if(Array.isArray(M.__webglFramebuffer))for(let re=0;re<M.__webglFramebuffer.length;re++)i.deleteFramebuffer(M.__webglFramebuffer[re]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let re=0;re<M.__webglColorRenderbuffer.length;re++)M.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[re]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=L.textures;for(let re=0,oe=q.length;re<oe;re++){let ie=n.get(q[re]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(q[re])}n.remove(L)}let P=0;function U(){P=0}function B(){let L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function N(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function Y(L,M){let q=n.get(L);if(L.isVideoTexture&&ze(L),L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){let re=L.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(q,L,M);return}}t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function k(L,M){let q=n.get(L);if(L.version>0&&q.__version!==L.version){F(q,L,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function J(L,M){let q=n.get(L);if(L.version>0&&q.__version!==L.version){F(q,L,M);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function X(L,M){let q=n.get(L);if(L.version>0&&q.__version!==L.version){z(q,L,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let K={[bn]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},ee={[yn]:i.NEAREST,[Ih]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},ae={[bm]:i.NEVER,[Pm]:i.ALWAYS,[Em]:i.LESS,[Rd]:i.LEQUAL,[Tm]:i.EQUAL,[Rm]:i.GEQUAL,[Sm]:i.GREATER,[Cm]:i.NOTEQUAL};function _e(L,M){if(M.type===kn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===vn||M.magFilter===fo||M.magFilter===mr||M.magFilter===Kn||M.minFilter===vn||M.minFilter===fo||M.minFilter===mr||M.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,K[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,K[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,K[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ee[M.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ee[M.minFilter]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===yn||M.minFilter!==mr&&M.minFilter!==Kn||M.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Oe(L,M){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",b));let re=M.source,oe=f.get(re);oe===void 0&&(oe={},f.set(re,oe));let ie=N(M);if(ie!==L.__cacheKey){oe[ie]===void 0&&(oe[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),oe[ie].usedTimes++;let Le=oe[L.__cacheKey];Le!==void 0&&(oe[L.__cacheKey].usedTimes--,Le.usedTimes===0&&w(M)),L.__cacheKey=ie,L.__webglTexture=oe[ie].texture}return q}function F(L,M,q){let re=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=i.TEXTURE_3D);let oe=Oe(L,M),ie=M.source;t.bindTexture(re,L.__webglTexture,i.TEXTURE0+q);let Le=n.get(ie);if(ie.version!==Le.__version||oe===!0){t.activeTexture(i.TEXTURE0+q);let me=pt.getPrimaries(pt.workingColorSpace),Te=M.colorSpace===cn?null:pt.getPrimaries(M.colorSpace),lt=M.colorSpace===cn||me===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ue=A(M.image,!1,s.maxTextureSize);ue=Tt(M,ue);let Se=r.convert(M.format,M.colorSpace),Ve=r.convert(M.type),Xe=_(M.internalFormat,Se,Ve,M.colorSpace,M.isVideoTexture);_e(re,M);let Ee,rt=M.mipmaps,qe=M.isVideoTexture!==!0,wt=Le.__version===void 0||oe===!0,H=ie.dataReady,Ae=C(M,ue);if(M.isDepthTexture)Xe=v(M.format===Er,M.type),wt&&(qe?t.texStorage2D(i.TEXTURE_2D,1,Xe,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Xe,ue.width,ue.height,0,Se,Ve,null));else if(M.isDataTexture)if(rt.length>0){qe&&wt&&t.texStorage2D(i.TEXTURE_2D,Ae,Xe,rt[0].width,rt[0].height);for(let te=0,se=rt.length;te<se;te++)Ee=rt[te],qe?H&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ee.width,Ee.height,Se,Ve,Ee.data):t.texImage2D(i.TEXTURE_2D,te,Xe,Ee.width,Ee.height,0,Se,Ve,Ee.data);M.generateMipmaps=!1}else qe?(wt&&t.texStorage2D(i.TEXTURE_2D,Ae,Xe,ue.width,ue.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,Se,Ve,ue.data)):t.texImage2D(i.TEXTURE_2D,0,Xe,ue.width,ue.height,0,Se,Ve,ue.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){qe&&wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Xe,rt[0].width,rt[0].height,ue.depth);for(let te=0,se=rt.length;te<se;te++)if(Ee=rt[te],M.format!==xn)if(Se!==null)if(qe){if(H)if(M.layerUpdates.size>0){let ve=Kf(Ee.width,Ee.height,M.format,M.type);for(let ye of M.layerUpdates){let Je=Ee.data.subarray(ye*ve/Ee.data.BYTES_PER_ELEMENT,(ye+1)*ve/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ye,Ee.width,Ee.height,1,Se,Je)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Ee.width,Ee.height,ue.depth,Se,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Xe,Ee.width,Ee.height,ue.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Ee.width,Ee.height,ue.depth,Se,Ve,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Xe,Ee.width,Ee.height,ue.depth,0,Se,Ve,Ee.data)}else{qe&&wt&&t.texStorage2D(i.TEXTURE_2D,Ae,Xe,rt[0].width,rt[0].height);for(let te=0,se=rt.length;te<se;te++)Ee=rt[te],M.format!==xn?Se!==null?qe?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Xe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?H&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ee.width,Ee.height,Se,Ve,Ee.data):t.texImage2D(i.TEXTURE_2D,te,Xe,Ee.width,Ee.height,0,Se,Ve,Ee.data)}else if(M.isDataArrayTexture)if(qe){if(wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Xe,ue.width,ue.height,ue.depth),H)if(M.layerUpdates.size>0){let te=Kf(ue.width,ue.height,M.format,M.type);for(let se of M.layerUpdates){let ve=ue.data.subarray(se*te/ue.data.BYTES_PER_ELEMENT,(se+1)*te/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ue.width,ue.height,1,Se,Ve,ve)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Se,Ve,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,ue.width,ue.height,ue.depth,0,Se,Ve,ue.data);else if(M.isData3DTexture)qe?(wt&&t.texStorage3D(i.TEXTURE_3D,Ae,Xe,ue.width,ue.height,ue.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Se,Ve,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,ue.width,ue.height,ue.depth,0,Se,Ve,ue.data);else if(M.isFramebufferTexture){if(wt)if(qe)t.texStorage2D(i.TEXTURE_2D,Ae,Xe,ue.width,ue.height);else{let te=ue.width,se=ue.height;for(let ve=0;ve<Ae;ve++)t.texImage2D(i.TEXTURE_2D,ve,Xe,te,se,0,Se,Ve,null),te>>=1,se>>=1}}else if(rt.length>0){if(qe&&wt){let te=Fe(rt[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Xe,te.width,te.height)}for(let te=0,se=rt.length;te<se;te++)Ee=rt[te],qe?H&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Se,Ve,Ee):t.texImage2D(i.TEXTURE_2D,te,Xe,Se,Ve,Ee);M.generateMipmaps=!1}else if(qe){if(wt){let te=Fe(ue);t.texStorage2D(i.TEXTURE_2D,Ae,Xe,te.width,te.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ve,ue)}else t.texImage2D(i.TEXTURE_2D,0,Xe,Se,Ve,ue);m(M)&&p(re),Le.__version=ie.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function z(L,M,q){if(M.image.length!==6)return;let re=Oe(L,M),oe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let ie=n.get(oe);if(oe.version!==ie.__version||re===!0){t.activeTexture(i.TEXTURE0+q);let Le=pt.getPrimaries(pt.workingColorSpace),me=M.colorSpace===cn?null:pt.getPrimaries(M.colorSpace),Te=M.colorSpace===cn||Le===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let lt=M.isCompressedTexture||M.image[0].isCompressedTexture,ue=M.image[0]&&M.image[0].isDataTexture,Se=[];for(let se=0;se<6;se++)!lt&&!ue?Se[se]=A(M.image[se],!0,s.maxCubemapSize):Se[se]=ue?M.image[se].image:M.image[se],Se[se]=Tt(M,Se[se]);let Ve=Se[0],Xe=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),rt=_(M.internalFormat,Xe,Ee,M.colorSpace),qe=M.isVideoTexture!==!0,wt=ie.__version===void 0||re===!0,H=oe.dataReady,Ae=C(M,Ve);_e(i.TEXTURE_CUBE_MAP,M);let te;if(lt){qe&&wt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,rt,Ve.width,Ve.height);for(let se=0;se<6;se++){te=Se[se].mipmaps;for(let ve=0;ve<te.length;ve++){let ye=te[ve];M.format!==xn?Xe!==null?qe?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,0,0,ye.width,ye.height,Xe,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,rt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,0,0,ye.width,ye.height,Xe,Ee,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve,rt,ye.width,ye.height,0,Xe,Ee,ye.data)}}}else{if(te=M.mipmaps,qe&&wt){te.length>0&&Ae++;let se=Fe(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,rt,se.width,se.height)}for(let se=0;se<6;se++)if(ue){qe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Se[se].width,Se[se].height,Xe,Ee,Se[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,rt,Se[se].width,Se[se].height,0,Xe,Ee,Se[se].data);for(let ve=0;ve<te.length;ve++){let Je=te[ve].image[se].image;qe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,0,0,Je.width,Je.height,Xe,Ee,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,rt,Je.width,Je.height,0,Xe,Ee,Je.data)}}else{qe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Xe,Ee,Se[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,rt,Xe,Ee,Se[se]);for(let ve=0;ve<te.length;ve++){let ye=te[ve];qe?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,0,0,Xe,Ee,ye.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve+1,rt,Xe,Ee,ye.image[se])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),ie.__version=oe.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ce(L,M,q,re,oe,ie){let Le=r.convert(q.format,q.colorSpace),me=r.convert(q.type),Te=_(q.internalFormat,Le,me,q.colorSpace),lt=n.get(M),ue=n.get(q);if(ue.__renderTarget=M,!lt.__hasExternalTextures){let Se=Math.max(1,M.width>>ie),Ve=Math.max(1,M.height>>ie);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ie,Te,Se,Ve,M.depth,0,Le,me,null):t.texImage2D(oe,ie,Te,Se,Ve,0,Le,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),at(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,oe,ue.__webglTexture,0,st(M)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,oe,ue.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(L,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){let re=M.depthTexture,oe=re&&re.isDepthTexture?re.type:null,ie=v(M.stencilBuffer,oe),Le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=st(M);at(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ie,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ie,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ie,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,L)}else{let re=M.textures;for(let oe=0;oe<re.length;oe++){let ie=re[oe],Le=r.convert(ie.format,ie.colorSpace),me=r.convert(ie.type),Te=_(ie.internalFormat,Le,me,ie.colorSpace),lt=st(M);q&&at(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Te,M.width,M.height):at(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Te,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(M.depthTexture);re.__renderTarget=M,(!re.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);let oe=re.__webglTexture,ie=st(M);if(M.depthTexture.format===vr)at(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(M.depthTexture.format===Er)at(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function we(L){let M=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let oe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",oe)};re.addEventListener("dispose",oe),M.__depthDisposeCallback=oe}M.__boundDepthTexture=re}if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ge(M.__webglFramebuffer,L)}else if(q){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=i.createRenderbuffer(),ne(M.__webglDepthbuffer[re],L,!1);else{let oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ne(M.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(L,M,q){let re=n.get(L);M!==void 0&&ce(re.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&we(L)}function it(L){let M=L.texture,q=n.get(L),re=n.get(M);L.addEventListener("dispose",T);let oe=L.textures,ie=L.isWebGLCubeRenderTarget===!0,Le=oe.length>1;if(Le||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=M.version,o.memory.textures++),ie){q.__webglFramebuffer=[];for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[me]=[];for(let Te=0;Te<M.mipmaps.length;Te++)q.__webglFramebuffer[me][Te]=i.createFramebuffer()}else q.__webglFramebuffer[me]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let me=0;me<M.mipmaps.length;me++)q.__webglFramebuffer[me]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Le)for(let me=0,Te=oe.length;me<Te;me++){let lt=n.get(oe[me]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&at(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let me=0;me<oe.length;me++){let Te=oe[me];q.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[me]);let lt=r.convert(Te.format,Te.colorSpace),ue=r.convert(Te.type),Se=_(Te.internalFormat,lt,ue,Te.colorSpace,L.isXRRenderTarget===!0),Ve=st(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Se,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,q.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),_e(i.TEXTURE_CUBE_MAP,M);for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)ce(q.__webglFramebuffer[me][Te],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te);else ce(q.__webglFramebuffer[me],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let me=0,Te=oe.length;me<Te;me++){let lt=oe[me],ue=n.get(lt);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),_e(i.TEXTURE_2D,lt),ce(q.__webglFramebuffer,L,lt,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),m(lt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(me=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,re.__webglTexture),_e(me,M),M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)ce(q.__webglFramebuffer[Te],L,M,i.COLOR_ATTACHMENT0,me,Te);else ce(q.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,me,0);m(M)&&p(me),t.unbindTexture()}L.depthBuffer&&we(L)}function tt(L){let M=L.textures;for(let q=0,re=M.length;q<re;q++){let oe=M[q];if(m(oe)){let ie=x(L),Le=n.get(oe).__webglTexture;t.bindTexture(ie,Le),p(ie),t.unbindTexture()}}}let Ut=[],Q=[];function dn(L){if(L.samples>0){if(at(L)===!1){let M=L.textures,q=L.width,re=L.height,oe=i.COLOR_BUFFER_BIT,ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(L),me=M.length>1;if(me)for(let Te=0;Te<M.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Te=0;Te<M.length;Te++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Te]);let lt=n.get(M[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,q,re,0,0,q,re,oe,i.NEAREST),c===!0&&(Ut.length=0,Q.length=0,Ut.push(i.COLOR_ATTACHMENT0+Te),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ut.push(ie),Q.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Te=0;Te<M.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Te]);let lt=n.get(M[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,lt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function st(L){return Math.min(s.maxSamples,L.samples)}function at(L){let M=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ze(L){let M=o.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())}function Tt(L,M){let q=L.colorSpace,re=L.format,oe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==un&&q!==cn&&(pt.getTransfer(q)===Ct?(re!==xn||oe!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function Fe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=k,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=Be,this.setupRenderTarget=it,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=at}function Nx(i,e){function t(n,s=cn){let r,o=pt.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===Dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vd)return i.BYTE;if(n===xd)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===Lh)return i.INT;if(n===Fs)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===To)return i.HALF_FLOAT;if(n===_d)return i.ALPHA;if(n===wd)return i.RGB;if(n===xn)return i.RGBA;if(n===Md)return i.LUMINANCE;if(n===bd)return i.LUMINANCE_ALPHA;if(n===vr)return i.DEPTH_COMPONENT;if(n===Er)return i.DEPTH_STENCIL;if(n===Uh)return i.RED;if(n===Fh)return i.RED_INTEGER;if(n===Ed)return i.RG;if(n===Nh)return i.RG_INTEGER;if(n===kh)return i.RGBA_INTEGER;if(n===Ra||n===Pa||n===Ia||n===La)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Rl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ul||n===Fl||n===Nl||n===kl||n===Ol||n===Hl||n===zl||n===Gl||n===Ql||n===Vl||n===Wl||n===Xl||n===Yl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Da||n===ql||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Da)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Td||n===jl||n===Zl||n===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ph=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Gt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kx={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,n),p=this._getHandJoint(l,A);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new hn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:Ox,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new Jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends cs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,A=new mh,m=t.getContextAttributes(),p=null,x=null,_=[],v=[],C=new He,b=null,T=new en;T.viewport=new gt;let D=new en;D.viewport=new gt;let w=[T,D],y=new ph,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let z=_[F];return z===void 0&&(z=new go,_[F]=z),z.getTargetRaySpace()},this.getControllerGrip=function(F){let z=_[F];return z===void 0&&(z=new go,_[F]=z),z.getGripSpace()},this.getHand=function(F){let z=_[F];return z===void 0&&(z=new go,_[F]=z),z.getHandSpace()};function B(F){let z=v.indexOf(F.inputSource);if(z===-1)return;let ce=_[z];ce!==void 0&&(ce.update(F.inputSource,F.frame,l||o),ce.dispatchEvent({type:F.type,data:F.inputSource}))}function N(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Y);for(let F=0;F<_.length;F++){let z=v[F];z!==null&&(v[F]=null,_[F].disconnect(z))}P=null,U=null,A.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,x=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ki(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let z=null,ce=null,ne=null;m.depth&&(ne=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=m.stencil?Er:vr,ce=m.stencil?br:Fs);let ge={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ki(f.textureWidth,f.textureHeight,{format:xn,type:Ni,depthTexture:new Qa(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function Y(F){for(let z=0;z<F.removed.length;z++){let ce=F.removed[z],ne=v.indexOf(ce);ne>=0&&(v[ne]=null,_[ne].disconnect(ce))}for(let z=0;z<F.added.length;z++){let ce=F.added[z],ne=v.indexOf(ce);if(ne===-1){for(let we=0;we<_.length;we++)if(we>=v.length){v.push(ce),ne=we;break}else if(v[we]===null){v[we]=ce,ne=we;break}if(ne===-1)break}let ge=_[ne];ge&&ge.connect(ce)}}let k=new I,J=new I;function X(F,z,ce){k.setFromMatrixPosition(z.matrixWorld),J.setFromMatrixPosition(ce.matrixWorld);let ne=k.distanceTo(J),ge=z.projectionMatrix.elements,we=ce.projectionMatrix.elements,Be=ge[14]/(ge[10]-1),it=ge[14]/(ge[10]+1),tt=(ge[9]+1)/ge[5],Ut=(ge[9]-1)/ge[5],Q=(ge[8]-1)/ge[0],dn=(we[8]+1)/we[0],st=Be*Q,at=Be*dn,ze=ne/(-Q+dn),Tt=ze*-Q;if(z.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Tt),F.translateZ(ze),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ge[10]===-1)F.projectionMatrix.copy(z.projectionMatrix),F.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Fe=Be+ze,L=it+ze,M=st-Tt,q=at+(ne-Tt),re=tt*it/L*Fe,oe=Ut*it/L*Fe;F.projectionMatrix.makePerspective(M,q,re,oe,Fe,L),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function K(F,z){z===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(z.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let z=F.near,ce=F.far;A.texture!==null&&(A.depthNear>0&&(z=A.depthNear),A.depthFar>0&&(ce=A.depthFar)),y.near=D.near=T.near=z,y.far=D.far=T.far=ce,(P!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,U=y.far),T.layers.mask=F.layers.mask|2,D.layers.mask=F.layers.mask|4,y.layers.mask=T.layers.mask|D.layers.mask;let ne=F.parent,ge=y.cameras;K(y,ne);for(let we=0;we<ge.length;we++)K(ge[we],ne);ge.length===2?X(y,T,D):y.projectionMatrix.copy(T.projectionMatrix),ee(F,y,ne)};function ee(F,z,ce){ce===null?F.matrix.copy(z.matrixWorld):(F.matrix.copy(ce.matrixWorld),F.matrix.invert(),F.matrix.multiply(z.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(z.projectionMatrix),F.projectionMatrixInverse.copy(z.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Cr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(y)};let ae=null;function _e(F,z){if(h=z.getViewerPose(l||o),g=z,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ne=!1;ce.length!==y.cameras.length&&(y.cameras.length=0,ne=!0);for(let we=0;we<ce.length;we++){let Be=ce[we],it=null;if(d!==null)it=d.getViewport(Be);else{let Ut=u.getViewSubImage(f,Be);it=Ut.viewport,we===0&&(e.setRenderTargetTextures(x,Ut.colorTexture,f.ignoreDepthValues?void 0:Ut.depthStencilTexture),e.setRenderTarget(x))}let tt=w[we];tt===void 0&&(tt=new en,tt.layers.enable(we),tt.viewport=new gt,w[we]=tt),tt.matrix.fromArray(Be.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Be.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(it.x,it.y,it.width,it.height),we===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ne===!0&&y.cameras.push(tt)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")){let we=u.getDepthInformation(ce[0]);we&&we.isValid&&we.texture&&A.init(e,we,s.renderState)}}for(let ce=0;ce<_.length;ce++){let ne=v[ce],ge=_[ce];ne!==null&&ge!==void 0&&ge.update(ne,z,l||o)}ae&&ae(F,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let Oe=new Bd;Oe.setAnimationLoop(_e),this.setAnimationLoop=function(F){ae=F},this.dispose=function(){}}},Ls=new Jn,zx=new Ye;function Gx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Dd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),A(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,Ls.copy(v),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),m.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(Ls)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function A(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let v=_.program;n.uniformBlockBinding(x,v)}function l(x,_){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(x,C);let b=e.render.frame;r[x.id]!==b&&(f(x),r[x.id]=b)}function h(x){let _=u();x.__bindingPointIndex=_;let v=i.createBuffer(),C=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=s[x.id],v=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,T=v.length;b<T;b++){let D=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,y=D.length;w<y;w++){let P=D[w];if(d(P,b,w,C)===!0){let U=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],N=0;for(let Y=0;Y<B.length;Y++){let k=B[Y],J=A(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+N,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,v,C){let b=x.value,T=_+"_"+v;if(C[T]===void 0)return typeof b=="number"||typeof b=="boolean"?C[T]=b:C[T]=b.clone(),!0;{let D=C[T];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return C[T]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function g(x){let _=x.uniforms,v=0,C=16;for(let T=0,D=_.length;T<D;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,P=w.length;y<P;y++){let U=w[y],B=Array.isArray(U.value)?U.value:[U.value];for(let N=0,Y=B.length;N<Y;N++){let k=B[N],J=A(k),X=v%C,K=X%J.boundary,ee=X+K;v+=K,ee!==0&&C-ee<J.storage&&(v+=C-ee),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=J.storage}}}let b=v%C;return b>0&&(v+=C-b),x.__size=v,x.__cache={},this}function A(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Va=class{constructor(e={}){let{canvas:t=Ym(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),A=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=as,this.toneMappingExposure=1;let v=this,C=!1,b=0,T=0,D=null,w=-1,y=null,P=new gt,U=new gt,B=null,N=new he(0),Y=0,k=t.width,J=t.height,X=1,K=null,ee=null,ae=new gt(0,0,k,J),_e=new gt(0,0,k,J),Oe=!1,F=new _o,z=!1,ce=!1,ne=new Ye,ge=new Ye,we=new I,Be=new gt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function Ut(){return D===null?X:1}let Q=n;function dn(E,G){return t.getContext(E,G)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ye,!1),Q===null){let G="webgl2";if(Q=dn(G,E),Q===null)throw dn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,at,ze,Tt,Fe,L,M,q,re,oe,ie,Le,me,Te,lt,ue,Se,Ve,Xe,Ee,rt,qe,wt,H;function Ae(){st=new rv(Q),st.init(),qe=new Nx(Q,st),at=new $0(Q,st,e,qe),ze=new Bx(Q,st),at.reverseDepthBuffer&&f&&ze.buffers.depth.setReversed(!0),Tt=new cv(Q),Fe=new _x,L=new Fx(Q,st,ze,Fe,at,qe,Tt),M=new tv(v),q=new sv(v),re=new mg(Q),wt=new j0(Q,re),oe=new ov(Q,re,Tt,wt),ie=new hv(Q,oe,re,Tt),Xe=new lv(Q,at,L),ue=new ev(Fe),Le=new yx(v,M,q,st,at,wt,ue),me=new Gx(v,Fe),Te=new Mx,lt=new Rx(st),Ve=new J0(v,M,q,ze,ie,d,c),Se=new Lx(v,ie,at),H=new Qx(Q,Tt,at,ze),Ee=new Z0(Q,st,Tt),rt=new av(Q,st,Tt),Tt.programs=Le.programs,v.capabilities=at,v.extensions=st,v.properties=Fe,v.renderLists=Te,v.shadowMap=Se,v.state=ze,v.info=Tt}Ae();let te=new gh(v,Q);this.xr=te,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(k,J,!1))},this.getSize=function(E){return E.set(k,J)},this.setSize=function(E,G,j=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,J=G,t.width=Math.floor(E*X),t.height=Math.floor(G*X),j===!0&&(t.style.width=E+"px",t.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(k*X,J*X).floor()},this.setDrawingBufferSize=function(E,G,j){k=E,J=G,X=j,t.width=Math.floor(E*j),t.height=Math.floor(G*j),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ae)},this.setViewport=function(E,G,j,Z){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,G,j,Z),ze.viewport(P.copy(ae).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(_e)},this.setScissor=function(E,G,j,Z){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,G,j,Z),ze.scissor(U.copy(_e).multiplyScalar(X).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(E){ze.setScissorTest(Oe=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){ee=E},this.getClearColor=function(E){return E.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(E=!0,G=!0,j=!0){let Z=0;if(E){let O=!1;if(D!==null){let le=D.texture.format;O=le===kh||le===Nh||le===Fh}if(O){let le=D.texture.type,fe=le===Ni||le===Fs||le===xo||le===br||le===Dh||le===Bh,Me=Ve.getClearColor(),be=Ve.getClearAlpha(),Ne=Me.r,je=Me.g,Pe=Me.b;fe?(g[0]=Ne,g[1]=je,g[2]=Pe,g[3]=be,Q.clearBufferuiv(Q.COLOR,0,g)):(A[0]=Ne,A[1]=je,A[2]=Pe,A[3]=be,Q.clearBufferiv(Q.COLOR,0,A))}else Z|=Q.COLOR_BUFFER_BIT}G&&(Z|=Q.DEPTH_BUFFER_BIT),j&&(Z|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Te.dispose(),lt.dispose(),Fe.dispose(),M.dispose(),q.dispose(),ie.dispose(),wt.dispose(),H.dispose(),Le.dispose(),te.dispose(),te.removeEventListener("sessionstart",Rn),te.removeEventListener("sessionend",wi),ti.stop()};function se(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=Tt.autoReset,G=Se.enabled,j=Se.autoUpdate,Z=Se.needsUpdate,O=Se.type;Ae(),Tt.autoReset=E,Se.enabled=G,Se.autoUpdate=j,Se.needsUpdate=Z,Se.type=O}function ye(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Je(E){let G=E.target;G.removeEventListener("dispose",Je),kt(G)}function kt(E){Kt(E),Fe.remove(E)}function Kt(E){let G=Fe.get(E).programs;G!==void 0&&(G.forEach(function(j){Le.releaseProgram(j)}),E.isShaderMaterial&&Le.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,j,Z,O,le){G===null&&(G=it);let fe=O.isMesh&&O.matrixWorld.determinant()<0,Me=Ko(E,G,j,Z,O);ze.setMaterial(Z,fe);let be=j.index,Ne=1;if(Z.wireframe===!0){if(be=oe.getWireframeAttribute(j),be===void 0)return;Ne=2}let je=j.drawRange,Pe=j.attributes.position,ht=je.start*Ne,mt=(je.start+je.count)*Ne;le!==null&&(ht=Math.max(ht,le.start*Ne),mt=Math.min(mt,(le.start+le.count)*Ne)),be!==null?(ht=Math.max(ht,0),mt=Math.min(mt,be.count)):Pe!=null&&(ht=Math.max(ht,0),mt=Math.min(mt,Pe.count));let St=mt-ht;if(St<0||St===1/0)return;wt.setup(O,Z,Me,j,be);let Xt,vt=Ee;if(be!==null&&(Xt=re.get(be),vt=rt,vt.setIndex(Xt)),O.isMesh)Z.wireframe===!0?(ze.setLineWidth(Z.wireframeLinewidth*Ut()),vt.setMode(Q.LINES)):vt.setMode(Q.TRIANGLES);else if(O.isLine){let Ce=Z.linewidth;Ce===void 0&&(Ce=1),ze.setLineWidth(Ce*Ut()),O.isLineSegments?vt.setMode(Q.LINES):O.isLineLoop?vt.setMode(Q.LINE_LOOP):vt.setMode(Q.LINE_STRIP)}else O.isPoints?vt.setMode(Q.POINTS):O.isSprite&&vt.setMode(Q.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)vt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))vt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ce=O._multiDrawStarts,Pn=O._multiDrawCounts,xt=O._multiDrawCount,Un=be?re.get(be).bytesPerElement:1,Mi=Fe.get(Z).currentProgram.getUniforms();for(let zt=0;zt<xt;zt++)Mi.setValue(Q,"_gl_DrawID",zt),vt.render(Ce[zt]/Un,Pn[zt])}else if(O.isInstancedMesh)vt.renderInstances(ht,St,O.count);else if(j.isInstancedBufferGeometry){let Ce=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Pn=Math.min(j.instanceCount,Ce);vt.renderInstances(ht,St,Pn)}else vt.render(ht,St)};function yt(E,G,j){E.transparent===!0&&E.side===Mt&&E.forceSinglePass===!1?(E.side=ln,E.needsUpdate=!0,Ms(E,G,j),E.side=gi,E.needsUpdate=!0,Ms(E,G,j),E.side=Mt):Ms(E,G,j)}this.compile=function(E,G,j=null){j===null&&(j=E),p=lt.get(j),p.init(G),_.push(p),j.traverseVisible(function(O){O.isLight&&O.layers.test(G.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==j&&E.traverseVisible(function(O){O.isLight&&O.layers.test(G.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let Z=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let le=O.material;if(le)if(Array.isArray(le))for(let fe=0;fe<le.length;fe++){let Me=le[fe];yt(Me,j,O),Z.add(Me)}else yt(le,j,O),Z.add(le)}),_.pop(),p=null,Z},this.compileAsync=function(E,G,j=null){let Z=this.compile(E,G,j);return new Promise(O=>{function le(){if(Z.forEach(function(fe){Fe.get(fe).currentProgram.isReady()&&Z.delete(fe)}),Z.size===0){O(E);return}setTimeout(le,10)}st.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Cn=null;function ei(E){Cn&&Cn(E)}function Rn(){ti.stop()}function wi(){ti.start()}let ti=new Bd;ti.setAnimationLoop(ei),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(E){Cn=E,te.setAnimationLoop(E),E===null?ti.stop():ti.start()},te.addEventListener("sessionstart",Rn),te.addEventListener("sessionend",wi),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(G),G=te.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,G,D),p=lt.get(E,_.length),p.init(G),_.push(p),ge.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),F.setFromProjectionMatrix(ge),ce=this.localClippingEnabled,z=ue.init(this.clippingPlanes,ce),m=Te.get(E,x.length),m.init(),x.push(m),te.enabled===!0&&te.isPresenting===!0){let le=v.xr.getDepthSensingMesh();le!==null&&qr(le,G,-1/0,v.sortObjects)}qr(E,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(K,ee),tt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,tt&&Ve.addToRenderList(m,E),this.info.render.frame++,z===!0&&ue.beginShadows();let j=p.state.shadowsArray;Se.render(j,E,G),z===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,O=m.transmissive;if(p.setupLights(),G.isArrayCamera){let le=G.cameras;if(O.length>0)for(let fe=0,Me=le.length;fe<Me;fe++){let be=le[fe];Yo(Z,O,E,be)}tt&&Ve.render(E);for(let fe=0,Me=le.length;fe<Me;fe++){let be=le[fe];Xo(m,E,be,be.viewport)}}else O.length>0&&Yo(Z,O,E,G),tt&&Ve.render(E),Xo(m,E,G);D!==null&&(L.updateMultisampleRenderTarget(D),L.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(v,E,G),wt.resetDefaultState(),w=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],z===!0&&ue.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function qr(E,G,j,Z){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||F.intersectsSprite(E)){Z&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let fe=ie.update(E),Me=E.material;Me.visible&&m.push(E,fe,Me,j,Be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||F.intersectsObject(E))){let fe=ie.update(E),Me=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Be.copy(fe.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Me)){let be=fe.groups;for(let Ne=0,je=be.length;Ne<je;Ne++){let Pe=be[Ne],ht=Me[Pe.materialIndex];ht&&ht.visible&&m.push(E,fe,ht,j,Be.z,Pe)}}else Me.visible&&m.push(E,fe,Me,j,Be.z,null)}}let le=E.children;for(let fe=0,Me=le.length;fe<Me;fe++)qr(le[fe],G,j,Z)}function Xo(E,G,j,Z){let O=E.opaque,le=E.transmissive,fe=E.transparent;p.setupLightsView(j),z===!0&&ue.setGlobalState(v.clippingPlanes,j),Z&&ze.viewport(P.copy(Z)),O.length>0&&ji(O,G,j),le.length>0&&ji(le,G,j),fe.length>0&&ji(fe,G,j),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Yo(E,G,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new ki(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?To:Ni,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let le=p.state.transmissionRenderTarget[Z.id],fe=Z.viewport||P;le.setSize(fe.z,fe.w);let Me=v.getRenderTarget();v.setRenderTarget(le),v.getClearColor(N),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Ve.render(j);let be=v.toneMapping;v.toneMapping=as;let Ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),z===!0&&ue.setGlobalState(v.clippingPlanes,Z),ji(E,j,Z),L.updateMultisampleRenderTarget(le),L.updateRenderTargetMipmap(le),st.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Pe=0,ht=G.length;Pe<ht;Pe++){let mt=G[Pe],St=mt.object,Xt=mt.geometry,vt=mt.material,Ce=mt.group;if(vt.side===Mt&&St.layers.test(Z.layers)){let Pn=vt.side;vt.side=ln,vt.needsUpdate=!0,Jr(St,j,Z,Xt,vt,Ce),vt.side=Pn,vt.needsUpdate=!0,je=!0}}je===!0&&(L.updateMultisampleRenderTarget(le),L.updateRenderTargetMipmap(le))}v.setRenderTarget(Me),v.setClearColor(N,Y),Ne!==void 0&&(Z.viewport=Ne),v.toneMapping=be}function ji(E,G,j){let Z=G.isScene===!0?G.overrideMaterial:null;for(let O=0,le=E.length;O<le;O++){let fe=E[O],Me=fe.object,be=fe.geometry,Ne=Z===null?fe.material:Z,je=fe.group;Me.layers.test(j.layers)&&Jr(Me,G,j,be,Ne,je)}}function Jr(E,G,j,Z,O,le){E.onBeforeRender(v,G,j,Z,O,le),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,G,j,Z,E,le),O.transparent===!0&&O.side===Mt&&O.forceSinglePass===!1?(O.side=ln,O.needsUpdate=!0,v.renderBufferDirect(j,G,Z,O,E,le),O.side=gi,O.needsUpdate=!0,v.renderBufferDirect(j,G,Z,O,E,le),O.side=Mt):v.renderBufferDirect(j,G,Z,O,E,le),E.onAfterRender(v,G,j,Z,O,le)}function Ms(E,G,j){G.isScene!==!0&&(G=it);let Z=Fe.get(E),O=p.state.lights,le=p.state.shadowsArray,fe=O.state.version,Me=Le.getParameters(E,O.state,le,G,j),be=Le.getProgramCacheKey(Me),Ne=Z.programs;Z.environment=E.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(E.isMeshStandardMaterial?q:M).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",Je),Ne=new Map,Z.programs=Ne);let je=Ne.get(be);if(je!==void 0){if(Z.currentProgram===je&&Z.lightsStateVersion===fe)return Ks(E,Me),je}else Me.uniforms=Le.getUniforms(E),E.onBeforeCompile(Me,v),je=Le.acquireProgram(Me,be),Ne.set(be,je),Z.uniforms=Me.uniforms;let Pe=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=ue.uniform),Ks(E,Me),Z.needsLights=qo(E),Z.lightsStateVersion=fe,Z.needsLights&&(Pe.ambientLightColor.value=O.state.ambient,Pe.lightProbe.value=O.state.probe,Pe.directionalLights.value=O.state.directional,Pe.directionalLightShadows.value=O.state.directionalShadow,Pe.spotLights.value=O.state.spot,Pe.spotLightShadows.value=O.state.spotShadow,Pe.rectAreaLights.value=O.state.rectArea,Pe.ltc_1.value=O.state.rectAreaLTC1,Pe.ltc_2.value=O.state.rectAreaLTC2,Pe.pointLights.value=O.state.point,Pe.pointLightShadows.value=O.state.pointShadow,Pe.hemisphereLights.value=O.state.hemi,Pe.directionalShadowMap.value=O.state.directionalShadowMap,Pe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pe.spotShadowMap.value=O.state.spotShadowMap,Pe.spotLightMatrix.value=O.state.spotLightMatrix,Pe.spotLightMap.value=O.state.spotLightMap,Pe.pointShadowMap.value=O.state.pointShadowMap,Pe.pointShadowMatrix.value=O.state.pointShadowMatrix),Z.currentProgram=je,Z.uniformsList=null,je}function jr(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=yr.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Ks(E,G){let j=Fe.get(E);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Ko(E,G,j,Z,O){G.isScene!==!0&&(G=it),L.resetTextureUnits();let le=G.fog,fe=Z.isMeshStandardMaterial?G.environment:null,Me=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:un,be=(Z.isMeshStandardMaterial?q:M).get(Z.envMap||fe),Ne=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,je=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Pe=!!j.morphAttributes.position,ht=!!j.morphAttributes.normal,mt=!!j.morphAttributes.color,St=as;Z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(St=v.toneMapping);let Xt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vt=Xt!==void 0?Xt.length:0,Ce=Fe.get(Z),Pn=p.state.lights;if(z===!0&&(ce===!0||E!==y)){let V=E===y&&Z.id===w;ue.setState(Z,E,V)}let xt=!1;Z.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Pn.state.version||Ce.outputColorSpace!==Me||O.isBatchedMesh&&Ce.batching===!1||!O.isBatchedMesh&&Ce.batching===!0||O.isBatchedMesh&&Ce.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ce.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ce.instancing===!1||!O.isInstancedMesh&&Ce.instancing===!0||O.isSkinnedMesh&&Ce.skinning===!1||!O.isSkinnedMesh&&Ce.skinning===!0||O.isInstancedMesh&&Ce.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ce.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ce.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ce.instancingMorph===!1&&O.morphTexture!==null||Ce.envMap!==be||Z.fog===!0&&Ce.fog!==le||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ue.numPlanes||Ce.numIntersection!==ue.numIntersection)||Ce.vertexAlphas!==Ne||Ce.vertexTangents!==je||Ce.morphTargets!==Pe||Ce.morphNormals!==ht||Ce.morphColors!==mt||Ce.toneMapping!==St||Ce.morphTargetsCount!==vt)&&(xt=!0):(xt=!0,Ce.__version=Z.version);let Un=Ce.currentProgram;xt===!0&&(Un=Ms(Z,G,O));let Mi=!1,zt=!1,bs=!1,Lt=Un.getUniforms(),ni=Ce.uniforms;if(ze.useProgram(Un.program)&&(Mi=!0,zt=!0,bs=!0),Z.id!==w&&(w=Z.id,zt=!0),Mi||y!==E){ze.buffers.depth.getReversed()?(ne.copy(E.projectionMatrix),qm(ne),Jm(ne),Lt.setValue(Q,"projectionMatrix",ne)):Lt.setValue(Q,"projectionMatrix",E.projectionMatrix),Lt.setValue(Q,"viewMatrix",E.matrixWorldInverse);let $=Lt.map.cameraPosition;$!==void 0&&$.setValue(Q,we.setFromMatrixPosition(E.matrixWorld)),at.logarithmicDepthBuffer&&Lt.setValue(Q,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Lt.setValue(Q,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,zt=!0,bs=!0)}if(O.isSkinnedMesh){Lt.setOptional(Q,O,"bindMatrix"),Lt.setOptional(Q,O,"bindMatrixInverse");let V=O.skeleton;V&&(V.boneTexture===null&&V.computeBoneTexture(),Lt.setValue(Q,"boneTexture",V.boneTexture,L))}O.isBatchedMesh&&(Lt.setOptional(Q,O,"batchingTexture"),Lt.setValue(Q,"batchingTexture",O._matricesTexture,L),Lt.setOptional(Q,O,"batchingIdTexture"),Lt.setValue(Q,"batchingIdTexture",O._indirectTexture,L),Lt.setOptional(Q,O,"batchingColorTexture"),O._colorsTexture!==null&&Lt.setValue(Q,"batchingColorTexture",O._colorsTexture,L));let R=j.morphAttributes;if((R.position!==void 0||R.normal!==void 0||R.color!==void 0)&&Xe.update(O,j,Un),(zt||Ce.receiveShadow!==O.receiveShadow)&&(Ce.receiveShadow=O.receiveShadow,Lt.setValue(Q,"receiveShadow",O.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ni.envMap.value=be,ni.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(ni.envMapIntensity.value=G.environmentIntensity),zt&&(Lt.setValue(Q,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&Fc(ni,bs),le&&Z.fog===!0&&me.refreshFogUniforms(ni,le),me.refreshMaterialUniforms(ni,Z,X,J,p.state.transmissionRenderTarget[E.id]),yr.upload(Q,jr(Ce),ni,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(yr.upload(Q,jr(Ce),ni,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Lt.setValue(Q,"center",O.center),Lt.setValue(Q,"modelViewMatrix",O.modelViewMatrix),Lt.setValue(Q,"normalMatrix",O.normalMatrix),Lt.setValue(Q,"modelMatrix",O.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let V=Z.uniformsGroups;for(let $=0,W=V.length;$<W;$++){let de=V[$];H.update(de,Un),H.bind(de,Un)}}return Un}function Fc(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function qo(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,G,j){Fe.get(E.texture).__webglTexture=G,Fe.get(E.depthTexture).__webglTexture=j;let Z=Fe.get(E);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,G){let j=Fe.get(E);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,j=0){D=E,b=G,T=j;let Z=!0,O=null,le=!1,fe=!1;if(E){let be=Fe.get(E);if(be.__useDefaultFramebuffer!==void 0)ze.bindFramebuffer(Q.FRAMEBUFFER,null),Z=!1;else if(be.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(be.__hasExternalTextures)L.rebindTextures(E,Fe.get(E.texture).__webglTexture,Fe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(be.__boundDepthTexture!==Pe){if(Pe!==null&&Fe.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(fe=!0);let je=Fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(je[G])?O=je[G][j]:O=je[G],le=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?O=Fe.get(E).__webglMultisampledFramebuffer:Array.isArray(je)?O=je[j]:O=je,P.copy(E.viewport),U.copy(E.scissor),B=E.scissorTest}else P.copy(ae).multiplyScalar(X).floor(),U.copy(_e).multiplyScalar(X).floor(),B=Oe;if(ze.bindFramebuffer(Q.FRAMEBUFFER,O)&&Z&&ze.drawBuffers(E,O),ze.viewport(P),ze.scissor(U),ze.setScissorTest(B),le){let be=Fe.get(E.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+G,be.__webglTexture,j)}else if(fe){let be=Fe.get(E.texture),Ne=G||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,be.__webglTexture,j||0,Ne)}w=-1},this.readRenderTargetPixels=function(E,G,j,Z,O,le,fe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){ze.bindFramebuffer(Q.FRAMEBUFFER,Me);try{let be=E.texture,Ne=be.format,je=be.type;if(!at.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Z&&j>=0&&j<=E.height-O&&Q.readPixels(G,j,Z,O,qe.convert(Ne),qe.convert(je),le)}finally{let be=D!==null?Fe.get(D).__webglFramebuffer:null;ze.bindFramebuffer(Q.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(E,G,j,Z,O,le,fe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Me){let be=E.texture,Ne=be.format,je=be.type;if(!at.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=E.width-Z&&j>=0&&j<=E.height-O){ze.bindFramebuffer(Q.FRAMEBUFFER,Me);let Pe=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Pe),Q.bufferData(Q.PIXEL_PACK_BUFFER,le.byteLength,Q.STREAM_READ),Q.readPixels(G,j,Z,O,qe.convert(Ne),qe.convert(je),0);let ht=D!==null?Fe.get(D).__webglFramebuffer:null;ze.bindFramebuffer(Q.FRAMEBUFFER,ht);let mt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Km(Q,mt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Pe),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,le),Q.deleteBuffer(Pe),Q.deleteSync(mt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,G=null,j=0){E.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1]);let Z=Math.pow(2,-j),O=Math.floor(E.image.width*Z),le=Math.floor(E.image.height*Z),fe=G!==null?G.x:0,Me=G!==null?G.y:0;L.setTexture2D(E,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,j,0,0,fe,Me,O,le),ze.unbindTexture()},this.copyTextureToTexture=function(E,G,j=null,Z=null,O=0){E.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1],G=arguments[2],O=arguments[3]||0,j=null);let le,fe,Me,be,Ne,je,Pe,ht,mt,St=E.isCompressedTexture?E.mipmaps[O]:E.image;j!==null?(le=j.max.x-j.min.x,fe=j.max.y-j.min.y,Me=j.isBox3?j.max.z-j.min.z:1,be=j.min.x,Ne=j.min.y,je=j.isBox3?j.min.z:0):(le=St.width,fe=St.height,Me=St.depth||1,be=0,Ne=0,je=0),Z!==null?(Pe=Z.x,ht=Z.y,mt=Z.z):(Pe=0,ht=0,mt=0);let Xt=qe.convert(G.format),vt=qe.convert(G.type),Ce;G.isData3DTexture?(L.setTexture3D(G,0),Ce=Q.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),Ce=Q.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),Ce=Q.TEXTURE_2D),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,G.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,G.unpackAlignment);let Pn=Q.getParameter(Q.UNPACK_ROW_LENGTH),xt=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),Un=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Mi=Q.getParameter(Q.UNPACK_SKIP_ROWS),zt=Q.getParameter(Q.UNPACK_SKIP_IMAGES);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,St.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,St.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,be),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Ne),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,je);let bs=E.isDataArrayTexture||E.isData3DTexture,Lt=G.isDataArrayTexture||G.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let ni=Fe.get(E),R=Fe.get(G),V=Fe.get(ni.__renderTarget),$=Fe.get(R.__renderTarget);ze.bindFramebuffer(Q.READ_FRAMEBUFFER,V.__webglFramebuffer),ze.bindFramebuffer(Q.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let W=0;W<Me;W++)bs&&Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Fe.get(E).__webglTexture,O,je+W),E.isDepthTexture?(Lt&&Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Fe.get(G).__webglTexture,O,mt+W),Q.blitFramebuffer(be,Ne,le,fe,Pe,ht,le,fe,Q.DEPTH_BUFFER_BIT,Q.NEAREST)):Lt?Q.copyTexSubImage3D(Ce,O,Pe,ht,mt+W,be,Ne,le,fe):Q.copyTexSubImage2D(Ce,O,Pe,ht,mt+W,be,Ne,le,fe);ze.bindFramebuffer(Q.READ_FRAMEBUFFER,null),ze.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Lt?E.isDataTexture||E.isData3DTexture?Q.texSubImage3D(Ce,O,Pe,ht,mt,le,fe,Me,Xt,vt,St.data):G.isCompressedArrayTexture?Q.compressedTexSubImage3D(Ce,O,Pe,ht,mt,le,fe,Me,Xt,St.data):Q.texSubImage3D(Ce,O,Pe,ht,mt,le,fe,Me,Xt,vt,St):E.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,O,Pe,ht,le,fe,Xt,vt,St.data):E.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,O,Pe,ht,St.width,St.height,Xt,St.data):Q.texSubImage2D(Q.TEXTURE_2D,O,Pe,ht,le,fe,Xt,vt,St);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Pn),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,xt),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Un),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Mi),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,zt),O===0&&G.generateMipmaps&&Q.generateMipmap(Ce),ze.unbindTexture()},this.copyTextureToTexture3D=function(E,G,j=null,Z=null,O=0){return E.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Z=arguments[1]||null,E=arguments[2],G=arguments[3],O=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,G,j,Z,O)},this.initRenderTarget=function(E){Fe.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),ze.unbindTexture()},this.resetState=function(){b=0,T=0,D=null,ze.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Wa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new he(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xa=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new I,Ns=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ci=class extends In{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hr,io=new I,ur=new I,fr=new I,dr=new He,so=new He,Od=new Ye,xa=new I,ro=new I,ya=new I,qf=new He,fl=new He,Jf=new He,Ai=class extends Bt{constructor(e=new ci){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dr(t,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new Ns(n,3,0,!1)),hr.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=hr,this.material=e,this.center=new He(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),Od.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;_a(xa.set(-.5,-.5,0),fr,o,ur,s,r),_a(ro.set(.5,-.5,0),fr,o,ur,s,r),_a(ya.set(.5,.5,0),fr,o,ur,s,r),qf.set(0,0),fl.set(1,0),Jf.set(1,1);let a=e.ray.intersectTriangle(xa,ro,ya,!1,io);if(a===null&&(_a(ro.set(-.5,.5,0),fr,o,ur,s,r),fl.set(0,1),a=e.ray.intersectTriangle(xa,ya,ro,!1,io),a===null))return;let c=e.ray.origin.distanceTo(io);c<e.near||c>e.far||t.push({distance:c,point:io.clone(),uv:ss.getInterpolation(io,xa,ro,ya,qf,fl,Jf,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _a(i,e,t,n,s,r){dr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(so.x=r*dr.x-s*dr.y,so.y=s*dr.x+r*dr.y):so.copy(dr),i.copy(e),i.x+=so.x,i.y+=so.y,i.applyMatrix4(Od)}var jf=new I,Zf=new gt,$f=new gt,Vx=new I,ed=new Ye,wa=new I,dl=new On,td=new Ye,pl=new Rr,Br=class extends Ie{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ju,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wa),this.boundingBox.expandByPoint(wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wa),this.boundingSphere.expandByPoint(wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dl.copy(this.boundingSphere),dl.applyMatrix4(s),e.ray.intersectsSphere(dl)!==!1&&(td.copy(s).invert(),pl.copy(e.ray).applyMatrix4(td),!(this.boundingBox!==null&&pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Zf.fromBufferAttribute(s.attributes.skinIndex,e),$f.fromBufferAttribute(s.attributes.skinWeight,e),jf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=$f.getComponent(r);if(o!==0){let a=Zf.getComponent(r);ed.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Vx.copy(jf).applyMatrix4(ed),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},wo=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Oi=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=yn,h=yn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nd=new Ye,Wx=new Ye,Ya=class i{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Wx;nd.multiplyMatrices(a,t[r]),nd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Oi(t,e,e,xn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new wo),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},li=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new Ye,id=new Ye,Ma=[],sd=new qn,Xx=new Ye,oo=new Ie,ao=new On,vi=class extends Ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),sd.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),ao.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),id.multiplyMatrices(n,pr),oo.matrixWorld=id,oo.raycast(e,Ma);for(let o=0,a=Ma.length;o<a;o++){let c=Ma[o];c.instanceId=r,c.object=this,t.push(c)}Ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(s*this.count),s,this.count,Uh,kn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ls=class extends In{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ka=new I,qa=new I,rd=new Ye,co=new Rr,ba=new On,ml=new I,od=new I,hs=class extends Bt{constructor(e=new Rt,t=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ka.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ka.distanceTo(qa);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,e.ray.intersectsSphere(ba)===!1)return;rd.copy(s).invert(),co.copy(e.ray).applyMatrix4(rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let A=d,m=g-1;A<m;A+=l){let p=h.getX(A),x=h.getX(A+1),_=Ea(this,e,co,c,p,x);_&&t.push(_)}if(this.isLineLoop){let A=h.getX(g-1),m=h.getX(d),p=Ea(this,e,co,c,A,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let A=d,m=g-1;A<m;A+=l){let p=Ea(this,e,co,c,A,A+1);p&&t.push(p)}if(this.isLineLoop){let A=Ea(this,e,co,c,g-1,d);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ea(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ka.fromBufferAttribute(o,s),qa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ka,qa,ml,od)>n)return;ml.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ml);if(!(c<e.near||c>e.far))return{distance:c,point:od.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ad=new I,cd=new I,ks=class extends hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ad.fromBufferAttribute(t,s),cd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ad.distanceTo(cd);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ja=class extends hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mo=class extends In{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ld=new Ye,Ah=new Rr,Ta=new On,Sa=new I,ja=class extends Bt{constructor(e=new Rt,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;ld.copy(s).invert(),Ah.copy(e.ray).applyMatrix4(ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,A=d;g<A;g++){let m=l.getX(g);Sa.fromBufferAttribute(u,m),hd(Sa,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,A=d;g<A;g++)Sa.fromBufferAttribute(u,g),hd(Sa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hd(i,e,t,n,s,r,o){let a=Ah.distanceSqToPoint(i);if(a<t){let c=new I;Ah.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ur=class extends hn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Za=class i extends Rt{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new I,f=new He,d=new I,g=new I,A=new I,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,A.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(A.x,A.y,A.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),c.push(d.x,d.y,d.z),A.copy(g)}for(let x=0;x<=t;x++){let _=n+x*h*s,v=Math.sin(_),C=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*C,o.push(u.x,u.y,u.z),f.x=x/t,f.y=b/(e.length-1),a.push(f.x,f.y);let T=c[3*b+0]*v,D=c[3*b+1],w=c[3*b+0]*C;l.push(T,D,w)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let v=_+x*e.length,C=v,b=v+e.length,T=v+e.length+1,D=v+1;r.push(C,b,D),r.push(T,D,b)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var us=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new I,h=new He;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hi=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,A=[],m=n/2,p=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function x(){let v=new I,C=new I,b=0,T=(t-e)/n;for(let D=0;D<=r;D++){let w=[],y=D/r,P=y*(t-e)+e;for(let U=0;U<=s;U++){let B=U/s,N=B*c+a,Y=Math.sin(N),k=Math.cos(N);C.x=P*Y,C.y=-y*n+m,C.z=P*k,u.push(C.x,C.y,C.z),v.set(Y,T,k).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-y),w.push(g++)}A.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let y=A[w][D],P=A[w+1][D],U=A[w+1][D+1],B=A[w][D+1];(e>0||w!==0)&&(h.push(y,P,B),b+=3),(t>0||w!==r-1)&&(h.push(P,U,B),b+=3)}l.addGroup(p,b,0),p+=b}function _(v){let C=g,b=new He,T=new I,D=0,w=v===!0?e:t,y=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let N=U/s*c+a,Y=Math.cos(N),k=Math.sin(N);T.x=w*k,T.y=m*y,T.z=w*Y,u.push(T.x,T.y,T.z),f.push(0,y,0),b.x=Y*.5+.5,b.y=k*.5*y+.5,d.push(b.x,b.y),g++}for(let U=0;U<s;U++){let B=C+U,N=P+U;v===!0?h.push(N,N+1,B):h.push(N+1,N,B),D+=3}l.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Os=class i extends hi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xi=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,f=new I,d=[],g=[],A=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let b=C/t;u.x=-e*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),A.push(f.x,f.y,f.z),m.push(b+v,1-_),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let _=h[p][x+1],v=h[p][x],C=h[p+1][x],b=h[p+1][x+1];(p!==0||o>0)&&d.push(_,v,b),(p!==n-1||c<Math.PI)&&d.push(v,C,b)}this.setIndex(d),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(A,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $a=class i extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let A=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(A),u.y=(e+t*Math.cos(m))*Math.sin(A),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(A),h.y=e*Math.sin(A),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let A=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(A,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var We=class extends In{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cd,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends We{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ca(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ud(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Hd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vh=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $u:r=e,a=2*t-n;break;case ef:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $u:o=e,c=2*n-t;break;case ef:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),A=g*g,m=A*g,p=-f*m+2*f*A-f*g,x=(1+f)*m+(-1.5-2*f)*A+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*A+.5*g,v=d*m-d*A;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+x*o[l+C]+_*o[c+C]+v*o[u+C];return r}},xh=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},yh=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case Sr:t=this.InterpolantFactoryMethodLinear;break;case Oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Yx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let A=t[u+g];if(A!==t[f+g]||A!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Sr;var ds=class extends jn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Tr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends jn{};ec.prototype.ValueTypeName="color";var Hi=class extends jn{};Hi.prototype.ValueTypeName="number";var _h=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ke.slerpFlat(r,0,o,l-a,o,l,c);return r}},zi=class extends jn{InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends jn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Tr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends jn{};Gi.prototype.ValueTypeName="vector";var tc=class{constructor(e="",t=-1,n=[],s=ym){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Jx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Kx(c);c=ud(c,1,h),l=ud(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Hi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,A){if(d.length!==0){let m=[],p=[];Hd(d,m,p,g),m.length!==0&&A.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let A=0;A<f[g].morphTargets.length;A++)d[f[g].morphTargets[A]]=-1;for(let A in d){let m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){let _=f[g];m.push(_.time),p.push(_.morphTarget===A?1:0)}s.push(new Hi(".morphTargetInfluence["+A+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Gi,d+".position",f,"pos",s),n(zi,d+".quaternion",f,"rot",s),n(Gi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function qx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return ec;case"quaternion":return zi;case"bool":case"boolean":return ds;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Jx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=qx(i.type);if(i.times===void 0){let t=[],n=[];Hd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var rs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},wh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},jx=new wh,Qi=class{constructor(e){this.manager=e!==void 0?e:jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},Mh=class extends Error{constructor(e,t){super(e),this.response=t}},bo=class extends Qi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=rs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:n,onError:s});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Pi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,A=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{A+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:A,total:d});for(let b=0,T=h.length;b<T;b++){let D=h[b];D.onProgress&&D.onProgress(C)}p.enqueue(v),x()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Mh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{rs.add(e,l);let h=Pi[e];delete Pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Pi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var bh=class extends Qi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=yo("img");function c(){h(),rs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Vi=class extends Qi{constructor(e){super(e)}load(e,t,n,s){let r=new hn,o=new bh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Fr=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nc=class extends Fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gl=new Ye,fd=new I,dd=new I,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eh=class extends Eo{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Cr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},sc=class extends Fr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pd=new Ye,lo=new I,Al=new I,Th=class extends Eo{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(lo),Al.copy(n.position),Al.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Al),n.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd)}},rc=class extends Fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Sh=class extends Eo{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var oc=class extends Qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return rs.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),rs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});rs.add(e,c),r.manager.itemStart(e)}};var zh="\\[\\]\\.:\\/",Zx=new RegExp("["+zh+"]","g"),Gh="[^"+zh+"]",$x="[^"+zh.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",Gh),ty=/(WCOD+)?/.source.replace("WCOD",$x),ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),sy=new RegExp("^"+ey+ty+ny+iy+"$"),ry=["material","materials","bones","map"],Ch=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zx,"")}static parseTrackName(e){let t=sy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ry.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Ch;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Wi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Rt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=zd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let A=0;A<o[h].length;++A)d.push(o[h][A][f]);let g=zd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function zd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Dt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let A=h.getComponent(f,g);a.setComponent(f+u,g,A)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Qh(i,e){if(e===Sd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===So||e===cc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===So)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ue=(i,e,t=0)=>new I(-e,t,-i),Ht=(i,e,t,n={})=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Ur(s);return r.colorSpace=Vt,r.anisotropy=n.aniso||4,n.repeat&&(r.wrapS=r.wrapT=bn,r.repeat.set(n.repeat[0],n.repeat[1])),r},Et=(i,e)=>i+Math.random()*(e-i);function zn(i,e,t,n,s,r=[1,1],o=null){let a=[i,e,t,n].map(h=>Ue(h[0],h[1],h[2]||0)),c=new Rt;c.setAttribute("position",new $e([a[0],a[1],a[2],a[0],a[2],a[3]].flatMap(h=>[h.x,h.y,h.z]),3));let l=o?[o[0],o[1],o[2],o[0],o[2],o[3]]:[[0,0],[r[0],0],[r[0],r[1]],[0,0],[r[0],r[1]],[0,r[1]]];return c.setAttribute("uv",new $e(l.flat(),2)),c.computeVertexNormals(),new Ie(c,s)}var Wh=10;function oy(){let t="#ff0000",n="#00ff00",s="#0000ff",r="#000000",o="#ffffff",a=document.createElement("canvas");a.width=64*Wh,a.height=128;let c=a.getContext("2d"),l=(g,A,m,p,x)=>{c.fillStyle=x,c.beginPath(),c.ellipse(g,A,m,p,0,0,7),c.fill()},h=(g,A,m,p,x)=>{c.fillStyle=x,c.fillRect(g,A,m,p)},u=(g,A,m,p)=>{let x=32-A/2,_=32+A/2;c.fillStyle=t,c.beginPath(),c.moveTo(x,g+6),c.quadraticCurveTo(x,g,x+6,g),c.lineTo(_-6,g),c.quadraticCurveTo(_,g,_,g+6),c.lineTo(32+p/2,m),c.lineTo(32-p/2,m),c.closePath(),c.fill()},f=(g,A,m)=>{l(32,g-3,A*1.05,A*1.1,m?t:s),m&&h(32-A*1.3,g-2,A*2.6,3,t),l(32,g+1,A*.9,A*1.05,n)};for(let g=0;g<Wh;g++){if(c.save(),c.translate(g*64,0),c.beginPath(),c.rect(0,0,64,128),c.clip(),g===1&&c.transform(1,0,-.1,1,7,0),g<4||g===8)h(13,76,38,14,r),h(17,88,12,40,r),h(35,88,12,40,r),h(28,26,8,6,n),u(32,42,80,34),f(17,10,g===3),g===2&&h(35,58,6,8,o),g===8&&(c.clearRect(0,70,64,58),c.fillStyle=r,c.beginPath(),c.roundRect(6,68,52,36,14),c.fill(),h(10,100,44,28,r),h(12,30,9,14,t),h(43,30,9,14,t),h(17,20,7,10,n),h(40,20,7,10,n),h(22,12,20,14,r),h(28,16,6,6,o));else{if(h(20,70,11,57,r),h(33,70,11,57,r),h(29,26,6,6,n),u(31,34,72,26),f(18,8.5,g===7),g===5){let A="#8c0000";h(25,27,14,5,A),h(25,32,5,22,A),h(34,32,5,13,A);for(let m=35;m<52;m+=6)h(25,m,5,2,o);for(let m=35;m<44;m+=6)h(34,m,5,2,o)}g===6&&(h(13,6,7,28,t),h(44,6,7,28,t),l(16.5,6,4,4.5,n),l(47.5,6,4,4.5,n)),g===9&&(h(14,40,36,10,t),h(15,42,6,7,n),h(43,42,6,7,n))}c.restore()}let d=new Ur(a);return d.colorSpace=cn,d.anisotropy=4,d}var pc={uSunE:{value:new I(0,0,1)},uLit:{value:new I(1,0,.5)}},Qd=`uniform vec3 uSunE, uLit;
float sRoof(vec3 p, vec3 L){ if (L.z < 0.002) return 1.0; float t = (28.4 - p.z) / L.z; if (t <= 0.0) return 0.0; vec2 q = p.xy + L.xy * t;
  float f = step(52.5, q.x) * step(-42.5, q.y) * step(q.y, 150.0);
  f = max(f, step(q.y, -20.5) * step(-41.5, q.x) * step(q.x, 74.5)); return max(f, step(125.5, q.y) * step(-41.5, q.x) * step(q.x, 74.5)); }
float standLight(vec3 p){
  float deep = max(clamp((p.x - 52.5) / 21.5, 0.0, 1.0) * step(39.0, p.x), max(clamp((-20.5 - p.y) / 21.5, 0.0, 1.0) * step(p.y, -7.0), clamp((p.y - 125.5) / 21.5, 0.0, 1.0) * step(112.0, p.y)));
  float ao = 1.0 - 0.3 * deep, day = ao * mix(mix(uLit.z, 1.0, 1.0 - sRoof(p, uSunE)), 0.86, uLit.y);
  float fl = 4.0 - sRoof(p, normalize(vec3(66.0, -36.0, 41.0) - p)) - sRoof(p, normalize(vec3(66.0, 141.0, 41.0) - p)) - sRoof(p, normalize(vec3(-66.0, -36.0, 41.0) - p)) - sRoof(p, normalize(vec3(-66.0, 141.0, 41.0) - p));
  return mix(day, ao * (0.55 + 0.225 * min(fl, 2.0)), uLit.x); }`,fc=i=>(i.onBeforeCompile=e=>{Object.assign(e.uniforms,pc),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec4 swp = modelMatrix * vec4(transformed, 1.0); vSE = vec3(-swp.z, -swp.x, swp.y); }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSE;
`+Qd).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= standLight(vSE);`)},i.customProgramCacheKey=()=>"standlit1",i);function ay(i){let e=s=>new he(s),t={uTime:{value:0},uMove:{value:1},uGoalT:{value:-1},uMissT:{value:-1},uSkinA:{value:e("#f3cdb0")},uSkinB:{value:e("#4a2c19")},uHairA:{value:e("#120c09")},uHairB:{value:e("#b38a4d")},uGrey:{value:e("#9a9a9a")},uDark:{value:e("#1a1c22")},uWhite:{value:e("#eeeeee")}},n=new We({map:i,roughness:1,metalness:0,alphaTest:.5,side:Mt});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,pc),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMisc; attribute vec2 aExtra; attribute float aCheer; uniform float uTime, uMove, uGoalT, uMissT; varying vec4 vMisc; varying float vStand;
`+Qd).replace("#include <uv_vertex>",["#include <uv_vertex>","float phC = aMisc.z, gC = uGoalT < 0.0 ? 0.0 : smoothstep(phC * 0.5, phC * 0.5 + 0.3, uGoalT) * (1.0 - smoothstep(3.0 + phC * 1.5, 4.2 + phC * 1.5, uGoalT));","float mC = uMissT < 0.0 ? 0.0 : smoothstep(phC * 0.2, phC * 0.2 + 0.25, uMissT) * (1.0 - smoothstep(0.9 + phC * 0.6, 1.7 + phC * 0.6, uMissT));","float cheer = gC * aCheer, ooh = mC * aCheer, seatedC = step(aExtra.y, 0.4);","vMapUv.x = (vMapUv.x + mix(aExtra.x, 6.0, step(0.5, cheer))) / "+Wh.toFixed(1)+"; vMisc = aMisc;"].join(`
`)).replace("#include <defaultnormal_vertex>","vec3 transformedNormal = normalize(vec3(0.0, 0.35, 1.0));").replace("#include <project_vertex>",["vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);","vec2 sc = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)) * mix(1.0, 1.346, cheer * seatedC); sc.y *= 1.0 + 0.1 * ooh * seatedC;","float ph = aMisc.z * 6.2832, mv = 0.2 + 0.8 * aExtra.y;","float sway = sin(uTime * (0.8 + aMisc.z * 0.7) + ph) * 0.04 * position.y * mv * uMove, bob = max(0.0, sin(uTime * 2.4 + ph * 3.0)) * 0.03 * aExtra.y * uMove + cheer * max(0.0, sin(uGoalT * 6.5 + ph)) * 0.18;","mvPosition.xy += vec2(position.x * sc.x + sway, position.y * sc.y + bob); gl_Position = projectionMatrix * mvPosition;","{ vec4 iw = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); vStand = standLight(vec3(-iw.z, -iw.x, iw.y + 0.8)); }"].join(`
`)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMisc; varying float vStand; uniform vec3 uSkinA, uSkinB, uHairA, uHairB, uGrey, uDark, uWhite;`).replace("#include <map_fragment>",["vec4 m = texture2D(map, vMapUv); if (m.a < 0.5) discard;","vec3 skin = mix(uSkinA, uSkinB, vMisc.x * vMisc.x), hair = mix(mix(uHairA, uHairB, min(vMisc.y, 1.0)), uGrey, step(1.15, vMisc.y));","vec3 col = vColor * m.r + skin * m.g + hair * m.b + uDark * max(0.0, 1.0 - m.r - m.g - m.b); col = mix(col, uWhite, step(1.5, m.r + m.g + m.b));","diffuseColor = vec4(col * vMisc.w * vStand, 1.0);"].join(`
`)).replace("#include <color_fragment>","")},{mat:n,U:t}}function Gd(i){let s=Xh(i,"#30343d",.5),r=Xh(s,"#000000",.35);return Ht(1024,64,(o,a,c)=>{o.fillStyle="#434955",o.fillRect(0,0,a,c),o.fillStyle="#20242b",o.fillRect(0,c-7,a,7);for(let l=0;l<32;l++){let h=l*32;if(l===15||l===16){o.fillStyle="#3a404b",o.fillRect(h,0,32,c),o.fillStyle="#5d636e",o.fillRect(h,0,32,3),o.fillStyle="#23272f",o.fillRect(h,c-7,32,3);continue}o.fillStyle=s,o.beginPath(),o.roundRect(h+3,4,26,32,5),o.fill(),o.fillStyle=r,o.fillRect(h+4,36,24,10)}},{repeat:[1,1],aniso:8})}var Xh=(i,e,t)=>"#"+new he(i).lerp(new he(e),t).getHexString();function cy(i,e){return Ht(512,96,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s);let r=t.createLinearGradient(0,0,0,s);r.addColorStop(0,"rgba(255,255,255,.22)"),r.addColorStop(.3,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,n,s),t.shadowColor="rgba(255,255,255,.55)",t.shadowBlur=14,t.fillStyle="rgba(255,255,255,.94)",t.font="700 58px Oswald, Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e,n/2,s/2+2),t.shadowBlur=0,t.fillStyle="rgba(0,0,0,.16)";for(let o=0;o<s;o+=3)t.fillRect(0,o,n,1)})}function ly(i){return Ht(1360,2100,r=>{for(let c=0;c<105;c+=5)r.fillStyle=Math.floor(c/5)%2===0?i?"#3c9a49":"#3a9646":i?"#2f7f3b":"#2f823c",r.fillRect(0,2100-(c+5)*20,1360,101);for(let c=0;c<10;c++)c%2&&(r.fillStyle="rgba(255,255,255,.03)",r.fillRect(c*6.8*20,0,136,2100));for(let c=0;c<2600;c++){r.fillStyle=`rgba(${Math.random()<.5?"255,255,230":"0,20,0"},${Et(.02,.06)})`;let l=Et(.6,2.4)*20;r.beginPath(),r.ellipse(Et(0,1360),Et(0,2100),l,l*Et(.5,1),0,0,7),r.fill()}for(let[c,l,h]of[[680,2040,140],[680,60,140],[680,1050,80]]){let u=r.createRadialGradient(c,l,0,c,l,h);u.addColorStop(0,"rgba(150,130,70,.42)"),u.addColorStop(1,"rgba(150,130,70,0)"),r.fillStyle=u,r.fillRect(c-h,l-h,2*h,2*h)}for(let c=0;c<70;c++){r.fillStyle=`rgba(120,95,50,${Et(.06,.16)})`;let l=Et(.25,.9)*20;r.beginPath(),r.ellipse(Et(0,1360),Et(0,2100),l,l*Et(.5,1),Et(0,3),0,7),r.fill()}for(let c=0;c<9e4;c++)r.fillStyle=Math.random()<.5?"rgba(210,240,180,.18)":"rgba(0,30,0,.2)",r.fillRect(Et(0,1360),Et(0,2100),1,Et(2,5));let o=r.getImageData(0,0,1360,2100),a=o.data;for(let c=0;c<a.length;c+=4){let l=(Math.random()-.5)*20;a[c]+=l,a[c+1]+=l,a[c+2]+=l*.6}r.putImageData(o,0,0)},{aniso:16})}function hy(){return Ht(68,105,(i,e,t)=>{for(let n=0;n<105;n+=5)i.fillStyle=Math.floor(n/5)%2===0?"#a8a8a8":"#d8d8d8",i.fillRect(0,t-(n+5),e,6)},{aniso:1})}function uy(){let i=Ht(256,256,(e,t,n)=>{e.fillStyle="#808080",e.fillRect(0,0,t,n);for(let s=0;s<9e3;s++)e.fillStyle=`rgba(${Math.random()<.5?255:0},${Math.random()<.5?255:0},${Math.random()<.5?255:0},${Et(.25,.6)})`,e.fillRect(Et(0,t),Et(0,n),1,Et(1,4))},{repeat:[136,210],aniso:4});return i.colorSpace=cn,i}function fy(){let e=new Uint8Array(262144),t=(l,h)=>{let u=new Float32Array(65536);for(let[f,d]of l){let g=new Float32Array(f*f).map(()=>Math.random());for(let A=0;A<256;A++)for(let m=0;m<256;m++){let p=m*f/256,x=A*f/256,_=Math.floor(p),v=Math.floor(x),C=p-_,b=x-v,T=C*C*(3-2*C),D=b*b*(3-2*b),w=g[v*f+_],y=g[v*f+(_+1)%f],P=g[(v+1)%f*f+_],U=g[(v+1)%f*f+(_+1)%f],B=(w+(y-w)*T)*(1-D)+(P+(U-P)*T)*D;h&&(B=1-Math.abs(2*B-1)),u[A*256+m]+=B*d}}return u},n=l=>{let h=Array.from(l.keys()).sort((f,d)=>l[f]-l[d]),u=new Float32Array(l.length);return h.forEach((f,d)=>{u[f]=d/(l.length-1)}),u},s=t([[8,.5],[16,.27],[32,.15],[64,.08]],!1),r=t([[16,.55],[32,.3],[64,.15]],!0),o=n(s.map((l,h)=>l*.86+r[h]*.14)),a=n(r);for(let l=0;l<256*256;l++)e[l*4]=255*o[l],e[l*4+1]=255*a[l],e[l*4+2]=128,e[l*4+3]=255;let c=new Oi(e,256,256,xn);return c.wrapS=c.wrapT=bn,c.magFilter=vn,c.minFilter=Kn,c.generateMipmaps=!0,c.needsUpdate=!0,c}function dy(){let e=new Float32Array(4800),t=new Float32Array(800*2);for(let o=0;o<800;o++){let a=Et(-8,8),c=Et(-2.5,-18),l=Math.random(),h=.1+-c*.011;e.set([a,0,c,a-.03,-h,c],o*6),t[o*2]=t[o*2+1]=l}let n=new Rt;n.setAttribute("position",new Dt(e,3)),n.setAttribute("ph",new Dt(t,1));let s=new Ln({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"attribute float ph; uniform float t; varying float vz; void main(){ vec3 p = position; float h = 10.0; p.y += 5.0 - mod(ph * h + t * (9.0 + ph * 5.0), h); vz = -p.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",fragmentShader:"varying float vz; void main(){ float a = .3 * smoothstep(2.0, 4.5, vz) * (1.0 - smoothstep(12.0, 18.0, vz)); gl_FragColor = vec4(.82, .87, .96, a); }"}),r=new ks(n,s);return r.frustumCulled=!1,r.renderOrder=6,r.visible=!1,r}function py(i,e){let t=i==="night"||i==="half",n=i==="park",s=e==="rain",r=e==="dusk"&&!t,o={night:t,park:n,stands:!n,floods:t,crowd:i==="half"?.35:.93,stars:t&&!s,sun:!t&&!s,rain:s,wet:s,sky:["#04060b",null,"#1a2130"],hemi:["#c4d0e6","#1e3a22",.6],key:["#fff4dc",1.7,[66,-36,41],[0,20,0]],key2:["#eef0ff",1],key3:["#fff4dc",.55],fog:["#0b0f18",90,420],exposure:1.1,grass:"#2e7f3e",sunCol:"#fff6dc",cl:[.24,.18,1500,6,2],clLit:"#726c68",clDark:"#403c3a",glow:"#3a465e"};return t||Object.assign(o,{sky:["#3f82d2",null,"#c6e1f5"],hemi:["#d2e4ff","#4f7d3c",.8],key:["#fff1d6",2.6,[-40,-70,55],[0,45,0]],key2:["#dfe8ff",.35],key3:["#ffffff",.2],fog:["#b7d1e8",n?220:160,n?900:700],exposure:1,grass:n?"#3f7d37":"#2f8a40",cl:[.32,.14,1200,8,3.5],clLit:"#ffffff",clDark:"#9aa5b4",glow:"#000000"}),r&&Object.assign(o,{sky:["#4a4f8c","#e3875a","#f4c08c"],hemi:["#f2c4a4","#4a5a30",1.05],key:["#ffb878",2.4,[120,100,18],[0,45,0]],key2:["#9a8cd8",.45],key3:["#ffd0a0",.3],fog:["#d8a98a",130,650],exposure:1.05,sunCol:"#ffc080",cl:[.36,.14,1500,6,3.5],clLit:"#ffc08e",clDark:"#8a7894"}),s&&(t?Object.assign(o,{sky:["#05070a",null,"#121620"],hemi:["#a8b4c8","#1a2a1e",.55],fog:["#0b0f16",60,320],cl:[.9,.3,600,14,1.5],clLit:"#4c505a",clDark:"#2a2d34",glow:"#343c50"}):Object.assign(o,{sky:["#56636f",null,"#9ea9b4"],hemi:["#c8d0d8","#3e5a36",.9],key:["#e4eaf0",1.1,[-20,30,100],[0,45,0]],key2:["#d0d8e0",.3],key3:["#ffffff",.15],fog:["#8c98a4",90,420],exposure:1,cl:[.9,.3,650,14,1.5],clLit:"#a4adb6",clDark:"#5c646e"})),o.rim=t?s?1.5:1.2:0,o.spec=s?.3:r?.5:.2,o}var Yh={value:1},Kh={value:new Oi(new Uint8Array([128,128,128,255]),1,1)},Vd={value:1};Kh.value.needsUpdate=!0;new Vi().loadAsync(new URL("grass_detail.jpg",import.meta.url).href).then(i=>{i.wrapS=i.wrapT=bn,i.colorSpace=cn,i.anisotropy=16,Kh.value=i}).catch(()=>{});var Wd={value:.2},Vh=i=>(i.onBeforeCompile=e=>{e.uniforms.uSat=Yh,e.uniforms.uDet=Kh,e.uniforms.uDetOn=Vd,e.uniforms.uSpec=Wd,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vDW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDW = (modelMatrix * vec4(transformed, 1.0)).xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSat; uniform sampler2D uDet; uniform float uDetOn; uniform float uSpec; varying vec2 vDW;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
{ vec3 gt = mix(vec3(1.0), diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), 1e-3), .6) * uSpec; reflectedLight.directSpecular *= gt; reflectedLight.indirectSpecular *= gt; }`).replace("#include <color_fragment>",`#include <color_fragment>
{ float l = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat); }
diffuseColor.rgb *= mix(1.0, 2.0 * texture2D(uDet, vDW * 1.0).r, uDetOn);`)},i.customProgramCacheKey=()=>"sat3dh",i);function Xd(i,e,t={}){let n=e.ta?e.ta[2].shirt:"#d62f2a",s=e.td?e.td[2].shirt:"#1f5fd6",r=new Gt;i.add(r);let o={top:{value:new he("#04060b")},mid:{value:new he("#0f131d")},bot:{value:new he("#1a2130")},uNoise:{value:fy()},uTime:{value:0},uSun:{value:new I(0,1,0)},uSunCol:{value:new he("#fff6dc")},uSunOn:{value:0},uCl:{value:new gt(.3,.3,1500,6)},uClLit:{value:new he("#ffffff")},uClDark:{value:new he("#9aa6b6")},uGlow:{value:new he("#000000")},uStars:{value:0},uRelief:{value:6}},a=new Ln({side:ln,depthWrite:!1,uniforms:o,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uClLit; uniform vec3 uClDark; uniform vec3 uGlow;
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
          gl_FragColor = vec4(c, 1.0); }`}),c=new Ie(new xi(700,32,16),a);c.position.set(0,-40,0),r.add(c);let l=Ht(128,128,(R,V,$)=>{let W=R.createRadialGradient(64,64,2,64,64,64);W.addColorStop(0,"rgba(255,248,225,.9)"),W.addColorStop(.25,"rgba(255,240,210,.35)"),W.addColorStop(1,"rgba(255,240,210,0)"),R.fillStyle=W,R.fillRect(0,0,V,$)}),h=new Ai(new ci({map:l,transparent:!0,opacity:.95,depthWrite:!1,fog:!1,blending:Fi}));h.scale.set(140,140,1),r.add(h);let u=new Ai(new ci({map:l,transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:Fi}));u.scale.set(420,420,1),r.add(u);let f=uy(),d=f.clone();d.repeat.set(380,315),d.needsUpdate=!0;let g=Vh(new We({color:"#2e7f3e",roughness:.95,metalness:0,bumpMap:d,bumpScale:.35})),A=zn([-70,-7.5],[120,-7.5],[120,150],[-70,150],g);A.receiveShadow=!0,r.add(A);let m=zn([-70,-130],[400,-130],[400,260],[-70,260],Vh(new We({color:"#2e7f3e",roughness:1})));m.position.y=-.02,r.add(m);let p=hy();p.colorSpace=cn;let x=Vh(new We({map:ly(!0),roughness:1,roughnessMap:p,metalness:0,bumpMap:f,bumpScale:.35})),_=zn([-34,0,.01],[34,0,.01],[34,105,.01],[-34,105,.01],x);_.receiveShadow=!0,r.add(_);let v=Ht(256,256,(R,V,$)=>{R.fillStyle="#f7f7f7",R.fillRect(0,0,V,$);for(let W=0;W<9e3;W++)R.fillStyle=Math.random()<.5?"rgba(255,255,240,.55)":"rgba(0,40,0,.16)",R.fillRect(Et(0,V),Et(0,$),1,Et(2,6))},{repeat:[68*2.2,105*2.2],aniso:8});v.colorSpace=cn;let C=zn([-34,0,.014],[34,0,.014],[34,105,.014],[-34,105,.014],new Ot({map:v,transparent:!0,blending:Ba,depthWrite:!1}));r.add(C);{let R=v.image,V=R.getContext("2d").getImageData(0,0,R.width,R.height).data,$=[0,0,0];for(let Re=0;Re<V.length;Re+=4)$[0]+=V[Re],$[1]+=V[Re+1],$[2]+=V[Re+2];let W=V.length/4,de=R.getContext("2d");de.fillStyle=`rgb(${$.map(Re=>Math.round(Re/W)).join(",")})`,de.fillRect(0,0,R.width,R.height),v.needsUpdate=!0}let b=[],T=.12,D=.02,w=[],y=[],P=[],U=[],B=0,N=(R,V,$,W)=>{let de=$-R,Re=W-V,ot=Math.hypot(de,Re)||1,dt=-Re/ot,ut=de/ot,_t=Ue(dt,ut,0),Zt=dt*T/2,ke=ut*T/2;for(let[ct,rn,Ft]of[[R-Zt,V-ke,-1],[$-Zt,W-ke,-1],[$+Zt,W+ke,1],[R+Zt,V+ke,1]]){let Qt=Ue(ct,rn,D);w.push(Qt.x,Qt.y,Qt.z),y.push(_t.x,_t.y,_t.z),P.push(Ft)}U.push(B,B+1,B+2,B,B+2,B+3),B+=4},Y=(R,V,$,W,de,Re=24)=>{for(let ot=0;ot<Re;ot++){let dt=W+(de-W)*ot/Re,ut=W+(de-W)*(ot+1)/Re;N(R+$*Math.cos(dt),V+$*Math.sin(dt),R+$*Math.cos(ut),V+$*Math.sin(ut))}};N(-34,0,34,0),N(-34,105,34,105),N(-34,0,-34,105),N(34,0,34,105),N(-34,52.5,34,52.5);let k=new We({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1});for(let[R,V]of[[0,1],[105,-1]]){N(-20.16,R,-20.16,R+V*16.5),N(20.16,R,20.16,R+V*16.5),N(-20.16,R+V*16.5,20.16,R+V*16.5),N(-9.16,R,-9.16,R+V*5.5),N(9.16,R,9.16,R+V*5.5),N(-9.16,R+V*5.5,9.16,R+V*5.5),Y(0,R+V*11,9.15,V>0?36.87*Math.PI/180:Math.PI+36.87*Math.PI/180,V>0?(36.87+106.26)*Math.PI/180:Math.PI+(36.87+106.26)*Math.PI/180,48);let $=new Ie(new us(.11,20),k);$.position.copy(Ue(0,R+V*11,D)),$.rotation.x=-Math.PI/2,$.receiveShadow=!0,r.add($)}Y(0,52.5,9.15,0,Math.PI*2,96);{let R=new Ie(new us(.11,20),k);R.position.copy(Ue(0,52.5,D)),R.rotation.x=-Math.PI/2,R.receiveShadow=!0,r.add(R)}Y(-34,0,1,0,Math.PI/2,8),Y(34,0,1,Math.PI/2,Math.PI,8),Y(-34,105,1,-Math.PI/2,0,8),Y(34,105,1,Math.PI,Math.PI*1.5,8);let J=new Rt;J.setAttribute("position",new $e(w,3)),J.setAttribute("normal",new $e(w.map((R,V)=>V%3===1?1:0),3)),J.setAttribute("aN",new $e(y,3)),J.setAttribute("aSide",new $e(P,1)),J.setIndex(U);let X={uViewH:{value:1500},uMinPx:{value:2},uHalf:{value:T/2}},K=new We({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1,side:Mt});K.onBeforeCompile=R=>{Object.assign(R.uniforms,X),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; attribute float aSide; uniform float uViewH, uMinPx, uHalf; varying float vCov;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec4 mv = modelViewMatrix * vec4(transformed, 1.0); float px = 2.0 * max(1.0, -mv.z) / (projectionMatrix[1][1] * uViewH); float hf = max(uHalf, uMinPx * px); transformed += aN * aSide * (hf - uHalf); vCov = uHalf / hf; }`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vCov;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vCov;`)},K.customProgramCacheKey=()=>"pitchlines";let ee=new Ie(J,K);ee.receiveShadow=!0,ee.frustumCulled=!1,ee.renderOrder=1,r.add(ee);let ae={uTime:{value:0},uGoalT:{value:-1},uFlagH:{value:new he(n)},uFlagA:{value:new he(s)}},_e=R=>{let V=new We({color:R||"#ffffff",roughness:.85,metalness:0,side:Mt});return V.onBeforeCompile=$=>{Object.assign($.uniforms,ae),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute float aPh, aAmp, aTeam, aKind; attribute vec3 aAxis; uniform float uTime, uGoalT; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <begin_vertex>",["#include <begin_vertex>","float u = uv.x, g = uGoalT < 0.0 ? 0.0 : smoothstep(0.0, 0.3, uGoalT) * (1.0 - smoothstep(3.5, 5.0, uGoalT)), w = uTime * (6.0 + 3.0 * g) + aPh, A = aAmp * (1.0 + g);","transformed += objectNormal * (sin(u * 8.0 - w) * 0.06 + sin(u * 13.0 - w * 1.7) * 0.025) * u * A;","transformed += aAxis * sin(uTime * (1.5 + g) + aPh) * 0.15 * (0.5 + u) * step(-0.5, aKind);","vFuv = uv; vTeam = aTeam; vKind = aKind;"].join(`
`)),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uFlagH, uFlagA; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <color_fragment>",`#include <color_fragment>
if (vKind > -0.5){ vec3 fc = mix(uFlagH, uFlagA, vTeam); if (vKind > 0.5) fc = mix(fc, vec3(0.95), step(0.5, fract(vFuv.x * 2.0))); diffuseColor.rgb = fc; } totalEmissiveRadiance += diffuseColor.rgb * 0.45;`)},V.customProgramCacheKey=()=>"flagcloth",V},Oe=(R,V,$,W,de,Re)=>{let ot=R.attributes.position.count,dt=(ut,_t=1)=>new $e(new Array(ot*_t).fill(0).map((Zt,ke)=>_t===1?ut:ut[ke%3]),_t);return R.setAttribute("aPh",dt(V)),R.setAttribute("aAmp",dt($)),R.setAttribute("aTeam",dt(W)),R.setAttribute("aKind",dt(de)),R.setAttribute("aAxis",dt(Re,3)),R},F=(R,V)=>{let $=new Ie(new hi(.02,.025,1.5,6),new We({color:"#e9e4d8"}));$.position.copy(Ue(R,V,.75)),r.add($);let W=new Jt(.45,.3,8,4);V<50&&W.scale(-1,1,1);let de=new Ie(Oe(W,Math.random()*6.28,1,0,-1,[0,0,0]),_e("#f2c21b"));de.position.copy(Ue(R,V+(V>50?-.225:.225),1.32)),de.frustumCulled=!1,r.add(de)};F(34,0),F(34,105),F(-34,105);let z=new Gt;r.add(z);let ce=-7.5,ne=-42,ge=150,we=-41.5,Be=74,it=fc(new We({map:Gd(n),roughness:1,side:Mt})),tt=fc(new We({color:"#3a4150",roughness:1,side:Mt})),Ut=fc(new We({color:"#2a303c",roughness:1,side:Mt})),Q=Ht(256,512,(R,V,$)=>{let W=R.createLinearGradient(0,$,0,0);W.addColorStop(0,"#454a53"),W.addColorStop(1,"#7c828c"),R.fillStyle=W,R.fillRect(0,0,V,$),R.fillStyle="rgba(30,34,41,.45)";for(let de=0;de<$;de+=32)R.fillRect(0,de,V,4);R.fillStyle="#9aa0a9",R.fillRect(0,0,9,$),R.fillStyle="#2a2e36",R.fillRect(9,0,3,$),R.fillStyle="#b9bdc4";for(let de=64;de<$;de+=128)R.fillRect(122,de,12,14)},{repeat:[1,1],aniso:8}),dn=Ht(256,512,(R,V,$)=>{R.fillStyle="#000000",R.fillRect(0,0,V,$),R.fillStyle="#fff6e0";for(let W=64;W<$;W+=128)R.fillRect(123,W+1,10,12)},{aniso:8}),st={uRoof:{value:new He(.62,0)},uRoofGlow:{value:dn}},at=new Ot({map:Q,side:Mt});at.onBeforeCompile=R=>{Object.assign(R.uniforms,st),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uRoof; uniform sampler2D uRoofGlow;`).replace("#include <opaque_fragment>",`outgoingLight = outgoingLight * uRoof.x + texture2D(uRoofGlow, vMapUv).rgb * uRoof.y;
#include <opaque_fragment>`)},at.customProgramCacheKey=()=>"roof160";let ze=new We({color:"#5d636e",roughness:.8,side:Mt}),Tt=fc(new We({map:Ht(64,64,(R,V,$)=>{let W=R.createLinearGradient(0,$,0,0);W.addColorStop(0,"#16181d"),W.addColorStop(1,"#050608"),R.fillStyle=W,R.fillRect(0,0,V,$),R.fillStyle="#5e646f",R.fillRect(0,0,6,$),R.fillRect(V-6,0,6,$),R.fillStyle="#80868f",R.fillRect(0,$-7,V,7)}),roughness:1,side:Mt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),Fe=[],L=document.createElement("canvas");L.width=512*5,L.height=96;let M=new Ur(L);M.colorSpace=Vt,M.wrapS=bn,M.anisotropy=8;let q=new Ot({map:M,color:new he(.86,.86,.86),side:Mt}),re=[],oe=[],ie=new Map,Le=R=>{let V=ie.get(R);return V==null&&(V=Math.random(),ie.set(R,V)),V},me=(R,V,$,W)=>W===0?V<-7.5-$||V>112.5+$:R>39.5+$,Te=(R,V,$,W,de,Re,ot,dt)=>{let ut=Math.hypot(W-$,Re-de),_t=Math.round(ut/.85),Zt=Math.hypot(V(0)[0]-R(0)[0],V(0)[1]-R(0)[1]),ke=Math.round(Zt/.5);for(let ct=0;ct<_t;ct++){let rn=(ct+.3)/_t,Ft=$+(W-$)*rn,Qt=de+(Re-de)*rn,on=R(Ft),Wn=V(Ft);for(let Es=0;Es<ke;Es++){let bi=(Es+.5)*Zt/ke,Jo=bi%16;if(Jo>7.4&&Jo<8.6||!ot&&Ft>7.2&&Ft<11.3&&bi%32>14.5&&bi%32<17.5)continue;let jo=bi/Zt,Ts=on[0]+(Wn[0]-on[0])*jo,qs=on[1]+(Wn[1]-on[1])*jo;if(me(Ts,qs,Ft,dt))continue;let At=Et(-.11,.11),$t=Et(-.05,.05);oe.push({x:Ts+(dt===0?$t:At),y:qs+(dt===0?At:$t),z:Qt+Et(-.03,.06),u:bi,len:Zt,rf:(ct+.5)/_t,upper:ot,stand:dt,row:ct,r0:(Le(dt+"|"+ot+"|"+ct+"|"+Math.floor(bi/2.1))+Math.random()*.16)%1,r1:Math.random(),r2:Math.random()})}}return _t},lt=(R,V,$)=>{let W=(ke,ct,rn,Ft,Qt,on)=>z.add(zn([...R(ke),rn],[...V(ke),rn],[...V(ct),Ft],[...R(ct),Ft],Qt,on)),de=Math.hypot(V(0)[0]-R(0)[0],V(0)[1]-R(0)[1]);W(0,0,0,1.1,tt),W(0,18.5,1.1,12,it,[de/16,Te(R,V,0,18.5,1.1,12,!1,$)]),W(18.5,20.5,12,13.5,Ut),W(20.5,34.5,13.5,24,it,[de/16,Te(R,V,20.5,34.5,13.5,24,!0,$)]),W(34.5,34.5,24,29.2,tt);let Re=ke=>$===0?[39.5+ke,-7.5-ke]:R(ke),ot=ke=>$===0?[39.5+ke,112.5+ke]:[39.5+ke,V(ke)[1]],dt=ke=>($===0?ke[1]:ke[0])/12;z.add(zn([...Re(35),29.2],[...ot(35),29.2],[...ot(13),27.6],[...Re(13),27.6],at,0,[[dt(Re(35)),0],[dt(ot(35)),0],[dt(ot(13)),1],[dt(Re(13)),1]])),z.add(zn([...Re(13),27.6],[...ot(13),27.6],[...ot(13),29.3],[...Re(13),29.3],ze));let ut=(ke,ct,rn)=>{let Ft=R(ct),Qt=V(ct),on=ke/de;return[Ft[0]+(Qt[0]-Ft[0])*on,Ft[1]+(Qt[1]-Ft[1])*on,rn]},_t=ke=>1.1+10.9*ke/18.5;for(let ke=16;ke<de-2;ke+=32){let ct=ut(ke,9.2,0);me(ct[0],ct[1],9.2,$)||Fe.push(zn(ut(ke-1.45,7.25,_t(7.25)+.03),ut(ke+1.45,7.25,_t(7.25)+.03),ut(ke+1.45,11.25,_t(11.25)+.03),ut(ke-1.45,11.25,_t(11.25)+.03),Tt).geometry)}let Zt=$!==2;for(let ke=0,ct=$*2;ke+6.8<=de;ke+=7,ct++){let rn=ut(ke+3.5,19.3,0);if(me(rn[0],rn[1],19.3,$)||me(...ut(ke+.1,19.3,0).slice(0,2),19.3,$)||me(...ut(ke+6.9,19.3,0).slice(0,2),19.3,$))continue;let Ft=zn(ut(ke,18.45,12.5),ut(ke+7,18.45,12.5),ut(ke+7,18.45,13.9),ut(ke,18.45,13.9),q).geometry,Qt=Ft.attributes.uv,on=ct%5;for(let Wn=0;Wn<Qt.count;Wn++)Qt.setX(Wn,(on+(Zt?1-Qt.getX(Wn):Qt.getX(Wn)))/5);re.push(Ft)}};lt(R=>[39.5+R,ne],R=>[39.5+R,ge],0),lt(R=>[we,ce-R],R=>[Be,ce-R],1),lt(R=>[we,112.5+R],R=>[Be,112.5+R],2),z.add(new Ie(Wi(Fe),Tt));let ue=new We({color:"#b8c8d8",roughness:.15,metalness:0,transparent:!0,opacity:.32,side:Mt,depthWrite:!1}),Se=new We({color:"#1d222c",roughness:.7}),Ve=new We({color:"#262c38",roughness:.9}),Xe=(R,V,$,W)=>oe.push(Object.assign({x:R,y:V,z:$,u:0,len:1,rf:0,upper:!1,stand:9,row:-1,r0:Math.random(),r1:Math.random(),r2:Math.random()},W));for(let[R,V]of[[38.5,"h"],[57.5,"a"]]){let $=R+9;z.add(zn([37.5,R,2.05],[37.5,$,2.05],[39.5,$,2.35],[39.5,R,2.35],ue));for(let Re of[R,$])z.add(zn([37.5,Re,0],[39.5,Re,0],[39.5,Re,2.35],[37.5,Re,2.05],ue));z.add(zn([39.4,R,1.1],[39.4,$,1.1],[39.4,$,2.35],[39.4,R,2.35],Se));let W=new Ie(new Hn(9.1,.07,.07),Se);W.position.copy(Ue(37.5,R+4.5,2.05)),z.add(W);let de=new Ie(new Hn(8.6,.06,.5),Ve);de.position.copy(Ue(39,R+4.5,.42)),z.add(de);for(let Re=0;Re<9;Re++)Xe(39,R+.55+Re*.98,0,{blk:Re<3?4:5,team:V,frame:Re<3?[0,1][Re%2]:[0,1,3][Re%3],sy:1.3*Et(.95,1.05),standing:!1});Xe(37.2,R+4+(V==="h"?0:1),0,{blk:4,team:V,frame:9,sy:1.78,standing:!0})}Xe(37.3,52.5,0,{blk:7,team:"h",frame:9,sy:1.76,standing:!0});let Ee=[],rt=oe.length,qe=["#1a1d23","#23272f","#2d313b","#373c47","#454b58","#283754","#43302a","#5a5f69","#24372b","#45334a","#7a7f88","#b4b8bf"].map(R=>new he(R)),wt=new Float32Array(rt*4),H=new Float32Array(rt*2),Ae=new Float32Array(rt);oe.forEach((R,V)=>{if(R.blk!=null){R.sx=R.sy/2,wt.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),1],V*4),H.set([R.frame,R.standing?.5:.15],V*2),Ae[V]=(R.blk===4||R.blk===5)&&R.team==="h"?1:0;return}R.blk=R.row===0&&!R.upper&&R.u%12<.5?3:R.stand===0&&R.u>R.len-26||R.stand===2&&R.u>R.len-30?1:R.stand===0&&R.u>R.len*.3&&R.u<R.len*.62?2:0;let $=R.blk===3||Math.random()<(R.blk===1?.5:R.stand===1?.4:.15),W=Math.random();R.frame=$?W<.5?4:W<.62?5:W<.67?6:W<.82?7:9:W<.6?0:W<.8?1:W<.88?2:3,R.sy=($?1.75:1.3)*Et(.92,1.06)*(Math.random()<.07?.72:1),R.sx=R.sy/2,wt.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),Et(.85,1.05)],V*4),H.set([R.frame,$?1:.25],V*2),Ae[V]=R.blk===0||R.blk===2&&Math.random()<.5?1:0});let te=new Jt(1,1).translate(0,.5,0);te.setAttribute("aMisc",new li(wt,4)),te.setAttribute("aExtra",new li(H,2)),te.setAttribute("aCheer",new li(Ae,1));let se=ay(oy()),ve=new vi(te,se.mat,rt);ve.frustumCulled=!1,z.add(ve);let ye=new Ye,Je=new Ke,kt=new I,Kt=new he,yt=R=>{oe.forEach((V,$)=>{let W=V.stand===9?V.blk===6&&R<.9?.4:1:R>=.9?R:R*(V.upper?.45:1.5)*(1.25-.7*V.rf)*(V.blk===3?3:1),de=V.r0<W;kt.set(de?V.sx:0,de?V.sy:0,1),ye.compose(Ue(V.x,V.y,V.z),Je,kt),ve.setMatrixAt($,ye)}),ve.instanceMatrix.needsUpdate=!0},Cn=R=>{let V={};return R.getHSL(V),V.s>.45&&V.h>.03&&V.h<.2},ei=(R,V)=>{let $=new he(R),W=new he(V),de=$.clone().lerp(new he("#ffffff"),.55),Re=new he("#d4f52b"),ot=new he("#1a1c22"),dt={h:$.clone().lerp(ot,.55),a:W.clone().lerp(ot,.55)},ut={h:new he(Cn($)?"#39d0ff":"#ff8a1f"),a:new he(Cn(W)?"#39d0ff":"#f2ff3d")},_t=new he("#151515"),Zt=new he("#d9e34a");oe.forEach((ct,rn)=>{let Ft=ct.r1,Qt=qe[Math.floor(ct.r2*qe.length)],on=.66+.38*ct.r2;ve.setColorAt(rn,ct.blk===3?Re:ct.blk===4?dt[ct.team]:ct.blk===5?ut[ct.team]:ct.blk===6?Ft<.3?Zt:qe[[0,1,2,3,4,7][Math.floor(ct.r2*6)]]:ct.blk===7?_t:ct.blk===1?Ft<.45?Kt.copy(W).multiplyScalar(on):Qt:ct.blk===2?Ft<.12?Kt.copy($).multiplyScalar(on):Qt:Ft<.36?Kt.copy($).multiplyScalar(on):Ft<.39?de:Qt)}),ae.uFlagH.value.copy($).lerp(new he("#ffffff"),.1),ae.uFlagA.value.copy(W).lerp(new he("#ffffff"),.1),ve.instanceColor.needsUpdate=!0;let ke=it.map;it.map=Gd(R),ke&&ke.dispose()},Rn={h:"",a:"",full:-1},wi=null,ti=(R,V,$)=>{wi&&(wi.visible=$>=.9),(R!==Rn.h||V!==Rn.a)&&ei(R,V),$!==Rn.full&&yt($),Object.assign(Rn,{h:R,a:V,full:$})},qr=R=>ti(R.ta?R.ta[2].shirt:Rn.h,R.td?R.td[2].shirt:Rn.a,Rn.full);ti(n,s,.93);{let R=[],V=oe.filter(de=>de.stand===1&&de.blk===0&&!de.upper&&de.rf<.85&&de.row>1),$=oe.filter(de=>de.blk===1&&!de.upper&&de.row>1);for(let de=0;de<20&&V.length;de++)R.push({p:V.splice(Math.floor(Math.random()*V.length),1)[0],team:0});for(let de=0;de<7&&$.length;de++)R.push({p:$.splice(Math.floor(Math.random()*$.length),1)[0],team:1});let W=R.map(({p:de,team:Re})=>{let ot=new Jt(1.5,1,6,4),dt=de.stand!==0,ut=dt?[0,0,-1]:[1,0,0];dt&&ot.rotateY(Math.PI/2);let _t=Ue(de.x,de.y,de.z+2.15);return ot.translate(_t.x+ut[0]*.75,_t.y,_t.z+ut[2]*.75),Oe(ot,Math.random()*6.28,2,Re,Math.random()<.4?1:0,ut)});W.length&&(wi=new Ie(Wi(W),_e()),wi.frustumCulled=!1,wi.visible=Rn.full>=.9,z.add(wi))}let Xo=["WATCH THE KICK","FAIR PLAY","OFFSIDE TRAINER","LAW 11","STAY IN LINE"],Yo=["#e3a512","#14306b","#202631","#c21d2f","#0f5f4a"],ji=Xo.map((R,V)=>new Ot({map:cy(Yo[V],R),side:Mt})),Jr=[];{let R=L.getContext("2d");ji.forEach((V,$)=>R.drawImage(V.map.image,$*512,0,512,96)),M.needsUpdate=!0,z.add(new Ie(Wi(re),q))}let Ms=(R,V,$)=>{let W=zn([R[0],R[1],0],[V[0],V[1],0],[V[0],V[1],.9],[R[0],R[1],.9],ji[$%5]);W.userData.i=$,Jr.push(W),z.add(W)},jr=0;for(let R=-31;R<38;R+=6)Ms([Math.min(38,R+6),-5.5],[R,-5.5],jr++);for(let R=-5.5;R<110;R+=6)Ms([38,R+6],[38,R],jr++);let Ks=0,Ko=0,Fc=Ht(128,64,(R,V,$)=>{R.fillStyle="#14181f",R.fillRect(0,0,V,$);for(let W=0;W<2;W++)for(let de=0;de<5;de++){let Re=R.createRadialGradient(12+de*26,16+W*32,1,12+de*26,16+W*32,11);Re.addColorStop(0,"#fffdf2"),Re.addColorStop(.5,"#fff2c8"),Re.addColorStop(1,"rgba(255,240,200,0)"),R.fillStyle=Re,R.fillRect(0,0,V,$)}}),qo=[],E=new Gt,G=new Gt;z.add(E,G);let j=new Ln({transparent:!0,depthWrite:!1,blending:Fi,side:Mt,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vUv; void main(){ float a = pow(vUv.y, 2.2) * .12; gl_FragColor = vec4(1.0, .96, .86, a); }"}),Z=new We({color:"#232832",roughness:.9});for(let[R,V]of[[66,-36],[66,141],[-66,-36],[-66,141]]){let $=new Ie(new hi(.35,.6,40,8),new We({color:"#2a2f3a"}));$.position.copy(Ue(R,V,20)),z.add($);let W=new Ie(new Jt(7,3.5),new Ot({map:Fc}));W.position.copy(Ue(R,V,41)),W.lookAt(Ue(0,52.5,0)),E.add(W);let de=new Ie(new Hn(7,3.5,.5),Z);de.position.copy(Ue(R,V,41)),de.lookAt(Ue(0,52.5,0)),G.add(de);let Re=new Ai(new ci({map:l,blending:Fi,depthWrite:!1,transparent:!0,opacity:.85}));Re.scale.set(36,36,1),Re.position.copy(Ue(R,V,41)),E.add(Re);let ot=new Ie(new Os(34,80,24,1,!0),j),dt=Ue(R,V,41),ut=Ue(R*.15,V<50?14:92,0),_t=ut.clone().sub(dt).normalize();ot.position.copy(dt).addScaledVector(_t,40),ot.quaternion.setFromUnitVectors(new I(0,-1,0),_t),E.add(ot),qo.push(Ue(R,V,41))}let O=new Gt;O.visible=!1,r.add(O);{let R=[];for(let At=-70;At<140;At+=4.2){let $t=Math.abs(Math.sin(At*78.233));R.push([47+$t*4,At,$t])}for(let At=-38;At<47;At+=4.2){let $t=Math.abs(Math.sin(At*51.71));R.push([At,-12-$t*4,$t])}let V=6,$=new vi(new hi(.14,.3,1,7),new We({color:"#4e3a2a",roughness:1}),R.length),W=new vi(new xi(1,12,9),new We({color:"#ffffff",roughness:.95}),R.length*V),de=new Ye,Re=new he,ot=["#5aa34a","#4c9a41","#68b052","#54a04a"],dt=["#2f6b2c","#2a6329","#357230"],ut=new Jn,_t=new Ke,Zt=new Ke,ke=[[0,0,.25,1,1],[.75,.3,-.15,.78,0],[-.7,-.35,-.1,.74,0],[.2,-.8,-.3,.66,0],[-.3,.8,-.25,.62,0],[0,0,.95,.62,1]];R.forEach(([At,$t,di],Xn)=>{let pi=Xn%5===2,Nc=(pi?4.6:2.6)+di*1.3,Zr=(pi?2.6:1.8)+di,Op=Nc+Zr*.55;ut.set((di-.5)*.14,0,Math.sin(Xn*3.7)*.07),_t.setFromEuler(ut),de.compose(Ue(At,$t,Nc/2),_t,new I(1,Nc,1)),$.setMatrixAt(Xn,de),ke.forEach(([Hp,zp,Gp,Qp,Vp],Zo)=>{let kc=Zr*Qp;de.compose(Ue(At+Hp*Zr*.6,$t+zp*Zr*.6,Op+Gp*Zr*.6),Zt,new I(kc,kc*.82,kc)),W.setMatrixAt(Xn*V+Zo,de),W.setColorAt(Xn*V+Zo,Re.set(Vp?ot[(Xn+Zo)%ot.length]:dt[(Xn+Zo)%dt.length]))})}),W.receiveShadow=!0,O.add($,W);let ct=new vi(new Hn(1,1,1),new We({color:"#2b5a27",roughness:1}),100),rn=0;for(let At=-70;At<140&&rn<100;At+=2.1){let $t=Math.abs(Math.sin(At*12.9)),di=1.1+$t*.5;de.compose(Ue(40.5+$t*.3,At,di/2),Zt,new I(2.3,di,1.4+$t*.4)),ct.setMatrixAt(rn++,de)}ct.count=rn,O.add(ct);let Ft=Ht(1024,128,(At,$t,di)=>{At.fillStyle="#35603f",At.beginPath(),At.moveTo(0,di);let Xn=70;for(let pi=0;pi<=$t;pi+=8)Xn+=(Math.random()-.5)*16,Xn=Math.max(28,Math.min(96,Xn)),At.lineTo(pi,Xn);At.lineTo($t,di),At.closePath(),At.fill(),At.fillStyle="rgba(0,0,0,.14)";for(let pi=0;pi<$t;pi+=14)At.fillRect(pi,36,7,di)},{repeat:[5,1]}),Qt=new Ot({map:Ft,transparent:!0,opacity:.92,side:Mt,depthWrite:!1}),on=new Ie(new Jt(900,18),Qt);on.position.copy(Ue(200,45,8)),O.add(on);let Wn=new Ie(new Jt(700,16),Qt);Wn.position.copy(Ue(60,-180,7)),Wn.rotation.y=Math.PI/2,O.add(Wn);let Es=new Ie(new Jt(700,16),Qt);Es.position.copy(Ue(60,262,7)),Es.rotation.y=Math.PI/2,O.add(Es);let bi=new vi(new hi(.03,.03,1.2,5),new We({color:"#c8ccd0"}),74),Jo=0;for(let At=-80;At<140;At+=3)de.compose(Ue(37.5,At,.6),new Ke,new I(1,1,1)),bi.setMatrixAt(Jo++,de);O.add(bi);let jo=new hs(new Rt().setFromPoints([Ue(37.5,-80,1.2),Ue(37.5,140,1.2)]),new ls({color:"#d8dce0",transparent:!0,opacity:.7}));O.add(jo);let Ts=new Ie(new Hn(3,2,3),new We({color:"#1f5fd6",roughness:.8}));Ts.position.copy(Ue(41.5,30,1)),Ts.castShadow=!0,b.push(Ts),O.add(Ts);let qs=new Ie(new Os(2.4,1.2,4),new We({color:"#2a6ae0",roughness:.8}));qs.position.copy(Ue(41.5,30,2.6)),qs.rotation.y=Math.PI/4,O.add(qs)}let le=new nc("#c4d0e6","#1e3a22",.6);i.add(le);let fe=new ms("#fff4dc",1.7);fe.position.copy(Ue(66,-36,41)),fe.target.position.copy(Ue(0,20,0)),i.add(fe,fe.target),fe.castShadow=!0,fe.shadow.mapSize.set(2048,2048),fe.shadow.bias=-4e-4,fe.shadow.normalBias=.04;{let R=fe.shadow.camera;R.left=-50,R.right=50,R.top=48,R.bottom=-48,R.near=10,R.far=190,R.updateProjectionMatrix()}let Me=new ms("#eef0ff",1);Me.position.copy(Ue(-66,141,41)),Me.target.position.copy(Ue(0,30,0)),i.add(Me,Me.target);let be=new ms("#fff4dc",.55);be.position.copy(Ue(-66,-36,41)),be.target.position.copy(Ue(0,10,0)),i.add(be,be.target);for(let R of[Me,be]){R.shadow.mapSize.set(1536,1536),R.shadow.bias=-5e-4,R.shadow.normalBias=.04;let V=R.shadow.camera;V.left=-50,V.right=50,V.top=48,V.bottom=-48,V.near=10,V.far=190,V.updateProjectionMatrix()}let Ne={v:new I,M:new Ye,H:54},je=(R,V)=>{let $=R.shadow.camera;$.position.copy(R.position),$.lookAt(R.target.position),$.updateMatrixWorld(!0),Ne.M.copy($.matrixWorld).invert();let W=1e9,de=-1e9,Re=Math.max(-6,V-45),ot=Math.min(111,V+45);for(let[_t,Zt,ke]of[[-34,Re,0],[34,Re,0],[-34,ot,0],[34,ot,0],[-34,Re,3],[34,Re,3],[-34,ot,3],[34,ot,3]])Ne.v.copy(Ue(_t,Zt,ke)).applyMatrix4(Ne.M),W=Math.min(W,Ne.v.y),de=Math.max(de,Ne.v.y);let dt=Ne.H/R.shadow.mapSize.y,ut=Math.round((W+de)/2/dt)*dt;$.bottom=ut-Ne.H/2,$.top=ut+Ne.H/2,$.updateProjectionMatrix()},Pe=R=>{for(let V of[fe,Me,be])V.castShadow&&je(V,R)};i.fog=new Wa("#0b0f18",90,420);let ht=dy(),mt={venue:"",wx:""},St=R=>{let V=R.venue||"night",$=R.wx||"clear";if(ti(R.ta?R.ta[2].shirt:Rn.h,R.td?R.td[2].shirt:Rn.a,V==="half"?.35:.93),V===mt.venue&&$===mt.wx)return mt.exposure;Object.assign(mt,{venue:V,wx:$});let W=py(V,$),de=W.sky[1]||Xh(W.sky[2],W.sky[0],.35);if(o.top.value.set(W.sky[0]),o.mid.value.set(de),o.bot.value.set(W.sky[2]),o.uCl.value.set(...W.cl.slice(0,4)),o.uRelief.value=W.cl[4],o.uClLit.value.set(W.clLit),o.uClDark.value.set(W.clDark),o.uGlow.value.set(W.glow),o.uStars.value=W.stars?1:0,o.uSunOn.value=W.sun?1:0,o.uSunCol.value.set(W.sunCol),Me.castShadow=be.castShadow=W.floods&&zt.high,z.visible=W.stands,O.visible=W.park,E.visible=W.floods,G.visible=!W.floods,le.color.set(W.hemi[0]),le.groundColor.set(W.hemi[1]),le.intensity=W.hemi[2],fe.color.set(W.key[0]),fe.intensity=W.key[1],fe.position.copy(Ue(...W.key[2])),fe.target.position.copy(Ue(...W.key[3])),fe.target.updateMatrixWorld(),Me.color.set(W.key2[0]),Me.intensity=W.key2[1],be.color.set(W.key3[0]),be.intensity=W.key3[1],i.fog.color.set(W.fog[0]),i.fog.near=W.fog[1],i.fog.far=W.fog[2],h.visible=W.sun,W.sun){let Re=Ue(...W.key[2]).sub(Ue(...W.key[3])).normalize();o.uSun.value.copy(Re),h.position.copy(Re.multiplyScalar(640)).add(new I(0,-40,0)),h.material.color.set(W.sunCol),h.scale.setScalar($==="dusk"?220:140),u.position.copy(h.position),u.material.color.set(W.sunCol),u.scale.setScalar($==="dusk"?640:420)}return u.visible=W.sun,g.color.set(W.grass),m.material.color.set(W.park?"#3a6e33":W.grass),x.roughness=W.wet?.6:1,g.roughness=W.wet?.8:.95,Wd.value=W.spec,ht.visible=W.rain,pc.uSunE.value.set(W.key[2][0]-W.key[3][0],W.key[2][1]-W.key[3][1],W.key[2][2]-W.key[3][2]).normalize(),pc.uLit.value.set(W.night?1:0,W.rain&&!W.night?1:0,$==="dusk"&&!W.night?.62:.7),st.uRoof.value.set(W.night?.3:$==="dusk"?.42:W.rain?.55:.62,W.night?1.6:0),mt.rim=W.rim,mt.exposure=W.exposure},Xt=null,vt=0,Ce="",Pn=-1,xt=R=>{Ce=R,Pn=-1},Un=(R,V)=>{V!=null&&Pe(V),Ce&&Pn<0&&(Pn=R);let $=Ce?R-Pn:-1;if(se.U.uGoalT.value=Ce==="goal"?$:-1,se.U.uMissT.value=Ce==="miss"?$:-1,$>7&&(Ce=""),R-Ko>6&&(Ko=R,Ks++,M.offset.x=Ks%5/5,Jr.forEach(W=>W.material=ji[(W.userData.i+Ks)%5])),Xt&&R-vt>.07&&(Xt.visible=!1,Xt=null),!Xt&&E.visible&&z.visible&&Math.random()<.008){let W=Ee[Math.floor(Math.random()*Ee.length)];W&&(Rn.full>=.9||W.ph.r<.4)&&(Xt=W,Xt.visible=!0,vt=R)}ht.visible&&(ht.material.uniforms.t.value=R),se.U.uTime.value=R,o.uTime.value=R,ae.uTime.value=R,ae.uGoalT.value=se.U.uGoalT.value},Mi=my(r),zt={high:!0,sshadow:!0},bs=(R,V)=>{R.shadow.mapSize.x!==V&&(R.shadow.mapSize.set(V,V),R.shadow.map&&(R.shadow.map.dispose(),R.shadow.map=null))},Lt=R=>{Object.assign(zt,R),bs(fe,zt.high?(zt.mapPx||0)>=2400?4096:(zt.mapPx||0)>=900?3072:2048:1024),Me.castShadow=be.castShadow=E.visible&&zt.high,se.U.uMove.value=zt.high?1:0,C.visible=zt.high,Vd.value=zt.high?1:0,R.sat!=null&&(Yh.value=R.sat);for(let V of Mi.bars.concat(b))V.castShadow=zt.sshadow};return St(e),{group:r,goal:Mi,lights:qo,recolor:qr,setVenue:St,tick:Un,rain:ht,setFlashes:R=>{Ee.length=0,Ee.push(...R)},setGfx:Lt,key:fe,uSat:Yh,react:xt,view:R=>{X.uViewH.value=R},get venue(){return mt.venue},get rim(){return mt.rim}}}function my(i){let e=new We({color:"#f8f8f8",roughness:.4}),t=.06,n=[],s=(v,C,b=t)=>{let T=Ue(...v),D=Ue(...C),w=T.distanceTo(D),y=new Ie(new hi(b,b,w,10),e);return y.position.copy(T).add(D).multiplyScalar(.5),y.quaternion.setFromUnitVectors(new I(0,1,0),D.clone().sub(T).normalize()),y.castShadow=y.receiveShadow=!0,i.add(y),n.push(y),y};s([-3.66,0,0],[-3.66,0,2.5]),s([3.66,0,0],[3.66,0,2.5]),s([-3.72,0,2.44],[3.72,0,2.44]),s([-3.66,-2,0],[-3.66,-1.6,2.2],.035),s([3.66,-2,0],[3.66,-1.6,2.2],.035),s([-3.66,-1.6,2.2],[3.66,-1.6,2.2],.03),s([-3.66,-2,0],[3.66,-2,0],.03),s([-3.66,0,2.44],[-3.66,-1.6,2.2],.03),s([3.66,0,2.44],[3.66,-1.6,2.2],.03);let r=[],o=[],a=(v,C)=>{r.push(v,C)},c=24,l=8,h=6,u=(v,C)=>[v,-2+.4*C,2.2*C];for(let v=0;v<=c;v++){let C=-3.66+7.32*v/c;for(let b=0;b<l;b++)a(u(C,b/l),u(C,(b+1)/l))}for(let v=0;v<=l;v++)for(let C=0;C<c;C++)a(u(-3.66+7.32*C/c,v/l),u(-3.66+7.32*(C+1)/c,v/l));let f=(v,C)=>[v,-1.6*C,2.44-.24*C];for(let v=0;v<=c;v++){let C=-3.66+7.32*v/c;for(let b=0;b<h;b++)a(f(C,b/h),f(C,(b+1)/h))}for(let v=1;v<h;v++)for(let C=0;C<c;C++)a(f(-3.66+7.32*C/c,v/h),f(-3.66+7.32*(C+1)/c,v/h));let d=6,g=8,A=(v,C,b)=>[v,-2*C+.4*C*b,b*(2.44-.24*C)];for(let v of[-3.66,3.66]){for(let C=1;C<=d;C++){let b=C/d;for(let T=0;T<g;T++)a(A(v,b,T/g),A(v,b,(T+1)/g))}for(let C=1;C<=g;C++){let b=C/g;for(let T=0;T<d;T++)a(A(v,T/d,b),A(v,(T+1)/d,b))}}let m=new Float32Array(r.length*3);r.forEach((v,C)=>{let b=Ue(...v);m[C*3]=b.x,m[C*3+1]=b.y,m[C*3+2]=b.z,o.push(v)});let p=new Rt;p.setAttribute("position",new Dt(m,3));let x=new ks(p,new ls({color:"#ffffff",transparent:!0,opacity:.32,depthWrite:!1}));return i.add(x),{net:x,billow:(v,C,b)=>{let T=p.attributes.position.array;for(let D=0;D<o.length;D++){let w=o[D];if(w[1]>-1.59||w[1]<-2.01)continue;let y=v?v*Math.exp(-(((w[0]-C)/1.4)**2)-((w[2]-b)/1.1)**2):0,P=Ue(w[0],w[1]-y,w[2]);T[D*3]=P.x,T[D*3+1]=P.y,T[D*3+2]=P.z}p.attributes.position.needsUpdate=!0,x.material.opacity=v?.45:.32},bars:n}}var dc=[1,1.25,1.5,2,2.5,3];function qh(i,e){let t=Math.max(0,dc.filter(s=>s<=Math.max(1,e||1)+.01).length-1),n=dc.findIndex(s=>Math.abs(s-(i||0))<.01);return n<0&&(n=dc.indexOf(2)),n=Math.min(n,t),{i:n,top:t,cap:t,floor:0,lite:!1,n:0,t:0,skip:0,down:null,helped:!1,last:null,get pr(){return dc[this.i]},tick(s){if(!(!(s>0)||s>1.2)){if(this.skip<1.5){this.skip+=s;return}this.n++,this.t+=s}},next(){let s=this.t>=2&&this.n>=6?this.n/this.t:null;if(this.n=0,this.t=0,this.skip=0,s==null)return!1;this.last=s;let r=this.i,o=this.lite;if(this.down){let a=this.down;if(this.down=null,s<a.fps*1.1)return this.i=a.from,this.floor=a.from,this.cap=a.cap,this.i!==r;this.helped=!0}return s<40&&this.i>this.floor?(this.down={from:this.i,fps:s,cap:this.cap},this.cap=this.i-1,this.i--):s<30&&this.i===0&&(this.helped||this.top===0)?this.lite=!0:s>=55&&this.i<this.cap&&this.i++,this.i!==r||this.lite!==o}}}var Ro=class extends Qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=gs.extractUrlBase(e);o=gs.resolveURL(l,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new bo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===jd){try{o[ft.KHR_BINARY_GLTF]=new Au(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new bu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:o[u]=new eu;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[u]=new vu(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[u]=new xu;break;case ft.KHR_MESH_QUANTIZATION:o[u]=new yu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function gy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$h=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new he(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],un);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ms(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new rc(h),l.distance=u;break;case"spot":l=new sc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Xi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},eu=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let s=[];e.color=new he(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],un),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}},tu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},nu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(a,a)}return Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new he(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],un)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new he().setRGB(a[0],a[1],a[2],un),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new he().setRGB(a[0],a[1],a[2],un),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Vt)),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},du=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},pu=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},mu=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},gu=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Zn.TRIANGLES&&l.mode!==Zn.TRIANGLE_STRIP&&l.mode!==Zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let A=new Ye,m=new I,p=new Ke,x=new I(1,1,1),_=new vi(g.geometry,g.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&x.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,A.compose(m,p,x));for(let v in c)if(v==="_COLOR_0"){let C=c[v];_.instanceColor=new li(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);Bt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},jd="glTF",Co=12,Yd={JSON:1313821514,BIN:5130562},Au=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Co,r=new DataView(e,Co),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Yd.JSON){let l=new Uint8Array(e,Co+o,a);this.content=n.decode(l)}else if(c===Yd.BIN){let l=Co+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=wu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=wu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=kr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let A=d.attributes[g],m=c[g];m!==void 0&&(A.normalized=m)}u(d)},a,l,un,f)})})}},xu=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},yu=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},mc=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,A=g-l,m=-2*d+3*f,p=d-f,x=1-m,_=p-f+u;for(let v=0;v!==a;v++){let C=o[A+v+a],b=o[A+v+c]*h,T=o[g+v+a],D=o[g+v]*h;r[v]=x*C+_*b+m*T+p*D}return r}},Ay=new Ke,_u=class extends mc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ay.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kd={9728:yn,9729:vn,9984:Ih,9985:fo,9986:mr,9987:Kn},qd={33071:Di,33648:vo,10497:bn},Jh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vy={CUBICSPLINE:void 0,LINEAR:Sr,STEP:Tr},jh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new We({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),i.DefaultMaterial}function Hs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function _y(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wy(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zh(t.attributes):e=i.indices+":"+Zh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Zh(i.targets[n]);return e}function Zh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function My(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var by=new Ye,bu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Vi(this.options.manager):this.textureLoader=new oc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Hs(r,a,s),Xi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Jh[s.type],a=kr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Dt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Jh[s.type],l=kr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,A,m;if(d&&d!==u){let p=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(x);_||(A=new l(a,p*d,s.count*d/h),_=new Dr(A,d/h),t.cache.add(x,_)),m=new Ns(_,c,f%d/h,g)}else a===null?A=new l(s.count*c):A=new l(a,f,s.count*c),m=new Dt(A,c,g);if(s.sparse!==void 0){let p=Jh.SCALAR,x=kr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,C=new x(o[1],_,s.sparse.count*p),b=new l(o[2],v,s.sparse.count*c);a!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,D=C.length;T<D;T++){let w=C[T];if(m.setX(w,b[T*c]),c>=2&&m.setY(w,b[T*c+1]),c>=3&&m.setZ(w,b[T*c+2]),c>=4&&m.setW(w,b[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Kd[f.magFilter]||vn,h.minFilter=Kd[f.minFilter]||Kn,h.wrapS=qd[f.wrapS]||bn,h.wrapT=qd[f.wrapT]||bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==yn&&h.minFilter!==vn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(A){let m=new hn(A);m.needsUpdate=!0,f(m)}),t.load(gs.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Xi(u,o),u.userData.mimeType=o.mimeType||My(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Mo,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ls,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return We}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ft.KHR_MATERIALS_UNLIT]){let u=s[ft.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new he(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],un),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mt);let h=r.alphaMode||jh.OPAQUE;if(h===jh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===jh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ot&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ot&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ot){let u=r.emissiveFactor;a.emissive=new he().setRGB(u[0],u[1],u[2],un)}return r.emissiveTexture!==void 0&&o!==Ot&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Xi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Hs(s,u,r),u})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Jd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=wy(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Jd(new Rt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?xy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let A=h[d],m=o[d],p,x=l[d];if(m.mode===Zn.TRIANGLES||m.mode===Zn.TRIANGLE_STRIP||m.mode===Zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Br(A,x):new Ie(A,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Zn.TRIANGLE_STRIP?p.geometry=Qh(p.geometry,cc):m.mode===Zn.TRIANGLE_FAN&&(p.geometry=Qh(p.geometry,So));else if(m.mode===Zn.LINES)p=new ks(A,x);else if(m.mode===Zn.LINE_STRIP)p=new hs(A,x);else if(m.mode===Zn.LINE_LOOP)p=new Ja(A,x);else if(m.mode===Zn.POINTS)p=new ja(A,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&_y(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Xi(p,r),m.extensions&&Hs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Hs(s,u[0],r),u[0];let f=new Gt;r.extensions&&Hs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(Pd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ir(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ye;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ya(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],A=d.target,m=A.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;A.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(A))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],A=u[3],m=u[4],p=[];for(let x=0,_=f.length;x<_;x++){let v=f[x],C=d[x],b=g[x],T=A[x],D=m[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let w=n._createAnimationTracks(v,C,b,T,D);if(w)for(let y=0;y<w.length;y++)p.push(w[y])}return new tc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,by)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new wo:l.length>1?h=new Gt:l.length===1?h=l[0]:h=new Bt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Xi(h,r),r.extensions&&Hs(n,h,r),r.matrix!==void 0){let u=new Ye;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Gt;n.name&&(r.name=s.createUniqueName(n.name)),Xi(r,n),n.extensions&&Hs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof In||f instanceof hn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];As[r.path]===As.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(As[r.path]){case As.weights:l=Hi;break;case As.rotation:l=zi;break;case As.position:case As.scale:l=Gi;break;default:switch(n.itemSize){case 1:l=Hi;break;case 2:case 3:default:l=Gi;break}break}let h=s.interpolation!==void 0?vy[s.interpolation]:Sr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+As[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Mu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof zi?_u:mc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ey(i,e,t){let n=e.attributes,s=new qn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=Mu(kr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let A=Mu(kr[f.componentType]);c.multiplyScalar(A)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new On;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Jd(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=wu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return pt.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Xi(i,e),Ey(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?yy(i,e.targets,t):i})}function Zd(i){let e=new Map,t=new Map,n=i.clone();return $d(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function $d(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)$d(i.children[n],e.children[n],t)}var tp=["hipL","hipR","kneeL","kneeR","ankleL","ankleR","toeL","toeR","spine1","spine2","chest","neck","headTop","shL","shR","elbL","elbR","wrL","wrR","handL","handR"],np={walk:{n:36,stride:1.408,v:1.261,ank:.0747,d:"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"},jog:{n:36,stride:2.303,v:2.879,ank:.1009,d:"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"},run:{n:36,stride:2.905,v:4.1,ank:.0892,d:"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"}},Eu={};function ep(i){let e=np[i];if(!e)return null;let t=Uint8Array.from(atob(e.d),o=>o.charCodeAt(0)),n=new DataView(t.buffer),s=tp.length+1,r=new Float32Array(e.n*s*3);for(let o=0,a=0;o<e.n;o++){let c=o*s*3;for(let l=0;l<3;l++)r[c+l]=n.getInt16(a+l*2,!0)/1e3;a+=6;for(let l=1;l<s;l++){for(let h=0;h<3;h++)r[c+l*3+h]=r[c+h]+n.getInt16(a+h*2,!0)/1e3;a+=6}}return Eu[i]={n:e.n,F:r,NJ:s,stride:e.stride,v:e.v,ank:e.ank}}var Gn={joints:["pelvis",...tp],cycles:Object.keys(np),cyc:i=>Eu[i]||ep(i),cycle(i,e,t,n=1){let s=Eu[i]||ep(i);if(!s)return null;e=(e%1+1)%1;let r=e*s.n,o=Math.floor(r)%s.n,a=(o+1)%s.n,c=r-Math.floor(r),l=s.NJ,h=s.F;t=t||{};for(let u=0;u<l;u++){let f=o*l*3+u*3,d=a*l*3+u*3,g=t[Gn.joints[u]]||(t[Gn.joints[u]]=[0,0,0]);for(let A=0;A<3;A++){let m=(h[f+A]*(1-c)+h[d+A]*c)*n;g[A]=n===1?m:g[A]+m}}return t}};var Yi={uHC:{value:0},uRim:{value:0},uRimCol:{value:new he("#d6e2ff")},uGround:{value:1}},Sy=.8701,Cy=!(typeof location<"u"&&/[?&]run=arms\b/.test(location.search)),Qn=Math.PI/180,nt=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),ip=(i,e,t)=>({x:i.x+(e.x-i.x)*t,y:i.y+(e.y-i.y)*t}),Po=new URL(".",import.meta.url).href,Tu=null,Su=null;function ap(i,e){let t=new Ro,n=s=>new Promise((r,o)=>t.load(Po+s,r,void 0,o));return Tu=Tu||(async()=>{let s=new Vi,[r,o,a]=await Promise.all([n("human_m.glb"),s.loadAsync(Po+"skinmask.png"),s.loadAsync(Po+"skinmask2.png")]);for(let c of[o,a])c.colorSpace=cn,c.flipY=!1,c.anisotropy=4;return{man:r,fem:null,mask:o,mask2:a,hairTex:Yy()}})(),Tu.then(async s=>(i&&!s.fem&&(Su=Su||n("human_f.glb").catch(()=>null),s.fem=await Su),e&&(s.pro=await Ry(),s.pro.mode=e==="one"?"one":"all"),s))}var gc=["short01","short02","short04","afro01"],Cu=null;function Ry(){return Cu=Cu||(async()=>{let i=new Ro,e=new Vi,t=g=>new Promise((A,m)=>i.load(Po+"pro/"+g,A,void 0,m)),n=async(g,A)=>{let m=await e.loadAsync(Po+"pro/"+g);return m.flipY=!1,m.colorSpace=cn,m.anisotropy=8,A&&(m.wrapS=m.wrapT=bn),m},s=g=>{let A=null;return g.scene.traverse(m=>{m.isMesh&&!A&&(A=m.geometry)}),A},[r,o,a,c,l,h,u,...f]=await Promise.all([n("skin_light.webp"),n("skin_dark.webp"),n("fabric.webp",!0),t("brow.glb"),t("lash.glb"),n("brow.webp"),n("lash.webp"),...gc.map(g=>t("hair_"+g+".glb")),...gc.map(g=>n("hair_"+g+".webp",!0))]),d={};return gc.forEach((g,A)=>{d[g]={geo:s(f[A]),tex:f[gc.length+A]}}),{skin:[r,o],fabric:a,brow:{geo:s(c),tex:h},lash:{geo:s(l),tex:u},hair:d,env:null,mode:"one"}})(),Cu}function cp(i){let e=new Lr(i);e.compileEquirectangularShader();let t=s=>{let a=new Float32Array(131072),c=s?[[40,26],[-40,26],[140,26],[-140,26]]:[[55,48]];for(let u=0;u<128;u++)for(let f=0;f<256;f++){let d=(f/256-.5)*2*Math.PI,g=(.5-(u+.5)/128)*Math.PI,A;if(g>0){let p=Math.min(1,g/(Math.PI/2));A=s?[.014+.012*(1-p),.018+.014*(1-p),.034+.026*(1-p)]:[.26+.5*(1-p),.45+.4*(1-p),.9+.1*(1-p)]}else if(g>-6*Qn){let p=.7+.3*Math.sin(g*600);A=s?[.05*p,.05*p,.065*p]:[.3*p,.31*p,.35*p]}else{let x=1-.45*Math.min(1,-g/(Math.PI/2));A=s?[.06*x,.13*x,.05*x]:[.17*x,.34*x,.12*x]}for(let[p,x]of c){let _=p*Qn,v=x*Qn,C=Math.atan2(Math.sin(d-_),Math.cos(d-_)),b=Math.hypot(C*Math.cos(g),g-v),T=Math.exp(-(b*b)/(2*.028*.028))*(s?9:7),D=Math.exp(-b/.22)*(s?.25:.35);A=[A[0]+T+D,A[1]+T*.97+D*.95,A[2]+T*.9+D*.85]}let m=(u*256+f)*4;a[m]=A[0],a[m+1]=A[1],a[m+2]=A[2],a[m+3]=1}let l=new Oi(a,256,128,xn,kn);l.mapping=Ao,l.colorSpace=un,l.needsUpdate=!0;let h=e.fromEquirectangular(l);return l.dispose(),h.texture},n={day:t(!1),night:t(!0)};return e.dispose(),n}var Py=/^(upperarm|lowerarm|hand|index|middle|pinky|ring|thumb)/,Iy=/^(hand|index|middle|pinky|ring|thumb)/,Ac=[["walk",1.261],["jog",2.879],["run",4.1]];function Ly(i){let e=i.replace(/_(l|r)$/,"");return e==="Head"||e==="neck_01"?8:/^spine|^clavicle/.test(e)?1:e==="upperarm"?2:e==="lowerarm"?3:Iy.test(e)?9:e==="pelvis"?4:e==="thigh"?5:e==="calf"?6:e==="foot"||e==="ball"?7:1}function Dy(i,e,t){if(e===2||e===3||e===9)return 0;let n=t.uCut.value,s=t.uHip.value,r=t.uNeck.value,o=t.uLong.value>.5,a=h=>Math.min(1,Math.max(0,h)),c=e===8?i.y<r+.012-Math.max(0,i.z)*.6?1:0:e===1||e===4?i.y>s+n.x?1:2:e===5?i.y>s-n.y||o?2:0:e===6?i.y<t.uAnkle.value+.06?4:i.y>t.uKnee.value-n.z&&!o?0:3:e===7?i.y<t.uAnkle.value+.06?4:3:1,l=c===1||c===6?.012:c===2?.009:c===3?.003:c===4||c===5?.006:0;return c===1&&(e===1||e===4)&&(l+=.006*a(1-(i.y-s-n.x)/.05)),c===2&&e===5&&(l+=.004*a(1-(i.y-(s-n.y))/.04)),c===1?l*a((r-.03-i.y)/.06):l}var sp=`
uniform vec3 uShirt, uShirt2, uShorts, uSocks, uBoot, uSkin, uHair, uTrim, uBand, uGlove, uLip, uScalp, uShortsTrim, uSockTrim; uniform float uPat, uLs, uGk, uScalpW, uLong, uHC, uRim; uniform vec3 uRimCol; uniform vec3 uSole, uBootAcc; uniform float uFootY, uHeelZ, uToeZ, uFootX; uniform vec4 uCut; uniform float uArmW, uCapt;   // uCut: shirt hem below the hips, shorts length, sock top below the knee, sleeve length (v143)
uniform float uHip, uKnee, uAnkle, uNeck, uHipX, uHipZ, uTorZ, uHairH, uBeardW, uBrowW, uBrowT; uniform vec3 uSh, uArm, uBrow, uBeard; uniform sampler2D uMask, uMask2;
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
  return 0.0; }`,By=`
/* smooth edges (v177, the owner, 18 Dec 2026: zoomed in, the kit's lines were jagged stairs). Every stripe, trim, hem and garment edge below was a
   hard step chosen per pixel, so it came out in stairs and crawled as the player moved. Now each edge is drawn over one pixel: kPxW is how far a
   pixel reaches over the body, in rest metres, set per fragment from the screen slope of the rest position before the kit colour is chosen;
   kAA is how much of a pixel lies on the near side of an edge, kBand how much of it a stripe covers, so a stripe finer than a pixel fades to its
   share instead of flickering. Close up the edges stay crisp: the blend is never wider than one pixel. */
float kPxW = .001;
float kAA(float d){ return clamp(.5 - d / kPxW, 0.0, 1.0); }
float kBand(float x, float hw){ float h = .5 * kPxW; return clamp((min(x + h, hw) - max(x - h, -hw)) / kPxW, 0.0, 1.0); }
/* a modern boot, cut on the foot's rest bounds: a sole plate, a heel counter and a stripe sweeping up from the toe in the accent colour,
   laces on the instep, a knit collar at the top, a darker toe. The rest is the boot colour, glossy (v142) */
vec3 bootColor(vec3 r){
  float yS = r.y - uFootY, zl = max(uToeZ - uHeelZ, .01), zf = clamp((r.z - uHeelZ) / zl, 0.0, 1.0), ax = abs(abs(r.x) - uFootX);
  vec3 c = uBoot;
  float sw = yS - (.052 - .024 * zf), hw = .005 + .007 * zf, inZ = kAA((.1 - zf) * zl) * kAA((zf - .92) * zl);   // a bold stripe, thick and low at the toe box, thinning as it sweeps up toward the heel
  c = mix(c, uBootAcc, kBand(sw, hw + .004) * inZ); c = mix(c, uSole, kBand(sw, hw) * inZ);
  if (r.y > uAnkle - .03 && zf > .4 && zf < .78 && ax < .014) c *= mix(1.0, .82, kBand(mod(r.z - uHeelZ + .006, .018) - .009, .003));   // laces across the instep
  float kn = .06 * clamp(1.0 - kPxW / .0035, 0.0, 1.0);   // the knit's ribs fade out before they are finer than a pixel
  c = mix(c, c * .8 * (1.0 + kn * sin((r.y - uAnkle) * 900.0)), kAA(uAnkle + .012 - r.y));   // the ribbed knit collar above the ankle
  c *= mix(1.0, .92, kAA((.9 - zf) * zl));   // the toe box
  vec3 so = uSole;   // the sole plate, thick, wrapping up over the toe as a bumper, with the stud bases seen from under the boot
  if (yS < .005){ vec2 q = vec2(ax, r.z - uHeelZ); float sd = min(min(length(q - vec2(.016, .03)), length(q - vec2(.024, .13))), min(length(q - vec2(.03, .165)), length(q - vec2(.022, .20))));
    so = mix(so, uBootAcc, kAA(sd - .006)); }
  return mix(c, so, kAA(yS - .016 - .012 * smoothstep(.84, 1.0, zf)));
}
vec3 kitColor0(int part){
  vec3 r = vRest; float pat = uHC > .5 ? 0.0 : uPat;   // high contrast: every shirt solid
  if (part == 0) return uSkin; if (part == 5) return uGlove; if (part == 4) return bootColor(r); if (part == 6) return uGk > .5 ? uShirt : uShirt2;
  if (part == 3) return mix(uSocks, uSockTrim, kBand(r.y - uKnee + .145, .015));
  if (part == 2){ vec3 sc = mix(uShorts, uShortsTrim, kBand(r.z - uHipZ, .012) * kAA(uHipX - abs(r.x)) * kAA(r.y - uHip - .03));   // a stripe down the side seam, 2.4 cm wide (v177: it went by left-right and spread into a panel on the hip)
    if (uLong < .5) sc *= mix(1.0, .8, kAA(r.y - (uHip - uCut.y + .012)));   // a stitched hem
    return sc * mix(.68, 1.0, clamp((uHip + uCut.x - r.y) / .035, 0.0, 1.0)); }   // the shirt hem shades the top of the shorts
  vec3 c = uShirt;
  // v177: stripes go by the angle round the trunk, not by left and right. From the touchline the AR sees players side on, where left-right
  // barely changes, so a pinstripe or a stripe drawn by it smeared into a broad blob down the side (the owner's screenshot). Now each keeps its width all the way round
  float az = atan(r.x / .16, (r.z - uTorZ) / .11);
  if (pat == 1.0) c = mix(c, uTrim, kBand((mod((r.y - uHip - .05) / .11 - .5, 2.0) - 1.0) * .11, .055));   // hoops 11 cm deep
  else if (pat == 2.0) c = mix(c, uShirt2, kBand((mod(az * 1.9099 + .5, 2.0) - 1.0) * .0838, .0419));   // 12 stripes round, 8.4 cm wide at the front
  else if (pat == 3.0) c = mix(c, uTrim, kBand((fract(az * 2.8648 + .5) - .5) * .0559, .006));   // 18 pinstripes round, 1.2 cm wide
  else if (pat == 4.0) c = mix(c, uTrim, kBand((az * .16 * .9 + (r.y - (uNeck - .25)) * .6) / 1.08, .05 / 1.08) * kAA((abs(az) - 1.45) * .11));   // a sash across the front
  if (uHC < .5 && pat != 1.0) c = mix(c, uBand, kBand(r.y - uNeck + .275, .035) * kAA(.02 - r.z));
  float vn = r.y - (uNeck - .055); c = mix(c, uTrim, kBand(abs(r.x) - (.01 + .045 * clamp(vn / .055, 0.0, 1.0)), .01) * kAA(-vn) * kAA(.01 - r.z));   // a V of trim along the neckline
  if (int(vGroup + .5) == 2){ float t = dot(vec3(abs(r.x), r.y, r.z) - uSh, uArm); c = mix(c, uTrim, kBand(t - uCut.w + .015, .01)); if (uCapt > .5) c = mix(c, vec3(1.0, .82, .12), kBand(t - .046, .016)); }   // the sleeve trim, and the captain's armband
  c *= mix(1.0, .88, kAA(r.y - uHip - .12) * kAA(abs(r.x) - .2) * kAA(r.z + .03));
  if (int(vGroup + .5) == 1 || int(vGroup + .5) == 4) c *= mix(1.0, .74, kAA(r.y - (uHip + uCut.x + .012)));   // a stitched hem
  return c;
}
/* how far a fragment is from the edge of its garment (the neckline, the shirt hem, the sleeve end, the shorts hem, the sock top, the boot collar),
   in rest metres, and the part over that edge, or -1. Keep in step with kitPart */
int kitEdge(vec3 r, float g, int p, out float d){
  int gi = int(g + .5); d = 1.0;
  if (gi == 8){ d = abs(uNeck + .012 - max(0.0, r.z) * .6 - r.y); return p == 1 ? 0 : 1; }
  if (gi == 1 || gi == 4){ d = abs(r.y - uHip - uCut.x); return p == 1 ? 2 : 1; }
  if (gi == 2){ if (uLs > .5 || uGk > .5) return -1; d = abs(dot(vec3(abs(r.x), r.y, r.z) - uSh, uArm) - uCut.w); return p == 1 ? 0 : 1; }
  if (gi == 5){ if (uLong > .5) return -1; d = abs(r.y - uHip + uCut.y); return p == 2 ? 0 : 2; }
  if (gi == 6){ float a = abs(r.y - uAnkle - .06), b = uLong > .5 ? 9.0 : abs(r.y - uKnee + uCut.z); if (a < b){ d = a; return p == 4 ? 3 : 4; } d = b; return p == 0 ? 3 : 0; }
  if (gi == 7){ d = abs(r.y - uAnkle - .06); return p == 4 ? 3 : 4; }
  return -1; }
/* high-contrast kits: shirt, shorts, socks and sleeves pushed away from grey, so two teams read apart at 60 m */
vec3 kitColor(int part){ vec3 c = kitColor0(part); if (uHC > .5 && (part == 1 || part == 2 || part == 3 || part == 6)){ float l = dot(c, vec3(.3, .59, .11)); c = clamp(mix(vec3(l), c, 1.5), 0.0, 1.0); c = mix(c, step(.5, c), .25); } return c; }
vec3 kitColorAA(int p){ vec3 c = kitColor(p); float d; int o = kitEdge(vRest, vGroup, p, d); if (o >= 0 && d < .5 * kPxW) c = mix(kitColor(o), c, .5 + d / kPxW); return c; }`,Uy=`{ float rimN = pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 2.5);
  vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); rimN *= .45 + .55 * saturate(dot(geometryNormal, upV) * .6 + .5);
  reflectedLight.indirectDiffuse += uRim * rimN * uRimCol * (.4 + .6 * diffuseColor.rgb); }`,yc=`
uniform float uGround; varying float vGY;`,lp=`
vGY = (modelMatrix * vec4(transformed, 1.0)).y;`,hp=`{ float gh = max(vGY, 0.0); outgoingLight *= mix(1.0, mix(.38, 1.0, smoothstep(.004, .034, gh)) * mix(.78, 1.0, smoothstep(.03, .15, gh)), uGround); }
`;function rp(i,e){return i.onBeforeCompile=t=>{t.uniforms.uGround=Yi.uGround,t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+yc).replace("#include <project_vertex>","#include <project_vertex>"+lp),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+yc).replace("#include <opaque_fragment>",hp+"#include <opaque_fragment>")},i.customProgramCacheKey=()=>e,i}var op="varying vec3 vRestN;",Fy=`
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
  float rib = clamp(1.0 - kPxW / .003, 0.0, 1.0);   // v177: the ribs are 5 to 7 mm apart; past a pixel each they only shimmer
  if (p == 3) h = .45 * rib * sin(atan(r.z - uCalfZ, abs(r.x) - uCalfX) * 64.0);
  else if (p == 1 && gi == 8) h = .5 * rib * sin(atan(r.x, r.z - uNeckZ) * 72.0);
  else if (gi == 2){ vec3 d = vec3(abs(r.x), r.y, r.z) - uSh; float t = dot(d, uArm); if (p == 1 && t > uCut.w - .025){ d -= uArm * t; h = .5 * rib * sin(atan(d.y, d.z) * 48.0); } }
  if (p != 3) h += .3 * sin(r.y * 55.0 + r.x * 30.0) * sin(r.x * 70.0 - r.z * 25.0 + r.y * 15.0);
  return (h - .9 * proSeam(r, n, gi)) * .0012; }
vec3 proNormal(vec3 surfPos, vec3 surfNorm, float h, float faceDirection){
  vec3 dpx = dFdx(surfPos), dpy = dFdy(surfPos); vec2 dh = vec2(dFdx(h) / max(length(dpx), 1e-6), dFdy(h) / max(length(dpy), 1e-6));
  vec3 sx = normalize(dpx), sy = normalize(dpy), R1 = cross(sy, surfNorm), R2 = cross(surfNorm, sx); float fDet = dot(sx, R1) * faceDirection;
  return normalize(abs(fDet) * surfNorm - sign(fDet) * (dh.x * R1 + dh.y * R2)); }`,Ny=`
void RE_Direct_Pro(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight){
  RE_Direct_Physical(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  if (gSkin > 0.0){ float d = dot(geometryNormal, directLight.direction); float wrap = saturate((d + .55) / 1.55) - saturate(d);
    reflectedLight.directDiffuse += directLight.color * BRDF_Lambert(material.diffuseColor) * wrap * vec3(1.0, .42, .3) * .8 * gSkin; } }
#undef RE_Direct
#define RE_Direct RE_Direct_Pro`,ky="gSkin = kPart == 0 ? 1.0 : 0.0; if (kPart == 0) kc *= texture2D(uSkinD, vKUv).rgb * 2.0; else if (kPart != 4 && kPart != 5){ kc *= .86 + .28 * proFab(vRest, vRestN); kc *= 1.0 - .45 * proSeam(vRest, vRestN, int(vGroup + .5)); }",Oy=`#include <normal_fragment_maps>
{ float ph = proHeight(kPart, vRest, vRestN, int(vGroup + .5)); normal = proNormal(-vViewPosition, normal, ph, faceDirection); }`,Hy=()=>{let i=et.lights_physical_fragment;for(let e of["material.sheenColor = sheenColor;","material.clearcoat = clearcoat;"])i.includes(e)||console.warn("pro: three changed",e);return i.replace("material.sheenColor = sheenColor;","material.sheenColor = (kPart == 1 || kPart == 2 || kPart == 3 || kPart == 6) ? sheenColor : vec3(0.0);").replace("material.clearcoat = clearcoat;","material.clearcoat = kPart == 4 ? clearcoat : 0.0;")},xc=["#f1c7a5","#e0ac85","#c68863","#a0663f","#7a4a2a","#5b3620"];function zy(i,e){let t=(i.boot||"#111318").toLowerCase(),n=((i.num||0)*5+((i.skin||"#000000").charCodeAt(4)||0)+((i.hair||"#000000").charCodeAt(3)||0))%3;return e==="press"?{boot:t,sole:yi(t,"#000000",.4),acc:t}:t==="#111318"?{boot:"#15171b",sole:"#f4f4f2",acc:["#d8ff2e","#ff6a1a","#2fb7ff"][n]}:t==="#f2f2f2"?{boot:"#f4f4f2",sole:"#15171b",acc:["#ff3d9e","#2fb7ff","#d8ff2e"][n]}:t==="#ff4fa3"?{boot:"#ff3d9e",sole:"#f4f4f2",acc:["#15171b","#2a4cff","#d8ff2e"][n]}:t==="#29d3ff"?{boot:"#2a4cff",sole:"#f4f4f2",acc:["#ff2fa0","#d8ff2e","#ff6a1a"][n]}:t==="#ffb000"?{boot:"#ff8a1a",sole:"#15171b",acc:["#f4f4f2","#2a4cff","#d8ff2e"][n]}:t==="#7cf04f"?{boot:"#7cf04f",sole:"#15171b",acc:["#f4f4f2","#ff2fa0","#2a4cff"][n]}:{boot:t,sole:yi(t,"#000000",.4),acc:yi(t,"#ffffff",.5)}}function yi(i,e,t){let n=new he(i),s=new he(e);return"#"+n.lerp(s,t).getHexString()}var Wt=i=>new I(i[0],i[1],i[2]),_c=class{constructor(e,t,n,s){this.P=t,this.E=s,this.scene=new Gt,e.add(this.scene),this.list=[],this.shared=new Set([n.mask,n.mask2,n.hairTex]),this.shadowTex=Ht(64,64,h=>{let u=h.createRadialGradient(32,32,2,32,32,30);u.addColorStop(0,"rgba(0,0,0,.3)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,64,64)});let r=t.ta?t.ta[2]:s.KIT.att,o=t.td?t.td[2]:s.KIT.def,a=n.pro||null,c=t.vic?"victim":"receiver";if(this.pro=a,a){this.env=t.venue==="day"||t.venue==="park"?a.env.day:a.env.night;for(let h of Object.values(a.hair))this.shared.add(h.geo),this.shared.add(h.tex);for(let h of["brow","lash"])this.shared.add(a[h].geo),this.shared.add(a[h].tex);this.shared.add(a.fabric);for(let h of a.skin)this.shared.add(h);this.footTex=Ht(64,32,h=>{h.scale(2,1);let u=h.createRadialGradient(16,16,1,16,16,16);u.addColorStop(0,"rgba(0,0,0,.86)"),u.addColorStop(.45,"rgba(0,0,0,.66)"),u.addColorStop(.75,"rgba(0,0,0,.22)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,32,32)})}let l=(h,u,f)=>{if(!h)return;let d=h.role||f;this.list.push(new wc(this,h,h.kit||u,d,n,a&&(a.mode==="all"||d===c)?a:null))};t.defs.forEach((h,u)=>l(h,o,"def"+(u+1))),l(t.gk,s.KIT.gk,"gk"),t.atts.forEach((h,u)=>l(h,r,h===t.rec?"receiver":"att"+(u+1))),l(t.passer,r,"passer"),(t.extras||[]).forEach((h,u)=>l(h,r,t.pk?"kicker":"extra"+(u+1))),this.hdr=t.scene==="corner"||t.scene==="throwflick"||!!t.hdr;for(let h of[/^def/,/^(att|receiver|passer)/]){let u=this.list.find(f=>h.test(f.role));u&&(u.U.uCapt.value=1)}}dispose(){let e=this.shared,t=new Set;this.scene.traverse(n=>{n.isSkinnedMesh&&n.name==="Eyes"&&t.add(n.geometry)}),this.scene.traverse(n=>{if(n.isMesh){n.geometry&&!t.has(n.geometry)&&!e.has(n.geometry)&&n.geometry.dispose();for(let s of[].concat(n.material||[])){for(let r of["map","bumpMap","roughnessMap"]){let o=s[r];o&&o!==this.shadowTex&&o!==this.footTex&&!e.has(o)&&o.dispose()}s.dispose()}}}),this.shadowTex.dispose(),this.footTex&&this.footTex.dispose(),this.scene.parent?.remove(this.scene),this.list=[]}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}update(e,t){let n=this._t==null?.016666666666666666:Math.max(0,Math.min(.1,(performance.now()-this._now)/1e3));this._t=e,this._now=performance.now();for(let s of this.list)s.update(e,n,t)}outlineCheck(e){let t=[];for(let n of this.list){let s=n.nearest(),r=this.E.leadPart(n.p,e);t.push({role:n.role,lead:r.n,leadY:r.y,rigY:s.y,rigPart:s.part,gap:s.y-r.y,rigZ:s.z,leadZ:r.z})}return t}},wc=class{constructor(e,t,n,s,r,o){this.o=e,this.p=t,this.kit=n,this.role=s,this.E=e.E,this.P=e.P,this.mask=r.mask,this.mask2=r.mask2,this.hairTex=r.hairTex,this.pro=o||null,this.env=o?e.env:null;let a=t.fem&&r.fem?r.fem:r.man,c=a.userData;this.model=Zd(a.scene),this.group=new Gt,this.group.add(this.model),e.scene.add(this.group),this.bones={},this.model.traverse(d=>{d.isBone&&(this.bones[d.name]=d),d.isSkinnedMesh&&(d.frustumCulled=!1)});let l=xc.indexOf(t.skin),h=this.eth={african:l<0?0:[0,0,.35,.7,1,1][l],asian:l>=0&&l<=2&&(t.num||0)%3===0?.9:0};this.J={};for(let[d,g]of Object.entries(c.joints)){let A=g.head.slice(),m=g.tail.slice();for(let p of["african","asian"]){let x=c.jointsMorph[p][d];for(let _=0;_<3;_++)A[_]+=h[p]*x.h[_],m[_]+=h[p]*x.t[_]}this.J[d]={head:A,tail:m,dir:Wt(m).sub(Wt(A)).normalize()}}if(this.J.eye=c.eye,this.J.mouth=c.mouth,this.J.top=c.top,h.african||h.asian){for(let[d,g]of Object.entries(this.bones)){let A=g.parent&&g.parent.isBone?this.J[g.parent.name].head:[0,0,0];g.position.set(this.J[d].head[0]-A[0],this.J[d].head[1]-A[1],this.J[d].head[2]-A[2])}this.model.updateMatrixWorld(!0),this.model.traverse(d=>{d.isSkinnedMesh&&(d.skeleton.boneInverses=d.skeleton.bones.map(g=>g.matrixWorld.clone().invert()),d.bind(d.skeleton,d.matrixWorld),d.morphTargetInfluences&&(d.morphTargetInfluences=[h.african,h.asian]))})}if(this.model.updateMatrixWorld(!0),this.paint(),this.face(),this.hands(),this.sc=1.748/c.top,this.model.scale.setScalar(this.sc),this.shadow=new Ie(new Jt(1,1),new Ot({map:e.shadowTex,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.015,this.shadow.scale.set(1.1,.9,1),this.group.add(this.shadow),this.pro){this.shadow.material.opacity=.6,this.footSh={};for(let d of["l","r"]){let g=new Ie(new Jt(1,1),new Ot({map:e.footTex,transparent:!0,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=.012,g.scale.set(.34,.15,1),g.renderOrder=1,this.group.add(g),this.footSh[d]=g}}this.hdg=null,this.worldQ={},this.ph0=Math.random()*6.28,this.lift=0,this.look=0;let u=this.J,f=(d,g)=>Wt(u[g].head).sub(Wt(u[d].head)).length();if(this.legK=(f("thigh_l","calf_l")+f("calf_l","foot_l"))*this.sc/.94,this.applyPose(this.E.pose(0,0,1,0),0,1,0),this.model.updateMatrixWorld(!0),this.footOff=-this.lowest()+(this.role==="press"?0:.008),this.model.position.y=this.footOff,this.footSh){this.model.updateMatrixWorld(!0);let d=new I;this.bones.foot_l.getWorldPosition(d),this.group.worldToLocal(d),this.footRest=d.y}}lowest(){let e=this.J,t=this.sc,n=new I,s=9;for(let r of["ball_l","ball_r","foot_l","foot_r"]){let o=this.bones[r];o&&(o.getWorldPosition(n),this.group.worldToLocal(n),s=Math.min(s,n.y-(r.startsWith("ball")?e.ball_l.head[1]:e.foot_l.head[1])*t))}return s}paint(){let e=this.p,t=this.kit,n=t===this.E.KIT.gk||t===this.E.KIT.gk2,s=!!e.ls,r=t.trim||"#ffffff",o=this.J,a=e.hs||0,c=yi(t.shirt,t.trim&&t.trim!==t.shirt?t.trim:"#ffffff",.4),l=new I,h=e.skin||"#e0ac85",u=e.hair||"#1b1410",f={hoops:1,stripes:2,pin:3,sash:4},d=P=>({value:new he(P)}),g=(P,U)=>{let B=new he(P),N=new he(U);return Math.abs(B.r-N.r)+Math.abs(B.g-N.g)+Math.abs(B.b-N.b)>.45},A=t.plain?t.shorts:g(r,t.shorts)?r:g(t.shirt,t.shorts)?t.shirt:"#ffffff",m=t.plain?t.socks:g(r,t.socks)?r:g(t.shirt,t.socks)?t.shirt:t.shorts;this.bootLk=zy(e,this.role);let p=this.role==="press"?0:(e.num||0)*31+(e.skin||"#000000").charCodeAt(1)*7+(e.hair||"#000000").charCodeAt(2)*3>>>0,x=this.role==="press"?[.05,.24,.06,.12]:[[.04,.05,.065][p%3],[.21,.24,.27][(p>>2)%3],[.03,.06,.1][(p>>4)%3],[.1,.12,.145][(p>>6)%3]],_=this.role==="press"?0:[-.004,0,.004,.008][(p>>8)%4];this.U={uShirt:d(t.shirt),uShirt2:d(t.shirt2||t.shirt),uShorts:d(t.shorts),uSocks:d(t.socks),uShortsTrim:d(A),uSockTrim:d(m),uBoot:d(this.bootLk.boot),uSole:d(this.bootLk.sole),uBootAcc:d(this.bootLk.acc),uFootY:{value:0},uHeelZ:{value:-.05},uToeZ:{value:.2},uFootX:{value:.09},uCut:{value:new gt(...x)},uArmW:{value:_},uCapt:{value:0},uSkin:d(h),uHair:d(u),uTrim:d(r),uBand:d(c),uGlove:d("#f2f2f2"),uLip:d(yi(h,"#7a2a2a",.4)),uScalp:d(a===1?yi(u,h,.5):yi(u,"#000000",.12)),uScalpW:{value:this.pro?e.fem&&a>=3?1:.4:1},uBrow:d(yi(u,h,.22)),uBrowW:{value:this.pro?.3:e.fem?.88:.95},uBrowT:{value:e.fem?.3:.12},uHairH:{value:this.pro?0:a===1?.0015:.004},uMask2:{value:this.mask2},uBeard:d(yi(u,h,.45)),uBeardW:{value:!e.fem&&((e.num||0)*7+(e.skin||"").charCodeAt(3))%4===0?.35:0},uPat:{value:f[t.pat]||0},uLs:{value:s?1:0},uGk:{value:n?1:0},uLong:{value:t.long?1:0},uHip:{value:o.thigh_l.head[1]},uKnee:{value:o.calf_l.head[1]},uAnkle:{value:o.foot_l.head[1]},uNeck:{value:o.neck_01.head[1]},uHipX:{value:o.thigh_l.head[0]},uHipZ:{value:o.thigh_l.head[2]},uTorZ:{value:o.spine_03.head[2]},uSh:{value:Wt(o.upperarm_l.head)},uArm:{value:o.upperarm_l.dir.clone()},uMask:{value:this.mask},uSkinD:{value:this.pro?this.pro.skin[xc.indexOf(h)>=3?1:0]:null},uFab:{value:this.pro?this.pro.fabric:null},uCalfX:{value:Math.abs(o.calf_l.head[0])},uCalfZ:{value:o.calf_l.head[2]},uNeckZ:{value:o.neck_01.head[2]},uSkinBump:{value:.0025},uLipW:{value:this.pro?.5:1},uHC:Yi.uHC,uRim:Yi.uRim,uRimCol:Yi.uRimCol,uGround:Yi.uGround},this.pro&&e.fem&&a>=3&&this.U.uScalp.value.multiplyScalar(1.8);let v=o.neck_01.head[1],C=o.thigh_l.head[1],b=this.depth={chest:-9,chestLo:-9,back:9,thigh:-9},T=[],D={y:9,z0:9,z1:-9,x:0,n:0};this.parts=[],this.model.traverse(P=>{if(!P.isSkinnedMesh)return;if(P.castShadow=P.receiveShadow=!0,P.name==="Eyes"){P.castShadow=!1;let z=P.material=P.material.clone();z.roughness=this.pro?.12:.25,z.metalness=0,this.env&&(z.envMap=this.env,z.envMapIntensity=.8);let ce={value:new he(this.irisColor())};z.onBeforeCompile=ne=>{ne.uniforms.uIris=ce,ne.fragmentShader=ne.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uIris;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float ir = smoothstep(.06, .25, (diffuseColor.r - diffuseColor.b) / max(diffuseColor.r, .02)); float lum = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, uIris * (lum / .22), ir); }`)},z.customProgramCacheKey=()=>"iris3d";return}P.userData.caster=!0,P.geometry=P.geometry.clone(),P.skeleton.update();let U=!!this.pro,B=U?new En({roughness:.62,metalness:0,vertexColors:!0,sheen:.08,sheenRoughness:.6,sheenColor:new he("#ffffff"),clearcoat:.7,clearcoatRoughness:.22,envMap:this.env,envMapIntensity:this.P.venue==="day"||this.P.venue==="park"?.35:.6}):new We({roughness:.62,metalness:0,vertexColors:!0}),N=this.U,Y=`kPxW = max(max(length(dFdx(vRest)), length(dFdy(vRest))), 1e-5);
int kPart = kitPart(vRest, vGroup); vec3 kc = kitColorAA(kPart);
if (kPart == 0){ vec4 mk = texture2D(uMask, vKUv); vec3 m2 = texture2D(uMask2, vKUv).rgb; kc = mix(kc, uBeard, m2.r * uBeardW); kc = mix(kc, uLip, mk.g); kc = mix(kc, uBrow, smoothstep(uBrowT, uBrowT + .4, mk.b) * uBrowW); kc = mix(kc, uScalp, mk.r * uScalpW); kc *= (1.0 - .14 * mk.a) * (1.0 - .55 * m2.g) * vColor.rgb; }
diffuseColor.rgb *= kc;`;B.onBeforeCompile=z=>{Object.assign(z.uniforms,N),z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest; attribute float aGroup;`+sp+yc+(U?op:"")).replace("#include <project_vertex>","#include <project_vertex>"+lp).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf) * .75; if (k > 0.0){ float cx = sign(aRest.x) * uFootX; objectNormal = normalize(mix(objectNormal, normalize(vec3((aRest.x - cx) * 7.0, 1.0, (zf - .74) * 3.0)), k)); } }`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = aRest; vGroup = aGroup; vKUv = uv;`+(U?" vRestN = normal;":"")+`
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf); float cx = sign(aRest.x) * uFootX; transformed.x -= (aRest.x - cx) * .3 * k; }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
int kp = kitPart(aRest, aGroup); float kth = kitThick(kp) + kitFlare(kp, aRest, aGroup);
if (int(aGroup + .5) == 2 || int(aGroup + .5) == 3) kth += uArmW;
if (kp == 1) kth *= clamp((uNeck - .03 - aRest.y) / .06, 0.0, 1.0);
if (kp == 0 && int(aGroup + .5) == 8) kth += uHairH * texture2D(uMask, uv).r;
transformed += objectNormal * kth;`),z.fragmentShader=z.fragmentShader.replace("#include <common>","#include <common>"+sp+By+yc+(U?op+Fy:"")).replace("#include <opaque_fragment>",hp+"#include <opaque_fragment>").replace("#include <color_fragment>",U?Y.replace("vec3 kc = kitColorAA(kPart);","vec3 kc = kitColorAA(kPart); "+ky).replace("kc = mix(kc, uLip, mk.g);","kc = mix(kc, uLip, mk.g * uLipW);"):Y).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(U?"if (kPart == 0) roughnessFactor = .46; else if (kPart == 4) roughnessFactor = .34; else roughnessFactor = .74;":"if (kPart == 0) roughnessFactor = .5; else if (kPart == 4) roughnessFactor = .3;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Uy),U&&(z.fragmentShader=z.fragmentShader.replace("#include <normal_fragment_maps>",Oy).replace("#include <lights_physical_pars_fragment>","#include <lights_physical_pars_fragment>"+Ny).replace("#include <lights_physical_fragment>",Hy()))},B.customProgramCacheKey=()=>U?"kit3dpro4":"kit3d4",P.material=B;let k=P.geometry,J=k.attributes.skinIndex,X=k.attributes.skinWeight,K=k.attributes.position.count,ee=new Float32Array(K*3),ae=new Float32Array(K),_e=new Uint8Array(K),Oe=new Float32Array(K),F=P.skeleton.bones;for(let z=0;z<K;z++){let ce=0,ne=-1;for(let Be=0;Be<4;Be++){let it=X.getComponent(z,Be);it>ne&&(ne=it,ce=J.getComponent(z,Be))}P.getVertexPosition(z,l);let ge=F[ce].name,we=Ly(ge);ee[z*3]=l.x,ee[z*3+1]=l.y,ee[z*3+2]=l.z,ae[z]=we,_e[z]=Py.test(ge)?1:0,Oe[z]=Dy(l,we,N),(we===1||we===4)&&(Math.abs(l.x-.062)<.03&&l.y>v-.115&&l.y<v-.065&&(b.chest=Math.max(b.chest,l.z)),Math.abs(l.x)<.09&&l.y>v-.31&&l.y<v-.24&&(b.chestLo=Math.max(b.chestLo,l.z)),Math.abs(l.x)<.1&&l.y>v-.27&&l.y<v-.08&&(b.back=Math.min(b.back,l.z))),we===5&&l.x<-.05&&l.x>-.13&&l.y>C-.09&&l.y<C+.01&&(b.thigh=Math.max(b.thigh,l.z)),we===7&&(D.y=Math.min(D.y,l.y),D.z0=Math.min(D.z0,l.z),D.z1=Math.max(D.z1,l.z),D.x+=Math.abs(l.x),D.n++),ge==="Head"&&T.push([l.x,l.y,l.z])}k.setAttribute("aRest",new Dt(ee,3)),k.setAttribute("aGroup",new Dt(ae,1)),this.parts.push({mesh:P,arm:_e,cloth:Oe})}),b.chest>-9&&b.back<9&&(this.U.uTorZ.value=(b.chest+b.back)/2),this.fb=D,D.n&&(this.U.uFootY.value=D.y,this.U.uHeelZ.value=D.z0,this.U.uToeZ.value=D.z1,this.U.uFootX.value=D.x/D.n);let w=Math.max(...T.map(P=>P[1])),y=(P,U=.03)=>{let B={front:-9,back:9,half:0};for(let[N,Y,k]of T)Math.abs(Y-(w-P))>.012||(B.back=Math.min(B.back,k),B.half=Math.max(B.half,Math.abs(N)),Math.abs(N)<U&&(B.front=Math.max(B.front,k)));return B};this.head={top:w,skull:y(.04),skull2:y(.07),mid:y(w-o.eye[1],.1)}}pin(e,t,n,s){let r=this.bones[e];if(!r)return;let o=new Ye().copy(r.matrixWorld).invert(),a=new Ke;return r.getWorldQuaternion(a),t.position.copy(n).applyMatrix4(o),t.quaternion.copy(a).invert(),s&&t.quaternion.multiply(s),r.add(t),t}irisColor(){let e=this.p,t=xc.indexOf(e.skin),n=((e.num||0)*13+(e.hair||"").charCodeAt(2))%5;return t>=3||t<0?["#3a2314","#4a2a16","#2d1a0e","#4a2a16","#5a3a1a"][n]:["#5a3a1a","#6b4b20","#5d7a8a","#4e7a5a","#3a2314"][n]}face(){let e=this.p,t=this.kit,n=e.skin||"#e0ac85",s=e.hair||"#1b1410",r=e.hs||0,o=t.trim||"#ffffff",a=(K,ee,ae)=>new I(K,ee,ae),c=this.J,l=this.head,h=l.top,u=c.eye[1],f=(l.mid.front+l.mid.back)/2,d=Math.max(l.skull.half,l.skull2.half)+.003,g=h-u+.002,A=(l.mid.front-l.mid.back)/2+.002,m=new We({color:s,map:this.hairTex,bumpMap:this.hairTex,bumpScale:.0025,roughness:.8,vertexColors:!0}),p=Math.acos(Math.min(.95,.062/g))/Qn,x=74,_=112,v=this.pro?new We({color:new he(s).multiplyScalar(3.2*.72/(this.hairTex.userData.mean||.8)),map:this.hairTex,bumpMap:this.hairTex,bumpScale:.0015,roughness:.68,vertexColors:!0,envMap:this.env,envMapIntensity:.4}):null,C=(K,ee=p,ae=_,_e=x,Oe=m)=>{let F=new Ie(Xy(d,g,A,K,ee*Qn,_e*Qn,ae*Qn,e.num||1),Oe);return F.castShadow=!0,F.userData.caster=!0,this.pin("Head",F,a(0,u,f))},b=(K,ee)=>.009*(1-nt((ee-.35)/.65))+.0015*Math.max(0,Math.cos(K))*(1-nt(ee/.3))+.0015,T=(K,ee)=>.007*(1-nt((ee-.7)/.3))+.0015,D=e.fem&&r>=3;this.pro?(this.proFace(a(0,u,f),A,d,g,D),D&&(this.sleek=C(T,p,r===3?100:128,r===3?70:76,v))):r===2?(this.hairBig=C((K,ee)=>.034*(1-nt((ee-.75)/.25))+.003,60,118,80),this.hairR=A+.034):r===0?C(b):r===3?C(e.fem?T:b,p,100,70):(r===4||r===5)&&C(T,p,128,76);let w=K=>{let ee=K.attributes.position.count;return K.setAttribute("color",new $e(new Float32Array(ee*3).fill(1),3)),K},y=(K,ee,ae=1)=>{let _e=w(new xi(K,14,10));_e.scale(1,ae,1);let Oe=new Ie(_e,v||m);return Oe.castShadow=!0,Oe.userData.caster=!0,this.pin("Head",Oe,ee)};if(this.knots=[],r===3){let K=y(.028,a(0,h+.012,f-.035),.8);K&&this.knots.push({m:K,base:K.position.clone(),k:.35})}if(r===5){let K=y(.036,a(0,h-.045,l.mid.back-.015),.85);K&&this.knots.push({m:K,base:K.position.clone(),k:.45})}if(r===4){this.tailPin=this.pin("Head",new Bt,a(0,h-.075,l.mid.back+.002)),this.tailRest=new I(0,-Math.cos(.4),-Math.sin(.4));let K=v||m;this.tail=[0,1].map(ee=>{let _e=new Ie(Ky(ee,.085),K);return _e.castShadow=!0,_e.userData.caster=!0,_e.userData.len=.085,this.o.scene.add(_e),_e}),this.pin("Head",new Ie(new $a(.0125,.0042,6,18),new We({color:"#16161a",roughness:.45})),a(0,h-.075,l.mid.back+.002),new Ke().setFromAxisAngle(new I(1,0,0),Math.PI/2+.25))}let P=this.depth,U=String(e.num||0),B='Oswald, Impact, "Arial Narrow", sans-serif',N=c.neck_01.head[1],Y=c.thigh_l.head[1],k=(K,ee,ae,_e)=>{K.font="700 "+ae+"px "+B;let Oe=K.measureText(ee).width;Oe>_e&&(K.font="700 "+Math.floor(ae*_e/Oe)+"px "+B)},J=K=>Ht(128,160,(ee,ae,_e)=>{ee.fillStyle=o,k(ee,K,136,112),ee.textAlign="center",ee.textBaseline="middle",ee.fillText(K,ae/2,_e/2+6)}),X=(K,ee,ae,_e,Oe,F)=>{let z=new Ie(new Jt(K,ee),new We({map:ae,transparent:!0,roughness:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return z.renderOrder=1,this.pin(_e,z,Oe,F)};if(e.num&&!t.plain&&P.back<9&&X(.2,.25,J(U),"spine_03",a(0,N-.195,P.back-.016),new Ke().setFromAxisAngle(new I(0,1,0),Math.PI)),this.fb&&this.fb.n&&this.role!=="press"){let K=this.fb,ee=rp(new We({color:this.bootLk.acc,roughness:.4}),"ground1"),ae=c.ball_l.head[2],_e=[[.03,.016,.012],[.13,.024,.012],[.165,.03,.012],[.2,.022,.011]];this.studs=[];for(let[Oe,F]of[["l",1],["r",-1]]){let z=F*K.x/K.n,ce={foot:[],ball:[]};for(let[ne,ge,we]of _e)for(let Be of[-1,1]){let it=new Os(.0065,we,6);it.rotateX(Math.PI);let tt=K.z0+ne;it.translate(z+Be*ge,K.y-we/2+.003,tt),(tt>ae-.01?ce.ball:ce.foot).push(it)}for(let[ne,ge]of[["foot_"+Oe,ce.foot],["ball_"+Oe,ce.ball]]){if(!ge.length)continue;let we=new Ie(Wi(ge),ee);we.castShadow=!1,we.userData.caster=!1;let Be=this.pin(ne,we,a(0,0,0));Be&&this.studs.push(Be)}}}if(P.chest>-9&&!t.plain){let K=new Ie(new us(.026,18),new We({color:o,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}));this.pin("spine_03",K,a(.062,N-.09,P.chest+.014));let ee=new Ie(new us(.015,14),new We({color:t.shirt2||t.shirt,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}));this.pin("spine_03",ee,a(.062,N-.09,P.chest+.016))}P.chestLo>-9&&t.pat!=="hoops"&&t.sponsor&&X(.19,.05,Ht(304,80,(K,ee,ae)=>{K.fillStyle=t.plain?"#15161a":o;let _e=t.sponsor;k(K,_e,54,280),K.textAlign="center",K.textBaseline="middle",K.fillText(_e,ee/2,ae/2+2)}),"spine_02",a(0,N-.275,P.chestLo+.016)),e.num&&!t.plain&&P.thigh>-9&&X(.055,.07,J(U),"pelvis",a(-.09,Y-.04,P.thigh+.012))}proFace(e,t,n,s,r){let o=this.p,a=this.pro,c=o.hs||0,l=o.hair||"#1b1410",h=o.skin||"#e0ac85",u=this.parts[0].mesh,f=u.parent,d=this.eth,g=(T,D,w)=>{let y=new Br(T.geo,D);return y.frustumCulled=!1,y.castShadow=w,y.receiveShadow=!0,y.userData.caster=w,f.add(y),y.bind(u.skeleton,u.bindMatrix),y.updateMorphTargets(),y.morphTargetInfluences&&y.morphTargetInfluences.length>=2&&(y.morphTargetInfluences[0]=d.african,y.morphTargetInfluences[1]=d.asian),y},A=c===2?"afro01":c===1?"short02":c===0?"short01":"short04",m=a.hair[A];r||(this.hairMesh=g(m,Wy(new We({map:m.tex,color:new he(l).multiplyScalar(3.2),alphaTest:.4,alphaToCoverage:!0,side:Mt,roughness:.68,bumpMap:m.tex,bumpScale:.0015,envMap:this.env,envMapIntensity:.4}),this.hairU={uLag:{value:new I},uHC:{value:e.clone()},uHR:{value:new I(n,s,t)}}),!0)),r||(this.hairAmp={short01:.2,short02:.04,short04:.3,afro01:.1}[A]),c===2&&(this.hairBig=this.pin("Head",new Bt,e),this.hairR=t+.034),g(a.brow,new We({map:a.brow.tex,color:yi(l,h,.2),alphaTest:.25,side:Mt,roughness:.75,transparent:!0,depthWrite:!1}),!1).renderOrder=2,g(a.lash,new We({map:a.lash.tex,color:"#1a1512",alphaTest:.25,side:Mt,roughness:.7,transparent:!0,depthWrite:!1}),!1).renderOrder=2;let p=this.fb;if(!p||!p.n||this.role==="press")return;let x=u.geometry,_=x.attributes.aRest,v=x.attributes.aGroup,C=this.J.ball_l.head[2],b=rp(new We({color:this.bootLk.sole,roughness:.5,envMap:this.env,envMapIntensity:.3}),"ground1env");for(let[T,D]of[["l",1],["r",-1]]){let w={foot:[],ball:[]};for(let y=0;y<_.count;y++){if(v.getX(y)!==7)continue;let P=_.getX(y),U=_.getY(y),B=_.getZ(y);Math.sign(P)!==D||U>p.y+.028||(B>C-.012?w.ball:w.foot).push([P,B])}for(let[y,P]of[["foot_"+T,w.foot],["ball_"+T,w.ball]]){if(P.length<3)continue;let U=new Ie(Vy(Qy(P),p.y+.006,p.y-.005,.003),b);U.castShadow=!0,U.userData.caster=!0,this.pin(y,U,new I(0,0,0));let B=U.geometry.attributes.position,N=new Set,Y=[];for(let k=0;k<B.count;k++){if(B.getY(k)>p.y-.0045)continue;let J=B.getX(k).toFixed(4)+","+B.getZ(k).toFixed(4);N.has(J)||(N.add(J),Y.push(B.getX(k),B.getY(k),B.getZ(k)))}(this.soleB||(this.soleB=[])).push({m:U,pts:Y})}}}soleLow(){let e=this._sv||(this._sv=new I),t=9;for(let{m:n,pts:s}of this.soleB){let r=n.matrixWorld;for(let o=0;o<s.length;o+=3)e.set(s[o],s[o+1],s[o+2]).applyMatrix4(r),e.y<t&&(t=e.y)}return t-this.group.position.y}hands(){let e=this.J,t=this.role==="gk",n=(r,o)=>new Ke().setFromAxisAngle(r,o);this.fing=[];let s={index:[[.22,.32,.22],[.95,1.25,.7]],middle:[[.3,.42,.28],[1.05,1.3,.7]],ring:[[.38,.5,.32],[1.1,1.3,.7]],pinky:[[.46,.58,.36],[1.15,1.3,.7]]};for(let r of["l","r"]){let o=e["index_01_"+r],a=e["middle_01_"+r],c=e["pinky_01_"+r],l=e["thumb_01_"+r];if(!o||!a||!c||!l)continue;let h=o.dir.clone(),u=Wt(o.head).sub(Wt(c.head)).normalize(),f=h.clone().cross(u).normalize();f.dot(Wt(l.head).sub(Wt(o.head)))<0&&f.negate();for(let m of["index","middle","ring","pinky"]){let p=e[`${m}_01_${r}`]&&e[`${m}_01_${r}`].dir;if(!p)continue;let x=-Math.atan2(a.dir.clone().cross(p).dot(f),a.dir.dot(p))*(t?.45:.8),_=p.clone().applyQuaternion(n(f,x));["01","02","03"].forEach((v,C)=>{let b=this.bones[`${m}_${v}_${r}`];if(!b)return;let T=C?e[b.name].dir:_,D=T.clone().cross(f).normalize(),w=s[m][0][C]*(t?.7:1),y=t?w*1.2:s[m][1][C],P=C?null:n(f,x),U=n(D,w),B=n(D,y);P&&(U.multiply(P),B.multiply(P)),this.fing.push({b,R:U,G:B}),b.quaternion.copy(U)})}let d=this.bones["thumb_01_"+r],g=this.bones["thumb_02_"+r],A=this.bones["thumb_03_"+r];if(d){let m=x=>{let _=e[x+"_02_"+r];return _?new Ke().setFromUnitVectors(l.dir,Wt(_.head).sub(Wt(l.head)).normalize()):new Ke},p=new Ke;this.fing.push({b:d,R:p.clone().slerp(m("index"),.5),G:p.clone().slerp(m("middle"),t?.4:.62)})}for(let[m,p,x]of[[g,.2,.45],[A,.22,.55]]){if(!m)continue;let _=e[m.name].dir.clone().cross(f).normalize();this.fing.push({b:m,R:n(_,p),G:n(_,t?p*1.2:x)})}}for(let r of this.fing)r.b.quaternion.copy(r.R);this.gripK=0,this.model.updateMatrixWorld(!0)}fingers(e,t){let n=t>0?1-Math.exp(-t/.12):1;this.gripK+=(e-this.gripK)*n;let s=this.gripK;if(this.fing)for(let r of this.fing)r.b.quaternion.slerpQuaternions(r.R,r.G,s)}heading(e){let t=this.E,n=this.P,s=this.p,r=0,o=0;for(let v=0;v<6;v++){let C=t.vel(s,e-v*.05);r+=C.vx,o+=C.vy}r/=6,o/=6;let a=Math.hypot(r,o),c=nt((a-.3)/.9),l=0,h=s.face===-1?1:-1;if(s.keepHdg&&this.hdg&&(l=this.hdg.x,h=this.hdg.y),n.pk&&e<n.pk.tk+.1&&this.role!=="kicker"&&this.role!=="gk"){let v=t.at(s,e);l=-v.x,h=11-v.y;let C=Math.hypot(l,h)||1;l/=C,h/=C}let u=a?r/a:0,f=a?o/a:0,d=a>.001&&u*l+f*h<-.3?nt((a-1.4)/1):1,g=Math.atan2(l*f-h*u,l*u+h*f);if(Math.abs(g)>2.8){let v=t.at(s,e),C=t.facing?v.x-s.x+(s.ph0!=null?s.ph0:s.x):v.x;Math.abs(C)>.5&&(g=Math.abs(g)*Math.sign(h*C||1))}let A=Math.atan2(h,l)+c*d*g,m=Math.cos(A),p=Math.sin(A),x=this.kickInfo(e);x&&x.u>0&&(m=m*(1-x.u)+x.dx*x.u,p=p*(1-x.u)+x.dy*x.u);let _=Math.hypot(m,p)||1;return{x:m/_,y:p/_,sp:a,vx:r,vy:o}}kickInfo(e){let t=this.E,n=this.P,s=this.p,r=n.shot,o=null;if(r&&r.r===s&&e>r.ts-.5&&e<r.ts+.75?o=r.ts:s.kickAt!=null&&e>s.kickAt-.5&&e<s.kickAt+.75&&(o=s.kickAt),o==null)return null;let a=t.ballAt(n,o+.02),c=t.ballAt(n,o+.22),l=c.x-a.x,h=c.y-a.y,u=Math.hypot(l,h)||1;l/=u,h/=u;let f=e<o-.2?nt((e-o+.5)/.3):e<o+.35?1:1-nt((e-o-.35)/.4);return(!this._ki||this._ki.a!==o)&&(this._ki={a:o,style:r&&r.r===s&&o===r.ts?"inst":t.kickStyle(n,o),v:t.pspd(s,o-.15)}),{a:o,u:f,dx:l,dy:h,k:(e-o+.3)/.75,style:this._ki.style,v:this._ki.v}}kickSetup(e){if(this._ks&&this._ks.a===e.a)return this._ks;let t=this.E,n=this.P,s=this.p,r=e.a,o=t.at(s,r),a=t.ballAt(n,r-.001),c=a.x-o.x,l=a.y-o.y,h=c*e.dx+l*e.dy,u=c*e.dy-l*e.dx,f=u>=0?0:1,d=Math.sign(this.J.thigh_r.head[0])||-1,g=this.J[f?"thigh_l":"thigh_r"].head[0]*this.sc,A=t.pose(e.v,t.phase(s,r),1,0);t.kickPose(A,.4,e.v,1,f,e.style);let m=A.legs[f],p=m.ft.x+(m.toe.x-m.ft.x)*(e.style==="side"?.35:.8),x=g-(e.style==="side"?Math.sign(g)*.05:0),_=u*d-x,v=h-.11-p,C=Math.max(-.2,Math.min(.2,_/.9));return this._ks={a:r,foot:f,lat:C,sx:Math.max(-.45,Math.min(.45,_-C*.9)),sz:Math.max(-.45,Math.min(.45,v))}}update(e,t,n){let s=this.E,r=this.P,o=this.p,a=s.at(o,e),c=this.heading(e);if(this.hT!=null&&(e<this.hT-1e-6||e-this.hT>.25)&&(this.hdg=null,this.pAng=null,this.omega=0),!this.hdg)this.hdg={x:c.x,y:c.y};else{let F=1-Math.exp(-t/.09);this.hdg.x+=(c.x-this.hdg.x)*F,this.hdg.y+=(c.y-this.hdg.y)*F;let z=Math.hypot(this.hdg.x,this.hdg.y)||1;this.hdg.x/=z,this.hdg.y/=z}if(this.group.position.copy(Ue(a.x,a.y,0)),this.group.rotation.y=Math.atan2(-this.hdg.y,-this.hdg.x),this.studs&&n&&n.cam){let F=n.cam.position.distanceTo(this.group.position)<30;if(F!==this.studsOn){this.studsOn=F;for(let z of this.studs)z.visible=F}}let l=s.pspd(o,e),h=s.phase(o,e),u=(s.pspd(o,e)-s.pspd(o,e-.12))/.12,f=this.kickInfo(e),d=f?this.kickSetup(f):null,g=f&&f.k>0&&f.k<1?nt(f.k/.14)*(1-nt((f.k-.86)/.14)):0,A=Math.hypot(c.vx,c.vy),m=A>.3?(c.vx*this.hdg.x+c.vy*this.hdg.y)/A:1,p=A>.3&&Math.sign(this.hdg.x*c.vy-this.hdg.y*c.vx)||1,x=A>.3?Math.acos(Math.max(-1,Math.min(1,m))):0,_=g,v=nt((x-115*Qn)/(45*Qn))*(1-_),C=nt((x-35*Qn)/(45*Qn))*(1-v)*(1-_),b=this.rk=s.readyPh?s.readyK?s.readyK(o,e):1:0,T=s.pose(l,h,1,u,b>0?{t:e,ph0:s.readyPh(o),k:(1-g)*b,bk:v*b}:null);f&&f.k>0&&f.k<1&&(s.kickPose(T,f.k,f.v,1,d.foot,f.style),T.legs[d.foot].lat=d.lat);let D=s.actPose?T.arms.map(F=>[F.el.x,F.el.y,F.hd.x,F.hd.y]):null,w=T.armOut||0,y=s.actPose?T.legs.map(F=>[F.kn.x,F.kn.y,F.ft.x,F.ft.y]):null,P=[T.hip.x,T.hip.y,T.lean];s.actPose&&s.actPose(T,o,e);{let F=Math.abs((T.armOut||0)-w)*20;D&&T.arms.forEach((z,ce)=>{let ne=D[ce];ne&&(F=Math.max(F,Math.hypot(z.el.x-ne[0],z.el.y-ne[1])*20,Math.hypot(z.hd.x-ne[2],z.hd.y-ne[3])*20))}),this.armAct=Math.min(1,F),y&&T.legs.forEach((z,ce)=>{let ne=y[ce];ne&&(F=Math.max(F,Math.hypot(z.kn.x-ne[0],z.kn.y-ne[1])*20,Math.hypot(z.ft.x-ne[2],z.ft.y-ne[3])*20))}),F=Math.max(F,Math.hypot(T.hip.x-P[0],T.hip.y-P[1])*20,Math.abs(T.lean-P[2])*8),this.act=Math.min(1,F)}let U=nt((l-.25)/.7);U<1&&(T.lean+=(1-U)*.012*Math.sin(e*1.3+this.ph0));{let F=Math.atan2(this.hdg.y,this.hdg.x),z=this.pAng==null?0:F-this.pAng;z=Math.atan2(Math.sin(z),Math.cos(z)),this.pAng=F;let ce=t>0?z/t:0;this.omega=(this.omega||0)+(ce-(this.omega||0))*(1-Math.exp(-t/.15))}let B=Math.max(-.2,Math.min(.2,-.03*this.omega*l))*U,N=0;if(this.role==="gk"&&!(f&&f.k>0&&f.k<1)){let F=s.ballAt(r,e),z=nt((38-Math.hypot(F.x,F.y))/12)*(1-nt((l-.8)/1.2));z>0&&qy(T,z),N=z}let Y=(1-_)*(1-C)*(1-v)*(1-(this.act||0))*(1-N)*nt((l-.7)/.6),k=null;Y>0&&o.act&&s.moPose&&(Y*=Math.max(nt((-e-.15)/.3),nt((e-1.2)/.6))),Y>.002?k=this.runSample(l,h):Y=0,this.runArm=k&&!s.moPose?{S:k,w:Y}:null;let J=f&&f.k>0&&f.k<1,X=J?0:Math.cos(h)*(3+4*Math.min(1,l/7))*Qn*(1-C)*nt((l-.3)/1.2);if(this.applyPose(T,C,p,(1-U)*.02*Math.sin(e*.9+this.ph0)+B,X,U,T.bk!=null?Math.max(0,v-T.bk):v),k&&s.moPose)this.moApply(k,Y);else if(k&&Cy){let F=this.judgedFade(e);F>.002&&this.moApply(k,Y*F)}let K=0;if(s.moPose){let F=s.moPose(o,e);F&&F.w>0&&(this.moApply(F.S,F.w),K=F.w)}!K&&this.moOn&&(this.moOn=!1,this.shadow.position.set(0,.015,0)),this.fingers(this.role==="gk"?0:nt((l-1.6)/3.5)*(1-K),t),this.lookAR=0;{let F=s.reactOf(r,o,e);if(F){let z=F.k,ce=F.w;F.pose==="up1"?(this.armUp("r",z,ce),this.lookAR=z):F.pose==="up2"?(this.armUp("r",z,ce),this.armUp("l",z,-ce)):F.pose==="head"?this.armsHead(z):F.pose==="out"&&(this.armsOut(z),this.lookAR=z*.8)}}if(o.letRun!=null){let F=nt((e-o.letRun)/.3)*(1-nt((e-o.letRun-1.1)/.4));F>0&&(this.armUp("r",F*.7),this.armUp("l",F*.7))}{let F=s.ballAt(r,e),z=F.x-a.x,ce=F.y-a.y,ne=Math.hypot(z,ce)||1,ge=(z*this.hdg.x+ce*this.hdg.y)/ne,we=(this.hdg.x*ce-this.hdg.y*z)/ne,Be=ne<.6?0:Math.max(-1.05,Math.min(1.05,Math.atan2(we,ge)))*(1-.6*nt((l-4)/3))*(J?1-nt(f.k/.2):1);if(this.lookAR>0){let Q=s.SIDE.x-a.x,dn=Math.abs(Q)||1,st=Math.max(-1.05,Math.min(1.05,Math.atan2(-this.hdg.y*Q/dn,Q*this.hdg.x/dn)));Be=Be*(1-this.lookAR)+st*this.lookAR}Be*=1-K,this.look+=(Be-this.look)*(1-Math.exp(-t/.25));let it=new Ke().setFromAxisAngle(Ru,this.look*.65),tt=new Ke().setFromAxisAngle(Ru,this.look*.35),Ut=T.kick?.42*T.kick.look:0;this.bones.Head.quaternion.multiply(it).multiply(new Ke().setFromAxisAngle(vc,Ut*.7)),this.bones.neck_01.quaternion.multiply(tt).multiply(new Ke().setFromAxisAngle(vc,Ut*.3))}this.hdrUp=0,this.o.hdr&&this.role==="passer"&&e>-.45&&e<.5&&this.header((e+.45)/.95);{let F=d&&!this.role.startsWith("def")&&this.role!=="gk"?nt((e-f.a+.5)/.35)*(1-nt((e-f.a-.255)/.35)):0;this.model.position.x=d?d.sx*F:0,this.model.position.z=d?d.sz*F:0}this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0);let ee,ae=.18;if(this.soleB&&!K&&b>.999&&!this.diving&&!(this.act>.01)){let F=this.soleLow()-this.lift-(this.hdrUp||0);ee=F<-.002?-.002-F:l<2.2&&F>.013?.013-F:0,ae=.1,ee-this.lift>.01&&(this.lift=ee-.01)}else{let F=this.lowest()-this.lift;ee=F<-.01?-F-.01:0}if(this.lift+=(ee-this.lift)*(1-Math.exp(-t/(ee>this.lift?.04:ae))),Math.abs(this.lift)>1e-4&&(this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0)),this.shadow.scale.set(1.1+.25*U,.9,1),this.footSh){let F=new I,z=new I;for(let ce of["l","r"]){let ne=this.footSh[ce];this.bones["foot_"+ce].getWorldPosition(F),this.group.worldToLocal(F),this.bones["ball_"+ce].getWorldPosition(z),this.group.worldToLocal(z);let ge=z.x-F.x,we=z.z-F.z;ne.position.set((F.x+z.x)/2+ge*.35,.012,(F.z+z.z)/2+we*.35),ne.rotation.set(-Math.PI/2,0,Math.atan2(-we,ge)),ne.material.opacity=Math.max(0,1-(Math.min(F.y,z.y)-this.footRest)/.14)}}let _e=this.role==="gk"&&o._dive&&e>=o._dive.t0?o._dive:null;_e?this.dive(e-_e.t0,Math.sign(-this.hdg.y*_e.side)||1):this.diving&&(this.diving=!1,this.model.quaternion.identity(),this.shadow.position.x=0,this.model.updateMatrixWorld(!0));let Oe=(T.body&&Math.abs(T.body.roll)>.001?T.body.roll:0)*(1-K);Math.abs(Oe)>.001?this.roll(Oe):this.rolled&&(this.rolled=!1,this.model.quaternion.identity(),this.model.updateMatrixWorld(!0)),this.hairStep(e)}hairStep(e){let t=this.hT==null?-1:e-this.hT;this.hT=e;let n=this.bones.Head,s=n.getWorldPosition(new I),r=!this.hS||t<0||t>.25;r&&(this.hS={o:new I,ov:new I,p:s.clone(),v:new I,tail:null,warm:!1});let o=this.hS,a=t>0&&!r?t:0;if(a>0){let c=s.clone().sub(o.p).divideScalar(a),l=o.warm?c.clone().sub(o.v).divideScalar(a):new I;l.y*=.4,l.length()>40&&l.setLength(40),o.p.copy(s),o.v.copy(c),o.warm=!0;let h=Math.ceil(a/(1/120)),u=a/h,f=2*Math.PI*4.5,d=.4;for(let g=0;g<h;g++)o.ov.addScaledVector(o.o,-f*f*u).addScaledVector(o.ov,-2*d*f*u).addScaledVector(l,-u),o.o.addScaledVector(o.ov,u);o.o.length()>.025&&o.o.setLength(.025)}if(this.hairU){let c=this.hairMesh,l=new Ze().setFromMatrix4(c.matrixWorld).invert();this.hairU.uLag.value.copy(o.o).applyMatrix3(l).multiplyScalar(this.hairAmp||0)}if(this.knots&&this.knots.length){let c=n.getWorldQuaternion(new Ke).invert(),l=o.o.clone().applyQuaternion(c).divideScalar(this.sc);for(let h of this.knots)h.m.position.copy(h.base).addScaledVector(l,h.k)}this.tail&&this.tailStep(o,a,r)}tailStep(e,t,n){let s=this.tailPin.getWorldPosition(new I),r=this.tailPin.getWorldQuaternion(new Ke),o=this.tail.map(m=>m.userData.len*this.sc),a=new I(0,-1,0),c=new I(0,0,1).applyQuaternion(r),l=this.tailRest.clone().applyQuaternion(r).addScaledVector(a,.6).normalize();(n||!e.tail)&&(e.tail={o1:new I,v1:new I,o2:new I,v2:new I,p:s.clone(),v:new I,warm:!1});let h=e.tail;if(t>0){let m=s.clone().sub(h.p).divideScalar(t),p=h.warm?m.clone().sub(h.v).divideScalar(t):new I;p.y*=.5,p.length()>40&&p.setLength(40),h.p.copy(s),h.v.copy(m),h.warm=!0;let x=Math.ceil(t/(1/120)),_=t/x,v=2*Math.PI*1.6,C=.25,b=2*Math.PI*2.2,T=.2,D=new I,w=new I;for(let y=0;y<x;y++)D.copy(h.o1).multiplyScalar(-v*v).addScaledVector(h.v1,-2*C*v),h.v1.addScaledVector(D,_).addScaledVector(p,-_),h.o1.addScaledVector(h.v1,_),w.copy(h.o2).multiplyScalar(-b*b).addScaledVector(h.v2,-2*T*b).sub(D),h.v2.addScaledVector(w,_),h.o2.addScaledVector(h.v2,_);h.o1.length()>.8*o[0]&&h.o1.setLength(.8*o[0]),h.o2.length()>.9*o[1]&&h.o2.setLength(.9*o[1])}let u=m=>{let p=m.dot(c)+.15;return p>0&&m.addScaledVector(c,-p).normalize(),m},f=u(l.clone().multiplyScalar(o[0]).add(h.o1).normalize()),d=s.clone().addScaledVector(f,o[0]),g=u(f.clone().addScaledVector(a,.3).normalize().multiplyScalar(o[1]).add(h.o2).normalize()),A=new Ke;for(let[m,p,x]of[[this.tail[0],s,f],[this.tail[1],d,g]])m.position.copy(p),m.quaternion.copy(A.setFromUnitVectors(a,x)),m.scale.setScalar(this.sc)}runSample(e,t){let n=this.runBuf||(this.runBuf={}),s=this.runA||(this.runA={}),r=this.runB||(this.runB={}),o=this.J,a=this.sc;this.Lt==null&&(this.Lt=Wt(o.calf_l.head).distanceTo(Wt(o.thigh_l.head))*a,this.Lc=Wt(o.foot_l.head).distanceTo(Wt(o.calf_l.head))*a,this.ankRest=o.foot_l.head[1]*a,this.ballRest=o.ball_l.head[1]*a,this.runDy={});let c=this.E.moPose?1:(this.Lt+this.Lc)/Sy;if(this.runAG==null){let U=9,B=9,N=new I;for(let{m:Y,pts:k}of this.soleB||[]){let J=Y.parent&&Y.parent.name;if(J!=="foot_l"&&J!=="ball_l")continue;Y.updateMatrix();let X=o[J].head[1];for(let K=0;K<k.length;K+=3)N.set(k[K],k[K+1],k[K+2]).applyMatrix4(Y.matrix),J==="ball_l"?B=Math.min(B,X+N.y):U=Math.min(U,X+N.y)}this.runAG=U<8?this.ankRest-this.footOff-U*a:this.ankRest,this.runBG=B<8?this.ballRest-this.footOff-B*a:this.ballRest}let l=this.runAG,h=this.runBG,u=U=>{if(this.runDy[U])return this.runDy[U];let B=Gn.cyc(U),N={},Y={L:-9,R:-9};for(let k=0;k<B.n;k++){Gn.cycle(U,k/B.n,N);for(let J of["L","R"])Y[J]=Math.max(Y[J],l-N["ankle"+J][1]*c,h-N["toe"+J][1]*c)}for(let k of["L","R"])Y[k]+=.008;return this.runDy[U]={b:Math.max(Y.L,Y.R),L:Y.L,R:Y.R}},f=0;for(;f<Ac.length-2&&e>Ac[f+1][1];)f++;let[d,g]=Ac[f],[A,m]=Ac[f+1],p=Math.max(0,Math.min(1,(e-g)/(m-g))),x=t/(2*Math.PI);Gn.cycle(d,x,s),Gn.cycle(A,x,r);let _=Gn.cyc(d),v=Gn.cyc(A);for(let U of Gn.joints){let B=s[U],N=r[U],Y=n[U]||(n[U]=[0,0,0]);for(let k=0;k<3;k++)Y[k]=B[k]+(N[k]-B[k])*p}if(c!==1){let U=n.pelvis[0];for(let B of Gn.joints){let N=n[B];N[0]=U+(N[0]-U)*c,N[1]*=c,N[2]*=c}}let C=(1.6+.36*e)/((_.stride+(v.stride-_.stride)*p)*c),b=u(d),T=u(A),D=U=>b[U]+(T[U]-b[U])*p,w=n.pelvis[0];for(let U of Gn.joints){let B=/^(ankle|toe)/.test(U)?U.slice(-1):"b";n[U][1]+=D(B)}let y=0,P=(this.Lt+this.Lc)*Math.cos((11-3*nt((e-2)/3))*Qn);for(let U of["L","R"]){let B=n["ankle"+U],N=n["toe"+U],Y=n["hip"+U],k=w+(B[0]-w)*C,J=k-B[0];B[0]=k,N[0]+=J;let X=Math.min((B[1]-l)/.04,(N[1]-h)/.03),K=1-nt((X-.6)/.4);if(K>0){let ee=Math.hypot(B[0]-Y[0],B[2]-Y[2]);y=Math.max(y,K*(Y[1]-B[1]-Math.sqrt(Math.max(0,P*P-ee*ee))))}}if(y=Math.max(0,Math.min(.08,y)),y>0)for(let U of Gn.joints)/^(ankle|toe)/.test(U)||(n[U][1]-=y);for(let U of["L","R"])this.knee(n["hip"+U],n["knee"+U],n["ankle"+U],n["toe"+U]);return n}judgedFade(e,t=.85){let n=nt((Math.abs(e)-.12)/t),s=this.P.two&&this.P.two.t2;return s!=null&&(n=Math.min(n,nt((Math.abs(e-s)-.12)/t))),n}knee(e,t,n,s){let r=this.Lt,o=this.Lc,a=n[0]-e[0],c=n[1]-e[1],l=n[2]-e[2],h=Math.hypot(a,c,l),u=r+o-.002;if(h>u){let b=u/h,T=n[0],D=n[1],w=n[2];n[0]=e[0]+a*b,n[1]=e[1]+c*b,n[2]=e[2]+l*b,s[0]+=n[0]-T,s[1]+=n[1]-D,s[2]+=n[2]-w,a*=b,c*=b,l*=b,h=u}let f=a/h,d=c/h,g=l/h,A=(r*r-o*o+h*h)/(2*h),m=Math.sqrt(Math.max(0,r*r-A*A)),p=t[0]-e[0],x=t[1]-e[1],_=t[2]-e[2],v=p*f+x*d+_*g;p-=v*f,x-=v*d,_-=v*g;let C=Math.hypot(p,x,_);C<1e-4&&(p=1-f*f,x=-f*d,_=-f*g,C=Math.hypot(p,x,_)||1),t[0]=e[0]+f*A+p/C*m,t[1]=e[1]+d*A+x/C*m,t[2]=e[2]+g*A+_/C*m}moApply(e,t){let n=this.bones,s=this.J,r=this.worldQ,o=this.sc,a=x=>new I(x[2],x[1],x[0]),c=(x,_)=>a(e[_]).sub(a(e[x])).normalize(),l=(x,_)=>x.clone().sub(_.clone().multiplyScalar(x.dot(_))),h=(x,_,v,C)=>{let b=new Ke().setFromUnitVectors(x,_);if(!C)return b;let T=l(v.clone().applyQuaternion(b),_),D=l(C,_);return T.lengthSq()<1e-4||D.lengthSq()<1e-4?b:(T.normalize(),D.normalize(),new Ke().setFromAxisAngle(_,Math.atan2(T.clone().cross(D).dot(_),T.dot(D))).multiply(b))},u=(x,_)=>{let v=n[x];if(!v)return;let C=v.parent&&v.parent.isBone?r[v.parent.name]:Hr,b=r[x]||C.clone().multiply(v.quaternion),T=b.clone().slerp(_,t);v.quaternion.copy(C.clone().invert().multiply(T)),r[x]=T},f=Wt(s.thigh_l.head).sub(Wt(s.thigh_r.head)).normalize(),d=a(e.hipL).sub(a(e.hipR)).normalize(),g=a(e.shL).sub(a(e.shR)).normalize();u("pelvis",h(Wt(s.spine_01.head).sub(Wt(s.pelvis.head)).normalize(),c("pelvis","spine1"),f,d)),u("spine_01",h(s.spine_01.dir,c("spine1","spine2"),f,d.clone().lerp(g,.35).normalize())),u("spine_02",h(s.spine_02.dir,c("spine2","chest"),f,d.clone().lerp(g,.7).normalize())),u("spine_03",h(s.spine_03.dir,c("spine2","chest"),f,g)),u("neck_01",h(s.neck_01.dir,c("chest","neck"),f,g)),u("Head",h(s.Head.dir,c("neck","headTop"),f,g));for(let[x,_,v,C,b]of[["l","shL","elbL","wrL","handL"],["r","shR","elbR","wrR","handR"]]){u("clavicle_"+x,h(s["clavicle_"+x].dir,c("chest",_)));let T=c(_,v),D=c(v,C),w=l(D,T);u("upperarm_"+x,h(s["upperarm_"+x].dir,T,Or,w.length()>.35?w:null)),u("lowerarm_"+x,h(s["lowerarm_"+x].dir,D)),u("hand_"+x,h(s["hand_"+x].dir,c(C,b)))}for(let[x,_,v,C,b]of[["l","hipL","kneeL","ankleL","toeL"],["r","hipR","kneeR","ankleR","toeR"]]){let T=c(_,v),D=c(v,C),w=l(D,T),y=l(T,D);u("thigh_"+x,h(s["thigh_"+x].dir,T,Or,w.length()>.3?w.negate():null)),u("calf_"+x,h(s["calf_"+x].dir,D,Or,y.length()>.3?y:null)),u("foot_"+x,h(s["foot_"+x].dir,c(C,b)));let P=n["ball_"+x];P&&(r["ball_"+x]=r["foot_"+x].clone().multiply(P.quaternion))}let A=Wt(s.thigh_l.head).add(Wt(s.thigh_r.head)).multiplyScalar(.5),m=A.sub(Wt(s.pelvis.head)).applyQuaternion(r.pelvis),p=a(e.hipL).add(a(e.hipR)).multiplyScalar(.5/o);n.pelvis.position.lerp(p.sub(m),t),this.shadow.position.set(p.x*o*t,.015,p.z*o*t),this.moOn=!0}legTo(e,t,n,s){let r=this.bones,o=this.J,a=this.worldQ,c=r["thigh_"+e],l=r["calf_"+e],h=c.parent&&c.parent.isBone&&a[c.parent.name]||Hr,u=new Ke().setFromUnitVectors(o["thigh_"+e].dir,new I(...n).normalize());c.quaternion.slerp(h.clone().invert().multiply(u),t),a["thigh_"+e]=h.clone().multiply(c.quaternion);let f=new Ke().setFromUnitVectors(o["calf_"+e].dir,new I(...s).normalize());l.quaternion.slerp(a["thigh_"+e].clone().invert().multiply(f),t),a["calf_"+e]=a["thigh_"+e].clone().multiply(l.quaternion)}dive(e,t){let n=this.bones,s=this.model,r=nt(e/.5)*1.45,o=Math.sin(Math.PI*Math.min(1,e/.7))*.32,a=nt(e/.3);this.armTo("r",a,[t*.95,.9,.25],[t*.95,.95,.15]),this.armTo("l",a,[t*.95,.9,.25],[t*.95,.95,.15]),this.legTo(t>0?"l":"r",a,[t*.1,-1,.05],[t*.05,-1,.1]),this.legTo(t>0?"r":"l",a,[-t*.3,-.9,.2],[-t*.2,-.55,-.8]),s.quaternion.identity(),s.updateMatrixWorld(!0);let c=new I,l=new I;n.thigh_l.getWorldPosition(c),n.thigh_r.getWorldPosition(l),c.add(l).multiplyScalar(.5),this.group.worldToLocal(c);let h=c.y+o+(.22-c.y)*nt((e-.35)/.35),u=new Ke().setFromAxisAngle(Or,-r*t),f=c.clone().sub(s.position),d=f.clone().applyQuaternion(u);s.quaternion.copy(u),s.position.set(c.x+t*.15*nt(e/.5)-d.x,h-d.y,c.z-d.z),s.updateMatrixWorld(!0),this.shadow.scale.set(1.1+1.3*Math.sin(r),.9,1),this.shadow.position.x=t*.5*Math.sin(r),this.diving=!0}roll(e){let t=this.bones,n=this.model;n.quaternion.identity(),n.updateMatrixWorld(!0);let s=new I,r=new I;t.thigh_l.getWorldPosition(s),t.thigh_r.getWorldPosition(r),s.add(r).multiplyScalar(.5),this.group.worldToLocal(s);let o=new Ke().setFromAxisAngle(Or,e),a=s.clone().sub(n.position),c=a.clone().applyQuaternion(o);n.quaternion.copy(o),n.position.set(s.x-c.x,s.y-c.y,s.z-c.z),n.updateMatrixWorld(!0),this.rolled=!0,this.shadow.scale.set(1.1+.9*Math.abs(Math.sin(e)),.9,1)}applyPose(e,t,n,s,r=0,o=0,a=0){let c=this.bones,l=this.J,h=this.worldQ,u=this.sc,f=v=>new Ke().setFromAxisAngle(vc,v),d=v=>new Ke().setFromAxisAngle(Or,v),g=v=>{let C=c[v],b=C.parent&&C.parent.isBone?h[C.parent.name]:Hr;return h[v]=b.clone().multiply(C.quaternion)},A=v=>new Ke().setFromAxisAngle(Ru,v),m=(v,C)=>{let b=c[v];if(!b)return;let T=b.parent&&b.parent.isBone?h[b.parent.name]:Hr;b.quaternion.copy(T.clone().invert().multiply(C)),g(v)},p=(v,C)=>new Ke().setFromUnitVectors(v,C),x=(v,C)=>new I(v.x,-Math.cos(C),Math.sin(C)).normalize();g("root");{let v=l.thigh_l.head,C=l.pelvis.head,b=e.hip.y*(this.legK||1);c.pelvis.position.set(C[0],C[1]+(b/u-v[1]),C[2]+(e.hip.x/u-v[2])),m("pelvis",A(r).multiply(d(s)))}let _=e.lean;["spine_01","spine_02","spine_03"].forEach((v,C)=>m(v,A(r*[.4,-.2,-.8][C]).multiply(f(_))));for(let v of["neck_01","Head"])m(v,f(_*.45));for(let v of["clavicle_l","clavicle_r"])m(v,A(-r*.9).multiply(f(_)));[["r",0],["l",1]].forEach(([v,C])=>{let b=e.legs[C],T=e.hip,D=Math.atan2(b.kn.x-T.x,T.y-b.kn.y),w=2*D*a*(1-(e.ready||0)),y=D-w,P=Math.atan2(b.ft.x-b.kn.x,b.kn.y-b.ft.y)-w,U=Math.atan2(b.toe.x-b.ft.x,b.ft.y-b.toe.y)-w,B=this.rk!=null?this.rk:this.E.readyPh?1:0,N=(y-P)/2*B,Y=B,k=(y-N)*t*n+(b.lat||0),J=1-t,X=l["thigh_"+v].dir,K=l["calf_"+v].dir,ee=l["foot_"+v].dir,ae=Math.atan2(ee.z,-ee.y);m("thigh_"+v,d(k).multiply(p(X,x(X,y*J+N*t)))),m("calf_"+v,d(k).multiply(p(K,x(K,P*J-N*t+y*t*.5*(1-Y))))),m("foot_"+v,d(k).multiply(p(ee,x(ee,ae+(U-ae)*J+Gy*t)))),g("ball_"+v)}),[["r",0,-1],["l",1,1]].forEach(([v,C,b])=>{let T=e.arms[C],D=e.sh,w={x:T.el.x-D.x,y:T.el.y-D.y},y={x:T.hd.x-T.el.x,y:T.hd.y-T.el.y},P=Math.max(-1,Math.min(1,(T.hd.x-D.x)/.3))*o,U=(e.armOut||0)+(T.out||0),B=1-(this.armAct||0),N=new I(b*(.16-.075*B+U-.04*P),w.y,w.x).normalize(),Y=new I(b*(.06-.03*B+U*.8-.2*Math.max(0,P)+.06*Math.max(0,-P)),y.y,y.x).normalize(),k=this.runArm;if(k){let J=k.S,X=v==="r"?"R":"L",K=J["sh"+X],ee=J["elb"+X],ae=J["wr"+X];N.lerp(new I(ee[2]-K[2],ee[1]-K[1],ee[0]-K[0]).normalize(),k.w).normalize(),Y.lerp(new I(ae[2]-ee[2],ae[1]-ee[1],ae[0]-ee[0]).normalize(),k.w).normalize()}m("upperarm_"+v,p(l["upperarm_"+v].dir,N)),m("lowerarm_"+v,p(l["lowerarm_"+v].dir,Y)),g("hand_"+v)})}armTo(e,t,n,s){let r=this.bones,o=this.J,a=this.worldQ,c=a["clavicle_"+e]||Hr,l=new Ke().setFromUnitVectors(o["upperarm_"+e].dir,new I(...n).normalize());r["upperarm_"+e].quaternion.slerp(c.clone().invert().multiply(l),t),a["upperarm_"+e]=c.clone().multiply(r["upperarm_"+e].quaternion);let h=a["upperarm_"+e],u=new Ke().setFromUnitVectors(o["lowerarm_"+e].dir,new I(...s).normalize());r["lowerarm_"+e].quaternion.slerp(h.clone().invert().multiply(u),t)}armUp(e,t,n=0){let s=e==="r"?-1:1;this.armTo(e,t,[s*.3,1,.12],[s*(.22+.3*n),1,.06-.1*Math.abs(n)])}armsHead(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.6,.7,.3],[-n*.95,.2,-.15])}}armsOut(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.92,-.3,.22],[n*.7,-.05,.7])}}header(e){let t=this.bones,n=e<.3?-.12*Math.sin(Math.PI*e/.3):e<.85?.38*Math.sin(Math.PI*(e-.3)/.55):0;this.hdrUp=n;let s=e<.45?-.35*nt((e-.25)/.2):e<.6?-.35+.9*nt((e-.45)/.15):.55*(1-nt((e-.6)/.3)),r=new Ke().setFromAxisAngle(vc,s);t.Head.quaternion.multiply(r),t.neck_01.quaternion.multiply(r)}nearest(){let e=new I,t=null;for(let{mesh:a,arm:c,cloth:l}of this.parts){a.skeleton.update();let h=a.geometry.attributes.position.count;for(let u=0;u<h;u+=2){if(c[u])continue;a.getVertexPosition(u,e),e.applyMatrix4(a.matrixWorld);let f=-e.x-l[u]*this.sc;(!t||f<t.y)&&(t={y:f,z:e.y,i:u,mesh:a})}}let n=t.mesh.geometry.attributes.skinIndex,s=t.mesh.geometry.attributes.skinWeight,r=0,o=-1;for(let a=0;a<4;a++){let c=s.getComponent(t.i,a);c>o&&(o=c,r=n.getComponent(t.i,a))}if(t.part=t.mesh.skeleton.bones[r].name,this.hairBig){this.hairBig.getWorldPosition(e);let a=-e.x-this.hairR*this.sc;a<t.y&&(t={y:a,z:e.y,part:"hair"})}return t}},Mc=class{constructor(e,t,n){this.E=n,this.scene=new Gt,e.add(this.scene),this.list=[],this.flashes=[],this.shadowTex=Ht(64,64,m=>{let p=m.createRadialGradient(32,32,2,32,32,30);p.addColorStop(0,"rgba(0,0,0,.3)"),p.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=p,m.fillRect(0,0,64,64)});let s={E:n,P:{},scene:this.scene,shadowTex:this.shadowTex,hdr:!1},r=(m,p)=>m+Math.random()*(p-m),o=m=>m[Math.floor(Math.random()*m.length)],a=new We({color:"#1d1f24",roughness:.7}),c=new We({color:"#e9e3d4",roughness:.6}),l=Ht(128,128,(m,p,x)=>{let _=m.createRadialGradient(64,64,2,64,64,64);_.addColorStop(0,"rgba(255,248,225,.9)"),_.addColorStop(.25,"rgba(255,240,210,.35)"),_.addColorStop(1,"rgba(255,240,210,0)"),m.fillStyle=_,m.fillRect(0,0,p,x)}),h={x:0,y:.5},u=.2,f={x:Math.sin(u)*.52,y:h.y+Math.cos(u)*.52},d=m=>({kn:{x:.4+m,y:.47},ft:{x:.43+m,y:.04},toe:{x:.58+m,y:.02}}),g=()=>({el:{x:f.x+.1,y:f.y-.24},hd:{x:f.x+.2,y:f.y+.12},out:-.09}),A={hip:h,lean:u,sh:f,legs:[d(.02),d(-.02)],arms:[g(),g()],armOut:0};for(let m=-16;m<=16.01;m+=r(2,3.4)){if(Math.abs(m)<4.8)continue;let p=m+r(-.2,.2),x=-3.4+r(-.5,.5),_=p*r(-.1,.5),v=r(4,16),C=Math.random()<.4,b=C?"#d9e34a":o(["#3a4252","#6b7280","#3d5a9a","#8e95a3","#7a6a4f","#2f6b5a","#1f2430"]),T=o(["#1a1c22","#2b2f3a","#4a4336","#1f2a3a"]),D={shirt:b,shirt2:b,shorts:T,socks:T,trim:b,plain:!0,long:!0,sponsor:C?"PRESS":""},w={x:p,y:x,vx:0,vy:0,skin:o(xc),hair:o(["#1b1410","#2b1d14","#4a3020","#6b4a2a","#151515"]),num:1+Math.floor(Math.random()*30),hs:o([0,0,0,1,3]),ls:!0,boot:"#1b1d22",cap:Math.random()<.6,lens:r(.3,.5),r:Math.random(),yaw:Math.atan2(v-x,_-p)},y=new wc(s,w,D,"press",t);y.applyPose(A,0,1,0),y.model.position.y=0,y.model.updateMatrixWorld(!0),y.model.position.y=-y.lowest(),y.model.updateMatrixWorld(!0),y.model.traverse(ne=>{ne.isMesh&&ne.name!=="Body"&&(ne.castShadow=!1,ne.userData.caster=!1)});let P=ne=>{let ge=new I;return y.bones[ne].getWorldPosition(ge),y.group.worldToLocal(ge)},U=P("hand_l"),B=P("hand_r"),N=P("thigh_l"),Y=P("thigh_r"),k=P("Head"),J=U.clone().add(B).multiplyScalar(.5);J.z+=.05,J.y=k.y-.02;let X=Math.min(N.y,Y.y)-.09,K=(N.z+Y.z)/2-.02,ee=(ne,ge,we)=>new Hn(ne,ge,we),ae=(ne,ge,we=10)=>new hi(ne,ne,ge,we),_e=[Math.PI,1.05,-1.05].map(ne=>{let ge=Math.hypot(.2,X),we=Math.atan2(.2,X);return ae(.012,ge,6).rotateX(-we).rotateY(ne).translate(Math.sin(ne)*.1,X/2,K+Math.cos(ne)*.1)}),Oe=Wi([ae(.16,.035,12).translate(0,X,K),..._e,ee(.15,.1,.08).translate(J.x,J.y,J.z),ae(.062,.05,14).rotateX(Math.PI/2).translate(J.x,J.y,J.z+.07+w.lens),ae(.012,J.y,6).translate(J.x,J.y/2,J.z+.04+w.lens*.6)]),F=ae(.05,w.lens,14).rotateX(Math.PI/2).translate(J.x,J.y,J.z+.04+w.lens/2),z=new Ie(Wi([Oe,F],!0),[a,c]);if(z.castShadow=!1,y.group.add(z),w.cap){let ne=y.head,ge=Math.max(ne.skull.half,ne.skull2.half)+.012,we=(ne.mid.front+ne.mid.back)/2,Be=new We({color:o(["#1a1c22","#2b2f3a","#8a1c1c","#f2f2f2","#1f3d6b","#d9e34a"]),roughness:.85}),it=Wi([ae(ge,.045,16).translate(0,0,0),ee(ge*1.3,.012,.11).translate(0,-.016,ge*.9)]);y.pin("Head",new Ie(it,Be),new I(0,ne.top+.004,we))}let ce=new Ai(new ci({map:l,blending:Fi,depthWrite:!1,transparent:!0,opacity:.9}));ce.scale.set(2.4,2.4,1),ce.position.set(J.x,J.y+.1,J.z+.12),ce.visible=!1,ce.ph=w,y.group.add(ce),this.flashes.push(ce),y.group.position.copy(Ue(p,x,0)),y.hdg={x:Math.cos(w.yaw),y:Math.sin(w.yaw)},y.group.rotation.y=Math.atan2(-y.hdg.y,-y.hdg.x),y.shadow.scale.set(1,1,1),this.list.push(y)}this.full=.93}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}setFull(e){this.full=e;for(let t of this.list)t.group.visible=e>=.9||t.p.r<.4}update(e,t){if(!e)return;let n=1-Math.exp(-t/.4);for(let s of this.list){let r=s.p,a=Math.atan2(e.y-r.y,e.x-r.x)-r.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));let c=r.yaw+Math.max(-.95,Math.min(.95,a)),l=Math.atan2(s.hdg.y,s.hdg.x),h=c-l;h=Math.atan2(Math.sin(h),Math.cos(h)),l+=h*n,s.hdg={x:Math.cos(l),y:Math.sin(l)},s.group.rotation.y=Math.atan2(-s.hdg.y,-s.hdg.x)}}},vc=new I(1,0,0),Ru=new I(0,1,0),Or=new I(0,0,1),Hr=new Ke,Gy=.2;function Qy(i){let e=i.slice().sort((r,o)=>r[0]-o[0]||r[1]-o[1]),t=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[];for(let r of e){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}let s=[];for(let r=e.length-1;r>=0;r--){let o=e[r];for(;s.length>=2&&t(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return n.pop(),s.pop(),n.concat(s)}function Vy(i,e,t,n){let s=0,r=0;for(let[u,f]of i)s+=u,r+=f;s/=i.length,r/=i.length;let o=i.map(([u,f])=>{let d=u-s,g=f-r,A=Math.hypot(d,g)||1;return[u+d/A*n,f+g/A*n]}),a=[],c=o.length,l=(u,f,d)=>a.push(...u,...f,...d);for(let u=0;u<c;u++){let[f,d]=o[u],[g,A]=o[(u+1)%c];l([f,e,d],[f,t,d],[g,t,A]),l([f,e,d],[g,t,A],[g,e,A]),l([s,t,r],[g,t,A],[f,t,d])}let h=new Rt;return h.setAttribute("position",new $e(a,3)),h.computeVertexNormals(),h}function Wy(i,e){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uLag; uniform vec3 uHC; uniform vec3 uHR;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
{ float e = length((position - uHC) / uHR); transformed += uLag * smoothstep(.98, 1.3, e) * smoothstep(uHC.y - .02, uHC.y + .1, position.y); }`)},i.customProgramCacheKey=()=>"hairsway1",i}function Xy(i,e,t,n,s,r,o,a=1,c=40,l=14){let h=[],u=[],f=[],d=[],g=[],A=a*9301+49297,m=()=>(A=(A*9301+49297)%233280,A/233280);for(let x=0;x<=c;x++){let _=x/c*Math.PI*2,v=Math.cos(_),C=Math.max(0,v)**2,b=Math.max(0,-v)**2,T=s*C+o*b+r*(1-C-b);for(let D=0;D<=l;D++){let w=D/l,y=1-nt((w-.78)/.22),P=n(_,w)*y+(x<c?(m()-.5)*.003*y:0),U=T*w,B=Math.sin(U),N=(i+P)*B*Math.sin(_),Y=(e+P)*Math.cos(U),k=(t+P)*B*v;h.push(N,Y,k);let J=new I(N/((i+P)*(i+P)),Y/((e+P)*(e+P)),k/((t+P)*(t+P))).normalize();u.push(J.x,J.y,J.z),f.push(N/i*2.5,k/t*2.5-Y/e*1.5);let X=1-.3*nt((w-.55)/.45);d.push(X,X,X)}}for(let x=0;x<=l;x++){let _=x*3,v=(c*(l+1)+x)*3;h[v]=h[_],h[v+1]=h[_+1],h[v+2]=h[_+2]}for(let x=0;x<c;x++)for(let _=0;_<l;_++){let v=x*(l+1)+_,C=v+l+1;g.push(v,v+1,C,C,v+1,C+1)}let p=new Rt;return p.setAttribute("position",new $e(h,3)),p.setAttribute("normal",new $e(u,3)),p.setAttribute("uv",new $e(f,2)),p.setAttribute("color",new $e(d,3)),p.setIndex(g),p}function Yy(){let i=Ht(512,512,(e,t,n)=>{e.fillStyle="#ffffff",e.fillRect(0,0,t,n);let s=7,r=()=>(s=(s*9301+49297)%233280,s/233280);for(let o=0;o<6400;o++){let a=r()*t,c=80+r()*240,l=r()*n,h=(r()-.5)*20,u=150+Math.floor(r()*90);e.strokeStyle=`rgb(${u},${u},${u})`,e.lineWidth=.6+r()*1.2,e.globalAlpha=.55;for(let f of[-n,0,n])e.beginPath(),e.moveTo(a,l+f),e.lineTo(a+h,l+c+f),e.stroke()}});i.wrapS=i.wrapT=bn,i.colorSpace=cn,i.anisotropy=8;try{let e=i.image.getContext("2d").getImageData(0,0,512,512).data,t=0;for(let n=0;n<e.length;n+=4)t+=e[n];i.userData.mean=t/(e.length/4)/255}catch{i.userData.mean=.8}return i}function Ky(i,e){let t=i===0?[[-.06,0],[-.05,.009],[-.02,.014],[0,.016],[.15,.021],[.35,.025],[.6,.027],[.85,.026],[1,.024],[1.08,.019],[1.14,.011],[1.17,0]]:[[-.14,0],[-.11,.012],[-.06,.019],[0,.023],[.25,.021],[.5,.017],[.75,.011],[.9,.0065],[1,.003],[1.05,0]],n=new Za(t.slice().reverse().map(([c,l])=>new He(l,-c*e)),18),s=n.attributes.position,r=n.attributes.uv,o=s.count,a=new Float32Array(o*3);for(let c=0;c<o;c++){let l=-s.getY(c)/e;r.setXY(c,r.getX(c)*2,(-s.getY(c)+i*e)/.09);let h=i===0?.7+.3*nt(l/.35):1;a[c*3]=a[c*3+1]=a[c*3+2]=h}return n.setAttribute("color",new $e(a,3)),n}function qy(i,e){let s={x:i.hip.x,y:i.hip.y-.08*e};for(let h of i.legs){let u=h.ft.x-s.x,f=h.ft.y-s.y,d=Math.hypot(u,f),g=.47+.47-.004;d>g&&(u*=g/d,f*=g/d,d=g);let A=Math.atan2(f,u),m=Math.acos(Math.max(-1,Math.min(1,(.47*.47+d*d-.47*.47)/(2*.47*d)))),p=A+m;h.kn={x:s.x+Math.cos(p)*.47,y:s.y+Math.sin(p)*.47},h.ft={x:s.x+u,y:s.y+f}}i.hip=s,i.lean+=.2*e;let r={x:s.x+Math.sin(i.lean)*.52,y:s.y+Math.cos(i.lean)*.52},o=i.sh;i.sh=r,i.head={x:r.x+Math.sin(i.lean)*.2,y:r.y+.2};let a=h=>({x:h.x+r.x-o.x,y:h.y+r.y-o.y}),c={x:r.x+.14,y:r.y-.3},l={x:r.x+.3,y:r.y-.46};i.arms=i.arms.map(h=>({el:ip(a(h.el),c,e),hd:ip(a(h.hd),l,e)})),i.armOut=.13*e}var Pu=.125;function fp(i){let e=Ht(512,256,(o,a,c)=>{o.fillStyle="#f6f7f9",o.fillRect(0,0,a,c);let l=(d,g,A,m,p)=>{o.strokeStyle=p,o.lineWidth=m,o.lineCap="round",o.beginPath();for(let x=-20;x<=a+20;x+=4){let _=A+g*Math.sin(x/a*Math.PI*4+d);x===-20?o.moveTo(x,_):o.lineTo(x,_)}o.stroke()},h=[[0,72,128,26],[Math.PI,72,128,26]];h.forEach(d=>l(d[0],d[1],d[2],d[3]+5,"#d8232a")),h.forEach(d=>l(d[0],d[1],d[2],d[3],"#15171c"));let u=document.createElement("canvas");u.width=a,u.height=c;let f=u.getContext("2d");h.forEach(d=>{f.strokeStyle="#000",f.lineWidth=d[3]-5,f.lineCap="round",f.beginPath();for(let g=-20;g<=a+20;g+=4){let A=d[2]+d[1]*Math.sin(g/a*Math.PI*4+d[0]);g===-20?f.moveTo(g,A):f.lineTo(g,A)}f.stroke()}),f.globalCompositeOperation="source-in",f.strokeStyle="#e0b85a",f.lineWidth=1.7;for(let d=-c;d<a+c;d+=6)f.beginPath(),f.moveTo(d,0),f.lineTo(d+c*.8,c),f.stroke();for(let d=-c;d<a+c;d+=23)f.beginPath(),f.moveTo(d+c,0),f.lineTo(d,c),f.stroke();o.globalAlpha=.9,o.drawImage(u,0,0),o.globalAlpha=1,o.strokeStyle="rgba(0,0,0,.08)",o.lineWidth=2;for(let d=0;d<4;d++)o.beginPath(),o.arc(d*128+64,d%2?40:216,34,0,7),o.stroke()}),t=new Gt;i.add(t);let n=new Ie(new xi(Pu,24,16),new We({map:e,roughness:.35}));n.castShadow=!0,t.add(n),t.add(new Ie(new xi(Pu*1.12,24,16),new Ot({color:"#000",side:ln})));let s=Ht(64,64,o=>{let a=o.createRadialGradient(32,32,2,32,32,30);a.addColorStop(0,"rgba(0,0,0,.5)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,64,64)}),r=new Ie(new Jt(.5,.5),new Ot({map:s,transparent:!0,opacity:.45,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.012,i.add(r),{ball:t,mesh:n,shadow:r,shadowTex:s}}var up=new I(0,1,0),Io=new I;function dp(){return{last:null,lastT:null,z:0,w:new I,air:!1}}function pp(i,e,t,n,s,r){let o=i.lastT==null?0:s-i.lastT;if(i.last&&(o<0||o>.25)&&(i.last=null,i.w.set(0,0,0),i.air=!1),i.last&&o>1e-4){Io.copy(t).sub(i.last).setY(0);let a=Io.length(),c=(n-i.z)/o;if(n<.03&&Math.abs(c)<.6)a>1e-5?i.w.copy(up).cross(Io).normalize().multiplyScalar(a/Pu/o):i.w.multiplyScalar(Math.exp(-o*6)),i.air=!1;else{if(!i.air){let h=a>1e-5?up.clone().cross(Io).normalize():new I(1,0,0);i.w.copy(h).multiplyScalar(c>3?-44:19),i.air=!0}i.w.multiplyScalar(Math.exp(-o*.15))}let l=Math.min(.45,i.w.length()*o);l>1e-6&&e.rotateOnWorldAxis(Io.copy(i.w).normalize(),l)}if(i.last=(i.last||new I).copy(t),i.lastT=s,i.z=n,r){let a=1+Math.min(n,5)*.12;r.scale.set(a,a,1),r.material.opacity=Math.max(.12,1-n*.3)}}var gp=["hipL","hipR","kneeL","kneeR","ankleL","ankleR","toeL","toeR","spine1","spine2","chest","neck","headTop","shL","shR","elbL","elbR","wrL","wrR","handL","handR"];var Iu={fallBack:{n:45,d:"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"},fallFront:{n:44,d:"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"},dive:{n:50,d:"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"},stumble:{n:29,d:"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"},upSide:{n:44,d:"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"},upFront:{n:59,d:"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"},upBack:{n:67,d:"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"}},Lu={};function mp(i){let e=Iu[i];if(!e)return null;let t=Uint8Array.from(atob(e.d),o=>o.charCodeAt(0)),n=new DataView(t.buffer),s=gp.length+1,r=new Float32Array(e.n*s*3);for(let o=0,a=0;o<e.n;o++){let c=n.getInt16(a,!0)/1e3,l=n.getInt16(a+2,!0)/1e3,h=n.getInt16(a+4,!0)/1e3;a+=6;let u=o*s*3;r[u]=c,r[u+1]=l,r[u+2]=h;for(let f=1;f<s;f++)r[u+f*3]=c+(t[a]<<24>>24)/100,r[u+f*3+1]=l+(t[a+1]<<24>>24)/100,r[u+f*3+2]=h+(t[a+2]<<24>>24)/100,a+=3}return Lu[i]={n:e.n,dur:(e.n-1)/30,F:r,NJ:s}}var bc={names:Object.keys(Iu),fps:30,joints:["pelvis",...gp],clip:i=>Lu[i]||mp(i),dur:i=>(Iu[i].n-1)/30,sample(i,e,t){let n=Lu[i]||mp(i);if(!n)return null;let s=Math.max(0,Math.min(n.n-1,e*30)),r=Math.floor(s),o=Math.min(n.n-1,r+1),a=s-r,c=n.NJ,l=n.F;t=t||{};for(let h=0;h<c;h++){let u=r*c*3+h*3,f=o*c*3+h*3,d=t[bc.joints[h]]||(t[bc.joints[h]]=[0,0,0]);for(let g=0;g<3;g++)d[g]=l[u+g]*(1-a)+l[f+g]*a}return t}};var Qe=i=>document.querySelector(i),Gs=i=>[...document.querySelectorAll(i)],Bo={at:rAt,vel:rVel,pspd:rSpd,pdir:()=>1,phase:rPhase,pose,kickPose,kickStyle:()=>"inst",appealsOf:()=>[],reactOf:rReactOf,leadPart:()=>({y:0,z:0,n:""}),moPose:$y,readyPh,readyK:(i,e)=>i.act?Math.max(ko((-e-.15)/.3),ko((e-1.2)/.6)):1,ballAt:rBallAt,planShot(){},actPose:rActPose,SIDE:{x:-34.6,h:1.75,f:1},KIT,LENS,rRef,rLook,refSet,refClip,refGrade,refPoints,refExplain,refReview,refWeakHtml,rankOf,rankBadge,sfxKick,sfxShot,sfxUp,sfxWhistle,REF_LV,REF_NAMES,refCallName,refTruth,refNearWhy,REF_BANK,RANKS,refSig},ko=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function Jy(i){if(i._mo!==void 0)return i._mo;let e=i.act;if(!e)return i._mo=null;let t=[],n=(s,r,o)=>{t.push({name:s,t0:r,fade:.14,flat:!0}),t.push({name:"upFront",t0:r+o,fade:.4})};return e.kind==="fall"||e.kind==="stumble"?e.back?(t.push({name:"fallBack",t0:e.t0,start:.3,rate:1.2,fade:.14,flat:!0}),t.push({name:"upBack",t0:e.t0+1.2,fade:.4})):n("fallFront",e.t0,1.5):e.kind==="dive"?n("dive",e.t0,1.1):e.kind==="slide"?t.push({name:"upSide",t0:e.t0+(e.dur||.5)+.35,fade:.45}):(e.kind==="grab"||e.kind==="hold")&&e.fall!=null&&t.push({name:"stumble",t0:e.t0+e.fall+.15,fade:.14,flat:!0,out:[e.t0+e.fall+.7,.4]}),i._mo=t.length?t:null}var jy=i=>{let e=i.pelvis[0],t=i.pelvis[2];for(let n in i)i[n][0]-=e,i[n][2]-=t;return i},Zy=(i,e,t,n)=>{for(let s in i){let r=i[s],o=e[s],a=n[s]||(n[s]=[0,0,0]);for(let c=0;c<3;c++)a[c]=r[c]+(o[c]-r[c])*t}return n};function $y(i,e){let t=Jy(i);if(!t)return null;let n=null,s=0;for(let r of t){let o=ko((e-r.t0)/r.fade);if(o<=0)break;let a=bc.sample(r.name,(e-r.t0)*(r.rate||1)+(r.start||0),r.buf||(r.buf={}));if(r.flat&&(a=jy(a)),n?(n=Zy(n,a,o,r.mix||(r.mix={})),s+=(1-s)*o):(n=a,s=o),r.out){let c=ko((e-r.out[0])/r.out[1]);c>0&&(s*=1-c)}}return n&&s>0?{S:n,w:s}:null}var wp='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.2 2.4-5 3.4-7.4.5 1.6 1.4 2.4 2.4 2.8C11.6 7 13 4.6 15.4 3c-.4 3 1.4 4.8 2.4 6.8.6 1.2.2 2.6.2 3.6 0 4-2.6 7.6-6 7.6z"/></svg>',Ge=S.referee;Ge.level=Ge.level||2;Ge.xp=Ge.xp||0;Ge.best=Ge.best||0;Ge.sessions=Ge.sessions||[];Ge.seen=Ge.seen||[];Ge.flagged=Ge.flagged||[];save();Ge.setN=[10,20,30].includes(Ge.setN)?Ge.setN:10;var Mp=i=>i===10?Ge.best||0:(Ge.bests||{})[i]||0,e_=(i,e)=>{i===10?Ge.best=e:(Ge.bests=Ge.bests||{})[i]=e},De={plays:[],idx:0,res:[],score:0,streak:0,bestStreak:0,banked:!0},Gu=(i,e,t)=>i+e+"-"+(t>>>0).toString(36).toUpperCase(),Qs=typeof REF_OLD<"u"?REF_OLD:{},bp=(i,e)=>Object.keys(Qs).find(t=>Qs[t][0]===i&&Qs[t][2]===e),Qu=i=>{let e=i&&typeof REF_NO<"u"&&REF_NO[i.L+":"+i.seed];if(e)return String(e);let t=i&&bp(i.L,i.seed);return t?t+" \xB7 RETIRED":i&&i.seed!=null?Gu("R",i.L,i.seed):""},t_=i=>{if(!i)return null;let e=typeof REF_NO<"u"&&Object.keys(REF_NO).find(t=>REF_NO[t]===i);return e?e.split(":").map(Number):Qs[i]?[Qs[i][0],Qs[i][2]]:null},Bn=new URLSearchParams(location.search),Pc=t_(+Bn.get("clip")),vs=+Bn.get("seed")||(Pc?Pc[1]:0),Ec=+Bn.get("id")||0,n_=+Bn.get("L")||(Pc?Pc[0]:0),Du=Bn.get("venue"),Bu=Bn.get("wx"),Uu=Bn.get("pro"),Oo=Bn.get("app")==="1",i_=()=>{save(),location.href="./#test"},Wr=Qe("#app"),qi=Qe("#view"),Vo=Qe("#gl"),Sn=new Va({canvas:Vo,antialias:!0,powerPreference:"high-performance"});Sn.setPixelRatio(Math.min(2,window.devicePixelRatio||1));Sn.outputColorSpace=Vt;Sn.toneMapping=Ph;Sn.toneMappingExposure=1.1;Sn.shadowMap.enabled=!0;Sn.shadowMap.type=Rh;var _i=new Xa;_i.background=new he("#0a0e17");var Yt=new en(60,1,.3,900),ui=Xd(_i,{});_i.add(Yt);Yt.add(ui.rain);var mn=390,fn=540,pe=null,Ap=null,sn=null,xs=null,Vn=null,It="home",jt=0,Gr=0,vp=0,Ep=0,Vs=2.4,Ho=!1,ku=0,Tn=null,Lo=null,Xs=1/0,Ki=null,Ic=0,zo=!1;function Vu(){let i=qi.getBoundingClientRect(),e=Math.max(200,Math.round(i.width)),t=Math.max(160,Math.round(i.height));e===mn&&t===fn||(mn=e,fn=t,Sn.setSize(mn,fn,!1),ui.view(fn*Sn.getPixelRatio()),ui.setGfx({mapPx:Math.max(mn,fn)}))}var Tp=1.75,Fu={kf:null},s_=1,r_=null;function o_(){return(mn>fn?70:66*mn/fn*.98)*Math.PI/180}function Xr(i,e=1,t=null){let n=rRef(pe,i),s=t||rLook(pe,i);Fu.kf=pe.ref;let r=rSpd(Fu,i),o=rPhase(Fu,i),a=ko((r-.4)/1.2),c=a*(.016*Math.sin(2*o)+.004*Math.sin(4*o)),l=a*.012*Math.sin(o),h={x:s.x-n.x,y:s.y-n.y},u=Math.hypot(h.x,h.y)||1,f={x:h.y/u,y:-h.x/u};Yt.position.copy(Ue(n.x+f.x*l,n.y+f.y*l,Tp+c)),Yt.lookAt(Ue(s.x,s.y,s.z)),s_=e,r_=s,Sp(e)}function Sp(i){let e=o_()/i;Yt.fov=mn>fn?2*Math.atan(Math.tan(e/2)*fn/mn)*180/Math.PI:66/i,Yt.aspect=mn/fn,Yt.updateProjectionMatrix()}function a_(i){let e=i/14e3,t=28*Math.sin(e),n=30+8*Math.cos(e*.7);Yt.position.copy(Ue(t,n,Tp)),Yt.lookAt(Ue(0,2,.8)),Sp(1)}var zr=new I,Cp=(i,e,t=0)=>(zr.copy(Ue(i,e,t)).project(Yt),{x:(zr.x+1)/2*mn,y:(1-zr.y)/2*fn,in:zr.z<1&&Math.abs(zr.x)<1&&Math.abs(zr.y)<1}),Dc=fp(_i),Rp=Dc.ball,Pp=Dc.mesh,xp=Dc.shadow,Ou=null,yp=dp();function c_(i){let e=pe?rBallAt(pe,i):{x:0,y:11,z:0},t=Ue(e.x,e.y,(e.z||0)+.11);return Rp.position.copy(t),Ou||(yp.last=null),Ou=t.clone(),xp.position.set(t.x,.012,t.z),pp(yp,Pp,t,e.z||0,i,xp),e}var Tc=new Gt;_i.add(Tc);var l_=new Ot({map:Dc.shadowTex,transparent:!0,opacity:.34,depthWrite:!1});function h_(){let i=sn?sn.list:[];for(;Tc.children.length<i.length;){let e=new Ie(new Jt(1,.85),l_);e.rotation.x=-Math.PI/2,e.renderOrder=1,Tc.add(e)}Tc.children.forEach((e,t)=>{let n=i[t];if(e.visible=!!n,n){let s=n.group.position;e.position.set(s.x,.025,s.z)}})}var u_=Ht(128,128,i=>{i.lineWidth=9,i.strokeStyle="#fff",i.beginPath(),i.arc(64,64,54,0,7),i.stroke()}),Dn=new Ai(new ci({map:u_,color:"#ffd21a",transparent:!0,depthTest:!1}));Dn.renderOrder=6;Dn.visible=!1;_i.add(Dn);function f_(i){if(!pe||i<=0){Dn.visible=!1;return}let e=pe.contact;Dn.visible=!0,Dn.position.copy(Ue(e.x,e.y,e.z||.1));let t=Yt.position.distanceTo(Dn.position),n=Math.max(10,mn*.06),s=n*t/(fn/(2*Math.tan(Yt.fov*Math.PI/360)));Dn.scale.set(s*2*i,s*2*i,1),Dn.material.opacity=Math.min(1,i*1.5)}var Ip="gg3d.gfx",d_={q:"auto",pr:0,pshadow:!0,sshadow:!0,sat:"normal",hc:!1},p_={muted:.72,normal:1,vivid:1.25},Pt=Object.assign({},d_);try{Object.assign(Pt,JSON.parse(localStorage.getItem(Ip)||"{}"))}catch{}delete Pt.measured;var Sc=()=>{try{localStorage.setItem(Ip,JSON.stringify(Pt))}catch{}},$n=qh(Pt.pr,window.devicePixelRatio||1),Wu=()=>Pt.q==="auto"?$n.lite?"low":"high":Pt.q,m_=()=>Uu!=null?Uu==="0"?"":Uu:Wu()==="low"?"":"1";function Uo(){let i=Wu()==="high",e=window.devicePixelRatio||1;Sn.setPixelRatio(Pt.q==="auto"&&!$n.lite?Math.min($n.pr,e):Math.min(i?3:1.25,e)),Sn.setSize(mn,fn,!1),ui.view(fn*Sn.getPixelRatio()),ui.setGfx({high:i,sshadow:Pt.sshadow,sat:p_[Pt.sat]||1,mapPx:Math.max(mn,fn)}),Yi.uHC.value=Pt.hc?1:0,sn&&sn.setShadows(Pt.pshadow),Vn&&Vn.setShadows(Pt.sshadow),Pp.castShadow=Pt.pshadow}var Ji=0;function g_(i){It!=="live"||!(i>0)||(Ho&&$n.tick(i),i<=.5&&(Ji=Ji?Ji+(1/i-Ji)*.05:1/i))}function A_(){if(Pt.q!=="auto")return;let i=$n.lite;$n.next()&&(Pt.pr=$n.pr,Sc(),Uo(),$n.lite&&!i&&_n("Picture set to Low for this session, for a steady frame rate",!0))}var Lp=Qe("#gfxs");function Cc(){let i=(t,n,s,r,o)=>`<div class="lvl-row"><span class="kicker">${n}</span><div class="lvl" id="${t}">${s.map((a,c)=>`<button class="${a===r?"on":""}" data-v="${a}">${o[c]}</button>`).join("")}</div></div>`,e=(t,n)=>`<button class="sw ${Pt[t]?"on":""}" data-k="${t}"><span>${n}</span><i></i></button>`;Lp.innerHTML=`<div class="kicker">Picture</div>${i("gq","Quality",["auto","low","high"],Pt.q,["Auto","Low","High"])}${i("gs","Pitch colour",["muted","normal","vivid"],Pt.sat,["Muted","Normal","Vivid"])}${e("pshadow","Player shadows")}${e("sshadow","Stadium shadows")}${e("hc","High-contrast kits")}<div class="gfps">Frame rate <b id="gfps">${Ji?Math.round(Ji):"\u2013"}</b>${Pt.q==="auto"?$n.lite?" \xB7 Auto is on Low for this session":` \xB7 Auto sharpness ${$n.pr}x`:""}</div><button class="b ghost" id="gx">Done</button>`,Gs("#gq button").forEach(t=>t.onclick=()=>{Pt.q=t.dataset.v,Pt.q==="auto"&&($n=qh(Pt.pr,window.devicePixelRatio||1)),Sc(),Uo(),Cc()}),Gs("#gs button").forEach(t=>t.onclick=()=>{Pt.sat=t.dataset.v,Sc(),Uo(),Cc()}),Gs("#gfxs .sw").forEach(t=>t.onclick=()=>{Pt[t.dataset.k]=!Pt[t.dataset.k],Sc(),Uo(),Cc()}),Qe("#gx").onclick=()=>Ws(!1)}function Ws(i){Ws.on=i,Lp.hidden=!i,Qe("#gfx").classList.toggle("on",i),clearInterval(Ws.t),i&&(Cc(),Ws.t=setInterval(()=>{let e=Qe("#gfps");e&&Ji&&(e.textContent=Math.round(Ji))},500))}var Hu=Qe("#dim"),Fo=Qe("#fx");function Bc(){Hu.classList.remove("show")}var Qr=!1;try{Qr=localStorage.getItem("gg3d.help")==="open"}catch{}var Lc=Qe("#hud"),fi=Qe("#msg"),ys=Qe("#help"),Yr=Qe("#bot"),_s=Qe("#ov"),ws=Qe("#again"),No=Qe("#sum"),v_=Qe("#ofHud"),Xu=Qe("#sub"),x_=Qe("#home"),y_=Qe("#facts"),__=Qe("#factsP"),Wo=i=>{let e=i&&i.length?"<em>The play</em><dl>"+i.map(([n,s])=>`<dt>${n}</dt><dd>${s}</dd>`).join("")+"</dl>":"";for(let n of[y_,__])n&&(n.innerHTML=e);let t=e?i.map(([n,s])=>`<i>${n}</i> ${s}`).join(" \xB7 "):"";requestAnimationFrame(()=>{let n=fi.querySelector(".mfacts");t?(n||(n=document.createElement("span"),n.className="mfacts",fi.appendChild(n)),n.innerHTML=t):n&&n.remove()})},_p=null;function w_(i){let e=pe?"CLIP "+Qu(pe):"";if(e!==_p&&(_p=e,Qe("#clipno").textContent=e),!pe||pe.venue==="park"){Lc.innerHTML="";return}let t=pe.min!=null?pe.min:67,n=Math.floor(((i+30)%60+60)%60);Lc.innerHTML=`<span class="live">LIVE</span><i style="background:${pe.ta[2].shirt}"></i><span class="tm">${pe.ta[0]}</span><span class="sc">${pe.score}</span><span class="tm">${pe.td[0]}</span><i style="background:${pe.td[2].shirt}"></i><span class="clk">${t}:${String(n).padStart(2,"0")}</span>`}function Uc(){let i=rankOf(Ge.xp+(De.banked?0:De.score));v_.innerHTML=`<div class="hud-rk">${rankBadge(i.i,22)}<span>${i.r.n}</span></div><div class="hud-pl">PLAY <b>${Math.min(De.idx+1,De.plays.length)}</b>/${De.plays.length}</div><div class="hud-sc"><span class="hud-st ${De.streak>=2?"on":""}" style="--fs:${(1+Math.min(De.streak,8)*.07).toFixed(2)};--fg:${Math.min(De.streak,8)*1.2}px">${wp}${De.streak}</span><b id="ofSc">${De.score.toLocaleString()}</b></div>`}function Nu(i,e){let t=Qe("#loading");t.hidden=!i,e&&(t.textContent=e)}function M_(i,e,t,n,s){let r=document.createElement("div");r.className="pop "+(t||s?"good":"bad"),r.innerHTML=t||s?`<b>+${i}</b>${e.length?`<span>${e.join(" \xB7 ")}</span>`:""}`:`<b>0</b><span>${n?"Streak lost":"No points"}</span>`,qi.appendChild(r),qi.classList.remove("fl-good","fl-bad"),qi.offsetWidth,qi.classList.add(t?"fl-good":"fl-bad"),setTimeout(()=>r.remove(),1700);try{navigator.vibrate&&navigator.vibrate(t?18:[70,50,70])}catch{}let o=Qe("#ofSc"),a=De.score-i,c=performance.now(),l=h=>{let u=Math.min(1,(h-c)/600);o&&(o.textContent=Math.round(a+i*u).toLocaleString()),u<1&&requestAnimationFrame(l)};i&&requestAnimationFrame(l)}var Do=[],zu=0;function Dp(i=140){let e=Fo.width=qi.clientWidth,t=Fo.height=qi.clientHeight,n=["#ffd21a","#ffffff","#3ddc84","#5ea0ff","#ff6a5a"];for(let s=0;s<i;s++)Do.push({x:e/2+(Math.random()-.5)*e*.3,y:t*.45,vx:(Math.random()-.5)*10,vy:-5-Math.random()*9,r:3+Math.random()*4,a:Math.random()*7,va:(Math.random()-.5)*.3,c:n[s%n.length],life:1});zu||(zu=requestAnimationFrame(Bp))}function Bp(){let i=Fo.getContext("2d"),e=Fo.width,t=Fo.height;i.clearRect(0,0,e,t),Do=Do.filter(n=>n.life>0&&n.y<t+20);for(let n of Do)n.vy+=.22,n.x+=n.vx,n.y+=n.vy,n.vx*=.99,n.a+=n.va,n.life-=.011,i.save(),i.translate(n.x,n.y),i.rotate(n.a),i.globalAlpha=Math.max(0,Math.min(1,n.life*1.6)),i.fillStyle=n.c,i.fillRect(-n.r,-n.r*.6,n.r*2,n.r*1.2),i.restore();zu=Do.length?requestAnimationFrame(Bp):0}function b_(i,e){let t=document.createElement("div");t.className="banner",t.innerHTML=`<i>${wp}</i><b>${i}</b><span>Streak ${e} \xB7 x${(1+Math.min(e,5)*.1).toFixed(1)} points</span>`,qi.appendChild(t),setTimeout(()=>t.remove(),1900)}var E_=(i,e,t)=>`<div class="rk">${rankBadge(i.i,t)}<div class="rkbar"><div class="rkt"><b>${i.r.n}</b><span>${i.next?`${(i.next.xp-e).toLocaleString()} pts to ${i.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(i.pct*100)}%"></i></div><div class="rkl">${RANKS.map((n,s)=>`<span class="${s<=i.i?"on":""}">${n.n}</span>`).join("")}</div></div></div>`,T_={1:"Slower play, closer to the challenge, more time to call.",2:"Match speed, 6 to 12 m from the challenge.",3:"Faster play, further back, less time. Counts double."},S_=()=>{let i=e=>{let t=e.classList.toggle("open");e.querySelector(".fhead").setAttribute("aria-expanded",String(t))};Gs("#home .fold > .fhead").forEach(e=>{e.onclick=()=>i(e.parentNode),e.onkeydown=t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),t.stopPropagation(),i(e.parentNode))}}),Gs("#home [data-fold]").forEach(e=>e.onclick=()=>i(Qe("#"+e.dataset.fold)))};function Go(i){if(Oo&&i!==!0)return i_();It="home",Wr.classList.add("home"),Wr.classList.remove("play"),Xu.textContent="The referee's eyes: fouls, cards, DOGSO",sn&&(sn.dispose(),sn=null),pe=null,Dn.visible=!1,_s.innerHTML="",Bc(),fi.className="",Wo(null),No.hidden=!0,Lc.innerHTML="",Vo.onclick=null;let e=rankOf(Ge.xp),t=Ge.sessions.slice(-4).reverse(),n=Ge.sessions.filter(o=>o.level===Ge.level),s=n.length?Math.round(n.slice(-3).reduce((o,a)=>o+a.ok/a.n,0)/Math.min(3,n.length)*100):null,r=Mp(Ge.setN);x_.innerHTML=`<div class="card setup"><div class="lvl-row"><span class="kicker">Level</span><div class="lvl" id="lv">${[1,2,3].map(o=>`<button class="${o===Ge.level?"on":""}" data-l="${o}">${REF_LV[o].name}</button>`).join("")}</div></div>
    <p class="lvd" id="lvd">${T_[Ge.level]}</p>
    <div class="lvl-row"><span class="kicker">Plays</span><div class="lvl" id="pn">${[10,20,30].map(o=>`<button class="${o===Ge.setN?"on":""}" data-n="${o}">${o}</button>`).join("")}</div></div></div>
    <button class="b start" id="start">\u25B6 Start ${Ge.setN} plays</button>
    <div class="card fold" id="car"><div class="fhead" role="button" tabindex="0" aria-expanded="false" aria-label="Your rank and how it works">${E_(e,Ge.xp,30)}<i class="chev" aria-hidden="true"></i></div>
      <div class="fbody"><p class="blurb">Ten kinds of incident, seen from where the referee stands: careless, reckless and serious foul play, DOGSO in and out of the area, a promising attack, a clean tackle, simulation, handball on the line. Each comes as a pair with one cue changed. Call Play on, Foul, Yellow or Red. Right calls score, fast calls and streaks score more, Hard counts double.</p></div></div>
    <div class="fnote"><span>${r?`Best ${Ge.setN}-play set: <b>${r.toLocaleString()}</b> pts`:"Watch the challenge, then make the call"}</span><button class="lnk" type="button" data-fold="car">How it works \u203A</button></div>
    ${s!=null?`<div class="tbest">Recent accuracy at ${REF_LV[Ge.level].name}: <b>${s}%</b></div>`:""}${refWeakHtml(Ge)}
    ${t.length?`<div class="hist">${t.map(o=>`<div><span>${new Date(o.date+"T12:00").toLocaleDateString("default",{month:"short",day:"numeric"})} \xB7 ${REF_LV[o.level].name}</span><b>${o.ok}/${o.n}</b><small>${o.score!=null?o.score.toLocaleString()+" pts \xB7 ":""}${o.miss} missed \xB7 ${o.bought} bought \xB7 ${o.near} wrong card</small></div>`).join("")}</div>`:""}
    ${typeof GG<"u"&&GG?'<a class="applink" href="./#test">Garage Gym app</a>':""}`,Gs("#lv button").forEach(o=>o.onclick=()=>{Ge.level=+o.dataset.l,save(),Go()}),Gs("#pn button").forEach(o=>o.onclick=()=>{Ge.setN=+o.dataset.n,save(),Go()}),Qe("#start").onclick=Qo,S_()}async function Qo(){let i=n_||Ge.level;if(vs||Ec){let e=(REF_BANK[i]||[]).find(t=>vs?t[1]===vs:t[0]===Ec+"|"+(Bn.get("tw")==="1"?1:0));if(!e&&vs){let t=bp(i,vs);t&&(e=[Qs[t][1],vs])}if(!e&&!Ec)_n("Clip "+(Bn.get("clip")||Gu("R",i,vs))+" not found",!0),De.plays=refSet(i,Oo?10:Ge.setN);else if(e){let[t,n]=e[0].split("|");De.plays=[refClip(i,{id:+t,tw:n==="1"},e[1])]}else De.plays=[refClip(i,{id:Ec||2,tw:Bn.get("tw")==="1"},vs||1)]}else Bn.get("clip")&&_n("Clip "+Bn.get("clip")+" not found",!0),De.plays=refSet(i,Oo?10:Ge.setN),save();(Du||Bu)&&De.plays.forEach(e=>{Du&&(e.venue=Du),Bu&&(e.wx=Bu)}),await C_()}async function C_(){De.idx=0,De.res=[],De.score=0,De.streak=0,De.bestStreak=0,De.banked=!1,Wr.classList.remove("home"),Wr.classList.add("play"),Uc(),Ys(""),Yr.innerHTML="",ws.hidden=!0,Nu(!0,"Loading players\u2026");try{xs=await ap(!1,m_()),xs.pro&&!xs.pro.env&&(xs.pro.env=cp(Sn))}catch(i){console.error(i),Nu(!0,"Could not load the player models: "+i.message);return}Nu(!1),Yu()}var R_=()=>{Lo=null,Yr.className="call",Yr.innerHTML='<div class="row4"><button class="b on" id="bOn" disabled>Play on</button><button class="b foul" id="bFoul" disabled>Free kick</button><button class="b pen" id="bPen" disabled>Penalty</button><button class="b dive" id="bDive" disabled>Dive</button></div><div class="row3"><button class="b none" id="bNone" disabled>No card</button><button class="b yel" id="bYel" disabled>Yellow</button><button class="b red" id="bRed" disabled>Red</button></div>',Qe("#bOn").onclick=()=>Rc({d:"on",c:"none"}),Qe("#bDive").onclick=()=>Rc({d:"dive",c:"yellow"});for(let[i,e]of[["#bFoul","foul"],["#bPen","pen"]])Qe(i).onclick=()=>{if(!Tn){Lo=e;for(let t of["#bFoul","#bPen"])Qe(t).classList.toggle("sel",t===i);Kr(),Ys(e==="pen"?"Penalty. Now the card: none, yellow or red.":"Free kick. Now the card: none, yellow or red.")}};for(let[i,e]of[["#bNone","none"],["#bYel","yellow"],["#bRed","red"]])Qe(i).onclick=()=>{Lo&&Rc({d:Lo,c:e})};Kr()},Kr=()=>{let i=!Tn&&Xs<1/0&&(It==="live"||It==="await");for(let e of["#bOn","#bFoul","#bPen","#bDive"]){let t=Qe(e);t&&(t.disabled=!i)}for(let e of["#bNone","#bYel","#bRed"]){let t=Qe(e);t&&(t.disabled=!(i&&Lo))}};function Yu(){pe=De.plays[De.idx],Ap=REF_LV[pe.L],Vs=pe.before,Bo.SIDE.x=rRef(pe,0).x,pe.react=[{kind:"appeal",t0:.35}],ui.react(""),Tn=null,Xs=1/0,Ki=null,Ic=0,zo=!1,Vr=null,Ou=null,A_(),Sn.toneMappingExposure=ui.setVenue(pe),Yi.uRim.value=ui.rim,sn&&sn.dispose(),sn=new _c(_i,pe,xs,Bo),sn.setShadows(Pt.pshadow),Ho=!1,Vn||(Vn=new Mc(_i,xs,Bo),ui.setFlashes(Vn.flashes),Vn.setShadows(Pt.sshadow)),Vn.setFull(Math.min(Wu()==="high"?1:.5,(pe.venue||"night")==="half"?.35:.93)),Vn.scene.visible=pe.venue!=="park",Xu.textContent=`Play ${De.idx+1} of ${De.plays.length} \xB7 ${Ap.name}`,fi.className="",Wo(null),fi.innerHTML="",_s.innerHTML="",No.hidden=!0,Dn.visible=!1,Uc(),Ys(pe.help||"Watch the challenge. Play on, foul, yellow or red?",!0),R_(),ws.hidden=!1,ws.disabled=!0,Up(-Vs)}var zs=null;function Up(i){zs={kick:i>=(pe.vic&&pe.vic.kickAt!=null?pe.vic.kickAt:99),hit:i>=0},It="live",ku=i,Gr=Ho?performance.now()-(i+Vs)*1e3:null,_s.innerHTML="",Bc(),fi.className="",Wo(null),Dn.visible=!1,Vo.onclick=null,ws.disabled=!0}var P_=i=>{let e=Qe("#cardup");e.className=i?"red":"",e.offsetWidth,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),1800)};function Rc(i){if(Tn||Xs===1/0||!(It==="live"||It==="await"))return;Tn={c:i,rt:(performance.now()-Xs)/1e3},Kr(),i.d!=="on"&&sfxWhistle(i.c!=="none"),(i.c==="yellow"||i.c==="red")&&P_(i.c==="red"),pe.react.push(i.d==="on"?{kind:"on",t0:jt}:i.c==="none"?{kind:"foul",t0:jt}:{kind:"card",t0:jt,red:i.c==="red"});let e=refGrade(i,pe),t=e==="ok";Ki={ok:t,kind:e,why:e==="near"?refNearWhy(i,pe):"",rt:Tn.rt,k:pe.id,tw:pe.tw,call:i};let n=!1;t?(De.streak++,De.bestStreak=Math.max(De.bestStreak,De.streak)):(De.streak>=2&&(n=!0),De.streak=0);let s=refPoints(Ki,pe.L,t?De.streak-1:0);Ki.pts=s.pts,Ki.no=Qu(pe),De.res.push(Ki),De.score+=s.pts,Uc(),M_(s.pts,s.tags,t,n,e==="near"),[5,8,10].includes(De.streak)&&setTimeout(()=>Dp(De.streak===10?220:140),450),[3,5,8,10].includes(De.streak)&&setTimeout(()=>b_(De.streak===10?"PERFECT 10":De.streak===8?"UNSTOPPABLE":De.streak===5?"ON FIRE":"3 IN A ROW",De.streak),450),It==="await"?Ku():Ys("")}function I_(){It="await",jt=pe.stop,Tn?Ku():(Ys("Make your call."),ws.disabled=!1,Kr())}function Ku(){It="feedback",Vo.onclick=null,ws.hidden=!0,Yr.className="",Wo(refFacts(pe));let i=refExplain(pe,Tn.c),e=De.idx>=De.plays.length-1;Np(performance.now());let t=[Ic?`watched ${Ic+1} times`:"",`you called ${i.you}`].filter(Boolean).join(" \xB7 ");fi.className="show "+(Ki.ok?"good":"bad"),fi.innerHTML=`<em>${t}</em><b>${i.head}</b><span>${i.verdict} \xB7 ${i.restart} \xB7 ${Tn.rt.toFixed(2)} s</span>`,ys.classList.remove("fold"),ys.innerHTML=`${i.card}${i.cue}<span class="lawq"><b>Law 12.</b> ${i.law}</span>`,Yr.innerHTML=`<button class="b ghost" id="bRe">\u21BA Replay${pe.L===3&&!zo?"<small>slow, once</small>":""}</button><button class="b go" id="bNext">${e?"See results":"Next play"}</button>${pe.seed!=null?'<button class="rep" id="bRep">Report this scenario</button>':""}`,Qe("#bRe").onclick=B_,Qe("#bRep")&&(Qe("#bRep").onclick=()=>{Ge.flagged=(Ge.flagged||[]).concat([pe.L+":"+pe.seed]),save();let n=Gu("R",pe.L,pe.seed),s=Qu(pe);try{navigator.clipboard.writeText("Referee Simulator clip "+s+(s!==n?" ("+n+")":"")).catch(()=>{})}catch{}let r=Qe("#bRep");r.disabled=!0,r.innerHTML=`Reported <b>clip ${s}</b>, copied. Send the number with what looked wrong. You won't see this scenario again.`}),Qe("#bNext").onclick=()=>{e?F_():(De.idx++,Yu())}}var Fp=null;function Np(i){Fp={start:i},It="reveal",jt=0}var L_={instep:"STUDS ON THE INSTEP",ankle:"CONTACT: THE ANKLE",achilles:"STUDS IN THE ACHILLES",calf:"CONTACT: THE CALF",shin:"CONTACT: THE SHIN",shirt:"THE SHIRT PULL",waist:"THE HOLD",ball:"BALL FIRST",gap:"NO CONTACT",hand:"HAND TO THE BALL",arm:"ARM IN, NO MOVE"};function D_(i){let e=1-Math.pow(1-Math.min(1,(i-Fp.start)/750),3),t=pe.contact,n=rLook(pe,0);Xr(0,1+.6*e,{x:n.x+(t.x-n.x)*e,y:n.y+(t.y-n.y)*e,z:n.z+((t.z||.1)+.2-n.z)*e}),f_(e);let s=Cp(t.x,t.y,t.z||.1),r=pe.id===11?pe.tw?"A STRIDE OUTSIDE THE LINE":"INSIDE THE LINE: PENALTY":pe.contact.part==="ankle"&&!pe.tak.act.studs&&pe.id!==7&&pe.id!==9?"BOOT FLAT, THE ANKLE":L_[pe.contact.part]||"THE CONTACT";_s.firstChild||(_s.innerHTML='<div class="lbl cue"></div>');let o=_s.firstChild;o.className="lbl cue"+(e>.55?" in":""),o.textContent=r;let a=o.offsetWidth*.6+6;o.style.left=Math.max(a,Math.min(mn-a,s.x))+"px",o.style.top=Math.min(fn-18,Math.max(30,s.y-44))+"px";let c=Math.max(130,mn*.22);Hu.style.background=`radial-gradient(circle at ${s.x}px ${s.y}px, rgba(0,0,0,0) ${c}px, rgba(0,0,0,.45) ${c*2.2}px)`,Hu.classList.add("show")}var Vr=null;function B_(){if(It==="replay")return;let i=pe.L===3&&!zo;i&&(zo=!0),_s.innerHTML="",Bc(),Dn.visible=!1,fi.classList.add("hide"),Qe("#wipe").className="wipe show",setTimeout(()=>Qe("#wipe").className="wipe",1300),Vr={start:performance.now(),from:-1.5,to:Math.min(pe.stop,1.6),rate:i?.45:1},It="replay"}function U_(i){let e=Vr.from+(i-Vr.start)/1e3*Vr.rate;if(e>=Vr.to){fi.classList.remove("hide");let t=Qe("#bRe");t&&pe.L===3&&zo&&(t.innerHTML="\u21BA Replay"),Np(i-750);return}jt=e,Xr(e)}function F_(){It="results";let i=De.res,e=i.length,t=i.filter(p=>p.ok).length,n=i.filter(p=>p.kind==="miss").length,s=i.filter(p=>p.kind==="bought").length,r=i.filter(p=>p.kind==="near").length,o=i.reduce((p,x)=>p+x.rt,0)/Math.max(1,e),a=De.plays[0].L,c=i.filter(p=>p.kind==="near"&&(p.why==="spot"||p.why==="both")).length,l=r-i.filter(p=>p.kind==="near"&&p.why==="spot").length,h=Ge.xp,u=rankOf(h);Ge.xp=h+De.score,De.banked=!0;let f=rankOf(Ge.xp),d=De.score>Mp(e);d&&e_(e,De.score),Ge.sessions.push({date:today(),level:a,n:e,ok:t,miss:n,bought:s,near:r,spot:c,rt:+o.toFixed(2),score:De.score,streak:De.bestStreak,plays:i.map(p=>[p.k,p.ok?1:0])}),Ge.sessions=Ge.sessions.slice(-60),save();let g=e===t?"Perfect set. Go again, or move up a level.":s>=n&&s>=r?"You were bought by players on the ground. Judge the contact, not the fall: the boot, the ball and the point of contact.":n>=r?"You missed fouls. Watch the boot through the challenge: studs or flat, where it lands, and whether the ball was there.":c>l?"Right foul, wrong spot. The line belongs to the area: a foul on or inside the line is a penalty, a stride outside is a free kick.":"Right foul, wrong card. Speed, studs, the point of contact and the follow-through decide the card. For DOGSO, count the defenders and look at the arms.",A=f.i>u.i;Xu.textContent="Results",Uc(),sn&&(sn.dispose(),sn=null),pe=null,Dn.visible=!1,_s.innerHTML="",Bc(),fi.className="",Wo(null),Lc.innerHTML="",Vo.onclick=null,No.hidden=!1,No.innerHTML=`${A?`<div class="up">${rankBadge(f.i,54)}<div><em>Promoted</em><b>${f.r.n}</b></div></div>`:""}
    ${d?'<div class="ribbon">New best</div>':""}<em>Set score</em><div class="score">${De.score.toLocaleString()}</div>
    <div class="stats"><div><b>${t}/${e}</b>right</div><div><b>${De.bestStreak}</b>best streak</div><div><b>${o.toFixed(2)} s</b>avg call</div></div>
    <div class="stats four"><div><b>${n}</b>missed fouls</div><div><b>${s}</b>bought</div><div><b>${l}</b>wrong card</div><div><b>${c}</b>wrong spot</div></div>
    <div class="rk">${rankBadge(f.i,26)}<div class="rkbar"><div class="rkt"><b>${f.r.n}</b><span>${f.next?`${(f.next.xp-Ge.xp).toLocaleString()} to ${f.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(u.i===f.i?u.pct*100:0)}%"></i></div></div></div>
    ${refReview(i)}${refWeakHtml(Ge)}`,requestAnimationFrame(()=>setTimeout(()=>{let p=No.querySelector(".bar i");p&&(p.style.width=Math.round(f.pct*100)+"%")},60)),Ys(g),ws.hidden=!0,A&&sfxUp(),(A||d)&&setTimeout(()=>Dp(A?220:140),300);let m=t>=9&&a<3?a+1:0;Yr.innerHTML=`<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">Go again</button>${m?`<button class="rep up" id="bUp">Move up to ${REF_LV[m].name}</button>`:""}`,Qe("#bDone").onclick=Go,Qe("#bAgain").onclick=Qo,m&&(Qe("#bUp").onclick=()=>{Ge.level=m,save(),Qo()})}function kp(i){Ep=requestAnimationFrame(kp);let e=(i-vp)/1e3,t=Math.min(.05,Math.max(0,e));if(vp=i,g_(e),It==="home"||It==="results"?a_(i):It==="live"?(Gr==null?(Ho&&(Gr=i-(ku+Vs)*1e3),jt=ku):jt=(i-Gr)/1e3-Vs,zs&&!zs.kick&&pe.vic&&pe.vic.kickAt!=null&&jt>=pe.vic.kickAt&&(zs.kick=!0,sfxShot(!1)),zs&&!zs.hit&&jt>=0&&(zs.hit=!0,(pe.id===10||pe.id===12||pe.contact.part==="ball")&&sfxKick()),Xs===1/0&&jt>=0&&!Tn&&(Xs=i,Kr()),jt>=pe.stop?I_():Xr(jt)):It==="await"?(jt=Math.min(pe.stop+6,(i-Gr)/1e3-Vs),Xr(pe.stop)):It==="reveal"?D_(i):It==="replay"&&U_(i),c_(jt),sn&&sn.update(jt,{mode:It,cam:Yt}),Vn&&pe){let n=i/1e3;Vn.update(rBallAt(pe,jt),Math.min(.1,n-(Vn.last||n))),Vn.last=n}h_(),w_(jt),ui.tick(i/1e3,-Yt.position.x),Sn.render(_i,Yt),Ho=!0}ws.onclick=()=>{Tn||(Ic++,Xs=1/0,pe.react=[{kind:"appeal",t0:.35}],Kr(),Up(-1.4),Ys("Watching again. Same play."))};function Ys(i,e=!1){ys.textContent=i,ys.classList.toggle("fold",e&&!!i),ys.classList.toggle("open",Qr)}ys.onclick=()=>{if(ys.classList.contains("fold")){Qr=!Qr,ys.classList.toggle("open",Qr);try{localStorage.setItem("gg3d.help",Qr?"open":"closed")}catch{}}};function _n(i,e){let t=Qe("#note"),n=_n.q||(_n.q=[]),s=_n.c;if(e&&s&&s.keep){i!==s.txt&&!n.includes(i)&&n.push(i);return}!e&&s&&s.keep&&s.txt&&n.unshift(s.txt),clearTimeout(_n.h),t.textContent=i,t.classList.add("show"),_n.c={txt:i,keep:!!e},_n.h=setTimeout(()=>{t.classList.remove("show"),_n.c=null,n.length&&(_n.c={txt:null,keep:!0},_n.h=setTimeout(()=>{_n.c=null,_n(n.shift(),!0)},260))},e?3e3:1500)}{let i=Qe("#snd"),e=()=>{i.innerHTML=sndIc(),i.classList.toggle("on",soundOn())};i.onclick=()=>{setSound(!soundOn()),e(),soundOn()&&audioUnlock(),_n(soundOn()?"Sound on":"Sound off")},e(),["pointerdown","keydown"].forEach(t=>document.addEventListener(t,()=>{soundOn()&&audioUnlock()},{passive:!0}))}{let i=Qe("#gfx");i.innerHTML=ic("gfx"),i.onclick=()=>Ws(!Ws.on)}Qe("#x").onclick=Go;Oo&&(Qe("#x").textContent="\u2715 Back to app",Wr.classList.remove("home"),Wr.classList.add("play"));document.addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey||/INPUT|TEXTAREA|SELECT/.test(i.target.tagName))return;let e=i.key.toLowerCase();if((e===" "||e==="enter")&&i.target.closest&&i.target.closest("#home button, #home [role=button], #demo button"))return;let t=n=>{let s=Qe(n);return s&&!s.disabled&&!s.hidden&&s.offsetParent!==null?(s.click(),!0):!1};e==="1"||e==="p"?t("#bOn"):e==="2"||e==="f"?t("#bFoul"):e==="3"||e==="k"?t("#bPen"):e==="4"||e==="d"?t("#bDive"):e==="5"||e==="n"?t("#bNone"):e==="6"||e==="y"?t("#bYel"):e==="7"||e==="r"?t("#bRed"):e===" "?(t("#start")||t("#bAgain"))&&i.preventDefault():e==="w"?t("#bRe")||t("#again"):e==="n"||e==="enter"?t("#bNext")||t("#start"):e==="escape"&&Ws(!1)});new ResizeObserver(()=>requestAnimationFrame(Vu)).observe(qi);window.addEventListener("orientationchange",()=>setTimeout(Vu,450));Uo();Vu();Ep=requestAnimationFrame(kp);Oo||Bn.get("auto")?Qo():Go();window.__dbg={gfx:Pt,get au(){return $n},note:_n,renderer:Sn,STAD:ui,KITFX:Yi,get pro(){return xs&&xs.pro},get fps(){return Ji},get R(){return pe},get P(){return pe},get press(){return Vn},E:Bo,cam:Yt,scene:_i,ST:Ge,G:De,get players(){return sn},setMode:i=>It=i,get mode(){return It},get t(){return jt},start:Qo,answer:Rc,toScreen:Cp,refCam:Xr,seek:i=>{Gr=performance.now()-(i+Vs)*1e3},setT:i=>{It="freeze",jt=i,Xr(i)},audit:i=>(pe=i,It="freeze",Bo.SIDE.x=rRef(pe,0).x,{W:mn,H:fn}),play:i=>{De.plays=[i],De.idx=0,Yu()},feedbackNow:i=>{if(Tn||(Tn={c:i&&typeof i=="object"?i:refTruth(pe),rt:.5}),!Ki){let e=refGrade(Tn.c,pe);Ki={ok:e==="ok",kind:e,rt:.5,k:pe.id,tw:pe.tw,call:Tn.c}}Ku()},bones:i=>{let e=sn.list.find(s=>s.role===i);if(!e)return null;let t={},n=new I;for(let s of["foot_l","foot_r","ball_l","ball_r","calf_l","calf_r","hand_l","hand_r","Head","pelvis","thigh_l","thigh_r","clavicle_l","clavicle_r","spine_03"]){let r=e.bones[s];r&&(r.getWorldPosition(n),t[s]={x:-n.z,y:-n.x,z:n.y})}return t},closeup:(i,e=0,t=4,n=1.2,s=.9)=>{It="freeze";let r=i==="ball"?{group:Rp,role:i}:sn.list.find(a=>a.role===i),o=r.group.position.clone();return i==="ball"&&(s=o.y,n=o.y+.22),Yt.fov=35,Yt.aspect=mn/fn,Yt.updateProjectionMatrix(),Yt.position.set(o.x+Math.sin(e)*t,n,o.z+Math.cos(e)*t),Yt.lookAt(o.x,s,o.z),r}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
