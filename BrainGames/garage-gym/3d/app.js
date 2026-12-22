var _0=Object.defineProperty;var M0=(i,e)=>{for(var t in e)_0(i,t,{get:e[t],enumerable:!0})};var b0=0,rp=1,w0=2;var wm=1,nf=2,bs=3,os=0,Mn=1,Pt=2,er=0,bo=1,Ni=2,op=3,tc=4,E0=5,Hr=100,S0=101,T0=102,C0=103,R0=104,P0=200,I0=201,L0=202,D0=203,Qh=204,Xh=205,B0=206,N0=207,k0=208,F0=209,U0=210,O0=211,H0=212,z0=213,G0=214,qh=0,Yh=1,$h=2,To=3,Kh=4,Zh=5,Jh=6,jh=7,Em=0,V0=1,W0=2,tr=0,Q0=1,X0=2,q0=3,sf=4,Y0=5,$0=6,K0=7,ap="attached",Z0="detached",Sm=300,Co=301,Ro=302,La=303,eu=304,Cc=306,Kn=1e3,Es=1001,Da=1002,$n=1003,rf=1004;var _o=1005;var zn=1006,Ca=1007;var Bi=1008;var Cs=1009,Tm=1010,Cm=1011,Ba=1012,of=1013,Gr=1014,xi=1015,za=1016,af=1017,lf=1018,Po=1020,Rm=35902,Pm=1021,Im=1022,Gn=1023,Lm=1024,Dm=1025,wo=1026,Io=1027,cf=1028,hf=1029,Bm=1030,uf=1031;var ff=1033,Kl=33776,Zl=33777,Jl=33778,jl=33779,tu=35840,nu=35841,iu=35842,su=35843,ru=36196,ou=37492,au=37496,lu=37808,cu=37809,hu=37810,uu=37811,fu=37812,du=37813,pu=37814,mu=37815,gu=37816,Au=37817,vu=37818,xu=37819,yu=37820,_u=37821,ec=36492,Mu=36494,bu=36495,Nm=36283,wu=36284,Eu=36285,Su=36286;var Lo=2300,Do=2301,fh=2302,lp=2400,cp=2401,hp=2402,J0=2500;var km=0,Rc=1,Ga=2,j0=3200,eA=3201;var Fm=0,tA=1,Cn="",dn="srgb",In="srgb-linear",Pc="linear",$t="srgb";var to=7680;var up=519,nA=512,iA=513,sA=514,Um=515,rA=516,oA=517,aA=518,lA=519,Tu=35044;var fp="300 es",Ss=2e3,nc=2001,nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,Ra=Math.PI/180,Bo=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function Hn(i,e,t){return Math.max(e,Math.min(t,i))}function df(i,e){return(i%e+e)%e}function cA(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hA(i,e,t){return i!==e?(t-i)/(e-i):0}function Pa(i,e,t){return(1-t)*i+t*e}function uA(i,e,t,n){return Pa(i,e,1-Math.exp(-t*n))}function fA(i,e=1){return e-Math.abs(df(i,e*2)-e)}function dA(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pA(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mA(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gA(i,e){return i+Math.random()*(e-i)}function AA(i){return i*(.5-Math.random())}function vA(i){i!==void 0&&(dp=i);let e=dp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xA(i){return i*Ra}function yA(i){return i*Bo}function _A(i){return(i&i-1)===0&&i!==0}function MA(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bA(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wA(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Om={DEG2RAD:Ra,RAD2DEG:Bo,generateUUID:Ji,clamp:Hn,euclideanModulo:df,mapLinear:cA,inverseLerp:hA,lerp:Pa,damp:uA,pingpong:fA,smoothstep:dA,smootherstep:pA,randInt:mA,randFloat:gA,randFloatSpread:AA,seededRandom:vA,degToRad:xA,radToDeg:yA,isPowerOfTwo:_A,ceilPowerOfTwo:MA,floorPowerOfTwo:bA,setQuaternionFromProperEuler:wA,normalize:Wt,denormalize:Zi},tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],A=s[0],m=s[3],p=s[6],M=s[1],b=s[4],x=s[7],P=s[2],_=s[5],T=s[8];return r[0]=o*A+a*M+l*P,r[3]=o*m+a*b+l*_,r[6]=o*p+a*x+l*T,r[1]=c*A+h*M+u*P,r[4]=c*m+h*b+u*_,r[7]=c*p+h*x+u*T,r[2]=f*A+d*M+g*P,r[5]=f*m+d*b+g*_,r[8]=f*p+d*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return e[0]=u*A,e[1]=(s*c-h*n)*A,e[2]=(a*n-s*o)*A,e[3]=f*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-a*t)*A,e[6]=d*A,e[7]=(n*l-c*t)*A,e[8]=(o*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(dh.makeScale(e,t)),this}rotate(e){return this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dh=new ft;function Hm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function EA(){let i=Na("canvas");return i.style.display="block",i}var pp={};function Sa(i){i in pp||(pp[i]=!0,console.warn(i))}function SA(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function TA(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function CA(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Tt={enabled:!0,workingColorSpace:In,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===$t&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===$t&&(i.r=Eo(i.r),i.g=Eo(i.g),i.b=Eo(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cn?Pc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mp=[.64,.33,.3,.6,.15,.06],gp=[.2126,.7152,.0722],Ap=[.3127,.329],vp=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xp=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Tt.define({[In]:{primaries:mp,whitePoint:Ap,transfer:Pc,toXYZ:vp,fromXYZ:xp,luminanceCoefficients:gp,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:mp,whitePoint:Ap,transfer:$t,toXYZ:vp,fromXYZ:xp,luminanceCoefficients:gp,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}});var no,Cu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{no===void 0&&(no=Na("canvas")),no.width=e.width,no.height=e.height;let n=no.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=no}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ts(t[n]/255)*255):t[n]=Ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},RA=0,sc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:RA++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ph(s[o].image)):r.push(ph(s[o]))}else r=ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var PA=0,Rn=class i extends nr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Es,s=Es,r=zn,o=Bi,a=Gn,l=Cs,c=i.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:PA++}),this.uuid=Ji(),this.name="",this.source=new sc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Sm;Rn.DEFAULT_ANISOTROPY=1;var Ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],A=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-A)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+A)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(d+1)/2,P=(p+1)/2,_=(h+f)/4,T=(u+A)/4,C=(g+m)/4;return b>x&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=_/n,r=T/n):x>P?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=_/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=C/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-A)*(u-A)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-A)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ru=class extends nr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rs=class extends Ru{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rc=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pu=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],A=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=A;return}if(u!==A||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*A,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let P=Math.sqrt(b),_=Math.atan2(P,p*M);m=Math.sin(m*_)/P,a=Math.sin(a*_)/P}let x=a*M;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+A*x,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Hn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new D,yp=new $e,ki=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yi):Yi.fromBufferAttribute(r,o),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yl.copy(n.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),_l.subVectors(this.max,ma),io.subVectors(e.a,ma),so.subVectors(e.b,ma),ro.subVectors(e.c,ma),Xs.subVectors(so,io),qs.subVectors(ro,so),Dr.subVectors(io,ro);let t=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-Dr.z,Dr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,Dr.z,0,-Dr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-Dr.y,Dr.x,0];return!gh(t,io,so,ro,_l)||(t=[1,0,0,0,1,0,0,0,1],!gh(t,io,so,ro,_l))?!1:(Ml.crossVectors(Xs,qs),t=[Ml.x,Ml.y,Ml.z],gh(t,io,so,ro,_l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},As=[new D,new D,new D,new D,new D,new D,new D,new D],Yi=new D,yl=new ki,io=new D,so=new D,ro=new D,Xs=new D,qs=new D,Dr=new D,ma=new D,_l=new D,Ml=new D,Br=new D;function gh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Br.fromArray(i,r);let a=s.x*Math.abs(Br.x)+s.y*Math.abs(Br.y)+s.z*Math.abs(Br.z),l=e.dot(Br),c=t.dot(Br),h=n.dot(Br);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var IA=new ki,ga=new D,Ah=new D,yi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):IA.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ga,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(Ah)),this.expandByPoint(ga.copy(e.center).sub(Ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vs=new D,vh=new D,bl=new D,Ys=new D,xh=new D,wl=new D,yh=new D,No=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vh.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),Ys.copy(this.origin).sub(vh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(bl),a=Ys.dot(this.direction),l=-Ys.dot(bl),c=Ys.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let A=1/h;u*=A,f*=A,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vh).addScaledVector(bl,f),d}intersectSphere(e,t){vs.subVectors(e.center,this.origin);let n=vs.dot(this.direction),s=vs.dot(vs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,n,s,r){xh.subVectors(t,e),wl.subVectors(n,e),yh.crossVectors(xh,wl);let o=this.direction.dot(yh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ys.subVectors(this.origin,e);let l=a*this.direction.dot(wl.crossVectors(Ys,wl));if(l<0)return null;let c=a*this.direction.dot(xh.cross(Ys));if(c<0||l+c>o)return null;let h=-a*Ys.dot(yh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,A,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,A,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,A,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=A,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/oo.setFromMatrixColumn(e,0).length(),r=1/oo.setFromMatrixColumn(e,1).length(),o=1/oo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,A=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-A*c,t[9]=-a*l,t[2]=A-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,A=c*u;t[0]=f+A*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=A+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,A=c*u;t[0]=f-A*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=A-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,A=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+A,t[1]=l*u,t[5]=A*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,A=a*c;t[0]=l*h,t[4]=A-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-A*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,A=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+A,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=A*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(LA,e,DA)}lookAt(e,t,n){let s=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),$s.crossVectors(n,Ai),$s.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),$s.crossVectors(n,Ai)),$s.normalize(),El.crossVectors(Ai,$s),s[0]=$s.x,s[4]=El.x,s[8]=Ai.x,s[1]=$s.y,s[5]=El.y,s[9]=Ai.y,s[2]=$s.z,s[6]=El.z,s[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],A=n[6],m=n[10],p=n[14],M=n[3],b=n[7],x=n[11],P=n[15],_=s[0],T=s[4],C=s[8],y=s[12],v=s[1],E=s[5],B=s[9],N=s[13],k=s[2],U=s[6],F=s[10],V=s[14],O=s[3],Q=s[7],X=s[11],ce=s[15];return r[0]=o*_+a*v+l*k+c*O,r[4]=o*T+a*E+l*U+c*Q,r[8]=o*C+a*B+l*F+c*X,r[12]=o*y+a*N+l*V+c*ce,r[1]=h*_+u*v+f*k+d*O,r[5]=h*T+u*E+f*U+d*Q,r[9]=h*C+u*B+f*F+d*X,r[13]=h*y+u*N+f*V+d*ce,r[2]=g*_+A*v+m*k+p*O,r[6]=g*T+A*E+m*U+p*Q,r[10]=g*C+A*B+m*F+p*X,r[14]=g*y+A*N+m*V+p*ce,r[3]=M*_+b*v+x*k+P*O,r[7]=M*T+b*E+x*U+P*Q,r[11]=M*C+b*B+x*F+P*X,r[15]=M*y+b*N+x*V+P*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],A=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+A*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],A=e[13],m=e[14],p=e[15],M=u*m*c-A*f*c+A*l*d-a*m*d-u*l*p+a*f*p,b=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*A*c-g*u*c+g*a*d-o*A*d-h*a*p+o*u*p,P=g*u*l-h*A*l-g*a*f+o*A*f+h*a*m-o*u*m,_=t*M+n*b+s*x+r*P;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=M*T,e[1]=(A*f*r-u*m*r-A*s*d+n*m*d+u*s*p-n*f*p)*T,e[2]=(a*m*r-A*l*r+A*s*c-n*m*c-a*s*p+n*l*p)*T,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,e[4]=b*T,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*T,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*T,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*T,e[8]=x*T,e[9]=(g*u*r-h*A*r-g*n*d+t*A*d+h*n*p-t*u*p)*T,e[10]=(o*A*r-g*a*r+g*n*c-t*A*c-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*T,e[12]=P*T,e[13]=(h*A*s-g*u*s+g*n*f-t*A*f-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*A*s-g*n*l+t*A*l+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,A=o*h,m=o*u,p=a*u,M=l*c,b=l*h,x=l*u,P=n.x,_=n.y,T=n.z;return s[0]=(1-(A+p))*P,s[1]=(d+x)*P,s[2]=(g-b)*P,s[3]=0,s[4]=(d-x)*_,s[5]=(1-(f+p))*_,s[6]=(m+M)*_,s[7]=0,s[8]=(g+b)*T,s[9]=(m-M)*T,s[10]=(1-(f+A))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=oo.set(s[0],s[1],s[2]).length(),o=oo.set(s[4],s[5],s[6]).length(),a=oo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],$i.copy(this);let c=1/r,h=1/o,u=1/a;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=u,$i.elements[9]*=u,$i.elements[10]*=u,t.setFromRotationMatrix($i),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ss){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===Ss)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===nc)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ss){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,A;if(a===Ss)g=(o+r)*u,A=-2*u;else if(a===nc)g=r*u,A=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=A,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},oo=new D,$i=new je,LA=new D(0,0,0),DA=new D(1,1,1),$s=new D,El=new D,Ai=new D,_p=new je,Mp=new $e,Fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _p.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_p,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var oc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},BA=0,bp=new D,ao=new $e,xs=new je,Sl=new D,Aa=new D,NA=new D,kA=new $e,wp=new D(1,0,0),Ep=new D(0,1,0),Sp=new D(0,0,1),Tp={type:"added"},FA={type:"removed"},lo={type:"childadded",child:null},_h={type:"childremoved",child:null},tn=class i extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BA++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Fi,n=new $e,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new ft}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.multiply(ao),this}rotateOnWorldAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.premultiply(ao),this}rotateX(e){return this.rotateOnAxis(wp,e)}rotateY(e){return this.rotateOnAxis(Ep,e)}rotateZ(e){return this.rotateOnAxis(Sp,e)}translateOnAxis(e,t){return bp.copy(e).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wp,e)}translateY(e){return this.translateOnAxis(Ep,e)}translateZ(e){return this.translateOnAxis(Sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sl.copy(e):Sl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Aa,Sl,this.up):xs.lookAt(Sl,Aa,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),ao.setFromRotationMatrix(xs),this.quaternion.premultiply(ao.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tp),lo.child=e,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(FA),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tp),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,NA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,kA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};tn.DEFAULT_UP=new D(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new D,ys=new D,Mh=new D,_s=new D,co=new D,ho=new D,Cp=new D,bh=new D,wh=new D,Eh=new D,Sh=new Ct,Th=new Ct,Ch=new Ct,Js=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ki.subVectors(e,t),s.cross(Ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ki.subVectors(s,t),ys.subVectors(n,t),Mh.subVectors(e,t);let o=Ki.dot(Ki),a=Ki.dot(ys),l=Ki.dot(Mh),c=ys.dot(ys),h=ys.dot(Mh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(o,_s.y),l.addScaledVector(a,_s.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Sh.setScalar(0),Th.setScalar(0),Ch.setScalar(0),Sh.fromBufferAttribute(e,t),Th.fromBufferAttribute(e,n),Ch.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sh,r.x),o.addScaledVector(Th,r.y),o.addScaledVector(Ch,r.z),o}static isFrontFacing(e,t,n,s){return Ki.subVectors(n,t),ys.subVectors(e,t),Ki.cross(ys).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Ki.cross(ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;co.subVectors(s,n),ho.subVectors(r,n),bh.subVectors(e,n);let l=co.dot(bh),c=ho.dot(bh);if(l<=0&&c<=0)return t.copy(n);wh.subVectors(e,s);let h=co.dot(wh),u=ho.dot(wh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(co,o);Eh.subVectors(e,r);let d=co.dot(Eh),g=ho.dot(Eh);if(g>=0&&d<=g)return t.copy(r);let A=d*c-l*g;if(A<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ho,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Cp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Cp,a);let p=1/(m+A+f);return o=A*p,a=f*p,t.copy(n).addScaledVector(co,o).addScaledVector(ho,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},Tl={h:0,s:0,l:0};function Rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Tt.workingColorSpace){if(e=df(e,1),t=Hn(t,0,1),n=Hn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rh(o,r,e+1/3),this.g=Rh(o,r,e),this.b=Rh(o,r,e-1/3)}return Tt.toWorkingColorSpace(this,s),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=zm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=Eo(e.r),this.g=Eo(e.g),this.b=Eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return Tt.fromWorkingColorSpace(Yn.copy(this),e),Math.round(Hn(Yn.r*255,0,255))*65536+Math.round(Hn(Yn.g*255,0,255))*256+Math.round(Hn(Yn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(Yn.copy(this),t);let n=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=dn){Tt.fromWorkingColorSpace(Yn.copy(this),e);let t=Yn.r,n=Yn.g,s=Yn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ks),this.setHSL(Ks.h+e,Ks.s+t,Ks.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ks),e.getHSL(Tl);let n=Pa(Ks.h,Tl.h,t),s=Pa(Ks.s,Tl.s,t),r=Pa(Ks.l,Tl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new ye;ye.NAMES=zm;var UA=0,li=class extends nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:UA++}),this.uuid=Ji(),this.name="",this.blending=bo,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=Xh,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=To,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bo&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qh&&(n.blendSrc=this.blendSrc),this.blendDst!==Xh&&(n.blendDst=this.blendDst),this.blendEquation!==Hr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==To&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==up&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==to&&(n.stencilFail=this.stencilFail),this.stencilZFail!==to&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==to&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},nn=class extends li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Em,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vn=new D,Cl=new tt,en=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cl.fromBufferAttribute(this,t),Cl.applyMatrix3(e),this.setXY(t,Cl.x,Cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tu&&(e.usage=this.usage),e}};var ac=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lc=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},OA=0,Di=new je,Ph=new tn,uo=new D,vi=new ki,va=new ki,Tn=new D,Kt=class i extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:OA++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hm(e)?lc:ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Di.makeRotationFromQuaternion(e),this.applyMatrix4(Di),this}rotateX(e){return Di.makeRotationX(e),this.applyMatrix4(Di),this}rotateY(e){return Di.makeRotationY(e),this.applyMatrix4(Di),this}rotateZ(e){return Di.makeRotationZ(e),this.applyMatrix4(Di),this}translate(e,t,n){return Di.makeTranslation(e,t,n),this.applyMatrix4(Di),this}scale(e,t,n){return Di.makeScale(e,t,n),this.applyMatrix4(Di),this}lookAt(e){return Ph.lookAt(e),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];va.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(vi.min,va.min),vi.expandByPoint(Tn),Tn.addVectors(vi.max,va.max),vi.expandByPoint(Tn)):(vi.expandByPoint(va.min),vi.expandByPoint(va.max))}vi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Tn.fromBufferAttribute(a,c),l&&(uo.fromBufferAttribute(e,c),Tn.add(uo)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new D,l[C]=new D;let c=new D,h=new D,u=new D,f=new tt,d=new tt,g=new tt,A=new D,m=new D;function p(C,y,v){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(A.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[C].add(A),a[y].add(A),a[v].add(A),l[C].add(m),l[y].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,y=M.length;C<y;++C){let v=M[C],E=v.start,B=v.count;for(let N=E,k=E+B;N<k;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new D,x=new D,P=new D,_=new D;function T(C){P.fromBufferAttribute(s,C),_.copy(P);let y=a[C];b.copy(y),b.sub(P.multiplyScalar(P.dot(y))).normalize(),x.crossVectors(_,y);let E=x.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,E)}for(let C=0,y=M.length;C<y;++C){let v=M[C],E=v.start,B=v.count;for(let N=E,k=E+B;N<k;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),A=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,A),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let A=0,m=l.length;A<m;A++){a.isInterleavedBufferAttribute?d=l[A]*a.data.stride+a.offset:d=l[A]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new en(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rp=new je,Nr=new No,Rl=new yi,Pp=new D,Pl=new D,Il=new D,Ll=new D,Ih=new D,Dl=new D,Ip=new D,Bl=new D,ke=class extends tn{constructor(e=new Kt,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Dl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ih.fromBufferAttribute(u,e),o?Dl.addScaledVector(Ih,h):Dl.addScaledVector(Ih.sub(t),h))}t.add(Dl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(r),Nr.copy(e.ray).recast(e.near),!(Rl.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(Rl,Pp)===null||Nr.origin.distanceToSquared(Pp)>(e.far-e.near)**2))&&(Rp.copy(r).invert(),Nr.copy(e.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&Nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,P=b;x<P;x+=3){let _=a.getX(x),T=a.getX(x+1),C=a.getX(x+2);s=Nl(this,p,e,n,c,h,u,_,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let m=g,p=A;m<p;m+=3){let M=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);s=Nl(this,o,e,n,c,h,u,M,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,P=b;x<P;x+=3){let _=x,T=x+1,C=x+2;s=Nl(this,p,e,n,c,h,u,_,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(l.count,d.start+d.count);for(let m=g,p=A;m<p;m+=3){let M=m,b=m+1,x=m+2;s=Nl(this,o,e,n,c,h,u,M,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function HA(i,e,t,n,s,r,o,a){let l;if(e.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===os,a),l===null)return null;Bl.copy(a),Bl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bl);return c<t.near||c>t.far?null:{distance:c,point:Bl.clone(),object:i}}function Nl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Pl),i.getVertexPosition(l,Il),i.getVertexPosition(c,Ll);let h=HA(i,e,t,n,Pl,Il,Ll,Ip);if(h){let u=new D;Js.getBarycoord(Ip,Pl,Il,Ll,u),s&&(h.uv=Js.getInterpolatedAttribute(s,a,l,c,u,new tt)),r&&(h.uv1=Js.getInterpolatedAttribute(r,a,l,c,u,new tt)),o&&(h.normal=Js.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Js.getNormal(Pl,Il,Ll,f.normal),h.face=f,h.barycoord=u}return h}var _i=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function g(A,m,p,M,b,x,P,_,T,C,y){let v=x/T,E=P/C,B=x/2,N=P/2,k=_/2,U=T+1,F=C+1,V=0,O=0,Q=new D;for(let X=0;X<F;X++){let ce=X*E-N;for(let ve=0;ve<U;ve++){let Be=ve*v-B;Q[A]=Be*M,Q[m]=ce*b,Q[p]=k,c.push(Q.x,Q.y,Q.z),Q[A]=0,Q[m]=0,Q[p]=_>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(ve/T),u.push(1-X/C),V+=1}}for(let X=0;X<C;X++)for(let ce=0;ce<T;ce++){let ve=f+ce+U*X,Be=f+ce+U*(X+1),J=f+(ce+1)+U*(X+1),Z=f+(ce+1)+U*X;l.push(ve,Be,Z),l.push(Be,J,Z),O+=6}a.addGroup(d,O,y),d+=O,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ko(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ei(i){let e={};for(let t=0;t<i.length;t++){let n=ko(i[t]);for(let s in n)e[s]=n[s]}return e}function zA(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var GA={clone:ko,merge:ei},VA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,WA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VA,this.fragmentShader=WA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ko(e.uniforms),this.uniformsGroups=zA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},cc=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Ss}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zs=new D,Lp=new tt,Dp=new tt,xn=class extends cc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,Lp,Dp),t.subVectors(Dp,Lp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fo=-90,po=1,Iu=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(fo,po,e,t);s.layers=this.layers,this.add(s);let r=new xn(fo,po,e,t);r.layers=this.layers,this.add(r);let o=new xn(fo,po,e,t);o.layers=this.layers,this.add(o);let a=new xn(fo,po,e,t);a.layers=this.layers,this.add(a);let l=new xn(fo,po,e,t);l.layers=this.layers,this.add(l);let c=new xn(fo,po,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ss)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hc=class extends Rn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Co,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lu=class extends Rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:ko(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:er});r.uniforms.tEquirect.value=t;let o=new ke(s,r),a=t.minFilter;return t.minFilter===Bi&&(t.minFilter=zn),new Iu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lh=new D,QA=new D,XA=new ft,ws=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lh.subVectors(n,t).cross(QA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Lh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||XA.getNormalMatrix(e),s=this.coplanarPoint(Lh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new yi,kl=new D,ka=class{constructor(e=new ws,t=new ws,n=new ws,s=new ws,r=new ws,o=new ws){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ss){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],A=s[10],m=s[11],p=s[12],M=s[13],b=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-d,x-p).normalize(),n[1].setComponents(l+r,f+c,m+d,x+p).normalize(),n[2].setComponents(l+o,f+h,m+g,x+M).normalize(),n[3].setComponents(l-o,f-h,m-g,x-M).normalize(),n[4].setComponents(l-a,f-u,m-A,x-b).normalize(),t===Ss)n[5].setComponents(l+a,f+u,m+A,x+b).normalize();else if(t===nc)n[5].setComponents(a,u,A,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){return kr.center.set(0,0,0),kr.radius=.7071067811865476,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(kl.x=s.normal.x>0?e.max.x:e.min.x,kl.y=s.normal.y>0?e.max.y:e.min.y,kl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qA(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],A=u[d];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++f,u[f]=A)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let A=u[d];i.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var on=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],A=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let b=0;b<c;b++){let x=b*u-r;g.push(x,-M,0),A.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let b=M+c*p,x=M+c*(p+1),P=M+1+c*(p+1),_=M+1+c*p;d.push(b,x,_),d.push(x,P,_)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(A,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},YA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$A=`#ifdef USE_ALPHAHASH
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
#endif`,KA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ev=`#ifdef USE_AOMAP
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
#endif`,tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nv=`#ifdef USE_BATCHING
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
#endif`,iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,av=`#ifdef USE_IRIDESCENCE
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
#endif`,lv=`#ifdef USE_BUMPMAP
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Av=`#define PI 3.141592653589793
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
} // validated`,vv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xv=`vec3 transformedNormal = objectNormal;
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
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nv=`#ifdef USE_GRADIENTMAP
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
}`,kv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ov=`uniform bool receiveShadow;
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
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qv=`PhysicalMaterial material;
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
#endif`,Xv=`struct PhysicalMaterial {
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
}`,qv=`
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ix=`#if defined( USE_POINTS_UV )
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
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lx=`float getShadowMask() {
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
}`,Dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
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
}`,ey=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ny=`#define DISTANCE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,uy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,py=`#define NORMAL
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
}`,my=`#define PHONG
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
}`,gy=`#define PHONG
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
}`,Ay=`#define STANDARD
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
}`,vy=`#define STANDARD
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
}`,xy=`#define TOON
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
}`,yy=`#define TOON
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
}`,_y=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,wy=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:YA,alphahash_pars_fragment:$A,alphamap_fragment:KA,alphamap_pars_fragment:ZA,alphatest_fragment:JA,alphatest_pars_fragment:jA,aomap_fragment:ev,aomap_pars_fragment:tv,batching_pars_vertex:nv,batching_vertex:iv,begin_vertex:sv,beginnormal_vertex:rv,bsdfs:ov,iridescence_fragment:av,bumpmap_pars_fragment:lv,clipping_planes_fragment:cv,clipping_planes_pars_fragment:hv,clipping_planes_pars_vertex:uv,clipping_planes_vertex:fv,color_fragment:dv,color_pars_fragment:pv,color_pars_vertex:mv,color_vertex:gv,common:Av,cube_uv_reflection_fragment:vv,defaultnormal_vertex:xv,displacementmap_pars_vertex:yv,displacementmap_vertex:_v,emissivemap_fragment:Mv,emissivemap_pars_fragment:bv,colorspace_fragment:wv,colorspace_pars_fragment:Ev,envmap_fragment:Sv,envmap_common_pars_fragment:Tv,envmap_pars_fragment:Cv,envmap_pars_vertex:Rv,envmap_physical_pars_fragment:Hv,envmap_vertex:Pv,fog_vertex:Iv,fog_pars_vertex:Lv,fog_fragment:Dv,fog_pars_fragment:Bv,gradientmap_pars_fragment:Nv,lightmap_pars_fragment:kv,lights_lambert_fragment:Fv,lights_lambert_pars_fragment:Uv,lights_pars_begin:Ov,lights_toon_fragment:zv,lights_toon_pars_fragment:Gv,lights_phong_fragment:Vv,lights_phong_pars_fragment:Wv,lights_physical_fragment:Qv,lights_physical_pars_fragment:Xv,lights_fragment_begin:qv,lights_fragment_maps:Yv,lights_fragment_end:$v,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:jv,map_fragment:ex,map_pars_fragment:tx,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ox,morphcolor_vertex:ax,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:hx,normal_fragment_begin:ux,normal_fragment_maps:fx,normal_pars_fragment:dx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:yx,opaque_fragment:_x,packing:Mx,premultiplied_alpha_fragment:bx,project_vertex:wx,dithering_fragment:Ex,dithering_pars_fragment:Sx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Cx,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Px,shadowmap_vertex:Ix,shadowmask_pars_fragment:Lx,skinbase_vertex:Dx,skinning_pars_vertex:Bx,skinning_vertex:Nx,skinnormal_vertex:kx,specularmap_fragment:Fx,specularmap_pars_fragment:Ux,tonemapping_fragment:Ox,tonemapping_pars_fragment:Hx,transmission_fragment:zx,transmission_pars_fragment:Gx,uv_pars_fragment:Vx,uv_pars_vertex:Wx,uv_vertex:Qx,worldpos_vertex:Xx,background_vert:qx,background_frag:Yx,backgroundCube_vert:$x,backgroundCube_frag:Kx,cube_vert:Zx,cube_frag:Jx,depth_vert:jx,depth_frag:ey,distanceRGBA_vert:ty,distanceRGBA_frag:ny,equirect_vert:iy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:oy,meshbasic_vert:ay,meshbasic_frag:ly,meshlambert_vert:cy,meshlambert_frag:hy,meshmatcap_vert:uy,meshmatcap_frag:fy,meshnormal_vert:dy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:Ay,meshphysical_frag:vy,meshtoon_vert:xy,meshtoon_frag:yy,points_vert:_y,points_frag:My,shadow_vert:by,shadow_frag:wy,sprite_vert:Ey,sprite_frag:Sy},De={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},rs={basic:{uniforms:ei([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:ei([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ye(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:ei([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:ei([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:ei([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new ye(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:ei([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:ei([De.points,De.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:ei([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:ei([De.common,De.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:ei([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:ei([De.sprite,De.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:ei([De.common,De.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:ei([De.lights,De.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};rs.physical={uniforms:ei([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Fl={r:0,b:0,g:0},Fr=new Fi,Ty=new je;function Cy(i,e,t,n,s,r,o){let a=new ye(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function A(M){let b=!1,x=g(M);x===null?p(a,l):x&&x.isColor&&(p(x,1),b=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){let x=g(b);x&&(x.isCubeTexture||x.mapping===Cc)?(h===void 0&&(h=new ke(new _i(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:ko(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,_,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fr.copy(b.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(Fr)),h.material.toneMapped=Tt.getTransfer(x.colorSpace)!==$t,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ke(new on(2,2),new ci({name:"BackgroundMaterial",uniforms:ko(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Tt.getTransfer(x.colorSpace)!==$t,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(Fl,Gm(i)),n.buffers.color.setClear(Fl.r,Fl.g,Fl.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:A,addToRenderList:m}}function Ry(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,E,B,N,k){let U=!1,F=u(N,B,E);r!==F&&(r=F,c(r.object)),U=d(v,N,B,k),U&&g(v,N,B,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(v,E,B,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,E,B){let N=B.wireframe===!0,k=n[v.id];k===void 0&&(k={},n[v.id]=k);let U=k[E.id];U===void 0&&(U={},k[E.id]=U);let F=U[N];return F===void 0&&(F=f(l()),U[N]=F),F}function f(v){let E=[],B=[],N=[];for(let k=0;k<t;k++)E[k]=0,B[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:B,attributeDivisors:N,object:v,attributes:{},index:null}}function d(v,E,B,N){let k=r.attributes,U=E.attributes,F=0,V=B.getAttributes();for(let O in V)if(V[O].location>=0){let X=k[O],ce=U[O];if(ce===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor)),X===void 0||X.attribute!==ce||ce&&X.data!==ce.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(v,E,B,N){let k={},U=E.attributes,F=0,V=B.getAttributes();for(let O in V)if(V[O].location>=0){let X=U[O];X===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(X=v.instanceColor));let ce={};ce.attribute=X,X&&X.data&&(ce.data=X.data),k[O]=ce,F++}r.attributes=k,r.attributesNum=F,r.index=N}function A(){let v=r.newAttributes;for(let E=0,B=v.length;E<B;E++)v[E]=0}function m(v){p(v,0)}function p(v,E){let B=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;B[v]=1,N[v]===0&&(i.enableVertexAttribArray(v),N[v]=1),k[v]!==E&&(i.vertexAttribDivisor(v,E),k[v]=E)}function M(){let v=r.newAttributes,E=r.enabledAttributes;for(let B=0,N=E.length;B<N;B++)E[B]!==v[B]&&(i.disableVertexAttribArray(B),E[B]=0)}function b(v,E,B,N,k,U,F){F===!0?i.vertexAttribIPointer(v,E,B,k,U):i.vertexAttribPointer(v,E,B,N,k,U)}function x(v,E,B,N){A();let k=N.attributes,U=B.getAttributes(),F=E.defaultAttributeValues;for(let V in U){let O=U[V];if(O.location>=0){let Q=k[V];if(Q===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor)),Q!==void 0){let X=Q.normalized,ce=Q.itemSize,ve=e.get(Q);if(ve===void 0)continue;let Be=ve.buffer,J=ve.type,Z=ve.bytesPerElement,me=J===i.INT||J===i.UNSIGNED_INT||Q.gpuType===of;if(Q.isInterleavedBufferAttribute){let oe=Q.data,ge=oe.stride,Ee=Q.offset;if(oe.isInstancedInterleavedBuffer){for(let qe=0;qe<O.locationSize;qe++)p(O.location+qe,oe.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let qe=0;qe<O.locationSize;qe++)m(O.location+qe);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let qe=0;qe<O.locationSize;qe++)b(O.location+qe,ce/O.locationSize,J,X,ge*Z,(Ee+ce/O.locationSize*qe)*Z,me)}else{if(Q.isInstancedBufferAttribute){for(let oe=0;oe<O.locationSize;oe++)p(O.location+oe,Q.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let oe=0;oe<O.locationSize;oe++)m(O.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let oe=0;oe<O.locationSize;oe++)b(O.location+oe,ce/O.locationSize,J,X,ce*Z,ce/O.locationSize*oe*Z,me)}}else if(F!==void 0){let X=F[V];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(O.location,X);break;case 3:i.vertexAttrib3fv(O.location,X);break;case 4:i.vertexAttrib4fv(O.location,X);break;default:i.vertexAttrib1fv(O.location,X)}}}}M()}function P(){C();for(let v in n){let E=n[v];for(let B in E){let N=E[B];for(let k in N)h(N[k].object),delete N[k];delete E[B]}delete n[v]}}function _(v){if(n[v.id]===void 0)return;let E=n[v.id];for(let B in E){let N=E[B];for(let k in N)h(N[k].object),delete N[k];delete E[B]}delete n[v.id]}function T(v){for(let E in n){let B=n[E];if(B[v.id]===void 0)continue;let N=B[v.id];for(let k in N)h(N[k].object),delete N[k];delete B[v.id]}}function C(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:_,releaseStatesOfProgram:T,initAttributes:A,enableAttribute:m,disableUnusedAttributes:M}}function Py(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let A=0;A<u;A++)g+=h[A]*f[A];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Iy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Gn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===za&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Cs&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==xi&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:P,maxSamples:_}}function Ly(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ws,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,A=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,x=p.clippingState||null;l.value=x,x=h(g,f,b,d);for(let P=0;P!==b;++P)x[P]=t[P];p.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let A=u!==null?u.length:0,m=null;if(A!==0){if(m=l.value,g!==!0||m===null){let p=d+A*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,x=d;b!==A;++b,x+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}function Dy(i){let e=new WeakMap;function t(o,a){return a===La?o.mapping=Co:a===eu&&(o.mapping=Ro),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===La||a===eu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Lu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Fo=class extends cc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mo=4,Bp=[.125,.215,.35,.446,.526,.582],zr=20,Dh=new Fo,Np=new ye,Bh=null,Nh=0,kh=0,Fh=!1,Or=(1+Math.sqrt(5))/2,mo=1/Or,kp=[new D(-Or,mo,0),new D(Or,mo,0),new D(-mo,0,Or),new D(mo,0,Or),new D(0,Or,-mo),new D(0,Or,mo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Bh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bh,Nh,kh),this._renderer.xr.enabled=Fh,e.scissorTest=!1,Ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Co||e.mapping===Ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:za,format:Gn,colorSpace:In,depthBuffer:!1},s=Fp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=By(r)),this._blurMaterial=Ny(r,e,t)}return s}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,Dh)}_sceneToCubeUV(e,t,n,s){let a=new xn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Np),h.toneMapping=tr,h.autoClear=!1;let d=new nn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new ke(new _i,d),A=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,A=!0):(d.color.copy(Np),A=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;Ul(s,M*b,p>2?b:0,b,b),h.setRenderTarget(s),A&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Co||e.mapping===Ro;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Up());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ul(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Dh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kp[(s-r-1)%kp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zr-1),A=r/g,m=isFinite(r)?1+Math.floor(h*A):zr;m>zr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zr}`);let p=[],M=0;for(let T=0;T<zr;++T){let C=T/A,y=Math.exp(-C*C/2);p.push(y),T===0?M+=y:T<m&&(M+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let x=this._sizeLods[s],P=3*x*(s>b-Mo?s-b+Mo:0),_=4*(this._cubeSize-x);Ul(t,P,_,3*x,2*x),l.setRenderTarget(t),l.render(u,Dh)}};function By(i){let e=[],t=[],n=[],s=i,r=i-Mo+1+Bp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Mo?l=Bp[o-i+Mo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,A=3,m=2,p=1,M=new Float32Array(A*g*d),b=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let _=0;_<d;_++){let T=_%3*2/3-1,C=_>2?0:-1,y=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(y,A*g*_),b.set(f,m*g*_);let v=[_,_,_,_,_,_];x.set(v,p*g*_)}let P=new Kt;P.setAttribute("position",new en(M,A)),P.setAttribute("uv",new en(b,m)),P.setAttribute("faceIndex",new en(x,p)),e.push(P),s>Mo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fp(i,e,t){let n=new Rs(i,e,t);return n.texture.mapping=Cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ul(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ny(i,e,t){let n=new Float32Array(zr),s=new D(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pf(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function Up(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pf(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function Op(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:er,depthTest:!1,depthWrite:!1})}function pf(){return`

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
	`}function ky(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===La||l===eu,h=l===Co||l===Ro;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Uo(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Uo(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Uy(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let A=f.morphAttributes[g];for(let m=0,p=A.length;m<p;m++)e.remove(A[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let A=d[g];for(let m=0,p=A.length;m<p;m++)e.update(A[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,A=0;if(d!==null){let M=d.array;A=d.version;for(let b=0,x=M.length;b<x;b+=3){let P=M[b+0],_=M[b+1],T=M[b+2];f.push(P,_,_,T,T,P)}}else if(g!==void 0){let M=g.array;A=g.version;for(let b=0,x=M.length/3-1;b<x;b+=3){let P=b+0,_=b+1,T=b+2;f.push(P,_,_,T,T,P)}}else return;let m=new(Hm(f)?lc:ac)(f,1);m.version=A;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Oy(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,A){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],A[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,A,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*A[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zy(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),A===!0&&(b=3);let x=a.attributes.position.count*b,P=1;x>e.maxTextureSize&&(P=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let _=new Float32Array(x*P*4*u),T=new rc(_,x,P,u);T.type=xi,T.needsUpdate=!0;let C=b*4;for(let v=0;v<u;v++){let E=m[v],B=p[v],N=M[v],k=x*P*4*v;for(let U=0;U<E.count;U++){let F=U*C;d===!0&&(s.fromBufferAttribute(E,U),_[k+F+0]=s.x,_[k+F+1]=s.y,_[k+F+2]=s.z,_[k+F+3]=0),g===!0&&(s.fromBufferAttribute(B,U),_[k+F+4]=s.x,_[k+F+5]=s.y,_[k+F+6]=s.z,_[k+F+7]=0),A===!0&&(s.fromBufferAttribute(N,U),_[k+F+8]=s.x,_[k+F+9]=s.y,_[k+F+10]=s.z,_[k+F+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new tt(x,P)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let A=0;A<c.length;A++)d+=c[A];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Gy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var uc=class extends Rn{constructor(e,t,n,s,r,o,a,l,c,h=wo){if(h!==wo&&h!==Io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wo&&(n=Gr),n===void 0&&h===Io&&(n=Po),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$n,this.minFilter=l!==void 0?l:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wm=new Rn,Hp=new uc(1,1),Qm=new rc,Xm=new Pu,qm=new hc,zp=[],Gp=[],Vp=new Float32Array(16),Wp=new Float32Array(9),Qp=new Float32Array(4);function Vo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zp[s];if(r===void 0&&(r=new Float32Array(s),zp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ic(i,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),wn(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),wn(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),wn(t,e)}}function qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(bn(t,n))return;Qp.set(n),i.uniformMatrix2fv(this.addr,!1,Qp),wn(t,n)}}function Yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(bn(t,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),wn(t,n)}}function $y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(bn(t,n))return;Vp.set(n),i.uniformMatrix4fv(this.addr,!1,Vp),wn(t,n)}}function Ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),wn(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),wn(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),wn(t,e)}}function e_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),wn(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),wn(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),wn(t,e)}}function s_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hp.compareFunction=Um,r=Hp):r=Wm,t.setTexture2D(e||r,s)}function r_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xm,s)}function o_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qm,s)}function a_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qm,s)}function l_(i){switch(i){case 5126:return Vy;case 35664:return Wy;case 35665:return Qy;case 35666:return Xy;case 35674:return qy;case 35675:return Yy;case 35676:return $y;case 5124:case 35670:return Ky;case 35667:case 35671:return Zy;case 35668:case 35672:return Jy;case 35669:case 35673:return jy;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function c_(i,e){i.uniform1fv(this.addr,e)}function h_(i,e){let t=Vo(e,this.size,2);i.uniform2fv(this.addr,t)}function u_(i,e){let t=Vo(e,this.size,3);i.uniform3fv(this.addr,t)}function f_(i,e){let t=Vo(e,this.size,4);i.uniform4fv(this.addr,t)}function d_(i,e){let t=Vo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function p_(i,e){let t=Vo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function m_(i,e){let t=Vo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function g_(i,e){i.uniform1iv(this.addr,e)}function A_(i,e){i.uniform2iv(this.addr,e)}function v_(i,e){i.uniform3iv(this.addr,e)}function x_(i,e){i.uniform4iv(this.addr,e)}function y_(i,e){i.uniform1uiv(this.addr,e)}function __(i,e){i.uniform2uiv(this.addr,e)}function M_(i,e){i.uniform3uiv(this.addr,e)}function b_(i,e){i.uniform4uiv(this.addr,e)}function w_(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Wm,r[o])}function E_(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xm,r[o])}function S_(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qm,r[o])}function T_(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qm,r[o])}function C_(i){switch(i){case 5126:return c_;case 35664:return h_;case 35665:return u_;case 35666:return f_;case 35674:return d_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return A_;case 35668:case 35672:return v_;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return __;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return T_}}var Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l_(t.type)}},Bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C_(t.type)}},Nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Xp(i,e){i.seq.push(e),i.map[e.id]=e}function R_(i,e,t){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),o=Uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xp(t,c===void 0?new Du(a,i,e):new Bu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Nu(a),Xp(t,u)),t=u}}}var So=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);R_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function qp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var P_=37297,I_=0;function L_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yp=new ft;function D_(i){Tt._getMatrix(Yp,Tt.workingColorSpace,i);let e=`mat3( ${Yp.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(i)){case Pc:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $p(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+L_(i.getShaderSource(e),o)}else return s}function B_(i,e){let t=D_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function N_(i,e){let t;switch(e){case Q0:t="Linear";break;case X0:t="Reinhard";break;case q0:t="Cineon";break;case sf:t="ACESFilmic";break;case $0:t="AgX";break;case K0:t="Neutral";break;case Y0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new D;function k_(){Tt.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function U_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ta(i){return i!==""}function Kp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(i){return i.replace(H_,G_)}var z_=new Map;function G_(i,e){let t=gt[e];if(t===void 0){let n=z_.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ku(t)}var V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jp(i){return i.replace(V_,W_)}function W_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Q_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bs&&(e="SHADOWMAP_TYPE_VSM"),e}function X_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Co:case Ro:e="ENVMAP_TYPE_CUBE";break;case Cc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ro:e="ENVMAP_MODE_REFRACTION";break}return e}function Y_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Em:e="ENVMAP_BLENDING_MULTIPLY";break;case V0:e="ENVMAP_BLENDING_MIX";break;case W0:e="ENVMAP_BLENDING_ADD";break}return e}function $_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function K_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Q_(t),c=X_(t),h=q_(t),u=Y_(t),f=$_(t),d=F_(t),g=U_(r),A=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(m=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?gt.tonemapping_pars_fragment:"",t.toneMapping!==tr?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,B_("linearToOutputTexel",t.outputColorSpace),k_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=ku(o),o=Kp(o,t),o=Zp(o,t),a=ku(a),a=Kp(a,t),a=Zp(a,t),o=Jp(o),a=Jp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===fp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+o,x=M+p+a,P=qp(s,s.VERTEX_SHADER,b),_=qp(s,s.FRAGMENT_SHADER,x);s.attachShader(A,P),s.attachShader(A,_),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function T(E){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(A).trim(),N=s.getShaderInfoLog(P).trim(),k=s.getShaderInfoLog(_).trim(),U=!0,F=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,P,_);else{let V=$p(s,P,"vertex"),O=$p(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+V+`
`+O)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||k==="")&&(F=!1);F&&(E.diagnostics={runnable:U,programLog:B,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(P),s.deleteShader(_),C=new So(s,A),y=O_(s,A)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(A,P_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=P,this.fragmentShader=_,this}var Z_=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uu(e),t.set(e,n)),n}},Uu=class{constructor(e){this.id=Z_++,this.code=e,this.usedTimes=0}};function J_(i,e,t,n,s,r,o){let a=new oc,l=new Fu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,E,B,N){let k=B.fog,U=N.geometry,F=y.isMeshStandardMaterial?B.environment:null,V=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),O=V&&V.mapping===Cc?V.image.height:null,Q=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let X=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=X!==void 0?X.length:0,ve=0;U.morphAttributes.position!==void 0&&(ve=1),U.morphAttributes.normal!==void 0&&(ve=2),U.morphAttributes.color!==void 0&&(ve=3);let Be,J,Z,me;if(Q){let Dt=rs[Q];Be=Dt.vertexShader,J=Dt.fragmentShader}else Be=y.vertexShader,J=y.fragmentShader,l.update(y),Z=l.getVertexShaderID(y),me=l.getFragmentShaderID(y);let oe=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ee=N.isInstancedMesh===!0,qe=N.isBatchedMesh===!0,At=!!y.map,rt=!!y.matcap,qt=!!V,H=!!y.aoMap,Ye=!!y.lightMap,Re=!!y.bumpMap,be=!!y.normalMap,we=!!y.displacementMap,ne=!!y.emissiveMap,re=!!y.metalnessMap,L=!!y.roughnessMap,w=y.anisotropy>0,$=y.clearcoat>0,ae=y.dispersion>0,le=y.iridescence>0,ie=y.sheen>0,Fe=y.transmission>0,Se=w&&!!y.anisotropyMap,Te=$&&!!y.clearcoatMap,pt=$&&!!y.clearcoatNormalMap,Ae=$&&!!y.clearcoatRoughnessMap,Ue=le&&!!y.iridescenceMap,it=le&&!!y.iridescenceThicknessMap,ot=ie&&!!y.sheenColorMap,Oe=ie&&!!y.sheenRoughnessMap,yt=!!y.specularMap,lt=!!y.specularColorMap,Ht=!!y.specularIntensityMap,z=Fe&&!!y.transmissionMap,Pe=Fe&&!!y.thicknessMap,se=!!y.gradientMap,he=!!y.alphaMap,Ie=y.alphaTest>0,Ce=!!y.alphaHash,ct=!!y.extensions,cn=tr;y.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(cn=i.toneMapping);let _n={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Be,fragmentShader:J,defines:y.defines,customVertexShaderID:Z,customFragmentShaderID:me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:qe,batchingColor:qe&&N._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&N.instanceColor!==null,instancingMorph:Ee&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:In,alphaToCoverage:!!y.alphaToCoverage,map:At,matcap:rt,envMap:qt,envMapMode:qt&&V.mapping,envMapCubeUVHeight:O,aoMap:H,lightMap:Ye,bumpMap:Re,normalMap:be,displacementMap:f&&we,emissiveMap:ne,normalMapObjectSpace:be&&y.normalMapType===tA,normalMapTangentSpace:be&&y.normalMapType===Fm,metalnessMap:re,roughnessMap:L,anisotropy:w,anisotropyMap:Se,clearcoat:$,clearcoatMap:Te,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ae,dispersion:ae,iridescence:le,iridescenceMap:Ue,iridescenceThicknessMap:it,sheen:ie,sheenColorMap:ot,sheenRoughnessMap:Oe,specularMap:yt,specularColorMap:lt,specularIntensityMap:Ht,transmission:Fe,transmissionMap:z,thicknessMap:Pe,gradientMap:se,opaque:y.transparent===!1&&y.blending===bo&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:Ie,alphaHash:Ce,combine:y.combine,mapUv:At&&A(y.map.channel),aoMapUv:H&&A(y.aoMap.channel),lightMapUv:Ye&&A(y.lightMap.channel),bumpMapUv:Re&&A(y.bumpMap.channel),normalMapUv:be&&A(y.normalMap.channel),displacementMapUv:we&&A(y.displacementMap.channel),emissiveMapUv:ne&&A(y.emissiveMap.channel),metalnessMapUv:re&&A(y.metalnessMap.channel),roughnessMapUv:L&&A(y.roughnessMap.channel),anisotropyMapUv:Se&&A(y.anisotropyMap.channel),clearcoatMapUv:Te&&A(y.clearcoatMap.channel),clearcoatNormalMapUv:pt&&A(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&A(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&A(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&A(y.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&A(y.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&A(y.sheenRoughnessMap.channel),specularMapUv:yt&&A(y.specularMap.channel),specularColorMapUv:lt&&A(y.specularColorMap.channel),specularIntensityMapUv:Ht&&A(y.specularIntensityMap.channel),transmissionMapUv:z&&A(y.transmissionMap.channel),thicknessMapUv:Pe&&A(y.thicknessMap.channel),alphaMapUv:he&&A(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(be||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(At||he),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:N.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ve,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:cn,decodeVideoTexture:At&&y.map.isVideoTexture===!0&&Tt.getTransfer(y.map.colorSpace)===$t,decodeVideoTextureEmissive:ne&&y.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(y.emissiveMap.colorSpace)===$t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pt,flipSided:y.side===Mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ct&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&y.extensions.multiDraw===!0||qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _n.vertexUv1s=c.has(1),_n.vertexUv2s=c.has(2),_n.vertexUv3s=c.has(3),c.clear(),_n}function p(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)v.push(E),v.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(M(v,y),b(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function M(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){let v=g[y.type],E;if(v){let B=rs[v];E=GA.clone(B.uniforms)}else E=y.uniforms;return E}function P(y,v){let E;for(let B=0,N=h.length;B<N;B++){let k=h[B];if(k.cacheKey===v){E=k,++E.usedTimes;break}}return E===void 0&&(E=new K_(i,v,y,r),h.push(E)),E}function _(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:_,releaseShaderCache:T,programs:h,dispose:C}}function j_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function eM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function em(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,A,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:A,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=A,p.group=m),e++,p}function a(u,f,d,g,A,m){let p=o(u,f,d,g,A,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,A,m){let p=o(u,f,d,g,A,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||eM),n.length>1&&n.sort(f||em),s.length>1&&s.sort(f||em)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function tM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tm,i.set(n,[o])):s>=r.length?(o=new tm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function nM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ye};break;case"SpotLight":t={position:new D,direction:new D,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function iM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var sM=0;function rM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function oM(i){let e=new nM,t=iM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new je,o=new je;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,A=0,m=0,p=0,M=0,b=0,x=0,P=0,_=0,T=0;c.sort(rM);for(let y=0,v=c.length;y<v;y++){let E=c[y],B=E.color,N=E.intensity,k=E.distance,U=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=B.r*N,u+=B.g*N,f+=B.b*N;else if(E.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(E.sh.coefficients[F],N);T++}else if(E.isDirectionalLight){let F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,O=t.get(E);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=E.shadow.matrix,M++}n.directional[d]=F,d++}else if(E.isSpotLight){let F=e.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(B).multiplyScalar(N),F.distance=k,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,n.spot[A]=F;let V=E.shadow;if(E.map&&(n.spotLightMap[P]=E.map,P++,V.updateMatrices(E),E.castShadow&&_++),n.spotLightMatrix[A]=V.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.spotShadow[A]=O,n.spotShadowMap[A]=U,x++}A++}else if(E.isRectAreaLight){let F=e.get(E);F.color.copy(B).multiplyScalar(N),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=F,m++}else if(E.isPointLight){let F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){let V=E.shadow,O=t.get(E);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=E.shadow.matrix,b++}n.point[g]=F,g++}else if(E.isHemisphereLight){let F=e.get(E);F.skyColor.copy(E.color).multiplyScalar(N),F.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==A||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=A,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+P-_,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=T,C.directionalLength=d,C.pointLength=g,C.spotLength=A,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=T,n.version=sM++)}function l(c,h){let u=0,f=0,d=0,g=0,A=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(b.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let x=n.hemi[A];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),A++}}}return{setup:a,setupView:l,state:n}}function nm(i){let e=new oM(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function aM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nm(i),e.set(s,[a])):r>=o.length?(a=new nm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ou=class extends li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=j0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hu=class extends li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},lM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cM=`uniform sampler2D shadow_pass;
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
}`;function hM(i,e,t){let n=new ka,s=new tt,r=new tt,o=new Ct,a=new Ou({depthPacking:eA}),l=new Hu,c={},h=t.maxTextureSize,u={[os]:Mn,[Mn]:os,[Pt]:Pt},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:lM,fragmentShader:cM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wm;let p=this.type;this.render=function(_,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),B=i.state;B.setBlending(er),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=p!==bs&&this.type===bs,k=p===bs&&this.type!==bs;for(let U=0,F=_.length;U<F;U++){let V=_[U],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Q=O.getFrameExtents();if(s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||N===!0||k===!0){let ce=this.type!==bs?{minFilter:$n,magFilter:$n}:{};O.map!==null&&O.map.dispose(),O.map=new Rs(s.x,s.y,ce),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let X=O.getViewportCount();for(let ce=0;ce<X;ce++){let ve=O.getViewport(ce);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),B.viewport(o),O.updateMatrices(V,ce),n=O.getFrustum(),x(T,C,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===bs&&M(O,C),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,E)};function M(_,T){let C=e.update(A);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Rs(s.x,s.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(T,null,C,f,A,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(T,null,C,d,A,null)}function b(_,T,C,y){let v=null,E=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)v=E;else if(v=C.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let B=v.uuid,N=T.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let U=k[N];U===void 0&&(U=v.clone(),k[N]=U,T.addEventListener("dispose",P)),v=U}if(v.visible=T.visible,v.wireframe=T.wireframe,y===bs?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=i.properties.get(v);B.light=C}return v}function x(_,T,C,y,v){if(_.visible===!1)return;if(_.layers.test(T.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&v===bs)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let N=e.update(_),k=_.material;if(Array.isArray(k)){let U=N.groups;for(let F=0,V=U.length;F<V;F++){let O=U[F],Q=k[O.materialIndex];if(Q&&Q.visible){let X=b(_,Q,y,v);_.onBeforeShadow(i,_,T,C,N,X,O),i.renderBufferDirect(C,null,N,X,_,O),_.onAfterShadow(i,_,T,C,N,X,O)}}}else if(k.visible){let U=b(_,k,y,v);_.onBeforeShadow(i,_,T,C,N,U,null),i.renderBufferDirect(C,null,N,U,_,null),_.onAfterShadow(i,_,T,C,N,U,null)}}let B=_.children;for(let N=0,k=B.length;N<k;N++)x(B[N],T,C,y,v)}function P(_){_.target.removeEventListener("dispose",P);for(let C in c){let y=c[C],v=_.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var uM={[qh]:Yh,[$h]:Jh,[Kh]:jh,[To]:Zh,[Yh]:qh,[Jh]:$h,[jh]:Kh,[Zh]:To};function fM(i,e){function t(){let z=!1,Pe=new Ct,se=null,he=new Ct(0,0,0,0);return{setMask:function(Ie){se!==Ie&&!z&&(i.colorMask(Ie,Ie,Ie,Ie),se=Ie)},setLocked:function(Ie){z=Ie},setClear:function(Ie,Ce,ct,cn,_n){_n===!0&&(Ie*=cn,Ce*=cn,ct*=cn),Pe.set(Ie,Ce,ct,cn),he.equals(Pe)===!1&&(i.clearColor(Ie,Ce,ct,cn),he.copy(Pe))},reset:function(){z=!1,se=null,he.set(-1,0,0,0)}}}function n(){let z=!1,Pe=!1,se=null,he=null,Ie=null;return{setReversed:function(Ce){if(Pe!==Ce){let ct=e.get("EXT_clip_control");Pe?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);let cn=Ie;Ie=null,this.setClear(cn)}Pe=Ce},getReversed:function(){return Pe},setTest:function(Ce){Ce?oe(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Ce){se!==Ce&&!z&&(i.depthMask(Ce),se=Ce)},setFunc:function(Ce){if(Pe&&(Ce=uM[Ce]),he!==Ce){switch(Ce){case qh:i.depthFunc(i.NEVER);break;case Yh:i.depthFunc(i.ALWAYS);break;case $h:i.depthFunc(i.LESS);break;case To:i.depthFunc(i.LEQUAL);break;case Kh:i.depthFunc(i.EQUAL);break;case Zh:i.depthFunc(i.GEQUAL);break;case Jh:i.depthFunc(i.GREATER);break;case jh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Ce}},setLocked:function(Ce){z=Ce},setClear:function(Ce){Ie!==Ce&&(Pe&&(Ce=1-Ce),i.clearDepth(Ce),Ie=Ce)},reset:function(){z=!1,se=null,he=null,Ie=null,Pe=!1}}}function s(){let z=!1,Pe=null,se=null,he=null,Ie=null,Ce=null,ct=null,cn=null,_n=null;return{setTest:function(Dt){z||(Dt?oe(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(Dt){Pe!==Dt&&!z&&(i.stencilMask(Dt),Pe=Dt)},setFunc:function(Dt,mi,Ci){(se!==Dt||he!==mi||Ie!==Ci)&&(i.stencilFunc(Dt,mi,Ci),se=Dt,he=mi,Ie=Ci)},setOp:function(Dt,mi,Ci){(Ce!==Dt||ct!==mi||cn!==Ci)&&(i.stencilOp(Dt,mi,Ci),Ce=Dt,ct=mi,cn=Ci)},setLocked:function(Dt){z=Dt},setClear:function(Dt){_n!==Dt&&(i.clearStencil(Dt),_n=Dt)},reset:function(){z=!1,Pe=null,se=null,he=null,Ie=null,Ce=null,ct=null,cn=null,_n=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,A=!1,m=null,p=null,M=null,b=null,x=null,P=null,_=null,T=new ye(0,0,0),C=0,y=!1,v=null,E=null,B=null,N=null,k=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=V>=2);let Q=null,X={},ce=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Be=new Ct().fromArray(ce),J=new Ct().fromArray(ve);function Z(z,Pe,se,he){let Ie=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(z,Ce),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<se;ct++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(Pe+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Ce}let me={};me[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(To),Re(!1),be(rp),oe(i.CULL_FACE),H(er);function oe(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ge(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ee(z,Pe){return u[z]!==Pe?(i.bindFramebuffer(z,Pe),u[z]=Pe,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Pe),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function qe(z,Pe){let se=d,he=!1;if(z){se=f.get(Pe),se===void 0&&(se=[],f.set(Pe,se));let Ie=z.textures;if(se.length!==Ie.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,ct=Ie.length;Ce<ct;Ce++)se[Ce]=i.COLOR_ATTACHMENT0+Ce;se.length=Ie.length,he=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,he=!0);he&&i.drawBuffers(se)}function At(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let rt={[Hr]:i.FUNC_ADD,[S0]:i.FUNC_SUBTRACT,[T0]:i.FUNC_REVERSE_SUBTRACT};rt[C0]=i.MIN,rt[R0]=i.MAX;let qt={[P0]:i.ZERO,[I0]:i.ONE,[L0]:i.SRC_COLOR,[Qh]:i.SRC_ALPHA,[U0]:i.SRC_ALPHA_SATURATE,[k0]:i.DST_COLOR,[B0]:i.DST_ALPHA,[D0]:i.ONE_MINUS_SRC_COLOR,[Xh]:i.ONE_MINUS_SRC_ALPHA,[F0]:i.ONE_MINUS_DST_COLOR,[N0]:i.ONE_MINUS_DST_ALPHA,[O0]:i.CONSTANT_COLOR,[H0]:i.ONE_MINUS_CONSTANT_COLOR,[z0]:i.CONSTANT_ALPHA,[G0]:i.ONE_MINUS_CONSTANT_ALPHA};function H(z,Pe,se,he,Ie,Ce,ct,cn,_n,Dt){if(z===er){A===!0&&(ge(i.BLEND),A=!1);return}if(A===!1&&(oe(i.BLEND),A=!0),z!==E0){if(z!==m||Dt!==y){if((p!==Hr||x!==Hr)&&(i.blendEquation(i.FUNC_ADD),p=Hr,x=Hr),Dt)switch(z){case bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case op:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case op:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,b=null,P=null,_=null,T.set(0,0,0),C=0,m=z,y=Dt}return}Ie=Ie||Pe,Ce=Ce||se,ct=ct||he,(Pe!==p||Ie!==x)&&(i.blendEquationSeparate(rt[Pe],rt[Ie]),p=Pe,x=Ie),(se!==M||he!==b||Ce!==P||ct!==_)&&(i.blendFuncSeparate(qt[se],qt[he],qt[Ce],qt[ct]),M=se,b=he,P=Ce,_=ct),(cn.equals(T)===!1||_n!==C)&&(i.blendColor(cn.r,cn.g,cn.b,_n),T.copy(cn),C=_n),m=z,y=!1}function Ye(z,Pe){z.side===Pt?ge(i.CULL_FACE):oe(i.CULL_FACE);let se=z.side===Mn;Pe&&(se=!se),Re(se),z.blending===bo&&z.transparent===!1?H(er):H(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let he=z.stencilWrite;a.setTest(he),he&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ne(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function be(z){z!==b0?(oe(i.CULL_FACE),z!==E&&(z===rp?i.cullFace(i.BACK):z===w0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),E=z}function we(z){z!==B&&(F&&i.lineWidth(z),B=z)}function ne(z,Pe,se){z?(oe(i.POLYGON_OFFSET_FILL),(N!==Pe||k!==se)&&(i.polygonOffset(Pe,se),N=Pe,k=se)):ge(i.POLYGON_OFFSET_FILL)}function re(z){z?oe(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function L(z){z===void 0&&(z=i.TEXTURE0+U-1),Q!==z&&(i.activeTexture(z),Q=z)}function w(z,Pe,se){se===void 0&&(Q===null?se=i.TEXTURE0+U-1:se=Q);let he=X[se];he===void 0&&(he={type:void 0,texture:void 0},X[se]=he),(he.type!==z||he.texture!==Pe)&&(Q!==se&&(i.activeTexture(se),Q=se),i.bindTexture(z,Pe||me[z]),he.type=z,he.texture=Pe)}function $(){let z=X[Q];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(z){Be.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Be.copy(z))}function Oe(z){J.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function yt(z,Pe){let se=c.get(Pe);se===void 0&&(se=new WeakMap,c.set(Pe,se));let he=se.get(z);he===void 0&&(he=i.getUniformBlockIndex(Pe,z.name),se.set(z,he))}function lt(z,Pe){let he=c.get(Pe).get(z);l.get(Pe)!==he&&(i.uniformBlockBinding(Pe,he,z.__bindingPointIndex),l.set(Pe,he))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,X={},u={},f=new WeakMap,d=[],g=null,A=!1,m=null,p=null,M=null,b=null,x=null,P=null,_=null,T=new ye(0,0,0),C=0,y=!1,v=null,E=null,B=null,N=null,k=null,Be.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:ge,bindFramebuffer:Ee,drawBuffers:qe,useProgram:At,setBlending:H,setMaterial:Ye,setFlipSided:Re,setCullFace:be,setLineWidth:we,setPolygonOffset:ne,setScissorTest:re,activeTexture:L,bindTexture:w,unbindTexture:$,compressedTexImage2D:ae,compressedTexImage3D:le,texImage2D:Ue,texImage3D:it,updateUBOMapping:yt,uniformBlockBinding:lt,texStorage2D:pt,texStorage3D:Ae,texSubImage2D:ie,texSubImage3D:Fe,compressedTexSubImage2D:Se,compressedTexSubImage3D:Te,scissor:ot,viewport:Oe,reset:Ht}}function im(i,e,t,n){let s=dM(n);switch(t){case Pm:return i*e;case Lm:return i*e;case Dm:return i*e*2;case cf:return i*e/s.components*s.byteLength;case hf:return i*e/s.components*s.byteLength;case Bm:return i*e*2/s.components*s.byteLength;case uf:return i*e*2/s.components*s.byteLength;case Im:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case ff:return i*e*4/s.components*s.byteLength;case Kl:case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jl:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nu:case su:return Math.max(i,16)*Math.max(e,8)/4;case tu:case iu:return Math.max(i,8)*Math.max(e,8)/2;case ru:case ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case au:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Au:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ec:case Mu:case bu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nm:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eu:case Su:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dM(i){switch(i){case Cs:case Tm:return{byteLength:1,components:1};case Ba:case Cm:case za:return{byteLength:2,components:1};case af:case lf:return{byteLength:2,components:4};case Gr:case of:case xi:return{byteLength:4,components:1};case Rm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function pM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return d?new OffscreenCanvas(L,w):Na("canvas")}function A(L,w,$){let ae=1,le=re(L);if((le.width>$||le.height>$)&&(ae=$/Math.max(le.width,le.height)),ae<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ie=Math.floor(ae*le.width),Fe=Math.floor(ae*le.height);u===void 0&&(u=g(ie,Fe));let Se=w?g(ie,Fe):u;return Se.width=ie,Se.height=Fe,Se.getContext("2d").drawImage(L,0,0,ie,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ie+"x"+Fe+")."),Se}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,w,$,ae,le=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie=w;if(w===i.RED&&($===i.FLOAT&&(ie=i.R32F),$===i.HALF_FLOAT&&(ie=i.R16F),$===i.UNSIGNED_BYTE&&(ie=i.R8)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.R8UI),$===i.UNSIGNED_SHORT&&(ie=i.R16UI),$===i.UNSIGNED_INT&&(ie=i.R32UI),$===i.BYTE&&(ie=i.R8I),$===i.SHORT&&(ie=i.R16I),$===i.INT&&(ie=i.R32I)),w===i.RG&&($===i.FLOAT&&(ie=i.RG32F),$===i.HALF_FLOAT&&(ie=i.RG16F),$===i.UNSIGNED_BYTE&&(ie=i.RG8)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RG8UI),$===i.UNSIGNED_SHORT&&(ie=i.RG16UI),$===i.UNSIGNED_INT&&(ie=i.RG32UI),$===i.BYTE&&(ie=i.RG8I),$===i.SHORT&&(ie=i.RG16I),$===i.INT&&(ie=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),$===i.UNSIGNED_INT&&(ie=i.RGB32UI),$===i.BYTE&&(ie=i.RGB8I),$===i.SHORT&&(ie=i.RGB16I),$===i.INT&&(ie=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),$===i.UNSIGNED_INT&&(ie=i.RGBA32UI),$===i.BYTE&&(ie=i.RGBA8I),$===i.SHORT&&(ie=i.RGBA16I),$===i.INT&&(ie=i.RGBA32I)),w===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),w===i.RGBA){let Fe=le?Pc:Tt.getTransfer(ae);$===i.FLOAT&&(ie=i.RGBA32F),$===i.HALF_FLOAT&&(ie=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ie=Fe===$t?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(L,w){let $;return L?w===null||w===Gr||w===Po?$=i.DEPTH24_STENCIL8:w===xi?$=i.DEPTH32F_STENCIL8:w===Ba&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gr||w===Po?$=i.DEPTH_COMPONENT24:w===xi?$=i.DEPTH_COMPONENT32F:w===Ba&&($=i.DEPTH_COMPONENT16),$}function P(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==$n&&L.minFilter!==zn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function _(L){let w=L.target;w.removeEventListener("dispose",_),C(w),w.isVideoTexture&&h.delete(w)}function T(L){let w=L.target;w.removeEventListener("dispose",T),v(w)}function C(L){let w=n.get(L);if(w.__webglInit===void 0)return;let $=L.source,ae=f.get($);if(ae){let le=ae[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&y(L),Object.keys(ae).length===0&&f.delete($)}n.remove(L)}function y(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let $=L.source,ae=f.get($);delete ae[w.__cacheKey],o.memory.textures--}function v(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let le=0;le<w.__webglFramebuffer[ae].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[ae][le]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let $=L.textures;for(let ae=0,le=$.length;ae<le;ae++){let ie=n.get($[ae]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove($[ae])}n.remove(L)}let E=0;function B(){E=0}function N(){let L=E;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),E+=1,L}function k(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function U(L,w){let $=n.get(L);if(L.isVideoTexture&&we(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let ae=L.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J($,L,w);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function F(L,w){let $=n.get(L);if(L.version>0&&$.__version!==L.version){J($,L,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function V(L,w){let $=n.get(L);if(L.version>0&&$.__version!==L.version){J($,L,w);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function O(L,w){let $=n.get(L);if(L.version>0&&$.__version!==L.version){Z($,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}let Q={[Kn]:i.REPEAT,[Es]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},X={[$n]:i.NEAREST,[rf]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},ce={[nA]:i.NEVER,[lA]:i.ALWAYS,[iA]:i.LESS,[Um]:i.LEQUAL,[sA]:i.EQUAL,[aA]:i.GEQUAL,[rA]:i.GREATER,[oA]:i.NOTEQUAL};function ve(L,w){if(w.type===xi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===zn||w.magFilter===Ca||w.magFilter===_o||w.magFilter===Bi||w.minFilter===zn||w.minFilter===Ca||w.minFilter===_o||w.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Q[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Q[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Q[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,X[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,X[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$n||w.minFilter!==_o&&w.minFilter!==Bi||w.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Be(L,w){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",_));let ae=w.source,le=f.get(ae);le===void 0&&(le={},f.set(ae,le));let ie=k(w);if(ie!==L.__cacheKey){le[ie]===void 0&&(le[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),le[ie].usedTimes++;let Fe=le[L.__cacheKey];Fe!==void 0&&(le[L.__cacheKey].usedTimes--,Fe.usedTimes===0&&y(w)),L.__cacheKey=ie,L.__webglTexture=le[ie].texture}return $}function J(L,w,$){let ae=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=i.TEXTURE_3D);let le=Be(L,w),ie=w.source;t.bindTexture(ae,L.__webglTexture,i.TEXTURE0+$);let Fe=n.get(ie);if(ie.version!==Fe.__version||le===!0){t.activeTexture(i.TEXTURE0+$);let Se=Tt.getPrimaries(Tt.workingColorSpace),Te=w.colorSpace===Cn?null:Tt.getPrimaries(w.colorSpace),pt=w.colorSpace===Cn||Se===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Ae=A(w.image,!1,s.maxTextureSize);Ae=ne(w,Ae);let Ue=r.convert(w.format,w.colorSpace),it=r.convert(w.type),ot=b(w.internalFormat,Ue,it,w.colorSpace,w.isVideoTexture);ve(ae,w);let Oe,yt=w.mipmaps,lt=w.isVideoTexture!==!0,Ht=Fe.__version===void 0||le===!0,z=ie.dataReady,Pe=P(w,Ae);if(w.isDepthTexture)ot=x(w.format===Io,w.type),Ht&&(lt?t.texStorage2D(i.TEXTURE_2D,1,ot,Ae.width,Ae.height):t.texImage2D(i.TEXTURE_2D,0,ot,Ae.width,Ae.height,0,Ue,it,null));else if(w.isDataTexture)if(yt.length>0){lt&&Ht&&t.texStorage2D(i.TEXTURE_2D,Pe,ot,yt[0].width,yt[0].height);for(let se=0,he=yt.length;se<he;se++)Oe=yt[se],lt?z&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,Ue,it,Oe.data):t.texImage2D(i.TEXTURE_2D,se,ot,Oe.width,Oe.height,0,Ue,it,Oe.data);w.generateMipmaps=!1}else lt?(Ht&&t.texStorage2D(i.TEXTURE_2D,Pe,ot,Ae.width,Ae.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Ue,it,Ae.data)):t.texImage2D(i.TEXTURE_2D,0,ot,Ae.width,Ae.height,0,Ue,it,Ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){lt&&Ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ot,yt[0].width,yt[0].height,Ae.depth);for(let se=0,he=yt.length;se<he;se++)if(Oe=yt[se],w.format!==Gn)if(Ue!==null)if(lt){if(z)if(w.layerUpdates.size>0){let Ie=im(Oe.width,Oe.height,w.format,w.type);for(let Ce of w.layerUpdates){let ct=Oe.data.subarray(Ce*Ie/Oe.data.BYTES_PER_ELEMENT,(Ce+1)*Ie/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ce,Oe.width,Oe.height,1,Ue,ct)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Oe.width,Oe.height,Ae.depth,Ue,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,ot,Oe.width,Oe.height,Ae.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Oe.width,Oe.height,Ae.depth,Ue,it,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,ot,Oe.width,Oe.height,Ae.depth,0,Ue,it,Oe.data)}else{lt&&Ht&&t.texStorage2D(i.TEXTURE_2D,Pe,ot,yt[0].width,yt[0].height);for(let se=0,he=yt.length;se<he;se++)Oe=yt[se],w.format!==Gn?Ue!==null?lt?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,Ue,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,ot,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?z&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,Ue,it,Oe.data):t.texImage2D(i.TEXTURE_2D,se,ot,Oe.width,Oe.height,0,Ue,it,Oe.data)}else if(w.isDataArrayTexture)if(lt){if(Ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ot,Ae.width,Ae.height,Ae.depth),z)if(w.layerUpdates.size>0){let se=im(Ae.width,Ae.height,w.format,w.type);for(let he of w.layerUpdates){let Ie=Ae.data.subarray(he*se/Ae.data.BYTES_PER_ELEMENT,(he+1)*se/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,Ae.width,Ae.height,1,Ue,it,Ie)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ue,it,Ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,Ae.width,Ae.height,Ae.depth,0,Ue,it,Ae.data);else if(w.isData3DTexture)lt?(Ht&&t.texStorage3D(i.TEXTURE_3D,Pe,ot,Ae.width,Ae.height,Ae.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Ue,it,Ae.data)):t.texImage3D(i.TEXTURE_3D,0,ot,Ae.width,Ae.height,Ae.depth,0,Ue,it,Ae.data);else if(w.isFramebufferTexture){if(Ht)if(lt)t.texStorage2D(i.TEXTURE_2D,Pe,ot,Ae.width,Ae.height);else{let se=Ae.width,he=Ae.height;for(let Ie=0;Ie<Pe;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,ot,se,he,0,Ue,it,null),se>>=1,he>>=1}}else if(yt.length>0){if(lt&&Ht){let se=re(yt[0]);t.texStorage2D(i.TEXTURE_2D,Pe,ot,se.width,se.height)}for(let se=0,he=yt.length;se<he;se++)Oe=yt[se],lt?z&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Ue,it,Oe):t.texImage2D(i.TEXTURE_2D,se,ot,Ue,it,Oe);w.generateMipmaps=!1}else if(lt){if(Ht){let se=re(Ae);t.texStorage2D(i.TEXTURE_2D,Pe,ot,se.width,se.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,it,Ae)}else t.texImage2D(i.TEXTURE_2D,0,ot,Ue,it,Ae);m(w)&&p(ae),Fe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Z(L,w,$){if(w.image.length!==6)return;let ae=Be(L,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);let ie=n.get(le);if(le.version!==ie.__version||ae===!0){t.activeTexture(i.TEXTURE0+$);let Fe=Tt.getPrimaries(Tt.workingColorSpace),Se=w.colorSpace===Cn?null:Tt.getPrimaries(w.colorSpace),Te=w.colorSpace===Cn||Fe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let pt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ae=w.image[0]&&w.image[0].isDataTexture,Ue=[];for(let he=0;he<6;he++)!pt&&!Ae?Ue[he]=A(w.image[he],!0,s.maxCubemapSize):Ue[he]=Ae?w.image[he].image:w.image[he],Ue[he]=ne(w,Ue[he]);let it=Ue[0],ot=r.convert(w.format,w.colorSpace),Oe=r.convert(w.type),yt=b(w.internalFormat,ot,Oe,w.colorSpace),lt=w.isVideoTexture!==!0,Ht=ie.__version===void 0||ae===!0,z=le.dataReady,Pe=P(w,it);ve(i.TEXTURE_CUBE_MAP,w);let se;if(pt){lt&&Ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,yt,it.width,it.height);for(let he=0;he<6;he++){se=Ue[he].mipmaps;for(let Ie=0;Ie<se.length;Ie++){let Ce=se[Ie];w.format!==Gn?ot!==null?lt?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie,0,0,Ce.width,Ce.height,ot,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie,yt,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie,0,0,Ce.width,Ce.height,ot,Oe,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie,yt,Ce.width,Ce.height,0,ot,Oe,Ce.data)}}}else{if(se=w.mipmaps,lt&&Ht){se.length>0&&Pe++;let he=re(Ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,yt,he.width,he.height)}for(let he=0;he<6;he++)if(Ae){lt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ue[he].width,Ue[he].height,ot,Oe,Ue[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,yt,Ue[he].width,Ue[he].height,0,ot,Oe,Ue[he].data);for(let Ie=0;Ie<se.length;Ie++){let ct=se[Ie].image[he].image;lt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie+1,0,0,ct.width,ct.height,ot,Oe,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie+1,yt,ct.width,ct.height,0,ot,Oe,ct.data)}}else{lt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ot,Oe,Ue[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,yt,ot,Oe,Ue[he]);for(let Ie=0;Ie<se.length;Ie++){let Ce=se[Ie];lt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie+1,0,0,ot,Oe,Ce.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ie+1,yt,ot,Oe,Ce.image[he])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),ie.__version=le.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function me(L,w,$,ae,le,ie){let Fe=r.convert($.format,$.colorSpace),Se=r.convert($.type),Te=b($.internalFormat,Fe,Se,$.colorSpace),pt=n.get(w),Ae=n.get($);if(Ae.__renderTarget=w,!pt.__hasExternalTextures){let Ue=Math.max(1,w.width>>ie),it=Math.max(1,w.height>>ie);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ie,Te,Ue,it,w.depth,0,Fe,Se,null):t.texImage2D(le,ie,Te,Ue,it,0,Fe,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),be(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,le,Ae.__webglTexture,0,Re(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,le,Ae.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(L,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let ae=w.depthTexture,le=ae&&ae.isDepthTexture?ae.type:null,ie=x(w.stencilBuffer,le),Fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=Re(w);be(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ie,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,L)}else{let ae=w.textures;for(let le=0;le<ae.length;le++){let ie=ae[le],Fe=r.convert(ie.format,ie.colorSpace),Se=r.convert(ie.type),Te=b(ie.internalFormat,Fe,Se,ie.colorSpace),pt=Re(w);$&&be(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Te,w.width,w.height):be(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(w.depthTexture);ae.__renderTarget=w,(!ae.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);let le=ae.__webglTexture,ie=Re(w);if(w.depthTexture.format===wo)be(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(w.depthTexture.format===Io)be(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ee(L){let w=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let ae=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){let le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",le)};ae.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=ae}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ge(w.__webglFramebuffer,L)}else if($){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=i.createRenderbuffer(),oe(w.__webglDepthbuffer[ae],L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),oe(w.__webglDepthbuffer,L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(L,w,$){let ae=n.get(L);w!==void 0&&me(ae.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Ee(L)}function At(L){let w=L.texture,$=n.get(L),ae=n.get(w);L.addEventListener("dispose",T);let le=L.textures,ie=L.isWebGLCubeRenderTarget===!0,Fe=le.length>1;if(Fe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=w.version,o.memory.textures++),ie){$.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[Se]=[];for(let Te=0;Te<w.mipmaps.length;Te++)$.__webglFramebuffer[Se][Te]=i.createFramebuffer()}else $.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let Se=0;Se<w.mipmaps.length;Se++)$.__webglFramebuffer[Se]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let Se=0,Te=le.length;Se<Te;Se++){let pt=n.get(le[Se]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&be(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Se=0;Se<le.length;Se++){let Te=le[Se];$.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Se]);let pt=r.convert(Te.format,Te.colorSpace),Ae=r.convert(Te.type),Ue=b(Te.internalFormat,pt,Ae,Te.colorSpace,L.isXRRenderTarget===!0),it=Re(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,Ue,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,$.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),oe($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ve(i.TEXTURE_CUBE_MAP,w);for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)me($.__webglFramebuffer[Se][Te],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Te);else me($.__webglFramebuffer[Se],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let Se=0,Te=le.length;Se<Te;Se++){let pt=le[Se],Ae=n.get(pt);t.bindTexture(i.TEXTURE_2D,Ae.__webglTexture),ve(i.TEXTURE_2D,pt),me($.__webglFramebuffer,L,pt,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),m(pt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Se=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ae.__webglTexture),ve(Se,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)me($.__webglFramebuffer[Te],L,w,i.COLOR_ATTACHMENT0,Se,Te);else me($.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,Se,0);m(w)&&p(Se),t.unbindTexture()}L.depthBuffer&&Ee(L)}function rt(L){let w=L.textures;for(let $=0,ae=w.length;$<ae;$++){let le=w[$];if(m(le)){let ie=M(L),Fe=n.get(le).__webglTexture;t.bindTexture(ie,Fe),p(ie),t.unbindTexture()}}}let qt=[],H=[];function Ye(L){if(L.samples>0){if(be(L)===!1){let w=L.textures,$=L.width,ae=L.height,le=i.COLOR_BUFFER_BIT,ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(L),Se=w.length>1;if(Se)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Te]);let pt=n.get(w[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,$,ae,0,0,$,ae,le,i.NEAREST),l===!0&&(qt.length=0,H.length=0,qt.push(i.COLOR_ATTACHMENT0+Te),L.depthBuffer&&L.resolveDepthBuffer===!1&&(qt.push(ie),H.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Te]);let pt=n.get(w[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,pt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Re(L){return Math.min(s.maxSamples,L.samples)}function be(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function we(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function ne(L,w){let $=L.colorSpace,ae=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==In&&$!==Cn&&(Tt.getTransfer($)===$t?(ae!==Gn||le!==Cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function re(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=B,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=qe,this.setupRenderTarget=At,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be}function mM(i,e){function t(n,s=Cn){let r,o=Tt.getTransfer(s);if(n===Cs)return i.UNSIGNED_BYTE;if(n===af)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tm)return i.BYTE;if(n===Cm)return i.SHORT;if(n===Ba)return i.UNSIGNED_SHORT;if(n===of)return i.INT;if(n===Gr)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===za)return i.HALF_FLOAT;if(n===Pm)return i.ALPHA;if(n===Im)return i.RGB;if(n===Gn)return i.RGBA;if(n===Lm)return i.LUMINANCE;if(n===Dm)return i.LUMINANCE_ALPHA;if(n===wo)return i.DEPTH_COMPONENT;if(n===Io)return i.DEPTH_STENCIL;if(n===cf)return i.RED;if(n===hf)return i.RED_INTEGER;if(n===Bm)return i.RG;if(n===uf)return i.RG_INTEGER;if(n===ff)return i.RGBA_INTEGER;if(n===Kl||n===Zl||n===Jl||n===jl)if(o===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tu||n===nu||n===iu||n===su)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===iu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ru||n===ou||n===au)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ru||n===ou)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===au)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lu||n===cu||n===hu||n===uu||n===fu||n===du||n===pu||n===mu||n===gu||n===Au||n===vu||n===xu||n===yu||n===_u)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===du)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Au)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yu)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_u)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===Mu||n===bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nm||n===wu||n===Eu||n===Su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Po?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zu=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},jt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gM={type:"move"},Ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,n),p=this._getHandJoint(c,A);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},AM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vM=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ci({vertexShader:AM,fragmentShader:vM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends nr{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,A=new Gu,m=t.getContextAttributes(),p=null,M=null,b=[],x=[],P=new tt,_=null,T=new xn;T.viewport=new Ct;let C=new xn;C.viewport=new Ct;let y=[T,C],v=new zu,E=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Z=b[J];return Z===void 0&&(Z=new Ia,b[J]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(J){let Z=b[J];return Z===void 0&&(Z=new Ia,b[J]=Z),Z.getGripSpace()},this.getHand=function(J){let Z=b[J];return Z===void 0&&(Z=new Ia,b[J]=Z),Z.getHandSpace()};function N(J){let Z=x.indexOf(J.inputSource);if(Z===-1)return;let me=b[Z];me!==void 0&&(me.update(J.inputSource,J.frame,c||o),me.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",U);for(let J=0;J<b.length;J++){let Z=x[J];Z!==null&&(x[J]=null,b[J].disconnect(Z))}E=null,B=null,A.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Rs(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:Cs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,me=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?Io:wo,me=m.stencil?Po:Gr);let ge={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Rs(f.textureWidth,f.textureHeight,{format:Gn,type:Cs,depthTexture:new uc(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function U(J){for(let Z=0;Z<J.removed.length;Z++){let me=J.removed[Z],oe=x.indexOf(me);oe>=0&&(x[oe]=null,b[oe].disconnect(me))}for(let Z=0;Z<J.added.length;Z++){let me=J.added[Z],oe=x.indexOf(me);if(oe===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=x.length){x.push(me),oe=Ee;break}else if(x[Ee]===null){x[Ee]=me,oe=Ee;break}if(oe===-1)break}let ge=b[oe];ge&&ge.connect(me)}}let F=new D,V=new D;function O(J,Z,me){F.setFromMatrixPosition(Z.matrixWorld),V.setFromMatrixPosition(me.matrixWorld);let oe=F.distanceTo(V),ge=Z.projectionMatrix.elements,Ee=me.projectionMatrix.elements,qe=ge[14]/(ge[10]-1),At=ge[14]/(ge[10]+1),rt=(ge[9]+1)/ge[5],qt=(ge[9]-1)/ge[5],H=(ge[8]-1)/ge[0],Ye=(Ee[8]+1)/Ee[0],Re=qe*H,be=qe*Ye,we=oe/(-H+Ye),ne=we*-H;if(Z.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ne),J.translateZ(we),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ge[10]===-1)J.projectionMatrix.copy(Z.projectionMatrix),J.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let re=qe+we,L=At+we,w=Re-ne,$=be+(oe-ne),ae=rt*At/L*re,le=qt*At/L*re;J.projectionMatrix.makePerspective(w,$,ae,le,re,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Q(J,Z){Z===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Z.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Z=J.near,me=J.far;A.texture!==null&&(A.depthNear>0&&(Z=A.depthNear),A.depthFar>0&&(me=A.depthFar)),v.near=C.near=T.near=Z,v.far=C.far=T.far=me,(E!==v.near||B!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,B=v.far),T.layers.mask=J.layers.mask|2,C.layers.mask=J.layers.mask|4,v.layers.mask=T.layers.mask|C.layers.mask;let oe=J.parent,ge=v.cameras;Q(v,oe);for(let Ee=0;Ee<ge.length;Ee++)Q(ge[Ee],oe);ge.length===2?O(v,T,C):v.projectionMatrix.copy(T.projectionMatrix),X(J,v,oe)};function X(J,Z,me){me===null?J.matrix.copy(Z.matrixWorld):(J.matrix.copy(me.matrixWorld),J.matrix.invert(),J.matrix.multiply(Z.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Z.projectionMatrix),J.projectionMatrixInverse.copy(Z.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Bo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(v)};let ce=null;function ve(J,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let oe=!1;me.length!==v.cameras.length&&(v.cameras.length=0,oe=!0);for(let Ee=0;Ee<me.length;Ee++){let qe=me[Ee],At=null;if(d!==null)At=d.getViewport(qe);else{let qt=u.getViewSubImage(f,qe);At=qt.viewport,Ee===0&&(e.setRenderTargetTextures(M,qt.colorTexture,f.ignoreDepthValues?void 0:qt.depthStencilTexture),e.setRenderTarget(M))}let rt=y[Ee];rt===void 0&&(rt=new xn,rt.layers.enable(Ee),rt.viewport=new Ct,y[Ee]=rt),rt.matrix.fromArray(qe.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(qe.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(At.x,At.y,At.width,At.height),Ee===0&&(v.matrix.copy(rt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),oe===!0&&v.cameras.push(rt)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")){let Ee=u.getDepthInformation(me[0]);Ee&&Ee.isValid&&Ee.texture&&A.init(e,Ee,s.renderState)}}for(let me=0;me<b.length;me++){let oe=x[me],ge=b[me];oe!==null&&ge!==void 0&&ge.update(oe,Z,c||o)}ce&&ce(J,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Be=new Vm;Be.setAnimationLoop(ve),this.setAnimationLoop=function(J){ce=J},this.dispose=function(){}}},Ur=new Fi,xM=new je;function yM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),A(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,x=M.envMapRotation;b&&(m.envMap.value=b,Ur.copy(x),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),m.envMapRotation.value.setFromMatrix4(xM.makeRotationFromEuler(Ur)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function A(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _M(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let x=b.program;n.uniformBlockBinding(M,x)}function c(M,b){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let P=b.program;n.updateUBOMapping(M,P);let _=e.render.frame;r[M.id]!==_&&(f(M),r[M.id]=_)}function h(M){let b=u();M.__bindingPointIndex=b;let x=i.createBuffer(),P=M.__size,_=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let b=s[M.id],x=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let _=0,T=x.length;_<T;_++){let C=Array.isArray(x[_])?x[_]:[x[_]];for(let y=0,v=C.length;y<v;y++){let E=C[y];if(d(E,_,y,P)===!0){let B=E.__offset,N=Array.isArray(E.value)?E.value:[E.value],k=0;for(let U=0;U<N.length;U++){let F=N[U],V=A(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,B+k,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,k),k+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,b,x,P){let _=M.value,T=b+"_"+x;if(P[T]===void 0)return typeof _=="number"||typeof _=="boolean"?P[T]=_:P[T]=_.clone(),!0;{let C=P[T];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return P[T]=_,!0}else if(C.equals(_)===!1)return C.copy(_),!0}return!1}function g(M){let b=M.uniforms,x=0,P=16;for(let T=0,C=b.length;T<C;T++){let y=Array.isArray(b[T])?b[T]:[b[T]];for(let v=0,E=y.length;v<E;v++){let B=y[v],N=Array.isArray(B.value)?B.value:[B.value];for(let k=0,U=N.length;k<U;k++){let F=N[k],V=A(F),O=x%P,Q=O%V.boundary,X=O+Q;x+=Q,X!==0&&P-X<V.storage&&(x+=P-X),B.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=V.storage}}}let _=x%P;return _>0&&(x+=P-_),M.__size=x,M.__cache={},this}function A(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var fc=class{constructor(e={}){let{canvas:t=EA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),A=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=tr,this.toneMappingExposure=1;let x=this,P=!1,_=0,T=0,C=null,y=-1,v=null,E=new Ct,B=new Ct,N=null,k=new ye(0),U=0,F=t.width,V=t.height,O=1,Q=null,X=null,ce=new Ct(0,0,F,V),ve=new Ct(0,0,F,V),Be=!1,J=new ka,Z=!1,me=!1,oe=new je,ge=new je,Ee=new D,qe=new Ct,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function qt(){return C===null?O:1}let H=n;function Ye(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),H===null){let G="webgl2";if(H=Ye(G,R),H===null)throw Ye(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Re,be,we,ne,re,L,w,$,ae,le,ie,Fe,Se,Te,pt,Ae,Ue,it,ot,Oe,yt,lt,Ht,z;function Pe(){Re=new Fy(H),Re.init(),lt=new mM(H,Re),be=new Iy(H,Re,e,lt),we=new fM(H,Re),be.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),ne=new Hy(H),re=new j_,L=new pM(H,Re,we,re,be,lt,ne),w=new Dy(x),$=new ky(x),ae=new qA(H),Ht=new Ry(H,ae),le=new Uy(H,ae,ne,Ht),ie=new Gy(H,le,ae,ne),ot=new zy(H,be,L),Ae=new Ly(re),Fe=new J_(x,w,$,Re,be,Ht,Ae),Se=new yM(x,re),Te=new tM,pt=new aM(Re),it=new Cy(x,w,$,we,ie,d,l),Ue=new hM(x,ie,be),z=new _M(H,ne,be,we),Oe=new Py(H,Re,ne),yt=new Oy(H,Re,ne),ne.programs=Fe.programs,x.capabilities=be,x.extensions=Re,x.properties=re,x.renderLists=Te,x.shadowMap=Ue,x.state=we,x.info=ne}Pe();let se=new Vu(x,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(F,V,!1))},this.getSize=function(R){return R.set(F,V)},this.setSize=function(R,G,j=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,V=G,t.width=Math.floor(R*O),t.height=Math.floor(G*O),j===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(F*O,V*O).floor()},this.setDrawingBufferSize=function(R,G,j){F=R,V=G,O=j,t.width=Math.floor(R*j),t.height=Math.floor(G*j),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(ce)},this.setViewport=function(R,G,j,ee){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,G,j,ee),we.viewport(E.copy(ce).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,G,j,ee){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,G,j,ee),we.scissor(B.copy(ve).multiplyScalar(O).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(R){we.setScissorTest(Be=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){X=R},this.getClearColor=function(R){return R.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(R=!0,G=!0,j=!0){let ee=0;if(R){let q=!1;if(C!==null){let de=C.texture.format;q=de===ff||de===uf||de===hf}if(q){let de=C.texture.type,Ne=de===Cs||de===Gr||de===Ba||de===Po||de===af||de===lf,Qe=it.getClearColor(),Le=it.getClearAlpha(),Je=Qe.r,et=Qe.g,He=Qe.b;Ne?(g[0]=Je,g[1]=et,g[2]=He,g[3]=Le,H.clearBufferuiv(H.COLOR,0,g)):(A[0]=Je,A[1]=et,A[2]=He,A[3]=Le,H.clearBufferiv(H.COLOR,0,A))}else ee|=H.COLOR_BUFFER_BIT}G&&(ee|=H.DEPTH_BUFFER_BIT),j&&(ee|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Te.dispose(),pt.dispose(),re.dispose(),w.dispose(),$.dispose(),ie.dispose(),Ht.dispose(),z.dispose(),Fe.dispose(),se.dispose(),se.removeEventListener("sessionstart",fl),se.removeEventListener("sessionend",ri),oi.stop()};function he(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let R=ne.autoReset,G=Ue.enabled,j=Ue.autoUpdate,ee=Ue.needsUpdate,q=Ue.type;Pe(),ne.autoReset=R,Ue.enabled=G,Ue.autoUpdate=j,Ue.needsUpdate=ee,Ue.type=q}function Ce(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ct(R){let G=R.target;G.removeEventListener("dispose",ct),cn(G)}function cn(R){_n(R),re.remove(R)}function _n(R){let G=re.get(R).programs;G!==void 0&&(G.forEach(function(j){Fe.releaseProgram(j)}),R.isShaderMaterial&&Fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,j,ee,q,de){G===null&&(G=At);let Ne=q.isMesh&&q.matrixWorld.determinant()<0,Qe=ca(R,G,j,ee,q);we.setMaterial(ee,Ne);let Le=j.index,Je=1;if(ee.wireframe===!0){if(Le=le.getWireframeAttribute(j),Le===void 0)return;Je=2}let et=j.drawRange,He=j.attributes.position,Lt=et.start*Je,Yt=(et.start+et.count)*Je;de!==null&&(Lt=Math.max(Lt,de.start*Je),Yt=Math.min(Yt,(de.start+de.count)*Je)),Le!==null?(Lt=Math.max(Lt,0),Yt=Math.min(Yt,Le.count)):He!=null&&(Lt=Math.max(Lt,0),Yt=Math.min(Yt,He.count));let zt=Yt-Lt;if(zt<0||zt===1/0)return;Ht.setup(q,ee,Qe,j,Le);let fn,Bt=Oe;if(Le!==null&&(fn=ae.get(Le),Bt=yt,Bt.setIndex(fn)),q.isMesh)ee.wireframe===!0?(we.setLineWidth(ee.wireframeLinewidth*qt()),Bt.setMode(H.LINES)):Bt.setMode(H.TRIANGLES);else if(q.isLine){let Xe=ee.linewidth;Xe===void 0&&(Xe=1),we.setLineWidth(Xe*qt()),q.isLineSegments?Bt.setMode(H.LINES):q.isLineLoop?Bt.setMode(H.LINE_LOOP):Bt.setMode(H.LINE_STRIP)}else q.isPoints?Bt.setMode(H.POINTS):q.isSprite&&Bt.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Bt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))Bt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Xe=q._multiDrawStarts,Ri=q._multiDrawCounts,bt=q._multiDrawCount,Qn=Le?ae.get(Le).bytesPerElement:1,Vs=re.get(ee).currentProgram.getUniforms();for(let Zn=0;Zn<bt;Zn++)Vs.setValue(H,"_gl_DrawID",Zn),Bt.render(Xe[Zn]/Qn,Ri[Zn])}else if(q.isInstancedMesh)Bt.renderInstances(Lt,zt,q.count);else if(j.isInstancedBufferGeometry){let Xe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ri=Math.min(j.instanceCount,Xe);Bt.renderInstances(Lt,zt,Ri)}else Bt.render(Lt,zt)};function Dt(R,G,j){R.transparent===!0&&R.side===Pt&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Sr(R,G,j),R.side=os,R.needsUpdate=!0,Sr(R,G,j),R.side=Pt):Sr(R,G,j)}this.compile=function(R,G,j=null){j===null&&(j=R),p=pt.get(j),p.init(G),b.push(p),j.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==j&&R.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let ee=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let de=q.material;if(de)if(Array.isArray(de))for(let Ne=0;Ne<de.length;Ne++){let Qe=de[Ne];Dt(Qe,j,q),ee.add(Qe)}else Dt(de,j,q),ee.add(de)}),b.pop(),p=null,ee},this.compileAsync=function(R,G,j=null){let ee=this.compile(R,G,j);return new Promise(q=>{function de(){if(ee.forEach(function(Ne){re.get(Ne).currentProgram.isReady()&&ee.delete(Ne)}),ee.size===0){q(R);return}setTimeout(de,10)}Re.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let mi=null;function Ci(R){mi&&mi(R)}function fl(){oi.stop()}function ri(){oi.start()}let oi=new Vm;oi.setAnimationLoop(Ci),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(R){mi=R,se.setAnimationLoop(R),R===null?oi.stop():oi.start()},se.addEventListener("sessionstart",fl),se.addEventListener("sessionend",ri),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(G),G=se.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,G,C),p=pt.get(R,b.length),p.init(G),b.push(p),ge.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),J.setFromProjectionMatrix(ge),me=this.localClippingEnabled,Z=Ae.init(this.clippingPlanes,me),m=Te.get(R,M.length),m.init(),M.push(m),se.enabled===!0&&se.isPresenting===!0){let de=x.xr.getDepthSensingMesh();de!==null&&Er(de,G,-1/0,x.sortObjects)}Er(R,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,X),rt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,rt&&it.addToRenderList(m,R),this.info.render.frame++,Z===!0&&Ae.beginShadows();let j=p.state.shadowsArray;Ue.render(j,R,G),Z===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,q=m.transmissive;if(p.setupLights(),G.isArrayCamera){let de=G.cameras;if(q.length>0)for(let Ne=0,Qe=de.length;Ne<Qe;Ne++){let Le=de[Ne];pl(ee,q,R,Le)}rt&&it.render(R);for(let Ne=0,Qe=de.length;Ne<Qe;Ne++){let Le=de[Ne];dl(m,R,Le,Le.viewport)}}else q.length>0&&pl(ee,q,R,G),rt&&it.render(R),dl(m,R,G);C!==null&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,G),Ht.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],Z===!0&&Ae.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Er(R,G,j,ee){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||J.intersectsSprite(R)){ee&&qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ge);let Ne=ie.update(R),Qe=R.material;Qe.visible&&m.push(R,Ne,Qe,j,qe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||J.intersectsObject(R))){let Ne=ie.update(R),Qe=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qe.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),qe.copy(Ne.boundingSphere.center)),qe.applyMatrix4(R.matrixWorld).applyMatrix4(ge)),Array.isArray(Qe)){let Le=Ne.groups;for(let Je=0,et=Le.length;Je<et;Je++){let He=Le[Je],Lt=Qe[He.materialIndex];Lt&&Lt.visible&&m.push(R,Ne,Lt,j,qe.z,He)}}else Qe.visible&&m.push(R,Ne,Qe,j,qe.z,null)}}let de=R.children;for(let Ne=0,Qe=de.length;Ne<Qe;Ne++)Er(de[Ne],G,j,ee)}function dl(R,G,j,ee){let q=R.opaque,de=R.transmissive,Ne=R.transparent;p.setupLightsView(j),Z===!0&&Ae.setGlobalState(x.clippingPlanes,j),ee&&we.viewport(E.copy(ee)),q.length>0&&jr(q,G,j),de.length>0&&jr(de,G,j),Ne.length>0&&jr(Ne,G,j),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function pl(R,G,j,ee){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Rs(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?za:Cs,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));let de=p.state.transmissionRenderTarget[ee.id],Ne=ee.viewport||E;de.setSize(Ne.z,Ne.w);let Qe=x.getRenderTarget();x.setRenderTarget(de),x.getClearColor(k),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),rt&&it.render(j);let Le=x.toneMapping;x.toneMapping=tr;let Je=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),Z===!0&&Ae.setGlobalState(x.clippingPlanes,ee),jr(R,j,ee),L.updateMultisampleRenderTarget(de),L.updateRenderTargetMipmap(de),Re.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let He=0,Lt=G.length;He<Lt;He++){let Yt=G[He],zt=Yt.object,fn=Yt.geometry,Bt=Yt.material,Xe=Yt.group;if(Bt.side===Pt&&zt.layers.test(ee.layers)){let Ri=Bt.side;Bt.side=Mn,Bt.needsUpdate=!0,eo(zt,j,ee,fn,Bt,Xe),Bt.side=Ri,Bt.needsUpdate=!0,et=!0}}et===!0&&(L.updateMultisampleRenderTarget(de),L.updateRenderTargetMipmap(de))}x.setRenderTarget(Qe),x.setClearColor(k,U),Je!==void 0&&(ee.viewport=Je),x.toneMapping=Le}function jr(R,G,j){let ee=G.isScene===!0?G.overrideMaterial:null;for(let q=0,de=R.length;q<de;q++){let Ne=R[q],Qe=Ne.object,Le=Ne.geometry,Je=ee===null?Ne.material:ee,et=Ne.group;Qe.layers.test(j.layers)&&eo(Qe,G,j,Le,Je,et)}}function eo(R,G,j,ee,q,de){R.onBeforeRender(x,G,j,ee,q,de),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(x,G,j,ee,R,de),q.transparent===!0&&q.side===Pt&&q.forceSinglePass===!1?(q.side=Mn,q.needsUpdate=!0,x.renderBufferDirect(j,G,ee,q,R,de),q.side=os,q.needsUpdate=!0,x.renderBufferDirect(j,G,ee,q,R,de),q.side=Pt):x.renderBufferDirect(j,G,ee,q,R,de),R.onAfterRender(x,G,j,ee,q,de)}function Sr(R,G,j){G.isScene!==!0&&(G=At);let ee=re.get(R),q=p.state.lights,de=p.state.shadowsArray,Ne=q.state.version,Qe=Fe.getParameters(R,q.state,de,G,j),Le=Fe.getProgramCacheKey(Qe),Je=ee.programs;ee.environment=R.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(R.isMeshStandardMaterial?$:w).get(R.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",ct),Je=new Map,ee.programs=Je);let et=Je.get(Le);if(et!==void 0){if(ee.currentProgram===et&&ee.lightsStateVersion===Ne)return Cr(R,Qe),et}else Qe.uniforms=Fe.getUniforms(R),R.onBeforeCompile(Qe,x),et=Fe.acquireProgram(Qe,Le),Je.set(Le,et),ee.uniforms=Qe.uniforms;let He=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=Ae.uniform),Cr(R,Qe),ee.needsLights=rh(R),ee.lightsStateVersion=Ne,ee.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.lightProbe.value=q.state.probe,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.directionalShadowMap.value=q.state.directionalShadowMap,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotShadowMap.value=q.state.spotShadowMap,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMap.value=q.state.pointShadowMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=et,ee.uniformsList=null,et}function Tr(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=So.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Cr(R,G){let j=re.get(R);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function ca(R,G,j,ee,q){G.isScene!==!0&&(G=At),L.resetTextureUnits();let de=G.fog,Ne=ee.isMeshStandardMaterial?G.environment:null,Qe=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:In,Le=(ee.isMeshStandardMaterial?$:w).get(ee.envMap||Ne),Je=ee.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,et=!!j.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),He=!!j.morphAttributes.position,Lt=!!j.morphAttributes.normal,Yt=!!j.morphAttributes.color,zt=tr;ee.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(zt=x.toneMapping);let fn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Bt=fn!==void 0?fn.length:0,Xe=re.get(ee),Ri=p.state.lights;if(Z===!0&&(me===!0||R!==v)){let gi=R===v&&ee.id===y;Ae.setState(ee,R,gi)}let bt=!1;ee.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Ri.state.version||Xe.outputColorSpace!==Qe||q.isBatchedMesh&&Xe.batching===!1||!q.isBatchedMesh&&Xe.batching===!0||q.isBatchedMesh&&Xe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Xe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Xe.instancing===!1||!q.isInstancedMesh&&Xe.instancing===!0||q.isSkinnedMesh&&Xe.skinning===!1||!q.isSkinnedMesh&&Xe.skinning===!0||q.isInstancedMesh&&Xe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xe.instancingMorph===!1&&q.morphTexture!==null||Xe.envMap!==Le||ee.fog===!0&&Xe.fog!==de||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Ae.numPlanes||Xe.numIntersection!==Ae.numIntersection)||Xe.vertexAlphas!==Je||Xe.vertexTangents!==et||Xe.morphTargets!==He||Xe.morphNormals!==Lt||Xe.morphColors!==Yt||Xe.toneMapping!==zt||Xe.morphTargetsCount!==Bt)&&(bt=!0):(bt=!0,Xe.__version=ee.version);let Qn=Xe.currentProgram;bt===!0&&(Qn=Sr(ee,G,q));let Vs=!1,Zn=!1,Ws=!1,_t=Qn.getUniforms(),Pi=Xe.uniforms;if(we.useProgram(Qn.program)&&(Vs=!0,Zn=!0,Ws=!0),ee.id!==y&&(y=ee.id,Zn=!0),Vs||v!==R){we.buffers.depth.getReversed()?(oe.copy(R.projectionMatrix),TA(oe),CA(oe),_t.setValue(H,"projectionMatrix",oe)):_t.setValue(H,"projectionMatrix",R.projectionMatrix),_t.setValue(H,"viewMatrix",R.matrixWorldInverse);let I=_t.map.cameraPosition;I!==void 0&&I.setValue(H,Ee.setFromMatrixPosition(R.matrixWorld)),be.logarithmicDepthBuffer&&_t.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&_t.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Zn=!0,Ws=!0)}if(q.isSkinnedMesh){_t.setOptional(H,q,"bindMatrix"),_t.setOptional(H,q,"bindMatrixInverse");let gi=q.skeleton;gi&&(gi.boneTexture===null&&gi.computeBoneTexture(),_t.setValue(H,"boneTexture",gi.boneTexture,L))}q.isBatchedMesh&&(_t.setOptional(H,q,"batchingTexture"),_t.setValue(H,"batchingTexture",q._matricesTexture,L),_t.setOptional(H,q,"batchingIdTexture"),_t.setValue(H,"batchingIdTexture",q._indirectTexture,L),_t.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&_t.setValue(H,"batchingColorTexture",q._colorsTexture,L));let Rr=j.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0)&&ot.update(q,j,Qn),(Zn||Xe.receiveShadow!==q.receiveShadow)&&(Xe.receiveShadow=q.receiveShadow,_t.setValue(H,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Pi.envMap.value=Le,Pi.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(Pi.envMapIntensity.value=G.environmentIntensity),Zn&&(_t.setValue(H,"toneMappingExposure",x.toneMappingExposure),Xe.needsLights&&ml(Pi,Ws),de&&ee.fog===!0&&Se.refreshFogUniforms(Pi,de),Se.refreshMaterialUniforms(Pi,ee,O,V,p.state.transmissionRenderTarget[R.id]),So.upload(H,Tr(Xe),Pi,L)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(So.upload(H,Tr(Xe),Pi,L),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&_t.setValue(H,"center",q.center),_t.setValue(H,"modelViewMatrix",q.modelViewMatrix),_t.setValue(H,"normalMatrix",q.normalMatrix),_t.setValue(H,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let gi=ee.uniformsGroups;for(let I=0,Y=gi.length;I<Y;I++){let te=gi[I];z.update(te,Qn),z.bind(te,Qn)}}return Qn}function ml(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function rh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,G,j){re.get(R.texture).__webglTexture=G,re.get(R.depthTexture).__webglTexture=j;let ee=re.get(R);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=j===void 0,ee.__autoAllocateDepthBuffer||Re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){let j=re.get(R);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,j=0){C=R,_=G,T=j;let ee=!0,q=null,de=!1,Ne=!1;if(R){let Le=re.get(R);if(Le.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(H.FRAMEBUFFER,null),ee=!1;else if(Le.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Le.__hasExternalTextures)L.rebindTextures(R,re.get(R.texture).__webglTexture,re.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let He=R.depthTexture;if(Le.__boundDepthTexture!==He){if(He!==null&&re.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}let Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ne=!0);let et=re.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[G])?q=et[G][j]:q=et[G],de=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?q=re.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?q=et[j]:q=et,E.copy(R.viewport),B.copy(R.scissor),N=R.scissorTest}else E.copy(ce).multiplyScalar(O).floor(),B.copy(ve).multiplyScalar(O).floor(),N=Be;if(we.bindFramebuffer(H.FRAMEBUFFER,q)&&ee&&we.drawBuffers(R,q),we.viewport(E),we.scissor(B),we.setScissorTest(N),de){let Le=re.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,j)}else if(Ne){let Le=re.get(R.texture),Je=G||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.__webglTexture,j||0,Je)}y=-1},this.readRenderTargetPixels=function(R,G,j,ee,q,de,Ne){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=re.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(Qe=Qe[Ne]),Qe){we.bindFramebuffer(H.FRAMEBUFFER,Qe);try{let Le=R.texture,Je=Le.format,et=Le.type;if(!be.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-ee&&j>=0&&j<=R.height-q&&H.readPixels(G,j,ee,q,lt.convert(Je),lt.convert(et),de)}finally{let Le=C!==null?re.get(C).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(R,G,j,ee,q,de,Ne){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=re.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(Qe=Qe[Ne]),Qe){let Le=R.texture,Je=Le.format,et=Le.type;if(!be.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-ee&&j>=0&&j<=R.height-q){we.bindFramebuffer(H.FRAMEBUFFER,Qe);let He=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,He),H.bufferData(H.PIXEL_PACK_BUFFER,de.byteLength,H.STREAM_READ),H.readPixels(G,j,ee,q,lt.convert(Je),lt.convert(et),0);let Lt=C!==null?re.get(C).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,Lt);let Yt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await SA(H,Yt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,He),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,de),H.deleteBuffer(He),H.deleteSync(Yt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,j=0){R.isTexture!==!0&&(Sa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);let ee=Math.pow(2,-j),q=Math.floor(R.image.width*ee),de=Math.floor(R.image.height*ee),Ne=G!==null?G.x:0,Qe=G!==null?G.y:0;L.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Ne,Qe,q,de),we.unbindTexture()},this.copyTextureToTexture=function(R,G,j=null,ee=null,q=0){R.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,R=arguments[1],G=arguments[2],q=arguments[3]||0,j=null);let de,Ne,Qe,Le,Je,et,He,Lt,Yt,zt=R.isCompressedTexture?R.mipmaps[q]:R.image;j!==null?(de=j.max.x-j.min.x,Ne=j.max.y-j.min.y,Qe=j.isBox3?j.max.z-j.min.z:1,Le=j.min.x,Je=j.min.y,et=j.isBox3?j.min.z:0):(de=zt.width,Ne=zt.height,Qe=zt.depth||1,Le=0,Je=0,et=0),ee!==null?(He=ee.x,Lt=ee.y,Yt=ee.z):(He=0,Lt=0,Yt=0);let fn=lt.convert(G.format),Bt=lt.convert(G.type),Xe;G.isData3DTexture?(L.setTexture3D(G,0),Xe=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),Xe=H.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),Xe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let Ri=H.getParameter(H.UNPACK_ROW_LENGTH),bt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Qn=H.getParameter(H.UNPACK_SKIP_PIXELS),Vs=H.getParameter(H.UNPACK_SKIP_ROWS),Zn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,zt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,zt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Le),H.pixelStorei(H.UNPACK_SKIP_ROWS,Je),H.pixelStorei(H.UNPACK_SKIP_IMAGES,et);let Ws=R.isDataArrayTexture||R.isData3DTexture,_t=G.isDataArrayTexture||G.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Pi=re.get(R),Rr=re.get(G),gi=re.get(Pi.__renderTarget),I=re.get(Rr.__renderTarget);we.bindFramebuffer(H.READ_FRAMEBUFFER,gi.__webglFramebuffer),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,I.__webglFramebuffer);for(let Y=0;Y<Qe;Y++)Ws&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,re.get(R).__webglTexture,q,et+Y),R.isDepthTexture?(_t&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,re.get(G).__webglTexture,q,Yt+Y),H.blitFramebuffer(Le,Je,de,Ne,He,Lt,de,Ne,H.DEPTH_BUFFER_BIT,H.NEAREST)):_t?H.copyTexSubImage3D(Xe,q,He,Lt,Yt+Y,Le,Je,de,Ne):H.copyTexSubImage2D(Xe,q,He,Lt,Yt+Y,Le,Je,de,Ne);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else _t?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Xe,q,He,Lt,Yt,de,Ne,Qe,fn,Bt,zt.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Xe,q,He,Lt,Yt,de,Ne,Qe,fn,zt.data):H.texSubImage3D(Xe,q,He,Lt,Yt,de,Ne,Qe,fn,Bt,zt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,q,He,Lt,de,Ne,fn,Bt,zt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,q,He,Lt,zt.width,zt.height,fn,zt.data):H.texSubImage2D(H.TEXTURE_2D,q,He,Lt,de,Ne,fn,Bt,zt);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ri),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,bt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Qn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Vs),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Zn),q===0&&G.generateMipmaps&&H.generateMipmap(Xe),we.unbindTexture()},this.copyTextureToTexture3D=function(R,G,j=null,ee=null,q=0){return R.isTexture!==!0&&(Sa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,ee=arguments[1]||null,R=arguments[2],G=arguments[3],q=arguments[4]||0),Sa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,j,ee,q)},this.initRenderTarget=function(R){re.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),we.unbindTexture()},this.resetState=function(){_=0,T=0,C=null,we.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var dc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pc=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jn=new D,Vr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},hi=class extends li{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},go,xa=new D,Ao=new D,vo=new D,xo=new tt,ya=new tt,Ym=new je,Hl=new D,_a=new D,zl=new D,sm=new tt,Oh=new tt,rm=new tt,Mi=class extends tn{constructor(e=new hi){if(super(),this.isSprite=!0,this.type="Sprite",go===void 0){go=new Kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oo(t,5);go.setIndex([0,1,2,0,2,3]),go.setAttribute("position",new Vr(n,3,0,!1)),go.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=go,this.material=e,this.center=new tt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ao.setFromMatrixScale(this.matrixWorld),Ym.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ao.multiplyScalar(-vo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Gl(Hl.set(-.5,-.5,0),vo,o,Ao,s,r),Gl(_a.set(.5,-.5,0),vo,o,Ao,s,r),Gl(zl.set(.5,.5,0),vo,o,Ao,s,r),sm.set(0,0),Oh.set(1,0),rm.set(1,1);let a=e.ray.intersectTriangle(Hl,_a,zl,!1,xa);if(a===null&&(Gl(_a.set(-.5,.5,0),vo,o,Ao,s,r),Oh.set(0,1),a=e.ray.intersectTriangle(Hl,zl,_a,!1,xa),a===null))return;let l=e.ray.origin.distanceTo(xa);l<e.near||l>e.far||t.push({distance:l,point:xa.clone(),uv:Js.getInterpolation(xa,Hl,_a,zl,sm,Oh,rm,new tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Gl(i,e,t,n,s,r){xo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ya.x=r*xo.x-s*xo.y,ya.y=s*xo.x+r*xo.y):ya.copy(xo),i.copy(e),i.x+=ya.x,i.y+=ya.y,i.applyMatrix4(Ym)}var om=new D,am=new Ct,lm=new Ct,MM=new D,cm=new je,Vl=new D,Hh=new yi,hm=new je,zh=new No,Ho=class extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ap,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ki),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vl),this.boundingBox.expandByPoint(Vl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vl),this.boundingSphere.expandByPoint(Vl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hh.copy(this.boundingSphere),Hh.applyMatrix4(s),e.ray.intersectsSphere(Hh)!==!1&&(hm.copy(s).invert(),zh.copy(e.ray).applyMatrix4(hm),!(this.boundingBox!==null&&zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ap?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Z0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;am.fromBufferAttribute(s.attributes.skinIndex,e),lm.fromBufferAttribute(s.attributes.skinWeight,e),om.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=lm.getComponent(r);if(o!==0){let a=am.getComponent(r);cm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(MM.copy(om).applyMatrix4(cm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Fa=class extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},as=class extends Rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=$n,h=$n,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},um=new je,bM=new je,mc=class i{constructor(e=[],t=[]){this.uuid=Ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:bM;um.multiplyMatrices(a,t[r]),um.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new as(t,e,e,Gn,xi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Fa),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},bi=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yo=new je,fm=new je,Wl=[],dm=new ki,wM=new je,Ma=new ke,ba=new yi,ji=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yo),dm.copy(e.boundingBox).applyMatrix4(yo),this.boundingBox.union(dm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yo),ba.copy(e.boundingSphere).applyMatrix4(yo),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yo),fm.multiplyMatrices(n,yo),Ma.matrixWorld=fm,Ma.raycast(e,Wl);for(let o=0,a=Wl.length;o<a;o++){let l=Wl[o];l.instanceId=r,l.object=this,t.push(l)}Wl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(s*this.count),s,this.count,cf,xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ir=class extends li{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gc=new D,Ac=new D,pm=new je,wa=new No,Ql=new yi,Gh=new D,mm=new D,sr=class extends tn{constructor(e=new Kt,t=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gc.fromBufferAttribute(t,s-1),Ac.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gc.distanceTo(Ac);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,e.ray.intersectsSphere(Ql)===!1)return;pm.copy(s).invert(),wa.copy(e.ray).applyMatrix4(pm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let A=d,m=g-1;A<m;A+=c){let p=h.getX(A),M=h.getX(A+1),b=Xl(this,e,wa,l,p,M);b&&t.push(b)}if(this.isLineLoop){let A=h.getX(g-1),m=h.getX(d),p=Xl(this,e,wa,l,A,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let A=d,m=g-1;A<m;A+=c){let p=Xl(this,e,wa,l,A,A+1);p&&t.push(p)}if(this.isLineLoop){let A=Xl(this,e,wa,l,g-1,d);A&&t.push(A)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xl(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(gc.fromBufferAttribute(o,s),Ac.fromBufferAttribute(o,r),t.distanceSqToSegment(gc,Ac,Gh,mm)>n)return;Gh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Gh);if(!(l<e.near||l>e.far))return{distance:l,point:mm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var gm=new D,Am=new D,Wr=class extends sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gm.fromBufferAttribute(t,s),Am.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gm.distanceTo(Am);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vc=class extends sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ua=class extends li{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vm=new je,Wu=new No,ql=new yi,Yl=new D,xc=class extends tn{constructor(e=new Kt,t=new Ua){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(s),ql.radius+=r,e.ray.intersectsSphere(ql)===!1)return;vm.copy(s).invert(),Wu.copy(e.ray).applyMatrix4(vm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,A=d;g<A;g++){let m=c.getX(g);Yl.fromBufferAttribute(u,m),xm(Yl,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,A=d;g<A;g++)Yl.fromBufferAttribute(u,g),xm(Yl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xm(i,e,t,n,s,r,o){let a=Wu.distanceSqToPoint(i);if(a<t){let l=new D;Wu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var zo=class extends Rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yc=class i extends Kt{constructor(e=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Hn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new D,f=new tt,d=new D,g=new D,A=new D,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,A.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(A.x,A.y,A.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),l.push(d.x,d.y,d.z),A.copy(g)}for(let M=0;M<=t;M++){let b=n+M*h*s,x=Math.sin(b),P=Math.cos(b);for(let _=0;_<=e.length-1;_++){u.x=e[_].x*x,u.y=e[_].y,u.z=e[_].x*P,o.push(u.x,u.y,u.z),f.x=M/t,f.y=_/(e.length-1),a.push(f.x,f.y);let T=l[3*_+0]*x,C=l[3*_+1],y=l[3*_+0]*P;c.push(T,C,y)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let x=b+M*e.length,P=x,_=x+e.length,T=x+e.length+1,C=x+1;r.push(P,_,C),r.push(T,C,_)}this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var rr=class i extends Kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pn=class i extends Kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,A=[],m=n/2,p=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function M(){let x=new D,P=new D,_=0,T=(t-e)/n;for(let C=0;C<=r;C++){let y=[],v=C/r,E=v*(t-e)+e;for(let B=0;B<=s;B++){let N=B/s,k=N*l+a,U=Math.sin(k),F=Math.cos(k);P.x=E*U,P.y=-v*n+m,P.z=E*F,u.push(P.x,P.y,P.z),x.set(U,T,F).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-v),y.push(g++)}A.push(y)}for(let C=0;C<s;C++)for(let y=0;y<r;y++){let v=A[y][C],E=A[y+1][C],B=A[y+1][C+1],N=A[y][C+1];(e>0||y!==0)&&(h.push(v,E,N),_+=3),(t>0||y!==r-1)&&(h.push(E,B,N),_+=3)}c.addGroup(p,_,0),p+=_}function b(x){let P=g,_=new tt,T=new D,C=0,y=x===!0?e:t,v=x===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let E=g;for(let B=0;B<=s;B++){let k=B/s*l+a,U=Math.cos(k),F=Math.sin(k);T.x=y*F,T.y=m*v,T.z=y*U,u.push(T.x,T.y,T.z),f.push(0,v,0),_.x=U*.5+.5,_.y=F*.5*v+.5,d.push(_.x,_.y),g++}for(let B=0;B<s;B++){let N=P+B,k=E+B;x===!0?h.push(k,k+1,N):h.push(k+1,k,N),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qr=class i extends Pn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var es=class i extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],A=[],m=[];for(let p=0;p<=n;p++){let M=[],b=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){let _=P/t;u.x=-e*Math.cos(s+_*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+_*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),A.push(f.x,f.y,f.z),m.push(_+x,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let b=h[p][M+1],x=h[p][M],P=h[p+1][M],_=h[p+1][M+1];(p!==0||o>0)&&d.push(b,x,_),(p!==n-1||l<Math.PI)&&d.push(x,P,_)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(A,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _c=class i extends Kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let A=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(A),u.y=(e+t*Math.cos(m))*Math.sin(A),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(A),h.y=e*Math.sin(A),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let A=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(A,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ze=class extends li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fm,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ti=class extends Ze{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Hn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function $l(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function EM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function SM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ym(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function $m(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var or=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qu=class extends or{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lp,endingEnd:lp}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cp:r=e,a=2*t-n;break;case hp:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cp:o=e,l=2*n-t;break;case hp:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),A=g*g,m=A*g,p=-f*m+2*f*A-f*g,M=(1+f)*m+(-1.5-2*f)*A+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*A+.5*g,x=d*m-d*A;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+M*o[c+P]+b*o[l+P]+x*o[u+P];return r}},Xu=class extends or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},qu=class extends or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ui=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$l(t,this.TimeBufferType),this.values=$l(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$l(e.times,Array),values:$l(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lo:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case fh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&EM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let A=t[u+g];if(A!==t[f+g]||A!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Do;var ar=class extends Ui{constructor(e,t,n){super(e,t,n)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Lo;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Ui{};Mc.prototype.ValueTypeName="color";var Ps=class extends Ui{};Ps.prototype.ValueTypeName="number";var Yu=class extends or{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)$e.slerpFlat(r,0,o,c-a,o,c,l);return r}},Is=class extends Ui{InterpolantFactoryMethodLinear(e){return new Yu(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Ui{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Lo;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Ui{};Ls.prototype.ValueTypeName="vector";var bc=class{constructor(e="",t=-1,n=[],s=J0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ji(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(CM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Ui.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=SM(l);l=ym(l,1,h),c=ym(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ps(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,A){if(d.length!==0){let m=[],p=[];$m(d,m,p,g),m.length!==0&&A.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let A=0;A<f[g].morphTargets.length;A++)d[f[g].morphTargets[A]]=-1;for(let A in d){let m=[],p=[];for(let M=0;M!==f[g].morphTargets.length;++M){let b=f[g];m.push(b.time),p.push(b.morphTarget===A?1:0)}s.push(new Ps(".morphTargetInfluence["+A+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ls,d+".position",f,"pos",s),n(Is,d+".quaternion",f,"rot",s),n(Ls,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function TM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ps;case"vector":case"vector2":case"vector3":case"vector4":return Ls;case"color":return Mc;case"quaternion":return Is;case"bool":case"boolean":return ar;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function CM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=TM(i.type);if(i.times===void 0){let t=[],n=[];$m(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var js={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$u=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},RM=new $u,Ds=class{constructor(e){this.manager=e!==void 0?e:RM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms={},Ku=class extends Error{constructor(e,t){super(e),this.response=t}},Oa=class extends Ds{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=js.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ms[e]!==void 0){Ms[e].push({onLoad:t,onProgress:n,onError:s});return}Ms[e]=[],Ms[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ms[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,A=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:b,value:x})=>{if(b)p.close();else{A+=x.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:A,total:d});for(let _=0,T=h.length;_<T;_++){let C=h[_];C.onProgress&&C.onProgress(P)}p.enqueue(x),M()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Ku(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{js.add(e,c);let h=Ms[e];delete Ms[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ms[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ms[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Zu=class extends Ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=js.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Na("img");function l(){h(),js.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Bs=class extends Ds{constructor(e){super(e)}load(e,t,n,s){let r=new Rn,o=new Zu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Go=class extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wc=class extends Go{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vh=new je,_m=new D,Mm=new D,Ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_m.setFromMatrixPosition(e.matrixWorld),t.position.copy(_m),Mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mm),t.updateMatrixWorld(),Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ju=class extends Ha{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Bo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ec=class extends Go{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bm=new je,Ea=new D,Wh=new D,ju=class extends Ha{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new Ct(2,1,1,1),new Ct(0,1,1,1),new Ct(3,1,1,1),new Ct(1,1,1,1),new Ct(3,0,1,1),new Ct(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ea.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ea),Wh.copy(n.position),Wh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wh),n.updateMatrixWorld(),s.makeTranslation(-Ea.x,-Ea.y,-Ea.z),bm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bm)}},Sc=class extends Go{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ef=class extends Ha{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends Go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new ef}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Tc=class extends Ds{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=js.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return js.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),js.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});js.add(e,l),r.manager.itemStart(e)}};var mf="\\[\\]\\.:\\/",PM=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",IM="[^"+mf.replace("\\.","")+"]",LM=/((?:WC+[\/:])*)/.source.replace("WC",gf),DM=/(WCOD+)?/.source.replace("WCOD",IM),BM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),NM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),kM=new RegExp("^"+LM+DM+BM+NM+"$"),FM=["material","materials","bones","map"],tf=class{constructor(e,t,n){let s=n||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(PM,"")}static parseTrackName(e){let t=kM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);FM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=tf;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Ns(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Kt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Km(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let A=0;A<o[h].length;++A)d.push(o[h][A][f]);let g=Km(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Km(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new en(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let A=h.getComponent(f,g);a.setComponent(f+u,g,A)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Af(i,e){if(e===km)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ga||e===Rc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ga)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ge=(i,e,t=0)=>new D(-e,t,-i),kt=(i,e,t,n={})=>{let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new zo(s);return r.colorSpace=dn,r.anisotropy=n.aniso||4,n.repeat&&(r.wrapS=r.wrapT=Kn,r.repeat.set(n.repeat[0],n.repeat[1])),r},an=(i,e)=>i+Math.random()*(e-i);function wi(i,e,t,n,s,r=[1,1],o=null){let a=[i,e,t,n].map(h=>Ge(h[0],h[1],h[2]||0)),l=new Kt;l.setAttribute("position",new ut([a[0],a[1],a[2],a[0],a[2],a[3]].flatMap(h=>[h.x,h.y,h.z]),3));let c=o?[o[0],o[1],o[2],o[0],o[2],o[3]]:[[0,0],[r[0],0],[r[0],r[1]],[0,0],[r[0],r[1]],[0,r[1]]];return l.setAttribute("uv",new ut(c.flat(),2)),l.computeVertexNormals(),new ke(l,s)}var xf=10;function UM(){let t="#ff0000",n="#00ff00",s="#0000ff",r="#000000",o="#ffffff",a=document.createElement("canvas");a.width=64*xf,a.height=128;let l=a.getContext("2d"),c=(g,A,m,p,M)=>{l.fillStyle=M,l.beginPath(),l.ellipse(g,A,m,p,0,0,7),l.fill()},h=(g,A,m,p,M)=>{l.fillStyle=M,l.fillRect(g,A,m,p)},u=(g,A,m,p)=>{let M=32-A/2,b=32+A/2;l.fillStyle=t,l.beginPath(),l.moveTo(M,g+6),l.quadraticCurveTo(M,g,M+6,g),l.lineTo(b-6,g),l.quadraticCurveTo(b,g,b,g+6),l.lineTo(32+p/2,m),l.lineTo(32-p/2,m),l.closePath(),l.fill()},f=(g,A,m)=>{c(32,g-3,A*1.05,A*1.1,m?t:s),m&&h(32-A*1.3,g-2,A*2.6,3,t),c(32,g+1,A*.9,A*1.05,n)};for(let g=0;g<xf;g++){if(l.save(),l.translate(g*64,0),l.beginPath(),l.rect(0,0,64,128),l.clip(),g===1&&l.transform(1,0,-.1,1,7,0),g<4||g===8)h(13,76,38,14,r),h(17,88,12,40,r),h(35,88,12,40,r),h(28,26,8,6,n),u(32,42,80,34),f(17,10,g===3),g===2&&h(35,58,6,8,o),g===8&&(l.clearRect(0,70,64,58),l.fillStyle=r,l.beginPath(),l.roundRect(6,68,52,36,14),l.fill(),h(10,100,44,28,r),h(12,30,9,14,t),h(43,30,9,14,t),h(17,20,7,10,n),h(40,20,7,10,n),h(22,12,20,14,r),h(28,16,6,6,o));else{if(h(20,70,11,57,r),h(33,70,11,57,r),h(29,26,6,6,n),u(31,34,72,26),f(18,8.5,g===7),g===5){let A="#8c0000";h(25,27,14,5,A),h(25,32,5,22,A),h(34,32,5,13,A);for(let m=35;m<52;m+=6)h(25,m,5,2,o);for(let m=35;m<44;m+=6)h(34,m,5,2,o)}g===6&&(h(13,6,7,28,t),h(44,6,7,28,t),c(16.5,6,4,4.5,n),c(47.5,6,4,4.5,n)),g===9&&(h(14,40,36,10,t),h(15,42,6,7,n),h(43,42,6,7,n))}l.restore()}let d=new zo(a);return d.colorSpace=Cn,d.anisotropy=4,d}var Wa={uSunE:{value:new D(0,0,1)},uLit:{value:new D(1,0,.5)},uNear:{value:0}},Jm=`uniform vec3 uSunE, uLit; uniform float uNear;
float sRoof(vec3 p, vec3 L){ if (L.z < 0.002) return 1.0; float t = (28.4 - p.z) / L.z; if (t <= 0.0) return 0.0; vec2 q = p.xy + L.xy * t;
  float f = step(52.5, q.x) * step(-42.5, q.y) * step(q.y, 150.0);
  float xa = mix(-41.5, -74.5, uNear); f = max(f, uNear * step(q.x, -52.5) * step(-42.5, q.y) * step(q.y, 150.0));
  f = max(f, step(q.y, -20.5) * step(xa, q.x) * step(q.x, 74.5)); return max(f, step(125.5, q.y) * step(xa, q.x) * step(q.x, 74.5)); }
float standLight(vec3 p){
  float deep = max(max(clamp((p.x - 52.5) / 21.5, 0.0, 1.0) * step(39.0, p.x), uNear * clamp((-52.5 - p.x) / 21.5, 0.0, 1.0) * step(p.x, -39.0)), max(clamp((-20.5 - p.y) / 21.5, 0.0, 1.0) * step(p.y, -7.0), clamp((p.y - 125.5) / 21.5, 0.0, 1.0) * step(112.0, p.y)));
  float ao = 1.0 - 0.3 * deep, day = ao * mix(mix(uLit.z, 1.0, 1.0 - sRoof(p, uSunE)), 0.86, uLit.y);
  float fl = 4.0 - sRoof(p, normalize(vec3(66.0, -36.0, 41.0) - p)) - sRoof(p, normalize(vec3(66.0, 141.0, 41.0) - p)) - sRoof(p, normalize(vec3(-66.0, -36.0, 41.0) - p)) - sRoof(p, normalize(vec3(-66.0, 141.0, 41.0) - p));
  return mix(day, ao * (0.55 + 0.225 * min(fl, 2.0)), uLit.x); }`,Lc=i=>(i.onBeforeCompile=e=>{Object.assign(e.uniforms,Wa),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec4 swp = modelMatrix * vec4(transformed, 1.0); vSE = vec3(-swp.z, -swp.x, swp.y); }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSE;
`+Jm).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= standLight(vSE);`)},i.customProgramCacheKey=()=>"standlit1",i);function OM(i){let e=s=>new ye(s),t={uTime:{value:0},uMove:{value:1},uGoalT:{value:-1},uMissT:{value:-1},uSkinA:{value:e("#f3cdb0")},uSkinB:{value:e("#4a2c19")},uHairA:{value:e("#120c09")},uHairB:{value:e("#b38a4d")},uGrey:{value:e("#9a9a9a")},uDark:{value:e("#1a1c22")},uWhite:{value:e("#eeeeee")}},n=new Ze({map:i,roughness:1,metalness:0,alphaTest:.5,side:Pt});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,Wa),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMisc; attribute vec2 aExtra; attribute float aCheer; uniform float uTime, uMove, uGoalT, uMissT; varying vec4 vMisc; varying float vStand;
`+Jm).replace("#include <uv_vertex>",["#include <uv_vertex>","float phC = aMisc.z, gC = uGoalT < 0.0 ? 0.0 : smoothstep(phC * 0.5, phC * 0.5 + 0.3, uGoalT) * (1.0 - smoothstep(3.0 + phC * 1.5, 4.2 + phC * 1.5, uGoalT));","float mC = uMissT < 0.0 ? 0.0 : smoothstep(phC * 0.2, phC * 0.2 + 0.25, uMissT) * (1.0 - smoothstep(0.9 + phC * 0.6, 1.7 + phC * 0.6, uMissT));","float cheer = gC * aCheer, ooh = mC * aCheer, seatedC = step(aExtra.y, 0.4);","vMapUv.x = (vMapUv.x + mix(aExtra.x, 6.0, step(0.5, cheer))) / "+xf.toFixed(1)+"; vMisc = aMisc;"].join(`
`)).replace("#include <defaultnormal_vertex>","vec3 transformedNormal = normalize(vec3(0.0, 0.35, 1.0));").replace("#include <project_vertex>",["vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);","vec2 sc = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)) * mix(1.0, 1.346, cheer * seatedC); sc.y *= 1.0 + 0.1 * ooh * seatedC;","float ph = aMisc.z * 6.2832, mv = 0.2 + 0.8 * aExtra.y;","float sway = sin(uTime * (0.8 + aMisc.z * 0.7) + ph) * 0.04 * position.y * mv * uMove, bob = max(0.0, sin(uTime * 2.4 + ph * 3.0)) * 0.03 * aExtra.y * uMove + cheer * max(0.0, sin(uGoalT * 6.5 + ph)) * 0.18;","mvPosition.xy += vec2(position.x * sc.x + sway, position.y * sc.y + bob); gl_Position = projectionMatrix * mvPosition;","{ vec4 iw = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); vStand = standLight(vec3(-iw.z, -iw.x, iw.y + 0.8)); }"].join(`
`)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vMisc; varying float vStand; uniform vec3 uSkinA, uSkinB, uHairA, uHairB, uGrey, uDark, uWhite;`).replace("#include <map_fragment>",["vec4 m = texture2D(map, vMapUv); if (m.a < 0.5) discard;","vec3 skin = mix(uSkinA, uSkinB, vMisc.x * vMisc.x), hair = mix(mix(uHairA, uHairB, min(vMisc.y, 1.0)), uGrey, step(1.15, vMisc.y));","vec3 col = vColor * m.r + skin * m.g + hair * m.b + uDark * max(0.0, 1.0 - m.r - m.g - m.b); col = mix(col, uWhite, step(1.5, m.r + m.g + m.b));","diffuseColor = vec4(col * vMisc.w * vStand, 1.0);"].join(`
`)).replace("#include <color_fragment>","")},{mat:n,U:t}}function Zm(i){let s=yf(i,"#30343d",.5),r=yf(s,"#000000",.35);return kt(1024,64,(o,a,l)=>{o.fillStyle="#434955",o.fillRect(0,0,a,l),o.fillStyle="#20242b",o.fillRect(0,l-7,a,7);for(let c=0;c<32;c++){let h=c*32;if(c===15||c===16){o.fillStyle="#3a404b",o.fillRect(h,0,32,l),o.fillStyle="#5d636e",o.fillRect(h,0,32,3),o.fillStyle="#23272f",o.fillRect(h,l-7,32,3);continue}o.fillStyle=s,o.beginPath(),o.roundRect(h+3,4,26,32,5),o.fill(),o.fillStyle=r,o.fillRect(h+4,36,24,10)}},{repeat:[1,1],aniso:8})}var yf=(i,e,t)=>"#"+new ye(i).lerp(new ye(e),t).getHexString();function HM(i,e){return kt(512,96,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s);let r=t.createLinearGradient(0,0,0,s);r.addColorStop(0,"rgba(255,255,255,.22)"),r.addColorStop(.3,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,0,n,s),t.shadowColor="rgba(255,255,255,.55)",t.shadowBlur=14,t.fillStyle="rgba(255,255,255,.94)",t.font="700 58px Oswald, Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e,n/2,s/2+2),t.shadowBlur=0,t.fillStyle="rgba(0,0,0,.16)";for(let o=0;o<s;o+=3)t.fillRect(0,o,n,1)})}function zM(i){return kt(1360,2100,r=>{for(let l=0;l<105;l+=5)r.fillStyle=Math.floor(l/5)%2===0?i?"#3c9a49":"#3a9646":i?"#2f7f3b":"#2f823c",r.fillRect(0,2100-(l+5)*20,1360,101);for(let l=0;l<10;l++)l%2&&(r.fillStyle="rgba(255,255,255,.03)",r.fillRect(l*6.8*20,0,136,2100));for(let l=0;l<2600;l++){r.fillStyle=`rgba(${Math.random()<.5?"255,255,230":"0,20,0"},${an(.02,.06)})`;let c=an(.6,2.4)*20;r.beginPath(),r.ellipse(an(0,1360),an(0,2100),c,c*an(.5,1),0,0,7),r.fill()}for(let[l,c,h]of[[680,2040,140],[680,60,140],[680,1050,80]]){let u=r.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,"rgba(150,130,70,.42)"),u.addColorStop(1,"rgba(150,130,70,0)"),r.fillStyle=u,r.fillRect(l-h,c-h,2*h,2*h)}for(let l=0;l<70;l++){r.fillStyle=`rgba(120,95,50,${an(.06,.16)})`;let c=an(.25,.9)*20;r.beginPath(),r.ellipse(an(0,1360),an(0,2100),c,c*an(.5,1),an(0,3),0,7),r.fill()}let o=r.getImageData(0,0,1360,2100),a=o.data;for(let l=0;l<a.length;l+=4){let c=(Math.random()-.5)*20;a[l]+=c,a[l+1]+=c,a[l+2]+=c*.6}r.putImageData(o,0,0)},{aniso:16})}function GM(){return kt(68,105,(i,e,t)=>{for(let n=0;n<105;n+=5)i.fillStyle=Math.floor(n/5)%2===0?"#a8a8a8":"#d8d8d8",i.fillRect(0,t-(n+5),e,6)},{aniso:1})}function VM(){let i=kt(256,256,(e,t,n)=>{e.fillStyle="#808080",e.fillRect(0,0,t,n);for(let s=0;s<9e3;s++)e.fillStyle=`rgba(${Math.random()<.5?255:0},${Math.random()<.5?255:0},${Math.random()<.5?255:0},${an(.25,.6)})`,e.fillRect(an(0,t),an(0,n),1,an(1,4))},{repeat:[136,210],aniso:4});return i.colorSpace=Cn,i}function WM(){let e=new Uint8Array(262144),t=(c,h)=>{let u=new Float32Array(65536);for(let[f,d]of c){let g=new Float32Array(f*f).map(()=>Math.random());for(let A=0;A<256;A++)for(let m=0;m<256;m++){let p=m*f/256,M=A*f/256,b=Math.floor(p),x=Math.floor(M),P=p-b,_=M-x,T=P*P*(3-2*P),C=_*_*(3-2*_),y=g[x*f+b],v=g[x*f+(b+1)%f],E=g[(x+1)%f*f+b],B=g[(x+1)%f*f+(b+1)%f],N=(y+(v-y)*T)*(1-C)+(E+(B-E)*T)*C;h&&(N=1-Math.abs(2*N-1)),u[A*256+m]+=N*d}}return u},n=c=>{let h=Array.from(c.keys()).sort((f,d)=>c[f]-c[d]),u=new Float32Array(c.length);return h.forEach((f,d)=>{u[f]=d/(c.length-1)}),u},s=t([[8,.5],[16,.27],[32,.15],[64,.08]],!1),r=t([[16,.55],[32,.3],[64,.15]],!0),o=n(s.map((c,h)=>c*.86+r[h]*.14)),a=n(r);for(let c=0;c<256*256;c++)e[c*4]=255*o[c],e[c*4+1]=255*a[c],e[c*4+2]=128,e[c*4+3]=255;let l=new as(e,256,256,Gn);return l.wrapS=l.wrapT=Kn,l.magFilter=zn,l.minFilter=Bi,l.generateMipmaps=!0,l.needsUpdate=!0,l}function QM(){let e=new Float32Array(4800),t=new Float32Array(800*2);for(let o=0;o<800;o++){let a=an(-8,8),l=an(-2.5,-18),c=Math.random(),h=.1+-l*.011;e.set([a,0,l,a-.03,-h,l],o*6),t[o*2]=t[o*2+1]=c}let n=new Kt;n.setAttribute("position",new en(e,3)),n.setAttribute("ph",new en(t,1));let s=new ci({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"attribute float ph; uniform float t; varying float vz; void main(){ vec3 p = position; float h = 10.0; p.y += 5.0 - mod(ph * h + t * (9.0 + ph * 5.0), h); vz = -p.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",fragmentShader:"varying float vz; void main(){ float a = .3 * smoothstep(2.0, 4.5, vz) * (1.0 - smoothstep(12.0, 18.0, vz)); gl_FragColor = vec4(.82, .87, .96, a); }"}),r=new Wr(n,s);return r.frustumCulled=!1,r.renderOrder=6,r.visible=!1,r}function XM(i,e){let t=i==="night"||i==="half",n=i==="park",s=e==="rain",r=e==="dusk"&&!t,o={night:t,park:n,stands:!n,floods:t,crowd:i==="half"?.35:.93,stars:t&&!s,sun:!t&&!s,rain:s,wet:s,sky:["#04060b",null,"#1a2130"],hemi:["#c4d0e6","#1e3a22",.6],key:["#fff4dc",1.7,[66,-36,41],[0,20,0]],key2:["#eef0ff",1],key3:["#fff4dc",.55],fog:["#0b0f18",90,420],exposure:1.1,grass:"#2e7f3e",sunCol:"#fff6dc",cl:[.24,.18,1500,6,2],clLit:"#726c68",clDark:"#403c3a",glow:"#3a465e"};return t||Object.assign(o,{sky:["#3f82d2",null,"#c6e1f5"],hemi:["#d2e4ff","#4f7d3c",.8],key:["#fff1d6",2.6,[-40,-70,55],[0,45,0]],key2:["#dfe8ff",.35],key3:["#ffffff",.2],fog:["#b7d1e8",n?220:160,n?900:700],exposure:1,grass:n?"#3f7d37":"#2f8a40",cl:[.32,.14,1200,8,3.5],clLit:"#ffffff",clDark:"#9aa5b4",glow:"#000000"}),r&&Object.assign(o,{sky:["#4a4f8c","#e3875a","#f4c08c"],hemi:["#f2c4a4","#4a5a30",1.05],key:["#ffb878",2.4,[120,100,18],[0,45,0]],key2:["#9a8cd8",.45],key3:["#ffd0a0",.3],fog:["#d8a98a",130,650],exposure:1.05,sunCol:"#ffc080",cl:[.36,.14,1500,6,3.5],clLit:"#ffc08e",clDark:"#8a7894"}),s&&(t?Object.assign(o,{sky:["#05070a",null,"#121620"],hemi:["#a8b4c8","#1a2a1e",.55],fog:["#0b0f16",60,320],cl:[.9,.3,600,14,1.5],clLit:"#4c505a",clDark:"#2a2d34",glow:"#343c50"}):Object.assign(o,{sky:["#56636f",null,"#9ea9b4"],hemi:["#c8d0d8","#3e5a36",.9],key:["#e4eaf0",1.1,[-20,30,100],[0,45,0]],key2:["#d0d8e0",.3],key3:["#ffffff",.15],fog:["#8c98a4",90,420],exposure:1,cl:[.9,.3,650,14,1.5],clLit:"#a4adb6",clDark:"#5c646e"})),o.rim=t?s?1.5:1.2:0,o.spec=s?.3:r?.5:.2,o}var _f={value:1},bf={value:new as(new Uint8Array([128,128,128,255]),1,1)},jm={value:1};bf.value.needsUpdate=!0;new Bs().loadAsync(new URL("grass_detail.jpg",import.meta.url).href).then(i=>{i.wrapS=i.wrapT=Kn,i.colorSpace=Cn,i.anisotropy=16,bf.value=i}).catch(()=>{});var eg={value:null},Mf={value:1},tg={value:new Ct(.035,.32,.003,.006)};eg.value=(()=>{let e=new Uint8Array(1048576),t=7,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<15e3;r++){let o=n()*512,a=n()*512,l=n()*Math.PI,c=2+n()*5,h=140+n()*115,u=n()*255,f=Math.cos(l),d=Math.sin(l),g=Math.round(-d),A=Math.round(f);for(let m=0;m<=c;m+=.5)for(let p of[0,1]){let M=Math.floor(o+f*m)+p*g&511,b=Math.floor(a+d*m)+p*A&511,x=(b*512+M)*4;h>e[x]&&(e[x]=h,e[x+1]=u)}}for(let r=0;r<512*512;r++)e[r*4+3]=255;let s=new as(e,512,512,Gn);return s.wrapS=s.wrapT=Kn,s.magFilter=s.minFilter=zn,s.needsUpdate=!0,s})();var qM=`uniform sampler2D uBl; uniform float uBlOn; uniform vec4 uBlK;
vec4 gbBlade(vec2 P, float fp){ float w = (1.0 - smoothstep(uBlK.z, uBlK.w, fp)) * uBlOn; if (w <= .001) return vec4(1.0, 1.0, 1.0, 0.0);
  vec3 d = normalize(vec3(P.x, 0.0, P.y) - cameraPosition); vec2 st = d.xz / max(-d.y, .04);
  float ln = (mod(floor(-P.x / 5.0), 2.0) < .5 ? 1.0 : -1.0) * .35, H = uBlK.x; vec3 f = vec3(uBlK.y);
  for (int i = 0; i < 10; i++){ float h = H * (1.0 - (float(i) + .5) / 10.0); vec4 b = textureLod(uBl, (P - st * h + vec2(ln * h, 0.0)) * 2.0, 0.0);
    if (b.r * H >= h){ float t = h / H; f = (.51 + .82 * t) * (.72 + .56 * b.g) * mix(vec3(.92, .96, 1.06), vec3(1.07, 1.02, .86), t); break; } }
  return vec4(f, w); }
`,ng={value:.2},ig={value:1},YM=new ye("#3c9a49"),$M=new ye("#2f7f3b"),KM=`float ggH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ggN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(ggH(i), ggH(i + vec2(1.0, 0.0)), f.x), mix(ggH(i + vec2(0.0, 1.0)), ggH(i + vec2(1.0, 1.0)), f.x), f.y); }
`,vf=(i,e)=>(i.onBeforeCompile=t=>{t.uniforms.uSat=_f,t.uniforms.uDet=bf,t.uniforms.uDetOn=jm,t.uniforms.uSpec=ng,Object.assign(t.uniforms,{uBl:eg,uBlOn:Mf,uBlK:tg}),e&&Object.assign(t.uniforms,{uSurr:ig,uSurrA:{value:YM},uSurrB:{value:$M}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vDW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDW = (modelMatrix * vec4(transformed, 1.0)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSat; uniform sampler2D uDet; uniform float uDetOn; uniform float uSpec; varying vec2 vDW;
`+qM+(e?`
uniform float uSurr; uniform vec3 uSurrA; uniform vec3 uSurrB;
`+KM:"")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
{ vec3 gt = mix(vec3(1.0), diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), 1e-3), .6) * uSpec; reflectedLight.directSpecular *= gt; reflectedLight.indirectSpecular *= gt; }`).replace("#include <color_fragment>",`#include <color_fragment>
`+(e?`{ float y = -vDW.x / 10.0, w = fwidth(y) + 1e-4, f = fract(y), s = smoothstep(.5 - w, .5 + w, f) - smoothstep(1.0 - w, 1.0, f) + smoothstep(0.0, w, f) - 1.0; vec2 q = vDW / .06; float n = .2 * (ggN(vDW / 2.2) - .5) + .12 * (ggN(vDW / .9 + 17.0) - .5) + .08 * (ggN(q) - .5) * (1.0 - smoothstep(.35, .9, length(fwidth(q)))); vec3 c = mix(uSurrA, uSurrB, clamp(s, 0.0, 1.0)) * (1.0 + n); diffuseColor.rgb = mix(diffuseColor.rgb, c, uSurr); }
`:"")+`{ float l = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, uSat); }
{ float fp = min(length(dFdx(vDW)), length(dFdy(vDW))), dt = 2.0 * texture2D(uDet, vDW).r; vec4 bl = gbBlade(vDW, fp); diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(dt), bl.rgb * mix(1.0, dt, .6), bl.w), uDetOn); }`)},i.customProgramCacheKey=()=>e?"sat3dbs":"sat3db",i);function sg(i,e,t={}){let n=e.ta?e.ta[2].shirt:"#d62f2a",s=e.td?e.td[2].shirt:"#1f5fd6",r=new jt;i.add(r);let o={top:{value:new ye("#04060b")},mid:{value:new ye("#0f131d")},bot:{value:new ye("#1a2130")},uNoise:{value:WM()},uTime:{value:0},uSun:{value:new D(0,1,0)},uSunCol:{value:new ye("#fff6dc")},uSunOn:{value:0},uCl:{value:new Ct(.3,.3,1500,6)},uClLit:{value:new ye("#ffffff")},uClDark:{value:new ye("#9aa6b6")},uGlow:{value:new ye("#000000")},uLampK:{value:new D(0,18,1)},uStars:{value:0},uRelief:{value:6}},a=new ci({side:Mn,depthWrite:!1,uniforms:o,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uClLit; uniform vec3 uClDark; uniform vec3 uGlow;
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
          gl_FragColor = vec4(c, 1.0); }`}),l=new ke(new es(700,32,16),a);l.position.set(0,-40,0),r.add(l);let c=kt(128,128,(I,Y,te)=>{let K=I.createRadialGradient(64,64,2,64,64,64);K.addColorStop(0,"rgba(255,248,225,.9)"),K.addColorStop(.25,"rgba(255,240,210,.35)"),K.addColorStop(1,"rgba(255,240,210,0)"),I.fillStyle=K,I.fillRect(0,0,Y,te)}),h=new Mi(new hi({map:c,transparent:!0,opacity:.95,depthWrite:!1,fog:!1,blending:Ni}));h.scale.set(140,140,1),r.add(h);let u=new Mi(new hi({map:c,transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:Ni}));u.scale.set(420,420,1),r.add(u);let f=VM(),d=f.clone();d.repeat.set(380,315),d.needsUpdate=!0;let g=vf(new Ze({color:"#2e7f3e",roughness:.95,metalness:0,bumpMap:d,bumpScale:.35}),!0),A=wi([-70,-7.5],[120,-7.5],[120,150],[-70,150],g);A.receiveShadow=!0,r.add(A);let m=wi([t.near?-400:-70,-130],[400,-130],[400,260],[t.near?-400:-70,260],vf(new Ze({color:"#2e7f3e",roughness:1})));m.position.y=-.02,r.add(m);let p=GM();p.colorSpace=Cn;let M=vf(new Ze({map:zM(!0),roughness:1,roughnessMap:p,metalness:0,bumpMap:f,bumpScale:.35})),b=wi([-34,0,.01],[34,0,.01],[34,105,.01],[-34,105,.01],M);b.receiveShadow=!0,r.add(b);let x=kt(256,256,(I,Y,te)=>{I.fillStyle="#f7f7f7",I.fillRect(0,0,Y,te);for(let K=0;K<9e3;K++)I.fillStyle=Math.random()<.5?"rgba(255,255,240,.55)":"rgba(0,40,0,.16)",I.fillRect(an(0,Y),an(0,te),1,an(2,6))},{repeat:[68*2.2,105*2.2],aniso:8});x.colorSpace=Cn;let P=wi([-34,0,.014],[34,0,.014],[34,105,.014],[-34,105,.014],new nn({map:x,transparent:!0,blending:tc,depthWrite:!1}));r.add(P);{let I=x.image,Y=I.getContext("2d").getImageData(0,0,I.width,I.height).data,te=[0,0,0];for(let ze=0;ze<Y.length;ze+=4)te[0]+=Y[ze],te[1]+=Y[ze+1],te[2]+=Y[ze+2];let K=Y.length/4,xe=I.getContext("2d");xe.fillStyle=`rgb(${te.map(ze=>Math.round(ze/K)).join(",")})`,xe.fillRect(0,0,I.width,I.height),x.needsUpdate=!0}let _=[],T=.12,C=.02,y=[],v=[],E=[],B=[],N=0,k=(I,Y,te,K)=>{let xe=te-I,ze=K-Y,vt=Math.hypot(xe,ze)||1,mt=-ze/vt,Mt=xe/vt,St=Ge(mt,Mt,0),hn=mt*T/2,We=Mt*T/2;for(let[ht,Fn,Jt]of[[I-hn,Y-We,-1],[te-hn,K-We,-1],[te+hn,K+We,1],[I+hn,Y+We,1]]){let mn=Ge(ht,Fn,C);y.push(mn.x,mn.y,mn.z),v.push(St.x,St.y,St.z),E.push(Jt)}B.push(N,N+1,N+2,N,N+2,N+3),N+=4},U=(I,Y,te,K,xe,ze=24)=>{for(let vt=0;vt<ze;vt++){let mt=K+(xe-K)*vt/ze,Mt=K+(xe-K)*(vt+1)/ze;k(I+te*Math.cos(mt),Y+te*Math.sin(mt),I+te*Math.cos(Mt),Y+te*Math.sin(Mt))}};k(-34,0,34,0),k(-34,105,34,105),k(-34,0,-34,105),k(34,0,34,105),k(-34,52.5,34,52.5);let F=new Ze({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1});for(let[I,Y]of[[0,1],[105,-1]]){k(-20.16,I,-20.16,I+Y*16.5),k(20.16,I,20.16,I+Y*16.5),k(-20.16,I+Y*16.5,20.16,I+Y*16.5),k(-9.16,I,-9.16,I+Y*5.5),k(9.16,I,9.16,I+Y*5.5),k(-9.16,I+Y*5.5,9.16,I+Y*5.5),U(0,I+Y*11,9.15,Y>0?36.87*Math.PI/180:Math.PI+36.87*Math.PI/180,Y>0?(36.87+106.26)*Math.PI/180:Math.PI+(36.87+106.26)*Math.PI/180,48);let te=new ke(new rr(.11,20),F);te.position.copy(Ge(0,I+Y*11,C)),te.rotation.x=-Math.PI/2,te.receiveShadow=!0,r.add(te)}U(0,52.5,9.15,0,Math.PI*2,96);{let I=new ke(new rr(.11,20),F);I.position.copy(Ge(0,52.5,C)),I.rotation.x=-Math.PI/2,I.receiveShadow=!0,r.add(I)}U(-34,0,1,0,Math.PI/2,8),U(34,0,1,Math.PI/2,Math.PI,8),U(-34,105,1,-Math.PI/2,0,8),U(34,105,1,Math.PI,Math.PI*1.5,8);let V=new Kt;V.setAttribute("position",new ut(y,3)),V.setAttribute("normal",new ut(y.map((I,Y)=>Y%3===1?1:0),3)),V.setAttribute("aN",new ut(v,3)),V.setAttribute("aSide",new ut(E,1)),V.setIndex(B);let O={uViewH:{value:1500},uMinPx:{value:2},uHalf:{value:T/2}},Q=new Ze({color:"#f2f4f6",roughness:.9,metalness:0,transparent:!0,depthWrite:!1,side:Pt});Q.onBeforeCompile=I=>{Object.assign(I.uniforms,O),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; attribute float aSide; uniform float uViewH, uMinPx, uHalf; varying float vCov;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec4 mv = modelViewMatrix * vec4(transformed, 1.0); float px = 2.0 * max(1.0, -mv.z) / (projectionMatrix[1][1] * uViewH); float hf = max(uHalf, uMinPx * px); transformed += aN * aSide * (hf - uHalf); vCov = uHalf / hf; }`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying float vCov;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vCov;`)},Q.customProgramCacheKey=()=>"pitchlines";let X=new ke(V,Q);X.receiveShadow=!0,X.frustumCulled=!1,X.renderOrder=1,r.add(X);let ce={uTime:{value:0},uGoalT:{value:-1},uFlagH:{value:new ye(n)},uFlagA:{value:new ye(s)}},ve=I=>{let Y=new Ze({color:I||"#ffffff",roughness:.85,metalness:0,side:Pt});return Y.onBeforeCompile=te=>{Object.assign(te.uniforms,ce),te.vertexShader=te.vertexShader.replace("#include <common>",`#include <common>
attribute float aPh, aAmp, aTeam, aKind; attribute vec3 aAxis; uniform float uTime, uGoalT; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <begin_vertex>",["#include <begin_vertex>","float u = uv.x, g = uGoalT < 0.0 ? 0.0 : smoothstep(0.0, 0.3, uGoalT) * (1.0 - smoothstep(3.5, 5.0, uGoalT)), w = uTime * (6.0 + 3.0 * g) + aPh, A = aAmp * (1.0 + g);","transformed += objectNormal * (sin(u * 8.0 - w) * 0.06 + sin(u * 13.0 - w * 1.7) * 0.025) * u * A;","transformed += aAxis * sin(uTime * (1.5 + g) + aPh) * 0.15 * (0.5 + u) * step(-0.5, aKind);","vFuv = uv; vTeam = aTeam; vKind = aKind;"].join(`
`)),te.fragmentShader=te.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uFlagH, uFlagA; varying vec2 vFuv; varying float vTeam, vKind;`).replace("#include <color_fragment>",`#include <color_fragment>
float glow = .45; if (vKind > 1.5 && vKind < 2.5){ diffuseColor.rgb = vec3(.16, .15, .14); glow = 0.0; } else if (vKind > -0.5){ vec3 fc = mix(uFlagH, uFlagA, vTeam); float lum = dot(fc, vec3(.3, .59, .11));
  vec3 cc = lum > .55 ? vec3(.07, .09, .16) : vec3(.95); vec2 f = vFuv; float m = vKind > 2.5 ? 1.0 - smoothstep(.2, .22, length((f - .5) * vec2(1.5, 1.0))) : vKind > 0.5 ? step(.5, fract(f.x * 2.0)) : step(.36, f.y) * step(f.y, .64);
  fc = mix(fc, cc, m); float e = min(min(f.x, 1.0 - f.x) * 1.5, min(f.y, 1.0 - f.y)); fc *= .78 + .22 * smoothstep(.0, .045, e); diffuseColor.rgb = fc; glow = mix(.4, .12, smoothstep(.4, .9, dot(fc, vec3(.3, .59, .11)))); }
totalEmissiveRadiance += diffuseColor.rgb * glow;`)},Y.customProgramCacheKey=()=>"flagcloth",Y},Be=(I,Y,te,K,xe,ze)=>{let vt=I.attributes.position.count,mt=(Mt,St=1)=>new ut(new Array(vt*St).fill(0).map((hn,We)=>St===1?Mt:Mt[We%3]),St);return I.setAttribute("aPh",mt(Y)),I.setAttribute("aAmp",mt(te)),I.setAttribute("aTeam",mt(K)),I.setAttribute("aKind",mt(xe)),I.setAttribute("aAxis",mt(ze,3)),I},J=(I,Y)=>{let te=new ke(new Pn(.02,.025,1.5,6),new Ze({color:"#e9e4d8"}));te.position.copy(Ge(I,Y,.75)),r.add(te);let K=new on(.45,.3,8,4);Y<50&&K.scale(-1,1,1);let xe=new ke(Be(K,Math.random()*6.28,1,0,-1,[0,0,0]),ve("#f2c21b"));xe.position.copy(Ge(I,Y+(Y>50?-.225:.225),1.32)),xe.frustumCulled=!1,r.add(xe)};J(34,0),J(34,105),J(-34,105),t.near&&J(-34,0);let Z=new jt;r.add(Z);let me=!!t.near;Wa.uNear.value=me?1:0;let oe=-7.5,ge=-42,Ee=150,qe=me?-74:-41.5,At=74,rt=Lc(new Ze({map:Zm(n),roughness:1,side:Pt})),qt=Lc(new Ze({color:"#3a4150",roughness:1,side:Pt})),H=Lc(new Ze({color:"#2a303c",roughness:1,side:Pt})),Ye=kt(256,512,(I,Y,te)=>{let K=I.createLinearGradient(0,te,0,0);K.addColorStop(0,"#454a53"),K.addColorStop(1,"#7c828c"),I.fillStyle=K,I.fillRect(0,0,Y,te),I.fillStyle="rgba(30,34,41,.45)";for(let xe=0;xe<te;xe+=32)I.fillRect(0,xe,Y,4);I.fillStyle="#9aa0a9",I.fillRect(0,0,9,te),I.fillStyle="#2a2e36",I.fillRect(9,0,3,te),I.fillStyle="#b9bdc4";for(let xe=64;xe<te;xe+=128)I.fillRect(122,xe,12,14)},{repeat:[1,1],aniso:8}),Re=kt(256,512,(I,Y,te)=>{I.fillStyle="#000000",I.fillRect(0,0,Y,te),I.fillStyle="#fff6e0";for(let K=64;K<te;K+=128)I.fillRect(123,K+1,10,12)},{aniso:8}),be={uRoof:{value:new tt(.62,0)},uRoofGlow:{value:Re}},we=new nn({map:Ye,side:Pt});we.onBeforeCompile=I=>{Object.assign(I.uniforms,be),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 uRoof; uniform sampler2D uRoofGlow;`).replace("#include <opaque_fragment>",`outgoingLight = outgoingLight * uRoof.x + texture2D(uRoofGlow, vMapUv).rgb * uRoof.y;
#include <opaque_fragment>`)},we.customProgramCacheKey=()=>"roof160";let ne=new Ze({color:"#5d636e",roughness:.8,side:Pt}),re=Lc(new Ze({map:kt(64,64,(I,Y,te)=>{let K=I.createLinearGradient(0,te,0,0);K.addColorStop(0,"#16181d"),K.addColorStop(1,"#050608"),I.fillStyle=K,I.fillRect(0,0,Y,te),I.fillStyle="#5e646f",I.fillRect(0,0,6,te),I.fillRect(Y-6,0,6,te),I.fillStyle="#80868f",I.fillRect(0,te-7,Y,7)}),roughness:1,side:Pt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),L=[],w=document.createElement("canvas");w.width=512*5,w.height=96;let $=new zo(w);$.colorSpace=dn,$.wrapS=Kn,$.anisotropy=8;let ae=new nn({map:$,color:new ye(.86,.86,.86),side:Pt}),le=[],ie=[],Fe=new Map,Se=I=>{let Y=Fe.get(I);return Y==null&&(Y=Math.random(),Fe.set(I,Y)),Y},Te=(I,Y,te,K)=>K===0||K===3?Y<-7.5-te||Y>112.5+te:I>39.5+te||me&&I<-39.5-te,pt=(I,Y,te,K,xe,ze,vt,mt)=>{let Mt=Math.hypot(K-te,ze-xe),St=Math.round(Mt/.85),hn=Math.hypot(Y(0)[0]-I(0)[0],Y(0)[1]-I(0)[1]),We=Math.round(hn/.5);for(let ht=0;ht<St;ht++){let Fn=(ht+.3)/St,Jt=te+(K-te)*Fn,mn=xe+(ze-xe)*Fn,Un=I(Jt),is=Y(Jt);for(let Pr=0;Pr<We;Pr++){let ss=(Pr+.5)*hn/We,Qi=ss%16;if(Qi>7.4&&Qi<8.6||!vt&&Jt>7.2&&Jt<11.3&&ss%32>14.5&&ss%32<17.5)continue;let ha=ss/hn,ua=Un[0]+(is[0]-Un[0])*ha,Xn=Un[1]+(is[1]-Un[1])*ha;if(Te(ua,Xn,Jt,mt))continue;let Ir=an(-.11,.11),gl=an(-.05,.05);ie.push({x:ua+(mt===0||mt===3?gl:Ir),y:Xn+(mt===0||mt===3?Ir:gl),z:mn+an(-.03,.06),u:ss,len:hn,rf:(ht+.5)/St,upper:vt,stand:mt,row:ht,r0:(Se(mt+"|"+vt+"|"+ht+"|"+Math.floor(ss/2.1))+Math.random()*.16)%1,r1:Math.random(),r2:Math.random()})}}return St},Ae=(I,Y,te)=>{let K=(We,ht,Fn,Jt,mn,Un)=>Z.add(wi([...I(We),Fn],[...Y(We),Fn],[...Y(ht),Jt],[...I(ht),Jt],mn,Un)),xe=Math.hypot(Y(0)[0]-I(0)[0],Y(0)[1]-I(0)[1]);K(0,0,0,1.1,qt),K(0,18.5,1.1,12,rt,[xe/16,pt(I,Y,0,18.5,1.1,12,!1,te)]),K(18.5,20.5,12,13.5,H),K(20.5,34.5,13.5,24,rt,[xe/16,pt(I,Y,20.5,34.5,13.5,24,!0,te)]),K(34.5,34.5,24,29.2,qt);let ze=We=>te===0?[39.5+We,-7.5-We]:te===3?[-39.5-We,-7.5-We]:me?[-39.5-We,I(We)[1]]:I(We),vt=We=>te===0?[39.5+We,112.5+We]:te===3?[-39.5-We,112.5+We]:[39.5+We,Y(We)[1]],mt=We=>(te===0||te===3?We[1]:We[0])/12;Z.add(wi([...ze(35),29.2],[...vt(35),29.2],[...vt(13),27.6],[...ze(13),27.6],we,0,[[mt(ze(35)),0],[mt(vt(35)),0],[mt(vt(13)),1],[mt(ze(13)),1]])),Z.add(wi([...ze(13),27.6],[...vt(13),27.6],[...vt(13),29.3],[...ze(13),29.3],ne));let Mt=(We,ht,Fn)=>{let Jt=I(ht),mn=Y(ht),Un=We/xe;return[Jt[0]+(mn[0]-Jt[0])*Un,Jt[1]+(mn[1]-Jt[1])*Un,Fn]},St=We=>1.1+10.9*We/18.5;for(let We=16;We<xe-2;We+=32){let ht=Mt(We,9.2,0);Te(ht[0],ht[1],9.2,te)||L.push(wi(Mt(We-1.45,7.25,St(7.25)+.03),Mt(We+1.45,7.25,St(7.25)+.03),Mt(We+1.45,11.25,St(11.25)+.03),Mt(We-1.45,11.25,St(11.25)+.03),re).geometry)}let hn=te!==2&&te!==3;for(let We=0,ht=te*2;We+6.8<=xe;We+=7,ht++){let Fn=Mt(We+3.5,19.3,0);if(Te(Fn[0],Fn[1],19.3,te)||Te(...Mt(We+.1,19.3,0).slice(0,2),19.3,te)||Te(...Mt(We+6.9,19.3,0).slice(0,2),19.3,te))continue;let Jt=wi(Mt(We,18.45,12.5),Mt(We+7,18.45,12.5),Mt(We+7,18.45,13.9),Mt(We,18.45,13.9),ae).geometry,mn=Jt.attributes.uv,Un=ht%5;for(let is=0;is<mn.count;is++)mn.setX(is,(Un+(hn?1-mn.getX(is):mn.getX(is)))/5);le.push(Jt)}};Ae(I=>[39.5+I,ge],I=>[39.5+I,Ee],0),Ae(I=>[qe,oe-I],I=>[At,oe-I],1),Ae(I=>[qe,112.5+I],I=>[At,112.5+I],2),me&&Ae(I=>[-39.5-I,ge],I=>[-39.5-I,Ee],3),Z.add(new ke(Ns(L),re));let Ue=new Ze({color:"#b8c8d8",roughness:.15,metalness:0,transparent:!0,opacity:.32,side:Pt,depthWrite:!1}),it=new Ze({color:"#1d222c",roughness:.7}),ot=new Ze({color:"#262c38",roughness:.9}),Oe=(I,Y,te,K)=>ie.push(Object.assign({x:I,y:Y,z:te,u:0,len:1,rf:0,upper:!1,stand:9,row:-1,r0:Math.random(),r1:Math.random(),r2:Math.random()},K));for(let[I,Y]of[[38.5,"h"],[57.5,"a"]]){let te=I+9;Z.add(wi([37.5,I,2.05],[37.5,te,2.05],[39.5,te,2.35],[39.5,I,2.35],Ue));for(let ze of[I,te])Z.add(wi([37.5,ze,0],[39.5,ze,0],[39.5,ze,2.35],[37.5,ze,2.05],Ue));Z.add(wi([39.4,I,1.1],[39.4,te,1.1],[39.4,te,2.35],[39.4,I,2.35],it));let K=new ke(new _i(9.1,.07,.07),it);K.position.copy(Ge(37.5,I+4.5,2.05)),Z.add(K);let xe=new ke(new _i(8.6,.06,.5),ot);xe.position.copy(Ge(39,I+4.5,.42)),Z.add(xe);for(let ze=0;ze<9;ze++)Oe(39,I+.55+ze*.98,0,{blk:ze<3?4:5,team:Y,frame:ze<3?[0,1][ze%2]:[0,1,3][ze%3],sy:1.3*an(.95,1.05),standing:!1});Oe(37.2,I+4+(Y==="h"?0:1),0,{blk:4,team:Y,frame:9,sy:1.78,standing:!0})}Oe(37.3,52.5,0,{blk:7,team:"h",frame:9,sy:1.76,standing:!0});let yt=[],lt=ie.length,Ht=["#1a1d23","#23272f","#2d313b","#373c47","#454b58","#283754","#43302a","#5a5f69","#24372b","#45334a","#7a7f88","#b4b8bf"].map(I=>new ye(I)),z=new Float32Array(lt*4),Pe=new Float32Array(lt*2),se=new Float32Array(lt);ie.forEach((I,Y)=>{if(I.blk!=null){I.sx=I.sy/2,z.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),1],Y*4),Pe.set([I.frame,I.standing?.5:.15],Y*2),se[Y]=(I.blk===4||I.blk===5)&&I.team==="h"?1:0;return}I.blk=I.row===0&&!I.upper&&I.u%12<.5?3:I.stand===0&&I.u>I.len-26||I.stand===2&&I.u>I.len-30?1:I.stand===0&&I.u>I.len*.3&&I.u<I.len*.62?2:0;let te=I.blk===3||Math.random()<(I.blk===1?.5:I.stand===1?.4:.15),K=Math.random();I.frame=te?K<.5?4:K<.62?5:K<.67?6:K<.82?7:9:K<.6?0:K<.8?1:K<.88?2:3,I.sy=(te?1.75:1.3)*an(.92,1.06)*(Math.random()<.07?.72:1),I.sx=I.sy/2,z.set([Math.random()**1.5,Math.random()<.12?1.3:Math.random(),Math.random(),an(.85,1.05)],Y*4),Pe.set([I.frame,te?1:.25],Y*2),se[Y]=I.blk===0||I.blk===2&&Math.random()<.5?1:0});let he=new on(1,1).translate(0,.5,0);he.setAttribute("aMisc",new bi(z,4)),he.setAttribute("aExtra",new bi(Pe,2)),he.setAttribute("aCheer",new bi(se,1));let Ie=OM(UM()),Ce=new ji(he,Ie.mat,lt);Ce.frustumCulled=!1,Z.add(Ce);let ct=new je,cn=new $e,_n=new D,Dt=new ye,mi=I=>{ie.forEach((Y,te)=>{let K=Y.stand===9?Y.blk===6&&I<.9?.4:1:I>=.9?I:I*(Y.upper?.45:1.5)*(1.25-.7*Y.rf)*(Y.blk===3?3:1),xe=Y.r0<K;_n.set(xe?Y.sx:0,xe?Y.sy:0,1),ct.compose(Ge(Y.x,Y.y,Y.z),cn,_n),Ce.setMatrixAt(te,ct)}),Ce.instanceMatrix.needsUpdate=!0},Ci=I=>{let Y={};return I.getHSL(Y),Y.s>.45&&Y.h>.03&&Y.h<.2},fl=(I,Y)=>{let te=new ye(I),K=new ye(Y),xe=te.clone().lerp(new ye("#ffffff"),.55),ze=new ye("#d4f52b"),vt=new ye("#1a1c22"),mt={h:te.clone().lerp(vt,.55),a:K.clone().lerp(vt,.55)},Mt={h:new ye(Ci(te)?"#39d0ff":"#ff8a1f"),a:new ye(Ci(K)?"#39d0ff":"#f2ff3d")},St=new ye("#151515"),hn=new ye("#d9e34a");ie.forEach((ht,Fn)=>{let Jt=ht.r1,mn=Ht[Math.floor(ht.r2*Ht.length)],Un=.66+.38*ht.r2;Ce.setColorAt(Fn,ht.blk===3?ze:ht.blk===4?mt[ht.team]:ht.blk===5?Mt[ht.team]:ht.blk===6?Jt<.3?hn:Ht[[0,1,2,3,4,7][Math.floor(ht.r2*6)]]:ht.blk===7?St:ht.blk===1?Jt<.45?Dt.copy(K).multiplyScalar(Un):mn:ht.blk===2?Jt<.12?Dt.copy(te).multiplyScalar(Un):mn:Jt<.36?Dt.copy(te).multiplyScalar(Un):Jt<.39?xe:mn)}),ce.uFlagH.value.copy(te).lerp(new ye("#ffffff"),.1),ce.uFlagA.value.copy(K).lerp(new ye("#ffffff"),.1),Ce.instanceColor.needsUpdate=!0;let We=rt.map;rt.map=Zm(I),We&&We.dispose()},ri={h:"",a:"",full:-1},oi=null,Er=(I,Y,te)=>{oi&&(oi.visible=te>=.9),(I!==ri.h||Y!==ri.a)&&fl(I,Y),te!==ri.full&&mi(te),Object.assign(ri,{h:I,a:Y,full:te})},dl=I=>Er(I.ta?I.ta[2].shirt:ri.h,I.td?I.td[2].shirt:ri.a,ri.full);Er(n,s,.93);{let I=[],Y=ie.filter(xe=>xe.stand===1&&xe.blk===0&&!xe.upper&&xe.rf<.85&&xe.row>1),te=ie.filter(xe=>xe.blk===1&&!xe.upper&&xe.row>1);for(let xe=0;xe<20&&Y.length;xe++)I.push({p:Y.splice(Math.floor(Math.random()*Y.length),1)[0],team:0});for(let xe=0;xe<7&&te.length;xe++)I.push({p:te.splice(Math.floor(Math.random()*te.length),1)[0],team:1});let K=I.map(({p:xe,team:ze})=>{let vt=new on(1.5,1,6,4),mt=xe.stand!==0,Mt=mt?[0,0,-1]:[1,0,0];mt&&vt.rotateY(Math.PI/2);let St=Ge(xe.x,xe.y,xe.z+2.15);vt.translate(St.x+Mt[0]*.75,St.y,St.z+Mt[2]*.75);let hn=Math.random()*6.28,We=Math.random(),ht=new Pn(.026,.03,1.75,5,1,!0);return ht.translate(St.x,St.y-.3,St.z),ht.setAttribute("uv",new ut(new Float32Array(ht.attributes.position.count*2),2)),ht.deleteAttribute("normal"),ht.computeVertexNormals(),[Be(vt,hn,2,ze,We<.4?1:We<.7?0:3,Mt),Be(ht,hn,2,ze,2,Mt)]}).flat();K.length&&(oi=new ke(Ns(K),ve()),oi.frustumCulled=!1,oi.visible=ri.full>=.9,Z.add(oi))}let pl=["WATCH THE KICK","FAIR PLAY","OFFSIDE TRAINER","LAW 11","STAY IN LINE"],jr=["#e3a512","#14306b","#202631","#c21d2f","#0f5f4a"],eo=pl.map((I,Y)=>new nn({map:HM(jr[Y],I),side:Pt})),Sr=[];{let I=w.getContext("2d");eo.forEach((Y,te)=>I.drawImage(Y.map.image,te*512,0,512,96)),$.needsUpdate=!0,Z.add(new ke(Ns(le),ae))}let Tr=(I,Y,te)=>{let K=wi([I[0],I[1],0],[Y[0],Y[1],0],[Y[0],Y[1],.9],[I[0],I[1],.9],eo[te%5]);K.userData.i=te,Sr.push(K),Z.add(K)},Cr=0;for(let I=-31;I<38;I+=6)Tr([Math.min(38,I+6),-5.5],[I,-5.5],Cr++);for(let I=-5.5;I<110;I+=6)Tr([38,I+6],[38,I],Cr++);if(me){Tr([-31,-5.5],[-37,-5.5],Cr++);for(let I=-5.5;I<110;I+=6)Tr([-38,I],[-38,I+6],Cr++)}let ca=0,ml=0,rh=kt(128,64,(I,Y,te)=>{I.fillStyle="#14181f",I.fillRect(0,0,Y,te);for(let K=0;K<2;K++)for(let xe=0;xe<5;xe++){let ze=I.createRadialGradient(12+xe*26,16+K*32,1,12+xe*26,16+K*32,11);ze.addColorStop(0,"#fffdf2"),ze.addColorStop(.5,"#fff2c8"),ze.addColorStop(1,"rgba(255,240,200,0)"),I.fillStyle=ze,I.fillRect(0,0,Y,te)}}),R=[],G=new jt,j=new jt;Z.add(G,j);let ee=new ci({transparent:!0,depthWrite:!1,blending:Ni,side:Pt,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 vUv; void main(){ float a = pow(vUv.y, 2.2) * .12; gl_FragColor = vec4(1.0, .96, .86, a); }"}),q=new Ze({color:"#232832",roughness:.9});for(let[I,Y]of[[66,-36],[66,141],[-66,-36],[-66,141]]){let te=new ke(new Pn(.35,.6,40,8),new Ze({color:"#2a2f3a"}));te.position.copy(Ge(I,Y,20)),Z.add(te);let K=new ke(new on(7,3.5),new nn({map:rh}));K.position.copy(Ge(I,Y,41)),K.lookAt(Ge(0,52.5,0)),G.add(K);let xe=new ke(new _i(7,3.5,.5),q);xe.position.copy(Ge(I,Y,41)),xe.lookAt(Ge(0,52.5,0)),j.add(xe);let ze=new Mi(new hi({map:c,blending:Ni,depthWrite:!1,transparent:!0,opacity:.85}));ze.scale.set(36,36,1),ze.position.copy(Ge(I,Y,41)),G.add(ze);let vt=new ke(new Qr(34,80,24,1,!0),ee),mt=Ge(I,Y,41),Mt=Ge(I*.15,Y<50?14:92,0),St=Mt.clone().sub(mt).normalize();vt.position.copy(mt).addScaledVector(St,40),vt.quaternion.setFromUnitVectors(new D(0,-1,0),St),G.add(vt),R.push(Ge(I,Y,41))}let de=new jt;de.visible=!1,r.add(de);let Ne=()=>{};{let I=[];for(let pe=-70;pe<140;pe+=4.2){let st=Math.abs(Math.sin(pe*78.233));I.push([47+st*4,pe,st])}for(let pe=-38;pe<47;pe+=4.2){let st=Math.abs(Math.sin(pe*51.71));I.push([pe,-12-st*4,st])}if(me){for(let pe=-70;pe<140;pe+=4.2){let st=Math.abs(Math.sin(pe*41.37));I.push([-47-st*4,pe,st])}for(let pe=-43;pe<47;pe+=4.2){let st=Math.abs(Math.sin(pe*23.19));I.push([pe,117+st*4,st])}}let Y=6,te=new ji(new Pn(.14,.3,1,7),new Ze({color:"#4e3a2a",roughness:1}),I.length),K=new ji(new es(1,12,9),new Ze({color:"#ffffff",roughness:.95}),I.length*Y),xe=new je,ze=new ye,vt=["#5aa34a","#4c9a41","#68b052","#54a04a"],mt=["#2f6b2c","#2a6329","#357230"],Mt=new Fi,St=new $e,hn=new $e,We=[],ht=[],Fn=[],Jt=[],mn=[],Un=[[0,0,.25,1,1],[.75,.3,-.15,.78,0],[-.7,-.35,-.1,.74,0],[.2,-.8,-.3,.66,0],[-.3,.8,-.25,.62,0],[0,0,.95,.62,1]];I.forEach(([pe,st,Gt],gn)=>{let Ii=gn%5===2,Jn=(Ii?4.6:2.6)+Gt*1.3,Ot=(Ii?2.6:1.8)+Gt,ln=Jn+Ot*.55;Mt.set((Gt-.5)*.14,0,Math.sin(gn*3.7)*.07),St.setFromEuler(Mt),xe.compose(Ge(pe,st,Jn/2),St,new D(1,Jn,1)),te.setMatrixAt(gn,xe),Un.forEach(([On,Xi,ai,uh,pa],Li)=>{let qi=Ot*uh,Lr=Ge(pe+On*Ot*.6,st+Xi*Ot*.6,ln+ai*Ot*.6);xe.compose(Lr,hn,new D(qi*.8,qi*.82*.8,qi*.8)),K.setMatrixAt(gn*Y+Li,xe),ht.push(xe.clone()),xe.compose(Lr,hn,new D(qi,qi*.82,qi)),Fn.push(xe.clone()),mn.push(ze.set(pa?vt[(gn+Li)%vt.length]:mt[(gn+Li)%mt.length]).clone()),K.setColorAt(gn*Y+Li,ze.set(mt[(gn+Li)%mt.length]).multiplyScalar(.72)),Jt.push(ze.clone()),We.push([Lr,qi,pa,gn,Ge(pe,st,ln)])})}),K.receiveShadow=!0,de.add(te,K);let is=kt(256,256,(pe,st,Gt)=>{pe.clearRect(0,0,st,Gt);for(let gn=0;gn<300;gn++){let Ii=Math.random()*6.283,Jn=Math.pow(Math.random(),.6)*100,Ot=18+Math.random()*16,ln=170+Math.random()*85|0;pe.save(),pe.translate(128+Math.cos(Ii)*Jn,128+Math.sin(Ii)*Jn*.92),pe.rotate(Math.random()*6.283),pe.fillStyle=`rgb(${ln*(.9+Math.random()*.1)|0},${ln},${ln*(.78+Math.random()*.14)|0})`,pe.beginPath(),pe.ellipse(0,0,Ot/2,Ot*(.2+Math.random()*.07),0,0,7),pe.fill(),pe.strokeStyle="rgba(40,50,30,.35)",pe.lineWidth=1,pe.beginPath(),pe.moveTo(-Ot/2,0),pe.lineTo(Ot/2,0),pe.stroke(),pe.restore()}},{aniso:4}),Pr=new Ze({map:is,alphaTest:.45,alphaToCoverage:!0,side:Pt,roughness:.85,metalness:0});Pr.onBeforeCompile=pe=>{pe.uniforms.uTime=ce.uTime,pe.vertexShader=pe.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aN; attribute float aPh; uniform float uTime;`).replace("#include <defaultnormal_vertex>","vec3 transformedNormal = normalMatrix * aN;").replace("#include <project_vertex>",["vec4 ic = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0); float sc = length(instanceMatrix[0].xyz);","vec2 lp = mat2(cos(aPh), sin(aPh), -sin(aPh), cos(aPh)) * position.xy * sc + vec2(sin(uTime * 1.3 + aPh), cos(uTime * 1.1 + aPh * 1.7)) * .035 * sc;","vec4 mvPosition = viewMatrix * ic; mvPosition.xy += lp; gl_Position = projectionMatrix * mvPosition;"].join(`
`)),pe.fragmentShader=pe.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(.16, .2, .1);`)},Pr.customProgramCacheKey=()=>"leafcard";let ss=We.reduce((pe,[,st])=>pe+Math.round(14+12*st),0),Qi=new ji(new on(1,1),Pr,ss),ha=new Float32Array(ss*3),ua=new Float32Array(ss),Xn=new D,Ir=new D,gl=new D(0,1,0),tp=new D(0,0,1),oh=new $e,ah=new D,np=new D,fa=0;for(let[pe,st,Gt,gn,Ii]of We){let Jn=Math.round(14+12*st),Ot=ze.set(Gt?vt[gn%vt.length]:mt[gn%mt.length]).clone();for(let ln=0;ln<Jn;ln++){do Xn.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1);while(Xn.lengthSq()>1||Xn.lengthSq()<.05);Xn.normalize(),Xn.y<-.8&&(Xn.y=-Xn.y*.5),ah.set(Xn.x*st,Xn.y*st*.82,Xn.z*st).multiplyScalar(.86+Math.random()*.24).add(pe),Ir.copy(ah).sub(Ii).normalize().multiplyScalar(.55).addScaledVector(Xn,.45).addScaledVector(gl,.15).normalize(),ha.set([Ir.x,Ir.y,Ir.z],fa*3),ua[fa]=Math.random()*6.283,oh.setFromUnitVectors(tp,np.copy(Xn).add(new D(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(.9)).normalize()),St.setFromAxisAngle(tp,Math.random()*6.283),oh.multiply(St);let On=st*(.55+Math.random()*.3);xe.compose(ah,oh,np.set(On,On,On)),Qi.setMatrixAt(fa,xe);let Xi=.62+.38*(Xn.y*.5+.5),ai=(.88+Math.random()*.24)*Xi;Qi.setColorAt(fa,ze.copy(Ot).multiplyScalar(ai)),fa++}}Qi.geometry.setAttribute("aN",new bi(ha,3)),Qi.geometry.setAttribute("aPh",new bi(ua,1)),Qi.frustumCulled=!1,de.add(Qi),Ne=pe=>{Qi.visible!==pe&&(Qi.visible=pe,ht.forEach((st,Gt)=>{K.setMatrixAt(Gt,pe?st:Fn[Gt]),K.setColorAt(Gt,pe?Jt[Gt]:mn[Gt])}),K.instanceMatrix.needsUpdate=!0,K.instanceColor.needsUpdate=!0)};let A0=kt(256,128,(pe,st,Gt)=>{pe.fillStyle="#1f4a1d",pe.fillRect(0,0,st,Gt);for(let gn=0;gn<2600;gn++){let Ii=Math.random()*st,Jn=Math.random()*Gt,Ot=.72+Math.random()*.5+(1-Jn/Gt)*.25,ln=4+Math.random()*5;pe.fillStyle=`rgb(${46*Ot|0},${98*Ot|0},${40*Ot|0})`,pe.save(),pe.translate(Ii,Jn),pe.rotate(Math.random()*6.283),pe.beginPath(),pe.ellipse(0,0,ln/2,ln/4,0,0,7),pe.fill(),pe.restore()}},{aniso:8}),Al=new ji(new _i(1,1,1),new Ze({map:A0,roughness:1}),me?200:100),da=0;for(let pe=-70;pe<140&&da<100;pe+=2.1){let st=Math.abs(Math.sin(pe*12.9)),Gt=1.1+st*.5;xe.compose(Ge(40.5+st*.3,pe,Gt/2),hn,new D(2.3,Gt,1.4+st*.4)),Al.setMatrixAt(da++,xe)}if(me)for(let pe=-70;pe<140&&da<200;pe+=2.1){let st=Math.abs(Math.sin(pe*17.3)),Gt=1.1+st*.5;xe.compose(Ge(-40.5-st*.3,pe,Gt/2),hn,new D(2.3,Gt,1.4+st*.4)),Al.setMatrixAt(da++,xe)}Al.count=da,de.add(Al);let v0=kt(2048,256,(pe,st,Gt)=>{let gn=(Ot,ln,On,Xi)=>{for(let ai of[-st,0,st])pe.fillStyle=Xi,pe.beginPath(),pe.arc(Ot+ai,ln,On,0,7),pe.fill()},Ii=(Ot,ln,On,Xi,ai,uh,pa)=>{let Li=Ot;for(let qi=0;qi<pa;qi++){let Lr=qi/pa*st,Qs=On+Math.random()*(Xi-On);Li+=(Math.random()-.5)*ln,Li=Math.max(Ot-ln*2,Math.min(Ot+ln*2,Li)),gn(Lr,Li+Qs,Qs,ai),pe.fillStyle=ai,pe.fillRect(Lr-Qs,Li+Qs,2*Qs,Gt),gn(Lr-Qs*.25,Li+Qs*.7,Qs*.55,uh)}};Ii(70,10,12,24,"#7fa596","rgba(150,185,165,.55)",150),Ii(112,12,10,22,"#3f6d43","rgba(110,160,90,.45)",190);for(let Ot=0;Ot<2600;Ot++){let ln=128+Math.random()*(Gt-128),On=6+Math.random()*11,Xi=(ln-128)/(Gt-128),ai=(.7+Math.random()*.45)*(1-.35*Xi);gn(Math.random()*st,ln,On,`rgb(${58*ai|0},${102*ai|0},${62*ai|0})`)}for(let Ot=0;Ot<140;Ot++){let ln=Math.random()*st;for(let On of[-st,0,st])pe.fillStyle="rgba(30,26,20,.5)",pe.fillRect(ln+On,205+Math.random()*20,2,Gt)}for(let Ot=0;Ot<26;Ot++){let ln=Math.random()*st,On=9+Math.random()*8,Xi=96+Math.random()*30;for(let ai of[-st,0,st])pe.fillStyle="#3a663f",pe.beginPath(),pe.ellipse(ln+ai,Xi,On*.7,On*2.1,0,0,7),pe.fill()}let Jn=pe.createLinearGradient(0,150,0,Gt);Jn.addColorStop(0,"rgba(40,70,42,0)"),Jn.addColorStop(1,"rgba(40,70,42,.55)"),pe.fillStyle=Jn,pe.globalCompositeOperation="source-atop",pe.fillRect(0,150,st,Gt-150),pe.globalCompositeOperation="source-over"},{repeat:[5,1]}),vl=new nn({map:v0,transparent:!0,opacity:.92,side:Pt,depthWrite:!1}),ip=new ke(new on(900,18),vl);ip.position.copy(Ge(200,45,8)),de.add(ip);let lh=new ke(new on(700,16),vl);lh.position.copy(Ge(60,-180,7)),lh.rotation.y=Math.PI/2,de.add(lh);let ch=new ke(new on(700,16),vl);if(ch.position.copy(Ge(60,262,7)),ch.rotation.y=Math.PI/2,de.add(ch),me){let pe=new ke(new on(900,18),vl);pe.position.copy(Ge(-200,45,8)),de.add(pe)}let sp=new ji(new Pn(.03,.03,1.2,5),new Ze({color:"#c8ccd0"}),74),x0=0;for(let pe=-80;pe<140;pe+=3)xe.compose(Ge(37.5,pe,.6),new $e,new D(1,1,1)),sp.setMatrixAt(x0++,xe);de.add(sp);let y0=new sr(new Kt().setFromPoints([Ge(37.5,-80,1.2),Ge(37.5,140,1.2)]),new ir({color:"#d8dce0",transparent:!0,opacity:.7}));de.add(y0);let xl=new ke(new _i(3,2,3),new Ze({color:"#1f5fd6",roughness:.8}));xl.position.copy(Ge(41.5,30,1)),xl.castShadow=!0,_.push(xl),de.add(xl);let hh=new ke(new Qr(2.4,1.2,4),new Ze({color:"#2a6ae0",roughness:.8}));hh.position.copy(Ge(41.5,30,2.6)),hh.rotation.y=Math.PI/4,de.add(hh)}let Qe=new wc("#c4d0e6","#1e3a22",.6);i.add(Qe);let Le=new cr("#fff4dc",1.7);Le.position.copy(Ge(66,-36,41)),Le.target.position.copy(Ge(0,20,0)),i.add(Le,Le.target),Le.castShadow=!0,Le.shadow.mapSize.set(2048,2048),Le.shadow.bias=-4e-4,Le.shadow.normalBias=.04;{let I=Le.shadow.camera;I.left=-50,I.right=50,I.top=48,I.bottom=-48,I.near=10,I.far=190,I.updateProjectionMatrix()}let Je=new cr("#eef0ff",1);Je.position.copy(Ge(-66,141,41)),Je.target.position.copy(Ge(0,30,0)),i.add(Je,Je.target);let et=new cr("#fff4dc",.55);et.position.copy(Ge(-66,-36,41)),et.target.position.copy(Ge(0,10,0)),i.add(et,et.target);for(let I of[Je,et]){I.shadow.mapSize.set(1536,1536),I.shadow.bias=-5e-4,I.shadow.normalBias=.04;let Y=I.shadow.camera;Y.left=-50,Y.right=50,Y.top=48,Y.bottom=-48,Y.near=10,Y.far=190,Y.updateProjectionMatrix()}let He={v:new D,M:new je,H:54},Lt=(I,Y)=>{let te=I.shadow.camera;te.position.copy(I.position),te.lookAt(I.target.position),te.updateMatrixWorld(!0),He.M.copy(te.matrixWorld).invert();let K=1e9,xe=-1e9,ze=Math.max(-6,Y-45),vt=Math.min(111,Y+45);for(let[St,hn,We]of[[-34,ze,0],[34,ze,0],[-34,vt,0],[34,vt,0],[-34,ze,3],[34,ze,3],[-34,vt,3],[34,vt,3]])He.v.copy(Ge(St,hn,We)).applyMatrix4(He.M),K=Math.min(K,He.v.y),xe=Math.max(xe,He.v.y);let mt=He.H/I.shadow.mapSize.y,Mt=Math.round((K+xe)/2/mt)*mt;te.bottom=Mt-He.H/2,te.top=Mt+He.H/2,te.updateProjectionMatrix()},Yt=I=>{for(let Y of[Le,Je,et])Y.castShadow&&Lt(Y,I)};i.fog=new dc("#0b0f18",90,420);let zt=QM(),fn={venue:"",wx:""},Bt=I=>{let Y=I.venue||"night",te=I.wx||"clear";if(Er(I.ta?I.ta[2].shirt:ri.h,I.td?I.td[2].shirt:ri.a,Y==="half"?.35:.93),Y===fn.venue&&te===fn.wx)return fn.exposure;Object.assign(fn,{venue:Y,wx:te});let K=XM(Y,te),xe=K.sky[1]||yf(K.sky[2],K.sky[0],.35);if(o.top.value.set(K.sky[0]),o.mid.value.set(xe),o.bot.value.set(K.sky[2]),o.uCl.value.set(...K.cl.slice(0,4)),o.uRelief.value=K.cl[4],o.uClLit.value.set(K.clLit),o.uClDark.value.set(K.clDark),o.uGlow.value.set(K.glow),o.uLampK.value.set(K.floods?K.rain?.3:.22:0,K.rain?10:18,1),o.uStars.value=K.stars?1:0,o.uSunOn.value=K.sun?1:0,o.uSunCol.value.set(K.sunCol),Je.castShadow=et.castShadow=K.floods&&_t.high,Z.visible=K.stands,de.visible=K.park,G.visible=K.floods,j.visible=!K.floods,Qe.color.set(K.hemi[0]),Qe.groundColor.set(K.hemi[1]),Qe.intensity=K.hemi[2],Le.color.set(K.key[0]),Le.intensity=K.key[1],Le.position.copy(Ge(...K.key[2])),Le.target.position.copy(Ge(...K.key[3])),Le.target.updateMatrixWorld(),Je.color.set(K.key2[0]),Je.intensity=K.key2[1],et.color.set(K.key3[0]),et.intensity=K.key3[1],i.fog.color.set(K.fog[0]),i.fog.near=K.fog[1],i.fog.far=K.fog[2],h.visible=K.sun,K.sun){let ze=Ge(...K.key[2]).sub(Ge(...K.key[3])).normalize();o.uSun.value.copy(ze),h.position.copy(ze.multiplyScalar(640)).add(new D(0,-40,0)),h.material.color.set(K.sunCol),h.scale.setScalar(te==="dusk"?220:140),u.position.copy(h.position),u.material.color.set(K.sunCol),u.scale.setScalar(te==="dusk"?640:420)}return u.visible=K.sun,g.color.set(K.grass),ig.value=K.park?.5:1,m.material.color.set(K.park?"#3a6e33":K.grass),M.roughness=K.wet?.6:1,g.roughness=K.wet?.8:.95,ng.value=K.spec,zt.visible=K.rain,Wa.uSunE.value.set(K.key[2][0]-K.key[3][0],K.key[2][1]-K.key[3][1],K.key[2][2]-K.key[3][2]).normalize(),Wa.uLit.value.set(K.night?1:0,K.rain&&!K.night?1:0,te==="dusk"&&!K.night?.62:.7),be.uRoof.value.set(K.night?.3:te==="dusk"?.42:K.rain?.55:.62,K.night?1.6:0),fn.rim=K.rim,fn.exposure=K.exposure},Xe=null,Ri=0,bt="",Qn=-1,Vs=I=>{bt=I,Qn=-1},Zn=(I,Y)=>{Y!=null&&Yt(Y),bt&&Qn<0&&(Qn=I);let te=bt?I-Qn:-1;if(Ie.U.uGoalT.value=bt==="goal"?te:-1,Ie.U.uMissT.value=bt==="miss"?te:-1,te>7&&(bt=""),I-ml>6&&(ml=I,ca++,$.offset.x=ca%5/5,Sr.forEach(K=>K.material=eo[(K.userData.i+ca)%5])),Xe&&I-Ri>.07&&(Xe.visible=!1,Xe=null),!Xe&&G.visible&&Z.visible&&Math.random()<.008){let K=yt[Math.floor(Math.random()*yt.length)];K&&(ri.full>=.9||K.ph.r<.4)&&(Xe=K,Xe.visible=!0,Ri=I)}zt.visible&&(zt.material.uniforms.t.value=I),Ie.U.uTime.value=I,o.uTime.value=I,ce.uTime.value=I,ce.uGoalT.value=Ie.U.uGoalT.value},Ws=ZM(r),_t={high:!0,sshadow:!0},Pi=(I,Y)=>{I.shadow.mapSize.x!==Y&&(I.shadow.mapSize.set(Y,Y),I.shadow.map&&(I.shadow.map.dispose(),I.shadow.map=null))},Rr=I=>{Object.assign(_t,I),Pi(Le,_t.high?(_t.mapPx||0)>=2400?4096:(_t.mapPx||0)>=900?3072:2048:1024),Je.castShadow=et.castShadow=G.visible&&_t.high,Ie.U.uMove.value=_t.high?1:0,P.visible=_t.high,jm.value=_t.high?1:0,Mf.value=_t.high?1:0,Ne(!!_t.high),I.sat!=null&&(_f.value=I.sat);for(let Y of Ws.bars.concat(_))Y.castShadow=_t.sshadow};return Bt(e),{group:r,goal:Ws,lights:R,recolor:dl,setVenue:Bt,tick:Zn,rain:zt,setFlashes:I=>{yt.length=0,yt.push(...I)},setGfx:Rr,key:Le,uSat:_f,blades:{on:Mf,k:tg},react:Vs,view:I=>{O.uViewH.value=I},get venue(){return fn.venue},get rim(){return fn.rim}}}function ZM(i){let e=new Ze({color:"#f8f8f8",roughness:.4}),t=.06,n=[],s=(x,P,_=t)=>{let T=Ge(...x),C=Ge(...P),y=T.distanceTo(C),v=new ke(new Pn(_,_,y,10),e);return v.position.copy(T).add(C).multiplyScalar(.5),v.quaternion.setFromUnitVectors(new D(0,1,0),C.clone().sub(T).normalize()),v.castShadow=v.receiveShadow=!0,i.add(v),n.push(v),v};s([-3.66,0,0],[-3.66,0,2.5]),s([3.66,0,0],[3.66,0,2.5]),s([-3.72,0,2.44],[3.72,0,2.44]),s([-3.66,-2,0],[-3.66,-1.6,2.2],.035),s([3.66,-2,0],[3.66,-1.6,2.2],.035),s([-3.66,-1.6,2.2],[3.66,-1.6,2.2],.03),s([-3.66,-2,0],[3.66,-2,0],.03),s([-3.66,0,2.44],[-3.66,-1.6,2.2],.03),s([3.66,0,2.44],[3.66,-1.6,2.2],.03);let r=[],o=[],a=(x,P)=>{r.push(x,P)},l=24,c=8,h=6,u=(x,P)=>[x,-2+.4*P,2.2*P];for(let x=0;x<=l;x++){let P=-3.66+7.32*x/l;for(let _=0;_<c;_++)a(u(P,_/c),u(P,(_+1)/c))}for(let x=0;x<=c;x++)for(let P=0;P<l;P++)a(u(-3.66+7.32*P/l,x/c),u(-3.66+7.32*(P+1)/l,x/c));let f=(x,P)=>[x,-1.6*P,2.44-.24*P];for(let x=0;x<=l;x++){let P=-3.66+7.32*x/l;for(let _=0;_<h;_++)a(f(P,_/h),f(P,(_+1)/h))}for(let x=1;x<h;x++)for(let P=0;P<l;P++)a(f(-3.66+7.32*P/l,x/h),f(-3.66+7.32*(P+1)/l,x/h));let d=6,g=8,A=(x,P,_)=>[x,-2*P+.4*P*_,_*(2.44-.24*P)];for(let x of[-3.66,3.66]){for(let P=1;P<=d;P++){let _=P/d;for(let T=0;T<g;T++)a(A(x,_,T/g),A(x,_,(T+1)/g))}for(let P=1;P<=g;P++){let _=P/g;for(let T=0;T<d;T++)a(A(x,T/d,_),A(x,(T+1)/d,_))}}let m=new Float32Array(r.length*3);r.forEach((x,P)=>{let _=Ge(...x);m[P*3]=_.x,m[P*3+1]=_.y,m[P*3+2]=_.z,o.push(x)});let p=new Kt;p.setAttribute("position",new en(m,3));let M=new Wr(p,new ir({color:"#ffffff",transparent:!0,opacity:.32,depthWrite:!1}));return i.add(M),{net:M,billow:(x,P,_)=>{let T=p.attributes.position.array;for(let C=0;C<o.length;C++){let y=o[C];if(y[1]>-1.59||y[1]<-2.01)continue;let v=x?x*Math.exp(-(((y[0]-P)/1.4)**2)-((y[2]-_)/1.1)**2):0,E=Ge(y[0],y[1]-v,y[2]);T[C*3]=E.x,T[C*3+1]=E.y,T[C*3+2]=E.z}p.attributes.position.needsUpdate=!0,M.material.opacity=x?.45:.32},bars:n}}var Dc=[1,1.25,1.5,2,2.5,3];function wf(i,e){let t=Math.max(0,Dc.filter(s=>s<=Math.max(1,e||1)+.01).length-1),n=Dc.findIndex(s=>Math.abs(s-(i||0))<.01);return n<0&&(n=Dc.indexOf(2)),n=Math.min(n,t),{i:n,top:t,cap:t,floor:0,lite:!1,n:0,t:0,skip:0,down:null,helped:!1,last:null,get pr(){return Dc[this.i]},tick(s){if(!(!(s>0)||s>1.2)){if(this.skip<1.5){this.skip+=s;return}this.n++,this.t+=s}},next(){let s=this.t>=2&&this.n>=6?this.n/this.t:null;if(this.n=0,this.t=0,this.skip=0,s==null)return!1;this.last=s;let r=this.i,o=this.lite;if(this.down){let a=this.down;if(this.down=null,s<a.fps*1.1)return this.i=a.from,this.floor=a.from,this.cap=a.cap,this.i!==r;this.helped=!0}return s<40&&this.i>this.floor?(this.down={from:this.i,fps:s,cap:this.cap},this.cap=this.i-1,this.i--):s<30&&this.i===0&&(this.helped||this.top===0)?this.lite=!0:s>=55&&this.i<this.cap&&this.i++,this.i!==r||this.lite!==o}}}var Xa=class extends Ds{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new If(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Qf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=hr.extractUrlBase(e);o=hr.resolveURL(c,this.path)}else o=hr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Oa(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cg){try{o[wt.KHR_BINARY_GLTF]=new Xf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[wt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new jf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case wt.KHR_MATERIALS_UNLIT:o[u]=new Rf;break;case wt.KHR_DRACO_MESH_COMPRESSION:o[u]=new qf(r,this.dracoLoader);break;case wt.KHR_TEXTURE_TRANSFORM:o[u]=new Yf;break;case wt.KHR_MESH_QUANTIZATION:o[u]=new $f;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function JM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cf=class{constructor(e){this.parser=e,this.name=wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ye(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],In);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new cr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Sc(h),c.distance=u;break;case"spot":c=new Ec(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ks(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Rf=class{constructor(){this.name=wt.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,n){let s=[];e.color=new ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],In),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,dn))}return Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(a,a)}return Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Df=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],In)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Nf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},kf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(a[0],a[1],a[2],In),Promise.all(r)}},Ff=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Uf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(a[0],a[1],a[2],In),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dn)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=wt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},zf=class{constructor(e){this.parser=e,this.name=wt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Gf=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vf=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wf=class{constructor(e){this.name=wt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Qf=class{constructor(e){this.name=wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Oi.TRIANGLES&&c.mode!==Oi.TRIANGLE_STRIP&&c.mode!==Oi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let A=new je,m=new D,p=new $e,M=new D(1,1,1),b=new ji(g.geometry,g.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&M.fromBufferAttribute(l.SCALE,x),b.setMatrixAt(x,A.compose(m,p,M));for(let x in l)if(x==="_COLOR_0"){let P=l[x];b.instanceColor=new bi(P.array,P.itemSize,P.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);tn.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},cg="glTF",Qa=12,rg={JSON:1313821514,BIN:5130562},Xf=class{constructor(e){this.name=wt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Qa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Qa,r=new DataView(e,Qa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===rg.JSON){let c=new Uint8Array(e,Qa+o,a);this.content=n.decode(c)}else if(l===rg.BIN){let c=Qa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Zf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Zf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Wo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let A=d.attributes[g],m=l[g];m!==void 0&&(A.normalized=m)}u(d)},a,c,In,f)})})}},Yf=class{constructor(){this.name=wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},$f=class{constructor(){this.name=wt.KHR_MESH_QUANTIZATION}},Bc=class extends or{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,A=g-c,m=-2*d+3*f,p=d-f,M=1-m,b=p-f+u;for(let x=0;x!==a;x++){let P=o[A+x+a],_=o[A+x+l]*h,T=o[g+x+a],C=o[g+x]*h;r[x]=M*P+b*_+m*T+p*C}return r}},jM=new $e,Kf=class extends Bc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return jM.fromArray(r).normalize().toArray(r),r}},Oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Wo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},og={9728:$n,9729:zn,9984:rf,9985:Ca,9986:_o,9987:Bi},ag={33071:Es,33648:Da,10497:Kn},Ef={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ur={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},e1={CUBICSPLINE:void 0,LINEAR:Do,STEP:Lo},Sf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function t1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ze({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:os})),i.DefaultMaterial}function Xr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ks(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function n1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function i1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function s1(i){let e,t=i.extensions&&i.extensions[wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tf(t.attributes):e=i.indices+":"+Tf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Tf(i.targets[n]);return e}function Tf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function r1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var o1=new je,jf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new JM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Bs(this.options.manager):this.textureLoader=new Tc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Oa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Xr(r,a,s),ks(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(hr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ef[s.type],a=Wo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new en(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Ef[s.type],c=Wo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,A,m;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(M);b||(A=new c(a,p*d,s.count*d/h),b=new Oo(A,d/h),t.cache.add(M,b)),m=new Vr(b,l,f%d/h,g)}else a===null?A=new c(s.count*l):A=new c(a,f,s.count*l),m=new en(A,l,g);if(s.sparse!==void 0){let p=Ef.SCALAR,M=Wo[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,P=new M(o[1],b,s.sparse.count*p),_=new c(o[2],x,s.sparse.count*l);a!==null&&(m=new en(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,C=P.length;T<C;T++){let y=P[T];if(m.setX(y,_[T*l]),l>=2&&m.setY(y,_[T*l+1]),l>=3&&m.setZ(y,_[T*l+2]),l>=4&&m.setW(y,_[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=og[f.magFilter]||zn,h.minFilter=og[f.minFilter]||Bi,h.wrapS=ag[f.wrapS]||Kn,h.wrapT=ag[f.wrapT]||Kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$n&&h.minFilter!==zn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(A){let m=new Rn(A);m.needsUpdate=!0,f(m)}),t.load(hr.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ks(u,o),u.userData.mimeType=o.mimeType||r1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[wt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[wt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[wt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ua,li.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ir,li.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ze}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[wt.KHR_MATERIALS_UNLIT]){let u=s[wt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ye(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],In),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,dn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Pt);let h=r.alphaMode||Sf.OPAQUE;if(h===Sf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Sf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==nn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==nn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==nn){let u=r.emissiveFactor;a.emissive=new ye().setRGB(u[0],u[1],u[2],In)}return r.emissiveTexture!==void 0&&o!==nn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dn)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ks(u,r),t.associations.set(u,{materials:e}),r.extensions&&Xr(s,u,r),u})}createUniqueName(e){let t=rn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return lg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=s1(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[wt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=lg(new Kt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?t1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let A=h[d],m=o[d],p,M=c[d];if(m.mode===Oi.TRIANGLES||m.mode===Oi.TRIANGLE_STRIP||m.mode===Oi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ho(A,M):new ke(A,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Oi.TRIANGLE_STRIP?p.geometry=Af(p.geometry,Rc):m.mode===Oi.TRIANGLE_FAN&&(p.geometry=Af(p.geometry,Ga));else if(m.mode===Oi.LINES)p=new Wr(A,M);else if(m.mode===Oi.LINE_STRIP)p=new sr(A,M);else if(m.mode===Oi.LINE_LOOP)p=new vc(A,M);else if(m.mode===Oi.POINTS)p=new xc(A,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&i1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ks(p,r),m.extensions&&Xr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Xr(s,u[0],r),u[0];let f=new jt;r.extensions&&Xr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xn(Om.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Fo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ks(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new je;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new mc(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],A=d.target,m=A.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;A.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(A))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],A=u[3],m=u[4],p=[];for(let M=0,b=f.length;M<b;M++){let x=f[M],P=d[M],_=g[M],T=A[M],C=m[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let y=n._createAnimationTracks(x,P,_,T,C);if(y)for(let v=0;v<y.length;v++)p.push(y[v])}return new bc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,o1)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Fa:c.length>1?h=new jt:c.length===1?h=c[0]:h=new tn,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ks(h,r),r.extensions&&Xr(n,h,r),r.matrix!==void 0){let u=new je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new jt;n.name&&(r.name=s.createUniqueName(n.name)),ks(r,n),n.extensions&&Xr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof li||f instanceof Rn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ur[r.path]===ur.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ur[r.path]){case ur.weights:c=Ps;break;case ur.rotation:c=Is;break;case ur.position:case ur.scale:c=Ls;break;default:switch(n.itemSize){case 1:c=Ps;break;case 2:case 3:default:c=Ls;break}break}let h=s.interpolation!==void 0?e1[s.interpolation]:Do,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+ur[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Is?Kf:Bc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function a1(i,e,t){let n=e.attributes,s=new ki;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=Jf(Wo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let A=Jf(Wo[f.componentType]);l.multiplyScalar(A)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new yi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function lg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Zf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Tt.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tt.workingColorSpace}" not supported.`),ks(i,e),a1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?n1(i,e.targets,t):i})}function hg(i){let e=new Map,t=new Map,n=i.clone();return ug(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ug(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ug(i.children[n],e.children[n],t)}var dg=["hipL","hipR","kneeL","kneeR","ankleL","ankleR","toeL","toeR","spine1","spine2","chest","neck","headTop","shL","shR","elbL","elbR","wrL","wrR","handL","handR"],pg={walk:{n:36,stride:1.408,v:1.261,ank:.0747,d:"AADbAwAAGACc/2kAHgCS/67/xv8J/kUA9AAl/sD/+P6F/CAAbwF5/L7/bP9Q/BwA7gGR/K//BwBxAAYAHADgAAgALABRAQEAIwCwAQAAPwBuAvf/KwCWAbkA+f91AT7/JQCFAAAB2P9NAFT/kwDg/xsBEACP/zb/ygCN/ykBLAAx/yj/AQDZA/z/FwCb/2gAHgCT/63/vP8K/kgA+AAo/sP/0/6V/CkAWQF2/Mn/Q/9Y/CEA2gGA/Lv/BwBxAAYAHADgAAkALABRAQEAJACwAQAAQABuAvf/KgCWAbkA+v91AT//JACFAAAB2P9NAFX/kgDg/x0BDgCP/zn/ygCN/ysBKAAw/yr/BgDZA/j/GACc/2kAHwCT/67/uP8M/ksA/QAr/sf/uf6k/DIAOQFy/M//If9c/CUAuwFr/Mn/BgBxAAYAGgDgAAkAKgBRAQIAIQCwAQEAPwBuAvj/KACWAboA9/91AT//IQCFAP8A1f9NAFb/jQDf/x0BBwCO/zr/wwCM/ywBIAAv/yz/CwDeA/X/GQCY/2UAIACW/6r/wf8G/ksA+gAs/sf/ov63/D0AHAFw/M//+/5f/CYAnQFa/NL/BgBxAAYAGQDgAAgAKABRAQAAHwCxAf//PgBuAvb/JgCXAbgA9f90AT7/HQCFAPoA1f9MAFT/hgDd/xgBBACM/zn/ugCJ/ycBGwAs/yv/EQDhA/L/GwCY/2QAIACX/6n/2/8B/k8A9gAr/sj/nv7N/EQA9wBu/NL/3v5k/CIAdAFN/Nj/BQBxAAYAFwDgAAgAJABSAQAAGwCxAf//OwBvAvb/IQCXAbgA8P90AT7/FQCEAPYA0v9MAFT/eQDZ/xQB//+M/zj/qgCD/yQBFQAr/yr/FQDlA+3/HQCW/2IAIQCZ/6f//f/7/VcA7gAo/sz/rP7f/EwA0ABs/Nn/zP5p/CYASwFF/OP/BABxAAcAFgDgAAgAIwBSAQEAGACxAQAAOABvAvj/HwCXAbkA7/91AT//DACDAPMA0v9MAFT/bQDW/xIBAACM/zj/nQB//yEBFwAs/yr/FADfA+r/HgCT/14AIQCc/6P/DwD3/V0A5wAo/tD/pv76/EoAsABu/OH///6j/DgAKgFC/Oz/BQBxAAcAFgDgAAgAIgBSAQEAFwCxAQEAOABvAvn/HACWAboA7/91AT//BACCAPEA1v9MAFD/YADS/w0BBQCN/zX/jgB6/xwBHQAt/yf/FQDpA+f/HwCS/1wAIACe/6L/PwD2/WUAzQAe/tP/yP4Q/UgAiABm/Of/Ev+v/CkAAQE3/PL/BABxAAcAFgDgAAcAIgBSAQIAFgCxAQIANwBvAvr/GQCUAbsA8f94AUD//v+AAO8A3P9OAE3/WADO/wkBDwCQ/zH/hQB1/xcBKQAw/yP/FADxA+X/IACS/1sAIACf/6D/eAD+/WwAuQAX/tX/Df8E/U8AYQBi/Or/JP+K/DIA2gAz/PP/BABxAAcAFgDgAAgAIgBSAQMAGACxAQMAOgBvAvz/GQCTAb0A9P95AUD/+/9+AOwA5P9PAEr/UQDK/wUBHQCS/y3/fABw/xEBOQAz/x7/EQD0A+P/IQCR/1oAIACg/6D/mwAG/m8AqAAS/tj/O//+/E4APgBh/O3/ZP+G/DwAtgAx/PX/BABxAAcAFgDgAAgAIQBSAQQAFwCxAQUAOwBuAv//FgCRAb4A9f96AUH/9f98AOgA6v9QAEf/RwDG/wEBKQCV/yn/cABr/w0BSQA4/xr/DgDzA+P/IQCR/1oAHwCg/5//uAAQ/m8AmAAN/tn/av/y/E4AGABi/O3/o/+B/EEAkQAy/PT/BABxAAYAFQDgAAcAIABSAQUAFgCxAQYAPABuAgAAEgCRAb8A9v97AUH/7v97AOMA8f9RAEL/PADD//oANwCZ/yT/YgBn/wYBWgA9/xT/CwDyA+P/IgCQ/1gAHwCh/57/1AAa/mwAhwAK/tj/pf/a/E8A9v9j/O7/8/92/EgAbwAz/PT/BABxAAYAFgDgAAcAIQBSAQUAFwCxAQcAPQBuAgIAEACPAb8A+f99AUH/6v95AOAA+P9SAD7/NADA//UARwCd/yD/WQBj/wABbgBD/xD/CADwA+T/IgCP/1cAHgCi/53/6AAj/mcAdAAG/tf/5v+//FEA0/9l/O7/QwBo/E4ASwA0/PL/BABxAAUAFgDgAAYAIQBSAQUAFwCxAQcAPgBuAgIADQCOAb8A/P9+AUH/4v94ANwA//9TADn/KgC+/+8AVwCj/xr/TgBg//kAhABM/wv/BQDvA+b/IwCO/1YAHACi/5z/9QAp/mEAXwAD/tT/IwCl/FUAsP9o/O3/jQBf/FYAKAA2/PD/BABxAAUAFgDgAAQAIgBSAQQAGACxAQYAPwBvAgMADQCNAb4A//9/AUD/3v94ANgABwBVADP/JAC8/+kAZwCo/xb/RwBe//IAlwBS/wf/AQDsA+f/IwCO/1UAGwCj/5z//QAs/lwASgAA/tP/agCN/FkAjf9r/Oz/3gBZ/F0ABQA5/O7/BQBxAAQAFwDgAAQAJABSAQQAGgCxAQcAQQBuAgMADgCNAb4AAwCAAUD/2v93ANUADwBWAC//HQC6/+QAdgCu/xL/PwBc/+sAqgBa/wP//v/qA+j/IgCN/1UAGgCj/5v/+wAr/lYALwD+/dH/tQB3/GAAaP9t/Ov/MAFX/GQA3/87/O3/BQBxAAQAGADgAAMAJQBSAQQAGwCxAQcAQgBuAgQADgCMAb4ABwCAAUD/1v93ANMAFQBXACz/FAC4/98AhAC0/w//MwBZ/+UAuwBi/wH//v/qA+r/IgCN/1QAGACj/5v/8gAl/lAAEgD9/c7/9gBs/GIARP9w/Or/dQFg/GMAuv87/Ov/BQBxAAQAGADgAAMAJQBSAQQAHACxAQcAQQBuAgQADQCMAb4ACACBAUD/0P94ANEAHQBYACn/DgC4/9wAkAC4/w3/LQBZ/+IAyQBn//7+/f/mA+z/IgCM/1MAFwCj/5r/7AAg/k0A+f///cv/MAFt/GAAIP92/Oj/rwF0/F4Alf8//Oj/BgBxAAQAGADgAAMAJgBSAQQAHACxAQYAQQBuAgQADQCMAb4ACQCBAT//zf94AM8AIwBYACf/BwC3/9kAmQC7/wr/JABX/98A1QBt//v+/v/jA+//IgCM/1MAFQCj/5r/5gAd/kwA5////cj/TwFx/FcA/f6A/OT/zAGF/FcAcP9F/OT/BgBxAAQAGADgAAIAJgBSAQMAHACxAQYAPwBvAgMADQCMAb0ACQCAAT7/y/95AMwAJABYACb/BQC4/9cAnAC9/wj/IgBY/90A2ABv//n+///fA/P/IQCM/1QAFgCj/5v/4wAc/kkA2/8A/sf/SAFu/E0A2f6Q/N3/xgF+/E4AR/9N/N//BgBxAAMAGADgAAIAJgBSAQMAHACxAQUAPwBvAgIADQCMAb0ACgCAAT7/yv95AMoAJwBYACb/+/+2/9QAoAC+/wf/FABU/9kA3QBw//j+AwDdA/f/IgCN/1QAGACj/5v/5QAd/kMA1/8B/sT/LAFp/EAAvP6j/NX/qwFv/D8AIv9U/Nr/BQBxAAMAFgDgAAIAIwBSAQIAGgCxAQQAOwBvAgAACQCNAbwACACAAT3/xv96AMgAJQBYACX/9f+2/9MAnQC8/wb/DQBU/9gA2gBv//b+CwDfA/3/IgCP/1cAGgCh/53/4gAe/kAA2f/+/cL/DwFn/DsAof65/M3/jAFa/C0A+P5b/Nb/AwBxAAMAEwDhAAEAHwBSAQEAEwCxAQMANQBvAv7/AwCOAbsABAB/ATz/w/96AMcAIgBXACb/7v+1/9IAlwC5/wX/BABS/9gA0QBr//T+EwDgAwEAIgCS/1oAHQCf/6D/3gAf/kIA8v/5/cD/7wBm/DkAm/7S/Mf/agFM/CYA1f5h/NH/AQBxAAMAEADhAAMAGQBTAQIADQCyAQQALwBvAv7//P+OAbsA/v9+ATz/v/95AMgAGgBVACr/6P+0/9QAigC1/wf//P9R/9sAwgBk//X+GADiAwUAIgCS/1sAHgCe/6H/2QAc/kIAFgD2/bv/yQBj/DMArP7o/MP/QgFH/CAAwP5r/Mz/AQBxAAMADgDhAAMAFwBTAQIACQCxAQQAKwBvAvz/+f+OAbsA+/9+AT3/vv95AMkAFABVAC7/6P+0/9kAfgCx/wn//f9R/+EAswBf//b+GgDmAwgAJQCW/14AHgCc/6P/ygAY/kEAQgD1/bj/oQBh/C0AyP78/MH/GgFC/BoAuv59/MP/AQBxAAMADwDhAAQAFwBTAQMACQCxAQUAKABwAvz/+/+OAbwA+f99AT7/v/95AMwADQBUADP/6/+1/94AcgCt/w7/AgBT/+cApQBZ//v+GQDoAwoAJACZ/2IAHwCZ/6f/ugAV/j8AbgD4/bn/eQBh/CgA6v4N/cb/8gBA/BcA3f6O/L//AABxAAMADgDhAAUAGABTAQQACgCxAQUAKABwAv3///+PAb4A9v99AT//yP95ANIACQBTADj/9f+1/+UAaACo/xT/DABT/+4AlwBS/wL/GQDrAwsAJACa/2MAIQCY/6j/qAAR/j0AlAAA/rj/UwBg/CQAE/8S/cz/zAA+/BUAG/+T/L7/AABxAAQADgDhAAYAFwBTAQQACgCxAQUAKABwAv3/AQCPAb0A8/98AT//zf96ANcABgBSADz/+/+2/+oAXgCj/xj/EwBU//QAigBM/wb/FwDuAwwAIwCa/2MAIgCY/6j/lQAL/joAtgAL/rj/LwBf/CIAQv8I/c//qAA7/BQAWf+M/MH/AABxAAQADgDhAAYAFwBTAQQACwCxAQUAKgBwAv3/AwCQAb0A8f97AT//1f96ANwAAABRAED/CgC5//MAUwCg/x3/JQBY//8AfABH/wv/EwDtAwwAJACa/2MAIQCZ/6j/iAAI/jgA1AAY/rr/DQBh/B8AeP/2/ND/hQA7/BUApv+A/MP/AABxAAQADwDhAAYAGABTAQQACwCxAQQALABvAvz/BgCRAb0A7v96AUD/3v97AOIA9/9QAET/GwC8//wARgCc/yL/OQBd/woBbQBC/xH/EADqAwwAIwCb/2QAIQCX/6n/dgAF/jcA7QAk/rv/6P9k/B0AtP/c/ND/YAA9/BQA+/9z/MP/AQBxAAQADwDhAAYAGABTAQMADACxAQMALQBvAvr/CQCSAbwA7f95AT//5P98AOgA8P9PAEb/JgDA/wEBPACZ/yX/RwBh/w4BYQA//xX/DADmAwwAIgCc/2UAIgCX/6r/ZgAD/jcAAQEv/rz/yf9o/BwA+P/B/NL/QQA//BQAUwBp/MH/AQBxAAUAEADhAAcAGwBSAQIADwCxAQIALwBvAvr/DwCTAbwA7f94AT//7/9+AO4A6/9OAEj/PADG/woBNACX/yn/YgBq/xgBWAA8/xn/CQDlAwsAIQCc/2YAIgCW/6v/TgAB/jgADgE2/rz/o/9r/BsAQQCk/NH/GwBC/BUAqQBd/Lr/AwBxAAUAEwDgAAcAHwBSAQIAEwCxAQIAMgBvAvr/FQCUAbsA7/94AT//+f+AAPQA5v9OAEv/TgDL/w8BLQCW/yz/eQBx/x0BUAA6/xz/BQDjAwoAHwCc/2cAIQCV/6z/NQAA/joAFAE6/r3/gv9u/BsAjgCM/M//+v9E/BYA/wBV/LP/BABxAAUAFQDgAAcAIQBSAQIAFwCxAQIANQBvAvn/GgCUAbsA8f93AT//AQCBAPkA4P9NAE3/XQDQ/xUBJQCV/y7/iwB4/yMBRwA4/x//AwDjAwkAHgCc/2gAHwCU/63/FwAA/jwAEQE4/r3/Yv9v/BoA3gB6/Mn/2f9E/BYAVAFQ/Kz/BABxAAUAFwDgAAcAJQBSAQEAGgCxAQAAOABvAvj/IACVAbkA8/92AT7/DgCDAPwA3P9NAE//bwDW/xgBIACU/zH/oAB//yYBQgA4/yH/AQDhAwYAHACb/2cAHQCU/6z/9/8B/j4ACAEz/r//O/9z/BsAJwF1/MT/sv9H/BgAowFb/Kr/BgBxAAUAGQDgAAcAKABRAQAAHwCxAQAAOwBvAvf/JACVAbkA9f92AT7/FgCEAP4A3P9NAFH/fgDa/xoBGwCS/zL/sQCF/ygBOgA1/yP/AADeAwQAGgCc/2kAHgCT/67/1/8G/kIA/QAr/sD/F/97/BwAWwF3/L//jf9L/BkA2wF//Kn/BgBxAAUAGgDgAAcAKgBRAQAAIACwAQAAPABvAvf/KACWAbkA9/91AT7/HgCFAP8A2/9NAFL/iQDd/xsBFQCQ/zT/vwCK/ykBMgAy/yX/"},jog:{n:36,stride:2.303,v:2.879,ank:.1009,d:"AAAPBAAAHwCc/2EAGQCQ/7D/t/8U/lIAsAAT/s7/Ff50/XEAuQBa/PT/8P37/FwAMgEf/O7/FwB5AP//PADvAPv/XQBnAez/XwDGAez/XgCHAuf/ZgCvAaUAMQCXATr/7f+rAO8AXv+9AGH/tABvALUALQB8AF3/GAFQAJgAlABbAFv//P//A///IACa/18AGgCR/6//1/8M/lUAsgAV/tH/Jv6e/XcAhABf/P//9v0o/WgA/wAn/Pf/GAB5AP//PwDuAPr/YQBmAev/YwDFAer/ZACGAub/ZwCvAaQANwCVATj/5f+vAO8Abv+yAFr/qgBlALsAPwB5AFv/DAFAAKIAqABcAFv/+f/uA/3/IgCZ/14AGwCT/63//v8G/lwAsQAW/tf/RP7C/XoARwBr/AUACv5Q/XEAwAAw/Pr/GQB5AP//QADuAPn/YwBlAen/ZQDEAej/ZwCFAuP/aACwAaIAOwCTATb/3P+0AOsAgP+kAFL/ngBdAMAAVAB1AFj//wAyAKsAvgBdAFv/9P/eA/z/IwCV/1gAGwCX/6j/KgAA/mYApwAY/tr/a/7f/XwAEAB6/AwALv5v/XQAhwA8/Pn/GwB4AP//RADtAPf/aQBkAeb/agDCAeT/bQCDAt//awCwAZ4ARQCQATL/1f+4AOQAmv+UAEb/lABVAMMAcABzAFT/8wAjALIA2wBiAFv/7P/UA/z/IACR/1QAGgCb/6P/XQAB/nQAkgAV/tn/nP7r/XoA2v+F/BAAYP57/XIATwBH/Pj/HQB4AP//SADrAPX/bgBiAeT/bwDBAd//cwCCAtr/bgCxAZoATQCMAS7/zf++ANoAt/+EADn/iABPAMQAjwBzAFD/5QAYALgA+wBqAFz/5//UA/3/HwCS/1UAGQCZ/6T/jQAN/n0AcgAL/tf/zf7n/XUAof+I/BEAmP5z/W4AFABH/PX/HgB4AP//SwDrAPb/cgBhAeT/dADAAd7/eACAAtj/bQCxAZoAVwCKAS3/v//FANQA1P94ADP/dwBPAMUArAB4AFL/0wAUAL4AGAF4AGL/4f/XA/3/HQCR/1QAGACa/6T/uAAc/oUASwAD/tb//P7W/XEAaP+L/BAA1P5d/WkA2P9F/PT/IAB3AP//TQDqAPX/dABgAeT/dgC/Ad//fACAAtb/ZgCyAZoAYgCIASz/rf/MAM4A5f9zADL/ZQBUAMMAuwCHAFb/wQAYAL4AJwGRAGj/3v/eA///HACP/1MAFwCb/6L/2QAq/ocAIAAB/tb/Jv+7/WkALP+T/A0AFP89/WIAl/9F/PT/IAB3AP7/TQDqAPT/dQBgAeT/dwC/Ad//fACAAtT/XQCzAZgAbACHASr/mv/TAMcA9P9xADH/UwBcAMAAyACWAFr/sAAhALwAMQGpAG//3v/sAwIAGwCO/1IAFwCc/6H/7wA2/oIA9/8B/tT/Tv+Q/WAA9v6c/AUAVP8R/VoAWv9C/PT/IAB3APz/TADqAPL/cwBhAeT/dQDAAd//ewCAAtL/UQC0AZcAdACHASn/hv/ZAL0A//9wAC//QABiALsAzwCjAF//nQAmALkANwG9AHf/4f//AwUAGACO/1IAGACc/6L//wBA/ncA0f8E/tD/gP9X/VYAyf6j/Pv/n//b/FIAHv86/PP/HwB3APv/SwDrAPD/cQBiAeP/cgDBAd7/eACBAtD/RwC0AZQAeACIASj/dP/eALEABgBwACz/LgBlALYA0gCrAGT/iwAoALgAOQHIAH//5v8QBAkAFwCO/1QAGgCb/6P/AwFE/nAAsP8J/sz/sP8g/U0ApP6q/PD/6P+s/EsA5P4y/O//HgB4APr/SADsAO//bQBjAeL/bADCAd7/cgCDAs//OwC2AZIAeACJASf/Y//iAKQACABxACf/HQBnALEA0gCtAGf/eQApALcAOAHKAIf/7f8dBAwAFQCP/1YAHACa/6X/AgFF/moAkP8R/sb/5v/r/EUAg/6y/OL/MgCE/EMAqv4w/OT/HAB4APn/RADtAO3/ZwBlAeH/ZgDEAdz/bACEAs3/MAC3AZAAdwCKASb/U//mAJgABgBzACP/DABoAK0AzwCsAGr/aAAqALcANAHJAI7/9P8pBA4AFACQ/1cAHQCZ/6b/+wBA/mYAdP8Z/sH/HwC7/EAAYv6+/NX/fQBi/D4Adf43/NX/GgB4APj/PwDuAO3/YABmAeL/XwDFAd7/ZwCGAs3/JAC3AY8AdACNASf/Q//pAJAAAgB2AB7/+/9rAKsAygCrAG7/VwAsALkALwHFAJb/+v8xBBEAEgCQ/1gAHQCY/6f/7wA6/mAAYv8g/r//XQCU/D8AP/7S/Mn/xgBM/DsAQ/5K/Mn/GAB5APj/PADvAO3/XABnAeL/WgDGAd//YgCHAs//HAC4AY8AdACNASf/OP/sAIoAAAB4ABn/8f9uAKsAyACnAHH/TQAvALsAKwG/AJ3///80BBEAEQCP/1cAHgCZ/6b/5QAz/lwAWf8l/r7/mAB7/EEAH/7t/L//CQE+/DwAH/5l/MD/GAB5APj/OwDvAO3/WwBoAeT/VwDHAeD/YACHAtH/FwC4AY8AdgCOASn/Mf/tAIkAAAB6ABX/7P9xAKwAxgCkAHX/SQAzAL0AKQG6AKX/AgAzBBIAEQCP/1YAHgCa/6X/3AAs/lkAW/8k/sD/wwBv/EIABP4M/bT/OgE9/EAAA/6E/Lv/GAB5APn/OgDvAO//WgBoAeb/VgDHAeP/XwCHAtP/FAC3AZEAdQCPASv/L//rAIoA//98ABL/6/9yAK4AwwCgAHj/SQA1AMAAJgGyAKz/BgAtBBIAEQCO/1YAHwCb/6X/1QAo/lkAaP8e/sT/1wBr/EMA9f0u/av/UAE+/EYA6v2n/Lv/FwB5APv/OQDwAPP/WQBpAer/VQDHAej/XQCIAtf/FAC3AZYAdACRAS//Lv/qAJAAAAB+ABL/7f90ALMAxACaAH7/TQA5AMUAJgGpALT/BwAhBBEAEgCP/1YAIQCb/6b/0wAn/lsAf/8W/sr/1QBq/EQA8v1U/af/TgE9/EMA2v3Q/Lv/FQB6AP3/NgDwAPb/WABpAe7/VgDIAez/XQCIAtz/FQC2AZsAcwCTATP/MP/oAJcA+/+BABb/8v91ALgAwQCSAIL/UwA8AMgAJAGbALj/CAAQBBAAFACR/1kAJQCa/6j/0wAp/mAAm/8M/s//vwBs/EMA+f2A/aX/NgE6/DsA0v3//Ln/FQB5AP7/OADwAPr/WABpAfP/VgDIAfL/XgCIAuL/FgCzAaIAcQCWATj/Nf/gAKMA9f+GABz/+v9zAL8AvACLAIf/XQA8AM0AIAGOALz/BwD8Aw4AFQCS/1oAJwCa/6n/1wAr/mUAvv8C/tL/kQBz/EIADv6q/av/BwFD/DEA3/0s/bn/FQB5AAAAOADwAP7/WABpAfn/VwDIAfn/YACIAur/GQCxAaoAbgCYAT7/PP/aALEA7/+JACT/BQB0AMcAuACBAIv/aQBBANEAHQF9AL//BgDoAw4AFgCV/10AKgCZ/6z/1QAr/mQA6P/6/c3/VgCA/DwAMP7R/a//zgBT/C0A+v1U/bX/FQB5AAIAOgDwAAIAWwBoAf3/WgDHAf3/YwCIAu7/IACvAbAAbACZAUL/S//RAL4A5f+OAC3/GQB0AMsAsAB0AI3/fwBFANEAFgFoAL3/AgDaAw8AFwCb/2MAKQCT/7L/wQAo/mEAGADw/cH/FgCM/DEAXf7o/bb/jwBf/C0AIv5s/bb/FgB5AAIAPADvAAYAYABnAQIAYADGAQQAaACHAvb/KwCsAbcAbgCaAUj/Zv/DAM4A3v+TADz/NgBvANEAqQBiAI//ngBFANMADwFJALj/+//RAw8AGgCd/2UAJgCR/7T/qQAf/lkATgDy/bX/2f+U/C0Akv7w/b3/UgBl/C4AV/51/bv/GAB5AAIAPwDuAAcAYwBnAQQAZQDFAQgAbQCGAvr/MgCoAbwAbgCdAUv/gf+yANsA0/+bAEf/UwBoANYAmwBTAI7/vABDANMA/wAvALH/8//NAxAAFwCc/2QAJACR/7P/jQAV/lUAgQD+/av/o/+Z/C0Axv7r/cP/GgBn/DAAlv5r/b//GQB5AAEAQQDuAAUAZgBmAQMAaADFAQcAcgCGAvv/OQCnAbwAbQCeAUr/m/+nAN8AxP+kAEz/bwBpANIAigBOAIf/2QBJAMwA7QAkAKX/7v/RAxAAGACc/2UAIgCQ/7P/awAN/lIArQAO/qb/af+f/CwA9v7U/cv/3v9m/DAA0/5Q/cn/GgB5AAIAQwDuAAYAaQBlAQIAawDEAQYAdQCFAvv/RQCnAbwAagCdAUn/tf+gAN4As/+rAEz/igBvAM0AdwBQAID/9QBXAMQA2QAiAJv/6f/bAxAAFwCc/2UAIQCP/7P/RgAI/k8A0AAg/qX/Nf+l/CwAJv+u/dH/pf9j/C0AF/8m/dL/GwB5AAIARQDtAAUAawBlAQAAbgDEAQMAdgCFAvn/UQCmAbsAYgCcAUj/yf+cANwAoP+xAEr/ngB3AMcAZQBUAHr/CQFlALwAxwAlAJL/6f/oAw8AFwCd/2UAIACP/7T/IQAH/k4A5wAt/qz/BP+u/C4AUv98/df/av9f/CoAW//0/Nr/GwB5AAIARADtAAUAaQBlAf7/bADEAQAAdACFAvf/WACnAboAVwCcAUf/1/+aAN0Ajf+4AEn/qwB/AMIAUQBZAHX/FQFyALQAswApAIv/7P/4Aw4AGQCd/2UAHwCP/7T/+/8I/k8A8wA2/rP/1P63/DIAgv9E/d3/Lv9a/CYAp//B/OL/GgB5AAMAQgDuAAUAZgBmAfz/aADFAf7/cACGAvT/XQCoAbkATACcAUf/3/+bAOAAeP+/AEv/sQCFAL4APABfAHH/GgF6AK4AngAvAIT/7P8IBAwAGgCb/2MAHACP/7L/4P8K/lIA+gA9/rz/s/69/DcAvP8K/eP/+v5S/CcA+f+R/On/GgB5AAMAQgDuAAUAZABmAfv/ZgDFAfz/bgCGAvL/YQCpAbcAQwCcAUf/5v+cAOUAaf/EAFD/tQCHALwALABhAG7/HQF9AKgAjgAwAH3/7/8WBAkAGgCa/2EAGQCQ/7D/x/8N/lQA9gA9/sH/m/7A/EEA+P/U/Ob/x/5I/DEATABp/Or/GwB5AAQAQQDuAAUAYgBmAfr/YgDFAfv/aQCGAvD/ZACrAbUAOwCaAUf/7P+fAOsAWv/IAFb/uQCIALsAHQBlAGz/IAF9AKIAfwAzAHf/9/8iBAgAGgCZ/2AAGACR/6//qP8U/lYA6wA3/sP/e/7J/EkANQCk/Ob/k/5L/DgAmgBK/Of/GwB5AAMAQADvAAMAXgBnAff/XADGAfj/YgCHAu7/YwCrAbIAMQCaAUb/7v+hAPMATP/NAFv/uACHALoADwBpAGr/HQF6AJ4AcAA3AHL/+/8sBAYAGwCZ/2AAFQCQ/6//lf8b/lgA3AAu/sb/Xf7Z/FAAdgCA/OT/Zv5b/DwA5wA1/OT/GAB5AAMAPADvAAMAWwBoAfb/WgDGAfb/XwCHAu3/ZACtAbAALgCaAUX/8P+lAPgASP/OAGD/uACHALoACwBtAGj/HAF4AJsAbQA8AGz///8yBAUAGgCa/2EAFACP/7H/i/8f/lgAyQAi/sr/Qf7x/FUArwBo/OP/R/5y/EAAKAEs/OH/GQB5AAIAPQDvAAEAWwBoAfT/WQDGAfX/XACHAuz/ZQCuAa4ALACZAUT/8/+nAPwARf/OAGX/uQCEALkACgByAGb/HAFzAJgAbQBEAGf///8yBAMAGgCb/2IAFACO/7L/h/8i/lkAuQAY/s3/KP4M/V4A1gBe/OT/MP6N/EwAVQEw/N3/GgB5AAIAPwDvAAAAXgBnAfL/XADGAfT/XQCHAuz/aQCuAawALQCYAUP/9v+pAPwAR//OAGn/uwCBALkADgB3AGb/HQFtAJcAcQBMAGX/AQArBAIAGwCc/2MAFgCN/7P/iv8i/lgAsAAS/s7/FP4s/WgA4ABb/Of/FP6t/FQAXwEv/N7/GAB5AAEAPADvAP7/XQBnAfD/XADGAfD/WwCHAuv/aQCuAakALQCYAUD/9f+qAPoAS//LAGj/uQB9ALcAFAB6AGP/HAFmAJUAeABSAGD/AAAgBAEAHQCc/2IAFwCO/7L/nP8c/lUArwAS/tD/D/5O/W8A1gBa/O3//v3R/FoAUwEo/OP/GAB5AAAAPQDvAP3/XgBnAe7/XgDGAe7/XQCHAur/aQCuAacAMACYAT3/8v+qAPUAVP/FAGb/uAB2ALYAIAB8AGH/GwFcAJcAhQBXAF7/"},run:{n:36,stride:2.905,v:4.1,ank:.0892,d:"AADmAwAAIACg/2UAGQCM/7X/of8g/l8A8wAx/s7/7f24/XEA/gB7/BEAmP1Z/WYAegFG/A0AGQB5AP7/QADuAPv/YQBmAe3/YwDFAe7/ZQCGAun/ZACvAaYAOgCVATr/IwCXAPMAXf/GAFz/4AC+AJMAGwBgAEf/PwHSAGMAegAtADz//f/aAwAAIwCg/2QAGwCO/7T/y/8U/mcA9QAz/tL/EP7O/XMAswCD/B4Avf1u/WoALQFL/BIAGwB4AP7/QwDtAPr/ZABlAez/ZwDEAe7/aQCFAun/ZQCuAaYAPwCVATn/HQCXAO4Acf+2AFj/4QCmAJUAMwBXAEX/QwGtAGgAlAAoADz/+f/OA/7/JQCd/2AAGwCQ/7D/+P8L/nEA7wAz/tn/Ov7d/XgAbwCS/CIA6v17/W8A5gBU/BIAHAB4AP7/RQDtAPr/ZwBlAe3/awDEAe7/bQCFAur/ZgCtAaYARACVATn/EgCXAOcAiv+lAFP/2wCMAJgAUQBQAEb/QAGHAHEAtAAlAD//8//FA/z/IgCX/1sAHACV/6v/LQAF/n4A2AAs/t7/b/7d/XsAJQCe/CYAJP53/XEAmgBc/BMAHQB4AP//SADsAPn/awBkAez/bwDDAe3/cQCEAuj/aQCsAaUASQCTATj/CACZAN0Apv+TAEr/0gB0AJsAcgBNAEb/OAFiAHkA2QAqAET/7P/AA/v/HQCV/1oAHACW/6n/ZgAM/ogAtwAf/uT/qv7T/XwA4P+j/CoAbv5j/XQAUQBd/BIAHgB4AP//SgDrAPn/bwBiAev/cwDBAev/dQCCAuj/bACsAaQAUACRATf//P+eANUAxf+EAEP/xABiAJ8AlwBUAEj/KAFDAIQAAAE8AEv/6P/CA/r/GwCV/1sAHgCW/6r/mAAb/o8AjQAQ/uf/4f6+/XoAmP+n/CwAuP5G/XgABgBc/BEAHwB3AP//TADrAPr/cgBiAez/dQDBAev/dwCCAuf/aQCtAaQAWACPATb/6v+lAM8A4P96AD7/rgBaAKMAtQBmAE3/EQE0AI0AIAFcAFT/5P/FA/r/GQCT/1oAGwCW/6n/wgAt/pMAWwAG/ub/F/+g/XUAUP+u/CoAA/8k/XoAuf9d/BAAIQB3AP//TgDqAPr/cwBiAe3/dgDBAez/eACCAuf/ZACtAaQAYACPATb/0v+uAM0A+f9zADv/lQBbAKYAzQB8AFT/9gAyAJIANgGAAGD/5P/PA/v/GgCS/1cAGQCY/6b/5AA//pEAJAAD/uP/Uv90/W8ACv+4/CQAWP/3/HcAa/9d/BEAIQB3AP7/TgDqAPj/dABiAe3/dgDBAe7/dgCCAuf/WgCtAaQAagCQATX/uP+4AMoADAByADr/egBgAKgA2QCYAFr/2wA1AJcAQAGrAGr/6P/cA/3/GwCQ/1UAFQCY/6X/+QBM/ogA7P8G/t3/if9C/WYAyP7D/BgArP/L/HAAHf9a/BAAIAB3APz/SwDrAPX/cABjAez/cgDCAe7/cACDAuf/TgCsAaIAbgCSATX/nf/BAMIAGABzADf/XQBmAKkA2wCyAF//vgA4AJwAPQHRAHP/7f/pA///GQCP/1QAFgCZ/6T/BQFW/n8Auv8P/tX/yf8N/V0Akf7P/AkABACh/GYA0/5Z/AwAHwB4APv/SQDsAPP/bABkAez/bQDDAe7/agCEAuf/QwCtAaAAcACTATT/hf/LALcAHQB0ADD/RABrAKkA1gDEAF//owA7AKEAMwHsAHf/9f/0AwEAGACP/1UAFwCZ/6X/CQFb/ngAiv8d/s3/CwDb/FQAZf7Z/PP/WQB+/FsAgf5V/Pr/HAB4APr/RADtAPL/ZQBmAev/ZQDFAe7/YgCGAuf/NQCuAZ4AbgCVATP/bf/VAKkAHQB3ACj/KgBvAKgAzADTAF//iAA8AKcAIwECAXv//f/9AwIAFQCQ/1YAGQCZ/6b/BgFc/nIAXP8z/sb/UgCx/E0AO/7q/N//sgBn/E8APf5i/Ob/GgB4APr/PwDuAPL/XwBoAe3/XgDHAfD/WwCHAuj/KgCuAZ4AbACYATX/Wf/dAJ4AHgB6AB3/EwB1AKkAwgDhAF//cABAAK4AEwEUAYD/BAAHBAIAEgCQ/1cAGgCY/6f//QBY/msAOP9I/r//mACR/EkAEv4E/c7/AwFZ/EQAA/59/Nn/GwB4APn/PwDvAPL/XABpAe7/WADHAfP/VQCIAur/IgCsAaAAagCaATf/Sv/jAJUAGgB/ABX/AQB5AKsAtADsAF7/XABEALYAAQEiAYP/CQAOBAIADwCP/1gAGwCY/6f/8gBS/mUAMP9P/r3/1gB+/EYA8P0m/b7/RgFT/D0A1v2h/Mz/HAB4APr/PwDvAPP/WwBpAfD/VQDHAfX/UQCIAu3/HgCrAaEAagCcATn/Qf/oAI8AGACDAAz/9v9+AK0AqwDwAF7/UQBIAL0A9QAmAYf/DQARBAEADgCO/1YAHACa/6b/5wBL/l0AOf9L/r///gB1/EAA2P1M/bD/cgFU/EEAsf3K/L3/GwB4APv/PgDvAPX/WgBpAfH/VADHAfb/TwCIAu//HACsAaIAawCbATr/QP/qAIsAEACGAAX/9P+AAK4AowDuAF7/TQBKAMAA7AAhAYr/EAAPBAEADQCN/1UAHQCa/6X/3wBH/lgAS/9C/sT/DQFx/DgAzf12/ab/gAFR/D4Alv35/Kv/GwB4AP3/PQDvAPf/WABpAfP/UgDIAfj/TQCIAvH/GgCsAaQAaACbATz/QP/oAIsAAQCLAAL/9P9+ALAAmgDmAF3/TgBJAMMA5gAUAYv/EgAKBAAADgCO/1YAHwCa/6b/2QBE/lcAY/82/sn/BQFt/DAAz/2h/Z//dwFM/C4Aiv0s/Z3/GQB5AP7/PADwAPr/WABqAfb/UgDIAfv/TgCIAvX/GgCtAaYAaACbAT7/Rf/jAJEA8/+SAAP/+v97ALMAlQDZAF//VABHAMQA5gD8AI3/FAABBP//EQCQ/1gAIQCa/6j/0QBA/lYAhP8m/sr/5wBm/CYA4f3K/Zr/VgE+/B0AjP1g/ZD/GAB5AP//OwDwAPz/WABpAfn/VADIAf//TwCJAvj/GwCsAaoAaQCdAUL/T//YAJwA5P+ZAAf/BwB0ALcAkgDJAGD/YwBCAMUA6QDgAI3/FADzA/3/FACR/1kAIwCa/6j/yQA9/lYArP8Z/sj/tABh/B8AAP7y/Zz/IwE6/BMAov2S/Y7/GAB5AAAAOwDwAAAAWQBpAf7/VgDIAQQAUgCIAv3/HQCqAbAAaQCfAUf/W//MAKoA1f+iAA//GABvALwAjAC4AGL/dwBBAMUA6ADCAIz/EwDmA/z/FQCS/1sAJQCZ/6r/vwA5/lUA2P8N/r//bABk/BkAKv4R/qL/2gA9/A4Ayf20/ZD/FwB5AAIAOwDwAAQAWgBpAQIAWQDIAQkAVgCIAgEAIwCpAbYAaACgAUz/cP+/ALgAyP+oABj/MgBsAL4AhwChAGP/lABDAMEA5gCdAIn/EADaA/z/FQCW/18AJQCV/67/qwA0/lIACAAC/q7/HgBt/BEAW/4k/qb/jABE/A4A+/3F/Zb/GAB5AAMAPADvAAgAXABpAQYAWwDHAQ0AWwCIAgUAKQCnAbwAZAChAU//if+wAMYAuP+uACT/UgBsAL4AewCGAGP/tgBKALoA3AByAIL/CgDSA/r/FACb/2UAIgCQ/7T/iQAs/lEAQAD9/Zr/0v91/A8Alf4l/q3/PQBK/BEAOP7C/aH/GQB5AAQAPQDvAAsAXABoAQsAXQDHARMAXwCIAgsAMACkAcMAXwCkAVX/p/+fANUAq/+1ADP/dABuAMAAbABsAGP/2wBVALYAzQBIAHz/AgDNA/r/FACc/2YAIgCP/7X/ZAAh/k8AegAF/or/iv97/BAA0P4a/rT/8/9L/BUAfP6v/a7/GgB5AAQAPwDuAAsAXwBoAQwAYADHARQAZACHAg0ANwCiAcYAXwClAVf/yP+RAN4Anv+9AD7/mAB3ALwAWwBZAGD/AAFpAKsAuQAnAHD//f/PA/z/EwCc/2YAIACO/7X/OAAY/k0ArAAU/n7/P/+C/A8ABf/+/br/pP9L/BUAxP6G/bP/GgB5AAMAPwDuAAsAYABoAQkAYQDHARIAZgCHAgsAPQCjAcQAWwCjAVT/5/+KAN8Aiv/GAEb/twCLALMAQwBTAFr/IAGLAJwAoAAZAGT/+v/VA/3/FQCc/2YAHgCO/7X/CgAT/ksA1gAn/nv/+v6N/A8AOf/U/b//V/9L/BIAEP9S/bn/GgB5AAMAPwDvAAkAXwBoAQYAYADHAQ0AZQCIAgkAQQClAcEAVACiAVH/AQCGAN8Adf/PAEz/zgCkAKoAKwBUAFb/NAGzAI8AhgAWAFz/+v/eA///EACh/2wAIgCK/7z/1v8Y/lEA9gAz/nr/uf6c/BEAav+i/cX/C/9N/A0AYv8a/b7/GAB5AAIAPADvAAkAXABoAQMAXQDHAQgAYgCIAgQARQCoAb4ASQCfAU3/FgCGAN4AYP/WAFD/2wC/AKIAFABVAFT/PgHcAIQAbwAUAFX/+v/nAwAAEwCh/2sAHwCK/7v/rf8d/lIADgFC/oT/hf6o/BMAo/9p/cn/xf5L/AcAu//k/MH/GAB5AAMAOgDvAAcAWQBpAf//WQDIAQMAXgCJAv7/SwCrAboAPgCdAUr/KACHAN4ATf/bAFX/5ADYAJwAAABXAFL/QgEAAXsAWgAWAFH//f/wA///FgCg/2kAHACL/7n/iP8j/lMAHgFO/pD/Wv6y/BoA5P8w/dL/fv5G/AoAGQCz/Mb/FgB5AAMANwDwAAcAVQBpAfz/VQDIAf//WgCJAvn/UACtAbcAMgCbAUj/NQCJAOEAOv/gAFv/5gDuAJkA7f9bAFL/PgEgAXUARwAYAE3/AQD5A///GACf/2gAGACL/7j/ZP8u/lQAJgFV/pr/Mf6//CIALgD4/NX/Of5M/BAAfACK/MX/FQB5AAMANADwAAUAUQBpAfj/TwDIAfr/VQCJAvX/UgCvAbIAJwCaAUb/PwCMAOYAKv/lAF//4wABAZUA3f9gAFH/NAE8AWwANwAdAEr/BgAFBAEAFwCe/2cAFQCK/7f/SP82/lYAIQFT/qL/C/7R/C0AegDE/Nb/BP5d/BkA3ABp/MT/FgB5AAIANADwAAMATgBpAfP/TADIAfT/UQCJAvD/VQCzAawAHgCVAUL/RQCRAOsAHP/mAGL/3QARAZAA0P9iAE//KQFQAWIAKgAgAEX/BwAMBAIAFgCe/2cAEwCK/7f/NP8+/lcAFwFL/qv/5f3r/DcAyACd/NL/1P14/CEAOQFW/MD/GAB5AAEANwDwAAAATwBpAe//SwDHAe7/UACIAuv/WAC1AaYAGwCSAT7/TQCVAPAAF//lAGT/2wAaAYwAzP9kAE3/IgFcAVoAJgAkAEL/CQAQBAMAFgCg/2kAEwCI/7r/KP9G/lkACwFA/rT/xv0K/UQADwGG/ND/qf2Y/CwAiQFR/L7/GQB5AAEAOQDwAP//UgBoAez/TQDGAez/UgCHAuj/XQC2AaMAHACQATz/TwCXAPQAGP/kAGf/2wAaAYkAzv9mAE3/IAFcAVMAKQAnAED/CgAOBAMAFwCi/2sAFACG/7z/J/9K/loA/QA0/r3/sf0q/VEAPQF8/NL/hv28/DUAvAFV/Lv/GQB5AP//OQDvAP7/UwBoAev/UADGAev/UgCHAub/XgC2AaIAHwCQATv/SACZAPcAHv/iAGn/2QATAYcA1f9nAEz/IQFQAVAAMQAqAD7/CwALBAMAFwCh/2oAFQCI/7v/NP9C/lgA8AAs/sT/qP1L/V0AUgF4/Nr/cf3h/D8A0QFY/MH/GQB5AP//OgDvAPz/VgBoAer/UwDGAen/VACHAuX/YAC1AaEAIwCRATn/PwCZAPYAJ//eAGj/2gAEAYYA3/9nAEv/JwE6AU4AOwArADz/CAADBAMAGQCg/2gAFwCK/7j/Uf81/lUA5QAo/sr/sf1v/WcASwF1/Or/b/0J/U4AygFQ/NT/GgB5AP7/PQDvAPv/WgBnAen/WADFAen/WQCGAuT/YQCzAaEAKgCRATj/NQCZAPQANf/XAGT/3ADxAIYA7/9kAEj/MAEcAU8ATAAqADr/BAD2AwIAHQCf/2UAGQCN/7X/dv8o/lcA6AAs/sz/yf2V/W0AMAF2/Pz/fv0y/VkArgFI/PL/GgB5AP7/PwDuAPr/XgBmAer/XwDFAer/YACGAuX/YwCyAaIAMwCTATf/LQCYAPIASP/PAGD/4gDYAIsABABhAEb/PAH4AFgAYgAqADn/"}},ed={};function fg(i){let e=pg[i];if(!e)return null;let t=Uint8Array.from(atob(e.d),o=>o.charCodeAt(0)),n=new DataView(t.buffer),s=dg.length+1,r=new Float32Array(e.n*s*3);for(let o=0,a=0;o<e.n;o++){let l=o*s*3;for(let c=0;c<3;c++)r[l+c]=n.getInt16(a+c*2,!0)/1e3;a+=6;for(let c=1;c<s;c++){for(let h=0;h<3;h++)r[l+c*3+h]=r[l+h]+n.getInt16(a+h*2,!0)/1e3;a+=6}}return ed[i]={n:e.n,F:r,NJ:s,stride:e.stride,v:e.v,ank:e.ank}}var Ei={joints:["pelvis",...dg],cycles:Object.keys(pg),cyc:i=>ed[i]||fg(i),cycle(i,e,t,n=1){let s=ed[i]||fg(i);if(!s)return null;e=(e%1+1)%1;let r=e*s.n,o=Math.floor(r)%s.n,a=(o+1)%s.n,l=r-Math.floor(r),c=s.NJ,h=s.F;t=t||{};for(let u=0;u<c;u++){let f=o*c*3+u*3,d=a*c*3+u*3,g=t[Ei.joints[u]]||(t[Ei.joints[u]]=[0,0,0]);for(let A=0;A<3;A++){let m=(h[f+A]*(1-l)+h[d+A]*l)*n;g[A]=n===1?m:g[A]+m}}return t}};var Us={uHC:{value:0},uRim:{value:0},uRimCol:{value:new ye("#d6e2ff")},uGround:{value:1}},c1=!0,h1=.8701,u1=!(typeof location<"u"&&/[?&]run=arms\b/.test(location.search)),Ln=Math.PI/180,nt=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),mg=(i,e,t)=>({x:i.x+(e.x-i.x)*t,y:i.y+(e.y-i.y)*t}),Ya=new URL(".",import.meta.url).href,td=null,nd=null;function Gc(i,e){let t=new Xa,n=s=>new Promise((r,o)=>t.load(Ya+s,r,void 0,o));return td=td||(async()=>{let s=new Bs,[r,o,a]=await Promise.all([n("human_m.glb"),s.loadAsync(Ya+"skinmask.png"),s.loadAsync(Ya+"skinmask2.png")]);for(let l of[o,a])l.colorSpace=Cn,l.flipY=!1,l.anisotropy=4;return{man:r,fem:null,mask:o,mask2:a,hairTex:L1()}})(),td.then(async s=>(i&&!s.fem&&(nd=nd||n("human_f.glb").catch(()=>null),s.fem=await nd),e&&(s.pro=await f1(),s.pro.mode=e==="one"?"one":"all"),s))}var Nc=["short01","short02","short04","afro01"],id=null;function f1(){return id=id||(async()=>{let i=new Xa,e=new Bs,t=g=>new Promise((A,m)=>i.load(Ya+"pro/"+g,A,void 0,m)),n=async(g,A)=>{let m=await e.loadAsync(Ya+"pro/"+g);return m.flipY=!1,m.colorSpace=Cn,m.anisotropy=8,A&&(m.wrapS=m.wrapT=Kn),m},s=g=>{let A=null;return g.scene.traverse(m=>{m.isMesh&&!A&&(A=m.geometry)}),A},[r,o,a,l,c,h,u,...f]=await Promise.all([n("skin_light.webp"),n("skin_dark.webp"),n("fabric.webp",!0),t("brow.glb"),t("lash.glb"),n("brow.webp"),n("lash.webp"),...Nc.map(g=>t("hair_"+g+".glb")),...Nc.map(g=>n("hair_"+g+".webp",!0))]),d={};return Nc.forEach((g,A)=>{d[g]={geo:s(f[A]),tex:f[Nc.length+A]}}),{skin:[r,o],fabric:a,brow:{geo:s(l),tex:h},lash:{geo:s(c),tex:u},hair:d,env:null,mode:"one"}})(),id}function Vc(i){let e=new Uo(i);e.compileEquirectangularShader();let t=s=>{let a=new Float32Array(131072),l=s?[[40,26],[-40,26],[140,26],[-140,26]]:[[55,48]];for(let u=0;u<128;u++)for(let f=0;f<256;f++){let d=(f/256-.5)*2*Math.PI,g=(.5-(u+.5)/128)*Math.PI,A;if(g>0){let p=Math.min(1,g/(Math.PI/2));A=s?[.014+.012*(1-p),.018+.014*(1-p),.034+.026*(1-p)]:[.26+.5*(1-p),.45+.4*(1-p),.9+.1*(1-p)]}else if(g>-6*Ln){let p=.7+.3*Math.sin(g*600);A=s?[.05*p,.05*p,.065*p]:[.3*p,.31*p,.35*p]}else{let M=1-.45*Math.min(1,-g/(Math.PI/2));A=s?[.06*M,.13*M,.05*M]:[.17*M,.34*M,.12*M]}for(let[p,M]of l){let b=p*Ln,x=M*Ln,P=Math.atan2(Math.sin(d-b),Math.cos(d-b)),_=Math.hypot(P*Math.cos(g),g-x),T=Math.exp(-(_*_)/(2*.028*.028))*(s?9:7),C=Math.exp(-_/.22)*(s?.25:.35);A=[A[0]+T+C,A[1]+T*.97+C*.95,A[2]+T*.9+C*.85]}let m=(u*256+f)*4;a[m]=A[0],a[m+1]=A[1],a[m+2]=A[2],a[m+3]=1}let c=new as(a,256,128,Gn,xi);c.mapping=La,c.colorSpace=In,c.needsUpdate=!0;let h=e.fromEquirectangular(c);return c.dispose(),h.texture},n={day:t(!1),night:t(!0)};return e.dispose(),n}var d1=/^(upperarm|lowerarm|hand|index|middle|pinky|ring|thumb)/,p1=/^(hand|index|middle|pinky|ring|thumb)/,kc=[["walk",1.261],["jog",2.879],["run",4.1]],gg={walk:[0,0,0],jog:[22,12,.02],run:[22,12,.02]};function m1(i){let e=i.replace(/_(l|r)$/,"");return e==="Head"||e==="neck_01"?8:/^spine|^clavicle/.test(e)?1:e==="upperarm"?2:e==="lowerarm"?3:p1.test(e)?9:e==="pelvis"?4:e==="thigh"?5:e==="calf"?6:e==="foot"||e==="ball"?7:1}function g1(i,e,t){if(e===2||e===3||e===9)return 0;let n=t.uCut.value,s=t.uHip.value,r=t.uNeck.value,o=t.uLong.value>.5,a=h=>Math.min(1,Math.max(0,h)),l=e===8?i.y<r+.012-Math.max(0,i.z)*.6?1:0:e===1||e===4?i.y>s+n.x?1:2:e===5?i.y>s-n.y||o?2:0:e===6?i.y<t.uAnkle.value+.06?4:i.y>t.uKnee.value-n.z&&!o?0:3:e===7?i.y<t.uAnkle.value+.06?4:3:1,c=l===1||l===6?.012:l===2?.009:l===3?.003:l===4||l===5?.006:0;return l===1&&(e===1||e===4)&&(c+=.006*a(1-(i.y-s-n.x)/.05)),l===2&&e===5&&(c+=.004*a(1-(i.y-(s-n.y))/.04)),l===1?c*a((r-.03-i.y)/.06):c}var Ag=`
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
  return 0.0; }`,A1=`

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
vec3 kitColorAA(int p){ vec3 c = kitColor(p); float d; int o = kitEdge(vRest, vGroup, p, d); if (o >= 0 && d < .5 * kPxW) c = mix(kitColor(o), c, .5 + d / kPxW); return c; }`,v1=`{ float rimN = pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 2.5);
  vec3 upV = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); rimN *= .45 + .55 * saturate(dot(geometryNormal, upV) * .6 + .5);
  reflectedLight.indirectDiffuse += uRim * rimN * uRimCol * (.4 + .6 * diffuseColor.rgb); }`,Oc=`
uniform float uGround; varying float vGY;`,_g=`
vGY = (modelMatrix * vec4(transformed, 1.0)).y;`,Mg=`{ float gh = max(vGY, 0.0); outgoingLight *= mix(1.0, mix(.38, 1.0, smoothstep(.004, .034, gh)) * mix(.78, 1.0, smoothstep(.03, .15, gh)), uGround); }
`;function vg(i,e){return i.onBeforeCompile=t=>{t.uniforms.uGround=Us.uGround,t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>"+Oc).replace("#include <project_vertex>","#include <project_vertex>"+_g),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+Oc).replace("#include <opaque_fragment>",Mg+"#include <opaque_fragment>")},i.customProgramCacheKey=()=>e,i}var xg="varying vec3 vRestN;",x1=`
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
  return normalize(abs(fDet) * surfNorm - sign(fDet) * (dh.x * R1 + dh.y * R2)); }`,y1=`
void RE_Direct_Pro(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight){
  RE_Direct_Physical(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  if (gSkin > 0.0){ float d = dot(geometryNormal, directLight.direction); float wrap = saturate((d + .55) / 1.55) - saturate(d);
    reflectedLight.directDiffuse += directLight.color * BRDF_Lambert(material.diffuseColor) * wrap * vec3(1.0, .42, .3) * .8 * gSkin; } }
#undef RE_Direct
#define RE_Direct RE_Direct_Pro`,_1="gSkin = kPart == 0 ? 1.0 : 0.0; if (kPart == 0) kc *= texture2D(uSkinD, vKUv).rgb * 2.0; else if (kPart != 4 && kPart != 5){ kc *= .86 + .28 * proFab(vRest, vRestN); kc *= 1.0 - .45 * proSeam(vRest, vRestN, int(vGroup + .5)); }",M1=`#include <normal_fragment_maps>
{ float ph = proHeight(kPart, vRest, vRestN, int(vGroup + .5)); normal = proNormal(-vViewPosition, normal, ph, faceDirection); }`,b1=()=>{let i=gt.lights_physical_fragment;for(let e of["material.sheenColor = sheenColor;","material.clearcoat = clearcoat;"])i.includes(e)||console.warn("pro: three changed",e);return i.replace("material.sheenColor = sheenColor;","material.sheenColor = (kPart == 1 || kPart == 2 || kPart == 3 || kPart == 6) ? sheenColor : vec3(0.0);").replace("material.clearcoat = clearcoat;","material.clearcoat = kPart == 4 ? clearcoat : 0.0;")},Uc=["#f1c7a5","#e0ac85","#c68863","#a0663f","#7a4a2a","#5b3620"];function w1(i,e){let t=(i.boot||"#111318").toLowerCase(),n=((i.num||0)*5+((i.skin||"#000000").charCodeAt(4)||0)+((i.hair||"#000000").charCodeAt(3)||0))%3;return e==="press"?{boot:t,sole:ls(t,"#000000",.4),acc:t}:t==="#111318"?{boot:"#15171b",sole:"#f4f4f2",acc:["#d8ff2e","#ff6a1a","#2fb7ff"][n]}:t==="#f2f2f2"?{boot:"#f4f4f2",sole:"#15171b",acc:["#ff3d9e","#2fb7ff","#d8ff2e"][n]}:t==="#ff4fa3"?{boot:"#ff3d9e",sole:"#f4f4f2",acc:["#15171b","#2a4cff","#d8ff2e"][n]}:t==="#29d3ff"?{boot:"#2a4cff",sole:"#f4f4f2",acc:["#ff2fa0","#d8ff2e","#ff6a1a"][n]}:t==="#ffb000"?{boot:"#ff8a1a",sole:"#15171b",acc:["#f4f4f2","#2a4cff","#d8ff2e"][n]}:t==="#7cf04f"?{boot:"#7cf04f",sole:"#15171b",acc:["#f4f4f2","#ff2fa0","#2a4cff"][n]}:{boot:t,sole:ls(t,"#000000",.4),acc:ls(t,"#ffffff",.5)}}function ls(i,e,t){let n=new ye(i),s=new ye(e);return"#"+n.lerp(s,t).getHexString()}var un=i=>new D(i[0],i[1],i[2]);function E1(i,e,t,n,s,r=.36,o=.4,a=.4){let l=.03333333333333333,c=Math.round((s-n)/l)+1,h=t.length,u=(_,T)=>1-nt(Math.abs(_)/T),f=t.map(_=>{let T=new Float64Array(c),C=new Float64Array(c);for(let y=0;y<c;y++){let v=i.at(_.p,n+y*l);T[y]=v.x,C[y]=v.y}return[T,C]}),d=[];for(let _=0;_<c;_++){let T=i.ballAt(e,n+_*l);d.push([T.x,T.y])}let g=Math.ceil(a/l),A=t.map((_,T)=>{let C=new Uint8Array(c),y=new Float64Array(c);for(let v=0;v<c;v++)C[v]=Math.hypot(f[T][0][v]-d[v][0],f[T][1][v]-d[v][1])<.9?1:0;for(let v=0;v<c;v++){let E=0;for(let U=Math.max(0,v-g);U<=Math.min(c-1,v+g);U++)C[U]&&(E=Math.max(E,u((U-v)*l,a)));let B=Math.min(c-1,v+1),N=Math.max(0,v-1),k=Math.hypot(f[T][0][B]-f[T][0][N],f[T][1][B]-f[T][1][N])/((B-N)*l);y[v]=(k+.4)*(1-E)+.01}return y}),m=Math.ceil(o/l),p=new Map;for(let _=0;_<h;_++)for(let T=_+1;T<h;T++){let C=null;for(let y=1;y<c;y++){let v=f[_][1][y]-f[T][1][y],E=f[_][0][y-1]-f[T][0][y-1],B=f[_][0][y]-f[T][0][y];Math.abs(v)<r&&Math.sign(E)!==Math.sign(B)&&Math.min(Math.abs(E),Math.abs(B))<r&&(C||(C=[])).push(y)}if(C){let y=new Uint8Array(c);for(let v of C)for(let E=Math.max(0,v-m);E<=Math.min(c-1,v+m);E++)y[E]=1;p.set(_*h+T,y)}}let M=t.map(()=>new Float64Array(c)),b=!1;for(let _=0;_<c;_++){let T=new Float64Array(h);for(let C=0;C<4;C++)for(let y=0;y<h;y++)for(let v=y+1;v<h;v++){let E=f[y][1][_]-f[v][1][_];if(Math.abs(E)>=r)continue;let B=Math.sqrt(r*r-E*E),N=f[y][0][_]-f[v][0][_],k=N+T[y]-T[v];if(Math.abs(k)>=B)continue;let U=p.get(y*h+v);if(U&&U[_])continue;let F=Math.abs(k)>1e-4?Math.sign(k):Math.sign(N)||1,V=B-Math.abs(k),O=A[y][_]/(A[y][_]+A[v][_]);T[y]+=F*V*O,T[v]-=F*V*(1-O),b=!0}for(let C=0;C<h;C++)M[C][_]=T[C]}if(!b)return null;let x=Math.ceil(o/l),P=M.map(_=>{let T=new Float32Array(c);for(let C=0;C<c;C++){let y=0,v=0;for(let E=Math.max(0,C-x);E<=Math.min(c-1,C+x);E++){let B=u((E-C)*l,o),N=_[E];N>0?y=Math.max(y,N*B):v=Math.max(v,-N*B)}T[C]=y-v}return T});return{t0:n,DT:l,n:c,off:P}}function S1(i,e,t){let n=Math.max(0,Math.min(i.n-1,(t-i.t0)/i.DT)),s=Math.min(i.n-2,Math.floor(n)),r=n-s,o=i.off[e];return o[s]+(o[s+1]-o[s])*r}var Qo=class{constructor(e,t,n,s){this.P=t,this.E=s,this.scene=new jt,e.add(this.scene),this.list=[],this.shared=new Set([n.mask,n.mask2,n.hairTex]),this.shadowTex=kt(64,64,h=>{let u=h.createRadialGradient(32,32,2,32,32,30);u.addColorStop(0,"rgba(0,0,0,.3)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,64,64)});let r=t.ta?t.ta[2]:s.KIT.att,o=t.td?t.td[2]:s.KIT.def,a=n.pro||null,l=t.vic?"victim":"receiver";if(this.pro=a,a){this.env=t.venue==="day"||t.venue==="park"?a.env.day:a.env.night;for(let h of Object.values(a.hair))this.shared.add(h.geo),this.shared.add(h.tex);for(let h of["brow","lash"])this.shared.add(a[h].geo),this.shared.add(a[h].tex);this.shared.add(a.fabric);for(let h of a.skin)this.shared.add(h);this.footTex=kt(64,32,h=>{h.scale(2,1);let u=h.createRadialGradient(16,16,1,16,16,16);u.addColorStop(0,"rgba(0,0,0,.86)"),u.addColorStop(.45,"rgba(0,0,0,.66)"),u.addColorStop(.75,"rgba(0,0,0,.22)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,32,32)})}let c=(h,u,f)=>{if(!h)return;let d=h.role||f;this.list.push(new Hc(this,h,h.kit||u,d,n,a&&(a.mode==="all"||d===l)?a:null))};t.defs.forEach((h,u)=>c(h,o,"def"+(u+1))),c(t.gk,s.KIT.gk,"gk"),t.atts.forEach((h,u)=>c(h,r,h===t.rec?"receiver":"att"+(u+1))),c(t.passer,r,"passer"),(t.extras||[]).forEach((h,u)=>c(h,r,t.pk?"kicker":"extra"+(u+1))),(t.officials||[]).forEach(h=>c(h,h.kit,"ar")),this.hdr=t.scene==="corner"||t.scene==="throwflick"||!!t.hdr;for(let h of[/^def/,/^(att|receiver|passer)/]){let u=this.list.find(f=>h.test(f.role));u&&(u.U.uCapt.value=1)}if(!s.moPose&&s.ballAt&&t.passer&&t.defs.length){let h=this.list.filter(u=>u.role!=="ar");try{this.sep=E1(s,t,h,-(t.before||2.4)-1,Math.max(t.stop||0,t.two?t.two.t2+1.4:0,2.6)+3.5),this.sep&&h.forEach((u,f)=>u.sepI=f)}catch(u){this.sep=null,this.sepErr=u.message}}}dispose(){let e=this.shared,t=new Set;this.scene.traverse(n=>{n.isSkinnedMesh&&n.name==="Eyes"&&t.add(n.geometry)}),this.scene.traverse(n=>{if(n.isMesh){n.geometry&&!t.has(n.geometry)&&!e.has(n.geometry)&&n.geometry.dispose();for(let s of[].concat(n.material||[])){for(let r of["map","bumpMap","roughnessMap"]){let o=s[r];o&&o!==this.shadowTex&&o!==this.footTex&&!e.has(o)&&o.dispose()}s.dispose()}}}),this.shadowTex.dispose(),this.footTex&&this.footTex.dispose(),this.scene.parent?.remove(this.scene),this.list=[]}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}update(e,t){let n=this._t==null?.016666666666666666:Math.max(0,Math.min(.1,(performance.now()-this._now)/1e3));this._t=e,this._now=performance.now();for(let s of this.list)s.update(e,n,t)}outlineCheck(e){let t=[];for(let n of this.list){let s=n.nearest(),r=this.E.leadPart(n.p,e);t.push({role:n.role,lead:r.n,leadY:r.y,rigY:s.y,rigPart:s.part,gap:s.y-r.y,rigZ:s.z,leadZ:r.z})}return t}},Hc=class{constructor(e,t,n,s,r,o){this.o=e,this.p=t,this.kit=n,this.role=s,this.E=e.E,this.P=e.P,this.mask=r.mask,this.mask2=r.mask2,this.hairTex=r.hairTex,this.pro=o||null,this.env=o?e.env:null;let a=t.fem&&r.fem?r.fem:r.man,l=a.userData;this.model=hg(a.scene),this.group=new jt,this.group.add(this.model),e.scene.add(this.group),this.bones={},this.model.traverse(d=>{d.isBone&&(this.bones[d.name]=d),d.isSkinnedMesh&&(d.frustumCulled=!1)});let c=Uc.indexOf(t.skin),h=this.eth={african:c<0?0:[0,0,.35,.7,1,1][c],asian:c>=0&&c<=2&&(t.num||0)%3===0?.9:0};this.J={};for(let[d,g]of Object.entries(l.joints)){let A=g.head.slice(),m=g.tail.slice();for(let p of["african","asian"]){let M=l.jointsMorph[p][d];for(let b=0;b<3;b++)A[b]+=h[p]*M.h[b],m[b]+=h[p]*M.t[b]}this.J[d]={head:A,tail:m,dir:un(m).sub(un(A)).normalize()}}if(this.J.eye=l.eye,this.J.mouth=l.mouth,this.J.top=l.top,h.african||h.asian){for(let[d,g]of Object.entries(this.bones)){let A=g.parent&&g.parent.isBone?this.J[g.parent.name].head:[0,0,0];g.position.set(this.J[d].head[0]-A[0],this.J[d].head[1]-A[1],this.J[d].head[2]-A[2])}this.model.updateMatrixWorld(!0),this.model.traverse(d=>{d.isSkinnedMesh&&(d.skeleton.boneInverses=d.skeleton.bones.map(g=>g.matrixWorld.clone().invert()),d.bind(d.skeleton,d.matrixWorld),d.morphTargetInfluences&&(d.morphTargetInfluences=[h.african,h.asian]))})}if(this.model.updateMatrixWorld(!0),this.paint(),this.face(),this.hands(),this.sc=1.748/l.top,this.model.scale.setScalar(this.sc),this.shadow=new ke(new on(1,1),new nn({map:e.shadowTex,transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.015,this.shadow.scale.set(1.1,.9,1),this.group.add(this.shadow),this.pro){this.shadow.material.opacity=.6,this.footSh={};for(let d of["l","r"]){let g=new ke(new on(1,1),new nn({map:e.footTex,transparent:!0,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=.012,g.scale.set(.34,.15,1),g.renderOrder=1,this.group.add(g),this.footSh[d]=g}}this.hdg=null,this.worldQ={},this.ph0=Math.random()*6.28,this.lift=0,this.look=0;let u=this.J,f=(d,g)=>un(u[g].head).sub(un(u[d].head)).length();if(this.legK=(f("thigh_l","calf_l")+f("calf_l","foot_l"))*this.sc/.94,this.applyPose(this.E.pose(0,0,1,0),0,1,0),this.model.updateMatrixWorld(!0),this.footOff=-this.lowest()+(this.role==="press"?0:.008),this.model.position.y=this.footOff,this.footSh){this.model.updateMatrixWorld(!0);let d=new D;this.bones.foot_l.getWorldPosition(d),this.group.worldToLocal(d),this.footRest=d.y}}lowest(){let e=this.J,t=this.sc,n=new D,s=9;for(let r of["ball_l","ball_r","foot_l","foot_r"]){let o=this.bones[r];o&&(o.getWorldPosition(n),this.group.worldToLocal(n),s=Math.min(s,n.y-(r.startsWith("ball")?e.ball_l.head[1]:e.foot_l.head[1])*t))}return s}paint(){let e=this.p,t=this.kit,n=t===this.E.KIT.gk||t===this.E.KIT.gk2,s=!!e.ls,r=t.trim||"#ffffff",o=this.J,a=e.hs||0,l=ls(t.shirt,t.trim&&t.trim!==t.shirt?t.trim:"#ffffff",.4),c=new D,h=e.skin||"#e0ac85",u=e.hair||"#1b1410",f={hoops:1,stripes:2,pin:3,sash:4},d=E=>({value:new ye(E)}),g=(E,B)=>{let N=new ye(E),k=new ye(B);return Math.abs(N.r-k.r)+Math.abs(N.g-k.g)+Math.abs(N.b-k.b)>.45},A=t.plain?t.shorts:g(r,t.shorts)?r:g(t.shirt,t.shorts)?t.shirt:"#ffffff",m=t.plain?t.socks:g(r,t.socks)?r:g(t.shirt,t.socks)?t.shirt:t.shorts;this.bootLk=w1(e,this.role);let p=this.role==="press"?0:(e.num||0)*31+(e.skin||"#000000").charCodeAt(1)*7+(e.hair||"#000000").charCodeAt(2)*3>>>0,M=this.role==="press"?[.05,.24,.06,.12]:[[.04,.05,.065][p%3],[.21,.24,.27][(p>>2)%3],[.03,.06,.1][(p>>4)%3],[.1,.12,.145][(p>>6)%3]],b=this.role==="press"?0:[-.004,0,.004,.008][(p>>8)%4];this.U={uShirt:d(t.shirt),uShirt2:d(t.shirt2||t.shirt),uShorts:d(t.shorts),uSocks:d(t.socks),uShortsTrim:d(A),uSockTrim:d(m),uBoot:d(this.bootLk.boot),uSole:d(this.bootLk.sole),uBootAcc:d(this.bootLk.acc),uFootY:{value:0},uHeelZ:{value:-.05},uToeZ:{value:.2},uFootX:{value:.09},uCut:{value:new Ct(...M)},uArmW:{value:b},uCapt:{value:0},uSkin:d(h),uHair:d(u),uTrim:d(r),uBand:d(l),uGlove:d("#f2f2f2"),uLip:d(ls(h,"#7a2a2a",.4)),uScalp:d(a===1?ls(u,h,.5):ls(u,"#000000",.12)),uScalpW:{value:this.pro?e.fem&&a>=3?1:.4:1},uBrow:d(ls(u,h,.22)),uBrowW:{value:this.pro?.3:e.fem?.88:.95},uBrowT:{value:e.fem?.3:.12},uHairH:{value:this.pro?0:a===1?.0015:.004},uMask2:{value:this.mask2},uBeard:d(ls(u,h,.45)),uBeardW:{value:!e.fem&&((e.num||0)*7+(e.skin||"").charCodeAt(3))%4===0?.35:0},uPat:{value:f[t.pat]||0},uLs:{value:s?1:0},uGk:{value:n?1:0},uLong:{value:t.long?1:0},uHip:{value:o.thigh_l.head[1]},uKnee:{value:o.calf_l.head[1]},uAnkle:{value:o.foot_l.head[1]},uNeck:{value:o.neck_01.head[1]},uHipX:{value:o.thigh_l.head[0]},uHipZ:{value:o.thigh_l.head[2]},uTorZ:{value:o.spine_03.head[2]},uSh:{value:un(o.upperarm_l.head)},uArm:{value:o.upperarm_l.dir.clone()},uMask:{value:this.mask},uSkinD:{value:this.pro?this.pro.skin[Uc.indexOf(h)>=3?1:0]:null},uFab:{value:this.pro?this.pro.fabric:null},uCalfX:{value:Math.abs(o.calf_l.head[0])},uCalfZ:{value:o.calf_l.head[2]},uNeckZ:{value:o.neck_01.head[2]},uSkinBump:{value:.0025},uLipW:{value:this.pro?.5:1},uHC:Us.uHC,uRim:Us.uRim,uRimCol:Us.uRimCol,uGround:Us.uGround},this.pro&&e.fem&&a>=3&&this.U.uScalp.value.multiplyScalar(1.8);let x=o.neck_01.head[1],P=o.thigh_l.head[1],_=this.depth={chest:-9,chestLo:-9,back:9,thigh:-9},T=[],C={y:9,z0:9,z1:-9,x:0,n:0};this.parts=[],this.model.traverse(E=>{if(!E.isSkinnedMesh)return;if(E.castShadow=E.receiveShadow=!0,E.name==="Eyes"){E.castShadow=!1;let Z=E.material=E.material.clone();Z.roughness=this.pro?.12:.25,Z.metalness=0,this.env&&(Z.envMap=this.env,Z.envMapIntensity=.8);let me={value:new ye(this.irisColor())};Z.onBeforeCompile=oe=>{oe.uniforms.uIris=me,oe.fragmentShader=oe.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uIris;`).replace("#include <color_fragment>",`#include <color_fragment>
{ float ir = smoothstep(.06, .25, (diffuseColor.r - diffuseColor.b) / max(diffuseColor.r, .02)); float lum = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, uIris * (lum / .22), ir); }`)},Z.customProgramCacheKey=()=>"iris3d";return}E.userData.caster=!0,E.geometry=E.geometry.clone(),E.skeleton.update();let B=!!this.pro,N=B?new ti({roughness:.62,metalness:0,vertexColors:!0,sheen:.08,sheenRoughness:.6,sheenColor:new ye("#ffffff"),clearcoat:.7,clearcoatRoughness:.22,envMap:this.env,envMapIntensity:this.P.venue==="day"||this.P.venue==="park"?.35:.6}):new Ze({roughness:.62,metalness:0,vertexColors:!0}),k=this.U,U=`kPxW = max(max(length(dFdx(vRest)), length(dFdy(vRest))), 1e-5);
int kPart = kitPart(vRest, vGroup); vec3 kc = kitColorAA(kPart);
if (kPart == 0){ vec4 mk = texture2D(uMask, vKUv); vec3 m2 = texture2D(uMask2, vKUv).rgb; kc = mix(kc, uBeard, m2.r * uBeardW); kc = mix(kc, uLip, mk.g); kc = mix(kc, uBrow, smoothstep(uBrowT, uBrowT + .4, mk.b) * uBrowW); kc = mix(kc, uScalp, mk.r * uScalpW); kc *= (1.0 - .14 * mk.a) * (1.0 - .55 * m2.g) * vColor.rgb; }
diffuseColor.rgb *= kc;`;N.onBeforeCompile=Z=>{Object.assign(Z.uniforms,k),Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest; attribute float aGroup;`+Ag+Oc+(B?xg:"")).replace("#include <project_vertex>","#include <project_vertex>"+_g).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf) * .75; if (k > 0.0){ float cx = sign(aRest.x) * uFootX; objectNormal = normalize(mix(objectNormal, normalize(vec3((aRest.x - cx) * 7.0, 1.0, (zf - .74) * 3.0)), k)); } }`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = aRest; vGroup = aGroup; vKUv = uv;`+(B?" vRestN = normal;":"")+`
if (int(aGroup + .5) == 7){ float zf = clamp((aRest.z - uHeelZ) / max(uToeZ - uHeelZ, .01), 0.0, 1.0), k = smoothstep(.66, .84, zf); float cx = sign(aRest.x) * uFootX; transformed.x -= (aRest.x - cx) * .3 * k; }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
int kp = kitPart(aRest, aGroup); float kth = kitThick(kp) + kitFlare(kp, aRest, aGroup);
if (int(aGroup + .5) == 2 || int(aGroup + .5) == 3) kth += uArmW;
if (kp == 1) kth *= clamp((uNeck - .03 - aRest.y) / .06, 0.0, 1.0);
if (kp == 0 && int(aGroup + .5) == 8) kth += uHairH * texture2D(uMask, uv).r;
transformed += objectNormal * kth;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>","#include <common>"+Ag+A1+Oc+(B?xg+x1:"")).replace("#include <opaque_fragment>",Mg+"#include <opaque_fragment>").replace("#include <color_fragment>",B?U.replace("vec3 kc = kitColorAA(kPart);","vec3 kc = kitColorAA(kPart); "+_1).replace("kc = mix(kc, uLip, mk.g);","kc = mix(kc, uLip, mk.g * uLipW);"):U).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(B?"if (kPart == 0) roughnessFactor = .46; else if (kPart == 4) roughnessFactor = .34; else roughnessFactor = .74;":"if (kPart == 0) roughnessFactor = .5; else if (kPart == 4) roughnessFactor = .3;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+v1),B&&(Z.fragmentShader=Z.fragmentShader.replace("#include <normal_fragment_maps>",M1).replace("#include <lights_physical_pars_fragment>","#include <lights_physical_pars_fragment>"+y1).replace("#include <lights_physical_fragment>",b1()))},N.customProgramCacheKey=()=>B?"kit3dpro4":"kit3d4",E.material=N;let F=E.geometry,V=F.attributes.skinIndex,O=F.attributes.skinWeight,Q=F.attributes.position.count,X=new Float32Array(Q*3),ce=new Float32Array(Q),ve=new Uint8Array(Q),Be=new Float32Array(Q),J=E.skeleton.bones;for(let Z=0;Z<Q;Z++){let me=0,oe=-1;for(let qe=0;qe<4;qe++){let At=O.getComponent(Z,qe);At>oe&&(oe=At,me=V.getComponent(Z,qe))}E.getVertexPosition(Z,c);let ge=J[me].name,Ee=m1(ge);X[Z*3]=c.x,X[Z*3+1]=c.y,X[Z*3+2]=c.z,ce[Z]=Ee,ve[Z]=d1.test(ge)?1:0,Be[Z]=g1(c,Ee,k),(Ee===1||Ee===4)&&(Math.abs(c.x-.062)<.03&&c.y>x-.115&&c.y<x-.065&&(_.chest=Math.max(_.chest,c.z)),Math.abs(c.x)<.09&&c.y>x-.31&&c.y<x-.24&&(_.chestLo=Math.max(_.chestLo,c.z)),Math.abs(c.x)<.1&&c.y>x-.27&&c.y<x-.08&&(_.back=Math.min(_.back,c.z))),Ee===5&&c.x<-.05&&c.x>-.13&&c.y>P-.09&&c.y<P+.01&&(_.thigh=Math.max(_.thigh,c.z)),Ee===7&&(C.y=Math.min(C.y,c.y),C.z0=Math.min(C.z0,c.z),C.z1=Math.max(C.z1,c.z),C.x+=Math.abs(c.x),C.n++),ge==="Head"&&T.push([c.x,c.y,c.z])}F.setAttribute("aRest",new en(X,3)),F.setAttribute("aGroup",new en(ce,1)),this.parts.push({mesh:E,arm:ve,cloth:Be})}),_.chest>-9&&_.back<9&&(this.U.uTorZ.value=(_.chest+_.back)/2),this.fb=C,C.n&&(this.U.uFootY.value=C.y,this.U.uHeelZ.value=C.z0,this.U.uToeZ.value=C.z1,this.U.uFootX.value=C.x/C.n);let y=Math.max(...T.map(E=>E[1])),v=(E,B=.03)=>{let N={front:-9,back:9,half:0};for(let[k,U,F]of T)Math.abs(U-(y-E))>.012||(N.back=Math.min(N.back,F),N.half=Math.max(N.half,Math.abs(k)),Math.abs(k)<B&&(N.front=Math.max(N.front,F)));return N};this.head={top:y,skull:v(.04),skull2:v(.07),mid:v(y-o.eye[1],.1)}}pin(e,t,n,s){let r=this.bones[e];if(!r)return;let o=new je().copy(r.matrixWorld).invert(),a=new $e;return r.getWorldQuaternion(a),t.position.copy(n).applyMatrix4(o),t.quaternion.copy(a).invert(),s&&t.quaternion.multiply(s),r.add(t),t}irisColor(){let e=this.p,t=Uc.indexOf(e.skin),n=((e.num||0)*13+(e.hair||"").charCodeAt(2))%5;return t>=3||t<0?["#3a2314","#4a2a16","#2d1a0e","#4a2a16","#5a3a1a"][n]:["#5a3a1a","#6b4b20","#5d7a8a","#4e7a5a","#3a2314"][n]}face(){let e=this.p,t=this.kit,n=e.skin||"#e0ac85",s=e.hair||"#1b1410",r=e.hs||0,o=t.trim||"#ffffff",a=(Q,X,ce)=>new D(Q,X,ce),l=this.J,c=this.head,h=c.top,u=l.eye[1],f=(c.mid.front+c.mid.back)/2,d=Math.max(c.skull.half,c.skull2.half)+.003,g=h-u+.002,A=(c.mid.front-c.mid.back)/2+.002,m=new Ze({color:s,map:this.hairTex,bumpMap:this.hairTex,bumpScale:.0025,roughness:.8,vertexColors:!0}),p=Math.acos(Math.min(.95,.062/g))/Ln,M=74,b=112,x=this.pro?new Ze({color:new ye(s).multiplyScalar(3.2*.72/(this.hairTex.userData.mean||.8)),map:this.hairTex,bumpMap:this.hairTex,bumpScale:.0015,roughness:.68,vertexColors:!0,envMap:this.env,envMapIntensity:.4}):null,P=(Q,X=p,ce=b,ve=M,Be=m)=>{let J=new ke(I1(d,g,A,Q,X*Ln,ve*Ln,ce*Ln,e.num||1),Be);return J.castShadow=!0,J.userData.caster=!0,this.pin("Head",J,a(0,u,f))},_=(Q,X)=>.009*(1-nt((X-.35)/.65))+.0015*Math.max(0,Math.cos(Q))*(1-nt(X/.3))+.0015,T=(Q,X)=>.007*(1-nt((X-.7)/.3))+.0015,C=e.fem&&r>=3;this.pro?(this.proFace(a(0,u,f),A,d,g,C),C&&(this.sleek=P(T,p,r===3?100:128,r===3?70:76,x))):r===2?(this.hairBig=P((Q,X)=>.034*(1-nt((X-.75)/.25))+.003,60,118,80),this.hairR=A+.034):r===0?P(_):r===3?P(e.fem?T:_,p,100,70):(r===4||r===5)&&P(T,p,128,76);let y=Q=>{let X=Q.attributes.position.count;return Q.setAttribute("color",new ut(new Float32Array(X*3).fill(1),3)),Q},v=(Q,X,ce=1)=>{let ve=y(new es(Q,14,10));ve.scale(1,ce,1);let Be=new ke(ve,x||m);return Be.castShadow=!0,Be.userData.caster=!0,this.pin("Head",Be,X)};if(this.knots=[],r===3){let Q=v(.028,a(0,h+.012,f-.035),.8);Q&&this.knots.push({m:Q,base:Q.position.clone(),k:.35})}if(r===5){let Q=v(.036,a(0,h-.045,c.mid.back-.015),.85);Q&&this.knots.push({m:Q,base:Q.position.clone(),k:.45})}if(r===4){this.tailPin=this.pin("Head",new tn,a(0,h-.075,c.mid.back+.002)),this.tailRest=new D(0,-Math.cos(.4),-Math.sin(.4));let Q=x||m;this.tail=[0,1].map(X=>{let ve=new ke(D1(X,.085),Q);return ve.castShadow=!0,ve.userData.caster=!0,ve.userData.len=.085,this.o.scene.add(ve),ve}),this.pin("Head",new ke(new _c(.0125,.0042,6,18),new Ze({color:"#16161a",roughness:.45})),a(0,h-.075,c.mid.back+.002),new $e().setFromAxisAngle(new D(1,0,0),Math.PI/2+.25))}let E=this.depth,B=String(e.num||0),N='Oswald, Impact, "Arial Narrow", sans-serif',k=l.neck_01.head[1],U=l.thigh_l.head[1],F=(Q,X,ce,ve)=>{Q.font="700 "+ce+"px "+N;let Be=Q.measureText(X).width;Be>ve&&(Q.font="700 "+Math.floor(ce*ve/Be)+"px "+N)},V=Q=>kt(128,160,(X,ce,ve)=>{X.fillStyle=o,F(X,Q,136,112),X.textAlign="center",X.textBaseline="middle",X.fillText(Q,ce/2,ve/2+6)}),O=(Q,X,ce,ve,Be,J)=>{let Z=new ke(new on(Q,X),new Ze({map:ce,transparent:!0,roughness:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return Z.renderOrder=1,this.pin(ve,Z,Be,J)};if(e.num&&!t.plain&&E.back<9&&O(.2,.25,V(B),"spine_03",a(0,k-.195,E.back-.016),new $e().setFromAxisAngle(new D(0,1,0),Math.PI)),this.fb&&this.fb.n&&this.role!=="press"){let Q=this.fb,X=vg(new Ze({color:this.bootLk.acc,roughness:.4}),"ground1"),ce=l.ball_l.head[2],ve=[[.03,.016,.012],[.13,.024,.012],[.165,.03,.012],[.2,.022,.011]];this.studs=[];for(let[Be,J]of[["l",1],["r",-1]]){let Z=J*Q.x/Q.n,me={foot:[],ball:[]};for(let[oe,ge,Ee]of ve)for(let qe of[-1,1]){let At=new Qr(.0065,Ee,6);At.rotateX(Math.PI);let rt=Q.z0+oe;At.translate(Z+qe*ge,Q.y-Ee/2+.003,rt),(rt>ce-.01?me.ball:me.foot).push(At)}for(let[oe,ge]of[["foot_"+Be,me.foot],["ball_"+Be,me.ball]]){if(!ge.length)continue;let Ee=new ke(Ns(ge),X);Ee.castShadow=!1,Ee.userData.caster=!1;let qe=this.pin(oe,Ee,a(0,0,0));qe&&this.studs.push(qe)}}}if(E.chest>-9&&!t.plain){let Q=new ke(new rr(.026,18),new Ze({color:o,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}));this.pin("spine_03",Q,a(.062,k-.09,E.chest+.014));let X=new ke(new rr(.015,14),new Ze({color:t.shirt2||t.shirt,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3}));this.pin("spine_03",X,a(.062,k-.09,E.chest+.016))}E.chestLo>-9&&t.pat!=="hoops"&&t.sponsor&&O(.19,.05,kt(304,80,(Q,X,ce)=>{Q.fillStyle=t.plain?"#15161a":o;let ve=t.sponsor;F(Q,ve,54,280),Q.textAlign="center",Q.textBaseline="middle",Q.fillText(ve,X/2,ce/2+2)}),"spine_02",a(0,k-.275,E.chestLo+.016)),e.num&&!t.plain&&E.thigh>-9&&O(.055,.07,V(B),"pelvis",a(-.09,U-.04,E.thigh+.012))}proFace(e,t,n,s,r){let o=this.p,a=this.pro,l=o.hs||0,c=o.hair||"#1b1410",h=o.skin||"#e0ac85",u=this.parts[0].mesh,f=u.parent,d=this.eth,g=(T,C,y)=>{let v=new Ho(T.geo,C);return v.frustumCulled=!1,v.castShadow=y,v.receiveShadow=!0,v.userData.caster=y,f.add(v),v.bind(u.skeleton,u.bindMatrix),v.updateMorphTargets(),v.morphTargetInfluences&&v.morphTargetInfluences.length>=2&&(v.morphTargetInfluences[0]=d.african,v.morphTargetInfluences[1]=d.asian),v},A=l===2?"afro01":l===1?"short02":l===0?"short01":"short04",m=a.hair[A];r||(this.hairMesh=g(m,P1(new Ze({map:m.tex,color:new ye(c).multiplyScalar(3.2),alphaTest:.4,alphaToCoverage:!0,side:Pt,roughness:.68,bumpMap:m.tex,bumpScale:.0015,envMap:this.env,envMapIntensity:.4}),this.hairU={uLag:{value:new D},uHC:{value:e.clone()},uHR:{value:new D(n,s,t)}}),!0)),r||(this.hairAmp={short01:.2,short02:.04,short04:.3,afro01:.1}[A]),l===2&&(this.hairBig=this.pin("Head",new tn,e),this.hairR=t+.034),g(a.brow,new Ze({map:a.brow.tex,color:ls(c,h,.2),alphaTest:.25,side:Pt,roughness:.75,transparent:!0,depthWrite:!1}),!1).renderOrder=2,g(a.lash,new Ze({map:a.lash.tex,color:"#1a1512",alphaTest:.25,side:Pt,roughness:.7,transparent:!0,depthWrite:!1}),!1).renderOrder=2;let p=this.fb;if(!p||!p.n||this.role==="press")return;let M=u.geometry,b=M.attributes.aRest,x=M.attributes.aGroup,P=this.J.ball_l.head[2],_=vg(new Ze({color:this.bootLk.sole,roughness:.5,envMap:this.env,envMapIntensity:.3}),"ground1env");for(let[T,C]of[["l",1],["r",-1]]){let y={foot:[],ball:[]};for(let v=0;v<b.count;v++){if(x.getX(v)!==7)continue;let E=b.getX(v),B=b.getY(v),N=b.getZ(v);Math.sign(E)!==C||B>p.y+.028||(N>P-.012?y.ball:y.foot).push([E,N])}for(let[v,E]of[["foot_"+T,y.foot],["ball_"+T,y.ball]]){if(E.length<3)continue;let B=new ke(R1(C1(E),p.y+.006,p.y-.005,.003),_);B.castShadow=!0,B.userData.caster=!0,this.pin(v,B,new D(0,0,0));let N=B.geometry.attributes.position,k=new Set,U=[];for(let F=0;F<N.count;F++){if(N.getY(F)>p.y-.0045)continue;let V=N.getX(F).toFixed(4)+","+N.getZ(F).toFixed(4);k.has(V)||(k.add(V),U.push(N.getX(F),N.getY(F),N.getZ(F)))}(this.soleB||(this.soleB=[])).push({m:B,pts:U})}}}soleLow(){let e=this._sv||(this._sv=new D),t=9;for(let{m:n,pts:s}of this.soleB){let r=n.matrixWorld;for(let o=0;o<s.length;o+=3)e.set(s[o],s[o+1],s[o+2]).applyMatrix4(r),e.y<t&&(t=e.y)}return t-this.group.position.y}hands(){let e=this.J,t=this.role==="gk",n=(r,o)=>new $e().setFromAxisAngle(r,o);this.fing=[];let s={index:[[.22,.32,.22],[.95,1.25,.7]],middle:[[.3,.42,.28],[1.05,1.3,.7]],ring:[[.38,.5,.32],[1.1,1.3,.7]],pinky:[[.46,.58,.36],[1.15,1.3,.7]]};for(let r of["l","r"]){let o=e["index_01_"+r],a=e["middle_01_"+r],l=e["pinky_01_"+r],c=e["thumb_01_"+r];if(!o||!a||!l||!c)continue;let h=o.dir.clone(),u=un(o.head).sub(un(l.head)).normalize(),f=h.clone().cross(u).normalize();f.dot(un(c.head).sub(un(o.head)))<0&&f.negate();for(let m of["index","middle","ring","pinky"]){let p=e[`${m}_01_${r}`]&&e[`${m}_01_${r}`].dir;if(!p)continue;let M=-Math.atan2(a.dir.clone().cross(p).dot(f),a.dir.dot(p))*(t?.45:.8),b=p.clone().applyQuaternion(n(f,M));["01","02","03"].forEach((x,P)=>{let _=this.bones[`${m}_${x}_${r}`];if(!_)return;let T=P?e[_.name].dir:b,C=T.clone().cross(f).normalize(),y=s[m][0][P]*(t?.7:1),v=t?y*1.2:s[m][1][P],E=P?null:n(f,M),B=n(C,y),N=n(C,v);E&&(B.multiply(E),N.multiply(E)),this.fing.push({b:_,R:B,G:N}),_.quaternion.copy(B)})}let d=this.bones["thumb_01_"+r],g=this.bones["thumb_02_"+r],A=this.bones["thumb_03_"+r];if(d){let m=M=>{let b=e[M+"_02_"+r];return b?new $e().setFromUnitVectors(c.dir,un(b.head).sub(un(c.head)).normalize()):new $e},p=new $e;this.fing.push({b:d,R:p.clone().slerp(m("index"),.5),G:p.clone().slerp(m("middle"),t?.4:.62)})}for(let[m,p,M]of[[g,.2,.45],[A,.22,.55]]){if(!m)continue;let b=e[m.name].dir.clone().cross(f).normalize();this.fing.push({b:m,R:n(b,p),G:n(b,t?p*1.2:M)})}}for(let r of this.fing)r.b.quaternion.copy(r.R);this.gripK=0,this.model.updateMatrixWorld(!0)}fingers(e,t){let n=t>0?1-Math.exp(-t/.12):1;this.gripK+=(e-this.gripK)*n;let s=this.gripK;if(this.fing)for(let r of this.fing)r.b.quaternion.slerpQuaternions(r.R,r.G,s)}heading(e){let t=this.E,n=this.P,s=this.p,r=0,o=0;for(let P=0;P<6;P++){let _=t.vel(s,e-P*.05);r+=_.vx,o+=_.vy}r/=6,o/=6;let a=Math.hypot(r,o),l=s.official?nt((a-1)/1.1):nt((a-.3)/.9),c=0,h=s.face===-1?1:-1;if(s.keepHdg&&this.hdg){let P=this.hdgU||this.hdg;c=P.x,h=P.y}if(s.official&&(c=-Math.sign(s.x)||1,h=0),n.pk&&e<n.pk.tk+.1&&this.role!=="kicker"&&this.role!=="gk"){let P=t.at(s,e);c=-P.x,h=11-P.y;let _=Math.hypot(c,h)||1;c/=_,h/=_}let u=a?r/a:0,f=a?o/a:0,d=a>.001&&u*c+f*h<-.3?nt((a-1.4)/1):1,g=Math.atan2(c*f-h*u,c*u+h*f);if(Math.abs(g)>2.8){let P=t.at(s,e),_=t.facing?P.x-s.x+(s.ph0!=null?s.ph0:s.x):P.x;Math.abs(_)>.5&&(g=Math.abs(g)*Math.sign(h*_||1))}let A=l*d*g;s.official&&(A=Math.max(-.87,Math.min(.87,A))),this.role==="gk"&&s._dive&&s._dive.c&&e>Math.max(0,s._dive.t0-.1)&&(A=0);let m=Math.atan2(h,c)+A,p=Math.cos(m),M=Math.sin(m),b=this.kickInfo(e);b&&b.u>0&&(p=p*(1-b.u)+b.dx*b.u,M=M*(1-b.u)+b.dy*b.u);let x=Math.hypot(p,M)||1;return{x:p/x,y:M/x,sp:a,vx:r,vy:o}}kickInfo(e){let t=this.E,n=this.P,s=this.p,r=n.shot,o=null;if(r&&r.r===s&&e>r.ts-.5&&e<r.ts+.75?o=r.ts:s.kickAt!=null&&e>s.kickAt-.5&&e<s.kickAt+.75&&(o=s.kickAt),o==null)return null;let a=t.ballAt(n,o+.02),l=t.ballAt(n,o+.22),c=l.x-a.x,h=l.y-a.y,u=Math.hypot(c,h)||1;c/=u,h/=u;let f=e<o-.2?nt((e-o+.5)/.3):e<o+.35?1:1-nt((e-o-.35)/.4);return(!this._ki||this._ki.a!==o)&&(this._ki={a:o,style:r&&r.r===s&&o===r.ts?"inst":t.kickStyle(n,o),v:t.pspd(s,o-.15)}),{a:o,u:f,dx:c,dy:h,k:(e-o+.3)/.75,style:this._ki.style,v:this._ki.v}}kickSetup(e){if(this._ks&&this._ks.a===e.a)return this._ks;let t=this.E,n=this.P,s=this.p,r=e.a,o=t.at(s,r),a=t.ballAt(n,r-.001),l=a.x-o.x,c=a.y-o.y,h=l*e.dx+c*e.dy,u=l*e.dy-c*e.dx,f=u>=0?0:1,d=Math.sign(this.J.thigh_r.head[0])||-1,g=this.J[f?"thigh_l":"thigh_r"].head[0]*this.sc,A=t.pose(e.v,t.phase(s,r),1,0);t.kickPose(A,.4,e.v,1,f,e.style);let m=A.legs[f],p=m.ft.x+(m.toe.x-m.ft.x)*(e.style==="side"?.35:.8),M=g-(e.style==="side"?Math.sign(g)*.05:0),b=u*d-M,x=h-.11-p,P=Math.max(-.2,Math.min(.2,b/.9));return this._ks={a:r,foot:f,lat:P,sx:Math.max(-.45,Math.min(.45,b-P*.9)),sz:Math.max(-.45,Math.min(.45,x))}}update(e,t,n){this.tPlay=e;let s=this.E,r=this.P,o=this.p,a=s.at(o,e),l=this.heading(e);if(this.hT!=null&&(e<this.hT-1e-6||e-this.hT>.25)&&(this.hdg=null,this.hdgU=null,this.pAng=null,this.omega=0),!this.hdg)this.hdg={x:l.x,y:l.y},this.hdgU={x:l.x,y:l.y};else{let ne=this.hdgU||(this.hdgU={x:this.hdg.x,y:this.hdg.y}),re=1-Math.exp(-t/.09);ne.x+=(l.x-ne.x)*re,ne.y+=(l.y-ne.y)*re;let L=Math.hypot(ne.x,ne.y)||1;ne.x/=L,ne.y/=L;let w=Math.atan2(ne.y,ne.x),$=Math.atan2(this.hdg.y,this.hdg.x),ae=9.42*t,le=w-$;le=Math.atan2(Math.sin(le),Math.cos(le));let ie=s.moPose?s.readyPh?s.readyK?s.readyK(o,e):1:0:this.judgedFade(e,.2),Fe=w-(le-Math.max(-ae,Math.min(ae,le)))*ie;this.hdg.x=Math.cos(Fe),this.hdg.y=Math.sin(Fe)}let c=this.o.sep&&this.sepI!=null?S1(this.o.sep,this.sepI,e):0;if(this.group.position.copy(Ge(a.x+c,a.y,0)),this.group.rotation.y=Math.atan2(-this.hdg.y,-this.hdg.x),this.studs&&n&&n.cam){let ne=n.cam.position.distanceTo(this.group.position)<30;if(ne!==this.studsOn){this.studsOn=ne;for(let re of this.studs)re.visible=ne}}let h=s.pspd(o,e),u=s.phase(o,e),f=(s.pspd(o,e)-s.pspd(o,e-.12))/.12,d=this.kickInfo(e),g=d?this.kickSetup(d):null,A=d&&d.k>0&&d.k<1?nt(d.k/.14)*(1-nt((d.k-.86)/.14)):0,m=Math.hypot(l.vx,l.vy),p=m>.3?(l.vx*this.hdg.x+l.vy*this.hdg.y)/m:1,M=m>.3&&Math.sign(this.hdg.x*l.vy-this.hdg.y*l.vx)||1,b=m>.3?Math.acos(Math.max(-1,Math.min(1,p))):0,x=A,P=nt((b-115*Ln)/(45*Ln)),_=nt((b-35*Ln)/(45*Ln)),T=this.rk=s.readyPh?s.readyK?s.readyK(o,e):1:0,C=this.gT==null?-1:e-this.gT,y=!(C>=0&&C<.25),v=s.moPose?T:this.judgedFade(e,.2),E=this.gE||(this.gE={});this.gT=e;let B=(ne,re,L,w=L)=>{let $=y||E[ne]==null?re:Math.max(E[ne]-w*C,Math.min(E[ne]+L*C,re));return E[ne]=re+($-re)*v},N=B("spd",h,12),k=B("bk",P,1/.3),U=B("wl",_*(1-P)*M,5),F=Math.abs(U),V=U>0?1:U<0?-1:M,O=k*(1-x),Q=(F+_*P*x*(1-v))*(1-x),X=s.pose(N,u,1,f,T>0?{t:e,ph0:s.readyPh(o),k:(1-A)*T*(s.readyDepth?s.readyDepth(o,e):1),bk:O*T}:null);d&&d.k>0&&d.k<1&&(s.kickPose(X,d.k,d.v,1,g.foot,d.style),X.legs[g.foot].lat=g.lat);let ce=s.actPose?X.arms.map(ne=>[ne.el.x,ne.el.y,ne.hd.x,ne.hd.y]):null,ve=X.armOut||0,Be=s.actPose?X.legs.map(ne=>[ne.kn.x,ne.kn.y,ne.ft.x,ne.ft.y]):null,J=[X.hip.x,X.hip.y,X.lean];s.actPose&&s.actPose(X,o,e);{let ne=Math.abs((X.armOut||0)-ve)*20;ce&&X.arms.forEach((re,L)=>{let w=ce[L];w&&(ne=Math.max(ne,Math.hypot(re.el.x-w[0],re.el.y-w[1])*20,Math.hypot(re.hd.x-w[2],re.hd.y-w[3])*20))}),this.armAct=Math.min(1,ne),Be&&X.legs.forEach((re,L)=>{let w=Be[L];w&&(ne=Math.max(ne,Math.hypot(re.kn.x-w[0],re.kn.y-w[1])*20,Math.hypot(re.ft.x-w[2],re.ft.y-w[3])*20))}),ne=Math.max(ne,Math.hypot(X.hip.x-J[0],X.hip.y-J[1])*20,Math.abs(X.lean-J[2])*8),this.act=Math.min(1,ne)}let Z=nt((N-.25)/.7);Z<1&&(X.lean+=(1-Z)*.012*Math.sin(e*1.3+this.ph0));{let ne=this.hdgU||this.hdg,re=Math.atan2(ne.y,ne.x),L=this.pAng==null?0:re-this.pAng;L=Math.atan2(Math.sin(L),Math.cos(L)),this.pAng=re;let w=t>0?L/t:0;this.omega=(this.omega||0)+(w-(this.omega||0))*(1-Math.exp(-t/.15))}let me=Math.max(-.2,Math.min(.2,-.03*this.omega*h))*Z,oe=0;if(this.role==="gk"&&!(d&&d.k>0&&d.k<1)){let ne=s.ballAt(r,e),re=nt((38-Math.hypot(ne.x,ne.y))/12)*(1-nt((h-.8)/1.2));this.gkS!=null&&t>0&&t<.1&&(re=Math.max(this.gkS-t/.25,Math.min(this.gkS+t/.25,re))),this.gkS=re,re>0&&B1(X,re),oe=re}else this.gkS=0;let ge=(1-x)*(1-Q)*(1-O)*(1-(this.act||0))*(1-oe)*B("run",nt((N-.7)/.6),4,20),Ee=null,qe=0,At=!!(s.moPose&&o.act&&r&&r.contact&&/^(instep|ankle|achilles|calf|shin|ball|gap)$/.test(r.contact.part));ge>0&&o.act&&s.moPose&&(At&&(qe=ge),ge*=Math.max(nt((-e-.15)/.3),nt((e-1.2)/.6))),Math.max(ge,qe)>.002?Ee=this.runSample(N,u):ge=qe=0,ge<=.002&&(ge=0),this.runArm=Ee&&!s.moPose&&ge>0?{S:Ee,w:ge}:null,this.rfL=s.moPose?T:0,this.rfU=s.moPose?At?Math.max(T,1-(this.act||0)):T:0;let rt=d&&d.k>0&&d.k<1,qt=rt?0:Math.cos(u)*(3+4*Math.min(1,N/7))*Ln*(1-Q)*nt((N-.3)/1.2);if(this.applyPose(X,Q,V,(1-Z)*.02*Math.sin(e*.9+this.ph0)+me,qt,Z,X.bk!=null?Math.max(0,O-X.bk):O),Ee&&s.moPose)ge>0&&this.moApply(Ee,ge,"r"),qe>ge+.002&&this.moApply(Ee,(qe-ge)/(1-ge),"u",!0);else if(Ee&&u1){let ne=this.judgedFade(e);ne>.002&&this.moApply(Ee,ge*ne,"r")}let H=0;if(s.moPose){let ne=s.moPose(o,e);ne&&ne.w>0&&(this.moApply(ne.S,ne.w,"m"),H=ne.w)}!H&&this.moOn&&(this.moOn=!1,this.shadow.position.set(0,.015,0)),this.fingers(this.role==="gk"?0:o.flag?1:nt((h-1.6)/3.5)*(1-H),t),this.lookAR=0;{let ne=s.reactOf(r,o,e);if(ne){let re=ne.k,L=ne.w;ne.pose==="up1"?(this.armUp("r",re,L),this.lookAR=re):ne.pose==="up2"?(this.armUp("r",re,L),this.armUp("l",re,-L)):ne.pose==="head"?this.armsHead(re):ne.pose==="out"&&(this.armsOut(re),this.lookAR=re*.8)}}if(o.letRun!=null){let ne=nt((e-o.letRun)/.3)*(1-nt((e-o.letRun-1.1)/.4));ne>0&&(this.armUp("r",ne*.7),this.armUp("l",ne*.7))}{let ne=s.ballAt(r,e),re=ne.x-a.x,L=ne.y-a.y,w=Math.hypot(re,L)||1,$=(re*this.hdg.x+L*this.hdg.y)/w,ae=(this.hdg.x*L-this.hdg.y*re)/w,le=w<.6?0:Math.max(-1.05,Math.min(1.05,Math.atan2(ae,$)))*(1-.6*nt((h-4)/3))*(rt?1-nt(d.k/.2):1);if(this.lookAR>0){let Te=s.SIDE.x-a.x,pt=Math.abs(Te)||1,Ae=Math.max(-1.05,Math.min(1.05,Math.atan2(-this.hdg.y*Te/pt,Te*this.hdg.x/pt)));le=le*(1-this.lookAR)+Ae*this.lookAR}le*=1-H,this.look+=(le-this.look)*(1-Math.exp(-t/.25));let ie=new $e().setFromAxisAngle(qa,this.look*.65),Fe=new $e().setFromAxisAngle(qa,this.look*.35),Se=X.kick?.42*X.kick.look:0;this.bones.Head.quaternion.multiply(ie).multiply(new $e().setFromAxisAngle(Fc,Se*.7)),this.bones.neck_01.quaternion.multiply(Fe).multiply(new $e().setFromAxisAngle(Fc,Se*.3))}this.hdrUp=0,this.o.hdr&&this.role==="passer"&&e>-.45&&e<.5&&this.header((e+.45)/.95);{let ne=g&&!this.role.startsWith("def")&&this.role!=="gk"?nt((e-d.a+.5)/.35)*(1-nt((e-d.a-.255)/.35)):0;this.model.position.x=g?g.sx*ne:0,this.model.position.z=g?g.sz*ne:0}this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0);let Ye,Re=.18;if(this.soleB&&!H&&T>.999&&!this.diving&&!(this.act>.01)){let ne=this.soleLow()-this.lift-(this.hdrUp||0);Ye=ne<-.002?-.002-ne:h<2.2&&ne>.013?.013-ne:0,Re=.1,Ye-this.lift>.01&&(this.lift=Ye-.01)}else{let ne=this.lowest()-this.lift;Ye=ne<-.01?-ne-.01:0,H>0&&Ye-this.lift>.02&&(this.lift=Ye-.02)}if(this.lift+=(Ye-this.lift)*(1-Math.exp(-t/(Ye>this.lift?.04:Re))),Math.abs(this.lift)>1e-4&&(this.model.position.y=this.footOff+this.lift+(this.hdrUp||0),this.model.updateMatrixWorld(!0)),this.shadow.scale.set(1.1+.25*Z,.9,1),this.footSh){let ne=new D,re=new D;for(let L of["l","r"]){let w=this.footSh[L];this.bones["foot_"+L].getWorldPosition(ne),this.group.worldToLocal(ne),this.bones["ball_"+L].getWorldPosition(re),this.group.worldToLocal(re);let $=re.x-ne.x,ae=re.z-ne.z;w.position.set((ne.x+re.x)/2+$*.35,.012,(ne.z+re.z)/2+ae*.35),w.rotation.set(-Math.PI/2,0,Math.atan2(-ae,$)),w.material.opacity=Math.max(0,1-(Math.min(ne.y,re.y)-this.footRest)/.14)}}let be=this.role==="gk"&&o._dive&&e>=o._dive.t0?o._dive:null;be?this.dive(e-be.t0,Math.sign(-this.hdg.y*be.side)||1,be):this.diving&&(this.diving=!1,this.model.quaternion.identity(),this.shadow.position.x=this.shadow.position.z=0,this.model.updateMatrixWorld(!0));let we=(X.body&&Math.abs(X.body.roll)>.001?X.body.roll:0)*(1-H);Math.abs(we)>.001?this.roll(we):this.rolled&&(this.rolled=!1,this.model.quaternion.identity(),this.model.updateMatrixWorld(!0)),this.hairStep(e),o.flag&&this.flagStep(e,l)}flagStep(e,t){let n=this.p,s=this.E,r=this.P;if(!this.flagM){let _=kt(64,48,(U,F,V)=>{for(let O=0;O<4;O++)for(let Q=0;Q<3;Q++)U.fillStyle=(O+Q)%2?"#f5cf1c":"#de2026",U.fillRect(O*F/4,Q*V/3,F/4,V/3)}),T=6,C=5,y=new on(1,1,C,T),v=new ke(y,new Ze({map:_,roughness:.8,side:Pt,emissive:"#ffffff",emissiveMap:_,emissiveIntensity:.12})),E=new ke(new Pn(.011,.011,.58,8),new Ze({color:"#202226",roughness:.5}));for(let U of[v,E])U.castShadow=!0,U.userData.caster=!0,this.o.scene.add(U);v.frustumCulled=!1;let B=s.rRef?s.rRef(r,0):{x:0,y:52.5},N=s.at(n,0),k=(B.y-N.y)*(-Math.sign(n.x)||1)>=0;this.flagM={cloth:v,pole:E,s:k?"l":"r",NA:T,NB:C,e:new D,t:null}}let o=this.flagM,a=o.s,l=new D,c=new D,h=new D;this.bones["hand_"+a].getWorldPosition(l),(this.bones["middle_01_"+a]||this.bones["hand_"+a]).getWorldPosition(c),this.bones["lowerarm_"+a].getWorldPosition(h);let u=l.clone().sub(h).normalize(),f=l.clone().lerp(c,.85),d=u.multiplyScalar(.55).add(new D(0,-1,0)).normalize(),g=Ge(t.vx,t.vy,0),A=Math.hypot(t.vx,t.vy),m=g.lengthSq()>.04?g.normalize().negate():null;m||(m=o.e.lengthSq()?o.e.clone():Ge(0,-1,0)),o.t==null||e<o.t-1e-6||e-o.t>.25?o.e.copy(m):o.e.lerp(m,.12),o.t=e,m=o.e.clone().sub(d.clone().multiplyScalar(o.e.dot(d))),m.lengthSq()<1e-6&&(m=Ge(0,-1,0)),m.normalize();let p=d.clone().cross(m).normalize(),M=o.cloth.geometry.attributes.position,b=.012+.02*Math.min(1,A/5),x=e*(5+A*1.6),P=new D;for(let _=0;_<=o.NA;_++)for(let T=0;T<=o.NB;T++){let C=_/o.NA,y=T/o.NB,v=_*(o.NB+1)+T;P.copy(f).addScaledVector(d,.1+C*.36+y*y*.03).addScaledVector(m,y*.3).addScaledVector(p,Math.sin(y*6-x+C*1.5)*b*y),M.setXYZ(v,P.x,P.y,P.z)}M.needsUpdate=!0,o.cloth.geometry.computeVertexNormals(),o.pole.position.copy(f).addScaledVector(d,.23),o.pole.quaternion.setFromUnitVectors(qa,d)}hairStep(e){let t=this.hT==null?-1:e-this.hT;this.hT=e;let n=this.bones.Head,s=n.getWorldPosition(new D),r=!this.hS||t<0||t>.25;r&&(this.hS={o:new D,ov:new D,p:s.clone(),v:new D,tail:null,warm:!1});let o=this.hS,a=t>0&&!r?t:0;if(a>0){let l=s.clone().sub(o.p).divideScalar(a),c=o.warm?l.clone().sub(o.v).divideScalar(a):new D;c.y*=.4,c.length()>40&&c.setLength(40),o.p.copy(s),o.v.copy(l),o.warm=!0;let h=Math.ceil(a/(1/120)),u=a/h,f=2*Math.PI*4.5,d=.4;for(let g=0;g<h;g++)o.ov.addScaledVector(o.o,-f*f*u).addScaledVector(o.ov,-2*d*f*u).addScaledVector(c,-u),o.o.addScaledVector(o.ov,u);o.o.length()>.025&&o.o.setLength(.025)}if(this.hairU){let l=this.hairMesh,c=new ft().setFromMatrix4(l.matrixWorld).invert();this.hairU.uLag.value.copy(o.o).applyMatrix3(c).multiplyScalar(this.hairAmp||0)}if(this.knots&&this.knots.length){let l=n.getWorldQuaternion(new $e).invert(),c=o.o.clone().applyQuaternion(l).divideScalar(this.sc);for(let h of this.knots)h.m.position.copy(h.base).addScaledVector(c,h.k)}this.tail&&this.tailStep(o,a,r)}tailStep(e,t,n){let s=this.tailPin.getWorldPosition(new D),r=this.tailPin.getWorldQuaternion(new $e),o=this.tail.map(m=>m.userData.len*this.sc),a=new D(0,-1,0),l=new D(0,0,1).applyQuaternion(r),c=this.tailRest.clone().applyQuaternion(r).addScaledVector(a,.6).normalize();(n||!e.tail)&&(e.tail={o1:new D,v1:new D,o2:new D,v2:new D,p:s.clone(),v:new D,warm:!1});let h=e.tail;if(t>0){let m=s.clone().sub(h.p).divideScalar(t),p=h.warm?m.clone().sub(h.v).divideScalar(t):new D;p.y*=.5,p.length()>40&&p.setLength(40),h.p.copy(s),h.v.copy(m),h.warm=!0;let M=Math.ceil(t/(1/120)),b=t/M,x=2*Math.PI*1.6,P=.25,_=2*Math.PI*2.2,T=.2,C=new D,y=new D;for(let v=0;v<M;v++)C.copy(h.o1).multiplyScalar(-x*x).addScaledVector(h.v1,-2*P*x),h.v1.addScaledVector(C,b).addScaledVector(p,-b),h.o1.addScaledVector(h.v1,b),y.copy(h.o2).multiplyScalar(-_*_).addScaledVector(h.v2,-2*T*_).sub(C),h.v2.addScaledVector(y,b),h.o2.addScaledVector(h.v2,b);h.o1.length()>.8*o[0]&&h.o1.setLength(.8*o[0]),h.o2.length()>.9*o[1]&&h.o2.setLength(.9*o[1])}let u=m=>{let p=m.dot(l)+.15;return p>0&&m.addScaledVector(l,-p).normalize(),m},f=u(c.clone().multiplyScalar(o[0]).add(h.o1).normalize()),d=s.clone().addScaledVector(f,o[0]),g=u(f.clone().addScaledVector(a,.3).normalize().multiplyScalar(o[1]).add(h.o2).normalize()),A=new $e;for(let[m,p,M]of[[this.tail[0],s,f],[this.tail[1],d,g]])m.position.copy(p),m.quaternion.copy(A.setFromUnitVectors(a,M)),m.scale.setScalar(this.sc)}runSample(e,t){let n=this.runBuf||(this.runBuf={}),s=this.runA||(this.runA={}),r=this.runB||(this.runB={}),o=this.J,a=this.sc;this.Lt==null&&(this.Lt=un(o.calf_l.head).distanceTo(un(o.thigh_l.head))*a,this.Lc=un(o.foot_l.head).distanceTo(un(o.calf_l.head))*a,this.ankRest=o.foot_l.head[1]*a,this.ballRest=o.ball_l.head[1]*a,this.runDy={});let l=this.E.moPose?1:(this.Lt+this.Lc)/h1;if(this.runAG==null){let B=9,N=9,k=new D;for(let{m:U,pts:F}of this.soleB||[]){let V=U.parent&&U.parent.name;if(V!=="foot_l"&&V!=="ball_l")continue;U.updateMatrix();let O=o[V].head[1];for(let Q=0;Q<F.length;Q+=3)k.set(F[Q],F[Q+1],F[Q+2]).applyMatrix4(U.matrix),V==="ball_l"?N=Math.min(N,O+k.y):B=Math.min(B,O+k.y)}this.runAG=B<8?this.ankRest-this.footOff-B*a:this.ankRest,this.runBG=N<8?this.ballRest-this.footOff-N*a:this.ballRest}let c=this.runAG,h=this.runBG,u=B=>{if(this.runDy[B])return this.runDy[B];let N=Ei.cyc(B),k={},U={L:-9,R:-9};for(let F=0;F<N.n;F++){Ei.cycle(B,F/N.n,k);for(let V of["L","R"])U[V]=Math.max(U[V],c-k["ankle"+V][1]*l,h-k["toe"+V][1]*l)}for(let F of["L","R"])U[F]+=.008;return this.runDy[B]={b:Math.max(U.L,U.R),L:U.L,R:U.R}},f=0;for(;f<kc.length-2&&e>kc[f+1][1];)f++;let[d,g]=kc[f],[A,m]=kc[f+1],p=Math.max(0,Math.min(1,(e-g)/(m-g))),M=t/(2*Math.PI);Ei.cycle(d,M,s),Ei.cycle(A,M,r);let b=Ei.cyc(d),x=Ei.cyc(A);for(let B of Ei.joints){let N=s[B],k=r[B],U=n[B]||(n[B]=[0,0,0]);for(let F=0;F<3;F++)U[F]=N[F]+(k[F]-N[F])*p}{let B=gg[d],N=gg[A],k=(B[0]+(N[0]-B[0])*p)*Ln,U=(B[1]+(N[1]-B[1])*p)*Ln,F=B[2]+(N[2]-B[2])*p;if(k||U||F){let V=(X,ce,ve)=>{let Be=X[0]-ce[0],J=X[1]-ce[1],Z=Math.cos(ve),me=Math.sin(ve);X[0]=ce[0]+Be*Z-J*me,X[1]=ce[1]+Be*me+J*Z},O=n.chest.slice(),Q=["elbL","elbR","wrL","wrR","handL","handR"];for(let X of["neck","headTop","shL","shR",...Q])V(n[X],O,-U);V(n.headTop,n.neck,U);for(let X of["shL","shR",...Q])n[X][0]+=F;for(let X of["L","R"])for(let ce of["elb","wr","hand"])V(n[ce+X],n["sh"+X],k)}}if(l!==1){let B=n.pelvis[0];for(let N of Ei.joints){let k=n[N];k[0]=B+(k[0]-B)*l,k[1]*=l,k[2]*=l}}let P=this.E.strideLen(e)/((b.stride+(x.stride-b.stride)*p)*l),_=u(d),T=u(A),C=B=>_[B]+(T[B]-_[B])*p,y=n.pelvis[0];for(let B of Ei.joints){let N=/^(ankle|toe)/.test(B)?B.slice(-1):"b";n[B][1]+=C(N)}let v=0,E=(this.Lt+this.Lc)*Math.cos((11-3*nt((e-2)/3))*Ln);for(let B of["L","R"]){let N=n["ankle"+B],k=n["toe"+B],U=n["hip"+B],F=y+(N[0]-y)*P,V=F-N[0];N[0]=F,k[0]+=V;let O=Math.min((N[1]-c)/.04,(k[1]-h)/.03),Q=1-nt((O-.6)/.4);if(Q>0){let X=Math.hypot(N[0]-U[0],N[2]-U[2]);v=Math.max(v,Q*(U[1]-N[1]-Math.sqrt(Math.max(0,E*E-X*X))))}}if(v=Math.max(0,Math.min(.08,v)),v>0)for(let B of Ei.joints)/^(ankle|toe)/.test(B)||(n[B][1]-=v);for(let B of["L","R"])this.knee(n["hip"+B],n["knee"+B],n["ankle"+B],n["toe"+B]);return n}judgedFade(e,t=.85){let n=nt((Math.abs(e)-.12)/t),s=this.P.two&&this.P.two.t2;return s!=null&&(n=Math.min(n,nt((Math.abs(e-s)-.12)/t))),n}knee(e,t,n,s){let r=this.Lt,o=this.Lc,a=n[0]-e[0],l=n[1]-e[1],c=n[2]-e[2],h=Math.hypot(a,l,c),u=r+o-.002;if(h>u){let _=u/h,T=n[0],C=n[1],y=n[2];n[0]=e[0]+a*_,n[1]=e[1]+l*_,n[2]=e[2]+c*_,s[0]+=n[0]-T,s[1]+=n[1]-C,s[2]+=n[2]-y,a*=_,l*=_,c*=_,h=u}let f=a/h,d=l/h,g=c/h,A=(r*r-o*o+h*h)/(2*h),m=Math.sqrt(Math.max(0,r*r-A*A)),p=t[0]-e[0],M=t[1]-e[1],b=t[2]-e[2],x=p*f+M*d+b*g;p-=x*f,M-=x*d,b-=x*g;let P=Math.hypot(p,M,b);P<1e-4&&(p=1-f*f,M=-f*d,b=-f*g,P=Math.hypot(p,M,b)||1),t[0]=e[0]+f*A+p/P*m,t[1]=e[1]+d*A+M/P*m,t[2]=e[2]+g*A+b/P*m}moApply(e,t,n="",s=!1){let r=this.bones,o=this.J,a=this.worldQ,l=this.sc,c=E=>new D(E[2],E[1],E[0]),h=(E,B)=>c(e[B]).sub(c(e[E])).normalize(),u=(E,B)=>E.clone().sub(B.clone().multiplyScalar(E.dot(B))),f=(E,B,N,k)=>{let U=new $e().setFromUnitVectors(E,B);if(!k)return U;let F=u(N.clone().applyQuaternion(U),B),V=u(k,B);return F.lengthSq()<1e-4||V.lengthSq()<1e-4?U:(F.normalize(),V.normalize(),new $e().setFromAxisAngle(B,Math.atan2(F.clone().cross(V).dot(B),F.dot(V))).multiply(U))},d=this.slSg||(this.slSg={}),g=(E,B)=>{let N=r[E];if(!N)return;let k=N.parent&&N.parent.isBone?a[N.parent.name]:Fs,U=a[E]||k.clone().multiply(N.quaternion),F;if(t>=.999)F=B.clone();else{let V=U.dot(B),O=n+E;(d[O]==null||t<.05||t>.95||Math.abs(V)>.9)&&(d[O]=V<0?-1:1);let Q=d[O],X=V*Q;if(F=new $e,X>.9995)F.set(U.x+(B.x*Q-U.x)*t,U.y+(B.y*Q-U.y)*t,U.z+(B.z*Q-U.z)*t,U.w+(B.w*Q-U.w)*t).normalize();else{let ce=Math.acos(Math.max(-1,X)),ve=Math.sin(ce);if(ve<1e-4)F.copy(U);else{let Be=Math.sin((1-t)*ce)/ve,J=Math.sin(t*ce)/ve*Q;F.set(U.x*Be+B.x*J,U.y*Be+B.y*J,U.z*Be+B.z*J,U.w*Be+B.w*J)}}}N.quaternion.copy(k.clone().invert().multiply(F)),a[E]=F},A=un(o.thigh_l.head).sub(un(o.thigh_r.head)).normalize(),m=c(e.hipL).sub(c(e.hipR)).normalize(),p=c(e.shL).sub(c(e.shR)).normalize();s||g("pelvis",f(un(o.spine_01.head).sub(un(o.pelvis.head)).normalize(),h("pelvis","spine1"),A,m)),g("spine_01",f(o.spine_01.dir,h("spine1","spine2"),A,m.clone().lerp(p,.35).normalize())),g("spine_02",f(o.spine_02.dir,h("spine2","chest"),A,m.clone().lerp(p,.7).normalize())),g("spine_03",f(un(o.neck_01.head).sub(un(o.spine_03.head)).normalize(),h("spine2","neck"),A,p)),g("neck_01",f(o.neck_01.dir,h("chest","neck"),A,p)),g("Head",f(o.Head.dir,h("neck","headTop"),A,p));let M=(E,B)=>{let N=a[r[E].parent.name]||Fs;return new $e().setFromUnitVectors(o[E].dir.clone().applyQuaternion(N).normalize(),B).multiply(N)},b=this.twMem||(this.twMem={}),x=this.twT||(this.twT={}),P=this.tPlay-(x[n]==null?-1e9:x[n]),_=P>0&&P<.1;x[n]=this.tPlay;let T=(E,B,N)=>{let k=nt((N.length()-.15)/.3),U=ni.clone().applyQuaternion(M(E,B));k>0&&U.multiplyScalar(1-k).add(N.clone().normalize().multiplyScalar(k)),U.addScaledVector(B,-U.dot(B));let F=b[n+E],V=F&&F.clone().addScaledVector(B,-F.dot(B));if(V&&_&&V.lengthSq()>1e-4)if(V.normalize(),U.lengthSq()<.04)U=V.clone();else{let O=U.clone().normalize(),Q=Math.atan2(V.clone().cross(O).dot(B),V.dot(O)),X=720*Ln*P;Math.abs(Q)>X&&(U=V.clone().applyAxisAngle(B,Math.sign(Q)*X))}return b[n+E]=U.lengthSq()>1e-8?U.clone().normalize():F,U};for(let[E,B,N,k,U]of[["l","shL","elbL","wrL","handL"],["r","shR","elbR","wrR","handR"]]){g("clavicle_"+E,f(o["clavicle_"+E].dir,h("chest",B)));let F=h(B,N),V=h(N,k),O=u(V,F),Q=T("upperarm_"+E,F,O),X=F.clone().cross(Q);g("upperarm_"+E,f(o["upperarm_"+E].dir,F,ni,Q)),g("lowerarm_"+E,new $e().setFromAxisAngle(V,(E==="l"?30:-30)*Ln).multiply(f(o["lowerarm_"+E].dir,V,o["lowerarm_"+E].dir.clone().cross(ni).normalize(),X))),g("hand_"+E,M("hand_"+E,h(k,U)))}for(let[E,B,N,k,U]of s?[]:[["l","hipL","kneeL","ankleL","toeL"],["r","hipR","kneeR","ankleR","toeR"]]){let F=h(B,N),V=h(N,k),O=u(V,F).negate(),Q=T("thigh_"+E,F,O);g("thigh_"+E,f(o["thigh_"+E].dir,F,ni,Q)),g("calf_"+E,f(o["calf_"+E].dir,V,o["calf_"+E].dir.clone().cross(ni).normalize(),F.clone().cross(Q))),g("foot_"+E,M("foot_"+E,h(k,U)));let X=r["ball_"+E];X&&(a["ball_"+E]=a["foot_"+E].clone().multiply(X.quaternion))}if(s)return;let C=un(o.thigh_l.head).add(un(o.thigh_r.head)).multiplyScalar(.5),y=C.sub(un(o.pelvis.head)).applyQuaternion(a.pelvis),v=c(e.hipL).add(c(e.hipR)).multiplyScalar(.5/l);r.pelvis.position.lerp(v.sub(y),t),this.shadow.position.set(v.x*l*t,.015,v.z*l*t),this.moOn=!0}legTo(e,t,n,s){let r=this.bones,o=this.J,a=this.worldQ,l=r["thigh_"+e],c=r["calf_"+e],h=l.parent&&l.parent.isBone&&a[l.parent.name]||Fs,u=new $e().setFromUnitVectors(o["thigh_"+e].dir,new D(...n).normalize());this.blendQ(l.quaternion,h.clone().invert().multiply(u),t,"lT"+e),a["thigh_"+e]=h.clone().multiply(l.quaternion);let f=new $e().setFromUnitVectors(o["calf_"+e].dir,new D(...s).normalize());this.blendQ(c.quaternion,a["thigh_"+e].clone().invert().multiply(f),t,"lC"+e),a["calf_"+e]=a["thigh_"+e].clone().multiply(c.quaternion)}blendQ(e,t,n,s){if(n>=.999)return e.copy(t);let r=this.slSg||(this.slSg={}),o=e.dot(t);(r[s]==null||n<.05||n>.95||Math.abs(o)>.9)&&(r[s]=o<0?-1:1);let a=r[s],l=o*a;if(l>.9995)return e.set(e.x+(t.x*a-e.x)*n,e.y+(t.y*a-e.y)*n,e.z+(t.z*a-e.z)*n,e.w+(t.w*a-e.w)*n).normalize();let c=Math.acos(Math.max(-1,l)),h=Math.sin(c);if(h<1e-4)return e;let u=Math.sin((1-n)*c)/h,f=Math.sin(n*c)/h*a;return e.set(e.x*u+t.x*f,e.y*u+t.y*f,e.z*u+t.z*f,e.w*u+t.w*f)}dive(e,t,n){if(!c1||!n||!n.c)return this.dive0(e,t);let s=this.bones,r=this.model,o=this.J,a=this.group,l=this.sc,c=this.dvL||(this.dvL=(()=>{let Ye=(ne,re)=>Math.hypot(ne[0]-re[0],ne[1]-re[1],ne[2]-re[2])*l,Re=o.thigh_l.head,be=o.thigh_r.head,we=[(Re[0]+be[0])/2,(Re[1]+be[1])/2,(Re[2]+be[2])/2];return{arm:Ye(o.upperarm_l.head,o.lowerarm_l.head)+Ye(o.lowerarm_l.head,o.hand_l.head)+.08,sh:ne=>[(o["upperarm_"+ne].head[0]-we[0])*l,(o["upperarm_"+ne].head[1]-we[1])*l,(o["upperarm_"+ne].head[2]-we[2])*l],hip0:we[1]*l}})()),h=Ge(n.c.x,n.c.y,n.c.z).sub(a.position).applyAxisAngle(qa,-a.rotation.y),u=nt((.4-t*h.x)/.3),f=h.clone().lerp(new D(t*1.4,Math.max(.45,Math.min(1.6,h.y)),Math.max(-.2,Math.min(.8,h.z))),u),d=t*f.x,g=f.y,A=f.z,m=Math.max(.25,n.tc-n.t0||.4),p=n.miss?.35:0,M=Math.max(.4,Math.min(c.hip0+.4,c.hip0+(g-1)*.55)),b=Math.max(0,Math.min(.5,A-.25)),x=A-b,P=Math.hypot(c.sh("l")[1],0)+Math.sqrt(Math.max(.04,c.arm*c.arm*.94-x*x))+p,_=Math.acos(Math.max(-.3,Math.min(.97,(g-M)/P))),T=Math.max(-.1,Math.min(.75,d-Math.sin(_)*P));_=Math.max(.2,Math.min(1.6,Math.atan2(d-T,g-M))),M=Math.max(M,.4+(c.hip0-.4)*Math.cos(_));let C=Math.max(.22,Math.min(.45,Math.sqrt(2*Math.max(0,M-.22)/9.81))),y=m+C,v=y+.3,E=nt(e/m),B=Math.max(0,Math.min(1,(e-m)/C)),N=nt((e-v)/.45),k=e<=m?_*E:_+(1.45-_)*nt(B)-.45*N;r.quaternion.identity(),r.updateMatrixWorld(!0);let U=new D,F=new D;s.thigh_l.getWorldPosition(U),s.thigh_r.getWorldPosition(F),U.add(F).multiplyScalar(.5),this.group.worldToLocal(U);let V=e<=m?U.y+(M-U.y)*E:M-(M-.22)*B*B,O=e<=m?T*E:T+.25*nt((e-m)/(C+.2)),Q=e<=m?b*E:b,X=new $e().setFromAxisAngle(ni,-k*t),ce=Ye=>Ye.applyAxisAngle(ni,k*t),ve=new D(U.x+t*O,V,U.z+Q),Be=Ye=>{let Re=c.sh(Ye);return new D(Re[0],Re[1],Re[2]).applyQuaternion(X).add(ve)},J=nt(e/(m*.85)),Z=1-nt((e-m-.06)/(C+.1)),me=t>0?"l":"r",oe=(Ye,Re,be)=>new D(Ye,Re,be),ge=(Ye,Re,be)=>{let we=Ye.clone().addScaledVector(Re,-Ye.dot(Re));return we.lengthSq()>1e-4?we.normalize():be.clone().addScaledVector(Re,-be.dot(Re)).normalize()},Ee=(Ye,Re,be)=>{let we=Ye.clone().normalize(),ne=Re.clone().normalize(),re=we.clone().add(ne).normalize();return{A:re,bend:Math.acos(Math.max(-1,Math.min(1,we.dot(ne)))),h:ge(we.clone().sub(ne),re,be)}},qe=(Ye,Re,be,we)=>{let ne=Ye.A.clone().lerp(Re.A,be).normalize();return{A:ne,bend:Ye.bend+(Re.bend-Ye.bend)*be,h:ge(ge(Ye.h,Ye.A,we).lerp(ge(Re.h,Re.A,we),be),ne,we)}};for(let Ye of["l","r"]){let Re=oe(0,-.2,-1),be={A:ce(f.clone().sub(Be(Ye))).addScaledVector(oe(t*.04,1,.28).normalize(),.15).normalize(),bend:.12,h:Re};Z<1&&(be=qe(be,{A:oe(t*.04,1,.28),bend:.12,h:Re},1-Z,Re)),N>0&&(be=qe(be,Ye===me?Ee(ce(oe(t*.25,-1,.3)),ce(oe(t*.25,-.02,1)),Re):Ee(ce(oe(t*.35,-.55,.75)),ce(oe(t*.55,-.7,.45)),Re),N,Re));let we=J*Z+(1-Z);if(we<1){let w=this.worldQ["clavicle_"+Ye]||Fs,$=w.clone().multiply(s["upperarm_"+Ye].quaternion),ae=$.clone().multiply(s["lowerarm_"+Ye].quaternion),le=o["upperarm_"+Ye].dir,ie=le.clone().applyQuaternion($).normalize(),Fe=ni.clone().addScaledVector(le,-ni.dot(le)/le.lengthSq()).normalize().applyQuaternion($),Se=o["lowerarm_"+Ye].dir.clone().applyQuaternion(ae).normalize(),Te=Math.atan2(Se.dot(Fe),Se.dot(ie)),pt=Math.cos(Te/2),Ae=Math.sin(Te/2),Ue={A:ie.clone().multiplyScalar(pt).addScaledVector(Fe,Ae),bend:Te,h:ie.clone().multiplyScalar(Ae).addScaledVector(Fe,-pt)};be=qe(Ue,be,we,Re),be.A.addScaledVector(oe(0,.25,1),.45*Math.sin(Math.PI*we)).normalize()}let ne=this.dvH||(this.dvH={}),re=ne[Ye],L;if(re&&re.dv===n&&e>=re.u&&e-re.u<.2){let w=22*(e-re.u);if(Math.acos(Math.max(-1,Math.min(1,re.A.dot(be.A))))>w){let ie=re.A.clone().cross(be.A);ie.lengthSq()<1e-8&&ie.copy(ge(re.h,re.A,Re)).cross(re.A),be.A=re.A.clone().applyAxisAngle(ie.normalize(),w)}L=ge(be.h,be.A,Re);let $=ge(re.h.clone().applyQuaternion(new $e().setFromUnitVectors(re.A,be.A)),be.A,Re),ae=Math.atan2($.clone().cross(L).dot(be.A),$.dot(L)),le=14*(e-re.u);L=$.applyAxisAngle(be.A,Math.max(-le,Math.min(le,ae)))}else L=ge(be.h,be.A,Re);ne[Ye]={dv:n,u:e,A:be.A.clone(),h:L.clone()},this.armFrame(Ye,nt(we/.3),be.A,be.bend,L)}let At=nt(e/m),rt=Ye=>N>0?new D(...Ye).applyAxisAngle(ni,-.45*N*t).toArray():Ye;this.legTo(t>0?"l":"r",At,rt([-t*.12,-1,.05]),rt([-t*.12,-1,.1])),this.legTo(t>0?"r":"l",At,rt([-t*.3,-.9,.2]),rt([-t*.2,-.55,-.8])),r.quaternion.identity(),r.updateMatrixWorld(!0),s.thigh_l.getWorldPosition(U),s.thigh_r.getWorldPosition(F),U.add(F).multiplyScalar(.5),this.group.worldToLocal(U);let qt=U.clone().sub(r.position),H=qt.clone().applyQuaternion(X);r.quaternion.copy(X),r.position.set(ve.x-H.x,ve.y-H.y,ve.z-H.z),r.updateMatrixWorld(!0);{let Ye=9,Re=new D;for(let be of["hand_l","hand_r","lowerarm_l","lowerarm_r","ball_l","ball_r","foot_l","foot_r","Head"]){let we=s[be];we&&(we.getWorldPosition(Re),Ye=Math.min(Ye,Re.y))}Ye<.04&&(r.position.y+=.04-Ye,r.updateMatrixWorld(!0))}this.shadow.scale.set(1.1+1.3*Math.sin(k),.9,1),this.shadow.position.x=t*(O+.5*Math.sin(k)),this.shadow.position.z=Q,this.diving=!0}dive0(e,t){let n=this.bones,s=this.model,r=nt(e/.5)*1.45,o=Math.sin(Math.PI*Math.min(1,e/.7))*.32,a=nt(e/.3);this.armTo("r",a,[t*.05,1,.3],[0,1,.25]),this.armTo("l",a,[t*.05,1,.3],[0,1,.25]),this.legTo(t>0?"l":"r",a,[-t*.12,-1,.05],[-t*.12,-1,.1]),this.legTo(t>0?"r":"l",a,[-t*.3,-.9,.2],[-t*.2,-.55,-.8]),s.quaternion.identity(),s.updateMatrixWorld(!0);let l=new D,c=new D;n.thigh_l.getWorldPosition(l),n.thigh_r.getWorldPosition(c),l.add(c).multiplyScalar(.5),this.group.worldToLocal(l);let h=l.y+o+(.22-l.y)*nt((e-.35)/.35),u=new $e().setFromAxisAngle(ni,-r*t),f=l.clone().sub(s.position),d=f.clone().applyQuaternion(u);s.quaternion.copy(u),s.position.set(l.x+t*.15*nt(e/.5)-d.x,h-d.y,l.z-d.z),s.updateMatrixWorld(!0),this.shadow.scale.set(1.1+1.3*Math.sin(r),.9,1),this.shadow.position.x=t*.5*Math.sin(r),this.diving=!0}roll(e){let t=this.bones,n=this.model;n.quaternion.identity(),n.updateMatrixWorld(!0);let s=new D,r=new D;t.thigh_l.getWorldPosition(s),t.thigh_r.getWorldPosition(r),s.add(r).multiplyScalar(.5),this.group.worldToLocal(s);let o=new $e().setFromAxisAngle(ni,e),a=s.clone().sub(n.position),l=a.clone().applyQuaternion(o);n.quaternion.copy(o),n.position.set(s.x-l.x,s.y-l.y,s.z-l.z),n.updateMatrixWorld(!0),this.rolled=!0,this.shadow.scale.set(1.1+.9*Math.abs(Math.sin(e)),.9,1)}applyPose(e,t,n,s,r=0,o=0,a=0){let l=this.bones,c=this.J,h=this.worldQ,u=this.sc,f=C=>new $e().setFromAxisAngle(Fc,C),d=C=>new $e().setFromAxisAngle(ni,C),g=C=>{let y=l[C],v=y.parent&&y.parent.isBone?h[y.parent.name]:Fs;return h[C]=v.clone().multiply(y.quaternion)},A=C=>new $e().setFromAxisAngle(qa,C),m=(C,y)=>{let v=l[C];if(!v)return;let E=v.parent&&v.parent.isBone?h[v.parent.name]:Fs;v.quaternion.copy(E.clone().invert().multiply(y)),g(C)},p=(C,y)=>new $e().setFromUnitVectors(C,y),M=(C,y)=>new D(C.x,-Math.cos(y),Math.sin(y)).normalize();g("root");let b=C=>Math.max(0,Math.min(1,C)),x=this.E.moPose?b(this.rfU!=null?this.rfU:1):0,P=this.E.moPose?b(this.rfL!=null?this.rfL:1):0,_=e.lean,T=.7*_*x;{let C=c.thigh_l.head,y=c.pelvis.head,v=e.hip.y*(this.legK||1),E=C[1]-y[1],B=C[2]-y[2],N=Math.cos(T),k=Math.sin(T);l.pelvis.position.set(y[0],v/u-(E*N-B*k),e.hip.x/u-(E*k+B*N)),m("pelvis",A(r).multiply(d(s)).multiply(f(T)))}["spine_01","spine_02","spine_03"].forEach((C,y)=>m(C,A(r*[.4,-.2,-.8][y]).multiply(f(_*(1-[.12,.03,0][y]*x)))));for(let C of["neck_01","Head"])m(C,f(_*.45));for(let C of["clavicle_l","clavicle_r"])m(C,A(-r*.9).multiply(f(_)));[["r",0],["l",1]].forEach(([C,y])=>{let v=e.legs[y],E=e.hip,B=Math.atan2(v.kn.x-E.x,E.y-v.kn.y),N=2*B*a*(1-(e.ready||0)),k=B-N,U=Math.atan2(v.ft.x-v.kn.x,v.kn.y-v.ft.y)-N,F=Math.atan2(v.toe.x-v.ft.x,v.ft.y-v.toe.y)-N,V=this.rk!=null?this.rk:this.E.readyPh?1:0,O=(k-U)/2*V,Q=V,X=(k-O)*t*n+(v.lat||0),ce=1-t,ve=c["thigh_"+C].dir,Be=c["calf_"+C].dir,J=c["foot_"+C].dir,Z=Math.atan2(J.z,-J.y),me=P?new D(ve.x*(1-.65*P),ve.y,ve.z):ve,oe=P?new D(Be.x*(1-.55*P),Be.y,Be.z):Be;m("thigh_"+C,d(X).multiply(p(ve,M(me,k*ce+O*t)))),m("calf_"+C,d(X).multiply(p(Be,M(oe,U*ce-O*t+k*t*.5*(1-Q))))),m("foot_"+C,d(X).multiply(p(J,M(J,Z+(F-Z)*ce+T1*t)))),g("ball_"+C)}),[["r",0,-1],["l",1,1]].forEach(([C,y,v])=>{let E=e.arms[y],B=e.sh,N={x:E.el.x-B.x,y:E.el.y-B.y},k={x:E.hd.x-E.el.x,y:E.hd.y-E.el.y},U=Math.max(-1,Math.min(1,(E.hd.x-B.x)/.3))*o,F=(e.armOut||0)+(E.out||0),V=1-(this.armAct||0),O=new D(v*(.16-.075*V+F-.04*U),N.y,N.x).normalize(),Q=new D(v*(.06-.03*V+F*.8-.2*Math.max(0,U)+.06*Math.max(0,-U)),k.y,k.x).normalize(),X=this.runArm;if(X){let ve=X.S,Be=C==="r"?"R":"L",J=ve["sh"+Be],Z=ve["elb"+Be],me=ve["wr"+Be];O.lerp(new D(Z[2]-J[2],Z[1]-J[1],Z[0]-J[0]).normalize(),X.w).normalize(),Q.lerp(new D(me[2]-Z[2],me[1]-Z[1],me[0]-Z[0]).normalize(),X.w).normalize()}m("upperarm_"+C,p(c["upperarm_"+C].dir,O));let ce=h["upperarm_"+C];m("lowerarm_"+C,new $e().setFromAxisAngle(Q,(C==="l"?18:-18)*Ln).multiply(p(c["lowerarm_"+C].dir.clone().applyQuaternion(ce).normalize(),Q)).multiply(ce)),g("hand_"+C)})}armTo(e,t,n,s){let r=this.bones,o=this.J,a=this.worldQ,l=a["clavicle_"+e]||Fs,c=new $e().setFromUnitVectors(o["upperarm_"+e].dir,new D(...n).normalize());this.blendQ(r["upperarm_"+e].quaternion,l.clone().invert().multiply(c),t,"aU"+e),a["upperarm_"+e]=l.clone().multiply(r["upperarm_"+e].quaternion);let h=a["upperarm_"+e],u=new $e().setFromUnitVectors(o["lowerarm_"+e].dir,new D(...s).normalize());this.blendQ(r["lowerarm_"+e].quaternion,h.clone().invert().multiply(u),t,"aF"+e)}armFrame(e,t,n,s,r){let o=this.bones,a=this.J,l=this.worldQ,c=l["clavicle_"+e]||Fs,h=n.clone().normalize(),u=r.clone().addScaledVector(h,-r.dot(h)).normalize(),f=Math.cos(s/2),d=Math.sin(s/2),g=h.clone().multiplyScalar(f).addScaledVector(u,d),A=h.clone().multiplyScalar(f).addScaledVector(u,-d),m=h.clone().multiplyScalar(d).addScaledVector(u,-f),p=g.clone().multiplyScalar(-Math.sin(s)).addScaledVector(m,Math.cos(s)),M=yg(a["upperarm_"+e].dir,ni,g,m),b=yg(a["lowerarm_"+e].dir,ni,A,p);this.blendQ(o["upperarm_"+e].quaternion,c.clone().invert().multiply(M),t,"aU"+e),l["upperarm_"+e]=c.clone().multiply(o["upperarm_"+e].quaternion),this.blendQ(o["lowerarm_"+e].quaternion,l["upperarm_"+e].clone().invert().multiply(b),t,"aF"+e)}armUp(e,t,n=0){let s=e==="r"?-1:1;this.armTo(e,t,[s*.3,1,.12],[s*(.22+.3*n),1,.06-.1*Math.abs(n)])}armsHead(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.6,.7,.3],[-n*.95,.2,-.15])}}armsOut(e){for(let t of["r","l"]){let n=t==="r"?-1:1;this.armTo(t,e,[n*.92,-.3,.22],[n*.7,-.05,.7])}}header(e){let t=this.bones,n=e<.3?-.12*Math.sin(Math.PI*e/.3):e<.85?.38*Math.sin(Math.PI*(e-.3)/.55):0;this.hdrUp=n;let s=e<.45?-.35*nt((e-.25)/.2):e<.6?-.35+.9*nt((e-.45)/.15):.55*(1-nt((e-.6)/.3)),r=new $e().setFromAxisAngle(Fc,s);t.Head.quaternion.multiply(r),t.neck_01.quaternion.multiply(r)}nearest(){let e=new D,t=null;for(let{mesh:a,arm:l,cloth:c}of this.parts){a.skeleton.update();let h=a.geometry.attributes.position.count;for(let u=0;u<h;u+=2){if(l[u])continue;a.getVertexPosition(u,e),e.applyMatrix4(a.matrixWorld);let f=-e.x-c[u]*this.sc;(!t||f<t.y)&&(t={y:f,z:e.y,i:u,mesh:a})}}let n=t.mesh.geometry.attributes.skinIndex,s=t.mesh.geometry.attributes.skinWeight,r=0,o=-1;for(let a=0;a<4;a++){let l=s.getComponent(t.i,a);l>o&&(o=l,r=n.getComponent(t.i,a))}if(t.part=t.mesh.skeleton.bones[r].name,this.hairBig){this.hairBig.getWorldPosition(e);let a=-e.x-this.hairR*this.sc;a<t.y&&(t={y:a,z:e.y,part:"hair"})}return t}},zc=class{constructor(e,t,n){this.E=n,this.scene=new jt,e.add(this.scene),this.list=[],this.flashes=[],this.shadowTex=kt(64,64,m=>{let p=m.createRadialGradient(32,32,2,32,32,30);p.addColorStop(0,"rgba(0,0,0,.3)"),p.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=p,m.fillRect(0,0,64,64)});let s={E:n,P:{},scene:this.scene,shadowTex:this.shadowTex,hdr:!1},r=(m,p)=>m+Math.random()*(p-m),o=m=>m[Math.floor(Math.random()*m.length)],a=new Ze({color:"#1d1f24",roughness:.7}),l=new Ze({color:"#e9e3d4",roughness:.6}),c=kt(128,128,(m,p,M)=>{let b=m.createRadialGradient(64,64,2,64,64,64);b.addColorStop(0,"rgba(255,248,225,.9)"),b.addColorStop(.25,"rgba(255,240,210,.35)"),b.addColorStop(1,"rgba(255,240,210,0)"),m.fillStyle=b,m.fillRect(0,0,p,M)}),h={x:0,y:.5},u=.2,f={x:Math.sin(u)*.52,y:h.y+Math.cos(u)*.52},d=m=>({kn:{x:.4+m,y:.47},ft:{x:.43+m,y:.04},toe:{x:.58+m,y:.02}}),g=()=>({el:{x:f.x+.1,y:f.y-.24},hd:{x:f.x+.2,y:f.y+.12},out:-.09}),A={hip:h,lean:u,sh:f,legs:[d(.02),d(-.02)],arms:[g(),g()],armOut:0};for(let m=-16;m<=16.01;m+=r(2,3.4)){if(Math.abs(m)<4.8)continue;let p=m+r(-.2,.2),M=-3.4+r(-.5,.5),b=p*r(-.1,.5),x=r(4,16),P=Math.random()<.4,_=P?"#d9e34a":o(["#3a4252","#6b7280","#3d5a9a","#8e95a3","#7a6a4f","#2f6b5a","#1f2430"]),T=o(["#1a1c22","#2b2f3a","#4a4336","#1f2a3a"]),C={shirt:_,shirt2:_,shorts:T,socks:T,trim:_,plain:!0,long:!0,sponsor:P?"PRESS":""},y={x:p,y:M,vx:0,vy:0,skin:o(Uc),hair:o(["#1b1410","#2b1d14","#4a3020","#6b4a2a","#151515"]),num:1+Math.floor(Math.random()*30),hs:o([0,0,0,1,3]),ls:!0,boot:"#1b1d22",cap:Math.random()<.6,lens:r(.3,.5),r:Math.random(),yaw:Math.atan2(x-M,b-p)},v=new Hc(s,y,C,"press",t);v.applyPose(A,0,1,0),v.model.position.y=0,v.model.updateMatrixWorld(!0),v.model.position.y=-v.lowest(),v.model.updateMatrixWorld(!0),v.model.traverse(oe=>{oe.isMesh&&oe.name!=="Body"&&(oe.castShadow=!1,oe.userData.caster=!1)});let E=oe=>{let ge=new D;return v.bones[oe].getWorldPosition(ge),v.group.worldToLocal(ge)},B=E("hand_l"),N=E("hand_r"),k=E("thigh_l"),U=E("thigh_r"),F=E("Head"),V=B.clone().add(N).multiplyScalar(.5);V.z+=.05,V.y=F.y-.02;let O=Math.min(k.y,U.y)-.09,Q=(k.z+U.z)/2-.02,X=(oe,ge,Ee)=>new _i(oe,ge,Ee),ce=(oe,ge,Ee=10)=>new Pn(oe,oe,ge,Ee),ve=[Math.PI,1.05,-1.05].map(oe=>{let ge=Math.hypot(.2,O),Ee=Math.atan2(.2,O);return ce(.012,ge,6).rotateX(-Ee).rotateY(oe).translate(Math.sin(oe)*.1,O/2,Q+Math.cos(oe)*.1)}),Be=Ns([ce(.16,.035,12).translate(0,O,Q),...ve,X(.15,.1,.08).translate(V.x,V.y,V.z),ce(.062,.05,14).rotateX(Math.PI/2).translate(V.x,V.y,V.z+.07+y.lens),ce(.012,V.y,6).translate(V.x,V.y/2,V.z+.04+y.lens*.6)]),J=ce(.05,y.lens,14).rotateX(Math.PI/2).translate(V.x,V.y,V.z+.04+y.lens/2),Z=new ke(Ns([Be,J],!0),[a,l]);if(Z.castShadow=!1,v.group.add(Z),y.cap){let oe=v.head,ge=Math.max(oe.skull.half,oe.skull2.half)+.012,Ee=(oe.mid.front+oe.mid.back)/2,qe=new Ze({color:o(["#1a1c22","#2b2f3a","#8a1c1c","#f2f2f2","#1f3d6b","#d9e34a"]),roughness:.85}),At=Ns([ce(ge,.045,16).translate(0,0,0),X(ge*1.3,.012,.11).translate(0,-.016,ge*.9)]);v.pin("Head",new ke(At,qe),new D(0,oe.top+.004,Ee))}let me=new Mi(new hi({map:c,blending:Ni,depthWrite:!1,transparent:!0,opacity:.9}));me.scale.set(2.4,2.4,1),me.position.set(V.x,V.y+.1,V.z+.12),me.visible=!1,me.ph=y,v.group.add(me),this.flashes.push(me),v.group.position.copy(Ge(p,M,0)),v.hdg={x:Math.cos(y.yaw),y:Math.sin(y.yaw)},v.group.rotation.y=Math.atan2(-v.hdg.y,-v.hdg.x),v.shadow.scale.set(1,1,1),this.list.push(v)}this.full=.93}setShadows(e){this.scene.traverse(t=>{t.isMesh&&t.userData.caster&&(t.castShadow=!!e)})}setFull(e){this.full=e;for(let t of this.list)t.group.visible=e>=.9||t.p.r<.4}update(e,t){if(!e)return;let n=1-Math.exp(-t/.4);for(let s of this.list){let r=s.p,a=Math.atan2(e.y-r.y,e.x-r.x)-r.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));let l=r.yaw+Math.max(-.95,Math.min(.95,a)),c=Math.atan2(s.hdg.y,s.hdg.x),h=l-c;h=Math.atan2(Math.sin(h),Math.cos(h)),c+=h*n,s.hdg={x:Math.cos(c),y:Math.sin(c)},s.group.rotation.y=Math.atan2(-s.hdg.y,-s.hdg.x)}}},Fc=new D(1,0,0),qa=new D(0,1,0),ni=new D(0,0,1),Fs=new $e,T1=.2;function yg(i,e,t,n){let s=i.clone().normalize(),r=e.clone().addScaledVector(s,-e.dot(s)).normalize(),o=t.clone().normalize(),a=n.clone().addScaledVector(o,-n.dot(o)).normalize(),l=new je().makeBasis(s,r,s.clone().cross(r)),c=new je().makeBasis(o,a,o.clone().cross(a));return new $e().setFromRotationMatrix(c.multiply(l.transpose()))}function C1(i){let e=i.slice().sort((r,o)=>r[0]-o[0]||r[1]-o[1]),t=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[];for(let r of e){for(;n.length>=2&&t(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}let s=[];for(let r=e.length-1;r>=0;r--){let o=e[r];for(;s.length>=2&&t(s[s.length-2],s[s.length-1],o)<=0;)s.pop();s.push(o)}return n.pop(),s.pop(),n.concat(s)}function R1(i,e,t,n){let s=0,r=0;for(let[u,f]of i)s+=u,r+=f;s/=i.length,r/=i.length;let o=i.map(([u,f])=>{let d=u-s,g=f-r,A=Math.hypot(d,g)||1;return[u+d/A*n,f+g/A*n]}),a=[],l=o.length,c=(u,f,d)=>a.push(...u,...f,...d);for(let u=0;u<l;u++){let[f,d]=o[u],[g,A]=o[(u+1)%l];c([f,e,d],[f,t,d],[g,t,A]),c([f,e,d],[g,t,A],[g,e,A]),c([s,t,r],[g,t,A],[f,t,d])}let h=new Kt;return h.setAttribute("position",new ut(a,3)),h.computeVertexNormals(),h}function P1(i,e){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uLag; uniform vec3 uHC; uniform vec3 uHR;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
{ float e = length((position - uHC) / uHR); transformed += uLag * smoothstep(.98, 1.3, e) * smoothstep(uHC.y - .02, uHC.y + .1, position.y); }`)},i.customProgramCacheKey=()=>"hairsway1",i}function I1(i,e,t,n,s,r,o,a=1,l=40,c=14){let h=[],u=[],f=[],d=[],g=[],A=a*9301+49297,m=()=>(A=(A*9301+49297)%233280,A/233280);for(let M=0;M<=l;M++){let b=M/l*Math.PI*2,x=Math.cos(b),P=Math.max(0,x)**2,_=Math.max(0,-x)**2,T=s*P+o*_+r*(1-P-_);for(let C=0;C<=c;C++){let y=C/c,v=1-nt((y-.78)/.22),E=n(b,y)*v+(M<l?(m()-.5)*.003*v:0),B=T*y,N=Math.sin(B),k=(i+E)*N*Math.sin(b),U=(e+E)*Math.cos(B),F=(t+E)*N*x;h.push(k,U,F);let V=new D(k/((i+E)*(i+E)),U/((e+E)*(e+E)),F/((t+E)*(t+E))).normalize();u.push(V.x,V.y,V.z),f.push(k/i*2.5,F/t*2.5-U/e*1.5);let O=1-.3*nt((y-.55)/.45);d.push(O,O,O)}}for(let M=0;M<=c;M++){let b=M*3,x=(l*(c+1)+M)*3;h[x]=h[b],h[x+1]=h[b+1],h[x+2]=h[b+2]}for(let M=0;M<l;M++)for(let b=0;b<c;b++){let x=M*(c+1)+b,P=x+c+1;g.push(x,x+1,P,P,x+1,P+1)}let p=new Kt;return p.setAttribute("position",new ut(h,3)),p.setAttribute("normal",new ut(u,3)),p.setAttribute("uv",new ut(f,2)),p.setAttribute("color",new ut(d,3)),p.setIndex(g),p}function L1(){let i=kt(512,512,(e,t,n)=>{e.fillStyle="#ffffff",e.fillRect(0,0,t,n);let s=7,r=()=>(s=(s*9301+49297)%233280,s/233280);for(let o=0;o<6400;o++){let a=r()*t,l=80+r()*240,c=r()*n,h=(r()-.5)*20,u=150+Math.floor(r()*90);e.strokeStyle=`rgb(${u},${u},${u})`,e.lineWidth=.6+r()*1.2,e.globalAlpha=.55;for(let f of[-n,0,n])e.beginPath(),e.moveTo(a,c+f),e.lineTo(a+h,c+l+f),e.stroke()}});i.wrapS=i.wrapT=Kn,i.colorSpace=Cn,i.anisotropy=8;try{let e=i.image.getContext("2d").getImageData(0,0,512,512).data,t=0;for(let n=0;n<e.length;n+=4)t+=e[n];i.userData.mean=t/(e.length/4)/255}catch{i.userData.mean=.8}return i}function D1(i,e){let t=i===0?[[-.06,0],[-.05,.009],[-.02,.014],[0,.016],[.15,.021],[.35,.025],[.6,.027],[.85,.026],[1,.024],[1.08,.019],[1.14,.011],[1.17,0]]:[[-.14,0],[-.11,.012],[-.06,.019],[0,.023],[.25,.021],[.5,.017],[.75,.011],[.9,.0065],[1,.003],[1.05,0]],n=new yc(t.slice().reverse().map(([l,c])=>new tt(c,-l*e)),18),s=n.attributes.position,r=n.attributes.uv,o=s.count,a=new Float32Array(o*3);for(let l=0;l<o;l++){let c=-s.getY(l)/e;r.setXY(l,r.getX(l)*2,(-s.getY(l)+i*e)/.09);let h=i===0?.7+.3*nt(c/.35):1;a[l*3]=a[l*3+1]=a[l*3+2]=h}return n.setAttribute("color",new ut(a,3)),n}function B1(i,e){let s={x:i.hip.x,y:i.hip.y-.08*e};for(let h of i.legs){let u=h.ft.x-s.x,f=h.ft.y-s.y,d=Math.hypot(u,f),g=.47+.47-.004;d>g&&(u*=g/d,f*=g/d,d=g);let A=Math.atan2(f,u),m=Math.acos(Math.max(-1,Math.min(1,(.47*.47+d*d-.47*.47)/(2*.47*d)))),p=A+m;h.kn={x:s.x+Math.cos(p)*.47,y:s.y+Math.sin(p)*.47},h.ft={x:s.x+u,y:s.y+f}}i.hip=s,i.lean+=.2*e;let r={x:s.x+Math.sin(i.lean)*.52,y:s.y+Math.cos(i.lean)*.52},o=i.sh;i.sh=r,i.head={x:r.x+Math.sin(i.lean)*.2,y:r.y+.2};let a=h=>({x:h.x+r.x-o.x,y:h.y+r.y-o.y}),l={x:r.x+.14,y:r.y-.3},c={x:r.x+.3,y:r.y-.46};i.arms=i.arms.map(h=>({el:mg(a(h.el),l,e),hd:mg(a(h.hd),c,e)})),i.armOut=.13*e}var N1=.125;var bg=new D(0,1,0),$a=new D;function wg(){return{last:null,lastT:null,z:0,w:new D,air:!1}}function Eg(i,e,t,n,s,r){let o=i.lastT==null?0:s-i.lastT;if(i.last&&(o<0||o>.25)&&(i.last=null,i.w.set(0,0,0),i.air=!1),i.last&&o>1e-4){$a.copy(t).sub(i.last).setY(0);let a=$a.length(),l=(n-i.z)/o;if(n<.03&&Math.abs(l)<.6)a>1e-5?i.w.copy(bg).cross($a).normalize().multiplyScalar(a/N1/o):i.w.multiplyScalar(Math.exp(-o*6)),i.air=!1;else{if(!i.air){let h=a>1e-5?bg.clone().cross($a).normalize():new D(1,0,0);i.w.copy(h).multiplyScalar(l>3?-44:19),i.air=!0}i.w.multiplyScalar(Math.exp(-o*.15))}let c=Math.min(.45,i.w.length()*o);c>1e-6&&e.rotateOnWorldAxis($a.copy(i.w).normalize(),c)}if(i.last=(i.last||new D).copy(t),i.lastT=s,i.z=n,r){let a=1+Math.min(n,5)*.12;r.scale.set(a,a,1),r.material.opacity=Math.max(.12,1-n*.3)}}var md={};M0(md,{M:()=>_e,away:()=>Xo,bankVer:()=>pd,call:()=>ud,codeFromLink:()=>Xc,create:()=>od,join:()=>ad,leave:()=>qo,link:()=>dd,me:()=>F1,myName:()=>sd,oppName:()=>Os,other:()=>ts,poll:()=>dr,ready:()=>hd,serverNow:()=>qr,setName:()=>rd,start:()=>cd,startAt:()=>fd,stopPoll:()=>pr,watch:()=>ld});var Sg=new URLSearchParams(location.search),k1=Sg.get("api")||(/netlify\.app$/.test(location.hostname)?"/api/match":"https://aroffside-trainer.netlify.app/api/match"),Tg="gg3d.name",_e={on:!1,code:"",pid:"",token:"",name:"",L:2,n:10,set:null,host:"",st:null,offset:0,alone:!1,timer:0,onState:null,err:"",rtt:null,late:0},sd=()=>{try{return localStorage.getItem(Tg)||""}catch{return""}},rd=i=>{_e.name=i;try{localStorage.setItem(Tg,i)}catch{}};async function fr(i,e){let t=Date.now(),n=await fetch(k1,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({op:i,...e})}),s=null;try{s=await n.json()}catch{}if(!n.ok)throw new Error(s&&s.error?s.error:"The match server did not answer ("+n.status+")");let r=Date.now()-t;return s&&s.now&&(_e.rtt==null||r<=_e.rtt+40)&&(_e.rtt=r,_e.offset=s.now-(t+Date.now())/2),s}var Wc=()=>({code:_e.code,pid:_e.pid,token:_e.token}),qr=()=>Date.now()+_e.offset,ts=()=>_e.st&&_e.st.players?_e.st.players[_e.pid==="A"?"B":"A"]:null,F1=()=>_e.st&&_e.st.players?_e.st.players[_e.pid]:null,Os=()=>ts()&&ts().name||_e.host||"your friend",Xo=()=>{let i=ts();return!i||i.gone||qr()-i.seen>3e4};async function od(i,e,t,n,s){rd(i);let r=await fr("create",{name:i,L:e,n:t,set:n,ver:s});return Object.assign(_e,{on:!0,watching:!1,code:r.code,pid:"A",rtt:null,token:r.token,L:e,n:t,set:n,host:i,st:null,alone:!1,err:""}),r}async function ad(i,e,t){rd(e);let n=await fr("join",{code:i,name:e,ver:t});return Object.assign(_e,{on:!0,watching:!1,code:n.code,pid:"B",rtt:null,token:n.token,L:n.L,n:n.n,set:n.set,host:n.host,st:null,alone:!1,err:""}),n}async function ld(i){pr();let e=await fr("watch",{code:i});return Object.assign(_e,{on:!0,watching:!0,code:e.code,pid:"",token:"",rtt:null,L:e.L,n:e.n,set:e.set,host:"",st:e,alone:!1,err:""}),e}var cd=()=>fr("start",Wc()).then(Qc),hd=i=>fr("ready",{...Wc(),i}).then(Qc),ud=(i,e,t)=>fr("call",{...Wc(),i,res:e,score:t}).then(Qc);async function qo(){let i=_e.on;if(pr(),_e.on=!1,i&&_e.code&&_e.pid)try{await fr("leave",Wc())}catch{}_e.code="",_e.st=null,_e.watching=!1}function Qc(i){return _e.st=i,_e.onState&&_e.onState(i),i}function dr(i){pr();let e=async()=>{if(_e.on){try{Qc(await fr("state",{code:_e.code})),_e.err=""}catch(t){_e.err=t.message}_e.on&&(_e.timer=setTimeout(e,i))}};e()}function pr(){clearTimeout(_e.timer),_e.timer=0}var fd=i=>_e.st&&_e.st.startAt&&_e.st.startAt[i]!=null?_e.st.startAt[i]:null,dd=()=>{let i=location.hostname,e=location.origin+location.pathname.replace(/[^/]*$/,"");return(/netlify\.app$/.test(i)?e:/^(127\.0\.0\.1|localhost)$/.test(i)?e+"3d.html":"https://aroffside-trainer.netlify.app/")+"?m="+_e.code},Xc=()=>(Sg.get("m")||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4);function pd(i){let e=2166136261,t=JSON.stringify(i);for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619)>>>0;return e.toString(16)}var Vn=(i,e,t)=>new D(i,e,t),ii=i=>Vn(i[0],i[1],i[2]),mr=Vn(0,1,0),U1=["upperarm","lowerarm","hand"],O1=["index","middle","ring","pinky"],Rg=i=>i.traverse(e=>{e.isLight&&e.layers.enable(1)});function gd(i,e,t,n){let s=i.clone().normalize(),r=e.clone().addScaledVector(s,-e.dot(s)).normalize(),o=t.clone().normalize(),a=n.clone().addScaledVector(o,-n.dot(o)).normalize(),l=new je().makeBasis(s,r,s.clone().cross(r)),c=new je().makeBasis(o,a,o.clone().cross(a));return new $e().setFromRotationMatrix(c.multiply(l.transpose()))}function Ad(i,e,t,n){let s=i.J,r=(A,m)=>new $e().setFromAxisAngle(A,m),o=[],a=s["index_01_"+e],l=s["middle_01_"+e],c=s["pinky_01_"+e],h=s["thumb_01_"+e];if(!a||!l||!c||!h)return o;let u=ii(a.head).sub(ii(c.head)).normalize(),f=a.dir.clone().cross(u).normalize();f.dot(ii(h.head).sub(ii(a.head)))<0&&f.negate();for(let A of O1){let m=s[`${A}_01_${e}`]&&s[`${A}_01_${e}`].dir;if(!m)continue;let p=-Math.atan2(l.dir.clone().cross(m).dot(f),l.dir.dot(m))*.85,M=m.clone().applyQuaternion(r(f,p));["01","02","03"].forEach((b,x)=>{let P=i.bones[`${A}_${b}_${e}`];if(!P)return;let _=x?s[P.name].dir:M,T=r(_.clone().cross(f).normalize(),t[A][x]);x||T.multiply(r(f,p)),o.push({b:P,q:T})})}let d=i.bones["thumb_01_"+e],g=s["index_02_"+e];d&&g&&o.push({b:d,q:new $e().slerp(new $e().setFromUnitVectors(h.dir,ii(g.head).sub(ii(h.head)).normalize()),n[0])});for(let[A,m]of[["02",n[1]],["03",n[2]]]){let p=i.bones[`thumb_${A}_${e}`];p&&o.push({b:p,q:r(s[p.name].dir.clone().cross(f).normalize(),m)})}return o}function Cg(i,e){let t=i.J,n=t["hand_"+e].dir.clone(),s=ii(t["index_01_"+e].head).sub(ii(t["pinky_01_"+e].head));return s.addScaledVector(n,-s.dot(n)).normalize(),e==="r"?s.cross(n).normalize():n.cross(s).normalize()}function Pg(i,e,t,n,s,r,o){let a=i.f,l=a.J,c=e==="r"?-1:1,h=Vn(c*.5,-1,-.3);h.addScaledVector(t,-h.dot(t)).normalize();let u=Math.cos(n/2),f=Math.sin(n/2),d=t.clone().multiplyScalar(u).addScaledVector(h,f).normalize(),g=t.clone().multiplyScalar(u).addScaledVector(h,-f).normalize(),A=i.palm[e],m=s.clone().addScaledVector(g,-s.dot(g)).normalize(),p=g.clone().multiplyScalar(Math.cos(r)).addScaledVector(m,-Math.sin(r)).normalize(),M=m.clone().multiplyScalar(Math.cos(r)).addScaledVector(g,Math.sin(r)).normalize(),b=gd(l["upperarm_"+e].dir,A,d,m),x=gd(l["lowerarm_"+e].dir,A,g,m),P=gd(l["hand_"+e].dir,A,p,M),_=a.worldQ["clavicle_"+e]||new $e;o["upperarm_"+e]=_.clone().invert().multiply(b),o["lowerarm_"+e]=b.clone().invert().multiply(x),o["hand_"+e]=x.clone().invert().multiply(P)}function Ig(i,e,t,n,s,r){let o=new Qo(i,{defs:[],atts:[],gk:null,passer:null,extras:[],officials:[n],venue:s},e,t),a=o.list[0],l=a.parts[0].mesh,c=l.geometry,h=c.attributes.skinIndex,u=c.attributes.skinWeight,f=l.skeleton.bones,d=c.attributes.aRest,g=new Uint8Array(d.count);for(let _=0;_<d.count;_++){let T=0,C=-1;for(let v=0;v<4;v++){let E=u.getComponent(_,v);E>C&&(C=E,T=h.getComponent(_,v))}let y=f[T].name;g[_]=/^(upperarm|lowerarm|hand|index|middle|ring|pinky|thumb)_/.test(y)||/^clavicle_/.test(y)&&Math.abs(d.getX(_))>.15?1:0}let A=c.index.array,m=[];for(let _=0;_<A.length;_+=3)g[A[_]]&&g[A[_+1]]&&g[A[_+2]]&&m.push(A[_],A[_+1],A[_+2]);c.setIndex(m),a.shadow.visible=!1,a.model.traverse(_=>{_.isMesh&&_!==l&&(_.visible=!1)}),r&&r(a),a.group.traverse(_=>{_.layers.set(1),_.isMesh&&(_.castShadow=!1)});let p={P:o,f:a,base:{},sets:{}},M=a.J;for(let _ of["r","l"])for(let T of U1)p.base[T+"_"+_]=a.bones[T+"_"+_].quaternion.clone();let b={index:[.04,.06,.04],middle:[.06,.08,.05],ring:[.09,.11,.07],pinky:[.12,.14,.09]},x={index:[.35,.55,.3],middle:[.45,.6,.35],ring:[.6,.7,.4],pinky:[.7,.8,.45]},P={index:[1.05,1.25,.7],middle:[1.15,1.3,.7],ring:[1.2,1.3,.7],pinky:[1.25,1.25,.65]};for(let _ of["r","l"])p.sets["open_"+_]=Ad(a,_,b,[.45,.1,.1]),p.sets["card_"+_]=Ad(a,_,x,[.75,.25,.35]),p.sets["grip_"+_]=Ad(a,_,P,[.85,.45,.5]),p.sets["rest_"+_]=a.fing?a.fing.filter(T=>T.b.name.endsWith("_"+_)).map(T=>({b:T.b,q:T.R.clone()})):[];p.palm={r:Cg(a,"r"),l:Cg(a,"l")};{let _=ii(M.upperarm_r.head),T=ii(M.lowerarm_r.head),C=ii(M.hand_r.head),y=ii(M.middle_01_r.head);p.len=(T.sub(_).length()+C.clone().sub(ii(M.lowerarm_r.head)).length()+y.sub(C).length()*1.6)*a.sc}return a.group.position.set(0,0,0),a.group.rotation.set(0,0,0),a.group.updateMatrixWorld(!0),p.eyeG=ii(M.eye).setX(0).sub(ii(M.Head.head)).applyMatrix4(a.bones.Head.matrixWorld),p.shG=a.bones.upperarm_r.getWorldPosition(Vn(0,0,0)),a.group.visible=!1,p}function qc(i,e,t,n,s){let r=i.f.bones;for(let o in i.base){let a=r[o],l=e&&e.q[o]?e.q[o]:i.base[o],c=t.q[o]||i.base[o];a.quaternion.copy(l).slerp(c,n).slerp(i.base[o],s)}for(let o of["r","l"]){let a=i.sets[(e?e.fing[o]:"rest")+"_"+o],l=i.sets[t.fing[o]+"_"+o],c=i.sets["rest_"+o];for(let h=0;h<l.length;h++){let u=l[h].q.clone();a[h]&&u.copy(a[h].q).slerp(l[h].q,n),c[h]&&u.slerp(c[h].q,s),l[h].b.quaternion.copy(u)}}}function Lg(i,e,t,n){if(!t||!t.group.visible)return;let s=e.background,r=i.autoClear,o=i.shadowMap.autoUpdate,a=n.near,l=n.layers.mask;e.background=null,i.autoClear=!1,i.shadowMap.autoUpdate=!1,i.clearDepth(),n.near=.02,n.updateProjectionMatrix(),n.layers.set(1),i.render(e,n),n.layers.mask=l,n.near=a,n.updateProjectionMatrix(),i.autoClear=r,i.shadowMap.autoUpdate=o,e.background=s}var fe=i=>document.querySelector(i),Gi=i=>[...document.querySelectorAll(i)],Me={genClip,offSet,at,vel,pspd,facing,poseOn,phase,strideLen,pose,readyPh,kickPose,kickStyle,appealsOf,reactOf,leadPart,arLineY,arPos,ballAt,planShot,revealMargin,explain,playFacts,arCam,offPoints,rankOf,rankBadge,secondView,offReview,offWeakHtml,sfxKick,sfxShot,sfxUp,sfxPost,liveLineY,OFF_LV,OFS_BANK,RANKS,SIDE,LENS,KIT,offSig,OFS_SHOW:typeof OFS_SHOW<"u"?OFS_SHOW:[]},Ja=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),Hg='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.2 2.4-5 3.4-7.4.5 1.6 1.4 2.4 2.4 2.8C11.6 7 13 4.6 15.4 3c-.4 3 1.4 4.8 2.4 6.8.6 1.2.2 2.6.2 3.6 0 4-2.6 7.6-6 7.6z"/></svg>',Ke=S.offside;Ke.level=Ke.level||2;Ke.xp=Ke.xp||0;Ke.best=Ke.best||0;Ke.sessions=Ke.sessions||[];Ke.seen=Ke.seen||[];Ke.flagged=Ke.flagged||[];save();Ke.setN=[5,10,20,30].includes(Ke.setN)?Ke.setN:10;var Ed=i=>i===10?Ke.best||0:(Ke.bests||{})[i]||0,H1=(i,e)=>{i===10?Ke.best=e:(Ke.bests=Ke.bests||{})[i]=e},ue={plays:[],idx:0,res:[],score:0,streak:0,bestStreak:0,banked:!0},kd=(i,e,t)=>i+e+"-"+(t>>>0).toString(36).toUpperCase(),gr=typeof OFS_OLD<"u"?OFS_OLD:{},Fd=(i,e)=>Object.keys(gr).find(t=>gr[t][0]===i&&gr[t][2]===e),cl=i=>{let e=i&&typeof OFS_NO<"u"&&OFS_NO[i.L+":"+i.seed];if(e)return String(e);let t=i&&Fd(i.L,i.seed);return t?t+" \xB7 RETIRED":i&&i.seed!=null?kd("O",i.L,i.seed):""},zg=i=>{if(!i)return null;let e=typeof OFS_NO<"u"&&Object.keys(OFS_NO).find(t=>OFS_NO[t]===i);return e?e.split(":").map(Number):gr[i]?[gr[i][0],gr[i][2]]:null},sn=new URLSearchParams(location.search),tl=zg(+sn.get("clip")),hs=+sn.get("seed")||(tl?tl[1]:0),Yo=sn.get("kind"),z1=+sn.get("L")||(tl?tl[0]:0),vd=sn.get("venue"),xd=sn.get("wx"),yd=sn.get("pro"),Ar=(sn.get("clips")||"").split(/[\s,]+/).filter(Boolean).slice(0,30).map(i=>({no:String(+i||i),at:zg(+i)})),Ud=()=>Ar.length?Ar.filter(i=>i.at).map(i=>i.no):tl?[String(+sn.get("clip"))]:[],Rt={on:!1,code:"",shown:-1,revealed:-1,at:null,log:[]},Et={on:!1,names:["",""],score:[0,0],picks:[null,null],log:[]},Od=()=>{let i=Ud();return i.length?i.length===1?`From your link: clip ${i[0]}.`:`From your link: clips ${i.slice(0,-1).join(", ")} and ${i[i.length-1]}, in that order.`:""},Dg=()=>{let i=Ar.filter(e=>e.at).map(e=>Gg(e.at[0],e.at[1])).filter(Boolean);return i.length&&i.every(e=>e.L===i[0].L)?i:[]},Gg=(i,e)=>{let t=Me.OFS_BANK[i].find(l=>l[1]===e);if(!t){let l=Fd(i,e);l&&(t=[gr[l][1],e])}if(!t)return null;let[n,s,r,o,a]=t[0].split("|");return Me.genClip(i,{kind:n,off:s==="1",two:r==="-"?void 0:r==="1",n:+o,fem:a==="1"},t[1])},fs=sn.get("app")==="1",G1=()=>{save(),qo(),location.href="./#test"},Hi=fe("#app"),si=fe("#view"),Wi=fe("#gl"),Bn=new fc({canvas:Wi,antialias:!0,powerPreference:"high-performance"});Bn.setPixelRatio(Math.min(2,window.devicePixelRatio||1));Bn.outputColorSpace=dn;Bn.toneMapping=sf;Bn.toneMappingExposure=1.1;Bn.shadowMap.enabled=!0;Bn.shadowMap.type=nf;var kn=new pc;kn.background=new ye("#0a0e17");var Qt=new xn(40,1,.5,900),Wn=sg(kn,{});kn.add(Qt);Qt.add(Wn.rain);var Vt=390,Ft=540,W=null,vr=null,Xt=null,fi=null,Ti=null,Ve="home",dt=0,Zo=0,Bg=0,Vg=0,ia=!1,Sd=0,Sn=[],di=[1/0,1/0],_r=null,xr=null,pi=null,nl=0,Zc=2,Nn=2,Ut=!1,pn=!1;function Hd(){!W||W.throwIn||Me.arCam(W,Vt,Ft)}function oa(){let i=Vt,e=Ft,t=!!(W&&W.throwIn),n=W&&W._kz?W._kz.z1:1,s=Me.SIDE.x,r=Me.SIDE.h,o=Math.min(i,e*(i>e?1.05:.74))*(i>e?Me.LENS.land:Me.LENS.port)*Me.SIDE.f*n,a=e*(i>e?t?.16:.36:t?.12:.44)-o*r/(34-s);return{f:o,hor:a,camX:s,camH:Me.SIDE.h}}var Jo=()=>Vt*(W&&W.keeperPlay?.34:.58),Td=i=>il(W._cam.ar,i),il=(i,e)=>{let t=W._cam,n=Math.max(0,Math.min(t.N-1.001,(e+7)/t.DT)),s=Math.floor(n);return i[s]+(i[s+1]-i[s])*(n-s)};function zd(){let i=si.getBoundingClientRect(),e=Math.max(200,Math.round(i.width)),t=Math.max(160,Math.round(i.height));e===Vt&&t===Ft||(Vt=e,Ft=t,Bn.setSize(Vt,Ft,!1),Wn.view(Ft*Bn.getPixelRatio()),Wn.setGfx({mapPx:Math.max(Vt,Ft)}),Hd())}var Wg=0,$o=1,Qg=0,Gd=0,Vd=Me.SIDE.x,Wd=Me.SIDE.h,Qd=!1;function Hs(i,e,t,n=t.f,s=t.hor){Gd=i,Wg=e,$o=n,Qg=s,Vd=t.camX,Wd=t.camH,Qd=!1,Qt.position.copy(Ge(t.camX,i,t.camH)),Qt.rotation.set(0,0,0),Qt.fov=2*Math.atan(Ft/(2*n))*180/Math.PI,Qt.aspect=Vt/Ft,Qt.setViewOffset(Vt,Ft,Vt/2-e,Ft/2-s,Vt,Ft),Qt.updateProjectionMatrix()}var Si=(i,e,t=0)=>{if(Qd){let s=Ge(i,e,t),r=Math.max(.5,s.distanceTo(Qt.position)),o=s.project(Qt);return{x:(o.x+1)/2*Vt,y:(1-o.y)/2*Ft,s:$o/r,d:r}}let n=Math.max(.5,i-Vd);return{x:Wg-$o*(e-Gd)/n,y:Qg+$o*(Wd-t)/n,s:$o/n,d:n}};function sl(i,e,t,n=1){Qd=!0,$o=t.f*n,Wd=t.camH,Vd=i.x,Gd=i.y,Qt.position.copy(Ge(i.x,i.y,t.camH)),Qt.lookAt(Ge(e.x,e.y,e.z==null?1:e.z)),Qt.fov=2*Math.atan(Ft/(2*t.f*n))*180/Math.PI,Qt.aspect=Vt/Ft,Qt.clearViewOffset(),Qt.updateProjectionMatrix(),Qt.updateMatrixWorld()}var aa=()=>!!(W&&W.pk&&!W.var);function Xd(i){let e=Me.ballAt(W,i),t=Ja((i-(W.pk.ta-.1))/.4),n={x:0,y:5.8,z:.3};return{x:n.x+(e.x-n.x)*t,y:n.y+(e.y-n.y)*t,z:n.z+((e.z||0)+.2-n.z)*t}}function $r(i){let e=oa();aa()?sl(Me.arPos(W,i),Xd(i),e):W.throwIn?Hs(W.camFix,Jo(),e):Hs(il(W._cam.ar,i),il(W._cam.cxp,i),e)}function V1(i){let e=oa();Hs(24+9*Math.sin(i/11e3),Vt*.5,e)}var W1=kt(512,256,(i,e,t)=>{i.fillStyle="#f6f7f9",i.fillRect(0,0,e,t);let n=(a,l,c,h,u)=>{i.strokeStyle=u,i.lineWidth=h,i.lineCap="round",i.beginPath();for(let f=-20;f<=e+20;f+=4){let d=c+l*Math.sin(f/e*Math.PI*4+a);f===-20?i.moveTo(f,d):i.lineTo(f,d)}i.stroke()},s=[[0,72,128,26],[Math.PI,72,128,26]];s.forEach(a=>n(a[0],a[1],a[2],a[3]+5,"#d8232a")),s.forEach(a=>n(a[0],a[1],a[2],a[3],"#15171c"));let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");s.forEach(a=>{o.strokeStyle="#000",o.lineWidth=a[3]-5,o.lineCap="round",o.beginPath();for(let l=-20;l<=e+20;l+=4){let c=a[2]+a[1]*Math.sin(l/e*Math.PI*4+a[0]);l===-20?o.moveTo(l,c):o.lineTo(l,c)}o.stroke()}),o.globalCompositeOperation="source-in",o.strokeStyle="#e0b85a",o.lineWidth=1.7;for(let a=-t;a<e+t;a+=6)o.beginPath(),o.moveTo(a,0),o.lineTo(a+t*.8,t),o.stroke();for(let a=-t;a<e+t;a+=23)o.beginPath(),o.moveTo(a+t,0),o.lineTo(a,t),o.stroke();i.globalAlpha=.9,i.drawImage(r,0,0),i.globalAlpha=1,i.strokeStyle="rgba(0,0,0,.08)",i.lineWidth=2;for(let a=0;a<4;a++)i.beginPath(),i.arc(a*128+64,a%2?40:216,34,0,7),i.stroke()}),hl=new jt;kn.add(hl);var Xg=.125,jc=new ke(new es(Xg,24,16),new Ze({map:W1,roughness:.35}));jc.castShadow=!0;hl.add(jc);hl.add(new ke(new es(Xg*1.12,24,16),new nn({color:"#000",side:Mn})));var Q1=kt(128,128,i=>{i.strokeStyle="#ffd21a",i.lineWidth=7,i.beginPath(),i.arc(64,64,56,0,7),i.stroke()}),Yr=new Mi(new hi({map:Q1,transparent:!0,depthWrite:!1,depthTest:!1}));Yr.renderOrder=5;kn.add(Yr);var qg=kt(64,64,i=>{let e=i.createRadialGradient(32,32,2,32,32,30);e.addColorStop(0,"rgba(0,0,0,.5)"),e.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}),rl=new ke(new on(.5,.5),new nn({map:qg,transparent:!0,opacity:.45,depthWrite:!1}));rl.rotation.x=-Math.PI/2;rl.position.y=.012;kn.add(rl);var Yc=new jt;kn.add(Yc);var X1=new nn({map:qg,transparent:!0,opacity:.34,depthWrite:!1});function q1(){let i=Xt?Xt.list:[];for(;Yc.children.length<i.length;){let e=new ke(new on(1,.85),X1);e.rotation.x=-Math.PI/2,e.renderOrder=1,Yc.add(e)}Yc.children.forEach((e,t)=>{let n=i[t];if(e.visible=!!n,n){let s=n.group.position;e.position.set(s.x,.025,s.z)}})}var ol=null,Ng=wg();function Y1(i,e){let t=W?Me.ballAt(W,i):{x:0,y:11,z:0},n=Ge(t.x,t.y,(t.z||0)+.11);hl.position.copy(n),ol||(Ng.last=null),ol=n.clone();let s=Si(t.x,t.y);if(rl.position.set(n.x,.012,n.z),Eg(Ng,jc,n,t.z||0,i,rl),e!=null&&e<1.1){let r=e/.55%1,o=Math.max(2.8,.14*s.s),a=(o*1.8+3+r*10)/s.s;Yr.visible=!0,Yr.position.copy(n),Yr.scale.set(a*2.3,a*2.3,1),Yr.material.opacity=1-r}else Yr.visible=!1;return t}var $1=i=>new nn({color:i,transparent:!0,opacity:.95,depthWrite:!1}),En=new jt;kn.add(En);En.visible=!1;function Ka(i,e,t,n,s){let r=new jt,o=$1(t),a=Ge(i.x,i.y,.03),l=Ge(e.x,e.y,.03),c=l.clone().sub(a),h=c.length();c.normalize();let u=Math.atan2(-c.z,c.x),f=new $e().setFromAxisAngle(new D(0,1,0),u);for(let d=0;d<h;d+=n+s){let g=Math.min(h,d+n),A=new ke(new on(g-d,.12),o);A.quaternion.setFromAxisAngle(new D(1,0,0),-Math.PI/2).premultiply(f),A.position.copy(a).addScaledVector(c,(d+g)/2),A.userData.u=d/h,r.add(A)}return r}var K1=kt(64,4,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,0);n.addColorStop(0,"#000"),n.addColorStop(.5,"#fff"),n.addColorStop(1,"#000"),i.fillStyle=n,i.fillRect(0,0,e,t)});function _d(i,e,t,n){let s=new ke(new on(.8,Math.abs(t-e)),new nn({color:n,transparent:!0,opacity:.3,alphaMap:K1,depthWrite:!1,blending:Ni}));s.rotation.x=-Math.PI/2,s.position.copy(Ge((e+t)/2,i,.028)),s.renderOrder=2,s.userData.u=0;let r=new jt;return r.add(s),r}var Z1=kt(8,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.55,"rgba(255,255,255,.75)"),n.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=n,i.fillRect(0,0,e,t)}),qd=[0,1].map(i=>{let e=new Mi(new hi({map:Z1,color:i?"#ffd21a":"#5ea0ff",transparent:!0,depthWrite:!1,blending:Ni}));return e.center.set(.5,0),e.visible=!1,e.renderOrder=4,kn.add(e),e}),kg=kt(128,128,i=>{i.lineWidth=9,i.strokeStyle="#fff",i.beginPath(),i.arc(64,64,54,0,7),i.stroke()}),eh=[new Mi(new hi({map:kg,color:"#5ea0ff",transparent:!0,depthTest:!1})),new Mi(new hi({map:kg,color:"#ffd21a",transparent:!0,depthTest:!1}))];eh.forEach(i=>{i.renderOrder=6,i.visible=!1,kn.add(i)});function br(){En.children.forEach(i=>i.children.forEach(e=>e.geometry.dispose())),En.clear(),En.visible=!1,eh.forEach(i=>i.visible=!1),qd.forEach(i=>i.visible=!1)}function J1(i){if(br(),En.userData.marks=!1,i.kind==="vis"){En.add(Ka({x:i.los.x1,y:i.los.y1},{x:i.los.x2,y:i.los.y2},"#ffffff",.5,.4)),En.children[0].children.forEach(t=>t.userData.u=0),En.add(Ka({x:34,y:i.yD},{x:-34,y:i.yD},"#5ea0ff",.9,.55)),En.add(_d(i.yD,-34,34,"#5ea0ff"));return}if(!i.dPart||!i.aPart)return;let e=[Math.max(-34,Math.min(i.dPart.x,i.aPart.x)-9),Math.min(34,Math.max(i.dPart.x,i.aPart.x)+9)];En.add(Ka({x:e[1],y:i.yD},{x:e[0],y:i.yD},"#5ea0ff",.9,.55)),En.add(Ka({x:e[1],y:i.aPart.y},{x:e[0],y:i.aPart.y},"#ffd21a",.35,.45)),En.add(_d(i.yD,e[0],e[1],"#5ea0ff")),En.add(_d(i.aPart.y,e[0],e[1],"#ffd21a")),[i.dPart,i.aPart].forEach((t,n)=>{eh[n].position.copy(Ge(t.x,t.y,t.z||.11)),qd[n].position.copy(Ge(t.x,t.y,.02))}),En.userData.marks=!0}var sa=Ka({x:34,y:0},{x:-34,y:0},"#5ea0ff",.9,.55);sa.visible=!1;kn.add(sa);function j1(){let i=lineOn()&&!!W&&["live","await","replay"].includes(Ve);sa.visible=i,i&&(sa.position.x=-Me.liveLineY(W,dt))}function Md(i){En.visible=i>0,En.children.forEach(e=>e.children.forEach(t=>{t.visible=t.userData.u<=i})),qd.forEach(e=>{e.visible=i>0&&En.userData.marks,e.scale.set(.16,1.7*Math.max(.001,i),1)}),eh.forEach(e=>{e.visible=i>0&&En.userData.marks;let t=Si(-e.position.z,-e.position.x,e.position.y),n=Math.max(6,.28*t.s)/t.s;e.scale.set(n*2.4,n*2.4,1)})}var Yg="gg3d.gfx",eb={q:"auto",pr:0,pshadow:!0,sshadow:!0,sat:"normal",hc:!1},tb={muted:.72,normal:1,vivid:1.25},Zt=Object.assign({},eb);try{Object.assign(Zt,JSON.parse(localStorage.getItem(Yg)||"{}"))}catch{}delete Zt.measured;var $c=()=>{try{localStorage.setItem(Yg,JSON.stringify(Zt))}catch{}},zi=wf(Zt.pr,window.devicePixelRatio||1),th=()=>Zt.q==="auto"?zi.lite?"low":"high":Zt.q,Yd=()=>yd!=null?yd==="0"?"":yd:th()==="low"?"":"1";function jo(){let i=th()==="high",e=window.devicePixelRatio||1;Bn.setPixelRatio(Zt.q==="auto"&&!zi.lite?Math.min(zi.pr,e):Math.min(i?3:1.25,e)),Bn.setSize(Vt,Ft,!1),Wn.view(Ft*Bn.getPixelRatio()),Wn.setGfx({high:i,sshadow:Zt.sshadow,sat:tb[Zt.sat]||1,mapPx:Math.max(Vt,Ft)}),Us.uHC.value=Zt.hc?1:0,Xt&&Xt.setShadows(Zt.pshadow),Ti&&Ti.setShadows(Zt.sshadow),jc.castShadow=Zt.pshadow}var zs=0;function nb(i){!(Ve==="live"||Ve==="finish"||Ve==="home"&&Nt.on)||!(i>0)||(ia&&zi.tick(i),i<=.5&&(zs=zs?zs+(1/i-zs)*.05:1/i))}function ib(){if(Zt.q!=="auto")return;let i=zi.lite;zi.next()&&(Zt.pr=zi.pr,$c(),jo(),zi.lite&&!i&&yn("Picture set to Low for this session, for a steady frame rate",!0))}var $g=fe("#gfxs");function Kc(){let i=(t,n,s,r,o)=>`<div class="lvl-row"><span class="kicker">${n}</span><div class="lvl" id="${t}">${s.map((a,l)=>`<button class="${a===r?"on":""}" data-v="${a}">${o[l]}</button>`).join("")}</div></div>`,e=(t,n)=>`<button class="sw ${Zt[t]?"on":""}" data-k="${t}"><span>${n}</span><i></i></button>`;$g.innerHTML=`<div class="kicker">Picture</div>${i("gq","Quality",["auto","low","high"],Zt.q,["Auto","Low","High"])}${i("gs","Pitch colour",["muted","normal","vivid"],Zt.sat,["Muted","Normal","Vivid"])}${e("pshadow","Player shadows")}${e("sshadow","Stadium shadows")}${e("hc","High-contrast kits")}<div class="gfps">Frame rate <b id="gfps">${zs?Math.round(zs):"\u2013"}</b>${Zt.q==="auto"?zi.lite?" \xB7 Auto is on Low for this session":` \xB7 Auto sharpness ${zi.pr}x`:""}</div><button class="b ghost" id="gx">Done</button>`,Gi("#gq button").forEach(t=>t.onclick=()=>{Zt.q=t.dataset.v,Zt.q==="auto"&&(zi=wf(Zt.pr,window.devicePixelRatio||1)),$c(),jo(),Kc()}),Gi("#gs button").forEach(t=>t.onclick=()=>{Zt.sat=t.dataset.v,$c(),jo(),Kc()}),Gi("#gfxs .sw").forEach(t=>t.onclick=()=>{Zt[t.dataset.k]=!Zt[t.dataset.k],$c(),jo(),Kc()}),fe("#gx").onclick=()=>yr(!1)}function yr(i){yr.on=i,$g.hidden=!i,fe("#gfx").classList.toggle("on",i),clearInterval(yr.t),i&&(Kc(),yr.t=setInterval(()=>{let e=fe("#gfps");e&&zs&&(e.textContent=Math.round(zs))},500))}var Cd=fe("#dim"),ja=fe("#fx");function Mr(){Cd.classList.remove("show")}var Ko=!1;try{Ko=localStorage.getItem("gg3d.help")==="open"}catch{}var ra=fe("#hud"),An=fe("#msg"),ds=fe("#help"),ms=fe("#bot"),ui=fe("#ov"),ps=fe("#goal"),Vi=fe("#again"),ns=fe("#sum"),bd=fe("#ofHud"),la=fe("#sub"),ul=fe("#home"),wd=fe("#facts"),sb=fe("#factsP"),wr=i=>{let e=i&&i.length?"<em>The play</em><dl>"+i.map(([n,s])=>`<dt>${n}</dt><dd>${s}</dd>`).join("")+"</dl>":"";for(let n of[wd,sb])n&&(n.innerHTML=e);let t=e?i.map(([n,s])=>`<i>${n}</i> ${s}`).join(" \xB7 "):"";requestAnimationFrame(()=>{let n=An.querySelector(".mfacts");t?(n||(n=document.createElement("span"),n.className="mfacts",An.appendChild(n)),n.innerHTML=t):n&&n.remove(),e&&wd&&(wd.style.top=An.offsetTop+An.offsetHeight+6+"px")})},Kg=(i,e)=>{let t=e?W.two.t2:0;wr(W.kind||W.throwIn||aa()?null:Me.playFacts(i,e,Td(t)-Me.revealMargin(i,t).dY))},Fg=null;function rb(i){let e=W&&Ve!=="home"?"CLIP "+cl(W):"";if(e!==Fg&&(Fg=e,fe("#clipno").textContent=e),!W||W.venue==="park"||Ve==="home"){ra.innerHTML="";return}let t=W.min!=null?W.min:67,n=Math.floor(((i+30)%60+60)%60);ra.innerHTML=`<span class="live">LIVE</span><i style="background:${W.ta[2].shirt}"></i><span class="tm">${W.ta[0]}</span><span class="sc">${W.score}</span><span class="tm">${W.td[0]}</span><i style="background:${W.td[2].shirt}"></i><span class="clk">${t}:${String(n).padStart(2,"0")}</span>`}function Gs(){if(Rt.on){bd.innerHTML=`<div class="hud-rk"><span>Watching \xB7 ${It(Rt.code)}</span></div><div class="hud-pl">PLAY <b>${Math.min(ue.idx+1,ue.plays.length)}</b>/${ue.plays.length}</div><div></div>`;return}if(Et.on){bd.innerHTML=`<div class="hud-du">${It(Et.names[0])}<b>${Et.score[0]}</b></div><div class="hud-pl">PLAY <b>${Math.min(ue.idx+1,ue.plays.length)}</b>/${ue.plays.length}</div><div class="hud-du r"><b>${Et.score[1]}</b>${It(Et.names[1])}</div>`;return}let i=Me.rankOf(Ke.xp+(ue.banked?0:ue.score));bd.innerHTML=`${_e.on?Tb():`<div class="hud-rk">${Me.rankBadge(i.i,22)}<span>${i.r.n}</span></div>`}<div class="hud-pl">PLAY <b>${Math.min(ue.idx+1,ue.plays.length)}</b>/${ue.plays.length}</div><div class="hud-sc"><span class="hud-st ${ue.streak>=2?"on":""}" style="--fs:${(1+Math.min(ue.streak,8)*.07).toFixed(2)};--fg:${Math.min(ue.streak,8)*1.2}px">${Hg}${ue.streak}</span><b id="ofSc">${ue.score.toLocaleString()}</b></div>`}function ea(i,e){let t=fe("#loading");t.hidden=!i,e&&(t.textContent=e)}function ob(i,e,t,n){let s=document.createElement("div");s.className="pop "+(t?"good":"bad"),s.innerHTML=t?`<b>+${i}</b>${e.length?`<span>${e.join(" \xB7 ")}</span>`:""}`:`<b>0</b><span>${n?"Streak lost":"No points"}</span>`,si.appendChild(s),si.classList.remove("fl-good","fl-bad"),si.offsetWidth,si.classList.add(t?"fl-good":"fl-bad"),setTimeout(()=>s.remove(),1700);try{navigator.vibrate&&navigator.vibrate(t?18:[70,50,70])}catch{}let r=fe("#ofSc"),o=ue.score-i,a=performance.now(),l=c=>{let h=Math.min(1,(c-a)/600);r&&(r.textContent=Math.round(o+i*h).toLocaleString()),h<1&&requestAnimationFrame(l)};i&&requestAnimationFrame(l)}var Za=[],Rd=0;function Jr(i=140){let e=ja.width=si.clientWidth,t=ja.height=si.clientHeight,n=["#ffd21a","#ffffff","#3ddc84","#5ea0ff","#ff6a5a"];for(let s=0;s<i;s++)Za.push({x:e/2+(Math.random()-.5)*e*.3,y:t*.45,vx:(Math.random()-.5)*10,vy:-5-Math.random()*9,r:3+Math.random()*4,a:Math.random()*7,va:(Math.random()-.5)*.3,c:n[s%n.length],life:1});Rd||(Rd=requestAnimationFrame(Zg))}function Zg(){let i=ja.getContext("2d"),e=ja.width,t=ja.height;i.clearRect(0,0,e,t),Za=Za.filter(n=>n.life>0&&n.y<t+20);for(let n of Za)n.vy+=.22,n.x+=n.vx,n.y+=n.vy,n.vx*=.99,n.a+=n.va,n.life-=.011,i.save(),i.translate(n.x,n.y),i.rotate(n.a),i.globalAlpha=Math.max(0,Math.min(1,n.life*1.6)),i.fillStyle=n.c,i.fillRect(-n.r,-n.r*.6,n.r*2,n.r*1.2),i.restore();Rd=Za.length?requestAnimationFrame(Zg):0}function ab(i,e){let t=document.createElement("div");t.className="banner",t.innerHTML=`<i>${Hg}</i><b>${i}</b><span>Streak ${e} \xB7 x${(1+Math.min(e,5)*.1).toFixed(1)} points</span>`,si.appendChild(t),setTimeout(()=>t.remove(),1900)}var lb=(i,e,t)=>`<div class="rk">${Me.rankBadge(i.i,t)}<div class="rkbar"><div class="rkt"><b>${i.r.n}</b><span>${i.next?`${(i.next.xp-e).toLocaleString()} pts to ${i.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(i.pct*100)}%"></i></div><div class="rkl">${Me.RANKS.map((n,s)=>`<span class="${s<=i.i?"on":""}">${n.n}</span>`).join("")}</div></div></div>`,Nt={on:!1,gen:0,i:0,t0:null,stop:2,busy:!1,still:!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)};function cb(){let i=Me.OFS_SHOW;Nt.on||fs||!i.length||(Nt.on=!0,Nt.gen++,Nt.i=sn.get("show")!=null?+sn.get("show"):Math.floor(Math.random()*i.length),Jg(Nt.gen))}function nh(){Wi.classList.remove("fade"),si.classList.remove("demo"),Nt.on&&(Nt.on=!1,Nt.gen++,Nt.busy=!1,Xt&&(Xt.dispose(),Xt=null),W=null)}async function Jg(i){Nt.busy=!0;let e=Me.OFS_SHOW,[t,n,s]=e[Nt.i++%e.length],[r,o,a,l,c]=n.split("|"),h=Me.genClip(t,{kind:r,off:o==="1",two:a==="-"?void 0:a==="1",n:+l,fem:c==="1"},s),u;try{u=await Gc(h.women,Yd()),u.pro&&!u.pro.env&&(u.pro.env=Vc(Bn))}catch(f){console.error(f),i===Nt.gen&&(Nt.on=!1,Nt.gen++,Nt.busy=!1,Wi.classList.remove("fade"));return}i!==Nt.gen||Ve!=="home"||(fi=u,W=h,vr=Me.OFF_LV[W.L],pn=W.kind==="vis"||W.kind==="law",Ut=!!W.two,Nn=W.before,!pn&&!W.throwIn&&!W.shot&&Me.planShot(W,-9),W._react=null,Wn.react(""),Zd(),Nt.stop=W.stop?W.stop:pn?1.9:Ut?W.two.t2+1.4:vr.after,Nt.t0=null,dt=-Nn,ol=null,Nt.busy=!1)}function hb(i){if(Nt.still){dt=0,$r(0);return}Nt.t0==null?(ia&&(Nt.t0=i),dt=-Nn):dt=Math.min(Nt.stop+.5,(i-Nt.t0)/1e3-Nn),Wi.classList.toggle("fade",Nt.t0==null||dt>Nt.stop),$r(dt),dt>=Nt.stop+.45&&!Nt.busy&&Jg(Nt.gen)}fe("#demo").onclick=()=>{Ve==="home"&&si.classList.contains("demo")&&Kr()};var ub={1:"Gaps of 1.5 to 3 m, slower runs.",2:"Gaps of half a metre to 1.5 m, quicker runs.",3:"Gaps down to a few cm, sprints, decoys. Counts double."},fb=()=>{let i=e=>{let t=e.classList.toggle("open");e.querySelector(".fhead").setAttribute("aria-expanded",String(t))};Gi("#home .fold > .fhead").forEach(e=>{e.onclick=()=>i(e.parentNode),e.onkeydown=t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),t.stopPropagation(),i(e.parentNode))}}),Gi("#home [data-fold]").forEach(e=>e.onclick=()=>i(fe("#"+e.dataset.fold)))};function Dn(i){if(fs&&i!==!0)return G1();Ve="home",Hi.classList.add("home"),Hi.classList.remove("play"),la.textContent="Assistant referee simulator",qo(),Et.on=!1,Hi.classList.remove("duel"),Rt.on=!1,Hi.classList.remove("watch"),fe("#wbar").hidden=!0,Nt.on||(Xt&&(Xt.dispose(),Xt=null),W=null),br(),ui.innerHTML="",Mr(),An.className="",wr(null),ns.hidden=!0,ps.className="goalb",ra.innerHTML="",Wi.onclick=null;let e=Me.rankOf(Ke.xp),t=Ke.sessions.slice(-4).reverse(),n=Ke.sessions.filter(a=>a.level===Ke.level),s=n.length?Math.round(n.slice(-3).reduce((a,l)=>a+l.ok/l.n,0)/Math.min(3,n.length)*100):null,r=Ed(Ke.setN);ul.innerHTML=`<div class="card setup"><div class="lvl-row"><span class="kicker">Level</span><div class="lvl" id="lv">${[1,2,3].map(a=>`<button class="${a===Ke.level?"on":""}" data-l="${a}">${Me.OFF_LV[a].name}</button>`).join("")}</div></div>
    <p class="lvd" id="lvd">${Od()||ub[Ke.level]}</p>
    <div class="lvl-row"><span class="kicker">Plays</span><div class="lvl" id="pn">${[5,10,20,30].map(a=>`<button class="${a===Ke.setN?"on":""}" data-n="${a}">${a}</button>`).join("")}</div></div></div>
    <div class="card fold" id="car"><div class="fhead" role="button" tabindex="0" aria-expanded="false" aria-label="Your rank and how points work">${lb(e,Ke.xp,30)}<i class="chev" aria-hidden="true"></i></div>
      <div class="fbody"><p class="blurb">Sets of 5, 10, 20 or 30 plays, half offside and half onside. Right calls score points. Fast calls, tight calls and streaks score more, and Hard counts double. Points build your rank from Grassroots to FIFA.</p></div></div>
    <div class="fnote"><span>${r?`Best ${Ke.setN}-play set: <b>${r.toLocaleString()}</b> pts`:"Your rank, from Grassroots to FIFA"}</span><button class="lnk" type="button" data-fold="car">How points work \u203A</button></div>
    <div class="card fold" id="vsCard"><div class="fhead frow" role="button" tabindex="0" aria-expanded="false"><span class="ic" aria-hidden="true">VS</span><span class="ft"><b>Play a friend</b><small>The same ${Ke.setN} plays, live, on two phones</small></span><i class="chev" aria-hidden="true"></i></div>
      <div class="fbody"><p class="blurb">Highest score wins. One phone creates the match, the other joins with its code.</p><div class="vs-row"><button class="b go" id="vsNew">Create a match</button><button class="b ghost" id="vsJoin">Join with code</button></div>
      <p class="blurb">Showing it on Zoom or a big screen? Open Watch a match there with the code.</p><div class="vs-row"><button class="b ghost" id="vsWatch">Watch a match</button></div></div></div>
    ${fs?"":`<a class="card frow xlink" id="xref" href="${/3d\.html$/.test(location.pathname)?"ref.html":"referee.html"}"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="4" y="3.5" width="9.5" height="13.5" rx="1.6" fill="#f5cf1c" transform="rotate(-12 8.75 10.25)"/><rect x="10.5" y="6.5" width="9.5" height="13.5" rx="1.6" fill="#e0262b" transform="rotate(10 15.25 13.25)"/></svg></span><span class="ft"><b>Referee Simulator</b><small>Fouls, cards and DOGSO from the referee's own eyes</small></span><i class="chev" aria-hidden="true"></i></a>`}
    ${s!=null?`<div class="tbest">Recent accuracy at ${Me.OFF_LV[Ke.level].name}: <b>${s}%</b></div>`:""}${Me.offWeakHtml(Ke)}
    ${t.length?`<div class="hist">${t.map(a=>`<div><span>${new Date(a.date+"T12:00").toLocaleDateString("default",{month:"short",day:"numeric"})} \xB7 ${Me.OFF_LV[a.level].name}</span><b>${a.ok}/${a.n}</b><small>${a.score!=null?a.score.toLocaleString()+" pts \xB7 ":""}${a.fe} flag \xB7 ${a.me} missed</small></div>`).join("")}</div>`:""}
    ${typeof GG<"u"&&GG?'<a class="applink" href="./#test">Garage Gym app</a>':""}`,Gi("#lv button").forEach(a=>a.onclick=()=>{Ke.level=+a.dataset.l,save(),Dn()}),Gi("#pn button").forEach(a=>a.onclick=()=>{Ke.setN=+a.dataset.n,save(),Dn()}),fe("#vsNew").onclick=()=>el("new"),fe("#vsJoin").onclick=()=>el("join"),fe("#vsWatch").onclick=()=>i0(),fb();let o=Ud().length||Ke.setN;if(cb(),si.classList.add("demo"),fe("#start").textContent=`\u25B6 Start ${o} play${o===1?"":"s"}`,!Dn.linked){Dn.linked=!0;let a=Xc();a.length===4&&el("join",a)}}var Pd=pd(Me.OFS_BANK),jg=i=>{let[e,t,n,s,r]=i.split("|");return{kind:e,off:t==="1",two:n==="-"?void 0:n==="1",n:+s,fem:r==="1"}},It=i=>String(i||"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function el(i,e=""){Ve="home",si.classList.remove("demo");let t=sd();ul.innerHTML=`<div class="card lobby"><div class="kicker">Head to head</div>
    <p class="blurb">${i==="new"?`${Dg().length?Od():`You pick the plays: ${Me.OFF_LV[Ke.level].name}, ${Ke.setN} plays.`} Your friend joins with a code.`:"Type the code your friend gave you."}</p>
    <label>Your name<input id="vsName" maxlength="16" autocomplete="nickname" value="${It(t)}" placeholder="Name"></label>
    ${i==="join"?`<label>Match code<input id="vsCode" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${It(e)}" placeholder="ABCD"></label>`:""}
    <p class="blurb vserr" id="vsErr"></p>
    <div class="vs-row"><button class="b ghost" id="vsBack">Back</button><button class="b go" id="vsGo">${i==="new"?"Create match":"Join match"}</button></div></div>`,fe("#vsBack").onclick=Dn;let n=async()=>{let s=fe("#vsName").value.trim().slice(0,16);if(!s){fe("#vsName").focus();return}let r=fe("#vsGo");r.disabled=!0,fe("#vsErr").textContent="";try{if(i==="new"){let o=Dg(),a=o.length?o[0].L:Ke.level,l=o.length?o:Me.offSet(a,Ke.setN),c=l.length;save(),await od(s,a,c,l.map(h=>[Me.offSig(h.slot),h.seed]),Pd),ue.plays=l}else{let o=fe("#vsCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(o.length!==4){fe("#vsCode").focus(),r.disabled=!1;return}let a=await ad(o,s,Pd);ue.plays=a.set.map(([l,c])=>Me.genClip(a.L,jg(l),c)),Ke.seen=(Ke.seen||[]).concat(ue.plays.map(l=>a.L+":"+l.seed)).slice(-600),save()}Eb()}catch(o){fe("#vsErr").textContent=o.message,r.disabled=!1}};fe("#vsGo").onclick=n,(fe("#vsCode")||fe("#vsName")).onkeydown=s=>{s.key==="Enter"&&n()},fe("#vsName").focus()}var e0=()=>pn?W&&W.onLabel||"Goal stands":"Play on",t0=i=>i.kind==="vis"?i.off?"Interfering with an opponent":"Not interfering with an opponent":i.kind!=="law"?"":i.sub==="wait"?i.off?"Interfering with play":"Not involved in play":/^(deflect|rebound|save)$/.test(i.sub)&&i.off?"Gaining an advantage":i.sub==="deliberate"?"Deliberate play by an opponent":"";function db(i){Ve="home",si.classList.remove("demo");let e=i||Et.names,t=Ud();ul.innerHTML=`<div class="card lobby"><div class="kicker">Two players, one screen</div>
    <p class="blurb">Share this screen. When a play stops, both players show their call, then tap each one's call here. The answer and the reason follow.</p>
    <label>Player 1<input id="dA" maxlength="14" autocomplete="off" value="${It(e[0])}" placeholder="Name"></label>
    <label>Player 2<input id="dB" maxlength="14" autocomplete="off" value="${It(e[1])}" placeholder="Name"></label>
    <p class="blurb">${t.length?Od():`${Me.OFF_LV[Ke.level].name}, ${Ke.setN} plays.`}</p>
    <div class="vs-row"><button class="b ghost" id="dBack">Back</button><button class="b go" id="dGo">Start challenge</button></div></div>`,fe("#dBack").onclick=Dn;let n=()=>{let s=fe("#dA").value.trim().slice(0,14)||"Player 1",r=fe("#dB").value.trim().slice(0,14)||"Player 2";Et.names=[s,r],Et.on=!0,Hi.classList.add("duel"),n0(),Kr()};fe("#dGo").onclick=n,["#dA","#dB"].forEach(s=>fe(s).onkeydown=r=>{r.key==="Enter"&&n()}),fe("#dA").focus()}function n0(){Et.score=[0,0],Et.picks=[null,null],Et.log=[]}function pb(i){let e=ue.plays.length,t=!!(Ar.length||hs||Yo);ue.plays=ue.plays.filter(n=>!n.two),t&&ue.plays.length<e&&yn("Two-touch plays are left out of a one-screen challenge",!0);for(let n=0;(!t||!ue.plays.length)&&ue.plays.length<e&&n<8;n++)ue.plays=ue.plays.concat(Me.offSet(i,e).filter(s=>!s.two&&!ue.plays.some(r=>r.L===s.L&&r.seed===s.seed))).slice(0,e)}var mb=()=>{ms.innerHTML=Et.names.map((i,e)=>`<div class="drow"><span class="dname">${It(i)}</span><button class="b flag dbtn" data-p="${e}" data-f="1" disabled>\u2691 Offside</button><button class="b on dbtn" data-p="${e}" data-f="0" disabled>${e0()}</button></div>`).join(""),Gi("#bot .dbtn").forEach(i=>i.onclick=()=>gb(+i.dataset.p,i.dataset.f==="1")),Zr()};function gb(i,e){Sn.length||di[0]===1/0||(Et.picks[i]=e,Gi(`#bot .dbtn[data-p="${i}"]`).forEach(t=>{let n=t.dataset.f==="1"===e;t.classList.toggle("pick",n),t.classList.toggle("unpick",!n)}),Et.picks[0]!==null&&Et.picks[1]!==null&&Ab())}function Ab(){let i=(performance.now()-di[0])/1e3,e=Et.picks.map(t=>t===!!W.off);Sn.push({flag:!!W.off,rt:i}),e.forEach((t,n)=>{t&&Et.score[n]++}),Et.log.push({no:cl(W),off:!!W.off,on:e0(),crit:t0(W),picks:Et.picks.slice(),ok:e,verdict:""}),pi=[{ok:!0,bod:!1,kind:"ok",rt:i,k:W.key||"play",p:0}],Zr(),Gs(),e[0]&&e[1]&&setTimeout(()=>Jr(90),450),Ve==="finish"?xr=ta:Ve==="await"||pn?ta():ih(ta)}function vb(i){let e=Et.log[Et.log.length-1];if(!e)return;e.verdict=i.verdict;let t=Et.names.filter((s,r)=>e.ok[r]),n=t.length===2?"Both spotted it":t.length?`Good call, ${It(t[0])}`:"A tricky one";An.className="show "+(t.length?"good":"duel0"),An.innerHTML=`${e.crit?`<em>${e.crit}</em>`:""}<b>${n}</b><span>${i.verdict}${pn?"":" at the pass"}</span><span class="dcalls">${Et.names.map((s,r)=>`<i class="${e.ok[r]?"ok":""}">${e.ok[r]?"\u2713 ":""}${It(s)}: ${e.picks[r]?"Offside":e.on}</i>`).join("")}</span>`}function xb(){Ve="results",la.textContent="Challenge result",Xt&&(Xt.dispose(),Xt=null),W=null,br(),ui.innerHTML="",Mr(),An.className="",wr(null),ps.className="goalb",ra.innerHTML="",Wi.onclick=null,Gs();let i=Et.log.length,[e,t]=Et.score,[n,s]=Et.names.map(It),r=e===t?e===i?"Perfect, both of you.":"All square. Well played, both.":`${e>t?n:s} takes it. Well played, both.`;ns.hidden=!1,ns.innerHTML=`<em>Two players, one screen</em><div class="dres"><div><span>${n}</span><b>${e}</b><small>of ${i}</small></div><div><span>${s}</span><b>${t}</b><small>of ${i}</small></div></div><p class="dhead">${r}</p>
    <div class="dlog">${Et.log.map(o=>`<div><span>Clip ${It(o.no)}</span><b>${It(o.verdict||(o.off?"Offside":o.on))}</b><small>${o.crit?`<i>${o.crit}</i>`:""}${Et.names.map((a,l)=>o.ok[l]?"\u2713 "+It(a):"").filter(Boolean).join(" \xB7 ")||"A tricky one"}</small></div>`).join("")}</div>`,gs(Ar.length||hs?"Play again runs the same clips.":"Play again for a new set."),Vi.hidden=!0,ms.innerHTML='<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">Play again</button>',fe("#bDone").onclick=Dn,fe("#bAgain").onclick=()=>{n0(),Kr()},e+t&&setTimeout(()=>Jr(160),300)}var Ug=(i,e,t)=>e?"Offside":i.kind==="vis"||i.kind==="law"?i.onLabel||"Goal stands":t?"Onside":"Play on",yb=(i,e)=>`<span class="key">${i.kind==="vis"?`<i class="k3"></i>Keeper's line of sight <i class="k2"></i>Attacker in question`:i.kind==="law"?'<i class="k1"></i>Second-last defender <i class="k2"></i>Attacker in question':`<i class="k1"></i>${e.dPart&&e.dPart.n==="ball"?"The ball":"Second-last defender"} <i class="k2"></i>Attacker's nearest part`}</span>`;function i0(i=""){Ve="home",si.classList.remove("demo"),ul.innerHTML=`<div class="card lobby"><div class="kicker">Watch a match</div>
    <p class="blurb">For Zoom or a big screen. Type the code of a friend match. This screen shows each play as both players see it, their names underneath, and the answer once both have called.</p>
    <label>Match code<input id="wCode" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${It(i)}" placeholder="ABCD"></label>
    <p class="blurb vserr" id="vsErr"></p>
    <div class="vs-row"><button class="b ghost" id="wBack">Back</button><button class="b go" id="wGo">Watch</button></div></div>`,fe("#wBack").onclick=Dn;let e=async()=>{let t=fe("#wCode").value.toUpperCase().replace(/[^A-Z]/g,"");if(t.length!==4){fe("#wCode").focus();return}let n=fe("#wGo");n.disabled=!0,fe("#vsErr").textContent="";try{await _b(t)}catch(s){_e.on=!1,pr(),fe("#vsErr")&&(fe("#vsErr").textContent=s.message,n.disabled=!1)}};fe("#wGo").onclick=e,fe("#wCode").onkeydown=t=>{t.key==="Enter"&&e()},fe("#wCode").focus()}async function _b(i){let e=await ld(i);if(e.ver!==Pd)throw new Error("This screen has a different version of the trainer from the match. Reload the page, then try again");ue.plays=e.set.map(([t,n])=>Me.genClip(e.L,jg(t),n)),ue.idx=0,ue.res=[],ue.score=0,ue.streak=0,ue.bestStreak=0,ue.banked=!0,Object.assign(Rt,{on:!0,code:i,shown:-1,revealed:-1,at:null,log:[]}),Hi.classList.add("watch"),nh(),Hi.classList.remove("home"),Hi.classList.add("play"),gs(""),ms.innerHTML="",Vi.hidden=!0,ns.hidden=!0,ea(!0,"Loading players\u2026");try{fi=await Gc(ue.plays.some(t=>t.women),Yd()),fi.pro&&!fi.pro.env&&(fi.pro.env=Vc(Bn))}catch(t){console.error(t),ea(!0,"Could not load the player models: "+t.message);return}ea(!1),s0(0),_e.onState=Id,dr(700),Id(_e.st)}function s0(i){ue.idx=i,Rt.shown=i,Rt.at=null,W=ue.plays[i],vr=Me.OFF_LV[W.L],pn=W.kind==="vis"||W.kind==="law",Ut=!!W.two,Nn=W.before,!pn&&!W.throwIn&&!W.shot&&Me.planShot(W,-9),W._react=null,Wn.react(""),Zc=W.stop?W.stop:pn?1.9:Ut?W.two.t2+1.4:vr.after,Sn=[],di=[1/0,1/0],_r=null,xr=null,pi=null,nl=0,sh=null,na=null,ol=null,Zd(),la.textContent=`Watching \xB7 Play ${i+1} of ${ue.plays.length} \xB7 ${vr.name}`,An.className="",wr(null),An.innerHTML="",ui.innerHTML="",ps.className="goalb",ns.hidden=!0,Vi.hidden=!0,ms.innerHTML="",Gs(),gs(W.help?W.help:pn?"A shot is coming. Is there an offside offence, or does the goal stand?":Ut?"Two passes on this play. Judge each one as if play went on.":"Watch the pass. Where was the receiver when the ball was played?",!0),Ve="wait",dt=-Nn,Kd()}function Id(i){if(!Rt.on||Ve==="results"||!i||!i.players)return;let e=i.startAt||{},t=fe("#loading"),n=-1;for(let o in e)n=Math.max(n,+o);if(n>Rt.shown&&n<ue.plays.length&&(Rt.shown>=0&&!Rt.log[Rt.shown]&&r0(Rt.shown),s0(n)),Ve==="wait"){if(n===Rt.shown&&Rt.at==null){Rt.at=e[n];let o=n,a=()=>{Rt.shown!==o||Ve!=="wait"||(t.hidden=!0,al(-Nn,Math.min(1200,Math.max(0,qr()-Rt.at))))},l=()=>{if(Rt.shown!==o||Ve!=="wait")return;let c=Rt.at-qr();if(c<=0)return a();t.hidden=!1,t.innerHTML=`<b>${Math.ceil(c/500)}</b>`,setTimeout(l,Math.min(250,c))};l()}else if(Rt.at==null){let o=i.players.A,a=i.players.B;t.hidden=!1,t.innerHTML=_e.err?`Connection trouble: ${It(_e.err)}<br><small>Still trying\u2026</small>`:!o||!a?"Waiting for both players to join\u2026":i.started?"Next play coming up\u2026":`Waiting for ${It(o.name)} to start\u2026`}}let s=Rt.shown,r=s>=0&&["A","B"].every(o=>{let a=i.players[o];return!a||a.gone||a.res&&a.res[s]});Ve==="await"&&Rt.revealed<s&&r&&Mb(),Kd()}function r0(i){let e=ue.plays[i],t=_e.st,n=e.kind==="vis"||e.kind==="law",s=!!e.two,r=["A","B"].map(a=>{let l=t&&t.players[a];return l&&l.res&&l.res[i]||null}),o={verdict:e.off?"Offside":Ug(e,!1,s)};try{o=Me.explain(e,"ok",1,n,0)}catch{}return Rt.log[i]={no:cl(e),crit:t0(e),verdict:o.verdict,ok:r.map(a=>!!a&&a.length>0&&a.every(l=>l.ok)),calls:r.map(a=>a?a.map(l=>Ug(e,l.flag,s)):null)}}function Mb(){let i=Rt.shown,e=r0(i);Rt.revealed=i,us.views=[W].concat(Ut?[{...Me.secondView(W),off:W.two.off,margin:W.two.margin,tie:W.two.tie,hand:W.two.hand}]:[]),pi=us.views.map(()=>({ok:!0,bod:!1,kind:"ok",rt:1}));let t=_e.st,n=["A","B"].map(h=>t.players[h]&&t.players[h].res&&t.players[h].res[i]||[]),s=Ut&&n.some(h=>h[1]&&!h[1].ok)&&!n.some(h=>h[0]&&!h[0].ok)?1:0,r=us.views[s],o=Me.explain(r,"ok",1,pn,s);us.k=s,ep(r,s?W.two.t2:0,performance.now()),Kg(r,s);let a=$d(),l=a.filter((h,u)=>e.ok[u]),c=l.length===2?"Both spotted it":l.length?`Good call, ${It(l[0])}`:"A tricky one";An.className="show "+(l.length?"good":"duel0"),An.innerHTML=`${e.crit?`<em>${e.crit}</em>`:""}<b>${c}</b><span>${Ut?`Pass ${s+1}: `:""}${o.verdict}${pn?"":" at the pass"}</span>`,ds.classList.remove("fold"),ds.innerHTML=`${o.text||""}<br>${yb(W,r)}`,bb(),Kd()}var $d=()=>{let i=_e.st;return["A","B"].map((e,t)=>i&&i.players[e]?i.players[e].name:"Player "+(t+1))};function bb(){let i=Rt.revealed>=ue.plays.length-1;ms.innerHTML=`<button class="b ghost" id="bRe">\u21BA Replay</button>${i?'<button class="b go" id="wRes">See results</button>':'<p class="wnext">The next play starts when both players tap Next.</p>'}`,fe("#bRe").onclick=m0,fe("#wRes")&&(fe("#wRes").onclick=wb)}function Kd(){let i=fe("#wbar");if(!Rt.on||Ve==="results"){i.hidden=!0;return}let e=_e.st,t=Rt.shown,n=Rt.revealed===t?Rt.log[t]:null,s=$d(),r=(o,a)=>{let l=e&&e.players[o],c=l&&l.res&&l.res[t],h=Rt.log.filter(f=>f&&f.ok[a]).length,u=n?n.ok[a]?`<i class="ok">\u2713 ${(n.calls[a]||[]).join(", ")}</i>`:`<i>${n.calls[a]?n.calls[a].join(", "):"No call"}</i>`:l?l.gone?"<i>Left</i>":c?'<i class="in">Locked in</i>':e.started?"<i>Watching</i>":"<i>Joined</i>":"<i>Not joined</i>";return`<div class="wp${a?" r":""}"><b>${h}</b><div><span class="wn">${It(s[a])}</span>${u}</div></div>`};i.hidden=!1,i.innerHTML=r("A",0)+`<div class="wc">PLAY ${Math.max(1,t+1)} OF ${ue.plays.length}</div>`+r("B",1)}function wb(){Ve="results",la.textContent="Match result",Xt&&(Xt.dispose(),Xt=null),W=null,br(),ui.innerHTML="",Mr(),An.className="",wr(null),ps.className="goalb",ra.innerHTML="",Wi.onclick=null;let i=$d();_e.onState=null,qo(),fe("#wbar").hidden=!0,Gs();let e=ue.plays.length,[t,n]=i.map(It),s=Rt.log.filter(a=>a&&a.ok[0]).length,r=Rt.log.filter(a=>a&&a.ok[1]).length,o=s===r?s===e?"Perfect, both of you.":"All square. Well played, both.":`${s>r?t:n} takes it. Well played, both.`;ns.hidden=!1,ns.innerHTML=`<em>Head to head</em><div class="dres"><div><span>${t}</span><b>${s}</b><small>of ${e} right</small></div><div><span>${n}</span><b>${r}</b><small>of ${e} right</small></div></div><p class="dhead">${o}</p>
    <div class="dlog">${Rt.log.map(a=>a?`<div><span>Clip ${It(a.no)}</span><b>${It(a.verdict)}</b><small>${a.crit?`<i>${a.crit}</i>`:""}${[t,n].map((l,c)=>a.ok[c]?"\u2713 "+l:"").filter(Boolean).join(" \xB7 ")||"A tricky one"}</small></div>`:"").join("")}</div>`,gs(""),Vi.hidden=!0,ms.innerHTML='<button class="b ghost" id="bDone">Done</button>',fe("#bDone").onclick=Dn,s+r&&setTimeout(()=>Jr(160),300)}function Eb(){let i=_e.pid==="A",e=()=>{let t=ts(),n=_e.st;ul.innerHTML=`<div class="card lobby"><div class="kicker">Head to head \xB7 ${Me.OFF_LV[_e.L].name} \xB7 ${_e.n} plays</div>
      ${i?`<div class="code">${_e.code}</div><p class="blurb">Your friend opens the trainer, taps Join with code and types this. Or send the link. To show the match on Zoom or a big screen, open Watch a match there with this code.</p><div class="vs-row"><button class="b ghost" id="vsShare">Send link</button></div>`:""}
      <div class="who"><span class="you">${It(_e.name)} (you)</span><span class="${t?"in":"wait"}">${t?It(t.name)+" is in":"Waiting for a friend to join\u2026"}</span></div>
      <p class="blurb vserr" id="vsErr">${It(_e.err)}</p>
      <div class="vs-row"><button class="b ghost" id="vsBack">Cancel</button>${i?`<button class="b go" id="vsStart" ${t?"":"disabled"}>Start</button>`:`<button class="b go" disabled>${t?It(_e.host)+" starts":"Waiting\u2026"}</button>`}</div></div>`,fe("#vsBack").onclick=Dn,fe("#vsShare")&&(fe("#vsShare").onclick=async()=>{let s=dd(),r="Offside Trainer head to head. Code "+_e.code;try{navigator.share?await navigator.share({title:"Offside Trainer",text:r,url:s}):(await navigator.clipboard.writeText(r+" "+s),yn("Link copied"))}catch{}}),fe("#vsStart")&&(fe("#vsStart").onclick=async()=>{fe("#vsStart").disabled=!0;try{await cd()}catch(s){fe("#vsErr").textContent=s.message,fe("#vsStart").disabled=!1}}),n&&n.started&&(_e.onState=null,pr(),l0())};_e.onState=e,e(),dr(1500)}function Sb(){let i=fe("#loading"),e=Date.now(),t=!1;i.hidden=!1,i.innerHTML=`Waiting for ${It(Os())}\u2026`;let n=()=>{if(t)return;let s=fd(ue.idx);if(s!=null){t=!0,_e.onState=Ld,dr(2e3);let r=()=>{i.hidden=!0,_e.late=qr()-s,al(-Nn,Math.min(1200,Math.max(0,_e.late)))},o=()=>{let a=s-qr();if(a<=0)return r();i.innerHTML=`<b>${Math.ceil(a/500)}</b>`,setTimeout(o,Math.min(250,a))};i.innerHTML="Both ready",setTimeout(o,300);return}_e.err&&Date.now()-e>6e3?i.innerHTML=`Connection trouble: ${It(_e.err)}<br><small>Still trying\u2026</small>`:Xo()&&Date.now()-e>2e4?(i.innerHTML=`${It(Os())} has gone quiet.<br><button class="b go" id="vsAlone">Play on alone</button>`,fe("#vsAlone").onclick=()=>{_e.alone=!0,_e.onState=Ld,dr(4e3),i.hidden=!0,al(-Nn)}):i.innerHTML=`Waiting for ${It(Os())}\u2026`};_e.onState=n,hd(ue.idx).then(n).catch(n),dr(700)}function Ld(){Jc(),(Ve==="feedback"||Ve==="reveal"||Ve==="replay")&&o0(),Ve==="results"&&a0()}function Tb(){let i=ts(),e=i&&i.res&&i.res[ue.idx],t=Xo();return`<div class="hud-vs ${e?"called":""} ${t?"away":""}"><span>${It(Os())}</span><b>${(i&&i.score||0).toLocaleString()}</b><small>${e?"called":t?"away":""}</small></div>`}function Jc(){_e.on&&Gs()}function o0(){let i=fe("#vsfb");if(!i)return;let e=ts(),t=e&&e.res&&e.res[ue.idx];if(!t){i.innerHTML=`<span class="muted">${It(Os())} ${Xo()?"is away":"has not called yet"}</span>`;return}i.innerHTML=t.map((n,s)=>`<span class="${n.ok?"good":"bad"}">${It(Os())}${t.length>1?" pass "+(s+1):""}: ${n.flag?"Offside":"Play on"} \xB7 ${n.rt.toFixed(2)} s \xB7 ${n.ok?"\u2713 +"+n.pts:"\u2717"}</span>`).join(" ")}function a0(){let i=fe("#vsres");if(!i||!_e.on)return;let e=ts(),t=e&&e.score||0,n=!!(e&&(e.done||e.gone)),s=Xo(),r=e?!n&&!s?`${It(e.name)} is still playing\u2026`:ue.score>t?"You win":ue.score<t?`${It(e.name)} wins`:"A draw":"No opponent";i.className="vsres "+(!n&&!s?"":ue.score>t?"win":ue.score<t?"lose":"draw"),i.innerHTML=`<em>Head to head</em><b>${ue.score.toLocaleString()} \u2013 ${t.toLocaleString()}</b><span>${r}</span>`,(n||s)&&!i.dataset.done&&(i.dataset.done="1",pr(),ue.score>t&&setTimeout(()=>Jr(200),200))}async function Kr(){let i=z1||Ke.level;if(Ar.length){let e=Ar.filter(t=>!t.at).map(t=>t.no);ue.plays=Ar.filter(t=>t.at).map(t=>Gg(t.at[0],t.at[1])).filter(Boolean),e.length&&yn((e.length>1?"Clips ":"Clip ")+e.join(", ")+" not found",!0),ue.plays.length||(ue.plays=Me.offSet(i,fs?10:Ke.setN),save())}else if(hs||Yo){let e=Me.OFS_BANK[i].find(t=>hs?t[1]===hs:t[0].startsWith(Yo));if(!e&&hs){let t=Fd(i,hs);t&&(e=[gr[t][1],hs])}if(!e&&!Yo)yn("Clip "+(sn.get("clip")||kd("O",i,hs))+" not found",!0),ue.plays=Me.offSet(i,fs?10:Ke.setN);else if(!e&&Yo)ue.plays=[Me.genClip(i,{kind:Yo,off:sn.get("off")==="1",n:+(sn.get("n")||3),fem:sn.get("fem")==="1"},hs||1)];else{e=e||Me.OFS_BANK[i][0];let[t,n,s,r,o]=e[0].split("|");ue.plays=[Me.genClip(i,{kind:t,off:n==="1",two:s==="-"?void 0:s==="1",n:+r,fem:o==="1"},e[1])]}}else sn.get("clip")&&yn("Clip "+sn.get("clip")+" not found",!0),ue.plays=Me.offSet(i,fs?10:Ke.setN),save();Et.on&&pb(i),(vd||xd||sn.get("appeal"))&&ue.plays.forEach(e=>{vd&&(e.venue=vd),xd&&(e.wx=xd),sn.get("appeal")&&(e.appeal=+sn.get("appeal"))}),await l0()}async function l0(){nh(),ue.idx=0,ue.res=[],ue.score=0,ue.streak=0,ue.bestStreak=0,ue.banked=!1,Jc(),Hi.classList.remove("home"),Hi.classList.add("play"),Gs(),gs(""),ms.innerHTML="",Vi.hidden=!0,ea(!0,"Loading players\u2026");try{fi=await Gc(ue.plays.some(i=>i.women),Yd()),fi.pro&&!fi.pro.env&&(fi.pro.env=Vc(Bn))}catch(i){console.error(i),ea(!0,"Could not load the player models: "+i.message);return}ea(!1),Jd()}var c0=i=>{ms.innerHTML=`<button class="b flag" id="bFlag" disabled>\u2691 Offside${Ut?`<small>Pass ${i}</small>`:""}</button><button class="b on" id="bOn" disabled>${pn?W.onLabel||"Goal stands":Ut?`Onside<small>Pass ${i}</small>`:"Play on"}</button>`,fe("#bFlag").onclick=()=>Bd(!0),fe("#bOn").onclick=()=>Bd(!1),Zr()},Zr=()=>{if(Et.on){let s=!Sn.length&&di[0]<1/0;Gi("#bot .dbtn").forEach(r=>r.disabled=!s);return}let i=Sn.length,e=i<(Ut?2:1)&&di[i]<1/0,t=fe("#bFlag"),n=fe("#bOn");t&&(t.disabled=!e),n&&(n.disabled=!e)};function Zd(){ib(),Bn.toneMappingExposure=Wn.setVenue(W),Us.uRim.value=Wn.rim,Xt&&Xt.dispose(),Xt=new Qo(kn,W,fi,Me),Xt.setShadows(Zt.pshadow),ia=!1,Hd(),br(),Ti||(Ti=new zc(kn,fi,Me),Wn.setFlashes(Ti.flashes),Ti.setShadows(Zt.sshadow)),Ti.setFull(Math.min(th()==="high"?1:.5,(W.venue||"night")==="half"?.35:.93)),Ti.scene.visible=W.venue!=="park"}function Jd(){Cb(),Rb()}function Cb(){if(nh(),W=ue.plays[ue.idx],vr=Me.OFF_LV[W.L],pn=W.kind==="vis"||W.kind==="law",Ut=!!W.two,Nn=W.before,!pn&&!W.throwIn&&!W.shot&&Me.planShot(W,-9),W._react=null,Wn.react(""),Zc=W.stop?W.stop:pn?1.9:Ut?W.two.t2+1.4:vr.after,Sn=[],di=[1/0,1/0],_r=null,xr=null,pi=null,nl=0,sh=null,na=null,ol=null,Zd(),la.textContent=`Play ${ue.idx+1} of ${ue.plays.length} \xB7 ${vr.name} \xB7 ${W.n} v ${W.n}${Ut?" \xB7 2 touches":""}`,An.className="",wr(null),An.innerHTML="",ui.innerHTML="",ps.className="goalb",ns.hidden=!0,Gs(),gs(W.help?W.help:pn?"A shot is coming. Is there an offside offence, or does the goal stand?":Ut?"Two passes on this play. Judge each one as if play went on.":"Watch the pass. Where was the receiver when the ball was played?",!0),Et.picks=[null,null],Et.on?mb():c0(1),Vi.hidden=!1,Vi.disabled=!0,_e.on&&!_e.alone)return Ve="wait",dt=-Nn,Sb();al(-Nn)}var cs=null;function al(i,e=0){cs={a:i>=0,b:Ut&&i>=W.two.t2,x:(W.ticks||[]).map(t=>i>=t)},xt.sig=null,xt.fb=null,Ve="live",Sd=i,Zo=ia||_e.on&&!_e.alone?performance.now()-e-(i+Nn)*1e3:null,br(),ui.innerHTML="",Mr(),An.className="",wr(null),ps.className="goalb",Wn.goal.billow(0),Wi.onclick=null,Vi.disabled=!0}var xt={A:null,sig:null,fb:null,cam:new xn(60,1,.02,40)};Rg(kn);var ll=Math.PI;function Rb(){if(xt.A&&xt.A.P.dispose(),xt.A=null,xt.sig=null,xt.fb=null,Et.on||Rt.on)return;let i=W._ar||{},e={x:0,y:0,vx:0,vy:0,role:"ararm",official:!0,kit:{...KIT.ref,plain:!0},skin:i.skin||SKIN[2],hair:i.hair||HAIR[0],num:7,hs:i.hs||1,fem:!!i.fem,boot:"#111318",ls:!1};xt.A=Ig(kn,fi,Me,e,W.venue,t=>{let n=kt(64,48,(h,u,f)=>{for(let d=0;d<4;d++)for(let g=0;g<3;g++)h.fillStyle=(d+g)%2?"#f5cf1c":"#de2026",h.fillRect(d*u/4,g*f/3,u/4,f/3)}),s=6,r=5,o=new ke(new on(1,1,r,s),new Ze({map:n,roughness:.8,side:Pt,emissive:"#ffffff",emissiveMap:n,emissiveIntensity:.12})),a=new ke(new Pn(.0105,.0105,1,10),new Ze({color:"#25272b",roughness:.45,metalness:.2})),l=new ke(new Pn(.017,.016,.13,14),new Ze({color:"#121316",roughness:.6})),c=new ke(new Pn(.006,.006,.006,10),new Ze({color:"#c8262c",roughness:.4,emissive:"#c8262c",emissiveIntensity:.25}));for(let h of[o,a,l,c])h.frustumCulled=!1,t.group.add(h);xt.flag={cloth:o,pole:a,grip:l,btn:c,NA:s,NB:r}})}function h0(){if(!xt.A||xt.sig)return;let i=performance.now();xt.sig={t0:i,pt:null,area:"middle"}}function Pb(){let i=Math.max(0,Sn.findIndex(n=>n.flag)),e=i&&Ut?Me.secondView(W):W,t=e&&e.aPart||(W.rec?Me.at(W.rec,i&&Ut?W.two.t2:0):null);return t?t.x<-34+68/3?"near":t.x>34-68/3?"far":"middle":"middle"}function u0(i){if(!xt.sig){i();return}let e=xt.sig,t=performance.now();e.area=Pb(),e.pt=Math.max(t,e.t0+900),e.hold=e.pt+1400,e.end=e.hold+380,xt.fb=i}var f0={near:-.785,middle:0,far:.785};function Ib(i,e,t){let n=c=>c.applyAxisAngle(mr,ll),s=n(Vn(0,0,1)),r=n(Vn(1,0,0)),o=Vn(0,1,0);if(i==="up")return{r:s.clone().multiplyScalar(Math.cos(.9)).addScaledVector(o,Math.sin(.9)).addScaledVector(r,.1).normalize(),pr:s.clone().addScaledVector(r,.6),bend:.08,flex:0};let a=t??f0[e];return{r:s.clone().addScaledVector(r,-.22).normalize().multiplyScalar(Math.cos(a)).setY(Math.sin(a)).normalize(),pr:Vn(0,-1,0).addScaledVector(r,.5),bend:.06,flex:0}}function Dd(i,e,t){let n=Ib(i,e,t),s=o=>o.clone().applyAxisAngle(mr,-ll),r={};return Pg(xt.A,"r",s(n.r),n.bend,s(n.pr),n.flex,r),{q:r,fing:{r:"grip",l:"rest"}}}var Lb={up:[[.3,.42],[.36,.3]],near:[[.18,-.3],[.2,-.32]],middle:[[.08,.02],[.2,0]],far:[[-.1,.34],[.15,.5]]};function Db(i,e,t){let n=Lb[i==="up"?"up":e][Vt>Ft?1:0],s=xt.cam,r=Math.tan(s.fov*Math.PI/360),o=r*s.aspect,a=t.clone().sub(s.position),l=Math.atan2(a.x,a.z)+Math.atan(n[0]*o),c=Math.atan2(a.y,Math.hypot(a.x,a.z))-Math.atan(n[1]*r);return{az:l,el:Math.max(-1,Math.min(Vt>Ft?.8:.6,c))}}function Bb(i){let e=xt.A,t=f0[i],n=t,s=null;xt.ext=1;for(let r=0;r<4;r++){s=Dd("pt",i,n),qc(e,null,s,1,0),e.f.model.updateMatrixWorld(!0);let o=Math.asin(Math.max(-1,Math.min(1,jd().d.y)));n=Math.max(-1.3,Math.min(1.2,n+t-o))}return Dd("pt",i,n)}function Og(i,e,t){let n=xt.A;return xt.ext=e==="pt"?1:0,qc(n,null,i,1,0),n.f.model.updateMatrixWorld(!0),Db(e,t,jd().mid)}function jd(){let i=xt.A.f.bones,e=i.hand_r.getWorldPosition(Vn(0,0,0)),t=i.middle_01_r.getWorldPosition(Vn(0,0,0)),n=i.index_01_r.getWorldPosition(Vn(0,0,0)),s=i.pinky_01_r.getWorldPosition(Vn(0,0,0)),r=t.clone().sub(e).normalize(),o=n.clone().sub(s).normalize(),a=xt.ext||0,l=r.clone().addScaledVector(o,.45-.25*a).normalize(),c=e.clone().lerp(t,.75).addScaledVector(o,.01);l.y>0&&l.addScaledVector(mr,.5*l.y*(1-a)).normalize();let h=Vn(1,0,0).applyAxisAngle(mr,ll+Math.PI),u=Vn(0,-1,0).addScaledVector(h,1.2);if(u.addScaledVector(l,-u.dot(l)),u.lengthSq()<1e-6&&(u=h.clone()),u.normalize(),a>0){let f=l.clone().cross(c.clone().sub(xt.cam.position));f.lengthSq()>1e-8&&(f.normalize(),f.y>0&&f.negate(),u.lerp(f,a).addScaledVector(l,-u.dot(l)).normalize())}return{c,d:l,e:u,mid:c.clone().addScaledVector(l,d0-.18).addScaledVector(u,.15)}}var d0=.56;function Nb(i){let e=xt.flag,{c:t,d:n,e:s,mid:r}=jd(),o=d0,a=xt.A.f.group.matrixWorld.clone().invert(),l=A=>A.clone().applyMatrix4(a),c=n.clone().cross(s).normalize(),h=e.cloth.geometry.attributes.position,u=Vn(0,0,0),f=i*6.5;for(let A=0;A<=e.NA;A++)for(let m=0;m<=e.NB;m++){let p=A/e.NA,M=m/e.NB;u.copy(t).addScaledVector(n,o-.36+(1-p)*.36-M*M*.02).addScaledVector(s,M*.3).addScaledVector(c,Math.sin(M*5.5-f+p*1.3)*.016*M),h.setXYZ(A*(e.NB+1)+m,...l(u).toArray())}h.needsUpdate=!0,e.cloth.geometry.computeVertexNormals();let d=xt.A.f.group.quaternion.clone().invert(),g=n.clone().applyQuaternion(d);return e.pole.position.copy(l(t.clone().addScaledVector(n,o/2-.03))),e.pole.scale.set(1,o+.06,1),e.pole.quaternion.setFromUnitVectors(mr,g),e.grip.position.copy(l(t.clone().addScaledVector(n,-.01))),e.grip.quaternion.copy(e.pole.quaternion),e.btn.position.copy(l(t.clone().addScaledVector(n,.045).addScaledVector(s,-.017))),e.btn.quaternion.setFromUnitVectors(mr,s.clone().negate().applyQuaternion(d)),r}function kb(i){let e=xt.sig,t=xt.A;if(!t)return;if(e&&e.end&&i>=e.end){if(xt.sig=null,t.f.group.visible=!1,xt.fb){let g=xt.fb;xt.fb=null,g()}return}if(!e||!(Ve==="live"||Ve==="finish"||Ve==="await")){t.f.group.visible=!1;return}let n=xt.cam;n.position.copy(Qt.position),n.aspect=Vt/Ft,n.fov=Vt>Ft?2*Math.atan(Math.tan(35*Math.PI/180)/n.aspect)*180/Math.PI:66,n.updateProjectionMatrix();let s=t.f;s.group.visible=!0,s.group.rotation.set(0,ll,0),s.group.position.copy(Qt.position).sub(t.eyeG.clone().applyAxisAngle(mr,ll)),s.group.updateMatrixWorld(!0);let r=Vt/Ft;e.asp!==r&&(e.asp=r,e.Pu=Dd("up"),e.Vu=Og(e.Pu,"up"),e.Pp=null);let o=e.pt!=null&&i>=e.pt;o&&(!e.Pp||e.PpA!==e.area)&&(e.Pp=Bb(e.area),e.Vp=Og(e.Pp,"pt",e.area),e.PpA=e.area);let a=Ja((i-e.t0)/450),l=o?Ja((i-e.pt)/420):0,c=e.hold&&i>e.hold?Ja((i-e.hold)/(e.end-e.hold)):0;qc(t,o?e.Pu:null,o?e.Pp:e.Pu,o?l:a,c),s.model.updateMatrixWorld(!0),xt.ext=l,Nb(i/1e3);let h=e.Vu,u=o?e.Vp:e.Vu,f=h.az+(u.az-h.az)*l,d=h.el+(u.el-h.el)*l;n.lookAt(n.position.clone().add(Vn(Math.sin(f)*Math.cos(d),Math.sin(d),Math.cos(f)*Math.cos(d)))),n.updateMatrixWorld()}function Fb(){xt.A&&Lg(Bn,kn,xt.A.f,xt.cam)}var Ub=()=>{let i=fe("#flagup");i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),setTimeout(()=>i.classList.remove("show"),1700)};function Bd(i){let e=Sn.length;if(e>=(Ut?2:1)||di[e]===1/0)return;if(Sn.push({flag:i,rt:(performance.now()-di[e])/1e3}),i&&(xt.A?h0():Ub(),!pn&&(Ve==="live"||Ve==="finish")&&(W._react=(W._react||[]).concat([{kind:"flag",t0:dt}]))),Sn.length<2&&Ut){c0(2),Ve==="await"&&gs("Now pass 2.");return}Zr(),pi=Sn.map((o,a)=>{let l=a?W.two.off:W.off,c=a?W.two.margin:W.margin,h=l&&!o.flag&&!pn&&c<.2,u=o.flag===l||h;return{ok:u,bod:h,kind:h?"bod":u?"ok":o.flag?"flag":"miss",rt:o.rt,k:W.key||"play",p:Ut?a+1:0}});let t=0,n=[],s=!1;pi.forEach((o,a)=>{let l=a?{kind:W.kind,margin:W.two.margin}:W,c=Me.offPoints(o,l,W.L,ue.streak);o.ok?(ue.streak++,ue.bestStreak=Math.max(ue.bestStreak,ue.streak)):(ue.streak>=2&&(s=!0),ue.streak=0),o.pts=c.pts,t+=c.pts,c.tags.forEach(h=>{n.includes(h)||n.push(h)}),o.no=cl(W),ue.res.push(o)}),ue.score+=t,Gs(),ob(t,n,pi.some(o=>o.ok),s),_e.on&&(Jc(),ud(ue.idx,pi.map((o,a)=>({flag:Sn[a].flag,ok:o.ok,pts:o.pts,rt:o.rt,kind:o.kind})),ue.score).then(Jc).catch(()=>{})),[5,8,10].includes(ue.streak)&&setTimeout(()=>Jr(ue.streak===10?220:140),450),[3,5,8,10].includes(ue.streak)&&setTimeout(()=>ab(ue.streak===10?"PERFECT 10":ue.streak===8?"UNSTOPPABLE":ue.streak===5?"ON FIRE":"3 IN A ROW",ue.streak),450);let r=()=>u0(ta);Ve==="finish"?xr=r:Ve==="await"||pn?r():ih(r)}function ih(i){let e=W.shot,t=il(W._cam.ar,dt),n=il(W._cam.cxp,dt);_r={S:e,t0:dt,y0:t,cx0:n,cy:t,tEnd:Math.max(dt+.8,e.ts+e.d+(e.goal?1.25:1)),shown:!1,done:i},Ve="finish",Wi.onclick=()=>p0()}function p0(){if(Ve!=="finish")return;let i=_r;Ve="await",Wi.onclick=null,setTimeout(()=>ps.className="goalb",500),i.done()}function Ob(i,e){let t=_r,n=dt,s=Me.ballAt(W,n),r=Math.max(s.y-3.5,3.2),o=Math.min(1,(n-t.t0)/.5);t.cy+=(t.y0+(r-t.y0)*o-t.cy)*(1-Math.exp(-e/.18));let a=Ja((n-t.t0)/.6),l=oa();aa()?sl(Me.arPos(W,n),Xd(n),l):Hs(t.cy,t.cx0+(Jo()-t.cx0)*a,l);let c=t.S,h=n-c.ts-c.d;c.goal&&h>0&&Wn.goal.billow(.75*Math.exp(-h*2.6)*Math.min(1,h/.12)*(1+.25*Math.sin(h*22)*Math.exp(-h*4)),c.C.x,c.z),!t.shown&&n>=c.ts+c.d&&(t.shown=!0,W._react=(W._react||[]).concat([{kind:c.goal?"goal":"miss",t0:n}]),Wn.react(c.goal?"goal":"miss"),Me.sfxShot(c.goal),ps.textContent=c.goal?"GOAL!":c.z>2.6?"OVER THE BAR":"WIDE",ps.className="goalb show"+(c.goal?" in":"")),n>=t.tEnd&&p0()}function Nd(){if(Rt.on){Id(_e.st);return}if(xr){let i=xr;xr=null,i();return}gs(Sn.length<(Ut?2:1)?Ut&&Sn.length?"Now pass 2.":"Make your call.":""),Vi.disabled=!1}var us={views:[],k:0};function ta(){Ve="feedback",Wi.onclick=null,Vi.hidden=!0,us.views=[W].concat(Ut?[{...Me.secondView(W),off:W.two.off,margin:W.two.margin,tie:W.two.tie,hand:W.two.hand}]:[]);let i=t=>{let n=us.views[t],s=t?W.two.t2:0,r=pi[t],o=Me.explain(n,r.kind,r.rt,pn,t);us.k=t,ep(n,s,performance.now()),Kg(n,t);let a=r.bod?"\u2713 Flag down, good call":r.ok?"\u2713 Correct":r.kind==="flag"?"\u2717 Flag error":"\u2717 Missed offside",l=[Ut?`${pi.filter(c=>c.ok).length} of 2 right`:"",nl?`watched ${nl+1} times`:""].filter(Boolean).join(" \xB7 ");An.className="show "+(r.ok?"good":"bad"),An.innerHTML=`${l?`<em>${l}</em>`:""}<b>${Ut?`Pass ${t+1}: `:""}${a}</b><span>${o.verdict}${pn?"":" at the pass"} \xB7 ${r.rt.toFixed(2)} s</span>`,ds.classList.remove("fold"),ds.innerHTML=`${o.text||(r.rt<.6?"Quick and right.":"Right call.")}<br><span class="key">${W.kind==="vis"?`<i class="k3"></i>Keeper's line of sight <i class="k2"></i>Attacker in question`:W.kind==="law"?'<i class="k1"></i>Second-last defender <i class="k2"></i>Attacker in question':`<i class="k1"></i>${n.dPart.n==="ball"?"The ball":"Second-last defender"} <i class="k2"></i>Attacker's nearest part`}</span>${_e.on?'<div id="vsfb"></div>':""}`,o0(),Et.on&&vb(o),Gi(".pass button").forEach(c=>c.classList.toggle("on",+c.dataset.k===t))},e=ue.idx>=ue.plays.length-1;ms.innerHTML=`${Ut?'<div class="lvl two pass"><button data-k="0">Pass 1</button><button data-k="1">Pass 2</button></div>':""}<button class="b ghost" id="bRe">\u21BA Replay</button><button class="b go" id="bNext">${e?"See results":"Next play"}</button>${W.seed!=null&&!Et.on?'<button class="rep" id="bRep">Report this clip</button>':""}`,Gi(".pass button").forEach(t=>t.onclick=()=>i(+t.dataset.k)),fe("#bRe").onclick=m0,fe("#bRep")&&(fe("#bRep").onclick=()=>{Ke.flagged=(Ke.flagged||[]).concat([W.L+":"+W.seed]),save();let t=kd("O",W.L,W.seed),n=cl(W);try{navigator.clipboard.writeText("Offside Trainer clip "+n+(n!==t?" ("+t+")":"")).catch(()=>{})}catch{}let s=fe("#bRep");s.disabled=!0,s.innerHTML=`Reported <b>clip ${n}</b>, copied. Send the number with what looked wrong. You won't see this clip again.`}),fe("#bNext").onclick=()=>{e?(Et.on?xb:Gb)():(ue.idx++,Jd())},i(pi.findIndex(t=>!t.ok)>=0?pi.findIndex(t=>!t.ok):0)}var sh=null;function ep(i,e,t){sh={V:i,t:e,start:t},Ve="reveal",J1(i),dt=e}function Hb(i){let{V:e,t,start:n}=sh,s=Math.min(1,(i-n)/450),r=Math.min(1,(i-n)/750),o=1-Math.pow(1-r,3),a=oa();if(dt=t,W.throwIn){Hs(W.camFix,Jo(),a),Md(1-Math.pow(1-s,3)),ui.innerHTML="",Mr();return}if(W.kind==="vis"||W.kind==="law"){Hs(Td(t),Jo(),a),Md(1-Math.pow(1-s,3)),ui.innerHTML="",Mr();return}let l=Td(t),c=Jo(),h=aa(),u=h?Me.arPos(W,t):null,f=h?{x:(e.aPart.x+e.dPart.x)/2,y:(e.aPart.y+e.dPart.y)/2,z:.9}:null;h?sl(u,f,a):Hs(l,c,a);let d=Si(e.aPart.x,e.aPart.y),g=Si(e.dPart.x,e.dPart.y),A=Math.min(Si(e.aPart.x,e.aPart.y,1.9).y,Si(e.dPart.x,e.dPart.y,1.9).y),m=Math.max(d.y,g.y),p=(d.x+g.x)/2,M=(A+m)/2,b=Math.max(1,Math.min(1.6,Vt*.8/Math.max(1,Math.abs(d.x-g.x)+3*d.s),Ft*.45/Math.max(1,m-A))),x=1+(b-1)*o,P=p+(Vt/2-p)*o,_=M+(Ft*.56-M)*o;if(P=Math.min(p*x,Math.max(Vt-(Vt-p)*x,P)),_=Math.min(M*x,Math.max(Ft-(Ft-M)*x,_)),h){sl(u,f,a,x);let ce=Si(e.aPart.x,e.aPart.y),ve=Si(e.dPart.x,e.dPart.y);P=(ce.x+ve.x)/2,_=(Math.min(Si(e.aPart.x,e.aPart.y,1.9).y,Si(e.dPart.x,e.dPart.y,1.9).y)+Math.max(ce.y,ve.y))/2}else Hs(l,P+(c-p)*x,a,a.f*x,_+(a.hor-M)*x);Md(1-Math.pow(1-s,3));let T=Me.revealMargin(e,t),C=Math.round(Math.abs(T.m)*100),y=!!e.off,v=C===0||e.tie?"LEVEL \xB7 ONSIDE":(y?"OFFSIDE BY ":"ONSIDE BY ")+C+" CM",E=h?Math.max(-30,Math.min(e.dPart.x,e.aPart.x)-4):Math.max(-34,Math.min(e.dPart.x,e.aPart.x)-9),B=Si(E,T.aY),N=Si(E,T.dY),k=Math.min(Ft-40,Math.max(B.y,N.y)+8),U=Math.max(70,Math.min(Vt-70,(B.x+N.x)/2)),F=Math.min(Ft-18,Math.max(B.y,N.y)+30);ui.firstChild||(ui.innerHTML='<svg><path stroke="rgba(255,255,255,.95)" stroke-width="2" fill="none"/></svg><div class="lbl"></div>');let V=ui.firstChild,O=ui.lastChild;V.setAttribute("width",Vt),V.setAttribute("height",Ft),V.style.opacity=Math.min(1,o*1.6),V.firstChild.setAttribute("d",`M${B.x},${k-6} V${k} H${N.x} V${k-6}`),O.className="lbl "+(y&&C?"off":"on")+(o>.55?" in":""),O.textContent=v;let Q=O.offsetWidth*.6+6;O.style.left=Math.max(Q,Math.min(Vt-Q,U))+"px",O.style.top=F+"px";let X=Math.max(150,Math.abs(d.x-g.x)*x/2+130);Cd.style.background=`radial-gradient(circle at ${P}px ${_}px, rgba(0,0,0,0) ${X}px, rgba(0,0,0,.5) ${X*2.1}px)`,Cd.classList.add("show")}var na=null;function m0(){Ve!=="replay"&&(ui.innerHTML="",Mr(),br(),An.classList.add("hide"),fe("#wipe").className="wipe show",setTimeout(()=>fe("#wipe").className="wipe",1300),na={start:performance.now(),from:-1.2,to:W.stop?W.stop-.2:W.kind==="vis"?1.3:Ut?W.two.t2+1:1},Ve="replay")}function zb(i){let e=na.from+(i-na.start)/1e3*.4;if(e>=na.to){An.classList.remove("hide"),ep(us.views[us.k],us.k?W.two.t2:0,i-750);return}dt=e,$r(e)}function Gb(){Ve="results";let i=ue.res,e=i.length,t=i.filter(g=>g.ok).length,n=i.filter(g=>g.kind==="flag").length,s=i.filter(g=>g.kind==="miss").length,r=i.reduce((g,A)=>g+A.rt,0)/Math.max(1,e),o=ue.plays[0].L,a=Ke.xp,l=Me.rankOf(a);Ke.xp=a+ue.score,ue.banked=!0;let c=Me.rankOf(Ke.xp),h=ue.score>Ed(e);h&&H1(e,ue.score),Ke.sessions.push({date:today(),level:o,view:"3d",n:e,ok:t,fe:n,me:s,rt:+r.toFixed(2),score:ue.score,streak:ue.bestStreak,plays:i.map(g=>[g.k||"play",g.ok?1:0]),..._e.on?{vs:Os(),os:ts()&&ts().score||0}:{}}),Ke.sessions=Ke.sessions.slice(-60),save();let u=n>s?"Most of your misses were flags on onside players. That is the flash-lag effect. Expert assistants learn to wait a beat and trust the line.":s>n?"Most of your misses were late offsides. Get square to the line before the pass and watch the kick.":e===t?"Perfect set. Go again, or move up a level.":"Your misses were split evenly. Keep training; feedback is what improves accuracy.",f=c.i>l.i;la.textContent="Results",Gs(),Xt&&(Xt.dispose(),Xt=null),W=null,br(),ui.innerHTML="",Mr(),An.className="",wr(null),ps.className="goalb",ra.innerHTML="",Wi.onclick=null,ns.hidden=!1,ns.innerHTML=`${_e.on?'<div id="vsres" class="vsres"></div>':""}${f?`<div class="up">${Me.rankBadge(c.i,54)}<div><em>Promoted</em><b>${c.r.n}</b></div></div>`:""}
    ${h?'<div class="ribbon">New best</div>':""}<em>Set score</em><div class="score">${ue.score.toLocaleString()}</div>
    <div class="stats"><div><b>${t}/${e}</b>right</div><div><b>${ue.bestStreak}</b>best streak</div><div><b>${r.toFixed(2)} s</b>avg call</div></div>
    <div class="stats"><div><b>${n}</b>flag errors</div><div><b>${s}</b>missed offsides</div><div><b>${Ed(e).toLocaleString()}</b>best set</div></div>
    <div class="rk">${Me.rankBadge(c.i,26)}<div class="rkbar"><div class="rkt"><b>${c.r.n}</b><span>${c.next?`${(c.next.xp-Ke.xp).toLocaleString()} to ${c.next.n}`:"Top rank"}</span></div><div class="bar"><i style="width:${Math.round(l.i===c.i?l.pct*100:0)}%"></i></div></div></div>
    ${Me.offReview(i)}${Me.offWeakHtml(Ke)}`,requestAnimationFrame(()=>setTimeout(()=>{let g=ns.querySelector(".bar i");g&&(g.style.width=Math.round(c.pct*100)+"%")},60)),gs(u),Vi.hidden=!0,f&&Me.sfxUp(),(f||h)&&setTimeout(()=>Jr(f?220:140),300);let d=t>=9&&o<3?o+1:0;if(ms.innerHTML=_e.on?'<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">New match</button>':`<button class="b ghost" id="bDone">Done</button><button class="b go" id="bAgain">Go again</button>${d?`<button class="rep up" id="bUp">Move up to ${Me.OFF_LV[d].name}</button>`:""}`,_e.on){a0(),_e.onState=Ld,dr(2e3),fe("#bDone").onclick=Dn,fe("#bAgain").onclick=()=>{qo(),Dn(!0),el("new")};return}fe("#bDone").onclick=Dn,fe("#bAgain").onclick=Kr,d&&(fe("#bUp").onclick=()=>{Ke.level=d,save(),Kr()})}function g0(i){Vg=requestAnimationFrame(g0);let e=(i-Bg)/1e3,t=Math.min(.05,Math.max(0,e));if(Bg=i,nb(e),Ve==="home"&&Nt.on&&W)hb(i);else if(Ve==="home"||Ve==="results")V1(i);else if(Ve==="live"||Ve==="finish")Zo==null?(ia&&(Zo=i-(Sd+Nn)*1e3),dt=Sd):dt=(i-Zo)/1e3-Nn,Ve==="live"&&(cs&&!cs.a&&dt>=0&&(cs.a=!0,Me.sfxKick()),cs&&Ut&&!cs.b&&dt>=W.two.t2&&(cs.b=!0,Me.sfxKick()),cs&&W.ticks&&W.ticks.forEach((s,r)=>{r&&!cs.x[r]&&dt>=s&&(cs.x[r]=!0,(W.tickKind&&W.tickKind[r]==="post"?Me.sfxPost:Me.sfxKick)())}),di[0]===1/0&&dt>=0&&Sn.length===0&&(di[0]=i,Zr()),Ut&&di[1]===1/0&&dt>=W.two.t2&&Sn.length<=1&&(di[1]=i,Zr()),dt>=Zc?!pn&&W.shot?ih(Nd):(Ve="await",dt=Zc,Nd()):$r(dt)),Ve==="finish"&&Ob(i,t);else if(Ve==="await"){let s=oa();aa()?sl(Me.arPos(W,dt),Xd(dt),s):_r?Hs(_r.cy,Jo(),s):$r(dt)}else Ve==="reveal"?Hb(i):Ve==="replay"?zb(i):Ve==="wait"&&$r(dt);let n=Ve==="live";if(j1(),Y1(dt,n?dt+Nn:null),Xt&&Xt.update(dt,{shot:W&&W.shot,mode:Ve,cam:Qt}),Ti&&W){let s=i/1e3;Ti.update(Me.ballAt(W,dt),Math.min(.1,s-(Ti.last||s))),Ti.last=s}q1(),rb(dt),Wn.tick(i/1e3,-Qt.position.x),kb(i),Bn.render(kn,Qt),Fb(),ia=!0}Vi.onclick=()=>{Sn.length>=(Ut?2:1)||(nl++,Sn.length===0&&(di[0]=1/0),Sn.length<=1&&(di[1]=1/0),_r=null,xr=null,W._react=null,Wn.react(""),Zr(),al(-1),gs("Watching again. Same play."))};function gs(i,e=!1){ds.textContent=i,ds.classList.toggle("fold",e&&!!i),ds.classList.toggle("open",Ko)}ds.onclick=()=>{if(ds.classList.contains("fold")){Ko=!Ko,ds.classList.toggle("open",Ko);try{localStorage.setItem("gg3d.help",Ko?"open":"closed")}catch{}}};function yn(i,e){let t=fe("#note"),n=yn.q||(yn.q=[]),s=yn.c;if(e&&s&&s.keep){i!==s.txt&&!n.includes(i)&&n.push(i);return}!e&&s&&s.keep&&s.txt&&n.unshift(s.txt),clearTimeout(yn.h),t.textContent=i,t.classList.add("show"),yn.c={txt:i,keep:!!e},yn.h=setTimeout(()=>{t.classList.remove("show"),yn.c=null,n.length&&(yn.c={txt:null,keep:!0},yn.h=setTimeout(()=>{yn.c=null,yn(n.shift(),!0)},260))},e?3e3:1500)}{let i=fe("#line"),e=()=>{i.innerHTML=ic("line")+"<span>Line</span>",i.classList.toggle("on",lineOn())};i.onclick=()=>{setLine(!lineOn()),e(),yn(lineOn()?"Offside line on":"Offside line off")},e()}{let i=fe("#snd"),e=()=>{i.innerHTML=sndIc(),i.classList.toggle("on",soundOn())};i.onclick=()=>{setSound(!soundOn()),e(),soundOn()&&audioUnlock(),yn(soundOn()?"Sound on":"Sound off")},e(),["pointerdown","keydown"].forEach(t=>document.addEventListener(t,()=>{soundOn()&&audioUnlock()},{passive:!0}))}{let i=fe("#gfx");i.innerHTML=ic("gfx"),i.onclick=()=>yr(!yr.on)}fe("#x").onclick=Dn;fs&&(fe("#x").textContent="\u2715 Back to app",Hi.classList.remove("home"),Hi.classList.add("play"));document.addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey||/INPUT|TEXTAREA|SELECT/.test(i.target.tagName))return;let e=i.key.toLowerCase();if((e===" "||e==="enter")&&i.target.closest&&i.target.closest("#home button, #home [role=button], #demo button"))return;let t=n=>{let s=fe(n);return s&&!s.disabled&&!s.hidden&&s.offsetParent!==null?(s.click(),!0):!1};e==="f"?t("#bFlag"):e===" "?(t("#bOn")||t("#start")||t("#bAgain"))&&i.preventDefault():e==="r"?t("#bRe")||t("#again"):e==="n"||e==="enter"?t("#bNext")||t("#start"):e==="l"?fe("#line").click():e==="escape"&&yr(!1)});new ResizeObserver(()=>requestAnimationFrame(zd)).observe(si);window.addEventListener("orientationchange",()=>setTimeout(zd,450));jo();zd();Vg=requestAnimationFrame(g0);{let i=sn.get("vs");if(i==="new"||i==="join")Dn(!0),el(i,i==="join"?Xc():"");else if(sn.get("watch")!=null&&!fs)Dn(!0),i0((sn.get("watch")||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4));else if(sn.get("duel")!=null&&!fs){Dn(!0);let e=sn.get("duel").split(",").map(t=>t.trim()).filter(t=>t&&t!=="1");db([e[0]||"",e[1]||""])}else fs||sn.get("auto")?Kr():Dn()}window.__dbg={AF:xt,afStart:h0,afThen:u0,gfx:Zt,get au(){return zi},note:yn,gfxLevel:th,applyGfx:jo,gfxOpen:yr,renderer:Bn,STAD:Wn,KITFX:Us,get pro(){return fi&&fi.pro},get fps(){return zs},get P(){return W},get press(){return Ti},E:Me,confetti:Jr,cam:Qt,scene:kn,ST:Ke,G:ue,get lineY(){return sa.visible?-sa.position.x:null},get players(){return Xt},show:Nt,pr:Si,lens:oa,setMode:i=>Ve=i,get mode(){return Ve},get t(){return dt},start:Kr,answer:Bd,feedback:()=>ta(),vs:_e,mt:md,passAt:()=>performance.timeOrigin+Zo+Nn*1e3+_e.offset,seek:i=>{Zo=performance.now()-(i+Nn)*1e3},setT:i=>{Ve="freeze",dt=i},feedbackNow:()=>{pi||(pi=[{ok:!0,bod:!1,kind:"ok",rt:.5}].concat(Ut?[{ok:!0,bod:!1,kind:"ok",rt:.5}]:[])),ta()},finishAt:i=>{dt=i,ih(Nd)},outline:()=>Xt&&Xt.outlineCheck(dt),arPos:i=>Me.arPos(W,i),pkFree:aa,camAt:i=>{Ve="freeze",dt=i,$r(i)},audit:i=>(nh(),W=i,Ve="freeze",Hd(),{W:Vt,H:Ft}),play:i=>{ue.plays=[i],ue.idx=0,Jd()},closeup:(i,e=0,t=4,n=1.2,s=.9)=>{Ve="freeze";let r=i==="ball"?{group:hl,role:i}:Xt.list.find(a=>a.role===i),o=r.group.position.clone();return i==="ball"&&(s=o.y,n=o.y+.22),Qt.clearViewOffset(),Qt.fov=35,Qt.aspect=Vt/Ft,Qt.updateProjectionMatrix(),Qt.position.set(o.x+Math.sin(e)*t,n,o.z+Math.cos(e)*t),Qt.lookAt(o.x,s,o.z),r}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
