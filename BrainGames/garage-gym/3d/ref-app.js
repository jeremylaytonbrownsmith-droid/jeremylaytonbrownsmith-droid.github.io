var yp=0,Hu=1,_p=2;var cd=1,Mh=2,Ai=3,oi=0,$t=1,Ut=2,Xi=0,tr=1,Mi=2,zu=3,ha=4,Mp=5,As=100,wp=101,Ep=102,bp=103,Sp=104,Tp=200,Cp=201,Rp=202,Pp=203,nl=204,il=205,Ip=206,Lp=207,Dp=208,Bp=209,Up=210,Np=211,Fp=212,Op=213,kp=214,sl=0,rl=1,ol=2,rr=3,al=4,cl=5,ll=6,hl=7,ld=0,Hp=1,zp=2,Wi=0,Vp=1,Gp=2,Qp=3,wh=4,Xp=5,Wp=6,Yp=7,Vu="attached",Kp="detached",hd=300,or=301,ar=302,ul=303,fl=304,za=306,Kn=1e3,xi=1001,Zr=1002,cn=1003,Eh=1004;var $s=1005;var An=1006,Wr=1007;var ri=1008;var wi=1009,ud=1010,fd=1011,$r=1012,bh=1013,xs=1014,Wn=1015,ao=1016,Sh=1017,Th=1018,cr=1020,dd=35902,pd=1021,md=1022,Dn=1023,gd=1024,Ad=1025,nr=1026,lr=1027,Ch=1028,Rh=1029,vd=1030,Ph=1031;var Ih=1033,ra=33776,oa=33777,aa=33778,ca=33779,dl=35840,pl=35841,ml=35842,gl=35843,Al=36196,vl=37492,xl=37496,yl=37808,_l=37809,Ml=37810,wl=37811,El=37812,bl=37813,Sl=37814,Tl=37815,Cl=37816,Rl=37817,Pl=37818,Il=37819,Ll=37820,Dl=37821,la=36492,Bl=36494,Ul=36495,xd=36283,Nl=36284,Fl=36285,Ol=36286;var hr=2300,ur=2301,yc=2302,Gu=2400,Qu=2401,Xu=2402,Jp=2500;var yd=0,Va=1,co=2,qp=3200,jp=3201;var _d=0,Zp=1,an="",Ft="srgb",ln="srgb-linear",Ga="linear",Mt="srgb";var Bs=7680;var Wu=519,$p=512,em=513,tm=514,Md=515,nm=516,im=517,sm=518,rm=519,kl=35044;var Yu="300 es",yi=2e3,ua=2001,Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ku=1234567,Yr=Math.PI/180,fr=180/Math.PI;function Yn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Xt(s,e,t){return Math.max(e,Math.min(t,s))}function Lh(s,e){return(s%e+e)%e}function om(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function am(s,e,t){return s!==e?(t-s)/(e-s):0}function Kr(s,e,t){return(1-t)*s+t*e}function cm(s,e,t,n){return Kr(s,e,1-Math.exp(-t*n))}function lm(s,e=1){return e-Math.abs(Lh(s,e*2)-e)}function hm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function um(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function fm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function dm(s,e){return s+Math.random()*(e-s)}function pm(s){return s*(.5-Math.random())}function mm(s){s!==void 0&&(Ku=s);let e=Ku+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gm(s){return s*Yr}function Am(s){return s*fr}function vm(s){return(s&s-1)===0&&s!==0}function xm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ym(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function _m(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Xn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var wd={DEG2RAD:Yr,RAD2DEG:fr,generateUUID:Yn,clamp:Xt,euclideanModulo:Lh,mapLinear:om,inverseLerp:am,lerp:Kr,damp:cm,pingpong:lm,smoothstep:hm,smootherstep:um,randInt:fm,randFloat:dm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:Am,isPowerOfTwo:vm,ceilPowerOfTwo:xm,floorPowerOfTwo:ym,setQuaternionFromProperEuler:_m,normalize:xt,denormalize:Xn},xe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],A=i[0],m=i[3],p=i[6],x=i[1],w=i[4],v=i[7],T=i[2],b=i[5],C=i[8];return r[0]=o*A+a*x+c*T,r[3]=o*m+a*w+c*b,r[6]=o*p+a*v+c*C,r[1]=l*A+h*x+u*T,r[4]=l*m+h*w+u*b,r[7]=l*p+h*v+u*C,r[2]=f*A+d*x+g*T,r[5]=f*m+d*w+g*b,r[8]=f*p+d*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=u*A,e[1]=(i*l-h*n)*A,e[2]=(a*n-i*o)*A,e[3]=f*A,e[4]=(h*t-i*c)*A,e[5]=(i*r-a*t)*A,e[6]=d*A,e[7]=(n*c-l*t)*A,e[8]=(o*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_c.makeScale(e,t)),this}rotate(e){return this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new $e;function Ed(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function eo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mm(){let s=eo("canvas");return s.style.display="block",s}var Ju={};function Qr(s){s in Ju||(Ju[s]=!0,console.warn(s))}function wm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Em(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ht={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===an?Ga:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function _i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var qu=[.64,.33,.3,.6,.15,.06],ju=[.2126,.7152,.0722],Zu=[.3127,.329],$u=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht.define({[ln]:{primaries:qu,whitePoint:Zu,transfer:Ga,toXYZ:$u,fromXYZ:ef,luminanceCoefficients:ju,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:qu,whitePoint:Zu,transfer:Mt,toXYZ:$u,fromXYZ:ef,luminanceCoefficients:ju,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}});var Us,Hl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Us===void 0&&(Us=eo("canvas")),Us.width=e.width,Us.height=e.height;let n=Us.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Mc(i[o].image)):r.push(Mc(i[o]))}else r=Mc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,en=class s extends Yi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=xi,i=xi,r=An,o=ri,a=Dn,c=wi,l=s.DEFAULT_ANISOTROPY,h=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Yn(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=hd;en.DEFAULT_ANISOTROPY=1;var dt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],A=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-A)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+A)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,v=(d+1)/2,T=(p+1)/2,b=(h+f)/4,C=(u+A)/4,D=(g+m)/4;return w>v&&w>T?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=b/n,r=C/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=D/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=D/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-A)*(u-A)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-A)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends Yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],A=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=A;return}if(u!==A||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*A,x=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let T=Math.sqrt(w),b=Math.atan2(T,p*x);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}let v=a*x;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+A*v,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wc.copy(this).projectOnVector(e),this.sub(wc)}reflect(e){return this.sub(wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new L,tf=new tt,Bn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Ro.subVectors(this.max,Dr),Ns.subVectors(e.a,Dr),Fs.subVectors(e.b,Dr),Os.subVectors(e.c,Dr),Fi.subVectors(Fs,Ns),Oi.subVectors(Os,Fs),hs.subVectors(Ns,Os);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-hs.z,hs.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,hs.z,0,-hs.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-hs.y,hs.x,0];return!Ec(t,Ns,Fs,Os,Ro)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Ns,Fs,Os,Ro))?!1:(Po.crossVectors(Fi,Oi),t=[Po.x,Po.y,Po.z],Ec(t,Ns,Fs,Os,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ui=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,Co=new Bn,Ns=new L,Fs=new L,Os=new L,Fi=new L,Oi=new L,hs=new L,Dr=new L,Ro=new L,Po=new L,us=new L;function Ec(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){us.fromArray(s,r);let a=i.x*Math.abs(us.x)+i.y*Math.abs(us.y)+i.z*Math.abs(us.z),c=e.dot(us),l=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Cm=new Bn,Br=new L,bc=new L,Sn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Br,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(bc)),this.expandByPoint(Br.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new L,Sc=new L,Io=new L,ki=new L,Tc=new L,Lo=new L,Cc=new L,dr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sc.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Io),a=ki.dot(this.direction),c=-ki.dot(Io),l=ki.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let A=1/h;u*=A,f*=A,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sc).addScaledVector(Io,f),d}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),i=fi.dot(fi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,i,r){Tc.subVectors(t,e),Lo.subVectors(n,e),Cc.crossVectors(Tc,Lo);let o=this.direction.dot(Cc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);let c=a*this.direction.dot(Lo.crossVectors(ki,Lo));if(c<0)return null;let l=a*this.direction.dot(Tc.cross(ki));if(l<0||c+l>o)return null;let h=-a*ki.dot(Cc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,g,A,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,g,A,m)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,g,A,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=A,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,A=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-A*l,t[9]=-a*c,t[2]=A-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,A=l*u;t[0]=f+A*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=A+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,A=l*u;t[0]=f-A*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=A-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,A=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+A,t[1]=c*u,t[5]=A*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,A=a*l;t[0]=c*h,t[4]=A-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-A*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,A=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+A,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=A*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Pm)}lookAt(e,t,n){let i=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Hi.crossVectors(n,En),Hi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Hi.crossVectors(n,En)),Hi.normalize(),Do.crossVectors(En,Hi),i[0]=Hi.x,i[4]=Do.x,i[8]=En.x,i[1]=Hi.y,i[5]=Do.y,i[9]=En.y,i[2]=Hi.z,i[6]=Do.z,i[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],A=n[6],m=n[10],p=n[14],x=n[3],w=n[7],v=n[11],T=n[15],b=i[0],C=i[4],D=i[8],_=i[12],y=i[1],I=i[5],X=i[9],H=i[13],W=i[2],G=i[6],O=i[10],V=i[14],F=i[3],se=i[7],ce=i[11],he=i[15];return r[0]=o*b+a*y+c*W+l*F,r[4]=o*C+a*I+c*G+l*se,r[8]=o*D+a*X+c*O+l*ce,r[12]=o*_+a*H+c*V+l*he,r[1]=h*b+u*y+f*W+d*F,r[5]=h*C+u*I+f*G+d*se,r[9]=h*D+u*X+f*O+d*ce,r[13]=h*_+u*H+f*V+d*he,r[2]=g*b+A*y+m*W+p*F,r[6]=g*C+A*I+m*G+p*se,r[10]=g*D+A*X+m*O+p*ce,r[14]=g*_+A*H+m*V+p*he,r[3]=x*b+w*y+v*W+T*F,r[7]=x*C+w*I+v*G+T*se,r[11]=x*D+w*X+v*O+T*ce,r[15]=x*_+w*H+v*V+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],A=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+A*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],A=e[13],m=e[14],p=e[15],x=u*m*l-A*f*l+A*c*d-a*m*d-u*c*p+a*f*p,w=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*A*l-g*u*l+g*a*d-o*A*d-h*a*p+o*u*p,T=g*u*c-h*A*c-g*a*f+o*A*f+h*a*m-o*u*m,b=t*x+n*w+i*v+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=x*C,e[1]=(A*f*r-u*m*r-A*i*d+n*m*d+u*i*p-n*f*p)*C,e[2]=(a*m*r-A*c*r+A*i*l-n*m*l-a*i*p+n*c*p)*C,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*C,e[4]=w*C,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*C,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*C,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*C,e[8]=v*C,e[9]=(g*u*r-h*A*r-g*n*d+t*A*d+h*n*p-t*u*p)*C,e[10]=(o*A*r-g*a*r+g*n*l-t*A*l-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*C,e[12]=T*C,e[13]=(h*A*i-g*u*i+g*n*f-t*A*f-h*n*m+t*u*m)*C,e[14]=(g*a*i-o*A*i-g*n*c+t*A*c+o*n*m-t*a*m)*C,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,A=o*h,m=o*u,p=a*u,x=c*l,w=c*h,v=c*u,T=n.x,b=n.y,C=n.z;return i[0]=(1-(A+p))*T,i[1]=(d+v)*T,i[2]=(g-w)*T,i[3]=0,i[4]=(d-v)*b,i[5]=(1-(f+p))*b,i[6]=(m+x)*b,i[7]=0,i[8]=(g+w)*C,i[9]=(m-x)*C,i[10]=(1-(f+A))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ks.set(i[0],i[1],i[2]).length(),o=ks.set(i[4],i[5],i[6]).length(),a=ks.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Gn.copy(this);let l=1/r,h=1/o,u=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=yi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===yi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ua)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=yi){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*l,d=(n+i)*h,g,A;if(a===yi)g=(o+r)*u,A=-2*u;else if(a===ua)g=r*u,A=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=A,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new L,Gn=new He,Rm=new L(0,0,0),Pm=new L(1,1,1),Hi=new L,Do=new L,En=new L,nf=new He,sf=new tt,Un=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sf.setFromEuler(this),this.setFromQuaternion(sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Im=0,rf=new L,Hs=new tt,di=new He,Bo=new L,Ur=new L,Lm=new L,Dm=new tt,of=new L(1,0,0),af=new L(0,1,0),cf=new L(0,0,1),lf={type:"added"},Bm={type:"removed"},zs={type:"childadded",child:null},Rc={type:"childremoved",child:null},Bt=class s extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Un,n=new tt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new $e}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(of,e)}rotateY(e){return this.rotateOnAxis(af,e)}rotateZ(e){return this.rotateOnAxis(cf,e)}translateOnAxis(e,t){return rf.copy(e).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(of,e)}translateY(e){return this.translateOnAxis(af,e)}translateZ(e){return this.translateOnAxis(cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Ur,Bo,this.up):di.lookAt(Bo,Ur,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),Hs.setFromRotationMatrix(di),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Bt.DEFAULT_UP=new L(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new L,pi=new L,Pc=new L,mi=new L,Vs=new L,Gs=new L,hf=new L,Ic=new L,Lc=new L,Dc=new L,Bc=new dt,Uc=new dt,Nc=new dt,Gi=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qn.subVectors(e,t),i.cross(Qn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Qn.subVectors(i,t),pi.subVectors(n,t),Pc.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(pi),c=Qn.dot(Pc),l=pi.dot(pi),h=pi.dot(Pc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Bc.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),Bc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Nc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Bc,r.x),o.addScaledVector(Uc,r.y),o.addScaledVector(Nc,r.z),o}static isFrontFacing(e,t,n,i){return Qn.subVectors(n,t),pi.subVectors(e,t),Qn.cross(pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Qn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Vs.subVectors(i,n),Gs.subVectors(r,n),Ic.subVectors(e,n);let c=Vs.dot(Ic),l=Gs.dot(Ic);if(c<=0&&l<=0)return t.copy(n);Lc.subVectors(e,i);let h=Vs.dot(Lc),u=Gs.dot(Lc);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Vs,o);Dc.subVectors(e,r);let d=Vs.dot(Dc),g=Gs.dot(Dc);if(g>=0&&d<=g)return t.copy(r);let A=d*l-c*g;if(A<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Gs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return hf.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(hf,a);let p=1/(m+A+f);return o=A*p,a=f*p,t.copy(n).addScaledVector(Vs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Fc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=Lh(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fc(o,r,e+1/3),this.g=Fc(o,r,e),this.b=Fc(o,r,e-1/3)}return ht.toWorkingColorSpace(this,i),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ht.fromWorkingColorSpace(on.copy(this),e),Math.round(Xt(on.r*255,0,255))*65536+Math.round(Xt(on.g*255,0,255))*256+Math.round(Xt(on.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(on.copy(this),t);let n=on.r,i=on.g,r=on.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ft){ht.fromWorkingColorSpace(on.copy(this),e);let t=on.r,n=on.g,i=on.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Uo);let n=Kr(zi.h,Uo.h,t),i=Kr(zi.s,Uo.s,t),r=Kr(zi.l,Uo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new de;de.NAMES=bd;var Um=0,vn=class extends Yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Yn(),this.name="",this.blending=tr,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ot=class extends vn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new L,No=new xe,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kl&&(e.usage=this.usage),e}};var ma=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ga=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nm=0,Ln=new He,Oc=new Bt,Qs=new L,bn=new Bn,Nr=new Bn,Zt=new L,bt=class s extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(bn.min,Nr.min),bn.expandByPoint(Zt),Zt.addVectors(bn.max,Nr.max),bn.expandByPoint(Zt)):(bn.expandByPoint(Nr.min),bn.expandByPoint(Nr.max))}bn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Zt.fromBufferAttribute(a,l),c&&(Qs.fromBufferAttribute(e,l),Zt.add(Qs)),i=Math.max(i,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new L,c[D]=new L;let l=new L,h=new L,u=new L,f=new xe,d=new xe,g=new xe,A=new L,m=new L;function p(D,_,y){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(A.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[D].add(A),a[_].add(A),a[y].add(A),c[D].add(m),c[_].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let D=0,_=x.length;D<_;++D){let y=x[D],I=y.start,X=y.count;for(let H=I,W=I+X;H<W;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new L,v=new L,T=new L,b=new L;function C(D){T.fromBufferAttribute(i,D),b.copy(T);let _=a[D];w.copy(_),w.sub(T.multiplyScalar(T.dot(_))).normalize(),v.crossVectors(b,_);let I=v.dot(c[D])<0?-1:1;o.setXYZW(D,w.x,w.y,w.z,I)}for(let D=0,_=x.length;D<_;++D){let y=x[D],I=y.start,X=y.count;for(let H=I,W=I+X;H<W;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),A=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let A=0,m=c.length;A<m;A++){a.isInterleavedBufferAttribute?d=c[A]*a.data.stride+a.offset:d=c[A]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uf=new He,fs=new dr,Fo=new Sn,ff=new L,Oo=new L,ko=new L,Ho=new L,kc=new L,zo=new L,df=new L,Vo=new L,Ue=class extends Bt{constructor(e=new bt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(kc.fromBufferAttribute(u,e),o?zo.addScaledVector(kc,h):zo.addScaledVector(kc.sub(t),h))}t.add(zo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Fo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Fo,ff)===null||fs.origin.distanceToSquared(ff)>(e.far-e.near)**2))&&(uf.copy(r).invert(),fs.copy(e.ray).applyMatrix4(uf),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=w;v<T;v+=3){let b=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);i=Go(this,p,e,n,l,h,u,b,C,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let m=g,p=A;m<p;m+=3){let x=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);i=Go(this,o,e,n,l,h,u,x,w,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=w;v<T;v+=3){let b=v,C=v+1,D=v+2;i=Go(this,p,e,n,l,h,u,b,C,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),A=Math.min(c.count,d.start+d.count);for(let m=g,p=A;m<p;m+=3){let x=m,w=m+1,v=m+2;i=Go(this,o,e,n,l,h,u,x,w,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Fm(s,e,t,n,i,r,o,a){let c;if(e.side===$t?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===oi,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Vo);return l<t.near||l>t.far?null:{distance:l,point:Vo.clone(),object:s}}function Go(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Oo),s.getVertexPosition(c,ko),s.getVertexPosition(l,Ho);let h=Fm(s,e,t,n,Oo,ko,Ho,df);if(h){let u=new L;Gi.getBarycoord(df,Oo,ko,Ho,u),i&&(h.uv=Gi.getInterpolatedAttribute(i,a,c,l,u,new xe)),r&&(h.uv1=Gi.getInterpolatedAttribute(r,a,c,l,u,new xe)),o&&(h.normal=Gi.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};Gi.getNormal(Oo,ko,Ho,f.normal),h.face=f,h.barycoord=u}return h}var Tn=class s extends bt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function g(A,m,p,x,w,v,T,b,C,D,_){let y=v/C,I=T/D,X=v/2,H=T/2,W=b/2,G=C+1,O=D+1,V=0,F=0,se=new L;for(let ce=0;ce<O;ce++){let he=ce*I-H;for(let Ae=0;Ae<G;Ae++){let Ve=Ae*y-X;se[A]=Ve*x,se[m]=he*w,se[p]=W,l.push(se.x,se.y,se.z),se[A]=0,se[m]=0,se[p]=b>0?1:-1,h.push(se.x,se.y,se.z),u.push(Ae/C),u.push(1-ce/D),V+=1}}for(let ce=0;ce<D;ce++)for(let he=0;he<C;he++){let Ae=f+he+G*ce,Ve=f+he+G*(ce+1),Z=f+(he+1)+G*(ce+1),oe=f+(he+1)+G*ce;c.push(Ae,Ve,oe),c.push(Ve,Z,oe),F+=6}a.addGroup(d,F,_),d+=F,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(s){let e={};for(let t=0;t<s.length;t++){let n=pr(s[t]);for(let i in n)e[i]=n[i]}return e}function Om(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Sd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var km={clone:pr,merge:pn},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends vn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Aa=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new L,pf=new xe,mf=new xe,Wt=class extends Aa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,pf,mf),t.subVectors(mf,pf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=-90,Ws=1,Gl=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(Xs,Ws,e,t);i.layers=this.layers,this.add(i);let r=new Wt(Xs,Ws,e,t);r.layers=this.layers,this.add(r);let o=new Wt(Xs,Ws,e,t);o.layers=this.layers,this.add(o);let a=new Wt(Xs,Ws,e,t);a.layers=this.layers,this.add(a);let c=new Wt(Xs,Ws,e,t);c.layers=this.layers,this.add(c);let l=new Wt(Xs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},va=class extends en{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:or,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ql=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new va(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:An}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Tn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Xi});r.uniforms.tEquirect.value=t;let o=new Ue(i,r),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=An),new Gl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Hc=new L,Vm=new L,Gm=new $e,vi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Hc.subVectors(n,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gm.getNormalMatrix(e),i=this.coplanarPoint(Hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new Sn,Qo=new L,to=class{constructor(e=new vi,t=new vi,n=new vi,i=new vi,r=new vi,o=new vi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],A=i[10],m=i[11],p=i[12],x=i[13],w=i[14],v=i[15];if(n[0].setComponents(c-r,f-l,m-d,v-p).normalize(),n[1].setComponents(c+r,f+l,m+d,v+p).normalize(),n[2].setComponents(c+o,f+h,m+g,v+x).normalize(),n[3].setComponents(c-o,f-h,m-g,v-x).normalize(),n[4].setComponents(c-a,f-u,m-A,v-w).normalize(),t===yi)n[5].setComponents(c+a,f+u,m+A,v+w).normalize();else if(t===ua)n[5].setComponents(a,u,A,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Qo.x=i.normal.x>0?e.max.x:e.min.x,Qo.y=i.normal.y>0?e.max.y:e.min.y,Qo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Td(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qm(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],A=u[d];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++f,u[f]=A)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let A=u[d];s.bufferSubData(l,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Yt=class s extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],A=[],m=[];for(let p=0;p<h;p++){let x=p*f-o;for(let w=0;w<l;w++){let v=w*u-r;g.push(v,-x,0),A.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let w=x+l*p,v=x+l*(p+1),T=x+1+l*(p+1),b=x+1+l*p;d.push(w,v,b),d.push(v,T,b)}this.setIndex(d),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(A,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ng=`uniform bool receiveShadow;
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
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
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
#endif`,Gg=`struct PhysicalMaterial {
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
}`,Qg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R0=`float getShadowMask() {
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
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,eA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nA=`uniform float scale;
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
}`,iA=`uniform vec3 diffuse;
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
}`,sA=`#include <common>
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
}`,rA=`uniform vec3 diffuse;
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
}`,oA=`#define LAMBERT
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
}`,aA=`#define LAMBERT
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
}`,cA=`#define MATCAP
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
}`,lA=`#define MATCAP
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
}`,hA=`#define NORMAL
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
}`,uA=`#define NORMAL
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
}`,fA=`#define PHONG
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
}`,dA=`#define PHONG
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
}`,pA=`#define STANDARD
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
}`,mA=`#define STANDARD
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
}`,gA=`#define TOON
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
}`,AA=`#define TOON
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
}`,vA=`uniform float size;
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
}`,xA=`uniform vec3 diffuse;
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
}`,yA=`#include <common>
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
}`,_A=`uniform vec3 color;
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
}`,MA=`uniform float rotation;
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
}`,wA=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Xm,alphahash_pars_fragment:Wm,alphamap_fragment:Ym,alphamap_pars_fragment:Km,alphatest_fragment:Jm,alphatest_pars_fragment:qm,aomap_fragment:jm,aomap_pars_fragment:Zm,batching_pars_vertex:$m,batching_vertex:eg,begin_vertex:tg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:cg,clipping_planes_vertex:lg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:fg,color_vertex:dg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:Ag,displacementmap_vertex:vg,emissivemap_fragment:xg,emissivemap_pars_fragment:yg,colorspace_fragment:_g,colorspace_pars_fragment:Mg,envmap_fragment:wg,envmap_common_pars_fragment:Eg,envmap_pars_fragment:bg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Fg,envmap_vertex:Tg,fog_vertex:Cg,fog_pars_vertex:Rg,fog_fragment:Pg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Ng,lights_toon_fragment:Og,lights_toon_pars_fragment:kg,lights_phong_fragment:Hg,lights_phong_pars_fragment:zg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Qg,lights_fragment_maps:Xg,lights_fragment_end:Wg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:qg,map_fragment:jg,map_pars_fragment:Zg,map_particle_fragment:$g,map_particle_pars_fragment:e0,metalnessmap_fragment:t0,metalnessmap_pars_fragment:n0,morphinstance_vertex:i0,morphcolor_vertex:s0,morphnormal_vertex:r0,morphtarget_pars_vertex:o0,morphtarget_vertex:a0,normal_fragment_begin:c0,normal_fragment_maps:l0,normal_pars_fragment:h0,normal_pars_vertex:u0,normal_vertex:f0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:A0,opaque_fragment:v0,packing:x0,premultiplied_alpha_fragment:y0,project_vertex:_0,dithering_fragment:M0,dithering_pars_fragment:w0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:T0,shadowmap_vertex:C0,shadowmask_pars_fragment:R0,skinbase_vertex:P0,skinning_pars_vertex:I0,skinning_vertex:L0,skinnormal_vertex:D0,specularmap_fragment:B0,specularmap_pars_fragment:U0,tonemapping_fragment:N0,tonemapping_pars_fragment:F0,transmission_fragment:O0,transmission_pars_fragment:k0,uv_pars_fragment:H0,uv_pars_vertex:z0,uv_vertex:V0,worldpos_vertex:G0,background_vert:Q0,background_frag:X0,backgroundCube_vert:W0,backgroundCube_frag:Y0,cube_vert:K0,cube_frag:J0,depth_vert:q0,depth_frag:j0,distanceRGBA_vert:Z0,distanceRGBA_frag:$0,equirect_vert:eA,equirect_frag:tA,linedashed_vert:nA,linedashed_frag:iA,meshbasic_vert:sA,meshbasic_frag:rA,meshlambert_vert:oA,meshlambert_frag:aA,meshmatcap_vert:cA,meshmatcap_frag:lA,meshnormal_vert:hA,meshnormal_frag:uA,meshphong_vert:fA,meshphong_frag:dA,meshphysical_vert:pA,meshphysical_frag:mA,meshtoon_vert:gA,meshtoon_frag:AA,points_vert:vA,points_frag:xA,shadow_vert:yA,shadow_frag:_A,sprite_vert:MA,sprite_frag:wA},ge={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},si={basic:{uniforms:pn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:pn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new de(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:pn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:pn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:pn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new de(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:pn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:pn([ge.points,ge.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:pn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:pn([ge.common,ge.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:pn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:pn([ge.sprite,ge.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:pn([ge.common,ge.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:pn([ge.lights,ge.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};si.physical={uniforms:pn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Xo={r:0,b:0,g:0},ps=new Un,EA=new He;function bA(s,e,t,n,i,r,o){let a=new de(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(x){let w=x.isScene===!0?x.background:null;return w&&w.isTexture&&(w=(x.backgroundBlurriness>0?t:e).get(w)),w}function A(x){let w=!1,v=g(x);v===null?p(a,c):v&&v.isColor&&(p(v,1),w=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,w){let v=g(w);v&&(v.isCubeTexture||v.mapping===za)?(h===void 0&&(h=new Ue(new Tn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:pr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ps.copy(w.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(EA.makeRotationFromEuler(ps)),h.material.toneMapped=ht.getTransfer(v.colorSpace)!==Mt,(u!==v||f!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ue(new Yt(2,2),new xn({name:"BackgroundMaterial",uniforms:pr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ht.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,w){x.getRGB(Xo,Sd(s)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:A,addToRenderList:m}}function SA(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(y,I,X,H,W){let G=!1,O=u(H,X,I);r!==O&&(r=O,l(r.object)),G=d(y,H,X,W),G&&g(y,H,X,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(y,I,X,H),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,I,X){let H=X.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let G=W[I.id];G===void 0&&(G={},W[I.id]=G);let O=G[H];return O===void 0&&(O=f(c()),G[H]=O),O}function f(y){let I=[],X=[],H=[];for(let W=0;W<t;W++)I[W]=0,X[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:X,attributeDivisors:H,object:y,attributes:{},index:null}}function d(y,I,X,H){let W=r.attributes,G=I.attributes,O=0,V=X.getAttributes();for(let F in V)if(V[F].location>=0){let ce=W[F],he=G[F];if(he===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(he=y.instanceColor)),ce===void 0||ce.attribute!==he||he&&ce.data!==he.data)return!0;O++}return r.attributesNum!==O||r.index!==H}function g(y,I,X,H){let W={},G=I.attributes,O=0,V=X.getAttributes();for(let F in V)if(V[F].location>=0){let ce=G[F];ce===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor));let he={};he.attribute=ce,ce&&ce.data&&(he.data=ce.data),W[F]=he,O++}r.attributes=W,r.attributesNum=O,r.index=H}function A(){let y=r.newAttributes;for(let I=0,X=y.length;I<X;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let X=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;X[y]=1,H[y]===0&&(s.enableVertexAttribArray(y),H[y]=1),W[y]!==I&&(s.vertexAttribDivisor(y,I),W[y]=I)}function x(){let y=r.newAttributes,I=r.enabledAttributes;for(let X=0,H=I.length;X<H;X++)I[X]!==y[X]&&(s.disableVertexAttribArray(X),I[X]=0)}function w(y,I,X,H,W,G,O){O===!0?s.vertexAttribIPointer(y,I,X,W,G):s.vertexAttribPointer(y,I,X,H,W,G)}function v(y,I,X,H){A();let W=H.attributes,G=X.getAttributes(),O=I.defaultAttributeValues;for(let V in G){let F=G[V];if(F.location>=0){let se=W[V];if(se===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),se!==void 0){let ce=se.normalized,he=se.itemSize,Ae=e.get(se);if(Ae===void 0)continue;let Ve=Ae.buffer,Z=Ae.type,oe=Ae.bytesPerElement,fe=Z===s.INT||Z===s.UNSIGNED_INT||se.gpuType===bh;if(se.isInterleavedBufferAttribute){let $=se.data,ye=$.stride,Le=se.offset;if($.isInstancedInterleavedBuffer){for(let We=0;We<F.locationSize;We++)p(F.location+We,$.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let We=0;We<F.locationSize;We++)m(F.location+We);s.bindBuffer(s.ARRAY_BUFFER,Ve);for(let We=0;We<F.locationSize;We++)w(F.location+We,he/F.locationSize,Z,ce,ye*oe,(Le+he/F.locationSize*We)*oe,fe)}else{if(se.isInstancedBufferAttribute){for(let $=0;$<F.locationSize;$++)p(F.location+$,se.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let $=0;$<F.locationSize;$++)m(F.location+$);s.bindBuffer(s.ARRAY_BUFFER,Ve);for(let $=0;$<F.locationSize;$++)w(F.location+$,he/F.locationSize,Z,ce,he*oe,he/F.locationSize*$*oe,fe)}}else if(O!==void 0){let ce=O[V];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(F.location,ce);break;case 3:s.vertexAttrib3fv(F.location,ce);break;case 4:s.vertexAttrib4fv(F.location,ce);break;default:s.vertexAttrib1fv(F.location,ce)}}}}x()}function T(){D();for(let y in n){let I=n[y];for(let X in I){let H=I[X];for(let W in H)h(H[W].object),delete H[W];delete I[X]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let X in I){let H=I[X];for(let W in H)h(H[W].object),delete H[W];delete I[X]}delete n[y.id]}function C(y){for(let I in n){let X=n[I];if(X[y.id]===void 0)continue;let H=X[y.id];for(let W in H)h(H[W].object),delete H[W];delete X[y.id]}}function D(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:A,enableAttribute:m,disableUnusedAttributes:x}}function TA(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let A=0;A<u;A++)g+=h[A]*f[A];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function CA(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Dn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===ao&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==wi&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!D)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:T,maxSamples:b}}function RA(s){let e=this,t=null,n=0,i=!1,r=!1,o=new vi,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,A=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,w=x*4,v=p.clippingState||null;c.value=v,v=h(g,f,w,d);for(let T=0;T!==w;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let A=u!==null?u.length:0,m=null;if(A!==0){if(m=c.value,g!==!0||m===null){let p=d+A*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,v=d;w!==A;++w,v+=4)o.copy(u[w]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}function PA(s){let e=new WeakMap;function t(o,a){return a===ul?o.mapping=or:a===fl&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ul||a===fl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ql(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var mr=class extends Aa{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},er=4,gf=[.125,.215,.35,.446,.526,.582],vs=20,zc=new mr,Af=new de,Vc=null,Gc=0,Qc=0,Xc=!1,gs=(1+Math.sqrt(5))/2,Ys=1/gs,vf=[new L(-gs,Ys,0),new L(gs,Ys,0),new L(-Ys,0,gs),new L(Ys,0,gs),new L(0,gs,-Ys),new L(0,gs,Ys),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vc,Gc,Qc),this._renderer.xr.enabled=Xc,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:ao,format:Dn,colorSpace:ln,depthBuffer:!1},i=xf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=IA(r)),this._blurMaterial=LA(r,e,t)}return i}_compileMaterial(e){let t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,zc)}_sceneToCubeUV(e,t,n,i){let a=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Af),h.toneMapping=Wi,h.autoClear=!1;let d=new Ot({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),g=new Ue(new Tn,d),A=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,A=!0):(d.color.copy(Af),A=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;Wo(i,x*w,p>2?w:0,w,w),h.setRenderTarget(i),A&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===or||e.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Wo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,zc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vf[(i-r-1)%vf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ue(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),A=r/g,m=isFinite(r)?1+Math.floor(h*A):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let p=[],x=0;for(let C=0;C<vs;++C){let D=C/A,_=Math.exp(-D*D/2);p.push(_),C===0?x+=_:C<m&&(x+=2*_)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let v=this._sizeLods[i],T=3*v*(i>w-er?i-w+er:0),b=4*(this._cubeSize-v);Wo(t,T,b,3*v,2*v),c.setRenderTarget(t),c.render(u,zc)}};function IA(s){let e=[],t=[],n=[],i=s,r=s-er+1+gf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-er?c=gf[o-s+er-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,A=3,m=2,p=1,x=new Float32Array(A*g*d),w=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let b=0;b<d;b++){let C=b%3*2/3-1,D=b>2?0:-1,_=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];x.set(_,A*g*b),w.set(f,m*g*b);let y=[b,b,b,b,b,b];v.set(y,p*g*b)}let T=new bt;T.setAttribute("position",new wt(x,A)),T.setAttribute("uv",new wt(w,m)),T.setAttribute("faceIndex",new wt(v,p)),e.push(T),i>er&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xf(s,e,t){let n=new Ei(s,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function LA(s,e,t){let n=new Float32Array(vs),i=new L(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function yf(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function _f(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function DA(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ul||c===fl,h=c===or||c===ar;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new xa(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new xa(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function BA(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Qr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function UA(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let A=f.morphAttributes[g];for(let m=0,p=A.length;m<p;m++)e.remove(A[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let A=d[g];for(let m=0,p=A.length;m<p;m++)e.update(A[m],s.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,A=0;if(d!==null){let x=d.array;A=d.version;for(let w=0,v=x.length;w<v;w+=3){let T=x[w+0],b=x[w+1],C=x[w+2];f.push(T,b,b,C,C,T)}}else if(g!==void 0){let x=g.array;A=g.version;for(let w=0,v=x.length/3-1;w<v;w+=3){let T=w+0,b=w+1,C=w+2;f.push(T,b,b,C,C,T)}}else return;let m=new(Ed(f)?ga:ma)(f,1);m.version=A;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function NA(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,A){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],A[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,A,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*A[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function FA(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function OA(s,e,t){let n=new WeakMap,i=new dt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),A===!0&&(w=3);let v=a.attributes.position.count*w,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*T*4*u),C=new da(b,v,T,u);C.type=Wn,C.needsUpdate=!0;let D=w*4;for(let y=0;y<u;y++){let I=m[y],X=p[y],H=x[y],W=v*T*4*y;for(let G=0;G<I.count;G++){let O=G*D;d===!0&&(i.fromBufferAttribute(I,G),b[W+O+0]=i.x,b[W+O+1]=i.y,b[W+O+2]=i.z,b[W+O+3]=0),g===!0&&(i.fromBufferAttribute(X,G),b[W+O+4]=i.x,b[W+O+5]=i.y,b[W+O+6]=i.z,b[W+O+7]=0),A===!0&&(i.fromBufferAttribute(H,G),b[W+O+8]=i.x,b[W+O+9]=i.y,b[W+O+10]=i.z,b[W+O+11]=H.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new xe(v,T)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let A=0;A<l.length;A++)d+=l[A];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function kA(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ya=class extends en{constructor(e,t,n,i,r,o,a,c,l,h=nr){if(h!==nr&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===nr&&(n=xs),n===void 0&&h===lr&&(n=cr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cd=new en,Mf=new ya(1,1),Rd=new da,Pd=new Vl,Id=new va,wf=[],Ef=[],bf=new Float32Array(16),Sf=new Float32Array(9),Tf=new Float32Array(4);function yr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=wf[i];if(r===void 0&&(r=new Float32Array(i),wf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Kt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qa(s,e){let t=Ef[e];t===void 0&&(t=new Int32Array(e),Ef[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function HA(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function zA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2fv(this.addr,e),Jt(t,e)}}function VA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;s.uniform3fv(this.addr,e),Jt(t,e)}}function GA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4fv(this.addr,e),Jt(t,e)}}function QA(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Tf.set(n),s.uniformMatrix2fv(this.addr,!1,Tf),Jt(t,n)}}function XA(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Sf.set(n),s.uniformMatrix3fv(this.addr,!1,Sf),Jt(t,n)}}function WA(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;bf.set(n),s.uniformMatrix4fv(this.addr,!1,bf),Jt(t,n)}}function YA(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function KA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2iv(this.addr,e),Jt(t,e)}}function JA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3iv(this.addr,e),Jt(t,e)}}function qA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4iv(this.addr,e),Jt(t,e)}}function jA(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ZA(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;s.uniform2uiv(this.addr,e),Jt(t,e)}}function $A(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;s.uniform3uiv(this.addr,e),Jt(t,e)}}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;s.uniform4uiv(this.addr,e),Jt(t,e)}}function tv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Mf.compareFunction=Md,r=Mf):r=Cd,t.setTexture2D(e||r,i)}function nv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Pd,i)}function iv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Id,i)}function sv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Rd,i)}function rv(s){switch(s){case 5126:return HA;case 35664:return zA;case 35665:return VA;case 35666:return GA;case 35674:return QA;case 35675:return XA;case 35676:return WA;case 5124:case 35670:return YA;case 35667:case 35671:return KA;case 35668:case 35672:return JA;case 35669:case 35673:return qA;case 5125:return jA;case 36294:return ZA;case 36295:return $A;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}function ov(s,e){s.uniform1fv(this.addr,e)}function av(s,e){let t=yr(e,this.size,2);s.uniform2fv(this.addr,t)}function cv(s,e){let t=yr(e,this.size,3);s.uniform3fv(this.addr,t)}function lv(s,e){let t=yr(e,this.size,4);s.uniform4fv(this.addr,t)}function hv(s,e){let t=yr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function uv(s,e){let t=yr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fv(s,e){let t=yr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function dv(s,e){s.uniform1iv(this.addr,e)}function pv(s,e){s.uniform2iv(this.addr,e)}function mv(s,e){s.uniform3iv(this.addr,e)}function gv(s,e){s.uniform4iv(this.addr,e)}function Av(s,e){s.uniform1uiv(this.addr,e)}function vv(s,e){s.uniform2uiv(this.addr,e)}function xv(s,e){s.uniform3uiv(this.addr,e)}function yv(s,e){s.uniform4uiv(this.addr,e)}function _v(s,e,t){let n=this.cache,i=e.length,r=Qa(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Cd,r[o])}function Mv(s,e,t){let n=this.cache,i=e.length,r=Qa(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Pd,r[o])}function wv(s,e,t){let n=this.cache,i=e.length,r=Qa(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Id,r[o])}function Ev(s,e,t){let n=this.cache,i=e.length,r=Qa(t,i);Kt(n,r)||(s.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Rd,r[o])}function bv(s){switch(s){case 5126:return ov;case 35664:return av;case 35665:return cv;case 35666:return lv;case 35674:return hv;case 35675:return uv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return Av;case 36294:return vv;case 36295:return xv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return wv;case 36289:case 36303:case 36311:case 36292:return Ev}}var Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rv(t.type)}},Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function Cf(s,e){s.seq.push(e),s.map[e.id]=e}function Sv(s,e,t){let n=s.name,i=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),o=Wc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Cf(t,l===void 0?new Xl(a,s,e):new Wl(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Yl(a),Cf(t,u)),t=u}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Sv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Rf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Tv=37297,Cv=0;function Rv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Pf=new $e;function Pv(s){ht._getMatrix(Pf,ht.workingColorSpace,s);let e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(s)){case Ga:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function If(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Rv(s.getShaderSource(e),o)}else return i}function Iv(s,e){let t=Pv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lv(s,e){let t;switch(e){case Vp:t="Linear";break;case Gp:t="Reinhard";break;case Qp:t="Cineon";break;case wh:t="ACESFilmic";break;case Wp:t="AgX";break;case Yp:t="Neutral";break;case Xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yo=new L;function Dv(){ht.getLuminanceCoefficients(Yo);let s=Yo.x.toFixed(4),e=Yo.y.toFixed(4),t=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Uv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Xr(s){return s!==""}function Lf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Df(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(s){return s.replace(Fv,kv)}var Ov=new Map;function kv(s,e){let t=et[e];if(t===void 0){let n=Ov.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kl(t)}var Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(s){return s.replace(Hv,zv)}function zv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Uf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Vv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Gv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case or:case ar:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function Xv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ld:e="ENVMAP_BLENDING_MULTIPLY";break;case Hp:e="ENVMAP_BLENDING_MIX";break;case zp:e="ENVMAP_BLENDING_ADD";break}return e}function Wv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Yv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Vv(t),l=Gv(t),h=Qv(t),u=Xv(t),f=Wv(t),d=Bv(t),g=Uv(r),A=i.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(m=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?et.tonemapping_pars_fragment:"",t.toneMapping!==Wi?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Iv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=Kl(o),o=Lf(o,t),o=Df(o,t),a=Kl(a),a=Lf(a,t),a=Df(a,t),o=Bf(o),a=Bf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=x+m+o,v=x+p+a,T=Rf(i,i.VERTEX_SHADER,w),b=Rf(i,i.FRAGMENT_SHADER,v);i.attachShader(A,T),i.attachShader(A,b),t.index0AttributeName!==void 0?i.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(A,0,"position"),i.linkProgram(A);function C(I){if(s.debug.checkShaderErrors){let X=i.getProgramInfoLog(A).trim(),H=i.getShaderInfoLog(T).trim(),W=i.getShaderInfoLog(b).trim(),G=!0,O=!0;if(i.getProgramParameter(A,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,A,T,b);else{let V=If(i,T,"vertex"),F=If(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(A,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+V+`
`+F)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||W==="")&&(O=!1);O&&(I.diagnostics={runnable:G,programLog:X,vertexShader:{log:H,prefix:m},fragmentShader:{log:W,prefix:p}})}i.deleteShader(T),i.deleteShader(b),D=new sr(i,A),_=Nv(i,A)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(A,Tv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cv++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=T,this.fragmentShader=b,this}var Kv=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ql(e),t.set(e,n)),n}},ql=class{constructor(e){this.id=Kv++,this.code=e,this.usedTimes=0}};function Jv(s,e,t,n,i,r,o){let a=new pa,c=new Jl,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,I,X,H){let W=X.fog,G=H.geometry,O=_.isMeshStandardMaterial?X.environment:null,V=(_.isMeshStandardMaterial?t:e).get(_.envMap||O),F=V&&V.mapping===za?V.image.height:null,se=g[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let ce=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,he=ce!==void 0?ce.length:0,Ae=0;G.morphAttributes.position!==void 0&&(Ae=1),G.morphAttributes.normal!==void 0&&(Ae=2),G.morphAttributes.color!==void 0&&(Ae=3);let Ve,Z,oe,fe;if(se){let pt=si[se];Ve=pt.vertexShader,Z=pt.fragmentShader}else Ve=_.vertexShader,Z=_.fragmentShader,c.update(_),oe=c.getVertexShaderID(_),fe=c.getFragmentShaderID(_);let $=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),Le=H.isInstancedMesh===!0,We=H.isBatchedMesh===!0,yt=!!_.map,ct=!!_.matcap,Tt=!!V,z=!!_.aoMap,mn=!!_.lightMap,lt=!!_.bumpMap,Je=!!_.normalMap,Fe=!!_.displacementMap,At=!!_.emissiveMap,Ne=!!_.metalnessMap,R=!!_.roughnessMap,M=_.anisotropy>0,Y=_.clearcoat>0,te=_.dispersion>0,re=_.iridescence>0,ee=_.sheen>0,Re=_.transmission>0,me=M&&!!_.anisotropyMap,we=Y&&!!_.clearcoatMap,nt=Y&&!!_.clearcoatNormalMap,ae=Y&&!!_.clearcoatRoughnessMap,Me=re&&!!_.iridescenceMap,Oe=re&&!!_.iridescenceThicknessMap,Ge=ee&&!!_.sheenColorMap,be=ee&&!!_.sheenRoughnessMap,it=!!_.specularMap,Ze=!!_.specularColorMap,vt=!!_.specularIntensityMap,B=Re&&!!_.transmissionMap,ue=Re&&!!_.thicknessMap,j=!!_.gradientMap,ne=!!_.alphaMap,_e=_.alphaTest>0,ve=!!_.alphaHash,qe=!!_.extensions,It=Wi;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(It=s.toneMapping);let Gt={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:Ve,fragmentShader:Z,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:fe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:We,batchingColor:We&&H._colorsTexture!==null,instancing:Le,instancingColor:Le&&H.instanceColor!==null,instancingMorph:Le&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ln,alphaToCoverage:!!_.alphaToCoverage,map:yt,matcap:ct,envMap:Tt,envMapMode:Tt&&V.mapping,envMapCubeUVHeight:F,aoMap:z,lightMap:mn,bumpMap:lt,normalMap:Je,displacementMap:f&&Fe,emissiveMap:At,normalMapObjectSpace:Je&&_.normalMapType===Zp,normalMapTangentSpace:Je&&_.normalMapType===_d,metalnessMap:Ne,roughnessMap:R,anisotropy:M,anisotropyMap:me,clearcoat:Y,clearcoatMap:we,clearcoatNormalMap:nt,clearcoatRoughnessMap:ae,dispersion:te,iridescence:re,iridescenceMap:Me,iridescenceThicknessMap:Oe,sheen:ee,sheenColorMap:Ge,sheenRoughnessMap:be,specularMap:it,specularColorMap:Ze,specularIntensityMap:vt,transmission:Re,transmissionMap:B,thicknessMap:ue,gradientMap:j,opaque:_.transparent===!1&&_.blending===tr&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:_e,alphaHash:ve,combine:_.combine,mapUv:yt&&A(_.map.channel),aoMapUv:z&&A(_.aoMap.channel),lightMapUv:mn&&A(_.lightMap.channel),bumpMapUv:lt&&A(_.bumpMap.channel),normalMapUv:Je&&A(_.normalMap.channel),displacementMapUv:Fe&&A(_.displacementMap.channel),emissiveMapUv:At&&A(_.emissiveMap.channel),metalnessMapUv:Ne&&A(_.metalnessMap.channel),roughnessMapUv:R&&A(_.roughnessMap.channel),anisotropyMapUv:me&&A(_.anisotropyMap.channel),clearcoatMapUv:we&&A(_.clearcoatMap.channel),clearcoatNormalMapUv:nt&&A(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&A(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&A(_.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&A(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&A(_.sheenColorMap.channel),sheenRoughnessMapUv:be&&A(_.sheenRoughnessMap.channel),specularMapUv:it&&A(_.specularMap.channel),specularColorMapUv:Ze&&A(_.specularColorMap.channel),specularIntensityMapUv:vt&&A(_.specularIntensityMap.channel),transmissionMapUv:B&&A(_.transmissionMap.channel),thicknessMapUv:ue&&A(_.thicknessMap.channel),alphaMapUv:ne&&A(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Je||M),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(yt||ne),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ye,skinning:H.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ae,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:yt&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:At&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ut,flipSided:_.side===$t,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)y.push(I),y.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(x(y,_),w(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function x(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function w(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let y=g[_.type],I;if(y){let X=si[y];I=km.clone(X.uniforms)}else I=_.uniforms;return I}function T(_,y){let I;for(let X=0,H=h.length;X<H;X++){let W=h[X];if(W.cacheKey===y){I=W,++I.usedTimes;break}}return I===void 0&&(I=new Yv(s,y,_,r),h.push(I)),I}function b(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function C(_){c.remove(_)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:h,dispose:D}}function qv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function jv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Nf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ff(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,A,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:A,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=A,p.group=m),e++,p}function a(u,f,d,g,A,m){let p=o(u,f,d,g,A,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,g,A,m){let p=o(u,f,d,g,A,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||jv),n.length>1&&n.sort(f||Nf),i.length>1&&i.sort(f||Nf)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Zv(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ff,s.set(n,[o])):i>=r.length?(o=new Ff,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function $v(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new de};break;case"SpotLight":t={position:new L,direction:new L,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new de,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new de,groundColor:new de};break;case"RectAreaLight":t={color:new de,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function ex(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var tx=0;function nx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ix(s){let e=new $v,t=ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new He,o=new He;function a(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,A=0,m=0,p=0,x=0,w=0,v=0,T=0,b=0,C=0;l.sort(nx);for(let _=0,y=l.length;_<y;_++){let I=l[_],X=I.color,H=I.intensity,W=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=X.r*H,u+=X.g*H,f+=X.b*H;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],H);C++}else if(I.isDirectionalLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,F=t.get(I);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=I.shadow.matrix,x++}n.directional[d]=O,d++}else if(I.isSpotLight){let O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(X).multiplyScalar(H),O.distance=W,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[A]=O;let V=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,V.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[A]=V.matrix,I.castShadow){let F=t.get(I);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,n.spotShadow[A]=F,n.spotShadowMap[A]=G,v++}A++}else if(I.isRectAreaLight){let O=e.get(I);O.color.copy(X).multiplyScalar(H),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=O,m++}else if(I.isPointLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let V=I.shadow,F=t.get(I);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=O,g++}else if(I.isHemisphereLight){let O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(H),O.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==A||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==x||D.numPointShadows!==w||D.numSpotShadows!==v||D.numSpotMaps!==T||D.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=A,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,D.directionalLength=d,D.pointLength=g,D.spotLength=A,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=x,D.numPointShadows=w,D.numSpotShadows=v,D.numSpotMaps=T,D.numLightProbes=C,n.version=tx++)}function c(l,h){let u=0,f=0,d=0,g=0,A=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let w=l[p];if(w.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(w.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let v=n.hemi[A];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),A++}}}return{setup:a,setupView:c,state:n}}function Of(s){let e=new ix(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function sx(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Of(s),e.set(i,[a])):r>=o.length?(a=new Of(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jl=class extends vn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zl=class extends vn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`;function ax(s,e,t){let n=new to,i=new xe,r=new xe,o=new dt,a=new jl({depthPacking:jp}),c=new Zl,l={},h=t.maxTextureSize,u={[oi]:$t,[$t]:oi,[Ut]:Ut},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:rx,fragmentShader:ox}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ue(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cd;let p=this.type;this.render=function(b,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let _=s.getRenderTarget(),y=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),X=s.state;X.setBlending(Xi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let H=p!==Ai&&this.type===Ai,W=p===Ai&&this.type!==Ai;for(let G=0,O=b.length;G<O;G++){let V=b[G],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let se=F.getFrameExtents();if(i.multiply(se),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/se.x),i.x=r.x*se.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/se.y),i.y=r.y*se.y,F.mapSize.y=r.y)),F.map===null||H===!0||W===!0){let he=this.type!==Ai?{minFilter:cn,magFilter:cn}:{};F.map!==null&&F.map.dispose(),F.map=new Ei(i.x,i.y,he),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let ce=F.getViewportCount();for(let he=0;he<ce;he++){let Ae=F.getViewport(he);o.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),X.viewport(o),F.updateMatrices(V,he),n=F.getFrustum(),v(C,D,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===Ai&&x(F,D),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(_,y,I)};function x(b,C){let D=e.update(A);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ei(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(C,null,D,f,A,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(C,null,D,d,A,null)}function w(b,C,D,_){let y=null,I=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)y=I;else if(y=D.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let X=y.uuid,H=C.uuid,W=l[X];W===void 0&&(W={},l[X]=W);let G=W[H];G===void 0&&(G=y.clone(),W[H]=G,C.addEventListener("dispose",T)),y=G}if(y.visible=C.visible,y.wireframe=C.wireframe,_===Ai?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let X=s.properties.get(y);X.light=D}return y}function v(b,C,D,_,y){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Ai)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);let H=e.update(b),W=b.material;if(Array.isArray(W)){let G=H.groups;for(let O=0,V=G.length;O<V;O++){let F=G[O],se=W[F.materialIndex];if(se&&se.visible){let ce=w(b,se,_,y);b.onBeforeShadow(s,b,C,D,H,ce,F),s.renderBufferDirect(D,null,H,ce,b,F),b.onAfterShadow(s,b,C,D,H,ce,F)}}}else if(W.visible){let G=w(b,W,_,y);b.onBeforeShadow(s,b,C,D,H,G,null),s.renderBufferDirect(D,null,H,G,b,null),b.onAfterShadow(s,b,C,D,H,G,null)}}let X=b.children;for(let H=0,W=X.length;H<W;H++)v(X[H],C,D,_,y)}function T(b){b.target.removeEventListener("dispose",T);for(let D in l){let _=l[D],y=b.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var cx={[sl]:rl,[ol]:ll,[al]:hl,[rr]:cl,[rl]:sl,[ll]:ol,[hl]:al,[cl]:rr};function lx(s,e){function t(){let B=!1,ue=new dt,j=null,ne=new dt(0,0,0,0);return{setMask:function(_e){j!==_e&&!B&&(s.colorMask(_e,_e,_e,_e),j=_e)},setLocked:function(_e){B=_e},setClear:function(_e,ve,qe,It,Gt){Gt===!0&&(_e*=It,ve*=It,qe*=It),ue.set(_e,ve,qe,It),ne.equals(ue)===!1&&(s.clearColor(_e,ve,qe,It),ne.copy(ue))},reset:function(){B=!1,j=null,ne.set(-1,0,0,0)}}}function n(){let B=!1,ue=!1,j=null,ne=null,_e=null;return{setReversed:function(ve){if(ue!==ve){let qe=e.get("EXT_clip_control");ue?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let It=_e;_e=null,this.setClear(It)}ue=ve},getReversed:function(){return ue},setTest:function(ve){ve?$(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(ve){j!==ve&&!B&&(s.depthMask(ve),j=ve)},setFunc:function(ve){if(ue&&(ve=cx[ve]),ne!==ve){switch(ve){case sl:s.depthFunc(s.NEVER);break;case rl:s.depthFunc(s.ALWAYS);break;case ol:s.depthFunc(s.LESS);break;case rr:s.depthFunc(s.LEQUAL);break;case al:s.depthFunc(s.EQUAL);break;case cl:s.depthFunc(s.GEQUAL);break;case ll:s.depthFunc(s.GREATER);break;case hl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=ve}},setLocked:function(ve){B=ve},setClear:function(ve){_e!==ve&&(ue&&(ve=1-ve),s.clearDepth(ve),_e=ve)},reset:function(){B=!1,j=null,ne=null,_e=null,ue=!1}}}function i(){let B=!1,ue=null,j=null,ne=null,_e=null,ve=null,qe=null,It=null,Gt=null;return{setTest:function(pt){B||(pt?$(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(pt){ue!==pt&&!B&&(s.stencilMask(pt),ue=pt)},setFunc:function(pt,gn,Rn){(j!==pt||ne!==gn||_e!==Rn)&&(s.stencilFunc(pt,gn,Rn),j=pt,ne=gn,_e=Rn)},setOp:function(pt,gn,Rn){(ve!==pt||qe!==gn||It!==Rn)&&(s.stencilOp(pt,gn,Rn),ve=pt,qe=gn,It=Rn)},setLocked:function(pt){B=pt},setClear:function(pt){Gt!==pt&&(s.clearStencil(pt),Gt=pt)},reset:function(){B=!1,ue=null,j=null,ne=null,_e=null,ve=null,qe=null,It=null,Gt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,A=!1,m=null,p=null,x=null,w=null,v=null,T=null,b=null,C=new de(0,0,0),D=0,_=!1,y=null,I=null,X=null,H=null,W=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=V>=2);let se=null,ce={},he=s.getParameter(s.SCISSOR_BOX),Ae=s.getParameter(s.VIEWPORT),Ve=new dt().fromArray(he),Z=new dt().fromArray(Ae);function oe(B,ue,j,ne){let _e=new Uint8Array(4),ve=s.createTexture();s.bindTexture(B,ve),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<j;qe++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(ue+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return ve}let fe={};fe[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),fe[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),fe[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(s.DEPTH_TEST),o.setFunc(rr),lt(!1),Je(Hu),$(s.CULL_FACE),z(Xi);function $(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function ye(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function Le(B,ue){return u[B]!==ue?(s.bindFramebuffer(B,ue),u[B]=ue,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ue),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function We(B,ue){let j=d,ne=!1;if(B){j=f.get(ue),j===void 0&&(j=[],f.set(ue,j));let _e=B.textures;if(j.length!==_e.length||j[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,qe=_e.length;ve<qe;ve++)j[ve]=s.COLOR_ATTACHMENT0+ve;j.length=_e.length,ne=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ne=!0);ne&&s.drawBuffers(j)}function yt(B){return g!==B?(s.useProgram(B),g=B,!0):!1}let ct={[As]:s.FUNC_ADD,[wp]:s.FUNC_SUBTRACT,[Ep]:s.FUNC_REVERSE_SUBTRACT};ct[bp]=s.MIN,ct[Sp]=s.MAX;let Tt={[Tp]:s.ZERO,[Cp]:s.ONE,[Rp]:s.SRC_COLOR,[nl]:s.SRC_ALPHA,[Up]:s.SRC_ALPHA_SATURATE,[Dp]:s.DST_COLOR,[Ip]:s.DST_ALPHA,[Pp]:s.ONE_MINUS_SRC_COLOR,[il]:s.ONE_MINUS_SRC_ALPHA,[Bp]:s.ONE_MINUS_DST_COLOR,[Lp]:s.ONE_MINUS_DST_ALPHA,[Np]:s.CONSTANT_COLOR,[Fp]:s.ONE_MINUS_CONSTANT_COLOR,[Op]:s.CONSTANT_ALPHA,[kp]:s.ONE_MINUS_CONSTANT_ALPHA};function z(B,ue,j,ne,_e,ve,qe,It,Gt,pt){if(B===Xi){A===!0&&(ye(s.BLEND),A=!1);return}if(A===!1&&($(s.BLEND),A=!0),B!==Mp){if(B!==m||pt!==_){if((p!==As||v!==As)&&(s.blendEquation(s.FUNC_ADD),p=As,v=As),pt)switch(B){case tr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mi:s.blendFunc(s.ONE,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ha:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case tr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ha:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,w=null,T=null,b=null,C.set(0,0,0),D=0,m=B,_=pt}return}_e=_e||ue,ve=ve||j,qe=qe||ne,(ue!==p||_e!==v)&&(s.blendEquationSeparate(ct[ue],ct[_e]),p=ue,v=_e),(j!==x||ne!==w||ve!==T||qe!==b)&&(s.blendFuncSeparate(Tt[j],Tt[ne],Tt[ve],Tt[qe]),x=j,w=ne,T=ve,b=qe),(It.equals(C)===!1||Gt!==D)&&(s.blendColor(It.r,It.g,It.b,Gt),C.copy(It),D=Gt),m=B,_=!1}function mn(B,ue){B.side===Ut?ye(s.CULL_FACE):$(s.CULL_FACE);let j=B.side===$t;ue&&(j=!j),lt(j),B.blending===tr&&B.transparent===!1?z(Xi):z(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ne=B.stencilWrite;a.setTest(ne),ne&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),At(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(B){y!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),y=B)}function Je(B){B!==yp?($(s.CULL_FACE),B!==I&&(B===Hu?s.cullFace(s.BACK):B===_p?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),I=B}function Fe(B){B!==X&&(O&&s.lineWidth(B),X=B)}function At(B,ue,j){B?($(s.POLYGON_OFFSET_FILL),(H!==ue||W!==j)&&(s.polygonOffset(ue,j),H=ue,W=j)):ye(s.POLYGON_OFFSET_FILL)}function Ne(B){B?$(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function R(B){B===void 0&&(B=s.TEXTURE0+G-1),se!==B&&(s.activeTexture(B),se=B)}function M(B,ue,j){j===void 0&&(se===null?j=s.TEXTURE0+G-1:j=se);let ne=ce[j];ne===void 0&&(ne={type:void 0,texture:void 0},ce[j]=ne),(ne.type!==B||ne.texture!==ue)&&(se!==j&&(s.activeTexture(j),se=j),s.bindTexture(B,ue||fe[B]),ne.type=B,ne.texture=ue)}function Y(){let B=ce[se];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function te(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ge(B){Ve.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Ve.copy(B))}function be(B){Z.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Z.copy(B))}function it(B,ue){let j=l.get(ue);j===void 0&&(j=new WeakMap,l.set(ue,j));let ne=j.get(B);ne===void 0&&(ne=s.getUniformBlockIndex(ue,B.name),j.set(B,ne))}function Ze(B,ue){let ne=l.get(ue).get(B);c.get(ue)!==ne&&(s.uniformBlockBinding(ue,ne,B.__bindingPointIndex),c.set(ue,ne))}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},se=null,ce={},u={},f=new WeakMap,d=[],g=null,A=!1,m=null,p=null,x=null,w=null,v=null,T=null,b=null,C=new de(0,0,0),D=0,_=!1,y=null,I=null,X=null,H=null,W=null,Ve.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ye,bindFramebuffer:Le,drawBuffers:We,useProgram:yt,setBlending:z,setMaterial:mn,setFlipSided:lt,setCullFace:Je,setLineWidth:Fe,setPolygonOffset:At,setScissorTest:Ne,activeTexture:R,bindTexture:M,unbindTexture:Y,compressedTexImage2D:te,compressedTexImage3D:re,texImage2D:Me,texImage3D:Oe,updateUBOMapping:it,uniformBlockBinding:Ze,texStorage2D:nt,texStorage3D:ae,texSubImage2D:ee,texSubImage3D:Re,compressedTexSubImage2D:me,compressedTexSubImage3D:we,scissor:Ge,viewport:be,reset:vt}}function kf(s,e,t,n){let i=hx(n);switch(t){case pd:return s*e;case gd:return s*e;case Ad:return s*e*2;case Ch:return s*e/i.components*i.byteLength;case Rh:return s*e/i.components*i.byteLength;case vd:return s*e*2/i.components*i.byteLength;case Ph:return s*e*2/i.components*i.byteLength;case md:return s*e*3/i.components*i.byteLength;case Dn:return s*e*4/i.components*i.byteLength;case Ih:return s*e*4/i.components*i.byteLength;case ra:case oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case aa:case ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(s,16)*Math.max(e,8)/4;case dl:case ml:return Math.max(s,8)*Math.max(e,8)/2;case Al:case vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case la:case Bl:case Ul:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xd:case Nl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fl:case Ol:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hx(s){switch(s){case wi:case ud:return{byteLength:1,components:1};case $r:case fd:case ao:return{byteLength:2,components:1};case Sh:case Th:return{byteLength:2,components:4};case xs:case bh:case Wn:return{byteLength:4,components:1};case dd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function ux(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return d?new OffscreenCanvas(R,M):eo("canvas")}function A(R,M,Y){let te=1,re=Ne(R);if((re.width>Y||re.height>Y)&&(te=Y/Math.max(re.width,re.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ee=Math.floor(te*re.width),Re=Math.floor(te*re.height);u===void 0&&(u=g(ee,Re));let me=M?g(ee,Re):u;return me.width=ee,me.height=Re,me.getContext("2d").drawImage(R,0,0,ee,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ee+"x"+Re+")."),me}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,M,Y,te,re=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ee=M;if(M===s.RED&&(Y===s.FLOAT&&(ee=s.R32F),Y===s.HALF_FLOAT&&(ee=s.R16F),Y===s.UNSIGNED_BYTE&&(ee=s.R8)),M===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.R8UI),Y===s.UNSIGNED_SHORT&&(ee=s.R16UI),Y===s.UNSIGNED_INT&&(ee=s.R32UI),Y===s.BYTE&&(ee=s.R8I),Y===s.SHORT&&(ee=s.R16I),Y===s.INT&&(ee=s.R32I)),M===s.RG&&(Y===s.FLOAT&&(ee=s.RG32F),Y===s.HALF_FLOAT&&(ee=s.RG16F),Y===s.UNSIGNED_BYTE&&(ee=s.RG8)),M===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ee=s.RG16UI),Y===s.UNSIGNED_INT&&(ee=s.RG32UI),Y===s.BYTE&&(ee=s.RG8I),Y===s.SHORT&&(ee=s.RG16I),Y===s.INT&&(ee=s.RG32I)),M===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),Y===s.UNSIGNED_INT&&(ee=s.RGB32UI),Y===s.BYTE&&(ee=s.RGB8I),Y===s.SHORT&&(ee=s.RGB16I),Y===s.INT&&(ee=s.RGB32I)),M===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ee=s.RGBA32UI),Y===s.BYTE&&(ee=s.RGBA8I),Y===s.SHORT&&(ee=s.RGBA16I),Y===s.INT&&(ee=s.RGBA32I)),M===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),M===s.RGBA){let Re=re?Ga:ht.getTransfer(te);Y===s.FLOAT&&(ee=s.RGBA32F),Y===s.HALF_FLOAT&&(ee=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ee=Re===Mt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(R,M){let Y;return R?M===null||M===xs||M===cr?Y=s.DEPTH24_STENCIL8:M===Wn?Y=s.DEPTH32F_STENCIL8:M===$r&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xs||M===cr?Y=s.DEPTH_COMPONENT24:M===Wn?Y=s.DEPTH_COMPONENT32F:M===$r&&(Y=s.DEPTH_COMPONENT16),Y}function T(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==An?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function b(R){let M=R.target;M.removeEventListener("dispose",b),D(M),M.isVideoTexture&&h.delete(M)}function C(R){let M=R.target;M.removeEventListener("dispose",C),y(M)}function D(R){let M=n.get(R);if(M.__webglInit===void 0)return;let Y=R.source,te=f.get(Y);if(te){let re=te[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&_(R),Object.keys(te).length===0&&f.delete(Y)}n.remove(R)}function _(R){let M=n.get(R);s.deleteTexture(M.__webglTexture);let Y=R.source,te=f.get(Y);delete te[M.__cacheKey],o.memory.textures--}function y(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let re=0;re<M.__webglFramebuffer[te].length;re++)s.deleteFramebuffer(M.__webglFramebuffer[te][re]);else s.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)s.deleteFramebuffer(M.__webglFramebuffer[te]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=R.textures;for(let te=0,re=Y.length;te<re;te++){let ee=n.get(Y[te]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(Y[te])}n.remove(R)}let I=0;function X(){I=0}function H(){let R=I;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),I+=1,R}function W(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function G(R,M){let Y=n.get(R);if(R.isVideoTexture&&Fe(R),R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){let te=R.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(Y,R,M);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+M)}function O(R,M){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Z(Y,R,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+M)}function V(R,M){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Z(Y,R,M);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+M)}function F(R,M){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){oe(Y,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+M)}let se={[Kn]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[Zr]:s.MIRRORED_REPEAT},ce={[cn]:s.NEAREST,[Eh]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[Wr]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},he={[$p]:s.NEVER,[rm]:s.ALWAYS,[em]:s.LESS,[Md]:s.LEQUAL,[tm]:s.EQUAL,[sm]:s.GEQUAL,[nm]:s.GREATER,[im]:s.NOTEQUAL};function Ae(R,M){if(M.type===Wn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===An||M.magFilter===Wr||M.magFilter===$s||M.magFilter===ri||M.minFilter===An||M.minFilter===Wr||M.minFilter===$s||M.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,se[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,se[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,se[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ce[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ce[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,he[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===cn||M.minFilter!==$s&&M.minFilter!==ri||M.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ve(R,M){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",b));let te=M.source,re=f.get(te);re===void 0&&(re={},f.set(te,re));let ee=W(M);if(ee!==R.__cacheKey){re[ee]===void 0&&(re[ee]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),re[ee].usedTimes++;let Re=re[R.__cacheKey];Re!==void 0&&(re[R.__cacheKey].usedTimes--,Re.usedTimes===0&&_(M)),R.__cacheKey=ee,R.__webglTexture=re[ee].texture}return Y}function Z(R,M,Y){let te=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=s.TEXTURE_3D);let re=Ve(R,M),ee=M.source;t.bindTexture(te,R.__webglTexture,s.TEXTURE0+Y);let Re=n.get(ee);if(ee.version!==Re.__version||re===!0){t.activeTexture(s.TEXTURE0+Y);let me=ht.getPrimaries(ht.workingColorSpace),we=M.colorSpace===an?null:ht.getPrimaries(M.colorSpace),nt=M.colorSpace===an||me===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ae=A(M.image,!1,i.maxTextureSize);ae=At(M,ae);let Me=r.convert(M.format,M.colorSpace),Oe=r.convert(M.type),Ge=w(M.internalFormat,Me,Oe,M.colorSpace,M.isVideoTexture);Ae(te,M);let be,it=M.mipmaps,Ze=M.isVideoTexture!==!0,vt=Re.__version===void 0||re===!0,B=ee.dataReady,ue=T(M,ae);if(M.isDepthTexture)Ge=v(M.format===lr,M.type),vt&&(Ze?t.texStorage2D(s.TEXTURE_2D,1,Ge,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,Ge,ae.width,ae.height,0,Me,Oe,null));else if(M.isDataTexture)if(it.length>0){Ze&&vt&&t.texStorage2D(s.TEXTURE_2D,ue,Ge,it[0].width,it[0].height);for(let j=0,ne=it.length;j<ne;j++)be=it[j],Ze?B&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,be.width,be.height,Me,Oe,be.data):t.texImage2D(s.TEXTURE_2D,j,Ge,be.width,be.height,0,Me,Oe,be.data);M.generateMipmaps=!1}else Ze?(vt&&t.texStorage2D(s.TEXTURE_2D,ue,Ge,ae.width,ae.height),B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,Me,Oe,ae.data)):t.texImage2D(s.TEXTURE_2D,0,Ge,ae.width,ae.height,0,Me,Oe,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ze&&vt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,Ge,it[0].width,it[0].height,ae.depth);for(let j=0,ne=it.length;j<ne;j++)if(be=it[j],M.format!==Dn)if(Me!==null)if(Ze){if(B)if(M.layerUpdates.size>0){let _e=kf(be.width,be.height,M.format,M.type);for(let ve of M.layerUpdates){let qe=be.data.subarray(ve*_e/be.data.BYTES_PER_ELEMENT,(ve+1)*_e/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,ve,be.width,be.height,1,Me,qe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,be.width,be.height,ae.depth,Me,be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ge,be.width,be.height,ae.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?B&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,be.width,be.height,ae.depth,Me,Oe,be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,Ge,be.width,be.height,ae.depth,0,Me,Oe,be.data)}else{Ze&&vt&&t.texStorage2D(s.TEXTURE_2D,ue,Ge,it[0].width,it[0].height);for(let j=0,ne=it.length;j<ne;j++)be=it[j],M.format!==Dn?Me!==null?Ze?B&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,be.width,be.height,Me,be.data):t.compressedTexImage2D(s.TEXTURE_2D,j,Ge,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?B&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,be.width,be.height,Me,Oe,be.data):t.texImage2D(s.TEXTURE_2D,j,Ge,be.width,be.height,0,Me,Oe,be.data)}else if(M.isDataArrayTexture)if(Ze){if(vt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,Ge,ae.width,ae.height,ae.depth),B)if(M.layerUpdates.size>0){let j=kf(ae.width,ae.height,M.format,M.type);for(let ne of M.layerUpdates){let _e=ae.data.subarray(ne*j/ae.data.BYTES_PER_ELEMENT,(ne+1)*j/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,ae.width,ae.height,1,Me,Oe,_e)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,Oe,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ge,ae.width,ae.height,ae.depth,0,Me,Oe,ae.data);else if(M.isData3DTexture)Ze?(vt&&t.texStorage3D(s.TEXTURE_3D,ue,Ge,ae.width,ae.height,ae.depth),B&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,Oe,ae.data)):t.texImage3D(s.TEXTURE_3D,0,Ge,ae.width,ae.height,ae.depth,0,Me,Oe,ae.data);else if(M.isFramebufferTexture){if(vt)if(Ze)t.texStorage2D(s.TEXTURE_2D,ue,Ge,ae.width,ae.height);else{let j=ae.width,ne=ae.height;for(let _e=0;_e<ue;_e++)t.texImage2D(s.TEXTURE_2D,_e,Ge,j,ne,0,Me,Oe,null),j>>=1,ne>>=1}}else if(it.length>0){if(Ze&&vt){let j=Ne(it[0]);t.texStorage2D(s.TEXTURE_2D,ue,Ge,j.width,j.height)}for(let j=0,ne=it.length;j<ne;j++)be=it[j],Ze?B&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Me,Oe,be):t.texImage2D(s.TEXTURE_2D,j,Ge,Me,Oe,be);M.generateMipmaps=!1}else if(Ze){if(vt){let j=Ne(ae);t.texStorage2D(s.TEXTURE_2D,ue,Ge,j.width,j.height)}B&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,Oe,ae)}else t.texImage2D(s.TEXTURE_2D,0,Ge,Me,Oe,ae);m(M)&&p(te),Re.__version=ee.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function oe(R,M,Y){if(M.image.length!==6)return;let te=Ve(R,M),re=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+Y);let ee=n.get(re);if(re.version!==ee.__version||te===!0){t.activeTexture(s.TEXTURE0+Y);let Re=ht.getPrimaries(ht.workingColorSpace),me=M.colorSpace===an?null:ht.getPrimaries(M.colorSpace),we=M.colorSpace===an||Re===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let nt=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,Me=[];for(let ne=0;ne<6;ne++)!nt&&!ae?Me[ne]=A(M.image[ne],!0,i.maxCubemapSize):Me[ne]=ae?M.image[ne].image:M.image[ne],Me[ne]=At(M,Me[ne]);let Oe=Me[0],Ge=r.convert(M.format,M.colorSpace),be=r.convert(M.type),it=w(M.internalFormat,Ge,be,M.colorSpace),Ze=M.isVideoTexture!==!0,vt=ee.__version===void 0||te===!0,B=re.dataReady,ue=T(M,Oe);Ae(s.TEXTURE_CUBE_MAP,M);let j;if(nt){Ze&&vt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,it,Oe.width,Oe.height);for(let ne=0;ne<6;ne++){j=Me[ne].mipmaps;for(let _e=0;_e<j.length;_e++){let ve=j[_e];M.format!==Dn?Ge!==null?Ze?B&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,0,0,ve.width,ve.height,Ge,ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,it,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,0,0,ve.width,ve.height,Ge,be,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,it,ve.width,ve.height,0,Ge,be,ve.data)}}}else{if(j=M.mipmaps,Ze&&vt){j.length>0&&ue++;let ne=Ne(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,it,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ae){Ze?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Me[ne].width,Me[ne].height,Ge,be,Me[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,it,Me[ne].width,Me[ne].height,0,Ge,be,Me[ne].data);for(let _e=0;_e<j.length;_e++){let qe=j[_e].image[ne].image;Ze?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,0,0,qe.width,qe.height,Ge,be,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,it,qe.width,qe.height,0,Ge,be,qe.data)}}else{Ze?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ge,be,Me[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,it,Ge,be,Me[ne]);for(let _e=0;_e<j.length;_e++){let ve=j[_e];Ze?B&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,0,0,Ge,be,ve.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,it,Ge,be,ve.image[ne])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),ee.__version=re.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function fe(R,M,Y,te,re,ee){let Re=r.convert(Y.format,Y.colorSpace),me=r.convert(Y.type),we=w(Y.internalFormat,Re,me,Y.colorSpace),nt=n.get(M),ae=n.get(Y);if(ae.__renderTarget=M,!nt.__hasExternalTextures){let Me=Math.max(1,M.width>>ee),Oe=Math.max(1,M.height>>ee);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,ee,we,Me,Oe,M.depth,0,Re,me,null):t.texImage2D(re,ee,we,Me,Oe,0,Re,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),Je(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,re,ae.__webglTexture,0,lt(M)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,re,ae.__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $(R,M,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){let te=M.depthTexture,re=te&&te.isDepthTexture?te.type:null,ee=v(M.stencilBuffer,re),Re=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=lt(M);Je(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,ee,M.width,M.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,ee,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ee,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,R)}else{let te=M.textures;for(let re=0;re<te.length;re++){let ee=te[re],Re=r.convert(ee.format,ee.colorSpace),me=r.convert(ee.type),we=w(ee.internalFormat,Re,me,ee.colorSpace),nt=lt(M);Y&&Je(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,we,M.width,M.height):Je(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,we,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,we,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(M.depthTexture);te.__renderTarget=M,(!te.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);let re=te.__webglTexture,ee=lt(M);if(M.depthTexture.format===nr)Je(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(M.depthTexture.format===lr)Je(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Le(R){let M=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",re)};te.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=te}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ye(M.__webglFramebuffer,R)}else if(Y){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=s.createRenderbuffer(),$(M.__webglDepthbuffer[te],R,!1);else{let re=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),$(M.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(R,M,Y){let te=n.get(R);M!==void 0&&fe(te.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Le(R)}function yt(R){let M=R.texture,Y=n.get(R),te=n.get(M);R.addEventListener("dispose",C);let re=R.textures,ee=R.isWebGLCubeRenderTarget===!0,Re=re.length>1;if(Re||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=M.version,o.memory.textures++),ee){Y.__webglFramebuffer=[];for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[me]=[];for(let we=0;we<M.mipmaps.length;we++)Y.__webglFramebuffer[me][we]=s.createFramebuffer()}else Y.__webglFramebuffer[me]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let me=0;me<M.mipmaps.length;me++)Y.__webglFramebuffer[me]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Re)for(let me=0,we=re.length;me<we;me++){let nt=n.get(re[me]);nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&Je(R)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let me=0;me<re.length;me++){let we=re[me];Y.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[me]);let nt=r.convert(we.format,we.colorSpace),ae=r.convert(we.type),Me=w(we.internalFormat,nt,ae,we.colorSpace,R.isXRRenderTarget===!0),Oe=lt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,Me,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,Y.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),$(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),Ae(s.TEXTURE_CUBE_MAP,M);for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)fe(Y.__webglFramebuffer[me][we],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,we);else fe(Y.__webglFramebuffer[me],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let me=0,we=re.length;me<we;me++){let nt=re[me],ae=n.get(nt);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),Ae(s.TEXTURE_2D,nt),fe(Y.__webglFramebuffer,R,nt,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,0),m(nt)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),Ae(me,M),M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)fe(Y.__webglFramebuffer[we],R,M,s.COLOR_ATTACHMENT0,me,we);else fe(Y.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,me,0);m(M)&&p(me),t.unbindTexture()}R.depthBuffer&&Le(R)}function ct(R){let M=R.textures;for(let Y=0,te=M.length;Y<te;Y++){let re=M[Y];if(m(re)){let ee=x(R),Re=n.get(re).__webglTexture;t.bindTexture(ee,Re),p(ee),t.unbindTexture()}}}let Tt=[],z=[];function mn(R){if(R.samples>0){if(Je(R)===!1){let M=R.textures,Y=R.width,te=R.height,re=s.COLOR_BUFFER_BIT,ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(R),me=M.length>1;if(me)for(let we=0;we<M.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let we=0;we<M.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);let nt=n.get(M[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,Y,te,0,0,Y,te,re,s.NEAREST),c===!0&&(Tt.length=0,z.length=0,Tt.push(s.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Tt.push(ee),z.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let we=0;we<M.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);let nt=n.get(M[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,nt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function lt(R){return Math.min(i.maxSamples,R.samples)}function Je(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Fe(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function At(R,M){let Y=R.colorSpace,te=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==ln&&Y!==an&&(ht.getTransfer(Y)===Mt?(te!==Dn||re!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=X,this.setTexture2D=G,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=We,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=mn,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Je}function fx(s,e){function t(n,i=an){let r,o=ht.getTransfer(i);if(n===wi)return s.UNSIGNED_BYTE;if(n===Sh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Th)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ud)return s.BYTE;if(n===fd)return s.SHORT;if(n===$r)return s.UNSIGNED_SHORT;if(n===bh)return s.INT;if(n===xs)return s.UNSIGNED_INT;if(n===Wn)return s.FLOAT;if(n===ao)return s.HALF_FLOAT;if(n===pd)return s.ALPHA;if(n===md)return s.RGB;if(n===Dn)return s.RGBA;if(n===gd)return s.LUMINANCE;if(n===Ad)return s.LUMINANCE_ALPHA;if(n===nr)return s.DEPTH_COMPONENT;if(n===lr)return s.DEPTH_STENCIL;if(n===Ch)return s.RED;if(n===Rh)return s.RED_INTEGER;if(n===vd)return s.RG;if(n===Ph)return s.RG_INTEGER;if(n===Ih)return s.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===ca)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===vl||n===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===vl)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===_l||n===Ml||n===wl||n===El||n===bl||n===Sl||n===Tl||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===Bl||n===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===la)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xd||n===Nl||n===Fl||n===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===la)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var $l=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Lt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,n),p=this._getHandJoint(l,A);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new en,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends Yi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,A=new eh,m=t.getContextAttributes(),p=null,x=null,w=[],v=[],T=new xe,b=null,C=new Wt;C.viewport=new dt;let D=new Wt;D.viewport=new dt;let _=[C,D],y=new $l,I=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=w[Z];return oe===void 0&&(oe=new Jr,w[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=w[Z];return oe===void 0&&(oe=new Jr,w[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=w[Z];return oe===void 0&&(oe=new Jr,w[Z]=oe),oe.getHandSpace()};function H(Z){let oe=v.indexOf(Z.inputSource);if(oe===-1)return;let fe=w[oe];fe!==void 0&&(fe.update(Z.inputSource,Z.frame,l||o),fe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",G);for(let Z=0;Z<w.length;Z++){let oe=v[Z];oe!==null&&(v[Z]=null,w[Z].disconnect(oe))}I=null,X=null,A.reset(),e.setRenderTarget(p),d=null,f=null,u=null,i=null,x=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",W),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){let oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ei(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,fe=null,$=null;m.depth&&($=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?lr:nr,fe=m.stencil?cr:xs);let ye={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(ye),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Ei(f.textureWidth,f.textureHeight,{format:Dn,type:wi,depthTexture:new ya(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ve.setContext(i),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function G(Z){for(let oe=0;oe<Z.removed.length;oe++){let fe=Z.removed[oe],$=v.indexOf(fe);$>=0&&(v[$]=null,w[$].disconnect(fe))}for(let oe=0;oe<Z.added.length;oe++){let fe=Z.added[oe],$=v.indexOf(fe);if($===-1){for(let Le=0;Le<w.length;Le++)if(Le>=v.length){v.push(fe),$=Le;break}else if(v[Le]===null){v[Le]=fe,$=Le;break}if($===-1)break}let ye=w[$];ye&&ye.connect(fe)}}let O=new L,V=new L;function F(Z,oe,fe){O.setFromMatrixPosition(oe.matrixWorld),V.setFromMatrixPosition(fe.matrixWorld);let $=O.distanceTo(V),ye=oe.projectionMatrix.elements,Le=fe.projectionMatrix.elements,We=ye[14]/(ye[10]-1),yt=ye[14]/(ye[10]+1),ct=(ye[9]+1)/ye[5],Tt=(ye[9]-1)/ye[5],z=(ye[8]-1)/ye[0],mn=(Le[8]+1)/Le[0],lt=We*z,Je=We*mn,Fe=$/(-z+mn),At=Fe*-z;if(oe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(At),Z.translateZ(Fe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ye[10]===-1)Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ne=We+Fe,R=yt+Fe,M=lt-At,Y=Je+($-At),te=ct*yt/R*Ne,re=Tt*yt/R*Ne;Z.projectionMatrix.makePerspective(M,Y,te,re,Ne,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function se(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let oe=Z.near,fe=Z.far;A.texture!==null&&(A.depthNear>0&&(oe=A.depthNear),A.depthFar>0&&(fe=A.depthFar)),y.near=D.near=C.near=oe,y.far=D.far=C.far=fe,(I!==y.near||X!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,X=y.far),C.layers.mask=Z.layers.mask|2,D.layers.mask=Z.layers.mask|4,y.layers.mask=C.layers.mask|D.layers.mask;let $=Z.parent,ye=y.cameras;se(y,$);for(let Le=0;Le<ye.length;Le++)se(ye[Le],$);ye.length===2?F(y,C,D):y.projectionMatrix.copy(C.projectionMatrix),ce(Z,y,$)};function ce(Z,oe,fe){fe===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(fe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(y)};let he=null;function Ae(Z,oe){if(h=oe.getViewerPose(l||o),g=oe,h!==null){let fe=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let $=!1;fe.length!==y.cameras.length&&(y.cameras.length=0,$=!0);for(let Le=0;Le<fe.length;Le++){let We=fe[Le],yt=null;if(d!==null)yt=d.getViewport(We);else{let Tt=u.getViewSubImage(f,We);yt=Tt.viewport,Le===0&&(e.setRenderTargetTextures(x,Tt.colorTexture,f.ignoreDepthValues?void 0:Tt.depthStencilTexture),e.setRenderTarget(x))}let ct=_[Le];ct===void 0&&(ct=new Wt,ct.layers.enable(Le),ct.viewport=new dt,_[Le]=ct),ct.matrix.fromArray(We.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(We.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(yt.x,yt.y,yt.width,yt.height),Le===0&&(y.matrix.copy(ct.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),$===!0&&y.cameras.push(ct)}let ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")){let Le=u.getDepthInformation(fe[0]);Le&&Le.isValid&&Le.texture&&A.init(e,Le,i.renderState)}}for(let fe=0;fe<w.length;fe++){let $=v[fe],ye=w[fe];$!==null&&ye!==void 0&&ye.update($,oe,l||o)}he&&he(Z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ve=new Td;Ve.setAnimationLoop(Ae),this.setAnimationLoop=function(Z){he=Z},this.dispose=function(){}}},ms=new Un,gx=new He;function Ax(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,w,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),A(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),w=x.envMap,v=x.envMapRotation;w&&(m.envMap.value=w,ms.copy(v),ms.x*=-1,ms.y*=-1,ms.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(ms)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function A(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vx(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,w){let v=w.program;n.uniformBlockBinding(x,v)}function l(x,w){let v=i[x.id];v===void 0&&(g(x),v=h(x),i[x.id]=v,x.addEventListener("dispose",m));let T=w.program;n.updateUBOMapping(x,T);let b=e.render.frame;r[x.id]!==b&&(f(x),r[x.id]=b)}function h(x){let w=u();x.__bindingPointIndex=w;let v=s.createBuffer(),T=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let w=i[x.id],v=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let b=0,C=v.length;b<C;b++){let D=Array.isArray(v[b])?v[b]:[v[b]];for(let _=0,y=D.length;_<y;_++){let I=D[_];if(d(I,b,_,T)===!0){let X=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],W=0;for(let G=0;G<H.length;G++){let O=H[G],V=A(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,X+W,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,W),W+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,X,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,w,v,T){let b=x.value,C=w+"_"+v;if(T[C]===void 0)return typeof b=="number"||typeof b=="boolean"?T[C]=b:T[C]=b.clone(),!0;{let D=T[C];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return T[C]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function g(x){let w=x.uniforms,v=0,T=16;for(let C=0,D=w.length;C<D;C++){let _=Array.isArray(w[C])?w[C]:[w[C]];for(let y=0,I=_.length;y<I;y++){let X=_[y],H=Array.isArray(X.value)?X.value:[X.value];for(let W=0,G=H.length;W<G;W++){let O=H[W],V=A(O),F=v%T,se=F%V.boundary,ce=F+se;v+=se,ce!==0&&T-ce<V.storage&&(v+=T-ce),X.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=v,v+=V.storage}}}let b=v%T;return b>0&&(v+=T-b),x.__size=v,x.__cache={},this}function A(x){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function m(x){let w=x.target;w.removeEventListener("dispose",m);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var _a=class{constructor(e={}){let{canvas:t=Mm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),A=new Int32Array(4),m=null,p=null,x=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=Wi,this.toneMappingExposure=1;let v=this,T=!1,b=0,C=0,D=null,_=-1,y=null,I=new dt,X=new dt,H=null,W=new de(0),G=0,O=t.width,V=t.height,F=1,se=null,ce=null,he=new dt(0,0,O,V),Ae=new dt(0,0,O,V),Ve=!1,Z=new to,oe=!1,fe=!1,$=new He,ye=new He,Le=new L,We=new dt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Tt(){return D===null?F:1}let z=n;function mn(E,N){return t.getContext(E,N)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ve,!1),z===null){let N="webgl2";if(z=mn(N,E),z===null)throw mn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let lt,Je,Fe,At,Ne,R,M,Y,te,re,ee,Re,me,we,nt,ae,Me,Oe,Ge,be,it,Ze,vt,B;function ue(){lt=new BA(z),lt.init(),Ze=new fx(z,lt),Je=new CA(z,lt,e,Ze),Fe=new lx(z,lt),Je.reverseDepthBuffer&&f&&Fe.buffers.depth.setReversed(!0),At=new FA(z),Ne=new qv,R=new ux(z,lt,Fe,Ne,Je,Ze,At),M=new PA(v),Y=new DA(v),te=new Qm(z),vt=new SA(z,te),re=new UA(z,te,At,vt),ee=new kA(z,re,te,At),Ge=new OA(z,Je,R),ae=new RA(Ne),Re=new Jv(v,M,Y,lt,Je,vt,ae),me=new Ax(v,Ne),we=new Zv,nt=new sx(lt),Oe=new bA(v,M,Y,Fe,ee,d,c),Me=new ax(v,ee,Je),B=new vx(z,At,Je,Fe),be=new TA(z,lt,At),it=new NA(z,lt,At),At.programs=Re.programs,v.capabilities=Je,v.extensions=lt,v.properties=Ne,v.renderLists=we,v.shadowMap=Me,v.state=Fe,v.info=At}ue();let j=new th(v,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=lt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=lt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(O,V,!1))},this.getSize=function(E){return E.set(O,V)},this.setSize=function(E,N,K=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,V=N,t.width=Math.floor(E*F),t.height=Math.floor(N*F),K===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(O*F,V*F).floor()},this.setDrawingBufferSize=function(E,N,K){O=E,V=N,F=K,t.width=Math.floor(E*K),t.height=Math.floor(N*K),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,N,K,J){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,N,K,J),Fe.viewport(I.copy(he).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(Ae)},this.setScissor=function(E,N,K,J){E.isVector4?Ae.set(E.x,E.y,E.z,E.w):Ae.set(E,N,K,J),Fe.scissor(X.copy(Ae).multiplyScalar(F).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(E){Fe.setScissorTest(Ve=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){ce=E},this.getClearColor=function(E){return E.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(E=!0,N=!0,K=!0){let J=0;if(E){let U=!1;if(D!==null){let le=D.texture.format;U=le===Ih||le===Ph||le===Rh}if(U){let le=D.texture.type,pe=le===wi||le===xs||le===$r||le===cr||le===Sh||le===Th,Ce=Oe.getClearColor(),Pe=Oe.getClearAlpha(),Qe=Ce.r,Ye=Ce.g,Ee=Ce.b;pe?(g[0]=Qe,g[1]=Ye,g[2]=Ee,g[3]=Pe,z.clearBufferuiv(z.COLOR,0,g)):(A[0]=Qe,A[1]=Ye,A[2]=Ee,A[3]=Pe,z.clearBufferiv(z.COLOR,0,A))}else J|=z.COLOR_BUFFER_BIT}N&&(J|=z.DEPTH_BUFFER_BIT),K&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),we.dispose(),nt.dispose(),Ne.dispose(),M.dispose(),Y.dispose(),ee.dispose(),vt.dispose(),B.dispose(),Re.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ir),j.removeEventListener("sessionend",wo),ei.stop()};function ne(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=At.autoReset,N=Me.enabled,K=Me.autoUpdate,J=Me.needsUpdate,U=Me.type;ue(),At.autoReset=E,Me.enabled=N,Me.autoUpdate=K,Me.needsUpdate=J,Me.type=U}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qe(E){let N=E.target;N.removeEventListener("dispose",qe),It(N)}function It(E){Gt(E),Ne.remove(E)}function Gt(E){let N=Ne.get(E).programs;N!==void 0&&(N.forEach(function(K){Re.releaseProgram(K)}),E.isShaderMaterial&&Re.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,K,J,U,le){N===null&&(N=yt);let pe=U.isMesh&&U.matrixWorld.determinant()<0,Ce=Pn(E,N,K,J,U);Fe.setMaterial(J,pe);let Pe=K.index,Qe=1;if(J.wireframe===!0){if(Pe=re.getWireframeAttribute(K),Pe===void 0)return;Qe=2}let Ye=K.drawRange,Ee=K.attributes.position,ut=Ye.start*Qe,_t=(Ye.start+Ye.count)*Qe;le!==null&&(ut=Math.max(ut,le.start*Qe),_t=Math.min(_t,(le.start+le.count)*Qe)),Pe!==null?(ut=Math.max(ut,0),_t=Math.min(_t,Pe.count)):Ee!=null&&(ut=Math.max(ut,0),_t=Math.min(_t,Ee.count));let Ct=_t-ut;if(Ct<0||Ct===1/0)return;vt.setup(U,J,Ce,K,Pe);let P,k=be;if(Pe!==null&&(P=te.get(Pe),k=it,k.setIndex(P)),U.isMesh)J.wireframe===!0?(Fe.setLineWidth(J.wireframeLinewidth*Tt()),k.setMode(z.LINES)):k.setMode(z.TRIANGLES);else if(U.isLine){let Q=J.linewidth;Q===void 0&&(Q=1),Fe.setLineWidth(Q*Tt()),U.isLineSegments?k.setMode(z.LINES):U.isLineLoop?k.setMode(z.LINE_LOOP):k.setMode(z.LINE_STRIP)}else U.isPoints?k.setMode(z.POINTS):U.isSprite&&k.setMode(z.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)k.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))k.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Q=U._multiDrawStarts,q=U._multiDrawCounts,ie=U._multiDrawCount,Se=Pe?te.get(Pe).bytesPerElement:1,Ke=Ne.get(J).currentProgram.getUniforms();for(let ze=0;ze<ie;ze++)Ke.setValue(z,"_gl_DrawID",ze),k.render(Q[ze]/Se,q[ze])}else if(U.isInstancedMesh)k.renderInstances(ut,Ct,U.count);else if(K.isInstancedBufferGeometry){let Q=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,q=Math.min(K.instanceCount,Q);k.renderInstances(ut,Ct,q)}else k.render(ut,Ct)};function pt(E,N,K){E.transparent===!0&&E.side===Ut&&E.forceSinglePass===!1?(E.side=$t,E.needsUpdate=!0,hi(E,N,K),E.side=oi,E.needsUpdate=!0,hi(E,N,K),E.side=Ut):hi(E,N,K)}this.compile=function(E,N,K=null){K===null&&(K=E),p=nt.get(K),p.init(N),w.push(p),K.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),E!==K&&E.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let J=new Set;return E.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let le=U.material;if(le)if(Array.isArray(le))for(let pe=0;pe<le.length;pe++){let Ce=le[pe];pt(Ce,K,U),J.add(Ce)}else pt(le,K,U),J.add(le)}),w.pop(),p=null,J},this.compileAsync=function(E,N,K=null){let J=this.compile(E,N,K);return new Promise(U=>{function le(){if(J.forEach(function(pe){Ne.get(pe).currentProgram.isReady()&&J.delete(pe)}),J.size===0){U(E);return}setTimeout(le,10)}lt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let gn=null;function Rn(E){gn&&gn(E)}function Ir(){ei.stop()}function wo(){ei.start()}let ei=new Td;ei.setAnimationLoop(Rn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(E){gn=E,j.setAnimationLoop(E),E===null?ei.stop():ei.start()},j.addEventListener("sessionstart",Ir),j.addEventListener("sessionend",wo),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(N),N=j.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,D),p=nt.get(E,w.length),p.init(N),w.push(p),ye.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.setFromProjectionMatrix(ye),fe=this.localClippingEnabled,oe=ae.init(this.clippingPlanes,fe),m=we.get(E,x.length),m.init(),x.push(m),j.enabled===!0&&j.isPresenting===!0){let le=v.xr.getDepthSensingMesh();le!==null&&Hn(le,N,-1/0,v.sortObjects)}Hn(E,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(se,ce),ct=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ct&&Oe.addToRenderList(m,E),this.info.render.frame++,oe===!0&&ae.beginShadows();let K=p.state.shadowsArray;Me.render(K,E,N),oe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,U=m.transmissive;if(p.setupLights(),N.isArrayCamera){let le=N.cameras;if(U.length>0)for(let pe=0,Ce=le.length;pe<Ce;pe++){let Pe=le[pe];Eo(J,U,E,Pe)}ct&&Oe.render(E);for(let pe=0,Ce=le.length;pe<Ce;pe++){let Pe=le[pe];Ps(m,E,Pe,Pe.viewport)}}else U.length>0&&Eo(J,U,E,N),ct&&Oe.render(E),Ps(m,E,N);D!==null&&(R.updateMultisampleRenderTarget(D),R.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(v,E,N),vt.resetDefaultState(),_=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],oe===!0&&ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Hn(E,N,K,J){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){J&&We.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);let pe=ee.update(E),Ce=E.material;Ce.visible&&m.push(E,pe,Ce,K,We.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){let pe=ee.update(E),Ce=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),We.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),We.copy(pe.boundingSphere.center)),We.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(Ce)){let Pe=pe.groups;for(let Qe=0,Ye=Pe.length;Qe<Ye;Qe++){let Ee=Pe[Qe],ut=Ce[Ee.materialIndex];ut&&ut.visible&&m.push(E,pe,ut,K,We.z,Ee)}}else Ce.visible&&m.push(E,pe,Ce,K,We.z,null)}}let le=E.children;for(let pe=0,Ce=le.length;pe<Ce;pe++)Hn(le[pe],N,K,J)}function Ps(E,N,K,J){let U=E.opaque,le=E.transmissive,pe=E.transparent;p.setupLightsView(K),oe===!0&&ae.setGlobalState(v.clippingPlanes,K),J&&Fe.viewport(I.copy(J)),U.length>0&&Is(U,N,K),le.length>0&&Is(le,N,K),pe.length>0&&Is(pe,N,K),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Eo(E,N,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Ei(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?ao:wi,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let le=p.state.transmissionRenderTarget[J.id],pe=J.viewport||I;le.setSize(pe.z,pe.w);let Ce=v.getRenderTarget();v.setRenderTarget(le),v.getClearColor(W),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),ct&&Oe.render(K);let Pe=v.toneMapping;v.toneMapping=Wi;let Qe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),oe===!0&&ae.setGlobalState(v.clippingPlanes,J),Is(E,K,J),R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ee=0,ut=N.length;Ee<ut;Ee++){let _t=N[Ee],Ct=_t.object,P=_t.geometry,k=_t.material,Q=_t.group;if(k.side===Ut&&Ct.layers.test(J.layers)){let q=k.side;k.side=$t,k.needsUpdate=!0,fn(Ct,K,J,P,k,Q),k.side=q,k.needsUpdate=!0,Ye=!0}}Ye===!0&&(R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le))}v.setRenderTarget(Ce),v.setClearColor(W,G),Qe!==void 0&&(J.viewport=Qe),v.toneMapping=Pe}function Is(E,N,K){let J=N.isScene===!0?N.overrideMaterial:null;for(let U=0,le=E.length;U<le;U++){let pe=E[U],Ce=pe.object,Pe=pe.geometry,Qe=J===null?pe.material:J,Ye=pe.group;Ce.layers.test(K.layers)&&fn(Ce,N,K,Pe,Qe,Ye)}}function fn(E,N,K,J,U,le){E.onBeforeRender(v,N,K,J,U,le),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),U.onBeforeRender(v,N,K,J,E,le),U.transparent===!0&&U.side===Ut&&U.forceSinglePass===!1?(U.side=$t,U.needsUpdate=!0,v.renderBufferDirect(K,N,J,U,E,le),U.side=oi,U.needsUpdate=!0,v.renderBufferDirect(K,N,J,U,E,le),U.side=Ut):v.renderBufferDirect(K,N,J,U,E,le),E.onAfterRender(v,N,K,J,U,le)}function hi(E,N,K){N.isScene!==!0&&(N=yt);let J=Ne.get(E),U=p.state.lights,le=p.state.shadowsArray,pe=U.state.version,Ce=Re.getParameters(E,U.state,le,N,K),Pe=Re.getProgramCacheKey(Ce),Qe=J.programs;J.environment=E.isMeshStandardMaterial?N.environment:null,J.fog=N.fog,J.envMap=(E.isMeshStandardMaterial?Y:M).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Qe===void 0&&(E.addEventListener("dispose",qe),Qe=new Map,J.programs=Qe);let Ye=Qe.get(Pe);if(Ye!==void 0){if(J.currentProgram===Ye&&J.lightsStateVersion===pe)return wn(E,Ce),Ye}else Ce.uniforms=Re.getUniforms(E),E.onBeforeCompile(Ce,v),Ye=Re.acquireProgram(Ce,Pe),Qe.set(Pe,Ye),J.uniforms=Ce.uniforms;let Ee=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ee.clippingPlanes=ae.uniform),wn(E,Ce),J.needsLights=Ac(E),J.lightsStateVersion=pe,J.needsLights&&(Ee.ambientLightColor.value=U.state.ambient,Ee.lightProbe.value=U.state.probe,Ee.directionalLights.value=U.state.directional,Ee.directionalLightShadows.value=U.state.directionalShadow,Ee.spotLights.value=U.state.spot,Ee.spotLightShadows.value=U.state.spotShadow,Ee.rectAreaLights.value=U.state.rectArea,Ee.ltc_1.value=U.state.rectAreaLTC1,Ee.ltc_2.value=U.state.rectAreaLTC2,Ee.pointLights.value=U.state.point,Ee.pointLightShadows.value=U.state.pointShadow,Ee.hemisphereLights.value=U.state.hemi,Ee.directionalShadowMap.value=U.state.directionalShadowMap,Ee.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ee.spotShadowMap.value=U.state.spotShadowMap,Ee.spotLightMatrix.value=U.state.spotLightMatrix,Ee.spotLightMap.value=U.state.spotLightMap,Ee.pointShadowMap.value=U.state.pointShadowMap,Ee.pointShadowMatrix.value=U.state.pointShadowMatrix),J.currentProgram=Ye,J.uniformsList=null,Ye}function zt(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=sr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function wn(E,N){let K=Ne.get(E);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function Pn(E,N,K,J,U){N.isScene!==!0&&(N=yt),R.resetTextureUnits();let le=N.fog,pe=J.isMeshStandardMaterial?N.environment:null,Ce=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ln,Pe=(J.isMeshStandardMaterial?Y:M).get(J.envMap||pe),Qe=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ye=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ee=!!K.morphAttributes.position,ut=!!K.morphAttributes.normal,_t=!!K.morphAttributes.color,Ct=Wi;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ct=v.toneMapping);let P=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,k=P!==void 0?P.length:0,Q=Ne.get(J),q=p.state.lights;if(oe===!0&&(fe===!0||E!==y)){let st=E===y&&J.id===_;ae.setState(J,E,st)}let ie=!1;J.version===Q.__version?(Q.needsLights&&Q.lightsStateVersion!==q.state.version||Q.outputColorSpace!==Ce||U.isBatchedMesh&&Q.batching===!1||!U.isBatchedMesh&&Q.batching===!0||U.isBatchedMesh&&Q.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Q.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Q.instancing===!1||!U.isInstancedMesh&&Q.instancing===!0||U.isSkinnedMesh&&Q.skinning===!1||!U.isSkinnedMesh&&Q.skinning===!0||U.isInstancedMesh&&Q.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Q.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Q.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Q.instancingMorph===!1&&U.morphTexture!==null||Q.envMap!==Pe||J.fog===!0&&Q.fog!==le||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==ae.numPlanes||Q.numIntersection!==ae.numIntersection)||Q.vertexAlphas!==Qe||Q.vertexTangents!==Ye||Q.morphTargets!==Ee||Q.morphNormals!==ut||Q.morphColors!==_t||Q.toneMapping!==Ct||Q.morphTargetsCount!==k)&&(ie=!0):(ie=!0,Q.__version=J.version);let Se=Q.currentProgram;ie===!0&&(Se=hi(J,N,U));let Ke=!1,ze=!1,ft=!1,Be=Se.getUniforms(),gt=Q.uniforms;if(Fe.useProgram(Se.program)&&(Ke=!0,ze=!0,ft=!0),J.id!==_&&(_=J.id,ze=!0),Ke||y!==E){Fe.buffers.depth.getReversed()?($.copy(E.projectionMatrix),Em($),bm($),Be.setValue(z,"projectionMatrix",$)):Be.setValue(z,"projectionMatrix",E.projectionMatrix),Be.setValue(z,"viewMatrix",E.matrixWorldInverse);let Qt=Be.map.cameraPosition;Qt!==void 0&&Qt.setValue(z,Le.setFromMatrixPosition(E.matrixWorld)),Je.logarithmicDepthBuffer&&Be.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Be.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,ze=!0,ft=!0)}if(U.isSkinnedMesh){Be.setOptional(z,U,"bindMatrix"),Be.setOptional(z,U,"bindMatrixInverse");let st=U.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),Be.setValue(z,"boneTexture",st.boneTexture,R))}U.isBatchedMesh&&(Be.setOptional(z,U,"batchingTexture"),Be.setValue(z,"batchingTexture",U._matricesTexture,R),Be.setOptional(z,U,"batchingIdTexture"),Be.setValue(z,"batchingIdTexture",U._indirectTexture,R),Be.setOptional(z,U,"batchingColorTexture"),U._colorsTexture!==null&&Be.setValue(z,"batchingColorTexture",U._colorsTexture,R));let Nt=K.morphAttributes;if((Nt.position!==void 0||Nt.normal!==void 0||Nt.color!==void 0)&&Ge.update(U,K,Se),(ze||Q.receiveShadow!==U.receiveShadow)&&(Q.receiveShadow=U.receiveShadow,Be.setValue(z,"receiveShadow",U.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(gt.envMap.value=Pe,gt.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&N.environment!==null&&(gt.envMapIntensity.value=N.environmentIntensity),ze&&(Be.setValue(z,"toneMappingExposure",v.toneMappingExposure),Q.needsLights&&ti(gt,ft),le&&J.fog===!0&&me.refreshFogUniforms(gt,le),me.refreshMaterialUniforms(gt,J,F,V,p.state.transmissionRenderTarget[E.id]),sr.upload(z,zt(Q),gt,R)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(sr.upload(z,zt(Q),gt,R),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Be.setValue(z,"center",U.center),Be.setValue(z,"modelViewMatrix",U.modelViewMatrix),Be.setValue(z,"normalMatrix",U.normalMatrix),Be.setValue(z,"modelMatrix",U.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let st=J.uniformsGroups;for(let Qt=0,Dt=st.length;Qt<Dt;Qt++){let nn=st[Qt];B.update(nn,Se),B.bind(nn,Se)}}return Se}function ti(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Ac(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,N,K){Ne.get(E.texture).__webglTexture=N,Ne.get(E.depthTexture).__webglTexture=K;let J=Ne.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let K=Ne.get(E);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,K=0){D=E,b=N,C=K;let J=!0,U=null,le=!1,pe=!1;if(E){let Pe=Ne.get(E);if(Pe.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(z.FRAMEBUFFER,null),J=!1;else if(Pe.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Pe.__hasExternalTextures)R.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ee=E.depthTexture;if(Pe.__boundDepthTexture!==Ee){if(Ee!==null&&Ne.has(Ee)&&(E.width!==Ee.image.width||E.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Qe=E.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(pe=!0);let Ye=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[N])?U=Ye[N][K]:U=Ye[N],le=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?U=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?U=Ye[K]:U=Ye,I.copy(E.viewport),X.copy(E.scissor),H=E.scissorTest}else I.copy(he).multiplyScalar(F).floor(),X.copy(Ae).multiplyScalar(F).floor(),H=Ve;if(Fe.bindFramebuffer(z.FRAMEBUFFER,U)&&J&&Fe.drawBuffers(E,U),Fe.viewport(I),Fe.scissor(X),Fe.setScissorTest(H),le){let Pe=Ne.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pe.__webglTexture,K)}else if(pe){let Pe=Ne.get(E.texture),Qe=N||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.__webglTexture,K||0,Qe)}_=-1},this.readRenderTargetPixels=function(E,N,K,J,U,le,pe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(Ce=Ce[pe]),Ce){Fe.bindFramebuffer(z.FRAMEBUFFER,Ce);try{let Pe=E.texture,Qe=Pe.format,Ye=Pe.type;if(!Je.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-J&&K>=0&&K<=E.height-U&&z.readPixels(N,K,J,U,Ze.convert(Qe),Ze.convert(Ye),le)}finally{let Pe=D!==null?Ne.get(D).__webglFramebuffer:null;Fe.bindFramebuffer(z.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,N,K,J,U,le,pe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(Ce=Ce[pe]),Ce){let Pe=E.texture,Qe=Pe.format,Ye=Pe.type;if(!Je.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-J&&K>=0&&K<=E.height-U){Fe.bindFramebuffer(z.FRAMEBUFFER,Ce);let Ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.bufferData(z.PIXEL_PACK_BUFFER,le.byteLength,z.STREAM_READ),z.readPixels(N,K,J,U,Ze.convert(Qe),Ze.convert(Ye),0);let ut=D!==null?Ne.get(D).__webglFramebuffer:null;Fe.bindFramebuffer(z.FRAMEBUFFER,ut);let _t=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await wm(z,_t,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,le),z.deleteBuffer(Ee),z.deleteSync(_t),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,K=0){E.isTexture!==!0&&(Qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let J=Math.pow(2,-K),U=Math.floor(E.image.width*J),le=Math.floor(E.image.height*J),pe=N!==null?N.x:0,Ce=N!==null?N.y:0;R.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,pe,Ce,U,le),Fe.unbindTexture()},this.copyTextureToTexture=function(E,N,K=null,J=null,U=0){E.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],N=arguments[2],U=arguments[3]||0,K=null);let le,pe,Ce,Pe,Qe,Ye,Ee,ut,_t,Ct=E.isCompressedTexture?E.mipmaps[U]:E.image;K!==null?(le=K.max.x-K.min.x,pe=K.max.y-K.min.y,Ce=K.isBox3?K.max.z-K.min.z:1,Pe=K.min.x,Qe=K.min.y,Ye=K.isBox3?K.min.z:0):(le=Ct.width,pe=Ct.height,Ce=Ct.depth||1,Pe=0,Qe=0,Ye=0),J!==null?(Ee=J.x,ut=J.y,_t=J.z):(Ee=0,ut=0,_t=0);let P=Ze.convert(N.format),k=Ze.convert(N.type),Q;N.isData3DTexture?(R.setTexture3D(N,0),Q=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),Q=z.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),Q=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let q=z.getParameter(z.UNPACK_ROW_LENGTH),ie=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Se=z.getParameter(z.UNPACK_SKIP_PIXELS),Ke=z.getParameter(z.UNPACK_SKIP_ROWS),ze=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ct.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Pe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ye);let ft=E.isDataArrayTexture||E.isData3DTexture,Be=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let gt=Ne.get(E),Nt=Ne.get(N),st=Ne.get(gt.__renderTarget),Qt=Ne.get(Nt.__renderTarget);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,st.__webglFramebuffer),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Dt=0;Dt<Ce;Dt++)ft&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,U,Ye+Dt),E.isDepthTexture?(Be&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ne.get(N).__webglTexture,U,_t+Dt),z.blitFramebuffer(Pe,Qe,le,pe,Ee,ut,le,pe,z.DEPTH_BUFFER_BIT,z.NEAREST)):Be?z.copyTexSubImage3D(Q,U,Ee,ut,_t+Dt,Pe,Qe,le,pe):z.copyTexSubImage2D(Q,U,Ee,ut,_t+Dt,Pe,Qe,le,pe);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Be?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Q,U,Ee,ut,_t,le,pe,Ce,P,k,Ct.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(Q,U,Ee,ut,_t,le,pe,Ce,P,Ct.data):z.texSubImage3D(Q,U,Ee,ut,_t,le,pe,Ce,P,k,Ct):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,U,Ee,ut,le,pe,P,k,Ct.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,U,Ee,ut,Ct.width,Ct.height,P,Ct.data):z.texSubImage2D(z.TEXTURE_2D,U,Ee,ut,le,pe,P,k,Ct);z.pixelStorei(z.UNPACK_ROW_LENGTH,q),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ie),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Se),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ze),U===0&&N.generateMipmaps&&z.generateMipmap(Q),Fe.unbindTexture()},this.copyTextureToTexture3D=function(E,N,K=null,J=null,U=0){return E.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,E=arguments[2],N=arguments[3],U=arguments[4]||0),Qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,K,J,U)},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Fe.unbindTexture()},this.resetState=function(){b=0,C=0,D=null,Fe.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Ma=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new de(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wa=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new L,ys=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),n=xt(n,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Nn=class extends vn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ks,Fr=new L,Js=new L,qs=new L,js=new xe,Or=new xe,Ld=new He,Ko=new L,kr=new L,Jo=new L,Hf=new xe,Yc=new xe,zf=new xe,Jn=class extends Bt{constructor(e=new Nn){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gr(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new ys(n,3,0,!1)),Ks.setAttribute("uv",new ys(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new xe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-qs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;qo(Ko.set(-.5,-.5,0),qs,o,Js,i,r),qo(kr.set(.5,-.5,0),qs,o,Js,i,r),qo(Jo.set(.5,.5,0),qs,o,Js,i,r),Hf.set(0,0),Yc.set(1,0),zf.set(1,1);let a=e.ray.intersectTriangle(Ko,kr,Jo,!1,Fr);if(a===null&&(qo(kr.set(-.5,.5,0),qs,o,Js,i,r),Yc.set(0,1),a=e.ray.intersectTriangle(Ko,Jo,kr,!1,Fr),a===null))return;let c=e.ray.origin.distanceTo(Fr);c<e.near||c>e.far||t.push({distance:c,point:Fr.clone(),uv:Gi.getInterpolation(Fr,Ko,kr,Jo,Hf,Yc,zf,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function qo(s,e,t,n,i,r){js.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Or.x=r*js.x-i*js.y,Or.y=i*js.x+r*js.y):Or.copy(js),s.copy(e),s.x+=Or.x,s.y+=Or.y,s.applyMatrix4(Ld)}var Vf=new L,Gf=new dt,Qf=new dt,xx=new L,Xf=new He,jo=new L,Kc=new Sn,Wf=new He,Jc=new dr,Ea=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vu,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingBox.expandByPoint(jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingSphere.expandByPoint(jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kc.copy(this.boundingSphere),Kc.applyMatrix4(i),e.ray.intersectsSphere(Kc)!==!1&&(Wf.copy(i).invert(),Jc.copy(e.ray).applyMatrix4(Wf),!(this.boundingBox!==null&&Jc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Gf.fromBufferAttribute(i.attributes.skinIndex,e),Qf.fromBufferAttribute(i.attributes.skinWeight,e),Vf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Qf.getComponent(r);if(o!==0){let a=Gf.getComponent(r);Xf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xx.copy(Vf).applyMatrix4(Xf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},no=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ba=class extends en{constructor(e=null,t=1,n=1,i,r,o,a,c,l=cn,h=cn,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yf=new He,yx=new He,Sa=class s{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:yx;Yf.multiplyMatrices(a,t[r]),Yf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ba(t,e,e,Dn,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new no),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},qn=class extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new He,Kf=new He,Zo=[],Jf=new Bn,_x=new He,Hr=new Ue,zr=new Sn,ai=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_x)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Jf.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),zr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zs),Kf.multiplyMatrices(n,Zs),Hr.matrixWorld=Kf,Hr.raycast(e,Zo);for(let o=0,a=Zo.length;o<a;o++){let c=Zo[o];c.instanceId=r,c.object=this,t.push(c)}Zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ba(new Float32Array(i*this.count),i,this.count,Ch,Wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ki=class extends vn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ta=new L,Ca=new L,qf=new He,Vr=new dr,$o=new Sn,qc=new L,jf=new L,Ji=class extends Bt{constructor(e=new bt,t=new Ki){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ta.fromBufferAttribute(t,i-1),Ca.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ta.distanceTo(Ca);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(i),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;qf.copy(i).invert(),Vr.copy(e.ray).applyMatrix4(qf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let A=d,m=g-1;A<m;A+=l){let p=h.getX(A),x=h.getX(A+1),w=ea(this,e,Vr,c,p,x);w&&t.push(w)}if(this.isLineLoop){let A=h.getX(g-1),m=h.getX(d),p=ea(this,e,Vr,c,A,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let A=d,m=g-1;A<m;A+=l){let p=ea(this,e,Vr,c,A,A+1);p&&t.push(p)}if(this.isLineLoop){let A=ea(this,e,Vr,c,g-1,d);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ea(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Ta.fromBufferAttribute(o,i),Ca.fromBufferAttribute(o,r),t.distanceSqToSegment(Ta,Ca,qc,jf)>n)return;qc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(qc);if(!(c<e.near||c>e.far))return{distance:c,point:jf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Zf=new L,$f=new L,_s=class extends Ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Zf.fromBufferAttribute(t,i),$f.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zf.distanceTo($f);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends Ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ms=class extends vn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ed=new He,nh=new dr,ta=new Sn,na=new L,Ar=class extends Bt{constructor(e=new bt,t=new Ms){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(i),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;ed.copy(i).invert(),nh.copy(e.ray).applyMatrix4(ed);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,A=d;g<A;g++){let m=l.getX(g);na.fromBufferAttribute(u,m),td(na,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,A=d;g<A;g++)na.fromBufferAttribute(u,g),td(na,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function td(s,e,t,n,i,r,o){let a=nh.distanceSqToPoint(s);if(a<t){let c=new L;nh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var io=class extends en{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new xe:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,i=[],r=[],o=[],a=new L,c=new He;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Xt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},so=class extends Fn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ih=class extends so{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ia=new L,jc=new Bh,Zc=new Bh,$c=new Bh,sh=class extends Fn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ia.subVectors(i[0],i[1]).add(i[0]),l=ia);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ia.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),A=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);A<1e-4&&(A=1),g<1e-4&&(g=A),m<1e-4&&(m=A),jc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,A,m),Zc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,A,m),$c.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,A,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Zc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$c.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(jc.calc(c),Zc.calc(c),$c.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Mx(s,e){let t=1-s;return t*t*e}function wx(s,e){return 2*(1-s)*s*e}function Ex(s,e){return s*s*e}function qr(s,e,t,n){return Mx(s,e)+wx(s,t)+Ex(s,n)}function bx(s,e){let t=1-s;return t*t*t*e}function Sx(s,e){let t=1-s;return 3*t*t*s*e}function Tx(s,e){return 3*(1-s)*s*s*e}function Cx(s,e){return s*s*s*e}function jr(s,e,t,n,i){return bx(s,e)+Sx(s,t)+Tx(s,n)+Cx(s,i)}var Pa=class extends Fn{constructor(e=new xe,t=new xe,n=new xe,i=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new xe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,i.x,r.x,o.x,a.x),jr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rh=class extends Fn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,i.x,r.x,o.x,a.x),jr(e,i.y,r.y,o.y,a.y),jr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends Fn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oh=class extends Fn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Fn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,i.x,r.x,o.x),qr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ah=class extends Fn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,i.x,r.x,o.x),qr(e,i.y,r.y,o.y),qr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(nd(a,c.x,l.x,h.x,u.x),nd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new xe().fromArray(i))}return this}},id=Object.freeze({__proto__:null,ArcCurve:ih,CatmullRomCurve3:sh,CubicBezierCurve:Pa,CubicBezierCurve3:rh,EllipseCurve:so,LineCurve:Ia,LineCurve3:oh,QuadraticBezierCurve:La,QuadraticBezierCurve3:ah,SplineCurve:Da}),ch=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new id[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new id[i.type]().fromJSON(i))}return this}},lh=class extends ch{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ia(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new La(this.currentPoint.clone(),new xe(e,t),new xe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Pa(this.currentPoint.clone(),new xe(e,t),new xe(n,i),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new so(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hh=class s extends bt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,f=new xe,d=new L,g=new L,A=new L,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,A.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(A.x,A.y,A.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),c.push(d.x,d.y,d.z),A.copy(g)}for(let x=0;x<=t;x++){let w=n+x*h*i,v=Math.sin(w),T=Math.cos(w);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*T,o.push(u.x,u.y,u.z),f.x=x/t,f.y=b/(e.length-1),a.push(f.x,f.y);let C=c[3*b+0]*v,D=c[3*b+1],_=c[3*b+0]*T;l.push(C,D,_)}}for(let x=0;x<t;x++)for(let w=0;w<e.length-1;w++){let v=w+x*e.length,T=v,b=v+e.length,C=v+e.length+1,D=v+1;r.push(T,b,D),r.push(C,D,b)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ba=class s extends hh{constructor(e=1,t=1,n=4,i=8){let r=new lh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},qi=class s extends bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jn=class s extends bt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,A=[],m=n/2,p=0;x(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function x(){let v=new L,T=new L,b=0,C=(t-e)/n;for(let D=0;D<=r;D++){let _=[],y=D/r,I=y*(t-e)+e;for(let X=0;X<=i;X++){let H=X/i,W=H*c+a,G=Math.sin(W),O=Math.cos(W);T.x=I*G,T.y=-y*n+m,T.z=I*O,u.push(T.x,T.y,T.z),v.set(G,C,O).normalize(),f.push(v.x,v.y,v.z),d.push(H,1-y),_.push(g++)}A.push(_)}for(let D=0;D<i;D++)for(let _=0;_<r;_++){let y=A[_][D],I=A[_+1][D],X=A[_+1][D+1],H=A[_][D+1];(e>0||_!==0)&&(h.push(y,I,H),b+=3),(t>0||_!==r-1)&&(h.push(I,X,H),b+=3)}l.addGroup(p,b,0),p+=b}function w(v){let T=g,b=new xe,C=new L,D=0,_=v===!0?e:t,y=v===!0?1:-1;for(let X=1;X<=i;X++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let I=g;for(let X=0;X<=i;X++){let W=X/i*c+a,G=Math.cos(W),O=Math.sin(W);C.x=_*O,C.y=m*y,C.z=_*G,u.push(C.x,C.y,C.z),f.push(0,y,0),b.x=G*.5+.5,b.y=O*.5*y+.5,d.push(b.x,b.y),g++}for(let X=0;X<i;X++){let H=T+X,W=I+X;v===!0?h.push(W,W+1,H):h.push(W+1,W,H),D+=3}l.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ws=class s extends jn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ci=class s extends bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],g=[],A=[],m=[];for(let p=0;p<=n;p++){let x=[],w=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let b=T/t;u.x=-e*Math.cos(i+b*r)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(i+b*r)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),A.push(f.x,f.y,f.z),m.push(b+v,1-w),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let w=h[p][x+1],v=h[p][x],T=h[p+1][x],b=h[p+1][x+1];(p!==0||o>0)&&d.push(w,v,b),(p!==n-1||c<Math.PI)&&d.push(v,T,b)}this.setIndex(d),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(A,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var je=class extends vn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_d,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends je{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function sa(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Rx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Px(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function sd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Dd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ji=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uh=class extends ji{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gu,endingEnd:Gu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qu:r=e,a=2*t-n;break;case Xu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qu:o=e,c=2*n-t;break;case Xu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),A=g*g,m=A*g,p=-f*m+2*f*A-f*g,x=(1+f)*m+(-1.5-2*f)*A+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*A+.5*g,v=d*m-d*A;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+x*o[l+T]+w*o[c+T]+v*o[u+T];return r}},fh=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},dh=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case ur:t=this.InterpolantFactoryMethodLinear;break;case yc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Rx(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let A=t[u+g];if(A!==t[f+g]||A!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=ur;var Zi=class extends On{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=hr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends On{};Ua.prototype.ValueTypeName="color";var bi=class extends On{};bi.prototype.ValueTypeName="number";var ph=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)tt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Si=class extends On{InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}};Si.prototype.ValueTypeName="quaternion";Si.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends On{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=hr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends On{};Ti.prototype.ValueTypeName="vector";var Na=class{constructor(e="",t=-1,n=[],i=Jp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lx(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(On.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Px(c);c=sd(c,1,h),l=sd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new bi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,A){if(d.length!==0){let m=[],p=[];Dd(d,m,p,g),m.length!==0&&A.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let A=0;A<f[g].morphTargets.length;A++)d[f[g].morphTargets[A]]=-1;for(let A in d){let m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){let w=f[g];m.push(w.time),p.push(w.morphTarget===A?1:0)}i.push(new bi(".morphTargetInfluence["+A+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ti,d+".position",f,"pos",i),n(Si,d+".quaternion",f,"rot",i),n(Ti,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ix(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return Ti;case"color":return Ua;case"quaternion":return Si;case"bool":case"boolean":return Zi;case"string":return $i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Lx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ix(s.type);if(s.times===void 0){let t=[],n=[];Dd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Qi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},mh=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Dx=new mh,Ci=class{constructor(e){this.manager=e!==void 0?e:Dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi={},gh=class extends Error{constructor(e,t){super(e),this.response=t}},ro=class extends Ci{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:i});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=gi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,A=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:w,value:v})=>{if(w)p.close();else{A+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:A,total:d});for(let b=0,C=h.length;b<C;b++){let D=h[b];D.onProgress&&D.onProgress(T)}p.enqueue(v),x()}},w=>{p.error(w)})}}});return new Response(m)}else throw new gh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Qi.add(e,l);let h=gi[e];delete gi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=gi[e];if(h===void 0)throw this.manager.itemError(e),l;delete gi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ah=class extends Ci{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=eo("img");function c(){h(),Qi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var vr=class extends Ci{constructor(e){super(e)}load(e,t,n,i){let r=new en,o=new Ah(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},xr=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Fa=class extends xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},el=new He,rd=new L,od=new L,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(rd),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),el.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(el),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vh=class extends oo{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=fr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Oa=class extends xr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ad=new He,Gr=new L,tl=new L,xh=class extends oo{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gr),tl.copy(n.position),tl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tl),n.updateMatrixWorld(),i.makeTranslation(-Gr.x,-Gr.y,-Gr.z),ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ad)}},ka=class extends xr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yh=class extends oo{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ts=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ha=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Qi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Qi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Qi.add(e,c),r.manager.itemStart(e)}};var Uh="\\[\\]\\.:\\/",Bx=new RegExp("["+Uh+"]","g"),Nh="[^"+Uh+"]",Ux="[^"+Uh.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",Nh),Fx=/(WCOD+)?/.source.replace("WCOD",Ux),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),Hx=new RegExp("^"+Nx+Fx+Ox+kx+"$"),zx=["material","materials","bones","map"],_h=class{constructor(e,t,n){let i=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bx,"")}static parseTrackName(e){let t=Hx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);zx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=_h;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Es(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new bt,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Bd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let A=0;A<o[h].length;++A)d.push(o[h][A][f]);let g=Bd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Bd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new wt(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let A=h.getComponent(f,g);a.setComponent(f+u,g,A)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Fh(s,e){if(e===yd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===co||e===Va){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===co)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ie=(s,e,t=0)=>new L(-e,t,-s),kt=(s,e,t,n={})=>{let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new io(i);return r.colorSpace=Ft,r.anisotropy=n.aniso||4,n.repeat&&(r.wrapS=r.wrapT=Kn,r.repeat.set(n.repeat[0],n.repeat[1])),r},ot=(s,e)=>s+Math.random()*(e-s);function Ri(s,e,t,n,i,r=[1,1]){let o=[s,e,t,n].map(l=>Ie(l[0],l[1],l[2]||0)),a=new bt;a.setAttribute("position",new rt([o[0],o[1],o[2],o[0],o[2],o[3]].flatMap(l=>[l.x,l.y,l.z]),3));let c=[[0,0],[r[0],0],[r[0],r[1]],[0,0],[r[0],r[1]],[0,r[1]]];return a.setAttribute("uv",new rt(c.flat(),2)),a.computeVertexNormals(),new Ue(a,i)}var kh=10;function Vx(){let t="#ff0000",n="#00ff00",i="#0000ff",r="#000000",o="#ffffff",a=document.createElement("canvas");a.width=64*kh,a.height=128;let c=a.getContext("2d"),l=(g,A,m,p,x)=>{c.fillStyle=x,c.beginPath(),c.ellipse(g,A,m,p,0,0,7),c.fill()},h=(g,A,m,p,x)=>{c.fillStyle=x,c.fillRect(g,A,m,p)},u=(g,A,m,p)=>{let x=32-A/2,w=32+A/2;c.fillStyle=t,c.beginPath(),c.moveTo(x,g+6),c.quadraticCurveTo(x,g,x+6,g),c.lineTo(w-6,g),c.quadraticCurveTo(w,g,w,g+6),c.lineTo(32+p/2,m),c.lineTo(32-p/2,m),c.closePath(),c.fill()},f=(g,A,m)=>{l(32,g-3,A*1.05,A*1.1,m?t:i),m&&h(32-A*1.3,g-2,A*2.6,3,t),l(32,g+1,A*.9,A*1.05,n)};for(let g=0;g<kh;g++)c.save(),c.translate(g*64,0),c.beginPath(),c.rect(0,0,64,128),c.clip(),g===1&&c.transform(1,0,-.1,1,7,0),g<4||g===8?(h(13,76,38,14,r),h(17,88,12,40,r),h(35,88,12,40,r),h(28,26,8,6,n),u(32,42,80,34),f(17,10,g===3),g===2&&h(35,58,6,8,o),g===8&&(c.clearRect(0,70,64,58),c.fillStyle=r,c.beginPath(),c.roundRect(6,68,52,36,14),c.fill(),h(10,100,44,28,r),h(12,30,9,14,t),h(43,30,9,14,t),h(17,20,7,10,n),h(40,20,7,10,n),h(22,12,20,14,r),h(28,16,6,6,o))):(h(20,70,11,57,r),h(33,70,11,57,r),h(29,26,6,6,n),u(31,34,72,26),f(18,8.5,g===7),g===5&&(h(17,31,30,6,o),h(27,37,6,16,o)),g===6&&(h(13,6,7,28,t),h(44,6,7,28,t),l(16.5,6,4,4.5,n),l(47.5,6,4,4.5,n)),g===9&&(h(14,40,36,10,t),h(15,42,6,7,n),h(43,42,6,7,n))),c.restore();let d=new io(a);return d.colorSpace=an,d.anisotropy=4,d}function Gx(s){let e=i=>new de(i),t={uTime:{value:0},uMove:{value:1},uGoalT:{value:-1},uMissT:{value:-1},uSkinA:{value:e("#f3cdb0")},uSkinB:{value:e("#4a2c19")},uHairA:{value:e("#120c09")},uHairB:{value:e("#b38a4d")},uGrey:{value:e("#9a9a9a")},uDark:{value:e("#1a1c22")},uWhite:{value:e("#eeeeee")}},n=new je({map:s,roughness:1,metalness:0,alphaTest:.5,side:Ut});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMisc; attribute vec2 aExtra; attribute float aCheer; uniform float uTime, uMove, uGoalT, uMissT; varying vec4 vMisc;`).replace("#include <uv_vertex>",["#include <uv_vertex>","float phC = aMisc.z, gC = uGoalT < 0.0 ? 0.0 : smoothstep(phC * 0.5, phC * 0.5 + 0.3, uGoalT) * (1.0 - smoothstep(3.0 + phC * 1.5, 4.2 + phC * 1.5, uGoalT));","float mC = uMissT < 0.0 ? 0.0 : smoothstep(phC * 0.2, phC * 0.2 + 0.25, uMissT) * (1.0 - smoothstep(0.9 + phC * 0.6, 1.7 + phC * 0.6, uMissT));","float cheer = gC * aCheer, ooh = mC * aCheer, seatedC = step(aExtra.y, 0.4);","vMapUv.x = (vMapUv.x + mix(aExtra.x, 6.0, step(0.5, cheer))) / "+kh.toFixed(1)+"; vMisc = aMisc;"].join(`
`)).replace("#include <defaultnormal_vertex>","vec3 transformedNormal = normalize(vec3(0.0, 0.35, 1.0));").replace("#include <project_vertex>",["vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);","vec2 sc = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)) * mix(1.0, 1.346, cheer * seatedC); sc.y *= 1.0 + 0.1 * ooh * seatedC;","float ph = aMisc.z * 6.2832, mv = 0.2 + 0.8 * aExtra.y;","float sway = sin(uTime * (0.8 + aMisc.z * 0.7) + ph) * 0.04 * position.y * mv * uMove, bob = max(0.0, sin(uTime * 2.4 + ph * 3.0)) * 0.03 * aExtra.y * uMove + cheer * max(0.0, sin(uGoalT * 6.5 + ph)) * 0.18;","mvPosition.xy += vec2(position.x * sc.x + sway, position.y * sc.y + bob); gl_Position = projectionMatrix * mvPosition;"].join(`
`)),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMisc; uniform vec3 uSkinA, uSkinB, uHairA, uHairB, uGrey, uDark, uWhite;`).replace("#include <map_fragment>",["vec4 m = texture2D(map, vMapUv); if (m.a < 0.5) discard;","vec3 skin = mix(uSkinA, uSkinB, vMisc.x * vMisc.x), hair = mix(mix(uHairA, uHairB, min(vMisc.y, 1.0)), uGrey, step(1.15, vMisc.y));","vec3 col = vColor * m.r + skin * m.g + hair * m.b + uDark * max(0.0, 1.0 - m.r - m.g - m.b); col = mix(col, uWhite, step(1.5, m.r + m.g + m.b));","diffuseColor = vec4(col * vMisc.w, 1.0);"].join(`
`)).replace("#include <color_fragment>","")},{mat:n,U:t}}function Ud(s){let i=Hh(s,"#30343d",.5),r=Hh(i,"#000000",.35);return kt(1024,64,(o,a,c)=>{o.fillStyle="#434955",o.fillRect(0,0,a,c),o.fillStyle="#20242b",o.fillRect(0,c-7,a,7);for(let l=0;l<32;l++){let h=l*32;if(l===15||l===16){o.fillStyle="#525a68",o.fillRect(h,0,32,c),o.fillStyle="#2a2f38",o.fillRect(h,c-7,32,3);continue}o.fillStyle=i,o.beginPath(),o.roundRect(h+3,4,26,32,5),o.fill(),o.fillStyle=r,o.fillRect(h+4,36,24,10)}},{repeat:[1,1],aniso:8})}var Hh=(s,e,t)=>"#"+new de(s).lerp(new de(e),t).getHexString();function Qx(s,e){return kt(512,96,(t,n,i)=>{t.fillStyle=s,t.fillRect(0,0,n,i);let r=t.createLinearGradient(0,0,0,i);r.addColorStop(0,"rgba(255,255,255,.22)"),r.addColorStop(.3,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,n,i),t.shadowColor="rgba(255,255,255,.55)",t.shadowBlur=14,t.fillStyle="rgba(255,255,255,.94)",t.font="700 58px Oswald, Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e,n/2,i/2+2),t.shadowBlur=0,t.fillStyle="rgba(0,0,0,.16)";for(let o=0;o<i;o+=3)t.fillRect(0,o,n,1)})}function Xx(s){return kt(1360,2100,r=>{for(let c=0;c<105;c+=5)r.fillStyle=Math.floor(c/5)%2===0?s?"#3c9a49":"#3a9646":s?"#2f7f3b":"#2f823c",r.fillRect(0,2100-(c+5)*20,1360,101);for(let c=0;c<10;c++)c%2&&(r.fillStyle="rgba(255,255,255,.03)",r.fillRect(c*6.8*20,0,136,2100));for(let c=0;c<2600;c++){r.fillStyle=`rgba(${Math.random()<.5?"255,255,230":"0,20,0"},${ot(.02,.06)})`;let l=ot(.6,2.4)*20;r.beginPath(),r.ellipse(ot(0,1360),ot(0,2100),l,l*ot(.5,1),0,0,7),r.fill()}for(let[c,l,h]of[[680,2040,140],[680,60,140],[680,1050,80]]){let u=r.createRadialGradient(c,l,0,c,l,h);u.addColorStop(0,"rgba(150,130,70,.42)"),u.addColorStop(1,"rgba(150,130,70,0)"),r.fillStyle=u,r.fillRect(c-h,l-h,2*h,2*h)}for(let c=0;c<70;c++){r.fillStyle=`rgba(120,95,50,${ot(.06,.16)})`;let l=ot(.25,.9)*20;r.beginPath(),r.ellipse(ot(0,1360),ot(0,2100),l,l*ot(.5,1),ot(0,3),0,7),r.fill()}for(let c=0;c<9e4;c++)r.fillStyle=Math.random()<.5?"rgba(210,240,180,.18)":"rgba(0,30,0,.2)",r.fillRect(ot(0,1360),ot(0,2100),1,ot(2,5));let o=r.getImageData(0,0,1360,2100),a=o.data;for(let c=0;c<a.length;c+=4){let l=(Math.random()-.5)*20;a[c]+=l,a[c+1]+=l,a[c+2]+=l*.6}r.putImageData(o,0,0)},{aniso:16})}function Wx(){return kt(68,105,(s,e,t)=>{for(let n=0;n<105;n+=5)s.fillStyle=Math.floor(n/5)%2===0?"#a8a8a8":"#d8d8d8",s.fillRect(0,t-(n+5),e,6)},{aniso:1})}function Yx(){let s=kt(256,256,(e,t,n)=>{e.fillStyle="#808080",e.fillRect(0,0,t,n);for(let i=0;i<9e3;i++)e.fillStyle=`rgba(${Math.random()<.5?255:0},${Math.random()<.5?255:0},${Math.random()<.5?255:0},${ot(.25,.6)})`,e.fillRect(ot(0,t),ot(0,n),1,ot(1,4))},{repeat:[136,210],aniso:4});return s.colorSpace=an,s}function Kx(){return kt(256,128,(s,e,t)=>{for(let n=0;n<14;n++){let i=ot(40,e-40),r=ot(40,t-30),o=ot(22,46),a=s.createRadialGradient(i,r,2,i,r,o);a.addColorStop(0,"rgba(255,255,255,.9)"),a.addColorStop(.6,"rgba(255,255,255,.35)"),a.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=a,s.fillRect(0,0,e,t)}})}function Jx(){let e=new Float32Array(4800),t=new Float32Array(800*2);for(let o=0;o<800;o++){let a=ot(-8,8),c=ot(-2.5,-18),l=Math.random(),h=.1+-c*.011;e.set([a,0,c,a-.03,-h,c],o*6),t[o*2]=t[o*2+1]=l}let n=new bt;n.setAttribute("position",new wt(e,3)),n.setAttribute("ph",new wt(t,1));let i=new xn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"attribute float ph; uniform float t; varying float vz; void main(){ vec3 p = position; float h = 10.0; p.y += 5.0 - mod(ph * h + t * (9.0 + ph * 5.0), h); vz = -p.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",fragmentShader:"varying float vz; void main(){ float a = .3 * smoothstep(2.0, 4.5, vz) * (1.0 - smoothstep(12.0, 18.0, vz)); gl_FragColor = vec4(.82, .87, .96, a); }"}),r=new _s(n,i);return r.frustumCulled=!1,r.renderOrder=6,r.visible=!1,r}function qx(s,e){let t=s==="night"||s==="half",n=s==="park",i=e==="rain",r=e==="dusk"&&!t,o={night:t,park:n,stands:!n,floods:t,crowd:s==="half"?.35:.93,stars:t&&!i,clouds:!t,sun:!t&&!i,rain:i,wet:i,sky:["#04060b",null,"#1a2130"],hemi:["#c4d0e6","#1e3a22",.6],key:["#fff4dc",1.7,[66,-36,41],[0,20,0]],key2:["#eef0ff",1],key3:["#fff4dc",.55],fog:["#0b0f18",90,420],exposure:1.1,grass:"#2e7f3e",cloud:"#ffffff",sunCol:"#fff6dc"};return t||Object.assign(o,{sky:["#3f82d2",null,"#c6e1f5"],hemi:["#d2e4ff","#4f7d3c",.8],key:["#fff1d6",2.6,[-40,-70,55],[0,45,0]],key2:["#dfe8ff",.35],key3:["#ffffff",.2],fog:["#b7d1e8",n?220:160,n?900:700],exposure:1,grass:n?"#3f7d37":"#2f8a40"}),r&&Object.assign(o,{sky:["#4a4f8c","#e3875a","#f4c08c"],hemi:["#f2c4a4","#4a5a30",1.05],key:["#ffb878",2.4,[120,100,18],[0,45,0]],key2:["#9a8cd8",.45],key3:["#ffd0a0",.3],fog:["#d8a98a",130,650],exposure:1.05,cloud:"#ffb27a",sunCol:"#ffc080"}),i&&(t?Object.assign(o,{sky:["#05070a",null,"#121620"],hemi:["#a8b4c8","#1a2a1e",.55],fog:["#0b0f16",60,320]}):Object.assign(o,{sky:["#56636f",null,"#9ea9b4"],hemi:["#c8d0d8","#3e5a36",.9],key:["#e4eaf0",1.1,[-20,30,100],[0,45,0]],key2:["#d0d8e0",.3],key3:["#ffffff",.15],fog:["#8c98a4",90,420],exposure:1,cloud:"#9aa4ae"})),o.rim=t?i?1.5:1.2:0,o}var zh={value:1},Oh=s=>(s.onBeforeCompile=e=>{e.uniforms.uSat=zh,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSat;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float l = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat); }`)},s.customProgramCacheKey=()=>"sat3d",s);function Nd(s,e,t={}){let n=e.ta?e.ta[2].shirt:"#d62f2a",i=e.td?e.td[2].shirt:"#1f5fd6",r=new Lt;s.add(r);let o=new xn({side:$t,depthWrite:!1,uniforms:{top:{value:new de("#04060b")},mid:{value:new de("#0f131d")},bot:{value:new de("#1a2130")}},vertexShader:"varying float vy; void main(){ vy = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 mid; uniform vec3 bot; varying float vy; void main(){ vec3 c = mix(bot, mid, smoothstep(-0.05, 0.14, vy)); c = mix(c, top, smoothstep(0.14, 0.55, vy)); gl_FragColor = vec4(c, 1.0); }"}),a=new Ue(new ci(700,24,12),o);a.position.set(0,-40,0),r.add(a);let c=(()=>{let k=new Float32Array(2700);for(let ie=0;ie<900;ie++){let Se=Math.random()*Math.PI*2,Ke=.06+Math.random()*.94,ze=Math.sqrt(1-Ke*Ke);k.set([Math.cos(Se)*ze*680,Ke*680-40,Math.sin(Se)*ze*680],ie*3)}let Q=new bt;Q.setAttribute("position",new wt(k,3));let q=new Ar(Q,new Ms({color:"#dfe6ff",size:2.2,sizeAttenuation:!1,transparent:!0,opacity:.75,depthWrite:!1,fog:!1}));return r.add(q),q})(),l=Kx(),h=new Lt;r.add(h);for(let P=0;P<14;P++){let k=new Jn(new Nn({map:l,transparent:!0,opacity:ot(.7,.92),depthWrite:!1,fog:!1})),Q=ot(0,Math.PI*2),q=ot(380,560);k.position.set(Math.cos(Q)*q,ot(70,190),Math.sin(Q)*q),k.scale.set(ot(150,260),ot(55,95),1),h.add(k)}let u=kt(128,128,(P,k,Q)=>{let q=P.createRadialGradient(64,64,2,64,64,64);q.addColorStop(0,"rgba(255,248,225,.9)"),q.addColorStop(.25,"rgba(255,240,210,.35)"),q.addColorStop(1,"rgba(255,240,210,0)"),P.fillStyle=q,P.fillRect(0,0,k,Q)}),f=new Jn(new Nn({map:u,transparent:!0,opacity:.95,depthWrite:!1,fog:!1,blending:Mi}));f.scale.set(140,140,1),r.add(f);let d=new Jn(new Nn({map:u,transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:Mi}));d.scale.set(420,420,1),r.add(d);let g=Yx(),A=g.clone();A.repeat.set(380,315),A.needsUpdate=!0;let m=Oh(new je({color:"#2e7f3e",roughness:.95,metalness:0,bumpMap:A,bumpScale:.35})),p=Ri([-70,-7.5],[120,-7.5],[120,150],[-70,150],m);p.receiveShadow=!0,r.add(p);let x=Ri([-70,-130],[400,-130],[400,260],[-70,260],Oh(new je({color:"#2e7f3e",roughness:1})));x.position.y=-.02,r.add(x);let w=Wx();w.colorSpace=an;let v=Oh(new je({map:Xx(!0),roughness:1,roughnessMap:w,metalness:0,bumpMap:g,bumpScale:.35})),T=Ri([-34,0,.01],[34,0,.01],[34,105,.01],[-34,105,.01],v);T.receiveShadow=!0,r.add(T);let b=kt(256,256,(P,k,Q)=>{P.fillStyle="#f7f7f7",P.fillRect(0,0,k,Q);for(let q=0;q<9e3;q++)P.fillStyle=Math.random()<.5?"rgba(255,255,240,.55)":"rgba(0,40,0,.16)",P.fillRect(ot(0,k),ot(0,Q),1,ot(2,6))},{repeat:[68*2.2,105*2.2],aniso:8});b.colorSpace=an;let C=Ri([-34,0,.014],[34,0,.014],[34,105,.014],[-34,105,.014],new Ot({map:b,transparent:!0,blending:ha,depthWrite:!1}));r.add(C);let D=[],_=.12,y=.02,I=[],X=[],H=[],W=[],G=0,O=(P,k,Q,q)=>{let ie=Q-P,Se=q-k,Ke=Math.hypot(ie,Se)||1,ze=-Se/Ke,ft=ie/Ke,Be=Ie(ze,ft,0),gt=ze*_/2,Nt=ft*_/2;for(let[st,Qt,Dt]of[[P-gt,k-Nt,-1],[Q-gt,q-Nt,-1],[Q+gt,q+Nt,1],[P+gt,k+Nt,1]]){let nn=Ie(st,Qt,y);I.push(nn.x,nn.y,nn.z),X.push(Be.x,Be.y,Be.z),H.push(Dt)}W.push(G,G+1,G+2,G,G+2,G+3),G+=4},V=(P,k,Q,q,ie,Se=24)=>{for(let Ke=0;Ke<Se;Ke++){let ze=q+(ie-q)*Ke/Se,ft=q+(ie-q)*(Ke+1)/Se;O(P+Q*Math.cos(ze),k+Q*Math.sin(ze),P+Q*Math.cos(ft),k+Q*Math.sin(ft))}};O(-34,0,34,0),O(-34,105,34,105),O(-34,0,-34,105),O(34,0,34,105),O(-34,52.5,34,52.5);let F=new je({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1});for(let[P,k]of[[0,1],[105,-1]]){O(-20.16,P,-20.16,P+k*16.5),O(20.16,P,20.16,P+k*16.5),O(-20.16,P+k*16.5,20.16,P+k*16.5),O(-9.16,P,-9.16,P+k*5.5),O(9.16,P,9.16,P+k*5.5),O(-9.16,P+k*5.5,9.16,P+k*5.5),V(0,P+k*11,9.15,k>0?36.87*Math.PI/180:Math.PI+36.87*Math.PI/180,k>0?(36.87+106.26)*Math.PI/180:Math.PI+(36.87+106.26)*Math.PI/180,48);let Q=new Ue(new qi(.11,20),F);Q.position.copy(Ie(0,P+k*11,y)),Q.rotation.x=-Math.PI/2,Q.receiveShadow=!0,r.add(Q)}V(0,52.5,9.15,0,Math.PI*2,96);{let P=new Ue(new qi(.11,20),F);P.position.copy(Ie(0,52.5,y)),P.rotation.x=-Math.PI/2,P.receiveShadow=!0,r.add(P)}V(-34,0,1,0,Math.PI/2,8),V(34,0,1,Math.PI/2,Math.PI,8),V(-34,105,1,-Math.PI/2,0,8),V(34,105,1,Math.PI,Math.PI*1.5,8);let se=new bt;se.setAttribute("position",new rt(I,3)),se.setAttribute("normal",new rt(I.map((P,k)=>k%3===1?1:0),3)),se.setAttribute("aN",new rt(X,3)),se.setAttribute("aSide",new rt(H,1)),se.setIndex(W);let ce={uViewH:{value:1500},uMinPx:{value:2},uHalf:{value:_/2}},he=new je({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1,side:Ut});he.onBeforeCompile=P=>{Object.assign(P.uniforms,ce),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; attribute float aSide; uniform float uViewH, uMinPx, uHalf; varying float vCov;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec4 mv = modelViewMatrix * vec4(transformed, 1.0); float px = 2.0 * max(1.0, -mv.z) / (projectionMatrix[1][1] * uViewH); float hf = max(uHalf, uMinPx * px); transformed += aN * aSide * (hf - uHalf); vCov = uHalf / hf; }`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying float vCov;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vCov;`)},he.customProgramCacheKey=()=>"pitchlines";let Ae=new Ue(se,he);Ae.receiveShadow=!0,Ae.frustumCulled=!1,Ae.renderOrder=1,r.add(Ae);let Ve={uTime:{value:0},uGoalT:{value:-1},uFlagH:{value:new de(n)},uFlagA:{value:new de(i)}},Z=P=>{let k=new je({color:P||"#ffffff",roughness:.85,metalness:0,side:Ut});return k.onBeforeCompile=Q=>{Object.assign(Q.uniforms,Ve),Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
attribute float aPh, aAmp, aTeam, aKind; attribute vec3 aAxis; uniform float uTime, uGoalT; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <begin_vertex>",["#include <begin_vertex>","float u = uv.x, g = uGoalT < 0.0 ? 0.0 : smoothstep(0.0, 0.3, uGoalT) * (1.0 - smoothstep(3.5, 5.0, uGoalT)), w = uTime * (6.0 + 3.0 * g) + aPh, A = aAmp * (1.0 + g);","transformed += objectNormal * (sin(u * 8.0 - w) * 0.06 + sin(u * 13.0 - w * 1.7) * 0.025) * u * A;","transformed += aAxis * sin(uTime * (1.5 + g) + aPh) * 0.15 * (0.5 + u) * step(-0.5, aKind);","vFuv = uv; vTeam = aTeam; vKind = aKind;"].join(`
`)),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uFlagH, uFlagA; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <color_fragment>",`#include <color_fragment>
if (vKind > -0.5){ vec3 fc = mix(uFlagH, uFlagA, vTeam); if (vKind > 0.5) fc = mix(fc, vec3(0.95), step(0.5, fract(vFuv.x * 2.0))); diffuseColor.rgb = fc; } totalEmissiveRadiance += diffuseColor.rgb * 0.45;`)},k.customProgramCacheKey=()=>"flagcloth",k},oe=(P,k,Q,q,ie,Se)=>{let Ke=P.attributes.position.count,ze=(ft,Be=1)=>new rt(new Array(Ke*Be).fill(0).map((gt,Nt)=>Be===1?ft:ft[Nt%3]),Be);return P.setAttribute("aPh",ze(k)),P.setAttribute("aAmp",ze(Q)),P.setAttribute("aTeam",ze(q)),P.setAttribute("aKind",ze(ie)),P.setAttribute("aAxis",ze(Se,3)),P},fe=(P,k)=>{let Q=new Ue(new jn(.02,.025,1.5,6),new je({color:"#e9e4d8"}));Q.position.copy(Ie(P,k,.75)),r.add(Q);let q=new Yt(.45,.3,8,4);k<50&&q.scale(-1,1,1);let ie=new Ue(oe(q,Math.random()*6.28,1,0,-1,[0,0,0]),Z("#f2c21b"));ie.position.copy(Ie(P,k+(k>50?-.225:.225),1.32)),ie.frustumCulled=!1,r.add(ie)};fe(34,0),fe(34,105),fe(-34,105);let $=new Lt;r.add($);let ye=-7.5,Le=-42,We=150,yt=-41.5,ct=74,Tt=new je({map:Ud(n),roughness:1,side:Ut}),z=new je({color:"#3a4150",roughness:1,side:Ut}),mn=new je({color:"#2a303c",roughness:1,side:Ut}),lt=new je({color:"#0b0d12",roughness:1,side:Ut}),Je=[],Fe=(P,k,Q,q,ie,Se,Ke,ze)=>{let ft=Math.hypot(q-Q,Se-ie),Be=Math.round(ft/.85),gt=Math.hypot(k(0)[0]-P(0)[0],k(0)[1]-P(0)[1]),Nt=Math.round(gt/.5);for(let st=0;st<Be;st++){let Qt=(st+.3)/Be,Dt=Q+(q-Q)*Qt,nn=ie+(Se-ie)*Qt,zn=P(Dt),Ls=k(Dt);for(let as=0;as<Nt;as++){let Ds=(as+.5)*gt/Nt,bo=Ds%16;if(bo>7.4&&bo<8.6)continue;let So=Ds/gt,cs=zn[0]+(Ls[0]-zn[0])*So,ls=zn[1]+(Ls[1]-zn[1])*So;(ze===0?ls<-7.5-Dt||ls>112.5+Dt:cs>39.5+Dt)||Je.push({x:cs+ot(-.07,.07),y:ls+ot(-.07,.07),z:nn,u:Ds,len:gt,rf:(st+.5)/Be,upper:Ke,stand:ze,row:st,r0:Math.random(),r1:Math.random(),r2:Math.random()})}}return Be},At=(P,k,Q)=>{let q=(Se,Ke,ze,ft,Be,gt)=>$.add(Ri([...P(Se),ze],[...k(Se),ze],[...k(Ke),ft],[...P(Ke),ft],Be,gt)),ie=Math.hypot(k(0)[0]-P(0)[0],k(0)[1]-P(0)[1]);q(0,0,0,1.1,z),q(0,18.5,1.1,12,Tt,[ie/16,Fe(P,k,0,18.5,1.1,12,!1,Q)]),q(18.5,20.5,12,13.5,mn),q(20.5,34.5,13.5,24,Tt,[ie/16,Fe(P,k,20.5,34.5,13.5,24,!0,Q)]),q(34.5,30.5,24,28,lt)};At(P=>[39.5+P,Le],P=>[39.5+P,We],0),At(P=>[yt,ye-P],P=>[ct,ye-P],1),At(P=>[yt,112.5+P],P=>[ct,112.5+P],2);let Ne=new je({color:"#b8c8d8",roughness:.15,metalness:0,transparent:!0,opacity:.32,side:Ut,depthWrite:!1}),R=new je({color:"#1d222c",roughness:.7}),M=new je({color:"#262c38",roughness:.9}),Y=(P,k,Q,q)=>Je.push(Object.assign({x:P,y:k,z:Q,u:0,len:1,rf:0,upper:!1,stand:9,row:-1,r0:Math.random(),r1:Math.random(),r2:Math.random()},q));for(let[P,k]of[[38.5,"h"],[57.5,"a"]]){let Q=P+9;$.add(Ri([37.5,P,2.05],[37.5,Q,2.05],[39.5,Q,2.35],[39.5,P,2.35],Ne));for(let Se of[P,Q])$.add(Ri([37.5,Se,0],[39.5,Se,0],[39.5,Se,2.35],[37.5,Se,2.05],Ne));$.add(Ri([39.4,P,1.1],[39.4,Q,1.1],[39.4,Q,2.35],[39.4,P,2.35],R));let q=new Ue(new Tn(9.1,.07,.07),R);q.position.copy(Ie(37.5,P+4.5,2.05)),$.add(q);let ie=new Ue(new Tn(8.6,.06,.5),M);ie.position.copy(Ie(39,P+4.5,.42)),$.add(ie);for(let Se=0;Se<9;Se++)Y(39,P+.55+Se*.98,0,{blk:Se<3?4:5,team:k,frame:Se<3?[0,1][Se%2]:[0,1,3][Se%3],sy:1.3*ot(.95,1.05),standing:!1});Y(37.2,P+4+(k==="h"?0:1),0,{blk:4,team:k,frame:9,sy:1.78,standing:!0})}Y(37.3,52.5,0,{blk:7,team:"h",frame:9,sy:1.76,standing:!0});let te=[],re=Je.length,ee=["#1c1f26","#2b2f3a","#3d4654","#d3d6da","#6b7280","#243b6b","#4a2e22","#8a8f99","#1f3d2b","#5c3a6b"].map(P=>new de(P)),Re=new Float32Array(re*4),me=new Float32Array(re*2),we=new Float32Array(re);Je.forEach((P,k)=>{if(P.blk!=null){P.sx=P.sy/2,Re.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),1],k*4),me.set([P.frame,P.standing?.5:.15],k*2),we[k]=(P.blk===4||P.blk===5)&&P.team==="h"?1:0;return}P.blk=P.row===0&&!P.upper&&P.u%12<.5?3:P.stand===0&&P.u>P.len-26||P.stand===2&&P.u>P.len-30?1:P.stand===0&&P.u>P.len*.3&&P.u<P.len*.62?2:0;let Q=P.blk===3||Math.random()<(P.blk===1?.5:P.stand===1?.4:.15),q=Math.random();P.frame=Q?q<.55?4:q<.75?5:q<.8?6:7:q<.6?0:q<.8?1:q<.88?2:3,P.sy=(Q?1.75:1.3)*ot(.92,1.06)*(Math.random()<.07?.72:1),P.sx=P.sy/2,Re.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),(P.upper?.8-.4*P.rf:1-.2*P.rf)*ot(.9,1.05)],k*4),me.set([P.frame,Q?1:.25],k*2),we[k]=P.blk===0||P.blk===2&&Math.random()<.5?1:0});let nt=new Yt(1,1).translate(0,.5,0);nt.setAttribute("aMisc",new qn(Re,4)),nt.setAttribute("aExtra",new qn(me,2)),nt.setAttribute("aCheer",new qn(we,1));let ae=Gx(Vx()),Me=new ai(nt,ae.mat,re);Me.frustumCulled=!1,$.add(Me);let Oe=new He,Ge=new tt,be=new L,it=new de,Ze=P=>{Je.forEach((k,Q)=>{let q=k.stand===9?k.blk===6&&P<.9?.4:1:P>=.9?P:P*(k.upper?.45:1.5)*(1.25-.7*k.rf)*(k.blk===3?3:1),ie=k.r0<q;be.set(ie?k.sx:0,ie?k.sy:0,1),Oe.compose(Ie(k.x,k.y,k.z),Ge,be),Me.setMatrixAt(Q,Oe)}),Me.instanceMatrix.needsUpdate=!0},vt=P=>{let k={};return P.getHSL(k),k.s>.45&&k.h>.03&&k.h<.2},B=(P,k)=>{let Q=new de(P),q=new de(k),ie=Q.clone().lerp(new de("#ffffff"),.55),Se=new de("#d4f52b"),Ke=new de("#1a1c22"),ze={h:Q.clone().lerp(Ke,.55),a:q.clone().lerp(Ke,.55)},ft={h:new de(vt(Q)?"#39d0ff":"#ff8a1f"),a:new de(vt(q)?"#39d0ff":"#f2ff3d")},Be=new de("#151515"),gt=new de("#d9e34a");Je.forEach((st,Qt)=>{let Dt=st.r1,nn=ee[Math.floor(st.r2*ee.length)],zn=.7+.4*st.r2;Me.setColorAt(Qt,st.blk===3?Se:st.blk===4?ze[st.team]:st.blk===5?ft[st.team]:st.blk===6?Dt<.3?gt:ee[[0,1,2,3,4,7][Math.floor(st.r2*6)]]:st.blk===7?Be:st.blk===1?Dt<.6?it.copy(q).multiplyScalar(zn):nn:st.blk===2?Dt<.18?it.copy(Q).multiplyScalar(zn):nn:Dt<.5?it.copy(Q).multiplyScalar(zn):Dt<.58?ie:nn)}),Ve.uFlagH.value.copy(Q).lerp(new de("#ffffff"),.1),Ve.uFlagA.value.copy(q).lerp(new de("#ffffff"),.1),Me.instanceColor.needsUpdate=!0;let Nt=Tt.map;Tt.map=Ud(P),Nt&&Nt.dispose()},ue={h:"",a:"",full:-1},j=null,ne=(P,k,Q)=>{j&&(j.visible=Q>=.9),(P!==ue.h||k!==ue.a)&&B(P,k),Q!==ue.full&&Ze(Q),Object.assign(ue,{h:P,a:k,full:Q})},_e=P=>ne(P.ta?P.ta[2].shirt:ue.h,P.td?P.td[2].shirt:ue.a,ue.full);ne(n,i,.93);{let P=[],k=Je.filter(ie=>ie.stand===1&&ie.blk===0&&!ie.upper&&ie.rf<.85&&ie.row>1),Q=Je.filter(ie=>ie.blk===1&&!ie.upper&&ie.row>1);for(let ie=0;ie<20&&k.length;ie++)P.push({p:k.splice(Math.floor(Math.random()*k.length),1)[0],team:0});for(let ie=0;ie<7&&Q.length;ie++)P.push({p:Q.splice(Math.floor(Math.random()*Q.length),1)[0],team:1});let q=P.map(({p:ie,team:Se})=>{let Ke=new Yt(1.5,1,6,4),ze=ie.stand!==0,ft=ze?[0,0,-1]:[1,0,0];ze&&Ke.rotateY(Math.PI/2);let Be=Ie(ie.x,ie.y,ie.z+2.15);return Ke.translate(Be.x+ft[0]*.75,Be.y,Be.z+ft[2]*.75),oe(Ke,Math.random()*6.28,2,Se,Math.random()<.4?1:0,ft)});q.length&&(j=new Ue(Es(q),Z()),j.frustumCulled=!1,j.visible=ue.full>=.9,$.add(j))}let ve=["GARAGE GYM","FLASHLAG","OFFSIDE TRAINER","LAW 11","STAY IN LINE"],qe=["#e3a512","#14306b","#202631","#c21d2f","#0f5f4a"],It=ve.map((P,k)=>new Ot({map:Qx(qe[k],P),side:Ut})),Gt=[],pt=(P,k,Q)=>{let q=Ri([P[0],P[1],0],[k[0],k[1],0],[k[0],k[1],.9],[P[0],P[1],.9],It[Q%5]);q.userData.i=Q,Gt.push(q),$.add(q)},gn=0;for(let P=-31;P<38;P+=6)pt([Math.min(38,P+6),-5.5],[P,-5.5],gn++);for(let P=-5.5;P<110;P+=6)pt([38,P+6],[38,P],gn++);let Rn=0,Ir=0,wo=kt(128,64,(P,k,Q)=>{P.fillStyle="#14181f",P.fillRect(0,0,k,Q);for(let q=0;q<2;q++)for(let ie=0;ie<5;ie++){let Se=P.createRadialGradient(12+ie*26,16+q*32,1,12+ie*26,16+q*32,11);Se.addColorStop(0,"#fffdf2"),Se.addColorStop(.5,"#fff2c8"),Se.addColorStop(1,"rgba(255,240,200,0)"),P.fillStyle=Se,P.fillRect(0,0,k,Q)}}),ei=[],Hn=new Lt,Ps=new Lt;$.add(Hn,Ps);let Eo=new xn({transparent:!0,depthWrite:!1,blending:Mi,side:Ut,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vUv; void main(){ float a = pow(vUv.y, 2.2) * .12; gl_FragColor = vec4(1.0, .96, .86, a); }"}),Is=new je({color:"#232832",roughness:.9});for(let[P,k]of[[66,-36],[66,141],[-66,-36],[-66,141]]){let Q=new Ue(new jn(.35,.6,40,8),new je({color:"#2a2f3a"}));Q.position.copy(Ie(P,k,20)),$.add(Q);let q=new Ue(new Yt(7,3.5),new Ot({map:wo}));q.position.copy(Ie(P,k,41)),q.lookAt(Ie(0,52.5,0)),Hn.add(q);let ie=new Ue(new Tn(7,3.5,.5),Is);ie.position.copy(Ie(P,k,41)),ie.lookAt(Ie(0,52.5,0)),Ps.add(ie);let Se=new Jn(new Nn({map:u,blending:Mi,depthWrite:!1,transparent:!0,opacity:.85}));Se.scale.set(36,36,1),Se.position.copy(Ie(P,k,41)),Hn.add(Se);let Ke=new Ue(new ws(34,80,24,1,!0),Eo),ze=Ie(P,k,41),ft=Ie(P*.15,k<50?14:92,0),Be=ft.clone().sub(ze).normalize();Ke.position.copy(ze).addScaledVector(Be,40),Ke.quaternion.setFromUnitVectors(new L(0,-1,0),Be),Hn.add(Ke),ei.push(Ie(P,k,41))}let fn=new Lt;fn.visible=!1,r.add(fn);{let P=[];for(let mt=-70;mt<140;mt+=4.2){let sn=Math.abs(Math.sin(mt*78.233));P.push([47+sn*4,mt,sn])}for(let mt=-38;mt<47;mt+=4.2){let sn=Math.abs(Math.sin(mt*51.71));P.push([mt,-12-sn*4,sn])}let k=6,Q=new ai(new jn(.14,.3,1,7),new je({color:"#4e3a2a",roughness:1}),P.length),q=new ai(new ci(1,12,9),new je({color:"#ffffff",roughness:.95}),P.length*k),ie=new He,Se=new de,Ke=["#5aa34a","#4c9a41","#68b052","#54a04a"],ze=["#2f6b2c","#2a6329","#357230"],ft=new Un,Be=new tt,gt=new tt,Nt=[[0,0,.25,1,1],[.75,.3,-.15,.78,0],[-.7,-.35,-.1,.74,0],[.2,-.8,-.3,.66,0],[-.3,.8,-.25,.62,0],[0,0,.95,.62,1]];P.forEach(([mt,sn,ni],In)=>{let ii=In%5===2,vc=(ii?4.6:2.6)+ni*1.3,Lr=(ii?2.6:1.8)+ni,pp=vc+Lr*.55;ft.set((ni-.5)*.14,0,Math.sin(In*3.7)*.07),Be.setFromEuler(ft),ie.compose(Ie(mt,sn,vc/2),Be,new L(1,vc,1)),Q.setMatrixAt(In,ie),Nt.forEach(([mp,gp,Ap,vp,xp],To)=>{let xc=Lr*vp;ie.compose(Ie(mt+mp*Lr*.6,sn+gp*Lr*.6,pp+Ap*Lr*.6),gt,new L(xc,xc*.82,xc)),q.setMatrixAt(In*k+To,ie),q.setColorAt(In*k+To,Se.set(xp?Ke[(In+To)%Ke.length]:ze[(In+To)%ze.length]))})}),q.receiveShadow=!0,fn.add(Q,q);let st=new ai(new Tn(1,1,1),new je({color:"#2b5a27",roughness:1}),100),Qt=0;for(let mt=-70;mt<140&&Qt<100;mt+=2.1){let sn=Math.abs(Math.sin(mt*12.9)),ni=1.1+sn*.5;ie.compose(Ie(40.5+sn*.3,mt,ni/2),gt,new L(2.3,ni,1.4+sn*.4)),st.setMatrixAt(Qt++,ie)}st.count=Qt,fn.add(st);let Dt=kt(1024,128,(mt,sn,ni)=>{mt.fillStyle="#35603f",mt.beginPath(),mt.moveTo(0,ni);let In=70;for(let ii=0;ii<=sn;ii+=8)In+=(Math.random()-.5)*16,In=Math.max(28,Math.min(96,In)),mt.lineTo(ii,In);mt.lineTo(sn,ni),mt.closePath(),mt.fill(),mt.fillStyle="rgba(0,0,0,.14)";for(let ii=0;ii<sn;ii+=14)mt.fillRect(ii,36,7,ni)},{repeat:[5,1]}),nn=new Ot({map:Dt,transparent:!0,opacity:.92,side:Ut,depthWrite:!1}),zn=new Ue(new Yt(900,18),nn);zn.position.copy(Ie(200,45,8)),fn.add(zn);let Ls=new Ue(new Yt(700,16),nn);Ls.position.copy(Ie(60,-180,7)),Ls.rotation.y=Math.PI/2,fn.add(Ls);let as=new Ue(new Yt(700,16),nn);as.position.copy(Ie(60,262,7)),as.rotation.y=Math.PI/2,fn.add(as);let Ds=new ai(new jn(.03,.03,1.2,5),new je({color:"#c8ccd0"}),74),bo=0;for(let mt=-80;mt<140;mt+=3)ie.compose(Ie(37.5,mt,.6),new tt,new L(1,1,1)),Ds.setMatrixAt(bo++,ie);fn.add(Ds);let So=new Ji(new bt().setFromPoints([Ie(37.5,-80,1.2),Ie(37.5,140,1.2)]),new Ki({color:"#d8dce0",transparent:!0,opacity:.7}));fn.add(So);let cs=new Ue(new Tn(3,2,3),new je({color:"#1f5fd6",roughness:.8}));cs.position.copy(Ie(41.5,30,1)),cs.castShadow=!0,D.push(cs),fn.add(cs);let ls=new Ue(new ws(2.4,1.2,4),new je({color:"#2a6ae0",roughness:.8}));ls.position.copy(Ie(41.5,30,2.6)),ls.rotation.y=Math.PI/4,fn.add(ls)}let hi=new Fa("#c4d0e6","#1e3a22",.6);s.add(hi);let zt=new es("#fff4dc",1.7);zt.position.copy(Ie(66,-36,41)),zt.target.position.copy(Ie(0,20,0)),s.add(zt,zt.target),zt.castShadow=!0,zt.shadow.mapSize.set(2048,2048),zt.shadow.bias=-4e-4,zt.shadow.normalBias=.04;{let P=zt.shadow.camera;P.left=-50,P.right=50,P.top=48,P.bottom=-48,P.near=10,P.far=190,P.updateProjectionMatrix()}let wn=new es("#eef0ff",1);wn.position.copy(Ie(-66,141,41)),wn.target.position.copy(Ie(0,30,0)),s.add(wn,wn.target);let Pn=new es("#fff4dc",.55);Pn.position.copy(Ie(-66,-36,41)),Pn.target.position.copy(Ie(0,10,0)),s.add(Pn,Pn.target);for(let P of[wn,Pn]){P.shadow.mapSize.set(1536,1536),P.shadow.bias=-5e-4,P.shadow.normalBias=.04;let k=P.shadow.camera;k.left=-50,k.right=50,k.top=48,k.bottom=-48,k.near=10,k.far=190,k.updateProjectionMatrix()}let ti={v:new L,M:new He,H:54},Ac=(P,k)=>{let Q=P.shadow.camera;Q.position.copy(P.position),Q.lookAt(P.target.position),Q.updateMatrixWorld(!0),ti.M.copy(Q.matrixWorld).invert();let q=1e9,ie=-1e9,Se=Math.max(-6,k-45),Ke=Math.min(111,k+45);for(let[Be,gt,Nt]of[[-34,Se,0],[34,Se,0],[-34,Ke,0],[34,Ke,0],[-34,Se,3],[34,Se,3],[-34,Ke,3],[34,Ke,3]])ti.v.copy(Ie(Be,gt,Nt)).applyMatrix4(ti.M),q=Math.min(q,ti.v.y),ie=Math.max(ie,ti.v.y);let ze=ti.H/P.shadow.mapSize.y,ft=Math.round((q+ie)/2/ze)*ze;Q.bottom=ft-ti.H/2,Q.top=ft+ti.H/2,Q.updateProjectionMatrix()},E=P=>{for(let k of[zt,wn,Pn])k.castShadow&&Ac(k,P)};s.fog=new Ma("#0b0f18",90,420);let N=Jx(),K={venue:"",wx:""},J=P=>{let k=P.venue||"night",Q=P.wx||"clear";if(ne(P.ta?P.ta[2].shirt:ue.h,P.td?P.td[2].shirt:ue.a,k==="half"?.35:.93),k===K.venue&&Q===K.wx)return K.exposure;Object.assign(K,{venue:k,wx:Q});let q=qx(k,Q),ie=q.sky[1]||Hh(q.sky[2],q.sky[0],.35);if(o.uniforms.top.value.set(q.sky[0]),o.uniforms.mid.value.set(ie),o.uniforms.bot.value.set(q.sky[2]),c.visible=q.stars,h.visible=q.clouds,wn.castShadow=Pn.castShadow=q.floods&&Ee.high,h.children.forEach(Se=>Se.material.color.set(q.cloud)),$.visible=q.stands,fn.visible=q.park,Hn.visible=q.floods,Ps.visible=!q.floods,hi.color.set(q.hemi[0]),hi.groundColor.set(q.hemi[1]),hi.intensity=q.hemi[2],zt.color.set(q.key[0]),zt.intensity=q.key[1],zt.position.copy(Ie(...q.key[2])),zt.target.position.copy(Ie(...q.key[3])),zt.target.updateMatrixWorld(),wn.color.set(q.key2[0]),wn.intensity=q.key2[1],Pn.color.set(q.key3[0]),Pn.intensity=q.key3[1],s.fog.color.set(q.fog[0]),s.fog.near=q.fog[1],s.fog.far=q.fog[2],f.visible=q.sun,q.sun){let Se=Ie(...q.key[2]).sub(Ie(...q.key[3])).normalize();f.position.copy(Se.multiplyScalar(640)).add(new L(0,-40,0)),f.material.color.set(q.sunCol),f.scale.setScalar(Q==="dusk"?220:140),d.position.copy(f.position),d.material.color.set(q.sunCol),d.scale.setScalar(Q==="dusk"?640:420)}return d.visible=q.sun,m.color.set(q.grass),x.material.color.set(q.park?"#3a6e33":q.grass),v.roughness=q.wet?.45:1,m.roughness=q.wet?.75:.95,N.visible=q.rain,K.rim=q.rim,K.exposure=q.exposure},U=null,le=0,pe="",Ce=-1,Pe=P=>{pe=P,Ce=-1},Qe=(P,k)=>{k!=null&&E(k),pe&&Ce<0&&(Ce=P);let Q=pe?P-Ce:-1;if(ae.U.uGoalT.value=pe==="goal"?Q:-1,ae.U.uMissT.value=pe==="miss"?Q:-1,Q>7&&(pe=""),P-Ir>6&&(Ir=P,Rn++,Gt.forEach(q=>q.material=It[(q.userData.i+Rn)%5])),U&&P-le>.07&&(U.visible=!1,U=null),!U&&Hn.visible&&$.visible&&Math.random()<.008){let q=te[Math.floor(Math.random()*te.length)];q&&(ue.full>=.9||q.ph.r<.4)&&(U=q,U.visible=!0,le=P)}N.visible&&(N.material.uniforms.t.value=P),ae.U.uTime.value=P,Ve.uTime.value=P,Ve.uGoalT.value=ae.U.uGoalT.value},Ye=jx(r),Ee={high:!0,sshadow:!0},ut=(P,k)=>{P.shadow.mapSize.x!==k&&(P.shadow.mapSize.set(k,k),P.shadow.map&&(P.shadow.map.dispose(),P.shadow.map=null))},_t=P=>{Object.assign(Ee,P),ut(zt,Ee.high?(Ee.mapPx||0)>=2400?4096:(Ee.mapPx||0)>=900?3072:2048:1024),wn.castShadow=Pn.castShadow=Hn.visible&&Ee.high,ae.U.uMove.value=Ee.high?1:0,C.visible=Ee.high,P.sat!=null&&(zh.value=P.sat);for(let k of Ye.bars.concat(D))k.castShadow=Ee.sshadow};return J(e),{group:r,goal:Ye,lights:ei,recolor:_e,setVenue:J,tick:Qe,rain:N,setFlashes:P=>{te.length=0,te.push(...P)},setGfx:_t,key:zt,uSat:zh,react:Pe,view:P=>{ce.uViewH.value=P},get venue(){return K.venue},get rim(){return K.rim}}}function jx(s){let e=new je({color:"#f8f8f8",roughness:.4}),t=.06,n=[],i=(v,T,b=t)=>{let C=Ie(...v),D=Ie(...T),_=C.distanceTo(D),y=new Ue(new jn(b,b,_,10),e);return y.position.copy(C).add(D).multiplyScalar(.5),y.quaternion.setFromUnitVectors(new L(0,1,0),D.clone().sub(C).normalize()),y.castShadow=y.receiveShadow=!0,s.add(y),n.push(y),y};i([-3.66,0,0],[-3.66,0,2.5]),i([3.66,0,0],[3.66,0,2.5]),i([-3.72,0,2.44],[3.72,0,2.44]),i([-3.66,-2,0],[-3.66,-1.6,2.2],.035),i([3.66,-2,0],[3.66,-1.6,2.2],.035),i([-3.66,-1.6,2.2],[3.66,-1.6,2.2],.03),i([-3.66,-2,0],[3.66,-2,0],.03),i([-3.66,0,2.44],[-3.66,-1.6,2.2],.03),i([3.66,0,2.44],[3.66,-1.6,2.2],.03);let r=[],o=[],a=(v,T)=>{r.push(v,T)},c=24,l=8,h=6,u=(v,T)=>[v,-2+.4*T,2.2*T];for(let v=0;v<=c;v++){let T=-3.66+7.32*v/c;for(let b=0;b<l;b++)a(u(T,b/l),u(T,(b+1)/l))}for(let v=0;v<=l;v++)for(let T=0;T<c;T++)a(u(-3.66+7.32*T/c,v/l),u(-3.66+7.32*(T+1)/c,v/l));let f=(v,T)=>[v,-1.6*T,2.44-.24*T];for(let v=0;v<=c;v++){let T=-3.66+7.32*v/c;for(let b=0;b<h;b++)a(f(T,b/h),f(T,(b+1)/h))}for(let v=1;v<h;v++)for(let T=0;T<c;T++)a(f(-3.66+7.32*T/c,v/h),f(-3.66+7.32*(T+1)/c,v/h));let d=6,g=8,A=(v,T,b)=>[v,-2*T+.4*T*b,b*(2.44-.24*T)];for(let v of[-3.66,3.66]){for(let T=1;T<=d;T++){let b=T/d;for(let C=0;C<g;C++)a(A(v,b,C/g),A(v,b,(C+1)/g))}for(let T=1;T<=g;T++){let b=T/g;for(let C=0;C<d;C++)a(A(v,C/d,b),A(v,(C+1)/d,b))}}let m=new Float32Array(r.length*3);r.forEach((v,T)=>{let b=Ie(...v);m[T*3]=b.x,m[T*3+1]=b.y,m[T*3+2]=b.z,o.push(v)});let p=new bt;p.setAttribute("position",new wt(m,3));let x=new _s(p,new Ki({color:"#ffffff",transparent:!0,opacity:.32,depthWrite:!1}));return s.add(x),{net:x,billow:(v,T,b)=>{let C=p.attributes.position.array;for(let D=0;D<o.length;D++){let _=o[D];if(_[1]>-1.59||_[1]<-2.01)continue;let y=v?v*Math.exp(-(((_[0]-T)/1.4)**2)-((_[2]-b)/1.1)**2):0,I=Ie(_[0],_[1]-y,_[2]);C[D*3]=I.x,C[D*3+1]=I.y,C[D*3+2]=I.z}p.attributes.position.needsUpdate=!0,x.material.opacity=v?.45:.32},bars:n}}var Wa=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new cu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ts.extractUrlBase(e);o=ts.resolveURL(l,this.path)}else o=ts.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ro(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===zd){try{o[at.KHR_BINARY_GLTF]=new lu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new gu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:o[u]=new Wh;break;case at.KHR_DRACO_MESH_COMPRESSION:o[u]=new hu(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[u]=new uu;break;case at.KHR_MESH_QUANTIZATION:o[u]=new fu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Zx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Xh=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new de(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ln);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new es(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ka(h),l.distance=u;break;case"spot":l=new Oa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Pi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Wh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let i=[];e.color=new de(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ln),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(i)}},Yh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(a,a)}return Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},qh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new de(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ln)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ft)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new de().setRGB(a[0],a[1],a[2],ln),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},tu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new de().setRGB(a[0],a[1],a[2],ln),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ft)),Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ru=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ou=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},au=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},cu=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==kn.TRIANGLES&&l.mode!==kn.TRIANGLE_STRIP&&l.mode!==kn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let A=new He,m=new L,p=new tt,x=new L(1,1,1),w=new ai(g.geometry,g.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&x.fromBufferAttribute(c.SCALE,v),w.setMatrixAt(v,A.compose(m,p,x));for(let v in c)if(v==="_COLOR_0"){let T=c[v];w.instanceColor=new qn(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);Bt.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),d.push(w)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},zd="glTF",lo=12,Fd={JSON:1313821514,BIN:5130562},lu=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-lo,r=new DataView(e,lo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Fd.JSON){let l=new Uint8Array(e,lo+o,a);this.content=n.decode(l)}else if(c===Fd.BIN){let l=lo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=pu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=pu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=_r[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let A=d.attributes[g],m=c[g];m!==void 0&&(A.normalized=m)}u(d)},a,l,ln,f)})})}},uu=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},fu=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Ya=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,A=g-l,m=-2*d+3*f,p=d-f,x=1-m,w=p-f+u;for(let v=0;v!==a;v++){let T=o[A+v+a],b=o[A+v+c]*h,C=o[g+v+a],D=o[g+v]*h;r[v]=x*T+w*b+m*C+p*D}return r}},$x=new tt,du=class extends Ya{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return $x.fromArray(r).normalize().toArray(r),r}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Od={9728:cn,9729:An,9984:Eh,9985:Wr,9986:$s,9987:ri},kd={33071:xi,33648:Zr,10497:Kn},Vh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ey={CUBICSPLINE:void 0,LINEAR:ur,STEP:hr},Gh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ty(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new je({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:oi})),s.DefaultMaterial}function bs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ny(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function iy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sy(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qh(t.attributes):e=s.indices+":"+Qh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Qh(s.targets[n]);return e}function Qh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function mu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ry(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var oy=new He,gu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Zx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new vr(this.options.manager):this.textureLoader=new Ha(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ro(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return bs(r,a,i),Pi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ts.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Vh[i.type],a=_r[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new wt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Vh[i.type],l=_r[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,A,m;if(d&&d!==u){let p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,w=t.cache.get(x);w||(A=new l(a,p*d,i.count*d/h),w=new gr(A,d/h),t.cache.add(x,w)),m=new ys(w,c,f%d/h,g)}else a===null?A=new l(i.count*c):A=new l(a,f,i.count*c),m=new wt(A,c,g);if(i.sparse!==void 0){let p=Vh.SCALAR,x=_r[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,T=new x(o[1],w,i.sparse.count*p),b=new l(o[2],v,i.sparse.count*c);a!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,D=T.length;C<D;C++){let _=T[C];if(m.setX(_,b[C*c]),c>=2&&m.setY(_,b[C*c+1]),c>=3&&m.setZ(_,b[C*c+2]),c>=4&&m.setW(_,b[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Od[f.magFilter]||An,h.minFilter=Od[f.minFilter]||ri,h.wrapS=kd[f.wrapS]||Kn,h.wrapT=kd[f.wrapT]||Kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==cn&&h.minFilter!==An,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(A){let m=new en(A);m.needsUpdate=!0,f(m)}),t.load(ts.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Pi(u,o),u.userData.mimeType=o.mimeType||ry(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ms,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ki,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return je}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let u=i[at.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new de(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ln),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ut);let h=r.alphaMode||Gh.OPAQUE;if(h===Gh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Gh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ot&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ot&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ot){let u=r.emissiveFactor;a.emissive=new de().setRGB(u[0],u[1],u[2],ln)}return r.emissiveTexture!==void 0&&o!==Ot&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&bs(i,u,r),u})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Hd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=sy(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Hd(new bt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?ty(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let A=h[d],m=o[d],p,x=l[d];if(m.mode===kn.TRIANGLES||m.mode===kn.TRIANGLE_STRIP||m.mode===kn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ea(A,x):new Ue(A,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===kn.TRIANGLE_STRIP?p.geometry=Fh(p.geometry,Va):m.mode===kn.TRIANGLE_FAN&&(p.geometry=Fh(p.geometry,co));else if(m.mode===kn.LINES)p=new _s(A,x);else if(m.mode===kn.LINE_STRIP)p=new Ji(A,x);else if(m.mode===kn.LINE_LOOP)p=new Ra(A,x);else if(m.mode===kn.POINTS)p=new Ar(A,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&iy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Pi(p,r),m.extensions&&bs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&bs(i,u[0],r),u[0];let f=new Lt;r.extensions&&bs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(wd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new mr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new He;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sa(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],A=d.target,m=A.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;A.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(A))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],A=u[3],m=u[4],p=[];for(let x=0,w=f.length;x<w;x++){let v=f[x],T=d[x],b=g[x],C=A[x],D=m[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let _=n._createAnimationTracks(v,T,b,C,D);if(_)for(let y=0;y<_.length;y++)p.push(_[y])}return new Na(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,oy)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new no:l.length>1?h=new Lt:l.length===1?h=l[0]:h=new Bt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Pi(h,r),r.extensions&&bs(n,h,r),r.matrix!==void 0){let u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Lt;n.name&&(r.name=i.createUniqueName(n.name)),Pi(r,n),n.extensions&&bs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof vn||f instanceof en)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ns[r.path]===ns.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ns[r.path]){case ns.weights:l=bi;break;case ns.rotation:l=Si;break;case ns.position:case ns.scale:l=Ti;break;default:switch(n.itemSize){case 1:l=bi;break;case 2:case 3:default:l=Ti;break}break}let h=i.interpolation!==void 0?ey[i.interpolation]:ur,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+ns[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=mu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Si?du:Ya;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ay(s,e,t){let n=e.attributes,i=new Bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=mu(_r[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let A=mu(_r[f.componentType]);c.multiplyScalar(A)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Sn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Hd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=pu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ht.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Pi(s,e),ay(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ny(s,e.targets,t):s})}function Vd(s){let e=new Map,t=new Map,n=s.clone();return Gd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Gd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Gd(s.children[n],e.children[n],t)}var Ss={uHC:{value:0},uRim:{value:0},uRimCol:{value:new de("#d6e2ff")}},Ii=Math.PI/180,Et=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),Qd=(s,e,t)=>({x:s.x+(e.x-s.x)*t,y:s.y+(e.y-s.y)*t}),Au=new URL(".",import.meta.url).href,vu=null,xu=null;function Wd(s){let e=new Wa,t=n=>new Promise((i,r)=>e.load(Au+n,i,void 0,r));return vu=vu||(async()=>{let n=new vr,[i,r,o]=await Promise.all([t("human_m.glb"),n.loadAsync(Au+"skinmask.png"),n.loadAsync(Au+"skinmask2.png")]);for(let a of[r,o])a.colorSpace=an,a.flipY=!1,a.anisotropy=4;return{man:i,fem:null,mask:r,mask2:o,hairTex:Ay()}})(),vu.then(async n=>(s&&!n.fem&&(xu=xu||t("human_f.glb").catch(()=>null),n.fem=await xu),n))}var ly=/^(upperarm|lowerarm|hand|index|middle|pinky|ring|thumb)/,hy=/^(hand|index|middle|pinky|ring|thumb)/;function uy(s){let e=s.replace(/_(l|r)$/,"");return e==="Head"||e==="neck_01"?8:/^spine|^clavicle/.test(e)?1:e==="upperarm"?2:e==="lowerarm"?3:hy.test(e)?9:e==="pelvis"?4:e==="thigh"?5:e==="calf"?6:e==="foot"||e==="ball"?7:1}var Xd=`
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
  return 0.0; }`,fy=`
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
vec3 kitColor(int part){ vec3 c = kitColor0(part); if (uHC > .5 && (part == 1 || part == 2 || part == 3 || part == 6)){ float l = dot(c, vec3(.3, .59, .11)); c = clamp(mix(vec3(l), c, 1.5), 0.0, 1.0); c = mix(c, step(.5, c), .25); } return c; }`,dy=`{ float rimN = pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 2.5);
  vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); rimN *= .45 + .55 * saturate(dot(geometryNormal, upV) * .6 + .5);
  reflectedLight.indirectDiffuse += uRim * rimN * uRimCol * (.4 + .6 * diffuseColor.rgb); }`,_u=["#f1c7a5","#e0ac85","#c68863","#a0663f","#7a4a2a","#5b3620"];function py(s,e){let t=(s.boot||"#111318").toLowerCase(),n=((s.num||0)*5+((s.skin||"#000000").charCodeAt(4)||0)+((s.hair||"#000000").charCodeAt(3)||0))%3;return e==="press"?{boot:t,sole:Li(t,"#000000",.4),acc:t}:t==="#111318"?{boot:"#15171b",sole:"#f4f4f2",acc:["#d8ff2e","#ff6a1a","#2fb7ff"][n]}:t==="#f2f2f2"?{boot:"#f4f4f2",sole:"#15171b",acc:["#ff3d9e","#2fb7ff","#d8ff2e"][n]}:t==="#ff4fa3"?{boot:"#ff3d9e",sole:"#f4f4f2",acc:["#15171b","#2a4cff","#d8ff2e"][n]}:t==="#29d3ff"?{boot:"#2a4cff",sole:"#f4f4f2",acc:["#ff2fa0","#d8ff2e","#ff6a1a"][n]}:t==="#ffb000"?{boot:"#ff8a1a",sole:"#15171b",acc:["#f4f4f2","#2a4cff","#d8ff2e"][n]}:t==="#7cf04f"?{boot:"#7cf04f",sole:"#15171b",acc:["#f4f4f2","#ff2fa0","#2a4cff"][n]}:{boot:t,sole:Li(t,"#000000",.4),acc:Li(t,"#ffffff",.5)}}function Li(s,e,t){let n=new de(s),i=new de(e);return"#"+n.lerp(i,t).getHexString()}var hn=s=>new L(s[0],s[1],s[2]),Ka=class{constructor(e,t,n,i){this.P=t,this.E=i,this.scene=new Lt,e.add(this.scene),this.list=[],this.shared=new Set([n.mask,n.mask2,n.hairTex]),this.shadowTex=kt(64,64,c=>{let l=c.createRadialGradient(32,32,2,32,32,30);l.addColorStop(0,"rgba(0,0,0,.3)"),l.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=l,c.fillRect(0,0,64,64)});let r=t.ta?t.ta[2]:i.KIT.att,o=t.td?t.td[2]:i.KIT.def,a=(c,l,h)=>{c&&this.list.push(new Ja(this,c,c.kit||l,c.role||h,n))};t.defs.forEach((c,l)=>a(c,o,"def"+(l+1))),a(t.gk,i.KIT.gk,"gk"),t.atts.forEach((c,l)=>a(c,r,c===t.rec?"receiver":"att"+(l+1))),a(t.passer,r,"passer"),(t.extras||[]).forEach((c,l)=>a(c,r,t.pk?"kicker":"extra"+(l+1))),this.hdr=t.scene==="corner"||t.scene==="throwflick"||!!t.hdr;for(let c of[/^def/,/^(att|receiver|passer)/]){let l=this.list.find(h=>c.test(h.role));l&&(l.U.uCapt.value=1)}}dispose(){let e=this.shared,t=new Set;this.scene.traverse(n=>{n.isSkinnedMesh&&n.name==="Eyes"&&t.add(n.geometry)}),this.scene.traverse(n=>{if(n.isMesh){n.geometry&&!t.has(n.geometry)&&n.geometry.dispose();for(let i of[].concat(n.material||[])){for(let r of["map","bumpMap","roughnessMap"]){let o=i[r];o&&o!==this.shadowTex&&!e.has(o)&&o.dispose()}i.dispose()}}}),this.shadowTex.dispose(),this.scene.parent?.remove(this.scene),this.list=[]}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}update(e,t){let n=this._t==null?.016666666666666666:Math.max(0,Math.min(.1,(performance.now()-this._now)/1e3));this._t=e,this._now=performance.now();for(let i of this.list)i.update(e,n,t)}outlineCheck(e){let t=[];for(let n of this.list){let i=n.nearest(),r=this.E.leadPart(n.p,e);t.push({role:n.role,lead:r.n,leadY:r.y,rigY:i.y,rigPart:i.part,gap:i.y-r.y,rigZ:i.z,leadZ:r.z})}return t}},Ja=class{constructor(e,t,n,i,r){this.o=e,this.p=t,this.kit=n,this.role=i,this.E=e.E,this.P=e.P,this.mask=r.mask,this.mask2=r.mask2,this.hairTex=r.hairTex;let o=t.fem&&r.fem?r.fem:r.man,a=o.userData;this.model=Vd(o.scene),this.group=new Lt,this.group.add(this.model),e.scene.add(this.group),this.bones={},this.model.traverse(f=>{f.isBone&&(this.bones[f.name]=f),f.isSkinnedMesh&&(f.frustumCulled=!1)});let c=_u.indexOf(t.skin),l=this.eth={african:c<0?0:[0,0,.35,.7,1,1][c],asian:c>=0&&c<=2&&(t.num||0)%3===0?.9:0};this.J={};for(let[f,d]of Object.entries(a.joints)){let g=d.head.slice(),A=d.tail.slice();for(let m of["african","asian"]){let p=a.jointsMorph[m][f];for(let x=0;x<3;x++)g[x]+=l[m]*p.h[x],A[x]+=l[m]*p.t[x]}this.J[f]={head:g,tail:A,dir:hn(A).sub(hn(g)).normalize()}}if(this.J.eye=a.eye,this.J.mouth=a.mouth,this.J.top=a.top,l.african||l.asian){for(let[f,d]of Object.entries(this.bones)){let g=d.parent&&d.parent.isBone?this.J[d.parent.name].head:[0,0,0];d.position.set(this.J[f].head[0]-g[0],this.J[f].head[1]-g[1],this.J[f].head[2]-g[2])}this.model.updateMatrixWorld(!0),this.model.traverse(f=>{f.isSkinnedMesh&&(f.skeleton.boneInverses=f.skeleton.bones.map(d=>d.matrixWorld.clone().invert()),f.bind(f.skeleton,f.matrixWorld),f.morphTargetInfluences&&(f.morphTargetInfluences=[l.african,l.asian]))})}this.model.updateMatrixWorld(!0),this.paint(),this.face(),this.hands(),this.sc=1.748/a.top,this.model.scale.setScalar(this.sc),this.shadow=new Ue(new Yt(1,1),new Ot({map:e.shadowTex,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.015,this.shadow.scale.set(1.1,.9,1),this.group.add(this.shadow),this.hdg=null,this.worldQ={},this.ph0=Math.random()*6.28,this.lift=0,this.look=0;let h=this.J,u=(f,d)=>hn(h[d].head).sub(hn(h[f].head)).length();this.legK=(u("thigh_l","calf_l")+u("calf_l","foot_l"))*this.sc/.94,this.applyPose(this.E.pose(0,0,1,0),0,1,0),this.model.updateMatrixWorld(!0),this.footOff=-this.lowest()+(this.role==="press"?0:.008),this.model.position.y=this.footOff}lowest(){let e=this.J,t=this.sc,n=new L,i=9;for(let r of["ball_l","ball_r","foot_l","foot_r"]){let o=this.bones[r];o&&(o.getWorldPosition(n),this.group.worldToLocal(n),i=Math.min(i,n.y-(r.startsWith("ball")?e.ball_l.head[1]:e.foot_l.head[1])*t))}return i}paint(){let e=this.p,t=this.kit,n=t===this.E.KIT.gk||t===this.E.KIT.gk2,i=!!e.ls,r=t.trim||"#ffffff",o=this.J,a=e.hs||0,c=Li(t.shirt,t.trim&&t.trim!==t.shirt?t.trim:"#ffffff",.4),l=new L,h=e.skin||"#e0ac85",u=e.hair||"#1b1410",f={hoops:1,stripes:2,pin:3,sash:4},d=I=>({value:new de(I)}),g=(I,X)=>{let H=new de(I),W=new de(X);return Math.abs(H.r-W.r)+Math.abs(H.g-W.g)+Math.abs(H.b-W.b)>.45},A=t.plain?t.shorts:g(r,t.shorts)?r:g(t.shirt,t.shorts)?t.shirt:"#ffffff",m=t.plain?t.socks:g(r,t.socks)?r:g(t.shirt,t.socks)?t.shirt:t.shorts;this.bootLk=py(e,this.role);let p=this.role==="press"?0:(e.num||0)*31+(e.skin||"#000000").charCodeAt(1)*7+(e.hair||"#000000").charCodeAt(2)*3>>>0,x=this.role==="press"?[.05,.24,.06,.12]:[[.04,.05,.065][p%3],[.21,.24,.27][(p>>2)%3],[.03,.06,.1][(p>>4)%3],[.1,.12,.145][(p>>6)%3]],w=this.role==="press"?0:[-.004,0,.004,.008][(p>>8)%4];this.U={uShirt:d(t.shirt),uShirt2:d(t.shirt2||t.shirt),uShorts:d(t.shorts),uSocks:d(t.socks),uShortsTrim:d(A),uSockTrim:d(m),uBoot:d(this.bootLk.boot),uSole:d(this.bootLk.sole),uBootAcc:d(this.bootLk.acc),uFootY:{value:0},uHeelZ:{value:-.05},uToeZ:{value:.2},uFootX:{value:.09},uCut:{value:new dt(...x)},uArmW:{value:w},uCapt:{value:0},uSkin:d(h),uHair:d(u),uTrim:d(r),uBand:d(c),uGlove:d("#f2f2f2"),uLip:d(Li(h,"#7a2a2a",.4)),uScalp:d(a===1?Li(u,h,.5):Li(u,"#000000",.12)),uScalpW:{value:1},uBrow:d(Li(u,h,.22)),uBrowW:{value:e.fem?.88:.95},uBrowT:{value:e.fem?.3:.12},uHairH:{value:a===1?.0015:.004},uMask2:{value:this.mask2},uBeard:d(Li(u,h,.45)),uBeardW:{value:!e.fem&&((e.num||0)*7+(e.skin||"").charCodeAt(3))%4===0?.35:0},uPat:{value:f[t.pat]||0},uLs:{value:i?1:0},uGk:{value:n?1:0},uLong:{value:t.long?1:0},uHip:{value:o.thigh_l.head[1]},uKnee:{value:o.calf_l.head[1]},uAnkle:{value:o.foot_l.head[1]},uNeck:{value:o.neck_01.head[1]},uHipX:{value:o.thigh_l.head[0]},uSh:{value:hn(o.upperarm_l.head)},uArm:{value:o.upperarm_l.dir.clone()},uMask:{value:this.mask},uHC:Ss.uHC,uRim:Ss.uRim,uRimCol:Ss.uRimCol};let v=o.neck_01.head[1],T=o.thigh_l.head[1],b=this.depth={chest:-9,chestLo:-9,back:9,thigh:-9},C=[],D={y:9,z0:9,z1:-9,x:0,n:0};this.parts=[],this.model.traverse(I=>{if(!I.isSkinnedMesh)return;if(I.castShadow=I.receiveShadow=!0,I.name==="Eyes"){I.castShadow=!1;let Ae=I.material=I.material.clone();Ae.roughness=.25,Ae.metalness=0;let Ve={value:new de(this.irisColor())};Ae.onBeforeCompile=Z=>{Z.uniforms.uIris=Ve,Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uIris;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float ir = smoothstep(.06, .25, (diffuseColor.r - diffuseColor.b) / max(diffuseColor.r, .02)); float lum = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, uIris * (lum / .22), ir); }`)},Ae.customProgramCacheKey=()=>"iris3d";return}I.userData.caster=!0,I.geometry=I.geometry.clone(),I.skeleton.update();let X=new je({roughness:.62,metalness:0,vertexColors:!0}),H=this.U;X.onBeforeCompile=Ae=>{Object.assign(Ae.uniforms,H),Ae.vertexShader=Ae.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest; attribute float aGroup;`+Xd).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf) * .75; if (k > 0.0){ float cx = sign(aRest.x) * uFootX; objectNormal = normalize(mix(objectNormal, normalize(vec3((aRest.x - cx) * 7.0, 1.0, (zf - .74) * 3.0)), k)); } }`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = aRest; vGroup = aGroup; vKUv = uv;
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf); float cx = sign(aRest.x) * uFootX; transformed.x -= (aRest.x - cx) * .3 * k; }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
int kp = kitPart(aRest, aGroup); float kth = kitThick(kp) + kitFlare(kp, aRest, aGroup);
if (int(aGroup + .5) == 2 || int(aGroup + .5) == 3) kth += uArmW;
if (kp == 1) kth *= clamp((uNeck - .03 - aRest.y) / .06, 0.0, 1.0);
if (kp == 0 && int(aGroup + .5) == 8) kth += uHairH * texture2D(uMask, uv).r;
transformed += objectNormal * kth;`),Ae.fragmentShader=Ae.fragmentShader.replace("#include <common>","#include <common>"+Xd+fy).replace("#include <color_fragment>",`int kPart = kitPart(vRest, vGroup); vec3 kc = kitColor(kPart);
if (kPart == 0){ vec4 mk = texture2D(uMask, vKUv); vec3 m2 = texture2D(uMask2, vKUv).rgb; kc = mix(kc, uBeard, m2.r * uBeardW); kc = mix(kc, uLip, mk.g); kc = mix(kc, uBrow, smoothstep(uBrowT, uBrowT + .4, mk.b) * uBrowW); kc = mix(kc, uScalp, mk.r * uScalpW); kc *= (1.0 - .14 * mk.a) * (1.0 - .55 * m2.g) * vColor.rgb; }
diffuseColor.rgb *= kc;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (kPart == 0) roughnessFactor = .5; else if (kPart == 4) roughnessFactor = .3;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+dy)},X.customProgramCacheKey=()=>"kit3d",I.material=X;let W=I.geometry,G=W.attributes.skinIndex,O=W.attributes.skinWeight,V=W.attributes.position.count,F=new Float32Array(V*3),se=new Float32Array(V),ce=new Uint8Array(V),he=I.skeleton.bones;for(let Ae=0;Ae<V;Ae++){let Ve=0,Z=-1;for(let $=0;$<4;$++){let ye=O.getComponent(Ae,$);ye>Z&&(Z=ye,Ve=G.getComponent(Ae,$))}I.getVertexPosition(Ae,l);let oe=he[Ve].name,fe=uy(oe);F[Ae*3]=l.x,F[Ae*3+1]=l.y,F[Ae*3+2]=l.z,se[Ae]=fe,ce[Ae]=ly.test(oe)?1:0,(fe===1||fe===4)&&(Math.abs(l.x-.062)<.03&&l.y>v-.115&&l.y<v-.065&&(b.chest=Math.max(b.chest,l.z)),Math.abs(l.x)<.09&&l.y>v-.31&&l.y<v-.24&&(b.chestLo=Math.max(b.chestLo,l.z)),Math.abs(l.x)<.1&&l.y>v-.27&&l.y<v-.08&&(b.back=Math.min(b.back,l.z))),fe===5&&l.x<-.05&&l.x>-.13&&l.y>T-.09&&l.y<T+.01&&(b.thigh=Math.max(b.thigh,l.z)),fe===7&&(D.y=Math.min(D.y,l.y),D.z0=Math.min(D.z0,l.z),D.z1=Math.max(D.z1,l.z),D.x+=Math.abs(l.x),D.n++),oe==="Head"&&C.push([l.x,l.y,l.z])}W.setAttribute("aRest",new wt(F,3)),W.setAttribute("aGroup",new wt(se,1)),this.parts.push({mesh:I,arm:ce})}),this.fb=D,D.n&&(this.U.uFootY.value=D.y,this.U.uHeelZ.value=D.z0,this.U.uToeZ.value=D.z1,this.U.uFootX.value=D.x/D.n);let _=Math.max(...C.map(I=>I[1])),y=(I,X=.03)=>{let H={front:-9,back:9,half:0};for(let[W,G,O]of C)Math.abs(G-(_-I))>.012||(H.back=Math.min(H.back,O),H.half=Math.max(H.half,Math.abs(W)),Math.abs(W)<X&&(H.front=Math.max(H.front,O)));return H};this.head={top:_,skull:y(.04),skull2:y(.07),mid:y(_-o.eye[1],.1)}}pin(e,t,n,i){let r=this.bones[e];if(!r)return;let o=new He().copy(r.matrixWorld).invert(),a=new tt;return r.getWorldQuaternion(a),t.position.copy(n).applyMatrix4(o),t.quaternion.copy(a).invert(),i&&t.quaternion.multiply(i),r.add(t),t}irisColor(){let e=this.p,t=_u.indexOf(e.skin),n=((e.num||0)*13+(e.hair||"").charCodeAt(2))%5;return t>=3||t<0?["#3a2314","#4a2a16","#2d1a0e","#4a2a16","#5a3a1a"][n]:["#5a3a1a","#6b4b20","#5d7a8a","#4e7a5a","#3a2314"][n]}face(){let e=this.p,t=this.kit,n=e.skin||"#e0ac85",i=e.hair||"#1b1410",r=e.hs||0,o=t.trim||"#ffffff",a=(V,F,se)=>new L(V,F,se),c=this.J,l=this.head,h=l.top,u=c.eye[1],f=(l.mid.front+l.mid.back)/2,d=Math.max(l.skull.half,l.skull2.half)+.003,g=h-u+.002,A=(l.mid.front-l.mid.back)/2+.002,m=new je({color:i,map:this.hairTex,bumpMap:this.hairTex,bumpScale:.0025,roughness:.8,vertexColors:!0}),p=Math.acos(Math.min(.95,.062/g))/Ii,x=74,w=112,v=(V,F=p,se=w,ce=x)=>{let he=new Ue(gy(d,g,A,V,F*Ii,ce*Ii,se*Ii,e.num||1),m);return he.castShadow=!0,he.userData.caster=!0,this.pin("Head",he,a(0,u,f))},T=(V,F)=>.009*(1-Et((F-.35)/.65))+.0015*Math.max(0,Math.cos(V))*(1-Et(F/.3))+.0015,b=(V,F)=>.007*(1-Et((F-.7)/.3))+.0015;r===2?(this.hairBig=v((V,F)=>.034*(1-Et((F-.75)/.25))+.003,60,118,80),this.hairR=A+.034):r===0?v(T):r===3?v(e.fem?b:T,p,100,70):(r===4||r===5)&&v(b,p,128,76);let C=V=>{let F=V.attributes.position.count;return V.setAttribute("color",new rt(new Float32Array(F*3).fill(1),3)),V},D=(V,F,se=1)=>{let ce=C(new ci(V,14,10));ce.scale(1,se,1);let he=new Ue(ce,m);return he.castShadow=!0,he.userData.caster=!0,this.pin("Head",he,F)};if(r===3&&D(.028,a(0,h+.012,f-.035),.8),r===5&&D(.036,a(0,h-.045,l.mid.back-.015),.85),r===4){let V=new Ue(C(new Ba(.021,.17,4,10)),m);V.geometry.translate(0,-.1,0),this.tail=this.pin("Head",V,a(0,h-.075,l.mid.back+.002),new tt().setFromAxisAngle(Mr,.4)),this.tailBase=new tt,this.bones.Head.getWorldQuaternion(this.tailBase),this.tailBase.invert()}let _=this.depth,y=String(e.num||0),I='Oswald, Impact, "Arial Narrow", sans-serif',X=c.neck_01.head[1],H=c.thigh_l.head[1],W=(V,F,se,ce)=>{V.font="700 "+se+"px "+I;let he=V.measureText(F).width;he>ce&&(V.font="700 "+Math.floor(se*ce/he)+"px "+I)},G=V=>kt(128,160,(F,se,ce)=>{F.fillStyle=o,W(F,V,136,112),F.textAlign="center",F.textBaseline="middle",F.fillText(V,se/2,ce/2+6)}),O=(V,F,se,ce,he,Ae)=>{let Ve=new Ue(new Yt(V,F),new je({map:se,transparent:!0,roughness:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return Ve.renderOrder=1,this.pin(ce,Ve,he,Ae)};if(e.num&&!t.plain&&_.back<9&&O(.2,.25,G(y),"spine_03",a(0,X-.195,_.back-.016),new tt().setFromAxisAngle(new L(0,1,0),Math.PI)),this.fb&&this.fb.n&&this.role!=="press"){let V=this.fb,F=new je({color:this.bootLk.acc,roughness:.4}),se=c.ball_l.head[2],ce=[[.03,.016,.012],[.13,.024,.012],[.165,.03,.012],[.2,.022,.011]];this.studs=[];for(let[he,Ae]of[["l",1],["r",-1]]){let Ve=Ae*V.x/V.n,Z={foot:[],ball:[]};for(let[oe,fe,$]of ce)for(let ye of[-1,1]){let Le=new ws(.0065,$,6);Le.rotateX(Math.PI);let We=V.z0+oe;Le.translate(Ve+ye*fe,V.y-$/2+.003,We),(We>se-.01?Z.ball:Z.foot).push(Le)}for(let[oe,fe]of[["foot_"+he,Z.foot],["ball_"+he,Z.ball]]){if(!fe.length)continue;let $=new Ue(Es(fe),F);$.castShadow=!1,$.userData.caster=!1;let ye=this.pin(oe,$,a(0,0,0));ye&&this.studs.push(ye)}}}if(_.chest>-9&&!t.plain){let V=new Ue(new qi(.026,18),new je({color:o,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}));this.pin("spine_03",V,a(.062,X-.09,_.chest+.014));let F=new Ue(new qi(.015,14),new je({color:t.shirt2||t.shirt,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}));this.pin("spine_03",F,a(.062,X-.09,_.chest+.016))}_.chestLo>-9&&t.pat!=="hoops"&&t.sponsor!==""&&O(.19,.05,kt(304,80,(V,F,se)=>{V.fillStyle=t.plain?"#15161a":o;let ce=t.sponsor||(e.fem?"FLASHLAG":"GARAGE GYM");W(V,ce,54,280),V.textAlign="center",V.textBaseline="middle",V.fillText(ce,F/2,se/2+2)}),"spine_02",a(0,X-.275,_.chestLo+.016)),e.num&&!t.plain&&_.thigh>-9&&O(.055,.07,G(y),"pelvis",a(-.09,H-.04,_.thigh+.012))}hands(){let e=this.J;for(let t of["l","r"]){let n=e["index_01_"+t],i=e["pinky_01_"+t],r=e["thumb_01_"+t];if(!n||!i||!r)continue;let o=n.dir.clone(),a=hn(n.head).sub(hn(i.head)).normalize(),c=o.clone().cross(a).normalize();c.dot(hn(r.head).sub(hn(n.head)))<0&&c.negate();for(let h of["index","middle","ring","pinky"])for(let u of["01","02","03"]){let f=this.bones[`${h}_${u}_${t}`];if(!f)continue;let d=e[f.name].dir.clone().cross(c).normalize();f.quaternion.setFromAxisAngle(d,u==="01"?.3:u==="02"?.45:.35)}let l=this.bones["thumb_01_"+t];if(l){let h=r.dir.clone().cross(c).normalize();l.quaternion.setFromAxisAngle(h,.25)}}this.model.updateMatrixWorld(!0)}heading(e){let t=this.E,n=this.P,i=this.p,r=0,o=0;for(let A=0;A<6;A++){let m=t.vel(i,e-A*.05);r+=m.vx,o+=m.vy}r/=6,o/=6;let a=Math.hypot(r,o),c=Et((a-.3)/.9),l=0,h=i.face===-1?1:-1;if(i.keepHdg&&this.hdg&&(l=this.hdg.x,h=this.hdg.y),n.pk&&e<n.pk.tk+.1&&this.role!=="kicker"&&this.role!=="gk"){let A=t.at(i,e);l=-A.x,h=11-A.y;let m=Math.hypot(l,h)||1;l/=m,h/=m}let u=c*(a?r/a:0)+(1-c)*l,f=c*(a?o/a:0)+(1-c)*h,d=this.kickInfo(e);d&&d.u>0&&(u=u*(1-d.u)+d.dx*d.u,f=f*(1-d.u)+d.dy*d.u);let g=Math.hypot(u,f)||1;return{x:u/g,y:f/g,sp:a,vx:r,vy:o}}kickInfo(e){let t=this.E,n=this.P,i=this.p,r=n.shot,o=null;if(r&&r.r===i&&e>r.ts-.5&&e<r.ts+.75?o=r.ts:i.kickAt!=null&&e>i.kickAt-.5&&e<i.kickAt+.75&&(o=i.kickAt),o==null)return null;let a=t.ballAt(n,o+.02),c=t.ballAt(n,o+.22),l=c.x-a.x,h=c.y-a.y,u=Math.hypot(l,h)||1;l/=u,h/=u;let f=e<o-.2?Et((e-o+.5)/.3):e<o+.35?1:1-Et((e-o-.35)/.4);return(!this._ki||this._ki.a!==o)&&(this._ki={a:o,style:r&&r.r===i&&o===r.ts?"inst":t.kickStyle(n,o),v:t.pspd(i,o-.15)}),{a:o,u:f,dx:l,dy:h,k:(e-o+.3)/.75,style:this._ki.style,v:this._ki.v}}kickSetup(e){if(this._ks&&this._ks.a===e.a)return this._ks;let t=this.E,n=this.P,i=this.p,r=e.a,o=t.at(i,r),a=t.ballAt(n,r-.001),c=a.x-o.x,l=a.y-o.y,h=c*e.dx+l*e.dy,u=c*e.dy-l*e.dx,f=u>=0?0:1,d=Math.sign(this.J.thigh_r.head[0])||-1,g=this.J[f?"thigh_l":"thigh_r"].head[0]*this.sc,A=t.pose(e.v,t.phase(i,r),1,0);t.kickPose(A,.4,e.v,1,f,e.style);let m=A.legs[f],p=m.ft.x+(m.toe.x-m.ft.x)*(e.style==="side"?.35:.8),x=g-(e.style==="side"?Math.sign(g)*.05:0),w=u*d-x,v=h-.11-p,T=Math.max(-.2,Math.min(.2,w/.9));return this._ks={a:r,foot:f,lat:T,sx:Math.max(-.45,Math.min(.45,w-T*.9)),sz:Math.max(-.45,Math.min(.45,v))}}update(e,t,n){let i=this.E,r=this.P,o=this.p,a=i.at(o,e),c=this.heading(e);if(!this.hdg)this.hdg={x:c.x,y:c.y};else{let G=1-Math.exp(-t/.09);this.hdg.x+=(c.x-this.hdg.x)*G,this.hdg.y+=(c.y-this.hdg.y)*G;let O=Math.hypot(this.hdg.x,this.hdg.y)||1;this.hdg.x/=O,this.hdg.y/=O}if(this.group.position.copy(Ie(a.x,a.y,0)),this.group.rotation.y=Math.atan2(-this.hdg.y,-this.hdg.x),this.studs&&n&&n.cam){let G=n.cam.position.distanceTo(this.group.position)<30;if(G!==this.studsOn){this.studsOn=G;for(let O of this.studs)O.visible=G}}let l=i.pspd(o,e),h=i.phase(o,e),u=(i.pspd(o,e)-i.pspd(o,e-.12))/.12,f=i.pose(l,h,1,u),d=this.kickInfo(e),g=d?this.kickSetup(d):null;d&&d.k>0&&d.k<1&&(i.kickPose(f,d.k,d.v,1,g.foot,d.style),f.legs[g.foot].lat=g.lat),i.actPose&&i.actPose(f,o,e);let A=Math.hypot(c.vx,c.vy),m=A>.3?(c.vx*this.hdg.x+c.vy*this.hdg.y)/A:1,p=A>.3&&Math.sign(this.hdg.x*c.vy-this.hdg.y*c.vx)||1,x=A>.3?Math.acos(Math.max(-1,Math.min(1,m))):0,w=f.kick?f.kick.bl:0,v=Et((x-115*Ii)/(45*Ii))*(1-w),T=Et((x-35*Ii)/(45*Ii))*(1-v)*(1-w),b=Et((l-.25)/.7);b<1&&(f.lean+=(1-b)*.012*Math.sin(e*1.3+this.ph0));{let G=Math.atan2(this.hdg.y,this.hdg.x),O=this.pAng==null?0:G-this.pAng;O=Math.atan2(Math.sin(O),Math.cos(O)),this.pAng=G;let V=t>0?O/t:0;this.omega=(this.omega||0)+(V-(this.omega||0))*(1-Math.exp(-t/.15))}let C=Math.max(-.2,Math.min(.2,-.03*this.omega*l))*b;if(this.role==="gk"&&!(d&&d.k>0&&d.k<1)){let G=i.ballAt(r,e),O=Et((38-Math.hypot(G.x,G.y))/12)*(1-Et((l-.8)/1.2));O>0&&vy(f,O)}let D=d&&d.k>0&&d.k<1,_=D?0:Math.cos(h)*(3+4*Math.min(1,l/7))*Ii*(1-T)*Et((l-.3)/1.2);this.applyPose(f,T,p,(1-b)*.02*Math.sin(e*.9+this.ph0)+C,_,b,v);let y=0;if(i.moPose){let G=i.moPose(o,e);G&&G.w>0&&(this.moApply(G.S,G.w),y=G.w)}!y&&this.moOn&&(this.moOn=!1,this.shadow.position.set(0,.015,0)),this.lookAR=0;{let G=i.reactOf(r,o,e);if(G){let O=G.k,V=G.w;G.pose==="up1"?(this.armUp("r",O,V),this.lookAR=O):G.pose==="up2"?(this.armUp("r",O,V),this.armUp("l",O,-V)):G.pose==="head"?this.armsHead(O):G.pose==="out"&&(this.armsOut(O),this.lookAR=O*.8)}}if(o.letRun!=null){let G=Et((e-o.letRun)/.3)*(1-Et((e-o.letRun-1.1)/.4));G>0&&(this.armUp("r",G*.7),this.armUp("l",G*.7))}{let G=i.ballAt(r,e),O=G.x-a.x,V=G.y-a.y,F=Math.hypot(O,V)||1,se=(O*this.hdg.x+V*this.hdg.y)/F,ce=(this.hdg.x*V-this.hdg.y*O)/F,he=F<.6?0:Math.max(-1.05,Math.min(1.05,Math.atan2(ce,se)))*(1-.6*Et((l-4)/3))*(D?1-Et(d.k/.2):1);if(this.lookAR>0){let oe=i.SIDE.x-a.x,fe=Math.abs(oe)||1,$=Math.max(-1.05,Math.min(1.05,Math.atan2(-this.hdg.y*oe/fe,oe*this.hdg.x/fe)));he=he*(1-this.lookAR)+$*this.lookAR}he*=1-y,this.look+=(he-this.look)*(1-Math.exp(-t/.25));let Ae=new tt().setFromAxisAngle(yu,this.look*.65),Ve=new tt().setFromAxisAngle(yu,this.look*.35),Z=f.kick?.42*f.kick.look:0;this.bones.Head.quaternion.multiply(Ae).multiply(new tt().setFromAxisAngle(Mr,Z*.7)),this.bones.neck_01.quaternion.multiply(Ve).multiply(new tt().setFromAxisAngle(Mr,Z*.3))}if(this.hdrUp=0,this.o.hdr&&this.role==="passer"&&e>-.45&&e<.5&&this.header((e+.45)/.95),this.tail){let G=Math.sin(h*2)*.22*Math.min(1,l/3);this.tail.quaternion.copy(this.tailBase).multiply(new tt().setFromAxisAngle(Mr,.4+G))}{let G=g&&!this.role.startsWith("def")&&this.role!=="gk"?Et((e-d.a+.5)/.35)*(1-Et((e-d.a-.255)/.35)):0;this.model.position.x=g?g.sx*G:0,this.model.position.z=g?g.sz*G:0}this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0);let I=this.lowest()-this.lift,X=I<-.01?-I-.01:0;this.lift+=(X-this.lift)*(1-Math.exp(-t/(X>this.lift?.04:.18))),Math.abs(this.lift)>1e-4&&(this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0)),this.shadow.scale.set(1.1+.25*b,.9,1);let H=this.role==="gk"&&o._dive&&e>=o._dive.t0?o._dive:null;H?this.dive(e-H.t0,Math.sign(-this.hdg.y*H.side)||1):this.diving&&(this.diving=!1,this.model.quaternion.identity(),this.shadow.position.x=0,this.model.updateMatrixWorld(!0));let W=(f.body&&Math.abs(f.body.roll)>.001?f.body.roll:0)*(1-y);Math.abs(W)>.001?this.roll(W):this.rolled&&(this.rolled=!1,this.model.quaternion.identity(),this.model.updateMatrixWorld(!0))}moApply(e,t){let n=this.bones,i=this.J,r=this.worldQ,o=this.sc,a=x=>new L(x[2],x[1],x[0]),c=(x,w)=>a(e[w]).sub(a(e[x])).normalize(),l=(x,w)=>x.clone().sub(w.clone().multiplyScalar(x.dot(w))),h=(x,w,v,T)=>{let b=new tt().setFromUnitVectors(x,w);if(!T)return b;let C=l(v.clone().applyQuaternion(b),w),D=l(T,w);return C.lengthSq()<1e-4||D.lengthSq()<1e-4?b:(C.normalize(),D.normalize(),new tt().setFromAxisAngle(w,Math.atan2(C.clone().cross(D).dot(w),C.dot(D))).multiply(b))},u=(x,w)=>{let v=n[x];if(!v)return;let T=v.parent&&v.parent.isBone?r[v.parent.name]:Er,b=r[x]||T.clone().multiply(v.quaternion),C=b.clone().slerp(w,t);v.quaternion.copy(T.clone().invert().multiply(C)),r[x]=C},f=hn(i.thigh_l.head).sub(hn(i.thigh_r.head)).normalize(),d=a(e.hipL).sub(a(e.hipR)).normalize(),g=a(e.shL).sub(a(e.shR)).normalize();u("pelvis",h(hn(i.spine_01.head).sub(hn(i.pelvis.head)).normalize(),c("pelvis","spine1"),f,d)),u("spine_01",h(i.spine_01.dir,c("spine1","spine2"),f,d.clone().lerp(g,.35).normalize())),u("spine_02",h(i.spine_02.dir,c("spine2","chest"),f,d.clone().lerp(g,.7).normalize())),u("spine_03",h(i.spine_03.dir,c("spine2","chest"),f,g)),u("neck_01",h(i.neck_01.dir,c("chest","neck"),f,g)),u("Head",h(i.Head.dir,c("neck","headTop"),f,g));for(let[x,w,v,T,b]of[["l","shL","elbL","wrL","handL"],["r","shR","elbR","wrR","handR"]]){u("clavicle_"+x,h(i["clavicle_"+x].dir,c("chest",w)));let C=c(w,v),D=c(v,T),_=l(D,C);u("upperarm_"+x,h(i["upperarm_"+x].dir,C,wr,_.length()>.35?_:null)),u("lowerarm_"+x,h(i["lowerarm_"+x].dir,D)),u("hand_"+x,h(i["hand_"+x].dir,c(T,b)))}for(let[x,w,v,T,b]of[["l","hipL","kneeL","ankleL","toeL"],["r","hipR","kneeR","ankleR","toeR"]]){let C=c(w,v),D=c(v,T),_=l(D,C),y=l(C,D);u("thigh_"+x,h(i["thigh_"+x].dir,C,wr,_.length()>.3?_.negate():null)),u("calf_"+x,h(i["calf_"+x].dir,D,wr,y.length()>.3?y:null)),u("foot_"+x,h(i["foot_"+x].dir,c(T,b)));let I=n["ball_"+x];I&&(r["ball_"+x]=r["foot_"+x].clone().multiply(I.quaternion))}let A=hn(i.thigh_l.head).add(hn(i.thigh_r.head)).multiplyScalar(.5),m=A.sub(hn(i.pelvis.head)).applyQuaternion(r.pelvis),p=a(e.hipL).add(a(e.hipR)).multiplyScalar(.5/o);n.pelvis.position.lerp(p.sub(m),t),this.shadow.position.set(p.x*o*t,.015,p.z*o*t),this.moOn=!0}legTo(e,t,n,i){let r=this.bones,o=this.J,a=this.worldQ,c=r["thigh_"+e],l=r["calf_"+e],h=c.parent&&c.parent.isBone&&a[c.parent.name]||Er,u=new tt().setFromUnitVectors(o["thigh_"+e].dir,new L(...n).normalize());c.quaternion.slerp(h.clone().invert().multiply(u),t),a["thigh_"+e]=h.clone().multiply(c.quaternion);let f=new tt().setFromUnitVectors(o["calf_"+e].dir,new L(...i).normalize());l.quaternion.slerp(a["thigh_"+e].clone().invert().multiply(f),t),a["calf_"+e]=a["thigh_"+e].clone().multiply(l.quaternion)}dive(e,t){let n=this.bones,i=this.model,r=Et(e/.5)*1.45,o=Math.sin(Math.PI*Math.min(1,e/.7))*.32,a=Et(e/.3);this.armTo("r",a,[t*.95,.9,.25],[t*.95,.95,.15]),this.armTo("l",a,[t*.95,.9,.25],[t*.95,.95,.15]),this.legTo(t>0?"l":"r",a,[t*.1,-1,.05],[t*.05,-1,.1]),this.legTo(t>0?"r":"l",a,[-t*.3,-.9,.2],[-t*.2,-.55,-.8]),i.quaternion.identity(),i.updateMatrixWorld(!0);let c=new L,l=new L;n.thigh_l.getWorldPosition(c),n.thigh_r.getWorldPosition(l),c.add(l).multiplyScalar(.5),this.group.worldToLocal(c);let h=c.y+o+(.22-c.y)*Et((e-.35)/.35),u=new tt().setFromAxisAngle(wr,-r*t),f=c.clone().sub(i.position),d=f.clone().applyQuaternion(u);i.quaternion.copy(u),i.position.set(c.x+t*.15*Et(e/.5)-d.x,h-d.y,c.z-d.z),i.updateMatrixWorld(!0),this.shadow.scale.set(1.1+1.3*Math.sin(r),.9,1),this.shadow.position.x=t*.5*Math.sin(r),this.diving=!0}roll(e){let t=this.bones,n=this.model;n.quaternion.identity(),n.updateMatrixWorld(!0);let i=new L,r=new L;t.thigh_l.getWorldPosition(i),t.thigh_r.getWorldPosition(r),i.add(r).multiplyScalar(.5),this.group.worldToLocal(i);let o=new tt().setFromAxisAngle(wr,e),a=i.clone().sub(n.position),c=a.clone().applyQuaternion(o);n.quaternion.copy(o),n.position.set(i.x-c.x,i.y-c.y,i.z-c.z),n.updateMatrixWorld(!0),this.rolled=!0,this.shadow.scale.set(1.1+.9*Math.abs(Math.sin(e)),.9,1)}applyPose(e,t,n,i,r=0,o=0,a=0){let c=this.bones,l=this.J,h=this.worldQ,u=this.sc,f=v=>new tt().setFromAxisAngle(Mr,v),d=v=>new tt().setFromAxisAngle(wr,v),g=v=>{let T=c[v],b=T.parent&&T.parent.isBone?h[T.parent.name]:Er;return h[v]=b.clone().multiply(T.quaternion)},A=v=>new tt().setFromAxisAngle(yu,v),m=(v,T)=>{let b=c[v];if(!b)return;let C=b.parent&&b.parent.isBone?h[b.parent.name]:Er;b.quaternion.copy(C.clone().invert().multiply(T)),g(v)},p=(v,T)=>new tt().setFromUnitVectors(v,T),x=(v,T)=>new L(v.x,-Math.cos(T),Math.sin(T)).normalize();g("root");{let v=l.thigh_l.head,T=l.pelvis.head,b=e.hip.y*(this.legK||1);c.pelvis.position.set(T[0],T[1]+(b/u-v[1]),T[2]+(e.hip.x/u-v[2])),m("pelvis",A(r).multiply(d(i)))}let w=e.lean;["spine_01","spine_02","spine_03"].forEach((v,T)=>m(v,A(r*[.4,-.2,-.8][T]).multiply(f(w))));for(let v of["neck_01","Head"])m(v,f(w*.45));for(let v of["clavicle_l","clavicle_r"])m(v,A(-r*.9).multiply(f(w)));[["r",0],["l",1]].forEach(([v,T])=>{let b=e.legs[T],C=e.hip,D=Math.atan2(b.kn.x-C.x,C.y-b.kn.y),_=2*D*a,y=D-_,I=Math.atan2(b.ft.x-b.kn.x,b.kn.y-b.ft.y)-_,X=Math.atan2(b.toe.x-b.ft.x,b.ft.y-b.toe.y)-_,H=y*t*n+(b.lat||0),W=1-t,G=l["thigh_"+v].dir,O=l["calf_"+v].dir,V=l["foot_"+v].dir,F=Math.atan2(V.z,-V.y);m("thigh_"+v,d(H).multiply(p(G,x(G,y*W)))),m("calf_"+v,d(H).multiply(p(O,x(O,I*W+y*t*.5)))),m("foot_"+v,d(H).multiply(p(V,x(V,F+(X-F)*W+my*t)))),g("ball_"+v)}),[["r",0,-1],["l",1,1]].forEach(([v,T,b])=>{let C=e.arms[T],D=e.sh,_={x:C.el.x-D.x,y:C.el.y-D.y},y={x:C.hd.x-C.el.x,y:C.hd.y-C.el.y},I=Math.max(-1,Math.min(1,(C.hd.x-D.x)/.3))*o,X=(e.armOut||0)+(C.out||0),H=new L(b*(.16+X-.04*I),_.y,_.x).normalize(),W=new L(b*(.06+X*.8-.2*Math.max(0,I)+.06*Math.max(0,-I)),y.y,y.x).normalize();m("upperarm_"+v,p(l["upperarm_"+v].dir,H)),m("lowerarm_"+v,p(l["lowerarm_"+v].dir,W)),g("hand_"+v)})}armTo(e,t,n,i){let r=this.bones,o=this.J,a=this.worldQ,c=a["clavicle_"+e]||Er,l=new tt().setFromUnitVectors(o["upperarm_"+e].dir,new L(...n).normalize());r["upperarm_"+e].quaternion.slerp(c.clone().invert().multiply(l),t),a["upperarm_"+e]=c.clone().multiply(r["upperarm_"+e].quaternion);let h=a["upperarm_"+e],u=new tt().setFromUnitVectors(o["lowerarm_"+e].dir,new L(...i).normalize());r["lowerarm_"+e].quaternion.slerp(h.clone().invert().multiply(u),t)}armUp(e,t,n=0){let i=e==="r"?-1:1;this.armTo(e,t,[i*.3,1,.12],[i*(.22+.3*n),1,.06-.1*Math.abs(n)])}armsHead(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.6,.7,.3],[-n*.95,.2,-.15])}}armsOut(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.92,-.3,.22],[n*.7,-.05,.7])}}header(e){let t=this.bones,n=e<.3?-.12*Math.sin(Math.PI*e/.3):e<.85?.38*Math.sin(Math.PI*(e-.3)/.55):0;this.hdrUp=n;let i=e<.45?-.35*Et((e-.25)/.2):e<.6?-.35+.9*Et((e-.45)/.15):.55*(1-Et((e-.6)/.3)),r=new tt().setFromAxisAngle(Mr,i);t.Head.quaternion.multiply(r),t.neck_01.quaternion.multiply(r)}nearest(){let e=new L,t=null;for(let{mesh:a,arm:c}of this.parts){a.skeleton.update();let l=a.geometry.attributes.position.count;for(let h=0;h<l;h+=2){if(c[h])continue;a.getVertexPosition(h,e),e.applyMatrix4(a.matrixWorld);let u=-e.x;(!t||u<t.y)&&(t={y:u,z:e.y,i:h,mesh:a})}}let n=t.mesh.geometry.attributes.skinIndex,i=t.mesh.geometry.attributes.skinWeight,r=0,o=-1;for(let a=0;a<4;a++){let c=i.getComponent(t.i,a);c>o&&(o=c,r=n.getComponent(t.i,a))}if(t.part=t.mesh.skeleton.bones[r].name,this.hairBig){this.hairBig.getWorldPosition(e);let a=-e.x-this.hairR*this.sc;a<t.y&&(t={y:a,z:e.y,part:"hair"})}return t}},qa=class{constructor(e,t,n){this.E=n,this.scene=new Lt,e.add(this.scene),this.list=[],this.flashes=[],this.shadowTex=kt(64,64,m=>{let p=m.createRadialGradient(32,32,2,32,32,30);p.addColorStop(0,"rgba(0,0,0,.3)"),p.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=p,m.fillRect(0,0,64,64)});let i={E:n,P:{},scene:this.scene,shadowTex:this.shadowTex,hdr:!1},r=(m,p)=>m+Math.random()*(p-m),o=m=>m[Math.floor(Math.random()*m.length)],a=new je({color:"#1d1f24",roughness:.7}),c=new je({color:"#e9e3d4",roughness:.6}),l=kt(128,128,(m,p,x)=>{let w=m.createRadialGradient(64,64,2,64,64,64);w.addColorStop(0,"rgba(255,248,225,.9)"),w.addColorStop(.25,"rgba(255,240,210,.35)"),w.addColorStop(1,"rgba(255,240,210,0)"),m.fillStyle=w,m.fillRect(0,0,p,x)}),h={x:0,y:.5},u=.2,f={x:Math.sin(u)*.52,y:h.y+Math.cos(u)*.52},d=m=>({kn:{x:.4+m,y:.47},ft:{x:.43+m,y:.04},toe:{x:.58+m,y:.02}}),g=()=>({el:{x:f.x+.1,y:f.y-.24},hd:{x:f.x+.2,y:f.y+.12},out:-.09}),A={hip:h,lean:u,sh:f,legs:[d(.02),d(-.02)],arms:[g(),g()],armOut:0};for(let m=-16;m<=16.01;m+=r(2,3.4)){if(Math.abs(m)<4.8)continue;let p=m+r(-.2,.2),x=-3.4+r(-.5,.5),w=p*r(-.1,.5),v=r(4,16),T=Math.random()<.4,b=T?"#d9e34a":o(["#3a4252","#6b7280","#3d5a9a","#8e95a3","#7a6a4f","#2f6b5a","#1f2430"]),C=o(["#1a1c22","#2b2f3a","#4a4336","#1f2a3a"]),D={shirt:b,shirt2:b,shorts:C,socks:C,trim:b,plain:!0,long:!0,sponsor:T?"PRESS":""},_={x:p,y:x,vx:0,vy:0,skin:o(_u),hair:o(["#1b1410","#2b1d14","#4a3020","#6b4a2a","#151515"]),num:1+Math.floor(Math.random()*30),hs:o([0,0,0,1,3]),ls:!0,boot:"#1b1d22",cap:Math.random()<.6,lens:r(.3,.5),r:Math.random(),yaw:Math.atan2(v-x,w-p)},y=new Ja(i,_,D,"press",t);y.applyPose(A,0,1,0),y.model.position.y=0,y.model.updateMatrixWorld(!0),y.model.position.y=-y.lowest(),y.model.updateMatrixWorld(!0),y.model.traverse($=>{$.isMesh&&$.name!=="Body"&&($.castShadow=!1,$.userData.caster=!1)});let I=$=>{let ye=new L;return y.bones[$].getWorldPosition(ye),y.group.worldToLocal(ye)},X=I("hand_l"),H=I("hand_r"),W=I("thigh_l"),G=I("thigh_r"),O=I("Head"),V=X.clone().add(H).multiplyScalar(.5);V.z+=.05,V.y=O.y-.02;let F=Math.min(W.y,G.y)-.09,se=(W.z+G.z)/2-.02,ce=($,ye,Le)=>new Tn($,ye,Le),he=($,ye,Le=10)=>new jn($,$,ye,Le),Ae=[Math.PI,1.05,-1.05].map($=>{let ye=Math.hypot(.2,F),Le=Math.atan2(.2,F);return he(.012,ye,6).rotateX(-Le).rotateY($).translate(Math.sin($)*.1,F/2,se+Math.cos($)*.1)}),Ve=Es([he(.16,.035,12).translate(0,F,se),...Ae,ce(.15,.1,.08).translate(V.x,V.y,V.z),he(.062,.05,14).rotateX(Math.PI/2).translate(V.x,V.y,V.z+.07+_.lens),he(.012,V.y,6).translate(V.x,V.y/2,V.z+.04+_.lens*.6)]),Z=he(.05,_.lens,14).rotateX(Math.PI/2).translate(V.x,V.y,V.z+.04+_.lens/2),oe=new Ue(Es([Ve,Z],!0),[a,c]);if(oe.castShadow=!1,y.group.add(oe),_.cap){let $=y.head,ye=Math.max($.skull.half,$.skull2.half)+.012,Le=($.mid.front+$.mid.back)/2,We=new je({color:o(["#1a1c22","#2b2f3a","#8a1c1c","#f2f2f2","#1f3d6b","#d9e34a"]),roughness:.85}),yt=Es([he(ye,.045,16).translate(0,0,0),ce(ye*1.3,.012,.11).translate(0,-.016,ye*.9)]);y.pin("Head",new Ue(yt,We),new L(0,$.top+.004,Le))}let fe=new Jn(new Nn({map:l,blending:Mi,depthWrite:!1,transparent:!0,opacity:.9}));fe.scale.set(2.4,2.4,1),fe.position.set(V.x,V.y+.1,V.z+.12),fe.visible=!1,fe.ph=_,y.group.add(fe),this.flashes.push(fe),y.group.position.copy(Ie(p,x,0)),y.hdg={x:Math.cos(_.yaw),y:Math.sin(_.yaw)},y.group.rotation.y=Math.atan2(-y.hdg.y,-y.hdg.x),y.shadow.scale.set(1,1,1),this.list.push(y)}this.full=.93}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}setFull(e){this.full=e;for(let t of this.list)t.group.visible=e>=.9||t.p.r<.4}update(e,t){if(!e)return;let n=1-Math.exp(-t/.4);for(let i of this.list){let r=i.p,a=Math.atan2(e.y-r.y,e.x-r.x)-r.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));let c=r.yaw+Math.max(-.95,Math.min(.95,a)),l=Math.atan2(i.hdg.y,i.hdg.x),h=c-l;h=Math.atan2(Math.sin(h),Math.cos(h)),l+=h*n,i.hdg={x:Math.cos(l),y:Math.sin(l)},i.group.rotation.y=Math.atan2(-i.hdg.y,-i.hdg.x)}}},Mr=new L(1,0,0),yu=new L(0,1,0),wr=new L(0,0,1),Er=new tt,my=.2;function gy(s,e,t,n,i,r,o,a=1,c=40,l=14){let h=[],u=[],f=[],d=[],g=[],A=a*9301+49297,m=()=>(A=(A*9301+49297)%233280,A/233280);for(let x=0;x<=c;x++){let w=x/c*Math.PI*2,v=Math.cos(w),T=Math.max(0,v)**2,b=Math.max(0,-v)**2,C=i*T+o*b+r*(1-T-b);for(let D=0;D<=l;D++){let _=D/l,y=1-Et((_-.78)/.22),I=n(w,_)*y+(x<c?(m()-.5)*.003*y:0),X=C*_,H=Math.sin(X),W=(s+I)*H*Math.sin(w),G=(e+I)*Math.cos(X),O=(t+I)*H*v;h.push(W,G,O);let V=new L(W/((s+I)*(s+I)),G/((e+I)*(e+I)),O/((t+I)*(t+I))).normalize();u.push(V.x,V.y,V.z),f.push(W/s*2.5,O/t*2.5-G/e*1.5);let F=1-.3*Et((_-.55)/.45);d.push(F,F,F)}}for(let x=0;x<=l;x++){let w=x*3,v=(c*(l+1)+x)*3;h[v]=h[w],h[v+1]=h[w+1],h[v+2]=h[w+2]}for(let x=0;x<c;x++)for(let w=0;w<l;w++){let v=x*(l+1)+w,T=v+l+1;g.push(v,v+1,T,T,v+1,T+1)}let p=new bt;return p.setAttribute("position",new rt(h,3)),p.setAttribute("normal",new rt(u,3)),p.setAttribute("uv",new rt(f,2)),p.setAttribute("color",new rt(d,3)),p.setIndex(g),p}function Ay(){let s=kt(256,256,(e,t,n)=>{e.fillStyle="#ffffff",e.fillRect(0,0,t,n);let i=7,r=()=>(i=(i*9301+49297)%233280,i/233280);for(let o=0;o<1400;o++){let a=r()*t,c=40+r()*120,l=r()*n,h=(r()-.5)*10,u=150+Math.floor(r()*90);e.strokeStyle=`rgb(${u},${u},${u})`,e.lineWidth=.6+r()*1.2,e.globalAlpha=.55;for(let f of[-n,0,n])e.beginPath(),e.moveTo(a,l+f),e.lineTo(a+h,l+c+f),e.stroke()}});return s.wrapS=s.wrapT=Kn,s.colorSpace=an,s}function vy(s,e){let i={x:s.hip.x,y:s.hip.y-.08*e};for(let h of s.legs){let u=h.ft.x-i.x,f=h.ft.y-i.y,d=Math.hypot(u,f),g=.47+.47-.004;d>g&&(u*=g/d,f*=g/d,d=g);let A=Math.atan2(f,u),m=Math.acos(Math.max(-1,Math.min(1,(.47*.47+d*d-.47*.47)/(2*.47*d)))),p=A+m;h.kn={x:i.x+Math.cos(p)*.47,y:i.y+Math.sin(p)*.47},h.ft={x:i.x+u,y:i.y+f}}s.hip=i,s.lean+=.2*e;let r={x:i.x+Math.sin(s.lean)*.52,y:i.y+Math.cos(s.lean)*.52},o=s.sh;s.sh=r,s.head={x:r.x+Math.sin(s.lean)*.2,y:r.y+.2};let a=h=>({x:h.x+r.x-o.x,y:h.y+r.y-o.y}),c={x:r.x+.14,y:r.y-.3},l={x:r.x+.3,y:r.y-.46};s.arms=s.arms.map(h=>({el:Qd(a(h.el),c,e),hd:Qd(a(h.hd),l,e)})),s.armOut=.13*e}var ja=.125;function Yd(s){let e=kt(512,256,(o,a,c)=>{o.fillStyle="#f6f7f9",o.fillRect(0,0,a,c);let l=(d,g,A,m,p)=>{o.strokeStyle=p,o.lineWidth=m,o.lineCap="round",o.beginPath();for(let x=-20;x<=a+20;x+=4){let w=A+g*Math.sin(x/a*Math.PI*4+d);x===-20?o.moveTo(x,w):o.lineTo(x,w)}o.stroke()},h=[[0,72,128,26],[Math.PI,72,128,26]];h.forEach(d=>l(d[0],d[1],d[2],d[3]+5,"#d8232a")),h.forEach(d=>l(d[0],d[1],d[2],d[3],"#15171c"));let u=document.createElement("canvas");u.width=a,u.height=c;let f=u.getContext("2d");h.forEach(d=>{f.strokeStyle="#000",f.lineWidth=d[3]-5,f.lineCap="round",f.beginPath();for(let g=-20;g<=a+20;g+=4){let A=d[2]+d[1]*Math.sin(g/a*Math.PI*4+d[0]);g===-20?f.moveTo(g,A):f.lineTo(g,A)}f.stroke()}),f.globalCompositeOperation="source-in",f.strokeStyle="#e0b85a",f.lineWidth=1.7;for(let d=-c;d<a+c;d+=6)f.beginPath(),f.moveTo(d,0),f.lineTo(d+c*.8,c),f.stroke();for(let d=-c;d<a+c;d+=23)f.beginPath(),f.moveTo(d+c,0),f.lineTo(d,c),f.stroke();o.globalAlpha=.9,o.drawImage(u,0,0),o.globalAlpha=1,o.strokeStyle="rgba(0,0,0,.08)",o.lineWidth=2;for(let d=0;d<4;d++)o.beginPath(),o.arc(d*128+64,d%2?40:216,34,0,7),o.stroke()}),t=new Lt;s.add(t);let n=new Ue(new ci(ja,24,16),new je({map:e,roughness:.35}));n.castShadow=!0,t.add(n),t.add(new Ue(new ci(ja*1.12,24,16),new Ot({color:"#000",side:$t})));let i=kt(64,64,o=>{let a=o.createRadialGradient(32,32,2,32,32,30);a.addColorStop(0,"rgba(0,0,0,.5)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,64,64)}),r=new Ue(new Yt(.5,.5),new Ot({map:i,transparent:!0,opacity:.45,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.y=.012,s.add(r),{ball:t,mesh:n,shadow:r,shadowTex:i}}var Jd=["hipL","hipR","kneeL","kneeR","ankleL","ankleR","toeL","toeR","spine1","spine2","chest","neck","headTop","shL","shR","elbL","elbR","wrL","wrR","handL","handR"];var Mu={fallBack:{n:45,d:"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"},fallFront:{n:44,d:"AADFAwAAB/UJBPT4DdAb/837968u56kEAakv8Kb9Awz/CRj9DiP8Dy77F0L7ES0PDSroAhcaCBTZCAUkGhTPDPwpIxXLEADEA/D/B/UJA/T4EdAZ/c38+q8r5akGBKot76b/BAz+Chf9ECL8ES36G0D5EywOECjoARgYEBPWAQYkIhfQAf4qLBnNIwDIA+H/B/UJAvT4FdAX+s79/a8k46kIB6kn7aYBBQz+Cxb8EiH7FCz6Hz74FisNEyfnARkXFxLV+wkkKhnR+AIrNBzQOgDQA9P/BvQIAfT4GdES987+AK4a4akICqkd6qUCBQv+DRX8FCD7GCr5Izv2GCkNFyXmARoWHxHU9g4kMhnU8QgrOx3UVgDcA8P/BvQIAPT4HdEN89D+A64O3qoJDagQ56UDBgv9DxT7Fx76Gyj5KDj1GigMGyLmARwWJQ/V9BMjOBfX7Q8qQRvYeADpA7P/BfMH//T3HdEI79H+Bq0D2qsHEacD4qQCBwr9EBP7GRz6HiX4LDX1HSYMHh/mAh4VKgzV9BkjPRPa7BYqRhbcwABhA5r/AvQH/ff3ENoF59v6/LwAz7/+A7n/0rb7CQj+Ew/7HRb6Ix33MSv0Ih4LIRjlDRsXKgfUAhkhPQrb/RgmRgzf/wDHAoz///YG+vn3AeAG4eP28cwEyNP29coDyMzxCgb+FAz7HxH5JRf1NCPzJhgKIhLlFxcaKQPTERggOwPcDxkjRATgLwEtAoT//fgG+fr48+UJ2+rx39sMwOXq4dsNvuHiCgX+FQn8IA35JxL1NhzzKRIJIg7lIRMdJQDRIRUeOP/aIBYfQf7fQwGpAYP/+/kH+Pr56ewN1/PszeoauvXcyukct+/WCwT/Fgf8IQr5KQ71OBfzKw0JIwvlKg0gI//PLw8dNfzYMRAbPvrcPAFDAYj/+fsI9vv53fIT1fvovPQntgLUt/EpsvzVCwL/FwX8Igf5Kgn2OhH0LQgJIwjlMgYiIf7NOwYaM/rVQAYWPPjYKgHxAJb/9vwI9fz60vcZ0wHmrv4ysQzPp/o2rQXPDAH/FwL8IwT5LAX3Ow31LwIJJAXlOf0jIf3KRvsWNPrRTfoPPvnUJgEXAZ7/9/sI9fv60/ca0v7nrv0zrwfQp/k3qgHLDAH/GAL8IwP5LAT3Og31LwEJJQTlOvojIfrKR/gWNfjRTfgPPvfVIgE3AaT/9/oI9fv50/Ya0fvorv0zrQTSp/k3p/7NDAD/GAH8IwL5LAP3Og30LgAJJQPlOvgiIfnKR/cVNPfRTfYPPvbVHAFQAaf/9/kI9fv50/Ya0fvprv4zqwHVp/k2pPrRDAH/GAL8IwP5LAT3Ow71LgAKJQTmOvciIfnLR/UVNPbSTvUPPvXVFgFhAaf/9/kI9fr60/Ya0Pnqrv4yqf7Yp/k2o/fVDAH/GAL8IwP6LAT4OxD2LgAKJgXmO/cjIvnLSPUWNfbSTvQPP/TWEQFaAab/9/kI9fr60/Ya0Pjsrv4yqP3ap/g1ovbWDAH+GAL8IwT6LAT5OxD2LQALJwXnO/cjI/nMSPYWNvbTTvUPQPXWDwFUAaX/9/kI9fr60/Ya0Pjsrf0xqP7cpvc0ovfXDAH+FwL8IwP6LAT5Ow/3LAALKAXnOvckJPrMR/YWN/fTTvUQQfbWEAFQAaT/9/kI9fr60/Ua0PnsrfwxqP/cpvY0ovjXDAH+FwL8IwP6LAT5Ow/4LAAMKAXnOvckJfrMR/YXOPfTTfUQQfbXEwFQAaP/9/kI9fr60/Uaz/ntrfsxqAHcpvY1ovnYDAH+FwL8IwP6LAP5Ow74LP8MKATnOvckJfrLR/YXOPfTTfUQQfbXGAFRAaH/9/oI9fr60/Uaz/rsrfsxqAHcpvY1ovnYDAH+FwH7IwL6LAL5Ow34LP8LKATnOvckJPnLRvYXN/fTTfUQQPbXHgFTAZ//9/oI9fr60/UZz/rsrfwxpwDcpvY1ofnYDAD+FwH7IwL5LAL5Ow34LP8LKAPmOfckJPnLRvYXN/fTTPUQQPbXIwFUAZ3/9/oI9fv60vUaz/rsrfwxp//cpvY1ofjYDAD+FwH7IwL5LAL5Owz3Lf8LKAPmOfckJPnKRvYXNvfTTPUQP/bXJwFTAZv/9/oI9fv60vUaz/rsrfsxp/7bpvY1oPfYDAD+FwH7IwL5LAL4Owz3Lf8KJwPmOfckI/nKRvYXNvfTTPUQP/bYKAFSAZn/9vsI9fv60vUa0Pvrrfsyp/3bpvY1oPfXDAD+FwH7IwL5LAL4Owz3Lf8KJwPmOfckI/nKRvYXNffTTPUQPvbYKQFQAZb/9vsI9fv60vQa0Pzrrfsyp/3apvY1oPfWDAH+FwL7IwL5LAL4Owz3Lf8KJwPlOfgkI/nKRvYXNffTTPYQPvbYKAFQAZX/9vsI9fv60vUa0PzrrfwyqP7apvc1offWDAH+FwL7IwL5LAL4Owz3Lf8KJwPlOfgkIvrKRvYXNffTTPYQPvbYKAFQAZT/9vsI9fv60vUa0PzrrfwyqP7apvc1offWDAH+FwL7IwL5LAH4Owz3Lf8KJwPlOfgkIvrKRvYXNffTTPYQPvbYJgFQAZP/9vsI9fv60vUa0PzqrfwyqP7apvc1offWDAD+FwH7IwL5LAH4Owz3Lf8KJwPlOfgkIvnKRvYXNffTTPYQPvbYJQFRAZP/9vsI9fr60vQa0PzqrfsyqP7apvY1offWDAD+FwH7IwL5LAH4Owz3Lf4KJwPlOfckI/nKRvYWNffTTfUQPvbYJAFRAZT/9vsI9fr60vQa0PzrrfsyqP3apvY1offWDAD+FwH7IwL5LAH4Owz2Lf4KJwPlOfckI/nKRvYWNffTTfUQPvbYJAFRAZX/9voI9fr60vUa0PzrrfsyqP3apvY1oPfWDAD+FwH7IwL5LAH4Owz3Lf4KJwPlOfcjI/nKRvYWNffTTfUQPvbXJQFRAZb/9/oI9fr60vUa0PzrrfsyqP3apvY1oPfXDAD+FwH7IwL5LAH4Owv3Lf4KJwPlOfcjI/nKRvYWNffTTfUQPvbXJgFRAZf/9/oI9fr60/Ua0PvrrfsyqP3apfY1oPfXDAD+FwH7IwL5LAH4Owv3Lf4KJwPlOvcjI/nKRvYWNffTTfUPPvbXJgFRAZj/9/sI9fr60vUa0PvrrfsyqP7apfY1oPfXDAD+FwH7IwL5LAH4Owv3Lf4KJwPlOvcjI/nKRvYWNffTTfUPPvbXJwFRAZj/9/sI9fr60vUa0PzrrfsyqP7apfY1oPfXDAD+FwH7IwL5LAH4Owv2Lf4KJwPlOfcjI/nKRvYWNffTTfUPPvbXJwFRAZn/9/sI9fr60vUa0PzrrfsyqP7apfY1offXDAD+FwH7IwL5LAH4Owv2Lf4KJwPlOfcjI/nKRvYWNffTTfUPPvbXJwFRAZn/9/sI9fr60vUa0PzrrfsyqP7apfY1offXDAD+FwH7IwL4LAH4Owv2Lf4KJwPlOfcjI/nKRvYWNffTTfUPPvbXJwFRAZn/9/sI9fr60vQa0PzrrfsxqP7apfY1offWDAD+FwH7IwL4LAH4Owv2Lf4KJwPlOfcjI/nJRvYWNffTTfUPPvbXJwFRAZn/9/sI9fr60vUa0PzrrfsxqP7apfY1offXDAD+FwH7IwL4LAH4Owv2Lf4KJwPlOfcjI/nJRvYWNffTTfUPPvbXJwFRAZj/9/sI9fr60vUa0PzrrfsyqP7apfY1offXDAD+FwH7IwL5LAH4Owv2Lf4KJwPlOfcjI/nKRvYWNffTTfUPPvbXJgFRAZj/9/sJ9fr60/Ua0PzrrfsyqP7apfY1offXDAD+FwH7IwL5LAH4Owv3Lf4KJwPlOfcjI/nKRvYWNffTTfUPPvbXJgFRAZf/9/sI9fr60/Qa0PzrrfsyqP7apvY1offXDAD+FwH7IwH5LAH4Owv3Lf4KJwPlOfcjI/nKRvYWNffTTfUPPvbXJgFRAZf/9/sI9fr60/Ua0PzrrfsyqP7apfY1offXDAD+FwH7IwH5LAH4Owv3Lf4KJwPlOfcjI/nKRvYWNffTTfUPPvbX"},dive:{n:50,d:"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"},stumble:{n:29,d:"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"},upSide:{n:130,d:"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"},upFront:{n:115,d:"AACcAAAA9/gL9vv30fYS0fHnpwgargL+ov0apP/3DAIAGAIAJQMALwT/QQ7/MAYQLQnuExISDRPvCwEbBQLkB/ggAfrfAQCbAP7/9/gL9vv30fYS0fHnpwgarQL9ov0apP/3DAIAGAMAJQMALwX/QRD/MAcQLQruEhMSDRTvDAEcBgPkCfghAvvfAgCbAPv/9/gL9vv30fYS0fHopwgarQL8ov0Zo//2DAIAGAMAJQQALwX/QBH/MAgQLQruEhQSDRbvDgIcBwTkC/ggBPzeAQCaAPj/9/gL9vr30fYS0fHopwgarQL8ov0Zo//1DAIAGAMAJQQALwYAQBL/MAgQLQruEhUSDRfvDwIbCAXkDvggBv3eAQCaAPX/9/gL9vr30fYS0fHopwgZrAL7ov0Zo/71DAIAGAQAJQUALwcAQBMAMAkQLQvuEhYSDhjvEQIbCgbkEPgfCP3eAACaAPP/9/gL9vr30fYS0fHopwgZrAH7ov0Zo/70DAIAGAQBJQUBLwcAPxQALwkRLQvuEhYTDhnvEgIaCwbkE/geCv3fAACaAPH/9/gL9vr30fYS0fDopwgZrAH6ov0Zo/3zDAIAGAQBJQUBLwcAPxQALwkRLQvvEhYTDhnuFAIZDQbkFfgdDP3fAACaAO//9/gL9vr30fYS0fDopwgZqwH6ov0ao/3zDAMAGAQBJQUBLwcAPxUALwoRLQzvEhYTDhnuFQIZDgblFvccDfzgAACaAO7/9/gL9vr30fYS0fDopwgZqwH5ov0ao/3yDAMAGAQBJQYBLggAPxUALwoRLQzvERYUDRnuFAIZDgXlFvgcD/vhAACaAO3/9/gL9vr30fYS0fHopwkYqwL5ov0Zo/7yDAMAGAQAJAYBLggAPxUALwoRLQzuERYUDRjtFAIaDgTmFvccD/riAACaAOv/9/gL9vr30fYS0fHopwkYqwL5ov0ao/7xDAMAGAQAJAYBLggAPxUALwoRLQzvERYWDRjtFAEaDwTmFvccD/ri/v+cAOr/9/gL9vr30fYS0fDppwkYqwP4ov0ao/7xDAMAGAUAJAYBLgkAPxUALwoRLQzvERYYDRjrFQEbDwTlFvccEPri/P+dAOn/9/gL9/r30fYS0fDopwgYqwP4ov0Zo/7xDAMAGAUAJAYBLgkAQBUALwsRLQ3vEhYZDRjqFQEbDwTkFvcdEPni+f+fAOn/9/gL9/r30fYS0fDopwgYqwL4o/wZo/3xDAMAGAUAJAcBLgoAQBUALwsRLQ7vEhYbDRnoFQEcDwTkFvYdEPni9v+hAOj/9/gL9/r30fUT0vDopwcYrAL4o/wao/3xDAMAGAYBJAgBLgsAQBUALwwRLA/vEhYcDRnnFQEdDwTkF/YdEPni8/+jAOf/+PcL9/n30fQT0u/opwcXrAH4o/sZpPvxDAQAGAYAJAgBLQwAQRQALwwRLA/vEhUdDBjmFQAdDwPjFvUdEPnh8P+nAOn/+PcL9/n30fMT0u/oqAYXrAD4o/sZpPrxDAQAFwcAJAkALQ0AQRQALg0RLBDuEhQdDBflFf8dDwLiF/UdEPjh7f+qAOn/+PcL9/n30vMT0u7oqAYWrP/4pPoZpPnxCwQAFwgAJAoALQ4AQRQALg4QKxHuERQeCxfkFf8dDwLiF/QdEffh6f+vAOr/+PcL9/n30vIT0+3oqAUWrP74pPoZpfjxCwUAFwgAIwsALBD/QRQALg8QKxLuERMeCxbjFf4dDwHiF/QdEfbh5P+2AOz/+fcL9/n30vET0+3oqQQVrf35pfkYpffxCwUAFwkAIwwALBH/QBQALhAQKhPuERIeChXjFf0dDwDhF/McEfXg4f+/AOz/+fYL+Pj30/AT0+zoqQMVrfz5pfgYpvbxCwUAFwkAIwwALBH/QBMALREQKhTuEREeChPiFfwdD//hGPIcEvTg2//JAOz/+fYL+Pj30+8T1OvoqQIVrvv5pvcYpvXxCwYAFgoAIw0AKxL/QBMALRIPKRXtEQ8fChLiFvsdD/3hGPAcEvPg1v/VAO3/+fYL+Pj31O4T1OroqgEVrvr5pvUYp/TxCwYAFgoAIg3/KxL/QBIALRIPKRXtEQ4fChDhFvkdEPvhGe8cE/Hg0P/iAO3/+vYL+Pj31O0T1ejoqgAUrvj5p/QYqPLxCwYAFgoAIg3/KxL/QBEALRIPKRbtEgwfCg7hF/cdEPrhGu0cFO/gyf/wAOz/+vYL+Pj31esU1ufoq/4Ur/f5p/MYqPHxCwYAFgoAIg7/KxP/QBEBLRMPKRbtEgogCwzhGPYeEfjhGuwdFO7gwf//AOv/+vYL+ff31uoU1uborP0VsPb5qPEYqfDxCwYAFgoAIg7/KxL/QBABLRMPKRbtEwggCwvhGPQeEvbhG+odFezhuf8NAev/+vUL+ff31ukU1+XorPsVsfX5qPAYqu7xCwYAFgoAIg4AKxL/QBABLRMPKRbuFAchDAnhGfIeE/XhHOgdFuvhr/8cAer/+/UL+ff31+cV2OTnrfoVsvP5qu4Yq+3xCwYAFgoAIg0AKxL/QBABLRIQKRbuFQUhDQfhGvEfFPPhHeYdGOnhpP8rAen/+/UL+ff32OYV2eLnrvkWsvL5qu0ZrOvxCwYAFgoAIg0AKxL/QBABLRIQKRbuFgMiDgXhG+8fFfHhHuUdGefhmv86Aej/+/UL+ff32eQV2uHnr/cWs/H5q+sZrerxCwYAFgoAIw0ALBL/QA8BLRIQKRbuFwIiDwTiHO0fFvDhH+MeGubhjf9KAef/+/UL+ff32uMW2+DnsPUXte/5rOoZrujxCwYAFwkAIwwALBEAQA8CLREQKhXuGQAiEALiHesfGO7iIOEeG+Thg/9aAeb/+/UL+ff32+EW3N/nsfQXte75regZr+fxCwUAFwkAIwwALBEAQA4CLREQKhTuGv4jEgDiH+ogGeziId8eHeLieP9rAeT/+/UL+vb33OAX3d3nsvIXt+z5ruYZsOXyCwUAFwgAIwwBLBAAQA4CLRERKhTvG/wjE/7iIOggG+riI94eHuDia/97AeP/+/YL+vb33d4X39zns/AXuOv5r+UasuTyCwUAFwgAIwsBLA8BQQ0DLRARKxPvHfojFfzjIuYgHOjiJdwfIN7iXv+MAeH/+/YL+vb3390X4NrntO8Yuer5seMas+LyCwUAFwcBIwoBLQ8BQQ0DLQ8SKxLvHvgjFvvjJOQgHufiJtofIt3iUv+cAd//+/YL+vb34NwY4dnntu0Yu+j5suEatODyCwUAFwcBJAoBLQ4BQQ0ELQ8SLBHwIPcjGPnjJeIgH+XjKNgfI9vjRP+sAd3/+/YM+vb34toY49jnt+wYvOf5tOAatt/yCwQAFwYBJAkCLQ0CQg0ELQ4SLRDwIfUjGffjJ+EhIePjKtYfJdnjNP+6Adz/+vYM+/b349kZ5NfnueoXvuX5tt4auN7yDAQAGAYBJAgCLQwCQg0FLQ0TLQ/xI/MjG/bjKd8hI+LjLNUfJ9jjI//HAdv/+vYM+/X35dgZ5tbnuukXwOT5t90audzyDAQAGAYBJAgCLQsDQg0GLQ0TLQ7xJPIjHfTkK94hJeDjL9QgKtfjEP/SAdr/+/YM+/X359cZ6NXnvOgXwuP5udwau9vyDAQAGAUBJAcDLgsDQg4GLQwULg7xJvAiHvPkLdwhJ9/kMdMgLNXj/f7dAdn/+/YM+/X46dYa6tTmvuYWxOL5u9savdryDAQAGAUCJAcDLgoDQg4GLQwULg3yJ+8iIPHlL9shKd7kM9EgLtXk6/7mAdj/+/YM+/X469Ua7NPmwOUWxeH5vdoav9nzDAQAGAUCJAcDLgoEQg8HLQsULg3yKe4iIPHmMdogK97kNdEgMNXk2P7vAdb/+/YM/PX47dUa7dPmwuQWx+H5vtkawdnzDAMAGAQCJAYDLgoEQg8HLQsVLg3yKu0hIPDmM9ogK97lN9AgMdXkxv72AdT/+vcM/PX479Qb79LlxOQWyeD5wdgaw9jzDAMBGAQCJAYELgkEQg8HLQoVLgzzLOwhH/HlNdkgKt/mOc8gMNbmtf78AdL/+vYM/PX48NQb8dLlxeMXy+D5wtcaxdjzDAMBGAQCJAUELgkFQRAHLQoVLgzzLesgHfLmN9ghKODnPM8hLdfopf4BAtD/+vYM/PX38tMc8tLlx+MXzeD5xNcbxtfzDAMBGAQCJAUELggFQRAILQkVLgzzLuogGvTnONghJOHpPc4hKdjqlP4FAs//+/YM/PX39NMc9NHkyOIXz9/5xdcbyNfzDAMBGAQCJAUELggFQRAILQgVLg3zMOogGPboOtchIePrP84hJdnthP4KAs3/+/YL/PX39dMd9dHkyuIX0N/5x9Ybytb0DAMBGAMDJAUELggFQRAILQcVLg30MekfFvfpPNchHeTtQc4iIdrwc/4OAsz//PUL/PX399Me99HkzOEX0t/5ydYbzNb0DAMBGAMDJAUELggFQREHLgcVLg30M+gfFfnqPtYhG+XvQ80iHtvyYf4RAsz//PUL/PX3+dMf+dHjzuEX1N76y9Ubztb0DAMBGAMDJAQELggEQREHLgYVLg30NegeFPnsQNYhGeXwRc0iHNvzS/4TAsv//PUL/PX3+9Mg+9Hj0OEX1t/6zdUb0Nb0DAMBGAMDJAQELggEQBIHLgYVLg70NugdFPntQdYhGeXxR80jG9r0Of4VAsn//fUL/fX3/dQh/dLi0uAX2N76z9Ub0tb0DAMBGAMDJAUELggEQBMGLgYVLQ/0OOgdFfjuQ9YhGeTzSc4jG9r1JP4WAsf//fQL/fX3/9Qi/tLi1OAX2t760NUb1Nb0DAMBGAMCJAUELgkEPxUGLgYVLRD0OegdF/fuRdciG+LzS88kHdj2D/4WAsT//vQL/fX3AtUjANLh1uAY3N/50dYb1tb0DAMBGAQCJAUDLgkDPhYFLgYVLRH0OukdGfbvRtgiHuLzTNAlINf1/P0WAsH//vQL/fX2A9YkAtPh2OAY3d/509Ub19b0DAQBGAQCJAYDLgoDPhcFLgYULBL0OukeG/XvR9kjIOHzTtEmI9f26v0VAr////QL/fX2BdclA9Ph2uAY3+D41dUb2db0DAQBGAQCJAYDLgoDPRgELgYULBL0OuofHPXuR9skIeHzTtMnJNf13f0VArz///QK/fX2BtgmBNPh2+AY4OD419Uc2tb0DAQAGAUBJAcCLQsCPRkELggTLBPzN+whHfXtRNwkI+HzS9QmJdf10f0UArr/APQL/fX2CNkmBdTg3OAY4eD42dUc29b0CwQAGAUBJAgCLQwBPRoDLgkTKxPyM+4jHvXtQN0lI+HzRtQmJtf1xf0SArj/APQL/fX3CdonBtTg3uAZ4uD429Ud3Nb1CwUAFwYAJAkBLQ4BPBwCLgsSKxTxLvEkHvXtOd4mJOHzP9UnJ9f1u/0RArX/APQL/fX3CtsoB9Xf3+EZ4+D43NUd3db1CwUAFwcAIwoALA8APB0BLg0RKhXwKfQkH/XtMuAmJeLzNtYmKNj2sv0QArH/AfQL/fX3C9soCNXf4OEZ5OD43dUe3tb1CwUAFwgAIwsALBAAOx8BLQ8RKRbvJPckH/buKuIlJuLzLdglKdj2qP0OAq3/AfQL/fX3DNwoCdXf4eAZ5eD43tUe39f1Cwb/FwgAIwwAKxH/OyABLRAQKRfvIfkkIPbuI+QjJuLzJdojKdn2nf0NAqn/AvQL/vX3Dd0pCtbf4eAZ5uH439Ue4Nf2Cwb/Fgn/Ig0AKxP/OiEBLBIRKRfvHvsjIfbuH+YiJ+P0H9shKtn3kP0MAqT/AvQL/vX3Dt4pCtbe4uAZ5+H44NUf4df2Cgb/FgkAIg4AKxP/OiIBKxMRKRjvHfsiIvfvHOYgKOP0HNsfK9n3gv0LAp//AvQL//X3D98pC9fe4+AZ6eH54tUf49f3Cgb/FgoAIg4BKhQAOiICKxMSKRjwHfohI/fwHOUfKeP1HNoeLdn3dP0LApz/AvQL//X3D+AqDNfe5eAZ6uH549Uf5Nf3CgcAFgoAIg4BKhQBOiIDKhQTKRjxHvkgJPfwHuQfK+P1H9oeLtn4Zf0LApn/AvQL//X3EOEqDNjc5uAZ6+H65NUf5df4CgcAFgoBIQ8CKhQCOiIEKhUTKRjxH/khJffwIOQfLOP1IdofL9n3VP0NApj/AvULAPT3EeMrC9rZ598Z7eH65tQf59b4CgcAFgoBIQ8CKhUDOiIEKRUUKRjxIPkhJ/bwIuQfLuP1JNkfMdn3Pf0MApb/AvULAPT3EegtCt3X6d8Z7uH66NUg6df4CgcAFgoBIQ8DKhUDOiIFKRUUKhjyIfghKPbxJOQgMOL1JtkfM9j3Kf0PApX/AvUMAfT3EesvCODU6t8Z7+H669Qg69b3CgcAFgoCIQ8EKhUEOiIGKBUVKhfzIvghKvXxJuMgMuL1KdkfNtj3C/0TApX/AfUMAfT4EPAwB+PT7N8Z8eH67tQg7db3CgcAFgoCIg4EKhQEOiAHKBUVKxbzI/chLPTxKeIgNeH2LNgfOdj46/wYApf/AfUMAfT4EPMxBubR7t4Z8+H68dQg79b3CgYAFgkCIg0EKhMFOx8IKBQWLBX0JfUhLvPxLOEgN+D1L9cfPNb3yvwcApj/AfUMAfT4D/YxBejR8N4a9OD69NQh8tX2CwYAFgkCIgwEKxIFPB0IKRMWLRP0J/QgMPLyLuAfOt/1MtYfP9b3pvwiApn/AfUMAfT4EPgxBenR8t0a9eD69tMh89X2CwYAFwgCIwsEKxAFPRwIKREWLhH0KfMgMvDyMt8fPd71NtYfQtX3gfwmApz/APYMAfT4EPkwBurQ9Nwb99/6+dIg9tT1CwUAFwcCIwoELA8FPRoIKhAWLhD0K/EgNO/yNN4fQN31OdUfRtT2WfwmAp7/APUMAfT4D/swB+rQ9twb+N/5/dMh+dT0CwUAFwYCIwkELA0EPhkIKg8WLg/0LvAfN+7zON4fQ9z1PdQeSdT2MfwjAqD/APUMAfT4D/0wB+rQ+Nsb+t/6ANMh+9T1CwUAFwYCIwgELQ0EPhgHKw8WLw7zMfAdOe70PN4eRt31QdUeTNT2CfwWAqP/APUMAfT4Dv8wCevR+9wa/eD6A9Uh/tX1CwUAFwYCIwkELA0EPhkHKg8VLw7zM/EbO+/1P98dSN72RNYeT9X25PsLAqX/APUMAfT4DgEvDe3R/dwa/+D6BtYgAdb1CwUAFwcCIwkELA4EPRoGKhAVLg/zNvIaPPD1QeAcSd/2R9cdUNb2xfsBAqf/APUMAvT3DQMuE+3T/9wZAOH6CNYgBNb1CwYAFwcCIwoELA8EPRsGKhAVLhDzN/MZPPH1QuEcSeD2SNgdT9j2rPv+Aaj/APUMAvT3DQIuF+7UAdwYAeD6CtYfBdb1CwYAFwgCIwsELBAEPBwGKhEVLRHzN/MZPPL1Q+IcSOH2SdkdTtj2mfsDAqn/AfUMAvT3DwEuGu3XA9sYAt/6DNUfB9X2CwYBFwgCIwsEKxAEPB0GKhEVLRLzN/QaO/P1Q+McSOH2SdodTtn2ifsSAqv/AfUMAvT3Ev8uHu3aBNkYA936DdQfCNP2CwYBFwgCIwsEKxEEPB0HKhIVLRLzNvQaO/P0Q+McR+H1SdscTdn1fPsmAq3/AfUMAvT3Ff0sIu3eBtcXBNv7DtEeCtH2CwYBFwgCIwsEKxEEPBwHKhIVLRLzNvQbOvLzQuMcRuHzSdocTNj0cftCAq//AfULA/X3GPkrJOvhB9QWBdj7D84dC8/3CwYBFwgCIwsEKxAEPRsHKhEVLRHzNfMcOfHyQeIcReDySNkcS9fyaPtgArH/AfULAvX3G/YpJurlB9EWBdT7EModDMv2CwYBFwcCIwoEKxAEPRoHKhAVLRDzNPMdOfDyQOEdQ97wRtgdSdXwYPuCArP/APUMAvT3HfImJujnCM0WBdD7EMccDMj2CwUBFwcCIwkELA8EPhkHKw8VLg/zM/IeN+/wPt8eQdzvRNYeRtPuWvumArX/APULAvT3Hu8lJubpCMkWBcz7EcMcDcT2CwUAFwYCIwgELA0DPxcHKw4VLg7zMvAfNe3vPN4fP9rtQtQfRNHsVvvJArf/APULAvT3H+wjJeTrCcYVBsj7Eb8cDcH2CwUAFwYCJAgELQwDPxYGLA0VLg3yMe8gM+ztOtwgPNnsP9MgQM/rU/vqArj/APULAvT3HukhJeLsCcIVBsX7ErwcDr32CwUAFwUCJAcDLQwDQBQGLAwULgzyL+8iMevsONshOdfqPNIhPc7pUfsJA7r/APULAfT3HuYgJODtCL8VBcH7ErkcDrr2CwUAFwUBJAYDLQsDQBMGLAwULwzyLu8jL+vrNdsjNtfpOdEjOc3oUfsmA7v/APUMAfT3HeMfIt7uCLsVBb77ErYbDrf2CwQAGAUBJAYDLQoDQBIGLQsULwvyLO8kLOvqMdokMtbnNNAkNczmUftDA7v/APUMAfT3HOEeIdvvCLgVBbr7ErMbDbT2CwQAGAUBJAYDLQoCQBIGLQsULwvyKe8kKuvpLtolLtbmMNAlMczlU/tbA7v/APUMAfT3G98dINrwCLYVBLj7EbAbDbL2CwQAGAUBJAYDLQoCQBIGLQsULgvxJ/AkJ+zoKtsmKtflLNEmLMzkVPtzA7z/APUMAfT3GtwcHtjxB7MVBLX7Ea4bDa/2CwUAGAUBJAcDLQsCQBIFLQwULgzxJfEkJe3nJtwmJ9jkJ9InJ83jVvuGA7z/APUMAfT3GdsbHdbxB7EVA7P7EawbDa32CwUAFwYBJAcDLQwCQBQFLQ0TLg3xIvMkI+/nI94mI9nkI9MnI8/iV/uYA7z/APUMAfT3GNkaHNXyB68VA7H7EaobDKv2CwUAFwYBJAgCLQ0CQBUFLA4TLg7xIPUjIfDmH+AmINvjHtUoH9HiWvupA7r/APUMAfT3F9cZGtTyBq0UAq/7EKgbDKr2CwUAFwcBIwkCLA4CPxYFLA8TLQ/xHfciH/LmG+ImHN3jGtcoG9PiXvu5A7X/AfQLAfX3F9YYGNPzBqsVAq38EKcbC6j2CwYAFwgBIwoDLBACPxgGKxEULRHxGvkiHfXnF+UmGeDkFtooGNXiZPvIA7T/AfUMAvT4FdYYGNH1BaoVAav8D6YcCqf3CwYAFgkBIgwDKxECPhoGKhMTLBPxGPwhG/fnFOglF+LkEt0nFdjiaPvTA7L/AfUMAvT4FdUYFtD1BaoVAKr8D6UcCqb3CgcAFgoBIg4DKhMCPR0GKRUUKxTxFf8hGfrnEOskFeXkDuEmEtvjbPvbA6//AfUMA/T4FdYZFtD2BasW/6n9DqUdCaX4CgcAFQsCIQ8DKRYDOx8GKBcUKhfyEwIgF/zoDe4kE+flCuQlEN3jcfvhA67/AfUMA/T4FdYZFc/3BasX/6j9D6UdCaT4CQgAFQwCIBEDKBgDOiIHJhkUKRnyEAUfFv7oCvEjEerlCOYkD+Dkd/vnA7D/AfUMBPT4FdUYFM/3BqoY/qj9EKQeCKT4CQgAFA0CHxMEJxoEOCUHJRsUKBvyDgceFQDoCPMiEOzlBekjDuHkfvvtA7X/AvUMBPX4FNUXE874CKka/af9EqQfB6P3CQkAEw4CHhQEJRwENycHJB0UJxzyDAkdFALoBvQgD+7lA+oiDePkh/v0A7z/AvUMBPX4E9MWEc74Cqcb/Kb8FaQgB6P3CAkAEw8CHRYEJB0ENSkHIh8VJR7yCwocEwToBPYfD+/lAewgDOXkj/v4A8X/AvUMBPX4EtIVEM34DKUc+6b7F6QgBqL2CAkAEhACHBcEIx8EMysIISAVJCDyCQsaEgXoBPcdDvDlAeweDObkmfv9A9H/A/UMBfX4EdEUD833DaQc+qX6GaMgBaL1CAoAEhACHBgEIiAEMi0IICEVIiHyCAwZEQboA/cbDvHlAO0dDOfjovv/A97/A/UMBfX3ENETDs32DaQc+qX5GaMfBKLzBwoBERECGxkEICEEMC8IHyIVISPyBwwYEAfoAvgaDvLl/+4bDOjjqvsBBOv/A/ULBfX3ENASDM32DKMa+aX4GKIdA6HyBwoBEBICGhoEHyIELjEIHiMVHyTzBg0YDwjoAfgZDvPl/u4ZDenjs/sBBPr/A/ULBfb3D9ARC831C6IZ+KX2F6IcAqLxBwoBEBICGRsEHiQFLDIIHSQVHibzBg0XDwnoAfgYDfTk/u4YDerjvfsDBAsABPULBfb3D88QCs30CqIY9qX1F6EbAaLvBgsBDxMDGBwEHSUFKjQIGyUWHCfzBQ0XDgrpAfgXDfbk/+4XDeviyfsEBBsABPULBfb3D88QCc30CqIW9aXzFqAZ/6LtBgsBDhMDFxwFGyYGKDUJGiUWGyj0BQ0YDQvpAfgXDPfl/+4WDOzi0/sDBCsABPULBfb3EM8PCc3zCaIV9aXyFaAY/6LsBQsBDRQDFh0FGiYGJzcJGSYWGSn0BA0YCwzqAvgXDPflAO0WDO3j3vsDBDsABfULBfb3EM8PCc3yCKIT9KbwFJ8W/qLqBQsBDRQDFR4FGScGJTgJFycXGCr1BA0ZCg3qAvgXCvjlAu0WC+7j"},upBack:{n:140,d:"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"}},wu={};function Kd(s){let e=Mu[s];if(!e)return null;let t=Uint8Array.from(atob(e.d),o=>o.charCodeAt(0)),n=new DataView(t.buffer),i=Jd.length+1,r=new Float32Array(e.n*i*3);for(let o=0,a=0;o<e.n;o++){let c=n.getInt16(a,!0)/1e3,l=n.getInt16(a+2,!0)/1e3,h=n.getInt16(a+4,!0)/1e3;a+=6;let u=o*i*3;r[u]=c,r[u+1]=l,r[u+2]=h;for(let f=1;f<i;f++)r[u+f*3]=c+(t[a]<<24>>24)/100,r[u+f*3+1]=l+(t[a+1]<<24>>24)/100,r[u+f*3+2]=h+(t[a+2]<<24>>24)/100,a+=3}return wu[s]={n:e.n,dur:(e.n-1)/30,F:r,NJ:i}}var Za={names:Object.keys(Mu),fps:30,joints:["pelvis",...Jd],clip:s=>wu[s]||Kd(s),dur:s=>(Mu[s].n-1)/30,sample(s,e,t){let n=wu[s]||Kd(s);if(!n)return null;let i=Math.max(0,Math.min(n.n-1,e*30)),r=Math.floor(i),o=Math.min(n.n-1,r+1),a=i-r,c=n.NJ,l=n.F;t=t||{};for(let h=0;h<c;h++){let u=r*c*3+h*3,f=o*c*3+h*3,d=t[Za.joints[h]]||(t[Za.joints[h]]=[0,0,0]);for(let g=0;g<3;g++)d[g]=l[u+g]*(1-a)+l[f+g]*a}return t}};var Xe=s=>document.querySelector(s),fo=s=>[...document.querySelectorAll(s)],ec={at:rAt,vel:rVel,pspd:rSpd,pdir:()=>1,phase:rPhase,pose,kickPose,kickStyle:()=>"inst",appealsOf:()=>[],reactOf:rReactOf,leadPart:()=>({y:0,z:0,n:""}),moPose:My,ballAt:rBallAt,planShot(){},actPose:rActPose,SIDE:{x:-34.6,h:1.75,f:1},KIT,LENS,rRef,rLook,refSet,refClip,refGrade,refPoints,refExplain,refReview,refWeakHtml,rankOf,rankBadge,sfxKick,sfxShot,sfxUp,sfxWhistle,REF_LV,REF_NAMES,REF_CALLS,REF_BANK,RANKS,refSig},Pu=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s));function xy(s){if(s._mo!==void 0)return s._mo;let e=s.act;if(!e)return s._mo=null;let t=[],n=(i,r,o)=>{t.push({name:i,t0:r,fade:.14,flat:!0}),t.push({name:"upFront",t0:r+o,start:.8,fade:.4})};return e.kind==="fall"||e.kind==="stumble"?e.back?(t.push({name:"fallBack",t0:e.t0,start:.3,rate:1.2,fade:.14,flat:!0}),t.push({name:"upBack",t0:e.t0+1.2,fade:.4})):n("fallFront",e.t0,1.5):e.kind==="dive"?n("dive",e.t0,1.1):e.kind==="slide"?t.push({name:"upSide",t0:e.t0+(e.dur||.5)+.35,start:1.9,fade:.45}):(e.kind==="grab"||e.kind==="hold")&&e.fall!=null&&t.push({name:"stumble",t0:e.t0+e.fall+.15,fade:.14,flat:!0,out:[e.t0+e.fall+.7,.4]}),s._mo=t.length?t:null}var yy=s=>{let e=s.pelvis[0],t=s.pelvis[2];for(let n in s)s[n][0]-=e,s[n][2]-=t;return s},_y=(s,e,t,n)=>{for(let i in s){let r=s[i],o=e[i],a=n[i]||(n[i]=[0,0,0]);for(let c=0;c<3;c++)a[c]=r[c]+(o[c]-r[c])*t}return n};function My(s,e){let t=xy(s);if(!t)return null;let n=null,i=0;for(let r of t){let o=Pu((e-r.t0)/r.fade);if(o<=0)break;let a=Za.sample(r.name,(e-r.t0)*(r.rate||1)+(r.start||0),r.buf||(r.buf={}));if(r.flat&&(a=yy(a)),n?(n=_y(n,a,o,r.mix||(r.mix={})),i+=(1-i)*o):(n=a,i=o),r.out){let c=Pu((e-r.out[0])/r.out[1]);c>0&&(i*=1-c)}}return n&&i>0?{S:n,w:i}:null}var Zd='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.2 2.4-5 3.4-7.4.5 1.6 1.4 2.4 2.4 2.8C11.6 7 13 4.6 15.4 3c-.4 3 1.4 4.8 2.4 6.8.6 1.2.2 2.6.2 3.6 0 4-2.6 7.6-6 7.6z"/></svg>',ke=S.referee;ke.level=ke.level||2;ke.xp=ke.xp||0;ke.best=ke.best||0;ke.sessions=ke.sessions||[];ke.seen=ke.seen||[];ke.flagged=ke.flagged||[];save();ke.setN=[10,20,30].includes(ke.setN)?ke.setN:10;var Iu=s=>s===10?ke.best||0:(ke.bests||{})[s]||0,wy=(s,e)=>{s===10?ke.best=e:(ke.bests=ke.bests||{})[s]=e},De={plays:[],idx:0,res:[],score:0,streak:0,bestStreak:0,banked:!0},Ui=new URLSearchParams(location.search),$a=+Ui.get("seed")||0,Eu=+Ui.get("id")||0,Ey=+Ui.get("L")||0,bu=Ui.get("venue"),Su=Ui.get("wx"),uc=Ui.get("app")==="1",by=()=>{save(),location.href="./#test"},Cr=Xe("#app"),Di=Xe("#view"),_o=Xe("#gl"),Mn=new _a({canvas:_o,antialias:!0,powerPreference:"high-performance"});Mn.setPixelRatio(Math.min(2,window.devicePixelRatio||1));Mn.outputColorSpace=Ft;Mn.toneMapping=wh;Mn.toneMappingExposure=1.1;Mn.shadowMap.enabled=!0;Mn.shadowMap.type=Mh;var li=new wa;li.background=new de("#0a0e17");var Ht=new Wt(60,1,.3,900),$n=Nd(li,{});li.add(Ht);Ht.add($n.rain);var un=390,tn=540,Te=null,qd=null,jt=null,Lu=null,Zn=null,St="home",qt=0,Nu=0,jd=0,$d=0,Ao=2.4,_n=null,Rs=1/0,is=null,cc=0,vo=!1;function Fu(){let s=Di.getBoundingClientRect(),e=Math.max(200,Math.round(s.width)),t=Math.max(160,Math.round(s.height));e===un&&t===tn||(un=e,tn=t,Mn.setSize(un,tn,!1),$n.view(tn*Mn.getPixelRatio()),$n.setGfx({mapPx:Math.max(un,tn)}))}var ep=1.75,Tu={kf:null},Sy=1,Ty=null;function Cy(){return(un>tn?70:66*un/tn*.98)*Math.PI/180}function Rr(s,e=1,t=null){let n=rRef(Te,s),i=t||rLook(Te,s);Tu.kf=Te.ref;let r=rSpd(Tu,s),o=rPhase(Tu,s),a=Pu((r-.4)/1.2),c=a*(.016*Math.sin(2*o)+.004*Math.sin(4*o)),l=a*.012*Math.sin(o),h={x:i.x-n.x,y:i.y-n.y},u=Math.hypot(h.x,h.y)||1,f={x:h.y/u,y:-h.x/u};Ht.position.copy(Ie(n.x+f.x*l,n.y+f.y*l,ep+c)),Ht.lookAt(Ie(i.x,i.y,i.z)),Sy=e,Ty=i,tp(e)}function tp(s){let e=Cy()/s;Ht.fov=un>tn?2*Math.atan(Math.tan(e/2)*tn/un)*180/Math.PI:66/s,Ht.aspect=un/tn,Ht.updateProjectionMatrix()}function Ry(s){let e=s/14e3,t=28*Math.sin(e),n=30+8*Math.cos(e*.7);Ht.position.copy(Ie(t,n,ep)),Ht.lookAt(Ie(0,2,.8)),tp(1)}var br=new L,np=(s,e,t=0)=>(br.copy(Ie(s,e,t)).project(Ht),{x:(br.x+1)/2*un,y:(1-br.y)/2*tn,in:br.z<1&&Math.abs(br.x)<1&&Math.abs(br.y)<1}),fc=Yd(li),ip=fc.ball,sp=fc.mesh,Cu=fc.shadow,tc=null;function Py(s){let e=Te?rBallAt(Te,s):{x:0,y:11,z:0},t=Ie(e.x,e.y,(e.z||0)+.11);if(ip.position.copy(t),tc){let i=t.clone().sub(tc),r=i.length();if(r>1e-4&&r<3){let o=new L(0,1,0).cross(i).normalize();o.lengthSq()>0&&sp.rotateOnWorldAxis(o,r/ja)}}tc=t.clone(),Cu.position.set(t.x,.012,t.z);let n=Math.max(.35,1-(e.z||0)*.18);return Cu.scale.set(n,n,1),Cu.material.opacity=Math.max(.3,1-(e.z||0)*.25),e}var nc=new Lt;li.add(nc);var Iy=new Ot({map:fc.shadowTex,transparent:!0,opacity:.34,depthWrite:!1});function Ly(){let s=jt?jt.list:[];for(;nc.children.length<s.length;){let e=new Ue(new Yt(1,.85),Iy);e.rotation.x=-Math.PI/2,e.renderOrder=1,nc.add(e)}nc.children.forEach((e,t)=>{let n=s[t];if(e.visible=!!n,n){let i=n.group.position;e.position.set(i.x,.025,i.z)}})}var Dy=kt(128,128,s=>{s.lineWidth=9,s.strokeStyle="#fff",s.beginPath(),s.arc(64,64,54,0,7),s.stroke()}),yn=new Jn(new Nn({map:Dy,color:"#ffd21a",transparent:!0,depthTest:!1}));yn.renderOrder=6;yn.visible=!1;li.add(yn);function By(s){if(!Te||s<=0){yn.visible=!1;return}let e=Te.contact;yn.visible=!0,yn.position.copy(Ie(e.x,e.y,e.z||.1));let t=Ht.position.distanceTo(yn.position),n=Math.max(10,un*.06),i=n*t/(tn/(2*Math.tan(Ht.fov*Math.PI/360)));yn.scale.set(i*2*s,i*2*s,1),yn.material.opacity=Math.min(1,s*1.5)}var rp="gg3d.gfx",Uy={q:"auto",measured:"",pshadow:!0,sshadow:!0,sat:"normal",hc:!1},Ny={muted:.72,normal:1,vivid:1.25},Pt=Object.assign({},Uy);try{Object.assign(Pt,JSON.parse(localStorage.getItem(rp)||"{}"))}catch{}var sc=()=>{try{localStorage.setItem(rp,JSON.stringify(Pt))}catch{}},dc=()=>Pt.q==="auto"?Pt.measured||"high":Pt.q;function po(){let s=dc()==="high";Mn.setPixelRatio(Math.min(s?2:1.25,window.devicePixelRatio||1)),Mn.setSize(un,tn,!1),$n.view(tn*Mn.getPixelRatio()),$n.setGfx({high:s,sshadow:Pt.sshadow,sat:Ny[Pt.sat]||1,mapPx:Math.max(un,tn)}),Ss.uHC.value=Pt.hc?1:0,jt&&jt.setShadows(Pt.pshadow),Zn&&Zn.setShadows(Pt.sshadow),sp.castShadow=Pt.pshadow}var Bi=0,rc=0,oc=0,Du=!1;function Fy(s){St!=="live"||s<=0||s>.5||(Bi=Bi?Bi+(1/s-Bi)*.05:1/s,rc++,oc+=s,!(Du||Pt.q!=="auto"||rc<20||oc<3)&&(Du=!0,rc/oc<45&&dc()==="high"&&(Pt.measured="low",sc(),po(),hc("Picture set to Low for a steady frame rate"))))}var op=Xe("#gfxs");function ac(){let s=(t,n,i,r,o)=>`<div class="lvl-row"><span class="kicker">${n}</span><div class="lvl" id="${t}">${i.map((a,c)=>`<button class="${a===r?"on":""}" data-v="${a}">${o[c]}</button>`).join("")}</div></div>`,e=(t,n)=>`<button class="sw ${Pt[t]?"on":""}" data-k="${t}"><span>${n}</span><i></i></button>`;op.innerHTML=`<div class="kicker">Picture</div>${s("gq","Quality",["auto","low","high"],Pt.q,["Auto","Low","High"])}${s("gs","Pitch colour",["muted","normal","vivid"],Pt.sat,["Muted","Normal","Vivid"])}${e("pshadow","Player shadows")}${e("sshadow","Stadium shadows")}${e("hc","High-contrast kits")}<div class="gfps">Frame rate <b id="gfps">${Bi?Math.round(Bi):"\u2013"}</b>${Pt.q==="auto"?` \xB7 Auto is on ${dc()==="high"?"High":"Low"}`:""}</div><button class="b ghost" id="gx">Done</button>`,fo("#gq button").forEach(t=>t.onclick=()=>{Pt.q=t.dataset.v,Pt.q==="auto"&&(Pt.measured="",Du=!1,rc=0,oc=0),sc(),po(),ac()}),fo("#gs button").forEach(t=>t.onclick=()=>{Pt.sat=t.dataset.v,sc(),po(),ac()}),fo("#gfxs .sw").forEach(t=>t.onclick=()=>{Pt[t.dataset.k]=!Pt[t.dataset.k],sc(),po(),ac()}),Xe("#gx").onclick=()=>Cs(!1)}function Cs(s){Cs.on=s,op.hidden=!s,Xe("#gfx").classList.toggle("on",s),clearInterval(Cs.t),s&&(ac(),Cs.t=setInterval(()=>{let e=Xe("#gfps");e&&Bi&&(e.textContent=Math.round(Bi))},500))}var Bu=Xe("#dim"),mo=Xe("#fx");function pc(){Bu.classList.remove("show")}var Sr=!1;try{Sr=localStorage.getItem("gg3d.help")==="open"}catch{}var lc=Xe("#hud"),Ni=Xe("#msg"),ss=Xe("#help"),mc=Xe("#bot"),rs=Xe("#ov"),os=Xe("#again"),go=Xe("#sum"),Oy=Xe("#ofHud"),Ou=Xe("#sub"),ky=Xe("#home");function Hy(s){if(!Te||Te.venue==="park"){lc.innerHTML="";return}let e=Te.min!=null?Te.min:67,t=Math.floor(((s+30)%60+60)%60);lc.innerHTML=`<span class="live">LIVE</span><i style="background:${Te.ta[2].shirt}"></i><span class="tm">${Te.ta[0]}</span><span class="sc">${Te.score}</span><span class="tm">${Te.td[0]}</span><i style="background:${Te.td[2].shirt}"></i><span class="clk">${e}:${String(t).padStart(2,"0")}</span>`}function gc(){let s=rankOf(ke.xp+(De.banked?0:De.score));Oy.innerHTML=`<div class="hud-rk">${rankBadge(s.i,22)}<span>${s.r.n}</span></div><div class="hud-pl">PLAY <b>${Math.min(De.idx+1,De.plays.length)}</b>/${De.plays.length}</div><div class="hud-sc"><span class="hud-st ${De.streak>=2?"on":""}" style="--fs:${(1+Math.min(De.streak,8)*.07).toFixed(2)};--fg:${Math.min(De.streak,8)*1.2}px">${Zd}${De.streak}</span><b id="ofSc">${De.score.toLocaleString()}</b></div>`}function Ru(s,e){let t=Xe("#loading");t.hidden=!s,e&&(t.textContent=e)}function zy(s,e,t,n,i){let r=document.createElement("div");r.className="pop "+(t||i?"good":"bad"),r.innerHTML=t||i?`<b>+${s}</b>${e.length?`<span>${e.join(" \xB7 ")}</span>`:""}`:`<b>0</b><span>${n?"Streak lost":"No points"}</span>`,Di.appendChild(r),Di.classList.remove("fl-good","fl-bad"),Di.offsetWidth,Di.classList.add(t?"fl-good":"fl-bad"),setTimeout(()=>r.remove(),1700);try{navigator.vibrate&&navigator.vibrate(t?18:[70,50,70])}catch{}let o=Xe("#ofSc"),a=De.score-s,c=performance.now(),l=h=>{let u=Math.min(1,(h-c)/600);o&&(o.textContent=Math.round(a+s*u).toLocaleString()),u<1&&requestAnimationFrame(l)};s&&requestAnimationFrame(l)}var ho=[],Uu=0;function ap(s=140){let e=mo.width=Di.clientWidth,t=mo.height=Di.clientHeight,n=["#ffd21a","#ffffff","#3ddc84","#5ea0ff","#ff6a5a"];for(let i=0;i<s;i++)ho.push({x:e/2+(Math.random()-.5)*e*.3,y:t*.45,vx:(Math.random()-.5)*10,vy:-5-Math.random()*9,r:3+Math.random()*4,a:Math.random()*7,va:(Math.random()-.5)*.3,c:n[i%n.length],life:1});Uu||(Uu=requestAnimationFrame(cp))}function cp(){let s=mo.getContext("2d"),e=mo.width,t=mo.height;s.clearRect(0,0,e,t),ho=ho.filter(n=>n.life>0&&n.y<t+20);for(let n of ho)n.vy+=.22,n.x+=n.vx,n.y+=n.vy,n.vx*=.99,n.a+=n.va,n.life-=.011,s.save(),s.translate(n.x,n.y),s.rotate(n.a),s.globalAlpha=Math.max(0,Math.min(1,n.life*1.6)),s.fillStyle=n.c,s.fillRect(-n.r,-n.r*.6,n.r*2,n.r*1.2),s.restore();Uu=ho.length?requestAnimationFrame(cp):0}function Vy(s,e){let t=document.createElement("div");t.className="banner",t.innerHTML=`<i>${Zd}</i><b>${s}</b><span>Streak ${e} \xB7 x${(1+Math.min(e,5)*.1).toFixed(1)} points</span>`,Di.appendChild(t),setTimeout(()=>t.remove(),1900)}var Gy=(s,e,t)=>`<div class="rk">${rankBadge(s.i,t)}<div class="rkbar"><div class="rkt"><b>${s.r.n}</b><span>${s.next?`${(s.next.xp-e).toLocaleString()} pts to ${s.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(s.pct*100)}%"></i></div><div class="rkl">${RANKS.map((n,i)=>`<span class="${i<=s.i?"on":""}">${n.n}</span>`).join("")}</div></div></div>`;function xo(s){if(uc&&s!==!0)return by();St="home",Cr.classList.add("home"),Cr.classList.remove("play"),Ou.textContent="The referee's eyes: fouls, cards, DOGSO",jt&&(jt.dispose(),jt=null),Te=null,yn.visible=!1,rs.innerHTML="",pc(),Ni.className="",go.hidden=!0,lc.innerHTML="",_o.onclick=null;let e=rankOf(ke.xp),t=ke.sessions.slice(-4).reverse(),n=ke.sessions.filter(r=>r.level===ke.level),i=n.length?Math.round(n.slice(-3).reduce((r,o)=>r+o.ok/o.n,0)/Math.min(3,n.length)*100):null;ky.innerHTML=`<div class="card">${Gy(e,ke.xp,44)}${Iu(ke.setN)?`<div class="tbest" style="margin-top:8px">Best ${ke.setN}-play set: <b>${Iu(ke.setN).toLocaleString()}</b> pts</div>`:""}</div>
    <p class="blurb">Ten kinds of incident, seen from where the referee stands: careless, reckless and serious foul play, DOGSO in and out of the area, a promising attack, a clean tackle, simulation, handball on the line. Each comes as a pair with one cue changed. Call Play on, Foul, Yellow or Red. Right calls score, fast calls and streaks score more, Hard counts double.</p>
    <div class="lvl-row"><span class="kicker">Level</span><div class="lvl" id="lv">${[1,2,3].map(r=>`<button class="${r===ke.level?"on":""}" data-l="${r}">${REF_LV[r].name}</button>`).join("")}</div></div>
    <div class="lvl-row"><span class="kicker">Plays</span><div class="lvl" id="pn">${[10,20,30].map(r=>`<button class="${r===ke.setN?"on":""}" data-n="${r}">${r}</button>`).join("")}</div></div>
    <button class="b start" id="start">\u25B6 Start ${ke.setN} plays</button>
    ${i!=null?`<div class="tbest">Recent accuracy at ${REF_LV[ke.level].name}: <b>${i}%</b></div>`:""}${refWeakHtml(ke)}
    ${t.length?`<div class="hist">${t.map(r=>`<div><span>${new Date(r.date+"T12:00").toLocaleDateString("default",{month:"short",day:"numeric"})} \xB7 ${REF_LV[r.level].name}</span><b>${r.ok}/${r.n}</b><small>${r.score!=null?r.score.toLocaleString()+" pts \xB7 ":""}${r.miss} missed \xB7 ${r.bought} bought \xB7 ${r.near} wrong card</small></div>`).join("")}</div>`:""}
    ${typeof GG<"u"&&GG?'<a class="applink" href="./#test">Garage Gym app</a>':""}`,fo("#lv button").forEach(r=>r.onclick=()=>{ke.level=+r.dataset.l,save(),xo()}),fo("#pn button").forEach(r=>r.onclick=()=>{ke.setN=+r.dataset.n,save(),xo()}),Xe("#start").onclick=yo}async function yo(){let s=Ey||ke.level;if($a||Eu){let e=(REF_BANK[s]||[]).find(t=>$a?t[1]===$a:t[0]===Eu+"|"+(Ui.get("tw")==="1"?1:0));if(e){let[t,n]=e[0].split("|");De.plays=[refClip(s,{id:+t,tw:n==="1"},e[1])]}else De.plays=[refClip(s,{id:Eu||2,tw:Ui.get("tw")==="1"},$a||1)]}else De.plays=refSet(s,uc?10:ke.setN),save();(bu||Su)&&De.plays.forEach(e=>{bu&&(e.venue=bu),Su&&(e.wx=Su)}),await Qy()}async function Qy(){De.idx=0,De.res=[],De.score=0,De.streak=0,De.bestStreak=0,De.banked=!1,Cr.classList.remove("home"),Cr.classList.add("play"),gc(),Pr(""),mc.innerHTML="",os.hidden=!0,Ru(!0,"Loading players\u2026");try{Lu=await Wd(!1)}catch(s){console.error(s),Ru(!0,"Could not load the player models: "+s.message);return}Ru(!1),lp()}var Xy=()=>{mc.innerHTML='<button class="b on" id="bOn" disabled>Play on</button><button class="b foul" id="bFoul" disabled>Foul</button><button class="b yel" id="bYel" disabled>Yellow</button><button class="b red" id="bRed" disabled>Red</button>',Xe("#bOn").onclick=()=>uo("on"),Xe("#bFoul").onclick=()=>uo("foul"),Xe("#bYel").onclick=()=>uo("yellow"),Xe("#bRed").onclick=()=>uo("red"),Mo()},Mo=()=>{let s=!_n&&Rs<1/0&&(St==="live"||St==="await");for(let e of["#bOn","#bFoul","#bYel","#bRed"]){let t=Xe(e);t&&(t.disabled=!s)}};function lp(){Te=De.plays[De.idx],qd=REF_LV[Te.L],Ao=Te.before,ec.SIDE.x=rRef(Te,0).x,Te.react=[{kind:"appeal",t0:.35}],$n.react(""),_n=null,Rs=1/0,is=null,cc=0,vo=!1,Tr=null,tc=null,Mn.toneMappingExposure=$n.setVenue(Te),Ss.uRim.value=$n.rim,jt&&jt.dispose(),jt=new Ka(li,Te,Lu,ec),jt.setShadows(Pt.pshadow),Zn||(Zn=new qa(li,Lu,ec),$n.setFlashes(Zn.flashes),Zn.setShadows(Pt.sshadow)),Zn.setFull(Math.min(dc()==="high"?1:.5,(Te.venue||"night")==="half"?.35:.93)),Ou.textContent=`Play ${De.idx+1} of ${De.plays.length} \xB7 ${qd.name}`,Ni.className="",Ni.innerHTML="",rs.innerHTML="",go.hidden=!0,yn.visible=!1,gc(),Pr(Te.help||"Watch the challenge. Play on, foul, yellow or red?",!0),Xy(),os.hidden=!1,os.disabled=!0,hp(-Ao)}var Ts=null;function hp(s){Ts={kick:s>=(Te.vic&&Te.vic.kickAt!=null?Te.vic.kickAt:99),hit:s>=0},St="live",Nu=performance.now()-(s+Ao)*1e3,rs.innerHTML="",pc(),Ni.className="",yn.visible=!1,_o.onclick=null,os.disabled=!0}var Wy=s=>{let e=Xe("#cardup");e.className=s?"red":"",e.offsetWidth,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),1800)};function uo(s){if(_n||Rs===1/0||!(St==="live"||St==="await"))return;_n={c:s,rt:(performance.now()-Rs)/1e3},Mo(),s!=="on"&&sfxWhistle(s!=="foul"),(s==="yellow"||s==="red")&&Wy(s==="red"),Te.react.push(s==="on"?{kind:"on",t0:qt}:s==="foul"?{kind:"foul",t0:qt}:{kind:"card",t0:qt,red:s==="red"});let e=refGrade(s,Te),t=e==="ok";is={ok:t,kind:e,rt:_n.rt,k:Te.id,tw:Te.tw,call:s};let n=!1;t?(De.streak++,De.bestStreak=Math.max(De.bestStreak,De.streak)):(De.streak>=2&&(n=!0),De.streak=0);let i=refPoints(is,Te.L,t?De.streak-1:0);is.pts=i.pts,De.res.push(is),De.score+=i.pts,gc(),zy(i.pts,i.tags,t,n,e==="near"),[5,8,10].includes(De.streak)&&setTimeout(()=>ap(De.streak===10?220:140),450),[3,5,8,10].includes(De.streak)&&setTimeout(()=>Vy(De.streak===10?"PERFECT 10":De.streak===8?"UNSTOPPABLE":De.streak===5?"ON FIRE":"3 IN A ROW",De.streak),450),St==="await"?ku():Pr("")}function Yy(){St="await",qt=Te.stop,_n?ku():(Pr("Make your call."),os.disabled=!1,Mo())}function ku(){St="feedback",_o.onclick=null,os.hidden=!0;let s=refExplain(Te,_n.c),e=De.idx>=De.plays.length-1;fp(performance.now());let t=[cc?`watched ${cc+1} times`:"",`you called ${s.you}`].filter(Boolean).join(" \xB7 ");Ni.className="show "+(is.ok?"good":"bad"),Ni.innerHTML=`<em>${t}</em><b>${s.head}</b><span>${s.verdict} \xB7 ${s.restart} \xB7 ${_n.rt.toFixed(2)} s</span>`,ss.classList.remove("fold"),ss.innerHTML=`${s.card}${s.cue}<span class="lawq"><b>Law 12.</b> ${s.law}</span>`,mc.innerHTML=`<button class="b ghost" id="bRe">\u21BA Replay${Te.L===3&&!vo?"<small>slow, once</small>":""}</button><button class="b go" id="bNext">${e?"See results":"Next play"}</button>${Te.seed!=null?'<button class="rep" id="bRep">Report this scenario</button>':""}`,Xe("#bRe").onclick=qy,Xe("#bRep")&&(Xe("#bRep").onclick=()=>{ke.flagged=(ke.flagged||[]).concat([Te.L+":"+Te.seed]),save(),Xe("#bRep").disabled=!0,Xe("#bRep").textContent="Reported. You won't see this scenario again."}),Xe("#bNext").onclick=()=>{e?Zy():(De.idx++,lp())}}var up=null;function fp(s){up={start:s},St="reveal",qt=0}var Ky={instep:"STUDS ON THE INSTEP",ankle:"CONTACT: THE ANKLE",achilles:"STUDS IN THE ACHILLES",calf:"CONTACT: THE CALF",shin:"CONTACT: THE SHIN",shirt:"THE SHIRT PULL",waist:"THE HOLD",ball:"BALL FIRST",gap:"NO CONTACT",hand:"HAND TO THE BALL",arm:"ARM IN, NO MOVE"};function Jy(s){let e=1-Math.pow(1-Math.min(1,(s-up.start)/750),3),t=Te.contact,n=rLook(Te,0);Rr(0,1+.6*e,{x:n.x+(t.x-n.x)*e,y:n.y+(t.y-n.y)*e,z:n.z+((t.z||.1)+.2-n.z)*e}),By(e);let i=np(t.x,t.y,t.z||.1),r=Te.contact.part==="ankle"&&!Te.tak.act.studs&&Te.id!==7&&Te.id!==9?"BOOT FLAT, THE ANKLE":Ky[Te.contact.part]||"THE CONTACT";rs.firstChild||(rs.innerHTML='<div class="lbl cue"></div>');let o=rs.firstChild;o.className="lbl cue"+(e>.55?" in":""),o.textContent=r;let a=o.offsetWidth*.6+6;o.style.left=Math.max(a,Math.min(un-a,i.x))+"px",o.style.top=Math.min(tn-18,Math.max(30,i.y-44))+"px";let c=Math.max(130,un*.22);Bu.style.background=`radial-gradient(circle at ${i.x}px ${i.y}px, rgba(0,0,0,0) ${c}px, rgba(0,0,0,.45) ${c*2.2}px)`,Bu.classList.add("show")}var Tr=null;function qy(){if(St==="replay")return;let s=Te.L===3&&!vo;s&&(vo=!0),rs.innerHTML="",pc(),yn.visible=!1,Ni.classList.add("hide"),Xe("#wipe").className="wipe show",setTimeout(()=>Xe("#wipe").className="wipe",1300),Tr={start:performance.now(),from:-1.5,to:Math.min(Te.stop,1.6),rate:s?.45:1},St="replay"}function jy(s){let e=Tr.from+(s-Tr.start)/1e3*Tr.rate;if(e>=Tr.to){Ni.classList.remove("hide");let t=Xe("#bRe");t&&Te.L===3&&vo&&(t.innerHTML="\u21BA Replay"),fp(s-750);return}qt=e,Rr(e)}function Zy(){St="results";let s=De.res,e=s.length,t=s.filter(A=>A.ok).length,n=s.filter(A=>A.kind==="miss").length,i=s.filter(A=>A.kind==="bought").length,r=s.filter(A=>A.kind==="near").length,o=s.reduce((A,m)=>A+m.rt,0)/Math.max(1,e),a=De.plays[0].L,c=ke.xp,l=rankOf(c);ke.xp=c+De.score,De.banked=!0;let h=rankOf(ke.xp),u=De.score>Iu(e);u&&wy(e,De.score),ke.sessions.push({date:today(),level:a,n:e,ok:t,miss:n,bought:i,near:r,rt:+o.toFixed(2),score:De.score,streak:De.bestStreak,plays:s.map(A=>[A.k,A.ok?1:0])}),ke.sessions=ke.sessions.slice(-60),save();let f=e===t?"Perfect set. Go again, or move up a level.":i>=n&&i>=r?"You were bought by players on the ground. Judge the contact, not the fall: the boot, the ball and the point of contact.":n>=r?"You missed fouls. Watch the boot through the challenge: studs or flat, where it lands, and whether the ball was there.":"Right foul, wrong sanction. Speed, studs, the point of contact and the follow-through decide the card. For DOGSO, count the defenders and look at the arms.",d=h.i>l.i;Ou.textContent="Results",gc(),jt&&(jt.dispose(),jt=null),Te=null,yn.visible=!1,rs.innerHTML="",pc(),Ni.className="",lc.innerHTML="",_o.onclick=null,go.hidden=!1,go.innerHTML=`${d?`<div class="up">${rankBadge(h.i,54)}<div><em>Promoted</em><b>${h.r.n}</b></div></div>`:""}
    ${u?'<div class="ribbon">New best</div>':""}<em>Set score</em><div class="score">${De.score.toLocaleString()}</div>
    <div class="stats"><div><b>${t}/${e}</b>right</div><div><b>${De.bestStreak}</b>best streak</div><div><b>${o.toFixed(2)} s</b>avg call</div></div>
    <div class="stats"><div><b>${n}</b>missed fouls</div><div><b>${i}</b>bought</div><div><b>${r}</b>wrong card</div></div>
    <div class="rk">${rankBadge(h.i,26)}<div class="rkbar"><div class="rkt"><b>${h.r.n}</b><span>${h.next?`${(h.next.xp-ke.xp).toLocaleString()} to ${h.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(l.i===h.i?l.pct*100:0)}%"></i></div></div></div>
    ${refReview(s)}${refWeakHtml(ke)}`,requestAnimationFrame(()=>setTimeout(()=>{let A=go.querySelector(".bar i");A&&(A.style.width=Math.round(h.pct*100)+"%")},60)),Pr(f),os.hidden=!0,d&&sfxUp(),(d||u)&&setTimeout(()=>ap(d?220:140),300);let g=t>=9&&a<3?a+1:0;mc.innerHTML=`<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">Go again</button>${g?`<button class="rep up" id="bUp">Move up to ${REF_LV[g].name}</button>`:""}`,Xe("#bDone").onclick=xo,Xe("#bAgain").onclick=yo,g&&(Xe("#bUp").onclick=()=>{ke.level=g,save(),yo()})}function dp(s){$d=requestAnimationFrame(dp);let e=(s-jd)/1e3,t=Math.min(.05,Math.max(0,e));if(jd=s,Fy(e),St==="home"||St==="results"?Ry(s):St==="live"?(qt=(s-Nu)/1e3-Ao,Ts&&!Ts.kick&&Te.vic&&Te.vic.kickAt!=null&&qt>=Te.vic.kickAt&&(Ts.kick=!0,sfxShot(!1)),Ts&&!Ts.hit&&qt>=0&&(Ts.hit=!0,(Te.id===10||Te.contact.part==="ball")&&sfxKick()),Rs===1/0&&qt>=0&&!_n&&(Rs=s,Mo()),qt>=Te.stop?Yy():Rr(qt)):St==="await"?Rr(qt):St==="reveal"?Jy(s):St==="replay"&&jy(s),Py(qt),jt&&jt.update(qt,{mode:St,cam:Ht}),Zn&&Te){let n=s/1e3;Zn.update(rBallAt(Te,qt),Math.min(.1,n-(Zn.last||n))),Zn.last=n}Ly(),Hy(qt),$n.tick(s/1e3,-Ht.position.x),Mn.render(li,Ht)}os.onclick=()=>{_n||(cc++,Rs=1/0,Te.react=[{kind:"appeal",t0:.35}],Mo(),hp(-1.4),Pr("Watching again. Same play."))};function Pr(s,e=!1){ss.textContent=s,ss.classList.toggle("fold",e&&!!s),ss.classList.toggle("open",Sr)}ss.onclick=()=>{if(ss.classList.contains("fold")){Sr=!Sr,ss.classList.toggle("open",Sr);try{localStorage.setItem("gg3d.help",Sr?"open":"closed")}catch{}}};function hc(s){let e=Xe("#note");e.textContent=s,e.classList.add("show"),clearTimeout(hc.h),hc.h=setTimeout(()=>e.classList.remove("show"),1500)}{let s=Xe("#snd"),e=()=>{s.innerHTML=sndIc(),s.classList.toggle("on",soundOn())};s.onclick=()=>{setSound(!soundOn()),e(),soundOn()&&audioUnlock(),hc(soundOn()?"Sound on":"Sound off")},e(),["pointerdown","keydown"].forEach(t=>document.addEventListener(t,()=>{soundOn()&&audioUnlock()},{passive:!0}))}{let s=Xe("#gfx");s.innerHTML=ic("gfx"),s.onclick=()=>Cs(!Cs.on)}Xe("#x").onclick=xo;uc&&(Xe("#x").textContent="\u2715 Back to app",Cr.classList.remove("home"),Cr.classList.add("play"));document.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.altKey||/INPUT|TEXTAREA|SELECT/.test(s.target.tagName))return;let e=s.key.toLowerCase(),t=n=>{let i=Xe(n);return i&&!i.disabled&&!i.hidden&&i.offsetParent!==null?(i.click(),!0):!1};e==="1"||e==="p"?t("#bOn"):e==="2"||e==="f"?t("#bFoul"):e==="3"||e==="y"?t("#bYel"):e==="4"||e==="r"?t("#bRed"):e===" "?(t("#start")||t("#bAgain"))&&s.preventDefault():e==="w"?t("#bRe")||t("#again"):e==="n"||e==="enter"?t("#bNext")||t("#start"):e==="escape"&&Cs(!1)});new ResizeObserver(()=>requestAnimationFrame(Fu)).observe(Di);window.addEventListener("orientationchange",()=>setTimeout(Fu,450));po();Fu();$d=requestAnimationFrame(dp);uc||Ui.get("auto")?yo():xo();window.__dbg={gfx:Pt,renderer:Mn,STAD:$n,KITFX:Ss,get fps(){return Bi},get R(){return Te},get P(){return Te},E:ec,cam:Ht,scene:li,ST:ke,G:De,get players(){return jt},setMode:s=>St=s,get mode(){return St},get t(){return qt},start:yo,answer:uo,toScreen:np,refCam:Rr,seek:s=>{Nu=performance.now()-(s+Ao)*1e3},setT:s=>{St="freeze",qt=s,Rr(s)},feedbackNow:s=>{if(_n||(_n={c:s||Te.V.call,rt:.5}),!is){let e=refGrade(_n.c,Te);is={ok:e==="ok",kind:e,rt:.5,k:Te.id,tw:Te.tw,call:_n.c}}ku()},bones:s=>{let e=jt.list.find(i=>i.role===s);if(!e)return null;let t={},n=new L;for(let i of["foot_l","foot_r","ball_l","ball_r","calf_l","calf_r","hand_l","hand_r","Head","pelvis","thigh_l","thigh_r","clavicle_l","clavicle_r","spine_03"]){let r=e.bones[i];r&&(r.getWorldPosition(n),t[i]={x:-n.z,y:-n.x,z:n.y})}return t},closeup:(s,e=0,t=4,n=1.2,i=.9)=>{St="freeze";let r=s==="ball"?{group:ip,role:s}:jt.list.find(a=>a.role===s),o=r.group.position.clone();return s==="ball"&&(i=o.y,n=o.y+.22),Ht.fov=35,Ht.aspect=un/tn,Ht.updateProjectionMatrix(),Ht.position.set(o.x+Math.sin(e)*t,n,o.z+Math.cos(e)*t),Ht.lookAt(o.x,i,o.z),r}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
