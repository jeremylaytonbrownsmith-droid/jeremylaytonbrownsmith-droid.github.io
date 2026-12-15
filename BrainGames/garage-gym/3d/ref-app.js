var Np=0,ju=1,Op=2;var xd=1,Ih=2,_i=3,ci=0,tn=1,Ct=2,Yi=0,ar=1,Ti=2,Zu=3,wa=4,kp=5,_s=100,Hp=101,zp=102,Gp=103,Qp=104,Vp=200,Wp=201,Xp=202,Yp=203,fl=204,dl=205,Kp=206,qp=207,Jp=208,jp=209,Zp=210,$p=211,em=212,tm=213,nm=214,pl=0,ml=1,Al=2,ur=3,gl=4,vl=5,xl=6,yl=7,yd=0,im=1,sm=2,Ki=0,rm=1,om=2,am=3,Dh=4,cm=5,lm=6,hm=7,$u="attached",um="detached",_d=300,fr=301,dr=302,ao=303,_l=304,Ja=306,Rn=1e3,Mi=1001,co=1002,un=1003,Lh=1004;var rr=1005;var yn=1006,to=1007;var ai=1008;var Si=1009,wd=1010,Md=1011,lo=1012,Bh=1013,Ms=1014,Cn=1015,vo=1016,Uh=1017,Fh=1018,pr=1020,bd=35902,Ed=1021,Td=1022,_n=1023,Sd=1024,Cd=1025,cr=1026,mr=1027,Nh=1028,Oh=1029,Rd=1030,kh=1031;var Hh=1033,ga=33776,va=33777,xa=33778,ya=33779,wl=35840,Ml=35841,bl=35842,El=35843,Tl=36196,Sl=37492,Cl=37496,Rl=37808,Pl=37809,Il=37810,Dl=37811,Ll=37812,Bl=37813,Ul=37814,Fl=37815,Nl=37816,Ol=37817,kl=37818,Hl=37819,zl=37820,Gl=37821,_a=36492,Ql=36494,Vl=36495,Pd=36283,Wl=36284,Xl=36285,Yl=36286;var Ar=2300,gr=2301,Pc=2302,ef=2400,tf=2401,nf=2402,fm=2500;var Id=0,ja=1,xo=2,dm=3200,pm=3201;var Dd=0,mm=1,en="",kt="srgb",sn="srgb-linear",Za="linear",bt="srgb";var Hs=7680;var sf=519,Am=512,gm=513,vm=514,Ld=515,xm=516,ym=517,_m=518,wm=519,Kl=35044;var rf="300 es",bi=2e3,Ma=2001,qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],of=1234567,no=Math.PI/180,vr=180/Math.PI;function Jn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[s&255]+ln[s>>8&255]+ln[s>>16&255]+ln[s>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Kt(s,e,t){return Math.max(e,Math.min(t,s))}function zh(s,e){return(s%e+e)%e}function Mm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function bm(s,e,t){return s!==e?(t-s)/(e-s):0}function io(s,e,t){return(1-t)*s+t*e}function Em(s,e,t,n){return io(s,e,1-Math.exp(-t*n))}function Tm(s,e=1){return e-Math.abs(zh(s,e*2)-e)}function Sm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Cm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Rm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Pm(s,e){return s+Math.random()*(e-s)}function Im(s){return s*(.5-Math.random())}function Dm(s){s!==void 0&&(of=s);let e=of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lm(s){return s*no}function Bm(s){return s*vr}function Um(s){return(s&s-1)===0&&s!==0}function Fm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Om(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),A=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*A,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*A,a*l);break;case"ZYZ":s.set(c*A,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function wt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Bd={DEG2RAD:no,RAD2DEG:vr,generateUUID:Jn,clamp:Kt,euclideanModulo:zh,mapLinear:Mm,inverseLerp:bm,lerp:io,damp:Em,pingpong:Tm,smoothstep:Sm,smootherstep:Cm,randInt:Rm,randFloat:Pm,randFloatSpread:Im,seededRandom:Dm,degToRad:Lm,radToDeg:Bm,isPowerOfTwo:Um,ceilPowerOfTwo:Fm,floorPowerOfTwo:Nm,setQuaternionFromProperEuler:Om,normalize:wt,denormalize:qn},Me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],A=n[8],g=i[0],m=i[3],p=i[6],x=i[1],w=i[4],v=i[7],C=i[2],b=i[5],T=i[8];return r[0]=o*g+a*x+c*C,r[3]=o*m+a*w+c*b,r[6]=o*p+a*v+c*T,r[1]=l*g+h*x+u*C,r[4]=l*m+h*w+u*b,r[7]=l*p+h*v+u*T,r[2]=f*g+d*x+A*C,r[5]=f*m+d*w+A*b,r[8]=f*p+d*v+A*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,A=t*u+n*f+i*d;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/A;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ic.makeScale(e,t)),this}rotate(e){return this.premultiply(Ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new tt;function Ud(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ho(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function km(){let s=ho("canvas");return s.style.display="block",s}var af={};function $r(s){s in af||(af[s]=!0,console.warn(s))}function Hm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function zm(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ht={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===en?Za:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var cf=[.64,.33,.3,.6,.15,.06],lf=[.2126,.7152,.0722],hf=[.3127,.329],uf=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht.define({[sn]:{primaries:cf,whitePoint:hf,transfer:Za,toXYZ:uf,fromXYZ:ff,luminanceCoefficients:lf,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:cf,whitePoint:hf,transfer:bt,toXYZ:uf,fromXYZ:ff,luminanceCoefficients:lf,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}});var zs,ql=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=ho("canvas")),zs.width=e.width,zs.height=e.height;let n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qm=0,ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Dc(i[o].image)):r.push(Dc(i[o]))}else r=Dc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ql.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vm=0,nn=class s extends qi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Mi,i=Mi,r=yn,o=ai,a=_n,c=Si,l=s.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Jn(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rn:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rn:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=_d;nn.DEFAULT_ANISOTROPY=1;var dt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],A=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(A-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(A+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,v=(d+1)/2,C=(p+1)/2,b=(h+f)/4,T=(u+g)/4,D=(A+m)/4;return w>v&&w>C?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=b/n,r=T/n):v>C?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=D/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=T/r,i=D/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-A)*(m-A)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-A)/x,this.y=(u-g)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ba(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ea=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],A=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=A,e[t+3]=g;return}if(u!==g||c!==f||l!==d||h!==A){let m=1-a,p=c*f+l*d+h*A+u*g,x=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let C=Math.sqrt(w),b=Math.atan2(C,p*x);m=Math.sin(m*b)/C,a=Math.sin(a*b)/C}let v=a*x;if(c=c*m+f*v,l=l*m+d*v,h=h*m+A*v,u=u*m+g*v,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],A=r[o+3];return e[t]=a*A+h*u+c*d-l*f,e[t+1]=c*A+h*f+l*u-a*d,e[t+2]=l*A+h*d+a*f-c*u,e[t+3]=h*A-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),A=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*A,this._y=l*d*u-f*h*A,this._z=l*h*A+f*d*u,this._w=l*h*u-f*d*A;break;case"YXZ":this._x=f*h*u+l*d*A,this._y=l*d*u-f*h*A,this._z=l*h*A-f*d*u,this._w=l*h*u+f*d*A;break;case"ZXY":this._x=f*h*u-l*d*A,this._y=l*d*u+f*h*A,this._z=l*h*A+f*d*u,this._w=l*h*u-f*d*A;break;case"ZYX":this._x=f*h*u-l*d*A,this._y=l*d*u+f*h*A,this._z=l*h*A-f*d*u,this._w=l*h*u+f*d*A;break;case"YZX":this._x=f*h*u+l*d*A,this._y=l*d*u+f*h*A,this._z=l*h*A-f*d*u,this._w=l*h*u-f*d*A;break;case"XZY":this._x=f*h*u-l*d*A,this._y=l*d*u-f*h*A,this._z=l*h*A+f*d*u,this._w=l*h*u+f*d*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new L,df=new Je,Fn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),zo.subVectors(this.max,Gr),Gs.subVectors(e.a,Gr),Qs.subVectors(e.b,Gr),Vs.subVectors(e.c,Gr),ki.subVectors(Qs,Gs),Hi.subVectors(Vs,Qs),ps.subVectors(Gs,Vs);let t=[0,-ki.z,ki.y,0,-Hi.z,Hi.y,0,-ps.z,ps.y,ki.z,0,-ki.x,Hi.z,0,-Hi.x,ps.z,0,-ps.x,-ki.y,ki.x,0,-Hi.y,Hi.x,0,-ps.y,ps.x,0];return!Bc(t,Gs,Qs,Vs,zo)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,Gs,Qs,Vs,zo))?!1:(Go.crossVectors(ki,Hi),t=[Go.x,Go.y,Go.z],Bc(t,Gs,Qs,Vs,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mi=[new L,new L,new L,new L,new L,new L,new L,new L],Xn=new L,Ho=new Fn,Gs=new L,Qs=new L,Vs=new L,ki=new L,Hi=new L,ps=new L,Gr=new L,zo=new L,Go=new L,ms=new L;function Bc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ms.fromArray(s,r);let a=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Wm=new Fn,Qr=new L,Uc=new L,Pn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Qr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Uc)),this.expandByPoint(Qr.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new L,Fc=new L,Qo=new L,zi=new L,Nc=new L,Vo=new L,Oc=new L,xr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Fc.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Fc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qo),a=zi.dot(this.direction),c=-zi.dot(Qo),l=zi.lengthSq(),h=Math.abs(1-o*o),u,f,d,A;if(h>0)if(u=o*c-a,f=o*a-c,A=r*h,u>=0)if(f>=-A)if(f<=A){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-A?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=A?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Fc).addScaledVector(Qo,f),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,i,r){Nc.subVectors(t,e),Vo.subVectors(n,e),Oc.crossVectors(Nc,Vo);let o=this.direction.dot(Oc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,e);let c=a*this.direction.dot(Vo.crossVectors(zi,Vo));if(c<0)return null;let l=a*this.direction.dot(Nc.cross(zi));if(l<0||c+l>o)return null;let h=-a*zi.dot(Oc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,A,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,A,g,m)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,A,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=A,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,A=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+A*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=A+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,A=l*h,g=l*u;t[0]=f+g*a,t[4]=A*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-A,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,A=l*h,g=l*u;t[0]=f-g*a,t[4]=-o*u,t[8]=A+d*a,t[1]=d+A*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,A=a*h,g=a*u;t[0]=c*h,t[4]=A*l-d,t[8]=f*l+g,t[1]=c*u,t[5]=g*l+f,t[9]=d*l-A,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,A=a*c,g=a*l;t[0]=c*h,t[4]=g-f*u,t[8]=A*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+A,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*c,d=o*l,A=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+g,t[5]=o*h,t[9]=d*u-A,t[2]=A*u-d,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,Ym)}lookAt(e,t,n){let i=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Gi.crossVectors(n,Tn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Gi.crossVectors(n,Tn)),Gi.normalize(),Wo.crossVectors(Tn,Gi),i[0]=Gi.x,i[4]=Wo.x,i[8]=Tn.x,i[1]=Gi.y,i[5]=Wo.y,i[9]=Tn.y,i[2]=Gi.z,i[6]=Wo.z,i[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],A=n[2],g=n[6],m=n[10],p=n[14],x=n[3],w=n[7],v=n[11],C=n[15],b=i[0],T=i[4],D=i[8],_=i[12],y=i[1],P=i[5],k=i[9],B=i[13],V=i[2],j=i[6],X=i[10],G=i[14],H=i[3],se=i[7],ae=i[11],he=i[15];return r[0]=o*b+a*y+c*V+l*H,r[4]=o*T+a*P+c*j+l*se,r[8]=o*D+a*k+c*X+l*ae,r[12]=o*_+a*B+c*G+l*he,r[1]=h*b+u*y+f*V+d*H,r[5]=h*T+u*P+f*j+d*se,r[9]=h*D+u*k+f*X+d*ae,r[13]=h*_+u*B+f*G+d*he,r[2]=A*b+g*y+m*V+p*H,r[6]=A*T+g*P+m*j+p*se,r[10]=A*D+g*k+m*X+p*ae,r[14]=A*_+g*B+m*G+p*he,r[3]=x*b+w*y+v*V+C*H,r[7]=x*T+w*P+v*j+C*se,r[11]=x*D+w*k+v*X+C*ae,r[15]=x*_+w*B+v*G+C*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],A=e[3],g=e[7],m=e[11],p=e[15];return A*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+g*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],A=e[12],g=e[13],m=e[14],p=e[15],x=u*m*l-g*f*l+g*c*d-a*m*d-u*c*p+a*f*p,w=A*f*l-h*m*l-A*c*d+o*m*d+h*c*p-o*f*p,v=h*g*l-A*u*l+A*a*d-o*g*d-h*a*p+o*u*p,C=A*u*c-h*g*c-A*a*f+o*g*f+h*a*m-o*u*m,b=t*x+n*w+i*v+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=x*T,e[1]=(g*f*r-u*m*r-g*i*d+n*m*d+u*i*p-n*f*p)*T,e[2]=(a*m*r-g*c*r+g*i*l-n*m*l-a*i*p+n*c*p)*T,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*T,e[4]=w*T,e[5]=(h*m*r-A*f*r+A*i*d-t*m*d-h*i*p+t*f*p)*T,e[6]=(A*c*r-o*m*r-A*i*l+t*m*l+o*i*p-t*c*p)*T,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*T,e[8]=v*T,e[9]=(A*u*r-h*g*r-A*n*d+t*g*d+h*n*p-t*u*p)*T,e[10]=(o*g*r-A*a*r+A*n*l-t*g*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*T,e[12]=C*T,e[13]=(h*g*i-A*u*i+A*n*f-t*g*f-h*n*m+t*u*m)*T,e[14]=(A*a*i-o*g*i-A*n*c+t*g*c+o*n*m-t*a*m)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,A=r*u,g=o*h,m=o*u,p=a*u,x=c*l,w=c*h,v=c*u,C=n.x,b=n.y,T=n.z;return i[0]=(1-(g+p))*C,i[1]=(d+v)*C,i[2]=(A-w)*C,i[3]=0,i[4]=(d-v)*b,i[5]=(1-(f+p))*b,i[6]=(m+x)*b,i[7]=0,i[8]=(A+w)*T,i[9]=(m-x)*T,i[10]=(1-(f+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ws.set(i[0],i[1],i[2]).length(),o=Ws.set(i[4],i[5],i[6]).length(),a=Ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Yn.copy(this);let l=1/r,h=1/o,u=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=bi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,A;if(a===bi)d=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===Ma)d=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=bi){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*l,d=(n+i)*h,A,g;if(a===bi)A=(o+r)*u,g=-2*u;else if(a===Ma)A=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new L,Yn=new Ge,Xm=new L(0,0,0),Ym=new L(1,1,1),Gi=new L,Wo=new L,Tn=new L,pf=new Ge,mf=new Je,Nn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mf.setFromEuler(this),this.setFromQuaternion(mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Km=0,Af=new L,Xs=new Je,gi=new Ge,Xo=new L,Vr=new L,qm=new L,Jm=new Je,gf=new L(1,0,0),vf=new L(0,1,0),xf=new L(0,0,1),yf={type:"added"},jm={type:"removed"},Ys={type:"childadded",child:null},kc={type:"childremoved",child:null},It=class s extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Nn,n=new Je,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new tt}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(gf,e)}rotateY(e){return this.rotateOnAxis(vf,e)}rotateZ(e){return this.rotateOnAxis(xf,e)}translateOnAxis(e,t){return Af.copy(e).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gf,e)}translateY(e){return this.translateOnAxis(vf,e)}translateZ(e){return this.translateOnAxis(xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xo.copy(e):Xo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Vr,Xo,this.up):gi.lookAt(Xo,Vr,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),Xs.setFromRotationMatrix(gi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),A=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),A.length>0&&(n.nodes=A)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};It.DEFAULT_UP=new L(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new L,vi=new L,Hc=new L,xi=new L,Ks=new L,qs=new L,_f=new L,zc=new L,Gc=new L,Qc=new L,Vc=new dt,Wc=new dt,Xc=new dt,Wi=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Kn.subVectors(e,t),i.cross(Kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Kn.subVectors(i,t),vi.subVectors(n,t),Hc.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(vi),c=Kn.dot(Hc),l=vi.dot(vi),h=vi.dot(Hc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,A=(o*h-a*c)*f;return r.set(1-d-A,A,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Vc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Vc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(e,t,n,i){return Kn.subVectors(n,t),vi.subVectors(e,t),Kn.cross(vi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Kn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ks.subVectors(i,n),qs.subVectors(r,n),zc.subVectors(e,n);let c=Ks.dot(zc),l=qs.dot(zc);if(c<=0&&l<=0)return t.copy(n);Gc.subVectors(e,i);let h=Ks.dot(Gc),u=qs.dot(Gc);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ks,o);Qc.subVectors(e,r);let d=Ks.dot(Qc),A=qs.dot(Qc);if(A>=0&&d<=A)return t.copy(r);let g=d*l-c*A;if(g<=0&&l>=0&&A<=0)return a=l/(l-A),t.copy(n).addScaledVector(qs,a);let m=h*A-d*u;if(m<=0&&u-h>=0&&d-A>=0)return _f.subVectors(r,i),a=(u-h)/(u-h+(d-A)),t.copy(i).addScaledVector(_f,a);let p=1/(m+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(Ks,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Yc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=zh(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yc(o,r,e+1/3),this.g=Yc(o,r,e),this.b=Yc(o,r,e-1/3)}return ht.toWorkingColorSpace(this,i),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ht.fromWorkingColorSpace(hn.copy(this),e),Math.round(Kt(hn.r*255,0,255))*65536+Math.round(Kt(hn.g*255,0,255))*256+Math.round(Kt(hn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,i=hn.g,r=hn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=kt){ht.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,i=hn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Yo);let n=io(Qi.h,Yo.h,t),i=io(Qi.s,Yo.s,t),r=io(Qi.l,Yo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new me;me.NAMES=Fd;var Zm=0,wn=class extends qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Jn(),this.name="",this.blending=ar,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=dl,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fl&&(n.blendSrc=this.blendSrc),this.blendDst!==dl&&(n.blendDst=this.blendDst),this.blendEquation!==_s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ft=class extends wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new L,Ko=new Me,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kl&&(e.usage=this.usage),e}};var Sa=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ca=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},$m=0,Un=new Ge,Kc=new It,Js=new L,Sn=new Fn,Wr=new Fn,$t=new L,Tt=class s extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ud(e)?Ca:Sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Sn.min,Wr.min),Sn.expandByPoint($t),$t.addVectors(Sn.max,Wr.max),Sn.expandByPoint($t)):(Sn.expandByPoint(Wr.min),Sn.expandByPoint(Wr.max))}Sn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$t.fromBufferAttribute(a,l),c&&(Js.fromBufferAttribute(e,l),$t.add(Js)),i=Math.max(i,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new L,c[D]=new L;let l=new L,h=new L,u=new L,f=new Me,d=new Me,A=new Me,g=new L,m=new L;function p(D,_,y){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,_),A.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),A.sub(f);let P=1/(d.x*A.y-A.x*d.y);isFinite(P)&&(g.copy(h).multiplyScalar(A.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-A.x).multiplyScalar(P),a[D].add(g),a[_].add(g),a[y].add(g),c[D].add(m),c[_].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let D=0,_=x.length;D<_;++D){let y=x[D],P=y.start,k=y.count;for(let B=P,V=P+k;B<V;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new L,v=new L,C=new L,b=new L;function T(D){C.fromBufferAttribute(i,D),b.copy(C);let _=a[D];w.copy(_),w.sub(C.multiplyScalar(C.dot(_))).normalize(),v.crossVectors(b,_);let P=v.dot(c[D])<0?-1:1;o.setXYZW(D,w.x,w.y,w.z,P)}for(let D=0,_=x.length;D<_;++D){let y=x[D],P=y.start,k=y.count;for(let B=P,V=P+k;B<V;B+=3)T(e.getX(B+0)),T(e.getX(B+1)),T(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let A=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,A),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,A),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,A=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let p=0;p<h;p++)f[A++]=l[d++]}return new Et(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wf=new Ge,As=new xr,qo=new Pn,Mf=new L,Jo=new L,jo=new L,Zo=new L,qc=new L,$o=new L,bf=new L,ea=new L,Ue=class extends It{constructor(e=new Tt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(qc.fromBufferAttribute(u,e),o?$o.addScaledVector(qc,h):$o.addScaledVector(qc.sub(t),h))}t.add($o)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(qo.containsPoint(As.origin)===!1&&(As.intersectSphere(qo,Mf)===null||As.origin.distanceToSquared(Mf)>(e.far-e.near)**2))&&(wf.copy(r).invert(),As.copy(e.ray).applyMatrix4(wf),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,g=f.length;A<g;A++){let m=f[A],p=o[m.materialIndex],x=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,C=w;v<C;v+=3){let b=a.getX(v),T=a.getX(v+1),D=a.getX(v+2);i=ta(this,p,e,n,l,h,u,b,T,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let A=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=A,p=g;m<p;m+=3){let x=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);i=ta(this,o,e,n,l,h,u,x,w,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let A=0,g=f.length;A<g;A++){let m=f[A],p=o[m.materialIndex],x=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,C=w;v<C;v+=3){let b=v,T=v+1,D=v+2;i=ta(this,p,e,n,l,h,u,b,T,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let A=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=A,p=g;m<p;m+=3){let x=m,w=m+1,v=m+2;i=ta(this,o,e,n,l,h,u,x,w,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function eA(s,e,t,n,i,r,o,a){let c;if(e.side===tn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ci,a),c===null)return null;ea.copy(a),ea.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ea);return l<t.near||l>t.far?null:{distance:l,point:ea.clone(),object:s}}function ta(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Jo),s.getVertexPosition(c,jo),s.getVertexPosition(l,Zo);let h=eA(s,e,t,n,Jo,jo,Zo,bf);if(h){let u=new L;Wi.getBarycoord(bf,Jo,jo,Zo,u),i&&(h.uv=Wi.getInterpolatedAttribute(i,a,c,l,u,new Me)),r&&(h.uv1=Wi.getInterpolatedAttribute(r,a,c,l,u,new Me)),o&&(h.normal=Wi.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};Wi.getNormal(Jo,jo,Zo,f.normal),h.face=f,h.barycoord=u}return h}var In=class s extends Tt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;A("z","y","x",-1,-1,n,t,e,o,r,0),A("z","y","x",1,-1,n,t,-e,o,r,1),A("x","z","y",1,1,e,n,t,i,o,2),A("x","z","y",1,-1,e,n,-t,i,o,3),A("x","y","z",1,-1,e,t,n,i,r,4),A("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function A(g,m,p,x,w,v,C,b,T,D,_){let y=v/T,P=C/D,k=v/2,B=C/2,V=b/2,j=T+1,X=D+1,G=0,H=0,se=new L;for(let ae=0;ae<X;ae++){let he=ae*P-B;for(let te=0;te<j;te++){let fe=te*y-k;se[g]=fe*x,se[m]=he*w,se[p]=V,l.push(se.x,se.y,se.z),se[g]=0,se[m]=0,se[p]=b>0?1:-1,h.push(se.x,se.y,se.z),u.push(te/T),u.push(1-ae/D),G+=1}}for(let ae=0;ae<D;ae++)for(let he=0;he<T;he++){let te=f+he+j*ae,fe=f+he+j*(ae+1),Q=f+(he+1)+j*(ae+1),ee=f+(he+1)+j*ae;c.push(te,fe,ee),c.push(fe,Q,ee),H+=6}a.addGroup(d,H,_),d+=H,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(s){let e={};for(let t=0;t<s.length;t++){let n=yr(s[t]);for(let i in n)e[i]=n[i]}return e}function tA(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Nd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var nA={clone:yr,merge:pn},iA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iA,this.fragmentShader=sA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=tA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ra=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new L,Ef=new Me,Tf=new Me,qt=class extends Ra{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Tf),t.subVectors(Tf,Ef)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Zs=1,Zl=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qt(js,Zs,e,t);i.layers=this.layers,this.add(i);let r=new qt(js,Zs,e,t);r.layers=this.layers,this.add(r);let o=new qt(js,Zs,e,t);o.layers=this.layers,this.add(o);let a=new qt(js,Zs,e,t);a.layers=this.layers,this.add(a);let c=new qt(js,Zs,e,t);c.layers=this.layers,this.add(c);let l=new qt(js,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},Pa=class extends nn{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:fr,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$l=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Pa(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new In(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Yi});r.uniforms.tEquirect.value=t;let o=new Ue(i,r),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=yn),new Zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Jc=new L,rA=new L,oA=new tt,wi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Jc.subVectors(n,t).cross(rA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Jc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||oA.getNormalMatrix(e),i=this.coplanarPoint(Jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Pn,na=new L,uo=class{constructor(e=new wi,t=new wi,n=new wi,i=new wi,r=new wi,o=new wi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],A=i[9],g=i[10],m=i[11],p=i[12],x=i[13],w=i[14],v=i[15];if(n[0].setComponents(c-r,f-l,m-d,v-p).normalize(),n[1].setComponents(c+r,f+l,m+d,v+p).normalize(),n[2].setComponents(c+o,f+h,m+A,v+x).normalize(),n[3].setComponents(c-o,f-h,m-A,v-x).normalize(),n[4].setComponents(c-a,f-u,m-g,v-w).normalize(),t===bi)n[5].setComponents(c+a,f+u,m+g,v+w).normalize();else if(t===Ma)n[5].setComponents(a,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(na.x=i.normal.x>0?e.max.x:e.min.x,na.y=i.normal.y>0?e.max.y:e.min.y,na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Od(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function aA(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,A)=>d.start-A.start);let f=0;for(let d=1;d<u.length;d++){let A=u[f],g=u[d];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,A=u.length;d<A;d++){let g=u[d];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Vt=class s extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],A=[],g=[],m=[];for(let p=0;p<h;p++){let x=p*f-o;for(let w=0;w<l;w++){let v=w*u-r;A.push(v,-x,0),g.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let w=x+l*p,v=x+l*(p+1),C=x+1+l*(p+1),b=x+1+l*p;d.push(w,v,b),d.push(v,C,b)}this.setIndex(d),this.setAttribute("position",new it(A,3)),this.setAttribute("normal",new it(g,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},cA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lA=`#ifdef USE_ALPHAHASH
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
#endif`,hA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pA=`#ifdef USE_AOMAP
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
#endif`,mA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,AA=`#ifdef USE_BATCHING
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
#endif`,gA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_A=`#ifdef USE_IRIDESCENCE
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
#endif`,wA=`#ifdef USE_BUMPMAP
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
#endif`,MA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,EA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,TA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,SA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,CA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,RA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,PA=`#if defined( USE_COLOR_ALPHA )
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
#endif`,IA=`#define PI 3.141592653589793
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
} // validated`,DA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,LA=`vec3 transformedNormal = objectNormal;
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
#endif`,BA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OA="gl_FragColor = linearToOutputTexel( gl_FragColor );",kA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,HA=`#ifdef USE_ENVMAP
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
#endif`,zA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,GA=`#ifdef USE_ENVMAP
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
#endif`,QA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,VA=`#ifdef USE_ENVMAP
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
#endif`,WA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,XA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,KA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qA=`#ifdef USE_GRADIENTMAP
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
}`,JA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$A=`uniform bool receiveShadow;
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
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,og=`struct PhysicalMaterial {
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
}`,ag=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c0=`uniform sampler2D t2D;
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`uniform float scale;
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
}`,y0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,w0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
}`,b0=`#define LAMBERT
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
}`,E0=`#define MATCAP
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
}`,T0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,C0=`#define NORMAL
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
}`,R0=`#define PHONG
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
}`,P0=`#define PHONG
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
}`,I0=`#define STANDARD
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
}`,D0=`#define STANDARD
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
}`,L0=`#define TOON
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
}`,B0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,F0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,O0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,H0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:cA,alphahash_pars_fragment:lA,alphamap_fragment:hA,alphamap_pars_fragment:uA,alphatest_fragment:fA,alphatest_pars_fragment:dA,aomap_fragment:pA,aomap_pars_fragment:mA,batching_pars_vertex:AA,batching_vertex:gA,begin_vertex:vA,beginnormal_vertex:xA,bsdfs:yA,iridescence_fragment:_A,bumpmap_pars_fragment:wA,clipping_planes_fragment:MA,clipping_planes_pars_fragment:bA,clipping_planes_pars_vertex:EA,clipping_planes_vertex:TA,color_fragment:SA,color_pars_fragment:CA,color_pars_vertex:RA,color_vertex:PA,common:IA,cube_uv_reflection_fragment:DA,defaultnormal_vertex:LA,displacementmap_pars_vertex:BA,displacementmap_vertex:UA,emissivemap_fragment:FA,emissivemap_pars_fragment:NA,colorspace_fragment:OA,colorspace_pars_fragment:kA,envmap_fragment:HA,envmap_common_pars_fragment:zA,envmap_pars_fragment:GA,envmap_pars_vertex:QA,envmap_physical_pars_fragment:eg,envmap_vertex:VA,fog_vertex:WA,fog_pars_vertex:XA,fog_fragment:YA,fog_pars_fragment:KA,gradientmap_pars_fragment:qA,lightmap_pars_fragment:JA,lights_lambert_fragment:jA,lights_lambert_pars_fragment:ZA,lights_pars_begin:$A,lights_toon_fragment:tg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:og,lights_fragment_begin:ag,lights_fragment_maps:cg,lights_fragment_end:lg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:Ag,map_particle_pars_fragment:gg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:xg,morphinstance_vertex:yg,morphcolor_vertex:_g,morphnormal_vertex:wg,morphtarget_pars_vertex:Mg,morphtarget_vertex:bg,normal_fragment_begin:Eg,normal_fragment_maps:Tg,normal_pars_fragment:Sg,normal_pars_vertex:Cg,normal_vertex:Rg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Bg,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Ng,project_vertex:Og,dithering_fragment:kg,dithering_pars_fragment:Hg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:Yg,skinning_pars_vertex:Kg,skinning_vertex:qg,skinnormal_vertex:Jg,specularmap_fragment:jg,specularmap_pars_fragment:Zg,tonemapping_fragment:$g,tonemapping_pars_fragment:e0,transmission_fragment:t0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:r0,worldpos_vertex:o0,background_vert:a0,background_frag:c0,backgroundCube_vert:l0,backgroundCube_frag:h0,cube_vert:u0,cube_frag:f0,depth_vert:d0,depth_frag:p0,distanceRGBA_vert:m0,distanceRGBA_frag:A0,equirect_vert:g0,equirect_frag:v0,linedashed_vert:x0,linedashed_frag:y0,meshbasic_vert:_0,meshbasic_frag:w0,meshlambert_vert:M0,meshlambert_frag:b0,meshmatcap_vert:E0,meshmatcap_frag:T0,meshnormal_vert:S0,meshnormal_frag:C0,meshphong_vert:R0,meshphong_frag:P0,meshphysical_vert:I0,meshphysical_frag:D0,meshtoon_vert:L0,meshtoon_frag:B0,points_vert:U0,points_frag:F0,shadow_vert:N0,shadow_frag:O0,sprite_vert:k0,sprite_frag:H0},ye={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},oi={basic:{uniforms:pn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:pn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new me(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:pn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:pn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:pn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new me(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:pn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:pn([ye.points,ye.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:pn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:pn([ye.common,ye.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:pn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:pn([ye.sprite,ye.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:pn([ye.common,ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:pn([ye.lights,ye.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};oi.physical={uniforms:pn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var ia={r:0,b:0,g:0},vs=new Nn,z0=new Ge;function G0(s,e,t,n,i,r,o){let a=new me(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function A(x){let w=x.isScene===!0?x.background:null;return w&&w.isTexture&&(w=(x.backgroundBlurriness>0?t:e).get(w)),w}function g(x){let w=!1,v=A(x);v===null?p(a,c):v&&v.isColor&&(p(v,1),w=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,w){let v=A(w);v&&(v.isCubeTexture||v.mapping===Ja)?(h===void 0&&(h=new Ue(new In(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:yr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vs.copy(w.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(vs)),h.material.toneMapped=ht.getTransfer(v.colorSpace)!==bt,(u!==v||f!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ue(new Vt(2,2),new Mn({name:"BackgroundMaterial",uniforms:yr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ht.getTransfer(v.colorSpace)!==bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,w){x.getRGB(ia,Nd(s)),n.buffers.color.setClear(ia.r,ia.g,ia.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:g,addToRenderList:m}}function Q0(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(y,P,k,B,V){let j=!1,X=u(B,k,P);r!==X&&(r=X,l(r.object)),j=d(y,B,k,V),j&&A(y,B,k,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(y,P,k,B),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,k){let B=k.wireframe===!0,V=n[y.id];V===void 0&&(V={},n[y.id]=V);let j=V[P.id];j===void 0&&(j={},V[P.id]=j);let X=j[B];return X===void 0&&(X=f(c()),j[B]=X),X}function f(y){let P=[],k=[],B=[];for(let V=0;V<t;V++)P[V]=0,k[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:B,object:y,attributes:{},index:null}}function d(y,P,k,B){let V=r.attributes,j=P.attributes,X=0,G=k.getAttributes();for(let H in G)if(G[H].location>=0){let ae=V[H],he=j[H];if(he===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(he=y.instanceColor)),ae===void 0||ae.attribute!==he||he&&ae.data!==he.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function A(y,P,k,B){let V={},j=P.attributes,X=0,G=k.getAttributes();for(let H in G)if(G[H].location>=0){let ae=j[H];ae===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor));let he={};he.attribute=ae,ae&&ae.data&&(he.data=ae.data),V[H]=he,X++}r.attributes=V,r.attributesNum=X,r.index=B}function g(){let y=r.newAttributes;for(let P=0,k=y.length;P<k;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){let k=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;k[y]=1,B[y]===0&&(s.enableVertexAttribArray(y),B[y]=1),V[y]!==P&&(s.vertexAttribDivisor(y,P),V[y]=P)}function x(){let y=r.newAttributes,P=r.enabledAttributes;for(let k=0,B=P.length;k<B;k++)P[k]!==y[k]&&(s.disableVertexAttribArray(k),P[k]=0)}function w(y,P,k,B,V,j,X){X===!0?s.vertexAttribIPointer(y,P,k,V,j):s.vertexAttribPointer(y,P,k,B,V,j)}function v(y,P,k,B){g();let V=B.attributes,j=k.getAttributes(),X=P.defaultAttributeValues;for(let G in j){let H=j[G];if(H.location>=0){let se=V[G];if(se===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),se!==void 0){let ae=se.normalized,he=se.itemSize,te=e.get(se);if(te===void 0)continue;let fe=te.buffer,Q=te.type,ee=te.bytesPerElement,de=Q===s.INT||Q===s.UNSIGNED_INT||se.gpuType===Bh;if(se.isInterleavedBufferAttribute){let $=se.data,Ae=$.stride,Re=se.offset;if($.isInstancedInterleavedBuffer){for(let ze=0;ze<H.locationSize;ze++)p(H.location+ze,$.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ze=0;ze<H.locationSize;ze++)m(H.location+ze);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let ze=0;ze<H.locationSize;ze++)w(H.location+ze,he/H.locationSize,Q,ae,Ae*ee,(Re+he/H.locationSize*ze)*ee,de)}else{if(se.isInstancedBufferAttribute){for(let $=0;$<H.locationSize;$++)p(H.location+$,se.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let $=0;$<H.locationSize;$++)m(H.location+$);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let $=0;$<H.locationSize;$++)w(H.location+$,he/H.locationSize,Q,ae,he*ee,he/H.locationSize*$*ee,de)}}else if(X!==void 0){let ae=X[G];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(H.location,ae);break;case 3:s.vertexAttrib3fv(H.location,ae);break;case 4:s.vertexAttrib4fv(H.location,ae);break;default:s.vertexAttrib1fv(H.location,ae)}}}}x()}function C(){D();for(let y in n){let P=n[y];for(let k in P){let B=P[k];for(let V in B)h(B[V].object),delete B[V];delete P[k]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let k in P){let B=P[k];for(let V in B)h(B[V].object),delete B[V];delete P[k]}delete n[y.id]}function T(y){for(let P in n){let k=n[P];if(k[y.id]===void 0)continue;let B=k[y.id];for(let V in B)h(B[V].object),delete B[V];delete k[y.id]}}function D(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function V0(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let A=0;A<u;A++)d+=h[A];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let A=0;A<l.length;A++)o(l[A],h[A],f[A]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let A=0;for(let g=0;g<u;g++)A+=h[g]*f[g];t.update(A,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function W0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==_n&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let D=T===vo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Si&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Cn&&!D)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=A>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:C,maxSamples:b}}function X0(s){let e=this,t=null,n=0,i=!1,r=!1,o=new wi,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let A=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||A===null||A.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,w=x*4,v=p.clippingState||null;c.value=v,v=h(A,f,w,d);for(let C=0;C!==w;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,A){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,A!==!0||m===null){let p=d+g*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,v=d;w!==g;++w,v+=4)o.copy(u[w]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Y0(s){let e=new WeakMap;function t(o,a){return a===ao?o.mapping=fr:a===_l&&(o.mapping=dr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ao||a===_l)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $l(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var _r=class extends Ra{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},or=4,Sf=[.125,.215,.35,.446,.526,.582],ws=20,jc=new _r,Cf=new me,Zc=null,$c=0,el=0,tl=!1,ys=(1+Math.sqrt(5))/2,$s=1/ys,Rf=[new L(-ys,$s,0),new L(ys,$s,0),new L(-$s,0,ys),new L($s,0,ys),new L(0,ys,-$s),new L(0,ys,$s),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],wr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Zc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zc,$c,el),this._renderer.xr.enabled=tl,e.scissorTest=!1,sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:vo,format:_n,colorSpace:sn,depthBuffer:!1},i=Pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K0(r)),this._blurMaterial=q0(r,e,t)}return i}_compileMaterial(e){let t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,jc)}_sceneToCubeUV(e,t,n,i){let a=new qt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Cf),h.toneMapping=Ki,h.autoClear=!1;let d=new Ft({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),A=new Ue(new In,d),g=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,g=!0):(d.color.copy(Cf),g=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;sa(i,x*w,p>2?w:0,w,w),h.setRenderTarget(i),g&&h.render(A,a),h.render(e,a)}A.geometry.dispose(),A.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===fr||e.mapping===dr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;sa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,jc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rf[(i-r-1)%Rf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ue(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ws-1),g=r/A,m=isFinite(r)?1+Math.floor(h*g):ws;m>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ws}`);let p=[],x=0;for(let T=0;T<ws;++T){let D=T/g,_=Math.exp(-D*D/2);p.push(_),T===0?x+=_:T<m&&(x+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=A,f.mipInt.value=w-n;let v=this._sizeLods[i],C=3*v*(i>w-or?i-w+or:0),b=4*(this._cubeSize-v);sa(t,C,b,3*v,2*v),c.setRenderTarget(t),c.render(u,jc)}};function K0(s){let e=[],t=[],n=[],i=s,r=s-or+1+Sf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-or?c=Sf[o-s+or-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,A=6,g=3,m=2,p=1,x=new Float32Array(g*A*d),w=new Float32Array(m*A*d),v=new Float32Array(p*A*d);for(let b=0;b<d;b++){let T=b%3*2/3-1,D=b>2?0:-1,_=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];x.set(_,g*A*b),w.set(f,m*A*b);let y=[b,b,b,b,b,b];v.set(y,p*A*b)}let C=new Tt;C.setAttribute("position",new Et(x,g)),C.setAttribute("uv",new Et(w,m)),C.setAttribute("faceIndex",new Et(v,p)),e.push(C),i>or&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pf(s,e,t){let n=new Ci(s,e,t);return n.texture.mapping=Ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function q0(s,e,t){let n=new Float32Array(ws),i=new L(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function If(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Df(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function J0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ao||c===_l,h=c===fr||c===dr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new wr(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new wr(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function j0(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&$r("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Z0(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let A in f.attributes)e.remove(f.attributes[A]);for(let A in f.morphAttributes){let g=f.morphAttributes[A];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let A in f)e.update(f[A],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let A in d){let g=d[A];for(let m=0,p=g.length;m<p;m++)e.update(g[m],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,A=u.attributes.position,g=0;if(d!==null){let x=d.array;g=d.version;for(let w=0,v=x.length;w<v;w+=3){let C=x[w+0],b=x[w+1],T=x[w+2];f.push(C,b,b,T,T,C)}}else if(A!==void 0){let x=A.array;g=A.version;for(let w=0,v=x.length/3-1;w<v;w+=3){let C=w+0,b=w+1,T=w+2;f.push(C,b,b,T,T,C)}}else return;let m=new(Ud(f)?Ca:Sa)(f,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $0(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,A){A!==0&&(s.drawElementsInstanced(n,d,r,f*o,A),t.update(d,n,A))}function h(f,d,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,A);let m=0;for(let p=0;p<A;p++)m+=d[p];t.update(m,n,1)}function u(f,d,A,g){if(A===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,A);let p=0;for(let x=0;x<A;x++)p+=d[x]*g[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ev(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function tv(s,e,t){let n=new WeakMap,i=new dt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let _=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;d===!0&&(w=1),A===!0&&(w=2),g===!0&&(w=3);let v=a.attributes.position.count*w,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*C*4*u),T=new Ea(b,v,C,u);T.type=Cn,T.needsUpdate=!0;let D=w*4;for(let y=0;y<u;y++){let P=m[y],k=p[y],B=x[y],V=v*C*4*y;for(let j=0;j<P.count;j++){let X=j*D;d===!0&&(i.fromBufferAttribute(P,j),b[V+X+0]=i.x,b[V+X+1]=i.y,b[V+X+2]=i.z,b[V+X+3]=0),A===!0&&(i.fromBufferAttribute(k,j),b[V+X+4]=i.x,b[V+X+5]=i.y,b[V+X+6]=i.z,b[V+X+7]=0),g===!0&&(i.fromBufferAttribute(B,j),b[V+X+8]=i.x,b[V+X+9]=i.y,b[V+X+10]=i.z,b[V+X+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new Me(v,C)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let A=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",A),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function nv(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ia=class extends nn{constructor(e,t,n,i,r,o,a,c,l,h=cr){if(h!==cr&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cr&&(n=Ms),n===void 0&&h===mr&&(n=pr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kd=new nn,Lf=new Ia(1,1),Hd=new Ea,zd=new jl,Gd=new Pa,Bf=[],Uf=[],Ff=new Float32Array(16),Nf=new Float32Array(9),Of=new Float32Array(4);function Sr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Bf[i];if(r===void 0&&(r=new Float32Array(i),Bf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function $a(s,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function iv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function av(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;Of.set(n),s.uniformMatrix2fv(this.addr,!1,Of),jt(t,n)}}function cv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;Nf.set(n),s.uniformMatrix3fv(this.addr,!1,Nf),jt(t,n)}}function lv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,n))return;Ff.set(n),s.uniformMatrix4fv(this.addr,!1,Ff),jt(t,n)}}function hv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function dv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function pv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function mv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function Av(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function vv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lf.compareFunction=Ld,r=Lf):r=kd,t.setTexture2D(e||r,i)}function xv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||zd,i)}function yv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Gd,i)}function _v(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Hd,i)}function wv(s){switch(s){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return fv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return Av;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return _v}}function Mv(s,e){s.uniform1fv(this.addr,e)}function bv(s,e){let t=Sr(e,this.size,2);s.uniform2fv(this.addr,t)}function Ev(s,e){let t=Sr(e,this.size,3);s.uniform3fv(this.addr,t)}function Tv(s,e){let t=Sr(e,this.size,4);s.uniform4fv(this.addr,t)}function Sv(s,e){let t=Sr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Cv(s,e){let t=Sr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Rv(s,e){let t=Sr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Pv(s,e){s.uniform1iv(this.addr,e)}function Iv(s,e){s.uniform2iv(this.addr,e)}function Dv(s,e){s.uniform3iv(this.addr,e)}function Lv(s,e){s.uniform4iv(this.addr,e)}function Bv(s,e){s.uniform1uiv(this.addr,e)}function Uv(s,e){s.uniform2uiv(this.addr,e)}function Fv(s,e){s.uniform3uiv(this.addr,e)}function Nv(s,e){s.uniform4uiv(this.addr,e)}function Ov(s,e,t){let n=this.cache,i=e.length,r=$a(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||kd,r[o])}function kv(s,e,t){let n=this.cache,i=e.length,r=$a(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||zd,r[o])}function Hv(s,e,t){let n=this.cache,i=e.length,r=$a(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Gd,r[o])}function zv(s,e,t){let n=this.cache,i=e.length,r=$a(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Hd,r[o])}function Gv(s){switch(s){case 5126:return Mv;case 35664:return bv;case 35665:return Ev;case 35666:return Tv;case 35674:return Sv;case 35675:return Cv;case 35676:return Rv;case 5124:case 35670:return Pv;case 35667:case 35671:return Iv;case 35668:case 35672:return Dv;case 35669:case 35673:return Lv;case 5125:return Bv;case 36294:return Uv;case 36295:return Fv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return zv}}var eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wv(t.type)}},th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gv(t.type)}},nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},nl=/(\w+)(\])?(\[|\.)?/g;function kf(s,e){s.seq.push(e),s.map[e.id]=e}function Qv(s,e,t){let n=s.name,i=n.length;for(nl.lastIndex=0;;){let r=nl.exec(n),o=nl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){kf(t,l===void 0?new eh(a,s,e):new th(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new nh(a),kf(t,u)),t=u}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Qv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Hf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Vv=37297,Wv=0;function Xv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var zf=new tt;function Yv(s){ht._getMatrix(zf,ht.workingColorSpace,s);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(s)){case Za:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Gf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Xv(s.getShaderSource(e),o)}else return i}function Kv(s,e){let t=Yv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qv(s,e){let t;switch(e){case rm:t="Linear";break;case om:t="Reinhard";break;case am:t="Cineon";break;case Dh:t="ACESFilmic";break;case lm:t="AgX";break;case hm:t="Neutral";break;case cm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ra=new L;function Jv(){ht.getLuminanceCoefficients(ra);let s=ra.x.toFixed(4),e=ra.y.toFixed(4),t=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function Zv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $v(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function eo(s){return s!==""}function Qf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(s){return s.replace(ex,nx)}var tx=new Map;function nx(s,e){let t=et[e];if(t===void 0){let n=tx.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ih(t)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(s){return s.replace(ix,sx)}function sx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xf(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===xd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ih?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function ox(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fr:case dr:e="ENVMAP_TYPE_CUBE";break;case Ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ax(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case dr:e="ENVMAP_MODE_REFRACTION";break}return e}function cx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yd:e="ENVMAP_BLENDING_MULTIPLY";break;case im:e="ENVMAP_BLENDING_MIX";break;case sm:e="ENVMAP_BLENDING_ADD";break}return e}function lx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=rx(t),l=ox(t),h=ax(t),u=cx(t),f=lx(t),d=jv(t),A=Zv(r),g=i.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(eo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(eo).join(`
`),p.length>0&&(p+=`
`)):(m=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),p=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?et.tonemapping_pars_fragment:"",t.toneMapping!==Ki?qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Kv("linearToOutputTexel",t.outputColorSpace),Jv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),o=ih(o),o=Qf(o,t),o=Vf(o,t),a=ih(a),a=Qf(a,t),a=Vf(a,t),o=Wf(o),a=Wf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=x+m+o,v=x+p+a,C=Hf(i,i.VERTEX_SHADER,w),b=Hf(i,i.FRAGMENT_SHADER,v);i.attachShader(g,C),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(P){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(g).trim(),B=i.getShaderInfoLog(C).trim(),V=i.getShaderInfoLog(b).trim(),j=!0,X=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,C,b);else{let G=Gf(i,C,"vertex"),H=Gf(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+G+`
`+H)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||V==="")&&(X=!1);X&&(P.diagnostics={runnable:j,programLog:k,vertexShader:{log:B,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(C),i.deleteShader(b),D=new hr(i,g),_=$v(i,g)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,Vv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=b,this}var ux=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rh(e),t.set(e,n)),n}},rh=class{constructor(e){this.id=ux++,this.code=e,this.usedTimes=0}};function fx(s,e,t,n,i,r,o){let a=new Ta,c=new sh,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,P,k,B){let V=k.fog,j=B.geometry,X=_.isMeshStandardMaterial?k.environment:null,G=(_.isMeshStandardMaterial?t:e).get(_.envMap||X),H=G&&G.mapping===Ja?G.image.height:null,se=A[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let ae=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,he=ae!==void 0?ae.length:0,te=0;j.morphAttributes.position!==void 0&&(te=1),j.morphAttributes.normal!==void 0&&(te=2),j.morphAttributes.color!==void 0&&(te=3);let fe,Q,ee,de;if(se){let pt=oi[se];fe=pt.vertexShader,Q=pt.fragmentShader}else fe=_.vertexShader,Q=_.fragmentShader,c.update(_),ee=c.getVertexShaderID(_),de=c.getFragmentShaderID(_);let $=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),Re=B.isInstancedMesh===!0,ze=B.isBatchedMesh===!0,At=!!_.map,nt=!!_.matcap,xt=!!G,z=!!_.aoMap,vn=!!_.lightMap,lt=!!_.bumpMap,je=!!_.normalMap,Oe=!!_.displacementMap,yt=!!_.emissiveMap,Ne=!!_.metalnessMap,I=!!_.roughnessMap,M=_.anisotropy>0,Y=_.clearcoat>0,ie=_.dispersion>0,ce=_.iridescence>0,ne=_.sheen>0,Ie=_.transmission>0,xe=M&&!!_.anisotropyMap,Se=Y&&!!_.clearcoatMap,st=Y&&!!_.clearcoatNormalMap,le=Y&&!!_.clearcoatRoughnessMap,Ee=ce&&!!_.iridescenceMap,ke=ce&&!!_.iridescenceThicknessMap,Ve=ne&&!!_.sheenColorMap,Ce=ne&&!!_.sheenRoughnessMap,rt=!!_.specularMap,$e=!!_.specularColorMap,_t=!!_.specularIntensityMap,U=Ie&&!!_.transmissionMap,pe=Ie&&!!_.thicknessMap,Z=!!_.gradientMap,re=!!_.alphaMap,be=_.alphaTest>0,we=!!_.alphaHash,Ze=!!_.extensions,Lt=Ki;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Lt=s.toneMapping);let Xt={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:fe,fragmentShader:Q,defines:_.defines,customVertexShaderID:ee,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ze,batchingColor:ze&&B._colorsTexture!==null,instancing:Re,instancingColor:Re&&B.instanceColor!==null,instancingMorph:Re&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:sn,alphaToCoverage:!!_.alphaToCoverage,map:At,matcap:nt,envMap:xt,envMapMode:xt&&G.mapping,envMapCubeUVHeight:H,aoMap:z,lightMap:vn,bumpMap:lt,normalMap:je,displacementMap:f&&Oe,emissiveMap:yt,normalMapObjectSpace:je&&_.normalMapType===mm,normalMapTangentSpace:je&&_.normalMapType===Dd,metalnessMap:Ne,roughnessMap:I,anisotropy:M,anisotropyMap:xe,clearcoat:Y,clearcoatMap:Se,clearcoatNormalMap:st,clearcoatRoughnessMap:le,dispersion:ie,iridescence:ce,iridescenceMap:Ee,iridescenceThicknessMap:ke,sheen:ne,sheenColorMap:Ve,sheenRoughnessMap:Ce,specularMap:rt,specularColorMap:$e,specularIntensityMap:_t,transmission:Ie,transmissionMap:U,thicknessMap:pe,gradientMap:Z,opaque:_.transparent===!1&&_.blending===ar&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:be,alphaHash:we,combine:_.combine,mapUv:At&&g(_.map.channel),aoMapUv:z&&g(_.aoMap.channel),lightMapUv:vn&&g(_.lightMap.channel),bumpMapUv:lt&&g(_.bumpMap.channel),normalMapUv:je&&g(_.normalMap.channel),displacementMapUv:Oe&&g(_.displacementMap.channel),emissiveMapUv:yt&&g(_.emissiveMap.channel),metalnessMapUv:Ne&&g(_.metalnessMap.channel),roughnessMapUv:I&&g(_.roughnessMap.channel),anisotropyMapUv:xe&&g(_.anisotropyMap.channel),clearcoatMapUv:Se&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:st&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&g(_.sheenRoughnessMap.channel),specularMapUv:rt&&g(_.specularMap.channel),specularColorMapUv:$e&&g(_.specularColorMap.channel),specularIntensityMapUv:_t&&g(_.specularIntensityMap.channel),transmissionMapUv:U&&g(_.transmissionMap.channel),thicknessMapUv:pe&&g(_.thicknessMap.channel),alphaMapUv:re&&g(_.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(je||M),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(At||re),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ae,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:te,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Lt,decodeVideoTexture:At&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===bt,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ct,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)y.push(P),y.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(x(y,_),w(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function x(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function w(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let y=A[_.type],P;if(y){let k=oi[y];P=nA.clone(k.uniforms)}else P=_.uniforms;return P}function C(_,y){let P;for(let k=0,B=h.length;k<B;k++){let V=h[k];if(V.cacheKey===y){P=V,++P.usedTimes;break}}return P===void 0&&(P=new hx(s,y,_,r),h.push(P)),P}function b(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function T(_){c.remove(_)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:D}}function dx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function px(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Yf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Kf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,A,g,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:A,renderOrder:u.renderOrder,z:g,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=A,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function a(u,f,d,A,g,m){let p=o(u,f,d,A,g,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,A,g,m){let p=o(u,f,d,A,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||px),n.length>1&&n.sort(f||Yf),i.length>1&&i.sort(f||Yf)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function mx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Kf,s.set(n,[o])):i>=r.length?(o=new Kf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ax(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new me};break;case"SpotLight":t={position:new L,direction:new L,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function gx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var vx=0;function xx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function yx(s){let e=new Ax,t=gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new Ge,o=new Ge;function a(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,A=0,g=0,m=0,p=0,x=0,w=0,v=0,C=0,b=0,T=0;l.sort(xx);for(let _=0,y=l.length;_<y;_++){let P=l[_],k=P.color,B=P.intensity,V=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*B,u+=k.g*B,f+=k.b*B;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],B);T++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,H=t.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=j,n.directionalShadowMatrix[d]=P.shadow.matrix,x++}n.directional[d]=X,d++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(B),X.distance=V,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[g]=X;let G=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,G.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[g]=G.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=j,v++}g++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(k).multiplyScalar(B),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let G=P.shadow,H=t.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,n.pointShadow[A]=H,n.pointShadowMap[A]=j,n.pointShadowMatrix[A]=P.shadow.matrix,w++}n.point[A]=X,A++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(B),X.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=X,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==A||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==x||D.numPointShadows!==w||D.numSpotShadows!==v||D.numSpotMaps!==C||D.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=A,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,D.directionalLength=d,D.pointLength=A,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=x,D.numPointShadows=w,D.numSpotShadows=v,D.numSpotMaps=C,D.numLightProbes=T,n.version=vx++)}function c(l,h){let u=0,f=0,d=0,A=0,g=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let w=l[p];if(w.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(w.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let v=n.rectArea[A];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),A++}else if(w.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function qf(s){let e=new yx(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function _x(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new qf(s),e.set(i,[a])):r>=o.length?(a=new qf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var oh=class extends wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ah=class extends wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`;function bx(s,e,t){let n=new uo,i=new Me,r=new Me,o=new dt,a=new oh({depthPacking:pm}),c=new ah,l={},h=t.maxTextureSize,u={[ci]:tn,[tn]:ci,[Ct]:Ct},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:wx,fragmentShader:Mx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let A=new Tt;A.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ue(A,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xd;let p=this.type;this.render=function(b,T,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let _=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Yi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=p!==_i&&this.type===_i,V=p===_i&&this.type!==_i;for(let j=0,X=b.length;j<X;j++){let G=b[j],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let se=H.getFrameExtents();if(i.multiply(se),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/se.x),i.x=r.x*se.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/se.y),i.y=r.y*se.y,H.mapSize.y=r.y)),H.map===null||B===!0||V===!0){let he=this.type!==_i?{minFilter:un,magFilter:un}:{};H.map!==null&&H.map.dispose(),H.map=new Ci(i.x,i.y,he),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let ae=H.getViewportCount();for(let he=0;he<ae;he++){let te=H.getViewport(he);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),k.viewport(o),H.updateMatrices(G,he),n=H.getFrustum(),v(T,D,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===_i&&x(H,D),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(_,y,P)};function x(b,T){let D=e.update(g);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ci(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,D,f,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,D,d,g,null)}function w(b,T,D,_){let y=null,P=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)y=P;else if(y=D.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=y.uuid,B=T.uuid,V=l[k];V===void 0&&(V={},l[k]=V);let j=V[B];j===void 0&&(j=y.clone(),V[B]=j,T.addEventListener("dispose",C)),y=j}if(y.visible=T.visible,y.wireframe=T.wireframe,_===_i?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=s.properties.get(y);k.light=D}return y}function v(b,T,D,_,y){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===_i)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);let B=e.update(b),V=b.material;if(Array.isArray(V)){let j=B.groups;for(let X=0,G=j.length;X<G;X++){let H=j[X],se=V[H.materialIndex];if(se&&se.visible){let ae=w(b,se,_,y);b.onBeforeShadow(s,b,T,D,B,ae,H),s.renderBufferDirect(D,null,B,ae,b,H),b.onAfterShadow(s,b,T,D,B,ae,H)}}}else if(V.visible){let j=w(b,V,_,y);b.onBeforeShadow(s,b,T,D,B,j,null),s.renderBufferDirect(D,null,B,j,b,null),b.onAfterShadow(s,b,T,D,B,j,null)}}let k=b.children;for(let B=0,V=k.length;B<V;B++)v(k[B],T,D,_,y)}function C(b){b.target.removeEventListener("dispose",C);for(let D in l){let _=l[D],y=b.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var Ex={[pl]:ml,[Al]:xl,[gl]:yl,[ur]:vl,[ml]:pl,[xl]:Al,[yl]:gl,[vl]:ur};function Tx(s,e){function t(){let U=!1,pe=new dt,Z=null,re=new dt(0,0,0,0);return{setMask:function(be){Z!==be&&!U&&(s.colorMask(be,be,be,be),Z=be)},setLocked:function(be){U=be},setClear:function(be,we,Ze,Lt,Xt){Xt===!0&&(be*=Lt,we*=Lt,Ze*=Lt),pe.set(be,we,Ze,Lt),re.equals(pe)===!1&&(s.clearColor(be,we,Ze,Lt),re.copy(pe))},reset:function(){U=!1,Z=null,re.set(-1,0,0,0)}}}function n(){let U=!1,pe=!1,Z=null,re=null,be=null;return{setReversed:function(we){if(pe!==we){let Ze=e.get("EXT_clip_control");pe?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);let Lt=be;be=null,this.setClear(Lt)}pe=we},getReversed:function(){return pe},setTest:function(we){we?$(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(we){Z!==we&&!U&&(s.depthMask(we),Z=we)},setFunc:function(we){if(pe&&(we=Ex[we]),re!==we){switch(we){case pl:s.depthFunc(s.NEVER);break;case ml:s.depthFunc(s.ALWAYS);break;case Al:s.depthFunc(s.LESS);break;case ur:s.depthFunc(s.LEQUAL);break;case gl:s.depthFunc(s.EQUAL);break;case vl:s.depthFunc(s.GEQUAL);break;case xl:s.depthFunc(s.GREATER);break;case yl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=we}},setLocked:function(we){U=we},setClear:function(we){be!==we&&(pe&&(we=1-we),s.clearDepth(we),be=we)},reset:function(){U=!1,Z=null,re=null,be=null,pe=!1}}}function i(){let U=!1,pe=null,Z=null,re=null,be=null,we=null,Ze=null,Lt=null,Xt=null;return{setTest:function(pt){U||(pt?$(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(pt){pe!==pt&&!U&&(s.stencilMask(pt),pe=pt)},setFunc:function(pt,xn,Dn){(Z!==pt||re!==xn||be!==Dn)&&(s.stencilFunc(pt,xn,Dn),Z=pt,re=xn,be=Dn)},setOp:function(pt,xn,Dn){(we!==pt||Ze!==xn||Lt!==Dn)&&(s.stencilOp(pt,xn,Dn),we=pt,Ze=xn,Lt=Dn)},setLocked:function(pt){U=pt},setClear:function(pt){Xt!==pt&&(s.clearStencil(pt),Xt=pt)},reset:function(){U=!1,pe=null,Z=null,re=null,be=null,we=null,Ze=null,Lt=null,Xt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],A=null,g=!1,m=null,p=null,x=null,w=null,v=null,C=null,b=null,T=new me(0,0,0),D=0,_=!1,y=null,P=null,k=null,B=null,V=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,G=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=G>=2);let se=null,ae={},he=s.getParameter(s.SCISSOR_BOX),te=s.getParameter(s.VIEWPORT),fe=new dt().fromArray(he),Q=new dt().fromArray(te);function ee(U,pe,Z,re){let be=new Uint8Array(4),we=s.createTexture();s.bindTexture(U,we),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ze=0;Ze<Z;Ze++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(pe+Ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return we}let de={};de[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),de[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),de[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(s.DEPTH_TEST),o.setFunc(ur),lt(!1),je(ju),$(s.CULL_FACE),z(Yi);function $(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Ae(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Re(U,pe){return u[U]!==pe?(s.bindFramebuffer(U,pe),u[U]=pe,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pe),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function ze(U,pe){let Z=d,re=!1;if(U){Z=f.get(pe),Z===void 0&&(Z=[],f.set(pe,Z));let be=U.textures;if(Z.length!==be.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let we=0,Ze=be.length;we<Ze;we++)Z[we]=s.COLOR_ATTACHMENT0+we;Z.length=be.length,re=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,re=!0);re&&s.drawBuffers(Z)}function At(U){return A!==U?(s.useProgram(U),A=U,!0):!1}let nt={[_s]:s.FUNC_ADD,[Hp]:s.FUNC_SUBTRACT,[zp]:s.FUNC_REVERSE_SUBTRACT};nt[Gp]=s.MIN,nt[Qp]=s.MAX;let xt={[Vp]:s.ZERO,[Wp]:s.ONE,[Xp]:s.SRC_COLOR,[fl]:s.SRC_ALPHA,[Zp]:s.SRC_ALPHA_SATURATE,[Jp]:s.DST_COLOR,[Kp]:s.DST_ALPHA,[Yp]:s.ONE_MINUS_SRC_COLOR,[dl]:s.ONE_MINUS_SRC_ALPHA,[jp]:s.ONE_MINUS_DST_COLOR,[qp]:s.ONE_MINUS_DST_ALPHA,[$p]:s.CONSTANT_COLOR,[em]:s.ONE_MINUS_CONSTANT_COLOR,[tm]:s.CONSTANT_ALPHA,[nm]:s.ONE_MINUS_CONSTANT_ALPHA};function z(U,pe,Z,re,be,we,Ze,Lt,Xt,pt){if(U===Yi){g===!0&&(Ae(s.BLEND),g=!1);return}if(g===!1&&($(s.BLEND),g=!0),U!==kp){if(U!==m||pt!==_){if((p!==_s||v!==_s)&&(s.blendEquation(s.FUNC_ADD),p=_s,v=_s),pt)switch(U){case ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ti:s.blendFunc(s.ONE,s.ONE);break;case Zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ti:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,w=null,C=null,b=null,T.set(0,0,0),D=0,m=U,_=pt}return}be=be||pe,we=we||Z,Ze=Ze||re,(pe!==p||be!==v)&&(s.blendEquationSeparate(nt[pe],nt[be]),p=pe,v=be),(Z!==x||re!==w||we!==C||Ze!==b)&&(s.blendFuncSeparate(xt[Z],xt[re],xt[we],xt[Ze]),x=Z,w=re,C=we,b=Ze),(Lt.equals(T)===!1||Xt!==D)&&(s.blendColor(Lt.r,Lt.g,Lt.b,Xt),T.copy(Lt),D=Xt),m=U,_=!1}function vn(U,pe){U.side===Ct?Ae(s.CULL_FACE):$(s.CULL_FACE);let Z=U.side===tn;pe&&(Z=!Z),lt(Z),U.blending===ar&&U.transparent===!1?z(Yi):z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let re=U.stencilWrite;a.setTest(re),re&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function je(U){U!==Np?($(s.CULL_FACE),U!==P&&(U===ju?s.cullFace(s.BACK):U===Op?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),P=U}function Oe(U){U!==k&&(X&&s.lineWidth(U),k=U)}function yt(U,pe,Z){U?($(s.POLYGON_OFFSET_FILL),(B!==pe||V!==Z)&&(s.polygonOffset(pe,Z),B=pe,V=Z)):Ae(s.POLYGON_OFFSET_FILL)}function Ne(U){U?$(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function I(U){U===void 0&&(U=s.TEXTURE0+j-1),se!==U&&(s.activeTexture(U),se=U)}function M(U,pe,Z){Z===void 0&&(se===null?Z=s.TEXTURE0+j-1:Z=se);let re=ae[Z];re===void 0&&(re={type:void 0,texture:void 0},ae[Z]=re),(re.type!==U||re.texture!==pe)&&(se!==Z&&(s.activeTexture(Z),se=Z),s.bindTexture(U,pe||de[U]),re.type=U,re.texture=pe)}function Y(){let U=ae[se];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ie(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ve(U){fe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),fe.copy(U))}function Ce(U){Q.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Q.copy(U))}function rt(U,pe){let Z=l.get(pe);Z===void 0&&(Z=new WeakMap,l.set(pe,Z));let re=Z.get(U);re===void 0&&(re=s.getUniformBlockIndex(pe,U.name),Z.set(U,re))}function $e(U,pe){let re=l.get(pe).get(U);c.get(pe)!==re&&(s.uniformBlockBinding(pe,re,U.__bindingPointIndex),c.set(pe,re))}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},se=null,ae={},u={},f=new WeakMap,d=[],A=null,g=!1,m=null,p=null,x=null,w=null,v=null,C=null,b=null,T=new me(0,0,0),D=0,_=!1,y=null,P=null,k=null,B=null,V=null,fe.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:Ae,bindFramebuffer:Re,drawBuffers:ze,useProgram:At,setBlending:z,setMaterial:vn,setFlipSided:lt,setCullFace:je,setLineWidth:Oe,setPolygonOffset:yt,setScissorTest:Ne,activeTexture:I,bindTexture:M,unbindTexture:Y,compressedTexImage2D:ie,compressedTexImage3D:ce,texImage2D:Ee,texImage3D:ke,updateUBOMapping:rt,uniformBlockBinding:$e,texStorage2D:st,texStorage3D:le,texSubImage2D:ne,texSubImage3D:Ie,compressedTexSubImage2D:xe,compressedTexSubImage3D:Se,scissor:Ve,viewport:Ce,reset:_t}}function Jf(s,e,t,n){let i=Sx(n);switch(t){case Ed:return s*e;case Sd:return s*e;case Cd:return s*e*2;case Nh:return s*e/i.components*i.byteLength;case Oh:return s*e/i.components*i.byteLength;case Rd:return s*e*2/i.components*i.byteLength;case kh:return s*e*2/i.components*i.byteLength;case Td:return s*e*3/i.components*i.byteLength;case _n:return s*e*4/i.components*i.byteLength;case Hh:return s*e*4/i.components*i.byteLength;case ga:case va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xa:case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ml:case El:return Math.max(s,16)*Math.max(e,8)/4;case wl:case bl:return Math.max(s,8)*Math.max(e,8)/2;case Tl:case Sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Il:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _a:case Ql:case Vl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pd:case Wl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Xl:case Yl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sx(s){switch(s){case Si:case wd:return{byteLength:1,components:1};case lo:case Md:case vo:return{byteLength:2,components:1};case Uh:case Fh:return{byteLength:2,components:4};case Ms:case Bh:case Cn:return{byteLength:4,components:1};case bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Cx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(I,M){return d?new OffscreenCanvas(I,M):ho("canvas")}function g(I,M,Y){let ie=1,ce=Ne(I);if((ce.width>Y||ce.height>Y)&&(ie=Y/Math.max(ce.width,ce.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ne=Math.floor(ie*ce.width),Ie=Math.floor(ie*ce.height);u===void 0&&(u=A(ne,Ie));let xe=M?A(ne,Ie):u;return xe.width=ne,xe.height=Ie,xe.getContext("2d").drawImage(I,0,0,ne,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ne+"x"+Ie+")."),xe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(I,M,Y,ie,ce=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ne=M;if(M===s.RED&&(Y===s.FLOAT&&(ne=s.R32F),Y===s.HALF_FLOAT&&(ne=s.R16F),Y===s.UNSIGNED_BYTE&&(ne=s.R8)),M===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.R8UI),Y===s.UNSIGNED_SHORT&&(ne=s.R16UI),Y===s.UNSIGNED_INT&&(ne=s.R32UI),Y===s.BYTE&&(ne=s.R8I),Y===s.SHORT&&(ne=s.R16I),Y===s.INT&&(ne=s.R32I)),M===s.RG&&(Y===s.FLOAT&&(ne=s.RG32F),Y===s.HALF_FLOAT&&(ne=s.RG16F),Y===s.UNSIGNED_BYTE&&(ne=s.RG8)),M===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RG16UI),Y===s.UNSIGNED_INT&&(ne=s.RG32UI),Y===s.BYTE&&(ne=s.RG8I),Y===s.SHORT&&(ne=s.RG16I),Y===s.INT&&(ne=s.RG32I)),M===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),Y===s.UNSIGNED_INT&&(ne=s.RGB32UI),Y===s.BYTE&&(ne=s.RGB8I),Y===s.SHORT&&(ne=s.RGB16I),Y===s.INT&&(ne=s.RGB32I)),M===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ne=s.RGBA32UI),Y===s.BYTE&&(ne=s.RGBA8I),Y===s.SHORT&&(ne=s.RGBA16I),Y===s.INT&&(ne=s.RGBA32I)),M===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),M===s.RGBA){let Ie=ce?Za:ht.getTransfer(ie);Y===s.FLOAT&&(ne=s.RGBA32F),Y===s.HALF_FLOAT&&(ne=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ne=Ie===bt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(I,M){let Y;return I?M===null||M===Ms||M===pr?Y=s.DEPTH24_STENCIL8:M===Cn?Y=s.DEPTH32F_STENCIL8:M===lo&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ms||M===pr?Y=s.DEPTH_COMPONENT24:M===Cn?Y=s.DEPTH_COMPONENT32F:M===lo&&(Y=s.DEPTH_COMPONENT16),Y}function C(I,M){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==un&&I.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function b(I){let M=I.target;M.removeEventListener("dispose",b),D(M),M.isVideoTexture&&h.delete(M)}function T(I){let M=I.target;M.removeEventListener("dispose",T),y(M)}function D(I){let M=n.get(I);if(M.__webglInit===void 0)return;let Y=I.source,ie=f.get(Y);if(ie){let ce=ie[M.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&_(I),Object.keys(ie).length===0&&f.delete(Y)}n.remove(I)}function _(I){let M=n.get(I);s.deleteTexture(M.__webglTexture);let Y=I.source,ie=f.get(Y);delete ie[M.__cacheKey],o.memory.textures--}function y(I){let M=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let ce=0;ce<M.__webglFramebuffer[ie].length;ce++)s.deleteFramebuffer(M.__webglFramebuffer[ie][ce]);else s.deleteFramebuffer(M.__webglFramebuffer[ie]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)s.deleteFramebuffer(M.__webglFramebuffer[ie]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)M.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ie]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=I.textures;for(let ie=0,ce=Y.length;ie<ce;ie++){let ne=n.get(Y[ie]);ne.__webglTexture&&(s.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(Y[ie])}n.remove(I)}let P=0;function k(){P=0}function B(){let I=P;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),P+=1,I}function V(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function j(I,M){let Y=n.get(I);if(I.isVideoTexture&&Oe(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){let ie=I.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Y,I,M);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+M)}function X(I,M){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){Q(Y,I,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+M)}function G(I,M){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){Q(Y,I,M);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+M)}function H(I,M){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){ee(Y,I,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+M)}let se={[Rn]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[co]:s.MIRRORED_REPEAT},ae={[un]:s.NEAREST,[Lh]:s.NEAREST_MIPMAP_NEAREST,[rr]:s.NEAREST_MIPMAP_LINEAR,[yn]:s.LINEAR,[to]:s.LINEAR_MIPMAP_NEAREST,[ai]:s.LINEAR_MIPMAP_LINEAR},he={[Am]:s.NEVER,[wm]:s.ALWAYS,[gm]:s.LESS,[Ld]:s.LEQUAL,[vm]:s.EQUAL,[_m]:s.GEQUAL,[xm]:s.GREATER,[ym]:s.NOTEQUAL};function te(I,M){if(M.type===Cn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===yn||M.magFilter===to||M.magFilter===rr||M.magFilter===ai||M.minFilter===yn||M.minFilter===to||M.minFilter===rr||M.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,se[M.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,se[M.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,se[M.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ae[M.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ae[M.minFilter]),M.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,he[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===un||M.minFilter!==rr&&M.minFilter!==ai||M.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function fe(I,M){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",b));let ie=M.source,ce=f.get(ie);ce===void 0&&(ce={},f.set(ie,ce));let ne=V(M);if(ne!==I.__cacheKey){ce[ne]===void 0&&(ce[ne]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ce[ne].usedTimes++;let Ie=ce[I.__cacheKey];Ie!==void 0&&(ce[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&_(M)),I.__cacheKey=ne,I.__webglTexture=ce[ne].texture}return Y}function Q(I,M,Y){let ie=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=s.TEXTURE_3D);let ce=fe(I,M),ne=M.source;t.bindTexture(ie,I.__webglTexture,s.TEXTURE0+Y);let Ie=n.get(ne);if(ne.version!==Ie.__version||ce===!0){t.activeTexture(s.TEXTURE0+Y);let xe=ht.getPrimaries(ht.workingColorSpace),Se=M.colorSpace===en?null:ht.getPrimaries(M.colorSpace),st=M.colorSpace===en||xe===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let le=g(M.image,!1,i.maxTextureSize);le=yt(M,le);let Ee=r.convert(M.format,M.colorSpace),ke=r.convert(M.type),Ve=w(M.internalFormat,Ee,ke,M.colorSpace,M.isVideoTexture);te(ie,M);let Ce,rt=M.mipmaps,$e=M.isVideoTexture!==!0,_t=Ie.__version===void 0||ce===!0,U=ne.dataReady,pe=C(M,le);if(M.isDepthTexture)Ve=v(M.format===mr,M.type),_t&&($e?t.texStorage2D(s.TEXTURE_2D,1,Ve,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,Ve,le.width,le.height,0,Ee,ke,null));else if(M.isDataTexture)if(rt.length>0){$e&&_t&&t.texStorage2D(s.TEXTURE_2D,pe,Ve,rt[0].width,rt[0].height);for(let Z=0,re=rt.length;Z<re;Z++)Ce=rt[Z],$e?U&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Ce.width,Ce.height,Ee,ke,Ce.data):t.texImage2D(s.TEXTURE_2D,Z,Ve,Ce.width,Ce.height,0,Ee,ke,Ce.data);M.generateMipmaps=!1}else $e?(_t&&t.texStorage2D(s.TEXTURE_2D,pe,Ve,le.width,le.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le.width,le.height,Ee,ke,le.data)):t.texImage2D(s.TEXTURE_2D,0,Ve,le.width,le.height,0,Ee,ke,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$e&&_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,Ve,rt[0].width,rt[0].height,le.depth);for(let Z=0,re=rt.length;Z<re;Z++)if(Ce=rt[Z],M.format!==_n)if(Ee!==null)if($e){if(U)if(M.layerUpdates.size>0){let be=Jf(Ce.width,Ce.height,M.format,M.type);for(let we of M.layerUpdates){let Ze=Ce.data.subarray(we*be/Ce.data.BYTES_PER_ELEMENT,(we+1)*be/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,we,Ce.width,Ce.height,1,Ee,Ze)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Ce.width,Ce.height,le.depth,Ee,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Ve,Ce.width,Ce.height,le.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Ce.width,Ce.height,le.depth,Ee,ke,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Z,Ve,Ce.width,Ce.height,le.depth,0,Ee,ke,Ce.data)}else{$e&&_t&&t.texStorage2D(s.TEXTURE_2D,pe,Ve,rt[0].width,rt[0].height);for(let Z=0,re=rt.length;Z<re;Z++)Ce=rt[Z],M.format!==_n?Ee!==null?$e?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Ce.width,Ce.height,Ee,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,Z,Ve,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?U&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Ce.width,Ce.height,Ee,ke,Ce.data):t.texImage2D(s.TEXTURE_2D,Z,Ve,Ce.width,Ce.height,0,Ee,ke,Ce.data)}else if(M.isDataArrayTexture)if($e){if(_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,pe,Ve,le.width,le.height,le.depth),U)if(M.layerUpdates.size>0){let Z=Jf(le.width,le.height,M.format,M.type);for(let re of M.layerUpdates){let be=le.data.subarray(re*Z/le.data.BYTES_PER_ELEMENT,(re+1)*Z/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,le.width,le.height,1,Ee,ke,be)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ee,ke,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ve,le.width,le.height,le.depth,0,Ee,ke,le.data);else if(M.isData3DTexture)$e?(_t&&t.texStorage3D(s.TEXTURE_3D,pe,Ve,le.width,le.height,le.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ee,ke,le.data)):t.texImage3D(s.TEXTURE_3D,0,Ve,le.width,le.height,le.depth,0,Ee,ke,le.data);else if(M.isFramebufferTexture){if(_t)if($e)t.texStorage2D(s.TEXTURE_2D,pe,Ve,le.width,le.height);else{let Z=le.width,re=le.height;for(let be=0;be<pe;be++)t.texImage2D(s.TEXTURE_2D,be,Ve,Z,re,0,Ee,ke,null),Z>>=1,re>>=1}}else if(rt.length>0){if($e&&_t){let Z=Ne(rt[0]);t.texStorage2D(s.TEXTURE_2D,pe,Ve,Z.width,Z.height)}for(let Z=0,re=rt.length;Z<re;Z++)Ce=rt[Z],$e?U&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,Ee,ke,Ce):t.texImage2D(s.TEXTURE_2D,Z,Ve,Ee,ke,Ce);M.generateMipmaps=!1}else if($e){if(_t){let Z=Ne(le);t.texStorage2D(s.TEXTURE_2D,pe,Ve,Z.width,Z.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee,ke,le)}else t.texImage2D(s.TEXTURE_2D,0,Ve,Ee,ke,le);m(M)&&p(ie),Ie.__version=ne.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ee(I,M,Y){if(M.image.length!==6)return;let ie=fe(I,M),ce=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Y);let ne=n.get(ce);if(ce.version!==ne.__version||ie===!0){t.activeTexture(s.TEXTURE0+Y);let Ie=ht.getPrimaries(ht.workingColorSpace),xe=M.colorSpace===en?null:ht.getPrimaries(M.colorSpace),Se=M.colorSpace===en||Ie===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let st=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,Ee=[];for(let re=0;re<6;re++)!st&&!le?Ee[re]=g(M.image[re],!0,i.maxCubemapSize):Ee[re]=le?M.image[re].image:M.image[re],Ee[re]=yt(M,Ee[re]);let ke=Ee[0],Ve=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),rt=w(M.internalFormat,Ve,Ce,M.colorSpace),$e=M.isVideoTexture!==!0,_t=ne.__version===void 0||ie===!0,U=ce.dataReady,pe=C(M,ke);te(s.TEXTURE_CUBE_MAP,M);let Z;if(st){$e&&_t&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,rt,ke.width,ke.height);for(let re=0;re<6;re++){Z=Ee[re].mipmaps;for(let be=0;be<Z.length;be++){let we=Z[be];M.format!==_n?Ve!==null?$e?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,0,0,we.width,we.height,Ve,we.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,rt,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,0,0,we.width,we.height,Ve,Ce,we.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,rt,we.width,we.height,0,Ve,Ce,we.data)}}}else{if(Z=M.mipmaps,$e&&_t){Z.length>0&&pe++;let re=Ne(Ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,pe,rt,re.width,re.height)}for(let re=0;re<6;re++)if(le){$e?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ee[re].width,Ee[re].height,Ve,Ce,Ee[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,rt,Ee[re].width,Ee[re].height,0,Ve,Ce,Ee[re].data);for(let be=0;be<Z.length;be++){let Ze=Z[be].image[re].image;$e?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,0,0,Ze.width,Ze.height,Ve,Ce,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,rt,Ze.width,Ze.height,0,Ve,Ce,Ze.data)}}else{$e?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ve,Ce,Ee[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,rt,Ve,Ce,Ee[re]);for(let be=0;be<Z.length;be++){let we=Z[be];$e?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,0,0,Ve,Ce,we.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,rt,Ve,Ce,we.image[re])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),ne.__version=ce.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function de(I,M,Y,ie,ce,ne){let Ie=r.convert(Y.format,Y.colorSpace),xe=r.convert(Y.type),Se=w(Y.internalFormat,Ie,xe,Y.colorSpace),st=n.get(M),le=n.get(Y);if(le.__renderTarget=M,!st.__hasExternalTextures){let Ee=Math.max(1,M.width>>ne),ke=Math.max(1,M.height>>ne);ce===s.TEXTURE_3D||ce===s.TEXTURE_2D_ARRAY?t.texImage3D(ce,ne,Se,Ee,ke,M.depth,0,Ie,xe,null):t.texImage2D(ce,ne,Se,Ee,ke,0,Ie,xe,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),je(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,ce,le.__webglTexture,0,lt(M)):(ce===s.TEXTURE_2D||ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,ce,le.__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $(I,M,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,I),M.depthBuffer){let ie=M.depthTexture,ce=ie&&ie.isDepthTexture?ie.type:null,ne=v(M.stencilBuffer,ce),Ie=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=lt(M);je(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe,ne,M.width,M.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,ne,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ne,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,I)}else{let ie=M.textures;for(let ce=0;ce<ie.length;ce++){let ne=ie[ce],Ie=r.convert(ne.format,ne.colorSpace),xe=r.convert(ne.type),Se=w(ne.internalFormat,Ie,xe,ne.colorSpace),st=lt(M);Y&&je(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,Se,M.width,M.height):je(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,Se,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Se,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(I,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(M.depthTexture);ie.__renderTarget=M,(!ie.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);let ce=ie.__webglTexture,ne=lt(M);if(M.depthTexture.format===cr)je(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0);else if(M.depthTexture.format===mr)je(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Re(I){let M=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let ce=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",ce)};ie.addEventListener("dispose",ce),M.__depthDisposeCallback=ce}M.__boundDepthTexture=ie}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ae(M.__webglFramebuffer,I)}else if(Y){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=s.createRenderbuffer(),$(M.__webglDepthbuffer[ie],I,!1);else{let ce=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=M.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),$(M.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(I,M,Y){let ie=n.get(I);M!==void 0&&de(ie.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Re(I)}function At(I){let M=I.texture,Y=n.get(I),ie=n.get(M);I.addEventListener("dispose",T);let ce=I.textures,ne=I.isWebGLCubeRenderTarget===!0,Ie=ce.length>1;if(Ie||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=M.version,o.memory.textures++),ne){Y.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[xe]=[];for(let Se=0;Se<M.mipmaps.length;Se++)Y.__webglFramebuffer[xe][Se]=s.createFramebuffer()}else Y.__webglFramebuffer[xe]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let xe=0;xe<M.mipmaps.length;xe++)Y.__webglFramebuffer[xe]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let xe=0,Se=ce.length;xe<Se;xe++){let st=n.get(ce[xe]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&je(I)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let xe=0;xe<ce.length;xe++){let Se=ce[xe];Y.__webglColorRenderbuffer[xe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[xe]);let st=r.convert(Se.format,Se.colorSpace),le=r.convert(Se.type),Ee=w(Se.internalFormat,st,le,Se.colorSpace,I.isXRRenderTarget===!0),ke=lt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,Ee,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,Y.__webglColorRenderbuffer[xe])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),$(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),te(s.TEXTURE_CUBE_MAP,M);for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)de(Y.__webglFramebuffer[xe][Se],I,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Se);else de(Y.__webglFramebuffer[xe],I,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let xe=0,Se=ce.length;xe<Se;xe++){let st=ce[xe],le=n.get(st);t.bindTexture(s.TEXTURE_2D,le.__webglTexture),te(s.TEXTURE_2D,st),de(Y.__webglFramebuffer,I,st,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,0),m(st)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let xe=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(xe,ie.__webglTexture),te(xe,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)de(Y.__webglFramebuffer[Se],I,M,s.COLOR_ATTACHMENT0,xe,Se);else de(Y.__webglFramebuffer,I,M,s.COLOR_ATTACHMENT0,xe,0);m(M)&&p(xe),t.unbindTexture()}I.depthBuffer&&Re(I)}function nt(I){let M=I.textures;for(let Y=0,ie=M.length;Y<ie;Y++){let ce=M[Y];if(m(ce)){let ne=x(I),Ie=n.get(ce).__webglTexture;t.bindTexture(ne,Ie),p(ne),t.unbindTexture()}}}let xt=[],z=[];function vn(I){if(I.samples>0){if(je(I)===!1){let M=I.textures,Y=I.width,ie=I.height,ce=s.COLOR_BUFFER_BIT,ne=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(I),xe=M.length>1;if(xe)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=s.STENCIL_BUFFER_BIT)),xe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Se]);let st=n.get(M[Se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,st,0)}s.blitFramebuffer(0,0,Y,ie,0,0,Y,ie,ce,s.NEAREST),c===!0&&(xt.length=0,z.length=0,xt.push(s.COLOR_ATTACHMENT0+Se),I.depthBuffer&&I.resolveDepthBuffer===!1&&(xt.push(ne),z.push(ne),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xe)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Se]);let st=n.get(M[Se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,st,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let M=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function lt(I){return Math.min(i.maxSamples,I.samples)}function je(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(I){let M=o.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function yt(I,M){let Y=I.colorSpace,ie=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==sn&&Y!==en&&(ht.getTransfer(Y)===bt?(ie!==_n||ce!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function Ne(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=ze,this.setupRenderTarget=At,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=vn,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=de,this.useMultisampledRTT=je}function Rx(s,e){function t(n,i=en){let r,o=ht.getTransfer(i);if(n===Si)return s.UNSIGNED_BYTE;if(n===Uh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===wd)return s.BYTE;if(n===Md)return s.SHORT;if(n===lo)return s.UNSIGNED_SHORT;if(n===Bh)return s.INT;if(n===Ms)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===vo)return s.HALF_FLOAT;if(n===Ed)return s.ALPHA;if(n===Td)return s.RGB;if(n===_n)return s.RGBA;if(n===Sd)return s.LUMINANCE;if(n===Cd)return s.LUMINANCE_ALPHA;if(n===cr)return s.DEPTH_COMPONENT;if(n===mr)return s.DEPTH_STENCIL;if(n===Nh)return s.RED;if(n===Oh)return s.RED_INTEGER;if(n===Rd)return s.RG;if(n===kh)return s.RG_INTEGER;if(n===Hh)return s.RGBA_INTEGER;if(n===ga||n===va||n===xa||n===ya)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Ml||n===bl||n===El)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Sl||n===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Sl)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Pl||n===Il||n===Dl||n===Ll||n===Bl||n===Ul||n===Fl||n===Nl||n===Ol||n===kl||n===Hl||n===zl||n===Gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===Ql||n===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_a)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pd||n===Wl||n===Xl||n===Yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var ch=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Bt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Px={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,A=.005;l.inputState.pinching&&f>d+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new nn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:Ix,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends qi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,A=null,g=new lh,m=t.getContextAttributes(),p=null,x=null,w=[],v=[],C=new Me,b=null,T=new qt;T.viewport=new dt;let D=new qt;D.viewport=new dt;let _=[T,D],y=new ch,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ee=w[Q];return ee===void 0&&(ee=new so,w[Q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Q){let ee=w[Q];return ee===void 0&&(ee=new so,w[Q]=ee),ee.getGripSpace()},this.getHand=function(Q){let ee=w[Q];return ee===void 0&&(ee=new so,w[Q]=ee),ee.getHandSpace()};function B(Q){let ee=v.indexOf(Q.inputSource);if(ee===-1)return;let de=w[ee];de!==void 0&&(de.update(Q.inputSource,Q.frame,l||o),de.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",j);for(let Q=0;Q<w.length;Q++){let ee=v[Q];ee!==null&&(v[Q]=null,w[Q].disconnect(ee))}P=null,k=null,g.reset(),e.setRenderTarget(p),d=null,f=null,u=null,i=null,x=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return A},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",V),i.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(C),i.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ci(d.framebufferWidth,d.framebufferHeight,{format:_n,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,de=null,$=null;m.depth&&($=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?mr:cr,de=m.stencil?pr:Ms);let Ae={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Ae),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Ci(f.textureWidth,f.textureHeight,{format:_n,type:Si,depthTexture:new Ia(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(Q){for(let ee=0;ee<Q.removed.length;ee++){let de=Q.removed[ee],$=v.indexOf(de);$>=0&&(v[$]=null,w[$].disconnect(de))}for(let ee=0;ee<Q.added.length;ee++){let de=Q.added[ee],$=v.indexOf(de);if($===-1){for(let Re=0;Re<w.length;Re++)if(Re>=v.length){v.push(de),$=Re;break}else if(v[Re]===null){v[Re]=de,$=Re;break}if($===-1)break}let Ae=w[$];Ae&&Ae.connect(de)}}let X=new L,G=new L;function H(Q,ee,de){X.setFromMatrixPosition(ee.matrixWorld),G.setFromMatrixPosition(de.matrixWorld);let $=X.distanceTo(G),Ae=ee.projectionMatrix.elements,Re=de.projectionMatrix.elements,ze=Ae[14]/(Ae[10]-1),At=Ae[14]/(Ae[10]+1),nt=(Ae[9]+1)/Ae[5],xt=(Ae[9]-1)/Ae[5],z=(Ae[8]-1)/Ae[0],vn=(Re[8]+1)/Re[0],lt=ze*z,je=ze*vn,Oe=$/(-z+vn),yt=Oe*-z;if(ee.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(yt),Q.translateZ(Oe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ae[10]===-1)Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ne=ze+Oe,I=At+Oe,M=lt-yt,Y=je+($-yt),ie=nt*At/I*Ne,ce=xt*At/I*Ne;Q.projectionMatrix.makePerspective(M,Y,ie,ce,Ne,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function se(Q,ee){ee===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ee.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ee=Q.near,de=Q.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(de=g.depthFar)),y.near=D.near=T.near=ee,y.far=D.far=T.far=de,(P!==y.near||k!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,k=y.far),T.layers.mask=Q.layers.mask|2,D.layers.mask=Q.layers.mask|4,y.layers.mask=T.layers.mask|D.layers.mask;let $=Q.parent,Ae=y.cameras;se(y,$);for(let Re=0;Re<Ae.length;Re++)se(Ae[Re],$);Ae.length===2?H(y,T,D):y.projectionMatrix.copy(T.projectionMatrix),ae(Q,y,$)};function ae(Q,ee,de){de===null?Q.matrix.copy(ee.matrixWorld):(Q.matrix.copy(de.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ee.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ee.projectionMatrix),Q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=vr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let he=null;function te(Q,ee){if(h=ee.getViewerPose(l||o),A=ee,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let $=!1;de.length!==y.cameras.length&&(y.cameras.length=0,$=!0);for(let Re=0;Re<de.length;Re++){let ze=de[Re],At=null;if(d!==null)At=d.getViewport(ze);else{let xt=u.getViewSubImage(f,ze);At=xt.viewport,Re===0&&(e.setRenderTargetTextures(x,xt.colorTexture,f.ignoreDepthValues?void 0:xt.depthStencilTexture),e.setRenderTarget(x))}let nt=_[Re];nt===void 0&&(nt=new qt,nt.layers.enable(Re),nt.viewport=new dt,_[Re]=nt),nt.matrix.fromArray(ze.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ze.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(At.x,At.y,At.width,At.height),Re===0&&(y.matrix.copy(nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),$===!0&&y.cameras.push(nt)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let Re=u.getDepthInformation(de[0]);Re&&Re.isValid&&Re.texture&&g.init(e,Re,i.renderState)}}for(let de=0;de<w.length;de++){let $=v[de],Ae=w[de];$!==null&&Ae!==void 0&&Ae.update($,ee,l||o)}he&&he(Q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),A=null}let fe=new Od;fe.setAnimationLoop(te),this.setAnimationLoop=function(Q){he=Q},this.dispose=function(){}}},xs=new Nn,Lx=new Ge;function Bx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),A(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),w=x.envMap,v=x.envMapRotation;w&&(m.envMap.value=w,xs.copy(v),xs.x*=-1,xs.y*=-1,xs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(xs)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function A(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ux(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,w){let v=w.program;n.uniformBlockBinding(x,v)}function l(x,w){let v=i[x.id];v===void 0&&(A(x),v=h(x),i[x.id]=v,x.addEventListener("dispose",m));let C=w.program;n.updateUBOMapping(x,C);let b=e.render.frame;r[x.id]!==b&&(f(x),r[x.id]=b)}function h(x){let w=u();x.__bindingPointIndex=w;let v=s.createBuffer(),C=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,C,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let w=i[x.id],v=x.uniforms,C=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let b=0,T=v.length;b<T;b++){let D=Array.isArray(v[b])?v[b]:[v[b]];for(let _=0,y=D.length;_<y;_++){let P=D[_];if(d(P,b,_,C)===!0){let k=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],V=0;for(let j=0;j<B.length;j++){let X=B[j],G=g(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,k+V,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,w,v,C){let b=x.value,T=w+"_"+v;if(C[T]===void 0)return typeof b=="number"||typeof b=="boolean"?C[T]=b:C[T]=b.clone(),!0;{let D=C[T];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return C[T]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function A(x){let w=x.uniforms,v=0,C=16;for(let T=0,D=w.length;T<D;T++){let _=Array.isArray(w[T])?w[T]:[w[T]];for(let y=0,P=_.length;y<P;y++){let k=_[y],B=Array.isArray(k.value)?k.value:[k.value];for(let V=0,j=B.length;V<j;V++){let X=B[V],G=g(X),H=v%C,se=H%G.boundary,ae=H+se;v+=se,ae!==0&&C-ae<G.storage&&(v+=C-ae),k.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=G.storage}}}let b=v%C;return b>0&&(v+=C-b),x.__size=v,x.__cache={},this}function g(x){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function m(x){let w=x.target;w.removeEventListener("dispose",m);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Da=class{constructor(e={}){let{canvas:t=km(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let A=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,x=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=Ki,this.toneMappingExposure=1;let v=this,C=!1,b=0,T=0,D=null,_=-1,y=null,P=new dt,k=new dt,B=null,V=new me(0),j=0,X=t.width,G=t.height,H=1,se=null,ae=null,he=new dt(0,0,X,G),te=new dt(0,0,X,G),fe=!1,Q=new uo,ee=!1,de=!1,$=new Ge,Ae=new Ge,Re=new L,ze=new dt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function xt(){return D===null?H:1}let z=n;function vn(E,O){return t.getContext(E,O)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){let O="webgl2";if(z=vn(O,E),z===null)throw vn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let lt,je,Oe,yt,Ne,I,M,Y,ie,ce,ne,Ie,xe,Se,st,le,Ee,ke,Ve,Ce,rt,$e,_t,U;function pe(){lt=new j0(z),lt.init(),$e=new Rx(z,lt),je=new W0(z,lt,e,$e),Oe=new Tx(z,lt),je.reverseDepthBuffer&&f&&Oe.buffers.depth.setReversed(!0),yt=new ev(z),Ne=new dx,I=new Cx(z,lt,Oe,Ne,je,$e,yt),M=new Y0(v),Y=new J0(v),ie=new aA(z),_t=new Q0(z,ie),ce=new Z0(z,ie,yt,_t),ne=new nv(z,ce,ie,yt),Ve=new tv(z,je,I),le=new X0(Ne),Ie=new fx(v,M,Y,lt,je,_t,le),xe=new Bx(v,Ne),Se=new mx,st=new _x(lt),ke=new G0(v,M,Y,Oe,ne,d,c),Ee=new bx(v,ne,je),U=new Ux(z,yt,je,Oe),Ce=new V0(z,lt,yt),rt=new $0(z,lt,yt),yt.programs=Ie.programs,v.capabilities=je,v.extensions=lt,v.properties=Ne,v.renderLists=Se,v.shadowMap=Ee,v.state=Oe,v.info=yt}pe();let Z=new hh(v,z);this.xr=Z,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=lt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=lt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(X,G,!1))},this.getSize=function(E){return E.set(X,G)},this.setSize=function(E,O,K=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,G=O,t.width=Math.floor(E*H),t.height=Math.floor(O*H),K===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(X*H,G*H).floor()},this.setDrawingBufferSize=function(E,O,K){X=E,G=O,H=K,t.width=Math.floor(E*K),t.height=Math.floor(O*K),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,O,K,q){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,O,K,q),Oe.viewport(P.copy(he).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,O,K,q){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,O,K,q),Oe.scissor(k.copy(te).multiplyScalar(H).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){Oe.setScissorTest(fe=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){ae=E},this.getClearColor=function(E){return E.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(E=!0,O=!0,K=!0){let q=0;if(E){let F=!1;if(D!==null){let ue=D.texture.format;F=ue===Hh||ue===kh||ue===Oh}if(F){let ue=D.texture.type,ge=ue===Si||ue===Ms||ue===lo||ue===pr||ue===Uh||ue===Fh,Pe=ke.getClearColor(),De=ke.getClearAlpha(),Ye=Pe.r,Ke=Pe.g,Te=Pe.b;ge?(A[0]=Ye,A[1]=Ke,A[2]=Te,A[3]=De,z.clearBufferuiv(z.COLOR,0,A)):(g[0]=Ye,g[1]=Ke,g[2]=Te,g[3]=De,z.clearBufferiv(z.COLOR,0,g))}else q|=z.COLOR_BUFFER_BIT}O&&(q|=z.DEPTH_BUFFER_BIT),K&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Se.dispose(),st.dispose(),Ne.dispose(),M.dispose(),Y.dispose(),ne.dispose(),_t.dispose(),U.dispose(),Ie.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Hr),Z.removeEventListener("sessionend",Uo),ni.stop()};function re(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=yt.autoReset,O=Ee.enabled,K=Ee.autoUpdate,q=Ee.needsUpdate,F=Ee.type;pe(),yt.autoReset=E,Ee.enabled=O,Ee.autoUpdate=K,Ee.needsUpdate=q,Ee.type=F}function we(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ze(E){let O=E.target;O.removeEventListener("dispose",Ze),Lt(O)}function Lt(E){Xt(E),Ne.remove(E)}function Xt(E){let O=Ne.get(E).programs;O!==void 0&&(O.forEach(function(K){Ie.releaseProgram(K)}),E.isShaderMaterial&&Ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,K,q,F,ue){O===null&&(O=At);let ge=F.isMesh&&F.matrixWorld.determinant()<0,Pe=Ln(E,O,K,q,F);Oe.setMaterial(q,ge);let De=K.index,Ye=1;if(q.wireframe===!0){if(De=ce.getWireframeAttribute(K),De===void 0)return;Ye=2}let Ke=K.drawRange,Te=K.attributes.position,ut=Ke.start*Ye,Mt=(Ke.start+Ke.count)*Ye;ue!==null&&(ut=Math.max(ut,ue.start*Ye),Mt=Math.min(Mt,(ue.start+ue.count)*Ye)),De!==null?(ut=Math.max(ut,0),Mt=Math.min(Mt,De.count)):Te!=null&&(ut=Math.max(ut,0),Mt=Math.min(Mt,Te.count));let Rt=Mt-ut;if(Rt<0||Rt===1/0)return;_t.setup(F,q,Pe,K,De);let R,N=Ce;if(De!==null&&(R=ie.get(De),N=rt,N.setIndex(R)),F.isMesh)q.wireframe===!0?(Oe.setLineWidth(q.wireframeLinewidth*xt()),N.setMode(z.LINES)):N.setMode(z.TRIANGLES);else if(F.isLine){let W=q.linewidth;W===void 0&&(W=1),Oe.setLineWidth(W*xt()),F.isLineSegments?N.setMode(z.LINES):F.isLineLoop?N.setMode(z.LINE_LOOP):N.setMode(z.LINE_STRIP)}else F.isPoints?N.setMode(z.POINTS):F.isSprite&&N.setMode(z.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)N.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))N.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let W=F._multiDrawStarts,J=F._multiDrawCounts,oe=F._multiDrawCount,_e=De?ie.get(De).bytesPerElement:1,qe=Ne.get(q).currentProgram.getUniforms();for(let Qe=0;Qe<oe;Qe++)qe.setValue(z,"_gl_DrawID",Qe),N.render(W[Qe]/_e,J[Qe])}else if(F.isInstancedMesh)N.renderInstances(ut,Rt,F.count);else if(K.isInstancedBufferGeometry){let W=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,J=Math.min(K.instanceCount,W);N.renderInstances(ut,Rt,J)}else N.render(ut,Rt)};function pt(E,O,K){E.transparent===!0&&E.side===Ct&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,pi(E,O,K),E.side=ci,E.needsUpdate=!0,pi(E,O,K),E.side=Ct):pi(E,O,K)}this.compile=function(E,O,K=null){K===null&&(K=E),p=st.get(K),p.init(O),w.push(p),K.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==K&&E.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let q=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ue=F.material;if(ue)if(Array.isArray(ue))for(let ge=0;ge<ue.length;ge++){let Pe=ue[ge];pt(Pe,K,F),q.add(Pe)}else pt(ue,K,F),q.add(ue)}),w.pop(),p=null,q},this.compileAsync=function(E,O,K=null){let q=this.compile(E,O,K);return new Promise(F=>{function ue(){if(q.forEach(function(ge){Ne.get(ge).currentProgram.isReady()&&q.delete(ge)}),q.size===0){F(E);return}setTimeout(ue,10)}lt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let xn=null;function Dn(E){xn&&xn(E)}function Hr(){ni.stop()}function Uo(){ni.start()}let ni=new Od;ni.setAnimationLoop(Dn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(E){xn=E,Z.setAnimationLoop(E),E===null?ni.stop():ni.start()},Z.addEventListener("sessionstart",Hr),Z.addEventListener("sessionend",Uo),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,D),p=st.get(E,w.length),p.init(O),w.push(p),Ae.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Q.setFromProjectionMatrix(Ae),de=this.localClippingEnabled,ee=le.init(this.clippingPlanes,de),m=Se.get(E,x.length),m.init(),x.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ue=v.xr.getDepthSensingMesh();ue!==null&&Vn(ue,O,-1/0,v.sortObjects)}Vn(E,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(se,ae),nt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,nt&&ke.addToRenderList(m,E),this.info.render.frame++,ee===!0&&le.beginShadows();let K=p.state.shadowsArray;Ee.render(K,E,O),ee===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,F=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ue=O.cameras;if(F.length>0)for(let ge=0,Pe=ue.length;ge<Pe;ge++){let De=ue[ge];Fo(q,F,E,De)}nt&&ke.render(E);for(let ge=0,Pe=ue.length;ge<Pe;ge++){let De=ue[ge];Fs(m,E,De,De.viewport)}}else F.length>0&&Fo(q,F,E,O),nt&&ke.render(E),Fs(m,E,O);D!==null&&(I.updateMultisampleRenderTarget(D),I.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(v,E,O),_t.resetDefaultState(),_=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],ee===!0&&le.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Vn(E,O,K,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){q&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ae);let ge=ne.update(E),Pe=E.material;Pe.visible&&m.push(E,ge,Pe,K,ze.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Q.intersectsObject(E))){let ge=ne.update(E),Pe=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ze.copy(ge.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(Ae)),Array.isArray(Pe)){let De=ge.groups;for(let Ye=0,Ke=De.length;Ye<Ke;Ye++){let Te=De[Ye],ut=Pe[Te.materialIndex];ut&&ut.visible&&m.push(E,ge,ut,K,ze.z,Te)}}else Pe.visible&&m.push(E,ge,Pe,K,ze.z,null)}}let ue=E.children;for(let ge=0,Pe=ue.length;ge<Pe;ge++)Vn(ue[ge],O,K,q)}function Fs(E,O,K,q){let F=E.opaque,ue=E.transmissive,ge=E.transparent;p.setupLightsView(K),ee===!0&&le.setGlobalState(v.clippingPlanes,K),q&&Oe.viewport(P.copy(q)),F.length>0&&Ns(F,O,K),ue.length>0&&Ns(ue,O,K),ge.length>0&&Ns(ge,O,K),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function Fo(E,O,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Ci(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?vo:Si,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let ue=p.state.transmissionRenderTarget[q.id],ge=q.viewport||P;ue.setSize(ge.z,ge.w);let Pe=v.getRenderTarget();v.setRenderTarget(ue),v.getClearColor(V),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),nt&&ke.render(K);let De=v.toneMapping;v.toneMapping=Ki;let Ye=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ee===!0&&le.setGlobalState(v.clippingPlanes,q),Ns(E,K,q),I.updateMultisampleRenderTarget(ue),I.updateRenderTargetMipmap(ue),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Te=0,ut=O.length;Te<ut;Te++){let Mt=O[Te],Rt=Mt.object,R=Mt.geometry,N=Mt.material,W=Mt.group;if(N.side===Ct&&Rt.layers.test(q.layers)){let J=N.side;N.side=tn,N.needsUpdate=!0,fn(Rt,K,q,R,N,W),N.side=J,N.needsUpdate=!0,Ke=!0}}Ke===!0&&(I.updateMultisampleRenderTarget(ue),I.updateRenderTargetMipmap(ue))}v.setRenderTarget(Pe),v.setClearColor(V,j),Ye!==void 0&&(q.viewport=Ye),v.toneMapping=De}function Ns(E,O,K){let q=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ue=E.length;F<ue;F++){let ge=E[F],Pe=ge.object,De=ge.geometry,Ye=q===null?ge.material:q,Ke=ge.group;Pe.layers.test(K.layers)&&fn(Pe,O,K,De,Ye,Ke)}}function fn(E,O,K,q,F,ue){E.onBeforeRender(v,O,K,q,F,ue),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(v,O,K,q,E,ue),F.transparent===!0&&F.side===Ct&&F.forceSinglePass===!1?(F.side=tn,F.needsUpdate=!0,v.renderBufferDirect(K,O,q,F,E,ue),F.side=ci,F.needsUpdate=!0,v.renderBufferDirect(K,O,q,F,E,ue),F.side=Ct):v.renderBufferDirect(K,O,q,F,E,ue),E.onAfterRender(v,O,K,q,F,ue)}function pi(E,O,K){O.isScene!==!0&&(O=At);let q=Ne.get(E),F=p.state.lights,ue=p.state.shadowsArray,ge=F.state.version,Pe=Ie.getParameters(E,F.state,ue,O,K),De=Ie.getProgramCacheKey(Pe),Ye=q.programs;q.environment=E.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(E.isMeshStandardMaterial?Y:M).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",Ze),Ye=new Map,q.programs=Ye);let Ke=Ye.get(De);if(Ke!==void 0){if(q.currentProgram===Ke&&q.lightsStateVersion===ge)return En(E,Pe),Ke}else Pe.uniforms=Ie.getUniforms(E),E.onBeforeCompile(Pe,v),Ke=Ie.acquireProgram(Pe,De),Ye.set(De,Ke),q.uniforms=Pe.uniforms;let Te=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Te.clippingPlanes=le.uniform),En(E,Pe),q.needsLights=Sc(E),q.lightsStateVersion=ge,q.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=Ke,q.uniformsList=null,Ke}function Gt(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=hr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function En(E,O){let K=Ne.get(E);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Ln(E,O,K,q,F){O.isScene!==!0&&(O=At),I.resetTextureUnits();let ue=O.fog,ge=q.isMeshStandardMaterial?O.environment:null,Pe=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:sn,De=(q.isMeshStandardMaterial?Y:M).get(q.envMap||ge),Ye=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ke=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Te=!!K.morphAttributes.position,ut=!!K.morphAttributes.normal,Mt=!!K.morphAttributes.color,Rt=Ki;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Rt=v.toneMapping);let R=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,N=R!==void 0?R.length:0,W=Ne.get(q),J=p.state.lights;if(ee===!0&&(de===!0||E!==y)){let ot=E===y&&q.id===_;le.setState(q,E,ot)}let oe=!1;q.version===W.__version?(W.needsLights&&W.lightsStateVersion!==J.state.version||W.outputColorSpace!==Pe||F.isBatchedMesh&&W.batching===!1||!F.isBatchedMesh&&W.batching===!0||F.isBatchedMesh&&W.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&W.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&W.instancing===!1||!F.isInstancedMesh&&W.instancing===!0||F.isSkinnedMesh&&W.skinning===!1||!F.isSkinnedMesh&&W.skinning===!0||F.isInstancedMesh&&W.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&W.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&W.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&W.instancingMorph===!1&&F.morphTexture!==null||W.envMap!==De||q.fog===!0&&W.fog!==ue||W.numClippingPlanes!==void 0&&(W.numClippingPlanes!==le.numPlanes||W.numIntersection!==le.numIntersection)||W.vertexAlphas!==Ye||W.vertexTangents!==Ke||W.morphTargets!==Te||W.morphNormals!==ut||W.morphColors!==Mt||W.toneMapping!==Rt||W.morphTargetsCount!==N)&&(oe=!0):(oe=!0,W.__version=q.version);let _e=W.currentProgram;oe===!0&&(_e=pi(q,O,F));let qe=!1,Qe=!1,ft=!1,Fe=_e.getUniforms(),vt=W.uniforms;if(Oe.useProgram(_e.program)&&(qe=!0,Qe=!0,ft=!0),q.id!==_&&(_=q.id,Qe=!0),qe||y!==E){Oe.buffers.depth.getReversed()?($.copy(E.projectionMatrix),zm($),Gm($),Fe.setValue(z,"projectionMatrix",$)):Fe.setValue(z,"projectionMatrix",E.projectionMatrix),Fe.setValue(z,"viewMatrix",E.matrixWorldInverse);let Yt=Fe.map.cameraPosition;Yt!==void 0&&Yt.setValue(z,Re.setFromMatrixPosition(E.matrixWorld)),je.logarithmicDepthBuffer&&Fe.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Fe.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Qe=!0,ft=!0)}if(F.isSkinnedMesh){Fe.setOptional(z,F,"bindMatrix"),Fe.setOptional(z,F,"bindMatrixInverse");let ot=F.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),Fe.setValue(z,"boneTexture",ot.boneTexture,I))}F.isBatchedMesh&&(Fe.setOptional(z,F,"batchingTexture"),Fe.setValue(z,"batchingTexture",F._matricesTexture,I),Fe.setOptional(z,F,"batchingIdTexture"),Fe.setValue(z,"batchingIdTexture",F._indirectTexture,I),Fe.setOptional(z,F,"batchingColorTexture"),F._colorsTexture!==null&&Fe.setValue(z,"batchingColorTexture",F._colorsTexture,I));let Ot=K.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&Ve.update(F,K,_e),(Qe||W.receiveShadow!==F.receiveShadow)&&(W.receiveShadow=F.receiveShadow,Fe.setValue(z,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(vt.envMap.value=De,vt.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(vt.envMapIntensity.value=O.environmentIntensity),Qe&&(Fe.setValue(z,"toneMappingExposure",v.toneMappingExposure),W.needsLights&&ii(vt,ft),ue&&q.fog===!0&&xe.refreshFogUniforms(vt,ue),xe.refreshMaterialUniforms(vt,q,H,G,p.state.transmissionRenderTarget[E.id]),hr.upload(z,Gt(W),vt,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(hr.upload(z,Gt(W),vt,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Fe.setValue(z,"center",F.center),Fe.setValue(z,"modelViewMatrix",F.modelViewMatrix),Fe.setValue(z,"normalMatrix",F.normalMatrix),Fe.setValue(z,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let ot=q.uniformsGroups;for(let Yt=0,Ut=ot.length;Yt<Ut;Yt++){let an=ot[Yt];U.update(an,_e),U.bind(an,_e)}}return _e}function ii(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Sc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,O,K){Ne.get(E.texture).__webglTexture=O,Ne.get(E.depthTexture).__webglTexture=K;let q=Ne.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=K===void 0,q.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){let K=Ne.get(E);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,K=0){D=E,b=O,T=K;let q=!0,F=null,ue=!1,ge=!1;if(E){let De=Ne.get(E);if(De.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(z.FRAMEBUFFER,null),q=!1;else if(De.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(De.__hasExternalTextures)I.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Te=E.depthTexture;if(De.__boundDepthTexture!==Te){if(Te!==null&&Ne.has(Te)&&(E.width!==Te.image.width||E.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let Ye=E.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ge=!0);let Ke=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ke[O])?F=Ke[O][K]:F=Ke[O],ue=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?F=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Ke)?F=Ke[K]:F=Ke,P.copy(E.viewport),k.copy(E.scissor),B=E.scissorTest}else P.copy(he).multiplyScalar(H).floor(),k.copy(te).multiplyScalar(H).floor(),B=fe;if(Oe.bindFramebuffer(z.FRAMEBUFFER,F)&&q&&Oe.drawBuffers(E,F),Oe.viewport(P),Oe.scissor(k),Oe.setScissorTest(B),ue){let De=Ne.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,De.__webglTexture,K)}else if(ge){let De=Ne.get(E.texture),Ye=O||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,De.__webglTexture,K||0,Ye)}_=-1},this.readRenderTargetPixels=function(E,O,K,q,F,ue,ge){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Pe=Pe[ge]),Pe){Oe.bindFramebuffer(z.FRAMEBUFFER,Pe);try{let De=E.texture,Ye=De.format,Ke=De.type;if(!je.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&K>=0&&K<=E.height-F&&z.readPixels(O,K,q,F,$e.convert(Ye),$e.convert(Ke),ue)}finally{let De=D!==null?Ne.get(D).__webglFramebuffer:null;Oe.bindFramebuffer(z.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(E,O,K,q,F,ue,ge){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Pe=Pe[ge]),Pe){let De=E.texture,Ye=De.format,Ke=De.type;if(!je.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-q&&K>=0&&K<=E.height-F){Oe.bindFramebuffer(z.FRAMEBUFFER,Pe);let Te=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.bufferData(z.PIXEL_PACK_BUFFER,ue.byteLength,z.STREAM_READ),z.readPixels(O,K,q,F,$e.convert(Ye),$e.convert(Ke),0);let ut=D!==null?Ne.get(D).__webglFramebuffer:null;Oe.bindFramebuffer(z.FRAMEBUFFER,ut);let Mt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Hm(z,Mt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Te),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ue),z.deleteBuffer(Te),z.deleteSync(Mt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,K=0){E.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);let q=Math.pow(2,-K),F=Math.floor(E.image.width*q),ue=Math.floor(E.image.height*q),ge=O!==null?O.x:0,Pe=O!==null?O.y:0;I.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,ge,Pe,F,ue),Oe.unbindTexture()},this.copyTextureToTexture=function(E,O,K=null,q=null,F=0){E.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],O=arguments[2],F=arguments[3]||0,K=null);let ue,ge,Pe,De,Ye,Ke,Te,ut,Mt,Rt=E.isCompressedTexture?E.mipmaps[F]:E.image;K!==null?(ue=K.max.x-K.min.x,ge=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,De=K.min.x,Ye=K.min.y,Ke=K.isBox3?K.min.z:0):(ue=Rt.width,ge=Rt.height,Pe=Rt.depth||1,De=0,Ye=0,Ke=0),q!==null?(Te=q.x,ut=q.y,Mt=q.z):(Te=0,ut=0,Mt=0);let R=$e.convert(O.format),N=$e.convert(O.type),W;O.isData3DTexture?(I.setTexture3D(O,0),W=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),W=z.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),W=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let J=z.getParameter(z.UNPACK_ROW_LENGTH),oe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),_e=z.getParameter(z.UNPACK_SKIP_PIXELS),qe=z.getParameter(z.UNPACK_SKIP_ROWS),Qe=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Rt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,De),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ke);let ft=E.isDataArrayTexture||E.isData3DTexture,Fe=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let vt=Ne.get(E),Ot=Ne.get(O),ot=Ne.get(vt.__renderTarget),Yt=Ne.get(Ot.__renderTarget);Oe.bindFramebuffer(z.READ_FRAMEBUFFER,ot.__webglFramebuffer),Oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Ut=0;Ut<Pe;Ut++)ft&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,F,Ke+Ut),E.isDepthTexture?(Fe&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(O).__webglTexture,F,Mt+Ut),z.blitFramebuffer(De,Ye,ue,ge,Te,ut,ue,ge,z.DEPTH_BUFFER_BIT,z.NEAREST)):Fe?z.copyTexSubImage3D(W,F,Te,ut,Mt+Ut,De,Ye,ue,ge):z.copyTexSubImage2D(W,F,Te,ut,Mt+Ut,De,Ye,ue,ge);Oe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fe?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(W,F,Te,ut,Mt,ue,ge,Pe,R,N,Rt.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(W,F,Te,ut,Mt,ue,ge,Pe,R,Rt.data):z.texSubImage3D(W,F,Te,ut,Mt,ue,ge,Pe,R,N,Rt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,F,Te,ut,ue,ge,R,N,Rt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,F,Te,ut,Rt.width,Rt.height,R,Rt.data):z.texSubImage2D(z.TEXTURE_2D,F,Te,ut,ue,ge,R,N,Rt);z.pixelStorei(z.UNPACK_ROW_LENGTH,J),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,_e),z.pixelStorei(z.UNPACK_SKIP_ROWS,qe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Qe),F===0&&O.generateMipmaps&&z.generateMipmap(W),Oe.unbindTexture()},this.copyTextureToTexture3D=function(E,O,K=null,q=null,F=0){return E.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,q=arguments[1]||null,E=arguments[2],O=arguments[3],F=arguments[4]||0),$r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,K,q,F)},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),Oe.unbindTexture()},this.resetState=function(){b=0,T=0,D=null,Oe.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var La=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new me(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ba=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kl,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new L,bs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},On=class extends wn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},er,Xr=new L,tr=new L,nr=new L,ir=new Me,Yr=new Me,Qd=new Ge,oa=new L,Kr=new L,aa=new L,jf=new Me,il=new Me,Zf=new Me,jn=class extends It{constructor(e=new On){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mr(t,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new bs(n,3,0,!1)),er.setAttribute("uv",new bs(n,2,3,!1))}this.geometry=er,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),Qd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-nr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ca(oa.set(-.5,-.5,0),nr,o,tr,i,r),ca(Kr.set(.5,-.5,0),nr,o,tr,i,r),ca(aa.set(.5,.5,0),nr,o,tr,i,r),jf.set(0,0),il.set(1,0),Zf.set(1,1);let a=e.ray.intersectTriangle(oa,Kr,aa,!1,Xr);if(a===null&&(ca(Kr.set(-.5,.5,0),nr,o,tr,i,r),il.set(0,1),a=e.ray.intersectTriangle(oa,aa,Kr,!1,Xr),a===null))return;let c=e.ray.origin.distanceTo(Xr);c<e.near||c>e.far||t.push({distance:c,point:Xr.clone(),uv:Wi.getInterpolation(Xr,oa,Kr,aa,jf,il,Zf,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ca(s,e,t,n,i,r){ir.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Yr.x=r*ir.x-i*ir.y,Yr.y=i*ir.x+r*ir.y):Yr.copy(ir),s.copy(e),s.x+=Yr.x,s.y+=Yr.y,s.applyMatrix4(Qd)}var $f=new L,ed=new dt,td=new dt,Fx=new L,nd=new Ge,la=new L,sl=new Pn,id=new Ge,rl=new xr,br=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$u,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,la),this.boundingBox.expandByPoint(la)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,la),this.boundingSphere.expandByPoint(la)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(i),e.ray.intersectsSphere(sl)!==!1&&(id.copy(i).invert(),rl.copy(e.ray).applyMatrix4(id),!(this.boundingBox!==null&&rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===um?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ed.fromBufferAttribute(i.attributes.skinIndex,e),td.fromBufferAttribute(i.attributes.skinWeight,e),$f.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=td.getComponent(r);if(o!==0){let a=ed.getComponent(r);nd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Fx.copy($f).applyMatrix4(nd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},fo=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ji=class extends nn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=un,h=un,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sd=new Ge,Nx=new Ge,Ua=class s{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Nx;sd.multiplyMatrices(a,t[r]),sd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ji(t,e,e,_n,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new fo),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Zn=class extends Et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new Ge,rd=new Ge,ha=[],od=new Fn,Ox=new Ge,qr=new Ue,Jr=new Pn,li=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ox)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),od.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),Jr.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,sr),rd.multiplyMatrices(n,sr),qr.matrixWorld=rd,qr.raycast(e,ha);for(let o=0,a=ha.length;o<a;o++){let c=ha[o];c.instanceId=r,c.object=this,t.push(c)}ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(i*this.count),i,this.count,Nh,Cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ji=class extends wn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fa=new L,Na=new L,ad=new Ge,jr=new xr,ua=new Pn,ol=new L,cd=new L,Zi=class extends It{constructor(e=new Tt,t=new ji){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Fa.fromBufferAttribute(t,i-1),Na.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Fa.distanceTo(Na);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(i),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;ad.copy(i).invert(),jr.copy(e.ray).applyMatrix4(ad);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),A=Math.min(h.count,o.start+o.count);for(let g=d,m=A-1;g<m;g+=l){let p=h.getX(g),x=h.getX(g+1),w=fa(this,e,jr,c,p,x);w&&t.push(w)}if(this.isLineLoop){let g=h.getX(A-1),m=h.getX(d),p=fa(this,e,jr,c,g,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),A=Math.min(f.count,o.start+o.count);for(let g=d,m=A-1;g<m;g+=l){let p=fa(this,e,jr,c,g,g+1);p&&t.push(p)}if(this.isLineLoop){let g=fa(this,e,jr,c,A-1,d);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fa(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Fa.fromBufferAttribute(o,i),Na.fromBufferAttribute(o,r),t.distanceSqToSegment(Fa,Na,ol,cd)>n)return;ol.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ol);if(!(c<e.near||c>e.far))return{distance:c,point:cd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var ld=new L,hd=new L,Es=class extends Zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ld.fromBufferAttribute(t,i),hd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ld.distanceTo(hd);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Oa=class extends Zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ts=class extends wn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ud=new Ge,uh=new xr,da=new Pn,pa=new L,Er=class extends It{constructor(e=new Tt,t=new Ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(i),da.radius+=r,e.ray.intersectsSphere(da)===!1)return;ud.copy(i).invert(),uh.copy(e.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let A=f,g=d;A<g;A++){let m=l.getX(A);pa.fromBufferAttribute(u,m),fd(pa,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let A=f,g=d;A<g;A++)pa.fromBufferAttribute(u,A),fd(pa,A,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fd(s,e,t,n,i,r,o){let a=uh.distanceSqToPoint(s);if(a<t){let c=new L;uh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var po=class extends nn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Me:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,i=[],r=[],o=[],a=new L,c=new Ge;for(let d=0;d<=e;d++){let A=d/e;i[d]=this.getTangentAt(A,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let A=Math.acos(Kt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,A))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Kt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let A=1;A<=e;A++)r[A].applyMatrix4(c.makeRotationAxis(i[A],d*A)),o[A].crossVectors(i[A],r[A])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},mo=class extends kn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fh=class extends mo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ma=new L,al=new Qh,cl=new Qh,ll=new Qh,dh=class extends kn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ma.subVectors(i[0],i[1]).add(i[0]),l=ma);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ma.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ma),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,A=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),A<1e-4&&(A=g),m<1e-4&&(m=g),al.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,A,g,m),cl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,A,g,m),ll.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,A,g,m)}else this.curveType==="catmullrom"&&(al.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),cl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ll.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(al.calc(c),cl.calc(c),ll.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function kx(s,e){let t=1-s;return t*t*e}function Hx(s,e){return 2*(1-s)*s*e}function zx(s,e){return s*s*e}function ro(s,e,t,n){return kx(s,e)+Hx(s,t)+zx(s,n)}function Gx(s,e){let t=1-s;return t*t*t*e}function Qx(s,e){let t=1-s;return 3*t*t*s*e}function Vx(s,e){return 3*(1-s)*s*s*e}function Wx(s,e){return s*s*s*e}function oo(s,e,t,n,i){return Gx(s,e)+Qx(s,t)+Vx(s,n)+Wx(s,i)}var ka=class extends kn{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,i.x,r.x,o.x,a.x),oo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ph=class extends kn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,i.x,r.x,o.x,a.x),oo(e,i.y,r.y,o.y,a.y),oo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends kn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mh=class extends kn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends kn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,i.x,r.x,o.x),ro(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ah=class extends kn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,i.x,r.x,o.x),ro(e,i.y,r.y,o.y),ro(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(dd(a,c.x,l.x,h.x,u.x),dd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},pd=Object.freeze({__proto__:null,ArcCurve:fh,CatmullRomCurve3:dh,CubicBezierCurve:ka,CubicBezierCurve3:ph,EllipseCurve:mo,LineCurve:Ha,LineCurve3:mh,QuadraticBezierCurve:za,QuadraticBezierCurve3:Ah,SplineCurve:Ga}),gh=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new pd[i.type]().fromJSON(i))}return this}},vh=class extends gh{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ha(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new za(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ka(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ga(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new mo(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xh=class s extends Tt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Kt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,f=new Me,d=new L,A=new L,g=new L,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,A.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(A)}for(let x=0;x<=t;x++){let w=n+x*h*i,v=Math.sin(w),C=Math.cos(w);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*C,o.push(u.x,u.y,u.z),f.x=x/t,f.y=b/(e.length-1),a.push(f.x,f.y);let T=c[3*b+0]*v,D=c[3*b+1],_=c[3*b+0]*C;l.push(T,D,_)}}for(let x=0;x<t;x++)for(let w=0;w<e.length-1;w++){let v=w+x*e.length,C=v,b=v+e.length,T=v+e.length+1,D=v+1;r.push(C,b,D),r.push(T,D,b)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Qa=class s extends xh{constructor(e=1,t=1,n=4,i=8){let r=new vh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},$i=class s extends Tt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$n=class s extends Tt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],A=0,g=[],m=n/2,p=0;x(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function x(){let v=new L,C=new L,b=0,T=(t-e)/n;for(let D=0;D<=r;D++){let _=[],y=D/r,P=y*(t-e)+e;for(let k=0;k<=i;k++){let B=k/i,V=B*c+a,j=Math.sin(V),X=Math.cos(V);C.x=P*j,C.y=-y*n+m,C.z=P*X,u.push(C.x,C.y,C.z),v.set(j,T,X).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-y),_.push(A++)}g.push(_)}for(let D=0;D<i;D++)for(let _=0;_<r;_++){let y=g[_][D],P=g[_+1][D],k=g[_+1][D+1],B=g[_][D+1];(e>0||_!==0)&&(h.push(y,P,B),b+=3),(t>0||_!==r-1)&&(h.push(P,k,B),b+=3)}l.addGroup(p,b,0),p+=b}function w(v){let C=A,b=new Me,T=new L,D=0,_=v===!0?e:t,y=v===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),A++;let P=A;for(let k=0;k<=i;k++){let V=k/i*c+a,j=Math.cos(V),X=Math.sin(V);T.x=_*X,T.y=m*y,T.z=_*j,u.push(T.x,T.y,T.z),f.push(0,y,0),b.x=j*.5+.5,b.y=X*.5*y+.5,d.push(b.x,b.y),A++}for(let k=0;k<i;k++){let B=C+k,V=P+k;v===!0?h.push(V,V+1,B):h.push(V+1,V,B),D+=3}l.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ss=class s extends $n{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hi=class s extends Tt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],A=[],g=[],m=[];for(let p=0;p<=n;p++){let x=[],w=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let b=C/t;u.x=-e*Math.cos(i+b*r)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(i+b*r)*Math.sin(o+w*a),A.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(b+v,1-w),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let w=h[p][x+1],v=h[p][x],C=h[p+1][x],b=h[p+1][x+1];(p!==0||o>0)&&d.push(w,v,b),(p!==n-1||c<Math.PI)&&d.push(v,C,b)}this.setIndex(d),this.setAttribute("position",new it(A,3)),this.setAttribute("normal",new it(g,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var We=class extends wn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dd,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends We{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Aa(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Xx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function md(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Vd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var es=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yh=class extends es{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:r=e,a=2*t-n;break;case nf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tf:o=e,c=2*n-t;break;case nf:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,A=(n-t)/(i-t),g=A*A,m=g*A,p=-f*m+2*f*g-f*A,x=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*A+1,w=(-1-d)*m+(1.5+d)*g+.5*A,v=d*m-d*g;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+x*o[l+C]+w*o[c+C]+v*o[u+C];return r}},_h=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},wh=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case gr:t=this.InterpolantFactoryMethodLinear;break;case Pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Xx(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let A=0;A!==n;++A){let g=t[u+A];if(g!==t[f+A]||g!==t[d+A]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=gr;var ts=class extends Hn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ar;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends Hn{};Va.prototype.ValueTypeName="color";var Ri=class extends Hn{};Ri.prototype.ValueTypeName="number";var Mh=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Je.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pi=class extends Hn{InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Hn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ar;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Hn{};Ii.prototype.ValueTypeName="vector";var Wa=class{constructor(e="",t=-1,n=[],i=fm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Jn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(qx(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Hn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Yx(c);c=md(c,1,h),l=md(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,A,g){if(d.length!==0){let m=[],p=[];Vd(d,m,p,A),m.length!==0&&g.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},A;for(A=0;A<f.length;A++)if(f[A].morphTargets)for(let g=0;g<f[A].morphTargets.length;g++)d[f[A].morphTargets[g]]=-1;for(let g in d){let m=[],p=[];for(let x=0;x!==f[A].morphTargets.length;++x){let w=f[A];m.push(w.time),p.push(w.morphTarget===g?1:0)}i.push(new Ri(".morphTargetInfluence["+g+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ii,d+".position",f,"pos",i),n(Pi,d+".quaternion",f,"rot",i),n(Ii,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Kx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Ii;case"color":return Va;case"quaternion":return Pi;case"bool":case"boolean":return ts;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function qx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kx(s.type);if(s.times===void 0){let t=[],n=[];Vd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Xi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},bh=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],A=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return A}return null}}},Jx=new bh,Di=class{constructor(e){this.manager=e!==void 0?e:Jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},Eh=class extends Error{constructor(e,t){super(e),this.response=t}},Ao=class extends Di{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Xi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:i});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=yi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,A=d!==0,g=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:w,value:v})=>{if(w)p.close();else{g+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:A,loaded:g,total:d});for(let b=0,T=h.length;b<T;b++){let D=h[b];D.onProgress&&D.onProgress(C)}p.enqueue(v),x()}},w=>{p.error(w)})}}});return new Response(m)}else throw new Eh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(A=>d.decode(A))}}}).then(l=>{Xi.add(e,l);let h=yi[e];delete yi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=yi[e];if(h===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Th=class extends Di{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ho("img");function c(){h(),Xi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Li=class extends Di{constructor(e){super(e)}load(e,t,n,i){let r=new nn,o=new Th(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Tr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xa=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hl=new Ge,Ad=new L,gd=new L,go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ad),gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gd),t.updateMatrixWorld(),hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=class extends go{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=vr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ya=class extends Tr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vd=new Ge,Zr=new L,ul=new L,Ch=class extends go{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zr),ul.copy(n.position),ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ul),n.updateMatrixWorld(),i.makeTranslation(-Zr.x,-Zr.y,-Zr.z),vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd)}},Ka=class extends Tr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rh=class extends go{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ss=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var qa=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Xi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Xi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Xi.add(e,c),r.manager.itemStart(e)}};var Vh="\\[\\]\\.:\\/",jx=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",Zx="[^"+Vh.replace("\\.","")+"]",$x=/((?:WC+[\/:])*)/.source.replace("WC",Wh),ey=/(WCOD+)?/.source.replace("WCOD",Zx),ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),iy=new RegExp("^"+$x+ey+ty+ny+"$"),sy=["material","materials","bones","map"],Ph=class{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jx,"")}static parseTrackName(e){let t=iy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Ph;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Cs(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Tt,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let A=0;A<d.count;++A)u.push(d.getX(A)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Wd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);let A=Wd(d);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(A)}}return c}function Wd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Et(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let A=0;A<t;A++){let g=h.getComponent(f,A);a.setComponent(f+u,A,g)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Xh(s,e){if(e===Id)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===xo||e===ja){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===xo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Le=(s,e,t=0)=>new L(-e,t,-s),Nt=(s,e,t,n={})=>{let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new po(i);return r.colorSpace=kt,r.anisotropy=n.aniso||4,n.repeat&&(r.wrapS=r.wrapT=Rn,r.repeat.set(n.repeat[0],n.repeat[1])),r},at=(s,e)=>s+Math.random()*(e-s);function Bi(s,e,t,n,i,r=[1,1]){let o=[s,e,t,n].map(l=>Le(l[0],l[1],l[2]||0)),a=new Tt;a.setAttribute("position",new it([o[0],o[1],o[2],o[0],o[2],o[3]].flatMap(l=>[l.x,l.y,l.z]),3));let c=[[0,0],[r[0],0],[r[0],r[1]],[0,0],[r[0],r[1]],[0,r[1]]];return a.setAttribute("uv",new it(c.flat(),2)),a.computeVertexNormals(),new Ue(a,i)}var Kh=10;function ry(){let t="#ff0000",n="#00ff00",i="#0000ff",r="#000000",o="#ffffff",a=document.createElement("canvas");a.width=64*Kh,a.height=128;let c=a.getContext("2d"),l=(A,g,m,p,x)=>{c.fillStyle=x,c.beginPath(),c.ellipse(A,g,m,p,0,0,7),c.fill()},h=(A,g,m,p,x)=>{c.fillStyle=x,c.fillRect(A,g,m,p)},u=(A,g,m,p)=>{let x=32-g/2,w=32+g/2;c.fillStyle=t,c.beginPath(),c.moveTo(x,A+6),c.quadraticCurveTo(x,A,x+6,A),c.lineTo(w-6,A),c.quadraticCurveTo(w,A,w,A+6),c.lineTo(32+p/2,m),c.lineTo(32-p/2,m),c.closePath(),c.fill()},f=(A,g,m)=>{l(32,A-3,g*1.05,g*1.1,m?t:i),m&&h(32-g*1.3,A-2,g*2.6,3,t),l(32,A+1,g*.9,g*1.05,n)};for(let A=0;A<Kh;A++)c.save(),c.translate(A*64,0),c.beginPath(),c.rect(0,0,64,128),c.clip(),A===1&&c.transform(1,0,-.1,1,7,0),A<4||A===8?(h(13,76,38,14,r),h(17,88,12,40,r),h(35,88,12,40,r),h(28,26,8,6,n),u(32,42,80,34),f(17,10,A===3),A===2&&h(35,58,6,8,o),A===8&&(c.clearRect(0,70,64,58),c.fillStyle=r,c.beginPath(),c.roundRect(6,68,52,36,14),c.fill(),h(10,100,44,28,r),h(12,30,9,14,t),h(43,30,9,14,t),h(17,20,7,10,n),h(40,20,7,10,n),h(22,12,20,14,r),h(28,16,6,6,o))):(h(20,70,11,57,r),h(33,70,11,57,r),h(29,26,6,6,n),u(31,34,72,26),f(18,8.5,A===7),A===5&&(h(17,31,30,6,o),h(27,37,6,16,o)),A===6&&(h(13,6,7,28,t),h(44,6,7,28,t),l(16.5,6,4,4.5,n),l(47.5,6,4,4.5,n)),A===9&&(h(14,40,36,10,t),h(15,42,6,7,n),h(43,42,6,7,n))),c.restore();let d=new po(a);return d.colorSpace=en,d.anisotropy=4,d}function oy(s){let e=i=>new me(i),t={uTime:{value:0},uMove:{value:1},uGoalT:{value:-1},uMissT:{value:-1},uSkinA:{value:e("#f3cdb0")},uSkinB:{value:e("#4a2c19")},uHairA:{value:e("#120c09")},uHairB:{value:e("#b38a4d")},uGrey:{value:e("#9a9a9a")},uDark:{value:e("#1a1c22")},uWhite:{value:e("#eeeeee")}},n=new We({map:s,roughness:1,metalness:0,alphaTest:.5,side:Ct});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMisc; attribute vec2 aExtra; attribute float aCheer; uniform float uTime, uMove, uGoalT, uMissT; varying vec4 vMisc;`).replace("#include <uv_vertex>",["#include <uv_vertex>","float phC = aMisc.z, gC = uGoalT < 0.0 ? 0.0 : smoothstep(phC * 0.5, phC * 0.5 + 0.3, uGoalT) * (1.0 - smoothstep(3.0 + phC * 1.5, 4.2 + phC * 1.5, uGoalT));","float mC = uMissT < 0.0 ? 0.0 : smoothstep(phC * 0.2, phC * 0.2 + 0.25, uMissT) * (1.0 - smoothstep(0.9 + phC * 0.6, 1.7 + phC * 0.6, uMissT));","float cheer = gC * aCheer, ooh = mC * aCheer, seatedC = step(aExtra.y, 0.4);","vMapUv.x = (vMapUv.x + mix(aExtra.x, 6.0, step(0.5, cheer))) / "+Kh.toFixed(1)+"; vMisc = aMisc;"].join(`
`)).replace("#include <defaultnormal_vertex>","vec3 transformedNormal = normalize(vec3(0.0, 0.35, 1.0));").replace("#include <project_vertex>",["vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);","vec2 sc = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)) * mix(1.0, 1.346, cheer * seatedC); sc.y *= 1.0 + 0.1 * ooh * seatedC;","float ph = aMisc.z * 6.2832, mv = 0.2 + 0.8 * aExtra.y;","float sway = sin(uTime * (0.8 + aMisc.z * 0.7) + ph) * 0.04 * position.y * mv * uMove, bob = max(0.0, sin(uTime * 2.4 + ph * 3.0)) * 0.03 * aExtra.y * uMove + cheer * max(0.0, sin(uGoalT * 6.5 + ph)) * 0.18;","mvPosition.xy += vec2(position.x * sc.x + sway, position.y * sc.y + bob); gl_Position = projectionMatrix * mvPosition;"].join(`
`)),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMisc; uniform vec3 uSkinA, uSkinB, uHairA, uHairB, uGrey, uDark, uWhite;`).replace("#include <map_fragment>",["vec4 m = texture2D(map, vMapUv); if (m.a < 0.5) discard;","vec3 skin = mix(uSkinA, uSkinB, vMisc.x * vMisc.x), hair = mix(mix(uHairA, uHairB, min(vMisc.y, 1.0)), uGrey, step(1.15, vMisc.y));","vec3 col = vColor * m.r + skin * m.g + hair * m.b + uDark * max(0.0, 1.0 - m.r - m.g - m.b); col = mix(col, uWhite, step(1.5, m.r + m.g + m.b));","diffuseColor = vec4(col * vMisc.w, 1.0);"].join(`
`)).replace("#include <color_fragment>","")},{mat:n,U:t}}function Xd(s){let i=qh(s,"#30343d",.5),r=qh(i,"#000000",.35);return Nt(1024,64,(o,a,c)=>{o.fillStyle="#434955",o.fillRect(0,0,a,c),o.fillStyle="#20242b",o.fillRect(0,c-7,a,7);for(let l=0;l<32;l++){let h=l*32;if(l===15||l===16){o.fillStyle="#525a68",o.fillRect(h,0,32,c),o.fillStyle="#2a2f38",o.fillRect(h,c-7,32,3);continue}o.fillStyle=i,o.beginPath(),o.roundRect(h+3,4,26,32,5),o.fill(),o.fillStyle=r,o.fillRect(h+4,36,24,10)}},{repeat:[1,1],aniso:8})}var qh=(s,e,t)=>"#"+new me(s).lerp(new me(e),t).getHexString();function ay(s,e){return Nt(512,96,(t,n,i)=>{t.fillStyle=s,t.fillRect(0,0,n,i);let r=t.createLinearGradient(0,0,0,i);r.addColorStop(0,"rgba(255,255,255,.22)"),r.addColorStop(.3,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,n,i),t.shadowColor="rgba(255,255,255,.55)",t.shadowBlur=14,t.fillStyle="rgba(255,255,255,.94)",t.font="700 58px Oswald, Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e,n/2,i/2+2),t.shadowBlur=0,t.fillStyle="rgba(0,0,0,.16)";for(let o=0;o<i;o+=3)t.fillRect(0,o,n,1)})}function cy(s){return Nt(1360,2100,r=>{for(let c=0;c<105;c+=5)r.fillStyle=Math.floor(c/5)%2===0?s?"#3c9a49":"#3a9646":s?"#2f7f3b":"#2f823c",r.fillRect(0,2100-(c+5)*20,1360,101);for(let c=0;c<10;c++)c%2&&(r.fillStyle="rgba(255,255,255,.03)",r.fillRect(c*6.8*20,0,136,2100));for(let c=0;c<2600;c++){r.fillStyle=`rgba(${Math.random()<.5?"255,255,230":"0,20,0"},${at(.02,.06)})`;let l=at(.6,2.4)*20;r.beginPath(),r.ellipse(at(0,1360),at(0,2100),l,l*at(.5,1),0,0,7),r.fill()}for(let[c,l,h]of[[680,2040,140],[680,60,140],[680,1050,80]]){let u=r.createRadialGradient(c,l,0,c,l,h);u.addColorStop(0,"rgba(150,130,70,.42)"),u.addColorStop(1,"rgba(150,130,70,0)"),r.fillStyle=u,r.fillRect(c-h,l-h,2*h,2*h)}for(let c=0;c<70;c++){r.fillStyle=`rgba(120,95,50,${at(.06,.16)})`;let l=at(.25,.9)*20;r.beginPath(),r.ellipse(at(0,1360),at(0,2100),l,l*at(.5,1),at(0,3),0,7),r.fill()}for(let c=0;c<9e4;c++)r.fillStyle=Math.random()<.5?"rgba(210,240,180,.18)":"rgba(0,30,0,.2)",r.fillRect(at(0,1360),at(0,2100),1,at(2,5));let o=r.getImageData(0,0,1360,2100),a=o.data;for(let c=0;c<a.length;c+=4){let l=(Math.random()-.5)*20;a[c]+=l,a[c+1]+=l,a[c+2]+=l*.6}r.putImageData(o,0,0)},{aniso:16})}function ly(){return Nt(68,105,(s,e,t)=>{for(let n=0;n<105;n+=5)s.fillStyle=Math.floor(n/5)%2===0?"#a8a8a8":"#d8d8d8",s.fillRect(0,t-(n+5),e,6)},{aniso:1})}function hy(){let s=Nt(256,256,(e,t,n)=>{e.fillStyle="#808080",e.fillRect(0,0,t,n);for(let i=0;i<9e3;i++)e.fillStyle=`rgba(${Math.random()<.5?255:0},${Math.random()<.5?255:0},${Math.random()<.5?255:0},${at(.25,.6)})`,e.fillRect(at(0,t),at(0,n),1,at(1,4))},{repeat:[136,210],aniso:4});return s.colorSpace=en,s}function uy(){return Nt(256,128,(s,e,t)=>{for(let n=0;n<14;n++){let i=at(40,e-40),r=at(40,t-30),o=at(22,46),a=s.createRadialGradient(i,r,2,i,r,o);a.addColorStop(0,"rgba(255,255,255,.9)"),a.addColorStop(.6,"rgba(255,255,255,.35)"),a.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=a,s.fillRect(0,0,e,t)}})}function fy(){let e=new Float32Array(4800),t=new Float32Array(800*2);for(let o=0;o<800;o++){let a=at(-8,8),c=at(-2.5,-18),l=Math.random(),h=.1+-c*.011;e.set([a,0,c,a-.03,-h,c],o*6),t[o*2]=t[o*2+1]=l}let n=new Tt;n.setAttribute("position",new Et(e,3)),n.setAttribute("ph",new Et(t,1));let i=new Mn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"attribute float ph; uniform float t; varying float vz; void main(){ vec3 p = position; float h = 10.0; p.y += 5.0 - mod(ph * h + t * (9.0 + ph * 5.0), h); vz = -p.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",fragmentShader:"varying float vz; void main(){ float a = .3 * smoothstep(2.0, 4.5, vz) * (1.0 - smoothstep(12.0, 18.0, vz)); gl_FragColor = vec4(.82, .87, .96, a); }"}),r=new Es(n,i);return r.frustumCulled=!1,r.renderOrder=6,r.visible=!1,r}function dy(s,e){let t=s==="night"||s==="half",n=s==="park",i=e==="rain",r=e==="dusk"&&!t,o={night:t,park:n,stands:!n,floods:t,crowd:s==="half"?.35:.93,stars:t&&!i,clouds:!t,sun:!t&&!i,rain:i,wet:i,sky:["#04060b",null,"#1a2130"],hemi:["#c4d0e6","#1e3a22",.6],key:["#fff4dc",1.7,[66,-36,41],[0,20,0]],key2:["#eef0ff",1],key3:["#fff4dc",.55],fog:["#0b0f18",90,420],exposure:1.1,grass:"#2e7f3e",cloud:"#ffffff",sunCol:"#fff6dc"};return t||Object.assign(o,{sky:["#3f82d2",null,"#c6e1f5"],hemi:["#d2e4ff","#4f7d3c",.8],key:["#fff1d6",2.6,[-40,-70,55],[0,45,0]],key2:["#dfe8ff",.35],key3:["#ffffff",.2],fog:["#b7d1e8",n?220:160,n?900:700],exposure:1,grass:n?"#3f7d37":"#2f8a40"}),r&&Object.assign(o,{sky:["#4a4f8c","#e3875a","#f4c08c"],hemi:["#f2c4a4","#4a5a30",1.05],key:["#ffb878",2.4,[120,100,18],[0,45,0]],key2:["#9a8cd8",.45],key3:["#ffd0a0",.3],fog:["#d8a98a",130,650],exposure:1.05,cloud:"#ffb27a",sunCol:"#ffc080"}),i&&(t?Object.assign(o,{sky:["#05070a",null,"#121620"],hemi:["#a8b4c8","#1a2a1e",.55],fog:["#0b0f16",60,320]}):Object.assign(o,{sky:["#56636f",null,"#9ea9b4"],hemi:["#c8d0d8","#3e5a36",.9],key:["#e4eaf0",1.1,[-20,30,100],[0,45,0]],key2:["#d0d8e0",.3],key3:["#ffffff",.15],fog:["#8c98a4",90,420],exposure:1,cloud:"#9aa4ae"})),o.rim=t?i?1.5:1.2:0,o.spec=i?.3:r?.5:.2,o}var Jh={value:1},jh={value:new Ji(new Uint8Array([128,128,128,255]),1,1)},Yd={value:1};jh.value.needsUpdate=!0;new Li().loadAsync(new URL("grass_detail.jpg",import.meta.url).href).then(s=>{s.wrapS=s.wrapT=Rn,s.colorSpace=en,s.anisotropy=16,jh.value=s}).catch(()=>{});var Kd={value:.2},Yh=s=>(s.onBeforeCompile=e=>{e.uniforms.uSat=Jh,e.uniforms.uDet=jh,e.uniforms.uDetOn=Yd,e.uniforms.uSpec=Kd,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vDW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDW = (modelMatrix * vec4(transformed, 1.0)).xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSat; uniform sampler2D uDet; uniform float uDetOn; uniform float uSpec; varying vec2 vDW;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
{ vec3 gt = mix(vec3(1.0), diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), 1e-3), .6) * uSpec; reflectedLight.directSpecular *= gt; reflectedLight.indirectSpecular *= gt; }`).replace("#include <color_fragment>",`#include <color_fragment>
{ float l = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat); }
diffuseColor.rgb *= mix(1.0, 2.0 * texture2D(uDet, vDW * 1.0).r, uDetOn);`)},s.customProgramCacheKey=()=>"sat3dh",s);function qd(s,e,t={}){let n=e.ta?e.ta[2].shirt:"#d62f2a",i=e.td?e.td[2].shirt:"#1f5fd6",r=new Bt;s.add(r);let o=new Mn({side:tn,depthWrite:!1,uniforms:{top:{value:new me("#04060b")},mid:{value:new me("#0f131d")},bot:{value:new me("#1a2130")}},vertexShader:"varying float vy; void main(){ vy = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying float vy; void main(){ vec3 c = mix(bot, mid, smoothstep(-0.05, 0.14, vy)); c = mix(c, top, smoothstep(0.14, 0.55, vy)); gl_FragColor = vec4(c, 1.0); }"}),a=new Ue(new hi(700,24,12),o);a.position.set(0,-40,0),r.add(a);let c=(()=>{let N=new Float32Array(2700);for(let oe=0;oe<900;oe++){let _e=Math.random()*Math.PI*2,qe=.06+Math.random()*.94,Qe=Math.sqrt(1-qe*qe);N.set([Math.cos(_e)*Qe*680,qe*680-40,Math.sin(_e)*Qe*680],oe*3)}let W=new Tt;W.setAttribute("position",new Et(N,3));let J=new Er(W,new Ts({color:"#dfe6ff",size:2.2,sizeAttenuation:!1,transparent:!0,opacity:.75,depthWrite:!1,fog:!1}));return r.add(J),J})(),l=uy(),h=new Bt;r.add(h);for(let R=0;R<14;R++){let N=new jn(new On({map:l,transparent:!0,opacity:at(.7,.92),depthWrite:!1,fog:!1})),W=at(0,Math.PI*2),J=at(380,560);N.position.set(Math.cos(W)*J,at(70,190),Math.sin(W)*J),N.scale.set(at(150,260),at(55,95),1),h.add(N)}let u=Nt(128,128,(R,N,W)=>{let J=R.createRadialGradient(64,64,2,64,64,64);J.addColorStop(0,"rgba(255,248,225,.9)"),J.addColorStop(.25,"rgba(255,240,210,.35)"),J.addColorStop(1,"rgba(255,240,210,0)"),R.fillStyle=J,R.fillRect(0,0,N,W)}),f=new jn(new On({map:u,transparent:!0,opacity:.95,depthWrite:!1,fog:!1,blending:Ti}));f.scale.set(140,140,1),r.add(f);let d=new jn(new On({map:u,transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:Ti}));d.scale.set(420,420,1),r.add(d);let A=hy(),g=A.clone();g.repeat.set(380,315),g.needsUpdate=!0;let m=Yh(new We({color:"#2e7f3e",roughness:.95,metalness:0,bumpMap:g,bumpScale:.35})),p=Bi([-70,-7.5],[120,-7.5],[120,150],[-70,150],m);p.receiveShadow=!0,r.add(p);let x=Bi([-70,-130],[400,-130],[400,260],[-70,260],Yh(new We({color:"#2e7f3e",roughness:1})));x.position.y=-.02,r.add(x);let w=ly();w.colorSpace=en;let v=Yh(new We({map:cy(!0),roughness:1,roughnessMap:w,metalness:0,bumpMap:A,bumpScale:.35})),C=Bi([-34,0,.01],[34,0,.01],[34,105,.01],[-34,105,.01],v);C.receiveShadow=!0,r.add(C);let b=Nt(256,256,(R,N,W)=>{R.fillStyle="#f7f7f7",R.fillRect(0,0,N,W);for(let J=0;J<9e3;J++)R.fillStyle=Math.random()<.5?"rgba(255,255,240,.55)":"rgba(0,40,0,.16)",R.fillRect(at(0,N),at(0,W),1,at(2,6))},{repeat:[68*2.2,105*2.2],aniso:8});b.colorSpace=en;let T=Bi([-34,0,.014],[34,0,.014],[34,105,.014],[-34,105,.014],new Ft({map:b,transparent:!0,blending:wa,depthWrite:!1}));r.add(T);{let R=b.image,N=R.getContext("2d").getImageData(0,0,R.width,R.height).data,W=[0,0,0];for(let _e=0;_e<N.length;_e+=4)W[0]+=N[_e],W[1]+=N[_e+1],W[2]+=N[_e+2];let J=N.length/4,oe=R.getContext("2d");oe.fillStyle=`rgb(${W.map(_e=>Math.round(_e/J)).join(",")})`,oe.fillRect(0,0,R.width,R.height),b.needsUpdate=!0}let D=[],_=.12,y=.02,P=[],k=[],B=[],V=[],j=0,X=(R,N,W,J)=>{let oe=W-R,_e=J-N,qe=Math.hypot(oe,_e)||1,Qe=-_e/qe,ft=oe/qe,Fe=Le(Qe,ft,0),vt=Qe*_/2,Ot=ft*_/2;for(let[ot,Yt,Ut]of[[R-vt,N-Ot,-1],[W-vt,J-Ot,-1],[W+vt,J+Ot,1],[R+vt,N+Ot,1]]){let an=Le(ot,Yt,y);P.push(an.x,an.y,an.z),k.push(Fe.x,Fe.y,Fe.z),B.push(Ut)}V.push(j,j+1,j+2,j,j+2,j+3),j+=4},G=(R,N,W,J,oe,_e=24)=>{for(let qe=0;qe<_e;qe++){let Qe=J+(oe-J)*qe/_e,ft=J+(oe-J)*(qe+1)/_e;X(R+W*Math.cos(Qe),N+W*Math.sin(Qe),R+W*Math.cos(ft),N+W*Math.sin(ft))}};X(-34,0,34,0),X(-34,105,34,105),X(-34,0,-34,105),X(34,0,34,105),X(-34,52.5,34,52.5);let H=new We({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1});for(let[R,N]of[[0,1],[105,-1]]){X(-20.16,R,-20.16,R+N*16.5),X(20.16,R,20.16,R+N*16.5),X(-20.16,R+N*16.5,20.16,R+N*16.5),X(-9.16,R,-9.16,R+N*5.5),X(9.16,R,9.16,R+N*5.5),X(-9.16,R+N*5.5,9.16,R+N*5.5),G(0,R+N*11,9.15,N>0?36.87*Math.PI/180:Math.PI+36.87*Math.PI/180,N>0?(36.87+106.26)*Math.PI/180:Math.PI+(36.87+106.26)*Math.PI/180,48);let W=new Ue(new $i(.11,20),H);W.position.copy(Le(0,R+N*11,y)),W.rotation.x=-Math.PI/2,W.receiveShadow=!0,r.add(W)}G(0,52.5,9.15,0,Math.PI*2,96);{let R=new Ue(new $i(.11,20),H);R.position.copy(Le(0,52.5,y)),R.rotation.x=-Math.PI/2,R.receiveShadow=!0,r.add(R)}G(-34,0,1,0,Math.PI/2,8),G(34,0,1,Math.PI/2,Math.PI,8),G(-34,105,1,-Math.PI/2,0,8),G(34,105,1,Math.PI,Math.PI*1.5,8);let se=new Tt;se.setAttribute("position",new it(P,3)),se.setAttribute("normal",new it(P.map((R,N)=>N%3===1?1:0),3)),se.setAttribute("aN",new it(k,3)),se.setAttribute("aSide",new it(B,1)),se.setIndex(V);let ae={uViewH:{value:1500},uMinPx:{value:2},uHalf:{value:_/2}},he=new We({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1,side:Ct});he.onBeforeCompile=R=>{Object.assign(R.uniforms,ae),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; attribute float aSide; uniform float uViewH, uMinPx, uHalf; varying float vCov;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec4 mv = modelViewMatrix * vec4(transformed, 1.0); float px = 2.0 * max(1.0, -mv.z) / (projectionMatrix[1][1] * uViewH); float hf = max(uHalf, uMinPx * px); transformed += aN * aSide * (hf - uHalf); vCov = uHalf / hf; }`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vCov;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vCov;`)},he.customProgramCacheKey=()=>"pitchlines";let te=new Ue(se,he);te.receiveShadow=!0,te.frustumCulled=!1,te.renderOrder=1,r.add(te);let fe={uTime:{value:0},uGoalT:{value:-1},uFlagH:{value:new me(n)},uFlagA:{value:new me(i)}},Q=R=>{let N=new We({color:R||"#ffffff",roughness:.85,metalness:0,side:Ct});return N.onBeforeCompile=W=>{Object.assign(W.uniforms,fe),W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
attribute float aPh, aAmp, aTeam, aKind; attribute vec3 aAxis; uniform float uTime, uGoalT; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <begin_vertex>",["#include <begin_vertex>","float u = uv.x, g = uGoalT < 0.0 ? 0.0 : smoothstep(0.0, 0.3, uGoalT) * (1.0 - smoothstep(3.5, 5.0, uGoalT)), w = uTime * (6.0 + 3.0 * g) + aPh, A = aAmp * (1.0 + g);","transformed += objectNormal * (sin(u * 8.0 - w) * 0.06 + sin(u * 13.0 - w * 1.7) * 0.025) * u * A;","transformed += aAxis * sin(uTime * (1.5 + g) + aPh) * 0.15 * (0.5 + u) * step(-0.5, aKind);","vFuv = uv; vTeam = aTeam; vKind = aKind;"].join(`
`)),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uFlagH, uFlagA; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <color_fragment>",`#include <color_fragment>
if (vKind > -0.5){ vec3 fc = mix(uFlagH, uFlagA, vTeam); if (vKind > 0.5) fc = mix(fc, vec3(0.95), step(0.5, fract(vFuv.x * 2.0))); diffuseColor.rgb = fc; } totalEmissiveRadiance += diffuseColor.rgb * 0.45;`)},N.customProgramCacheKey=()=>"flagcloth",N},ee=(R,N,W,J,oe,_e)=>{let qe=R.attributes.position.count,Qe=(ft,Fe=1)=>new it(new Array(qe*Fe).fill(0).map((vt,Ot)=>Fe===1?ft:ft[Ot%3]),Fe);return R.setAttribute("aPh",Qe(N)),R.setAttribute("aAmp",Qe(W)),R.setAttribute("aTeam",Qe(J)),R.setAttribute("aKind",Qe(oe)),R.setAttribute("aAxis",Qe(_e,3)),R},de=(R,N)=>{let W=new Ue(new $n(.02,.025,1.5,6),new We({color:"#e9e4d8"}));W.position.copy(Le(R,N,.75)),r.add(W);let J=new Vt(.45,.3,8,4);N<50&&J.scale(-1,1,1);let oe=new Ue(ee(J,Math.random()*6.28,1,0,-1,[0,0,0]),Q("#f2c21b"));oe.position.copy(Le(R,N+(N>50?-.225:.225),1.32)),oe.frustumCulled=!1,r.add(oe)};de(34,0),de(34,105),de(-34,105);let $=new Bt;r.add($);let Ae=-7.5,Re=-42,ze=150,At=-41.5,nt=74,xt=new We({map:Xd(n),roughness:1,side:Ct}),z=new We({color:"#3a4150",roughness:1,side:Ct}),vn=new We({color:"#2a303c",roughness:1,side:Ct}),lt=new We({color:"#0b0d12",roughness:1,side:Ct}),je=[],Oe=(R,N,W,J,oe,_e,qe,Qe)=>{let ft=Math.hypot(J-W,_e-oe),Fe=Math.round(ft/.85),vt=Math.hypot(N(0)[0]-R(0)[0],N(0)[1]-R(0)[1]),Ot=Math.round(vt/.5);for(let ot=0;ot<Fe;ot++){let Yt=(ot+.3)/Fe,Ut=W+(J-W)*Yt,an=oe+(_e-oe)*Yt,Wn=R(Ut),Os=N(Ut);for(let us=0;us<Ot;us++){let ks=(us+.5)*vt/Ot,No=ks%16;if(No>7.4&&No<8.6)continue;let Oo=ks/vt,fs=Wn[0]+(Os[0]-Wn[0])*Oo,ds=Wn[1]+(Os[1]-Wn[1])*Oo;(Qe===0?ds<-7.5-Ut||ds>112.5+Ut:fs>39.5+Ut)||je.push({x:fs+at(-.07,.07),y:ds+at(-.07,.07),z:an,u:ks,len:vt,rf:(ot+.5)/Fe,upper:qe,stand:Qe,row:ot,r0:Math.random(),r1:Math.random(),r2:Math.random()})}}return Fe},yt=(R,N,W)=>{let J=(_e,qe,Qe,ft,Fe,vt)=>$.add(Bi([...R(_e),Qe],[...N(_e),Qe],[...N(qe),ft],[...R(qe),ft],Fe,vt)),oe=Math.hypot(N(0)[0]-R(0)[0],N(0)[1]-R(0)[1]);J(0,0,0,1.1,z),J(0,18.5,1.1,12,xt,[oe/16,Oe(R,N,0,18.5,1.1,12,!1,W)]),J(18.5,20.5,12,13.5,vn),J(20.5,34.5,13.5,24,xt,[oe/16,Oe(R,N,20.5,34.5,13.5,24,!0,W)]),J(34.5,30.5,24,28,lt)};yt(R=>[39.5+R,Re],R=>[39.5+R,ze],0),yt(R=>[At,Ae-R],R=>[nt,Ae-R],1),yt(R=>[At,112.5+R],R=>[nt,112.5+R],2);let Ne=new We({color:"#b8c8d8",roughness:.15,metalness:0,transparent:!0,opacity:.32,side:Ct,depthWrite:!1}),I=new We({color:"#1d222c",roughness:.7}),M=new We({color:"#262c38",roughness:.9}),Y=(R,N,W,J)=>je.push(Object.assign({x:R,y:N,z:W,u:0,len:1,rf:0,upper:!1,stand:9,row:-1,r0:Math.random(),r1:Math.random(),r2:Math.random()},J));for(let[R,N]of[[38.5,"h"],[57.5,"a"]]){let W=R+9;$.add(Bi([37.5,R,2.05],[37.5,W,2.05],[39.5,W,2.35],[39.5,R,2.35],Ne));for(let _e of[R,W])$.add(Bi([37.5,_e,0],[39.5,_e,0],[39.5,_e,2.35],[37.5,_e,2.05],Ne));$.add(Bi([39.4,R,1.1],[39.4,W,1.1],[39.4,W,2.35],[39.4,R,2.35],I));let J=new Ue(new In(9.1,.07,.07),I);J.position.copy(Le(37.5,R+4.5,2.05)),$.add(J);let oe=new Ue(new In(8.6,.06,.5),M);oe.position.copy(Le(39,R+4.5,.42)),$.add(oe);for(let _e=0;_e<9;_e++)Y(39,R+.55+_e*.98,0,{blk:_e<3?4:5,team:N,frame:_e<3?[0,1][_e%2]:[0,1,3][_e%3],sy:1.3*at(.95,1.05),standing:!1});Y(37.2,R+4+(N==="h"?0:1),0,{blk:4,team:N,frame:9,sy:1.78,standing:!0})}Y(37.3,52.5,0,{blk:7,team:"h",frame:9,sy:1.76,standing:!0});let ie=[],ce=je.length,ne=["#1c1f26","#2b2f3a","#3d4654","#d3d6da","#6b7280","#243b6b","#4a2e22","#8a8f99","#1f3d2b","#5c3a6b"].map(R=>new me(R)),Ie=new Float32Array(ce*4),xe=new Float32Array(ce*2),Se=new Float32Array(ce);je.forEach((R,N)=>{if(R.blk!=null){R.sx=R.sy/2,Ie.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),1],N*4),xe.set([R.frame,R.standing?.5:.15],N*2),Se[N]=(R.blk===4||R.blk===5)&&R.team==="h"?1:0;return}R.blk=R.row===0&&!R.upper&&R.u%12<.5?3:R.stand===0&&R.u>R.len-26||R.stand===2&&R.u>R.len-30?1:R.stand===0&&R.u>R.len*.3&&R.u<R.len*.62?2:0;let W=R.blk===3||Math.random()<(R.blk===1?.5:R.stand===1?.4:.15),J=Math.random();R.frame=W?J<.55?4:J<.75?5:J<.8?6:7:J<.6?0:J<.8?1:J<.88?2:3,R.sy=(W?1.75:1.3)*at(.92,1.06)*(Math.random()<.07?.72:1),R.sx=R.sy/2,Ie.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),(R.upper?.8-.4*R.rf:1-.2*R.rf)*at(.9,1.05)],N*4),xe.set([R.frame,W?1:.25],N*2),Se[N]=R.blk===0||R.blk===2&&Math.random()<.5?1:0});let st=new Vt(1,1).translate(0,.5,0);st.setAttribute("aMisc",new Zn(Ie,4)),st.setAttribute("aExtra",new Zn(xe,2)),st.setAttribute("aCheer",new Zn(Se,1));let le=oy(ry()),Ee=new li(st,le.mat,ce);Ee.frustumCulled=!1,$.add(Ee);let ke=new Ge,Ve=new Je,Ce=new L,rt=new me,$e=R=>{je.forEach((N,W)=>{let J=N.stand===9?N.blk===6&&R<.9?.4:1:R>=.9?R:R*(N.upper?.45:1.5)*(1.25-.7*N.rf)*(N.blk===3?3:1),oe=N.r0<J;Ce.set(oe?N.sx:0,oe?N.sy:0,1),ke.compose(Le(N.x,N.y,N.z),Ve,Ce),Ee.setMatrixAt(W,ke)}),Ee.instanceMatrix.needsUpdate=!0},_t=R=>{let N={};return R.getHSL(N),N.s>.45&&N.h>.03&&N.h<.2},U=(R,N)=>{let W=new me(R),J=new me(N),oe=W.clone().lerp(new me("#ffffff"),.55),_e=new me("#d4f52b"),qe=new me("#1a1c22"),Qe={h:W.clone().lerp(qe,.55),a:J.clone().lerp(qe,.55)},ft={h:new me(_t(W)?"#39d0ff":"#ff8a1f"),a:new me(_t(J)?"#39d0ff":"#f2ff3d")},Fe=new me("#151515"),vt=new me("#d9e34a");je.forEach((ot,Yt)=>{let Ut=ot.r1,an=ne[Math.floor(ot.r2*ne.length)],Wn=.7+.4*ot.r2;Ee.setColorAt(Yt,ot.blk===3?_e:ot.blk===4?Qe[ot.team]:ot.blk===5?ft[ot.team]:ot.blk===6?Ut<.3?vt:ne[[0,1,2,3,4,7][Math.floor(ot.r2*6)]]:ot.blk===7?Fe:ot.blk===1?Ut<.6?rt.copy(J).multiplyScalar(Wn):an:ot.blk===2?Ut<.18?rt.copy(W).multiplyScalar(Wn):an:Ut<.5?rt.copy(W).multiplyScalar(Wn):Ut<.58?oe:an)}),fe.uFlagH.value.copy(W).lerp(new me("#ffffff"),.1),fe.uFlagA.value.copy(J).lerp(new me("#ffffff"),.1),Ee.instanceColor.needsUpdate=!0;let Ot=xt.map;xt.map=Xd(R),Ot&&Ot.dispose()},pe={h:"",a:"",full:-1},Z=null,re=(R,N,W)=>{Z&&(Z.visible=W>=.9),(R!==pe.h||N!==pe.a)&&U(R,N),W!==pe.full&&$e(W),Object.assign(pe,{h:R,a:N,full:W})},be=R=>re(R.ta?R.ta[2].shirt:pe.h,R.td?R.td[2].shirt:pe.a,pe.full);re(n,i,.93);{let R=[],N=je.filter(oe=>oe.stand===1&&oe.blk===0&&!oe.upper&&oe.rf<.85&&oe.row>1),W=je.filter(oe=>oe.blk===1&&!oe.upper&&oe.row>1);for(let oe=0;oe<20&&N.length;oe++)R.push({p:N.splice(Math.floor(Math.random()*N.length),1)[0],team:0});for(let oe=0;oe<7&&W.length;oe++)R.push({p:W.splice(Math.floor(Math.random()*W.length),1)[0],team:1});let J=R.map(({p:oe,team:_e})=>{let qe=new Vt(1.5,1,6,4),Qe=oe.stand!==0,ft=Qe?[0,0,-1]:[1,0,0];Qe&&qe.rotateY(Math.PI/2);let Fe=Le(oe.x,oe.y,oe.z+2.15);return qe.translate(Fe.x+ft[0]*.75,Fe.y,Fe.z+ft[2]*.75),ee(qe,Math.random()*6.28,2,_e,Math.random()<.4?1:0,ft)});J.length&&(Z=new Ue(Cs(J),Q()),Z.frustumCulled=!1,Z.visible=pe.full>=.9,$.add(Z))}let we=["GARAGE GYM","FLASHLAG","OFFSIDE TRAINER","LAW 11","STAY IN LINE"],Ze=["#e3a512","#14306b","#202631","#c21d2f","#0f5f4a"],Lt=we.map((R,N)=>new Ft({map:ay(Ze[N],R),side:Ct})),Xt=[],pt=(R,N,W)=>{let J=Bi([R[0],R[1],0],[N[0],N[1],0],[N[0],N[1],.9],[R[0],R[1],.9],Lt[W%5]);J.userData.i=W,Xt.push(J),$.add(J)},xn=0;for(let R=-31;R<38;R+=6)pt([Math.min(38,R+6),-5.5],[R,-5.5],xn++);for(let R=-5.5;R<110;R+=6)pt([38,R+6],[38,R],xn++);let Dn=0,Hr=0,Uo=Nt(128,64,(R,N,W)=>{R.fillStyle="#14181f",R.fillRect(0,0,N,W);for(let J=0;J<2;J++)for(let oe=0;oe<5;oe++){let _e=R.createRadialGradient(12+oe*26,16+J*32,1,12+oe*26,16+J*32,11);_e.addColorStop(0,"#fffdf2"),_e.addColorStop(.5,"#fff2c8"),_e.addColorStop(1,"rgba(255,240,200,0)"),R.fillStyle=_e,R.fillRect(0,0,N,W)}}),ni=[],Vn=new Bt,Fs=new Bt;$.add(Vn,Fs);let Fo=new Mn({transparent:!0,depthWrite:!1,blending:Ti,side:Ct,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vUv; void main(){ float a = pow(vUv.y, 2.2) * .12; gl_FragColor = vec4(1.0, .96, .86, a); }"}),Ns=new We({color:"#232832",roughness:.9});for(let[R,N]of[[66,-36],[66,141],[-66,-36],[-66,141]]){let W=new Ue(new $n(.35,.6,40,8),new We({color:"#2a2f3a"}));W.position.copy(Le(R,N,20)),$.add(W);let J=new Ue(new Vt(7,3.5),new Ft({map:Uo}));J.position.copy(Le(R,N,41)),J.lookAt(Le(0,52.5,0)),Vn.add(J);let oe=new Ue(new In(7,3.5,.5),Ns);oe.position.copy(Le(R,N,41)),oe.lookAt(Le(0,52.5,0)),Fs.add(oe);let _e=new jn(new On({map:u,blending:Ti,depthWrite:!1,transparent:!0,opacity:.85}));_e.scale.set(36,36,1),_e.position.copy(Le(R,N,41)),Vn.add(_e);let qe=new Ue(new Ss(34,80,24,1,!0),Fo),Qe=Le(R,N,41),ft=Le(R*.15,N<50?14:92,0),Fe=ft.clone().sub(Qe).normalize();qe.position.copy(Qe).addScaledVector(Fe,40),qe.quaternion.setFromUnitVectors(new L(0,-1,0),Fe),Vn.add(qe),ni.push(Le(R,N,41))}let fn=new Bt;fn.visible=!1,r.add(fn);{let R=[];for(let gt=-70;gt<140;gt+=4.2){let cn=Math.abs(Math.sin(gt*78.233));R.push([47+cn*4,gt,cn])}for(let gt=-38;gt<47;gt+=4.2){let cn=Math.abs(Math.sin(gt*51.71));R.push([gt,-12-cn*4,cn])}let N=6,W=new li(new $n(.14,.3,1,7),new We({color:"#4e3a2a",roughness:1}),R.length),J=new li(new hi(1,12,9),new We({color:"#ffffff",roughness:.95}),R.length*N),oe=new Ge,_e=new me,qe=["#5aa34a","#4c9a41","#68b052","#54a04a"],Qe=["#2f6b2c","#2a6329","#357230"],ft=new Nn,Fe=new Je,vt=new Je,Ot=[[0,0,.25,1,1],[.75,.3,-.15,.78,0],[-.7,-.35,-.1,.74,0],[.2,-.8,-.3,.66,0],[-.3,.8,-.25,.62,0],[0,0,.95,.62,1]];R.forEach(([gt,cn,si],Bn)=>{let ri=Bn%5===2,Cc=(ri?4.6:2.6)+si*1.3,zr=(ri?2.6:1.8)+si,Ip=Cc+zr*.55;ft.set((si-.5)*.14,0,Math.sin(Bn*3.7)*.07),Fe.setFromEuler(ft),oe.compose(Le(gt,cn,Cc/2),Fe,new L(1,Cc,1)),W.setMatrixAt(Bn,oe),Ot.forEach(([Dp,Lp,Bp,Up,Fp],ko)=>{let Rc=zr*Up;oe.compose(Le(gt+Dp*zr*.6,cn+Lp*zr*.6,Ip+Bp*zr*.6),vt,new L(Rc,Rc*.82,Rc)),J.setMatrixAt(Bn*N+ko,oe),J.setColorAt(Bn*N+ko,_e.set(Fp?qe[(Bn+ko)%qe.length]:Qe[(Bn+ko)%Qe.length]))})}),J.receiveShadow=!0,fn.add(W,J);let ot=new li(new In(1,1,1),new We({color:"#2b5a27",roughness:1}),100),Yt=0;for(let gt=-70;gt<140&&Yt<100;gt+=2.1){let cn=Math.abs(Math.sin(gt*12.9)),si=1.1+cn*.5;oe.compose(Le(40.5+cn*.3,gt,si/2),vt,new L(2.3,si,1.4+cn*.4)),ot.setMatrixAt(Yt++,oe)}ot.count=Yt,fn.add(ot);let Ut=Nt(1024,128,(gt,cn,si)=>{gt.fillStyle="#35603f",gt.beginPath(),gt.moveTo(0,si);let Bn=70;for(let ri=0;ri<=cn;ri+=8)Bn+=(Math.random()-.5)*16,Bn=Math.max(28,Math.min(96,Bn)),gt.lineTo(ri,Bn);gt.lineTo(cn,si),gt.closePath(),gt.fill(),gt.fillStyle="rgba(0,0,0,.14)";for(let ri=0;ri<cn;ri+=14)gt.fillRect(ri,36,7,si)},{repeat:[5,1]}),an=new Ft({map:Ut,transparent:!0,opacity:.92,side:Ct,depthWrite:!1}),Wn=new Ue(new Vt(900,18),an);Wn.position.copy(Le(200,45,8)),fn.add(Wn);let Os=new Ue(new Vt(700,16),an);Os.position.copy(Le(60,-180,7)),Os.rotation.y=Math.PI/2,fn.add(Os);let us=new Ue(new Vt(700,16),an);us.position.copy(Le(60,262,7)),us.rotation.y=Math.PI/2,fn.add(us);let ks=new li(new $n(.03,.03,1.2,5),new We({color:"#c8ccd0"}),74),No=0;for(let gt=-80;gt<140;gt+=3)oe.compose(Le(37.5,gt,.6),new Je,new L(1,1,1)),ks.setMatrixAt(No++,oe);fn.add(ks);let Oo=new Zi(new Tt().setFromPoints([Le(37.5,-80,1.2),Le(37.5,140,1.2)]),new ji({color:"#d8dce0",transparent:!0,opacity:.7}));fn.add(Oo);let fs=new Ue(new In(3,2,3),new We({color:"#1f5fd6",roughness:.8}));fs.position.copy(Le(41.5,30,1)),fs.castShadow=!0,D.push(fs),fn.add(fs);let ds=new Ue(new Ss(2.4,1.2,4),new We({color:"#2a6ae0",roughness:.8}));ds.position.copy(Le(41.5,30,2.6)),ds.rotation.y=Math.PI/4,fn.add(ds)}let pi=new Xa("#c4d0e6","#1e3a22",.6);s.add(pi);let Gt=new is("#fff4dc",1.7);Gt.position.copy(Le(66,-36,41)),Gt.target.position.copy(Le(0,20,0)),s.add(Gt,Gt.target),Gt.castShadow=!0,Gt.shadow.mapSize.set(2048,2048),Gt.shadow.bias=-4e-4,Gt.shadow.normalBias=.04;{let R=Gt.shadow.camera;R.left=-50,R.right=50,R.top=48,R.bottom=-48,R.near=10,R.far=190,R.updateProjectionMatrix()}let En=new is("#eef0ff",1);En.position.copy(Le(-66,141,41)),En.target.position.copy(Le(0,30,0)),s.add(En,En.target);let Ln=new is("#fff4dc",.55);Ln.position.copy(Le(-66,-36,41)),Ln.target.position.copy(Le(0,10,0)),s.add(Ln,Ln.target);for(let R of[En,Ln]){R.shadow.mapSize.set(1536,1536),R.shadow.bias=-5e-4,R.shadow.normalBias=.04;let N=R.shadow.camera;N.left=-50,N.right=50,N.top=48,N.bottom=-48,N.near=10,N.far=190,N.updateProjectionMatrix()}let ii={v:new L,M:new Ge,H:54},Sc=(R,N)=>{let W=R.shadow.camera;W.position.copy(R.position),W.lookAt(R.target.position),W.updateMatrixWorld(!0),ii.M.copy(W.matrixWorld).invert();let J=1e9,oe=-1e9,_e=Math.max(-6,N-45),qe=Math.min(111,N+45);for(let[Fe,vt,Ot]of[[-34,_e,0],[34,_e,0],[-34,qe,0],[34,qe,0],[-34,_e,3],[34,_e,3],[-34,qe,3],[34,qe,3]])ii.v.copy(Le(Fe,vt,Ot)).applyMatrix4(ii.M),J=Math.min(J,ii.v.y),oe=Math.max(oe,ii.v.y);let Qe=ii.H/R.shadow.mapSize.y,ft=Math.round((J+oe)/2/Qe)*Qe;W.bottom=ft-ii.H/2,W.top=ft+ii.H/2,W.updateProjectionMatrix()},E=R=>{for(let N of[Gt,En,Ln])N.castShadow&&Sc(N,R)};s.fog=new La("#0b0f18",90,420);let O=fy(),K={venue:"",wx:""},q=R=>{let N=R.venue||"night",W=R.wx||"clear";if(re(R.ta?R.ta[2].shirt:pe.h,R.td?R.td[2].shirt:pe.a,N==="half"?.35:.93),N===K.venue&&W===K.wx)return K.exposure;Object.assign(K,{venue:N,wx:W});let J=dy(N,W),oe=J.sky[1]||qh(J.sky[2],J.sky[0],.35);if(o.uniforms.top.value.set(J.sky[0]),o.uniforms.mid.value.set(oe),o.uniforms.bot.value.set(J.sky[2]),c.visible=J.stars,h.visible=J.clouds,En.castShadow=Ln.castShadow=J.floods&&Te.high,h.children.forEach(_e=>_e.material.color.set(J.cloud)),$.visible=J.stands,fn.visible=J.park,Vn.visible=J.floods,Fs.visible=!J.floods,pi.color.set(J.hemi[0]),pi.groundColor.set(J.hemi[1]),pi.intensity=J.hemi[2],Gt.color.set(J.key[0]),Gt.intensity=J.key[1],Gt.position.copy(Le(...J.key[2])),Gt.target.position.copy(Le(...J.key[3])),Gt.target.updateMatrixWorld(),En.color.set(J.key2[0]),En.intensity=J.key2[1],Ln.color.set(J.key3[0]),Ln.intensity=J.key3[1],s.fog.color.set(J.fog[0]),s.fog.near=J.fog[1],s.fog.far=J.fog[2],f.visible=J.sun,J.sun){let _e=Le(...J.key[2]).sub(Le(...J.key[3])).normalize();f.position.copy(_e.multiplyScalar(640)).add(new L(0,-40,0)),f.material.color.set(J.sunCol),f.scale.setScalar(W==="dusk"?220:140),d.position.copy(f.position),d.material.color.set(J.sunCol),d.scale.setScalar(W==="dusk"?640:420)}return d.visible=J.sun,m.color.set(J.grass),x.material.color.set(J.park?"#3a6e33":J.grass),v.roughness=J.wet?.6:1,m.roughness=J.wet?.8:.95,Kd.value=J.spec,O.visible=J.rain,K.rim=J.rim,K.exposure=J.exposure},F=null,ue=0,ge="",Pe=-1,De=R=>{ge=R,Pe=-1},Ye=(R,N)=>{N!=null&&E(N),ge&&Pe<0&&(Pe=R);let W=ge?R-Pe:-1;if(le.U.uGoalT.value=ge==="goal"?W:-1,le.U.uMissT.value=ge==="miss"?W:-1,W>7&&(ge=""),R-Hr>6&&(Hr=R,Dn++,Xt.forEach(J=>J.material=Lt[(J.userData.i+Dn)%5])),F&&R-ue>.07&&(F.visible=!1,F=null),!F&&Vn.visible&&$.visible&&Math.random()<.008){let J=ie[Math.floor(Math.random()*ie.length)];J&&(pe.full>=.9||J.ph.r<.4)&&(F=J,F.visible=!0,ue=R)}O.visible&&(O.material.uniforms.t.value=R),le.U.uTime.value=R,fe.uTime.value=R,fe.uGoalT.value=le.U.uGoalT.value},Ke=py(r),Te={high:!0,sshadow:!0},ut=(R,N)=>{R.shadow.mapSize.x!==N&&(R.shadow.mapSize.set(N,N),R.shadow.map&&(R.shadow.map.dispose(),R.shadow.map=null))},Mt=R=>{Object.assign(Te,R),ut(Gt,Te.high?(Te.mapPx||0)>=2400?4096:(Te.mapPx||0)>=900?3072:2048:1024),En.castShadow=Ln.castShadow=Vn.visible&&Te.high,le.U.uMove.value=Te.high?1:0,T.visible=Te.high,Yd.value=Te.high?1:0,R.sat!=null&&(Jh.value=R.sat);for(let N of Ke.bars.concat(D))N.castShadow=Te.sshadow};return q(e),{group:r,goal:Ke,lights:ni,recolor:be,setVenue:q,tick:Ye,rain:O,setFlashes:R=>{ie.length=0,ie.push(...R)},setGfx:Mt,key:Gt,uSat:Jh,react:De,view:R=>{ae.uViewH.value=R},get venue(){return K.venue},get rim(){return K.rim}}}function py(s){let e=new We({color:"#f8f8f8",roughness:.4}),t=.06,n=[],i=(v,C,b=t)=>{let T=Le(...v),D=Le(...C),_=T.distanceTo(D),y=new Ue(new $n(b,b,_,10),e);return y.position.copy(T).add(D).multiplyScalar(.5),y.quaternion.setFromUnitVectors(new L(0,1,0),D.clone().sub(T).normalize()),y.castShadow=y.receiveShadow=!0,s.add(y),n.push(y),y};i([-3.66,0,0],[-3.66,0,2.5]),i([3.66,0,0],[3.66,0,2.5]),i([-3.72,0,2.44],[3.72,0,2.44]),i([-3.66,-2,0],[-3.66,-1.6,2.2],.035),i([3.66,-2,0],[3.66,-1.6,2.2],.035),i([-3.66,-1.6,2.2],[3.66,-1.6,2.2],.03),i([-3.66,-2,0],[3.66,-2,0],.03),i([-3.66,0,2.44],[-3.66,-1.6,2.2],.03),i([3.66,0,2.44],[3.66,-1.6,2.2],.03);let r=[],o=[],a=(v,C)=>{r.push(v,C)},c=24,l=8,h=6,u=(v,C)=>[v,-2+.4*C,2.2*C];for(let v=0;v<=c;v++){let C=-3.66+7.32*v/c;for(let b=0;b<l;b++)a(u(C,b/l),u(C,(b+1)/l))}for(let v=0;v<=l;v++)for(let C=0;C<c;C++)a(u(-3.66+7.32*C/c,v/l),u(-3.66+7.32*(C+1)/c,v/l));let f=(v,C)=>[v,-1.6*C,2.44-.24*C];for(let v=0;v<=c;v++){let C=-3.66+7.32*v/c;for(let b=0;b<h;b++)a(f(C,b/h),f(C,(b+1)/h))}for(let v=1;v<h;v++)for(let C=0;C<c;C++)a(f(-3.66+7.32*C/c,v/h),f(-3.66+7.32*(C+1)/c,v/h));let d=6,A=8,g=(v,C,b)=>[v,-2*C+.4*C*b,b*(2.44-.24*C)];for(let v of[-3.66,3.66]){for(let C=1;C<=d;C++){let b=C/d;for(let T=0;T<A;T++)a(g(v,b,T/A),g(v,b,(T+1)/A))}for(let C=1;C<=A;C++){let b=C/A;for(let T=0;T<d;T++)a(g(v,T/d,b),g(v,(T+1)/d,b))}}let m=new Float32Array(r.length*3);r.forEach((v,C)=>{let b=Le(...v);m[C*3]=b.x,m[C*3+1]=b.y,m[C*3+2]=b.z,o.push(v)});let p=new Tt;p.setAttribute("position",new Et(m,3));let x=new Es(p,new ji({color:"#ffffff",transparent:!0,opacity:.32,depthWrite:!1}));return s.add(x),{net:x,billow:(v,C,b)=>{let T=p.attributes.position.array;for(let D=0;D<o.length;D++){let _=o[D];if(_[1]>-1.59||_[1]<-2.01)continue;let y=v?v*Math.exp(-(((_[0]-C)/1.4)**2)-((_[2]-b)/1.1)**2):0,P=Le(_[0],_[1]-y,_[2]);T[D*3]=P.x,T[D*3+1]=P.y,T[D*3+2]=P.z}p.attributes.position.needsUpdate=!0,x.material.opacity=v?.45:.32},bars:n}}var _o=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new vu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ss.extractUrlBase(e);o=ss.resolveURL(l,this.path)}else o=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ao(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ep){try{o[ct.KHR_BINARY_GLTF]=new xu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Tu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:o[u]=new nu;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[u]=new yu(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[u]=new _u;break;case ct.KHR_MESH_QUANTIZATION:o[u]=new wu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function my(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tu=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new me(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],sn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new is(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ka(h),l.distance=u;break;case"spot":l=new Ya(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},nu=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,n){let i=[];e.color=new me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(i)}},iu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,kt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(a[0],a[1],a[2],sn),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},uu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(a[0],a[1],a[2],sn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,kt)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},mu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Au=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},gu=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},vu=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==zn.TRIANGLES&&l.mode!==zn.TRIANGLE_STRIP&&l.mode!==zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let A of u){let g=new Ge,m=new L,p=new Je,x=new L(1,1,1),w=new li(A.geometry,A.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&x.fromBufferAttribute(c.SCALE,v),w.setMatrixAt(v,g.compose(m,p,x));for(let v in c)if(v==="_COLOR_0"){let C=c[v];w.instanceColor=new Zn(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&A.geometry.setAttribute(v,c[v]);It.prototype.copy.call(w,A),this.parser.assignFinalMaterial(w),d.push(w)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ep="glTF",yo=12,Jd={JSON:1313821514,BIN:5130562},xu=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-yo,r=new DataView(e,yo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Jd.JSON){let l=new Uint8Array(e,yo+o,a);this.content=n.decode(l)}else if(c===Jd.BIN){let l=yo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=bu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=bu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Cr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let A in d.attributes){let g=d.attributes[A],m=c[A];m!==void 0&&(g.normalized=m)}u(d)},a,l,sn,f)})})}},_u=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},wu=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},tc=class extends es{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,A=e*l,g=A-l,m=-2*d+3*f,p=d-f,x=1-m,w=p-f+u;for(let v=0;v!==a;v++){let C=o[g+v+a],b=o[g+v+c]*h,T=o[A+v+a],D=o[A+v]*h;r[v]=x*C+w*b+m*T+p*D}return r}},Ay=new Je,Mu=class extends tc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Ay.fromArray(r).normalize().toArray(r),r}},zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jd={9728:un,9729:yn,9984:Lh,9985:to,9986:rr,9987:ai},Zd={33071:Mi,33648:co,10497:Rn},Zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gy={CUBICSPLINE:void 0,LINEAR:gr,STEP:Ar},$h={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new We({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),s.DefaultMaterial}function Rs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ui(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function yy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _y(s){let e,t=s.extensions&&s.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eu(t.attributes):e=s.indices+":"+eu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+eu(s.targets[n]);return e}function eu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Eu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var My=new Ge,Tu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new my,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Li(this.options.manager):this.textureLoader=new qa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Rs(r,a,i),Ui(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ss.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Zh[i.type],a=Cr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Et(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Zh[i.type],l=Cr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,A=i.normalized===!0,g,m;if(d&&d!==u){let p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,w=t.cache.get(x);w||(g=new l(a,p*d,i.count*d/h),w=new Mr(g,d/h),t.cache.add(x,w)),m=new bs(w,c,f%d/h,A)}else a===null?g=new l(i.count*c):g=new l(a,f,i.count*c),m=new Et(g,c,A);if(i.sparse!==void 0){let p=Zh.SCALAR,x=Cr[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,C=new x(o[1],w,i.sparse.count*p),b=new l(o[2],v,i.sparse.count*c);a!==null&&(m=new Et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,D=C.length;T<D;T++){let _=C[T];if(m.setX(_,b[T*c]),c>=2&&m.setY(_,b[T*c+1]),c>=3&&m.setZ(_,b[T*c+2]),c>=4&&m.setW(_,b[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=A}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=jd[f.magFilter]||yn,h.minFilter=jd[f.minFilter]||ai,h.wrapS=Zd[f.wrapS]||Rn,h.wrapT=Zd[f.wrapT]||Rn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==un&&h.minFilter!==yn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let A=f;t.isImageBitmapLoader===!0&&(A=function(g){let m=new nn(g);m.needsUpdate=!0,f(m)}),t.load(ss.resolveURL(u,r.path),A,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ui(u,o),u.userData.mimeType=o.mimeType||wy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ts,wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ji,wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return We}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let u=i[ct.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],sn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,kt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ct);let h=r.alphaMode||$h.OPAQUE;if(h===$h.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===$h.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ft){let u=r.emissiveFactor;a.emissive=new me().setRGB(u[0],u[1],u[2],sn)}return r.emissiveTexture!==void 0&&o!==Ft&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ui(u,r),t.associations.set(u,{materials:e}),r.extensions&&Rs(i,u,r),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return $d(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=_y(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=$d(new Tt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?vy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,A=h.length;d<A;d++){let g=h[d],m=o[d],p,x=l[d];if(m.mode===zn.TRIANGLES||m.mode===zn.TRIANGLE_STRIP||m.mode===zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new br(g,x):new Ue(g,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===zn.TRIANGLE_STRIP?p.geometry=Xh(p.geometry,ja):m.mode===zn.TRIANGLE_FAN&&(p.geometry=Xh(p.geometry,xo));else if(m.mode===zn.LINES)p=new Es(g,x);else if(m.mode===zn.LINE_STRIP)p=new Zi(g,x);else if(m.mode===zn.LINE_LOOP)p=new Oa(g,x);else if(m.mode===zn.POINTS)p=new Er(g,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&yy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ui(p,r),m.extensions&&Rs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,A=u.length;d<A;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Rs(i,u[0],r),u[0];let f=new Bt;r.extensions&&Rs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,A=u.length;d<A;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(Bd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new _r(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ge;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ua(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],A=i.samplers[d.sampler],g=d.target,m=g.node,p=i.parameters!==void 0?i.parameters[A.input]:A.input,x=i.parameters!==void 0?i.parameters[A.output]:A.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(A),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],A=u[2],g=u[3],m=u[4],p=[];for(let x=0,w=f.length;x<w;x++){let v=f[x],C=d[x],b=A[x],T=g[x],D=m[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let _=n._createAnimationTracks(v,C,b,T,D);if(_)for(let y=0;y<_.length;y++)p.push(_[y])}return new Wa(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,My)});for(let d=0,A=u.length;d<A;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new fo:l.length>1?h=new Bt:l.length===1?h=l[0]:h=new It,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ui(h,r),r.extensions&&Rs(n,h,r),r.matrix!==void 0){let u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Bt;n.name&&(r.name=i.createUniqueName(n.name)),Ui(r,n),n.extensions&&Rs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof wn||f instanceof nn)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];rs[r.path]===rs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(rs[r.path]){case rs.weights:l=Ri;break;case rs.rotation:l=Pi;break;case rs.position:case rs.scale:l=Ii;break;default:switch(n.itemSize){case 1:l=Ri;break;case 2:case 3:default:l=Ii;break}break}let h=i.interpolation!==void 0?gy[i.interpolation]:gr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let A=new l(c[f]+"."+rs[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(A),o.push(A)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Eu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Pi?Mu:tc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function by(s,e,t){let n=e.attributes,i=new Fn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=Eu(Cr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,A=f.max;if(d!==void 0&&A!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(A[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(A[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(A[2]))),f.normalized){let g=Eu(Cr[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function $d(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=bu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ht.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Ui(s,e),by(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?xy(s,e.targets,t):s})}function tp(s){let e=new Map,t=new Map,n=s.clone();return np(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function np(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)np(s.children[n],e.children[n],t)}var sp=["hipL","hipR","kneeL","kneeR","ankleL","ankleR","toeL","toeR","spine1","spine2","chest","neck","headTop","shL","shR","elbL","elbR","wrL","wrR","handL","handR"],rp={walk:{n:36,stride:1.408,v:1.261,ank:.0747,d:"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"},jog:{n:36,stride:2.303,v:2.879,ank:.1009,d:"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"},run:{n:36,stride:2.905,v:4.1,ank:.0892,d:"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"}},Su={};function ip(s){let e=rp[s];if(!e)return null;let t=Uint8Array.from(atob(e.d),o=>o.charCodeAt(0)),n=new DataView(t.buffer),i=sp.length+1,r=new Float32Array(e.n*i*3);for(let o=0,a=0;o<e.n;o++){let c=o*i*3;for(let l=0;l<3;l++)r[c+l]=n.getInt16(a+l*2,!0)/1e3;a+=6;for(let l=1;l<i;l++){for(let h=0;h<3;h++)r[c+l*3+h]=r[c+h]+n.getInt16(a+h*2,!0)/1e3;a+=6}}return Su[s]={n:e.n,F:r,NJ:i,stride:e.stride,v:e.v,ank:e.ank}}var Gn={joints:["pelvis",...sp],cycles:Object.keys(rp),cyc:s=>Su[s]||ip(s),cycle(s,e,t,n=1){let i=Su[s]||ip(s);if(!i)return null;e=(e%1+1)%1;let r=e*i.n,o=Math.floor(r)%i.n,a=(o+1)%i.n,c=r-Math.floor(r),l=i.NJ,h=i.F;t=t||{};for(let u=0;u<l;u++){let f=o*l*3+u*3,d=a*l*3+u*3,A=t[Gn.joints[u]]||(t[Gn.joints[u]]=[0,0,0]);for(let g=0;g<3;g++){let m=(h[f+g]*(1-c)+h[d+g]*c)*n;A[g]=n===1?m:A[g]+m}}return t}};var Ps={uHC:{value:0},uRim:{value:0},uRimCol:{value:new me("#d6e2ff")}},Qn=Math.PI/180,mt=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),op=(s,e,t)=>({x:s.x+(e.x-s.x)*t,y:s.y+(e.y-s.y)*t}),wo=new URL(".",import.meta.url).href,Cu=null,Ru=null;function lp(s,e){let t=new _o,n=i=>new Promise((r,o)=>t.load(wo+i,r,void 0,o));return Cu=Cu||(async()=>{let i=new Li,[r,o,a]=await Promise.all([n("human_m.glb"),i.loadAsync(wo+"skinmask.png"),i.loadAsync(wo+"skinmask2.png")]);for(let c of[o,a])c.colorSpace=en,c.flipY=!1,c.anisotropy=4;return{man:r,fem:null,mask:o,mask2:a,hairTex:Gy()}})(),Cu.then(async i=>(s&&!i.fem&&(Ru=Ru||n("human_f.glb").catch(()=>null),i.fem=await Ru),e&&(i.pro=await Ty(),i.pro.mode=e==="one"?"one":"all"),i))}var nc=["short01","short02","short04","afro01"],Pu=null;function Ty(){return Pu=Pu||(async()=>{let s=new _o,e=new Li,t=A=>new Promise((g,m)=>s.load(wo+"pro/"+A,g,void 0,m)),n=async(A,g)=>{let m=await e.loadAsync(wo+"pro/"+A);return m.flipY=!1,m.colorSpace=en,m.anisotropy=8,g&&(m.wrapS=m.wrapT=Rn),m},i=A=>{let g=null;return A.scene.traverse(m=>{m.isMesh&&!g&&(g=m.geometry)}),g},[r,o,a,c,l,h,u,...f]=await Promise.all([n("skin_light.webp"),n("skin_dark.webp"),n("fabric.webp",!0),t("brow.glb"),t("lash.glb"),n("brow.webp"),n("lash.webp"),...nc.map(A=>t("hair_"+A+".glb")),...nc.map(A=>n("hair_"+A+".webp",!0))]),d={};return nc.forEach((A,g)=>{d[A]={geo:i(f[g]),tex:f[nc.length+g]}}),{skin:[r,o],fabric:a,brow:{geo:i(c),tex:h},lash:{geo:i(l),tex:u},hair:d,env:null,mode:"one"}})(),Pu}function hp(s){let e=new wr(s);e.compileEquirectangularShader();let t=i=>{let a=new Float32Array(131072),c=i?[[40,26],[-40,26],[140,26],[-140,26]]:[[55,48]];for(let u=0;u<128;u++)for(let f=0;f<256;f++){let d=(f/256-.5)*2*Math.PI,A=(.5-(u+.5)/128)*Math.PI,g;if(A>0){let p=Math.min(1,A/(Math.PI/2));g=i?[.014+.012*(1-p),.018+.014*(1-p),.034+.026*(1-p)]:[.26+.5*(1-p),.45+.4*(1-p),.9+.1*(1-p)]}else if(A>-6*Qn){let p=.7+.3*Math.sin(A*600);g=i?[.05*p,.05*p,.065*p]:[.3*p,.31*p,.35*p]}else{let x=1-.45*Math.min(1,-A/(Math.PI/2));g=i?[.06*x,.13*x,.05*x]:[.17*x,.34*x,.12*x]}for(let[p,x]of c){let w=p*Qn,v=x*Qn,C=Math.atan2(Math.sin(d-w),Math.cos(d-w)),b=Math.hypot(C*Math.cos(A),A-v),T=Math.exp(-(b*b)/(2*.028*.028))*(i?9:7),D=Math.exp(-b/.22)*(i?.25:.35);g=[g[0]+T+D,g[1]+T*.97+D*.95,g[2]+T*.9+D*.85]}let m=(u*256+f)*4;a[m]=g[0],a[m+1]=g[1],a[m+2]=g[2],a[m+3]=1}let l=new Ji(a,256,128,_n,Cn);l.mapping=ao,l.colorSpace=sn,l.needsUpdate=!0;let h=e.fromEquirectangular(l);return l.dispose(),h.texture},n={day:t(!1),night:t(!0)};return e.dispose(),n}var Sy=/^(upperarm|lowerarm|hand|index|middle|pinky|ring|thumb)/,Cy=/^(hand|index|middle|pinky|ring|thumb)/,sc=[["walk",1.261],["jog",2.879],["run",4.1]];function Ry(s){let e=s.replace(/_(l|r)$/,"");return e==="Head"||e==="neck_01"?8:/^spine|^clavicle/.test(e)?1:e==="upperarm"?2:e==="lowerarm"?3:Cy.test(e)?9:e==="pelvis"?4:e==="thigh"?5:e==="calf"?6:e==="foot"||e==="ball"?7:1}var ap=`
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
  return 0.0; }`,Py=`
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
vec3 kitColor(int part){ vec3 c = kitColor0(part); if (uHC > .5 && (part == 1 || part == 2 || part == 3 || part == 6)){ float l = dot(c, vec3(.3, .59, .11)); c = clamp(mix(vec3(l), c, 1.5), 0.0, 1.0); c = mix(c, step(.5, c), .25); } return c; }`,Iy=`{ float rimN = pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 2.5);
  vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); rimN *= .45 + .55 * saturate(dot(geometryNormal, upV) * .6 + .5);
  reflectedLight.indirectDiffuse += uRim * rimN * uRimCol * (.4 + .6 * diffuseColor.rgb); }`,cp="varying vec3 vRestN;",Dy=`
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
  return normalize(abs(fDet) * surfNorm - sign(fDet) * (dh.x * R1 + dh.y * R2)); }`,Ly=`
void RE_Direct_Pro(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight){
  RE_Direct_Physical(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  if (gSkin > 0.0){ float d = dot(geometryNormal, directLight.direction); float wrap = saturate((d + .55) / 1.55) - saturate(d);
    reflectedLight.directDiffuse += directLight.color * BRDF_Lambert(material.diffuseColor) * wrap * vec3(1.0, .42, .3) * .8 * gSkin; } }
#undef RE_Direct
#define RE_Direct RE_Direct_Pro`,By="gSkin = kPart == 0 ? 1.0 : 0.0; if (kPart == 0) kc *= texture2D(uSkinD, vKUv).rgb * 2.0; else if (kPart != 4 && kPart != 5){ kc *= .86 + .28 * proFab(vRest, vRestN); kc *= 1.0 - .45 * proSeam(vRest, vRestN, int(vGroup + .5)); }",Uy=`#include <normal_fragment_maps>
{ float ph = proHeight(kPart, vRest, vRestN, int(vGroup + .5)); normal = proNormal(-vViewPosition, normal, ph, faceDirection); }`,Fy=()=>{let s=et.lights_physical_fragment;for(let e of["material.sheenColor = sheenColor;","material.clearcoat = clearcoat;"])s.includes(e)||console.warn("pro: three changed",e);return s.replace("material.sheenColor = sheenColor;","material.sheenColor = (kPart == 1 || kPart == 2 || kPart == 3 || kPart == 6) ? sheenColor : vec3(0.0);").replace("material.clearcoat = clearcoat;","material.clearcoat = kPart == 4 ? clearcoat : 0.0;")},rc=["#f1c7a5","#e0ac85","#c68863","#a0663f","#7a4a2a","#5b3620"];function Ny(s,e){let t=(s.boot||"#111318").toLowerCase(),n=((s.num||0)*5+((s.skin||"#000000").charCodeAt(4)||0)+((s.hair||"#000000").charCodeAt(3)||0))%3;return e==="press"?{boot:t,sole:ui(t,"#000000",.4),acc:t}:t==="#111318"?{boot:"#15171b",sole:"#f4f4f2",acc:["#d8ff2e","#ff6a1a","#2fb7ff"][n]}:t==="#f2f2f2"?{boot:"#f4f4f2",sole:"#15171b",acc:["#ff3d9e","#2fb7ff","#d8ff2e"][n]}:t==="#ff4fa3"?{boot:"#ff3d9e",sole:"#f4f4f2",acc:["#15171b","#2a4cff","#d8ff2e"][n]}:t==="#29d3ff"?{boot:"#2a4cff",sole:"#f4f4f2",acc:["#ff2fa0","#d8ff2e","#ff6a1a"][n]}:t==="#ffb000"?{boot:"#ff8a1a",sole:"#15171b",acc:["#f4f4f2","#2a4cff","#d8ff2e"][n]}:t==="#7cf04f"?{boot:"#7cf04f",sole:"#15171b",acc:["#f4f4f2","#ff2fa0","#2a4cff"][n]}:{boot:t,sole:ui(t,"#000000",.4),acc:ui(t,"#ffffff",.5)}}function ui(s,e,t){let n=new me(s),i=new me(e);return"#"+n.lerp(i,t).getHexString()}var Ht=s=>new L(s[0],s[1],s[2]),oc=class{constructor(e,t,n,i){this.P=t,this.E=i,this.scene=new Bt,e.add(this.scene),this.list=[],this.shared=new Set([n.mask,n.mask2,n.hairTex]),this.shadowTex=Nt(64,64,h=>{let u=h.createRadialGradient(32,32,2,32,32,30);u.addColorStop(0,"rgba(0,0,0,.3)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,64,64)});let r=t.ta?t.ta[2]:i.KIT.att,o=t.td?t.td[2]:i.KIT.def,a=n.pro||null,c=t.vic?"victim":"receiver";if(this.pro=a,a){this.env=t.venue==="day"||t.venue==="park"?a.env.day:a.env.night;for(let h of Object.values(a.hair))this.shared.add(h.geo),this.shared.add(h.tex);for(let h of["brow","lash"])this.shared.add(a[h].geo),this.shared.add(a[h].tex);this.shared.add(a.fabric);for(let h of a.skin)this.shared.add(h);this.footTex=Nt(64,32,h=>{let u=h.createRadialGradient(32,16,1,32,16,16);u.addColorStop(0,"rgba(0,0,0,.62)"),u.addColorStop(.6,"rgba(0,0,0,.28)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.scale(1,1),h.fillRect(0,0,64,32)})}let l=(h,u,f)=>{if(!h)return;let d=h.role||f;this.list.push(new ac(this,h,h.kit||u,d,n,a&&(a.mode==="all"||d===c)?a:null))};t.defs.forEach((h,u)=>l(h,o,"def"+(u+1))),l(t.gk,i.KIT.gk,"gk"),t.atts.forEach((h,u)=>l(h,r,h===t.rec?"receiver":"att"+(u+1))),l(t.passer,r,"passer"),(t.extras||[]).forEach((h,u)=>l(h,r,t.pk?"kicker":"extra"+(u+1))),this.hdr=t.scene==="corner"||t.scene==="throwflick"||!!t.hdr;for(let h of[/^def/,/^(att|receiver|passer)/]){let u=this.list.find(f=>h.test(f.role));u&&(u.U.uCapt.value=1)}}dispose(){let e=this.shared,t=new Set;this.scene.traverse(n=>{n.isSkinnedMesh&&n.name==="Eyes"&&t.add(n.geometry)}),this.scene.traverse(n=>{if(n.isMesh){n.geometry&&!t.has(n.geometry)&&!e.has(n.geometry)&&n.geometry.dispose();for(let i of[].concat(n.material||[])){for(let r of["map","bumpMap","roughnessMap"]){let o=i[r];o&&o!==this.shadowTex&&o!==this.footTex&&!e.has(o)&&o.dispose()}i.dispose()}}}),this.shadowTex.dispose(),this.footTex&&this.footTex.dispose(),this.scene.parent?.remove(this.scene),this.list=[]}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}update(e,t){let n=this._t==null?.016666666666666666:Math.max(0,Math.min(.1,(performance.now()-this._now)/1e3));this._t=e,this._now=performance.now();for(let i of this.list)i.update(e,n,t)}outlineCheck(e){let t=[];for(let n of this.list){let i=n.nearest(),r=this.E.leadPart(n.p,e);t.push({role:n.role,lead:r.n,leadY:r.y,rigY:i.y,rigPart:i.part,gap:i.y-r.y,rigZ:i.z,leadZ:r.z})}return t}},ac=class{constructor(e,t,n,i,r,o){this.o=e,this.p=t,this.kit=n,this.role=i,this.E=e.E,this.P=e.P,this.mask=r.mask,this.mask2=r.mask2,this.hairTex=r.hairTex,this.pro=o||null,this.env=o?e.env:null;let a=t.fem&&r.fem?r.fem:r.man,c=a.userData;this.model=tp(a.scene),this.group=new Bt,this.group.add(this.model),e.scene.add(this.group),this.bones={},this.model.traverse(d=>{d.isBone&&(this.bones[d.name]=d),d.isSkinnedMesh&&(d.frustumCulled=!1)});let l=rc.indexOf(t.skin),h=this.eth={african:l<0?0:[0,0,.35,.7,1,1][l],asian:l>=0&&l<=2&&(t.num||0)%3===0?.9:0};this.J={};for(let[d,A]of Object.entries(c.joints)){let g=A.head.slice(),m=A.tail.slice();for(let p of["african","asian"]){let x=c.jointsMorph[p][d];for(let w=0;w<3;w++)g[w]+=h[p]*x.h[w],m[w]+=h[p]*x.t[w]}this.J[d]={head:g,tail:m,dir:Ht(m).sub(Ht(g)).normalize()}}if(this.J.eye=c.eye,this.J.mouth=c.mouth,this.J.top=c.top,h.african||h.asian){for(let[d,A]of Object.entries(this.bones)){let g=A.parent&&A.parent.isBone?this.J[A.parent.name].head:[0,0,0];A.position.set(this.J[d].head[0]-g[0],this.J[d].head[1]-g[1],this.J[d].head[2]-g[2])}this.model.updateMatrixWorld(!0),this.model.traverse(d=>{d.isSkinnedMesh&&(d.skeleton.boneInverses=d.skeleton.bones.map(A=>A.matrixWorld.clone().invert()),d.bind(d.skeleton,d.matrixWorld),d.morphTargetInfluences&&(d.morphTargetInfluences=[h.african,h.asian]))})}if(this.model.updateMatrixWorld(!0),this.paint(),this.face(),this.hands(),this.sc=1.748/c.top,this.model.scale.setScalar(this.sc),this.shadow=new Ue(new Vt(1,1),new Ft({map:e.shadowTex,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.015,this.shadow.scale.set(1.1,.9,1),this.group.add(this.shadow),this.pro){this.shadow.material.opacity=.6,this.footSh={};for(let d of["l","r"]){let A=new Ue(new Vt(1,1),new Ft({map:e.footTex,transparent:!0,depthWrite:!1}));A.rotation.x=-Math.PI/2,A.position.y=.012,A.scale.set(.36,.2,1),A.renderOrder=1,this.group.add(A),this.footSh[d]=A}}this.hdg=null,this.worldQ={},this.ph0=Math.random()*6.28,this.lift=0,this.look=0;let u=this.J,f=(d,A)=>Ht(u[A].head).sub(Ht(u[d].head)).length();if(this.legK=(f("thigh_l","calf_l")+f("calf_l","foot_l"))*this.sc/.94,this.applyPose(this.E.pose(0,0,1,0),0,1,0),this.model.updateMatrixWorld(!0),this.footOff=-this.lowest()+(this.role==="press"?0:.008),this.model.position.y=this.footOff,this.footSh){this.model.updateMatrixWorld(!0);let d=new L;this.bones.foot_l.getWorldPosition(d),this.group.worldToLocal(d),this.footRest=d.y}}lowest(){let e=this.J,t=this.sc,n=new L,i=9;for(let r of["ball_l","ball_r","foot_l","foot_r"]){let o=this.bones[r];o&&(o.getWorldPosition(n),this.group.worldToLocal(n),i=Math.min(i,n.y-(r.startsWith("ball")?e.ball_l.head[1]:e.foot_l.head[1])*t))}return i}paint(){let e=this.p,t=this.kit,n=t===this.E.KIT.gk||t===this.E.KIT.gk2,i=!!e.ls,r=t.trim||"#ffffff",o=this.J,a=e.hs||0,c=ui(t.shirt,t.trim&&t.trim!==t.shirt?t.trim:"#ffffff",.4),l=new L,h=e.skin||"#e0ac85",u=e.hair||"#1b1410",f={hoops:1,stripes:2,pin:3,sash:4},d=P=>({value:new me(P)}),A=(P,k)=>{let B=new me(P),V=new me(k);return Math.abs(B.r-V.r)+Math.abs(B.g-V.g)+Math.abs(B.b-V.b)>.45},g=t.plain?t.shorts:A(r,t.shorts)?r:A(t.shirt,t.shorts)?t.shirt:"#ffffff",m=t.plain?t.socks:A(r,t.socks)?r:A(t.shirt,t.socks)?t.shirt:t.shorts;this.bootLk=Ny(e,this.role);let p=this.role==="press"?0:(e.num||0)*31+(e.skin||"#000000").charCodeAt(1)*7+(e.hair||"#000000").charCodeAt(2)*3>>>0,x=this.role==="press"?[.05,.24,.06,.12]:[[.04,.05,.065][p%3],[.21,.24,.27][(p>>2)%3],[.03,.06,.1][(p>>4)%3],[.1,.12,.145][(p>>6)%3]],w=this.role==="press"?0:[-.004,0,.004,.008][(p>>8)%4];this.U={uShirt:d(t.shirt),uShirt2:d(t.shirt2||t.shirt),uShorts:d(t.shorts),uSocks:d(t.socks),uShortsTrim:d(g),uSockTrim:d(m),uBoot:d(this.bootLk.boot),uSole:d(this.bootLk.sole),uBootAcc:d(this.bootLk.acc),uFootY:{value:0},uHeelZ:{value:-.05},uToeZ:{value:.2},uFootX:{value:.09},uCut:{value:new dt(...x)},uArmW:{value:w},uCapt:{value:0},uSkin:d(h),uHair:d(u),uTrim:d(r),uBand:d(c),uGlove:d("#f2f2f2"),uLip:d(ui(h,"#7a2a2a",.4)),uScalp:d(a===1?ui(u,h,.5):ui(u,"#000000",.12)),uScalpW:{value:this.pro?.4:1},uBrow:d(ui(u,h,.22)),uBrowW:{value:this.pro?.3:e.fem?.88:.95},uBrowT:{value:e.fem?.3:.12},uHairH:{value:this.pro?0:a===1?.0015:.004},uMask2:{value:this.mask2},uBeard:d(ui(u,h,.45)),uBeardW:{value:!e.fem&&((e.num||0)*7+(e.skin||"").charCodeAt(3))%4===0?.35:0},uPat:{value:f[t.pat]||0},uLs:{value:i?1:0},uGk:{value:n?1:0},uLong:{value:t.long?1:0},uHip:{value:o.thigh_l.head[1]},uKnee:{value:o.calf_l.head[1]},uAnkle:{value:o.foot_l.head[1]},uNeck:{value:o.neck_01.head[1]},uHipX:{value:o.thigh_l.head[0]},uSh:{value:Ht(o.upperarm_l.head)},uArm:{value:o.upperarm_l.dir.clone()},uMask:{value:this.mask},uSkinD:{value:this.pro?this.pro.skin[rc.indexOf(h)>=3?1:0]:null},uFab:{value:this.pro?this.pro.fabric:null},uCalfX:{value:Math.abs(o.calf_l.head[0])},uCalfZ:{value:o.calf_l.head[2]},uNeckZ:{value:o.neck_01.head[2]},uSkinBump:{value:.0025},uLipW:{value:this.pro?.5:1},uHC:Ps.uHC,uRim:Ps.uRim,uRimCol:Ps.uRimCol};let v=o.neck_01.head[1],C=o.thigh_l.head[1],b=this.depth={chest:-9,chestLo:-9,back:9,thigh:-9},T=[],D={y:9,z0:9,z1:-9,x:0,n:0};this.parts=[],this.model.traverse(P=>{if(!P.isSkinnedMesh)return;if(P.castShadow=P.receiveShadow=!0,P.name==="Eyes"){P.castShadow=!1;let Q=P.material=P.material.clone();Q.roughness=this.pro?.12:.25,Q.metalness=0,this.env&&(Q.envMap=this.env,Q.envMapIntensity=.8);let ee={value:new me(this.irisColor())};Q.onBeforeCompile=de=>{de.uniforms.uIris=ee,de.fragmentShader=de.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uIris;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float ir = smoothstep(.06, .25, (diffuseColor.r - diffuseColor.b) / max(diffuseColor.r, .02)); float lum = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, uIris * (lum / .22), ir); }`)},Q.customProgramCacheKey=()=>"iris3d";return}P.userData.caster=!0,P.geometry=P.geometry.clone(),P.skeleton.update();let k=!!this.pro,B=k?new mn({roughness:.62,metalness:0,vertexColors:!0,sheen:.08,sheenRoughness:.6,sheenColor:new me("#ffffff"),clearcoat:.7,clearcoatRoughness:.22,envMap:this.env,envMapIntensity:this.P.venue==="day"||this.P.venue==="park"?.35:.6}):new We({roughness:.62,metalness:0,vertexColors:!0}),V=this.U,j=`int kPart = kitPart(vRest, vGroup); vec3 kc = kitColor(kPart);
if (kPart == 0){ vec4 mk = texture2D(uMask, vKUv); vec3 m2 = texture2D(uMask2, vKUv).rgb; kc = mix(kc, uBeard, m2.r * uBeardW); kc = mix(kc, uLip, mk.g); kc = mix(kc, uBrow, smoothstep(uBrowT, uBrowT + .4, mk.b) * uBrowW); kc = mix(kc, uScalp, mk.r * uScalpW); kc *= (1.0 - .14 * mk.a) * (1.0 - .55 * m2.g) * vColor.rgb; }
diffuseColor.rgb *= kc;`;B.onBeforeCompile=Q=>{Object.assign(Q.uniforms,V),Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest; attribute float aGroup;`+ap+(k?cp:"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf) * .75; if (k > 0.0){ float cx = sign(aRest.x) * uFootX; objectNormal = normalize(mix(objectNormal, normalize(vec3((aRest.x - cx) * 7.0, 1.0, (zf - .74) * 3.0)), k)); } }`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = aRest; vGroup = aGroup; vKUv = uv;`+(k?" vRestN = normal;":"")+`
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf); float cx = sign(aRest.x) * uFootX; transformed.x -= (aRest.x - cx) * .3 * k; }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
int kp = kitPart(aRest, aGroup); float kth = kitThick(kp) + kitFlare(kp, aRest, aGroup);
if (int(aGroup + .5) == 2 || int(aGroup + .5) == 3) kth += uArmW;
if (kp == 1) kth *= clamp((uNeck - .03 - aRest.y) / .06, 0.0, 1.0);
if (kp == 0 && int(aGroup + .5) == 8) kth += uHairH * texture2D(uMask, uv).r;
transformed += objectNormal * kth;`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>","#include <common>"+ap+Py+(k?cp+Dy:"")).replace("#include <color_fragment>",k?j.replace("vec3 kc = kitColor(kPart);","vec3 kc = kitColor(kPart); "+By).replace("kc = mix(kc, uLip, mk.g);","kc = mix(kc, uLip, mk.g * uLipW);"):j).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(k?"if (kPart == 0) roughnessFactor = .46; else if (kPart == 4) roughnessFactor = .34; else roughnessFactor = .74;":"if (kPart == 0) roughnessFactor = .5; else if (kPart == 4) roughnessFactor = .3;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Iy),k&&(Q.fragmentShader=Q.fragmentShader.replace("#include <normal_fragment_maps>",Uy).replace("#include <lights_physical_pars_fragment>","#include <lights_physical_pars_fragment>"+Ly).replace("#include <lights_physical_fragment>",Fy()))},B.customProgramCacheKey=()=>k?"kit3dpro":"kit3d",P.material=B;let X=P.geometry,G=X.attributes.skinIndex,H=X.attributes.skinWeight,se=X.attributes.position.count,ae=new Float32Array(se*3),he=new Float32Array(se),te=new Uint8Array(se),fe=P.skeleton.bones;for(let Q=0;Q<se;Q++){let ee=0,de=-1;for(let Re=0;Re<4;Re++){let ze=H.getComponent(Q,Re);ze>de&&(de=ze,ee=G.getComponent(Q,Re))}P.getVertexPosition(Q,l);let $=fe[ee].name,Ae=Ry($);ae[Q*3]=l.x,ae[Q*3+1]=l.y,ae[Q*3+2]=l.z,he[Q]=Ae,te[Q]=Sy.test($)?1:0,(Ae===1||Ae===4)&&(Math.abs(l.x-.062)<.03&&l.y>v-.115&&l.y<v-.065&&(b.chest=Math.max(b.chest,l.z)),Math.abs(l.x)<.09&&l.y>v-.31&&l.y<v-.24&&(b.chestLo=Math.max(b.chestLo,l.z)),Math.abs(l.x)<.1&&l.y>v-.27&&l.y<v-.08&&(b.back=Math.min(b.back,l.z))),Ae===5&&l.x<-.05&&l.x>-.13&&l.y>C-.09&&l.y<C+.01&&(b.thigh=Math.max(b.thigh,l.z)),Ae===7&&(D.y=Math.min(D.y,l.y),D.z0=Math.min(D.z0,l.z),D.z1=Math.max(D.z1,l.z),D.x+=Math.abs(l.x),D.n++),$==="Head"&&T.push([l.x,l.y,l.z])}X.setAttribute("aRest",new Et(ae,3)),X.setAttribute("aGroup",new Et(he,1)),this.parts.push({mesh:P,arm:te})}),this.fb=D,D.n&&(this.U.uFootY.value=D.y,this.U.uHeelZ.value=D.z0,this.U.uToeZ.value=D.z1,this.U.uFootX.value=D.x/D.n);let _=Math.max(...T.map(P=>P[1])),y=(P,k=.03)=>{let B={front:-9,back:9,half:0};for(let[V,j,X]of T)Math.abs(j-(_-P))>.012||(B.back=Math.min(B.back,X),B.half=Math.max(B.half,Math.abs(V)),Math.abs(V)<k&&(B.front=Math.max(B.front,X)));return B};this.head={top:_,skull:y(.04),skull2:y(.07),mid:y(_-o.eye[1],.1)}}pin(e,t,n,i){let r=this.bones[e];if(!r)return;let o=new Ge().copy(r.matrixWorld).invert(),a=new Je;return r.getWorldQuaternion(a),t.position.copy(n).applyMatrix4(o),t.quaternion.copy(a).invert(),i&&t.quaternion.multiply(i),r.add(t),t}irisColor(){let e=this.p,t=rc.indexOf(e.skin),n=((e.num||0)*13+(e.hair||"").charCodeAt(2))%5;return t>=3||t<0?["#3a2314","#4a2a16","#2d1a0e","#4a2a16","#5a3a1a"][n]:["#5a3a1a","#6b4b20","#5d7a8a","#4e7a5a","#3a2314"][n]}face(){let e=this.p,t=this.kit,n=e.skin||"#e0ac85",i=e.hair||"#1b1410",r=e.hs||0,o=t.trim||"#ffffff",a=(G,H,se)=>new L(G,H,se),c=this.J,l=this.head,h=l.top,u=c.eye[1],f=(l.mid.front+l.mid.back)/2,d=Math.max(l.skull.half,l.skull2.half)+.003,A=h-u+.002,g=(l.mid.front-l.mid.back)/2+.002,m=new We({color:i,map:this.hairTex,bumpMap:this.hairTex,bumpScale:.0025,roughness:.8,vertexColors:!0}),p=Math.acos(Math.min(.95,.062/A))/Qn,x=74,w=112,v=(G,H=p,se=w,ae=x)=>{let he=new Ue(zy(d,A,g,G,H*Qn,ae*Qn,se*Qn,e.num||1),m);return he.castShadow=!0,he.userData.caster=!0,this.pin("Head",he,a(0,u,f))},C=(G,H)=>.009*(1-mt((H-.35)/.65))+.0015*Math.max(0,Math.cos(G))*(1-mt(H/.3))+.0015,b=(G,H)=>.007*(1-mt((H-.7)/.3))+.0015;this.pro?this.proFace(a(0,u,f),g):r===2?(this.hairBig=v((G,H)=>.034*(1-mt((H-.75)/.25))+.003,60,118,80),this.hairR=g+.034):r===0?v(C):r===3?v(e.fem?b:C,p,100,70):(r===4||r===5)&&v(b,p,128,76);let T=G=>{let H=G.attributes.position.count;return G.setAttribute("color",new it(new Float32Array(H*3).fill(1),3)),G},D=(G,H,se=1)=>{let ae=T(new hi(G,14,10));ae.scale(1,se,1);let he=new Ue(ae,m);return he.castShadow=!0,he.userData.caster=!0,this.pin("Head",he,H)};if(r===3&&D(.028,a(0,h+.012,f-.035),.8),r===5&&D(.036,a(0,h-.045,l.mid.back-.015),.85),r===4){let G=new Ue(T(new Qa(.021,.17,4,10)),m);G.geometry.translate(0,-.1,0),this.tail=this.pin("Head",G,a(0,h-.075,l.mid.back+.002),new Je().setFromAxisAngle(Rr,.4)),this.tailBase=new Je,this.bones.Head.getWorldQuaternion(this.tailBase),this.tailBase.invert()}let _=this.depth,y=String(e.num||0),P='Oswald, Impact, "Arial Narrow", sans-serif',k=c.neck_01.head[1],B=c.thigh_l.head[1],V=(G,H,se,ae)=>{G.font="700 "+se+"px "+P;let he=G.measureText(H).width;he>ae&&(G.font="700 "+Math.floor(se*ae/he)+"px "+P)},j=G=>Nt(128,160,(H,se,ae)=>{H.fillStyle=o,V(H,G,136,112),H.textAlign="center",H.textBaseline="middle",H.fillText(G,se/2,ae/2+6)}),X=(G,H,se,ae,he,te)=>{let fe=new Ue(new Vt(G,H),new We({map:se,transparent:!0,roughness:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return fe.renderOrder=1,this.pin(ae,fe,he,te)};if(e.num&&!t.plain&&_.back<9&&X(.2,.25,j(y),"spine_03",a(0,k-.195,_.back-.016),new Je().setFromAxisAngle(new L(0,1,0),Math.PI)),this.fb&&this.fb.n&&this.role!=="press"){let G=this.fb,H=new We({color:this.bootLk.acc,roughness:.4}),se=c.ball_l.head[2],ae=[[.03,.016,.012],[.13,.024,.012],[.165,.03,.012],[.2,.022,.011]];this.studs=[];for(let[he,te]of[["l",1],["r",-1]]){let fe=te*G.x/G.n,Q={foot:[],ball:[]};for(let[ee,de,$]of ae)for(let Ae of[-1,1]){let Re=new Ss(.0065,$,6);Re.rotateX(Math.PI);let ze=G.z0+ee;Re.translate(fe+Ae*de,G.y-$/2+.003,ze),(ze>se-.01?Q.ball:Q.foot).push(Re)}for(let[ee,de]of[["foot_"+he,Q.foot],["ball_"+he,Q.ball]]){if(!de.length)continue;let $=new Ue(Cs(de),H);$.castShadow=!1,$.userData.caster=!1;let Ae=this.pin(ee,$,a(0,0,0));Ae&&this.studs.push(Ae)}}}if(_.chest>-9&&!t.plain){let G=new Ue(new $i(.026,18),new We({color:o,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}));this.pin("spine_03",G,a(.062,k-.09,_.chest+.014));let H=new Ue(new $i(.015,14),new We({color:t.shirt2||t.shirt,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}));this.pin("spine_03",H,a(.062,k-.09,_.chest+.016))}_.chestLo>-9&&t.pat!=="hoops"&&t.sponsor!==""&&X(.19,.05,Nt(304,80,(G,H,se)=>{G.fillStyle=t.plain?"#15161a":o;let ae=t.sponsor||(e.fem?"FLASHLAG":"GARAGE GYM");V(G,ae,54,280),G.textAlign="center",G.textBaseline="middle",G.fillText(ae,H/2,se/2+2)}),"spine_02",a(0,k-.275,_.chestLo+.016)),e.num&&!t.plain&&_.thigh>-9&&X(.055,.07,j(y),"pelvis",a(-.09,B-.04,_.thigh+.012))}proFace(e,t){let n=this.p,i=this.pro,r=n.hs||0,o=n.hair||"#1b1410",a=n.skin||"#e0ac85",c=this.parts[0].mesh,l=c.parent,h=this.eth,u=(v,C,b)=>{let T=new br(v.geo,C);return T.frustumCulled=!1,T.castShadow=b,T.receiveShadow=!0,T.userData.caster=b,l.add(T),T.bind(c.skeleton,c.bindMatrix),T.updateMorphTargets(),T.morphTargetInfluences&&T.morphTargetInfluences.length>=2&&(T.morphTargetInfluences[0]=h.african,T.morphTargetInfluences[1]=h.asian),T},f=r===2?"afro01":r===1?"short02":r===0?"short01":"short04",d=i.hair[f];this.hairMesh=u(d,new We({map:d.tex,color:new me(o).multiplyScalar(3.2),alphaTest:.4,side:Ct,roughness:.68,bumpMap:d.tex,bumpScale:.0015,envMap:this.env,envMapIntensity:.4}),!0),r===2&&(this.hairBig=this.pin("Head",new It,e),this.hairR=t+.034),u(i.brow,new We({map:i.brow.tex,color:ui(o,a,.2),alphaTest:.25,side:Ct,roughness:.75,transparent:!0,depthWrite:!1}),!1).renderOrder=2,u(i.lash,new We({map:i.lash.tex,color:"#1a1512",alphaTest:.25,side:Ct,roughness:.7,transparent:!0,depthWrite:!1}),!1).renderOrder=2;let A=this.fb;if(!A||!A.n||this.role==="press")return;let g=c.geometry,m=g.attributes.aRest,p=g.attributes.aGroup,x=this.J.ball_l.head[2],w=new We({color:this.bootLk.sole,roughness:.5,envMap:this.env,envMapIntensity:.3});for(let[v,C]of[["l",1],["r",-1]]){let b={foot:[],ball:[]};for(let T=0;T<m.count;T++){if(p.getX(T)!==7)continue;let D=m.getX(T),_=m.getY(T),y=m.getZ(T);Math.sign(D)!==C||_>A.y+.028||(y>x-.012?b.ball:b.foot).push([D,y])}for(let[T,D]of[["foot_"+v,b.foot],["ball_"+v,b.ball]]){if(D.length<3)continue;let _=new Ue(Hy(ky(D),A.y+.006,A.y-.005,.003),w);_.castShadow=!0,_.userData.caster=!0,this.pin(T,_,new L(0,0,0))}}}hands(){let e=this.J,t=this.role==="gk",n=(r,o)=>new Je().setFromAxisAngle(r,o);this.fing=[];let i={index:[[.22,.32,.22],[.95,1.25,.7]],middle:[[.3,.42,.28],[1.05,1.3,.7]],ring:[[.38,.5,.32],[1.1,1.3,.7]],pinky:[[.46,.58,.36],[1.15,1.3,.7]]};for(let r of["l","r"]){let o=e["index_01_"+r],a=e["middle_01_"+r],c=e["pinky_01_"+r],l=e["thumb_01_"+r];if(!o||!a||!c||!l)continue;let h=o.dir.clone(),u=Ht(o.head).sub(Ht(c.head)).normalize(),f=h.clone().cross(u).normalize();f.dot(Ht(l.head).sub(Ht(o.head)))<0&&f.negate();for(let m of["index","middle","ring","pinky"]){let p=e[`${m}_01_${r}`]&&e[`${m}_01_${r}`].dir;if(!p)continue;let x=-Math.atan2(a.dir.clone().cross(p).dot(f),a.dir.dot(p))*(t?.45:.8),w=p.clone().applyQuaternion(n(f,x));["01","02","03"].forEach((v,C)=>{let b=this.bones[`${m}_${v}_${r}`];if(!b)return;let T=C?e[b.name].dir:w,D=T.clone().cross(f).normalize(),_=i[m][0][C]*(t?.7:1),y=t?_*1.2:i[m][1][C],P=C?null:n(f,x),k=n(D,_),B=n(D,y);P&&(k.multiply(P),B.multiply(P)),this.fing.push({b,R:k,G:B}),b.quaternion.copy(k)})}let d=this.bones["thumb_01_"+r],A=this.bones["thumb_02_"+r],g=this.bones["thumb_03_"+r];if(d){let m=x=>{let w=e[x+"_02_"+r];return w?new Je().setFromUnitVectors(l.dir,Ht(w.head).sub(Ht(l.head)).normalize()):new Je},p=new Je;this.fing.push({b:d,R:p.clone().slerp(m("index"),.5),G:p.clone().slerp(m("middle"),t?.4:.62)})}for(let[m,p,x]of[[A,.2,.45],[g,.22,.55]]){if(!m)continue;let w=e[m.name].dir.clone().cross(f).normalize();this.fing.push({b:m,R:n(w,p),G:n(w,t?p*1.2:x)})}}for(let r of this.fing)r.b.quaternion.copy(r.R);this.gripK=0,this.model.updateMatrixWorld(!0)}fingers(e,t){let n=t>0?1-Math.exp(-t/.12):1;this.gripK+=(e-this.gripK)*n;let i=this.gripK;if(this.fing)for(let r of this.fing)r.b.quaternion.slerpQuaternions(r.R,r.G,i)}heading(e){let t=this.E,n=this.P,i=this.p,r=0,o=0;for(let g=0;g<6;g++){let m=t.vel(i,e-g*.05);r+=m.vx,o+=m.vy}r/=6,o/=6;let a=Math.hypot(r,o),c=mt((a-.3)/.9),l=0,h=i.face===-1?1:-1;if(i.keepHdg&&this.hdg&&(l=this.hdg.x,h=this.hdg.y),n.pk&&e<n.pk.tk+.1&&this.role!=="kicker"&&this.role!=="gk"){let g=t.at(i,e);l=-g.x,h=11-g.y;let m=Math.hypot(l,h)||1;l/=m,h/=m}let u=c*(a?r/a:0)+(1-c)*l,f=c*(a?o/a:0)+(1-c)*h,d=this.kickInfo(e);d&&d.u>0&&(u=u*(1-d.u)+d.dx*d.u,f=f*(1-d.u)+d.dy*d.u);let A=Math.hypot(u,f)||1;return{x:u/A,y:f/A,sp:a,vx:r,vy:o}}kickInfo(e){let t=this.E,n=this.P,i=this.p,r=n.shot,o=null;if(r&&r.r===i&&e>r.ts-.5&&e<r.ts+.75?o=r.ts:i.kickAt!=null&&e>i.kickAt-.5&&e<i.kickAt+.75&&(o=i.kickAt),o==null)return null;let a=t.ballAt(n,o+.02),c=t.ballAt(n,o+.22),l=c.x-a.x,h=c.y-a.y,u=Math.hypot(l,h)||1;l/=u,h/=u;let f=e<o-.2?mt((e-o+.5)/.3):e<o+.35?1:1-mt((e-o-.35)/.4);return(!this._ki||this._ki.a!==o)&&(this._ki={a:o,style:r&&r.r===i&&o===r.ts?"inst":t.kickStyle(n,o),v:t.pspd(i,o-.15)}),{a:o,u:f,dx:l,dy:h,k:(e-o+.3)/.75,style:this._ki.style,v:this._ki.v}}kickSetup(e){if(this._ks&&this._ks.a===e.a)return this._ks;let t=this.E,n=this.P,i=this.p,r=e.a,o=t.at(i,r),a=t.ballAt(n,r-.001),c=a.x-o.x,l=a.y-o.y,h=c*e.dx+l*e.dy,u=c*e.dy-l*e.dx,f=u>=0?0:1,d=Math.sign(this.J.thigh_r.head[0])||-1,A=this.J[f?"thigh_l":"thigh_r"].head[0]*this.sc,g=t.pose(e.v,t.phase(i,r),1,0);t.kickPose(g,.4,e.v,1,f,e.style);let m=g.legs[f],p=m.ft.x+(m.toe.x-m.ft.x)*(e.style==="side"?.35:.8),x=A-(e.style==="side"?Math.sign(A)*.05:0),w=u*d-x,v=h-.11-p,C=Math.max(-.2,Math.min(.2,w/.9));return this._ks={a:r,foot:f,lat:C,sx:Math.max(-.45,Math.min(.45,w-C*.9)),sz:Math.max(-.45,Math.min(.45,v))}}update(e,t,n){let i=this.E,r=this.P,o=this.p,a=i.at(o,e),c=this.heading(e);if(!this.hdg)this.hdg={x:c.x,y:c.y};else{let te=1-Math.exp(-t/.09);this.hdg.x+=(c.x-this.hdg.x)*te,this.hdg.y+=(c.y-this.hdg.y)*te;let fe=Math.hypot(this.hdg.x,this.hdg.y)||1;this.hdg.x/=fe,this.hdg.y/=fe}if(this.group.position.copy(Le(a.x,a.y,0)),this.group.rotation.y=Math.atan2(-this.hdg.y,-this.hdg.x),this.studs&&n&&n.cam){let te=n.cam.position.distanceTo(this.group.position)<30;if(te!==this.studsOn){this.studsOn=te;for(let fe of this.studs)fe.visible=te}}let l=i.pspd(o,e),h=i.phase(o,e),u=(i.pspd(o,e)-i.pspd(o,e-.12))/.12,f=i.pose(l,h,1,u),d=this.kickInfo(e),A=d?this.kickSetup(d):null;d&&d.k>0&&d.k<1&&(i.kickPose(f,d.k,d.v,1,A.foot,d.style),f.legs[A.foot].lat=A.lat);let g=i.actPose?f.arms.map(te=>[te.el.x,te.el.y,te.hd.x,te.hd.y]):null,m=f.armOut||0,p=i.actPose?f.legs.map(te=>[te.kn.x,te.kn.y,te.ft.x,te.ft.y]):null,x=[f.hip.x,f.hip.y,f.lean];i.actPose&&i.actPose(f,o,e);{let te=Math.abs((f.armOut||0)-m)*20;g&&f.arms.forEach((fe,Q)=>{let ee=g[Q];ee&&(te=Math.max(te,Math.hypot(fe.el.x-ee[0],fe.el.y-ee[1])*20,Math.hypot(fe.hd.x-ee[2],fe.hd.y-ee[3])*20))}),this.armAct=Math.min(1,te),p&&f.legs.forEach((fe,Q)=>{let ee=p[Q];ee&&(te=Math.max(te,Math.hypot(fe.kn.x-ee[0],fe.kn.y-ee[1])*20,Math.hypot(fe.ft.x-ee[2],fe.ft.y-ee[3])*20))}),te=Math.max(te,Math.hypot(f.hip.x-x[0],f.hip.y-x[1])*20,Math.abs(f.lean-x[2])*8),this.act=Math.min(1,te)}let w=Math.hypot(c.vx,c.vy),v=w>.3?(c.vx*this.hdg.x+c.vy*this.hdg.y)/w:1,C=w>.3&&Math.sign(this.hdg.x*c.vy-this.hdg.y*c.vx)||1,b=w>.3?Math.acos(Math.max(-1,Math.min(1,v))):0,T=f.kick?f.kick.bl:0,D=mt((b-115*Qn)/(45*Qn))*(1-T),_=mt((b-35*Qn)/(45*Qn))*(1-D)*(1-T),y=mt((l-.25)/.7);y<1&&(f.lean+=(1-y)*.012*Math.sin(e*1.3+this.ph0));{let te=Math.atan2(this.hdg.y,this.hdg.x),fe=this.pAng==null?0:te-this.pAng;fe=Math.atan2(Math.sin(fe),Math.cos(fe)),this.pAng=te;let Q=t>0?fe/t:0;this.omega=(this.omega||0)+(Q-(this.omega||0))*(1-Math.exp(-t/.15))}let P=Math.max(-.2,Math.min(.2,-.03*this.omega*l))*y,k=0;if(this.role==="gk"&&!(d&&d.k>0&&d.k<1)){let te=i.ballAt(r,e),fe=mt((38-Math.hypot(te.x,te.y))/12)*(1-mt((l-.8)/1.2));fe>0&&Qy(f,fe),k=fe}let B=(1-T)*(1-_)*(1-D)*(1-(this.act||0))*(1-k)*mt((l-.7)/.6),V=null;B>0&&o.act&&i.moPose&&(B*=Math.max(mt((-e-.15)/.3),mt((e-1.2)/.6))),B>.002?V=this.runSample(l,h):B=0,this.runArm=V&&!i.moPose?{S:V,w:B}:null;let j=d&&d.k>0&&d.k<1,X=j?0:Math.cos(h)*(3+4*Math.min(1,l/7))*Qn*(1-_)*mt((l-.3)/1.2);this.applyPose(f,_,C,(1-y)*.02*Math.sin(e*.9+this.ph0)+P,X,y,D),V&&i.moPose&&this.moApply(V,B);let G=0;if(i.moPose){let te=i.moPose(o,e);te&&te.w>0&&(this.moApply(te.S,te.w),G=te.w)}!G&&this.moOn&&(this.moOn=!1,this.shadow.position.set(0,.015,0)),this.fingers(this.role==="gk"?0:mt((l-1.6)/3.5)*(1-G),t),this.lookAR=0;{let te=i.reactOf(r,o,e);if(te){let fe=te.k,Q=te.w;te.pose==="up1"?(this.armUp("r",fe,Q),this.lookAR=fe):te.pose==="up2"?(this.armUp("r",fe,Q),this.armUp("l",fe,-Q)):te.pose==="head"?this.armsHead(fe):te.pose==="out"&&(this.armsOut(fe),this.lookAR=fe*.8)}}if(o.letRun!=null){let te=mt((e-o.letRun)/.3)*(1-mt((e-o.letRun-1.1)/.4));te>0&&(this.armUp("r",te*.7),this.armUp("l",te*.7))}{let te=i.ballAt(r,e),fe=te.x-a.x,Q=te.y-a.y,ee=Math.hypot(fe,Q)||1,de=(fe*this.hdg.x+Q*this.hdg.y)/ee,$=(this.hdg.x*Q-this.hdg.y*fe)/ee,Ae=ee<.6?0:Math.max(-1.05,Math.min(1.05,Math.atan2($,de)))*(1-.6*mt((l-4)/3))*(j?1-mt(d.k/.2):1);if(this.lookAR>0){let nt=i.SIDE.x-a.x,xt=Math.abs(nt)||1,z=Math.max(-1.05,Math.min(1.05,Math.atan2(-this.hdg.y*nt/xt,nt*this.hdg.x/xt)));Ae=Ae*(1-this.lookAR)+z*this.lookAR}Ae*=1-G,this.look+=(Ae-this.look)*(1-Math.exp(-t/.25));let Re=new Je().setFromAxisAngle(Iu,this.look*.65),ze=new Je().setFromAxisAngle(Iu,this.look*.35),At=f.kick?.42*f.kick.look:0;this.bones.Head.quaternion.multiply(Re).multiply(new Je().setFromAxisAngle(Rr,At*.7)),this.bones.neck_01.quaternion.multiply(ze).multiply(new Je().setFromAxisAngle(Rr,At*.3))}if(this.hdrUp=0,this.o.hdr&&this.role==="passer"&&e>-.45&&e<.5&&this.header((e+.45)/.95),this.tail){let te=Math.sin(h*2)*.22*Math.min(1,l/3);this.tail.quaternion.copy(this.tailBase).multiply(new Je().setFromAxisAngle(Rr,.4+te))}{let te=A&&!this.role.startsWith("def")&&this.role!=="gk"?mt((e-d.a+.5)/.35)*(1-mt((e-d.a-.255)/.35)):0;this.model.position.x=A?A.sx*te:0,this.model.position.z=A?A.sz*te:0}this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0);let H=this.lowest()-this.lift,se=H<-.01?-H-.01:0;if(this.lift+=(se-this.lift)*(1-Math.exp(-t/(se>this.lift?.04:.18))),Math.abs(this.lift)>1e-4&&(this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0)),this.shadow.scale.set(1.1+.25*y,.9,1),this.footSh){let te=new L,fe=new L;for(let Q of["l","r"]){let ee=this.footSh[Q];this.bones["foot_"+Q].getWorldPosition(te),this.group.worldToLocal(te),this.bones["ball_"+Q].getWorldPosition(fe),this.group.worldToLocal(fe);let de=fe.x-te.x,$=fe.z-te.z;ee.position.set((te.x+fe.x)/2+de*.35,.012,(te.z+fe.z)/2+$*.35),ee.rotation.set(-Math.PI/2,0,Math.atan2(-$,de)),ee.material.opacity=Math.max(0,1-(Math.min(te.y,fe.y)-this.footRest)/.14)}}let ae=this.role==="gk"&&o._dive&&e>=o._dive.t0?o._dive:null;ae?this.dive(e-ae.t0,Math.sign(-this.hdg.y*ae.side)||1):this.diving&&(this.diving=!1,this.model.quaternion.identity(),this.shadow.position.x=0,this.model.updateMatrixWorld(!0));let he=(f.body&&Math.abs(f.body.roll)>.001?f.body.roll:0)*(1-G);Math.abs(he)>.001?this.roll(he):this.rolled&&(this.rolled=!1,this.model.quaternion.identity(),this.model.updateMatrixWorld(!0))}runSample(e,t){let n=this.runBuf||(this.runBuf={}),i=this.runA||(this.runA={}),r=this.runB||(this.runB={}),o=this.J,a=this.sc;this.Lt==null&&(this.Lt=Ht(o.calf_l.head).distanceTo(Ht(o.thigh_l.head))*a,this.Lc=Ht(o.foot_l.head).distanceTo(Ht(o.calf_l.head))*a,this.ankRest=o.foot_l.head[1]*a,this.ballRest=o.ball_l.head[1]*a,this.runDy={});let c=_=>{if(this.runDy[_])return this.runDy[_];let y=Gn.cyc(_),P={},k={L:-9,R:-9};for(let B=0;B<y.n;B++){Gn.cycle(_,B/y.n,P);for(let V of["L","R"])k[V]=Math.max(k[V],this.ankRest-P["ankle"+V][1],this.ballRest-P["toe"+V][1])}for(let B of["L","R"])k[B]+=.008;return this.runDy[_]={b:Math.max(k.L,k.R),L:k.L,R:k.R}},l=0;for(;l<sc.length-2&&e>sc[l+1][1];)l++;let[h,u]=sc[l],[f,d]=sc[l+1],A=Math.max(0,Math.min(1,(e-u)/(d-u))),g=t/(2*Math.PI);Gn.cycle(h,g,i),Gn.cycle(f,g,r);let m=Gn.cyc(h),p=Gn.cyc(f);for(let _ of Gn.joints){let y=i[_],P=r[_],k=n[_]||(n[_]=[0,0,0]);for(let B=0;B<3;B++)k[B]=y[B]+(P[B]-y[B])*A}let x=(1.6+.36*e)/(m.stride+(p.stride-m.stride)*A),w=c(h),v=c(f),C=_=>w[_]+(v[_]-w[_])*A,b=n.pelvis[0];for(let _ of Gn.joints){let y=/^(ankle|toe)/.test(_)?_.slice(-1):"b";n[_][1]+=C(y)}let T=0,D=this.Lt+this.Lc-.006;for(let _ of["L","R"]){let y=n["ankle"+_],P=n["toe"+_],k=n["hip"+_],B=b+(y[0]-b)*x,V=B-y[0];if(y[0]=B,P[0]+=V,y[1]<this.ankRest+.04||P[1]<this.ballRest+.03){let j=Math.hypot(y[0]-k[0],y[2]-k[2]);T=Math.max(T,k[1]-y[1]-Math.sqrt(Math.max(0,D*D-j*j)))}}if(T=Math.max(0,Math.min(.08,T)),T>0)for(let _ of Gn.joints)/^(ankle|toe)/.test(_)||(n[_][1]-=T);for(let _ of["L","R"])this.knee(n["hip"+_],n["knee"+_],n["ankle"+_],n["toe"+_]);return n}knee(e,t,n,i){let r=this.Lt,o=this.Lc,a=n[0]-e[0],c=n[1]-e[1],l=n[2]-e[2],h=Math.hypot(a,c,l),u=r+o-.002;if(h>u){let b=u/h,T=n[0],D=n[1],_=n[2];n[0]=e[0]+a*b,n[1]=e[1]+c*b,n[2]=e[2]+l*b,i[0]+=n[0]-T,i[1]+=n[1]-D,i[2]+=n[2]-_,a*=b,c*=b,l*=b,h=u}let f=a/h,d=c/h,A=l/h,g=(r*r-o*o+h*h)/(2*h),m=Math.sqrt(Math.max(0,r*r-g*g)),p=t[0]-e[0],x=t[1]-e[1],w=t[2]-e[2],v=p*f+x*d+w*A;p-=v*f,x-=v*d,w-=v*A;let C=Math.hypot(p,x,w);C<1e-4&&(p=1-f*f,x=-f*d,w=-f*A,C=Math.hypot(p,x,w)||1),t[0]=e[0]+f*g+p/C*m,t[1]=e[1]+d*g+x/C*m,t[2]=e[2]+A*g+w/C*m}moApply(e,t){let n=this.bones,i=this.J,r=this.worldQ,o=this.sc,a=x=>new L(x[2],x[1],x[0]),c=(x,w)=>a(e[w]).sub(a(e[x])).normalize(),l=(x,w)=>x.clone().sub(w.clone().multiplyScalar(x.dot(w))),h=(x,w,v,C)=>{let b=new Je().setFromUnitVectors(x,w);if(!C)return b;let T=l(v.clone().applyQuaternion(b),w),D=l(C,w);return T.lengthSq()<1e-4||D.lengthSq()<1e-4?b:(T.normalize(),D.normalize(),new Je().setFromAxisAngle(w,Math.atan2(T.clone().cross(D).dot(w),T.dot(D))).multiply(b))},u=(x,w)=>{let v=n[x];if(!v)return;let C=v.parent&&v.parent.isBone?r[v.parent.name]:Ir,b=r[x]||C.clone().multiply(v.quaternion),T=b.clone().slerp(w,t);v.quaternion.copy(C.clone().invert().multiply(T)),r[x]=T},f=Ht(i.thigh_l.head).sub(Ht(i.thigh_r.head)).normalize(),d=a(e.hipL).sub(a(e.hipR)).normalize(),A=a(e.shL).sub(a(e.shR)).normalize();u("pelvis",h(Ht(i.spine_01.head).sub(Ht(i.pelvis.head)).normalize(),c("pelvis","spine1"),f,d)),u("spine_01",h(i.spine_01.dir,c("spine1","spine2"),f,d.clone().lerp(A,.35).normalize())),u("spine_02",h(i.spine_02.dir,c("spine2","chest"),f,d.clone().lerp(A,.7).normalize())),u("spine_03",h(i.spine_03.dir,c("spine2","chest"),f,A)),u("neck_01",h(i.neck_01.dir,c("chest","neck"),f,A)),u("Head",h(i.Head.dir,c("neck","headTop"),f,A));for(let[x,w,v,C,b]of[["l","shL","elbL","wrL","handL"],["r","shR","elbR","wrR","handR"]]){u("clavicle_"+x,h(i["clavicle_"+x].dir,c("chest",w)));let T=c(w,v),D=c(v,C),_=l(D,T);u("upperarm_"+x,h(i["upperarm_"+x].dir,T,Pr,_.length()>.35?_:null)),u("lowerarm_"+x,h(i["lowerarm_"+x].dir,D)),u("hand_"+x,h(i["hand_"+x].dir,c(C,b)))}for(let[x,w,v,C,b]of[["l","hipL","kneeL","ankleL","toeL"],["r","hipR","kneeR","ankleR","toeR"]]){let T=c(w,v),D=c(v,C),_=l(D,T),y=l(T,D);u("thigh_"+x,h(i["thigh_"+x].dir,T,Pr,_.length()>.3?_.negate():null)),u("calf_"+x,h(i["calf_"+x].dir,D,Pr,y.length()>.3?y:null)),u("foot_"+x,h(i["foot_"+x].dir,c(C,b)));let P=n["ball_"+x];P&&(r["ball_"+x]=r["foot_"+x].clone().multiply(P.quaternion))}let g=Ht(i.thigh_l.head).add(Ht(i.thigh_r.head)).multiplyScalar(.5),m=g.sub(Ht(i.pelvis.head)).applyQuaternion(r.pelvis),p=a(e.hipL).add(a(e.hipR)).multiplyScalar(.5/o);n.pelvis.position.lerp(p.sub(m),t),this.shadow.position.set(p.x*o*t,.015,p.z*o*t),this.moOn=!0}legTo(e,t,n,i){let r=this.bones,o=this.J,a=this.worldQ,c=r["thigh_"+e],l=r["calf_"+e],h=c.parent&&c.parent.isBone&&a[c.parent.name]||Ir,u=new Je().setFromUnitVectors(o["thigh_"+e].dir,new L(...n).normalize());c.quaternion.slerp(h.clone().invert().multiply(u),t),a["thigh_"+e]=h.clone().multiply(c.quaternion);let f=new Je().setFromUnitVectors(o["calf_"+e].dir,new L(...i).normalize());l.quaternion.slerp(a["thigh_"+e].clone().invert().multiply(f),t),a["calf_"+e]=a["thigh_"+e].clone().multiply(l.quaternion)}dive(e,t){let n=this.bones,i=this.model,r=mt(e/.5)*1.45,o=Math.sin(Math.PI*Math.min(1,e/.7))*.32,a=mt(e/.3);this.armTo("r",a,[t*.95,.9,.25],[t*.95,.95,.15]),this.armTo("l",a,[t*.95,.9,.25],[t*.95,.95,.15]),this.legTo(t>0?"l":"r",a,[t*.1,-1,.05],[t*.05,-1,.1]),this.legTo(t>0?"r":"l",a,[-t*.3,-.9,.2],[-t*.2,-.55,-.8]),i.quaternion.identity(),i.updateMatrixWorld(!0);let c=new L,l=new L;n.thigh_l.getWorldPosition(c),n.thigh_r.getWorldPosition(l),c.add(l).multiplyScalar(.5),this.group.worldToLocal(c);let h=c.y+o+(.22-c.y)*mt((e-.35)/.35),u=new Je().setFromAxisAngle(Pr,-r*t),f=c.clone().sub(i.position),d=f.clone().applyQuaternion(u);i.quaternion.copy(u),i.position.set(c.x+t*.15*mt(e/.5)-d.x,h-d.y,c.z-d.z),i.updateMatrixWorld(!0),this.shadow.scale.set(1.1+1.3*Math.sin(r),.9,1),this.shadow.position.x=t*.5*Math.sin(r),this.diving=!0}roll(e){let t=this.bones,n=this.model;n.quaternion.identity(),n.updateMatrixWorld(!0);let i=new L,r=new L;t.thigh_l.getWorldPosition(i),t.thigh_r.getWorldPosition(r),i.add(r).multiplyScalar(.5),this.group.worldToLocal(i);let o=new Je().setFromAxisAngle(Pr,e),a=i.clone().sub(n.position),c=a.clone().applyQuaternion(o);n.quaternion.copy(o),n.position.set(i.x-c.x,i.y-c.y,i.z-c.z),n.updateMatrixWorld(!0),this.rolled=!0,this.shadow.scale.set(1.1+.9*Math.abs(Math.sin(e)),.9,1)}applyPose(e,t,n,i,r=0,o=0,a=0){let c=this.bones,l=this.J,h=this.worldQ,u=this.sc,f=v=>new Je().setFromAxisAngle(Rr,v),d=v=>new Je().setFromAxisAngle(Pr,v),A=v=>{let C=c[v],b=C.parent&&C.parent.isBone?h[C.parent.name]:Ir;return h[v]=b.clone().multiply(C.quaternion)},g=v=>new Je().setFromAxisAngle(Iu,v),m=(v,C)=>{let b=c[v];if(!b)return;let T=b.parent&&b.parent.isBone?h[b.parent.name]:Ir;b.quaternion.copy(T.clone().invert().multiply(C)),A(v)},p=(v,C)=>new Je().setFromUnitVectors(v,C),x=(v,C)=>new L(v.x,-Math.cos(C),Math.sin(C)).normalize();A("root");{let v=l.thigh_l.head,C=l.pelvis.head,b=e.hip.y*(this.legK||1);c.pelvis.position.set(C[0],C[1]+(b/u-v[1]),C[2]+(e.hip.x/u-v[2])),m("pelvis",g(r).multiply(d(i)))}let w=e.lean;["spine_01","spine_02","spine_03"].forEach((v,C)=>m(v,g(r*[.4,-.2,-.8][C]).multiply(f(w))));for(let v of["neck_01","Head"])m(v,f(w*.45));for(let v of["clavicle_l","clavicle_r"])m(v,g(-r*.9).multiply(f(w)));[["r",0],["l",1]].forEach(([v,C])=>{let b=e.legs[C],T=e.hip,D=Math.atan2(b.kn.x-T.x,T.y-b.kn.y),_=2*D*a,y=D-_,P=Math.atan2(b.ft.x-b.kn.x,b.kn.y-b.ft.y)-_,k=Math.atan2(b.toe.x-b.ft.x,b.ft.y-b.toe.y)-_,B=y*t*n+(b.lat||0),V=1-t,j=l["thigh_"+v].dir,X=l["calf_"+v].dir,G=l["foot_"+v].dir,H=Math.atan2(G.z,-G.y);m("thigh_"+v,d(B).multiply(p(j,x(j,y*V)))),m("calf_"+v,d(B).multiply(p(X,x(X,P*V+y*t*.5)))),m("foot_"+v,d(B).multiply(p(G,x(G,H+(k-H)*V+Oy*t)))),A("ball_"+v)}),[["r",0,-1],["l",1,1]].forEach(([v,C,b])=>{let T=e.arms[C],D=e.sh,_={x:T.el.x-D.x,y:T.el.y-D.y},y={x:T.hd.x-T.el.x,y:T.hd.y-T.el.y},P=Math.max(-1,Math.min(1,(T.hd.x-D.x)/.3))*o,k=(e.armOut||0)+(T.out||0),B=1-(this.armAct||0),V=new L(b*(.16-.075*B+k-.04*P),_.y,_.x).normalize(),j=new L(b*(.06-.03*B+k*.8-.2*Math.max(0,P)+.06*Math.max(0,-P)),y.y,y.x).normalize(),X=this.runArm;if(X){let G=X.S,H=v==="r"?"R":"L",se=G["sh"+H],ae=G["elb"+H],he=G["wr"+H];V.lerp(new L(ae[2]-se[2],ae[1]-se[1],ae[0]-se[0]).normalize(),X.w).normalize(),j.lerp(new L(he[2]-ae[2],he[1]-ae[1],he[0]-ae[0]).normalize(),X.w).normalize()}m("upperarm_"+v,p(l["upperarm_"+v].dir,V)),m("lowerarm_"+v,p(l["lowerarm_"+v].dir,j)),A("hand_"+v)})}armTo(e,t,n,i){let r=this.bones,o=this.J,a=this.worldQ,c=a["clavicle_"+e]||Ir,l=new Je().setFromUnitVectors(o["upperarm_"+e].dir,new L(...n).normalize());r["upperarm_"+e].quaternion.slerp(c.clone().invert().multiply(l),t),a["upperarm_"+e]=c.clone().multiply(r["upperarm_"+e].quaternion);let h=a["upperarm_"+e],u=new Je().setFromUnitVectors(o["lowerarm_"+e].dir,new L(...i).normalize());r["lowerarm_"+e].quaternion.slerp(h.clone().invert().multiply(u),t)}armUp(e,t,n=0){let i=e==="r"?-1:1;this.armTo(e,t,[i*.3,1,.12],[i*(.22+.3*n),1,.06-.1*Math.abs(n)])}armsHead(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.6,.7,.3],[-n*.95,.2,-.15])}}armsOut(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.92,-.3,.22],[n*.7,-.05,.7])}}header(e){let t=this.bones,n=e<.3?-.12*Math.sin(Math.PI*e/.3):e<.85?.38*Math.sin(Math.PI*(e-.3)/.55):0;this.hdrUp=n;let i=e<.45?-.35*mt((e-.25)/.2):e<.6?-.35+.9*mt((e-.45)/.15):.55*(1-mt((e-.6)/.3)),r=new Je().setFromAxisAngle(Rr,i);t.Head.quaternion.multiply(r),t.neck_01.quaternion.multiply(r)}nearest(){let e=new L,t=null;for(let{mesh:a,arm:c}of this.parts){a.skeleton.update();let l=a.geometry.attributes.position.count;for(let h=0;h<l;h+=2){if(c[h])continue;a.getVertexPosition(h,e),e.applyMatrix4(a.matrixWorld);let u=-e.x;(!t||u<t.y)&&(t={y:u,z:e.y,i:h,mesh:a})}}let n=t.mesh.geometry.attributes.skinIndex,i=t.mesh.geometry.attributes.skinWeight,r=0,o=-1;for(let a=0;a<4;a++){let c=i.getComponent(t.i,a);c>o&&(o=c,r=n.getComponent(t.i,a))}if(t.part=t.mesh.skeleton.bones[r].name,this.hairBig){this.hairBig.getWorldPosition(e);let a=-e.x-this.hairR*this.sc;a<t.y&&(t={y:a,z:e.y,part:"hair"})}return t}},cc=class{constructor(e,t,n){this.E=n,this.scene=new Bt,e.add(this.scene),this.list=[],this.flashes=[],this.shadowTex=Nt(64,64,m=>{let p=m.createRadialGradient(32,32,2,32,32,30);p.addColorStop(0,"rgba(0,0,0,.3)"),p.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=p,m.fillRect(0,0,64,64)});let i={E:n,P:{},scene:this.scene,shadowTex:this.shadowTex,hdr:!1},r=(m,p)=>m+Math.random()*(p-m),o=m=>m[Math.floor(Math.random()*m.length)],a=new We({color:"#1d1f24",roughness:.7}),c=new We({color:"#e9e3d4",roughness:.6}),l=Nt(128,128,(m,p,x)=>{let w=m.createRadialGradient(64,64,2,64,64,64);w.addColorStop(0,"rgba(255,248,225,.9)"),w.addColorStop(.25,"rgba(255,240,210,.35)"),w.addColorStop(1,"rgba(255,240,210,0)"),m.fillStyle=w,m.fillRect(0,0,p,x)}),h={x:0,y:.5},u=.2,f={x:Math.sin(u)*.52,y:h.y+Math.cos(u)*.52},d=m=>({kn:{x:.4+m,y:.47},ft:{x:.43+m,y:.04},toe:{x:.58+m,y:.02}}),A=()=>({el:{x:f.x+.1,y:f.y-.24},hd:{x:f.x+.2,y:f.y+.12},out:-.09}),g={hip:h,lean:u,sh:f,legs:[d(.02),d(-.02)],arms:[A(),A()],armOut:0};for(let m=-16;m<=16.01;m+=r(2,3.4)){if(Math.abs(m)<4.8)continue;let p=m+r(-.2,.2),x=-3.4+r(-.5,.5),w=p*r(-.1,.5),v=r(4,16),C=Math.random()<.4,b=C?"#d9e34a":o(["#3a4252","#6b7280","#3d5a9a","#8e95a3","#7a6a4f","#2f6b5a","#1f2430"]),T=o(["#1a1c22","#2b2f3a","#4a4336","#1f2a3a"]),D={shirt:b,shirt2:b,shorts:T,socks:T,trim:b,plain:!0,long:!0,sponsor:C?"PRESS":""},_={x:p,y:x,vx:0,vy:0,skin:o(rc),hair:o(["#1b1410","#2b1d14","#4a3020","#6b4a2a","#151515"]),num:1+Math.floor(Math.random()*30),hs:o([0,0,0,1,3]),ls:!0,boot:"#1b1d22",cap:Math.random()<.6,lens:r(.3,.5),r:Math.random(),yaw:Math.atan2(v-x,w-p)},y=new ac(i,_,D,"press",t);y.applyPose(g,0,1,0),y.model.position.y=0,y.model.updateMatrixWorld(!0),y.model.position.y=-y.lowest(),y.model.updateMatrixWorld(!0),y.model.traverse($=>{$.isMesh&&$.name!=="Body"&&($.castShadow=!1,$.userData.caster=!1)});let P=$=>{let Ae=new L;return y.bones[$].getWorldPosition(Ae),y.group.worldToLocal(Ae)},k=P("hand_l"),B=P("hand_r"),V=P("thigh_l"),j=P("thigh_r"),X=P("Head"),G=k.clone().add(B).multiplyScalar(.5);G.z+=.05,G.y=X.y-.02;let H=Math.min(V.y,j.y)-.09,se=(V.z+j.z)/2-.02,ae=($,Ae,Re)=>new In($,Ae,Re),he=($,Ae,Re=10)=>new $n($,$,Ae,Re),te=[Math.PI,1.05,-1.05].map($=>{let Ae=Math.hypot(.2,H),Re=Math.atan2(.2,H);return he(.012,Ae,6).rotateX(-Re).rotateY($).translate(Math.sin($)*.1,H/2,se+Math.cos($)*.1)}),fe=Cs([he(.16,.035,12).translate(0,H,se),...te,ae(.15,.1,.08).translate(G.x,G.y,G.z),he(.062,.05,14).rotateX(Math.PI/2).translate(G.x,G.y,G.z+.07+_.lens),he(.012,G.y,6).translate(G.x,G.y/2,G.z+.04+_.lens*.6)]),Q=he(.05,_.lens,14).rotateX(Math.PI/2).translate(G.x,G.y,G.z+.04+_.lens/2),ee=new Ue(Cs([fe,Q],!0),[a,c]);if(ee.castShadow=!1,y.group.add(ee),_.cap){let $=y.head,Ae=Math.max($.skull.half,$.skull2.half)+.012,Re=($.mid.front+$.mid.back)/2,ze=new We({color:o(["#1a1c22","#2b2f3a","#8a1c1c","#f2f2f2","#1f3d6b","#d9e34a"]),roughness:.85}),At=Cs([he(Ae,.045,16).translate(0,0,0),ae(Ae*1.3,.012,.11).translate(0,-.016,Ae*.9)]);y.pin("Head",new Ue(At,ze),new L(0,$.top+.004,Re))}let de=new jn(new On({map:l,blending:Ti,depthWrite:!1,transparent:!0,opacity:.9}));de.scale.set(2.4,2.4,1),de.position.set(G.x,G.y+.1,G.z+.12),de.visible=!1,de.ph=_,y.group.add(de),this.flashes.push(de),y.group.position.copy(Le(p,x,0)),y.hdg={x:Math.cos(_.yaw),y:Math.sin(_.yaw)},y.group.rotation.y=Math.atan2(-y.hdg.y,-y.hdg.x),y.shadow.scale.set(1,1,1),this.list.push(y)}this.full=.93}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}setFull(e){this.full=e;for(let t of this.list)t.group.visible=e>=.9||t.p.r<.4}update(e,t){if(!e)return;let n=1-Math.exp(-t/.4);for(let i of this.list){let r=i.p,a=Math.atan2(e.y-r.y,e.x-r.x)-r.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));let c=r.yaw+Math.max(-.95,Math.min(.95,a)),l=Math.atan2(i.hdg.y,i.hdg.x),h=c-l;h=Math.atan2(Math.sin(h),Math.cos(h)),l+=h*n,i.hdg={x:Math.cos(l),y:Math.sin(l)},i.group.rotation.y=Math.atan2(-i.hdg.y,-i.hdg.x)}}},Rr=new L(1,0,0),Iu=new L(0,1,0),Pr=new L(0,0,1),Ir=new Je,Oy=.2;function ky(s){let e=s.slice().sort((r,o)=>r[0]-o[0]||r[1]-o[1]),t=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[];for(let r of e){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}let i=[];for(let r=e.length-1;r>=0;r--){let o=e[r];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],o)<=0;)i.pop();i.push(o)}return n.pop(),i.pop(),n.concat(i)}function Hy(s,e,t,n){let i=0,r=0;for(let[u,f]of s)i+=u,r+=f;i/=s.length,r/=s.length;let o=s.map(([u,f])=>{let d=u-i,A=f-r,g=Math.hypot(d,A)||1;return[u+d/g*n,f+A/g*n]}),a=[],c=o.length,l=(u,f,d)=>a.push(...u,...f,...d);for(let u=0;u<c;u++){let[f,d]=o[u],[A,g]=o[(u+1)%c];l([f,e,d],[f,t,d],[A,t,g]),l([f,e,d],[A,t,g],[A,e,g]),l([i,t,r],[A,t,g],[f,t,d])}let h=new Tt;return h.setAttribute("position",new it(a,3)),h.computeVertexNormals(),h}function zy(s,e,t,n,i,r,o,a=1,c=40,l=14){let h=[],u=[],f=[],d=[],A=[],g=a*9301+49297,m=()=>(g=(g*9301+49297)%233280,g/233280);for(let x=0;x<=c;x++){let w=x/c*Math.PI*2,v=Math.cos(w),C=Math.max(0,v)**2,b=Math.max(0,-v)**2,T=i*C+o*b+r*(1-C-b);for(let D=0;D<=l;D++){let _=D/l,y=1-mt((_-.78)/.22),P=n(w,_)*y+(x<c?(m()-.5)*.003*y:0),k=T*_,B=Math.sin(k),V=(s+P)*B*Math.sin(w),j=(e+P)*Math.cos(k),X=(t+P)*B*v;h.push(V,j,X);let G=new L(V/((s+P)*(s+P)),j/((e+P)*(e+P)),X/((t+P)*(t+P))).normalize();u.push(G.x,G.y,G.z),f.push(V/s*2.5,X/t*2.5-j/e*1.5);let H=1-.3*mt((_-.55)/.45);d.push(H,H,H)}}for(let x=0;x<=l;x++){let w=x*3,v=(c*(l+1)+x)*3;h[v]=h[w],h[v+1]=h[w+1],h[v+2]=h[w+2]}for(let x=0;x<c;x++)for(let w=0;w<l;w++){let v=x*(l+1)+w,C=v+l+1;A.push(v,v+1,C,C,v+1,C+1)}let p=new Tt;return p.setAttribute("position",new it(h,3)),p.setAttribute("normal",new it(u,3)),p.setAttribute("uv",new it(f,2)),p.setAttribute("color",new it(d,3)),p.setIndex(A),p}function Gy(){let s=Nt(256,256,(e,t,n)=>{e.fillStyle="#ffffff",e.fillRect(0,0,t,n);let i=7,r=()=>(i=(i*9301+49297)%233280,i/233280);for(let o=0;o<1400;o++){let a=r()*t,c=40+r()*120,l=r()*n,h=(r()-.5)*10,u=150+Math.floor(r()*90);e.strokeStyle=`rgb(${u},${u},${u})`,e.lineWidth=.6+r()*1.2,e.globalAlpha=.55;for(let f of[-n,0,n])e.beginPath(),e.moveTo(a,l+f),e.lineTo(a+h,l+c+f),e.stroke()}});return s.wrapS=s.wrapT=Rn,s.colorSpace=en,s}function Qy(s,e){let i={x:s.hip.x,y:s.hip.y-.08*e};for(let h of s.legs){let u=h.ft.x-i.x,f=h.ft.y-i.y,d=Math.hypot(u,f),A=.47+.47-.004;d>A&&(u*=A/d,f*=A/d,d=A);let g=Math.atan2(f,u),m=Math.acos(Math.max(-1,Math.min(1,(.47*.47+d*d-.47*.47)/(2*.47*d)))),p=g+m;h.kn={x:i.x+Math.cos(p)*.47,y:i.y+Math.sin(p)*.47},h.ft={x:i.x+u,y:i.y+f}}s.hip=i,s.lean+=.2*e;let r={x:i.x+Math.sin(s.lean)*.52,y:i.y+Math.cos(s.lean)*.52},o=s.sh;s.sh=r,s.head={x:r.x+Math.sin(s.lean)*.2,y:r.y+.2};let a=h=>({x:h.x+r.x-o.x,y:h.y+r.y-o.y}),c={x:r.x+.14,y:r.y-.3},l={x:r.x+.3,y:r.y-.46};s.arms=s.arms.map(h=>({el:op(a(h.el),c,e),hd:op(a(h.hd),l,e)})),s.armOut=.13*e}var lc=.125;function up(s){let e=Nt(512,256,(o,a,c)=>{o.fillStyle="#f6f7f9",o.fillRect(0,0,a,c);let l=(d,A,g,m,p)=>{o.strokeStyle=p,o.lineWidth=m,o.lineCap="round",o.beginPath();for(let x=-20;x<=a+20;x+=4){let w=g+A*Math.sin(x/a*Math.PI*4+d);x===-20?o.moveTo(x,w):o.lineTo(x,w)}o.stroke()},h=[[0,72,128,26],[Math.PI,72,128,26]];h.forEach(d=>l(d[0],d[1],d[2],d[3]+5,"#d8232a")),h.forEach(d=>l(d[0],d[1],d[2],d[3],"#15171c"));let u=document.createElement("canvas");u.width=a,u.height=c;let f=u.getContext("2d");h.forEach(d=>{f.strokeStyle="#000",f.lineWidth=d[3]-5,f.lineCap="round",f.beginPath();for(let A=-20;A<=a+20;A+=4){let g=d[2]+d[1]*Math.sin(A/a*Math.PI*4+d[0]);A===-20?f.moveTo(A,g):f.lineTo(A,g)}f.stroke()}),f.globalCompositeOperation="source-in",f.strokeStyle="#e0b85a",f.lineWidth=1.7;for(let d=-c;d<a+c;d+=6)f.beginPath(),f.moveTo(d,0),f.lineTo(d+c*.8,c),f.stroke();for(let d=-c;d<a+c;d+=23)f.beginPath(),f.moveTo(d+c,0),f.lineTo(d,c),f.stroke();o.globalAlpha=.9,o.drawImage(u,0,0),o.globalAlpha=1,o.strokeStyle="rgba(0,0,0,.08)",o.lineWidth=2;for(let d=0;d<4;d++)o.beginPath(),o.arc(d*128+64,d%2?40:216,34,0,7),o.stroke()}),t=new Bt;s.add(t);let n=new Ue(new hi(lc,24,16),new We({map:e,roughness:.35}));n.castShadow=!0,t.add(n),t.add(new Ue(new hi(lc*1.12,24,16),new Ft({color:"#000",side:tn})));let i=Nt(64,64,o=>{let a=o.createRadialGradient(32,32,2,32,32,30);a.addColorStop(0,"rgba(0,0,0,.5)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,64,64)}),r=new Ue(new Vt(.5,.5),new Ft({map:i,transparent:!0,opacity:.45,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.012,s.add(r),{ball:t,mesh:n,shadow:r,shadowTex:i}}var dp=["hipL","hipR","kneeL","kneeR","ankleL","ankleR","toeL","toeR","spine1","spine2","chest","neck","headTop","shL","shR","elbL","elbR","wrL","wrR","handL","handR"];var Du={fallBack:{n:45,d:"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"},fallFront:{n:44,d:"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"},dive:{n:50,d:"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"},stumble:{n:29,d:"AADFAwAAB/UJBPT4DdAb/837968u56kEAakv8Kb9Awz/CRj9DiP8Dy77F0L7ES0PDSroAhcaCBTZCAUkGhTPDPwpIxXLEQDEA+//B/UJA/T4EdAZ/c38+q8r5akGBKos76b/BAz+Chf9ECL8Ei36G0D5EywOECjnARgYEBPWAQYkIxfQAP4qLRrNJwDJA97/B/UJAvT4FtAW+s79/a8j46kIB6kl7KYBBQv+DBb8EyH7FSv5ID73FisNFCbnARkXGRLV+gokLBnS9gMrNR3RQgDTA87/BvQIAfT4GtER9s/+Aa4X4KoJC6gZ6aUCBgv9DhX7FR/6GSn5JTv2GCkNGCTmARsWIRHU9RAkNBnV7woqPRzVYgDhA73/BfQIAPT4HdIL8tD+BK0K3KoIDqgL5aUCBwr9DxP7GB36HCf4Kjf1GycMHCHmAh0VJw7V9BYjOhXY7RIqRBnaigDuA6v/BfMH//X3HdEF7dL9CKz/160FEqb93qMCCAr9ERL7Gxv6ICT4LjP1HiUMIB7mAx8VLArW9BwjPhDc7RoqSBLeuwDxA5r/BPIF/vb2G9D+6tT6Cqj30bACFKTz1qb/CAn9EhH7HBn6IiH3MjDzISMLIhrlBiIVLgXY9yEkQAjf7yErSgnj8gDfA4j/A/EE/ff1Fs756NX2CKX0yLj+EqHxzK/2CAn+ExD7HRf5JB/2My7xIyIKIhjlCSQWLQHa+ygmPwDj9CotSP/nJwG1A33/BPED/ff1Fs715djvAajywcD2DKXvwrjtCAn+ExD7HRf4JB/1My3wJCIJIRjkDCcYKP7cAC4oOfjl+zEwQvXqVgGTA2//BfID/ff1F8/25drp/avyvsbsCKjvv7/jCAn+ExD7Hhb4JB70MyzvJSEIIRfjECgbIvzfCTAtMfHnBTQ2OevriAGKA2j/BfIE/fb2FM726tni+K3ywsfiAqnvw8HXCQn+Ew/6HhX3JRzzNCrtJyAGIBXiFiccGvreEy8wJuvkEjI6LOPmvQGUA2X/BPIF/vb2D8z389je86zyzsLY/ajv0bzOCQn+FA76HxP2JhryNSjrKR4FIBPhHCUeEvveHysyGujfIS48Ht/f8QGoA17/BPIG/vX3Ccz4/9jc7avy37rT+Kfv5rXJCgj+FQ36IBL2JxjxNyXqLBoFIBLhJCIfDf7eLSUzD+raMSY8EODYLAK/A1X/BPMH/vX3A8v5B9fe56ry9LLR8qXv/a/JCgj+FQz7IRD2KBbxOCLpLhcEIBHhLB8gCQLeOBwxBfDWPhs6A+bScALTA0v/A/MI/vT4/8v8Ddfi4qv0CK3U7KXxEqzNCgf+Fgv7IQ/2KRTxOSDqLxUEIBDhMRshBgfePhMw/fjURRA3+PDPuALbAz7/A/MI//T4AMoAEdbm4K/4Eqvc5qX1HKjVCgf+Fgv7Ig72KhPxOh/sMBIFIBHhMxUhBQ3fPwsv9wLURQY38P3PAAPLAyv/A/QJAPT4BcoFE9Tq4LX+EKjj5Kr7GqbcCgj+Fgz8Ig/4KhT0OyHvLxIIIRTkMBEkBhfhOgQz9hDXP/467gzSPAOvAxz/A/MIAfT4DcsKFtbr5bkEDavm6q4FF6jgCgj/Fgz9IhD6Khb3OyP0LhILIxfmKwsnCCDmMv009xzcNvU77xrXfgOpAxj/BPIGAPb2Fs4PEtXo8bcJB6ro9q4OEafiCQgAFQ3+IRH9Khf7OyT6LRAOIxvqJwMnCifrLfM0+CfiMOs67ybdyAO5Axb/BPIEAPf1G9ITDNTn/rIN/6roBawUCabiCQgBFQ0BIhEAKxf/OyQALAwRJB7wJfklDCrzKucw+i3pLd818S/kEQTNAyD/BPEDAPj0HdQUCNTmDasR96vlFagZAKTgCQgCFQ0DIhEEKxcDOyUGLAkUJSD2I/EhDCv6Kd0n+zHvLNQq8zTqXwTWAzb/A/ECAPj0HdQRBdbhGKgS8a/cIqcZ9aXXCQgDFQ0FIREGKhgHOSYLKwkWJCL6I+0aCiz/Kdka/DXzLM8a9TntuQTTA1f/BPECAPnzHdIOAtncGKYN6bXUIaUU7a3LCQgEFA4HIBMIKBoKNikQKgoYISX+Iu4TBy0BKNsM+zj1K9IJ9T7wCAW9A33/BfECAfnzH9ILANzZEqgI57vIG6cP7Li+CAkEEw8HHhUKJRwMMiwUKQwZHigAIfMOAy4BJ+MA+zz2Ktz59kTxUgW3A5f/BvICAfnzHdAK/t/VC6gE6L/AFaYL7cC1CAkFEhAIHBYLIx4OLi4XKA4aHCoCIPYLAC0AJe35+z/3J+jw+EfymQXNA7f/BvIAAfrzGc0G/uLTBKcB6sG+DaUH7sSzBwkFERAIGxgMIiAPLDAZJg8bGisEH/kL/y79I/X2/ED1JPPs+knw4QXyA9P/B/IAAfrzFMsE/uPT/KYB68K9BqIF7seyBwkFEBEJGhkNICERKjEbJRAcGCwFHfoL/i/8IPr2/UHzIvrs/UvuJAYdBOr/CPMBAvrzE8sE/+TS+agC7MK8AaAG78exBgoFDxEKGBkPHiETKDEeIxEfFi0HGfsO/TL8Hf35AEPyH/7vAUzuZQZCBPz/CPMBAvrzFMsH/+PT+qgG7MO8AJ8I8cixBgoFDxELFxkQHCEWJTIgIBEhFS0IFvsS/jT7G/39A0byHv7zBk/u"},upSide:{n:44,d:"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"},upFront:{n:59,d:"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"},upBack:{n:67,d:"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"}},Lu={};function fp(s){let e=Du[s];if(!e)return null;let t=Uint8Array.from(atob(e.d),o=>o.charCodeAt(0)),n=new DataView(t.buffer),i=dp.length+1,r=new Float32Array(e.n*i*3);for(let o=0,a=0;o<e.n;o++){let c=n.getInt16(a,!0)/1e3,l=n.getInt16(a+2,!0)/1e3,h=n.getInt16(a+4,!0)/1e3;a+=6;let u=o*i*3;r[u]=c,r[u+1]=l,r[u+2]=h;for(let f=1;f<i;f++)r[u+f*3]=c+(t[a]<<24>>24)/100,r[u+f*3+1]=l+(t[a+1]<<24>>24)/100,r[u+f*3+2]=h+(t[a+2]<<24>>24)/100,a+=3}return Lu[s]={n:e.n,dur:(e.n-1)/30,F:r,NJ:i}}var hc={names:Object.keys(Du),fps:30,joints:["pelvis",...dp],clip:s=>Lu[s]||fp(s),dur:s=>(Du[s].n-1)/30,sample(s,e,t){let n=Lu[s]||fp(s);if(!n)return null;let i=Math.max(0,Math.min(n.n-1,e*30)),r=Math.floor(i),o=Math.min(n.n-1,r+1),a=i-r,c=n.NJ,l=n.F;t=t||{};for(let h=0;h<c;h++){let u=r*c*3+h*3,f=o*c*3+h*3,d=t[hc.joints[h]]||(t[hc.joints[h]]=[0,0,0]);for(let A=0;A<3;A++)d[A]=l[u+A]*(1-a)+l[f+A]*a}return t}};var Xe=s=>document.querySelector(s),Eo=s=>[...document.querySelectorAll(s)],To={at:rAt,vel:rVel,pspd:rSpd,pdir:()=>1,phase:rPhase,pose,kickPose,kickStyle:()=>"inst",appealsOf:()=>[],reactOf:rReactOf,leadPart:()=>({y:0,z:0,n:""}),moPose:Yy,ballAt:rBallAt,planShot(){},actPose:rActPose,SIDE:{x:-34.6,h:1.75,f:1},KIT,LENS,rRef,rLook,refSet,refClip,refGrade,refPoints,refExplain,refReview,refWeakHtml,rankOf,rankBadge,sfxKick,sfxShot,sfxUp,sfxWhistle,REF_LV,REF_NAMES,refCallName,refTruth,refNearWhy,REF_BANK,RANKS,refSig},zu=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s));function Vy(s){if(s._mo!==void 0)return s._mo;let e=s.act;if(!e)return s._mo=null;let t=[],n=(i,r,o)=>{t.push({name:i,t0:r,fade:.14,flat:!0}),t.push({name:"upFront",t0:r+o,fade:.4})};return e.kind==="fall"||e.kind==="stumble"?e.back?(t.push({name:"fallBack",t0:e.t0,start:.3,rate:1.2,fade:.14,flat:!0}),t.push({name:"upBack",t0:e.t0+1.2,fade:.4})):n("fallFront",e.t0,1.5):e.kind==="dive"?n("dive",e.t0,1.1):e.kind==="slide"?t.push({name:"upSide",t0:e.t0+(e.dur||.5)+.35,fade:.45}):(e.kind==="grab"||e.kind==="hold")&&e.fall!=null&&t.push({name:"stumble",t0:e.t0+e.fall+.15,fade:.14,flat:!0,out:[e.t0+e.fall+.7,.4]}),s._mo=t.length?t:null}var Wy=s=>{let e=s.pelvis[0],t=s.pelvis[2];for(let n in s)s[n][0]-=e,s[n][2]-=t;return s},Xy=(s,e,t,n)=>{for(let i in s){let r=s[i],o=e[i],a=n[i]||(n[i]=[0,0,0]);for(let c=0;c<3;c++)a[c]=r[c]+(o[c]-r[c])*t}return n};function Yy(s,e){let t=Vy(s);if(!t)return null;let n=null,i=0;for(let r of t){let o=zu((e-r.t0)/r.fade);if(o<=0)break;let a=hc.sample(r.name,(e-r.t0)*(r.rate||1)+(r.start||0),r.buf||(r.buf={}));if(r.flat&&(a=Wy(a)),n?(n=Xy(n,a,o,r.mix||(r.mix={})),i+=(1-i)*o):(n=a,i=o),r.out){let c=zu((e-r.out[0])/r.out[1]);c>0&&(i*=1-c)}}return n&&i>0?{S:n,w:i}:null}var Ap='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.2 2.4-5 3.4-7.4.5 1.6 1.4 2.4 2.4 2.8C11.6 7 13 4.6 15.4 3c-.4 3 1.4 4.8 2.4 6.8.6 1.2.2 2.6.2 3.6 0 4-2.6 7.6-6 7.6z"/></svg>',He=S.referee;He.level=He.level||2;He.xp=He.xp||0;He.best=He.best||0;He.sessions=He.sessions||[];He.seen=He.seen||[];He.flagged=He.flagged||[];save();He.setN=[10,20,30].includes(He.setN)?He.setN:10;var Gu=s=>s===10?He.best||0:(He.bests||{})[s]||0,Ky=(s,e)=>{s===10?He.best=e:(He.bests=He.bests||{})[s]=e},Be={plays:[],idx:0,res:[],score:0,streak:0,bestStreak:0,banked:!0},qy=(s,e,t)=>s+e+"-"+(t>>>0).toString(36).toUpperCase(),fi=new URLSearchParams(location.search),uc=+fi.get("seed")||0,Bu=+fi.get("id")||0,Jy=+fi.get("L")||0,Uu=fi.get("venue"),Fu=fi.get("wx"),Nu=fi.get("pro"),Mc=fi.get("app")==="1",jy=()=>{save(),location.href="./#test"},Fr=Xe("#app"),Fi=Xe("#view"),Lo=Xe("#gl"),gn=new Da({canvas:Lo,antialias:!0,powerPreference:"high-performance"});gn.setPixelRatio(Math.min(2,window.devicePixelRatio||1));gn.outputColorSpace=kt;gn.toneMapping=Dh;gn.toneMappingExposure=1.1;gn.shadowMap.enabled=!0;gn.shadowMap.type=Ih;var di=new Ba;di.background=new me("#0a0e17");var zt=new qt(60,1,.3,900),ti=qd(di,{});di.add(zt);zt.add(ti.rain);var on=390,rn=540,ve=null,pp=null,Zt=null,os=null,ei=null,St="home",Wt=0,Lr=0,mp=0,gp=0,Ds=2.4,xc=!1,Qu=0,An=null,Mo=null,Bs=1/0,as=null,yc=0,Po=!1;function Yu(){let s=Fi.getBoundingClientRect(),e=Math.max(200,Math.round(s.width)),t=Math.max(160,Math.round(s.height));e===on&&t===rn||(on=e,rn=t,gn.setSize(on,rn,!1),ti.view(rn*gn.getPixelRatio()),ti.setGfx({mapPx:Math.max(on,rn)}))}var vp=1.75,Ou={kf:null},Zy=1,$y=null;function e_(){return(on>rn?70:66*on/rn*.98)*Math.PI/180}function Nr(s,e=1,t=null){let n=rRef(ve,s),i=t||rLook(ve,s);Ou.kf=ve.ref;let r=rSpd(Ou,s),o=rPhase(Ou,s),a=zu((r-.4)/1.2),c=a*(.016*Math.sin(2*o)+.004*Math.sin(4*o)),l=a*.012*Math.sin(o),h={x:i.x-n.x,y:i.y-n.y},u=Math.hypot(h.x,h.y)||1,f={x:h.y/u,y:-h.x/u};zt.position.copy(Le(n.x+f.x*l,n.y+f.y*l,vp+c)),zt.lookAt(Le(i.x,i.y,i.z)),Zy=e,$y=i,xp(e)}function xp(s){let e=e_()/s;zt.fov=on>rn?2*Math.atan(Math.tan(e/2)*rn/on)*180/Math.PI:66/s,zt.aspect=on/rn,zt.updateProjectionMatrix()}function t_(s){let e=s/14e3,t=28*Math.sin(e),n=30+8*Math.cos(e*.7);zt.position.copy(Le(t,n,vp)),zt.lookAt(Le(0,2,.8)),xp(1)}var Dr=new L,yp=(s,e,t=0)=>(Dr.copy(Le(s,e,t)).project(zt),{x:(Dr.x+1)/2*on,y:(1-Dr.y)/2*rn,in:Dr.z<1&&Math.abs(Dr.x)<1&&Math.abs(Dr.y)<1}),bc=up(di),_p=bc.ball,wp=bc.mesh,ku=bc.shadow,fc=null;function n_(s){let e=ve?rBallAt(ve,s):{x:0,y:11,z:0},t=Le(e.x,e.y,(e.z||0)+.11);if(_p.position.copy(t),fc){let i=t.clone().sub(fc),r=i.length();if(r>1e-4&&r<3){let o=new L(0,1,0).cross(i).normalize();o.lengthSq()>0&&wp.rotateOnWorldAxis(o,r/lc)}}fc=t.clone(),ku.position.set(t.x,.012,t.z);let n=Math.max(.35,1-(e.z||0)*.18);return ku.scale.set(n,n,1),ku.material.opacity=Math.max(.3,1-(e.z||0)*.25),e}var dc=new Bt;di.add(dc);var i_=new Ft({map:bc.shadowTex,transparent:!0,opacity:.34,depthWrite:!1});function s_(){let s=Zt?Zt.list:[];for(;dc.children.length<s.length;){let e=new Ue(new Vt(1,.85),i_);e.rotation.x=-Math.PI/2,e.renderOrder=1,dc.add(e)}dc.children.forEach((e,t)=>{let n=s[t];if(e.visible=!!n,n){let i=n.group.position;e.position.set(i.x,.025,i.z)}})}var r_=Nt(128,128,s=>{s.lineWidth=9,s.strokeStyle="#fff",s.beginPath(),s.arc(64,64,54,0,7),s.stroke()}),bn=new jn(new On({map:r_,color:"#ffd21a",transparent:!0,depthTest:!1}));bn.renderOrder=6;bn.visible=!1;di.add(bn);function o_(s){if(!ve||s<=0){bn.visible=!1;return}let e=ve.contact;bn.visible=!0,bn.position.copy(Le(e.x,e.y,e.z||.1));let t=zt.position.distanceTo(bn.position),n=Math.max(10,on*.06),i=n*t/(rn/(2*Math.tan(zt.fov*Math.PI/360)));bn.scale.set(i*2*s,i*2*s,1),bn.material.opacity=Math.min(1,s*1.5)}var Mp="gg3d.gfx",a_={q:"auto",measured:"",pshadow:!0,sshadow:!0,sat:"normal",hc:!1},c_={muted:.72,normal:1,vivid:1.25},Dt=Object.assign({},a_);try{Object.assign(Dt,JSON.parse(localStorage.getItem(Mp)||"{}"))}catch{}var pc=()=>{try{localStorage.setItem(Mp,JSON.stringify(Dt))}catch{}},Bo=()=>Dt.q==="auto"?Dt.measured||"high":Dt.q,l_=()=>Nu!=null?Nu==="0"?"":Nu:Bo()==="low"?"":"1";function So(){let s=Bo()==="high";gn.setPixelRatio(Math.min(s?2:1.25,window.devicePixelRatio||1)),gn.setSize(on,rn,!1),ti.view(rn*gn.getPixelRatio()),ti.setGfx({high:s,sshadow:Dt.sshadow,sat:c_[Dt.sat]||1,mapPx:Math.max(on,rn)}),Ps.uHC.value=Dt.hc?1:0,Zt&&Zt.setShadows(Dt.pshadow),ei&&ei.setShadows(Dt.sshadow),wp.castShadow=Dt.pshadow}var Ni=0,mc=0,Ac=0,Vu=!1;function h_(s){St!=="live"||s<=0||s>.5||(Ni=Ni?Ni+(1/s-Ni)*.05:1/s,mc++,Ac+=s,!(Vu||Dt.q!=="auto"||mc<20||Ac<3)&&(Vu=!0,mc/Ac<45&&Bo()==="high"&&(Dt.measured="low",pc(),So(),wc("Picture set to Low for a steady frame rate"))))}var bp=Xe("#gfxs");function gc(){let s=(t,n,i,r,o)=>`<div class="lvl-row"><span class="kicker">${n}</span><div class="lvl" id="${t}">${i.map((a,c)=>`<button class="${a===r?"on":""}" data-v="${a}">${o[c]}</button>`).join("")}</div></div>`,e=(t,n)=>`<button class="sw ${Dt[t]?"on":""}" data-k="${t}"><span>${n}</span><i></i></button>`;bp.innerHTML=`<div class="kicker">Picture</div>${s("gq","Quality",["auto","low","high"],Dt.q,["Auto","Low","High"])}${s("gs","Pitch colour",["muted","normal","vivid"],Dt.sat,["Muted","Normal","Vivid"])}${e("pshadow","Player shadows")}${e("sshadow","Stadium shadows")}${e("hc","High-contrast kits")}<div class="gfps">Frame rate <b id="gfps">${Ni?Math.round(Ni):"\u2013"}</b>${Dt.q==="auto"?` \xB7 Auto is on ${Bo()==="high"?"High":"Low"}`:""}</div><button class="b ghost" id="gx">Done</button>`,Eo("#gq button").forEach(t=>t.onclick=()=>{Dt.q=t.dataset.v,Dt.q==="auto"&&(Dt.measured="",Vu=!1,mc=0,Ac=0),pc(),So(),gc()}),Eo("#gs button").forEach(t=>t.onclick=()=>{Dt.sat=t.dataset.v,pc(),So(),gc()}),Eo("#gfxs .sw").forEach(t=>t.onclick=()=>{Dt[t.dataset.k]=!Dt[t.dataset.k],pc(),So(),gc()}),Xe("#gx").onclick=()=>Ls(!1)}function Ls(s){Ls.on=s,bp.hidden=!s,Xe("#gfx").classList.toggle("on",s),clearInterval(Ls.t),s&&(gc(),Ls.t=setInterval(()=>{let e=Xe("#gfps");e&&Ni&&(e.textContent=Math.round(Ni))},500))}var Wu=Xe("#dim"),Co=Xe("#fx");function Ec(){Wu.classList.remove("show")}var Br=!1;try{Br=localStorage.getItem("gg3d.help")==="open"}catch{}var _c=Xe("#hud"),Oi=Xe("#msg"),cs=Xe("#help"),Or=Xe("#bot"),ls=Xe("#ov"),hs=Xe("#again"),Ro=Xe("#sum"),u_=Xe("#ofHud"),Ku=Xe("#sub"),f_=Xe("#home");function d_(s){if(!ve||ve.venue==="park"){_c.innerHTML="";return}let e=ve.min!=null?ve.min:67,t=Math.floor(((s+30)%60+60)%60);_c.innerHTML=`<span class="live">LIVE</span><i style="background:${ve.ta[2].shirt}"></i><span class="tm">${ve.ta[0]}</span><span class="sc">${ve.score}</span><span class="tm">${ve.td[0]}</span><i style="background:${ve.td[2].shirt}"></i><span class="clk">${e}:${String(t).padStart(2,"0")}</span>`}function Tc(){let s=rankOf(He.xp+(Be.banked?0:Be.score));u_.innerHTML=`<div class="hud-rk">${rankBadge(s.i,22)}<span>${s.r.n}</span></div><div class="hud-pl">PLAY <b>${Math.min(Be.idx+1,Be.plays.length)}</b>/${Be.plays.length}</div><div class="hud-sc"><span class="hud-st ${Be.streak>=2?"on":""}" style="--fs:${(1+Math.min(Be.streak,8)*.07).toFixed(2)};--fg:${Math.min(Be.streak,8)*1.2}px">${Ap}${Be.streak}</span><b id="ofSc">${Be.score.toLocaleString()}</b></div>`}function Hu(s,e){let t=Xe("#loading");t.hidden=!s,e&&(t.textContent=e)}function p_(s,e,t,n,i){let r=document.createElement("div");r.className="pop "+(t||i?"good":"bad"),r.innerHTML=t||i?`<b>+${s}</b>${e.length?`<span>${e.join(" \xB7 ")}</span>`:""}`:`<b>0</b><span>${n?"Streak lost":"No points"}</span>`,Fi.appendChild(r),Fi.classList.remove("fl-good","fl-bad"),Fi.offsetWidth,Fi.classList.add(t?"fl-good":"fl-bad"),setTimeout(()=>r.remove(),1700);try{navigator.vibrate&&navigator.vibrate(t?18:[70,50,70])}catch{}let o=Xe("#ofSc"),a=Be.score-s,c=performance.now(),l=h=>{let u=Math.min(1,(h-c)/600);o&&(o.textContent=Math.round(a+s*u).toLocaleString()),u<1&&requestAnimationFrame(l)};s&&requestAnimationFrame(l)}var bo=[],Xu=0;function Ep(s=140){let e=Co.width=Fi.clientWidth,t=Co.height=Fi.clientHeight,n=["#ffd21a","#ffffff","#3ddc84","#5ea0ff","#ff6a5a"];for(let i=0;i<s;i++)bo.push({x:e/2+(Math.random()-.5)*e*.3,y:t*.45,vx:(Math.random()-.5)*10,vy:-5-Math.random()*9,r:3+Math.random()*4,a:Math.random()*7,va:(Math.random()-.5)*.3,c:n[i%n.length],life:1});Xu||(Xu=requestAnimationFrame(Tp))}function Tp(){let s=Co.getContext("2d"),e=Co.width,t=Co.height;s.clearRect(0,0,e,t),bo=bo.filter(n=>n.life>0&&n.y<t+20);for(let n of bo)n.vy+=.22,n.x+=n.vx,n.y+=n.vy,n.vx*=.99,n.a+=n.va,n.life-=.011,s.save(),s.translate(n.x,n.y),s.rotate(n.a),s.globalAlpha=Math.max(0,Math.min(1,n.life*1.6)),s.fillStyle=n.c,s.fillRect(-n.r,-n.r*.6,n.r*2,n.r*1.2),s.restore();Xu=bo.length?requestAnimationFrame(Tp):0}function m_(s,e){let t=document.createElement("div");t.className="banner",t.innerHTML=`<i>${Ap}</i><b>${s}</b><span>Streak ${e} \xB7 x${(1+Math.min(e,5)*.1).toFixed(1)} points</span>`,Fi.appendChild(t),setTimeout(()=>t.remove(),1900)}var A_=(s,e,t)=>`<div class="rk">${rankBadge(s.i,t)}<div class="rkbar"><div class="rkt"><b>${s.r.n}</b><span>${s.next?`${(s.next.xp-e).toLocaleString()} pts to ${s.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(s.pct*100)}%"></i></div><div class="rkl">${RANKS.map((n,i)=>`<span class="${i<=s.i?"on":""}">${n.n}</span>`).join("")}</div></div></div>`;function Io(s){if(Mc&&s!==!0)return jy();St="home",Fr.classList.add("home"),Fr.classList.remove("play"),Ku.textContent="The referee's eyes: fouls, cards, DOGSO",Zt&&(Zt.dispose(),Zt=null),ve=null,bn.visible=!1,ls.innerHTML="",Ec(),Oi.className="",Ro.hidden=!0,_c.innerHTML="",Lo.onclick=null;let e=rankOf(He.xp),t=He.sessions.slice(-4).reverse(),n=He.sessions.filter(r=>r.level===He.level),i=n.length?Math.round(n.slice(-3).reduce((r,o)=>r+o.ok/o.n,0)/Math.min(3,n.length)*100):null;f_.innerHTML=`<div class="card">${A_(e,He.xp,44)}${Gu(He.setN)?`<div class="tbest" style="margin-top:8px">Best ${He.setN}-play set: <b>${Gu(He.setN).toLocaleString()}</b> pts</div>`:""}</div>
    <p class="blurb">Ten kinds of incident, seen from where the referee stands: careless, reckless and serious foul play, DOGSO in and out of the area, a promising attack, a clean tackle, simulation, handball on the line. Each comes as a pair with one cue changed. Call Play on, Foul, Yellow or Red. Right calls score, fast calls and streaks score more, Hard counts double.</p>
    <div class="lvl-row"><span class="kicker">Level</span><div class="lvl" id="lv">${[1,2,3].map(r=>`<button class="${r===He.level?"on":""}" data-l="${r}">${REF_LV[r].name}</button>`).join("")}</div></div>
    <div class="lvl-row"><span class="kicker">Plays</span><div class="lvl" id="pn">${[10,20,30].map(r=>`<button class="${r===He.setN?"on":""}" data-n="${r}">${r}</button>`).join("")}</div></div>
    <button class="b start" id="start">\u25B6 Start ${He.setN} plays</button>
    ${i!=null?`<div class="tbest">Recent accuracy at ${REF_LV[He.level].name}: <b>${i}%</b></div>`:""}${refWeakHtml(He)}
    ${t.length?`<div class="hist">${t.map(r=>`<div><span>${new Date(r.date+"T12:00").toLocaleDateString("default",{month:"short",day:"numeric"})} \xB7 ${REF_LV[r.level].name}</span><b>${r.ok}/${r.n}</b><small>${r.score!=null?r.score.toLocaleString()+" pts \xB7 ":""}${r.miss} missed \xB7 ${r.bought} bought \xB7 ${r.near} wrong card</small></div>`).join("")}</div>`:""}
    ${typeof GG<"u"&&GG?'<a class="applink" href="./#test">Garage Gym app</a>':""}`,Eo("#lv button").forEach(r=>r.onclick=()=>{He.level=+r.dataset.l,save(),Io()}),Eo("#pn button").forEach(r=>r.onclick=()=>{He.setN=+r.dataset.n,save(),Io()}),Xe("#start").onclick=Do}async function Do(){let s=Jy||He.level;if(uc||Bu){let e=(REF_BANK[s]||[]).find(t=>uc?t[1]===uc:t[0]===Bu+"|"+(fi.get("tw")==="1"?1:0));if(e){let[t,n]=e[0].split("|");Be.plays=[refClip(s,{id:+t,tw:n==="1"},e[1])]}else Be.plays=[refClip(s,{id:Bu||2,tw:fi.get("tw")==="1"},uc||1)]}else Be.plays=refSet(s,Mc?10:He.setN),save();(Uu||Fu)&&Be.plays.forEach(e=>{Uu&&(e.venue=Uu),Fu&&(e.wx=Fu)}),await g_()}async function g_(){Be.idx=0,Be.res=[],Be.score=0,Be.streak=0,Be.bestStreak=0,Be.banked=!1,Fr.classList.remove("home"),Fr.classList.add("play"),Tc(),Us(""),Or.innerHTML="",hs.hidden=!0,Hu(!0,"Loading players\u2026");try{os=await lp(!1,l_()),os.pro&&!os.pro.env&&(os.pro.env=hp(gn))}catch(s){console.error(s),Hu(!0,"Could not load the player models: "+s.message);return}Hu(!1),qu()}var v_=()=>{Mo=null,Or.className="call",Or.innerHTML='<div class="row4"><button class="b on" id="bOn" disabled>Play on</button><button class="b foul" id="bFoul" disabled>Free kick</button><button class="b pen" id="bPen" disabled>Penalty</button><button class="b dive" id="bDive" disabled>Dive</button></div><div class="row3"><button class="b none" id="bNone" disabled>No card</button><button class="b yel" id="bYel" disabled>Yellow</button><button class="b red" id="bRed" disabled>Red</button></div>',Xe("#bOn").onclick=()=>vc({d:"on",c:"none"}),Xe("#bDive").onclick=()=>vc({d:"dive",c:"yellow"});for(let[s,e]of[["#bFoul","foul"],["#bPen","pen"]])Xe(s).onclick=()=>{if(!An){Mo=e;for(let t of["#bFoul","#bPen"])Xe(t).classList.toggle("sel",t===s);kr(),Us(e==="pen"?"Penalty. Now the card: none, yellow or red.":"Free kick. Now the card: none, yellow or red.")}};for(let[s,e]of[["#bNone","none"],["#bYel","yellow"],["#bRed","red"]])Xe(s).onclick=()=>{Mo&&vc({d:Mo,c:e})};kr()},kr=()=>{let s=!An&&Bs<1/0&&(St==="live"||St==="await");for(let e of["#bOn","#bFoul","#bPen","#bDive"]){let t=Xe(e);t&&(t.disabled=!s)}for(let e of["#bNone","#bYel","#bRed"]){let t=Xe(e);t&&(t.disabled=!(s&&Mo))}};function qu(){ve=Be.plays[Be.idx],pp=REF_LV[ve.L],Ds=ve.before,To.SIDE.x=rRef(ve,0).x,ve.react=[{kind:"appeal",t0:.35}],ti.react(""),An=null,Bs=1/0,as=null,yc=0,Po=!1,Ur=null,fc=null,gn.toneMappingExposure=ti.setVenue(ve),Ps.uRim.value=ti.rim,Zt&&Zt.dispose(),Zt=new oc(di,ve,os,To),Zt.setShadows(Dt.pshadow),xc=!1,ei||(ei=new cc(di,os,To),ti.setFlashes(ei.flashes),ei.setShadows(Dt.sshadow)),ei.setFull(Math.min(Bo()==="high"?1:.5,(ve.venue||"night")==="half"?.35:.93)),Ku.textContent=`Play ${Be.idx+1} of ${Be.plays.length} \xB7 ${pp.name}`,Oi.className="",Oi.innerHTML="",ls.innerHTML="",Ro.hidden=!0,bn.visible=!1,Tc(),Us(ve.help||"Watch the challenge. Play on, foul, yellow or red?",!0),v_(),hs.hidden=!1,hs.disabled=!0,Sp(-Ds)}var Is=null;function Sp(s){Is={kick:s>=(ve.vic&&ve.vic.kickAt!=null?ve.vic.kickAt:99),hit:s>=0},St="live",Qu=s,Lr=xc?performance.now()-(s+Ds)*1e3:null,ls.innerHTML="",Ec(),Oi.className="",bn.visible=!1,Lo.onclick=null,hs.disabled=!0}var x_=s=>{let e=Xe("#cardup");e.className=s?"red":"",e.offsetWidth,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),1800)};function vc(s){if(An||Bs===1/0||!(St==="live"||St==="await"))return;An={c:s,rt:(performance.now()-Bs)/1e3},kr(),s.d!=="on"&&sfxWhistle(s.c!=="none"),(s.c==="yellow"||s.c==="red")&&x_(s.c==="red"),ve.react.push(s.d==="on"?{kind:"on",t0:Wt}:s.c==="none"?{kind:"foul",t0:Wt}:{kind:"card",t0:Wt,red:s.c==="red"});let e=refGrade(s,ve),t=e==="ok";as={ok:t,kind:e,why:e==="near"?refNearWhy(s,ve):"",rt:An.rt,k:ve.id,tw:ve.tw,call:s};let n=!1;t?(Be.streak++,Be.bestStreak=Math.max(Be.bestStreak,Be.streak)):(Be.streak>=2&&(n=!0),Be.streak=0);let i=refPoints(as,ve.L,t?Be.streak-1:0);as.pts=i.pts,Be.res.push(as),Be.score+=i.pts,Tc(),p_(i.pts,i.tags,t,n,e==="near"),[5,8,10].includes(Be.streak)&&setTimeout(()=>Ep(Be.streak===10?220:140),450),[3,5,8,10].includes(Be.streak)&&setTimeout(()=>m_(Be.streak===10?"PERFECT 10":Be.streak===8?"UNSTOPPABLE":Be.streak===5?"ON FIRE":"3 IN A ROW",Be.streak),450),St==="await"?Ju():Us("")}function y_(){St="await",Wt=ve.stop,An?Ju():(Us("Make your call."),hs.disabled=!1,kr())}function Ju(){St="feedback",Lo.onclick=null,hs.hidden=!0,Or.className="";let s=refExplain(ve,An.c),e=Be.idx>=Be.plays.length-1;Rp(performance.now());let t=[yc?`watched ${yc+1} times`:"",`you called ${s.you}`].filter(Boolean).join(" \xB7 ");Oi.className="show "+(as.ok?"good":"bad"),Oi.innerHTML=`<em>${t}</em><b>${s.head}</b><span>${s.verdict} \xB7 ${s.restart} \xB7 ${An.rt.toFixed(2)} s</span>`,cs.classList.remove("fold"),cs.innerHTML=`${s.card}${s.cue}<span class="lawq"><b>Law 12.</b> ${s.law}</span>`,Or.innerHTML=`<button class="b ghost" id="bRe">\u21BA Replay${ve.L===3&&!Po?"<small>slow, once</small>":""}</button><button class="b go" id="bNext">${e?"See results":"Next play"}</button>${ve.seed!=null?'<button class="rep" id="bRep">Report this scenario</button>':""}`,Xe("#bRe").onclick=M_,Xe("#bRep")&&(Xe("#bRep").onclick=()=>{He.flagged=(He.flagged||[]).concat([ve.L+":"+ve.seed]),save();let n=qy("R",ve.L,ve.seed);try{navigator.clipboard.writeText(n).catch(()=>{})}catch{}let i=Xe("#bRep");i.disabled=!0,i.innerHTML=`Reported. Clip code <b>${n}</b>, copied. Send it with what looked wrong. You won't see this scenario again.`}),Xe("#bNext").onclick=()=>{e?E_():(Be.idx++,qu())}}var Cp=null;function Rp(s){Cp={start:s},St="reveal",Wt=0}var __={instep:"STUDS ON THE INSTEP",ankle:"CONTACT: THE ANKLE",achilles:"STUDS IN THE ACHILLES",calf:"CONTACT: THE CALF",shin:"CONTACT: THE SHIN",shirt:"THE SHIRT PULL",waist:"THE HOLD",ball:"BALL FIRST",gap:"NO CONTACT",hand:"HAND TO THE BALL",arm:"ARM IN, NO MOVE"};function w_(s){let e=1-Math.pow(1-Math.min(1,(s-Cp.start)/750),3),t=ve.contact,n=rLook(ve,0);Nr(0,1+.6*e,{x:n.x+(t.x-n.x)*e,y:n.y+(t.y-n.y)*e,z:n.z+((t.z||.1)+.2-n.z)*e}),o_(e);let i=yp(t.x,t.y,t.z||.1),r=ve.id===11?ve.tw?"A STRIDE OUTSIDE THE LINE":"INSIDE THE LINE: PENALTY":ve.contact.part==="ankle"&&!ve.tak.act.studs&&ve.id!==7&&ve.id!==9?"BOOT FLAT, THE ANKLE":__[ve.contact.part]||"THE CONTACT";ls.firstChild||(ls.innerHTML='<div class="lbl cue"></div>');let o=ls.firstChild;o.className="lbl cue"+(e>.55?" in":""),o.textContent=r;let a=o.offsetWidth*.6+6;o.style.left=Math.max(a,Math.min(on-a,i.x))+"px",o.style.top=Math.min(rn-18,Math.max(30,i.y-44))+"px";let c=Math.max(130,on*.22);Wu.style.background=`radial-gradient(circle at ${i.x}px ${i.y}px, rgba(0,0,0,0) ${c}px, rgba(0,0,0,.45) ${c*2.2}px)`,Wu.classList.add("show")}var Ur=null;function M_(){if(St==="replay")return;let s=ve.L===3&&!Po;s&&(Po=!0),ls.innerHTML="",Ec(),bn.visible=!1,Oi.classList.add("hide"),Xe("#wipe").className="wipe show",setTimeout(()=>Xe("#wipe").className="wipe",1300),Ur={start:performance.now(),from:-1.5,to:Math.min(ve.stop,1.6),rate:s?.45:1},St="replay"}function b_(s){let e=Ur.from+(s-Ur.start)/1e3*Ur.rate;if(e>=Ur.to){Oi.classList.remove("hide");let t=Xe("#bRe");t&&ve.L===3&&Po&&(t.innerHTML="\u21BA Replay"),Rp(s-750);return}Wt=e,Nr(e)}function E_(){St="results";let s=Be.res,e=s.length,t=s.filter(p=>p.ok).length,n=s.filter(p=>p.kind==="miss").length,i=s.filter(p=>p.kind==="bought").length,r=s.filter(p=>p.kind==="near").length,o=s.reduce((p,x)=>p+x.rt,0)/Math.max(1,e),a=Be.plays[0].L,c=s.filter(p=>p.kind==="near"&&(p.why==="spot"||p.why==="both")).length,l=r-s.filter(p=>p.kind==="near"&&p.why==="spot").length,h=He.xp,u=rankOf(h);He.xp=h+Be.score,Be.banked=!0;let f=rankOf(He.xp),d=Be.score>Gu(e);d&&Ky(e,Be.score),He.sessions.push({date:today(),level:a,n:e,ok:t,miss:n,bought:i,near:r,spot:c,rt:+o.toFixed(2),score:Be.score,streak:Be.bestStreak,plays:s.map(p=>[p.k,p.ok?1:0])}),He.sessions=He.sessions.slice(-60),save();let A=e===t?"Perfect set. Go again, or move up a level.":i>=n&&i>=r?"You were bought by players on the ground. Judge the contact, not the fall: the boot, the ball and the point of contact.":n>=r?"You missed fouls. Watch the boot through the challenge: studs or flat, where it lands, and whether the ball was there.":c>l?"Right foul, wrong spot. The line belongs to the area: a foul on or inside the line is a penalty, a stride outside is a free kick.":"Right foul, wrong card. Speed, studs, the point of contact and the follow-through decide the card. For DOGSO, count the defenders and look at the arms.",g=f.i>u.i;Ku.textContent="Results",Tc(),Zt&&(Zt.dispose(),Zt=null),ve=null,bn.visible=!1,ls.innerHTML="",Ec(),Oi.className="",_c.innerHTML="",Lo.onclick=null,Ro.hidden=!1,Ro.innerHTML=`${g?`<div class="up">${rankBadge(f.i,54)}<div><em>Promoted</em><b>${f.r.n}</b></div></div>`:""}
    ${d?'<div class="ribbon">New best</div>':""}<em>Set score</em><div class="score">${Be.score.toLocaleString()}</div>
    <div class="stats"><div><b>${t}/${e}</b>right</div><div><b>${Be.bestStreak}</b>best streak</div><div><b>${o.toFixed(2)} s</b>avg call</div></div>
    <div class="stats four"><div><b>${n}</b>missed fouls</div><div><b>${i}</b>bought</div><div><b>${l}</b>wrong card</div><div><b>${c}</b>wrong spot</div></div>
    <div class="rk">${rankBadge(f.i,26)}<div class="rkbar"><div class="rkt"><b>${f.r.n}</b><span>${f.next?`${(f.next.xp-He.xp).toLocaleString()} to ${f.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(u.i===f.i?u.pct*100:0)}%"></i></div></div></div>
    ${refReview(s)}${refWeakHtml(He)}`,requestAnimationFrame(()=>setTimeout(()=>{let p=Ro.querySelector(".bar i");p&&(p.style.width=Math.round(f.pct*100)+"%")},60)),Us(A),hs.hidden=!0,g&&sfxUp(),(g||d)&&setTimeout(()=>Ep(g?220:140),300);let m=t>=9&&a<3?a+1:0;Or.innerHTML=`<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">Go again</button>${m?`<button class="rep up" id="bUp">Move up to ${REF_LV[m].name}</button>`:""}`,Xe("#bDone").onclick=Io,Xe("#bAgain").onclick=Do,m&&(Xe("#bUp").onclick=()=>{He.level=m,save(),Do()})}function Pp(s){gp=requestAnimationFrame(Pp);let e=(s-mp)/1e3,t=Math.min(.05,Math.max(0,e));if(mp=s,h_(e),St==="home"||St==="results"?t_(s):St==="live"?(Lr==null?(xc&&(Lr=s-(Qu+Ds)*1e3),Wt=Qu):Wt=(s-Lr)/1e3-Ds,Is&&!Is.kick&&ve.vic&&ve.vic.kickAt!=null&&Wt>=ve.vic.kickAt&&(Is.kick=!0,sfxShot(!1)),Is&&!Is.hit&&Wt>=0&&(Is.hit=!0,(ve.id===10||ve.id===12||ve.contact.part==="ball")&&sfxKick()),Bs===1/0&&Wt>=0&&!An&&(Bs=s,kr()),Wt>=ve.stop?y_():Nr(Wt)):St==="await"?(Wt=Math.min(ve.stop+6,(s-Lr)/1e3-Ds),Nr(ve.stop)):St==="reveal"?w_(s):St==="replay"&&b_(s),n_(Wt),Zt&&Zt.update(Wt,{mode:St,cam:zt}),ei&&ve){let n=s/1e3;ei.update(rBallAt(ve,Wt),Math.min(.1,n-(ei.last||n))),ei.last=n}s_(),d_(Wt),ti.tick(s/1e3,-zt.position.x),gn.render(di,zt),xc=!0}hs.onclick=()=>{An||(yc++,Bs=1/0,ve.react=[{kind:"appeal",t0:.35}],kr(),Sp(-1.4),Us("Watching again. Same play."))};function Us(s,e=!1){cs.textContent=s,cs.classList.toggle("fold",e&&!!s),cs.classList.toggle("open",Br)}cs.onclick=()=>{if(cs.classList.contains("fold")){Br=!Br,cs.classList.toggle("open",Br);try{localStorage.setItem("gg3d.help",Br?"open":"closed")}catch{}}};function wc(s){let e=Xe("#note");e.textContent=s,e.classList.add("show"),clearTimeout(wc.h),wc.h=setTimeout(()=>e.classList.remove("show"),1500)}{let s=Xe("#snd"),e=()=>{s.innerHTML=sndIc(),s.classList.toggle("on",soundOn())};s.onclick=()=>{setSound(!soundOn()),e(),soundOn()&&audioUnlock(),wc(soundOn()?"Sound on":"Sound off")},e(),["pointerdown","keydown"].forEach(t=>document.addEventListener(t,()=>{soundOn()&&audioUnlock()},{passive:!0}))}{let s=Xe("#gfx");s.innerHTML=ic("gfx"),s.onclick=()=>Ls(!Ls.on)}Xe("#x").onclick=Io;Mc&&(Xe("#x").textContent="\u2715 Back to app",Fr.classList.remove("home"),Fr.classList.add("play"));document.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.altKey||/INPUT|TEXTAREA|SELECT/.test(s.target.tagName))return;let e=s.key.toLowerCase(),t=n=>{let i=Xe(n);return i&&!i.disabled&&!i.hidden&&i.offsetParent!==null?(i.click(),!0):!1};e==="1"||e==="p"?t("#bOn"):e==="2"||e==="f"?t("#bFoul"):e==="3"||e==="k"?t("#bPen"):e==="4"||e==="d"?t("#bDive"):e==="5"||e==="n"?t("#bNone"):e==="6"||e==="y"?t("#bYel"):e==="7"||e==="r"?t("#bRed"):e===" "?(t("#start")||t("#bAgain"))&&s.preventDefault():e==="w"?t("#bRe")||t("#again"):e==="n"||e==="enter"?t("#bNext")||t("#start"):e==="escape"&&Ls(!1)});new ResizeObserver(()=>requestAnimationFrame(Yu)).observe(Fi);window.addEventListener("orientationchange",()=>setTimeout(Yu,450));So();Yu();gp=requestAnimationFrame(Pp);Mc||fi.get("auto")?Do():Io();window.__dbg={gfx:Dt,renderer:gn,STAD:ti,KITFX:Ps,get pro(){return os&&os.pro},get fps(){return Ni},get R(){return ve},get P(){return ve},E:To,cam:zt,scene:di,ST:He,G:Be,get players(){return Zt},setMode:s=>St=s,get mode(){return St},get t(){return Wt},start:Do,answer:vc,toScreen:yp,refCam:Nr,seek:s=>{Lr=performance.now()-(s+Ds)*1e3},setT:s=>{St="freeze",Wt=s,Nr(s)},audit:s=>(ve=s,St="freeze",To.SIDE.x=rRef(ve,0).x,{W:on,H:rn}),play:s=>{Be.plays=[s],Be.idx=0,qu()},feedbackNow:s=>{if(An||(An={c:s&&typeof s=="object"?s:refTruth(ve),rt:.5}),!as){let e=refGrade(An.c,ve);as={ok:e==="ok",kind:e,rt:.5,k:ve.id,tw:ve.tw,call:An.c}}Ju()},bones:s=>{let e=Zt.list.find(i=>i.role===s);if(!e)return null;let t={},n=new L;for(let i of["foot_l","foot_r","ball_l","ball_r","calf_l","calf_r","hand_l","hand_r","Head","pelvis","thigh_l","thigh_r","clavicle_l","clavicle_r","spine_03"]){let r=e.bones[i];r&&(r.getWorldPosition(n),t[i]={x:-n.z,y:-n.x,z:n.y})}return t},closeup:(s,e=0,t=4,n=1.2,i=.9)=>{St="freeze";let r=s==="ball"?{group:_p,role:s}:Zt.list.find(a=>a.role===s),o=r.group.position.clone();return s==="ball"&&(i=o.y,n=o.y+.22),zt.fov=35,zt.aspect=on/rn,zt.updateProjectionMatrix(),zt.position.set(o.x+Math.sin(e)*t,n,o.z+Math.cos(e)*t),zt.lookAt(o.x,i,o.z),r}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
