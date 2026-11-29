var bd=Object.defineProperty;var Sd=(r,t,e)=>t in r?bd(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var Se=(r,t,e)=>Sd(r,typeof t!="symbol"?t+"":t,e);var Mc="170";var wd=0,tu=1,Ed=2;var vf=1,bc=2,pn=3,kn=0,ai=1,ze=2,nn=0,Fs=1,Xe=2,eu=3,iu=4,Td=5,$n=100,Ad=101,Rd=102,Cd=103,Pd=104,Id=200,Ld=201,zd=202,Dd=203,Zl=204,$l=205,kd=206,Ud=207,Nd=208,Fd=209,Bd=210,Od=211,Hd=212,Gd=213,Vd=214,Jl=0,Kl=1,jl=2,Gs=3,Ql=4,th=5,eh=6,ih=7,So=0,Wd=1,Xd=2,Dn=0,Sc=1,wc=2,Ec=3,Kr=4,qd=5,Tc=6,Ac=7;var yf=300,Vs=301,Ws=302,nh=303,sh=304,wo=306,Xs=1e3,Kn=1001,rh=1002,zi=1003,Yd=1004;var aa=1005;var tn=1006,dl=1007;var jn=1008;var vn=1009,_f=1010,Mf=1011,kr=1012,Rc=1013,Qn=1014,en=1015,ki=1016,Cc=1017,Pc=1018,qs=1020,bf=35902,Sf=1021,wf=1022,$i=1023,Ef=1024,Tf=1025,Bs=1026,Ys=1027,Ic=1028,Lc=1029,Af=1030,zc=1031;var Dc=1033,Ba=33776,Oa=33777,Ha=33778,Ga=33779,ah=35840,oh=35841,lh=35842,hh=35843,ch=36196,uh=37492,fh=37496,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,vh=37813,yh=37814,_h=37815,Mh=37816,bh=37817,Sh=37818,wh=37819,Eh=37820,Th=37821,Va=36492,Ah=36494,Rh=36495,Rf=36283,Ch=36284,Ph=36285,Ih=36286;var Wa=2300,Lh=2301,pl=2302,nu=2400,su=2401,ru=2402;var Zd=3200,$d=3201;var Eo=0,Jd=1,Ln="",Ne="srgb",er="srgb-linear",To="linear",Te="srgb";var xs=7680;var au=519,Kd=512,jd=513,Qd=514,Cf=515,tp=516,ep=517,ip=518,np=519,zh=35044,ir=35048;var ou="300 es",gn=2e3,Xa=2001,Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lu=1234567,Cr=Math.PI/180,Ur=180/Math.PI;function sn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[r&255]+pi[r>>8&255]+pi[r>>16&255]+pi[r>>24&255]+"-"+pi[t&255]+pi[t>>8&255]+"-"+pi[t>>16&15|64]+pi[t>>24&255]+"-"+pi[e&63|128]+pi[e>>8&255]+"-"+pi[e>>16&255]+pi[e>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function Qe(r,t,e){return Math.max(t,Math.min(e,r))}function kc(r,t){return(r%t+t)%t}function sp(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function rp(r,t,e){return r!==t?(e-r)/(t-r):0}function Pr(r,t,e){return(1-e)*r+e*t}function ap(r,t,e,i){return Pr(r,t,1-Math.exp(-e*i))}function op(r,t=1){return t-Math.abs(kc(r,t*2)-t)}function lp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function hp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function cp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function up(r,t){return r+Math.random()*(t-r)}function fp(r){return r*(.5-Math.random())}function dp(r){r!==void 0&&(lu=r);let t=lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pp(r){return r*Cr}function mp(r){return r*Ur}function gp(r){return(r&r-1)===0&&r!==0}function xp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function vp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function yp(r,t,e,i,n){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),h=s((t+i)/2),c=a((t+i)/2),u=s((t-i)/2),f=a((t-i)/2),d=s((i-t)/2),g=a((i-t)/2);switch(n){case"XYX":r.set(o*c,l*u,l*f,o*h);break;case"YZY":r.set(l*f,o*c,l*u,o*h);break;case"ZXZ":r.set(l*u,l*f,o*c,o*h);break;case"XZX":r.set(o*c,l*g,l*d,o*h);break;case"YXY":r.set(l*d,o*c,l*g,o*h);break;case"ZYZ":r.set(l*g,l*d,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Zi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ae(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Nn={DEG2RAD:Cr,RAD2DEG:Ur,generateUUID:sn,clamp:Qe,euclideanModulo:kc,mapLinear:sp,inverseLerp:rp,lerp:Pr,damp:ap,pingpong:op,smoothstep:lp,smootherstep:hp,randInt:cp,randFloat:up,randFloatSpread:fp,seededRandom:dp,degToRad:pp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:xp,floorPowerOfTwo:vp,setQuaternionFromProperEuler:yp,normalize:Ae,denormalize:Zi},st=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class r{constructor(t,e,i,n,s,a,o,l,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,h)}set(t,e,i,n,s,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=n[0],m=n[3],p=n[6],_=n[1],v=n[4],y=n[7],T=n[2],S=n[5],I=n[8];return s[0]=a*x+o*_+l*T,s[3]=a*m+o*v+l*S,s[6]=a*p+o*y+l*I,s[1]=h*x+c*_+u*T,s[4]=h*m+c*v+u*S,s[7]=h*p+c*y+u*I,s[2]=f*x+d*_+g*T,s[5]=f*m+d*v+g*S,s[8]=f*p+d*y+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*s*c+i*o*l+n*s*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,f=o*l-c*s,d=h*s-a*l,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*h-c*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(c*e-n*l)*x,t[5]=(n*s-o*e)*x,t[6]=d*x,t[7]=(i*l-h*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ml.makeScale(t,e)),this}rotate(t){return this.premultiply(ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ml=new le;function Pf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function qa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _p(){let r=qa("canvas");return r.style.display="block",r}var hu={};function Ar(r){r in hu||(hu[r]=!0,console.warn(r))}function Mp(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function bp(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sp(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:er,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Te&&(r.r=xn(r.r),r.g=xn(r.g),r.b=xn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Te&&(r.r=Os(r.r),r.g=Os(r.g),r.b=Os(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ln?To:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function xn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Os(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var cu=[.64,.33,.3,.6,.15,.06],uu=[.2126,.7152,.0722],fu=[.3127,.329],du=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[er]:{primaries:cu,whitePoint:fu,transfer:To,toXYZ:du,fromXYZ:pu,luminanceCoefficients:uu,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:cu,whitePoint:fu,transfer:Te,toXYZ:du,fromXYZ:pu,luminanceCoefficients:uu,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});var vs,Dh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=qa("canvas")),vs.width=t.width,vs.height=t.height;let i=vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=xn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wp=0,Ya=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=sn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(gl(n[a].image)):s.push(gl(n[a]))}else s=gl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function gl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Dh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ep=0,Ei=class r extends Un{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Kn,n=Kn,s=tn,a=jn,o=$i,l=vn,h=r.DEFAULT_ANISOTROPY,c=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=sn(),this.name="",this.source=new Ya(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case rh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case rh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ei.DEFAULT_IMAGE=null;Ei.DEFAULT_MAPPING=yf;Ei.DEFAULT_ANISOTROPY=1;var Ce=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,y=(d+1)/2,T=(p+1)/2,S=(c+f)/4,I=(u+x)/4,R=(g+m)/4;return v>y&&v>T?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=S/i,s=I/i):y>T?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=S/n,s=R/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=I/s,n=R/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-c)*(f-c));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-c)/_,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kh=class extends Un{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ei(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ya(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends kh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Za=class extends Ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=zi,this.minFilter=zi,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uh=class extends Ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=zi,this.minFilter=zi,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],f=s[a+0],d=s[a+1],g=s[a+2],x=s[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||h!==d||c!==g){let m=1-o,p=l*f+h*d+c*g+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,p*_);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T}let y=o*_;if(l=l*m+f*y,h=h*m+d*y,c=c*m+g*y,u=u*m+x*y,m===1-o){let T=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=T,h*=T,c*=T,u*=T}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+c*u+l*d-h*f,t[e+1]=l*g+c*f+h*u-o*d,t[e+2]=h*g+c*d+o*f-l*u,t[e+3]=c*g-o*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(s/2),f=l(i/2),d=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=f*c*u+h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u-f*d*g;break;case"YXZ":this._x=f*c*u+h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u+f*d*g;break;case"ZXY":this._x=f*c*u-h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u-f*d*g;break;case"ZYX":this._x=f*c*u-h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u+f*d*g;break;case"YZX":this._x=f*c*u+h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u-f*d*g;break;case"XZY":this._x=f*c*u-h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-h)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(c-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-h)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(s+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+n*h-s*l,this._y=n*c+a*l+s*o-i*h,this._z=s*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),c=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*h+a*u-o*c,this.y=i+l*c+o*h-s*u,this.z=n+l*u+s*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xl.copy(this).projectOnVector(t),this.sub(xl)}reflect(t){return this.sub(xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new D,mu=new Di,yn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xi):Xi.fromBufferAttribute(s,a),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),la.subVectors(this.max,gr),ys.subVectors(t.a,gr),_s.subVectors(t.b,gr),Ms.subVectors(t.c,gr),Tn.subVectors(_s,ys),An.subVectors(Ms,_s),Gn.subVectors(ys,Ms);let e=[0,-Tn.z,Tn.y,0,-An.z,An.y,0,-Gn.z,Gn.y,Tn.z,0,-Tn.x,An.z,0,-An.x,Gn.z,0,-Gn.x,-Tn.y,Tn.x,0,-An.y,An.x,0,-Gn.y,Gn.x,0];return!vl(e,ys,_s,Ms,la)||(e=[1,0,0,0,1,0,0,0,1],!vl(e,ys,_s,Ms,la))?!1:(ha.crossVectors(Tn,An),e=[ha.x,ha.y,ha.z],vl(e,ys,_s,Ms,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hn=[new D,new D,new D,new D,new D,new D,new D,new D],Xi=new D,oa=new yn,ys=new D,_s=new D,Ms=new D,Tn=new D,An=new D,Gn=new D,gr=new D,la=new D,ha=new D,Vn=new D;function vl(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Vn.fromArray(r,s);let o=n.x*Math.abs(Vn.x)+n.y*Math.abs(Vn.y)+n.z*Math.abs(Vn.z),l=t.dot(Vn),h=e.dot(Vn),c=i.dot(Vn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Tp=new yn,xr=new D,yl=new D,_n=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(xr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(yl)),this.expandByPoint(xr.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},cn=new D,_l=new D,ca=new D,Rn=new D,Ml=new D,ua=new D,bl=new D,Nr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){_l.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),Rn.copy(this.origin).sub(_l);let s=t.distanceTo(e)*.5,a=-this.direction.dot(ca),o=Rn.dot(this.direction),l=-Rn.dot(ca),h=Rn.lengthSq(),c=Math.abs(1-a*a),u,f,d,g;if(c>0)if(u=a*l-o,f=a*o-l,g=s*c,u>=0)if(f>=-g)if(f<=g){let x=1/c;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+h}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+h):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+h):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+h);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(_l).addScaledVector(ca,f),d}intersectSphere(t,e){cn.subVectors(t.center,this.origin);let i=cn.dot(this.direction),n=cn.dot(cn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,n=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,n=(t.min.x-f.x)*h),c>=0?(s=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(s=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,i,n,s){Ml.subVectors(e,t),ua.subVectors(i,t),bl.crossVectors(Ml,ua);let a=this.direction.dot(bl),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,t);let l=o*this.direction.dot(ua.crossVectors(Rn,ua));if(l<0)return null;let h=o*this.direction.dot(Ml.cross(Rn));if(h<0||l+h>a)return null;let c=-o*Rn.dot(bl);return c<0?null:this.at(c/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class r{constructor(t,e,i,n,s,a,o,l,h,c,u,f,d,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,h,c,u,f,d,g,x,m)}set(t,e,i,n,s,a,o,l,h,c,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/bs.setFromMatrixColumn(t,0).length(),s=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=a*c,d=a*u,g=o*c,x=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+g*h,e[5]=f-x*h,e[9]=-o*l,e[2]=x-f*h,e[6]=g+d*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*c,d=l*u,g=h*c,x=h*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*c,d=l*u,g=h*c,x=h*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*c,e[9]=x-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*c,d=a*u,g=o*c,x=o*u;e[0]=l*c,e[4]=g*h-d,e[8]=f*h+x,e[1]=l*u,e[5]=x*h+f,e[9]=d*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*h,g=o*l,x=o*h;e[0]=l*c,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*h,g=o*l,x=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+x,e[5]=a*c,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*c,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ap,t,Rp)}lookAt(t,e,i){let n=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Cn.crossVectors(i,Ii),Cn.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Cn.crossVectors(i,Ii)),Cn.normalize(),fa.crossVectors(Ii,Cn),n[0]=Cn.x,n[4]=fa.x,n[8]=Ii.x,n[1]=Cn.y,n[5]=fa.y,n[9]=Ii.y,n[2]=Cn.z,n[6]=fa.z,n[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],v=i[7],y=i[11],T=i[15],S=n[0],I=n[4],R=n[8],w=n[12],b=n[1],k=n[5],q=n[9],B=n[13],X=n[2],Q=n[6],$=n[10],rt=n[14],K=n[3],pt=n[7],St=n[11],wt=n[15];return s[0]=a*S+o*b+l*X+h*K,s[4]=a*I+o*k+l*Q+h*pt,s[8]=a*R+o*q+l*$+h*St,s[12]=a*w+o*B+l*rt+h*wt,s[1]=c*S+u*b+f*X+d*K,s[5]=c*I+u*k+f*Q+d*pt,s[9]=c*R+u*q+f*$+d*St,s[13]=c*w+u*B+f*rt+d*wt,s[2]=g*S+x*b+m*X+p*K,s[6]=g*I+x*k+m*Q+p*pt,s[10]=g*R+x*q+m*$+p*St,s[14]=g*w+x*B+m*rt+p*wt,s[3]=_*S+v*b+y*X+T*K,s[7]=_*I+v*k+y*Q+T*pt,s[11]=_*R+v*q+y*$+T*St,s[15]=_*w+v*B+y*rt+T*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-n*h*u-s*o*f+i*h*f+n*o*d-i*l*d)+x*(+e*l*d-e*h*f+s*a*f-n*a*d+n*h*c-s*l*c)+m*(+e*h*u-e*o*d-s*a*u+i*a*d+s*o*c-i*h*c)+p*(-n*o*c-e*l*u+e*o*f+n*a*u-i*a*f+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*h-x*f*h+x*l*d-o*m*d-u*l*p+o*f*p,v=g*f*h-c*m*h-g*l*d+a*m*d+c*l*p-a*f*p,y=c*x*h-g*u*h+g*o*d-a*x*d-c*o*p+a*u*p,T=g*u*l-c*x*l-g*o*f+a*x*f+c*o*m-a*u*m,S=e*_+i*v+n*y+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/S;return t[0]=_*I,t[1]=(x*f*s-u*m*s-x*n*d+i*m*d+u*n*p-i*f*p)*I,t[2]=(o*m*s-x*l*s+x*n*h-i*m*h-o*n*p+i*l*p)*I,t[3]=(u*l*s-o*f*s-u*n*h+i*f*h+o*n*d-i*l*d)*I,t[4]=v*I,t[5]=(c*m*s-g*f*s+g*n*d-e*m*d-c*n*p+e*f*p)*I,t[6]=(g*l*s-a*m*s-g*n*h+e*m*h+a*n*p-e*l*p)*I,t[7]=(a*f*s-c*l*s+c*n*h-e*f*h-a*n*d+e*l*d)*I,t[8]=y*I,t[9]=(g*u*s-c*x*s-g*i*d+e*x*d+c*i*p-e*u*p)*I,t[10]=(a*x*s-g*o*s+g*i*h-e*x*h-a*i*p+e*o*p)*I,t[11]=(c*o*s-a*u*s-c*i*h+e*u*h+a*i*d-e*o*d)*I,t[12]=T*I,t[13]=(c*x*n-g*u*n+g*i*f-e*x*f-c*i*m+e*u*m)*I,t[14]=(g*o*n-a*x*n-g*i*l+e*x*l+a*i*m-e*o*m)*I,t[15]=(a*u*n-c*o*n+c*i*l-e*u*l-a*i*f+e*o*f)*I,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,h=s*a,c=s*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,h=s+s,c=a+a,u=o+o,f=s*h,d=s*c,g=s*u,x=a*c,m=a*u,p=o*u,_=l*h,v=l*c,y=l*u,T=i.x,S=i.y,I=i.z;return n[0]=(1-(x+p))*T,n[1]=(d+y)*T,n[2]=(g-v)*T,n[3]=0,n[4]=(d-y)*S,n[5]=(1-(f+p))*S,n[6]=(m+_)*S,n[7]=0,n[8]=(g+v)*I,n[9]=(m-_)*I,n[10]=(1-(f+x))*I,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=bs.set(n[0],n[1],n[2]).length(),a=bs.set(n[4],n[5],n[6]).length(),o=bs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],qi.copy(this);let h=1/s,c=1/a,u=1/o;return qi.elements[0]*=h,qi.elements[1]*=h,qi.elements[2]*=h,qi.elements[4]*=c,qi.elements[5]*=c,qi.elements[6]*=c,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,e.setFromRotationMatrix(qi),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=gn){let l=this.elements,h=2*s/(e-t),c=2*s/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),d,g;if(o===gn)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Xa)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=gn){let l=this.elements,h=1/(e-t),c=1/(i-n),u=1/(a-s),f=(e+t)*h,d=(i+n)*c,g,x;if(o===gn)g=(a+s)*u,x=-2*u;else if(o===Xa)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},bs=new D,qi=new ue,Ap=new D(0,0,0),Rp=new D(1,1,1),Cn=new D,fa=new D,Ii=new D,gu=new ue,xu=new Di,Ti=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cp=0,vu=new D,Ss=new Di,un=new ue,da=new D,vr=new D,Pp=new D,Ip=new Di,yu=new D(1,0,0),_u=new D(0,1,0),Mu=new D(0,0,1),bu={type:"added"},Lp={type:"removed"},ws={type:"childadded",child:null},Sl={type:"childremoved",child:null},oi=class r extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new D,e=new Ti,i=new Di,n=new D(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new le}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(vr,da,this.up):un.lookAt(da,vr,this.up),this.quaternion.setFromRotationMatrix(un),n&&(un.extractRotation(n.matrixWorld),Ss.setFromRotationMatrix(un),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),ws.child=t,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),Sl.child=t,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};oi.DEFAULT_UP=new D(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yi=new D,fn=new D,wl=new D,dn=new D,Es=new D,Ts=new D,Su=new D,El=new D,Tl=new D,Al=new D,Rl=new Ce,Cl=new Ce,Pl=new Ce,zn=class r{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Yi.subVectors(t,e),n.cross(Yi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Yi.subVectors(n,e),fn.subVectors(i,e),wl.subVectors(t,e);let a=Yi.dot(Yi),o=Yi.dot(fn),l=Yi.dot(wl),h=fn.dot(fn),c=fn.dot(wl),u=a*h-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(h*l-o*c)*f,g=(a*c-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,dn.x),l.addScaledVector(a,dn.y),l.addScaledVector(o,dn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,i),Pl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Rl,s.x),a.addScaledVector(Cl,s.y),a.addScaledVector(Pl,s.z),a}static isFrontFacing(t,e,i,n){return Yi.subVectors(i,e),fn.subVectors(t,e),Yi.cross(fn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Yi.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Es.subVectors(n,i),Ts.subVectors(s,i),El.subVectors(t,i);let l=Es.dot(El),h=Ts.dot(El);if(l<=0&&h<=0)return e.copy(i);Tl.subVectors(t,n);let c=Es.dot(Tl),u=Ts.dot(Tl);if(c>=0&&u<=c)return e.copy(n);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(i).addScaledVector(Es,a);Al.subVectors(t,s);let d=Es.dot(Al),g=Ts.dot(Al);if(g>=0&&d<=g)return e.copy(s);let x=d*h-l*g;if(x<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(i).addScaledVector(Ts,o);let m=c*g-d*u;if(m<=0&&u-c>=0&&d-g>=0)return Su.subVectors(s,n),o=(u-c)/(u-c+(d-g)),e.copy(n).addScaledVector(Su,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(i).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Il(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=kc(t,1),e=Qe(e,0,1),i=Qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Il(a,s,t+1/3),this.g=Il(a,s,t),this.b=Il(a,s,t-1/3)}return xe.toWorkingColorSpace(this,n),this}setStyle(t,e=Ne){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=If[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return xe.fromWorkingColorSpace(mi.copy(this),t),Math.round(Qe(mi.r*255,0,255))*65536+Math.round(Qe(mi.g*255,0,255))*256+Math.round(Qe(mi.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(mi.copy(this),e);let i=mi.r,n=mi.g,s=mi.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=Ne){xe.fromWorkingColorSpace(mi.copy(this),t);let e=mi.r,i=mi.g,n=mi.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(pa);let i=Pr(Pn.h,pa.h,e),n=Pr(Pn.s,pa.s,e),s=Pr(Pn.l,pa.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new bt;bt.NAMES=If;var zp=0,Oi=class extends Un{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=sn(),this.name="",this.blending=Fs,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=$l,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(i.blending=this.blending),this.side!==kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zl&&(i.blendSrc=this.blendSrc),this.blendDst!==$l&&(i.blendDst=this.blendDst),this.blendEquation!==$n&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==au&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},oe=class extends Oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new D,ma=new st,we=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zh,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zh&&(t.usage=this.usage),t}};var Ja=class extends we{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ka=class extends we{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends we{constructor(t,e,i){super(new Float32Array(t),e,i)}},Dp=0,Bi=new ue,Ll=new oi,As=new D,Li=new yn,yr=new yn,ri=new D,pe=class r extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pf(t)?Ka:Ja)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new le().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,i){return Bi.makeTranslation(t,e,i),this.applyMatrix4(Bi),this}scale(t,e,i){return Bi.makeScale(t,e,i),this.applyMatrix4(Bi),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{for(let i=0,n=e.count;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Li.setFromBufferAttribute(s),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(ri.addVectors(Li.min,yr.min),Li.expandByPoint(ri),ri.addVectors(Li.max,yr.max),Li.expandByPoint(ri)):(Li.expandByPoint(yr.min),Li.expandByPoint(yr.max))}Li.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)ri.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(ri));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ri.fromBufferAttribute(o,h),l&&(As.fromBufferAttribute(t,h),ri.add(As)),n=Math.max(n,i.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new D,l[R]=new D;let h=new D,c=new D,u=new D,f=new st,d=new st,g=new st,x=new D,m=new D;function p(R,w,b){h.fromBufferAttribute(i,R),c.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,b),c.sub(h),u.sub(h),d.sub(f),g.sub(f);let k=1/(d.x*g.y-g.x*d.y);isFinite(k)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(k),m.copy(u).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(k),o[R].add(x),o[w].add(x),o[b].add(x),l[R].add(m),l[w].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,w=_.length;R<w;++R){let b=_[R],k=b.start,q=b.count;for(let B=k,X=k+q;B<X;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new D,y=new D,T=new D,S=new D;function I(R){T.fromBufferAttribute(n,R),S.copy(T);let w=o[R];v.copy(w),v.sub(T.multiplyScalar(T.dot(w))).normalize(),y.crossVectors(S,w);let k=y.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,k)}for(let R=0,w=_.length;R<w;++R){let b=_[R],k=b.start,q=b.count;for(let B=k,X=k+q;B<X;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new D,s=new D,a=new D,o=new D,l=new D,h=new D,c=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),c.subVectors(a,s),u.subVectors(n,s),c.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,s),u.subVectors(n,s),c.cross(u),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*c;for(let p=0;p<c;p++)f[g++]=h[d++]}return new we(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(n[l]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let s=t.morphAttributes;for(let h in s){let c=[],u=s[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wu=new ue,Wn=new Nr,ga=new _n,Eu=new D,xa=new D,va=new D,ya=new D,zl=new D,_a=new D,Tu=new D,Ma=new D,Ct=class extends oi{constructor(t=new pe,e=new oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){_a.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let c=o[l],u=s[l];c!==0&&(zl.fromBufferAttribute(u,t),a?_a.addScaledVector(zl,c):_a.addScaledVector(zl.sub(e),c))}e.add(_a)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),Wn.copy(t.ray).recast(t.near),!(ga.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(ga,Eu)===null||Wn.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(wu.copy(s).invert(),Wn.copy(t.ray).applyMatrix4(wu),!(i.boundingBox!==null&&Wn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wn)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=v;y<T;y+=3){let S=o.getX(y),I=o.getX(y+1),R=o.getX(y+2);n=ba(this,p,t,i,h,c,u,S,I,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);n=ba(this,a,t,i,h,c,u,_,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,T=v;y<T;y+=3){let S=y,I=y+1,R=y+2;n=ba(this,p,t,i,h,c,u,S,I,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,v=m+1,y=m+2;n=ba(this,a,t,i,h,c,u,_,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function kp(r,t,e,i,n,s,a,o){let l;if(t.side===ai?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===kn,o),l===null)return null;Ma.copy(o),Ma.applyMatrix4(r.matrixWorld);let h=e.ray.origin.distanceTo(Ma);return h<e.near||h>e.far?null:{distance:h,point:Ma.clone(),object:r}}function ba(r,t,e,i,n,s,a,o,l,h){r.getVertexPosition(o,xa),r.getVertexPosition(l,va),r.getVertexPosition(h,ya);let c=kp(r,t,e,i,xa,va,ya,Tu);if(c){let u=new D;zn.getBarycoord(Tu,xa,va,ya,u),n&&(c.uv=zn.getInterpolatedAttribute(n,o,l,h,u,new st)),s&&(c.uv1=zn.getInterpolatedAttribute(s,o,l,h,u,new st)),a&&(c.normal=zn.getInterpolatedAttribute(a,o,l,h,u,new D),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new D,materialIndex:0};zn.getNormal(xa,va,ya,f.normal),c.face=f,c.barycoord=u}return c}var _t=class r extends pe{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],c=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(u,2));function g(x,m,p,_,v,y,T,S,I,R,w){let b=y/I,k=T/R,q=y/2,B=T/2,X=S/2,Q=I+1,$=R+1,rt=0,K=0,pt=new D;for(let St=0;St<$;St++){let wt=St*k-B;for(let Vt=0;Vt<Q;Vt++){let ve=Vt*b-q;pt[x]=ve*_,pt[m]=wt*v,pt[p]=X,h.push(pt.x,pt.y,pt.z),pt[x]=0,pt[m]=0,pt[p]=S>0?1:-1,c.push(pt.x,pt.y,pt.z),u.push(Vt/I),u.push(1-St/R),rt+=1}}for(let St=0;St<R;St++)for(let wt=0;wt<I;wt++){let Vt=f+wt+Q*St,ve=f+wt+Q*(St+1),et=f+(wt+1)+Q*(St+1),yt=f+(wt+1)+Q*St;l.push(Vt,ve,yt),l.push(ve,et,yt),K+=6}o.addGroup(d,K,w),d+=K,f+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Mi(r){let t={};for(let e=0;e<r.length;e++){let i=Zs(r[e]);for(let n in i)t[n]=i[n]}return t}function Up(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Lf(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var rn={clone:Zs,merge:Mi},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ja=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},In=new D,Au=new st,Ru=new st,gi=class extends ja{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,Au,Ru),e.subVectors(Ru,Au)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rs=-90,Cs=1,Nh=class extends oi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new gi(Rs,Cs,t,e);n.layers=this.layers,this.add(n);let s=new gi(Rs,Cs,t,e);s.layers=this.layers,this.add(s);let a=new gi(Rs,Cs,t,e);a.layers=this.layers,this.add(a);let o=new gi(Rs,Cs,t,e);o.layers=this.layers,this.add(o);let l=new gi(Rs,Cs,t,e);l.layers=this.layers,this.add(l);let h=new gi(Rs,Cs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let h of e)this.remove(h);if(t===gn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qa=class extends Ei{constructor(t,e,i,n,s,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Vs,super(t,e,i,n,s,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fh=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Qa(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new _t(5,5,5),s=new He({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:nn});s.uniforms.tEquirect.value=e;let a=new Ct(n,s),o=e.minFilter;return e.minFilter===jn&&(e.minFilter=tn),new Nh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Dl=new D,Bp=new D,Op=new le,mn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Dl.subVectors(i,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Dl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Op.getNormalMatrix(t),n=this.coplanarPoint(Dl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xn=new _n,Sa=new D,Fr=class{constructor(t=new mn,e=new mn,i=new mn,n=new mn,s=new mn,a=new mn){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gn){let i=this.planes,n=t.elements,s=n[0],a=n[1],o=n[2],l=n[3],h=n[4],c=n[5],u=n[6],f=n[7],d=n[8],g=n[9],x=n[10],m=n[11],p=n[12],_=n[13],v=n[14],y=n[15];if(i[0].setComponents(l-s,f-h,m-d,y-p).normalize(),i[1].setComponents(l+s,f+h,m+d,y+p).normalize(),i[2].setComponents(l+a,f+c,m+g,y+_).normalize(),i[3].setComponents(l-a,f-c,m-g,y-_).normalize(),i[4].setComponents(l-o,f-u,m-x,y-v).normalize(),e===gn)i[5].setComponents(l+o,f+u,m+x,y+v).normalize();else if(e===Xa)i[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(t){return Xn.center.set(0,0,0),Xn.radius=.7071067811865476,Xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Sa.x=n.normal.x>0?t.max.x:t.min.x,Sa.y=n.normal.y>0?t.max.y:t.min.y,Sa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zf(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Hp(r){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,h,c),o.onUploadCallback();let d;if(h instanceof Float32Array)d=r.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=r.SHORT;else if(h instanceof Uint32Array)d=r.UNSIGNED_INT;else if(h instanceof Int32Array)d=r.INT;else if(h instanceof Int8Array)d=r.BYTE;else if(h instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){let c=l.array,u=l.updateRanges;if(r.bindBuffer(h,o),u.length===0)r.bufferSubData(h,0,c);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];r.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:s,update:a}}var qe=class r extends pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let _=p*f-a;for(let v=0;v<h;v++){let y=v*u-s;g.push(y,-_,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let v=_+h*p,y=_+h*(p+1),T=_+1+h*(p+1),S=_+1+h*p;d.push(v,y,S),d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jp=`#ifdef USE_BATCHING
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,Om=`struct PhysicalMaterial {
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
}`,Hm=`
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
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
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T0=`float getShadowMask() {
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,$0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,cg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,_g=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Gp,alphahash_pars_fragment:Vp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:$p,batching_pars_vertex:Jp,batching_vertex:Kp,begin_vertex:jp,beginnormal_vertex:Qp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:im,clipping_planes_fragment:nm,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:am,color_fragment:om,color_pars_fragment:lm,color_pars_vertex:hm,color_vertex:cm,common:um,cube_uv_reflection_fragment:fm,defaultnormal_vertex:dm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:xm,colorspace_fragment:vm,colorspace_pars_fragment:ym,envmap_fragment:_m,envmap_common_pars_fragment:Mm,envmap_pars_fragment:bm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Dm,envmap_vertex:wm,fog_vertex:Em,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Lm,lights_pars_begin:zm,lights_toon_fragment:km,lights_toon_pars_fragment:Um,lights_phong_fragment:Nm,lights_phong_pars_fragment:Fm,lights_physical_fragment:Bm,lights_physical_pars_fragment:Om,lights_fragment_begin:Hm,lights_fragment_maps:Gm,lights_fragment_end:Vm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:$m,map_particle_fragment:Jm,map_particle_pars_fragment:Km,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:t0,morphcolor_vertex:e0,morphnormal_vertex:i0,morphtarget_pars_vertex:n0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:a0,normal_pars_fragment:o0,normal_pars_vertex:l0,normal_vertex:h0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:x0,project_vertex:v0,dithering_fragment:y0,dithering_pars_fragment:_0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:w0,shadowmap_vertex:E0,shadowmask_pars_fragment:T0,skinbase_vertex:A0,skinning_pars_vertex:R0,skinning_vertex:C0,skinnormal_vertex:P0,specularmap_fragment:I0,specularmap_pars_fragment:L0,tonemapping_fragment:z0,tonemapping_pars_fragment:D0,transmission_fragment:k0,transmission_pars_fragment:U0,uv_pars_fragment:N0,uv_pars_vertex:F0,uv_vertex:B0,worldpos_vertex:O0,background_vert:H0,background_frag:G0,backgroundCube_vert:V0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distanceRGBA_vert:$0,distanceRGBA_frag:J0,equirect_vert:K0,equirect_frag:j0,linedashed_vert:Q0,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ig,meshlambert_vert:ng,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:ag,meshnormal_vert:og,meshnormal_frag:lg,meshphong_vert:hg,meshphong_frag:cg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:xg,shadow_frag:vg,sprite_vert:yg,sprite_frag:_g},At={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Qi={basic:{uniforms:Mi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Mi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new bt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Mi([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Mi([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Mi([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new bt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Mi([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Mi([At.points,At.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Mi([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Mi([At.common,At.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Mi([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Mi([At.sprite,At.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Mi([At.common,At.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Mi([At.lights,At.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Qi.physical={uniforms:Mi([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var wa={r:0,b:0,g:0},qn=new Ti,Mg=new ue;function bg(r,t,e,i,n,s,a){let o=new bt(0),l=s===!0?0:1,h,c,u=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,y=g(_);y===null?p(o,l):y&&y.isColor&&(p(y,1),v=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===wo)?(c===void 0&&(c=new Ct(new _t(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Zs(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),qn.copy(v.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(qn)),c.material.toneMapped=xe.getTransfer(y.colorSpace)!==Te,(u!==y||f!==y.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Ct(new qe(2,2),new He({name:"BackgroundMaterial",uniforms:Zs(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=xe.getTransfer(y.colorSpace)!==Te,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function p(_,v){_.getRGB(wa,Lf(r)),i.buffers.color.setClear(wa.r,wa.g,wa.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:x,addToRenderList:m}}function Sg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,a=!1;function o(b,k,q,B,X){let Q=!1,$=u(B,q,k);s!==$&&(s=$,h(s.object)),Q=d(b,B,q,X),Q&&g(b,B,q,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(b,k,q,B),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return r.createVertexArray()}function h(b){return r.bindVertexArray(b)}function c(b){return r.deleteVertexArray(b)}function u(b,k,q){let B=q.wireframe===!0,X=i[b.id];X===void 0&&(X={},i[b.id]=X);let Q=X[k.id];Q===void 0&&(Q={},X[k.id]=Q);let $=Q[B];return $===void 0&&($=f(l()),Q[B]=$),$}function f(b){let k=[],q=[],B=[];for(let X=0;X<e;X++)k[X]=0,q[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:B,object:b,attributes:{},index:null}}function d(b,k,q,B){let X=s.attributes,Q=k.attributes,$=0,rt=q.getAttributes();for(let K in rt)if(rt[K].location>=0){let St=X[K],wt=Q[K];if(wt===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor)),St===void 0||St.attribute!==wt||wt&&St.data!==wt.data)return!0;$++}return s.attributesNum!==$||s.index!==B}function g(b,k,q,B){let X={},Q=k.attributes,$=0,rt=q.getAttributes();for(let K in rt)if(rt[K].location>=0){let St=Q[K];St===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(St=b.instanceColor));let wt={};wt.attribute=St,St&&St.data&&(wt.data=St.data),X[K]=wt,$++}s.attributes=X,s.attributesNum=$,s.index=B}function x(){let b=s.newAttributes;for(let k=0,q=b.length;k<q;k++)b[k]=0}function m(b){p(b,0)}function p(b,k){let q=s.newAttributes,B=s.enabledAttributes,X=s.attributeDivisors;q[b]=1,B[b]===0&&(r.enableVertexAttribArray(b),B[b]=1),X[b]!==k&&(r.vertexAttribDivisor(b,k),X[b]=k)}function _(){let b=s.newAttributes,k=s.enabledAttributes;for(let q=0,B=k.length;q<B;q++)k[q]!==b[q]&&(r.disableVertexAttribArray(q),k[q]=0)}function v(b,k,q,B,X,Q,$){$===!0?r.vertexAttribIPointer(b,k,q,X,Q):r.vertexAttribPointer(b,k,q,B,X,Q)}function y(b,k,q,B){x();let X=B.attributes,Q=q.getAttributes(),$=k.defaultAttributeValues;for(let rt in Q){let K=Q[rt];if(K.location>=0){let pt=X[rt];if(pt===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),pt!==void 0){let St=pt.normalized,wt=pt.itemSize,Vt=t.get(pt);if(Vt===void 0)continue;let ve=Vt.buffer,et=Vt.type,yt=Vt.bytesPerElement,Ft=et===r.INT||et===r.UNSIGNED_INT||pt.gpuType===Rc;if(pt.isInterleavedBufferAttribute){let gt=pt.data,Ot=gt.stride,Xt=pt.offset;if(gt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<K.locationSize;Yt++)p(K.location+Yt,gt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Yt=0;Yt<K.locationSize;Yt++)m(K.location+Yt);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let Yt=0;Yt<K.locationSize;Yt++)v(K.location+Yt,wt/K.locationSize,et,St,Ot*yt,(Xt+wt/K.locationSize*Yt)*yt,Ft)}else{if(pt.isInstancedBufferAttribute){for(let gt=0;gt<K.locationSize;gt++)p(K.location+gt,pt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let gt=0;gt<K.locationSize;gt++)m(K.location+gt);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let gt=0;gt<K.locationSize;gt++)v(K.location+gt,wt/K.locationSize,et,St,wt*yt,wt/K.locationSize*gt*yt,Ft)}}else if($!==void 0){let St=$[rt];if(St!==void 0)switch(St.length){case 2:r.vertexAttrib2fv(K.location,St);break;case 3:r.vertexAttrib3fv(K.location,St);break;case 4:r.vertexAttrib4fv(K.location,St);break;default:r.vertexAttrib1fv(K.location,St)}}}}_()}function T(){R();for(let b in i){let k=i[b];for(let q in k){let B=k[q];for(let X in B)c(B[X].object),delete B[X];delete k[q]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let k=i[b.id];for(let q in k){let B=k[q];for(let X in B)c(B[X].object),delete B[X];delete k[q]}delete i[b.id]}function I(b){for(let k in i){let q=i[k];if(q[b.id]===void 0)continue;let B=q[b.id];for(let X in B)c(B[X].object),delete B[X];delete q[b.id]}}function R(){w(),a=!0,s!==n&&(s=n,h(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function wg(r,t,e){let i;function n(h){i=h}function s(h,c){r.drawArrays(i,h,c),e.update(c,i,1)}function a(h,c,u){u!==0&&(r.drawArraysInstanced(i,h,c,u),e.update(c,i,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];e.update(d,i,1)}function l(h,c,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)a(h[g],c[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,c,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x]*f[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Eg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(I){return!(I!==$i&&i.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let R=I===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==vn&&i.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==en&&!R)}function l(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function Tg(r){let t=this,e=null,i=0,n=!1,s=!1,a=new mn,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!n||g===null||g.length===0||s&&!m)s?c(null):h();else{let _=s?0:i,v=_*4,y=p.clippingState||null;l.value=y,y=c(g,f,v,d);for(let T=0;T!==v;++T)y[T]=e[T];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Ag(r){let t=new WeakMap;function e(a,o){return o===nh?a.mapping=Vs:o===sh&&(a.mapping=Ws),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===nh||o===sh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Fh(l.height);return h.fromEquirectangularTexture(r,a),t.set(a,h),a.addEventListener("dispose",n),e(h.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var $s=class extends ja{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Us=4,Cu=[.125,.215,.35,.446,.526,.582],Jn=20,kl=new $s,Pu=new bt,Ul=null,Nl=0,Fl=0,Bl=!1,Zn=(1+Math.sqrt(5))/2,Ps=1/Zn,Iu=[new D(-Zn,Ps,0),new D(Zn,Ps,0),new D(-Ps,0,Zn),new D(Ps,0,Zn),new D(0,Zn,-Ps),new D(0,Zn,Ps),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Js=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ul,Nl,Fl),this._renderer.xr.enabled=Bl,t.scissorTest=!1,Ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:ki,format:$i,colorSpace:er,depthBuffer:!1},n=Lu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lu(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(s)),this._blurMaterial=Cg(s,t,e)}return n}_compileMaterial(t){let e=new Ct(this._lodPlanes[0],t);this._renderer.compile(e,kl)}_sceneToCubeUV(t,e,i,n){let o=new gi(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(Pu),c.toneMapping=Dn,c.autoClear=!1;let d=new oe({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),g=new Ct(new _t,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Pu),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let v=this._cubeSize;Ea(n,_*v,p>2?v:0,v,v),c.setRenderTarget(n),x&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Vs||t.mapping===Ws;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new Ct(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;Ea(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,kl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Iu[(n-s-1)%Iu.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Ct(this._lodPlanes[n],h),f=h.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Jn-1),x=s/g,m=isFinite(s)?1+Math.floor(c*x):Jn;m>Jn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Jn}`);let p=[],_=0;for(let I=0;I<Jn;++I){let R=I/x,w=Math.exp(-R*R/2);p.push(w),I===0?_+=w:I<m&&(_+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let y=this._sizeLods[n],T=3*y*(n>v-Us?n-v+Us:0),S=4*(this._cubeSize-y);Ea(e,T,S,3*y,2*y),l.setRenderTarget(e),l.render(u,kl)}};function Rg(r){let t=[],e=[],i=[],n=r,s=r-Us+1+Cu.length;for(let a=0;a<s;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>r-Us?l=Cu[a-r+Us-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let S=0;S<d;S++){let I=S%3*2/3-1,R=S>2?0:-1,w=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];_.set(w,x*g*S),v.set(f,m*g*S);let b=[S,S,S,S,S,S];y.set(b,p*g*S)}let T=new pe;T.setAttribute("position",new we(_,x)),T.setAttribute("uv",new we(v,m)),T.setAttribute("faceIndex",new we(y,p)),t.push(T),n>Us&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Lu(r,t,e){let i=new ci(r,t,e);return i.texture.mapping=wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ea(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Cg(r,t,e){let i=new Float32Array(Jn),n=new D(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function zu(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Du(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nn,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function Pg(r){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===nh||l===sh,c=l===Vs||l===Ws;if(h||c){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Js(r)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return h&&d&&d.height>0||c&&d&&n(d)?(e===null&&(e=new Js(r)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Ig(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ar("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Lg(r,t,e,i){let n={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete n[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return n[f.id]===!0||(f.addEventListener("dispose",a),n[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],r.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let T=_[v+0],S=_[v+1],I=_[v+2];f.push(T,S,S,I,I,T)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let T=v+0,S=v+1,I=v+2;f.push(T,S,S,I,I,T)}}else return;let m=new(Pf(f)?Ka:Ja)(f,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function c(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function zg(r,t,e){let i;function n(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(i,d,s,f*a),e.update(d,i,1)}function h(f,d,g){g!==0&&(r.drawElementsInstanced(i,d,s,f*a,g),e.update(d,i,g))}function c(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)h(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Dg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function kg(r,t,e){let i=new WeakMap,n=new Ce;function s(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,f=i.get(o);if(f===void 0||f.count!==u){let w=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*T*4*u),I=new Za(S,y,T,u);I.type=en,I.needsUpdate=!0;let R=v*4;for(let b=0;b<u;b++){let k=m[b],q=p[b],B=_[b],X=y*T*4*b;for(let Q=0;Q<k.count;Q++){let $=Q*R;d===!0&&(n.fromBufferAttribute(k,Q),S[X+$+0]=n.x,S[X+$+1]=n.y,S[X+$+2]=n.z,S[X+$+3]=0),g===!0&&(n.fromBufferAttribute(q,Q),S[X+$+4]=n.x,S[X+$+5]=n.y,S[X+$+6]=n.z,S[X+$+7]=0),x===!0&&(n.fromBufferAttribute(B,Q),S[X+$+8]=n.x,S[X+$+9]=n.y,S[X+$+10]=n.z,S[X+$+11]=B.itemSize===4?n.w:1)}}f={count:u,texture:I,size:new st(y,T)},i.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Ug(r,t,e,i){let n=new WeakMap;function s(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;n.get(f)!==h&&(f.update(),n.set(f,h))}return u}function a(){n=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:a}}var to=class extends Ei{constructor(t,e,i,n,s,a,o,l,h,c=Bs){if(c!==Bs&&c!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Bs&&(i=Qn),i===void 0&&c===Ys&&(i=qs),super(null,n,s,a,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:zi,this.minFilter=l!==void 0?l:zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Df=new Ei,ku=new to(1,1),kf=new Za,Uf=new Uh,Nf=new Qa,Uu=[],Nu=[],Fu=new Float32Array(16),Bu=new Float32Array(9),Ou=new Float32Array(4);function nr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Uu[n];if(s===void 0&&(s=new Float32Array(n),Uu[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ti(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ei(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Ao(r,t){let e=Nu[t];e===void 0&&(e=new Int32Array(t),Nu[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Ng(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Fg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2fv(this.addr,t),ei(e,t)}}function Bg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;r.uniform3fv(this.addr,t),ei(e,t)}}function Og(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4fv(this.addr,t),ei(e,t)}}function Hg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Ou.set(i),r.uniformMatrix2fv(this.addr,!1,Ou),ei(e,i)}}function Gg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Bu.set(i),r.uniformMatrix3fv(this.addr,!1,Bu),ei(e,i)}}function Vg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Fu.set(i),r.uniformMatrix4fv(this.addr,!1,Fu),ei(e,i)}}function Wg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Xg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2iv(this.addr,t),ei(e,t)}}function qg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;r.uniform3iv(this.addr,t),ei(e,t)}}function Yg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4iv(this.addr,t),ei(e,t)}}function Zg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function $g(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2uiv(this.addr,t),ei(e,t)}}function Jg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;r.uniform3uiv(this.addr,t),ei(e,t)}}function Kg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4uiv(this.addr,t),ei(e,t)}}function jg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(ku.compareFunction=Cf,s=ku):s=Df,e.setTexture2D(t||s,n)}function Qg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Uf,n)}function tx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Nf,n)}function ex(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||kf,n)}function ix(r){switch(r){case 5126:return Ng;case 35664:return Fg;case 35665:return Bg;case 35666:return Og;case 35674:return Hg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return $g;case 36295:return Jg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}function nx(r,t){r.uniform1fv(this.addr,t)}function sx(r,t){let e=nr(t,this.size,2);r.uniform2fv(this.addr,e)}function rx(r,t){let e=nr(t,this.size,3);r.uniform3fv(this.addr,e)}function ax(r,t){let e=nr(t,this.size,4);r.uniform4fv(this.addr,e)}function ox(r,t){let e=nr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function lx(r,t){let e=nr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function hx(r,t){let e=nr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function cx(r,t){r.uniform1iv(this.addr,t)}function ux(r,t){r.uniform2iv(this.addr,t)}function fx(r,t){r.uniform3iv(this.addr,t)}function dx(r,t){r.uniform4iv(this.addr,t)}function px(r,t){r.uniform1uiv(this.addr,t)}function mx(r,t){r.uniform2uiv(this.addr,t)}function gx(r,t){r.uniform3uiv(this.addr,t)}function xx(r,t){r.uniform4uiv(this.addr,t)}function vx(r,t,e){let i=this.cache,n=t.length,s=Ao(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Df,s[a])}function yx(r,t,e){let i=this.cache,n=t.length,s=Ao(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Uf,s[a])}function _x(r,t,e){let i=this.cache,n=t.length,s=Ao(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Nf,s[a])}function Mx(r,t,e){let i=this.cache,n=t.length,s=Ao(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||kf,s[a])}function bx(r){switch(r){case 5126:return nx;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return hx;case 5124:case 35670:return cx;case 35667:case 35671:return ux;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return Mx}}var Bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}},Oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function Hu(r,t){r.seq.push(t),r.map[t.id]=t}function Sx(r,t,e){let i=r.name,n=i.length;for(Ol.lastIndex=0;;){let s=Ol.exec(i),a=Ol.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){Hu(e,h===void 0?new Bh(o,r,t):new Oh(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Hh(o),Hu(e,u)),e=u}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);Sx(s,a,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Gu(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var wx=37297,Ex=0;function Tx(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Vu=new le;function Ax(r){xe._getMatrix(Vu,xe.workingColorSpace,r);let t=`mat3( ${Vu.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(r)){case To:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Wu(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+Tx(r.getShaderSource(t),a)}else return n}function Rx(r,t){let e=Ax(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cx(r,t){let e;switch(t){case Sc:e="Linear";break;case wc:e="Reinhard";break;case Ec:e="Cineon";break;case Kr:e="ACESFilmic";break;case Tc:e="AgX";break;case Ac:e="Neutral";break;case qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new D;function Px(){xe.getLuminanceCoefficients(Ta);let r=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Lx(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zx(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Rr(r){return r!==""}function Xu(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(r){return r.replace(Dx,Ux)}var kx=new Map;function Ux(r,t){let e=ce[t];if(e===void 0){let i=kx.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gh(e)}var Nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(r){return r.replace(Nx,Fx)}function Fx(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Zu(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Bx(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===vf?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ox(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Vs:case Ws:t="ENVMAP_TYPE_CUBE";break;case wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hx(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ws:t="ENVMAP_MODE_REFRACTION";break}return t}function Gx(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case So:t="ENVMAP_BLENDING_MULTIPLY";break;case Wd:t="ENVMAP_BLENDING_MIX";break;case Xd:t="ENVMAP_BLENDING_ADD";break}return t}function Vx(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Wx(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Bx(e),h=Ox(e),c=Hx(e),u=Gx(e),f=Vx(e),d=Ix(e),g=Lx(s),x=n.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(m=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?ce.tonemapping_pars_fragment:"",e.toneMapping!==Dn?Cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Gh(a),a=Xu(a,e),a=qu(a,e),o=Gh(o),o=Xu(o,e),o=qu(o,e),a=Yu(a),o=Yu(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+a,y=_+p+o,T=Gu(n,n.VERTEX_SHADER,v),S=Gu(n,n.FRAGMENT_SHADER,y);n.attachShader(x,T),n.attachShader(x,S),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function I(k){if(r.debug.checkShaderErrors){let q=n.getProgramInfoLog(x).trim(),B=n.getShaderInfoLog(T).trim(),X=n.getShaderInfoLog(S).trim(),Q=!0,$=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,T,S);else{let rt=Wu(n,T,"vertex"),K=Wu(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+q+`
`+rt+`
`+K)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(B===""||X==="")&&($=!1);$&&(k.diagnostics={runnable:Q,programLog:q,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:p}})}n.deleteShader(T),n.deleteShader(S),R=new Hs(n,x),w=zx(n,x)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(x,wx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ex++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var Xx=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wh(t),e.set(t,i)),i}},Wh=class{constructor(t){this.id=Xx++,this.code=t,this.usedTimes=0}};function qx(r,t,e,i,n,s,a){let o=new $a,l=new Vh,h=new Set,c=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,b,k,q,B){let X=q.fog,Q=B.geometry,$=w.isMeshStandardMaterial?q.environment:null,rt=(w.isMeshStandardMaterial?e:t).get(w.envMap||$),K=rt&&rt.mapping===wo?rt.image.height:null,pt=g[w.type];w.precision!==null&&(d=n.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let St=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,wt=St!==void 0?St.length:0,Vt=0;Q.morphAttributes.position!==void 0&&(Vt=1),Q.morphAttributes.normal!==void 0&&(Vt=2),Q.morphAttributes.color!==void 0&&(Vt=3);let ve,et,yt,Ft;if(pt){let Me=Qi[pt];ve=Me.vertexShader,et=Me.fragmentShader}else ve=w.vertexShader,et=w.fragmentShader,l.update(w),yt=l.getVertexShaderID(w),Ft=l.getFragmentShaderID(w);let gt=r.getRenderTarget(),Ot=r.state.buffers.depth.getReversed(),Xt=B.isInstancedMesh===!0,Yt=B.isBatchedMesh===!0,se=!!w.map,ht=!!w.matcap,lt=!!rt,U=!!w.aoMap,Ht=!!w.lightMap,mt=!!w.bumpMap,Lt=!!w.normalMap,Mt=!!w.displacementMap,Jt=!!w.emissiveMap,Dt=!!w.metalnessMap,z=!!w.roughnessMap,E=w.anisotropy>0,Y=w.clearcoat>0,it=w.dispersion>0,ft=w.iridescence>0,nt=w.sheen>0,Bt=w.transmission>0,Tt=E&&!!w.anisotropyMap,zt=Y&&!!w.clearcoatMap,$t=Y&&!!w.clearcoatNormalMap,vt=Y&&!!w.clearcoatRoughnessMap,Nt=ft&&!!w.iridescenceMap,jt=ft&&!!w.iridescenceThicknessMap,Qt=nt&&!!w.sheenColorMap,Ut=nt&&!!w.sheenRoughnessMap,fe=!!w.specularMap,ie=!!w.specularColorMap,_e=!!w.specularIntensityMap,H=Bt&&!!w.transmissionMap,Et=Bt&&!!w.thicknessMap,tt=!!w.gradientMap,ot=!!w.alphaMap,Rt=w.alphaTest>0,Pt=!!w.alphaHash,re=!!w.extensions,ke=Dn;w.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(ke=r.toneMapping);let Ke={shaderID:pt,shaderType:w.type,shaderName:w.name,vertexShader:ve,fragmentShader:et,defines:w.defines,customVertexShaderID:yt,customFragmentShaderID:Ft,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Yt,batchingColor:Yt&&B._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&B.instanceColor!==null,instancingMorph:Xt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:gt===null?r.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:er,alphaToCoverage:!!w.alphaToCoverage,map:se,matcap:ht,envMap:lt,envMapMode:lt&&rt.mapping,envMapCubeUVHeight:K,aoMap:U,lightMap:Ht,bumpMap:mt,normalMap:Lt,displacementMap:f&&Mt,emissiveMap:Jt,normalMapObjectSpace:Lt&&w.normalMapType===Jd,normalMapTangentSpace:Lt&&w.normalMapType===Eo,metalnessMap:Dt,roughnessMap:z,anisotropy:E,anisotropyMap:Tt,clearcoat:Y,clearcoatMap:zt,clearcoatNormalMap:$t,clearcoatRoughnessMap:vt,dispersion:it,iridescence:ft,iridescenceMap:Nt,iridescenceThicknessMap:jt,sheen:nt,sheenColorMap:Qt,sheenRoughnessMap:Ut,specularMap:fe,specularColorMap:ie,specularIntensityMap:_e,transmission:Bt,transmissionMap:H,thicknessMap:Et,gradientMap:tt,opaque:w.transparent===!1&&w.blending===Fs&&w.alphaToCoverage===!1,alphaMap:ot,alphaTest:Rt,alphaHash:Pt,combine:w.combine,mapUv:se&&x(w.map.channel),aoMapUv:U&&x(w.aoMap.channel),lightMapUv:Ht&&x(w.lightMap.channel),bumpMapUv:mt&&x(w.bumpMap.channel),normalMapUv:Lt&&x(w.normalMap.channel),displacementMapUv:Mt&&x(w.displacementMap.channel),emissiveMapUv:Jt&&x(w.emissiveMap.channel),metalnessMapUv:Dt&&x(w.metalnessMap.channel),roughnessMapUv:z&&x(w.roughnessMap.channel),anisotropyMapUv:Tt&&x(w.anisotropyMap.channel),clearcoatMapUv:zt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(w.sheenRoughnessMap.channel),specularMapUv:fe&&x(w.specularMap.channel),specularColorMapUv:ie&&x(w.specularColorMap.channel),specularIntensityMapUv:_e&&x(w.specularIntensityMap.channel),transmissionMapUv:H&&x(w.transmissionMap.channel),thicknessMapUv:Et&&x(w.thicknessMap.channel),alphaMapUv:ot&&x(w.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Lt||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Q.attributes.uv&&(se||ot),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:B.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Vt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&k.length>0,shadowMapType:r.shadowMap.type,toneMapping:ke,decodeVideoTexture:se&&w.map.isVideoTexture===!0&&xe.getTransfer(w.map.colorSpace)===Te,decodeVideoTextureEmissive:Jt&&w.emissiveMap.isVideoTexture===!0&&xe.getTransfer(w.emissiveMap.colorSpace)===Te,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ze,flipSided:w.side===ai,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:re&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&w.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ke.vertexUv1s=h.has(1),Ke.vertexUv2s=h.has(2),Ke.vertexUv3s=h.has(3),h.clear(),Ke}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let k in w.defines)b.push(k),b.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(_(b,w),v(b,w),b.push(r.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let b=g[w.type],k;if(b){let q=Qi[b];k=rn.clone(q.uniforms)}else k=w.uniforms;return k}function T(w,b){let k;for(let q=0,B=c.length;q<B;q++){let X=c[q];if(X.cacheKey===b){k=X,++k.usedTimes;break}}return k===void 0&&(k=new Wx(r,b,w,s),c.push(k)),k}function S(w){if(--w.usedTimes===0){let b=c.indexOf(w);c[b]=c[c.length-1],c.pop(),w.destroy()}}function I(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:I,programs:c,dispose:R}}function Yx(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Zx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function $u(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ju(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u,f,d,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function h(u,f){e.length>1&&e.sort(u||Zx),i.length>1&&i.sort(f||$u),n.length>1&&n.sort(f||$u)}function c(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:c,sort:h}}function $x(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new Ju,r.set(i,[a])):n>=s.length?(a=new Ju,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Jx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new bt};break;case"SpotLight":e={position:new D,direction:new D,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function Kx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var jx=0;function Qx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function tv(r){let t=new Jx,e=Kx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let n=new D,s=new ue,a=new ue;function o(h){let c=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,T=0,S=0,I=0;h.sort(Qx);for(let w=0,b=h.length;w<b;w++){let k=h[w],q=k.color,B=k.intensity,X=k.distance,Q=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)c+=q.r*B,u+=q.g*B,f+=q.b*B;else if(k.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(k.sh.coefficients[$],B);I++}else if(k.isDirectionalLight){let $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let rt=k.shadow,K=e.get(k);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=k.shadow.matrix,_++}i.directional[d]=$,d++}else if(k.isSpotLight){let $=t.get(k);$.position.setFromMatrixPosition(k.matrixWorld),$.color.copy(q).multiplyScalar(B),$.distance=X,$.coneCos=Math.cos(k.angle),$.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),$.decay=k.decay,i.spot[x]=$;let rt=k.shadow;if(k.map&&(i.spotLightMap[T]=k.map,T++,rt.updateMatrices(k),k.castShadow&&S++),i.spotLightMatrix[x]=rt.matrix,k.castShadow){let K=e.get(k);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=Q,y++}x++}else if(k.isRectAreaLight){let $=t.get(k);$.color.copy(q).multiplyScalar(B),$.halfWidth.set(k.width*.5,0,0),$.halfHeight.set(0,k.height*.5,0),i.rectArea[m]=$,m++}else if(k.isPointLight){let $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),$.distance=k.distance,$.decay=k.decay,k.castShadow){let rt=k.shadow,K=e.get(k);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,K.shadowCameraNear=rt.camera.near,K.shadowCameraFar=rt.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=k.shadow.matrix,v++}i.point[g]=$,g++}else if(k.isHemisphereLight){let $=t.get(k);$.skyColor.copy(k.color).multiplyScalar(B),$.groundColor.copy(k.groundColor).multiplyScalar(B),i.hemi[p]=$,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==T||R.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=I,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=T,R.numLightProbes=I,i.version=jx++)}function l(h,c){let u=0,f=0,d=0,g=0,x=0,m=c.matrixWorldInverse;for(let p=0,_=h.length;p<_;p++){let v=h[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Ku(r){let t=new tv(r),e=[],i=[];function n(c){h.camera=c,e.length=0,i.length=0}function s(c){e.push(c)}function a(c){i.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function ev(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new Ku(r),t.set(n,[o])):s>=a.length?(o=new Ku(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xh=class extends Oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qh=class extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`;function sv(r,t,e){let i=new Fr,n=new st,s=new st,a=new Ce,o=new Xh({depthPacking:$d}),l=new qh,h={},c=e.maxTextureSize,u={[kn]:ai,[ai]:kn,[ze]:ze},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:iv,fragmentShader:nv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vf;let p=this.type;this.render=function(S,I,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=r.getRenderTarget(),b=r.getActiveCubeFace(),k=r.getActiveMipmapLevel(),q=r.state;q.setBlending(nn),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let B=p!==pn&&this.type===pn,X=p===pn&&this.type!==pn;for(let Q=0,$=S.length;Q<$;Q++){let rt=S[Q],K=rt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;n.copy(K.mapSize);let pt=K.getFrameExtents();if(n.multiply(pt),s.copy(K.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/pt.x),n.x=s.x*pt.x,K.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/pt.y),n.y=s.y*pt.y,K.mapSize.y=s.y)),K.map===null||B===!0||X===!0){let wt=this.type!==pn?{minFilter:zi,magFilter:zi}:{};K.map!==null&&K.map.dispose(),K.map=new ci(n.x,n.y,wt),K.map.texture.name=rt.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();let St=K.getViewportCount();for(let wt=0;wt<St;wt++){let Vt=K.getViewport(wt);a.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),q.viewport(a),K.updateMatrices(rt,wt),i=K.getFrustum(),y(I,R,K.camera,rt,this.type)}K.isPointLightShadow!==!0&&this.type===pn&&_(K,R),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(w,b,k)};function _(S,I){let R=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ci(n.x,n.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(I,null,R,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(I,null,R,d,x,null)}function v(S,I,R,w){let b=null,k=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)b=k;else if(b=R.isPointLight===!0?l:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let q=b.uuid,B=I.uuid,X=h[q];X===void 0&&(X={},h[q]=X);let Q=X[B];Q===void 0&&(Q=b.clone(),X[B]=Q,I.addEventListener("dispose",T)),b=Q}if(b.visible=I.visible,b.wireframe=I.wireframe,w===pn?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=r.properties.get(b);q.light=R}return b}function y(S,I,R,w,b){if(S.visible===!1)return;if(S.layers.test(I.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===pn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let B=t.update(S),X=S.material;if(Array.isArray(X)){let Q=B.groups;for(let $=0,rt=Q.length;$<rt;$++){let K=Q[$],pt=X[K.materialIndex];if(pt&&pt.visible){let St=v(S,pt,w,b);S.onBeforeShadow(r,S,I,R,B,St,K),r.renderBufferDirect(R,null,B,St,S,K),S.onAfterShadow(r,S,I,R,B,St,K)}}}else if(X.visible){let Q=v(S,X,w,b);S.onBeforeShadow(r,S,I,R,B,Q,null),r.renderBufferDirect(R,null,B,Q,S,null),S.onAfterShadow(r,S,I,R,B,Q,null)}}let q=S.children;for(let B=0,X=q.length;B<X;B++)y(q[B],I,R,w,b)}function T(S){S.target.removeEventListener("dispose",T);for(let R in h){let w=h[R],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var rv={[Jl]:Kl,[jl]:eh,[Ql]:ih,[Gs]:th,[Kl]:Jl,[eh]:jl,[ih]:Ql,[th]:Gs};function av(r,t){function e(){let H=!1,Et=new Ce,tt=null,ot=new Ce(0,0,0,0);return{setMask:function(Rt){tt!==Rt&&!H&&(r.colorMask(Rt,Rt,Rt,Rt),tt=Rt)},setLocked:function(Rt){H=Rt},setClear:function(Rt,Pt,re,ke,Ke){Ke===!0&&(Rt*=ke,Pt*=ke,re*=ke),Et.set(Rt,Pt,re,ke),ot.equals(Et)===!1&&(r.clearColor(Rt,Pt,re,ke),ot.copy(Et))},reset:function(){H=!1,tt=null,ot.set(-1,0,0,0)}}}function i(){let H=!1,Et=!1,tt=null,ot=null,Rt=null;return{setReversed:function(Pt){if(Et!==Pt){let re=t.get("EXT_clip_control");Et?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let ke=Rt;Rt=null,this.setClear(ke)}Et=Pt},getReversed:function(){return Et},setTest:function(Pt){Pt?gt(r.DEPTH_TEST):Ot(r.DEPTH_TEST)},setMask:function(Pt){tt!==Pt&&!H&&(r.depthMask(Pt),tt=Pt)},setFunc:function(Pt){if(Et&&(Pt=rv[Pt]),ot!==Pt){switch(Pt){case Jl:r.depthFunc(r.NEVER);break;case Kl:r.depthFunc(r.ALWAYS);break;case jl:r.depthFunc(r.LESS);break;case Gs:r.depthFunc(r.LEQUAL);break;case Ql:r.depthFunc(r.EQUAL);break;case th:r.depthFunc(r.GEQUAL);break;case eh:r.depthFunc(r.GREATER);break;case ih:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ot=Pt}},setLocked:function(Pt){H=Pt},setClear:function(Pt){Rt!==Pt&&(Et&&(Pt=1-Pt),r.clearDepth(Pt),Rt=Pt)},reset:function(){H=!1,tt=null,ot=null,Rt=null,Et=!1}}}function n(){let H=!1,Et=null,tt=null,ot=null,Rt=null,Pt=null,re=null,ke=null,Ke=null;return{setTest:function(Me){H||(Me?gt(r.STENCIL_TEST):Ot(r.STENCIL_TEST))},setMask:function(Me){Et!==Me&&!H&&(r.stencilMask(Me),Et=Me)},setFunc:function(Me,di,Oe){(tt!==Me||ot!==di||Rt!==Oe)&&(r.stencilFunc(Me,di,Oe),tt=Me,ot=di,Rt=Oe)},setOp:function(Me,di,Oe){(Pt!==Me||re!==di||ke!==Oe)&&(r.stencilOp(Me,di,Oe),Pt=Me,re=di,ke=Oe)},setLocked:function(Me){H=Me},setClear:function(Me){Ke!==Me&&(r.clearStencil(Me),Ke=Me)},reset:function(){H=!1,Et=null,tt=null,ot=null,Rt=null,Pt=null,re=null,ke=null,Ke=null}}}let s=new e,a=new i,o=new n,l=new WeakMap,h=new WeakMap,c={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,T=null,S=null,I=new bt(0,0,0),R=0,w=!1,b=null,k=null,q=null,B=null,X=null,Q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,rt=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=rt>=1):K.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=rt>=2);let pt=null,St={},wt=r.getParameter(r.SCISSOR_BOX),Vt=r.getParameter(r.VIEWPORT),ve=new Ce().fromArray(wt),et=new Ce().fromArray(Vt);function yt(H,Et,tt,ot){let Rt=new Uint8Array(4),Pt=r.createTexture();r.bindTexture(H,Pt),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let re=0;re<tt;re++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(Et,0,r.RGBA,1,1,ot,0,r.RGBA,r.UNSIGNED_BYTE,Rt):r.texImage2D(Et+re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Rt);return Pt}let Ft={};Ft[r.TEXTURE_2D]=yt(r.TEXTURE_2D,r.TEXTURE_2D,1),Ft[r.TEXTURE_CUBE_MAP]=yt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[r.TEXTURE_2D_ARRAY]=yt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ft[r.TEXTURE_3D]=yt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(r.DEPTH_TEST),a.setFunc(Gs),mt(!1),Lt(tu),gt(r.CULL_FACE),U(nn);function gt(H){c[H]!==!0&&(r.enable(H),c[H]=!0)}function Ot(H){c[H]!==!1&&(r.disable(H),c[H]=!1)}function Xt(H,Et){return u[H]!==Et?(r.bindFramebuffer(H,Et),u[H]=Et,H===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=Et),H===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=Et),!0):!1}function Yt(H,Et){let tt=d,ot=!1;if(H){tt=f.get(Et),tt===void 0&&(tt=[],f.set(Et,tt));let Rt=H.textures;if(tt.length!==Rt.length||tt[0]!==r.COLOR_ATTACHMENT0){for(let Pt=0,re=Rt.length;Pt<re;Pt++)tt[Pt]=r.COLOR_ATTACHMENT0+Pt;tt.length=Rt.length,ot=!0}}else tt[0]!==r.BACK&&(tt[0]=r.BACK,ot=!0);ot&&r.drawBuffers(tt)}function se(H){return g!==H?(r.useProgram(H),g=H,!0):!1}let ht={[$n]:r.FUNC_ADD,[Ad]:r.FUNC_SUBTRACT,[Rd]:r.FUNC_REVERSE_SUBTRACT};ht[Cd]=r.MIN,ht[Pd]=r.MAX;let lt={[Id]:r.ZERO,[Ld]:r.ONE,[zd]:r.SRC_COLOR,[Zl]:r.SRC_ALPHA,[Bd]:r.SRC_ALPHA_SATURATE,[Nd]:r.DST_COLOR,[kd]:r.DST_ALPHA,[Dd]:r.ONE_MINUS_SRC_COLOR,[$l]:r.ONE_MINUS_SRC_ALPHA,[Fd]:r.ONE_MINUS_DST_COLOR,[Ud]:r.ONE_MINUS_DST_ALPHA,[Od]:r.CONSTANT_COLOR,[Hd]:r.ONE_MINUS_CONSTANT_COLOR,[Gd]:r.CONSTANT_ALPHA,[Vd]:r.ONE_MINUS_CONSTANT_ALPHA};function U(H,Et,tt,ot,Rt,Pt,re,ke,Ke,Me){if(H===nn){x===!0&&(Ot(r.BLEND),x=!1);return}if(x===!1&&(gt(r.BLEND),x=!0),H!==Td){if(H!==m||Me!==w){if((p!==$n||y!==$n)&&(r.blendEquation(r.FUNC_ADD),p=$n,y=$n),Me)switch(H){case Fs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xe:r.blendFunc(r.ONE,r.ONE);break;case eu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case iu:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Fs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xe:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case eu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case iu:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,v=null,T=null,S=null,I.set(0,0,0),R=0,m=H,w=Me}return}Rt=Rt||Et,Pt=Pt||tt,re=re||ot,(Et!==p||Rt!==y)&&(r.blendEquationSeparate(ht[Et],ht[Rt]),p=Et,y=Rt),(tt!==_||ot!==v||Pt!==T||re!==S)&&(r.blendFuncSeparate(lt[tt],lt[ot],lt[Pt],lt[re]),_=tt,v=ot,T=Pt,S=re),(ke.equals(I)===!1||Ke!==R)&&(r.blendColor(ke.r,ke.g,ke.b,Ke),I.copy(ke),R=Ke),m=H,w=!1}function Ht(H,Et){H.side===ze?Ot(r.CULL_FACE):gt(r.CULL_FACE);let tt=H.side===ai;Et&&(tt=!tt),mt(tt),H.blending===Fs&&H.transparent===!1?U(nn):U(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);let ot=H.stencilWrite;o.setTest(ot),ot&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Jt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?gt(r.SAMPLE_ALPHA_TO_COVERAGE):Ot(r.SAMPLE_ALPHA_TO_COVERAGE)}function mt(H){b!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),b=H)}function Lt(H){H!==wd?(gt(r.CULL_FACE),H!==k&&(H===tu?r.cullFace(r.BACK):H===Ed?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ot(r.CULL_FACE),k=H}function Mt(H){H!==q&&($&&r.lineWidth(H),q=H)}function Jt(H,Et,tt){H?(gt(r.POLYGON_OFFSET_FILL),(B!==Et||X!==tt)&&(r.polygonOffset(Et,tt),B=Et,X=tt)):Ot(r.POLYGON_OFFSET_FILL)}function Dt(H){H?gt(r.SCISSOR_TEST):Ot(r.SCISSOR_TEST)}function z(H){H===void 0&&(H=r.TEXTURE0+Q-1),pt!==H&&(r.activeTexture(H),pt=H)}function E(H,Et,tt){tt===void 0&&(pt===null?tt=r.TEXTURE0+Q-1:tt=pt);let ot=St[tt];ot===void 0&&(ot={type:void 0,texture:void 0},St[tt]=ot),(ot.type!==H||ot.texture!==Et)&&(pt!==tt&&(r.activeTexture(tt),pt=tt),r.bindTexture(H,Et||Ft[H]),ot.type=H,ot.texture=Et)}function Y(){let H=St[pt];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function it(){try{r.compressedTexImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{r.compressedTexImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{r.texSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(){try{r.texSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $t(){try{r.texStorage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{r.texStorage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{r.texImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function jt(){try{r.texImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(H){ve.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),ve.copy(H))}function Ut(H){et.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),et.copy(H))}function fe(H,Et){let tt=h.get(Et);tt===void 0&&(tt=new WeakMap,h.set(Et,tt));let ot=tt.get(H);ot===void 0&&(ot=r.getUniformBlockIndex(Et,H.name),tt.set(H,ot))}function ie(H,Et){let ot=h.get(Et).get(H);l.get(Et)!==ot&&(r.uniformBlockBinding(Et,ot,H.__bindingPointIndex),l.set(Et,ot))}function _e(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},pt=null,St={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,T=null,S=null,I=new bt(0,0,0),R=0,w=!1,b=null,k=null,q=null,B=null,X=null,ve.set(0,0,r.canvas.width,r.canvas.height),et.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:gt,disable:Ot,bindFramebuffer:Xt,drawBuffers:Yt,useProgram:se,setBlending:U,setMaterial:Ht,setFlipSided:mt,setCullFace:Lt,setLineWidth:Mt,setPolygonOffset:Jt,setScissorTest:Dt,activeTexture:z,bindTexture:E,unbindTexture:Y,compressedTexImage2D:it,compressedTexImage3D:ft,texImage2D:Nt,texImage3D:jt,updateUBOMapping:fe,uniformBlockBinding:ie,texStorage2D:$t,texStorage3D:vt,texSubImage2D:nt,texSubImage3D:Bt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:zt,scissor:Qt,viewport:Ut,reset:_e}}function ju(r,t,e,i){let n=ov(i);switch(e){case Sf:return r*t;case Ef:return r*t;case Tf:return r*t*2;case Ic:return r*t/n.components*n.byteLength;case Lc:return r*t/n.components*n.byteLength;case Af:return r*t*2/n.components*n.byteLength;case zc:return r*t*2/n.components*n.byteLength;case wf:return r*t*3/n.components*n.byteLength;case $i:return r*t*4/n.components*n.byteLength;case Dc:return r*t*4/n.components*n.byteLength;case Ba:case Oa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Ga:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case oh:case hh:return Math.max(r,16)*Math.max(t,8)/4;case ah:case lh:return Math.max(r,8)*Math.max(t,8)/2;case ch:case uh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case mh:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case gh:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case xh:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case vh:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case yh:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case _h:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case bh:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Th:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Va:case Ah:case Rh:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Rf:case Ch:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ph:case Ih:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ov(r){switch(r){case vn:case _f:return{byteLength:1,components:1};case kr:case Mf:case ki:return{byteLength:2,components:1};case Cc:case Pc:return{byteLength:2,components:4};case Qn:case Rc:case en:return{byteLength:4,components:1};case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function lv(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new st,c=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,E){return d?new OffscreenCanvas(z,E):qa("canvas")}function x(z,E,Y){let it=1,ft=Dt(z);if((ft.width>Y||ft.height>Y)&&(it=Y/Math.max(ft.width,ft.height)),it<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let nt=Math.floor(it*ft.width),Bt=Math.floor(it*ft.height);u===void 0&&(u=g(nt,Bt));let Tt=E?g(nt,Bt):u;return Tt.width=nt,Tt.height=Bt,Tt.getContext("2d").drawImage(z,0,0,nt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+nt+"x"+Bt+")."),Tt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),z;return z}function m(z){return z.generateMipmaps}function p(z){r.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(z,E,Y,it,ft=!1){if(z!==null){if(r[z]!==void 0)return r[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let nt=E;if(E===r.RED&&(Y===r.FLOAT&&(nt=r.R32F),Y===r.HALF_FLOAT&&(nt=r.R16F),Y===r.UNSIGNED_BYTE&&(nt=r.R8)),E===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.R8UI),Y===r.UNSIGNED_SHORT&&(nt=r.R16UI),Y===r.UNSIGNED_INT&&(nt=r.R32UI),Y===r.BYTE&&(nt=r.R8I),Y===r.SHORT&&(nt=r.R16I),Y===r.INT&&(nt=r.R32I)),E===r.RG&&(Y===r.FLOAT&&(nt=r.RG32F),Y===r.HALF_FLOAT&&(nt=r.RG16F),Y===r.UNSIGNED_BYTE&&(nt=r.RG8)),E===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.RG8UI),Y===r.UNSIGNED_SHORT&&(nt=r.RG16UI),Y===r.UNSIGNED_INT&&(nt=r.RG32UI),Y===r.BYTE&&(nt=r.RG8I),Y===r.SHORT&&(nt=r.RG16I),Y===r.INT&&(nt=r.RG32I)),E===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(nt=r.RGB16UI),Y===r.UNSIGNED_INT&&(nt=r.RGB32UI),Y===r.BYTE&&(nt=r.RGB8I),Y===r.SHORT&&(nt=r.RGB16I),Y===r.INT&&(nt=r.RGB32I)),E===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(nt=r.RGBA16UI),Y===r.UNSIGNED_INT&&(nt=r.RGBA32UI),Y===r.BYTE&&(nt=r.RGBA8I),Y===r.SHORT&&(nt=r.RGBA16I),Y===r.INT&&(nt=r.RGBA32I)),E===r.RGB&&Y===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),E===r.RGBA){let Bt=ft?To:xe.getTransfer(it);Y===r.FLOAT&&(nt=r.RGBA32F),Y===r.HALF_FLOAT&&(nt=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(nt=Bt===Te?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(z,E){let Y;return z?E===null||E===Qn||E===qs?Y=r.DEPTH24_STENCIL8:E===en?Y=r.DEPTH32F_STENCIL8:E===kr&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Qn||E===qs?Y=r.DEPTH_COMPONENT24:E===en?Y=r.DEPTH_COMPONENT32F:E===kr&&(Y=r.DEPTH_COMPONENT16),Y}function T(z,E){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==zi&&z.minFilter!==tn?Math.log2(Math.max(E.width,E.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?E.mipmaps.length:1}function S(z){let E=z.target;E.removeEventListener("dispose",S),R(E),E.isVideoTexture&&c.delete(E)}function I(z){let E=z.target;E.removeEventListener("dispose",I),b(E)}function R(z){let E=i.get(z);if(E.__webglInit===void 0)return;let Y=z.source,it=f.get(Y);if(it){let ft=it[E.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&w(z),Object.keys(it).length===0&&f.delete(Y)}i.remove(z)}function w(z){let E=i.get(z);r.deleteTexture(E.__webglTexture);let Y=z.source,it=f.get(Y);delete it[E.__cacheKey],a.memory.textures--}function b(z){let E=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let ft=0;ft<E.__webglFramebuffer[it].length;ft++)r.deleteFramebuffer(E.__webglFramebuffer[it][ft]);else r.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)r.deleteFramebuffer(E.__webglFramebuffer[it]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Y=z.textures;for(let it=0,ft=Y.length;it<ft;it++){let nt=i.get(Y[it]);nt.__webglTexture&&(r.deleteTexture(nt.__webglTexture),a.memory.textures--),i.remove(Y[it])}i.remove(z)}let k=0;function q(){k=0}function B(){let z=k;return z>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+n.maxTextures),k+=1,z}function X(z){let E=[];return E.push(z.wrapS),E.push(z.wrapT),E.push(z.wrapR||0),E.push(z.magFilter),E.push(z.minFilter),E.push(z.anisotropy),E.push(z.internalFormat),E.push(z.format),E.push(z.type),E.push(z.generateMipmaps),E.push(z.premultiplyAlpha),E.push(z.flipY),E.push(z.unpackAlignment),E.push(z.colorSpace),E.join()}function Q(z,E){let Y=i.get(z);if(z.isVideoTexture&&Mt(z),z.isRenderTargetTexture===!1&&z.version>0&&Y.__version!==z.version){let it=z.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(Y,z,E);return}}e.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+E)}function $(z,E){let Y=i.get(z);if(z.version>0&&Y.__version!==z.version){et(Y,z,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+E)}function rt(z,E){let Y=i.get(z);if(z.version>0&&Y.__version!==z.version){et(Y,z,E);return}e.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+E)}function K(z,E){let Y=i.get(z);if(z.version>0&&Y.__version!==z.version){yt(Y,z,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+E)}let pt={[Xs]:r.REPEAT,[Kn]:r.CLAMP_TO_EDGE,[rh]:r.MIRRORED_REPEAT},St={[zi]:r.NEAREST,[Yd]:r.NEAREST_MIPMAP_NEAREST,[aa]:r.NEAREST_MIPMAP_LINEAR,[tn]:r.LINEAR,[dl]:r.LINEAR_MIPMAP_NEAREST,[jn]:r.LINEAR_MIPMAP_LINEAR},wt={[Kd]:r.NEVER,[np]:r.ALWAYS,[jd]:r.LESS,[Cf]:r.LEQUAL,[Qd]:r.EQUAL,[ip]:r.GEQUAL,[tp]:r.GREATER,[ep]:r.NOTEQUAL};function Vt(z,E){if(E.type===en&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===tn||E.magFilter===dl||E.magFilter===aa||E.magFilter===jn||E.minFilter===tn||E.minFilter===dl||E.minFilter===aa||E.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,pt[E.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,pt[E.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,pt[E.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,St[E.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,St[E.minFilter]),E.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zi||E.minFilter!==aa&&E.minFilter!==jn||E.type===en&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");r.texParameterf(z,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ve(z,E){let Y=!1;z.__webglInit===void 0&&(z.__webglInit=!0,E.addEventListener("dispose",S));let it=E.source,ft=f.get(it);ft===void 0&&(ft={},f.set(it,ft));let nt=X(E);if(nt!==z.__cacheKey){ft[nt]===void 0&&(ft[nt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ft[nt].usedTimes++;let Bt=ft[z.__cacheKey];Bt!==void 0&&(ft[z.__cacheKey].usedTimes--,Bt.usedTimes===0&&w(E)),z.__cacheKey=nt,z.__webglTexture=ft[nt].texture}return Y}function et(z,E,Y){let it=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=r.TEXTURE_3D);let ft=ve(z,E),nt=E.source;e.bindTexture(it,z.__webglTexture,r.TEXTURE0+Y);let Bt=i.get(nt);if(nt.version!==Bt.__version||ft===!0){e.activeTexture(r.TEXTURE0+Y);let Tt=xe.getPrimaries(xe.workingColorSpace),zt=E.colorSpace===Ln?null:xe.getPrimaries(E.colorSpace),$t=E.colorSpace===Ln||Tt===zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let vt=x(E.image,!1,n.maxTextureSize);vt=Jt(E,vt);let Nt=s.convert(E.format,E.colorSpace),jt=s.convert(E.type),Qt=v(E.internalFormat,Nt,jt,E.colorSpace,E.isVideoTexture);Vt(it,E);let Ut,fe=E.mipmaps,ie=E.isVideoTexture!==!0,_e=Bt.__version===void 0||ft===!0,H=nt.dataReady,Et=T(E,vt);if(E.isDepthTexture)Qt=y(E.format===Ys,E.type),_e&&(ie?e.texStorage2D(r.TEXTURE_2D,1,Qt,vt.width,vt.height):e.texImage2D(r.TEXTURE_2D,0,Qt,vt.width,vt.height,0,Nt,jt,null));else if(E.isDataTexture)if(fe.length>0){ie&&_e&&e.texStorage2D(r.TEXTURE_2D,Et,Qt,fe[0].width,fe[0].height);for(let tt=0,ot=fe.length;tt<ot;tt++)Ut=fe[tt],ie?H&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Ut.width,Ut.height,Nt,jt,Ut.data):e.texImage2D(r.TEXTURE_2D,tt,Qt,Ut.width,Ut.height,0,Nt,jt,Ut.data);E.generateMipmaps=!1}else ie?(_e&&e.texStorage2D(r.TEXTURE_2D,Et,Qt,vt.width,vt.height),H&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt.width,vt.height,Nt,jt,vt.data)):e.texImage2D(r.TEXTURE_2D,0,Qt,vt.width,vt.height,0,Nt,jt,vt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&_e&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,Qt,fe[0].width,fe[0].height,vt.depth);for(let tt=0,ot=fe.length;tt<ot;tt++)if(Ut=fe[tt],E.format!==$i)if(Nt!==null)if(ie){if(H)if(E.layerUpdates.size>0){let Rt=ju(Ut.width,Ut.height,E.format,E.type);for(let Pt of E.layerUpdates){let re=Ut.data.subarray(Pt*Rt/Ut.data.BYTES_PER_ELEMENT,(Pt+1)*Rt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,Pt,Ut.width,Ut.height,1,Nt,re)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,Ut.width,Ut.height,vt.depth,Nt,Ut.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,Qt,Ut.width,Ut.height,vt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?H&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,Ut.width,Ut.height,vt.depth,Nt,jt,Ut.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,Qt,Ut.width,Ut.height,vt.depth,0,Nt,jt,Ut.data)}else{ie&&_e&&e.texStorage2D(r.TEXTURE_2D,Et,Qt,fe[0].width,fe[0].height);for(let tt=0,ot=fe.length;tt<ot;tt++)Ut=fe[tt],E.format!==$i?Nt!==null?ie?H&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,Ut.width,Ut.height,Nt,Ut.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,Qt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?H&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Ut.width,Ut.height,Nt,jt,Ut.data):e.texImage2D(r.TEXTURE_2D,tt,Qt,Ut.width,Ut.height,0,Nt,jt,Ut.data)}else if(E.isDataArrayTexture)if(ie){if(_e&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Et,Qt,vt.width,vt.height,vt.depth),H)if(E.layerUpdates.size>0){let tt=ju(vt.width,vt.height,E.format,E.type);for(let ot of E.layerUpdates){let Rt=vt.data.subarray(ot*tt/vt.data.BYTES_PER_ELEMENT,(ot+1)*tt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ot,vt.width,vt.height,1,Nt,jt,Rt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Nt,jt,vt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Qt,vt.width,vt.height,vt.depth,0,Nt,jt,vt.data);else if(E.isData3DTexture)ie?(_e&&e.texStorage3D(r.TEXTURE_3D,Et,Qt,vt.width,vt.height,vt.depth),H&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Nt,jt,vt.data)):e.texImage3D(r.TEXTURE_3D,0,Qt,vt.width,vt.height,vt.depth,0,Nt,jt,vt.data);else if(E.isFramebufferTexture){if(_e)if(ie)e.texStorage2D(r.TEXTURE_2D,Et,Qt,vt.width,vt.height);else{let tt=vt.width,ot=vt.height;for(let Rt=0;Rt<Et;Rt++)e.texImage2D(r.TEXTURE_2D,Rt,Qt,tt,ot,0,Nt,jt,null),tt>>=1,ot>>=1}}else if(fe.length>0){if(ie&&_e){let tt=Dt(fe[0]);e.texStorage2D(r.TEXTURE_2D,Et,Qt,tt.width,tt.height)}for(let tt=0,ot=fe.length;tt<ot;tt++)Ut=fe[tt],ie?H&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Nt,jt,Ut):e.texImage2D(r.TEXTURE_2D,tt,Qt,Nt,jt,Ut);E.generateMipmaps=!1}else if(ie){if(_e){let tt=Dt(vt);e.texStorage2D(r.TEXTURE_2D,Et,Qt,tt.width,tt.height)}H&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Nt,jt,vt)}else e.texImage2D(r.TEXTURE_2D,0,Qt,Nt,jt,vt);m(E)&&p(it),Bt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function yt(z,E,Y){if(E.image.length!==6)return;let it=ve(z,E),ft=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+Y);let nt=i.get(ft);if(ft.version!==nt.__version||it===!0){e.activeTexture(r.TEXTURE0+Y);let Bt=xe.getPrimaries(xe.workingColorSpace),Tt=E.colorSpace===Ln?null:xe.getPrimaries(E.colorSpace),zt=E.colorSpace===Ln||Bt===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let $t=E.isCompressedTexture||E.image[0].isCompressedTexture,vt=E.image[0]&&E.image[0].isDataTexture,Nt=[];for(let ot=0;ot<6;ot++)!$t&&!vt?Nt[ot]=x(E.image[ot],!0,n.maxCubemapSize):Nt[ot]=vt?E.image[ot].image:E.image[ot],Nt[ot]=Jt(E,Nt[ot]);let jt=Nt[0],Qt=s.convert(E.format,E.colorSpace),Ut=s.convert(E.type),fe=v(E.internalFormat,Qt,Ut,E.colorSpace),ie=E.isVideoTexture!==!0,_e=nt.__version===void 0||it===!0,H=ft.dataReady,Et=T(E,jt);Vt(r.TEXTURE_CUBE_MAP,E);let tt;if($t){ie&&_e&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,fe,jt.width,jt.height);for(let ot=0;ot<6;ot++){tt=Nt[ot].mipmaps;for(let Rt=0;Rt<tt.length;Rt++){let Pt=tt[Rt];E.format!==$i?Qt!==null?ie?H&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,0,0,Pt.width,Pt.height,Qt,Pt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,fe,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?H&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,0,0,Pt.width,Pt.height,Qt,Ut,Pt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt,fe,Pt.width,Pt.height,0,Qt,Ut,Pt.data)}}}else{if(tt=E.mipmaps,ie&&_e){tt.length>0&&Et++;let ot=Dt(Nt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Et,fe,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(vt){ie?H&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Nt[ot].width,Nt[ot].height,Qt,Ut,Nt[ot].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,fe,Nt[ot].width,Nt[ot].height,0,Qt,Ut,Nt[ot].data);for(let Rt=0;Rt<tt.length;Rt++){let re=tt[Rt].image[ot].image;ie?H&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,0,0,re.width,re.height,Qt,Ut,re.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,fe,re.width,re.height,0,Qt,Ut,re.data)}}else{ie?H&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Qt,Ut,Nt[ot]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,fe,Qt,Ut,Nt[ot]);for(let Rt=0;Rt<tt.length;Rt++){let Pt=tt[Rt];ie?H&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,0,0,Qt,Ut,Pt.image[ot]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt+1,fe,Qt,Ut,Pt.image[ot])}}}m(E)&&p(r.TEXTURE_CUBE_MAP),nt.__version=ft.version,E.onUpdate&&E.onUpdate(E)}z.__version=E.version}function Ft(z,E,Y,it,ft,nt){let Bt=s.convert(Y.format,Y.colorSpace),Tt=s.convert(Y.type),zt=v(Y.internalFormat,Bt,Tt,Y.colorSpace),$t=i.get(E),vt=i.get(Y);if(vt.__renderTarget=E,!$t.__hasExternalTextures){let Nt=Math.max(1,E.width>>nt),jt=Math.max(1,E.height>>nt);ft===r.TEXTURE_3D||ft===r.TEXTURE_2D_ARRAY?e.texImage3D(ft,nt,zt,Nt,jt,E.depth,0,Bt,Tt,null):e.texImage2D(ft,nt,zt,Nt,jt,0,Bt,Tt,null)}e.bindFramebuffer(r.FRAMEBUFFER,z),Lt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,ft,vt.__webglTexture,0,mt(E)):(ft===r.TEXTURE_2D||ft>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,ft,vt.__webglTexture,nt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function gt(z,E,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,z),E.depthBuffer){let it=E.depthTexture,ft=it&&it.isDepthTexture?it.type:null,nt=y(E.stencilBuffer,ft),Bt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=mt(E);Lt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Tt,nt,E.width,E.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,nt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,nt,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Bt,r.RENDERBUFFER,z)}else{let it=E.textures;for(let ft=0;ft<it.length;ft++){let nt=it[ft],Bt=s.convert(nt.format,nt.colorSpace),Tt=s.convert(nt.type),zt=v(nt.internalFormat,Bt,Tt,nt.colorSpace),$t=mt(E);Y&&Lt(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,zt,E.width,E.height):Lt(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$t,zt,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,zt,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ot(z,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,z),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=i.get(E.depthTexture);it.__renderTarget=E,(!it.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Q(E.depthTexture,0);let ft=it.__webglTexture,nt=mt(E);if(E.depthTexture.format===Bs)Lt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ft,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ft,0);else if(E.depthTexture.format===Ys)Lt(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ft,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Xt(z){let E=i.get(z),Y=z.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==z.depthTexture){let it=z.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let ft=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",ft)};it.addEventListener("dispose",ft),E.__depthDisposeCallback=ft}E.__boundDepthTexture=it}if(z.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ot(E.__webglFramebuffer,z)}else if(Y){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=r.createRenderbuffer(),gt(E.__webglDepthbuffer[it],z,!1);else{let ft=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ft,r.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),gt(E.__webglDepthbuffer,z,!1);else{let it=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ft),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,ft)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Yt(z,E,Y){let it=i.get(z);E!==void 0&&Ft(it.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&Xt(z)}function se(z){let E=z.texture,Y=i.get(z),it=i.get(E);z.addEventListener("dispose",I);let ft=z.textures,nt=z.isWebGLCubeRenderTarget===!0,Bt=ft.length>1;if(Bt||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=E.version,a.memory.textures++),nt){Y.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[Tt]=[];for(let zt=0;zt<E.mipmaps.length;zt++)Y.__webglFramebuffer[Tt][zt]=r.createFramebuffer()}else Y.__webglFramebuffer[Tt]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)Y.__webglFramebuffer[Tt]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Bt)for(let Tt=0,zt=ft.length;Tt<zt;Tt++){let $t=i.get(ft[Tt]);$t.__webglTexture===void 0&&($t.__webglTexture=r.createTexture(),a.memory.textures++)}if(z.samples>0&&Lt(z)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ft.length;Tt++){let zt=ft[Tt];Y.__webglColorRenderbuffer[Tt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt]);let $t=s.convert(zt.format,zt.colorSpace),vt=s.convert(zt.type),Nt=v(zt.internalFormat,$t,vt,zt.colorSpace,z.isXRRenderTarget===!0),jt=mt(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,jt,Nt,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),gt(Y.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(nt){e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),Vt(r.TEXTURE_CUBE_MAP,E);for(let Tt=0;Tt<6;Tt++)if(E.mipmaps&&E.mipmaps.length>0)for(let zt=0;zt<E.mipmaps.length;zt++)Ft(Y.__webglFramebuffer[Tt][zt],z,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,zt);else Ft(Y.__webglFramebuffer[Tt],z,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(E)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let Tt=0,zt=ft.length;Tt<zt;Tt++){let $t=ft[Tt],vt=i.get($t);e.bindTexture(r.TEXTURE_2D,vt.__webglTexture),Vt(r.TEXTURE_2D,$t),Ft(Y.__webglFramebuffer,z,$t,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,0),m($t)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let Tt=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Tt=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Tt,it.__webglTexture),Vt(Tt,E),E.mipmaps&&E.mipmaps.length>0)for(let zt=0;zt<E.mipmaps.length;zt++)Ft(Y.__webglFramebuffer[zt],z,E,r.COLOR_ATTACHMENT0,Tt,zt);else Ft(Y.__webglFramebuffer,z,E,r.COLOR_ATTACHMENT0,Tt,0);m(E)&&p(Tt),e.unbindTexture()}z.depthBuffer&&Xt(z)}function ht(z){let E=z.textures;for(let Y=0,it=E.length;Y<it;Y++){let ft=E[Y];if(m(ft)){let nt=_(z),Bt=i.get(ft).__webglTexture;e.bindTexture(nt,Bt),p(nt),e.unbindTexture()}}}let lt=[],U=[];function Ht(z){if(z.samples>0){if(Lt(z)===!1){let E=z.textures,Y=z.width,it=z.height,ft=r.COLOR_BUFFER_BIT,nt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Bt=i.get(z),Tt=E.length>1;if(Tt)for(let zt=0;zt<E.length;zt++)e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let zt=0;zt<E.length;zt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ft|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ft|=r.STENCIL_BUFFER_BIT)),Tt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Bt.__webglColorRenderbuffer[zt]);let $t=i.get(E[zt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$t,0)}r.blitFramebuffer(0,0,Y,it,0,0,Y,it,ft,r.NEAREST),l===!0&&(lt.length=0,U.length=0,lt.push(r.COLOR_ATTACHMENT0+zt),z.depthBuffer&&z.resolveDepthBuffer===!1&&(lt.push(nt),U.push(nt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,U)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Tt)for(let zt=0;zt<E.length;zt++){e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.RENDERBUFFER,Bt.__webglColorRenderbuffer[zt]);let $t=i.get(E[zt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+zt,r.TEXTURE_2D,$t,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let E=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function mt(z){return Math.min(n.maxSamples,z.samples)}function Lt(z){let E=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Mt(z){let E=a.render.frame;c.get(z)!==E&&(c.set(z,E),z.update())}function Jt(z,E){let Y=z.colorSpace,it=z.format,ft=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Y!==er&&Y!==Ln&&(xe.getTransfer(Y)===Te?(it!==$i||ft!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Dt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=$,this.setTexture3D=rt,this.setTextureCube=K,this.rebindTextures=Yt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Lt}function hv(r,t){function e(i,n=Ln){let s,a=xe.getTransfer(n);if(i===vn)return r.UNSIGNED_BYTE;if(i===Cc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===bf)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===_f)return r.BYTE;if(i===Mf)return r.SHORT;if(i===kr)return r.UNSIGNED_SHORT;if(i===Rc)return r.INT;if(i===Qn)return r.UNSIGNED_INT;if(i===en)return r.FLOAT;if(i===ki)return r.HALF_FLOAT;if(i===Sf)return r.ALPHA;if(i===wf)return r.RGB;if(i===$i)return r.RGBA;if(i===Ef)return r.LUMINANCE;if(i===Tf)return r.LUMINANCE_ALPHA;if(i===Bs)return r.DEPTH_COMPONENT;if(i===Ys)return r.DEPTH_STENCIL;if(i===Ic)return r.RED;if(i===Lc)return r.RED_INTEGER;if(i===Af)return r.RG;if(i===zc)return r.RG_INTEGER;if(i===Dc)return r.RGBA_INTEGER;if(i===Ba||i===Oa||i===Ha||i===Ga)if(a===Te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ah||i===oh||i===lh||i===hh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ah)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===uh||i===fh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ch||i===uh)return a===Te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===yh||i===_h||i===Mh||i===bh||i===Sh||i===wh||i===Eh||i===Th)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===dh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eh)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Th)return a===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===Ah||i===Rh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Va)return a===Te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rf||i===Ch||i===Ph||i===Ih)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Va)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ph)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Yh=class extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},me=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},cv={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cv)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new me;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fv=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new Ei,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new He({vertexShader:uv,fragmentShader:fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ct(new qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends Un{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,g=null,x=new Zh,m=e.getContextAttributes(),p=null,_=null,v=[],y=[],T=new st,S=null,I=new gi;I.viewport=new Ce;let R=new gi;R.viewport=new Ce;let w=[I,R],b=new Yh,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let yt=v[et];return yt===void 0&&(yt=new Ir,v[et]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(et){let yt=v[et];return yt===void 0&&(yt=new Ir,v[et]=yt),yt.getGripSpace()},this.getHand=function(et){let yt=v[et];return yt===void 0&&(yt=new Ir,v[et]=yt),yt.getHandSpace()};function B(et){let yt=y.indexOf(et.inputSource);if(yt===-1)return;let Ft=v[yt];Ft!==void 0&&(Ft.update(et.inputSource,et.frame,h||a),Ft.dispatchEvent({type:et.type,data:et.inputSource}))}function X(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",Q);for(let et=0;et<v.length;et++){let yt=y[et];yt!==null&&(y[et]=null,v[et].disconnect(yt))}k=null,q=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,n=null,_=null,ve.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(et){h=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(et){if(n=et,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",X),n.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),n.renderState.layers===void 0){let yt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ci(d.framebufferWidth,d.framebufferHeight,{format:$i,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let yt=null,Ft=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=m.stencil?Ys:Bs,Ft=m.stencil?qs:Qn);let Ot={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};u=new XRWebGLBinding(n,e),f=u.createProjectionLayer(Ot),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ci(f.textureWidth,f.textureHeight,{format:$i,type:vn,depthTexture:new to(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),ve.setContext(n),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(et){for(let yt=0;yt<et.removed.length;yt++){let Ft=et.removed[yt],gt=y.indexOf(Ft);gt>=0&&(y[gt]=null,v[gt].disconnect(Ft))}for(let yt=0;yt<et.added.length;yt++){let Ft=et.added[yt],gt=y.indexOf(Ft);if(gt===-1){for(let Xt=0;Xt<v.length;Xt++)if(Xt>=y.length){y.push(Ft),gt=Xt;break}else if(y[Xt]===null){y[Xt]=Ft,gt=Xt;break}if(gt===-1)break}let Ot=v[gt];Ot&&Ot.connect(Ft)}}let $=new D,rt=new D;function K(et,yt,Ft){$.setFromMatrixPosition(yt.matrixWorld),rt.setFromMatrixPosition(Ft.matrixWorld);let gt=$.distanceTo(rt),Ot=yt.projectionMatrix.elements,Xt=Ft.projectionMatrix.elements,Yt=Ot[14]/(Ot[10]-1),se=Ot[14]/(Ot[10]+1),ht=(Ot[9]+1)/Ot[5],lt=(Ot[9]-1)/Ot[5],U=(Ot[8]-1)/Ot[0],Ht=(Xt[8]+1)/Xt[0],mt=Yt*U,Lt=Yt*Ht,Mt=gt/(-U+Ht),Jt=Mt*-U;if(yt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Jt),et.translateZ(Mt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ot[10]===-1)et.projectionMatrix.copy(yt.projectionMatrix),et.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{let Dt=Yt+Mt,z=se+Mt,E=mt-Jt,Y=Lt+(gt-Jt),it=ht*se/z*Dt,ft=lt*se/z*Dt;et.projectionMatrix.makePerspective(E,Y,it,ft,Dt,z),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function pt(et,yt){yt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(yt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(n===null)return;let yt=et.near,Ft=et.far;x.texture!==null&&(x.depthNear>0&&(yt=x.depthNear),x.depthFar>0&&(Ft=x.depthFar)),b.near=R.near=I.near=yt,b.far=R.far=I.far=Ft,(k!==b.near||q!==b.far)&&(n.updateRenderState({depthNear:b.near,depthFar:b.far}),k=b.near,q=b.far),I.layers.mask=et.layers.mask|2,R.layers.mask=et.layers.mask|4,b.layers.mask=I.layers.mask|R.layers.mask;let gt=et.parent,Ot=b.cameras;pt(b,gt);for(let Xt=0;Xt<Ot.length;Xt++)pt(Ot[Xt],gt);Ot.length===2?K(b,I,R):b.projectionMatrix.copy(I.projectionMatrix),St(et,b,gt)};function St(et,yt,Ft){Ft===null?et.matrix.copy(yt.matrixWorld):(et.matrix.copy(Ft.matrixWorld),et.matrix.invert(),et.matrix.multiply(yt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(yt.projectionMatrix),et.projectionMatrixInverse.copy(yt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Ur*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let wt=null;function Vt(et,yt){if(c=yt.getViewerPose(h||a),g=yt,c!==null){let Ft=c.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let gt=!1;Ft.length!==b.cameras.length&&(b.cameras.length=0,gt=!0);for(let Xt=0;Xt<Ft.length;Xt++){let Yt=Ft[Xt],se=null;if(d!==null)se=d.getViewport(Yt);else{let lt=u.getViewSubImage(f,Yt);se=lt.viewport,Xt===0&&(t.setRenderTargetTextures(_,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(_))}let ht=w[Xt];ht===void 0&&(ht=new gi,ht.layers.enable(Xt),ht.viewport=new Ce,w[Xt]=ht),ht.matrix.fromArray(Yt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Yt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(se.x,se.y,se.width,se.height),Xt===0&&(b.matrix.copy(ht.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),gt===!0&&b.cameras.push(ht)}let Ot=n.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Xt=u.getDepthInformation(Ft[0]);Xt&&Xt.isValid&&Xt.texture&&x.init(t,Xt,n.renderState)}}for(let Ft=0;Ft<v.length;Ft++){let gt=y[Ft],Ot=v[Ft];gt!==null&&Ot!==void 0&&Ot.update(gt,yt,h||a)}wt&&wt(et,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),g=null}let ve=new zf;ve.setAnimationLoop(Vt),this.setAnimationLoop=function(et){wt=et},this.dispose=function(){}}},Yn=new Ti,dv=new ue;function pv(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Lf(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),c(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,v):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ai&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ai&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,Yn.copy(y),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(Yn)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ai&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function mv(r,t,e,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function h(_,v){let y=n[_.id];y===void 0&&(g(_),y=c(_),n[_.id]=y,_.addEventListener("dispose",m));let T=v.program;i.updateUBOMapping(_,T);let S=t.render.frame;s[_.id]!==S&&(f(_),s[_.id]=S)}function c(_){let v=u();_.__bindingPointIndex=v;let y=r.createBuffer(),T=_.__size,S=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,T,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=n[_.id],y=_.uniforms,T=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let S=0,I=y.length;S<I;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,b=R.length;w<b;w++){let k=R[w];if(d(k,S,w,T)===!0){let q=k.__offset,B=Array.isArray(k.value)?k.value:[k.value],X=0;for(let Q=0;Q<B.length;Q++){let $=B[Q],rt=x($);typeof $=="number"||typeof $=="boolean"?(k.__data[0]=$,r.bufferSubData(r.UNIFORM_BUFFER,q+X,k.__data)):$.isMatrix3?(k.__data[0]=$.elements[0],k.__data[1]=$.elements[1],k.__data[2]=$.elements[2],k.__data[3]=0,k.__data[4]=$.elements[3],k.__data[5]=$.elements[4],k.__data[6]=$.elements[5],k.__data[7]=0,k.__data[8]=$.elements[6],k.__data[9]=$.elements[7],k.__data[10]=$.elements[8],k.__data[11]=0):($.toArray(k.__data,X),X+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,q,k.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,v,y,T){let S=_.value,I=v+"_"+y;if(T[I]===void 0)return typeof S=="number"||typeof S=="boolean"?T[I]=S:T[I]=S.clone(),!0;{let R=T[I];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[I]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(_){let v=_.uniforms,y=0,T=16;for(let I=0,R=v.length;I<R;I++){let w=Array.isArray(v[I])?v[I]:[v[I]];for(let b=0,k=w.length;b<k;b++){let q=w[b],B=Array.isArray(q.value)?q.value:[q.value];for(let X=0,Q=B.length;X<Q;X++){let $=B[X],rt=x($),K=y%T,pt=K%rt.boundary,St=K+pt;y+=pt,St!==0&&T-St<rt.storage&&(y+=T-St),q.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=rt.storage}}}let S=y%T;return S>0&&(y+=T-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function p(){for(let _ in n)r.deleteBuffer(n[_]);a=[],n={},s={}}return{bind:l,update:h,dispose:p}}var eo=class{constructor(t={}){let{canvas:e=_p(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Dn,this.toneMappingExposure=1;let y=this,T=!1,S=0,I=0,R=null,w=-1,b=null,k=new Ce,q=new Ce,B=null,X=new bt(0),Q=0,$=e.width,rt=e.height,K=1,pt=null,St=null,wt=new Ce(0,0,$,rt),Vt=new Ce(0,0,$,rt),ve=!1,et=new Fr,yt=!1,Ft=!1,gt=new ue,Ot=new ue,Xt=new D,Yt=new Ce,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function lt(){return R===null?K:1}let U=i;function Ht(P,M){return e.getContext(P,M)}try{let P={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),U===null){let M="webgl2";if(U=Ht(M,P),U===null)throw Ht(M)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let mt,Lt,Mt,Jt,Dt,z,E,Y,it,ft,nt,Bt,Tt,zt,$t,vt,Nt,jt,Qt,Ut,fe,ie,_e,H;function Et(){mt=new Ig(U),mt.init(),ie=new hv(U,mt),Lt=new Eg(U,mt,t,ie),Mt=new av(U,mt),Lt.reverseDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),Jt=new Dg(U),Dt=new Yx,z=new lv(U,mt,Mt,Dt,Lt,ie,Jt),E=new Ag(y),Y=new Pg(y),it=new Hp(U),_e=new Sg(U,it),ft=new Lg(U,it,Jt,_e),nt=new Ug(U,ft,it,Jt),Qt=new kg(U,Lt,z),vt=new Tg(Dt),Bt=new qx(y,E,Y,mt,Lt,_e,vt),Tt=new pv(y,Dt),zt=new $x,$t=new ev(mt),jt=new bg(y,E,Y,Mt,nt,d,l),Nt=new sv(y,nt,Lt),H=new mv(U,Jt,Lt,Mt),Ut=new wg(U,mt,Jt),fe=new zg(U,mt,Jt),Jt.programs=Bt.programs,y.capabilities=Lt,y.extensions=mt,y.properties=Dt,y.renderLists=zt,y.shadowMap=Nt,y.state=Mt,y.info=Jt}Et();let tt=new $h(y,U);this.xr=tt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=mt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=mt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(P){P!==void 0&&(K=P,this.setSize($,rt,!1))},this.getSize=function(P){return P.set($,rt)},this.setSize=function(P,M,L=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=P,rt=M,e.width=Math.floor(P*K),e.height=Math.floor(M*K),L===!0&&(e.style.width=P+"px",e.style.height=M+"px"),this.setViewport(0,0,P,M)},this.getDrawingBufferSize=function(P){return P.set($*K,rt*K).floor()},this.setDrawingBufferSize=function(P,M,L){$=P,rt=M,K=L,e.width=Math.floor(P*L),e.height=Math.floor(M*L),this.setViewport(0,0,P,M)},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(wt)},this.setViewport=function(P,M,L,C){P.isVector4?wt.set(P.x,P.y,P.z,P.w):wt.set(P,M,L,C),Mt.viewport(k.copy(wt).multiplyScalar(K).round())},this.getScissor=function(P){return P.copy(Vt)},this.setScissor=function(P,M,L,C){P.isVector4?Vt.set(P.x,P.y,P.z,P.w):Vt.set(P,M,L,C),Mt.scissor(q.copy(Vt).multiplyScalar(K).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(P){Mt.setScissorTest(ve=P)},this.setOpaqueSort=function(P){pt=P},this.setTransparentSort=function(P){St=P},this.getClearColor=function(P){return P.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(P=!0,M=!0,L=!0){let C=0;if(P){let A=!1;if(R!==null){let F=R.texture.format;A=F===Dc||F===zc||F===Lc}if(A){let F=R.texture.type,O=F===vn||F===Qn||F===kr||F===qs||F===Cc||F===Pc,G=jt.getClearColor(),W=jt.getClearAlpha(),xt=G.r,dt=G.g,N=G.b;O?(g[0]=xt,g[1]=dt,g[2]=N,g[3]=W,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=xt,x[1]=dt,x[2]=N,x[3]=W,U.clearBufferiv(U.COLOR,0,x))}else C|=U.COLOR_BUFFER_BIT}M&&(C|=U.DEPTH_BUFFER_BIT),L&&(C|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),zt.dispose(),$t.dispose(),Dt.dispose(),E.dispose(),Y.dispose(),nt.dispose(),_e.dispose(),H.dispose(),Bt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",on),tt.removeEventListener("sessionend",ln),wi.stop()};function ot(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=Jt.autoReset,M=Nt.enabled,L=Nt.autoUpdate,C=Nt.needsUpdate,A=Nt.type;Et(),Jt.autoReset=P,Nt.enabled=M,Nt.autoUpdate=L,Nt.needsUpdate=C,Nt.type=A}function Pt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function re(P){let M=P.target;M.removeEventListener("dispose",re),ke(M)}function ke(P){Ke(P),Dt.remove(P)}function Ke(P){let M=Dt.get(P).programs;M!==void 0&&(M.forEach(function(L){Bt.releaseProgram(L)}),P.isShaderMaterial&&Bt.releaseShaderCache(P))}this.renderBufferDirect=function(P,M,L,C,A,F){M===null&&(M=se);let O=A.isMesh&&A.matrixWorld.determinant()<0,G=fl(P,M,L,C,A);Mt.setMaterial(C,O);let W=L.index,xt=1;if(C.wireframe===!0){if(W=ft.getWireframeAttribute(L),W===void 0)return;xt=2}let dt=L.drawRange,N=L.attributes.position,V=dt.start*xt,Z=(dt.start+dt.count)*xt;F!==null&&(V=Math.max(V,F.start*xt),Z=Math.min(Z,(F.start+F.count)*xt)),W!==null?(V=Math.max(V,0),Z=Math.min(Z,W.count)):N!=null&&(V=Math.max(V,0),Z=Math.min(Z,N.count));let at=Z-V;if(at<0||at===1/0)return;_e.setup(A,C,G,L,W);let kt,It=Ut;if(W!==null&&(kt=it.get(W),It=fe,It.setIndex(kt)),A.isMesh)C.wireframe===!0?(Mt.setLineWidth(C.wireframeLinewidth*lt()),It.setMode(U.LINES)):It.setMode(U.TRIANGLES);else if(A.isLine){let ut=C.linewidth;ut===void 0&&(ut=1),Mt.setLineWidth(ut*lt()),A.isLineSegments?It.setMode(U.LINES):A.isLineLoop?It.setMode(U.LINE_LOOP):It.setMode(U.LINE_STRIP)}else A.isPoints?It.setMode(U.POINTS):A.isSprite&&It.setMode(U.TRIANGLES);if(A.isBatchedMesh)if(A._multiDrawInstances!==null)It.renderMultiDrawInstances(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount,A._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))It.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let ut=A._multiDrawStarts,ae=A._multiDrawCounts,Kt=A._multiDrawCount,Ie=W?it.get(W).bytesPerElement:1,de=Dt.get(C).currentProgram.getUniforms();for(let ye=0;ye<Kt;ye++)de.setValue(U,"_gl_DrawID",ye),It.render(ut[ye]/Ie,ae[ye])}else if(A.isInstancedMesh)It.renderInstances(V,at,A.count);else if(L.isInstancedBufferGeometry){let ut=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,ae=Math.min(L.instanceCount,ut);It.renderInstances(V,at,ae)}else It.render(V,at)};function Me(P,M,L){P.transparent===!0&&P.side===ze&&P.forceSinglePass===!1?(P.side=ai,P.needsUpdate=!0,Hn(P,M,L),P.side=kn,P.needsUpdate=!0,Hn(P,M,L),P.side=ze):Hn(P,M,L)}this.compile=function(P,M,L=null){L===null&&(L=P),p=$t.get(L),p.init(M),v.push(p),L.traverseVisible(function(A){A.isLight&&A.layers.test(M.layers)&&(p.pushLight(A),A.castShadow&&p.pushShadow(A))}),P!==L&&P.traverseVisible(function(A){A.isLight&&A.layers.test(M.layers)&&(p.pushLight(A),A.castShadow&&p.pushShadow(A))}),p.setupLights();let C=new Set;return P.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let F=A.material;if(F)if(Array.isArray(F))for(let O=0;O<F.length;O++){let G=F[O];Me(G,L,A),C.add(G)}else Me(F,L,A),C.add(F)}),v.pop(),p=null,C},this.compileAsync=function(P,M,L=null){let C=this.compile(P,M,L);return new Promise(A=>{function F(){if(C.forEach(function(O){Dt.get(O).currentProgram.isReady()&&C.delete(O)}),C.size===0){A(P);return}setTimeout(F,10)}mt.get("KHR_parallel_shader_compile")!==null?F():setTimeout(F,10)})};let di=null;function Oe(P){di&&di(P)}function on(){wi.stop()}function ln(){wi.start()}let wi=new zf;wi.setAnimationLoop(Oe),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(P){di=P,tt.setAnimationLoop(P),P===null?wi.stop():wi.start()},tt.addEventListener("sessionstart",on),tt.addEventListener("sessionend",ln),this.render=function(P,M){if(M!==void 0&&M.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),M.parent===null&&M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(M),M=tt.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,M,R),p=$t.get(P,v.length),p.init(M),v.push(p),Ot.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),et.setFromProjectionMatrix(Ot),Ft=this.localClippingEnabled,yt=vt.init(this.clippingPlanes,Ft),m=zt.get(P,_.length),m.init(),_.push(m),tt.enabled===!0&&tt.isPresenting===!0){let F=y.xr.getDepthSensingMesh();F!==null&&ps(F,M,-1/0,y.sortObjects)}ps(P,M,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(pt,St),ht=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,ht&&jt.addToRenderList(m,P),this.info.render.frame++,yt===!0&&vt.beginShadows();let L=p.state.shadowsArray;Nt.render(L,P,M),yt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let C=m.opaque,A=m.transmissive;if(p.setupLights(),M.isArrayCamera){let F=M.cameras;if(A.length>0)for(let O=0,G=F.length;O<G;O++){let W=F[O];fr(C,A,P,W)}ht&&jt.render(P);for(let O=0,G=F.length;O<G;O++){let W=F[O];ms(m,P,W,W.viewport)}}else A.length>0&&fr(C,A,P,M),ht&&jt.render(P),ms(m,P,M);R!==null&&(z.updateMultisampleRenderTarget(R),z.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(y,P,M),_e.resetDefaultState(),w=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],yt===!0&&vt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ps(P,M,L,C){if(P.visible===!1)return;if(P.layers.test(M.layers)){if(P.isGroup)L=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(M);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||et.intersectsSprite(P)){C&&Yt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ot);let O=nt.update(P),G=P.material;G.visible&&m.push(P,O,G,L,Yt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||et.intersectsObject(P))){let O=nt.update(P),G=P.material;if(C&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Yt.copy(P.boundingSphere.center)):(O.boundingSphere===null&&O.computeBoundingSphere(),Yt.copy(O.boundingSphere.center)),Yt.applyMatrix4(P.matrixWorld).applyMatrix4(Ot)),Array.isArray(G)){let W=O.groups;for(let xt=0,dt=W.length;xt<dt;xt++){let N=W[xt],V=G[N.materialIndex];V&&V.visible&&m.push(P,O,V,L,Yt.z,N)}}else G.visible&&m.push(P,O,G,L,Yt.z,null)}}let F=P.children;for(let O=0,G=F.length;O<G;O++)ps(F[O],M,L,C)}function ms(P,M,L,C){let A=P.opaque,F=P.transmissive,O=P.transparent;p.setupLightsView(L),yt===!0&&vt.setGlobalState(y.clippingPlanes,L),C&&Mt.viewport(k.copy(C)),A.length>0&&En(A,M,L),F.length>0&&En(F,M,L),O.length>0&&En(O,M,L),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function fr(P,M,L,C){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[C.id]===void 0&&(p.state.transmissionRenderTarget[C.id]=new ci(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?ki:vn,minFilter:jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let F=p.state.transmissionRenderTarget[C.id],O=C.viewport||k;F.setSize(O.z,O.w);let G=y.getRenderTarget();y.setRenderTarget(F),y.getClearColor(X),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),ht&&jt.render(L);let W=y.toneMapping;y.toneMapping=Dn;let xt=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),p.setupLightsView(C),yt===!0&&vt.setGlobalState(y.clippingPlanes,C),En(P,L,C),z.updateMultisampleRenderTarget(F),z.updateRenderTargetMipmap(F),mt.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let N=0,V=M.length;N<V;N++){let Z=M[N],at=Z.object,kt=Z.geometry,It=Z.material,ut=Z.group;if(It.side===ze&&at.layers.test(C.layers)){let ae=It.side;It.side=ai,It.needsUpdate=!0,gs(at,L,C,kt,It,ut),It.side=ae,It.needsUpdate=!0,dt=!0}}dt===!0&&(z.updateMultisampleRenderTarget(F),z.updateRenderTargetMipmap(F))}y.setRenderTarget(G),y.setClearColor(X,Q),xt!==void 0&&(C.viewport=xt),y.toneMapping=W}function En(P,M,L){let C=M.isScene===!0?M.overrideMaterial:null;for(let A=0,F=P.length;A<F;A++){let O=P[A],G=O.object,W=O.geometry,xt=C===null?O.material:C,dt=O.group;G.layers.test(L.layers)&&gs(G,M,L,W,xt,dt)}}function gs(P,M,L,C,A,F){P.onBeforeRender(y,M,L,C,A,F),P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),A.onBeforeRender(y,M,L,C,P,F),A.transparent===!0&&A.side===ze&&A.forceSinglePass===!1?(A.side=ai,A.needsUpdate=!0,y.renderBufferDirect(L,M,C,A,P,F),A.side=kn,A.needsUpdate=!0,y.renderBufferDirect(L,M,C,A,P,F),A.side=ze):y.renderBufferDirect(L,M,C,A,P,F),P.onAfterRender(y,M,L,C,A,F)}function Hn(P,M,L){M.isScene!==!0&&(M=se);let C=Dt.get(P),A=p.state.lights,F=p.state.shadowsArray,O=A.state.version,G=Bt.getParameters(P,A.state,F,M,L),W=Bt.getProgramCacheKey(G),xt=C.programs;C.environment=P.isMeshStandardMaterial?M.environment:null,C.fog=M.fog,C.envMap=(P.isMeshStandardMaterial?Y:E).get(P.envMap||C.environment),C.envMapRotation=C.environment!==null&&P.envMap===null?M.environmentRotation:P.envMapRotation,xt===void 0&&(P.addEventListener("dispose",re),xt=new Map,C.programs=xt);let dt=xt.get(W);if(dt!==void 0){if(C.currentProgram===dt&&C.lightsStateVersion===O)return pr(P,G),dt}else G.uniforms=Bt.getUniforms(P),P.onBeforeCompile(G,y),dt=Bt.acquireProgram(G,W),xt.set(W,dt),C.uniforms=G.uniforms;let N=C.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(N.clippingPlanes=vt.uniform),pr(P,G),C.needsLights=ra(P),C.lightsStateVersion=O,C.needsLights&&(N.ambientLightColor.value=A.state.ambient,N.lightProbe.value=A.state.probe,N.directionalLights.value=A.state.directional,N.directionalLightShadows.value=A.state.directionalShadow,N.spotLights.value=A.state.spot,N.spotLightShadows.value=A.state.spotShadow,N.rectAreaLights.value=A.state.rectArea,N.ltc_1.value=A.state.rectAreaLTC1,N.ltc_2.value=A.state.rectAreaLTC2,N.pointLights.value=A.state.point,N.pointLightShadows.value=A.state.pointShadow,N.hemisphereLights.value=A.state.hemi,N.directionalShadowMap.value=A.state.directionalShadowMap,N.directionalShadowMatrix.value=A.state.directionalShadowMatrix,N.spotShadowMap.value=A.state.spotShadowMap,N.spotLightMatrix.value=A.state.spotLightMatrix,N.spotLightMap.value=A.state.spotLightMap,N.pointShadowMap.value=A.state.pointShadowMap,N.pointShadowMatrix.value=A.state.pointShadowMatrix),C.currentProgram=dt,C.uniformsList=null,dt}function dr(P){if(P.uniformsList===null){let M=P.currentProgram.getUniforms();P.uniformsList=Hs.seqWithValue(M.seq,P.uniforms)}return P.uniformsList}function pr(P,M){let L=Dt.get(P);L.outputColorSpace=M.outputColorSpace,L.batching=M.batching,L.batchingColor=M.batchingColor,L.instancing=M.instancing,L.instancingColor=M.instancingColor,L.instancingMorph=M.instancingMorph,L.skinning=M.skinning,L.morphTargets=M.morphTargets,L.morphNormals=M.morphNormals,L.morphColors=M.morphColors,L.morphTargetsCount=M.morphTargetsCount,L.numClippingPlanes=M.numClippingPlanes,L.numIntersection=M.numClipIntersection,L.vertexAlphas=M.vertexAlphas,L.vertexTangents=M.vertexTangents,L.toneMapping=M.toneMapping}function fl(P,M,L,C,A){M.isScene!==!0&&(M=se),z.resetTextureUnits();let F=M.fog,O=C.isMeshStandardMaterial?M.environment:null,G=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:er,W=(C.isMeshStandardMaterial?Y:E).get(C.envMap||O),xt=C.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,dt=!!L.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),N=!!L.morphAttributes.position,V=!!L.morphAttributes.normal,Z=!!L.morphAttributes.color,at=Dn;C.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(at=y.toneMapping);let kt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,It=kt!==void 0?kt.length:0,ut=Dt.get(C),ae=p.state.lights;if(yt===!0&&(Ft===!0||P!==b)){let hi=P===b&&C.id===w;vt.setState(C,P,hi)}let Kt=!1;C.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==ae.state.version||ut.outputColorSpace!==G||A.isBatchedMesh&&ut.batching===!1||!A.isBatchedMesh&&ut.batching===!0||A.isBatchedMesh&&ut.batchingColor===!0&&A.colorTexture===null||A.isBatchedMesh&&ut.batchingColor===!1&&A.colorTexture!==null||A.isInstancedMesh&&ut.instancing===!1||!A.isInstancedMesh&&ut.instancing===!0||A.isSkinnedMesh&&ut.skinning===!1||!A.isSkinnedMesh&&ut.skinning===!0||A.isInstancedMesh&&ut.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&ut.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&ut.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&ut.instancingMorph===!1&&A.morphTexture!==null||ut.envMap!==W||C.fog===!0&&ut.fog!==F||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==vt.numPlanes||ut.numIntersection!==vt.numIntersection)||ut.vertexAlphas!==xt||ut.vertexTangents!==dt||ut.morphTargets!==N||ut.morphNormals!==V||ut.morphColors!==Z||ut.toneMapping!==at||ut.morphTargetsCount!==It)&&(Kt=!0):(Kt=!0,ut.__version=C.version);let Ie=ut.currentProgram;Kt===!0&&(Ie=Hn(C,M,A));let de=!1,ye=!1,Ve=!1,be=Ie.getUniforms(),si=ut.uniforms;if(Mt.useProgram(Ie.program)&&(de=!0,ye=!0,Ve=!0),C.id!==w&&(w=C.id,ye=!0),de||b!==P){Mt.buffers.depth.getReversed()?(gt.copy(P.projectionMatrix),bp(gt),Sp(gt),be.setValue(U,"projectionMatrix",gt)):be.setValue(U,"projectionMatrix",P.projectionMatrix),be.setValue(U,"viewMatrix",P.matrixWorldInverse);let Ci=be.map.cameraPosition;Ci!==void 0&&Ci.setValue(U,Xt.setFromMatrixPosition(P.matrixWorld)),Lt.logarithmicDepthBuffer&&be.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&be.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,ye=!0,Ve=!0)}if(A.isSkinnedMesh){be.setOptional(U,A,"bindMatrix"),be.setOptional(U,A,"bindMatrixInverse");let hi=A.skeleton;hi&&(hi.boneTexture===null&&hi.computeBoneTexture(),be.setValue(U,"boneTexture",hi.boneTexture,z))}A.isBatchedMesh&&(be.setOptional(U,A,"batchingTexture"),be.setValue(U,"batchingTexture",A._matricesTexture,z),be.setOptional(U,A,"batchingIdTexture"),be.setValue(U,"batchingIdTexture",A._indirectTexture,z),be.setOptional(U,A,"batchingColorTexture"),A._colorsTexture!==null&&be.setValue(U,"batchingColorTexture",A._colorsTexture,z));let je=L.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&Qt.update(A,L,Ie),(ye||ut.receiveShadow!==A.receiveShadow)&&(ut.receiveShadow=A.receiveShadow,be.setValue(U,"receiveShadow",A.receiveShadow)),C.isMeshGouraudMaterial&&C.envMap!==null&&(si.envMap.value=W,si.flipEnvMap.value=W.isCubeTexture&&W.isRenderTargetTexture===!1?-1:1),C.isMeshStandardMaterial&&C.envMap===null&&M.environment!==null&&(si.envMapIntensity.value=M.environmentIntensity),ye&&(be.setValue(U,"toneMappingExposure",y.toneMappingExposure),ut.needsLights&&mr(si,Ve),F&&C.fog===!0&&Tt.refreshFogUniforms(si,F),Tt.refreshMaterialUniforms(si,C,K,rt,p.state.transmissionRenderTarget[P.id]),Hs.upload(U,dr(ut),si,z)),C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(Hs.upload(U,dr(ut),si,z),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&be.setValue(U,"center",A.center),be.setValue(U,"modelViewMatrix",A.modelViewMatrix),be.setValue(U,"normalMatrix",A.normalMatrix),be.setValue(U,"modelMatrix",A.matrixWorld),C.isShaderMaterial||C.isRawShaderMaterial){let hi=C.uniformsGroups;for(let Ci=0,Pi=hi.length;Ci<Pi;Ci++){let Qc=hi[Ci];H.update(Qc,Ie),H.bind(Qc,Ie)}}return Ie}function mr(P,M){P.ambientLightColor.needsUpdate=M,P.lightProbe.needsUpdate=M,P.directionalLights.needsUpdate=M,P.directionalLightShadows.needsUpdate=M,P.pointLights.needsUpdate=M,P.pointLightShadows.needsUpdate=M,P.spotLights.needsUpdate=M,P.spotLightShadows.needsUpdate=M,P.rectAreaLights.needsUpdate=M,P.hemisphereLights.needsUpdate=M}function ra(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,M,L){Dt.get(P.texture).__webglTexture=M,Dt.get(P.depthTexture).__webglTexture=L;let C=Dt.get(P);C.__hasExternalTextures=!0,C.__autoAllocateDepthBuffer=L===void 0,C.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),C.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,M){let L=Dt.get(P);L.__webglFramebuffer=M,L.__useDefaultFramebuffer=M===void 0},this.setRenderTarget=function(P,M=0,L=0){R=P,S=M,I=L;let C=!0,A=null,F=!1,O=!1;if(P){let W=Dt.get(P);if(W.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(U.FRAMEBUFFER,null),C=!1;else if(W.__webglFramebuffer===void 0)z.setupRenderTarget(P);else if(W.__hasExternalTextures)z.rebindTextures(P,Dt.get(P.texture).__webglTexture,Dt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let N=P.depthTexture;if(W.__boundDepthTexture!==N){if(N!==null&&Dt.has(N)&&(P.width!==N.image.width||P.height!==N.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(P)}}let xt=P.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(O=!0);let dt=Dt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(dt[M])?A=dt[M][L]:A=dt[M],F=!0):P.samples>0&&z.useMultisampledRTT(P)===!1?A=Dt.get(P).__webglMultisampledFramebuffer:Array.isArray(dt)?A=dt[L]:A=dt,k.copy(P.viewport),q.copy(P.scissor),B=P.scissorTest}else k.copy(wt).multiplyScalar(K).floor(),q.copy(Vt).multiplyScalar(K).floor(),B=ve;if(Mt.bindFramebuffer(U.FRAMEBUFFER,A)&&C&&Mt.drawBuffers(P,A),Mt.viewport(k),Mt.scissor(q),Mt.setScissorTest(B),F){let W=Dt.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+M,W.__webglTexture,L)}else if(O){let W=Dt.get(P.texture),xt=M||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,W.__webglTexture,L||0,xt)}w=-1},this.readRenderTargetPixels=function(P,M,L,C,A,F,O){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let G=Dt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&O!==void 0&&(G=G[O]),G){Mt.bindFramebuffer(U.FRAMEBUFFER,G);try{let W=P.texture,xt=W.format,dt=W.type;if(!Lt.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}M>=0&&M<=P.width-C&&L>=0&&L<=P.height-A&&U.readPixels(M,L,C,A,ie.convert(xt),ie.convert(dt),F)}finally{let W=R!==null?Dt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(U.FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(P,M,L,C,A,F,O){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let G=Dt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&O!==void 0&&(G=G[O]),G){let W=P.texture,xt=W.format,dt=W.type;if(!Lt.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(M>=0&&M<=P.width-C&&L>=0&&L<=P.height-A){Mt.bindFramebuffer(U.FRAMEBUFFER,G);let N=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,N),U.bufferData(U.PIXEL_PACK_BUFFER,F.byteLength,U.STREAM_READ),U.readPixels(M,L,C,A,ie.convert(xt),ie.convert(dt),0);let V=R!==null?Dt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(U.FRAMEBUFFER,V);let Z=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Mp(U,Z,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,N),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,F),U.deleteBuffer(N),U.deleteSync(Z),F}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,M=null,L=0){P.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),M=arguments[0]||null,P=arguments[1]);let C=Math.pow(2,-L),A=Math.floor(P.image.width*C),F=Math.floor(P.image.height*C),O=M!==null?M.x:0,G=M!==null?M.y:0;z.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,L,0,0,O,G,A,F),Mt.unbindTexture()},this.copyTextureToTexture=function(P,M,L=null,C=null,A=0){P.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),C=arguments[0]||null,P=arguments[1],M=arguments[2],A=arguments[3]||0,L=null);let F,O,G,W,xt,dt,N,V,Z,at=P.isCompressedTexture?P.mipmaps[A]:P.image;L!==null?(F=L.max.x-L.min.x,O=L.max.y-L.min.y,G=L.isBox3?L.max.z-L.min.z:1,W=L.min.x,xt=L.min.y,dt=L.isBox3?L.min.z:0):(F=at.width,O=at.height,G=at.depth||1,W=0,xt=0,dt=0),C!==null?(N=C.x,V=C.y,Z=C.z):(N=0,V=0,Z=0);let kt=ie.convert(M.format),It=ie.convert(M.type),ut;M.isData3DTexture?(z.setTexture3D(M,0),ut=U.TEXTURE_3D):M.isDataArrayTexture||M.isCompressedArrayTexture?(z.setTexture2DArray(M,0),ut=U.TEXTURE_2D_ARRAY):(z.setTexture2D(M,0),ut=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,M.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,M.unpackAlignment);let ae=U.getParameter(U.UNPACK_ROW_LENGTH),Kt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ie=U.getParameter(U.UNPACK_SKIP_PIXELS),de=U.getParameter(U.UNPACK_SKIP_ROWS),ye=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,at.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,at.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,W),U.pixelStorei(U.UNPACK_SKIP_ROWS,xt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,dt);let Ve=P.isDataArrayTexture||P.isData3DTexture,be=M.isDataArrayTexture||M.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let si=Dt.get(P),je=Dt.get(M),hi=Dt.get(si.__renderTarget),Ci=Dt.get(je.__renderTarget);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,hi.__webglFramebuffer),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Pi=0;Pi<G;Pi++)Ve&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(P).__webglTexture,A,dt+Pi),P.isDepthTexture?(be&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(M).__webglTexture,A,Z+Pi),U.blitFramebuffer(W,xt,F,O,N,V,F,O,U.DEPTH_BUFFER_BIT,U.NEAREST)):be?U.copyTexSubImage3D(ut,A,N,V,Z+Pi,W,xt,F,O):U.copyTexSubImage2D(ut,A,N,V,Z+Pi,W,xt,F,O);Mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else be?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(ut,A,N,V,Z,F,O,G,kt,It,at.data):M.isCompressedArrayTexture?U.compressedTexSubImage3D(ut,A,N,V,Z,F,O,G,kt,at.data):U.texSubImage3D(ut,A,N,V,Z,F,O,G,kt,It,at):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,A,N,V,F,O,kt,It,at.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,A,N,V,at.width,at.height,kt,at.data):U.texSubImage2D(U.TEXTURE_2D,A,N,V,F,O,kt,It,at);U.pixelStorei(U.UNPACK_ROW_LENGTH,ae),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Kt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ie),U.pixelStorei(U.UNPACK_SKIP_ROWS,de),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ye),A===0&&M.generateMipmaps&&U.generateMipmap(ut),Mt.unbindTexture()},this.copyTextureToTexture3D=function(P,M,L=null,C=null,A=0){return P.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),L=arguments[0]||null,C=arguments[1]||null,P=arguments[2],M=arguments[3],A=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,M,L,C,A)},this.initRenderTarget=function(P){Dt.get(P).__webglFramebuffer===void 0&&z.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?z.setTextureCube(P,0):P.isData3DTexture?z.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?z.setTexture2DArray(P,0):z.setTexture2D(P,0),Mt.unbindTexture()},this.resetState=function(){S=0,I=0,R=null,Mt.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var io=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ks=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},no=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zh,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_i=new D,Br=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyMatrix4(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyNormalMatrix(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.transformDirection(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),i=Ae(i,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Or=class extends Oi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Is,_r=new D,Ls=new D,zs=new D,Ds=new st,Mr=new st,Ff=new ue,Aa=new D,br=new D,Ra=new D,Qu=new st,Hl=new st,tf=new st,so=class extends oi{constructor(t=new Or){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new no(e,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new Br(i,3,0,!1)),Is.setAttribute("uv",new Br(i,2,3,!1))}this.geometry=Is,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ls.setFromMatrixScale(this.matrixWorld),Ff.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ls.multiplyScalar(-zs.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let a=this.center;Ca(Aa.set(-.5,-.5,0),zs,a,Ls,n,s),Ca(br.set(.5,-.5,0),zs,a,Ls,n,s),Ca(Ra.set(.5,.5,0),zs,a,Ls,n,s),Qu.set(0,0),Hl.set(1,0),tf.set(1,1);let o=t.ray.intersectTriangle(Aa,br,Ra,!1,_r);if(o===null&&(Ca(br.set(-.5,.5,0),zs,a,Ls,n,s),Hl.set(0,1),o=t.ray.intersectTriangle(Aa,Ra,br,!1,_r),o===null))return;let l=t.ray.origin.distanceTo(_r);l<t.near||l>t.far||e.push({distance:l,point:_r.clone(),uv:zn.getInterpolation(_r,Aa,br,Ra,Qu,Hl,tf,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ca(r,t,e,i,n,s){Ds.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(Mr.x=s*Ds.x-n*Ds.y,Mr.y=n*Ds.x+s*Ds.y):Mr.copy(Ds),r.copy(t),r.x+=Mr.x,r.y+=Mr.y,r.applyMatrix4(Ff)}var Jh=class extends Ei{constructor(t=null,e=1,i=1,n,s,a,o,l,h=zi,c=zi,u,f){super(null,a,o,l,h,c,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends we{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new ue,ef=new ue,Pa=[],nf=new yn,gv=new ue,Sr=new Ct,wr=new _n,Ye=class extends Ct{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,gv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),nf.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),wr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,ks),ef.multiplyMatrices(i,ks),Sr.matrixWorld=ef,Sr.raycast(t,Pa);for(let a=0,o=Pa.length;a<o;a++){let l=Pa[a];l.instanceId=s,l.object=this,e.push(l)}Pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jh(new Float32Array(n*this.count),n,this.count,Ic,en));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ts=class extends Oi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ro=new D,ao=new D,sf=new ue,Er=new Nr,Ia=new _n,Gl=new D,rf=new D,Kh=class extends oi{constructor(t=new pe,e=new ts){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)ro.fromBufferAttribute(e,n-1),ao.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=ro.distanceTo(ao);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(n),Ia.radius+=s,t.ray.intersectsSphere(Ia)===!1)return;sf.copy(n).invert(),Er.copy(t.ray).applyMatrix4(sf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=h){let p=c.getX(x),_=c.getX(x+1),v=La(this,t,Er,l,p,_);v&&e.push(v)}if(this.isLineLoop){let x=c.getX(g-1),m=c.getX(d),p=La(this,t,Er,l,x,m);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=h){let p=La(this,t,Er,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=La(this,t,Er,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function La(r,t,e,i,n,s){let a=r.geometry.attributes.position;if(ro.fromBufferAttribute(a,n),ao.fromBufferAttribute(a,s),e.distanceSqToSegment(ro,ao,Gl,rf)>i)return;Gl.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Gl);if(!(l<t.near||l>t.far))return{distance:l,point:rf.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}var af=new D,of=new D,js=class extends Kh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)af.fromBufferAttribute(e,n),of.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+af.distanceTo(of);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gr=class extends Oi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lf=new ue,jh=new Nr,za=new _n,Da=new D,oo=class extends oi{constructor(t=new pe,e=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(n),za.radius+=s,t.ray.intersectsSphere(za)===!1)return;lf.copy(n).invert(),jh.copy(t.ray).applyMatrix4(lf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let m=h.getX(g);Da.fromBufferAttribute(u,m),hf(Da,m,l,n,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)Da.fromBufferAttribute(u,g),hf(Da,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function hf(r,t,e,i,n,s,a){let o=jh.distanceSqToPoint(r);if(o<e){let l=new D;jh.closestPointToPoint(r,l),l.applyMatrix4(i);let h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ai=class extends Ei{constructor(t,e,i,n,s,a,o,l,h){super(t,e,i,n,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,h;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),h=i[n]-a,h<0)o=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);let c=i[n],f=i[n+1]-c,d=(a-c)/f;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=e||(a.isVector2?new st:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,n=[],s=[],a=[],o=new D,l=new ue;for(let d=0;d<=t;d++){let g=d/t;n[d]=this.getTangentAt(g,new D)}s[0]=new D,a[0]=new D;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),f<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Qe(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(Qe(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],d*g)),a[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vr=class extends Hi{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qh=class extends Vr{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let r=0,t=0,e=0,i=0;function n(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){n(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,c,u){let f=(a-s)/h-(o-s)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+u)+(l-o)/u;f*=c,d*=c,n(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+i*o}}}var ka=new D,Vl=new Nc,Wl=new Nc,Xl=new Nc,tc=class extends Hi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new D){let i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,c;this.closed||o>0?h=n[(o-1)%s]:(ka.subVectors(n[0],n[1]).add(n[0]),h=ka);let u=n[o%s],f=n[(o+1)%s];if(this.closed||o+2<s?c=n[(o+2)%s]:(ka.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=ka),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(c),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Vl.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,g,x,m),Wl.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,g,x,m),Xl.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),Wl.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),Xl.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return i.set(Vl.calc(l),Wl.calc(l),Xl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new D().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cf(r,t,e,i,n){let s=(i-t)*.5,a=(n-e)*.5,o=r*r,l=r*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*r+e}function xv(r,t){let e=1-r;return e*e*t}function vv(r,t){return 2*(1-r)*r*t}function yv(r,t){return r*r*t}function Lr(r,t,e,i){return xv(r,t)+vv(r,e)+yv(r,i)}function _v(r,t){let e=1-r;return e*e*e*t}function Mv(r,t){let e=1-r;return 3*e*e*r*t}function bv(r,t){return 3*(1-r)*r*r*t}function Sv(r,t){return r*r*r*t}function zr(r,t,e,i,n){return _v(r,t)+Mv(r,e)+bv(r,i)+Sv(r,n)}var lo=class extends Hi{constructor(t=new st,e=new st,i=new st,n=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new st){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(zr(t,n.x,s.x,a.x,o.x),zr(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends Hi{constructor(t=new D,e=new D,i=new D,n=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new D){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(zr(t,n.x,s.x,a.x,o.x),zr(t,n.y,s.y,a.y,o.y),zr(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends Hi{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends Hi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Hi{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Lr(t,n.x,s.x,a.x),Lr(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends Hi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Lr(t,n.x,s.x,a.x),Lr(t,n.y,s.y,a.y),Lr(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],h=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(cf(o,l.x,h.x,c.x,u.x),cf(o,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new st().fromArray(n))}return this}},sc=Object.freeze({__proto__:null,ArcCurve:Qh,CatmullRomCurve3:tc,CubicBezierCurve:lo,CubicBezierCurve3:ec,EllipseCurve:Vr,LineCurve:ho,LineCurve3:ic,QuadraticBezierCurve:co,QuadraticBezierCurve3:nc,SplineCurve:uo}),rc=class extends Hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new sc[n.type]().fromJSON(n))}return this}},Wr=class extends rc{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ho(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new co(this.currentPoint.clone(),new st(t,e),new st(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,a){let o=new lo(this.currentPoint.clone(),new st(t,e),new st(i,n),new st(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new uo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,s,a),this}absarc(t,e,i,n,s,a){return this.absellipse(t,e,i,i,n,s,a),this}ellipse(t,e,i,n,s,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,n,s,a,o,l),this}absellipse(t,e,i,n,s,a,o,l){let h=new Vr(t,e,i,n,s,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xr=class r extends pe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Qe(n,0,Math.PI*2);let s=[],a=[],o=[],l=[],h=[],c=1/e,u=new D,f=new st,d=new D,g=new D,x=new D,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){let v=i+_*c*n,y=Math.sin(v),T=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*T,a.push(u.x,u.y,u.z),f.x=_/e,f.y=S/(t.length-1),o.push(f.x,f.y);let I=l[3*S+0]*y,R=l[3*S+1],w=l[3*S+0]*T;h.push(I,R,w)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,T=y,S=y+t.length,I=y+t.length+1,R=y+1;s.push(T,S,R),s.push(I,R,S)}this.setIndex(s),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Mn=class r extends Xr{constructor(t=1,e=1,i=4,n=8){let s=new Wr;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},fo=class r extends pe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],a=[],o=[],l=[],h=new D,c=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ee=class r extends pe{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),s=Math.floor(s);let c=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function _(){let y=new D,T=new D,S=0,I=(e-t)/i;for(let R=0;R<=s;R++){let w=[],b=R/s,k=b*(e-t)+t;for(let q=0;q<=n;q++){let B=q/n,X=B*l+o,Q=Math.sin(X),$=Math.cos(X);T.x=k*Q,T.y=-b*i+m,T.z=k*$,u.push(T.x,T.y,T.z),y.set(Q,I,$).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-b),w.push(g++)}x.push(w)}for(let R=0;R<n;R++)for(let w=0;w<s;w++){let b=x[w][R],k=x[w+1][R],q=x[w+1][R+1],B=x[w][R+1];(t>0||w!==0)&&(c.push(b,k,B),S+=3),(e>0||w!==s-1)&&(c.push(k,q,B),S+=3)}h.addGroup(p,S,0),p+=S}function v(y){let T=g,S=new st,I=new D,R=0,w=y===!0?t:e,b=y===!0?1:-1;for(let q=1;q<=n;q++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let k=g;for(let q=0;q<=n;q++){let X=q/n*l+o,Q=Math.cos(X),$=Math.sin(X);I.x=w*$,I.y=m*b,I.z=w*Q,u.push(I.x,I.y,I.z),f.push(0,b,0),S.x=Q*.5+.5,S.y=$*.5*b+.5,d.push(S.x,S.y),g++}for(let q=0;q<n;q++){let B=T+q,X=k+q;y===!0?c.push(X,X+1,B):c.push(X+1,X,B),R+=3}h.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gi=class r extends ee{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ac=class r extends pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];o(n),h(i),c(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new D,y=new D,T=new D;for(let S=0;S<e.length;S+=3)d(e[S+0],v),d(e[S+1],y),d(e[S+2],T),l(v,y,T,_)}function l(_,v,y,T){let S=T+1,I=[];for(let R=0;R<=S;R++){I[R]=[];let w=_.clone().lerp(y,R/S),b=v.clone().lerp(y,R/S),k=S-R;for(let q=0;q<=k;q++)q===0&&R===S?I[R][q]=w:I[R][q]=w.clone().lerp(b,q/k)}for(let R=0;R<S;R++)for(let w=0;w<2*(S-R)-1;w++){let b=Math.floor(w/2);w%2===0?(f(I[R][b+1]),f(I[R+1][b]),f(I[R][b])):(f(I[R][b+1]),f(I[R+1][b+1]),f(I[R+1][b]))}}function h(_){let v=new D;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(_),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function c(){let _=new D;for(let v=0;v<s.length;v+=3){_.x=s[v+0],_.y=s[v+1],_.z=s[v+2];let y=m(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;a.push(y,1-T)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],y=a[_+2],T=a[_+4],S=Math.max(v,y,T),I=Math.min(v,y,T);S>.9&&I<.1&&(v<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let _=new D,v=new D,y=new D,T=new D,S=new st,I=new st,R=new st;for(let w=0,b=0;w<s.length;w+=9,b+=6){_.set(s[w+0],s[w+1],s[w+2]),v.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),S.set(a[b+0],a[b+1]),I.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),T.copy(_).add(v).add(y).divideScalar(3);let k=m(T);x(S,b+0,_,k),x(I,b+2,v,k),x(R,b+4,y,k)}}function x(_,v,y,T){T<0&&_.x===1&&(a[v]=_.x-1),y.x===0&&y.z===0&&(a[v]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var es=class extends Wr{constructor(t){super(t),this.uuid=sn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Wr().fromJSON(n))}return this}},wv={triangulate:function(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=Bf(r,0,n,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,h,c,u,f,d;if(i&&(s=Cv(r,t,s,e)),r.length>80*e){o=h=r[0],l=c=r[1];for(let g=e;g<n;g+=e)u=r[g],f=r[g+1],u<o&&(o=u),f<l&&(l=f),u>h&&(h=u),f>c&&(c=f);d=Math.max(h-o,c-l),d=d!==0?32767/d:0}return qr(s,a,e,o,l,d,0),a}};function Bf(r,t,e,i,n){let s,a;if(n===Ov(r,t,e,i)>0)for(s=t;s<e;s+=i)a=uf(s,r[s],r[s+1],a);else for(s=e-i;s>=t;s-=i)a=uf(s,r[s],r[s+1],a);return a&&Ro(a,a.next)&&(Zr(a),a=a.next),a}function is(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Ro(e,e.next)||Be(e.prev,e,e.next)===0)){if(Zr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function qr(r,t,e,i,n,s,a){if(!r)return;!a&&s&&Dv(r,i,n,s);let o=r,l,h;for(;r.prev!==r.next;){if(l=r.prev,h=r.next,s?Tv(r,i,n,s):Ev(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(h.i/e|0),Zr(r),r=h.next,o=h.next;continue}if(r=h,r===o){a?a===1?(r=Av(is(r),t,e),qr(r,t,e,i,n,s,2)):a===2&&Rv(r,t,e,i,n,s):qr(is(r),t,e,i,n,s,1);break}}}function Ev(r){let t=r.prev,e=r,i=r.next;if(Be(t,e,i)>=0)return!1;let n=t.x,s=e.x,a=i.x,o=t.y,l=e.y,h=i.y,c=n<s?n<a?n:a:s<a?s:a,u=o<l?o<h?o:h:l<h?l:h,f=n>s?n>a?n:a:s>a?s:a,d=o>l?o>h?o:h:l>h?l:h,g=i.next;for(;g!==t;){if(g.x>=c&&g.x<=f&&g.y>=u&&g.y<=d&&Ns(n,o,s,l,a,h,g.x,g.y)&&Be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tv(r,t,e,i){let n=r.prev,s=r,a=r.next;if(Be(n,s,a)>=0)return!1;let o=n.x,l=s.x,h=a.x,c=n.y,u=s.y,f=a.y,d=o<l?o<h?o:h:l<h?l:h,g=c<u?c<f?c:f:u<f?u:f,x=o>l?o>h?o:h:l>h?l:h,m=c>u?c>f?c:f:u>f?u:f,p=oc(d,g,t,e,i),_=oc(x,m,t,e,i),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&Ns(o,c,l,u,h,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==n&&y!==a&&Ns(o,c,l,u,h,f,y.x,y.y)&&Be(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&Ns(o,c,l,u,h,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==n&&y!==a&&Ns(o,c,l,u,h,f,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Av(r,t,e){let i=r;do{let n=i.prev,s=i.next.next;!Ro(n,s)&&Of(n,i,i.next,s)&&Yr(n,s)&&Yr(s,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),Zr(i),Zr(i.next),i=r=s),i=i.next}while(i!==r);return is(i)}function Rv(r,t,e,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nv(a,o)){let l=Hf(a,o);a=is(a,a.next),l=is(l,l.next),qr(a,t,e,i,n,s,0),qr(l,t,e,i,n,s,0);return}o=o.next}a=a.next}while(a!==r)}function Cv(r,t,e,i){let n=[],s,a,o,l,h;for(s=0,a=t.length;s<a;s++)o=t[s]*i,l=s<a-1?t[s+1]*i:r.length,h=Bf(r,o,l,i,!1),h===h.next&&(h.steiner=!0),n.push(Uv(h));for(n.sort(Pv),s=0;s<n.length;s++)e=Iv(n[s],e);return e}function Pv(r,t){return r.x-t.x}function Iv(r,t){let e=Lv(r,t);if(!e)return t;let i=Hf(e,r);return is(i,i.next),is(e,e.next)}function Lv(r,t){let e=t,i=-1/0,n,s=r.x,a=r.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,n=e.x<e.next.x?e:e.next,f===s))return n}e=e.next}while(e!==t);if(!n)return null;let o=n,l=n.x,h=n.y,c=1/0,u;e=n;do s>=e.x&&e.x>=l&&s!==e.x&&Ns(a<h?s:i,a,l,h,a<h?i:s,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(s-e.x),Yr(e,r)&&(u<c||u===c&&(e.x>n.x||e.x===n.x&&zv(n,e)))&&(n=e,c=u)),e=e.next;while(e!==o);return n}function zv(r,t){return Be(r.prev,r,t.prev)<0&&Be(t.next,r,r.next)<0}function Dv(r,t,e,i){let n=r;do n.z===0&&(n.z=oc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,kv(n)}function kv(r){let t,e,i,n,s,a,o,l,h=1;do{for(e=r,r=null,s=null,a=0;e;){for(a++,i=e,o=0,t=0;t<h&&(o++,i=i.nextZ,!!i);t++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,o--):(n=i,i=i.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;e=i}s.nextZ=null,h*=2}while(a>1);return r}function oc(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Uv(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ns(r,t,e,i,n,s,a,o){return(n-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(n-a)*(i-o)}function Nv(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Fv(r,t)&&(Yr(r,t)&&Yr(t,r)&&Bv(r,t)&&(Be(r.prev,r,t.prev)||Be(r,t.prev,t))||Ro(r,t)&&Be(r.prev,r,r.next)>0&&Be(t.prev,t,t.next)>0)}function Be(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Ro(r,t){return r.x===t.x&&r.y===t.y}function Of(r,t,e,i){let n=Na(Be(r,t,e)),s=Na(Be(r,t,i)),a=Na(Be(e,i,r)),o=Na(Be(e,i,t));return!!(n!==s&&a!==o||n===0&&Ua(r,e,t)||s===0&&Ua(r,i,t)||a===0&&Ua(e,r,i)||o===0&&Ua(e,t,i))}function Ua(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Na(r){return r>0?1:r<0?-1:0}function Fv(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Of(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Yr(r,t){return Be(r.prev,r,r.next)<0?Be(r,t,r.next)>=0&&Be(r,r.prev,t)>=0:Be(r,t,r.prev)<0||Be(r,r.next,t)<0}function Bv(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function Hf(r,t){let e=new lc(r.i,r.x,r.y),i=new lc(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function uf(r,t,e,i){let n=new lc(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Zr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function lc(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ov(r,t,e,i){let n=0;for(let s=t,a=e-i;s<e;s+=i)n+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return n}var Dr=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];ff(t),df(i,t);let a=t.length;e.forEach(ff);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,df(i,e[l]);let o=wv.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function ff(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function df(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Qs=class r extends pe{constructor(t=new es([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new qt(n,3)),this.setAttribute("uv",new qt(s,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Hv,v,y=!1,T,S,I,R;p&&(v=p.getSpacedPoints(c),y=!0,f=!1,T=p.computeFrenetFrames(c,!1),S=new D,I=new D,R=new D),f||(m=0,d=0,g=0,x=0);let w=o.extractPoints(h),b=w.shape,k=w.holes;if(!Dr.isClockWise(b)){b=b.reverse();for(let ht=0,lt=k.length;ht<lt;ht++){let U=k[ht];Dr.isClockWise(U)&&(k[ht]=U.reverse())}}let B=Dr.triangulateShape(b,k),X=b;for(let ht=0,lt=k.length;ht<lt;ht++){let U=k[ht];b=b.concat(U)}function Q(ht,lt,U){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(lt,U)}let $=b.length,rt=B.length;function K(ht,lt,U){let Ht,mt,Lt,Mt=ht.x-lt.x,Jt=ht.y-lt.y,Dt=U.x-ht.x,z=U.y-ht.y,E=Mt*Mt+Jt*Jt,Y=Mt*z-Jt*Dt;if(Math.abs(Y)>Number.EPSILON){let it=Math.sqrt(E),ft=Math.sqrt(Dt*Dt+z*z),nt=lt.x-Jt/it,Bt=lt.y+Mt/it,Tt=U.x-z/ft,zt=U.y+Dt/ft,$t=((Tt-nt)*z-(zt-Bt)*Dt)/(Mt*z-Jt*Dt);Ht=nt+Mt*$t-ht.x,mt=Bt+Jt*$t-ht.y;let vt=Ht*Ht+mt*mt;if(vt<=2)return new st(Ht,mt);Lt=Math.sqrt(vt/2)}else{let it=!1;Mt>Number.EPSILON?Dt>Number.EPSILON&&(it=!0):Mt<-Number.EPSILON?Dt<-Number.EPSILON&&(it=!0):Math.sign(Jt)===Math.sign(z)&&(it=!0),it?(Ht=-Jt,mt=Mt,Lt=Math.sqrt(E)):(Ht=Mt,mt=Jt,Lt=Math.sqrt(E/2))}return new st(Ht/Lt,mt/Lt)}let pt=[];for(let ht=0,lt=X.length,U=lt-1,Ht=ht+1;ht<lt;ht++,U++,Ht++)U===lt&&(U=0),Ht===lt&&(Ht=0),pt[ht]=K(X[ht],X[U],X[Ht]);let St=[],wt,Vt=pt.concat();for(let ht=0,lt=k.length;ht<lt;ht++){let U=k[ht];wt=[];for(let Ht=0,mt=U.length,Lt=mt-1,Mt=Ht+1;Ht<mt;Ht++,Lt++,Mt++)Lt===mt&&(Lt=0),Mt===mt&&(Mt=0),wt[Ht]=K(U[Ht],U[Lt],U[Mt]);St.push(wt),Vt=Vt.concat(wt)}for(let ht=0;ht<m;ht++){let lt=ht/m,U=d*Math.cos(lt*Math.PI/2),Ht=g*Math.sin(lt*Math.PI/2)+x;for(let mt=0,Lt=X.length;mt<Lt;mt++){let Mt=Q(X[mt],pt[mt],Ht);gt(Mt.x,Mt.y,-U)}for(let mt=0,Lt=k.length;mt<Lt;mt++){let Mt=k[mt];wt=St[mt];for(let Jt=0,Dt=Mt.length;Jt<Dt;Jt++){let z=Q(Mt[Jt],wt[Jt],Ht);gt(z.x,z.y,-U)}}}let ve=g+x;for(let ht=0;ht<$;ht++){let lt=f?Q(b[ht],Vt[ht],ve):b[ht];y?(I.copy(T.normals[0]).multiplyScalar(lt.x),S.copy(T.binormals[0]).multiplyScalar(lt.y),R.copy(v[0]).add(I).add(S),gt(R.x,R.y,R.z)):gt(lt.x,lt.y,0)}for(let ht=1;ht<=c;ht++)for(let lt=0;lt<$;lt++){let U=f?Q(b[lt],Vt[lt],ve):b[lt];y?(I.copy(T.normals[ht]).multiplyScalar(U.x),S.copy(T.binormals[ht]).multiplyScalar(U.y),R.copy(v[ht]).add(I).add(S),gt(R.x,R.y,R.z)):gt(U.x,U.y,u/c*ht)}for(let ht=m-1;ht>=0;ht--){let lt=ht/m,U=d*Math.cos(lt*Math.PI/2),Ht=g*Math.sin(lt*Math.PI/2)+x;for(let mt=0,Lt=X.length;mt<Lt;mt++){let Mt=Q(X[mt],pt[mt],Ht);gt(Mt.x,Mt.y,u+U)}for(let mt=0,Lt=k.length;mt<Lt;mt++){let Mt=k[mt];wt=St[mt];for(let Jt=0,Dt=Mt.length;Jt<Dt;Jt++){let z=Q(Mt[Jt],wt[Jt],Ht);y?gt(z.x,z.y+v[c-1].y,v[c-1].x+U):gt(z.x,z.y,u+U)}}}et(),yt();function et(){let ht=n.length/3;if(f){let lt=0,U=$*lt;for(let Ht=0;Ht<rt;Ht++){let mt=B[Ht];Ot(mt[2]+U,mt[1]+U,mt[0]+U)}lt=c+m*2,U=$*lt;for(let Ht=0;Ht<rt;Ht++){let mt=B[Ht];Ot(mt[0]+U,mt[1]+U,mt[2]+U)}}else{for(let lt=0;lt<rt;lt++){let U=B[lt];Ot(U[2],U[1],U[0])}for(let lt=0;lt<rt;lt++){let U=B[lt];Ot(U[0]+$*c,U[1]+$*c,U[2]+$*c)}}i.addGroup(ht,n.length/3-ht,0)}function yt(){let ht=n.length/3,lt=0;Ft(X,lt),lt+=X.length;for(let U=0,Ht=k.length;U<Ht;U++){let mt=k[U];Ft(mt,lt),lt+=mt.length}i.addGroup(ht,n.length/3-ht,1)}function Ft(ht,lt){let U=ht.length;for(;--U>=0;){let Ht=U,mt=U-1;mt<0&&(mt=ht.length-1);for(let Lt=0,Mt=c+m*2;Lt<Mt;Lt++){let Jt=$*Lt,Dt=$*(Lt+1),z=lt+Ht+Jt,E=lt+mt+Jt,Y=lt+mt+Dt,it=lt+Ht+Dt;Xt(z,E,Y,it)}}}function gt(ht,lt,U){l.push(ht),l.push(lt),l.push(U)}function Ot(ht,lt,U){Yt(ht),Yt(lt),Yt(U);let Ht=n.length/3,mt=_.generateTopUV(i,n,Ht-3,Ht-2,Ht-1);se(mt[0]),se(mt[1]),se(mt[2])}function Xt(ht,lt,U,Ht){Yt(ht),Yt(lt),Yt(Ht),Yt(lt),Yt(U),Yt(Ht);let mt=n.length/3,Lt=_.generateSideWallUV(i,n,mt-6,mt-3,mt-2,mt-1);se(Lt[0]),se(Lt[1]),se(Lt[3]),se(Lt[1]),se(Lt[2]),se(Lt[3])}function Yt(ht){n.push(l[ht*3+0]),n.push(l[ht*3+1]),n.push(l[ht*3+2])}function se(ht){s.push(ht.x),s.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Gv(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new sc[n.type]().fromJSON(n)),new r(i,t.options)}},Hv={generateTopUV:function(r,t,e,i,n){let s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],h=t[n*3],c=t[n*3+1];return[new st(s,a),new st(o,l),new st(h,c)]},generateSideWallUV:function(r,t,e,i,n,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new st(a,1-l),new st(h,1-u),new st(f,1-g),new st(x,1-p)]:[new st(o,1-l),new st(c,1-u),new st(d,1-g),new st(m,1-p)]}};function Gv(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ns=class r extends ac{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var po=class r extends pe{constructor(t=.5,e=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],h=[],c=[],u=t,f=(e-t)/n,d=new D,g=new st;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let p=s+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),h.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,c.push(g.x,g.y)}u+=f}for(let x=0;x<n;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,v=_,y=_+i+1,T=_+i+2,S=_+1;o.push(v,y,S),o.push(y,T,S)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var De=class r extends pe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],v=p/i,y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let S=T/e;u.x=-t*Math.cos(n+S*s)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(n+S*s)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+y,1-v),_.push(h++)}c.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let v=c[p][_+1],y=c[p][_],T=c[p+1][_],S=c[p+1][_+1];(p!==0||a>0)&&d.push(v,y,S),(p!==i-1||l<Math.PI)&&d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mo=class r extends pe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],h=[],c=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){let x=g/n*s,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),f.subVectors(u,c).normalize(),l.push(f.x,f.y,f.z),h.push(g/n),h.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=n;g++){let x=(n+1)*d+g-1,m=(n+1)*(d-1)+g-1,p=(n+1)*(d-1)+g,_=(n+1)*d+g;a.push(x,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},go=class r extends pe{constructor(t=1,e=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],h=[],c=[],u=new D,f=new D,d=new D,g=new D,x=new D,m=new D,p=new D;for(let v=0;v<=i;++v){let y=v/i*s*Math.PI*2;_(y,s,a,t,d),_(y+.01,s,a,t,g),m.subVectors(g,d),p.addVectors(g,d),x.crossVectors(m,p),p.crossVectors(x,m),x.normalize(),p.normalize();for(let T=0;T<=n;++T){let S=T/n*Math.PI*2,I=-e*Math.cos(S),R=e*Math.sin(S);u.x=d.x+(I*p.x+R*x.x),u.y=d.y+(I*p.y+R*x.y),u.z=d.z+(I*p.z+R*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),h.push(f.x,f.y,f.z),c.push(v/i),c.push(T/n)}}for(let v=1;v<=i;v++)for(let y=1;y<=n;y++){let T=(n+1)*(v-1)+(y-1),S=(n+1)*v+(y-1),I=(n+1)*v+y,R=(n+1)*(v-1)+y;o.push(T,S,R),o.push(S,I,R)}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(c,2));function _(v,y,T,S,I){let R=Math.cos(v),w=Math.sin(v),b=T/y*v,k=Math.cos(b);I.x=S*(2+k)*.5*R,I.y=S*(2+k)*w*.5,I.z=S*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};var xo=class extends He{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},te=class extends Oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ji=class extends te{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ki=class extends Oi{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new bt(16777215),this.specular=new bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Le=class extends Oi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fa(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Vv(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var tr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends tr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case su:s=t,o=2*e-i;break;case ru:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case su:a=t,l=2*i-e;break;case ru:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let T=0;T!==o;++T)s[T]=p*a[c+T]+_*a[h+T]+v*a[l+T]+y*a[u+T];return s}},cc=class extends tr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(n-e),u=1-c;for(let f=0;f!==o;++f)s[f]=a[h+f]*u+a[l+f]*c;return s}},uc=class extends tr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ji=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fa(e,this.TimeBufferType),this.values=Fa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fa(t.times,Array),values:Fa(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wa:e=this.InterpolantFactoryMethodDiscrete;break;case Lh:e=this.InterpolantFactoryMethodLinear;break;case pl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return Lh;case this.InterpolantFactoryMethodSmooth:return pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Vv(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===pl,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(n)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ji.prototype.TimeBufferType=Float32Array;ji.prototype.ValueBufferType=Float32Array;ji.prototype.DefaultInterpolation=Lh;var ss=class extends ji{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Wa;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends ji{};fc.prototype.ValueTypeName="color";var dc=class extends ji{};dc.prototype.ValueTypeName="number";var pc=class extends tr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let c=h+o;h!==c;h+=4)Di.slerpFlat(s,0,a,h-o,a,h,l);return s}},vo=class extends ji{InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends ji{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Wa;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends ji{};mc.prototype.ValueTypeName="vector";var gc=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){o++,s===!1&&n.onStart!==void 0&&n.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],g=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null}}},Wv=new gc,xc=class{constructor(t){this.manager=t!==void 0?t:Wv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=class extends oi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yo=class extends $r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ql=new ue,pf=new D,mf=new D,_o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(pf),mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mf),e.updateMatrixWorld(),ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gf=new ue,Tr=new D,Yl=new D,vc=class extends _o{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new Ce(2,1,1,1),new Ce(0,1,1,1),new Ce(3,1,1,1),new Ce(1,1,1,1),new Ce(3,0,1,1),new Ce(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Tr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Tr),Yl.copy(i.position),Yl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Yl),i.updateMatrixWorld(),n.makeTranslation(-Tr.x,-Tr.y,-Tr.z),gf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gf)}},Jr=class extends $r{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yc=class extends _o{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=xf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function xf(){return performance.now()}var Fc="\\[\\]\\.:\\/",Xv=new RegExp("["+Fc+"]","g"),Bc="[^"+Fc+"]",qv="[^"+Fc.replace("\\.","")+"]",Yv=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Zv=/(WCOD+)?/.source.replace("WCOD",qv),$v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Kv=new RegExp("^"+Yv+Zv+$v+Jv+"$"),jv=["material","materials","bones","map"],_c=class{constructor(t,e,i){let n=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xv,"")}static parseTrackName(t){let e=Kv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);jv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=_c;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ny=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mc);var Gt=(r,t,e)=>r<t?t:r>e?e:r;var ct=(r=0,t=1)=>r+Math.random()*(t-r);var Fe=r=>r[Math.floor(Math.random()*r.length)],Si=r=>Math.random()<r;function Ri(r,t){let e=t-r;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function xi(r){let t=r>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ge(r){return"$"+Math.floor(r).toLocaleString("en-US")}function Gf(r){r=Math.max(0,Math.ceil(r));let t=Math.floor(r/60),e=r%60;return t+":"+(e<10?"0":"")+e}function bn(r,t,e,i){let n=Gt(r,i.minX,i.maxX),s=Gt(t,i.minZ,i.maxZ),a=r-n,o=t-s,l=a*a+o*o;if(l>e*e)return null;if(l>1e-8){let g=Math.sqrt(l);return{nx:a/g,nz:o/g,pen:e-g}}let h=r-i.minX,c=i.maxX-r,u=t-i.minZ,f=i.maxZ-t,d=Math.min(h,c,u,f);return d===h?{nx:-1,nz:0,pen:h+e}:d===c?{nx:1,nz:0,pen:c+e}:d===u?{nx:0,nz:-1,pen:u+e}:{nx:0,nz:1,pen:f+e}}function Oc(r,t,e,i,n,s,a,o,l,h,c,u,f){let d=0,g=f;if(Math.abs(i)<1e-9){if(r<a||r>h)return 1/0}else{let x=(a-r)/i,m=(h-r)/i;if(x>m){let p=x;x=m,m=p}if(d=Math.max(d,x),g=Math.min(g,m),d>g)return 1/0}if(Math.abs(n)<1e-9){if(t<o||t>c)return 1/0}else{let x=(o-t)/n,m=(c-t)/n;if(x>m){let p=x;x=m,m=p}if(d=Math.max(d,x),g=Math.min(g,m),d>g)return 1/0}if(Math.abs(s)<1e-9){if(e<l||e>u)return 1/0}else{let x=(l-e)/s,m=(u-e)/s;if(x>m){let p=x;x=m,m=p}if(d=Math.max(d,x),g=Math.min(g,m),d>g)return 1/0}return d}function sr(r,t,e,i,n,s,a,o,l,h,c){let u=a-r,f=o-t,d=l-e,g=u*i+f*n+d*s;if(g<0)return 1/0;let x=u*u+f*f+d*d-g*g;if(x>h*h)return 1/0;let m=Math.sqrt(h*h-x),p=g-m;return p>c?1/0:p<0?0:p}function Vf(r,t,e,i,n,s,a,o,l,h,c,u,f,d){let g=Math.cos(h),x=Math.sin(h),m=r-a,p=e-l,_=m*g-p*x,v=m*x+p*g,y=i*g-s*x,T=i*x+s*g;return Oc(_,t-o,v,y,n,T,-c,0,-f,c,u*2,f,d)}function Co(r,t,e,i,n,s,a,o){let l=Math.cos(s),h=Math.sin(s),c=r-i,u=t-n,f=c*l-u*h,d=c*h+u*l,g=bn(f,d,e,{minX:-a,maxX:a,minZ:-o,maxZ:o});if(!g)return null;let x=g.nx*l+g.nz*h,m=-g.nx*h+g.nz*l;return{nx:x,nz:m,pen:g.pen,lx:f,lz:d}}function Po(r,t=!1){let e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new pe,h=0;for(let c=0;c<r.length;++c){let u=r[c],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+c);c+=r[f].attributes.position.count}l.setIndex(u)}for(let c in s){let u=Wf(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[c].length;++x)d.push(a[c][x][f]);let g=Wf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Wf(r){let t,e,i,n=-1,s=0;for(let h=0;h<r.length;++h){let c=r[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let a=new t(s),o=new we(a,e,i),l=0;for(let h=0;h<r.length;++h){let c=r[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=c.count;f<d;f++)for(let g=0;g<e;g++){let x=c.getComponent(f,g);o.setComponent(f+u,g,x)}}else a.set(c.array,l);l+=c.count*e}return n!==void 0&&(o.gpuType=n),o}function Xf(r,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=r.getIndex(),n=r.getAttribute("position"),s=i?i.count:n.count,a=0,o=Object.keys(r.attributes),l={},h={},c=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,v=o.length;_<v;_++){let y=o[_],T=r.attributes[y];l[y]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);let S=r.morphAttributes[y];S&&(h[y]||(h[y]=[]),S.forEach((I,R)=>{let w=new I.array.constructor(I.count*I.itemSize);h[y][R]=new I.constructor(w,I.itemSize,I.normalized)}))}let d=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),m=d*x;for(let _=0;_<s;_++){let v=i?i.getX(_):_,y="";for(let T=0,S=o.length;T<S;T++){let I=o[T],R=r.getAttribute(I),w=R.itemSize;for(let b=0;b<w;b++)y+=`${~~(R[u[b]](v)*x+m)},`}if(y in e)c.push(e[y]);else{for(let T=0,S=o.length;T<S;T++){let I=o[T],R=r.getAttribute(I),w=r.morphAttributes[I],b=R.itemSize,k=l[I],q=h[I];for(let B=0;B<b;B++){let X=u[B],Q=f[B];if(k[Q](a,R[X](v)),w)for(let $=0,rt=w.length;$<rt;$++)q[$][Q](a,w[$][X](v))}}e[y]=a,c.push(a),a++}}let p=r.clone();for(let _ in r.attributes){let v=l[_];if(p.setAttribute(_,new v.constructor(v.array.slice(0,a*v.itemSize),v.itemSize,v.normalized)),_ in h)for(let y=0;y<h[_].length;y++){let T=h[_][y];p.morphAttributes[_][y]=new T.constructor(T.array.slice(0,a*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(c),p}function qf(r,t=Math.PI/3){let e=Math.cos(t),i=(1+1e-10)*100,n=[new D,new D,new D],s=new D,a=new D,o=new D,l=new D;function h(x){let m=~~(x.x*i),p=~~(x.y*i),_=~~(x.z*i);return`${m},${p},${_}`}let c=r.index?r.toNonIndexed():r,u=c.attributes.position,f={};for(let x=0,m=u.count/3;x<m;x++){let p=3*x,_=n[0].fromBufferAttribute(u,p+0),v=n[1].fromBufferAttribute(u,p+1),y=n[2].fromBufferAttribute(u,p+2);s.subVectors(y,v),a.subVectors(_,v);let T=new D().crossVectors(s,a).normalize();for(let S=0;S<3;S++){let I=n[S],R=h(I);R in f||(f[R]=[]),f[R].push(T)}}let d=new Float32Array(u.count*3),g=new we(d,3,!1);for(let x=0,m=u.count/3;x<m;x++){let p=3*x,_=n[0].fromBufferAttribute(u,p+0),v=n[1].fromBufferAttribute(u,p+1),y=n[2].fromBufferAttribute(u,p+2);s.subVectors(y,v),a.subVectors(_,v),o.crossVectors(s,a).normalize();for(let T=0;T<3;T++){let S=n[T],I=h(S),R=f[I];l.set(0,0,0);for(let w=0,b=R.length;w<b;w++){let k=R[w];o.dot(k)>e&&l.add(k)}l.normalize(),g.setXYZ(p+T,l.x,l.y,l.z)}}return c.setAttribute("normal",g),c}function yi(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function as(r,t=!0){let e=new Ai(r);return t&&(e.wrapS=e.wrapT=Xs),e.colorSpace=Ne,e.anisotropy=8,e}function Yf(){let r=xi(1234),t=512,e=8,i=t/e,n=yi(t,t),s=n.getContext("2d"),a=yi(t,t),o=a.getContext("2d");s.fillStyle="#ececec",s.fillRect(0,0,t,t),o.fillStyle="#000",o.fillRect(0,0,t,t);for(let l=0;l<e;l++){s.fillStyle="#d4d4d4",s.fillRect(0,l*i+i-4,t,4);for(let h=0;h<e;h++){let c=h*i+8,u=l*i+12,f=i-16,d=i-22,g=s.createLinearGradient(c,u,c+f,u+d);if(g.addColorStop(0,"#3d5468"),g.addColorStop(.5,"#6f8ca5"),g.addColorStop(1,"#2a3a4a"),s.fillStyle=g,s.fillRect(c,u,f,d),s.fillStyle="rgba(255,255,255,0.18)",s.fillRect(c+f/2-1,u,2,d),r()<.4){let x=r()<.75,m=.55+r()*.45;o.fillStyle=x?`rgb(${255*m|0},${205*m|0},${120*m|0})`:`rgb(${190*m|0},${225*m|0},${255*m|0})`,o.fillRect(c,u,f,d)}}}return{map:as(n),emissive:as(a)}}function Zf(){let e=yi(1024,1024),i=e.getContext("2d");i.fillStyle="#3a3b3f",i.fillRect(0,0,1024,1024);let n=xi(99);for(let h=0;h<9e3;h++){let c=40+n()*30|0;i.fillStyle=`rgba(${c},${c},${c+4},0.5)`,i.fillRect(n()*1024,n()*1024,2,2)}let s=40*12.8,a=8*12.8,o=h=>{let c=(u,f)=>{i.fillStyle="#e8c547",h?(i.fillRect(u,s-4.4799999999999995,f-u,2.304),i.fillRect(u,s+2.176,f-u,2.304)):(i.fillRect(s-4.4799999999999995,u,2.304,f-u),i.fillRect(s+2.176,u,2.304,f-u)),i.fillStyle="#e6e6e6";for(let d=u;d<f;d+=76.80000000000001){let g=Math.min(38.400000000000006,f-d);for(let x of[-4,4])h?i.fillRect(d,s+x*12.8-1.024,g,2.048):i.fillRect(s+x*12.8-1.024,d,2.048,g)}i.fillStyle="#cfcfcf";for(let d of[-7.6,7.6])h?i.fillRect(u,s+d*12.8-.8960000000000001,f-u,1.7920000000000003):i.fillRect(s+d*12.8-.8960000000000001,u,1.7920000000000003,f-u)};c(0,s-a-3.5*12.8),c(s+a+3.5*12.8,1024),i.fillStyle="#e0e0e0";for(let u of[-1,1]){let f=u<0?s-a-40.96000000000001:s+a+5.120000000000001;for(let d=-7;d<=6.5;d+=1.2)h?i.fillRect(f,s+d*12.8,2.8*12.8,.6*12.8):i.fillRect(s+d*12.8,f,.6*12.8,2.8*12.8)}i.fillStyle="#eee",h?(i.fillRect(s-a-3.6*12.8,s,.4*12.8,8*12.8),i.fillRect(s+a+3.2*12.8,s-8*12.8,.4*12.8,8*12.8)):(i.fillRect(s-8*12.8,s-a-3.6*12.8,8*12.8,.4*12.8),i.fillRect(s,s+a+3.2*12.8,8*12.8,.4*12.8))};o(!0),o(!1);let l=as(e);return l.anisotropy=16,l}function $f(){let t=yi(256,256),e=t.getContext("2d"),i=xi(7);e.fillStyle="#b9b6ae",e.fillRect(0,0,256,256);for(let n=0;n<3e3;n++){let s=150+i()*60|0;e.fillStyle=`rgba(${s},${s},${s-6},0.35)`,e.fillRect(i()*256,i()*256,2,2)}e.strokeStyle="rgba(80,80,80,0.45)",e.lineWidth=2;for(let n=0;n<=4;n++)e.beginPath(),e.moveTo(n*256/4,0),e.lineTo(n*256/4,256),e.stroke(),e.beginPath(),e.moveTo(0,n*256/4),e.lineTo(256,n*256/4),e.stroke();return as(t)}function Jf(){let t=yi(256,256),e=t.getContext("2d"),i=xi(11);e.fillStyle="#5d8a3a",e.fillRect(0,0,256,256);for(let n=0;n<6e3;n++){let s=70+i()*40|0,a=120+i()*60|0;e.fillStyle=`rgba(${s},${a},${40+i()*30|0},0.5)`,e.fillRect(i()*256,i()*256,2,3)}return as(t)}function Kf(){let t=yi(256,256),e=t.getContext("2d"),i=xi(13);e.fillStyle="#e3cf9a",e.fillRect(0,0,256,256);for(let n=0;n<6e3;n++){let s=i();e.fillStyle=s<.5?"rgba(200,180,130,0.5)":"rgba(245,230,190,0.5)",e.fillRect(i()*256,i()*256,2,2)}return as(t)}function jf(){let t=yi(256,256),e=t.getContext("2d");e.fillStyle="#7a5a3a",e.fillRect(0,0,256,256);for(let i=0;i<8;i++)e.fillStyle=i%2?"#6c4f33":"#82613f",e.fillRect(0,i*32,256,30);return as(t)}function Qf(){let t=yi(128,128),e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.45)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);let n=new Ai(t);return n.colorSpace=Ne,n}function Ui(r,t=!0){let e=new Ai(r);return e.wrapS=e.wrapT=Xs,t&&(e.colorSpace=Ne),e.anisotropy=8,e}var vi=(r,t,e)=>`rgb(${r|0},${t|0},${e|0})`;function Hc(r,t){let e=xi(t),i=512,n=8,s=i/n,a=()=>{let g=yi(i,i);return[g,g.getContext("2d")]},[o,l]=a(),[h,c]=a(),[u,f]=a();c.fillStyle="#000",c.fillRect(0,0,i,i);let d=(g,x)=>vi(0,g*255,x*255);if(r==="office"){l.fillStyle="#e9e6e0",l.fillRect(0,0,i,i);for(let g=0;g<2500;g++){let x=200+e()*40;l.fillStyle=vi(x,x-2,x-6),l.fillRect(e()*i,e()*i,2,2)}f.fillStyle=d(.88,0),f.fillRect(0,0,i,i);for(let g=0;g<n;g++){l.fillStyle="#cfcac2",l.fillRect(0,g*s+s-5,i,5);for(let x=0;x<n;x++){let m=x*s+9,p=g*s+11,_=s-18,v=s-22;l.fillStyle="#bdb8b0",l.fillRect(m-3,p-3,_+6,v+7);let y=l.createLinearGradient(m,p,m,p+v);if(y.addColorStop(0,"#5b7287"),y.addColorStop(.55,"#33475a"),y.addColorStop(1,"#23303d"),l.fillStyle=y,l.fillRect(m,p,_,v),l.fillStyle="rgba(30,40,50,0.6)",l.fillRect(m+_/2-1,p,2,v),l.fillStyle="#f2efe9",l.fillRect(m-4,p+v+2,_+8,3),f.fillStyle=d(.06,.9),f.fillRect(m,p,_,v),e()<.42){let T=e()<.78,S=.5+e()*.5;c.fillStyle=T?vi(255*S,196*S,120*S):vi(185*S,220*S,255*S),c.fillRect(m,p,_,v),e()<.5&&(c.fillStyle="rgba(0,0,0,0.55)",c.fillRect(m,p,_*(.2+e()*.4),v))}}}}else{let g=["#4f7590","#3f6680","#5a8a9a","#46607a"][Math.floor(e()*4)];l.fillStyle=g,l.fillRect(0,0,i,i);for(let x=0;x<n;x++){let m=l.createLinearGradient(0,x*s,0,x*s+s);m.addColorStop(0,"rgba(255,255,255,0.10)"),m.addColorStop(1,"rgba(0,0,0,0.12)"),l.fillStyle=m,l.fillRect(0,x*s,i,s)}f.fillStyle=d(.04,1),f.fillRect(0,0,i,i);for(let x=0;x<n;x++){l.fillStyle="#2b3a46",l.fillRect(0,x*s+s-12,i,12),f.fillStyle=d(.35,.6),f.fillRect(0,x*s+s-12,i,12);for(let m=0;m<n;m++)if(e()<.38){let p=.45+e()*.55,_=e()<.6;c.fillStyle=_?vi(255*p,210*p,140*p):vi(200*p,230*p,255*p),c.fillRect(m*s+2,x*s,s-4,s-12)}}l.fillStyle="#9aa7b2",f.fillStyle=d(.4,.8);for(let x=0;x<=n;x++)l.fillRect(x*s-1,0,3,i),f.fillRect(x*s-1,0,3,i)}return{map:Ui(o),emissive:Ui(h),rm:Ui(u,!1)}}function td(){let r=xi(77),t=512,e=384,i=()=>{let m=yi(t,e);return[m,m.getContext("2d")]},[n,s]=i(),[a,o]=i(),[l,h]=i();s.fillStyle="#2a2622",s.fillRect(0,0,t,e),h.fillStyle=vi(0,.6*255,.3*255),h.fillRect(0,0,t,e),o.fillStyle="#000",o.fillRect(0,0,t,e),s.fillStyle="#1b1b1d",s.fillRect(0,0,t,70);let c=24,u=90,f=300,d=270,g=s.createLinearGradient(0,u,0,u+d);g.addColorStop(0,"#3e4a52"),g.addColorStop(1,"#1d2328"),s.fillStyle=g,s.fillRect(c,u,f,d),h.fillStyle=vi(0,.05*255,.6*255),h.fillRect(c,u,f,d);let x=o.createLinearGradient(0,u,0,u+d);x.addColorStop(0,"#ffe2b0"),x.addColorStop(1,"#a06a30"),o.fillStyle=x,o.globalAlpha=.85,o.fillRect(c,u,f,d),o.globalAlpha=1,o.fillStyle="rgba(0,0,0,0.5)";for(let m=0;m<4;m++)o.fillRect(c,u+60+m*55,f,10);for(let m=0;m<18;m++)o.fillStyle=`hsla(${r()*360},70%,55%,0.9)`,o.fillRect(c+10+r()*(f-40),u+30+Math.floor(r()*4)*55,14+r()*20,22);return s.fillStyle="#3a4248",s.fillRect(360,110,120,260),s.fillStyle="#121518",s.fillRect(372,122,96,240),o.fillStyle="rgba(255,220,160,0.5)",o.fillRect(372,122,96,240),h.fillStyle=vi(0,.08*255,.7*255),h.fillRect(372,122,96,240),s.strokeStyle="#8c8f92",s.lineWidth=6,s.strokeRect(c,u,f,d),s.strokeRect(366,116,108,252),{map:Ui(n),emissive:Ui(a),rm:Ui(l,!1)}}function ed(){let t=yi(256,256),e=t.getContext("2d"),i=e.createImageData(256,256),n=new Float32Array(256*256),s=xi(5),a=[];for(let o=0;o<14;o++)a.push([Math.floor(s()*6)+1,Math.floor(s()*6)-3,s()*6.28,.3+s()*.7]);for(let o=0;o<256;o++)for(let l=0;l<256;l++){let h=0;for(let[c,u,f,d]of a)h+=Math.sin((c*l+u*o)/256*Math.PI*2+f)*d/(Math.abs(c)+Math.abs(u)+1);n[o*256+l]=h}for(let o=0;o<256;o++)for(let l=0;l<256;l++){let h=n[o*256+(l+1)%256]-n[o*256+(l-1+256)%256],c=n[(o+1)%256*256+l]-n[(o-1+256)%256*256+l],u=-h*2,f=-c*2,d=1,g=Math.hypot(u,f,d),x=(o*256+l)*4;i.data[x]=(u/g*.5+.5)*255,i.data[x+1]=(f/g*.5+.5)*255,i.data[x+2]=(d/g*.5+.5)*255,i.data[x+3]=255}return e.putImageData(i,0,0),Ui(t,!1)}function id(){let e=yi(1536,512),i=e.getContext("2d");[{bg:["#ff3d6e","#ff9a3d"],title:"FIZZ",sub:"the loud cola",fg:"#fff"},{bg:["#0b2a4a","#1f7ac2"],title:"CORAL COAST",sub:"condos from $9.9M",fg:"#ffe7b0"},{bg:["#ffd23d","#ff8a1a"],title:"BURGER BLAST",sub:"now 40% more blast",fg:"#3a1400"},{bg:["#141414","#3a3a3a"],title:"VOLTRA",sub:"drive the future. maybe.",fg:"#3dff8a"},{bg:["#6a2cff","#ff2ec4"],title:"NEON 88.1",sub:"synthwave all night",fg:"#fff"},{bg:["#e8f4ff","#9ad0ff"],title:"SOLANO AIR",sub:"leave while you still can",fg:"#0b2a4a"}].forEach((a,o)=>{let l=o%3*512,h=Math.floor(o/3)*256,c=i.createLinearGradient(l,h,l+512,h+256);c.addColorStop(0,a.bg[0]),c.addColorStop(1,a.bg[1]),i.fillStyle=c,i.fillRect(l,h,512,256),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.arc(l+512*.85,h+256*.3,110,0,Math.PI*2),i.fill(),i.fillStyle=a.fg,i.textAlign="left",i.textBaseline="middle",i.font="italic 900 88px sans-serif",i.fillText(a.title,l+28,h+256*.42,456),i.font="600 34px sans-serif",i.fillText(a.sub,l+30,h+256*.78,452),i.strokeStyle="rgba(0,0,0,0.5)",i.lineWidth=10,i.strokeRect(l+5,h+5,502,246)});let s=new Ai(e);return s.colorSpace=Ne,s.anisotropy=8,s}function nd(){let r=xi(808),t=512,e=8,i=t/e,n=()=>{let x=yi(t,t);return[x,x.getContext("2d")]},[s,a]=n(),[o,l]=n(),[h,c]=n();l.fillStyle="#000",l.fillRect(0,0,t,t),c.fillStyle=vi(0,.92*255,0),c.fillRect(0,0,t,t),a.fillStyle="#d8d0c8",a.fillRect(0,0,t,t);let u=8,f=22;for(let x=0;x<t;x+=u){let m=x/u%2?f/2:0;for(let p=-f;p<t;p+=f){let _=.8+r()*.3;a.fillStyle=vi(225*_,215*_,205*_),a.fillRect(p+m+1,x+1,f-2,u-2)}}for(let x=0;x<e;x++)for(let m=0;m<e;m++){let p=m*i+14,_=x*i+10,v=i-28,y=i-18;if(a.fillStyle="#e8e2d8",a.fillRect(p-3,_-4,v+6,5),a.fillRect(p-3,_+y,v+6,4),r()<.12){a.fillStyle="#7a6448",a.fillRect(p,_,v,y),a.strokeStyle="#5a4630",a.lineWidth=3;for(let S=0;S<3;S++)a.beginPath(),a.moveTo(p,_+8+S*14),a.lineTo(p+v,_+4+S*14),a.stroke()}else{let S=a.createLinearGradient(p,_,p,_+y);if(S.addColorStop(0,"#4a5a66"),S.addColorStop(1,"#1e262c"),a.fillStyle=S,a.fillRect(p,_,v,y),a.fillStyle="#ddd",a.fillRect(p+v/2-1,_,2,y),a.fillRect(p,_+y/2-1,v,2),c.fillStyle=Qv(.1,.6),c.fillRect(p,_,v,y),r()<.35){let I=.5+r()*.5;l.fillStyle=r()<.8?vi(255*I,190*I,110*I):vi(140*I,180*I,255*I),l.fillRect(p,_,v,y),r()<.6&&(l.fillStyle="rgba(0,0,0,0.6)",l.fillRect(p,_,v,y*(.3+r()*.4)))}}}let d=["#ff3d9a","#3dd6ff","#ffe23d","#7dff5a","#ff7a1a","#b48cff","#ffffff"],g=["SOUTH","KINGS","RAZE","ZEK","MOB","SKY","NOVA","BLAZE","305","OG"];for(let x=0;x<9;x++){let m=r()*t,p=t-14-r()*40;a.save(),a.translate(m,p),a.rotate((r()-.5)*.25),a.font=`italic 900 ${22+r()*18}px sans-serif`,a.lineWidth=5,a.strokeStyle="#111",a.fillStyle=d[Math.floor(r()*d.length)];let _=g[Math.floor(r()*g.length)];a.strokeText(_,0,0),a.fillText(_,0,0),a.restore()}return{map:Ui(s),emissive:Ui(o),rm:Ui(h,!1)}}var Qv=(r,t)=>vi(0,r*255,t*255);function sd(){let t=yi(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128),e.strokeStyle="#b8bec4",e.lineWidth=3;for(let i=-128;i<128*2;i+=16)e.beginPath(),e.moveTo(i,0),e.lineTo(i+128,128),e.stroke(),e.beginPath(),e.moveTo(i,128),e.lineTo(i+128,0),e.stroke();return e.fillStyle="#8a9096",e.fillRect(0,0,6,128),e.fillRect(0,0,128,5),Ui(t)}function rd(){let e=yi(256,512),i=e.getContext("2d"),n=xi(42);i.fillStyle="#3b3c40",i.fillRect(0,0,256,512);for(let a=0;a<5e3;a++){let o=45+n()*30|0;i.fillStyle=vi(o,o,o+3),i.fillRect(n()*256,n()*512,2,2)}let s=256/14;i.fillStyle="#e0e0e0",i.fillRect(.5*s,0,.15*s,512),i.fillRect(256-.65*s,0,.15*s,512),i.fillStyle="#e8c547",i.fillRect(7*s-.3*s,0,.15*s,512),i.fillRect(7*s+.15*s,0,.15*s,512),i.fillStyle="#e6e6e6";for(let a=0;a<512;a+=64)i.fillRect(3.6*s,a,.15*s,30),i.fillRect(10.3*s,a,.15*s,30);return Ui(e)}function ad(){let e=yi(256,1024),i=e.getContext("2d"),n=xi(17);i.fillStyle="#2f3034",i.fillRect(0,0,256,1024);for(let a=0;a<9e3;a++){let o=38+n()*26|0;i.fillStyle=vi(o,o,o+2),i.fillRect(n()*256,n()*1024,2,2)}for(let a=0;a<14;a++)i.fillStyle="rgba(15,15,15,0.35)",i.fillRect(256*.3+n()*256*.4,n()*1024,6+n()*10,60+n()*120);let s=256/30;i.fillStyle="#ececec",i.fillRect(.6*s,0,.5*s,1024),i.fillRect(256-1.1*s,0,.5*s,1024);for(let a=0;a<1024;a+=256)i.fillRect(256/2-.45*s,a,.9*s,128);for(let a of[-1,1])for(let o=300;o<700;o+=100)i.fillRect(256/2+a*6*s-1.2*s,o,2.4*s,50);return Ui(e)}var he=80,Ze=16,Zt=12,Re=Zt*he/2,Fn=4,J=.15,ne=Re+40,fi=-1.1,Wt=r=>-Re+r*he,Sn={minX:-400,maxX:400,minZ:590,maxZ:840},wn={minX:-10,maxX:10,minZ:505,maxZ:595},Io=(r,t,e)=>t>=r.minX&&t<=r.maxX&&e>=r.minZ&&e<=r.maxZ;function ii(r,t){return{x0:Wt(r)+Ze/2,x1:Wt(r+1)-Ze/2,z0:Wt(t)+Ze/2,z1:Wt(t+1)-Ze/2}}var ty=new Set(["7,9","4,6","9,1","5,0","1,4"]),ey=new Set(["8,4","6,10"]);function Qr(r,t){let e=r+","+t;return e==="2,2"?"observatory":e==="6,5"?"plaza":e==="8,8"?"arena":e==="2,10"?"court":ty.has(e)?"park":ey.has(e)?"parking":r>=10&&t>=6?"industrial":r>=10?"beach":r>=4&&r<=7&&t>=3&&t<=7?"downtown":r<=4&&t<=3?"rich":r<=3&&t>=8?"hood":r<=3?"residential":"midtown"}var iy={downtown:"Downtown",midtown:"Midtown",residential:"West Palms",beach:"Coral Beach",industrial:"The Docks",park:"Park",parking:"Midtown",rich:"Vista Heights",hood:"Southside",observatory:"Vista Heights",plaza:"Solano Plaza",arena:"Midtown",court:"Southside"},jr=(r,t,e)=>{let i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)},Gc=(r,t,e,i,n,s)=>{let a=Math.hypot(r-e,t-i)/s;return a>=1?0:n*(.5+.5*Math.cos(Math.PI*a))};function od(r,t){if(r>-60||t>-60||r<-500||t<-500)return 0;let e=jr(-486,-430,r)*jr(-486,-430,t)*(1-jr(-150,-84,r))*(1-jr(-150,-84,t));return e<=0?0:(Gc(r,t,-285,-300,44,200)+Gc(r,t,-390,-170,16,110)+Gc(r,t,-165,-390,14,110))*e}function ge(r,t){let e=od(r,t);if(e===0)return 0;let i=Math.round((r+480)/80),n=Math.round((t+480)/80),s=-480+i*80,a=-480+n*80,o=Math.max(Math.abs(r-s),Math.abs(t-a));if(o>14)return e;let l=od(s,a),h=o<9?1:1-(o-9)/5;return e+(l-e)*h}var rr={D:504,R:46,half:7,top:9.5};function Lo(r,t){let e=rr.D-rr.R,i=Math.abs(r)-e,n=Math.abs(t)-e,s=Math.max(i,0),a=Math.max(n,0);return Math.hypot(s,a)+Math.min(Math.max(i,n),0)-rr.R}function ld(r,t){let e=Math.abs(r)>Math.abs(t)?Math.abs(t):Math.abs(r);return J+(rr.top-J)*jr(24,120,e)}var ui=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.idx=[],this.lift=0}get count(){return this.pos.length/3}face(t,e,i,n,s){let a=e[1]*i[2]-e[2]*i[1],o=e[2]*i[0]-e[0]*i[2],l=e[0]*i[1]-e[1]*i[0],h=Math.hypot(a,o,l)||1,c=this.count,u=[t,[t[0]+e[0],t[1]+e[1],t[2]+e[2]],[t[0]+e[0]+i[0],t[1]+e[1]+i[1],t[2]+e[2]+i[2]],[t[0]+i[0],t[1]+i[1],t[2]+i[2]]],f=s||[.01,.01,.01,.01,.01,.01,.01,.01];for(let d=0;d<4;d++)this.pos.push(u[d][0],u[d][1]+this.lift,u[d][2]),this.nor.push(a/h,o/h,l/h),this.col.push(n.r,n.g,n.b),this.uv.push(f[d*2],f[d*2+1]);this.idx.push(c,c+1,c+2,c,c+2,c+3)}tri(t,e,i,n){let s=e[0]-t[0],a=e[1]-t[1],o=e[2]-t[2],l=i[0]-t[0],h=i[1]-t[1],c=i[2]-t[2],u=a*c-o*h,f=o*l-s*c,d=s*h-a*l,g=Math.hypot(u,f,d)||1,x=this.count;for(let m of[t,e,i])this.pos.push(m[0],m[1]+this.lift,m[2]),this.nor.push(u/g,f/g,d/g),this.col.push(n.r,n.g,n.b),this.uv.push(.01,.01);this.idx.push(x,x+1,x+2)}box(t,e,i,n,s,a,o,l,h=!0){let c=e-t,u=n-i,f=a-s,d=g=>{if(!l)return null;let x=l.ou,m=l.ou+g/l.su,p=l.ov,_=l.ov+u/l.sv;return[x,p,m,p,m,_,x,_]};this.face([e,i,a],[0,0,-f],[0,u,0],o,d(f)),this.face([t,i,s],[0,0,f],[0,u,0],o,d(f)),this.face([t,i,a],[c,0,0],[0,u,0],o,d(c)),this.face([e,i,s],[-c,0,0],[0,u,0],o,d(c)),h&&this.face([t,n,a],[c,0,0],[0,0,-f],o,null)}plane(t,e,i,n,s,a,o=0){let l=o?[t/o,-n/o,e/o,-n/o,e/o,-i/o,t/o,-i/o]:null;this.face([t,s,n],[e-t,0,0],[0,0,-(n-i)],a,l)}roof(t,e,i,n,s,a,o,l){if(l){let h=(i+n)/2;this.face([t,s,n],[e-t,0,0],[0,a,h-n],o),this.face([e,s,i],[t-e,0,0],[0,a,h-i],o),this.tri([t,s,i],[t,s,n],[t,s+a,h],o),this.tri([e,s,n],[e,s,i],[e,s+a,h],o)}else{let h=(t+e)/2;this.face([e,s,n],[0,0,i-n],[h-e,a,0],o),this.face([t,s,i],[0,0,n-i],[h-t,a,0],o),this.tri([t,s,n],[e,s,n],[h,s+a,n],o),this.tri([e,s,i],[t,s,i],[h,s+a,i],o)}}terrainPlane(t,e,i,n,s,a,o=0,l=4){if(ge(t,i)===0&&ge(e,i)===0&&ge(t,n)===0&&ge(e,n)===0&&ge((t+e)/2,(i+n)/2)===0){let d=this.lift;this.lift=0,this.plane(t,e,i,n,s,a,o),this.lift=d;return}let c=Math.max(1,Math.ceil((e-t)/l)),u=Math.max(1,Math.ceil((n-i)/l)),f=this.count;for(let d=0;d<=u;d++)for(let g=0;g<=c;g++){let x=t+(e-t)*g/c,m=i+(n-i)*d/u,p=.6,_=ge(x+p,m)-ge(x-p,m),v=ge(x,m+p)-ge(x,m-p),y=[-_,2*p,-v],T=Math.hypot(y[0],y[1],y[2]);this.pos.push(x,ge(x,m)+s,m),this.nor.push(y[0]/T,y[1]/T,y[2]/T),this.col.push(a.r,a.g,a.b),this.uv.push(o?x/o:.01,o?-m/o:.01)}for(let d=0;d<u;d++)for(let g=0;g<c;g++){let x=f+d*(c+1)+g,m=x+1,p=x+c+1,_=p+1;this.idx.push(x,p,m,m,p,_)}}terrainSlab(t,e,i,n,s,a){this.terrainPlane(t,e,i,n,s,a,0,4);let o=(l,h,c,u)=>{let f=Math.max(1,Math.ceil(Math.hypot(c-l,u-h)/4));for(let d=0;d<f;d++){let g=d/f,x=(d+1)/f,m=l+(c-l)*g,p=h+(u-h)*g,_=l+(c-l)*x,v=h+(u-h)*x,y=ge(m,p),T=ge(_,v),S=this.count,I=v-p,R=-(_-m),w=Math.hypot(I,R)||1;for(let[b,k,q]of[[m,y-.3,p],[_,T-.3,v],[_,T+s,v],[m,y+s,p]])this.pos.push(b,k,q),this.nor.push(I/w,0,R/w),this.col.push(a.r,a.g,a.b),this.uv.push(.01,.01);this.idx.push(S,S+1,S+2,S,S+2,S+3)}};o(t,n,e,n),o(e,i,t,i),o(e,n,e,i),o(t,i,t,n)}build(){let t=new pe;return t.setAttribute("position",new qt(this.pos,3)),t.setAttribute("normal",new qt(this.nor,3)),t.setAttribute("uv",new qt(this.uv,2)),t.setAttribute("color",new qt(this.col,3)),t.setIndex(this.idx),t.computeBoundingSphere(),t}},j=r=>new bt(r),zo=class{constructor(t,e="high"){this.scene=t,this.quality=e,this.colliders=[],this.gridSize=20,this.grid=new Map,this.stamp=0,this.ramps=[],this.piers=[],this.parkedSpots=[],this.lamps=[],this.locations={},this.packages=[],this.stuntJumps=[],this.neonMats=[],this.lightPools=null,this.mapCanvas=null,this.rnd=xi(20261127),this.build()}addCollider(t){t.minY=t.minY||0,t.alive=!0,this.colliders.push(t);let e=this.gridSize,i=Math.floor(t.minX/e),n=Math.floor(t.maxX/e),s=Math.floor(t.minZ/e),a=Math.floor(t.maxZ/e);for(let o=i;o<=n;o++)for(let l=s;l<=a;l++){let h=o*10007+l,c=this.grid.get(h);c||(c=[],this.grid.set(h,c)),c.push(t)}return t}query(t,e,i,n=[]){n.length=0;let s=this.gridSize,a=++this.stamp,o=Math.floor((t-i)/s),l=Math.floor((t+i)/s),h=Math.floor((e-i)/s),c=Math.floor((e+i)/s);for(let u=o;u<=l;u++)for(let f=h;f<=c;f++){let d=this.grid.get(u*10007+f);if(d)for(let g of d)g._st===a||!g.alive||(g._st=a,n.push(g))}return n}raycast(t,e,i,n,s,a,o,l=!1){let h=this.gridSize,c=Math.floor(t/h),u=Math.floor(i/h),f=n>0?1:-1,d=a>0?1:-1,g=Math.abs(n)>1e-9?Math.abs(h/n):1/0,x=Math.abs(a)>1e-9?Math.abs(h/a):1/0,m=Math.abs(n)>1e-9?(n>0?(c+1)*h-t:t-c*h)/Math.abs(n):1/0,p=Math.abs(a)>1e-9?(a>0?(u+1)*h-i:i-u*h)/Math.abs(a):1/0,_=++this.stamp,v=1/0,y=null,T=0;for(let S=0;S<200&&T<=o;S++){let I=this.grid.get(c*10007+u);if(I)for(let R of I){if(R._st===_||!R.alive||(R._st=_,l&&(R.type==="lamp"||R.type==="tree"||R.type==="pole")))continue;let w=Oc(t,e,i,n,s,a,R.minX,R.minY,R.minZ,R.maxX,R.maxY,R.maxZ,o);w<v&&(v=w,y=R)}if(v<=Math.min(m,p))break;m<p?(T=m,m+=g,c+=f):(T=p,p+=x,u+=d)}if(s<-1e-6){let S=(this.groundHeight(t,i)-e)/s;S>=0&&S<v&&S<=o&&(v=S,y={ground:!0})}return v<=o?{t:v,collider:y}:null}lineOfSight(t,e,i,n,s,a){let o=n-t,l=s-e,h=a-i,c=Math.hypot(o,l,h);if(c<.01)return!0;if(t<-60&&i<-60||n<-60&&a<-60)for(let f=1;f<8;f++){let d=f/8,g=t+o*d,x=i+h*d;if(e+l*d<ge(g,x)+.2)return!1}let u=this.raycast(t,e,i,o/c,l/c,h/c,c);return u?u.t>c-.5:!0}isWater(t,e){if(Math.abs(t)<=ne&&Math.abs(e)<=ne||Io(Sn,t,e)||Io(wn,t,e)||t>ne&&t<=580&&e>=-ne&&e<=0)return!1;for(let i of this.piers)if(t>=i.minX&&t<=i.maxX&&e>=i.minZ&&e<=i.maxZ)return!1;return!0}isRoad(t,e){if(Math.abs(t)>Re+Ze/2||Math.abs(e)>Re+Ze/2)return!1;let i=((t+Re)%he+he)%he,n=((e+Re)%he+he)%he,s=i<Ze/2||i>he-Ze/2,a=n<Ze/2||n>he-Ze/2;return s||a}groundHeight(t,e,i=.5){let n;if(this.isWater(t,e)){n=-4;for(let s of this.piers)t>=s.minX&&t<=s.maxX&&e>=s.minZ&&e<=s.maxZ&&(n=.4)}else this.isRoad(t,e)?n=ge(t,e):n=ge(t,e)+J;if(this._curb=n>ge(t,e)+.1&&!this.isRoad(t,e)&&n-ge(t,e)<J+.01?J:0,Math.abs(Lo(t,e))<=rr.half+.6){let s=ld(t,e);s<=i+1.6&&s>n&&(n=s,this._curb=0)}for(let s of this.ramps){let a=t-s.x,o=e-s.z,l=a*s.dx+o*s.dz,h=-a*s.dz+o*s.dx;if(l>=0&&l<=s.len&&Math.abs(h)<=s.w/2){let c=J+s.h*l/s.len;c>n&&(n=c,this._curb=0)}}return n}smoothGround(t,e,i){return this.groundHeight(t,e,i)-(this._curb||0)}nearestNode(t,e){let i=Gt(Math.round((t+Re)/he),0,Zt),n=Gt(Math.round((e+Re)/he),0,Zt);return{i,j:n}}nodePos(t,e){return{x:Wt(t),z:Wt(e)}}nearestRoadPoint(t,e){let i=Wt(Gt(Math.round((t+Re)/he),0,Zt)),n=Wt(Gt(Math.round((e+Re)/he),0,Zt)),s=Gt(t,-Re,Re),a=Gt(e,-Re,Re);return Math.abs(t-i)<Math.abs(e-n)?{x:i,z:a,axis:"z"}:{x:s,z:n,axis:"x"}}districtAt(t,e){if(Math.abs(Lo(t,e))<8)return"Solano Freeway";if(Io(Sn,t,e))return"Solano International";if(Io(wn,t,e))return"Airport Causeway";if(this.isWater(t,e))return"Port Solano Bay";let i=Math.floor((t+Re)/he),n=Math.floor((e+Re)/he);return i<0||n<0||i>=Zt||n>=Zt?t>Re?e<0?"Coral Beach":"The Docks":"Island Edge":iy[Qr(i,n)]}build(){let t=Yf();this.windowTex=t;let e=this.rnd,i=this.scene,n=new ui,s=new ui,a=new ui,o=new ui;this.props={bench:[],bin:[],hydrant:[],shelter:[]};let l=new ui,h=new ui,c=new ui,u=new ui,f=new ui,d=new ui,g=new ui,x=new ui,m=new ui,p=new ui,_=[n,s,a,o,l,h,c,u,f,d,g,x,m,p],v=M=>{for(let L of _)L.lift=M},y=(M,L,C,A)=>Math.max(ge(M,C),ge(L,C),ge(M,A),ge(L,A),ge((M+L)/2,(C+A)/2)),T=(M,L,C,A)=>Math.min(ge(M,C),ge(L,C),ge(M,A),ge(L,A),ge((M+L)/2,(C+A)/2));this.landmarks=[],this.trees=[],this.palms=[];let S=(M,L,C,A,F)=>this.addCollider({minX:M,maxX:L,minZ:C,maxZ:A,maxY:F+n.lift,minY:n.lift-3,type:"building"}),I=["#f4d6c6","#f7e7b4","#c9e4de","#f2c6d8","#d9d4f2","#fff1e0","#bfe3f2"],R=["#c8ccd2","#a9b4c2","#d6d1c4","#9fb1bd","#e0dcd2","#b7c2c9","#8d9aa6","#c2b49c"],w=["#7fa3c0","#6d8fb0","#8fb7c9","#5f7d99","#9ab0c4","#4f6f8f"],b=["#e8d8c0","#f0e6d2","#d6c4a8","#f3dfc1","#cfd8dc","#e7c9b0","#f6efe0"],k=["#8a3b2e","#6b4a3a","#4f5b66","#9a5a3c","#5c3d2e"],q=["#ff2e88","#20e3ff","#ffe03a","#9d4dff","#3dff8a","#ff7a1a"],B=M=>M[Math.floor(e()*M.length)],X=(M=24,L=25.6)=>({su:M,sv:L,ou:Math.floor(e()*8)/8,ov:Math.floor(e()*8)/8}),Q=["#b8322a","#1f6b4a","#24497a","#d9a21b","#e8e1d0","#7a2a4a","#2c2c2c"],$=(M,L,C,A)=>{let W=j("#ffffff"),xt=Z=>{let at=Math.floor(e()*4);return[at,0,at+Z/6,0,at+Z/6,1,at,1]},dt=L-M,N=A-C,V=4.4-.15;a.face([M,.15,A+.04],[dt,0,0],[0,V,0],W,xt(dt)),a.face([L,.15,C-.04],[-dt,0,0],[0,V,0],W,xt(dt)),a.face([L+.04,.15,A],[0,0,-N],[0,V,0],W,xt(N)),a.face([M-.04,.15,C],[0,0,N],[0,V,0],W,xt(N)),l.box(M-.25,L+.25,4.4,4.4+.35,C-.25,A+.25,j("#d8d2c6"));for(let Z=0;Z<4;Z++){if(e()<.45)continue;let at=j(B(Q)),kt=3.3,It=3.6,ut=1.6,ae=Z<2?dt:N,Kt=Math.max(1,Math.floor(ae/7));for(let Ie=0;Ie<Kt;Ie++){if(e()<.3)continue;let de=.6+Ie*ae/Kt,ye=(Ie+1)*ae/Kt-.6;Z===0&&l.box(M+de,M+ye,kt,It,A,A+ut,at),Z===1&&l.box(M+de,M+ye,kt,It,C-ut,C,at),Z===2&&l.box(L,L+ut,kt,It,C+de,C+ye,at),Z===3&&l.box(M-ut,M,kt,It,C+de,C+ye,at)}}},rt=(M,L,C,A,F,O)=>{let G=O==="glass",W=G?s:n,xt=j(B(G?w:R)),dt=X(G?18:24,G?22:25.6);if($(M,L,C,A),F>50&&e()<.7){let N=8+e()*6;n.box(M,L,0,N,C,A,j(B(R)),X());let V=Math.min(L-M,A-C)*(.12+e()*.12);if(W.box(M+V,L-V,N,F,C+V,A-V,xt,dt),e()<.5){let kt=V+(L-M)*.12;W.box(M+kt,L-kt,F,F+F*.12,C+kt,A-kt,xt,dt),F=F*1.12}S(M,L,C,A,F);let Z=(M+L)/2,at=(C+A)/2;l.box(Z-3,Z+3,F,F+3,at-3,at+3,j("#777")),e()<.5&&l.box(Z-.3,Z+.3,F+3,F+16+e()*10,at-.3,at+.3,j("#aaa"))}else{W.box(M,L,0,F,C,A,xt,dt),S(M,L,C,A,F),l.box(M,L,F,F+.8,C,C+.4,j("#888")),l.box(M,L,F,F+.8,A-.4,A,j("#888"));for(let N=0;N<2;N++){let V=M+2+e()*(L-M-5),Z=C+2+e()*(A-C-5);l.box(V,V+2,F,F+1.4,Z,Z+2,j("#9a9a9a"))}}if(F<70&&F>10&&e()<.3){let N=Math.floor(e()*6),V=N%3/3,Z=Math.floor(N/3)/2,at=[V,1-Z-.5,V+1/3,1-Z-.5,V+1/3,1-Z,V,1-Z],kt=Math.min(14,(L-M)*.8),It=kt/2,ut=F+3,ae=(M+L)/2,Kt=(C+A)/2,Ie=j("#ffffff");if(e()<.5){let de=e()<.5?A-1:C+1,ye=de>Kt?1:-1;o.face(ye>0?[ae-kt/2,ut,de+.06]:[ae+kt/2,ut,de-.06],[ye*kt,0,0],[0,It,0],Ie,at),l.box(ae-kt/2,ae+kt/2,ut,ut+It,de-.05*ye-.05,de-.05*ye+.05,j("#30343a"));for(let Ve of[ae-kt/3,ae+kt/3])l.box(Ve-.15,Ve+.15,F,ut,de-.15,de+.15,j("#4a4f55"))}else{let de=e()<.5?L-1:M+1,ye=de>ae?1:-1;o.face(ye>0?[de+.06,ut,Kt+kt/2]:[de-.06,ut,Kt-kt/2],[0,0,-ye*kt],[0,It,0],Ie,at),l.box(de-.05,de+.05,ut,ut+It,Kt-kt/2,Kt+kt/2,j("#30343a"));for(let Ve of[Kt-kt/3,Kt+kt/3])l.box(de-.15,de+.15,F,ut,Ve-.15,Ve+.15,j("#4a4f55"))}}if((O==="neon"||e()<.25)&&F<120){let N=j(B(q)),V=4+e()*Math.min(F-6,12),Z=Math.floor(e()*4),at=.25;Z===0&&f.box(M+2,L-2,V,V+.7,A,A+at,N),Z===1&&f.box(M+2,L-2,V,V+.7,C-at,C,N),Z===2&&f.box(L,L+at,V,V+.7,C+2,A-2,N),Z===3&&f.box(M-at,M,V,V+.7,C+2,A-2,N)}return F},K=(M,L,C,A)=>{let F=10+e()*5,O=9+e()*4,G=(M+L)/2+(e()-.5)*4,W=(C+A)/2+(e()-.5)*4,xt=G-F/2,dt=G+F/2,N=W-O/2,V=W+O/2,at=(e()<.35?2:1)*3.4,kt=j(B(b));v(y(xt,dt,N,V)),l.box(xt-.3,dt+.3,-8,J+.1,N-.3,V+.3,j("#8d8478")),n.box(xt,dt,J,at,N,V,kt,{su:F/2*8/2.2,sv:3.4*8,ou:0,ov:.25},!1);let It=F>O;if(l.roof(xt-.5,dt+.5,N-.5,V+.5,at,2+e()*1.2,j(B(k)),It),l.face([xt-.5,at,N-.5],[dt-xt+1,0,0],[0,0,V-N+1],j("#555")),S(xt,dt,N,V,at+2),l.box(G-.6,G+.6,J,2.3,V,V+.08,j("#5a3a28")),e()<.3){let ut=Gt(G-3,M+1,L-7),ae=Gt(N-7,C+1,A-5);ae+4<N-.5&&g.plane(ut,ut+6,ae,ae+4,J+.03,j("#3fc6e0"))}e()<.8&&this.trees.push({x:M+2.5,z:C+2.5,s:.8+e()*.6}),e()<.5&&this.trees.push({x:L-2.5,z:A-2.5,s:.8+e()*.6}),v(0)},pt=(M,L,C,A)=>{let F=9+e()*6,O=j(B(["#8c7b6b","#6f7d86","#9b8e74","#7d6b5d","#5f6b72"]));n.box(M,L,0,F,C,A,O,{su:60,sv:60,ou:.01,ov:.01}),l.roof(M,L,C,A,F,2.5,j("#6a6a6a"),L-M>A-C),S(M,L,C,A,F+2);let G=(M+L)/2;l.box(G-3,G+3,0,5,A,A+.1,j("#3d4247"))},St=(M,L,C,A)=>{let F=["#b03a2e","#2e6db0","#2eb05a","#d4a020","#6b6b6b","#c4552b"];for(let O=M;O+12.5<L;O+=13.5)for(let G=C;G+2.6<A;G+=3.6){if(e()<.3)continue;let W=1+Math.floor(e()*3);for(let xt=0;xt<W;xt++)l.box(O,O+12,J+xt*2.6,J+(xt+1)*2.6,G,G+2.5,j(B(F)));this.addCollider({minX:O,maxX:O+12,minZ:G,maxZ:G+2.5,maxY:J+W*2.6,type:"container"})}},wt=["#b0624a","#9a5040","#c07a5a","#8a4a3a","#a86a50","#7d5a4a"],Vt=(M,L,C,A)=>{let F=3+Math.floor(e()*2),O=F*3.2+.6;x.box(M,L,0,O,C,A,j(B(wt)),{su:22,sv:25.6,ou:Math.floor(e()*8)/8,ov:0}),S(M,L,C,A,O),l.box(M-.15,L+.15,O,O+.6,C-.15,A+.15,j("#6b5a50"));let G=Math.floor(e()*4),W=j("#2a2c2e");for(let xt=1;xt<F;xt++){let dt=xt*3.2,N=e()<.5?.3:.6;if(G<2){let V=G===0?A:C-1.2,Z=M+(L-M)*N;l.box(Z-3,Z+3,dt,dt+.1,V,V+1.2,W),l.box(Z-3,Z+3,dt+.95,dt+1,V+(G===0?1.15:0),V+(G===0?1.2:.05),W),l.box(Z+2.95,Z+3,dt-3.2,dt+1,V+.55,V+.65,W)}else{let V=G===2?L:M-1.2,Z=C+(A-C)*N;l.box(V,V+1.2,dt,dt+.1,Z-3,Z+3,W),l.box(V+(G===2?1.15:0),V+(G===2?1.2:.05),dt+.95,dt+1,Z-3,Z+3,W),l.box(V+.55,V+.65,dt-3.2,dt+1,Z+2.95,Z+3,W)}}if(e()<.6){let xt=M+3+e()*(L-M-6),dt=C+3+e()*(A-C-6);for(let[N,V]of[[-1,-1],[1,-1],[-1,1],[1,1]])l.box(xt+N*.9-.08,xt+N*.9+.08,O,O+2.2,dt+V*.9-.08,dt+V*.9+.08,j("#3a3330"));this.landmarks.push({kind:"tank",x:xt,y:O+2.2+x.lift,z:dt})}e()<.35&&$(M,L,C,A)},ve=(M,L,C,A)=>{let F=8+e()*3,O=8+e()*2,G=(M+L)/2+(e()-.5)*3,W=(C+A)/2+(e()-.5)*3,xt=j(B(["#a89a7c","#8c9a8a","#b8a58a","#9a8a90","#a0a8b0"]));n.box(G-F/2,G+F/2,J,3.4,W-O/2,W+O/2,xt,{su:F*1.8,sv:27.2,ou:0,ov:.25},!1),l.roof(G-F/2-.4,G+F/2+.4,W-O/2-.4,W+O/2+.4,3.4,1.4,j("#55504a"),F>O),S(G-F/2,G+F/2,W-O/2,W+O/2,5),et(M+.5,L-.5,C+.5,A-.5)},et=(M,L,C,A,F=1)=>{let G=j("#ffffff"),W=(dt,N,V,Z)=>{let at=Math.hypot(V-dt,Z-N);p.face([dt,J,N],[V-dt,0,Z-N],[0,1.9,0],G,[0,0,at/2,0,at/2,1,0,1]),p.face([V,J,Z],[dt-V,0,N-Z],[0,1.9,0],G,[0,0,at/2,0,at/2,1,0,1]),this.addCollider({minX:Math.min(dt,V)-.05,maxX:Math.max(dt,V)+.05,minZ:Math.min(N,Z)-.05,maxZ:Math.max(N,Z)+.05,maxY:1.9+.2,type:"fence"})},xt=(M+L)/2;F===1?(W(M,A,xt-2,A),W(xt+2,A,L,A)):W(M,A,L,A),W(L,A,L,C),W(L,C,M,C),W(M,C,M,A)},yt=(M,L,C)=>{let O=Math.cos(C),G=Math.sin(C),W=M-(Math.abs(O)*1.8+Math.abs(G)*4.4)/2,xt=M+(Math.abs(O)*1.8+Math.abs(G)*4.4)/2,dt=L-(Math.abs(G)*1.8+Math.abs(O)*4.4)/2,N=L+(Math.abs(G)*1.8+Math.abs(O)*4.4)/2;l.box(W,xt,J+.1,J+.75,dt,N,j(B(["#5a3a2a","#3a3a3a","#6a5a3a"]))),l.box(W+.3,xt-.3,J+.75,J+1.3,dt+.5,N-.8,j("#2a2624")),this.addCollider({minX:W,maxX:xt,minZ:dt,maxZ:N,maxY:J+1.3,type:"prop"})},Ft=["#f4f1ea","#ece6dc","#f7f7f5","#e6e0d4","#d9d4cc"],gt=(M,L,C,A,F)=>{let O=L-M,G=A-C,W=(M+L)/2,xt=(C+A)/2,dt=j("#2f5a2a"),N=2.2,V=(je,hi,Ci,Pi)=>{v(0),l.terrainSlab(je,hi,Ci,Pi,N,dt),this.addCollider({minX:je,maxX:hi,minZ:Ci,maxZ:Pi,maxY:N+y(je,hi,Ci,Pi),minY:T(je,hi,Ci,Pi)-3,type:"fence"})};V(M,W-4,A-.8,A),V(W+4,L,A-.8,A),V(M,L,C,C+.8),V(M,M+.8,C,A),V(L-.8,L,C,A),v(y(M+3,L-3,C+3,A-3)),l.box(M+3,L-3,-16,J+.2,C+3,A-3,j("#cfc6b6"));let Z=j(B(Ft)),at=M+8,kt=M+8+O*.5,It=C+7,ut=C+7+G*.42;l.box(at,kt,J,4.2,It,ut,Z),m.box(at+.6,kt-.6,J,4,ut,ut+.06,j("#ffffff"),{su:4,sv:4,ou:0,ov:0},!1);let ae=at+O*.18,Kt=Math.min(L-6,ae+O*.5),Ie=It-1,de=ut+3;l.box(ae,Kt,4.2,7.6,Ie,de,Z),m.box(ae+.6,Kt-.6,4.4,7.4,de,de+.06,j("#ffffff"),{su:4,sv:4,ou:0,ov:0},!1),l.box(ae-.8,Kt+.8,7.6,7.85,Ie-.8,de+1.6,j("#e8e4dc")),l.box(at-.6,kt+.6,4.2,4.4,ut,ut+2.4,j("#e8e4dc")),S(at,kt,It,ut,4.4),S(ae,Kt,Ie,de,7.9);let ye=L-16,Ve=C+7;l.box(ye,ye+9,J,3.4,Ve,Ve+7,Z),l.box(ye+1,ye+8,J,2.8,Ve+7,Ve+7.05,j("#3a3f45")),S(ye,ye+9,Ve,Ve+7,3.4),d.box(W-3,W+3,J-.1,J+.02,Ve+7,A-1,j("#9a9590")),this.parkedSpots.push({x:ye+4.5,z:Ve+11,h:0,types:[["sports",40],["suv",30],["muscle",20],["sedan",10]]});let be=at,si=ut+4;d.box(be-1.5,be+16,J,J+.25,si-1.5,si+8.5,j("#ffffff")),g.plane(be,be+14.5,si,si+7,J+.27,j("#36d0f0")),this.landmarks.push({kind:"poolLight",x:be+7,y:J+.3+g.lift,z:si+3.5});for(let je=0;je<4;je++)this.palms.push({x:M+3+e()*(O-6),z:C+2.5+je%2*(G-5),s:.9+e()*.4});for(let je=0;je<3;je++)l.box(be+2+je*3,be+3.2+je*3,J+.25,J+.6,si+7.6,si+9.4,j("#f2f2f2"));v(0)};for(let M=0;M<Zt;M++)for(let L=0;L<Zt;L++){let C=ii(M,L),A=Qr(M,L),F=C.x0+Fn,O=C.x1-Fn,G=C.z0+Fn,W=C.z1-Fn,xt=j(A==="hood"||A==="court"?"#a49c90":"#bdb8ae");h.terrainSlab(C.x0,C.x1,C.z0,C.z0+Fn,J,xt),h.terrainSlab(C.x0,C.x1,C.z1-Fn,C.z1,J,xt),h.terrainSlab(C.x0,C.x0+Fn,G,W,J,xt),h.terrainSlab(C.x1-Fn,C.x1,G,W,J,xt);let dt=T(F,O,G,W);if(A==="park"){c.terrainPlane(F,O,G,W,J,j("#ffffff"),8),v(dt),h.plane(F,O,(G+W)/2-1.5,(G+W)/2+1.5,J+.02,j("#d8cfc0")),h.plane((F+O)/2-1.5,(F+O)/2+1.5,G,W,J+.02,j("#d8cfc0"));let N=e()<.5?F+6:(F+O)/2+6,V=e()<.5?G+6:(G+W)/2+6;g.plane(N,N+14,V,V+12,J+.03,j("#3a8fb0"));let Z=(F+O)/2,at=(G+W)/2;l.box(Z-3,Z+3,J,J+.7,at-3,at+3,j("#cfcac0")),g.plane(Z-2.6,Z+2.6,at-2.6,at+2.6,J+.72,j("#58c0e0")),l.box(Z-.4,Z+.4,J,J+2.5,at-.4,at+.4,j("#cfcac0")),this.addCollider({minX:Z-3,maxX:Z+3,minZ:at-3,maxZ:at+3,maxY:J+.9+dt,type:"prop"}),v(0);for(let kt=0;kt<18;kt++){let It=F+2+e()*(O-F-4),ut=G+2+e()*(W-G-4);Math.abs(It-Z)<3||Math.abs(ut-at)<3||It>N-1&&It<N+15&&ut>V-1&&ut<V+13||this.trees.push({x:It,z:ut,s:1+e()*.8})}}else if(A==="parking"){h.plane(F,O,G,W,J+.01,j("#7d7d80"));for(let N=0;N<3;N++){let V=G+9+N*17;for(let Z=0;Z<9;Z++){let at=F+4+Z*5.6;l.box(at-2.5,at-2.4,J+.02,J+.03,V-3,V+3,j("#eee")),e()<.55&&this.parkedSpots.push({x:at,z:V,h:N%2?0:Math.PI})}}}else if(A==="rich")c.terrainPlane(F,O,G,W,J+.005,j("#ffffff"),8),gt(F,O,G,W);else if(A==="observatory"){c.terrainPlane(F,O,G,W,J+.005,j("#ffffff"),8),v(y(F+6,O-6,G+6,W-6));let N=(F+O)/2,V=(G+W)/2-4;l.box(F+6,O-6,-14,J+.3,G+6,W-6,j("#d9d2c4")),l.box(N-16,N+16,J+.3,9,V-8,V+8,j("#f2eee6"));for(let Z=-14;Z<=14;Z+=4)l.box(N+Z-.5,N+Z+.5,J+.3,9,V+8,V+8.6,j("#e6e0d4"));S(N-16,N+16,V-8,V+8,9),l.box(N-5,N+5,9,14,V-5,V+5,j("#ece6da")),S(N-5,N+5,V-5,V+5,14),this.landmarks.push({kind:"dome",x:N,y:14+l.lift,z:V,r:6.4}),this.landmarks.push({kind:"dome",x:N-13,y:9+l.lift,z:V,r:3}),this.landmarks.push({kind:"dome",x:N+13,y:9+l.lift,z:V,r:3});for(let Z=0;Z<6;Z++)this.palms.push({x:F+4+Z*10,z:W-4,s:1.1});v(0),this.observatory={x:N,z:C.z1+5}}else if(A==="hood"||A==="court"){h.terrainPlane(F,O,G,W,J+.005,j("#8d8478"));let N=(F+O)/2,V=(G+W)/2;if(A==="court"){l.box(F+6,O-6,J,J+.03,G+10,W-10,j("#3c6e8f")),l.box(F+10,O-10,J+.03,J+.05,G+14,W-14,j("#b5543a")),l.box(N-.1,N+.1,J+.05,J+.06,G+14,W-14,j("#ffffff"));for(let Z of[G+13,W-13]){let at=Z<V?1:-1;l.box(N-.12,N+.12,J,3.9,Z-.12,Z+.12,j("#222")),l.box(N-.9,N+.9,3,4.1,Z+at*.6-.04,Z+at*.6+.04,j("#f2f2f2")),l.box(N-.25,N+.25,3.05,3.1,Z+at*.75,Z+at*1.2,j("#ff5a1a")),this.addCollider({minX:N-.2,maxX:N+.2,minZ:Z-.2,maxZ:Z+.2,maxY:4,type:"pole"})}et(F+5,O-5,G+9,W-9);for(let Z=0;Z<5;Z++)this.trees.push({x:F+2+Z*12,z:G+3,s:.9});this.landmarks.push({kind:"mural",x:F+2,z:W-2})}else{let Z=[[F,N-1,G,V-1],[N+1,O,G,V-1],[F,N-1,V+1,W],[N+1,O,V+1,W]];for(let[at,kt,It,ut]of Z){let ae=e();ae<.5?Vt(at+1,kt-1,It+1,ut-1):ae<.8?ve(at,kt,It,ut):(u.plane(at+1,kt-1,It+1,ut-1,J+.02,j("#7a6a55"),10),yt(at+8,It+9,e()*3),e()<.6&&yt(kt-8,ut-9,e()*3),et(at+.5,kt-.5,It+.5,ut-.5),this.landmarks.push({kind:"barrel",x:(at+kt)/2,z:(It+ut)/2}))}}for(let Z=C.x0+12;Z<C.x1-6;Z+=30)e()<.5&&this.trees.push({x:Z,z:C.z1-1.1,s:.7,street:!0})}else if(A==="plaza"){h.plane(F,O,G,W,J+.01,j("#d9cdb8"));for(let Z=0;Z<6;Z++)h.plane(F+Z*9.4,F+Z*9.4+.6,G,W,J+.015,j("#a99880"));let N=(F+O)/2,V=(G+W)/2;l.box(N-9,N+9,J,J+.8,V-9,V+9,j("#cfc8bb")),g.plane(N-8.4,N+8.4,V-8.4,V+8.4,J+.75,j("#4fc6e8")),l.box(N-1.2,N+1.2,J,J+4.5,V-1.2,V+1.2,j("#bfb6a6")),this.addCollider({minX:N-9,maxX:N+9,minZ:V-9,maxZ:V+9,maxY:J+1,type:"prop"}),this.landmarks.push({kind:"statue",x:N,y:J+4.5,z:V}),this.landmarks.push({kind:"jets",x:N,y:J+.8,z:V});for(let[Z,at]of[[F+4,G+4],[O-4,G+4],[F+4,W-4],[O-4,W-4],[N,G+4],[N,W-4],[F+4,V],[O-4,V]])this.palms.push({x:Z,z:at,s:1.15});for(let[Z,at,kt]of[[N-13,V,Math.PI/2],[N+13,V,-Math.PI/2],[N,V-13,0],[N,V+13,Math.PI]])this.props.bench.push({x:Z,z:at,h:kt})}else if(A==="arena"){h.plane(F,O,G,W,J+.005,j("#a8a49c"));let N=(F+O)/2,V=(G+W)/2;this.landmarks.push({kind:"arena",x:N,z:V,r:25}),this.addCollider({minX:N-22,maxX:N+22,minZ:V-22,maxZ:V+22,maxY:22,type:"building"}),this.addCollider({minX:N-25,maxX:N+25,minZ:V-12,maxZ:V+12,maxY:22,type:"building"}),this.addCollider({minX:N-12,maxX:N+12,minZ:V-25,maxZ:V+25,maxY:22,type:"building"})}else{if(A==="residential"?c.terrainPlane(F,O,G,W,J+.005,j("#ffffff"),8):h.terrainPlane(F,O,G,W,J+.005,j("#a8a49c")),v(dt),A==="residential"){v(0);let N=(F+O)/2,V=(G+W)/2;K(F,N-1,G,V-1),K(N+1,O,G,V-1),K(F,N-1,V+1,W),K(N+1,O,V+1,W)}else if(A==="downtown")if(M===5&&L===5){let N=rt(F+4,O-4,G+4,W-4,190,"glass"),V=(F+O)/2,Z=(G+W)/2;l.box(V-.6,V+.6,N,N+45,Z-.6,Z+.6,j("#d0d0d0")),f.box(V-1,V+1,N+44,N+46,Z-1,Z+1,j("#ff2040"))}else if(e()<.35)rt(F+1,O-1,G+1,W-1,70+e()*90,e()<.5?"glass":"office");else{let N=(F+O)/2,V=(G+W)/2;rt(F,N-2,G,V-2,30+e()*100,e()<.5?"glass":"neon"),rt(N+2,O,G,V-2,30+e()*100,e()<.5?"glass":"office"),rt(F,N-2,V+2,W,30+e()*100,e()<.5?"office":"neon"),rt(N+2,O,V+2,W,30+e()*100,"glass")}else if(A==="midtown"){let N=(F+O)/2,V=(G+W)/2;e()<.5?(rt(F,O,G,V-2,12+e()*30,e()<.3?"neon":"office"),rt(F,N-2,V+2,W,10+e()*25,"office"),rt(N+2,O,V+2,W,10+e()*25,e()<.3?"neon":"office")):(rt(F,N-2,G,W,14+e()*35,"office"),rt(N+2,O,G,V-2,10+e()*25,"neon"),rt(N+2,O,V+2,W,10+e()*30,"office"))}else if(A==="beach"){let N=(F+O)/2,V=j(B(I)),Z=14+e()*28;if(n.box(F,N+6,0,Z,G+4,W-4,V,X(20,24)),$(F,N+6,G+4,W-4),S(F,N+6,G+4,W-4,Z),l.box(F,N+6,Z,Z+1,G+4,W-4,j("#fff")),e()<.6){let at=j(B(q));f.box(N+6,N+6.25,Z-6,Z-4,G+8,W-8,at)}u.plane(N+8,O,G,W,J+.01,j("#ffffff"),10),g.plane(N+10,N+20,G+10,G+22,J+.04,j("#3fd0e8"));for(let at=0;at<6;at++)this.palms.push({x:N+9+e()*(O-N-10),z:G+2+e()*(W-G-4),s:.9+e()*.5})}else if(A==="industrial"){let N=(G+W)/2;e()<.5?(pt(F+2,O-2,G+2,N+6),St(F+2,O-2,N+10,W-1)):(St(F+1,O-1,G+1,N-8),pt(F+4,O-4,N-4,W-3))}v(0)}if(A==="downtown"||A==="midtown"||A==="beach"||A==="hood")for(let[V,Z]of[[0,30],[1,48],[2,30],[3,48]]){let at=e(),kt=A==="hood"?at<.5?"bin":"hydrant":at<.35?"bench":at<.65?"bin":at<.85?"hydrant":"shelter",It,ut,ae;V===0?(It=C.x0+Z,ut=C.z0+1,ae=Math.PI):V===1?(It=C.x0+Z,ut=C.z1-1,ae=0):V===2?(It=C.x0+1,ut=C.z0+Z,ae=-Math.PI/2):(It=C.x1-1,ut=C.z0+Z,ae=Math.PI/2),this.props[kt].push({x:It,z:ut,h:ae})}if(A==="residential"||A==="midtown")for(let N=C.x0+8;N<C.x1-6;N+=16)e()<.6&&this.trees.push({x:N,z:C.z0+1.1,s:.7+e()*.3,street:!0}),e()<.6&&this.trees.push({x:N,z:C.z1-1.1,s:.7+e()*.3,street:!0});if(A==="rich"||A==="beach"||A==="downtown")for(let N=C.z0+8;N<C.z1-6;N+=A==="downtown"?24:14)this.palms.push({x:C.x0+1.1,z:N,s:.85+e()*.3,street:!0}),A==="rich"&&this.palms.push({x:C.x1-1.1,z:N+5,s:.85+e()*.3,street:!0})}let Ot=-Re-Ze/2,Xt=Re+Ze/2;h.box(-ne,ne,-3,J,-ne,Ot,j("#8fa070"),null),h.box(-ne,ne,-3,J,Xt,ne,j("#8fa070"),null),h.box(-ne,Ot,-3,J,Ot,Xt,j("#8fa070"),null),h.box(Xt,ne,-3,J,Ot,Xt,j("#c9b98a"),null),c.plane(-ne,ne,-ne,Ot,J+.01,j("#ffffff"),8),c.plane(-ne,ne,Xt,ne,J+.01,j("#ffffff"),8),c.plane(-ne,Ot,Ot,Xt,J+.01,j("#ffffff"),8),u.plane(Xt,ne,Ot,Xt,J+.01,j("#ffffff"),10),h.box(ne,580,-4,J,-ne,0,j("#c9b98a"),null),u.plane(ne,580,-ne,0,J+.01,j("#ffffff"),10);for(let M=0;M<40;M++)this.palms.push({x:Xt+4+e()*(575-Xt-4),z:-ne+10+e()*(ne-20),s:.9+e()*.6});for(let M=0;M<120;M++){let L=Math.floor(e()*3),C,A;L===0?(C=-ne+4+e()*(2*ne-8),A=-ne+4+e()*26):L===1?(C=-ne+4+e()*(ne*2-100),A=ne-4-e()*26):(C=-ne+4+e()*26,A=-ne+4+e()*(2*ne-8)),this.trees.push({x:C,z:A,s:1+e()*.8})}for(let M of[100,180,260,340,420]){let L={minX:ne-2,maxX:640,minZ:M-8,maxZ:M+8};this.piers.push(L),d.box(L.minX,L.maxX,-3,.4,L.minZ,L.maxZ,j("#ffffff"),null);for(let C=L.minX+6;C<L.maxX;C+=12)l.box(C-.4,C+.4,-3,1.2,L.minZ-.4,L.minZ+.4,j("#5a4632")),l.box(C-.4,C+.4,-3,1.2,L.maxZ-.4,L.maxZ+.4,j("#5a4632"))}for(let M of[140,300])l.box(594,595,0,30,M-1,M+1,j("#d4a020")),l.box(605,606,0,30,M-1,M+1,j("#d4a020")),l.box(570,620,30,33,M-1.5,M+1.5,j("#d4a020"));let Yt=(M,L,C,A,F,O,G,W)=>{let xt={x:M,z:L,dx:C,dz:A,len:F,w:O,h:G};this.ramps.push(xt);let dt=-A,N=C,V=[M+dt*O/2,J,L+N*O/2],Z=[M-dt*O/2,J,L-N*O/2],at=M+C*F,kt=L+A*F,It=[at-dt*O/2,J+G,kt-N*O/2],ut=[at+dt*O/2,J+G,kt+N*O/2],ae=[at-dt*O/2,0,kt-N*O/2],Kt=[at+dt*O/2,0,kt+N*O/2],Ie=j("#d6c34a"),de=j("#555");l.tri(V,Z,It,Ie),l.tri(V,It,ut,Ie),l.tri(Z,ae,It,de),l.tri(V,ut,Kt,de),l.tri(It,ae,Kt,de),l.tri(It,Kt,ut,de),this.stuntJumps.push({x:at,z:kt,dx:C,dz:A,done:!1,label:W})};{let M=ii(5,0);Yt(M.x0+8,M.z1-12,1,0,14,6,3.2,"Park Hop");let L=ii(7,9);Yt(L.x0+12,(L.z0+L.z1)/2+12,1,0,14,6,3.2,"Fountain Flyer"),Yt(530,-300,1,0,16,7,4,"Ocean Launch"),Yt(548,-120,0,1,14,6,3,"Beach Bump");let C=ii(9,1);Yt(C.x0+10,C.z1-14,1,0,14,6,3.4,"Rooftop Peek");let A=ii(4,6);Yt((A.x0+A.x1)/2-8,A.z0+8,0,1,14,6,3,"Midtown Leap")}let se=(M,L,C)=>{let A=ii(M,L),F=(A.x0+A.x1)/2,O=(A.z0+A.z1)/2;return C==="s"?{x:F,z:A.z1-2,rx:F,rz:A.z1+5}:C==="n"?{x:F,z:A.z0+2,rx:F,rz:A.z0-5}:C==="e"?{x:A.x1-2,z:O,rx:A.x1+5,rz:O}:{x:A.x0+2,z:O,rx:A.x0-5,rz:O}};this.locations={ines:{...se(1,6,"e"),name:"Ines' Garage",color:"#ff9f1a",icon:"I"},dex:{...se(10,8,"w"),name:"Dex (Docks)",color:"#ff9f1a",icon:"D"},safehouse:{...se(2,7,"n"),name:"Safehouse",color:"#3ddc84",icon:"H"},hospital:{...se(7,2,"s"),name:"Solano General",color:"#ff4d6d",icon:"+"},police:{...se(5,8,"n"),name:"Police HQ",color:"#4d8dff",icon:"P"},gunshop:{...se(8,6,"w"),name:"Iron & Lead",color:"#e0e0e0",icon:"G"},respray:{...se(3,4,"s"),name:"Fresh Coat Respray",color:"#c77dff",icon:"R"},gunshop2:{...se(11,2,"w"),name:"Iron & Lead",color:"#e0e0e0",icon:"G"},respray2:{...se(9,10,"n"),name:"Fresh Coat Respray",color:"#c77dff",icon:"R"}};for(let M of["respray","respray2"]){let L=this.locations[M];l.box(L.x-4,L.x+4,J,J+.03,L.z-1.5,L.z+1.5,j("#c77dff"))}let ht=new ui;this.buildFreeway(ht,l,f),this.trees=this.trees.filter(M=>Math.abs(Lo(M.x,M.z))>10),this.palms=this.palms.filter(M=>Math.abs(Lo(M.x,M.z))>10);let lt={minX:576,maxX:700,minZ:-262,maxZ:-238};this.piers.push(lt),d.box(lt.minX,lt.maxX,-3,.4,lt.minZ,lt.maxZ,j("#ffffff"),null);for(let M=lt.minX+6;M<lt.maxX;M+=12)for(let L of[lt.minZ,lt.maxZ])l.box(M-.4,M+.4,-3,1.2,L-.4,L+.4,j("#5a4632"));for(let M=lt.minX+4;M<lt.maxX;M+=3)for(let L of[lt.minZ+.2,lt.maxZ-.2])l.box(M-.06,M+.06,.4,1.4,L-.06,L+.06,j("#e8e2d6"));this.addCollider({minX:lt.minX,maxX:lt.maxX,minZ:lt.minZ-.3,maxZ:lt.minZ+.3,maxY:1.5,minY:0,type:"fence"}),this.addCollider({minX:lt.minX,maxX:lt.maxX,minZ:lt.maxZ-.3,maxZ:lt.maxZ+.3,maxY:1.5,minY:0,type:"fence"}),this.landmarks.push({kind:"ferris",x:662,z:-250}),this.addCollider({minX:657,maxX:667,minZ:-262,maxZ:-238,maxY:50,type:"building"}),this.landmarks.push({kind:"lighthouse",x:566,z:-498}),this.buildAirport({walk:h,grass:c,plain:l,gls:s,neon:f,wood:d}),this.addCollider({minX:562,maxX:570,minZ:-502,maxZ:-494,maxY:34,type:"building"});let U=xi(555);for(let M=0;M<20;M++){let L,C,A=0;do L=-Re+U()*Zt*he,C=-Re+U()*Zt*he,A++;while(A<50&&(this.isRoad(L,C)||this.query(L,C,1.5).length));this.packages.push({x:L,z:C,taken:!1})}for(let M=0;M<Zt;M++)for(let L=0;L<Zt;L++){let C=ii(M,L);for(let A=C.x0+10;A<C.x1-5;A+=26)this.lamps.push({x:A,z:C.z0+.6,dir:Math.PI}),this.lamps.push({x:A,z:C.z1-.6,dir:0});for(let A=C.z0+10;A<C.z1-5;A+=26)this.lamps.push({x:C.x0+.6,z:A,dir:-Math.PI/2}),this.lamps.push({x:C.x1-.6,z:A,dir:Math.PI/2})}let Ht=M=>new te({map:M.map,vertexColors:!0,roughnessMap:M.rm,metalnessMap:M.rm,roughness:1,metalness:1,emissive:new bt("#ffffff"),emissiveMap:M.emissive,emissiveIntensity:0,envMapIntensity:1.2}),mt=Ht(Hc("office",1234)),Lt=Ht(Hc("glass",4321)),Mt=td(),Jt=new te({map:Mt.map,roughnessMap:Mt.rm,metalnessMap:Mt.rm,roughness:1,metalness:1,emissive:new bt("#ffffff"),emissiveMap:Mt.emissive,emissiveIntensity:.3});this.buildingMats=[mt,Lt],this.shopMat=Jt;let Dt=mt;this.buildingMat=Dt;let z=new te({vertexColors:!0,roughness:.75,metalness:.05}),E=$f(),Y=new te({vertexColors:!0,map:E,roughness:.92});this.walkMat=Y;let it=new te({map:Jf(),roughness:1}),ft=new te({map:Kf(),roughness:1,color:"#d9c7a0"}),nt=new te({map:jf(),roughness:.85}),Bt=new oe({vertexColors:!0});this.neonMat=Bt;let Tt=new te({vertexColors:!0,roughness:.05,metalness:.1,emissive:"#06303c"}),zt=(M,L)=>{for(let C=0;C<M.count;C++)M.uv[C*2]=M.pos[C*3]/L+M.pos[C*3+1]/L,M.uv[C*2+1]=M.pos[C*3+2]/L};zt(h,4),zt(d,3);let $t=(M,L,C=!0,A=!0)=>{if(!M.count)return null;let F=new Ct(M.build(),L);return F.castShadow=C,F.receiveShadow=A,F.matrixAutoUpdate=!1,F.updateMatrix(),i.add(F),F};$t(n,mt,!0,!0),$t(s,Lt,!0,!0),$t(a,Jt,!1,!0);let vt=id();this.adMat=new te({map:vt,emissiveMap:vt,emissive:new bt("#ffffff"),emissiveIntensity:.15,roughness:.5}),$t(o,this.adMat,!1,!1),this.buildProps(),this.buildMountains(),this.buildLandmarks();let Nt=rd();this.fwyMat=new te({map:Nt,roughness:.85}),$t(ht,this.fwyMat,!0,!0);let jt=nd();this.buildingMats.push(Ht(jt)),$t(x,this.buildingMats[this.buildingMats.length-1],!0,!0),$t(m,Lt,!1,!0);let Qt=sd();$t(p,new te({map:Qt,alphaTest:.4,side:ze,roughness:.5,metalness:.6}),!1,!0),$t(l,z,!0,!0),$t(h,Y,!1,!0),$t(c,it,!1,!0),$t(u,ft,!1,!0),$t(d,nt,!1,!0),$t(f,Bt,!1,!1),$t(g,Tt,!1,!0);let Ut=Zf(),fe=Zt*he+he;Ut.repeat.set(fe/he,fe/he),this.roadMat=new te({map:Ut,roughness:.88,metalness:0});let ie=new Ct(new qe(fe,fe),this.roadMat);ie.rotation.x=-Math.PI/2,ie.position.y=0,ie.receiveShadow=!0,i.add(ie);let _e=new qe(440,440,110,110);_e.rotateX(-Math.PI/2),_e.translate(-280,0,-280);{let M=_e.attributes.position,L=_e.attributes.uv;for(let C=0;C<M.count;C++){let A=M.getX(C),F=M.getZ(C);M.setY(C,ge(A,F)+.012),L.setXY(C,(A+520)/1040,(520-F)/1040)}_e.computeVertexNormals()}let H=new Ct(_e,this.roadMat);H.receiveShadow=!0,i.add(H),this.seaNormal=ed(),this.seaNormal.repeat.set(220,220);let Et=new Ct(new qe(6e3,6e3),new te({color:"#0a4a5e",roughness:.12,metalness:.05,normalMap:this.seaNormal,normalScale:new st(.7,.7),transparent:!0,opacity:.95,envMapIntensity:.75}));Et.rotation.x=-Math.PI/2,Et.position.y=fi,i.add(Et),this.sea=Et;let tt=new Ct(new qe(6e3,6e3),new te({color:"#2d4f50",roughness:1}));tt.rotation.x=-Math.PI/2,tt.position.y=-4,i.add(tt);let ot=new ee(.18,.28,3,6);ot.translate(0,1.5,0);let Rt=(M,L,C,A,F=0)=>{let O=new ns(M,F),G=O.attributes.position;for(let W=0;W<G.count;W++){let xt=1+Math.sin(G.getX(W)*5.1+G.getY(W)*3.7)*.08;G.setXYZ(W,G.getX(W)*xt,G.getY(W)*xt*.85,G.getZ(W)*xt)}return O.translate(L,C,A),O},Pt=Po([Rt(1.5,0,4.1,0,this.quality==="high"?1:0),Rt(1.1,.9,3.6,.4),Rt(1.15,-.7,3.7,-.6),Rt(1,.1,5,-.2)]);Pt.computeVertexNormals();let re=new te({color:"#5e4128",roughness:1}),ke=new te({color:"#ffffff",roughness:.85,flatShading:!0}),Ke=this.trees.length,Me=new Ye(ot,re,Ke),di=new Ye(Pt,ke,Ke),Oe=new ue,on=new Di,ln=new D,wi=new D,ps=new bt;this.trees.forEach((M,L)=>{on.setFromAxisAngle(new D(0,1,0),e()*6.28),ln.set(M.s,M.s,M.s),wi.set(M.x,this.groundHeight(M.x,M.z),M.z),Oe.compose(wi,on,ln),Me.setMatrixAt(L,Oe),di.setMatrixAt(L,Oe),ps.setHSL(.25+e()*.08,.45+e()*.2,.28+e()*.1),di.setColorAt(L,ps),this.addCollider({minX:M.x-.3*M.s,maxX:M.x+.3*M.s,minZ:M.z-.3*M.s,maxZ:M.z+.3*M.s,maxY:5*M.s+ge(M.x,M.z),type:"tree"})}),Me.castShadow=di.castShadow=!0,i.add(Me,di);let ms=ny(),fr=this.palms.length,En=new Ye(ms.trunk,new te({color:"#9a7d5c",roughness:.95}),fr),gs=new Ye(ms.crown,new te({map:ms.leafTex,alphaTest:.45,side:ze,roughness:.8}),fr);this.palms.forEach((M,L)=>{on.setFromAxisAngle(new D(0,1,0),e()*6.28),ln.set(M.s,M.s,M.s),wi.set(M.x,this.groundHeight(M.x,M.z),M.z),Oe.compose(wi,on,ln),En.setMatrixAt(L,Oe),gs.setMatrixAt(L,Oe),this.addCollider({minX:M.x-.3,maxX:M.x+.3,minZ:M.z-.3,maxZ:M.z+.3,maxY:7+ge(M.x,M.z),type:"tree"})}),En.castShadow=gs.castShadow=!0,i.add(En,gs);let Hn=new ee(.09,.12,6.5,6);Hn.translate(0,3.25,0);let dr=new _t(.12,.12,2);dr.translate(0,6.4,.9);let pr=new _t(.5,.18,.8);pr.translate(0,6.3,1.8);let fl=sy([Hn,dr]),mr=this.lamps.length;this.lampPoles=new Ye(fl,new te({color:"#3a4046",roughness:.5,metalness:.7}),mr),this.lampHeadMat=new oe({color:"#777"}),this.lampHeads=new Ye(pr,this.lampHeadMat,mr);let ra=Qf();this.glowTex=ra;let P=new qe(12,12);P.rotateX(-Math.PI/2),this.lightPoolMat=new oe({map:ra,color:"#ffcf8a",transparent:!0,opacity:0,blending:Xe,depthWrite:!1}),this.lightPools=new Ye(P,this.lightPoolMat,mr),this.lamps.forEach((M,L)=>{on.setFromAxisAngle(new D(0,1,0),M.dir),ln.set(1,1,1),wi.set(M.x,this.groundHeight(M.x,M.z),M.z),Oe.compose(wi,on,ln),this.lampPoles.setMatrixAt(L,Oe),this.lampHeads.setMatrixAt(L,Oe);let C=M.x+Math.sin(M.dir)*2.2,A=M.z+Math.cos(M.dir)*2.2;Oe.makeTranslation(C,ge(C,A)+.05,A),this.lightPools.setMatrixAt(L,Oe),M.index=L,M.collider=this.addCollider({minX:M.x-.15,maxX:M.x+.15,minZ:M.z-.15,maxZ:M.z+.15,maxY:6.5+ge(M.x,M.z),type:"lamp",lamp:M})}),this.lampPoles.castShadow=!0,this.lightPools.renderOrder=2,i.add(this.lampPoles,this.lampHeads,this.lightPools),this.buildMapCanvas()}knockLamp(t,e,i){if(!t.collider.alive)return;t.collider.alive=!1;let n=new ue,s=new Di().setFromEuler(new Ti(0,0,0)),a=new D(i,0,-e).normalize();s.setFromAxisAngle(a,Math.PI/2-.15),s.multiply(new Di().setFromAxisAngle(new D(0,1,0),t.dir)),n.compose(new D(t.x,this.groundHeight(t.x,t.z),t.z),s,new D(1,1,1)),this.lampPoles.setMatrixAt(t.index,n),this.lampPoles.instanceMatrix.needsUpdate=!0,this.lampHeads.setMatrixAt(t.index,n),this.lampHeads.instanceMatrix.needsUpdate=!0,n.makeScale(0,0,0),this.lightPools.setMatrixAt(t.index,n),this.lightPools.instanceMatrix.needsUpdate=!0}buildFreeway(t,e,i){let{D:n,R:s,half:a}=rr,o=n-s,l=[],h=(_,v,y,T)=>{let S=Math.hypot(y-_,T-v),I=Math.ceil(S/3);for(let R=0;R<I;R++)l.push([_+(y-_)*R/I,v+(T-v)*R/I])},c=(_,v,y,T)=>{let S=Math.ceil(Math.abs(T-y)*s/3);for(let I=0;I<S;I++){let R=y+(T-y)*I/S;l.push([_+Math.cos(R)*s,v+Math.sin(R)*s])}};h(-o,-n,o,-n),c(o,-o,-Math.PI/2,0),h(n,-o,n,o),c(o,o,0,Math.PI/2),h(o,n,-o,n),c(-o,o,Math.PI/2,Math.PI),h(-n,o,-n,-o),c(-o,-o,Math.PI,Math.PI*1.5);let u=l.length,f=j("#b9b4aa"),d=j("#8f8a82"),g=j("#d6d1c6"),x=0,m=l.map(([_,v],y)=>{let[T,S]=l[(y+1)%u],[I,R]=l[(y-1+u)%u],w=T-I,b=S-R,k=Math.hypot(w,b);w/=k,b/=k;let q=b,B=-w;return q*_+B*v<0&&(q=-q,B=-B),{x:_,z:v,y:ld(_,v),ox:q,oz:B}}),p=t.count;for(let _=0;_<=u;_++){let v=m[_%u];if(_>0){let y=m[_-1];x+=Math.hypot(v.x-y.x,v.z-y.z)}for(let y of[-1,1])t.pos.push(v.x+v.ox*a*y,v.y,v.z+v.oz*a*y),t.nor.push(0,1,0),t.col.push(1,1,1),t.uv.push(y<0?0:1,x/36);if(_>0){let y=p+(_-1)*2;t.idx.push(y,y+2,y+1,y+1,y+2,y+3)}}for(let _=0;_<u;_++){let v=m[_],y=m[(_+1)%u];for(let T of[-1,1]){let S=v.x+v.ox*a*T,I=v.z+v.oz*a*T,R=y.x+y.ox*a*T,w=y.z+y.oz*a*T,b=v.y<4.5,k=y.y<4.5,q=b?-.5:v.y-1.3,B=k?-.5:y.y-1.3,X=T>0?[[S,q,I],[R,B,w],[R,y.y,w],[S,v.y,I]]:[[R,B,w],[S,q,I],[S,v.y,I],[R,y.y,w]],Q=e.count;for(let gt of X)e.pos.push(gt[0],gt[1],gt[2]),e.nor.push(v.ox*T,0,v.oz*T),e.col.push(f.r,f.g,f.b),e.uv.push(.01,.01);if(e.idx.push(Q,Q+1,Q+2,Q,Q+2,Q+3),T<0&&v.y<1.2&&y.y<1.2||T>0&&v.y<1.2&&y.y<1.2&&v.z>0&&Math.abs(v.x)<18)continue;let $=a-.45,rt=v.x+v.ox*$*T,K=v.z+v.oz*$*T,pt=y.x+y.ox*$*T,St=y.z+y.oz*$*T,wt=e.count;for(let gt of[[rt,v.y,K],[pt,y.y,St],[pt,y.y+1.05,St],[rt,v.y+1.05,K]])e.pos.push(gt[0],gt[1],gt[2]),e.nor.push(-v.ox*T,0,-v.oz*T),e.col.push(g.r,g.g,g.b),e.uv.push(.01,.01);T>0?e.idx.push(wt,wt+2,wt+1,wt,wt+3,wt+2):e.idx.push(wt,wt+1,wt+2,wt,wt+2,wt+3);let Vt=e.count;for(let gt of[[rt,v.y+1.05,K],[pt,y.y+1.05,St],[y.x+y.ox*a*T,y.y+1.05,y.z+y.oz*a*T],[v.x+v.ox*a*T,v.y+1.05,v.z+v.oz*a*T]])e.pos.push(gt[0],gt[1],gt[2]),e.nor.push(0,1,0),e.col.push(g.r,g.g,g.b),e.uv.push(.01,.01);e.idx.push(Vt,Vt+2,Vt+1,Vt,Vt+3,Vt+2,Vt,Vt+1,Vt+2,Vt,Vt+2,Vt+3);let ve=Math.min(rt,pt,S,R),et=Math.max(rt,pt,S,R),yt=Math.min(K,St,I,w),Ft=Math.max(K,St,I,w);this.addCollider({minX:ve-.05,maxX:et+.05,minZ:yt-.05,maxZ:Ft+.05,minY:Math.min(v.y,y.y)-.4,maxY:Math.max(v.y,y.y)+1.05,type:"barrier"})}if(v.y>4.5&&y.y>4.5){let T=e.count;for(let S of[[v.x-v.ox*a,v.y-1.3,v.z-v.oz*a],[v.x+v.ox*a,v.y-1.3,v.z+v.oz*a],[y.x+y.ox*a,y.y-1.3,y.z+y.oz*a],[y.x-y.ox*a,y.y-1.3,y.z-y.oz*a]])e.pos.push(S[0],S[1],S[2]),e.nor.push(0,-1,0),e.col.push(d.r,d.g,d.b),e.uv.push(.01,.01);e.idx.push(T,T+1,T+2,T,T+2,T+3,T,T+2,T+1,T,T+3,T+2)}if(_%10===0&&v.y>4.5&&(e.box(v.x-1,v.x+1,-.5,v.y-1.2,v.z-1,v.z+1,d),this.addCollider({minX:v.x-1,maxX:v.x+1,minZ:v.z-1,maxZ:v.z+1,minY:-1,maxY:v.y-1.3,type:"building"})),_%14===7){let T=v.x+v.ox*(a-.2),S=v.z+v.oz*(a-.2);e.box(T-.1,T+.1,v.y+1,v.y+8,S-.1,S+.1,j("#4a4f55"));let I=v.x+v.ox*(a-2),R=v.z+v.oz*(a-2);e.box(Math.min(T,I)-.08,Math.max(T,I)+.08,v.y+7.9,v.y+8.05,Math.min(S,R)-.08,Math.max(S,R)+.08,j("#4a4f55")),i.box(I-.35,I+.35,v.y+7.75,v.y+7.9,R-.35,R+.35,j("#ffe6b8"))}}this.fwyPath=m}buildAirport({walk:t,grass:e,plain:i,gls:n,neon:s}){let a=Sn,o=wn;t.box(a.minX,a.maxX,-4,J,a.minZ,a.maxZ,j("#8fa070"),null),e.plane(a.minX,a.maxX,a.minZ,a.maxZ,J+.005,j("#ffffff"),8),t.box(o.minX,o.maxX,-4,J,o.minZ,o.maxZ,j("#9a958c"),null),i.box(o.minX+1,o.maxX-1,J,J+.01,o.minZ,o.maxZ,j("#36373b"));for(let c=o.minZ;c<o.maxZ;c+=6)i.box(-.1,.1,J+.01,J+.02,c,c+3,j("#e8c547"));for(let c of[o.minX,o.maxX-.4])i.box(c,c+.4,J,J+1,o.minZ,o.maxZ,j("#d6d1c6")),this.addCollider({minX:c,maxX:c+.4,minZ:o.minZ+12,maxZ:o.maxZ,maxY:1.2,type:"barrier"});let l=j("#37383c"),h=j("#a6a49c");i.box(-280,12,J,J+.01,590,600,l),t.plane(20,130,590,622,J+.01,j("#6e6e72"));for(let c=25;c<128;c+=5.5)for(let u of[600,614])i.box(c-.05,c+.05,J+.01,J+.02,u-3,u+3,j("#eee")),Math.random()<.6&&this.parkedSpots.push({x:c+2.7,z:u,h:u<607?Math.PI:0});n.box(-260,-40,J,15,602,622,j("#7fa3c0"),{su:18,sv:22,ou:0,ov:0}),i.box(-266,-34,15,16.2,597,627,j("#e8e8ea"));for(let c=-255;c<=-45;c+=15)i.box(c-.3,c+.3,J,15,597.5,598.1,j("#d8d8da"));this.addCollider({minX:-260,maxX:-40,minZ:602,maxZ:622,maxY:16,type:"building"}),this.landmarks.push({kind:"airsign",x:-150,y:16.2,z:597});for(let c of[-220,-160,-100])i.box(c-1.5,c+1.5,4,7,622,636,j("#c8c8cc")),this.addCollider({minX:c-1.5,maxX:c+1.5,minZ:622,maxZ:636,minY:3.6,maxY:7.2,type:"building"});t.plane(-300,130,626,682,J+.01,h),i.box(-370,370,J,J+.012,684,698,l);for(let c=-370;c<370;c+=10)i.box(c,c+6,J+.012,J+.02,690.8,691.2,j("#e8c547"));for(let c of[-300,0,300])i.box(c-7,c+7,J,J+.012,698,706,l);this.runway={minX:-370,maxX:370,minZ:705,maxZ:735},i.box(-345,-305,J,J+.3,622,662,j("#5a5a5e")),this.landmarks.push({kind:"helipad",x:-325,y:J+.31,z:642});for(let c of[160,215,270])i.box(c-24,c+24,J,3,600,650,j("#8e9296")),this.landmarks.push({kind:"hangar",x:c,z:625}),this.addCollider({minX:c-24,maxX:c+24,minZ:600,maxZ:650,maxY:24,type:"building"});this.landmarks.push({kind:"tower",x:95,z:640}),this.addCollider({minX:91,maxX:99,minZ:636,maxZ:644,maxY:46,type:"building"}),this.airLights=[];for(let c=-370;c<=370;c+=30)for(let u of[704,736])this.airLights.push({x:c,z:u});for(let c=1;c<=6;c++)for(let u of[-1,1])this.airLights.push({x:u*(370+c*12),z:720});this.planeSlots=[{type:"skylark",x:-240,z:650,h:0},{type:"skylark",x:-205,z:650,h:0},{type:"vortex",x:-160,z:654,h:0},{type:"albatross",x:-70,z:655,h:0},{type:"hornet",x:-325,z:642,h:Math.PI/2}],this.locations.airport={x:0,z:600,name:"Solano International",icon:"\u2708",color:"#9fd3ff"}}buildLandmarks(){let t=this.scene,e=()=>new Ji({color:"#16222c",metalness:.3,roughness:.05,envMapIntensity:1.6});if(this.runway){let o=this.runway,l=ad();l.repeat.set(1,(o.maxX-o.minX)/120);let h=new qe(o.maxZ-o.minZ,o.maxX-o.minX);h.rotateX(-Math.PI/2),h.rotateY(Math.PI/2);let c=new Ct(h,this.runwayMat=new te({map:l,roughness:.85}));c.position.set((o.minX+o.maxX)/2,J+.02,(o.minZ+o.maxZ)/2),c.receiveShadow=!0,t.add(c);let u=new te({color:"#ececec",roughness:.7});for(let x of[o.minX+6,o.maxX-18])for(let m=0;m<8;m++){let p=o.minZ+3+m*3.2,_=new Ct(new qe(12,1.6).rotateX(-Math.PI/2),u);_.position.set(x+6,J+.03,p),t.add(_)}let f=this.airLights;this.airLightMat=new oe({color:"#ffffff"});let d=new Ye(new _t(.5,.35,.5),this.airLightMat,f.length),g=new ue;f.forEach((x,m)=>{g.makeTranslation(x.x,J+.2,x.z),d.setMatrixAt(m,g)}),t.add(d)}let i=(o,l=.6,h=0,c={})=>new te({color:o,roughness:l,metalness:h,...c}),n=(o,l,h,c,u,f=!0)=>{let d=new Ct(o,l);return d.position.set(h,c,u),d.castShadow=f,d.receiveShadow=!0,t.add(d),d};this.animated=[];let s=i("#dfe3e8",.25,.85),a=i("#d9a93a",.25,1);for(let o of this.landmarks)if(o.kind==="dome")n(new De(o.r,28,14,0,Math.PI*2,0,Math.PI/2),s,o.x,o.y,o.z),o.r>5&&n(new _t(1.4,o.r*.95,o.r*2.05),i("#22262b",.5,.3),o.x,o.y+o.r*.45,o.z);else if(o.kind==="tank")n(new ee(1.4,1.4,2.6,14),i("#7a5a3c",.9),o.x,o.y+1.3,o.z),n(new Gi(1.55,1,14),i("#4a4038",.8),o.x,o.y+3.1,o.z);else if(o.kind==="statue"){let l=new go(1.3,.38,80,10,2,3),h=n(l,a,o.x,o.y+2.2,o.z);this.animated.push({kind:"spin",obj:h,speed:.25})}else if(o.kind==="jets"){let l=new te({color:"#dff6ff",transparent:!0,opacity:.55,roughness:.1});for(let h=0;h<8;h++){let c=h/8*Math.PI*2,u=n(new ee(.05,.12,1,6).translate(0,.5,0),l,o.x+Math.cos(c)*5.5,o.y,o.z+Math.sin(c)*5.5,!1);this.animated.push({kind:"jet",obj:u,phase:h*.7})}}else if(o.kind==="arena"){let l=n(new ee(o.r,o.r+1.5,18,48,1,!0),i("#c9ccd2",.4,.5,{side:ze}),o.x,9.15,o.z);l.receiveShadow=!0,n(new De(o.r+1,48,10,0,Math.PI*2,0,Math.PI*.32),i("#e8ecf0",.35,.4),o.x,18.15-(o.r+1)*Math.cos(Math.PI*.32)+.5,o.z);let h=new Ct(new ee(o.r+.08,o.r+.08,3,48,1,!0),this.arenaLedMat=new oe({color:"#2ad4ff"}));h.position.set(o.x,13,o.z),t.add(h);for(let c=0;c<4;c++){let u=c/4*Math.PI*2+Math.PI/4;n(new _t(8,5,4),i("#3a3f45",.4,.6),o.x+Math.cos(u)*(o.r+1),2.6,o.z+Math.sin(u)*(o.r+1)).rotation.y=-u}}else if(o.kind==="mural"){let l=document.createElement("canvas");l.width=512,l.height=256;let h=l.getContext("2d"),c=h.createLinearGradient(0,0,0,256);c.addColorStop(0,"#ff6a3d"),c.addColorStop(.55,"#ffc46b"),c.addColorStop(1,"#6a2c70"),h.fillStyle=c,h.fillRect(0,0,512,256),h.fillStyle="#ffe9a8",h.beginPath(),h.arc(256,150,60,0,Math.PI*2),h.fill(),h.fillStyle="#2a1030";for(let d of[80,420,460]){h.fillRect(d,90,8,170);for(let g=0;g<6;g++)h.beginPath(),h.ellipse(d+4,90,50,10,g*.5,0,Math.PI*2),h.fill()}h.fillRect(0,200,512,56),h.font="italic 900 64px sans-serif",h.textAlign="center",h.lineWidth=8,h.strokeStyle="#2a1030",h.fillStyle="#ffffff",h.strokeText("SOUTHSIDE",256,240),h.fillText("SOUTHSIDE",256,240);let u=new Ai(l);u.colorSpace=Ne,n(new _t(.5,7,16),i("#9a5040",.9),o.x,J+3.5,o.z-8);let f=n(new qe(16,7),i("#ffffff",.8,0,{map:u}),o.x+.26,J+3.5,o.z-8,!1);f.rotation.y=Math.PI/2,this.addCollider({minX:o.x-.25,maxX:o.x+.25,minZ:o.z-16,maxZ:o.z,maxY:7.2,type:"building"})}else if(o.kind==="barrel")n(new ee(.4,.4,1,12),i("#5a4a3a",.7,.5),o.x,J+.5,o.z),this.addCollider({minX:o.x-.4,maxX:o.x+.4,minZ:o.z-.4,maxZ:o.z+.4,maxY:1.2,type:"pole"}),(this.fires=this.fires||[]).push({x:o.x,y:J+1.05,z:o.z});else if(o.kind==="ferris"){let l=new me;l.position.set(o.x,27,o.z),t.add(l);let h=i("#f4f4f4",.35,.6),c=new ee(.45,.6,28,8);for(let[_,v]of[[-9,-2],[9,-2],[-9,2],[9,2]]){let y=n(c,h,o.x+v,13.8,o.z+_);y.rotation.x=(_>0?1:-1)*.32}n(new ee(.8,.8,6,12).rotateZ(Math.PI/2),h,o.x,27,o.z);let u=new me;l.add(u);let f=22;for(let _ of[-1.4,1.4]){let v=new Ct(new mo(f,.32,6,72).rotateY(Math.PI/2),h);v.position.x=_,u.add(v)}let d=18,g=this.ferrisBulbMat=new oe({color:"#ffffff"}),x=new Ye(new De(.28,6,4),g,d*4),m=new ue,p=0;for(let _=0;_<d;_++){let v=_/d*Math.PI*2,y=new Ct(new _t(.2,f,.2),h);y.position.set(0,Math.cos(v)*f/2,Math.sin(v)*f/2),y.rotation.x=-v,u.add(y);for(let R of[.55,.78,1])for(let w of R===1?[-1.4,1.4]:[0]){if(p>=d*4)break;m.makeTranslation(w,Math.cos(v)*f*R,Math.sin(v)*f*R),x.setMatrixAt(p++,m)}let T=new me;T.position.set(0,Math.cos(v)*f,Math.sin(v)*f);let S=new Ct(new ee(1.3,1.1,2,8),i(["#ff4d6d","#ffd23d","#3dd6ff","#7dff5a"][_%4],.4,.2));S.position.y=-1.8,S.castShadow=!0;let I=new Ct(new Gi(1.4,.6,8),h);I.position.y=-.5,T.add(S,I),u.add(T),this.animated.push({kind:"gondola",obj:T,wheel:u})}x.count=p,u.add(x),this.animated.push({kind:"wheel",obj:u,speed:.06})}else if(o.kind==="hangar"){let l=new ee(24,24,50,32,1,!0,-Math.PI/2,Math.PI);l.rotateX(Math.PI/2);let h=n(l,i("#c4c9ce",.4,.7,{side:ze}),o.x,3,o.z);h.scale.y=.85,n(new fo(24,32,0,Math.PI),i("#9aa0a6",.6,.5,{side:ze}),o.x,3,o.z-25).scale.y=.85;let c=n(new qe(40,17),i("#3a3f45",.5,.6,{side:ze}),o.x,11.5,o.z+25.05);c.receiveShadow=!1}else if(o.kind==="tower")n(new ee(2.6,3.4,36,16),i("#e6e4de",.5,.1),o.x,J+18,o.z),n(new ee(6,4.2,6,16),e(),o.x,J+39,o.z),n(new ee(6.6,6.6,.8,16),i("#3a3f45",.5,.6),o.x,J+42.4,o.z),n(new ee(.15,.15,6,6),i("#d0d0d0",.3,.8),o.x,J+45.8,o.z),this.towerBeacon=n(new De(.4,8,6),new oe({color:new bt(3,.2,.2)}),o.x,J+49,o.z,!1);else if(o.kind==="airsign"){let l=document.createElement("canvas");l.width=1024,l.height=128;let h=l.getContext("2d");h.fillStyle="#0d2a4a",h.fillRect(0,0,1024,128),h.fillStyle="#ffffff",h.font="bold 84px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("SOLANO INTERNATIONAL",512,68);let c=new Ai(l);c.colorSpace=Ne;let u=n(new qe(64,8),new te({map:c,emissiveMap:c,emissive:new bt("#ffffff"),emissiveIntensity:.4}),o.x,o.y+4.2,o.z-.1,!1);u.rotation.y=Math.PI,this.airSignMat=u.material}else if(o.kind==="helipad"){let l=document.createElement("canvas");l.width=256,l.height=256;let h=l.getContext("2d");h.fillStyle="#4a4a4e",h.fillRect(0,0,256,256),h.strokeStyle="#f2f2f2",h.lineWidth=10,h.beginPath(),h.arc(128,128,100,0,Math.PI*2),h.stroke(),h.fillStyle="#f2f2f2",h.font="bold 150px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("H",128,136);let c=new Ai(l);c.colorSpace=Ne,n(new qe(36,36).rotateX(-Math.PI/2),i("#ffffff",.8,0,{map:c}),o.x,o.y+.01,o.z,!1)}else if(o.kind==="lighthouse"){let h=new ee(2,3,30,16,10),c=[],u=h.attributes.position;for(let d=0;d<u.count;d++){let x=Math.floor((u.getY(d)+15)/30*5+.001)%2===1;c.push(x?.75:.95,x?.12:.95,x?.1:.95)}h.setAttribute("color",new qt(c,3)),n(h,i("#ffffff",.6,0,{vertexColors:!0}),o.x,J+30/2,o.z),n(new ee(2.8,2.8,.4,16),i("#2a2c30",.5,.6),o.x,J+30+.2,o.z),this.lighthouseLamp=n(new ee(1.5,1.5,2.2,12),new oe({color:"#fff4c8"}),o.x,J+30+1.5,o.z,!1),n(new Gi(1.9,1.6,12),i("#b01818",.5,.3),o.x,J+30+3.4,o.z);let f=new Ct(new Gi(5,90,16,1,!0).translate(0,-45,0).rotateZ(Math.PI/2),new oe({color:"#fff6d0",transparent:!0,opacity:.12,blending:Xe,depthWrite:!1,side:ze}));f.position.set(o.x,J+30+1.5,o.z),t.add(f),this.lighthouseBeam=f}}buildProps(){let t=this.scene,e=(u,f,d=.6,g=.2)=>({geo:Po(u),mat:new te({color:f,roughness:d,metalness:g})}),i=(u,f,d,g,x,m)=>new _t(u,f,d).translate(g,x,m),n={bench:[e([i(1.8,.08,.45,0,.62,0),i(1.8,.4,.06,0,.9,-.2)],"#6b4a2e",.8,0),e([i(.08,.47,.4,-.8,.39,0),i(.08,.47,.4,.8,.39,0)],"#2b2f33",.4,.8)],bin:[e([new ee(.28,.25,.95,12).translate(0,.62,0)],"#2f5a3a",.5,.4)],hydrant:[e([new ee(.13,.16,.6,10).translate(0,.45,0),new De(.14,10,6).translate(0,.75,0),i(.42,.09,.09,0,.55,0)],"#c8261e",.45,.3)],shelter:[e([i(3.2,.1,1.5,0,2.6,-.1),i(.08,2.45,.08,-1.5,1.38,-.75),i(.08,2.45,.08,1.5,1.38,-.75),i(3,.08,.4,0,.6,-.6)],"#3a3f45",.4,.7),e([i(3,1.9,.04,0,1.55,-.8)],"#9fc3d8",.05,.6)]},s={bench:.5,bin:.3,hydrant:.2,shelter:0},a=new ue,o=new Di,l=new D(0,1,0),h=new D(1,1,1),c=new D;for(let[u,f]of Object.entries(this.props))if(f.length){for(let d of n[u]){let g=new Ye(d.geo,d.mat,f.length);f.forEach((x,m)=>{o.setFromAxisAngle(l,x.h),c.set(x.x,this.groundHeight(x.x,x.z),x.z),a.compose(c,o,h),g.setMatrixAt(m,a)}),g.castShadow=!0,u==="shelter"&&d===n.shelter[1]&&(d.mat.transparent=!0,d.mat.opacity=.45,g.castShadow=!1),t.add(g)}if(s[u])for(let d of f)this.addCollider({minX:d.x-s[u],maxX:d.x+s[u],minZ:d.z-s[u],maxZ:d.z+s[u],maxY:1.1+ge(d.x,d.z),type:"pole"})}}buildMountains(){let t=[],e=[],s=xi(31),a=[];for(let h=0;h<=120;h++){let c=h/120*Math.PI*2,u=Math.max(0,Math.cos(c-Math.PI*1.25)),f=(40+160*u*u)*(.6+.6*Math.abs(Math.sin(c*7.3+s()*2))+s()*.3);if(a.push(f),t.push(Math.cos(c)*1250,-5,Math.sin(c)*1250,Math.cos(c)*1370,f,Math.sin(c)*1370),h<120){let d=h*2;e.push(d,d+1,d+2,d+1,d+3,d+2)}}let o=new pe;o.setAttribute("position",new qt(t,3)),o.setIndex(e),this.mountainMat=new oe({color:"#7f93a8",fog:!1,side:ze});let l=new Ct(o,this.mountainMat);l.renderOrder=-.5,this.scene.add(l)}setNight(t,e=0){for(let n of this.buildingMats)n.emissiveIntensity=t*.95;this.shopMat.emissiveIntensity=.25+t*.85,this.lightPoolMat.opacity=t*.9,this.lampHeadMat.color.setRGB(.5+t*2.8,.5+t*2.3,.5+t*1.4);let i=.9+t*1.8;if(this.neonMat.color.setRGB(i,i,i),this.roadMat.roughness=.88-e*.62,this.roadMat.color.setScalar(1-e*.35),this.walkMat.roughness=.92-e*.5,this.adMat.emissiveIntensity=.12+t*.9,this.fwyMat.roughness=.85-e*.55,this.night=t,this.ferrisBulbMat){let n=.4+t*2.6;this.ferrisBulbMat.color.setRGB(n,n*.85,n*.6)}this.arenaLedMat&&this.arenaLedMat.color.setRGB(.3+t*.6,.9+t*1.4,1.2+t*1.8),this.lighthouseBeam&&(this.lighthouseBeam.visible=t>.3),this.airLightMat&&this.airLightMat.color.setRGB(.8+t*2.5,.8+t*2.2,.7+t*1.4),this.airSignMat&&(this.airSignMat.emissiveIntensity=.3+t*1.2),this.lighthouseLamp&&this.lighthouseLamp.material.color.setScalar(.9+t*2.5)}update(t){this.seaNormal.offset.x+=t*.004,this.seaNormal.offset.y+=t*.0025,this.t=(this.t||0)+t;for(let e of this.animated||[])e.kind==="wheel"?e.obj.rotation.x+=e.speed*t:e.kind==="gondola"?e.obj.rotation.x=-e.wheel.rotation.x:e.kind==="spin"?e.obj.rotation.y+=e.speed*t:e.kind==="jet"&&(e.obj.scale.y=3+Math.sin(this.t*2+e.phase)*1.2);this.lighthouseBeam&&this.lighthouseBeam.visible&&(this.lighthouseBeam.rotation.y+=t*.8),this.towerBeacon&&(this.towerBeacon.visible=Math.floor(this.t*1.2)%2===0)}buildMapCanvas(){let i=document.createElement("canvas");i.width=i.height=1280;let n=i.getContext("2d"),s=1280/(880*2),a=l=>(l+880)*s,o=l=>(l+880)*s;n.fillStyle="#1b4e66",n.fillRect(0,0,1280,1280),n.fillStyle="#3d4a3a",n.fillRect(a(-ne),o(-ne),2*ne*s,2*ne*s),n.fillStyle="#b8a77a",n.fillRect(a(ne-32),o(-ne),(580-ne+32)*s,ne*s),n.fillStyle="#6d5a42";for(let l of this.piers)n.fillRect(a(l.minX),o(l.minZ),(l.maxX-l.minX)*s,(l.maxZ-l.minZ)*s);n.fillStyle="#9a9a9a";for(let l=0;l<=Zt;l++){let h=Wt(l);n.fillRect(a(h-Ze/2),o(-Re-Ze/2),Ze*s,(Zt*he+Ze)*s),n.fillRect(a(-Re-Ze/2),o(h-Ze/2),(Zt*he+Ze)*s,Ze*s)}for(let l=0;l<Zt;l++)for(let h=0;h<Zt;h++){let c=ii(l,h),u=Qr(l,h);n.fillStyle={park:"#4f7a3c",parking:"#5c5c60",residential:"#5a6b4c",downtown:"#4a4f5a",midtown:"#555a60",beach:"#8a8060",industrial:"#5b5249",rich:"#4f6e48",hood:"#6a5448",observatory:"#7a8a70",plaza:"#8a7d68",arena:"#5a6a7a",court:"#5a5a70"}[u],n.fillRect(a(c.x0),o(c.z0),(c.x1-c.x0)*s,(c.z1-c.z0)*s)}n.fillStyle="#2f343c";for(let l of this.colliders)l.type!=="building"&&l.type!=="container"||n.fillRect(a(l.minX),o(l.minZ),Math.max(1,(l.maxX-l.minX)*s),Math.max(1,(l.maxZ-l.minZ)*s));n.fillStyle="#4a5a40",n.fillRect(a(Sn.minX),o(Sn.minZ),(Sn.maxX-Sn.minX)*s,(Sn.maxZ-Sn.minZ)*s),n.fillStyle="#8a8a8a",n.fillRect(a(wn.minX),o(wn.minZ),(wn.maxX-wn.minX)*s,(wn.maxZ-wn.minZ)*s),n.fillStyle="#9a9890",n.fillRect(a(-300),o(626),430*s,56*s),n.fillStyle="#2a2a2e",n.fillRect(a(-370),o(705),740*s,30*s),n.fillRect(a(-370),o(684),740*s,14*s),n.fillStyle="#e0e0e0",n.fillRect(a(-370),o(719.5),740*s,1),n.fillStyle="#2f343c",n.fillRect(a(-260),o(602),220*s,20*s);for(let l=-500;l<-60;l+=6)for(let h=-500;h<-60;h+=6){let c=ge(h,l);c>1&&(n.fillStyle=`rgba(255,240,200,${Math.min(.28,c/160)})`,n.fillRect(a(h),o(l),6*s+1,6*s+1))}this.fwyPath&&(n.strokeStyle="#2b2b2b",n.lineWidth=16*s,n.beginPath(),this.fwyPath.forEach((l,h)=>h?n.lineTo(a(l.x),o(l.z)):n.moveTo(a(l.x),o(l.z))),n.closePath(),n.stroke(),n.strokeStyle="#c9c4b8",n.lineWidth=12*s,n.stroke(),n.strokeStyle="#e8c547",n.lineWidth=1,n.stroke()),n.fillStyle="#e8e8e8";for(let l of this.landmarks)l.kind==="arena"&&(n.beginPath(),n.arc(a(l.x),o(l.z),l.r*s,0,Math.PI*2),n.fill());this.mapCanvas=i,this.mapExt=880}};function ny(){let t=new ee(.15,.27,7.5,7,7);t.translate(0,7.5/2,0);let e=t.attributes.position,i=u=>.03*u*u;for(let u=0;u<e.count;u++){let f=e.getY(u),d=1+.06*Math.sin(f*9);e.setXYZ(u,e.getX(u)*d+i(f),f,e.getZ(u)*d)}t.computeVertexNormals();let n=document.createElement("canvas");n.width=64,n.height=256;let s=n.getContext("2d");s.strokeStyle="#5a7a2e",s.lineWidth=3,s.beginPath(),s.moveTo(32,0),s.lineTo(32,256),s.stroke();for(let u=6;u<250;u+=6){let f=30*Math.sin(u/256*Math.PI)**.7;s.strokeStyle=`rgb(${60+u%20},${120+u%30},40)`,s.lineWidth=3,s.beginPath(),s.moveTo(32,u),s.lineTo(32-f,u+10),s.stroke(),s.beginPath(),s.moveTo(32,u),s.lineTo(32+f,u+10),s.stroke()}let a=new Ai(n);a.colorSpace=Ne;let o=[],l=[i(7.5),7.5,0],h=10;for(let u=0;u<h;u++){let f=3.6+u%3*.5,d=8,g=[],x=[],m=[];for(let _=0;_<=d;_++){let v=_/d,y=v*f,T=.6*v*f*.5-1.6*v*v*(1+u%2*.4),S=.55;if(g.push(y,T,-S,y,T,S),x.push(0,1-v,1,1-v),_<d){let I=_*2;m.push(I,I+2,I+1,I+1,I+2,I+3)}}let p=new pe;p.setAttribute("position",new qt(g,3)),p.setAttribute("uv",new qt(x,2)),p.setIndex(m),p.rotateX((u%2?1:-1)*.25),p.rotateY(u/h*Math.PI*2+u%3*.2),p.translate(l[0],l[1],l[2]),p.computeVertexNormals(),o.push(p)}let c=Po(o);return{trunk:t,crown:c,leafTex:a}}function sy(r){let t=[],e=[],i=[],n=[],s=0;for(let o of r){let l=(o.index,o),h=l.attributes.position,c=l.attributes.normal,u=l.attributes.uv;for(let f=0;f<h.count;f++)t.push(h.getX(f),h.getY(f),h.getZ(f)),e.push(c.getX(f),c.getY(f),c.getZ(f)),i.push(u?u.getX(f):0,u?u.getY(f):0);if(l.index)for(let f=0;f<l.index.count;f++)n.push(l.index.getX(f)+s);else for(let f=0;f<h.count;f++)n.push(f+s);s+=h.count}let a=new pe;return a.setAttribute("position",new qt(t,3)),a.setAttribute("normal",new qt(e,3)),a.setAttribute("uv",new qt(i,2)),a.setIndex(n),a}var ar=class{constructor(t,e,i,n){this.max=e,this.mesh=new Ye(i,n,e),this.mesh.instanceMatrix.setUsage(ir),this.mesh.frustumCulled=!1,this.mesh.count=e;let s=new bt(1,1,1);for(let a=0;a<e;a++)this.mesh.setColorAt(a,s);this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.size=new Float32Array(e),this.grow=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.next=0,this.m4=new ue,this.zero=new ue().makeScale(0,0,0);for(let a=0;a<e;a++)this.mesh.setMatrixAt(a,this.zero);t.add(this.mesh),this.tmpC=new bt}spawn(t,e,i,n,s,a,o,l,h,c,u,f=0){let d=this.next;this.next=(this.next+1)%this.max,this.p[d*3]=t,this.p[d*3+1]=e,this.p[d*3+2]=i,this.v[d*3]=n,this.v[d*3+1]=s,this.v[d*3+2]=a,this.life[d]=o,this.maxLife[d]=o,this.size[d]=l,this.grow[d]=h,this.grav[d]=c,this.drag[d]=f,this.mesh.setColorAt(d,this.tmpC.set(u)),this.mesh.instanceColor.needsUpdate=!0}update(t){let e=this.m4,i=!1;for(let n=0;n<this.max;n++){if(this.life[n]<=0)continue;if(i=!0,this.life[n]-=t,this.life[n]<=0){this.mesh.setMatrixAt(n,this.zero);continue}let s=n*3,a=Math.exp(-this.drag[n]*t);this.v[s]*=a,this.v[s+1]=this.v[s+1]*a-this.grav[n]*t,this.v[s+2]*=a,this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t;let o=1-this.life[n]/this.maxLife[n],l=this.size[n]+this.grow[n]*o;l*=Math.min(1,(1-o)*3),e.makeScale(l,l,l),e.setPosition(this.p[s],this.p[s+1],this.p[s+2]),this.mesh.setMatrixAt(n,e)}i&&(this.mesh.instanceMatrix.needsUpdate=!0)}},Do=class{constructor(t,e){this.scene=t;let i=new ns(.5,0),n=new ns(.5,2);this.add=new ar(t,500,i,new oe({blending:Xe,transparent:!0,depthWrite:!1,opacity:.95})),this.norm=new ar(t,700,i,new Le({transparent:!0,opacity:.75,depthWrite:!1})),this.solid=new ar(t,300,new _t(.5,.5,.5),new Le({})),this.big=new ar(t,24,n,new oe({blending:Xe,transparent:!0,depthWrite:!1,opacity:.55})),this.tMax=64;let s=new pe;this.tPos=new Float32Array(this.tMax*6),this.tCol=new Float32Array(this.tMax*6),s.setAttribute("position",new we(this.tPos,3).setUsage(ir)),s.setAttribute("color",new we(this.tCol,3).setUsage(ir)),this.tLife=new Float32Array(this.tMax),this.tNext=0,this.tracers=new js(s,new ts({vertexColors:!0,blending:Xe,transparent:!0,depthWrite:!1})),this.tracers.frustumCulled=!1,t.add(this.tracers),this.light=new Jr("#ffaa55",0,60,1.5),t.add(this.light),this.lightT=0,this.flashLight=new Jr("#ffd27a",0,14,2),t.add(this.flashLight)}tracer(t,e,i,n,s,a,o=[1,.85,.5]){let l=this.tNext;this.tNext=(this.tNext+1)%this.tMax,this.tPos.set([t,e,i,n,s,a],l*6),this.tCol.set([o[0],o[1],o[2],o[0]*.4,o[1]*.4,o[2]*.4],l*6),this.tLife[l]=.07}flash(t,e,i){this.add.spawn(t,e,i,0,0,0,.06,.45,.2,0,"#ffd27a"),this.flashLight.position.set(t,e,i),this.flashLight.intensity=30}impact(t,e,i){for(let n=0;n<4;n++)this.add.spawn(t,e,i,ct(-3,3),ct(0,4),ct(-3,3),.2,.1,-.05,12,"#ffcc66");this.norm.spawn(t,e,i,0,.5,0,.5,.25,.4,0,"#999")}blood(t,e,i,n=6){for(let s=0;s<n;s++)this.norm.spawn(t,e,i,ct(-2,2),ct(0,3),ct(-2,2),.5,.18,0,12,"#8a0a0a")}sparks(t,e,i,n=10){for(let s=0;s<n;s++)this.add.spawn(t,e,i,ct(-6,6),ct(1,6),ct(-6,6),.35,.09,0,15,"#ffb84d")}smoke(t,e,i,n=.6){let s=new bt().setScalar(n*.5+.1);this.norm.spawn(t,e,i,ct(-.4,.4),ct(1.5,2.5),ct(-.4,.4),2.2,.5,2.2,-.3,s,.5)}fire(t,e,i){this.add.spawn(t,e,i,ct(-.5,.5),ct(2,4),ct(-.5,.5),.6,.9,-.5,-1,Math.random()<.5?"#ff7a1a":"#ffbf3a"),Math.random()<.3&&this.smoke(t,e+1,i,.15)}fireSmall(t,e,i){this.add.spawn(t,e,i,0,0,0,.12,.35,-.2,0,"#ffb04a")}splash(t,e,i){for(let n=0;n<30;n++)this.norm.spawn(t+ct(-1.5,1.5),e,i+ct(-1.5,1.5),ct(-3,3),ct(4,9),ct(-3,3),1.2,.3,0,18,"#e8f6ff")}money(t,e,i){for(let n=0;n<6;n++)this.add.spawn(t,e,i,ct(-1.5,1.5),ct(2,4),ct(-1.5,1.5),.6,.15,0,9,"#4dff88")}explosion(t,e,i,n=6){this.big.spawn(t,e,i,0,0,0,.3,n*.5,n*1.2,0,"#ffb35a"),this.big.spawn(t,e+.5,i,0,2,0,.5,n*.3,n*.9,0,"#ff6a1a");for(let s=0;s<40;s++)this.add.spawn(t,e,i,ct(-1,1)*n*2,ct(0,1.5)*n*1.5,ct(-1,1)*n*2,ct(.5,1.1),ct(.8,1.6),1.5,2,Math.random()<.5?"#ff6a00":"#ffc23a",3);for(let s=0;s<26;s++)this.norm.spawn(t+ct(-1,1),e+ct(0,2),i+ct(-1,1),ct(-4,4),ct(2,7),ct(-4,4),ct(2.5,4.5),1.2,4,-.4,new bt().setScalar(ct(.08,.25)),1.2);for(let s=0;s<14;s++)this.solid.spawn(t,e+.5,i,ct(-12,12),ct(6,16),ct(-12,12),ct(1,2),ct(.2,.5),0,22,"#2a2a2a");this.light.position.set(t,e+2,i),this.light.intensity=400,this.lightT=.6}update(t){this.add.update(t),this.norm.update(t),this.solid.update(t),this.big.update(t);let e=!1;for(let i=0;i<this.tMax;i++)this.tLife[i]<=0||(this.tLife[i]-=t,e=!0,this.tLife[i]<=0&&this.tPos.fill(0,i*6,i*6+6));e&&(this.tracers.geometry.attributes.position.needsUpdate=!0,this.tracers.geometry.attributes.color.needsUpdate=!0),this.lightT>0&&(this.lightT-=t,this.light.intensity=Math.max(0,this.lightT/.6)*400),this.flashLight.intensity*=Math.exp(-t*40)}};var Ni=r=>440*Math.pow(2,(r-69)/12),ko=[{name:"NEON 88.1",genre:"Synthwave",bpm:104,chords:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],drums:{kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,1]},bass:"saw",bassPat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],arp:!0,lead:"square"},{name:"BAYSIDE 94.7",genre:"Hip-hop",bpm:88,chords:[[50,53,57],[46,50,53],[43,46,50],[45,49,52]],drums:{kick:[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1]},bass:"sine",bassPat:[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],arp:!1,lead:"triangle",keys:!0},{name:"TROPICA 101.3",genre:"Island Pop",bpm:96,chords:[[48,52,55],[55,59,62],[57,60,64],[53,57,60]],drums:{kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,1,0,0,1,0,0,0,0,1,0,0,1,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0]},bass:"triangle",bassPat:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],arp:!0,lead:"triangle"}],Uo=class{constructor(t){this.game=t,this.ctx=null,this.station=0,this.radioOn=!0,this.volume=.8,this.musicVolume=.5}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.volume;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,this.master.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.music=e.createGain(),this.music.gain.value=0,this.music.connect(this.master);let n=e.sampleRate*2,s=e.createBuffer(1,n,e.sampleRate),a=s.getChannelData(0);for(let l=0;l<n;l++)a[l]=Math.random()*2-1;this.noiseBuf=s,this.eng={o1:e.createOscillator(),o2:e.createOscillator(),f:e.createBiquadFilter(),g:e.createGain()},this.eng.o1.type="sawtooth",this.eng.o2.type="square",this.eng.f.type="lowpass",this.eng.f.frequency.value=600,this.eng.g.gain.value=0,this.eng.o1.connect(this.eng.f),this.eng.o2.connect(this.eng.f),this.eng.f.connect(this.eng.g),this.eng.g.connect(this.sfx),this.eng.o1.start(),this.eng.o2.start(),this.skid={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.skid.src.buffer=s,this.skid.src.loop=!0,this.skid.f.type="bandpass",this.skid.f.frequency.value=1800,this.skid.f.Q.value=3,this.skid.g.gain.value=0,this.skid.src.connect(this.skid.f),this.skid.f.connect(this.skid.g),this.skid.g.connect(this.sfx),this.skid.src.start(),this.siren={o:e.createOscillator(),lfo:e.createOscillator(),lg:e.createGain(),g:e.createGain()},this.siren.o.type="square",this.siren.o.frequency.value=700,this.siren.lfo.frequency.value=.5,this.siren.lg.gain.value=250,this.siren.lfo.connect(this.siren.lg),this.siren.lg.connect(this.siren.o.frequency);let o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=2200,this.siren.o.connect(o),o.connect(this.siren.g),this.siren.g.gain.value=0,this.siren.g.connect(this.sfx),this.siren.o.start(),this.siren.lfo.start(),this.amb={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.amb.src.buffer=s,this.amb.src.loop=!0,this.amb.f.type="lowpass",this.amb.f.frequency.value=400,this.amb.g.gain.value=.03,this.amb.src.connect(this.amb.f),this.amb.f.connect(this.amb.g),this.amb.g.connect(this.sfx),this.amb.src.start(),this.rainN={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.rainN.src.buffer=s,this.rainN.src.loop=!0,this.rainN.f.type="highpass",this.rainN.f.frequency.value=1200,this.rainN.g.gain.value=0,this.rainN.src.connect(this.rainN.f),this.rainN.f.connect(this.rainN.g),this.rainN.g.connect(this.sfx),this.rainN.src.start(),this.step=0,this.nextTime=e.currentTime+.1,this.musicTimer=setInterval(()=>this.schedule(),25)}setRain(t){this.rainN&&this.rainN.g.gain.setTargetAtTime(t*.07,this.ctx.currentTime,.5)}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}distGain(t,e=120){if(!t)return 1;let i=this.game.camera.position,n=t.x??t.position?.x,s=t.z??t.position?.z;if(n==null)return 1;let a=Math.hypot(n-i.x,s-i.z);return Gt(1-a/e,0,1)**1.5}noise(t,e,i,n,s=1,a=0,o=this.sfx){if(!this.ctx||n<=.001)return;let l=this.ctx,h=l.currentTime+a,c=l.createBufferSource();c.buffer=this.noiseBuf,c.playbackRate.value=.8+Math.random()*.4;let u=l.createBiquadFilter();u.type=e,u.frequency.value=i,u.Q.value=s;let f=l.createGain();f.gain.setValueAtTime(n,h),f.gain.exponentialRampToValueAtTime(.001,h+t),c.connect(u),u.connect(f),f.connect(o),c.start(h,Math.random()),c.stop(h+t+.05)}tone(t,e,i,n,s=null,a=0,o=this.sfx,l=.005){if(!this.ctx||n<=.001)return;let h=this.ctx,c=h.currentTime+a,u=h.createOscillator();u.type=i,u.frequency.setValueAtTime(t,c),s&&u.frequency.exponentialRampToValueAtTime(s,c+e);let f=h.createGain();f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(n,c+l),f.gain.exponentialRampToValueAtTime(1e-4,c+e),u.connect(f),f.connect(o),u.start(c),u.stop(c+e+.05)}gunshot(t,e){let i=this.distGain(e,160);t==="shotgun"?(this.noise(.35,"lowpass",1500,.9*i),this.tone(90,.25,"sine",.8*i,40)):t==="rpg"?this.noise(.6,"lowpass",800,.7*i):t==="smg"||t==="rifle"?(this.noise(.12,"bandpass",t==="rifle"?1400:2200,.7*i,.8),this.tone(120,.08,"sine",.4*i,50)):(this.noise(.18,"bandpass",1800,.8*i,.7),this.tone(140,.12,"sine",.5*i,50))}explosion(t){let e=this.distGain(t,300);this.noise(1.6,"lowpass",500,1.2*e),this.tone(60,1.2,"sine",1*e,25),this.noise(.4,"highpass",2e3,.3*e)}crash(t,e){let i=this.distGain(e,80);this.noise(.25+t*.3,"lowpass",900+t*1500,(.3+t*.7)*i),this.tone(80,.2,"triangle",.4*t*i,40)}punch(t){let e=this.distGain(t,40);this.noise(.1,"lowpass",600,.6*e),this.tone(110,.08,"sine",.5*e,60)}swing(){this.noise(.12,"bandpass",900,.15,2)}thud(t){let e=this.distGain(t,60);this.noise(.2,"lowpass",400,.8*e),this.tone(70,.15,"sine",.6*e,40)}hurt(t){let e=this.distGain(t,40);this.tone(300+Math.random()*120,.15,"sawtooth",.08*e,180)}scream(t){let e=this.distGain(t,60),i=600+Math.random()*300;this.tone(i,.5,"sawtooth",.05*e,i*1.4)}horn(t){let e=this.distGain(t,90);this.tone(392,.45,"square",.12*e,null,0,this.sfx,.01),this.tone(494,.45,"square",.1*e,null,0,this.sfx,.01)}click(){this.tone(1200,.03,"square",.1)}reload(){this.noise(.05,"highpass",3e3,.25),this.noise(.06,"highpass",2500,.25,1,.35)}pickup(){[72,76,79].forEach((t,e)=>this.tone(Ni(t),.15,"triangle",.18,null,e*.06))}cash(){[84,88].forEach((t,e)=>this.tone(Ni(t),.12,"square",.08,null,e*.07))}enterCar(){this.noise(.12,"lowpass",700,.4),this.noise(.1,"lowpass",500,.4,1,.25)}wanted(){this.tone(880,.12,"square",.1),this.tone(660,.12,"square",.1,null,.14)}passed(){[60,64,67,72,76,79,84].forEach((t,e)=>this.tone(Ni(t),.5,"triangle",.16,null,e*.09)),[48,55].forEach(t=>this.tone(Ni(t),1.4,"sawtooth",.06,null,.6))}failed(){[64,61,57,52].forEach((t,e)=>this.tone(Ni(t),.5,"sawtooth",.09,null,e*.18))}checkpoint(){this.tone(Ni(81),.15,"square",.1),this.tone(Ni(88),.2,"square",.1,null,.08)}beep(){this.tone(Ni(76),.08,"square",.07)}splash(){this.noise(.8,"lowpass",1200,.6)}nextStation(){this.radioOn?this.station>=ko.length-1?this.radioOn=!1:this.station++:(this.radioOn=!0,this.station=0),this.game.hud.radio(this.radioOn?ko[this.station]:null)}currentStation(){return this.radioOn?ko[this.station]:null}schedule(){if(!this.ctx)return;let t=this.ctx,e=ko[this.station],i=60/e.bpm/4;for(;this.nextTime<t.currentTime+.12;){let n=this.step%16,s=Math.floor(this.step/16)%4,a=this.nextTime-t.currentTime,o=this.music;if(this.musicGainTarget>.01){let h=e.chords[s];if(e.drums.kick[n]&&this.tone(150,.25,"sine",.7,40,a,o),e.drums.snare[n]&&(this.noise(.15,"highpass",1500,.35,1,a,o),this.tone(190,.08,"triangle",.2,120,a,o)),e.drums.hat[n]&&this.noise(.04,"highpass",7e3,.12,1,a,o),e.bassPat[n]&&this.tone(Ni(h[0]-12),i*1.8,e.bass,.22,null,a,o,.01),n===0)for(let c of h)this.tone(Ni(c),i*15,"triangle",.045,null,a,o,.08);if(e.keys&&(n===4||n===10))for(let c of h)this.tone(Ni(c+12),i*2.5,"sine",.05,null,a,o);if(e.arp&&n%2===0){let c=h[n/2%3]+12+(n>=8?12:0);this.tone(Ni(c),i*1.4,e.lead,.035,null,a,o)}if(Math.floor(this.step/64)%2===1&&(n===0||n===6||n===10)){let c=h[(n+s)%3]+24;this.tone(Ni(c),i*3,"sine",.05,null,a,o,.02)}}this.nextTime+=i,this.step++}}update(t){if(!this.ctx)return;let e=this.game,i=e.player,n=this.ctx,s=n.currentTime,a=i.vehicle;if(a&&!a.dead&&a.isAircraft){let h=a.spec.kind==="heli",c=h?.6+Math.abs(a.ctl.lift||0)*.3:.3+a.thr*.7,u=a.type==="vortex"?95:h?32:44;this.eng.o1.frequency.setTargetAtTime(u*(1+c),s,.1),this.eng.o2.frequency.setTargetAtTime(u*(1+c)*(h?.25:.5),s,.1),this.eng.f.frequency.setTargetAtTime(400+c*(a.type==="vortex"?2600:900),s,.1),this.eng.g.gain.setTargetAtTime(.07+c*.08,s,.1),this.skid.g.gain.setTargetAtTime(0,s,.05)}else if(a&&!a.dead){let h=Math.abs(a.forwardSpeed),c=Math.min(4,Math.floor(h/14)),u=.25+(h-c*14)/14*.6+Math.abs(a.ctl.throttle)*.15,f=a.type==="truck"||a.type==="van"||a.type==="armored"?35:a.type==="sports"?60:48,d=f+u*f*1.8;this.eng.o1.frequency.setTargetAtTime(d,s,.05),this.eng.o2.frequency.setTargetAtTime(d*.5,s,.05),this.eng.f.frequency.setTargetAtTime(300+u*1200+Math.abs(a.ctl.throttle)*400,s,.05),this.eng.g.gain.setTargetAtTime(.06+Math.abs(a.ctl.throttle)*.07,s,.08);let g=Math.abs(a.lateralSpeed||0);this.skid.g.gain.setTargetAtTime(a.grounded&&g>4?Math.min(.25,(g-4)*.04):0,s,.05)}else this.eng.g.gain.setTargetAtTime(0,s,.1),this.skid.g.gain.setTargetAtTime(0,s,.05);let o=0;for(let h of e.vehicles)h.sirenOn&&!h.dead&&(o=Math.max(o,this.distGain(h,200)));this.game.police.heli&&!this.game.police.heli.dead&&(o=Math.max(o,.2)),this.siren.g.gain.setTargetAtTime(o*.06,s,.1);let l=this.currentStation();this.musicGainTarget=a&&l&&!e.paused?this.musicVolume*.9:0,this.music.gain.setTargetAtTime(this.musicGainTarget,s,.3),this.amb.g.gain.setTargetAtTime(a?.01+Math.min(.08,a.speed*.002):.025,s,.3)}pauseAll(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}};var No=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.virtual=new Set,this.virtualPressed=new Set,this.mouse=[!1,!1,!1],this.clicked=[!1,!1,!1],this.dx=0,this.dy=0,this.wheel=0,this.locked=!1,this.joy={x:0,y:0,active:!1},this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.enabled=!0,addEventListener("keydown",e=>{e.repeat||(["Space","ArrowUp","ArrowDown","Tab"].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),this.pressed.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.mouse=[!1,!1,!1]}),addEventListener("mousemove",e=>{Math.abs(e.movementX)>=200||Math.abs(e.movementY)>=200||(this.locked?(this.dx+=e.movementX,this.dy+=e.movementY):this.lockFailed&&(this.mouse[0]||this.mouse[1]||this.mouse[2])&&(this.dx+=e.movementX*1.5,this.dy+=e.movementY*1.5))}),t.addEventListener("mousedown",e=>{this.mouse[e.button]=!0,this.clicked[e.button]=!0}),addEventListener("mouseup",e=>{this.mouse[e.button]=!1}),addEventListener("wheel",e=>{this.wheel+=Math.sign(e.deltaY)},{passive:!0}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked&&(this.lockFailed=!1)}),document.addEventListener("pointerlockerror",()=>{this.lockFailed=!0})}lock(){if(!this.isTouch)try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{this.lockFailed=!0})}catch{this.lockFailed=!0}}down(t){return this.keys.has(t)||this.virtual.has(t)}hit(t){return this.pressed.has(t)||this.virtualPressed.has(t)}axisX(){let t=(this.down("KeyD")||this.down("ArrowRight")?1:0)-(this.down("KeyA")||this.down("ArrowLeft")?1:0);return this.joy.active&&(t=this.joy.x),t}axisY(){let t=(this.down("KeyW")||this.down("ArrowUp")?1:0)-(this.down("KeyS")||this.down("ArrowDown")?1:0);return this.joy.active&&(t=this.joy.y),t}fire(){return this.mouse[0]||this.virtual.has("Fire")}fireHit(){return this.clicked[0]||this.virtualPressed.has("Fire")}aim(){return this.mouse[2]||this.virtual.has("Aim")}vpress(t){this.virtual.add(t),this.virtualPressed.add(t)}vrelease(t){this.virtual.delete(t)}endFrame(){this.pressed.clear(),this.virtualPressed.clear(),this.clicked=[!1,!1,!1],this.dx=0,this.dy=0,this.wheel=0}};function hd(r,t){let e=document.createElement("div");e.id="touch",e.innerHTML=`
    <div id="joyBase"><div id="joyKnob"></div></div>
    <div class="tbtn b-fire" data-code="Fire">FIRE</div>
    <div class="tbtn b-aim" data-code="Aim">AIM</div>
    <div class="tbtn b-jump" data-code="Space">JUMP<br><small>BRAKE</small></div>
    <div class="tbtn b-enter" data-code="KeyF">ENTER<br><small>EXIT</small></div>
    <div class="tbtn b-wpn" data-code="KeyE">WPN</div>
    <div class="tbtn small b-run" data-code="ShiftLeft">RUN</div>
    <div class="tbtn small b-job" data-code="KeyT">JOB</div>
    <div class="tbtn small b-map" data-code="KeyM">MAP</div>
    <div class="tbtn small b-pause" data-code="Escape">II</div>
    <div class="tbtn small b-radio" data-code="KeyR">RADIO</div>
  `,t.appendChild(e);let i=e.querySelector("#joyBase"),n=e.querySelector("#joyKnob"),s=null,a=null,o=0,l=0,h=0,c=0,u=55;for(let g of e.querySelectorAll(".tbtn")){let x=g.dataset.code;g.addEventListener("touchstart",p=>{p.preventDefault(),p.stopPropagation(),r.vpress(x),g.classList.add("on")},{passive:!1});let m=p=>{p.preventDefault(),r.vrelease(x),g.classList.remove("on")};g.addEventListener("touchend",m,{passive:!1}),g.addEventListener("touchcancel",m,{passive:!1})}let f=r.canvas;f.addEventListener("touchstart",g=>{g.preventDefault();for(let x of g.changedTouches)x.clientX<innerWidth*.42&&s===null?(s=x.identifier,o=x.clientX,l=x.clientY,i.style.display="block",i.style.left=o-70+"px",i.style.top=l-70+"px",n.style.transform="translate(0px,0px)",r.joy.active=!0,r.joy.x=0,r.joy.y=0):a===null&&(a=x.identifier,h=x.clientX,c=x.clientY)},{passive:!1}),f.addEventListener("touchmove",g=>{g.preventDefault();for(let x of g.changedTouches)if(x.identifier===s){let m=x.clientX-o,p=x.clientY-l,_=Math.hypot(m,p);_>u&&(m*=u/_,p*=u/_),n.style.transform=`translate(${m}px,${p}px)`,r.joy.x=m/u,r.joy.y=-p/u,r.joy.run=_>u*.95}else x.identifier===a&&(r.dx+=(x.clientX-h)*2.2,r.dy+=(x.clientY-c)*2.2,h=x.clientX,c=x.clientY)},{passive:!1});let d=g=>{for(let x of g.changedTouches)x.identifier===s&&(s=null,r.joy.active=!1,r.joy.x=r.joy.y=0,r.joy.run=!1,i.style.display="none"),x.identifier===a&&(a=null)};return f.addEventListener("touchend",d),f.addEventListener("touchcancel",d),e}var $e={fist:{name:"Fists",damage:14,rate:.42,melee:!0,icon:"\u270A"},pistol:{name:"Pistol",damage:30,rate:.26,clip:12,spread:.012,range:140,price:300,ammoPrice:60,ammoPack:36,icon:"\u{1F52B}",reload:1.1},smg:{name:"SMG",damage:17,rate:.085,clip:30,spread:.035,range:110,auto:!0,price:1200,ammoPrice:120,ammoPack:90,icon:"\u25A4",reload:1.4,twoHanded:!0},shotgun:{name:"Shotgun",damage:15,pellets:8,rate:.9,clip:6,spread:.075,range:45,price:1800,ammoPrice:120,ammoPack:18,icon:"\u2550",reload:1.8,twoHanded:!0},rifle:{name:"Assault Rifle",damage:32,rate:.11,clip:30,spread:.018,range:200,auto:!0,price:3500,ammoPrice:200,ammoPack:90,icon:"\u2564",reload:1.6,twoHanded:!0},rpg:{name:"Rocket Launcher",damage:0,rate:1.2,clip:1,spread:0,range:300,projectile:"rocket",price:9e3,ammoPrice:600,ammoPack:3,icon:"\u{1F680}",reload:1.6,twoHanded:!0},grenade:{name:"Grenades",damage:0,rate:.8,clip:1,thrown:!0,price:800,ammoPrice:300,ammoPack:5,icon:"\u25CF",reload:.4}},Vc=["fist","pistol","smg","shotgun","rifle","rpg","grenade"];function Bo(r,t,e,i,n,s,a,o,l){let h=o,c=null,u=r.world.raycast(t,e,i,n,s,a,o);u&&(h=u.t,c={type:"world",t:u.t});for(let f of r.vehicles){if(f===l||f.removed)continue;let d=Vf(t,e,i,n,s,a,f.x,f.y,f.z,f.h,f.spec.wid/2,f.spec.hgt/2,f.spec.len/2,h);d<h&&(h=d,c={type:"vehicle",v:f,t:d})}for(let f of r.npcs){if(f===l||f.removed)continue;let d=f.x,g=f.y,x=f.z;if(f.vehicle){let p=f.vehicle;d=p.x+Math.cos(p.h)*p.spec.wid*.22,x=p.z-Math.sin(p.h)*p.spec.wid*.22,g=p.y+.2}if(f.dead){let p=sr(t,e,i,n,s,a,d,g+.2,x,.45,h);p<h&&(h=p,c={type:"npc",n:f,t:p,dead:!0});continue}let m=sr(t,e,i,n,s,a,d,g+1.62,x,.2,h);m<h&&(h=m,c={type:"npc",n:f,t:m,head:!0}),m=sr(t,e,i,n,s,a,d,g+1.12,x,.36,h),m<h&&(h=m,c={type:"npc",n:f,t:m,head:!1}),m=sr(t,e,i,n,s,a,d,g+.5,x,.3,h),m<h&&(h=m,c={type:"npc",n:f,t:m,head:!1})}if(r.police.heli&&!r.police.heli.dead){let f=r.police.heli,d=sr(t,e,i,n,s,a,f.x,f.y,f.z,3,h);d<h&&(h=d,c={type:"heli",heli:f,t:d})}return c?(c.x=t+n*c.t,c.y=e+s*c.t,c.z=i+a*c.t,c):{type:"none",t:o,x:t+n*o,y:e+s*o,z:i+a*o}}var Fo=class{constructor(t){this.game=t,this.list=[],this.rocketGeo=new ee(.08,.08,.7,6).rotateX(Math.PI/2),this.rocketMat=new Le({color:"#556b2f"}),this.nadeGeo=new De(.12,8,6),this.nadeMat=new Le({color:"#3d4a2a"})}rocket(t,e,i,n,s,a,o){let l=new Ct(this.rocketGeo,this.rocketMat);l.position.set(t,e,i),l.lookAt(t+n,e+s,i+a),this.game.scene.add(l),this.list.push({kind:"rocket",m:l,x:t,y:e,z:i,vx:n*70,vy:s*70,vz:a*70,life:5,owner:o})}grenade(t,e,i,n,s,a,o){let l=new Ct(this.nadeGeo,this.nadeMat);l.position.set(t,e,i),this.game.scene.add(l),this.list.push({kind:"grenade",m:l,x:t,y:e,z:i,vx:n,vy:s,vz:a,life:2.6,owner:o})}update(t){let e=this.game,i=e.world;for(let n=this.list.length-1;n>=0;n--){let s=this.list[n];s.life-=t;let a=s.life<=0;if(s.kind==="rocket"){let o=Math.hypot(s.vx,s.vy,s.vz),l=s.vx/o,h=s.vy/o,c=s.vz/o,u=o*t,f=Bo(e,s.x,s.y,s.z,l,h,c,u,s.owner==="player"&&e.player.vehicle?e.player.vehicle:null);f.type!=="none"?(s.x=f.x-l*.3,s.y=f.y-h*.3,s.z=f.z-c*.3,a=!0):(s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t),e.effects.smoke(s.x,s.y,s.z,.3),e.effects.fireSmall(s.x,s.y,s.z)}else{s.vy-=18*t;let o=s.x+s.vx*t,l=s.y+s.vy*t,h=s.z+s.vz*t,c=i.groundHeight(o,h,l);l<c+.12&&(l=c+.12,s.vy=Math.abs(s.vy)*.35,s.vx*=.6,s.vz*=.6);for(let u of i.query(o,h,.3))o>u.minX&&o<u.maxX&&h>u.minZ&&h<u.maxZ&&l<u.maxY&&(s.x<=u.minX||s.x>=u.maxX?s.vx*=-.5:s.vz*=-.5,o=s.x,h=s.z);s.x=o,s.y=l,s.z=h,s.m.rotation.x+=t*8}s.m.position.set(s.x,s.y,s.z),a&&(e.scene.remove(s.m),this.list.splice(n,1),e.explosion(s.x,s.y,s.z,7,260,s.owner))}}};var Ee=r=>document.getElementById(r),Oo=class{constructor(t){this.game=t,this.mm=Ee("minimap"),this.mmc=this.mm.getContext("2d"),this.fm=Ee("fullmap"),this.fmc=this.fm.getContext("2d"),this.msgT=0,this.subT=0,this.helpT=0,this.popT=0,this.radioT=0,this.distT=0,this.lastDistrict="",this.mapOpen=!1,this.moneyShown=0,this.dmgFlash=0,this.waypoint=null,this.mapT=0,this.helpQueue=[],this.fm.addEventListener("click",e=>this.onMapClick(e)),this.fm.addEventListener("contextmenu",e=>{e.preventDefault(),this.waypoint=null})}msg(t,e="",i=3,n="#ffd34d"){let s=Ee("bigmsg");s.innerHTML=`<div class="big" style="color:${n}">${t}</div>${e?`<div class="bigsub">${e}</div>`:""}`,s.style.opacity=1,this.msgT=i}subtitle(t,e=4,i=""){let n=Ee("subtitle");n.innerHTML=i?`<span class="spk">${i}:</span> ${t}`:t,n.style.opacity=1,this.subT=e}help(t,e=5){let i=Ee("help");i.innerHTML=t,i.style.opacity=1,this.helpT=e}objective(t){let e=Ee("objective");e.innerHTML=t||"",e.style.display=t?"block":"none"}timer(t,e=""){let i=Ee("timer");if(t==null){i.style.display="none";return}i.style.display="block",i.innerHTML=`${e?`<small>${e}</small> `:""}${Gf(t)}`,i.classList.toggle("urgent",t<10)}counter(t){let e=Ee("counter");if(!t){e.style.display="none";return}e.style.display="block",e.innerHTML=t}popup(t){let e=Ee("popup");e.innerHTML=t,e.style.opacity=1,this.popT=2.5}vehicleName(t){this.popup(t)}radio(t){let e=Ee("radio");e.innerHTML=t?`<b>${t.name}</b><br><small>${t.genre}</small>`:"<b>RADIO OFF</b>",e.style.opacity=1,this.radioT=2.5}flashDamage(){this.dmgFlash=.5}damageFrom(t,e){let i=this.game.player,n=this.game.rig.yaw,s=Math.atan2(t-i.x,e-i.z)-n,a=Ee("dmgdir");a.style.transform=`translate(-50%,-50%) rotate(${-s}rad)`,a.style.opacity=1,this.dmgDirT=1}weaponChanged(){this.wpnPulse=.3}wantedUp(){this.game.audio.wanted(),this.starPulse=1}wantedCleared(){this.popup("Wanted level cleared")}update(t){let e=this.game,i=e.player,n=(m,p)=>{this[m]>0&&(this[m]-=t,this[m]<=0&&(Ee(p).style.opacity=0))};n("msgT","bigmsg"),n("subT","subtitle"),n("helpT","help"),n("popT","popup"),n("radioT","radio"),n("distT","district"),this.dmgDirT>0&&(this.dmgDirT-=t,Ee("dmgdir").style.opacity=Math.max(0,this.dmgDirT)),this.moneyShown+=(e.money-this.moneyShown)*Math.min(1,t*6),Math.abs(e.money-this.moneyShown)<1&&(this.moneyShown=e.money),Ee("money").textContent=Ge(this.moneyShown);let s=Math.floor(e.clock)%24,a=Math.floor(e.clock%1*60);Ee("clock").textContent=`${s<10?"0":""}${s}:${a<10?"0":""}${a}`,Ee("hpbar").style.width=Gt(i.health/i.maxHealth,0,1)*100+"%",Ee("hpbar").classList.toggle("low",i.health<30),Ee("arbar").style.width=Gt(i.armor/100,0,1)*100+"%",Ee("arwrap").style.display=i.armor>0?"block":"none";let o=$e[i.weapon],l="";o.clip&&(l=i.reloadT>0?"RELOADING":`${i.clip[i.weapon]||0} <small>/ ${i.ammo[i.weapon]||0}</small>`),Ee("weapon").innerHTML=`<span class="wicon">${o.icon}</span><span class="wname">${o.name}</span><span class="ammo">${l}</span>`;let h=e.police.level,c=h>0&&!e.police.seen&&Math.floor(e.police.flash*3)%2===0,u="";for(let m=1;m<=5;m++)u+=`<span class="star ${m<=h?c?"on dim":"on":""}">\u2605</span>`;Ee("stars").innerHTML=u;let f=i.vehicle?i.aiming:!o.melee&&!i.swimming;Ee("crosshair").style.display=f&&!i.dead?"block":"none",Ee("crosshair").classList.toggle("aim",i.aiming);let d=Ee("speedo");if(i.vehicle&&i.vehicle.isAircraft){let m=i.vehicle;d.style.display="block";let p=m.spec.kind==="heli"?"":`<div class="fl">THR ${Math.round(m.thr*100)}%</div>`;d.innerHTML=`${Math.round(Math.hypot(m.vx,m.vy,m.vz)*3.6)}<small> km/h</small><div class="fl">ALT ${Math.max(0,Math.round(m.altitude))} m</div>${p}<div class="vhp"><div style="width:${Gt(m.health/m.maxHealth,0,1)*100}%"></div></div>`}else i.vehicle?(d.style.display="block",d.innerHTML=`${Math.round(Math.abs(i.vehicle.forwardSpeed)*3.6)}<small> km/h</small><div class="vhp"><div style="width:${Gt(i.vehicle.health/i.vehicle.maxHealth,0,1)*100}%"></div></div>`):d.style.display="none";this.dmgFlash>0&&(this.dmgFlash-=t);let g=i.health<25&&!i.dead?.35+Math.sin(e.time*6)*.15:0;Ee("vignette").style.opacity=Math.max(this.dmgFlash*1.5,g);let x=e.world.districtAt(i.x,i.z);if(x!==this.lastDistrict){this.lastDistrict=x;let m=Ee("district");m.textContent=x,m.style.opacity=1,this.distT=3}Ee("stamina").style.width=i.stamina*100+"%",Ee("stamwrap").style.opacity=i.stamina<.99&&!i.vehicle?1:0,this.mapT-=t,this.mapT<=0&&(this.mapT=1/30,this.drawMinimap()),this.mapOpen&&this.drawFullMap()}route(t,e,i,n){let s=c=>Gt(Math.round((c+Re)/he),0,Zt),a=[s(t),s(e)],o=[s(i),s(n)],l=[[t,e],[Wt(a[0]),Wt(a[1])]];return Math.abs(t-Wt(a[0]))<Math.abs(e-Wt(a[1]))?l.push([Wt(a[0]),Wt(o[1])]):l.push([Wt(o[0]),Wt(a[1])]),l.push([Wt(o[0]),Wt(o[1])],[i,n]),l}drawMinimap(){let t=this.game,e=t.player,i=this.mmc,n=this.mm.width,s=this.mm.height,a=n/2,o=s/2,l=n/2-4,h=e.vehicle?e.vehicle.x:e.x,c=e.vehicle?e.vehicle.z:e.z,u=e.vehicle?e.vehicle.speed:0,f=n/220*(e.vehicle?Gt(.85-u*.008,.45,.85):1),d=t.rig.yaw+Math.PI,g=t.world.mapCanvas,x=t.world.mapExt,m=g.width/(x*2);i.save(),i.clearRect(0,0,n,s),i.beginPath(),i.arc(a,o,l,0,Math.PI*2),i.clip(),i.fillStyle="#1b4e66",i.fillRect(0,0,n,s),i.translate(a,o),i.rotate(d);let p=f/m;i.drawImage(g,-(h+x)*m*p,-(c+x)*m*p,g.width*p,g.height*p);let _=t.gpsTarget();if(_){let b=this.route(h,c,_.x,_.z);i.strokeStyle=_.color||"#c04dff",i.lineWidth=4,i.lineJoin="round",i.beginPath(),b.forEach(([k,q],B)=>{let X=(k-h)*f,Q=(q-c)*f;B?i.lineTo(X,Q):i.moveTo(X,Q)}),i.stroke()}i.restore();let v=Math.cos(d),y=Math.sin(d);for(let b of t.blips()){let k=(b.x-h)*f,q=(b.z-c)*f,B=k*v-q*y,X=k*y+q*v,Q=Math.hypot(B,X),$=!1;if(Q>l-8){if(!b.edge)continue;B*=(l-8)/Q,X*=(l-8)/Q,$=!0}this.drawBlip(i,a+B,o+X,b,$)}i.save(),i.translate(a,o);let T=e.vehicle?e.vehicle.h:e.h;i.rotate(d-T+Math.PI),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-9),i.lineTo(6,7),i.lineTo(0,3),i.lineTo(-6,7),i.closePath(),i.fill(),i.stroke(),i.restore();let S=-Math.sin(d)*0+0,I=-1,R=S*v-I*y,w=S*y+I*v;i.fillStyle="#fff",i.font="bold 12px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("N",a+R*(l-10),o+w*(l-10)),i.strokeStyle=t.police.level>0?Math.floor(t.time*4)%2?"#ff2b2b":"#2b6bff":"rgba(0,0,0,0.6)",i.lineWidth=4,i.beginPath(),i.arc(a,o,l,0,Math.PI*2),i.stroke()}drawBlip(t,e,i,n,s){t.save(),t.translate(e,i);let a=n.size||6;s?(t.fillStyle=n.color,t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.arc(0,0,a*.8,0,Math.PI*2),t.fill(),t.stroke()):n.icon?(t.fillStyle="#111",t.beginPath(),t.arc(0,0,a+3,0,Math.PI*2),t.fill(),t.fillStyle=n.color,t.font=`bold ${a*1.7}px sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(n.icon,0,1)):n.shape==="square"?(t.fillStyle=n.color,t.strokeStyle="#000",t.fillRect(-a/2,-a/2,a,a),t.strokeRect(-a/2,-a/2,a,a)):(t.fillStyle=n.color,t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.arc(0,0,a/2,0,Math.PI*2),t.fill(),t.stroke()),t.restore()}toggleMap(t){if(this.mapOpen=t??!this.mapOpen,Ee("mapwrap").style.display=this.mapOpen?"flex":"none",this.mapOpen){let e=Math.min(innerWidth,innerHeight)*.86;this.fm.width=this.fm.height=Math.floor(e*Math.min(devicePixelRatio,2)),this.fm.style.width=this.fm.style.height=e+"px"}}mapToWorld(t,e){let i=this.game.world.mapExt;return{x:t/this.fm.width*i*2-i,z:e/this.fm.height*i*2-i}}onMapClick(t){let e=this.fm.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*this.fm.width,n=(t.clientY-e.top)/e.height*this.fm.height,s=this.mapToWorld(i,n);this.waypoint=this.waypoint&&Math.hypot(this.waypoint.x-s.x,this.waypoint.z-s.z)<25?null:s}drawFullMap(){let t=this.game,e=this.fmc,i=this.fm.width,n=t.world.mapExt,s=i/(n*2);e.drawImage(t.world.mapCanvas,0,0,i,i),e.fillStyle="rgba(0,0,0,0.15)",e.fillRect(0,0,i,i);let a=t.player,o=t.gpsTarget();if(o){let c=this.route(a.x,a.z,o.x,o.z);e.strokeStyle=o.color||"#c04dff",e.lineWidth=4,e.beginPath(),c.forEach(([u,f],d)=>{let g=(u+n)*s,x=(f+n)*s;d?e.lineTo(g,x):e.moveTo(g,x)}),e.stroke()}for(let c of t.blips(!0))this.drawBlip(e,(c.x+n)*s,(c.z+n)*s,{...c,size:(c.size||6)*i/700},!1);e.fillStyle="rgba(255,255,255,0.75)",e.font=`bold ${i/50}px sans-serif`,e.textAlign="center";let l=[["WEST PALMS",-320,0],["DOWNTOWN",0,-40],["MIDTOWN",180,-300],["CORAL BEACH",450,-250],["THE DOCKS",470,300],["MIDTOWN",0,360]];for(let[c,u,f]of l)e.fillText(c,(u+n)*s,(f+n)*s);e.save(),e.translate((a.x+n)*s,(a.z+n)*s),e.rotate(Math.PI-(a.vehicle?a.vehicle.h:a.h)),e.fillStyle="#fff",e.strokeStyle="#000",e.lineWidth=2;let h=i/90;e.beginPath(),e.moveTo(0,-h),e.lineTo(h*.7,h),e.lineTo(0,h*.4),e.lineTo(-h*.7,h),e.closePath(),e.fill(),e.stroke(),e.restore()}showShop(t,e,i,n){let s=Ee("shop");s.style.display="block";let a=()=>{s.innerHTML=`<h2>${t}</h2><div class="shopmoney">${Ge(this.game.money)}</div>`+e.map((o,l)=>`<div class="shopitem ${o.disabled?"dis":""}" data-i="${l}"><span class="k">${l+1}</span><span class="n">${o.name}</span><span class="d">${o.desc||""}</span><span class="p">${o.price?Ge(o.price):""}</span></div>`).join("")+'<div class="shopclose">Walk away or press <b>Esc</b> / tap here to close</div>',s.querySelectorAll(".shopitem").forEach(o=>o.addEventListener("click",()=>{i(+o.dataset.i),a()})),s.querySelector(".shopclose").addEventListener("click",()=>n())};a(),this.shopRender=a,this.shopOpen=!0}hideShop(){Ee("shop").style.display="none",this.shopOpen=!1}};var qc={compact:{name:"Pico",len:3.8,wid:1.75,hgt:1.45,mass:900,accel:11,maxSpeed:38,grip:7,steer:.62,brake:24,health:700,cabin:[.55,-.15]},sedan:{name:"Meridian",len:4.6,wid:1.9,hgt:1.45,mass:1300,accel:12.5,maxSpeed:45,grip:7.5,steer:.55,brake:26,health:900,cabin:[.5,-.1]},taxi:{name:"Solano Cab",len:4.6,wid:1.9,hgt:1.45,mass:1300,accel:12.5,maxSpeed:44,grip:7.5,steer:.55,brake:26,health:900,cabin:[.5,-.1]},sports:{name:"Furia GT",len:4.4,wid:1.98,hgt:1.15,mass:1200,accel:20,maxSpeed:66,grip:9.5,steer:.55,brake:34,health:800,cabin:[.42,-.2]},muscle:{name:"Stallion",len:4.8,wid:2,hgt:1.3,mass:1500,accel:17,maxSpeed:56,grip:6.2,steer:.52,brake:26,health:1e3,cabin:[.42,-.15]},police:{name:"Interceptor",len:4.7,wid:1.95,hgt:1.45,mass:1500,accel:17,maxSpeed:58,grip:8.5,steer:.55,brake:32,health:1200,cabin:[.5,-.1]},suv:{name:"Ranger",len:4.8,wid:2.05,hgt:1.85,mass:2e3,accel:12,maxSpeed:42,grip:7,steer:.5,brake:24,health:1300,cabin:[.6,-.1]},van:{name:"Mule Van",len:5.4,wid:2.1,hgt:2.4,mass:2300,accel:9,maxSpeed:35,grip:6.5,steer:.5,brake:22,health:1400,cabin:[.8,0]},truck:{name:"Hauler",len:7.2,wid:2.4,hgt:3.1,mass:5500,accel:6.5,maxSpeed:31,grip:6,steer:.45,brake:18,health:2200,cabin:[.3,.3]},armored:{name:"Strongbox",len:6.2,wid:2.4,hgt:2.7,mass:6500,accel:8,maxSpeed:36,grip:7,steer:.45,brake:20,health:3500,cabin:[.3,.3]}},ry=["#c0392b","#2980b9","#ecf0f1","#2c3e50","#16a085","#f39c12","#8e44ad","#7f8c8d","#d35400","#27ae60","#111","#bdc3c7","#e84393","#0b3d91","#6d4c41"],cd=new Map;function ay(r){let t=cd.get(r);return t||(t=new Ji({color:r,metalness:.55,roughness:.32,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.4}),cd.set(r,t)),t}var Pe={glass:new Ji({color:"#0b1218",metalness:.3,roughness:.03,envMapIntensity:1.8}),tire:new te({color:"#141414",roughness:.92}),rim:new te({color:"#d0d4d8",metalness:1,roughness:.22}),chrome:new te({color:"#e6e8ea",metalness:1,roughness:.12}),dark:new te({color:"#1c1d1f",roughness:.6,metalness:.2}),head:new oe({color:new bt(2.2,2.1,1.8)}),tail:new oe({color:new bt(1.4,.05,.05)}),red:new oe({color:new bt(3,.1,.1)}),blue:new oe({color:new bt(.1,.4,3)}),off:new oe({color:"#333"}),yellow:new te({color:"#ffd21a",roughness:.4,emissive:"#3a2a00"}),burnt:new te({color:"#141414",roughness:1}),white:new Ji({color:"#f2f2f2",metalness:.2,roughness:.3,clearcoat:1,clearcoatRoughness:.05}),steel:new te({color:"#8f969c",metalness:.9,roughness:.35}),cargo:new te({color:"#e8e8e8",roughness:.6})},oy=new ee(.36,.36,.27,22).rotateZ(Math.PI/2),ly=new ee(.235,.235,.29,14).rotateZ(Math.PI/2),ea={sedan:{belt:.58,pts:[[-.47,0],[-.5,.12],[-.5,.48],[-.47,.56],[-.37,.59],[-.27,.62],[-.19,.86],[-.12,.96],[.06,.98],[.13,.94],[.29,.62],[.36,.58],[.47,.52],[.5,.42],[.5,.12],[.47,0]]},sports:{belt:.6,pts:[[-.47,0],[-.5,.15],[-.5,.5],[-.46,.6],[-.32,.64],[-.2,.82],[-.06,.97],[.07,.97],[.15,.9],[.31,.6],[.43,.5],[.5,.34],[.5,.14],[.47,0]]},muscle:{belt:.62,pts:[[-.47,0],[-.5,.12],[-.5,.58],[-.45,.62],[-.29,.63],[-.21,.92],[-.15,.98],[.06,.98],[.12,.93],[.24,.64],[.47,.6],[.5,.52],[.5,.12],[.47,0]]},compact:{belt:.58,pts:[[-.46,0],[-.5,.12],[-.5,.62],[-.48,.86],[-.43,.97],[.08,.98],[.15,.93],[.3,.62],[.45,.55],[.5,.42],[.5,.12],[.46,0]]},suv:{belt:.6,pts:[[-.46,0],[-.5,.1],[-.5,.9],[-.47,.98],[.17,.98],[.23,.94],[.33,.64],[.47,.59],[.5,.46],[.5,.1],[.46,0]]},van:{belt:.6,glassFrom:.2,pts:[[-.47,0],[-.5,.06],[-.5,.95],[-.47,.99],[.27,.99],[.32,.95],[.42,.63],[.49,.56],[.5,.42],[.5,.06],[.47,0]]},armored:{belt:.66,glassFrom:.26,pts:[[-.48,0],[-.5,.06],[-.5,.96],[-.48,.99],[.3,.99],[.34,.95],[.42,.68],[.49,.6],[.5,.45],[.5,.06],[.48,0]]}};ea.taxi=ea.sedan;ea.police=ea.sedan;function Wc(r,t,e){return Xc(r,1,t,e)}function Xc(r,t,e,i){let n=1-t,s=o=>i?o[t]<=e:o[t]>=e,a=[];for(let o=0;o<r.length;o++){let l=r[o],h=r[(o+1)%r.length],c=s(l),u=s(h);if(c&&a.push(l),c!==u){let f=(e-l[t])/(h[t]-l[t]),d=[0,0];d[t]=e,d[n]=l[n]+(h[n]-l[n])*f,a.push(d)}}return a}function ta(r,t,e,i=null){let n=new es(r.map(([o,l])=>new st(o,l))),s=Math.max(.05,t-e*2),a=new Qs(n,{depth:s,bevelEnabled:!0,bevelThickness:e,bevelSize:e*.8,bevelSegments:3,curveSegments:4});if(a.rotateY(-Math.PI/2),a.translate(s/2,0,0),i){let o=a.attributes.position;for(let l=0;l<o.count;l++){let h=o.getY(l);o.setX(l,o.getX(l)*i(h))}}return a.deleteAttribute("uv"),a=Xf(a,1e-4),qf(a,.7)}function hy(r,t){let e=qc[r],i=new me,n=new me;i.add(n);let s=e.len,a=e.wid,o=e.hgt,l=ay(t),h={body:n,wheels:[],frontPivots:[],paintMeshes:[],lightbar:null},c=.3,u=(_,v)=>{let y=new Ct(_,v);return y.castShadow=!0,n.add(y),y},f=ea[r],d=c+(o-c)*.6,g=s/2;if(f){let _=o-c,v=f.pts.map(([pt,St])=>[pt*s,c+St*_]);d=c+f.belt*_;let y=c+.98*_;h.paintMeshes.push(u(ta(Wc(v,d+.02,!0),a,.12),l));let T=a*.94,S=pt=>1-.14*Math.max(0,Math.min(1,(pt-d)/(y-d))),I=Wc(v,d-.02,!1);if(f.glassFrom!=null){let pt=f.glassFrom*s;h.paintMeshes.push(u(ta(Xc(I,0,pt,!0),T,.08,S),l)),I=Xc(I,0,pt,!1)}u(ta(I,T,.08,S),Pe.glass);let R=Wc(I,y-.07,!1);R.length>2&&h.paintMeshes.push(u(ta(R,T*.86+.02,.06),l));let w=I.map(pt=>pt[0]),b=Math.min(...w),k=Math.max(...w),q=y-d,B=new _t(T*.9,q,.12);B.translate(0,d+q/2,b+(k-b)*.5),f.glassFrom==null&&h.paintMeshes.push(u(B,l));let X=new _t(a+.02,.12,s*.62);X.translate(0,c+.06,0),u(X,Pe.dark);let Q=new _t(a*.5,.18,.06);Q.translate(0,c+.25,s/2+.02),u(Q,Pe.dark);let $=new _t(a*.96,.12,.12);$.translate(0,c+.1,s/2-.02);let rt=new _t(a*.96,.12,.12);rt.translate(0,c+.1,-s/2+.02),u($,Pe.dark),u(rt,Pe.dark);for(let pt of[-1,1]){let St=new _t(.22,.12,.16);St.translate(pt*(a/2+.06),d+.08,k-.15),h.paintMeshes.push(u(St,l))}let K=new _t(T+.02,.03,(k-b)*.8);K.translate(0,d+.005,(b+k)/2),u(K,Pe.chrome),g=s/2}else{let v=[[-1.1,.3],[-1.1,2.4],[.8,2.45],[1.1,2.1],[1.1,.3]].map(([I,R])=>[I+s/2-1.1,R]);h.paintMeshes.push(u(ta(v,a,.1),l));let y=new _t(a*.86,.7,.05);y.translate(0,1.9,s/2-.12),y.rotateX(0),u(y,Pe.glass);let T=new _t(a+.1,o-.9,s-2.2-.3);T.translate(0,c+.6+(o-.9)/2,-2.2/2-.1),u(T,Pe.cargo);let S=new _t(a*.9,.4,s-.2);S.translate(0,c+.25,0),u(S,Pe.dark),d=1.6}if(r==="armored"){let _=new _t(a+.06,.1,s*.55);_.translate(0,o*.45,-s*.15),u(_,Pe.steel)}if(r==="sports"){let _=new _t(a*.86,.05,.32);_.translate(0,c+(o-c)*.66+.18,-s/2+.22),u(_,Pe.dark);for(let v of[-.6,.6]){let y=new _t(.05,.18,.1);y.translate(v,c+(o-c)*.64+.08,-s/2+.25),u(y,Pe.dark)}}if(r==="muscle"){for(let v of[-.18,.18])new _t(.14,.01,s*.95).translate(v,0,0);let _=new _t(.55,.1,.7);_.translate(0,c+(o-c)*.62+.04,s*.3),u(_,Pe.dark)}if(r==="taxi"){let _=new _t(.7,.2,.28);_.translate(0,o+.1,-s*.05),u(_,Pe.yellow)}if(r==="police"){let _=new _t(a+.03,.34,s*.42);_.translate(0,d-.25,0),u(_,Pe.white);let v=new me;v.position.set(0,o+.06,-s*.04);let y=Ho(.55,.12,.25,Pe.red,.3,0,0,v),T=Ho(.55,.12,.25,Pe.blue,-.3,0,0,v);n.add(v),h.lightbar={r:y,b:T}}let x=c+(f?(d-c)*.62:.4);for(let _ of[-1,1]){let v=new _t(.36,.11,.06);v.translate(_*(a/2-.3),x,g+.01),u(v,Pe.head)}h.tails=[Ho(.42,.1,.05,Pe.tail,a/2-.32,x,-s/2-.03,n),Ho(.42,.1,.05,Pe.tail,-a/2+.32,x,-s/2-.03,n)];let m=s/2-(r==="truck"?1.2:Math.min(.95,s*.19)),p=[[a/2-.12,m,!0],[-a/2+.12,m,!0],[a/2-.12,-m,!1],[-a/2+.12,-m,!1]];r==="truck"&&p.push([a/2-.12,-m+1,!1],[-a/2+.12,-m+1,!1]),cy(n,h);for(let[_,v,y]of p){let T=new me;T.position.set(_,.36,v);let S=new me,I=new Ct(oy,Pe.tire);I.castShadow=!0;let R=new Ct(ly,Pe.rim);S.add(I,R),T.add(S),i.add(T),h.wheels.push(S),y&&h.frontPivots.push(T)}return{group:i,parts:h}}function Ho(r,t,e,i,n,s,a,o){let l=new Ct(new _t(r,t,e),i);return l.position.set(n,s,a),l.castShadow=!0,o.add(l),l}function cy(r,t){let e=new Set(t.tails),i=new Map;r.updateMatrixWorld(!0);for(let s of[...r.children]){if(!s.isMesh||e.has(s))continue;let a=s.material;i.has(a)||i.set(a,[]);let o=s.geometry.clone();s.updateMatrix(),o.applyMatrix4(s.matrix),i.get(a).push(o.index?o.toNonIndexed():o),r.remove(s)}let n=new Set(t.paintMeshes.map(s=>s.material));t.paintMeshes=[];for(let[s,a]of i){let o=0;for(let d of a)o+=d.attributes.position.count;let l=new Float32Array(o*3),h=new Float32Array(o*3),c=0;for(let d of a)l.set(d.attributes.position.array,c*3),h.set(d.attributes.normal.array,c*3),c+=d.attributes.position.count;let u=new pe;u.setAttribute("position",new we(l,3)),u.setAttribute("normal",new we(h,3)),u.computeBoundingSphere();let f=new Ct(u,s);f.castShadow=!0,r.add(f),n.has(s)&&t.paintMeshes.push(f)}}var uy=1,Vi=class{constructor(t,e,i,n,s,a){this.id=uy++,this.game=t,this.type=e,this.spec=qc[e],this.color=a||(e==="taxi"?"#f5c518":e==="police"?"#15171c":e==="armored"?"#4a5560":Fe(ry));let{group:o,parts:l}=hy(e,this.color);this.model=o,this.parts=l,t.scene.add(o),this.x=i,this.z=n,this.h=s,this.y=t.world.groundHeight(i,n),this.vx=0,this.vz=0,this.vy=0,this.spin=0,this.steerAngle=0,this.forwardSpeed=0,this.ctl={throttle:0,steer:0,handbrake:0},this.health=this.spec.health,this.maxHealth=this.spec.health,this.driver=null,this.dead=!1,this.burnTimer=-1,this.sirenOn=!1,this.sinking=0,this.airTime=0,this.grounded=!0,this.lastCrash=0,this.ai=null,this.persistent=!1,this.mission=null,this.smokeT=0,this.horn=0,this.radius=Math.hypot(this.spec.len,this.spec.wid)/2;let h=new Ct(new qe(5,9).rotateX(-Math.PI/2).translate(0,.06,this.spec.len/2+4.5),t.headlightMat);h.visible=!1,o.add(h),this.glow=h,this.syncModel(0)}get speed(){return Math.hypot(this.vx,this.vz)}circles(){let t=this.spec,e=t.wid/2,i=Math.sin(this.h),n=Math.cos(this.h),s=t.len/2-e,a=[{x:this.x+i*s,z:this.z+n*s,r:e,ox:i*s,oz:n*s},{x:this.x-i*s,z:this.z-n*s,r:e,ox:-i*s,oz:-n*s}];return t.len>5&&a.push({x:this.x,z:this.z,r:e,ox:0,oz:0}),a}damage(t,e){this.dead||(this.health-=t,this.health<=0&&this.burnTimer<0&&(this.health=0,this.burnTimer=3.5+Math.random()*1.5),e==="player"&&this.ai&&this.ai.onAttacked&&this.ai.onAttacked())}update(t){let e=this.game,i=e.world,n=this.spec,s=this.dead||this.sinking>0?{throttle:0,steer:0,handbrake:1}:this.ctl,a=i.groundHeight(this.x,this.z,this.y);this.grounded=this.y<=a+.08;let o=Math.sin(this.h),l=Math.cos(this.h),h=-l,c=o,u=this.vx*o+this.vz*l,f=this.vx*h+this.vz*c,d=this.health<this.maxHealth*.25?.6:1;if(this.grounded){this.airTime=0,s.throttle>0?u<-1?u+=n.brake*t*s.throttle:u+=n.accel*d*s.throttle*t*Math.max(0,1-Math.max(0,u)/n.maxSpeed):s.throttle<0?u>1?u-=n.brake*t*-s.throttle:u-=n.accel*.6*-s.throttle*t*Math.max(0,1-Math.max(0,-u)/(n.maxSpeed*.3)):u-=Math.sign(u)*Math.min(Math.abs(u),2.2*t),s.handbrake&&(u-=Math.sign(u)*Math.min(Math.abs(u),9*t));let m=n.len*.5,p=(i.groundHeight(this.x+o*m,this.z+l*m,this.y)-i.groundHeight(this.x-o*m,this.z-l*m,this.y))/n.len;Math.abs(p)<1.2&&(u-=9.8*p*t*.85,this.slope=p);let _=e.weather?1-e.weather.rain*.22:1,v=(s.handbrake?n.grip*.16:n.grip*(Math.abs(f)>7?.55:1))*_;f-=f*Math.min(1,v*t);let y=Math.min(1,Math.abs(u)/n.maxSpeed),T=s.steer*n.steer*(1-.6*y);this.steerAngle+=(T-this.steerAngle)*Math.min(1,10*t);let S=u*Math.tan(this.steerAngle)/(n.len*.6);s.handbrake&&Math.abs(u)>5&&(S*=1.4),this.h+=(S+this.spin)*t}else this.airTime+=t,this.h+=this.spin*t,this.vy-=22*t;this.spin*=Math.exp(-3.5*t),this.vx=o*u+h*f,this.vz=l*u+c*f,this.forwardSpeed=u,this.lateralSpeed=f,this.x+=this.vx*t,this.z+=this.vz*t;let g=i.groundHeight(this.x,this.z,this.y),x=i.smoothGround(this.x,this.z,this.y);if(this.grounded){let m=this.lastSG==null?0:(x-this.lastSG)/Math.max(t,.001);g<a-.35||(this.vy-m)/Math.max(t,.001)>26?(this.vy-=22*t,this.y+=this.vy*t,this.y<g&&(this.y=g)):(this.vy=Math.max(-25,Math.min(18,m)),this.y=g)}else this.y+=this.vy*t,this.y<=g&&(this.vy<-9&&(this.damage((-this.vy-9)*25),e.audio&&e.audio.crash(Math.min(1,-this.vy/20),this)),this.y=g,this.vy=0);if(this.lastSG=this.y<=g+.05?x:null,i.isWater(this.x,this.z)&&this.y<fi+.3&&(this.sinking+=t,this.vx*=Math.exp(-2*t),this.vz*=Math.exp(-2*t),this.sinking>.1&&!this.splashed&&(this.splashed=!0,e.effects.splash(this.x,fi,this.z)),this.sinking>4&&!this.dead&&(this.dead=!0,this.health=0)),this.burnTimer>=0&&!this.dead)this.burnTimer-=t,this.smokeT-=t,this.smokeT<0&&(this.smokeT=.05,e.effects.fire(this.x+ct(-.5,.5),this.y+1,this.z+ct(-.5,.5))),this.burnTimer<=0&&this.explode();else if(!this.dead&&this.health<this.maxHealth*.3&&(this.smokeT-=t,this.smokeT<0)){this.smokeT=this.health<this.maxHealth*.15?.08:.18;let m=Math.sin(this.h)*n.len*.4,p=Math.cos(this.h)*n.len*.4;e.effects.smoke(this.x+m,this.y+n.hgt*.6,this.z+p,this.health<this.maxHealth*.15?.25:.6)}this.syncModel(t)}explode(){if(!(this.dead&&this.exploded)){this.dead=!0,this.exploded=!0,this.health=0,this.burnTimer=-1;for(let t of this.parts.paintMeshes)t.material=Pe.burnt;this.vy=7,this.y+=.1,this.spin+=ct(-2,2),this.game.explosion(this.x,this.y+.8,this.z,8,220,this.lastAttacker||null,this)}}syncModel(t){let e=this.model;if(e.position.set(this.x,this.y,this.z),e.rotation.order="YXZ",e.rotation.y=this.h,this.grounded){let l=this.game.world,h=this.spec,c=Math.sin(this.h),u=Math.cos(this.h),f=-u,d=c,g=l.groundHeight(this.x+c*h.len*.45,this.z+u*h.len*.45,this.y),x=l.groundHeight(this.x-c*h.len*.45,this.z-u*h.len*.45,this.y),m=l.groundHeight(this.x+f*h.wid*.45,this.z+d*h.wid*.45,this.y),p=l.groundHeight(this.x-f*h.wid*.45,this.z-d*h.wid*.45,this.y),_=Math.abs(g-x)<2?-Math.atan2(g-x,h.len*.9):0,v=Math.abs(m-p)<1?Math.atan2(m-p,h.wid*.9):0;this.tiltP=(this.tiltP||0)+(_-(this.tiltP||0))*Math.min(1,t*12||1),this.tiltR=(this.tiltR||0)+(v-(this.tiltR||0))*Math.min(1,t*12||1)}else this.tiltP=(this.tiltP||0)*.98,this.tiltR=(this.tiltR||0)*.98;e.rotation.x=this.tiltP||0,e.rotation.z=this.tiltR||0;let i=this.parts.body,n=Gt((this.lateralSpeed||0)*.012,-.08,.08),s=this.grounded?Gt(-(this.ctl.throttle||0)*.02,-.04,.04):Gt(-this.vy*.025,-.35,.35);i.rotation.z=Nn.lerp(i.rotation.z,n,Math.min(1,t*6)),i.rotation.x=Nn.lerp(i.rotation.x,s,Math.min(1,t*5)),this.sinking>0&&(e.rotation.x=Math.min(.4,this.sinking*.1));let a=(this.forwardSpeed||0)*t/.36;for(let l of this.parts.wheels)l.rotation.x+=a;for(let l of this.parts.frontPivots)l.rotation.y=this.steerAngle;let o=!this.dead&&(this.ctl.throttle<0&&this.forwardSpeed>.5||this.ctl.handbrake);for(let l of this.parts.tails)l.scale.setScalar(o?1.4:1);if(this.parts.lightbar){let l=this.sirenOn&&!this.dead,h=Math.floor(performance.now()/160)%2;this.parts.lightbar.r.material=l&&h?Pe.red:Pe.off,this.parts.lightbar.b.material=l&&!h?Pe.blue:Pe.off}this.glow.visible=!this.dead&&this.game.nightFactor>.35&&this.driver!=null}collideStatic(){let t=this.game.world,e=0;for(let i of this.circles()){let n=t.query(i.x,i.z,i.r+.2);for(let s of n){if(s.maxY<this.y+.3||s.minY>this.y+this.spec.hgt)continue;let a=bn(i.x,i.z,i.r,s);if(!a)continue;if(s.type==="lamp"&&this.speed>7){t.knockLamp(s.lamp,this.vx,this.vz),this.vx*=.82,this.vz*=.82,this.game.audio&&this.game.audio.crash(.4,this),this.driver==="player"&&this.game.police.crime("property",this.x,this.z);continue}this.x+=a.nx*a.pen,this.z+=a.nz*a.pen,i.x+=a.nx*a.pen,i.z+=a.nz*a.pen;let o=this.vx*a.nx+this.vz*a.nz;if(o<0){let l=-o*a.nx*1.3,h=-o*a.nz*1.3;this.vx+=l,this.vz+=h,this.vx*=.97,this.vz*=.97,this.spin+=(i.oz*l-i.ox*h)*.06,e=Math.max(e,-o)}}}return e>4&&this.onImpact(e),e}onImpact(t,e=1){let i=this.game.time;this.damage(t*t*.4*e),i-this.lastCrash>.25&&(this.lastCrash=i,this.game.audio&&this.game.audio.crash(Math.min(1,t/25),this),t>8&&this.game.effects.sparks(this.x,this.y+.6,this.z,Math.min(20,t|0)),this.driver==="player"&&this.game.camShake(Math.min(.6,t*.02)))}remove(){this.game.scene.remove(this.model),this.removed=!0}};function ud(r,t){for(let e=0;e<r.length;e++){let i=r[e];for(let n=e+1;n<r.length;n++){let s=r[n],a=i.x-s.x,o=i.z-s.z,l=i.radius+s.radius;if(a*a+o*o>l*l||Math.abs(i.y-s.y)>2)continue;let h=i.circles(),c=s.circles(),u=!1;for(let f of h){for(let d of c){let g=f.x-d.x,x=f.z-d.z,m=Math.hypot(g,x),p=f.r+d.r;if(m>=p||m<1e-4)continue;let _=g/m,v=x/m,y=p-m,T=i.spec.mass*(i.dead?1.5:1),S=s.spec.mass*(s.dead?1.5:1),I=S/(T+S),R=T/(T+S);i.x+=_*y*I,i.z+=v*y*I,s.x-=_*y*R,s.z-=v*y*R;let w=(i.vx-s.vx)*_+(i.vz-s.vz)*v;if(w<0){let b=-1.25*w/(1/T+1/S);i.vx+=_*b/T,i.vz+=v*b/T,s.vx-=_*b/S,s.vz-=v*b/S,i.spin+=(f.oz*_-f.ox*v)*b/T*.05,s.spin-=(d.oz*_-d.ox*v)*b/S*.05;let k=-w;if(k>3){let B=i.driver==="player"||s.driver==="player"?1:.4;if(i.onImpact(k*Math.sqrt(S/T)*.8,B),s.onImpact(k*Math.sqrt(T/S)*.8,B),i.driver==="player"||s.driver==="player"){let X=i.driver==="player"?s:i;X.lastAttacker="player",X.ai&&X.ai.onRammed&&X.ai.onRammed(k),X.type==="police"&&k>6&&t.police.crime("copcar",X.x,X.z)}i.ai&&i.ai.onRammed&&s.driver!=="player"&&i.ai.onRammed(k*.3),s.ai&&s.ai.onRammed&&i.driver!=="player"&&s.ai.onRammed(k*.3)}}u=!0;break}if(u)break}}}}var fd=[[1,0],[-1,0],[0,1],[0,-1]],Go=class{constructor(t,e){this.game=t,this.v=e,e.ai=this,this.stuckT=0,this.reverseT=0,this.reverseSteer=0,this.ignoreT=0,this.blockedT=0}steerTo(t,e){let i=this.v,n=Math.atan2(t-i.x,e-i.z),s=Ri(i.h,n);return this.angErr=s,Gt(s*2.6,-1,1)}drive(t,e,i,n){let s=this.v,a=this.steerTo(e,i);n*=Gt(1.2-Math.abs(this.angErr)/1.4,.3,1);let o=Gt((n-s.forwardSpeed)*.35,-1,1);if(Math.abs(this.angErr)>1.3&&s.forwardSpeed>8&&(o=-.6),this.reverseT>0){this.reverseT-=t,s.ctl.throttle=-1,s.ctl.steer=this.reverseSteer,s.ctl.handbrake=0;return}o>.3&&Math.abs(s.forwardSpeed)<.8?(this.stuckT+=t,this.stuckT>1.4&&(this.stuckT=0,this.reverseT=1.1,this.reverseSteer=-Math.sign(a||1))):this.stuckT=Math.max(0,this.stuckT-t),Math.abs(this.angErr)>2.4&&Math.abs(s.forwardSpeed)<4&&n>2&&(this.reverseT=.9,this.reverseSteer=-Math.sign(this.angErr)),s.ctl.throttle=o,s.ctl.steer=a,s.ctl.handbrake=0}obstacleAhead(t,e=1.8){let i=this.v,n=this.game,s=Math.sin(i.h),a=Math.cos(i.h),o=-a,l=s,h=1/0,c=(f,d,g)=>{let x=f-i.x,m=d-i.z,p=x*s+m*a;if(p<=0||p>t)return;Math.abs(x*o+m*l)<e+g&&(h=Math.min(h,p))};for(let f of n.vehicles)f===i||f.removed||Math.abs(f.x-i.x)>t+5||Math.abs(f.z-i.z)>t+5||c(f.x,f.z,f.spec.wid/2);let u=n.player;!u.vehicle&&!u.dead&&c(u.x,u.z,.4);for(let f of n.npcs)f.dead||f.vehicle||Math.abs(f.x-i.x)>t||Math.abs(f.z-i.z)>t||c(f.x,f.z,.4);return h}},Vo=class r extends Go{constructor(t,e,i,n,s,a){super(t,e),this.kind="traffic",this.i=i,this.j=n,this.di=s,this.dj=a,this.lane=Math.random()<.5?2.2:5.8,this.next=null,this.cruise=ct(10,14),this.panic=0,this.honkT=0}static spawnOnRoad(t,e,i,n,s,a,o){let l=new r(t,e,i,n,s,a),h=t.world.nodePos(i,n),c=-a,u=s;return e.x=h.x+s*o+c*l.lane,e.z=h.z+a*o+u*l.lane,e.h=Math.atan2(s,a),e.y=t.world.groundHeight(e.x,e.z),e.vx=s*l.cruise*.7,e.vz=a*l.cruise*.7,l}chooseNext(){let t=this.i+this.di,e=this.j+this.dj,i=[];for(let[n,s]of fd){if(n===-this.di&&s===-this.dj)continue;let a=t+n,o=e+s;if(a<0||o<0||a>Zt||o>Zt)continue;let l=n===this.di&&s===this.dj?2:1;for(let h=0;h<l;h++)i.push([n,s])}i.length||i.push([-this.di,-this.dj]),this.next=Fe(i)}onAttacked(){this.panic=12,this.v.driver&&this.v.driver.npc&&Math.random()<.35&&this.v.speed<6&&this.game.npcs.exitVehicle(this.v.driver,!0)}onRammed(t){t>5&&this.onAttacked()}update(t){let e=this.v;if(!e.driver||e.dead){e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=e.dead?1:.5;return}this.panic=Math.max(0,this.panic-t);let i=this.game.world,n=i.nodePos(this.i,this.j),s=i.nodePos(this.i+this.di,this.j+this.dj),a=-this.dj,o=this.di,l=(e.x-n.x)*this.di+(e.z-n.z)*this.dj;l>he-16&&!this.next&&this.chooseNext();let h,c,u=6+Math.abs(e.forwardSpeed)*.5,f=this.panic>0?24:this.cruise;if(l<he-11){let g=Math.min(l+u,he-9);h=n.x+this.di*g+a*this.lane,c=n.z+this.dj*g+o*this.lane}else{let[g,x]=this.next,m=-x,p=g;h=s.x+g*10+m*this.lane,c=s.z+x*10+p*this.lane,(g!==this.di||x!==this.dj)&&(f=Math.min(f,this.panic>0?12:7)),((e.x-s.x)*g+(e.z-s.z)*x>1||l>he+10)&&(this.i+=this.di,this.j+=this.dj,this.di=g,this.dj=x,this.next=null,Math.random()<.3&&(this.lane=Math.random()<.5?2.2:5.8))}let d=this.game.lights;if(d&&this.panic<=0&&l>he-40&&l<he-12.5){let g=d.state(this.i+this.di,this.j+this.dj,this.di!==0?"x":"z");(g==="red"||g==="yellow"&&l<he-20)&&(f=Math.min(f,Math.max(0,(he-14-l)*.9)),f<1&&(this.blockedT=0))}if(this.ignoreT>0)this.ignoreT-=t;else{let g=this.obstacleAhead(this.panic>0?10:22);g<1/0?(f=Math.min(f,Math.max(0,(g-6.5)*.9)),f<1&&(this.blockedT+=t,this.blockedT>2.5&&this.honkT<=0&&(this.honkT=3,this.game.audio&&this.game.audio.horn(e)),this.blockedT>6&&(this.ignoreT=2,this.blockedT=0))):this.blockedT=0}this.honkT-=t,this.drive(t,h,c,f),f<.5&&e.forwardSpeed<2&&this.reverseT<=0&&(e.ctl.throttle=e.forwardSpeed>.2?-1:0,e.ctl.handbrake=1,this.stuckT=0)}},Wi=class extends Go{constructor(t,e,i){super(t,e),this.kind=i.kind||"nav",this.mode=i.mode||"chase",this.getTarget=i.target,this.speedF=i.speedF||1,this.ram=!!i.ram,this.avoid=i.avoid!==!1,this.wp=null,this.wpT=0,this.arriveDist=i.arriveDist||6,this.stopAtTarget=!!i.stopAtTarget}roadInfo(t,e){let i=(t+Re)/he,n=(e+Re)/he,s=Gt(Math.round(i),0,Zt),a=Gt(Math.round(n),0,Zt),o=Math.abs(t-Wt(s)),l=Math.abs(e-Wt(a));if(o<10&&l<10)return{type:"node",i:s,j:a};if(o<10){let h=Gt(Math.floor(n),0,Zt-1);return{type:"v",i:s,a:[s,h],b:[s,h+1]}}if(l<10){let h=Gt(Math.floor(i),0,Zt-1);return{type:"h",j:a,a:[h,a],b:[h+1,a]}}return{type:"off",i:s,j:a}}score(t,e){let i=Wt(t[0]),n=Wt(t[1]);return this.mode==="flee"?-Math.hypot(i-e.x,n-e.z)+ct(0,30):Math.abs(i-e.x)+Math.abs(n-e.z)}pickWaypoint(t){let e=this.v,i=this.roadInfo(e.x,e.z),n=Math.sin(e.h),s=Math.cos(e.h),a=c=>{let u=Wt(c[0])-e.x,f=Wt(c[1])-e.z,d=Math.hypot(u,f)||1;return(u*n+f*s)/d<-.3?60:0},o;if(i.type==="node"){o=[];for(let[c,u]of fd){let f=i.i+c,d=i.j+u;f<0||d<0||f>Zt||d>Zt||o.push([f,d])}}else if(i.type==="off"){let c=this.game.world.nearestRoadPoint(e.x,e.z);return{x:c.x,z:c.z}}else o=[i.a,i.b];let l=null,h=1/0;for(let c of o){let u=this.score(c,t)+a(c);u<h&&(h=u,l=c)}return{x:Wt(l[0]),z:Wt(l[1]),node:l}}update(t){let e=this.v,i=this.game;if(!e.driver||e.dead||this.frozen){e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=1;return}let n=this.getTarget();if(!n){e.ctl.throttle=0,e.ctl.handbrake=1;return}let s=n.x-e.x,a=n.z-e.z,o=Math.hypot(s,a),l,h,c=e.spec.maxSpeed*this.speedF;if(this.mode!=="flee"&&o<45&&i.world.lineOfSight(e.x,e.y+1,e.z,n.x,(n.y||0)+1,n.z)){let f=this.ram&&n.veh?Math.min(1.2,o/25):0;l=n.x+(n.vx||0)*f,h=n.z+(n.vz||0)*f;let d=this.ram&&n.veh;this.mode==="chase"&&!d&&(c=Math.min(c,Math.sqrt(Math.max(0,2*e.spec.brake*.5*(o-9))))),this.stopAtTarget&&o<30&&(c=Math.min(c,Math.max(3,o*.6))),this.wp=null}else{this.wpT-=t,(!this.wp||this.wpT<=0||Math.hypot(this.wp.x-e.x,this.wp.z-e.z)<9)&&(this.wp=this.pickWaypoint(n),this.wpT=1.5),l=this.wp.x,h=this.wp.z;let f=Math.hypot(l-e.x,h-e.z),d=(l-e.x)/(f||1),g=(h-e.z)/(f||1),x=n.x-l,m=n.z-h,p=Math.hypot(x,m)||1;(d*x+g*m)/p<.7&&f<40&&(c=Math.min(c,13+f*.4))}if(this.avoid&&!this.ram){let f=this.obstacleAhead(14,1.5);f<1/0&&this.ignoreT<=0?(c=Math.min(c,Math.max(2,f-5)),this.blockedT+=t,this.blockedT>3&&(this.ignoreT=2,this.blockedT=0)):this.blockedT=0,this.ignoreT-=t}this.drive(t,l,h,c)}};var dd=[0,10,45,110,230,420],fy={shoot:{heat:12,needCop:!0,radius:45},assault:{heat:6,needCop:!0,radius:35},kill:{heat:30,needCop:!1},runover:{heat:14,needCop:!1},hurtcop:{heat:30,needCop:!1},killcop:{heat:70,needCop:!1},carjack:{heat:12,needCop:!0,radius:40},copcar:{heat:25,needCop:!1},stealcop:{heat:30,needCop:!1},property:{heat:4,needCop:!0,radius:30},explode:{heat:25,needCop:!1}},Yc=class{constructor(t){this.game=t;let e=new me,i=new Ct(new _t(2.2,2,5),new Ki({color:"#1b2a4a",shininess:60}));i.position.y=0;let n=new Ct(new _t(2,1.3,1.4),new Ki({color:"#1d2a36",shininess:120}));n.position.set(0,.2,2.6);let s=new Ct(new _t(.5,.6,5),new Ki({color:"#1b2a4a"}));s.position.set(0,.4,-4.5);let a=new Ct(new _t(.15,1.6,.9),new Ki({color:"#eee"}));a.position.set(0,1,-6.8);let o=new Le({color:"#333"}),l=new Ct(new _t(.15,.15,4.5),o);l.position.set(1,-1.3,0);let h=l.clone();h.position.x=-1,this.rotor=new Ct(new _t(11,.08,.4),new Le({color:"#222"})),this.rotor.position.y=1.3;let c=this.rotor.clone();c.rotation.y=Math.PI/2,this.rotor.add(c),c.position.set(0,0,0),this.tailRotor=new Ct(new _t(.08,1.8,.2),new Le({color:"#222"})),this.tailRotor.position.set(.3,.8,-6.8),e.add(i,n,s,a,l,h,this.rotor,this.tailRotor),i.castShadow=!0;let u=new Ct(new Gi(6,40,16,1,!0).translate(0,-20,0),new oe({color:"#fffbe0",transparent:!0,opacity:.08,blending:Xe,depthWrite:!1,side:ze}));this.cone=u,e.add(u),this.group=e,t.scene.add(e);let f=t.player,d=ct(0,Math.PI*2);this.x=f.x+Math.cos(d)*200,this.z=f.z+Math.sin(d)*200,this.y=60,this.h=0,this.vx=0,this.vz=0,this.health=600,this.dead=!1,this.fireT=2,this.orbit=ct(0,6.28)}damage(t){this.dead||(this.health-=t,this.health<=0&&(this.dead=!0,this.fallV=0,this.game.police.crime("explode",this.x,this.z),this.game.stats.helis=(this.game.stats.helis||0)+1))}update(t){let e=this.game,i=e.player;if(this.rotor.rotation.y+=t*30,this.tailRotor.rotation.x+=t*40,this.dead){this.fallV+=15*t,this.y-=this.fallV*t,this.h+=t*4,e.effects.fire(this.x,this.y,this.z);let n=e.world.groundHeight(this.x,this.z);if(this.y<n+1||e.world.query(this.x,this.z,2).some(s=>s.maxY>this.y))return e.explosion(this.x,this.y,this.z,9,300,null),this.remove(),"gone"}else{let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z;this.orbit+=t*.25;let a=n+Math.cos(this.orbit)*30,o=s+Math.sin(this.orbit)*30,l=a-this.x,h=o-this.z,c=Math.hypot(l,h),u=Math.min(40,c*.8);this.vx+=(l/(c||1)*u-this.vx)*Math.min(1,t*1.2),this.vz+=(h/(c||1)*u-this.vz)*Math.min(1,t*1.2),this.x+=this.vx*t,this.z+=this.vz*t;let f=0;for(let m of e.world.query(this.x,this.z,15))f=Math.max(f,m.maxY);let d=Math.max(45,f+18);this.y+=(d-this.y)*Math.min(1,t*.8);let g=Math.atan2(n-this.x,s-this.z);this.h+=Ri(this.h,g)*Math.min(1,t*2);let x=Math.hypot(n-this.x,s-this.z);if(this.fireT-=t,this.fireT<=0&&x<70&&!i.dead){this.fireT=.25,this.burst=(this.burst||0)+1,this.burst>6&&(this.burst=0,this.fireT=2.5);let m=(i.vehicle?i.vehicle.y:i.y)+1;if(e.world.lineOfSight(this.x,this.y-2,this.z,n,m,s)){let p=Math.random()<.25,_=n+(p?0:ct(-3,3)),v=s+(p?0:ct(-3,3));e.effects.tracer(this.x,this.y-1.5,this.z,_,m,v),e.audio.gunshot("rifle",this),p?i.vehicle?i.vehicle.damage(25):i.damage(9,this):e.effects.impact(_,e.world.groundHeight(_,v)+.1,v)}}if(this.cone.visible=e.nightFactor>.3,this.cone.visible){let m=this.y-(i.vehicle?i.vehicle.y:i.y),p=Math.atan2(x,m);this.cone.rotation.set(0,0,0),this.cone.lookAt(n,i.vehicle?i.vehicle.y:i.y,s),this.cone.rotateX(-Math.PI/2),this.cone.scale.set(1,Math.hypot(x,m)/40,1)}}this.group.position.set(this.x,this.y,this.z),this.group.rotation.set(Gt(Math.hypot(this.vx,this.vz)*.008,0,.25),this.h,0,"YXZ")}remove(){this.game.scene.remove(this.group),this.removed=!0}},Wo=class{constructor(t){this.game=t,this.heat=0,this.level=0,this.seen=!1,this.unseenT=0,this.lastSeen={x:0,z:0},this.cars=[],this.heli=null,this.spawnT=0,this.arrestT=0,this.flash=0,this.chaseTarget=()=>{if(this.level===0)return null;let e=this.game.player;return this.seen?e.vehicle?{x:e.vehicle.x,z:e.vehicle.z,vx:e.vehicle.vx,vz:e.vehicle.vz,y:e.vehicle.y,veh:!0}:{x:e.x,z:e.z,vx:e.vx,vz:e.vz,y:e.y}:{x:this.lastSeen.x,z:this.lastSeen.z}}}setLevel(t){if(t=Gt(t,0,5),t>this.level){this.level=t,this.heat=Math.max(this.heat,dd[t]),this.unseenT=0,this.game.hud.wantedUp();let e=this.game.player;this.lastSeen={x:e.x,z:e.z}}}clear(){this.level=0,this.heat=0,this.unseenT=0;for(let t of this.cars)t.sirenOn=!1,t.policeRelease=!0;this.cars=[],this.game.hud.wantedCleared&&this.game.hud.wantedCleared()}copNear(t,e,i){for(let n of this.game.npcs)if((n.kind==="cop"||n.kind==="swat")&&!n.dead){let s=n.vehicle?n.vehicle.x:n.x,a=n.vehicle?n.vehicle.z:n.z;if(Math.hypot(s-t,a-e)<i)return!0}return!1}crime(t,e,i){let n=fy[t];if(!n||this.game.noPolice||n.needCop&&this.level===0&&!this.copNear(e,i,n.radius))return;this.heat+=n.heat;let s=0;for(let a=1;a<=5;a++)this.heat>=dd[a]&&(s=a);s>this.level&&this.setLevel(s),this.level>0&&(this.unseenT=0,this.lastSeen={x:e,z:i})}spawnCar(){let t=this.game,e=t.player,i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z;for(let s=0;s<12;s++){let a=Math.floor(ct(0,Zt+1)),o=Math.floor(ct(0,Zt+1)),l=Wt(a),h=Wt(o),c=Math.hypot(l-i,h-n);if(c<100||c>220)continue;let u=this.level>=4&&Math.random()<.4?"suv":"police",f=new Vi(t,u,l,h,Math.atan2(i-l,n-h),u==="suv"?"#111":void 0);t.vehicles.push(f);let d=this.level>=4?"swat":"cop",g=t.npcs.spawn(d,l,h);t.npcs.putInVehicle(g,f),f.isPolice=!0,f.sirenOn=!0;let x=new Wi(t,f,{kind:"police",mode:"chase",ram:this.level>=3,speedF:.85+this.level*.03,target:this.chaseTarget});return x.isCop=!0,this.level>=2&&(f.passengerKind=d),this.cars.push(f),f}return null}spawnRoadblock(t){let e=this.game,i=t.speed||1,n=t.vx/i,s=t.vz/i,a=Math.abs(n)>Math.abs(s),o=Math.round((t.x+480)/he),l=Math.round((t.z+480)/he);for(let h=2;h<=3;h++){let c=a?o+Math.sign(n)*h:o,u=a?l:l+Math.sign(s)*h;if(c<0||u<0||c>Zt||u>Zt)continue;let f=Wt(c),d=Wt(u);if(Math.hypot(f-t.x,d-t.z)<110)continue;let g=a?0:Math.PI/2;for(let x of[-3,3]){let m=a?f-Math.sign(n)*10:f+x,p=a?d+x:d-Math.sign(s)*10,_=new Vi(e,this.level>=4?"suv":"police",m,p,g+(x>0?.3:-.3),this.level>=4?"#111":void 0);_.isPolice=!0,_.sirenOn=!0,_.roadblock=!0,e.vehicles.push(_);let v=e.npcs.spawn(this.level>=4?"swat":"cop",m-(a?Math.sign(n)*3:0),p-(a?0:Math.sign(s)*3));v.state="attack",v.target=e.player}e.hud.help("Roadblock ahead!",2);return}}update(t){let e=this.game,i=e.player;if(this.flash+=t,i.dead||e.inCutscene)return;this.cars=this.cars.filter(o=>!o.removed&&!o.dead);let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,a=(i.vehicle?i.vehicle.y:i.y)+1.2;if(this.level>0){let o=55+this.level*15,l=!1;for(let c of e.npcs){if(c.dead||c.kind!=="cop"&&c.kind!=="swat")continue;let u=c.vehicle?c.vehicle.x:c.x,f=c.vehicle?c.vehicle.z:c.z,d=Math.hypot(u-n,f-s);if(d<18||d<o&&e.world.lineOfSight(u,(c.vehicle?c.vehicle.y:c.y)+1.5,f,n,a,s)){l=!0;break}}this.heli&&!this.heli.dead&&Math.hypot(this.heli.x-n,this.heli.z-s)<90&&e.world.lineOfSight(this.heli.x,this.heli.y-2,this.heli.z,n,a,s)&&(l=!0),this.seen=l,l?(this.unseenT=0,this.lastSeen={x:n,z:s}):(this.unseenT+=t,this.unseenT>8+this.level*4&&this.clear());let h=[0,1,2,3,4,6][this.level];this.spawnT-=t,this.cars.length<h&&this.spawnT<=0&&(this.spawnT=3.5-this.level*.4,this.spawnCar()),this.level>=4&&!this.heli&&(this.heli=new Yc(e)),this.roadblockT=(this.roadblockT??12)-t,this.level>=3&&i.vehicle&&i.vehicle.speed>12&&this.roadblockT<=0&&(this.roadblockT=30-this.level*3,this.spawnRoadblock(i.vehicle));for(let c of e.vehicles){if(!c.isPatrol||c.isPolice||c.dead||!(c.driver&&c.driver.npc)||Math.hypot(c.x-n,c.z-s)>160||this.cars.length>=8)continue;c.isPolice=!0,c.sirenOn=!0;let u=new Wi(e,c,{kind:"police",mode:"chase",ram:this.level>=3,speedF:.85,target:this.chaseTarget});u.isCop=!0,this.cars.push(c)}for(let c of this.cars){let u=Math.hypot(c.x-n,c.z-s);if(c.driver&&c.driver.npc&&u<16&&c.speed<4&&(!i.vehicle||i.vehicle.speed<5)){let f=c.driver;if(e.npcs.exitVehicle(f,!1),f.state="attack",f.target=i,c.passengerKind){let d=e.npcs.spawn(c.passengerKind,c.x-Math.cos(c.h)*1.6,c.z+Math.sin(c.h)*1.6);d.state="attack",d.target=i,c.passengerKind=null}}}if(!i.vehicle||i.vehicle.speed<1){let c=!1;for(let u of e.npcs)if((u.kind==="cop"||u.kind==="swat")&&!u.dead&&!u.vehicle&&Math.hypot(u.x-n,u.z-s)<1.6){c=!0;break}c&&(this.level<=1||i.vehicle==null&&i.speed<1.5&&this.level<=2)?(this.arrestT+=t,this.arrestT>(i.vehicle?2:1.2)&&(this.arrestT=0,e.playerDied("busted"))):this.arrestT=Math.max(0,this.arrestT-t)}else this.arrestT=0}this.heli&&(this.level<4&&!this.heli.dead?(this.heli.y+=t*10,this.heli.x+=t*30,this.heli.group.position.set(this.heli.x,this.heli.y,this.heli.z),this.heli.y>140&&(this.heli.remove(),this.heli=null)):this.heli.update(t)==="gone"&&(this.heli=null));for(let o of e.vehicles)o.policeRelease&&o.ai&&o.ai.kind==="police"&&(o.ai.getTarget=()=>({x:e.player.x,z:e.player.z}),o.ai.mode="flee",o.sirenOn=!1)}};function Zc(r,t){let e=r.attributes.position;for(let i=0;i<e.count;i++){let n=t(e.getX(i),e.getY(i),e.getZ(i));e.setXYZ(i,n[0],n[1],n[2])}return r.computeVertexNormals(),r}var ni={torso:Zc(new Mn(.17,.34,4,12),(r,t,e)=>{let i=(t+.34)/.68,n=1.05+.4*Math.min(1,i*1.3);return[r*n,t*.92+.31,e*.72]}),neck:new ee(.055,.06,.12,8).translate(0,-.02,0),head:new De(.125,16,12).scale(.95,1.12,1.02).translate(0,.13,.01),nose:new _t(.03,.05,.04).translate(0,.12,.13),hair:new De(.134,14,8,0,Math.PI*2,0,Math.PI*.52).scale(1,1.05,1.08).translate(0,.15,-.005),hairLong:new Mn(.11,.2,3,10).scale(1.15,1,.55).translate(0,.04,-.09),cap:new De(.138,14,8,0,Math.PI*2,0,Math.PI*.5).translate(0,.17,0),visor:new _t(.2,.02,.12).translate(0,.18,.15),arm:new Mn(.058,.42,3,8).translate(0,-.27,0),hand:new De(.058,8,6).scale(.9,1.2,.75).translate(0,-.55,.01),leg:Zc(new Mn(.082,.6,3,10),(r,t,e)=>{let i=(t+.38)/.76;return[r*(.78+.32*i),t-.38,e*(.85+.2*i)]}),shoe:new Mn(.06,.13,3,8).rotateX(Math.PI/2).scale(1.15,.85,1).translate(0,-.77,.05),gun:new _t(.06,.13,.3).translate(0,-.58,.12),vest:Zc(new Mn(.18,.2,4,12),(r,t,e)=>[r*1.45,t+.33,e*.85]),skirt:new ee(.2,.27,.36,12).translate(0,-.1,0)},pd=new Map;function dy(r){let t=pd.get(r);return t||(t=new Le({color:r}),pd.set(r,t)),t}var py=["#f1c9a5","#e0ac82","#c68a5e","#8d5a3b","#6b4229","#f6d8bf"],my=["#1c1410","#3b2a1e","#6b4a2a","#b08850","#d9c08a","#555","#8a3a22"],gy=["#d94f4f","#4f7fd9","#f2f2f2","#2d2d2d","#5fb36b","#f2c14f","#9b59b6","#e67e22","#1abc9c","#ff7eb3","#7f8c8d"],xy=["#2c3e50","#34495e","#1f1f1f","#6b5b45","#4a6fa5","#8c7a5b","#3d3d3d"];function os(){let r=Math.random()<.4;return{skin:Fe(py),hair:Fe(my),shirt:Fe(gy),pants:Fe(xy),shoes:Fe(["#222","#eee","#5a3a28"]),longHair:r,skirt:r&&Math.random()<.4?Fe(["#2c3e50","#8e44ad","#c0392b","#f2f2f2","#16a085"]):null}}var vy=new te({vertexColors:!0,roughness:.75}),Xo=new bt;function li(r,t,e=0,i=0,n=0){let s=r.clone();s.translate(e,i,n),Xo.set(t);let a=s.attributes.position.count,o=new Float32Array(a*3);for(let l=0;l<a;l++)o[l*3]=Xo.r,o[l*3+1]=Xo.g,o[l*3+2]=Xo.b;return s.setAttribute("color",new we(o,3)),s}function $c(r){let t=0,e=0;for(let c of r)t+=c.attributes.position.count,e+=c.index.count;let i=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),a=new Uint16Array(e),o=0,l=0;for(let c of r){i.set(c.attributes.position.array,o*3),n.set(c.attributes.normal.array,o*3),s.set(c.attributes.color.array,o*3);let u=c.index.array;for(let f=0;f<u.length;f++)a[l+f]=u[f]+o;o+=c.attributes.position.count,l+=u.length}let h=new pe;return h.setAttribute("position",new we(i,3)),h.setAttribute("normal",new we(n,3)),h.setAttribute("color",new we(s,3)),h.setIndex(new we(a,1)),h.computeBoundingSphere(),h}function Jc(r){let t=new Ct(r,vy);return t.castShadow=!0,t}function qo(r=os()){let t=new me,e=new me;t.add(e);let i=[li(ni.torso,r.shirt)];r.skirt&&i.push(li(ni.skirt,r.skirt)),r.vest&&i.push(li(ni.vest,r.vest,0,.05,0));let n=Jc($c(i));n.position.set(0,.8,0),e.add(n);let s=new me;s.position.set(0,1.42,0),e.add(s);let a=[li(ni.head,r.skin),li(ni.neck,r.skin),li(ni.nose,r.skin),r.cap?li(ni.cap,r.cap):li(ni.hair,r.hair)];r.cap&&a.push(li(ni.visor,r.cap)),r.longHair&&!r.cap&&a.push(li(ni.hairLong,r.hair)),s.add(Jc($c(a)));let o=(g,x,m)=>{let p=new me;return p.position.set(x,m,0),e.add(p),p.add(Jc($c(g))),p},l=r.sleeves||r.skin,h=o([li(ni.arm,l),li(ni.hand,r.skin)],.3,1.36),c=o([li(ni.arm,l),li(ni.hand,r.skin)],-.3,1.36),u=o([li(ni.leg,r.pants),li(ni.shoe,r.shoes||"#222")],.12,.8),f=o([li(ni.leg,r.pants),li(ni.shoe,r.shoes||"#222")],-.12,.8),d=new Ct(ni.gun,dy("#222"));return c.add(d),d.visible=!1,{root:t,body:e,torso:n,headPivot:s,armL:h,armR:c,legL:u,legR:f,gun:d,phase:Math.random()*6,look:r}}function Bn(r,t,e,i={}){if(i.dead){r.body.rotation.x=Nn.lerp(r.body.rotation.x,-Math.PI/2,Math.min(1,t*8)),r.body.position.y=Nn.lerp(r.body.position.y,.18,Math.min(1,t*8)),r.legL.rotation.x=.1,r.legR.rotation.x=-.15,r.armL.rotation.z=.9,r.armR.rotation.z=-.9,r.armL.rotation.x=r.armR.rotation.x=0;return}if(r.body.rotation.x=0,r.body.position.y=0,r.armL.rotation.z=0,r.armR.rotation.z=0,i.seated){r.legL.rotation.x=r.legR.rotation.x=-1.4,r.armL.rotation.x=r.armR.rotation.x=-1.1;return}let n=Math.min(1,e/6);r.phase+=t*(3+e*1.6);let s=Math.sin(r.phase)*n*.9;r.legL.rotation.x=s,r.legR.rotation.x=-s,r.armL.rotation.x=-s*.8,r.armR.rotation.x=s*.8,i.airborne&&(r.legL.rotation.x=-.5,r.legR.rotation.x=.3,r.armL.rotation.x=r.armR.rotation.x=-2.5),i.swim&&(r.legL.rotation.x=s*.5,r.legR.rotation.x=-s*.5,r.armL.rotation.x=-2.6+s,r.armR.rotation.x=-2.6-s),i.punch>0&&(r.armR.rotation.x=-Math.PI/2*Math.sin(Math.min(1,i.punch)*Math.PI)),i.aim?(r.armR.rotation.x=-Math.PI/2+(i.aimPitch||0),i.twoHanded?(r.armL.rotation.x=-Math.PI/2+(i.aimPitch||0),r.armL.rotation.y=-.5):r.armL.rotation.y=0):r.armL.rotation.y=0,i.handsUp&&(r.armL.rotation.x=r.armR.rotation.x=-Math.PI),r.gun.visible=!!i.gun,r.headPivot.rotation.x=i.headPitch||0}var yy=()=>({skin:os().skin,hair:"#222",shirt:"#1d3b6e",pants:"#14213d",shoes:"#111",cap:"#14213d",sleeves:"#1d3b6e"}),_y=()=>({skin:os().skin,hair:"#222",shirt:"#2b2b2b",pants:"#1f1f1f",shoes:"#111",cap:"#111",vest:"#3a3a3a",sleeves:"#2b2b2b"}),My=()=>({...os(),shirt:Fe(["#b3122e","#8e0e22","#d11a3a"]),cap:Si(.5)?"#b3122e":null,pants:"#1f1f1f"}),by=()=>({...os(),shirt:Fe(["#e0821f","#f2f2f2","#c8711a"]),cap:Si(.6)?"#e0821f":null,pants:Fe(["#2b3a55","#1f1f1f","#5a5a5a"]),longHair:!1,skirt:null}),Sy=1,Kc=class{constructor(t,e,i,n,s){this.id=Sy++,this.npc=!0,this.game=t,this.kind=e;let a=s||(e==="cop"?yy():e==="swat"?_y():e==="gang"?My():os());this.m=qo(a),t.scene.add(this.m.root),this.x=i,this.z=n,this.y=t.world.groundHeight(i,n),this.h=ct(0,6.28),this.vx=0,this.vz=0,this.vy=0,this.health=e==="swat"?160:e==="cop"?110:e==="gang"?100:80,this.state="wander",this.vehicle=null,this.weapon=e==="cop"?"pistol":e==="swat"?"smg":e==="gang"?Si(.5)?"pistol":"smg":null,this.fireT=ct(.5,1.5),this.dead=!1,this.deadT=0,this.speed=0,this.fleeT=0,this.fleeX=0,this.fleeZ=0,this.persistent=!1,this.hostile=!1,this.brawler=e==="civ"&&Si(.12),this.walkSpeed=ct(1.2,1.8),this.punchT=0,this.punchAnim=0,this.knocked=0,this.radius=.35,this.target=null,this.reactT=0,this.home={x:i,z:n},this.surrender=0,this.initPath()}initPath(){let t=this.game,e=480,i=80,n=Gt(Math.floor((this.x+e)/i),0,Zt-1),s=Gt(Math.floor((this.z+e)/i),0,Zt-1);this.bx=n,this.bz=s;let a=0,o=1/0;for(let l=0;l<4;l++){let h=this.cornerPos(l),c=Math.hypot(h.x-this.x,h.z-this.z);c<o&&(o=c,a=l)}this.corner=a,this.cdir=Si(.5)?1:-1,this.goal=this.cornerPos(a)}cornerPos(t,e=this.bx,i=this.bz){let n=ii(e,i),s=2,a=[n.x0+s,n.x1-s,n.x1-s,n.x0+s],o=[n.z0+s,n.z0+s,n.z1-s,n.z1-s];return{x:a[t],z:o[t]}}nextCorner(){if(Si(.25)){let t=this.corner,e=[],i={0:[[-1,0,1],[0,-1,3]],1:[[1,0,0],[0,-1,2]],2:[[1,0,3],[0,1,1]],3:[[-1,0,2],[0,1,0]]};for(let[n,s,a]of i[t]){let o=this.bx+n,l=this.bz+s;o>=0&&l>=0&&o<Zt&&l<Zt&&e.push([o,l,a])}if(e.length){let[n,s,a]=Fe(e);this.bx=n,this.bz=s,this.corner=a,this.goal=this.cornerPos(a);return}}this.corner=(this.corner+this.cdir+4)%4,this.goal=this.cornerPos(this.corner)}damage(t,e,i,n,s){if(!this.dead){if(this.kind==="swat"&&(t*=.7),this.health-=t,this.game.effects.blood(this.x,this.y+1.2,this.z),e==="player"){this.lastAttacker="player";let a=this.game.police;this.kind==="cop"||this.kind==="swat"?a.crime("hurtcop",this.x,this.z):this.kind==="civ"&&a.crime("assault",this.x,this.z)}if(this.health<=0){this.die(e,s);return}this.kind==="civ"?this.brawler&&s==="fist"?(this.state="attack",this.target=e==="player"?this.game.player:null):this.startFlee(i??this.x,n??this.z,12):(this.kind==="gang"||this.kind==="target")&&e==="player"&&(this.hostile=!0,this.state="attack",this.target=this.game.player),this.game.audio&&this.game.audio.hurt(this)}}die(t,e){this.dead=!0,this.state="dead",this.health=0,this.deadT=0,this.vehicle&&this.game.npcs.exitVehicle(this,!1);let i=this.game;i.effects.blood(this.x,this.y+.5,this.z,14),t==="player"&&(this.kind==="cop"||this.kind==="swat"?i.police.crime("killcop",this.x,this.z):this.kind==="civ"&&i.police.crime("kill",this.x,this.z),i.stats.kills++),this.kind==="civ"?i.pickups.spawn("cash",this.x,this.z,Math.floor(ct(5,60))):this.kind==="cop"?i.pickups.spawn("ammo",this.x,this.z,"pistol"):this.kind==="swat"?i.pickups.spawn("ammo",this.x,this.z,"smg"):this.kind==="gang"&&(Si(.5)?i.pickups.spawn("ammo",this.x,this.z,this.weapon||"pistol"):i.pickups.spawn("cash",this.x,this.z,Math.floor(ct(40,150)))),this.onDeath&&this.onDeath(t),i.noise(this.x,this.z,25,"death")}startFlee(t,e,i){this.dead||this.vehicle||this.kind==="civ"&&(this.state="flee",this.fleeX=t,this.fleeZ=e,this.fleeT=i+ct(0,4),Si(.3)&&this.game.audio&&this.game.audio.scream(this))}hearNoise(t,e,i){this.dead||this.vehicle||(this.kind==="civ"?this.state!=="attack"&&this.startFlee(t,e,10):this.kind==="gang"&&i==="shot"&&Math.hypot(t-this.x,e-this.z)<30&&(this.persistent||this.game.player.lastShotNear(this.x,this.z,30))&&(this.hostile=!0,this.state="attack",this.target=this.game.player))}hitByVehicle(t,e){let i=e*7,n=t.vx/(e||1),s=t.vz/(e||1);this.vx=t.vx*.9+ct(-1,1),this.vz=t.vz*.9+ct(-1,1),this.vy=3+e*.25,this.knocked=1.6,this.game.audio&&this.game.audio.thud(this),t.driver==="player"&&(this.lastAttacker="player",this.kind==="civ"&&this.game.police.crime("runover",this.x,this.z),(this.kind==="cop"||this.kind==="swat")&&this.game.police.crime("hurtcop",this.x,this.z)),this.health-=i,this.health<=0?this.die(t.driver==="player"?"player":null,"car"):this.kind==="civ"&&this.startFlee(this.x-n,this.z-s,10)}move(t,e,i,n){let s=this.game,a=s.world,o=Math.hypot(e,i);if(o>.01){let h=e/o*n,c=i/o*n;this.vx+=(h-this.vx)*Math.min(1,t*8),this.vz+=(c-this.vz)*Math.min(1,t*8);let u=Math.atan2(e,i);this.h+=Ri(this.h,u)*Math.min(1,t*10)}else this.vx*=Math.exp(-t*10),this.vz*=Math.exp(-t*10);this.x+=this.vx*t,this.z+=this.vz*t;let l=a.query(this.x,this.z,1);for(let h of l){if(h.maxY<this.y+.5||h.minY>this.y+1.7)continue;let c=bn(this.x,this.z,this.radius,h);c&&(this.x+=c.nx*c.pen,this.z+=c.nz*c.pen,this.blocked=!0)}this.speed=Math.hypot(this.vx,this.vz)}update(t){let e=this.game,i=e.world,n=e.player;if(this.vehicle){Bn(this.m,t,0,{seated:!0,gun:!1});return}if(this.knocked>0){this.knocked-=t,this.vy-=20*t,this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t;let u=i.groundHeight(this.x,this.z,this.y);this.y<=u&&(this.y=u,this.vy=0,this.vx*=.6,this.vz*=.6);for(let f of i.query(this.x,this.z,1)){let d=bn(this.x,this.z,this.radius,f);d&&f.maxY>this.y&&(this.x+=d.nx*d.pen,this.z+=d.nz*d.pen,this.vx*=-.3,this.vz*=-.3)}this.m.body.rotation.x-=t*9,this.syncModel(),this.knocked<=0&&!this.dead&&(this.m.body.rotation.x=0);return}if(this.dead){this.deadT+=t,Bn(this.m,t,0,{dead:!0}),this.y=i.groundHeight(this.x,this.z,this.y),this.syncModel();return}this.reactT-=t,this.punchT-=t,this.punchAnim=Math.max(0,this.punchAnim-t*3);let s=0,a=0,o=0,l=!1,h=Math.hypot(n.x-this.x,n.z-this.z);if(n.vehicle&&h<12&&this.state!=="attack"&&this.kind==="civ"){let u=n.vehicle,f=u.speed;if(f>6){let d=this.x-u.x,g=this.z-u.z,x=(d*u.vx+g*u.vz)/f,m=Math.abs(d*u.vz-g*u.vx)/f;if(x>0&&x<f*1.2&&m<2.5&&this.reactT<=0){this.reactT=1,this.state="flee",this.fleeT=3,this.fleeX=u.x,this.fleeZ=u.z;let p=d*u.vz-g*u.vx>0?1:-1;this.vx=u.vz/f*p*6,this.vz=-u.vx/f*p*6}}}switch((this.kind==="cop"||this.kind==="swat")&&e.police.level>0&&!n.dead?(this.state="attack",this.target=n):(this.kind==="cop"||this.kind==="swat")&&this.state==="attack"&&(this.state="wander",this.initPath()),this.state){case"wander":{let u=this.goal.x-this.x,f=this.goal.z-this.z;if(Math.hypot(u,f)<1.2&&this.nextCorner(),s=u,a=f,o=this.walkSpeed,this.kind==="gang"&&!this.hostile&&h<16&&n.aiming&&!n.vehicle&&(this.hostile=!0,this.state="attack",this.target=n,Si(.5)&&this.game.hud.subtitle(Fe(["You lost, homie?","Wrong block, fool!","Point that somewhere else!"]),2.2,"Southside")),this.kind==="gang"&&this.guard){let d=this.home.x-this.x,g=this.home.z-this.z;Math.hypot(d,g)>4?(s=d,a=g,o=1.5):(s=0,a=0,o=0),h<18&&(n.aiming||this.persistent)&&(this.hostile=!0,this.state="attack",this.target=n)}break}case"idle":s=0,a=0;break;case"flee":{if(this.fleeT-=t,s=this.x-this.fleeX,a=this.z-this.fleeZ,this.blocked){let u=s;s=-a,a=u}o=5.2,this.fleeT<=0&&(this.state="wander",this.initPath());break}case"attack":{let u=this.target;if(!u||u.dead){this.state=(this.kind==="civ","wander"),this.initPath();break}let f=u.vehicle?u.vehicle.x:u.x,d=u.vehicle?u.vehicle.z:u.z,g=f-this.x,x=d-this.z,m=Math.hypot(g,x),p=e.police.level,_=this.kind==="cop"||this.kind==="swat",v=m<60&&i.lineOfSight(this.x,this.y+1.5,this.z,f,(u.y||0)+1.2,d);if(_&&p<=1)m>1.3?(s=g,a=x,o=5.5):(s=0,a=0,this.h=Math.atan2(g,x)),l=m<15;else if(!this.weapon)m>1.2?(s=g,a=x,o=5):(this.h=Math.atan2(g,x),this.punchT<=0&&(this.punchT=.8,this.punchAnim=1,u.vehicle||u.damage(8,this),e.audio&&e.audio.punch(this))),m>50&&(this.state="wander",this.initPath());else{let y=this.weapon==="shotgun"?10:28;if(!v||m>y?(s=g,a=x,o=5.5):m<6?(s=-g,a=-x,o=2):(s=0,a=0),v&&m<y+10&&(l=!0,this.h+=Ri(this.h,Math.atan2(g,x))*Math.min(1,t*12),this.fireT-=t,this.fireT<=0)){let T=$e[this.weapon];this.fireT=T.rate*(this.kind==="swat"?2.2:3.5)+ct(.1,.6),this.shootAt(u,f,d,m)}}break}}this.blocked=!1,this.move(t,s,a,o);for(let u of e.vehicles){if(Math.abs(u.x-this.x)>6||Math.abs(u.z-this.z)>6)continue;let f=Co(this.x,this.z,this.radius,u.x,u.z,u.h,u.spec.wid/2,u.spec.len/2);if(!f)continue;let d=u.speed;if(d>5&&Math.abs(u.y-this.y)<1.5){this.hitByVehicle(u,d);return}this.x+=f.nx*f.pen,this.z+=f.nz*f.pen}let c=i.groundHeight(this.x,this.z,this.y);this.y=c<fi?fi-.9:c,Bn(this.m,t,this.speed,{aim:l,gun:!!this.weapon&&l,punch:this.punchAnim,handsUp:this.surrender>0,twoHanded:this.weapon==="smg"||this.weapon==="shotgun"}),this.syncModel()}shootAt(t,e,i,n){let s=this.game,a=$e[this.weapon],o=Gt(.6-n/50,.08,.45),l=s.police.level;(this.kind==="cop"||this.kind==="swat")&&(o*=[1,.6,.7,.85,1,1.1][l]||1),t.vehicle&&(o*=.8),t.speed>5&&(o*=.6),s.difficulty&&(o*=s.difficulty);let h=Math.random()<o,c=this.x+Math.sin(this.h)*.5-Math.cos(this.h)*.3,u=this.z+Math.cos(this.h)*.5+Math.sin(this.h)*.3,f=this.y+1.35,d=h?e:e+ct(-2.5,2.5),g=h?i:i+ct(-2.5,2.5),x=(t.y||0)+(h?1.1:ct(.3,2.5));s.effects.tracer(c,f,u,d,x,g),s.effects.flash(c,f,u),s.audio&&s.audio.gunshot(this.weapon,this),h?t.vehicle?(t.vehicle.damage(a.damage*.8),Math.random()<.25&&t.damage(a.damage*.3,this)):t.damage(a.damage*.35,this):s.effects.impact(d,x,g)}syncModel(){this.m.root.position.set(this.x,this.y,this.z),this.m.root.rotation.y=this.h}remove(){this.m.root.parent&&this.m.root.parent.remove(this.m.root),this.removed=!0}},Yo=class{constructor(t){this.game=t,this.list=[],this.spawnT=0,this.maxCiv=34}[Symbol.iterator](){return this.list[Symbol.iterator]()}get length(){return this.list.length}add(t){return this.list.push(t),t}spawn(t,e,i,n){return this.add(new Kc(this.game,t,e,i,n))}putInVehicle(t,e){t.vehicle=e,e.driver=t,t.state="driving";let i=e.spec;e.model.add(t.m.root),t.m.root.position.set(i.wid*.22,i.hgt>2?.28:Math.min(-.32,i.hgt-1.78),i.len*(i.cabin[1]+.02)),t.m.root.rotation.set(0,0,0)}exitVehicle(t,e){let i=t.vehicle;if(!i)return;i.driver=null,t.vehicle=null,i.model.remove(t.m.root),this.game.scene.add(t.m.root);let n=Math.cos(i.h),s=-Math.sin(i.h);t.x=i.x+n*(i.spec.wid/2+.6),t.z=i.z+s*(i.spec.wid/2+.6),t.y=this.game.world.groundHeight(t.x,t.z,i.y),t.h=i.h,t.state="wander",t.initPath(),e&&t.startFlee(this.game.player.x,this.game.player.z,14),t.syncModel()}update(t){let e=this.game,i=e.player,n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z;this.spawnT-=t;let a=0;for(let o of this.list)o.kind==="civ"&&!o.vehicle&&a++;if(this.spawnT<=0&&a<this.maxCiv){this.spawnT=.15;let o=ct(0,Math.PI*2),l=ct(45,100),h=n+Math.cos(o)*l,c=s+Math.sin(o)*l,u=480,f=80,d=Math.floor((h+u)/f),g=Math.floor((c+u)/f);if(d>=0&&g>=0&&d<Zt&&g<Zt){let x=ii(d,g),m=Math.floor(ct(0,4)),p,_,v=ct(.1,.9);m===0?(p=x.x0+2+(x.x1-x.x0-4)*v,_=x.z0+2):m===1?(p=x.x0+2+(x.x1-x.x0-4)*v,_=x.z1-2):m===2?(p=x.x0+2,_=x.z0+2+(x.z1-x.z0-4)*v):(p=x.x1-2,_=x.z0+2+(x.z1-x.z0-4)*v);let y=Qr(d,g);if((y==="hood"||y==="court")&&Si(.35)){let T=this.spawn("gang",p,_,by());T.weapon=Si(.55)?"pistol":null,T.turf=!0}else if(y!=="industrial"||Si(.4)){let T=this.spawn("civ",p,_);y==="industrial"&&Si(.5)&&(T.kind="gang",T.weapon=Si(.5)?"pistol":null)}}}for(let o=this.list.length-1;o>=0;o--){let l=this.list[o];if(l.removed){this.list.splice(o,1);continue}let h=l.vehicle?l.vehicle.x-n:l.x-n,c=l.vehicle?l.vehicle.z-s:l.z-s,u=h*h+c*c,f=u>160*160;if(!l.persistent&&(f&&!l.vehicle||l.dead&&(l.deadT>40||u>90*90))){l.remove(),this.list.splice(o,1);continue}if(l.vehicle&&l.vehicle.removed){l.remove(),this.list.splice(o,1);continue}u>220*220&&!l.persistent||l.update(t)}}noise(t,e,i,n){for(let s of this.list){if(s.dead)continue;Math.hypot(s.x-t,s.z-e)<i&&s.hearNoise(t,e,n)}}};var wy=new _t(.5,.25,.3),Ey=new _t(.45,.45,.45),Ty=new _t(.6,.6,.6),Ay=(()=>{let r=new _t(.6,.2,.2),t=new _t(.2,.6,.2);return[r,t]})(),ia={cash:new Le({color:"#3ecf5a",emissive:"#0d4a1a"}),ammo:new Le({color:"#c9a227",emissive:"#3a2a00"}),health:new Le({color:"#ff3b3b",emissive:"#550000"}),armor:new Le({color:"#3b7bff",emissive:"#001a55"}),weapon:new Le({color:"#dddddd",emissive:"#333"}),package:new Le({color:"#b07a3a",emissive:"#4a2a00"})},Zo=class{constructor(t){this.game=t,this.list=[],this.glowMat=new oe({map:t.world.glowTex,transparent:!0,depthWrite:!1,blending:Xe,opacity:.6}),this.glowGeo=new qe(1.6,1.6).rotateX(-Math.PI/2)}spawn(t,e,i,n,s={}){let a=this.game,o=new me,l;if(t==="health"){l=new me;for(let f of Ay)l.add(new Ct(f,ia.health))}else t==="cash"?l=new Ct(wy,ia.cash):t==="package"?l=new Ct(Ty,ia.package):l=new Ct(Ey,ia[t]||ia.weapon);l.position.y=.7,o.add(l);let h=new Ct(this.glowGeo,this.glowMat);h.position.y=.05,o.add(h);let c=a.world.groundHeight(e,i);o.position.set(e,c,i),a.scene.add(o);let u={type:t,x:e,z:i,y:c,value:n,grp:o,mesh:l,t:ct(0,6),life:s.life??(t==="cash"||t==="ammo"?40:1/0),respawn:s.respawn||0,onTake:s.onTake,blip:s.blip};return this.list.push(u),u}update(t){let e=this.game,i=e.player,n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,a=i.vehicle?i.vehicle.y:i.y;for(let o=this.list.length-1;o>=0;o--){let l=this.list[o];if(l.hiddenT>0){l.hiddenT-=t,l.hiddenT<=0&&(l.grp.visible=!0);continue}if(l.t+=t,l.life-=t,l.mesh.rotation.y=l.t*2,l.mesh.position.y=.7+Math.sin(l.t*3)*.12,l.life<=0){e.scene.remove(l.grp),this.list.splice(o,1);continue}let h=i.vehicle?2.8:1.4;!i.dead&&Math.abs(n-l.x)<h&&Math.abs(s-l.z)<h&&Math.abs(a-l.y)<2.5&&this.take(l)&&(l.respawn?(l.hiddenT=l.respawn,l.grp.visible=!1):(e.scene.remove(l.grp),this.list.splice(o,1)))}}take(t){let e=this.game,i=e.player;switch(t.type){case"cash":return e.addMoney(t.value),e.audio.cash(),e.effects.money(t.x,t.y+.8,t.z),!0;case"health":return i.health>=i.maxHealth?!1:(i.health=i.maxHealth,e.audio.pickup(),e.hud.popup("Health restored"),!0);case"armor":return i.armor>=100?!1:(i.armor=100,e.audio.pickup(),e.hud.popup("Body armor"),!0);case"ammo":{let n=t.value,s=$e[n];return i.owned.has(n)?i.giveWeapon(n,Math.ceil(s.ammoPack/3)):i.giveWeapon(n,Math.ceil(s.ammoPack/2)),e.audio.pickup(),e.hud.popup(`${s.name} ammo`),!0}case"weapon":{let n=$e[t.value];return i.giveWeapon(t.value,n.ammoPack),i.weapon==="fist"&&(i.weapon=t.value),e.audio.pickup(),e.hud.popup(`Picked up: ${n.name}`),!0}case"package":return e.audio.passed(),t.onTake&&t.onTake(),!0}return!1}},$o=class{constructor(t){this.game=t,this.list=[],this.geo=new ee(1,1,1,24,1,!0).translate(0,.5,0),this.ringGeo=new po(.85,1,32).rotateX(-Math.PI/2)}add(t,e,i,n={}){let s=this.game,a=n.radius||1.4,o=n.height||2.2,l=new oe({color:i,transparent:!0,opacity:.35,side:ze,depthWrite:!1,blending:Xe}),h=new Ct(this.geo,l);h.scale.set(a,o,a);let c=new Ct(this.ringGeo,new oe({color:i,transparent:!0,opacity:.8,depthWrite:!1,side:ze}));c.scale.set(a,1,a),c.position.y=.08;let u=new me;u.add(h,c);let f=null;if(n.label){let x=document.createElement("canvas");x.width=128,x.height=128;let m=x.getContext("2d");m.fillStyle="rgba(0,0,0,0.6)",m.beginPath(),m.arc(64,64,56,0,6.3),m.fill(),m.fillStyle=i,m.font="bold 72px sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(n.label,64,68);let p=new Ai(x);p.colorSpace=Ne,f=new so(new Or({map:p,depthTest:!0,transparent:!0})),f.scale.set(1.4,1.4,1),f.position.y=o+1,u.add(f)}let d=n.y??s.world.groundHeight(t,e);u.position.set(t,d,e),s.scene.add(u);let g={x:t,z:e,y:d,r:a,grp:u,mat:l,color:i,opts:n,active:!0,t:0,label:f};return this.list.push(g),g}remove(t){if(!t)return;this.game.scene.remove(t.grp),t.active=!1;let e=this.list.indexOf(t);e>=0&&this.list.splice(e,1)}inside(t,e,i,n=0){return t&&t.active&&Math.hypot(t.x-e,t.z-i)<t.r+n}update(t){for(let e of this.list)e.t+=t,e.mat.opacity=.25+Math.sin(e.t*3)*.1,e.label&&(e.label.position.y=(e.opts.height||2.2)+1+Math.sin(e.t*2)*.15)}};var an=class{constructor(t,e){this.game=t,this.mm=e,this.stage="intro",this.lines=[],this.lineT=0,this.markers=[],this.vehicles=[],this.npcs=[],this.pickups=[],this.blipList=[],this.timeLeft=null,this.t=0}say(t){this.lines.push(...t)}get talking(){return this.lines.length>0||this.lineT>0}marker(t,e,i="#ffd34d",n={}){let s=this.game.markers.add(t,e,i,n);return this.markers.push(s),s}removeMarker(t){this.game.markers.remove(t),this.markers=this.markers.filter(e=>e!==t)}vehicle(t,e,i,n,s){let a=new Vi(this.game,t,e,i,n,s);return a.persistent=!0,a.mission=this,this.game.vehicles.push(a),this.vehicles.push(a),a}npc(t,e,i,n){let s=this.game.npcs.spawn(t,e,i,n);return s.persistent=!0,this.npcs.push(s),s}objective(t){this.game.hud.objective(t)}get p(){return this.game.player}get pv(){return this.game.player.vehicle}pos(){let t=this.p;return t.vehicle?{x:t.vehicle.x,z:t.vehicle.z}:{x:t.x,z:t.z}}near(t,e,i){let n=this.pos();return Math.hypot(n.x-t,n.z-e)<i}pass(){this.mm.pass(this)}fail(t){this.mm.fail(this,t)}baseUpdate(t){if(this.t+=t,this.lineT>0)this.lineT-=t;else if(this.lines.length){let[e,i,n]=this.lines.shift(),s=n||Math.max(2.5,i.length*.055);this.game.hud.subtitle(i,s,e),this.lineT=s}return this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0)?(this.fail("You ran out of time"),!1):!0}cleanup(){for(let t of this.markers)this.game.markers.remove(t);for(let t of this.vehicles)t.persistent=!1,t.mission=null,t.blip=null;for(let t of this.npcs)t.persistent=!1,t.blip=null;for(let t of this.pickups){this.game.scene.remove(t.grp);let e=this.game.pickups.list.indexOf(t);e>=0&&this.game.pickups.list.splice(e,1)}this.game.hud.timer(null),this.game.hud.objective(""),this.game.hud.counter("")}blips(){return this.blipList}target(){return null}};var ls=class extends an{start(){let t=this.game.world.locations;this.say([["Ines","So you're Marco's cousin. Fresh off the ferry and already broke, huh?"],["Ines","I got a buyer who wants a Furia GT. Red one, parked by the hotels on Coral Beach."],["Ines","Bring it back here in one piece. Scratches come out of your cut."]]);let e=ii(10,2);this.car=this.vehicle("sports",e.x1-30,e.z0+10,Math.PI/2,"#d4141e"),this.car.locked=!1,this.garage={x:t.ines.rx,z:t.ines.rz},this.stage="steal",this.objective('Steal the <b style="color:#4da3ff">Furia GT</b> from Coral Beach')}update(t){if(this.car.dead)return this.fail("The car was destroyed");if(this.stage==="steal")this.blipList=[{x:this.car.x,z:this.car.z,color:"#4da3ff",size:9,edge:!0}],this.pv===this.car&&(this.stage="return",this.game.police.setLevel(1),this.game.hud.help("The alarm tripped! Lose the cops or just get the car to Ines."),this.objective(`Take the car to <b style="color:#ffd34d">Ines' Garage</b>`),this.dest=this.marker(this.garage.x,this.garage.z,"#ffd34d",{radius:3.5}));else if(this.stage==="return"&&(this.blipList=[{x:this.garage.x,z:this.garage.z,color:"#ffd34d",size:9,edge:!0}],this.pv!==this.car?(this.blipList.push({x:this.car.x,z:this.car.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">Furia GT</b>')):this.objective(`Take the car to <b style="color:#ffd34d">Ines' Garage</b>`),this.pv===this.car&&this.game.markers.inside(this.dest,this.car.x,this.car.z,1)&&this.car.speed<6)){let e=this.car.health/this.car.maxHealth;this.reward=1e3+Math.round(e*1e3),this.game.player.exitVehicle(!0),this.car.locked=!0,this.say([["Ines",e>.8?"Not a scratch. Maybe you are worth something.":"Looks like you drove it through a car wash made of rocks. Still, it runs."]]),this.pass()}}target(){return this.stage==="steal"?{x:this.car.x,z:this.car.z,color:"#4da3ff"}:{...this.garage,color:"#ffd34d"}}};Se(ls,"id","wheels"),Se(ls,"title","Wheels Up"),Se(ls,"giver","ines"),Se(ls,"requires",[]);var hs=class extends an{start(){this.say([["Ines",'Benny Rocha owes me eight grand and keeps "forgetting".'],["Ines","He hangs out in Northgate Park with a couple of his boys. Remind him."],["Ines","Here, take my old pistol. Try not to shoot yourself."]]),this.p.giveWeapon("pistol",48),this.p.weapon="pistol";let t=ii(5,0),e=(t.x0+t.x1)/2,i=(t.z0+t.z1)/2;this.benny=this.npc("target",e+6,i+6,{skin:"#d9a77a",hair:"#2a1a10",shirt:"#f5d142",pants:"#2b2b2b",shoes:"#fff"}),this.benny.state="idle",this.benny.weapon="pistol",this.benny.health=140,this.guards=[this.npc("gang",e+3,i+9),this.npc("gang",e+9,i+3)];for(let n of this.guards)n.guard=!0,n.home={x:n.x,z:n.z},n.state="wander";this.car=this.vehicle("muscle",e,t.z1+5,Math.PI/2,"#f5d142"),this.stage="find",this.objective('Find <b style="color:#ff4d4d">Benny</b> in Northgate Park'),this.escapeT=0}update(t){let e=this.benny;if(e.dead)return this.say([["Ines","Benny's not going to forget again. Good work."]]),this.reward=3e3,this.pass();let i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z;this.blipList=[{x:i,z:n,color:"#ff4d4d",size:9,edge:!0}];for(let s of this.guards)s.dead||this.blipList.push({x:s.x,z:s.z,color:"#ff8080",size:5});if(this.stage==="find"){if(this.near(i,n,28)||e.health<140){this.stage="flee",this.say([["Benny","Ines sent you? Tell her she can wait! Boys, handle this!"]]);for(let s of this.guards)s.hostile=!0,s.state="attack",s.target=this.p;e.state="runToCar",this.objective('Take out <b style="color:#ff4d4d">Benny</b>')}}else if(this.stage==="flee"){if(!e.vehicle&&e.state==="runToCar"&&!this.car.dead&&this.car.driver==null){let a=this.car.x-e.x,o=this.car.z-e.z;e.state="idle",e.move(t,a,o,5.5),e.state="runToCar",Math.hypot(a,o)<3&&(this.game.npcs.putInVehicle(e,this.car),new Wi(this.game,this.car,{mode:"flee",speedF:.75,target:()=>this.pos()}),this.game.hud.help("He's getting away! Wreck his car or shoot him out of it."))}else!e.vehicle&&e.state==="runToCar"&&(e.state="attack",e.hostile=!0,e.target=this.p);if(e.vehicle&&(e.vehicle.health<e.vehicle.maxHealth*.4||e.vehicle.sinking)&&(this.game.npcs.exitVehicle(e,!1),e.state="attack",e.hostile=!0,e.target=this.p),Math.hypot(i-this.pos().x,n-this.pos().z)>320){if(this.escapeT+=t,this.game.hud.help("Benny is getting away!",1),this.escapeT>8)return this.fail("Benny got away")}else this.escapeT=0}}target(){let t=this.benny;return{x:t.vehicle?t.vehicle.x:t.x,z:t.vehicle?t.vehicle.z:t.z,color:"#ff4d4d"}}};Se(hs,"id","collections"),Se(hs,"title","Collections"),Se(hs,"giver","ines"),Se(hs,"requires",["wheels"]);var cs=class extends an{start(){let t=this.game.world.locations;this.say([["Dex","Ines says you can drive. Let's find out."],["Dex","Van's out front. Package goes up to the observatory on top of Vista Heights."],["Dex","Cops are already watching this place. Don't you dare lead them to the drop."]]),this.van=this.vehicle("van",t.dex.rx,t.dex.rz+10,0,"#e8e8e8"),this.drop=this.game.world.observatory?{...this.game.world.observatory}:{x:Wt(0)+2,z:Wt(0)-22},this.stage="getin",this.objective('Get in the <b style="color:#4da3ff">van</b>')}update(t){if(this.van.dead)return this.fail("The van was destroyed");if(this.stage==="getin")this.blipList=[{x:this.van.x,z:this.van.z,color:"#4da3ff",size:9,edge:!0}],this.pv===this.van&&(this.stage="drive",this.game.police.setLevel(2),this.timeLeft=240,this.dest=this.marker(this.drop.x,this.drop.z,"#ffd34d",{radius:4}),this.game.hud.help("Police are on you! Lose your wanted level before reaching the drop."));else if(this.stage==="drive"){let e=this.game.police.level>0;if(this.blipList=[{x:this.drop.x,z:this.drop.z,color:"#ffd34d",size:9,edge:!0}],this.pv!==this.van?(this.blipList.push({x:this.van.x,z:this.van.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">van</b>')):this.objective(e?'<b style="color:#ff6060">Lose the cops</b>, then go to the <b style="color:#ffd34d">drop</b>':'Deliver the package to the <b style="color:#ffd34d">drop</b>'),this.pv===this.van&&this.game.markers.inside(this.dest,this.van.x,this.van.z,1.5)){if(e){this.game.hud.help("Not with the cops on your tail!",2);return}this.van.speed<6&&(this.reward=4e3+Math.max(0,Math.round(this.timeLeft*5)),this.say([["Dex","Clean drop. You're hired."]]),this.pass())}}}target(){return this.stage==="getin"?{x:this.van.x,z:this.van.z,color:"#4da3ff"}:{...this.drop,color:"#ffd34d"}}};Se(cs,"id","package"),Se(cs,"title","Hot Package"),Se(cs,"giver","dex"),Se(cs,"requires",["wheels"]);var us=class extends an{start(){this.say([["Dex","Rich kids run a street race through downtown on the weekends."],["Dex","I put your name down. Win, and the purse is yours. I brought you something fast."]]);let t=[[4,3],[8,3],[8,6],[10,6],[10,9],[6,9],[6,7],[3,7],[3,4],[4,3]];this.cps=t.map(([n,s])=>({x:Wt(n),z:Wt(s)}));let e=Wt(4)-60,i=Wt(3);this.startPos={x:e,z:i},this.stage="goto",this.startMarker=this.marker(e,i+2,"#ffd34d",{radius:5}),this.myCar=this.vehicle("sports",e-30,i+5,Math.PI/2,"#20e3ff"),this.objective('Go to the <b style="color:#ffd34d">race start</b>')}setupRace(){let t=this.game;this.removeMarker(this.startMarker);let e=this.pv;e.x=this.startPos.x,e.z=this.startPos.z+2.5,e.h=Math.PI/2,e.vx=e.vz=0,e.spin=0,this.racers=[],[["sports","#ff2e88"],["muscle","#ffe03a"],["sports","#9d4dff"]].forEach(([n,s],a)=>{let o=[-2.5,2.5,-2.5][a],l=a===2||a===1?-8:0,h=this.vehicle(n,this.startPos.x+l,this.startPos.z+o-0,Math.PI/2,s);a===0&&(h.z=this.startPos.z-2.5),h.health=h.maxHealth=h.maxHealth*2;let c=this.npc("civ",h.x,h.z);c.health=400,t.npcs.putInVehicle(c,h);let u={v:h,cp:0,done:!1};new Wi(t,h,{mode:"goto",speedF:[.86,.82,.8][a],avoid:!1,target:()=>this.cps[Math.min(u.cp,this.cps.length-1)]}),h.ai.frozen=!0,this.racers.push(u)}),this.myCp=0,this.count=4,this.stage="countdown",this.objective("Get ready...")}update(t){let e=this.game;if(this.stage==="goto"){if(this.blipList=[{x:this.startPos.x,z:this.startPos.z,color:"#ffd34d",size:9,edge:!0}],this.myCar.dead||this.blipList.push({x:this.myCar.x,z:this.myCar.z,color:"#4da3ff",size:7}),this.pv&&this.game.markers.inside(this.startMarker,this.pv.x,this.pv.z,2)){if(this.pv.spec.maxSpeed<50){e.hud.help("You need something faster. Grab the car Dex left nearby.",2);return}this.setupRace()}else this.pv?this.objective('Go to the <b style="color:#ffd34d">race start</b>'):this.objective('Get a fast car and go to the <b style="color:#ffd34d">race start</b>');return}if(this.stage==="countdown"){let i=Math.ceil(this.count);this.count-=t;let n=Math.ceil(this.count);this.pv&&(this.pv.vx=this.pv.vz=0);for(let s of this.racers)s.v.ctl.throttle=0,s.v.vx=s.v.vz=0;if(n!==i&&n>0&&n<4&&(e.hud.msg(String(n),"",.9,"#fff"),e.audio.beep()),this.count<=0){e.hud.msg("GO!","",1,"#3dff8a"),e.audio.checkpoint(),this.stage="race";for(let s of this.racers)s.v.ai.frozen=!1;this.cpMarker=this.marker(this.cps[0].x,this.cps[0].z,"#ffd34d",{radius:8,height:4}),this.raceT=0}return}if(this.stage==="race"){if(this.raceT+=t,!this.pv||this.pv.dead){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in a car!",1),this.offT>15)return this.fail("You abandoned the race")}else this.offT=0;for(let l of this.racers){if(l.done||l.v.dead)continue;let h=this.cps[l.cp];Math.hypot(l.v.x-h.x,l.v.z-h.z)<14&&(l.cp++,l.cp>=this.cps.length&&(l.done=!0,l.finishT=this.raceT,l.v.ai.frozen=!0))}let i=this.cps[this.myCp],n=this.pos();if(Math.hypot(n.x-i.x,n.z-i.z)<10){if(this.myCp++,e.audio.checkpoint(),this.removeMarker(this.cpMarker),this.myCp>=this.cps.length){let h=this.racers.filter(c=>c.done).length;return h===0?(this.reward=5e3,e.hud.subtitle("First place! The purse is yours.",3),this.pass()):this.fail(`You finished ${["1st","2nd","3rd","4th"][h]}`)}let l=this.cps[this.myCp];this.cpMarker=this.marker(l.x,l.z,"#ffd34d",{radius:8,height:4})}let s=this.myCp*1e4-Math.hypot(n.x-i.x,n.z-i.z),a=1;for(let l of this.racers){let h=this.cps[Math.min(l.cp,this.cps.length-1)];(l.done?1e9:l.cp*1e4-Math.hypot(l.v.x-h.x,l.v.z-h.z))>s&&a++}e.hud.counter(`POS <b>${a}/4</b> &nbsp; CP <b>${this.myCp}/${this.cps.length}</b>`),this.objective("Win the race!"),this.blipList=[{x:i.x,z:i.z,color:"#ffd34d",size:9,edge:!0}];let o=this.cps[this.myCp+1];o&&this.blipList.push({x:o.x,z:o.z,color:"#ffd34d",size:5});for(let l of this.racers)this.blipList.push({x:l.v.x,z:l.v.z,color:"#4da3ff",size:6})}}target(){return this.stage==="goto"?{...this.startPos,color:"#ffd34d"}:this.stage==="race"?{...this.cps[this.myCp],color:"#ffd34d"}:null}};Se(us,"id","race"),Se(us,"title","Street Race"),Se(us,"giver","dex"),Se(us,"requires",["package"]);var fs=class extends an{start(){this.say([["Dex","The Red Tide crew jacked one of my trucks. It's sitting in their container yard down south."],["Dex","Get it back and drive it to Ines. Take this, you'll need more than a pistol."]]),this.p.giveWeapon("smg",150),this.p.weapon="smg";let t=ii(11,11),e=(t.x0+t.x1)/2,i=t.z1+5;this.truck=this.vehicle("truck",e,i,Math.PI/2,"#3d6b9b"),this.gang=[];for(let n=0;n<7;n++){let s=this.npc("gang",e-14+n*4.5+ct(-1,1),i+(n%2?-4:4));s.guard=!0,s.home={x:s.x,z:s.z},s.weapon=n%3===0?"smg":"pistol",s.state="wander",this.gang.push(s)}this.stage="yard",this.objective('Steal the <b style="color:#4da3ff">truck</b> from the Red Tide yard'),this.L=this.game.world.locations}update(t){let e=this.game;if(this.truck.dead)return this.fail("The truck was destroyed");let i=this.gang.filter(n=>!n.dead);if(this.blipList=i.map(n=>({x:n.x,z:n.z,color:"#ff4d4d",size:5})),this.stage==="yard"){if(this.blipList.push({x:this.truck.x,z:this.truck.z,color:"#4da3ff",size:9,edge:!0}),this.near(this.truck.x,this.truck.z,35))for(let n of i)n.hostile=!0,n.state!=="attack"&&(n.state="attack",n.target=this.p);if(this.pv===this.truck){this.stage="deliver",this.dest=this.marker(this.L.ines.rx,this.L.ines.rz,"#ffd34d",{radius:4.5}),this.say([["Dex","They'll come after you. Keep moving!"]]);for(let n=0;n<2;n++){let s=this.vehicle(Fe(["muscle","suv"]),Wt(10)+6,Wt(9+n)+20,0,"#8e0e22"),a=this.npc("gang",s.x,s.z);a.weapon="smg",e.npcs.putInVehicle(a,s),new Wi(e,s,{mode:"chase",ram:!0,speedF:.8,target:()=>{let o=this.game.player.vehicle;return o?{x:o.x,z:o.z,vx:o.vx,vz:o.vz,veh:!0}:{x:this.p.x,z:this.p.z}}}),s.gangChaser=!0}}}else if(this.stage==="deliver"){this.blipList.push({x:this.L.ines.rx,z:this.L.ines.rz,color:"#ffd34d",size:9,edge:!0});for(let n of this.vehicles)if(n.gangChaser&&!n.dead&&(this.blipList.push({x:n.x,z:n.z,color:"#ff4d4d",size:7}),n.driver&&n.driver.npc&&!this.pv&&Math.hypot(n.x-this.p.x,n.z-this.p.z)<20&&n.speed<5)){let s=n.driver;e.npcs.exitVehicle(s,!1),s.hostile=!0,s.state="attack",s.target=this.p}this.pv!==this.truck?(this.blipList.push({x:this.truck.x,z:this.truck.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">truck</b>')):this.objective(`Deliver the truck to <b style="color:#ffd34d">Ines' Garage</b>`),this.pv===this.truck&&e.markers.inside(this.dest,this.truck.x,this.truck.z,2)&&this.truck.speed<6&&(this.reward=7e3,this.say([["Ines","Dex's truck, in my garage? You two are getting along. Good."]]),this.pass())}}target(){return this.stage==="yard"?{x:this.truck.x,z:this.truck.z,color:"#4da3ff"}:{x:this.L.ines.rx,z:this.L.ines.rz,color:"#ffd34d"}}};Se(fs,"id","docks"),Se(fs,"title","Red Tide"),Se(fs,"giver","dex"),Se(fs,"requires",["package"]);var ds=class extends an{start(){this.say([["Ines","This is the big one. Every night an armored truck moves casino money across downtown."],["Ines","We hit it, we split it, and you're on a boat out of Port Solano before sunrise."],["Ines","There's a rocket launcher in the trunk. Strongbox trucks don't stop for anything else."]]),this.p.giveWeapon("rpg",4);let t=this.game;this.truck=this.vehicle("armored",Wt(6)-6,Wt(4)+20,0,"#4a5560");let e=this.npc("swat",this.truck.x,this.truck.z);t.npcs.putInVehicle(e,this.truck);let i=[[6,8],[9,8],[9,3],[3,3],[3,8],[6,8]];this.route=i.map(([s,a])=>({x:Wt(s),z:Wt(a)})),this.ri=0,new Wi(t,this.truck,{mode:"goto",speedF:.55,avoid:!0,target:()=>this.route[this.ri%this.route.length]}),this.escort=this.vehicle("police",this.truck.x,this.truck.z-14,0);let n=this.npc("cop",this.escort.x,this.escort.z);t.npcs.putInVehicle(n,this.escort),new Wi(t,this.escort,{mode:"chase",speedF:.6,target:()=>({x:this.truck.x,z:this.truck.z,vx:this.truck.vx,vz:this.truck.vz})}),this.stage="hit",this.objective('Stop the <b style="color:#ff4d4d">armored truck</b>'),this.boat={x:628,z:420}}update(t){let e=this.game;if(this.stage==="hit"){let i=this.truck;if(Math.hypot(i.x-this.route[this.ri%this.route.length].x,i.z-this.route[this.ri%this.route.length].z)<12&&this.ri++,this.blipList=[{x:i.x,z:i.z,color:"#ff4d4d",size:10,edge:!0}],i.health<i.maxHealth*.45||i.dead){if(i.driver&&i.driver.npc){let a=i.driver;e.npcs.exitVehicle(a,!1),a.state="attack",a.target=this.p}i.ai=null,i.ctl.throttle=0,i.ctl.handbrake=1,this.stage="loot",e.hud.help("The truck doors are open. Grab the cash!");let n=i.x-Math.sin(i.h)*5,s=i.z-Math.cos(i.h)*5;this.cash=e.pickups.spawn("package",n,s,0,{onTake:()=>{this.looted=!0}}),this.pickups.push(this.cash),this.cashPos={x:n,z:s},this.objective('Grab the <b style="color:#3dff8a">cash</b>'),e.police.setLevel(3)}}else this.stage==="loot"?(this.blipList=[{x:this.cashPos.x,z:this.cashPos.z,color:"#3dff8a",size:9,edge:!0}],this.looted&&(this.pickups=[],e.police.setLevel(4),this.stage="escape",this.say([["Ines","That's the whole city coming for you now. Get to the boat at the end of the south pier!"]]),this.dest=this.marker(this.boat.x,this.boat.z,"#3dff8a",{radius:4,y:.4}),this.boatModel=this.game.makeBoat(this.boat.x+10,this.boat.z))):this.stage==="escape"&&(this.objective('Escape to the <b style="color:#3dff8a">boat</b> at the south pier'),this.blipList=[{x:this.boat.x,z:this.boat.z,color:"#3dff8a",size:10,edge:!0}],this.near(this.boat.x,this.boat.z,5)&&(this.reward=5e4,e.police.clear(),this.pass(),e.finale()))}target(){return this.stage==="hit"?{x:this.truck.x,z:this.truck.z,color:"#ff4d4d"}:this.stage==="loot"?{...this.cashPos,color:"#3dff8a"}:{...this.boat,color:"#3dff8a"}}};Se(ds,"id","finale"),Se(ds,"title","Solano Heat"),Se(ds,"giver","ines"),Se(ds,"requires",["collections","race","docks"]);var or=class extends an{start(){this.fares=0,this.earned=0,this.newFare(),this.game.hud.help("Pick up the passenger, then drive them to their stop. Press <b>T</b> to quit.")}newFare(){let t=this.game,e=this.pos(),i,n;for(let s=0;s<30;s++){let a=Math.floor(ct(0,12)),o=Math.floor(ct(0,12)),l=ii(a,o);i=(l.x0+l.x1)/2,n=l.z1-2;let h=Math.hypot(i-e.x,n-e.z);if(h>80&&h<260)break}this.ped=this.npc("civ",i,n),this.ped.state="idle",this.pickupPos={x:i,z:n+6},this.stage="pickup",this.objective('Pick up the <b style="color:#4da3ff">passenger</b>')}update(t){let e=this.game,i=this.pv;if(!i||i.type!=="taxi"){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in your taxi!",1),this.offT>12)return this.end()}else this.offT=0;if(e.input.hit("KeyT"))return this.end();if(this.stage==="pickup"){if(this.ped.dead)return this.cleanupPed(),this.newFare();if(this.blipList=[{x:this.ped.x,z:this.ped.z,color:"#4da3ff",size:9,edge:!0}],i&&Math.hypot(i.x-this.ped.x,i.z-this.ped.z)<9&&i.speed<2.5){this.ped.remove();let n=this.pos(),s,a;for(let l=0;l<30;l++){let h=Math.floor(ct(0,12)),c=Math.floor(ct(0,12));s=Wt(h)+6,a=Wt(c)+40;let u=Math.hypot(s-n.x,a-n.z);if(u>200&&u<600)break}this.dropPos={x:s,z:a};let o=Math.hypot(s-n.x,a-n.z);this.fareValue=Math.round(60+o*.9),this.timeLeft=25+o/11,this.dest=this.marker(s,a,"#ffd34d",{radius:4}),this.stage="drop",e.hud.subtitle(Fe(["Take me downtown, and step on it.","Coral Beach please. I have a reservation.","Just drive. Fast.","The meter better be honest, pal.","Follow that... no, just go."]),3,"Passenger")}}else if(this.stage==="drop"&&(this.blipList=[{x:this.dropPos.x,z:this.dropPos.z,color:"#ffd34d",size:9,edge:!0}],this.objective(`Drive the passenger to the <b style="color:#ffd34d">destination</b> &nbsp; fare ${Ge(this.fareValue)}`),i&&e.markers.inside(this.dest,i.x,i.z,1.5)&&i.speed<4)){let n=Math.round(Math.max(0,this.timeLeft)*4);e.addMoney(this.fareValue+n),e.audio.cash(),this.fares++,this.earned+=this.fareValue+n,e.hud.popup(`Fare ${Ge(this.fareValue)} + tip ${Ge(n)}`),this.removeMarker(this.dest),this.timeLeft=null,e.hud.timer(null),e.hud.counter(`FARES <b>${this.fares}</b> &nbsp; EARNED <b>${Ge(this.earned)}</b>`),this.fares%5===0&&(e.addMoney(500),e.hud.msg("5 FARES IN A ROW","+$500 bonus",2.5)),this.newFare()}}baseUpdate(t){return this.t+=t,this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0&&(this.game.hud.help("The passenger got out. Too slow!",3),this.removeMarker(this.dest),this.timeLeft=null,this.game.hud.timer(null),this.newFare())),!0}cleanupPed(){this.ped&&!this.ped.removed&&(this.ped.persistent=!1)}end(){this.game.hud.msg("TAXI SHIFT OVER",`${this.fares} fares, ${Ge(this.earned)}`,3,"#ffd34d"),this.mm.endSide(this)}target(){return this.stage==="pickup"?{x:this.ped.x,z:this.ped.z,color:"#4da3ff"}:this.dropPos?{...this.dropPos,color:"#ffd34d"}:null}};Se(or,"id","taxi"),Se(or,"title","Taxi Driver"),Se(or,"side",!0);var lr=class extends an{start(){this.level=0,this.earned=0,this.game.hud.help("Take down the suspects before they escape. Press <b>T</b> to quit."),this.next()}next(){let t=this.game;this.level++;let e=this.pos(),i=0,n=0;for(let o=0;o<40;o++){let l=Math.floor(ct(0,13)),h=Math.floor(ct(0,13));i=Wt(l),n=Wt(h);let c=Math.hypot(i-e.x,n-e.z);if(c>120&&c<260)break}this.car=this.vehicle(Fe(["muscle","sedan","suv","sports"]),i,n,ct(0,6.28),"#2b2b2b"),this.crooks=[];let s=Math.min(3,1+Math.floor(this.level/2)),a=this.npc("gang",i,n);a.weapon="pistol",t.npcs.putInVehicle(a,this.car),this.crooks.push(a),this.extra=s-1,new Wi(t,this.car,{mode:"flee",speedF:.65+Math.min(.25,this.level*.03),target:()=>this.pos()}),this.timeLeft=120,this.bailed=!1,this.objective(`Level ${this.level}: take down the <b style="color:#ff4d4d">suspects</b>`)}update(t){let e=this.game,i=this.pv;if(e.input.hit("KeyT"))return this.end();if(!i||i.type!=="police"){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in a police car!",1),this.offT>15)return this.end()}else this.offT=0;if(!this.bailed&&(this.car.health<this.car.maxHealth*.35||this.car.sinking||this.car.dead)){this.bailed=!0;for(let s=0;s<this.extra;s++){let a=this.npc("gang",this.car.x-Math.cos(this.car.h)*2,this.car.z+Math.sin(this.car.h)*2+s);a.weapon="smg",this.crooks.push(a)}for(let s of this.crooks)s.vehicle&&e.npcs.exitVehicle(s,!1),s.hostile=!0,s.state="attack",s.target=this.p}let n=this.crooks.filter(s=>!s.dead);if(this.blipList=this.bailed?n.map(s=>({x:s.x,z:s.z,color:"#ff4d4d",size:7,edge:!0})):[{x:this.car.x,z:this.car.z,color:"#ff4d4d",size:9,edge:!0}],!n.length){let s=250*this.level;e.addMoney(s),e.audio.cash(),this.earned+=s,e.hud.popup(`Suspects down +${Ge(s)}`),e.hud.counter(`VIGILANTE LVL <b>${this.level}</b> &nbsp; EARNED <b>${Ge(this.earned)}</b>`);for(let a of this.vehicles)a.persistent=!1;for(let a of this.crooks)a.persistent=!1;this.vehicles=[],this.npcs=[],this.next();return}if(!this.bailed&&Math.hypot(this.car.x-this.pos().x,this.car.z-this.pos().z)>420)return this.escape()}baseUpdate(t){return this.t+=t,this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0)?(this.escape(),!1):!0}escape(){this.game.hud.help("The suspects got away.",3),this.end()}end(){this.game.hud.msg("VIGILANTE OVER",`Reached level ${this.level}, earned ${Ge(this.earned)}`,3,"#4d8dff"),this.mm.endSide(this)}target(){let t=this.bailed?this.crooks.find(e=>!e.dead):null;return t?{x:t.x,z:t.z,color:"#ff4d4d"}:{x:this.car.x,z:this.car.z,color:"#ff4d4d"}}};Se(lr,"id","vigilante"),Se(lr,"title","Vigilante"),Se(lr,"side",!0);var Jo=[ls,hs,cs,us,fs,ds],Ko=class{constructor(t){this.game=t,this.active=null,this.completed=new Set,this.giverMarkers={},this.cooldown=0}available(t){return Jo.filter(e=>e.giver===t&&!this.completed.has(e.id)&&e.requires.every(i=>this.completed.has(i)))}refreshGivers(){let t=this.game.world.locations;for(let e of["ines","dex"]){let i=!this.active&&this.available(e).length>0;i&&!this.giverMarkers[e]?this.giverMarkers[e]=this.game.markers.add(t[e].x,t[e].z,"#ffb000",{label:e==="ines"?"I":"D",radius:1.3}):!i&&this.giverMarkers[e]&&(this.game.markers.remove(this.giverMarkers[e]),this.giverMarkers[e]=null)}}start(t){let e=this.game,i=new t(e,this);i.id=t.id,i.title=t.title,i.side=!!t.side,this.active=i,this.refreshGivers(),i.side||e.hud.msg(t.title.toUpperCase(),"",3,"#fff"),i.start()}pass(t){let e=this.game,i=t.reward||0;this.completed.add(t.id),e.addMoney(i),e.audio.passed(),e.hud.msg("JOB COMPLETE",`${Ge(i)}`,4,"#ffd34d"),e.stats.missions=this.completed.size,this.finish(t),e.save(),setTimeout(()=>{let n=Jo.filter(s=>!this.completed.has(s.id)&&s.requires.every(a=>this.completed.has(a)));n.length&&e.hud.help(`New job${n.length>1?"s":""} available: ${n.map(s=>`<b>${s.title}</b> (${s.giver==="ines"?"Ines":"Dex"})`).join(", ")}`,7)},5e3)}fail(t,e){let i=this.game;i.audio.failed(),i.hud.msg("JOB FAILED",e||"",4,"#ff4d4d"),this.finish(t)}endSide(t){this.finish(t)}finish(t){let e=t.lines;if(t.cleanup(),this.active=null,this.cooldown=4,this.refreshGivers(),e&&e.length){let i=0;for(let[n,s]of e)setTimeout(()=>this.game.hud.subtitle(s,3.5,n),i),i+=3600}}abort(t){this.active&&(this.active.side?this.endSide(this.active):this.fail(this.active,t))}update(t){let e=this.game,i=e.player;if(this.cooldown-=t,this.active){this.active.baseUpdate(t)!==!1&&this.active&&this.active.update(t);return}if(!(this.cooldown>0||i.dead)){for(let n of["ines","dex"]){let s=this.giverMarkers[n];if(s&&!i.vehicle&&e.markers.inside(s,i.x,i.z)){if(e.police.level>0){e.hud.help("Lose your wanted level first.",2);continue}let a=this.available(n)[0];a&&this.start(a);return}}i.vehicle&&i.vehicle.type==="taxi"&&e.input.hit("KeyT")&&this.start(or),i.vehicle&&i.vehicle.type==="police"&&e.input.hit("KeyT")&&(e.police.level>0?e.hud.help("Lose your wanted level first.",2):this.start(lr))}}target(){return this.active?this.active.target():null}blips(){return this.active?this.active.blips():[]}};var jo=class{constructor(t){this.game=t,this.m=qo({skin:"#b97a50",hair:"#1a120d",shirt:"#f2f2f2",pants:"#34507a",shoes:"#eeeeee",sleeves:"#b97a50"}),t.scene.add(this.m.root),this.x=0,this.z=0,this.y=.15,this.h=0,this.vx=0,this.vz=0,this.vy=0,this.health=100,this.maxHealth=100,this.armor=0,this.dead=!1,this.deathT=0,this.vehicle=null,this.owned=new Set(["fist"]),this.ammo={},this.clip={},this.weapon="fist",this.fireT=0,this.reloadT=0,this.aiming=!1,this.speed=0,this.grounded=!0,this.swimming=!1,this.punchAnim=0,this.knocked=0,this.enterT=0,this.enterTarget=null,this.lastShot={x:0,z:0,t:-99},this.stamina=1,this.radius=.35,this.player=!0}giveWeapon(t,e){this.owned.add(t),this.ammo[t]=(this.ammo[t]||0)+e,this.clip[t]==null&&(this.clip[t]=0),this.autoReload(t)}autoReload(t){let e=$e[t];if(!e.clip)return;let i=e.clip-this.clip[t],n=Math.min(i,this.ammo[t]||0);this.clip[t]+=n,this.ammo[t]-=n}totalAmmo(t){return(this.ammo[t]||0)+(this.clip[t]||0)}cycleWeapon(t){let e=Vc.filter(n=>this.owned.has(n)&&(n==="fist"||this.totalAmmo(n)>0)),i=e.indexOf(this.weapon);i=(i+t+e.length)%e.length,this.weapon=e[i],this.reloadT=0,this.game.hud.weaponChanged()}lastShotNear(t,e,i){return this.game.time-this.lastShot.t<3&&Math.hypot(this.lastShot.x-t,this.lastShot.z-e)<i}damage(t,e){if(!(this.dead||this.game.godMode)){if(this.armor>0){let i=Math.min(this.armor,t*.75);this.armor-=i,t-=i}this.health-=t,this.game.hud.flashDamage(),e&&e.x!=null&&this.game.hud.damageFrom(e.x,e.z),this.health<=0&&(this.health=0,this.game.playerDied("wasted"))}}get aimDir(){return this.game.rig.dir}update(t,e){let i=this.game;if(this.dead){this.deathT+=t,this.vehicle&&this.exitVehicle(!0),Bn(this.m,t,0,{dead:!0}),this.syncModel();return}this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0&&this.autoReload(this.weapon)),e.wheel&&this.cycleWeapon(e.wheel>0?1:-1),e.hit("KeyE")&&this.cycleWeapon(1),e.hit("KeyQ")&&this.cycleWeapon(-1);for(let n=1;n<=7;n++)if(e.hit("Digit"+n)){let s=Vc[n-1];this.owned.has(s)&&(s==="fist"||this.totalAmmo(s)>0)&&(this.weapon=s,this.reloadT=0,i.hud.weaponChanged())}e.hit("KeyR")&&!this.vehicle&&this.reload(),this.vehicle?this.updateVehicle(t,e):this.updateOnFoot(t,e)}reload(){let t=$e[this.weapon];!t.clip||this.reloadT>0||this.clip[this.weapon]>=t.clip||!(this.ammo[this.weapon]>0)||(this.reloadT=t.reload,this.game.audio.reload())}findEnterableVehicle(){let t=null,e=4.5;for(let i of this.game.vehicles){if(i.dead||i.removed||i.locked)continue;let n=Math.hypot(i.x-this.x,i.z-this.z)-i.spec.len*.3;n<e&&Math.abs(i.y-this.y)<2&&(e=n,t=i)}return t}enterVehicle(t){let e=this.game;if(t.driver&&t.driver.npc){let n=t.driver;e.npcs.exitVehicle(n,!0),e.audio.punch(this),n.kind==="cop"||t.type==="police"?e.police.crime("copcar",t.x,t.z):e.police.crime("carjack",t.x,t.z),n.brawler&&(n.state="attack",n.target=this)}else t.type==="police"&&e.police.crime("stealcop",t.x,t.z);this.vehicle=t,t.driver="player",t.ai&&(t.ai=null);let i=t.spec;t.model.add(this.m.root),t.seat?this.m.root.position.set(t.seat[0],t.seat[1],t.seat[2]):this.m.root.position.set(i.wid*.22,i.hgt>2?.28:Math.min(-.32,i.hgt-1.78),i.len*(i.cabin[1]+.02)),this.m.root.rotation.set(0,0,0),Bn(this.m,.016,0,{seated:!0}),this.aiming=!1,e.hud.vehicleName(i.name),e.audio.enterCar(),e.onEnterVehicle&&e.onEnterVehicle(t),e.rig&&(e.rig.idle=2)}exitVehicle(t=!1){let e=this.vehicle;if(!e)return;let i=this.game,n=e.speed>12;e.driver=null,e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=n?0:1,e.model.remove(this.m.root),i.scene.add(this.m.root),this.vehicle=null;let s=Math.cos(e.h),a=-Math.sin(e.h),o=1,l=e.spec.wid/2+.7,h=u=>{let f=e.x+s*l*u,d=e.z+a*l*u;return i.world.query(f,d,.4).every(g=>!bn(f,d,.4,g)||g.maxY<e.y+.5)?{x:f,z:d}:null},c=h(1)||(o=-1,h(-1))||{x:e.x,z:e.z};c||(c={x:e.x,z:e.z}),this.x=c.x,this.z=c.z,this.y=Math.max(e.y,i.world.groundHeight(this.x,this.z,e.y)),this.h=e.h,this.vx=n?e.vx*.5:0,this.vz=n?e.vz*.5:0,this.vy=0,e.isAircraft&&!e.grounded?(this.x=e.x,this.z=e.z,this.y=e.y-2,this.vx=e.vx*.4,this.vz=e.vz*.4,this.vy=0,this.grounded=!1,i.hud.help("Bailed out! Your parachute opens automatically.",3)):n&&!t&&(this.knocked=1,this.damage(Math.min(30,e.speed*.8))),i.onExitVehicle&&i.onExitVehicle(e)}updateVehicle(t,e){let i=this.vehicle,n=this.game;if(i.dead&&i.exploded){this.exitVehicle(!0);return}if(i.sinking>1.2){this.exitVehicle(!0);return}if(i.isAircraft){let o=e.down("ShiftLeft")||e.down("ShiftRight")||e.joy.run?1:0,l=e.down("Space")?1:0;if(i.spec.kind==="heli"?(i.ctl.pitch=e.axisY(),i.ctl.roll=e.axisX(),i.ctl.lift=o-l):(i.ctl.pitch=-e.axisY(),i.ctl.roll=e.axisX(),i.ctl.throttle=o-l),e.hit("KeyR")&&n.audio.nextStation(),e.hit("KeyF")){this.exitVehicle();return}this.x=i.x,this.z=i.z,this.y=i.y,this.speed=i.speed;return}let s=e.axisY();if(i.ctl.throttle=s,i.ctl.steer=-e.axisX(),i.ctl.handbrake=e.down("Space")?1:0,e.hit("KeyH")&&n.audio.horn(i),e.hit("KeyR")&&n.audio.nextStation(),e.hit("KeyF")&&i.speed<30){this.exitVehicle();return}i.type==="police"&&e.hit("KeyG")&&(i.sirenOn=!i.sirenOn),this.x=i.x,this.z=i.z,this.y=i.y,this.speed=i.speed;let a=$e[this.weapon];this.aiming=e.aim()&&!a.melee&&!a.thrown&&this.weapon!=="rpg",this.aiming&&e.fire()&&this.tryFire(e)}updateOnFoot(t,e){let i=this.game,n=i.world;if(e.hit("KeyF")){let R=this.findEnterableVehicle();if(R){this.enterVehicle(R);return}}let s=$e[this.weapon];this.aiming=!this.swimming&&e.aim()&&!s.melee;let a=e.axisX(),o=e.axisY(),l=i.rig.yaw,h=Math.sin(l),c=Math.cos(l),u=-Math.cos(l),f=Math.sin(l),d=h*o+u*a,g=c*o+f*a,x=Math.hypot(d,g);x>1&&(d/=x,g/=x);let m=(e.down("ShiftLeft")||e.down("ShiftRight")||e.joy.run)&&this.stamina>.05,p=this.swimming?2.6:this.aiming?2.4:m?7.8:4.6;m&&x>.1&&!this.swimming?this.stamina=Math.max(0,this.stamina-t*.12):this.stamina=Math.min(1,this.stamina+t*.2),this.knocked>0&&(this.knocked-=t,p=0);let _=d*p,v=g*p,y=this.grounded||this.swimming?12:2;this.vx+=(_-this.vx)*Math.min(1,t*y),this.vz+=(v-this.vz)*Math.min(1,t*y),this.aiming||e.fire()&&!s.melee?this.h+=Ri(this.h,l)*Math.min(1,t*18):x>.1&&(this.h+=Ri(this.h,Math.atan2(d,g))*Math.min(1,t*12)),e.hit("Space")&&this.grounded&&!this.swimming&&(this.vy=6.2,this.grounded=!1),this.vy-=20*t;let T=this.y-n.groundHeight(this.x,this.z,this.y);!this.chute&&!this.grounded&&this.vy<-9&&T>14&&(this.chute=new Ct(new De(3.2,16,8,0,Math.PI*2,0,Math.PI*.42),new te({color:"#ff6a1a",side:ze,roughness:.7})),this.chute.position.y=6,this.chute.scale.y=.55,this.m.root.add(this.chute),i.audio.swing()),this.chute&&(this.vy=Math.max(this.vy,-4.5),this.vx+=(d*9-this.vx)*Math.min(1,t*1.5),this.vz+=(g*9-this.vz)*Math.min(1,t*1.5),(T<.4||this.swimming)&&(this.m.root.remove(this.chute),this.chute=null)),this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t;for(let R of n.query(this.x,this.z,1)){if(R.minY>this.y+1.7)continue;if(R.maxY<this.y+.3){this.x>R.minX-.2&&this.x<R.maxX+.2&&this.z>R.minZ-.2&&this.z<R.maxZ+.2&&this.y<R.maxY+.05&&this.vy<=0&&(this.y=R.maxY,this.vy=0,this.grounded=!0,this.standingOn=R);continue}let w=bn(this.x,this.z,this.radius,R);if(w){if(R.type==="container"&&R.maxY-this.y<1.2&&this.vy>0)continue;this.x+=w.nx*w.pen,this.z+=w.nz*w.pen}}for(let R of i.vehicles){if(Math.abs(R.x-this.x)>6||Math.abs(R.z-this.z)>6)continue;let w=Co(this.x,this.z,this.radius,R.x,R.z,R.h,R.spec.wid/2,R.spec.len/2);if(!w)continue;let b=R.y+R.spec.hgt;if(this.y>b-.4){this.vy<=0&&(this.y=b,this.vy=0,this.grounded=!0,this.x+=R.vx*t,this.z+=R.vz*t);continue}let k=R.speed;k>6&&R.driver!==null&&this.knocked<=0&&(this.damage(k*2.5,R.driver==="player"?null:R.driver),this.vx=R.vx*.8,this.vz=R.vz*.8,this.vy=3+k*.15,this.knocked=1.2,i.audio.thud(this)),this.x+=w.nx*w.pen,this.z+=w.nz*w.pen}let S=n.groundHeight(this.x,this.z,this.y);n.isWater(this.x,this.z)&&S<fi&&this.y<fi-.8?(this.swimming=!0,this.y=fi-.9,this.vy=0,this.grounded=!1,this.aiming=!1):(this.swimming=!1,this.y<=S?(this.vy<-13&&this.damage((-this.vy-13)*8),this.y=S,this.vy=0,this.grounded=!0):this.y>S+.05&&this.vy<-.5&&(this.grounded=this.grounded&&this.y-S<.1)),this.speed=Math.hypot(this.vx,this.vz),!this.swimming&&this.knocked<=0&&(s.auto?e.fire():e.fireHit())&&this.tryFire(e),this.punchAnim=Math.max(0,this.punchAnim-t*3.5),Bn(this.m,t,this.speed,{aim:this.aiming||this.fireT>-.4&&!s.melee,aimPitch:-i.rig.pitch*.8,gun:!s.melee&&!s.thrown,punch:this.punchAnim,airborne:!this.grounded&&!this.swimming&&this.vy>1,swim:this.swimming,twoHanded:s.twoHanded}),this.syncModel()}tryFire(t){let e=this.game,i=this.weapon,n=$e[i];if(this.fireT>0||this.reloadT>0)return;if(n.melee){this.punch();return}if(n.clip){if(this.clip[i]<=0){this.ammo[i]>0?this.reload():(e.audio.click(),this.fireT=.3,this.totalAmmo(i)<=0&&this.cycleWeapon(1));return}this.clip[i]--}this.fireT=n.rate;let s=e.camera,a=this.aimDir.clone(),o=this.vehicle?Math.atan2(a.x,a.z):this.h,l=(this.vehicle?this.vehicle.x:this.x)+Math.sin(o)*.6-Math.cos(o)*.3,h=(this.vehicle?this.vehicle.z:this.z)+Math.cos(o)*.6+Math.sin(o)*.3,c=(this.vehicle?this.vehicle.y+this.vehicle.spec.hgt*.8:this.y)+(this.vehicle?0:1.4),u=s.position.x,f=s.position.y,d=s.position.z,g=Math.max(0,(l-u)*a.x+(c-f)*a.y+(h-d)*a.z),x=u+a.x*g,m=f+a.y*g,p=d+a.z*g,_=this.findAssistTarget(x,m,p,a,t&&e.input.isTouch?.12:.045);if(_&&(a=_),e.effects.flash(l,c,h),e.audio.gunshot(i,null),this.lastShot={x:this.x,z:this.z,t:e.time},e.noise(this.x,this.z,70,"shot"),e.police.crime("shoot",this.x,this.z),e.stats.shots++,e.camShake(i==="shotgun"||i==="rpg"?.25:.06),n.projectile==="rocket"){let y=Bo(e,x,m,p,a.x,a.y,a.z,n.range,this.vehicle),T=y.x-l,S=y.y-c,I=y.z-h,R=Math.hypot(T,S,I)||1;e.projectiles.rocket(l+T/R,c+S/R,h+I/R,T/R,S/R,I/R,"player");return}if(n.thrown){e.projectiles.grenade(l,c+.2,h,a.x*15+this.vx,a.y*15+5,a.z*15+this.vz,"player"),this.totalAmmo(i)<=0&&this.cycleWeapon(1);return}let v=n.pellets||1;for(let y=0;y<v;y++){let T=n.spread*(this.aiming?.6:1)*(this.speed>3?1.6:1),S=a.x+ct(-T,T),I=a.y+ct(-T,T),R=a.z+ct(-T,T),w=Math.hypot(S,I,R),b=Bo(e,x,m,p,S/w,I/w,R/w,n.range,this.vehicle);y<3&&e.effects.tracer(l,c,h,b.x,b.y,b.z),this.applyHit(b,n,S/w,R/w)}n.clip&&this.clip[i]<=0&&this.ammo[i]>0&&this.reload()}findAssistTarget(t,e,i,n,s){let a=this.game,o=null,l=s;for(let h of a.npcs){if(h.dead||h.removed)continue;let c=h.vehicle?h.vehicle.x:h.x,u=h.vehicle?h.vehicle.z:h.z,f=(h.vehicle?h.vehicle.y:h.y)+1.15,d=c-t,g=f-e,x=u-i,m=Math.hypot(d,g,x);if(m>60||m<.5)continue;let p=(d*n.x+g*n.y+x*n.z)/m,_=Math.acos(Gt(p,-1,1)),v=h.kind==="civ"?.6:1;_<l*v&&a.world.lineOfSight(t,e,i,c,f,u)&&(l=_,o=new D(d/m,g/m,x/m))}return o}applyHit(t,e,i,n){let s=this.game;if(t.type==="npc"){let a=t.n;if(a.dead){s.effects.blood(t.x,t.y,t.z,3);return}let o=e.damage*(t.head?2.5:1);a.damage(o,"player",this.x,this.z,this.weapon),a.dead||(a.vx+=i*1.5,a.vz+=n*1.5)}else t.type==="vehicle"?(t.v.lastAttacker="player",t.v.damage(e.damage*1.2,"player"),s.effects.sparks(t.x,t.y,t.z,3),t.v.type==="police"&&s.police.crime("copcar",t.v.x,t.v.z),t.v.driver&&t.v.driver.npc&&Math.random()<.15&&t.v.driver.damage(e.damage*.8,"player",this.x,this.z,this.weapon)):t.type==="heli"?(t.heli.damage(e.damage),s.effects.sparks(t.x,t.y,t.z,4)):t.type==="world"&&s.effects.impact(t.x,t.y,t.z)}punch(){let t=this.game;this.fireT=$e.fist.rate,this.punchAnim=1,t.audio.swing();let e=Math.sin(this.h),i=Math.cos(this.h);for(let n of t.npcs){if(n.dead||n.vehicle)continue;let s=n.x-this.x,a=n.z-this.z,o=Math.hypot(s,a);if(o<1.8&&(s*e+a*i)/(o||1)>.4){n.damage($e.fist.damage,"player",this.x,this.z,"fist"),n.vx+=e*4,n.vz+=i*4,t.audio.punch(this);break}}}syncModel(){this.vehicle||(this.m.root.position.set(this.x,this.y,this.z),this.m.root.rotation.y=this.h)}};var Qo=class{constructor(t,e){this.cam=t,this.game=e,this.yaw=0,this.pitch=.22,this.dist=5,this.curDist=5,this.idle=0,this.shake=0,this.target=new D,this.dir=new D(0,0,1),this.fov=70,this.sens=1,this.invert=!1,this.lookBack=!1}update(t,e){let i=this.game,n=i.player,s=this.cam,a=.0024*this.sens;Math.abs(e.dx)+Math.abs(e.dy)>0?this.idle=0:this.idle+=t,this.yaw-=e.dx*a,this.pitch+=e.dy*a*(this.invert?-1:1);let l=70,h=0,c=n.vehicle;if(c&&c.isAircraft){if(this.pitch=Gt(this.pitch,-.8,1.2),this.target.set(c.x,c.y+c.spec.hgt*.8,c.z),this.dist=9+c.spec.len*.9,this.idle>.6){let B=c.v>3?Math.atan2(c.vx,c.vz):c.h;this.yaw+=Ri(this.yaw,c.grounded?c.h:B)*Math.min(1,t*2.5);let X=c.grounded?.18:Gt(.16-c.pitch*.6,-.5,.9);this.pitch+=(X-this.pitch)*Math.min(1,t*2)}l=68+Gt(c.v-30,0,80)*.15}else if(c){this.pitch=Gt(this.pitch,-.15,1.1),this.target.set(c.x,c.y+Math.max(1.6,c.spec.hgt+.3),c.z),this.dist=5.5+c.spec.len*.75;let B=c.speed;if(this.idle>1&&B>2){let X=c.forwardSpeed<-1?c.h+Math.PI:c.h,Q=Math.atan2(c.vx,c.vz),$=c.forwardSpeed<-1?X:Q;this.yaw+=Ri(this.yaw,$)*Math.min(1,t*2.5),this.pitch+=(.2-this.pitch)*Math.min(1,t*1.5)}l=70+Gt(B-15,0,40)*.35,n.aiming&&(l=60)}else{this.pitch=Gt(this.pitch,-.9,1.25);let B=n.swimming?.6:1.55;this.target.set(n.x,n.y+B,n.z),n.aiming?(this.dist=2.4,h=.75,l=55):this.dist=4.6,n.dead&&(this.dist=7,this.yaw+=t*.3)}this.fov+=(l-this.fov)*Math.min(1,t*6),Math.abs(s.fov-this.fov)>.05&&(s.fov=this.fov,s.updateProjectionMatrix());let u=Math.cos(this.pitch),f=Math.sin(this.pitch),d=Math.sin(this.yaw)*u,g=Math.cos(this.yaw)*u;this.dir.set(d,-f,g).normalize();let x=-Math.cos(this.yaw),m=Math.sin(this.yaw),p=this.target.x+x*h,_=this.target.z+m*h,v=this.target.y,y=this.dist,T=-this.dir.x,S=-this.dir.y,I=-this.dir.z,R=i.world.raycast(p,v,_,T,S,I,y+.3,!0);R&&(y=Math.max(.6,R.t-.35)),y<this.curDist?this.curDist=y:this.curDist+=(y-this.curDist)*Math.min(1,t*4);let w=p+T*this.curDist,b=v+S*this.curDist,k=_+I*this.curDist,q=i.world.groundHeight(w,k,b);if(b<q+.4&&(b=q+.4),this.shake>0){this.shake=Math.max(0,this.shake-t*1.5);let B=this.shake;w+=(Math.random()-.5)*B,b+=(Math.random()-.5)*B,k+=(Math.random()-.5)*B}s.position.set(w,b,k),s.lookAt(w+this.dir.x,b+this.dir.y,k+this.dir.z)}};var md=18,tl={green:new bt("#2dff6a"),yellow:new bt("#ffc21a"),red:new bt("#ff2a2a")},el=class{constructor(t){this.game=t;let e=(Zt+1)*(Zt+1),i=new ee(.1,.12,5,6).translate(0,2.5+J,0),n=new _t(.55,.9,.55).translate(0,5.2+J,0),s=new _t(.62,.28,.62);this.poles=new Ye(i,new Le({color:"#2b2f33"}),e),this.boxes=new Ye(n,new Le({color:"#1b1d20"}),e);let a=new oe({color:"#ffffff"});this.lampX=new Ye(s,a,e),this.lampZ=new Ye(s,a,e),this.nodes=[];let o=new ue,l=0;for(let h=0;h<=Zt;h++)for(let c=0;c<=Zt;c++){let u=Wt(h)+8.7,f=Wt(c)+8.7,d=ge(u,f);o.makeTranslation(u,d,f),this.poles.setMatrixAt(l,o),this.boxes.setMatrixAt(l,o),o.makeTranslation(u,5.45+J+d,f),this.lampX.setMatrixAt(l,o),o.makeTranslation(u,4.95+J+d,f),this.lampZ.setMatrixAt(l,o),this.lampX.setColorAt(l,tl.red),this.lampZ.setColorAt(l,tl.red),t.world.addCollider({minX:u-.15,maxX:u+.15,minZ:f-.15,maxZ:f+.15,maxY:5.5+d,type:"pole"}),this.nodes.push({i:h,j:c,k:l}),l++}this.poles.castShadow=!0,t.scene.add(this.poles,this.boxes,this.lampX,this.lampZ),this.t=0}phase(t,e){let i=(t*7+e*13)%md;return(this.game.time+i)%md}state(t,e,i){let n=this.phase(t,e);return i==="x"?n<7.5?"green":n<9?"yellow":"red":n<9?"red":n<16.5?"green":"yellow"}update(t){if(this.t-=t,!(this.t>0)){this.t=.25;for(let e of this.nodes)this.lampX.setColorAt(e.k,tl[this.state(e.i,e.j,"x")]),this.lampZ.setColorAt(e.k,tl[this.state(e.i,e.j,"z")]);this.lampX.instanceColor.needsUpdate=!0,this.lampZ.instanceColor.needsUpdate=!0}}};var il=class{constructor(t){this.game=t,this.rain=0,this.target=0,this.nextChange=ct(150,300),this.count=t.quality==="high"?2600:1200;let e=new Float32Array(this.count*6);this.offsets=new Float32Array(this.count*3);for(let n=0;n<this.count;n++)this.offsets[n*3]=ct(-40,40),this.offsets[n*3+1]=ct(0,30),this.offsets[n*3+2]=ct(-40,40);let i=new pe;i.setAttribute("position",new we(e,3).setUsage(ir)),this.mat=new ts({color:"#aac4e0",transparent:!0,opacity:0,depthWrite:!1}),this.lines=new js(i,this.mat),this.lines.frustumCulled=!1,this.lines.visible=!1,t.scene.add(this.lines)}setRain(t){this.target=t,this.rain=t}update(t){let e=this.game;this.nextChange-=t,this.nextChange<=0&&(this.target=Math.random()<.35?ct(.5,1):0,this.nextChange=this.target>0?ct(90,200):ct(180,400),this.target>0&&e.started&&e.hud.popup("Rain rolling in")),this.rain+=Gt(this.target-this.rain,-t*.08,t*.08);let i=this.rain;if(this.lines.visible=i>.02,this.mat.opacity=i*.45,this.lines.visible){let a=e.camera.position,o=this.lines.geometry.attributes.position.array,l=26*t,h=Math.floor(this.count*i);for(let c=0;c<this.count;c++){let u=c*3;this.offsets[u+1]-=l,this.offsets[u+1]<-6&&(this.offsets[u+1]+=36);let f=a.x+this.offsets[u],d=a.y+this.offsets[u+1],g=a.z+this.offsets[u+2],x=c*6;c<h?(o[x]=f,o[x+1]=d,o[x+2]=g,o[x+3]=f+.08,o[x+4]=d+.9,o[x+5]=g+.05):o.fill(0,x,x+6)}this.lines.geometry.attributes.position.needsUpdate=!0}let n=e.scene.fog,s=e.quality==="high";n.near=(s?260:160)*(1-i*.65),n.far=(s?950:600)*(1-i*.6),e.audio.setRain&&e.audio.setRain(i)}};var xd={skylark:{name:"Skylark",kind:"plane",len:8.2,wid:11,hgt:2.6,mass:1100,thrust:15,drag:.0036,stall:21,rotate:25,pitchRate:.7,rollRate:1.9,health:700,seat:[0,.35,1],color:"#f4f4f4",trim:"#d4141e"},vortex:{name:"Vortex Jet",kind:"plane",len:13,wid:9,hgt:3.4,mass:9e3,thrust:44,drag:.0017,stall:40,rotate:50,pitchRate:1.1,rollRate:3.2,health:1e3,seat:[0,.65,2.4],color:"#4a525c",trim:"#ff7a1a"},albatross:{name:"Albatross Cargo",kind:"plane",len:30,wid:34,hgt:9,mass:4e4,thrust:17,drag:.0012,stall:46,rotate:58,pitchRate:.38,rollRate:.8,health:3200,seat:[.6,1.6,12.5],color:"#f2f2f2",trim:"#1d4f9a"},hornet:{name:"Hornet Heli",kind:"heli",len:11,wid:2.4,hgt:3.3,mass:2500,health:900,seat:[.45,-.1,1.5],color:"#1f2a44",trim:"#ffd23d"}},gd=r=>new Ji({color:r,metalness:.5,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),Je={glass:new Ji({color:"#0b1218",metalness:.3,roughness:.03,envMapIntensity:1.8}),dark:new te({color:"#1c1d1f",roughness:.6,metalness:.3}),metal:new te({color:"#b8bcc0",metalness:1,roughness:.3}),tire:new te({color:"#141414",roughness:.9}),glow:new oe({color:new bt(3,1.4,.4),transparent:!0,opacity:.9,blending:Xe,depthWrite:!1}),red:new oe({color:new bt(3,.1,.1)}),green:new oe({color:new bt(.1,3,.2)}),burnt:new te({color:"#141414",roughness:1})};function nl(r,t=18){let e=new Xr(r.map(([i,n])=>new st(i,n)),t);return e.rotateX(Math.PI/2),e.computeVertexNormals(),e}function Ry(r,t){let e=new es(r.map(([n,s])=>new st(n,s))),i=new Qs(e,{depth:t,bevelEnabled:!0,bevelThickness:t*.3,bevelSize:t*.4,bevelSegments:1});return i.rotateX(Math.PI/2),i}function Cy(r){let t=xd[r],e=new me,i=new me;e.add(i);let n=gd(t.color),s=gd(t.trim),a={body:i,paintMeshes:[],spinners:[],burner:null,rotor:null,tailRotor:null,wheels:[]},o=(c,u,f=0,d=0,g=0,x=i)=>{let m=new Ct(c,u);return m.position.set(f,d,g),m.castShadow=!0,x.add(m),(u===n||u===s)&&a.paintMeshes.push(m),m},l=(c,u,f,d)=>{o(new ee(.06,.06,d,6),Je.metal,c,-d/2,u),o(new ee(f,f,f*.8,12).rotateZ(Math.PI/2),Je.tire,c,-d,u)};if(r==="skylark"){let c=t.len;o(nl([[.02,-c/2],[.22,-c/2+.4],[.42,-1.2],[.62,.6],[.66,1.8],[.55,c/2-.7],[.32,c/2-.15],[.02,c/2]]),n,0,.9,0),o(new De(.6,16,10).scale(.95,.75,1.9),Je.glass,0,1.3,1),o(new _t(11,.16,1.55),n,0,1.62,.9),o(new _t(1.2,.17,1.56),s,5,1.62,.9),o(new _t(1.2,.17,1.56),s,-5,1.62,.9),o(new _t(.1,1.5,1.2),s,0,1.8,-c/2+.8),o(new _t(3.6,.1,.9),n,0,1.05,-c/2+.7),o(new _t(1.36,.08,c*.7),s,0,.95,.3).scale.set(1,1,1);let u=new me;u.position.set(0,.9,c/2+.05),i.add(u),o(new Gi(.25,.5,12).rotateX(Math.PI/2),Je.metal,0,0,.1,u),o(new _t(.16,2.1,.06),Je.dark,0,0,0,u),a.spinners.push(u),l(1.1,1.4,.28,.6),l(-1.1,1.4,.28,.6),l(0,-c/2+.9,.18,.4);for(let f of i.children)f.position.y+=.15}else if(r==="vortex"){let c=t.len;o(nl([[.05,-c/2],[.7,-c/2+.4],[.85,-2.5],[.9,.5],[.78,3],[.45,5],[.04,c/2]]),n,0,1.4,0),o(new De(.55,16,10).scale(.9,.8,2.4),Je.glass,0,2.05,2.4),o(Ry([[-.6,2.2],[-4.5,-3.4],[-4.5,-4.6],[4.5,-4.6],[4.5,-3.4],[.6,2.2]],.16),n,0,1.3,0);for(let u of[-1,1]){let f=o(new _t(.12,2,1.8),s,u*1,2.6,-c/2+1.4);f.rotation.z=u*.35}o(new _t(4.2,.1,1.1),n,0,1.4,-c/2+.8),o(new ee(.5,.45,1,14).rotateX(Math.PI/2),Je.dark,0,1.4,-c/2-.1),a.burner=o(new Gi(.45,3,12).rotateX(-Math.PI/2),Je.glow,0,1.4,-c/2-1.9),l(1.3,-1,.32,.9),l(-1.3,-1,.32,.9),l(0,3.5,.24,.9);for(let u of i.children)u.position.y+=.25}else if(r==="albatross"){let c=t.len;o(nl([[.1,-c/2],[1.1,-c/2+2],[2.2,-7],[2.4,0],[2.3,9],[1.6,c/2-1.5],[.4,c/2]],20),n,0,3.6,0),o(new _t(2.2,.7,1.2),Je.glass,0,4.9,c/2-2.2),o(new _t(34,.5,4.2),n,0,5.6,1.5);for(let u of[-11,-5.5,5.5,11]){o(new ee(.75,.6,3.6,14).rotateX(Math.PI/2),n,u,5,2.6);let f=new me;f.position.set(u,5,4.5),i.add(f),o(new _t(.22,3.6,.08),Je.dark,0,0,0,f),a.spinners.push(f)}o(new _t(.3,6.5,4.2),s,0,8.2,-c/2+2.5),o(new _t(11,.3,2.8),s,0,11.3,-c/2+2.2),o(new _t(4.9,.3,c*.86),s,0,3,0),l(2.2,0,.6,1.6),l(-2.2,0,.6,1.6),l(2.2,-2,.6,1.6),l(-2.2,-2,.6,1.6),l(0,c/2-4,.45,1.6);for(let u of i.children)u.position.y+=.5}else{o(nl([[.1,-2.2],[.9,-1.8],[1.15,-.2],[1.1,1.2],[.8,2.2],[.1,2.6]]),n,0,1.5,0),o(new De(1.05,16,10,0,Math.PI*2,0,Math.PI*.6).scale(.95,.85,1.25),Je.glass,0,1.55,1.25).rotation.x=Math.PI/2.2,o(new ee(.22,.35,5.5,10).rotateX(Math.PI/2),n,0,1.75,-4.4),o(new _t(.12,1.5,.9),s,0,2.3,-7),o(new _t(1.8,.1,.6),s,0,1.8,-6.6),o(new _t(2.3,.12,2.6),s,0,1,0),o(new ee(.18,.25,.6,10),Je.dark,0,2.85,0);for(let f of[-.85,.85]){o(new ee(.06,.06,3.6,6).rotateX(Math.PI/2),Je.metal,f,.05,.2);for(let d of[-.8,1])o(new ee(.05,.05,.75,6),Je.metal,f,.4,d)}let c=new me;c.position.set(0,3.15,0),i.add(c),o(new _t(10.5,.07,.35),Je.dark,0,0,0,c),o(new _t(.35,.07,10.5),Je.dark,0,0,0,c),a.rotor=c;let u=new me;u.position.set(.18,2.3,-7),i.add(u),o(new _t(.05,1.6,.18),Je.dark,0,0,0,u),a.tailRotor=u}let h=t.wid/2;if(t.kind==="plane"){let c=r==="albatross"?6.1:r==="skylark"?1.77:1.6;o(new De(.12,6,4),Je.red,-h+.1,c,r==="vortex"?-4.4:.9),o(new De(.12,6,4),Je.green,h-.1,c,r==="vortex"?-4.4:.9)}return{group:e,parts:a}}var Py=9e4,na=class{constructor(t,e,i,n,s){this.id=Py++,this.game=t,this.type=e,this.isAircraft=!0,this.spec=xd[e];let{group:a,parts:o}=Cy(e);this.model=a,this.parts=o,t.scene.add(a),this.x=i,this.z=n,this.h=s,this.y=t.world.groundHeight(i,n),this.vx=this.vy=this.vz=0,this.v=0,this.pitch=0,this.roll=0,this.thr=0,this.spin=0,this.forwardSpeed=0,this.lateralSpeed=0,this.steerAngle=0,this.ctl={throttle:0,pitch:0,roll:0,lift:0,steer:0,handbrake:0},this.health=this.spec.health,this.maxHealth=this.spec.health,this.driver=null,this.dead=!1,this.persistent=!0,this.grounded=!0,this.sinking=0,this.airTime=0,this.radius=Math.max(this.spec.len,this.spec.wid)/2,this.rotorSpin=0,this.burnTimer=-1,this.seat=this.spec.seat,this.parts.tails=[],this.syncModel(0)}get speed(){return Math.hypot(this.vx,this.vz)}get altitude(){return this.y-this.game.world.groundHeight(this.x,this.z,this.y)}circles(){let t=Math.min(1.6,this.spec.wid/2),e=Math.sin(this.h),i=Math.cos(this.h),n=this.spec.len*.3;return[{x:this.x+e*n,z:this.z+i*n,r:t,ox:e*n,oz:i*n},{x:this.x-e*n,z:this.z-i*n,r:t,ox:-e*n,oz:-i*n}]}damage(t,e){this.dead||(this.health-=t,e==="player"&&(this.lastAttacker="player"),this.health<=0&&(this.health=0,this.burnTimer=this.grounded?3:.01))}onImpact(t){this.damage(t*t*.5),t>8&&this.game.effects.sparks(this.x,this.y+1,this.z,10)}explode(){if(!this.exploded){this.dead=!0,this.exploded=!0,this.health=0;for(let t of this.parts.paintMeshes)t.material=Je.burnt;this.parts.burner&&(this.parts.burner.visible=!1),this.game.explosion(this.x,this.y+1,this.z,this.spec.kind==="heli"?9:Math.min(14,6+this.spec.len*.25),300,this.lastAttacker||null,this),this.v=0,this.vx*=.3,this.vz*=.3}}crash(){this.damage(this.maxHealth*2),this.explode()}update(t){let e=this.game.world,i=this.dead||!this.driver?{throttle:-1,pitch:0,roll:0,lift:-1}:this.ctl,n=e.groundHeight(this.x,this.z,this.y),s=this.y<=n+.06;if(this.grounded=s,this.burnTimer>=0&&!this.exploded&&(this.burnTimer-=t,this.game.effects.fire(this.x,this.y+1.5,this.z),this.burnTimer<=0&&this.explode()),this.dead){s||(this.vy-=20*t,this.y+=this.vy*t,this.x+=this.vx*t,this.z+=this.vz*t),this.y<n&&(this.y=n,this.vy=0,this.vx*=.5,this.vz*=.5),e.isWater(this.x,this.z)&&this.y<fi&&(this.sinking+=t),this.syncModel(t);return}this.spec.kind==="heli"?this.updateHeli(t,i,n,s):this.updatePlane(t,i,n,s);for(let a of e.query(this.x,this.z,2.5))if(!(this.y+.5>a.maxY||this.y+this.spec.hgt*.6<a.minY)&&this.x>a.minX-1&&this.x<a.maxX+1&&this.z>a.minZ-1&&this.z<a.maxZ+1){if(Math.hypot(this.vx,this.vy,this.vz)>12){this.crash();return}this.x-=this.vx*t*2,this.z-=this.vz*t*2,this.vx*=-.2,this.vz*=-.2,this.v*=.2}e.isWater(this.x,this.z)&&this.y<fi+.6&&(this.game.effects.splash(this.x,fi,this.z),this.crash(),this.sinking=.1),this.syncModel(t)}updatePlane(t,e,i,n){let s=this.spec;this.thr=Gt(this.thr+e.throttle*.55*t,0,1);let a=this.v;if(n){this.airTime=0,this.roll*=Math.exp(-6*t),a+=(s.thrust*this.thr-s.drag*a*a-(a>.1?1:0))*t,e.throttle<0&&this.thr===0&&(a-=9*t),a=Math.max(0,a),this.h-=e.roll*.75*Math.min(1,a/6)*t;let h=a>s.rotate&&e.pitch>.2?.22:0;this.pitch+=(h-this.pitch)*Math.min(1,2.2*t)}else{this.airTime+=t,e.roll?this.roll+=e.roll*s.rollRate*t:this.roll*=Math.exp(-1.1*t),this.roll=Gt(this.roll,-1.35,1.35);let h=Gt(a/s.stall,.15,1);this.pitch+=e.pitch*s.pitchRate*h*t,e.pitch||(this.pitch*=Math.exp(-.35*t)),a<s.stall&&(this.pitch-=(s.stall-a)/s.stall*1.1*t),this.pitch=Gt(this.pitch,-1,.95),this.h-=9.8*Math.tan(this.roll)/Math.max(a,18)*t*1.15;let c=this.pitch>0?2.4:1.2;a+=(s.thrust*this.thr-s.drag*a*a-9.8*c*Math.sin(this.pitch))*t,a=Math.max(0,a)}this.v=a;let o=Math.cos(this.pitch);this.vx=Math.sin(this.h)*o*a,this.vz=Math.cos(this.h)*o*a,this.vy=Math.sin(this.pitch)*a,!n&&a<s.stall&&(this.vy-=(s.stall-a)*.7),n&&this.vy<0&&(this.vy=0),this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let l=this.game.world.groundHeight(this.x,this.z,this.y);if(n&&this.y<l+.25&&!(this.pitch>.12&&a>s.rotate))this.y=l;else if(this.y<l){if(this.vy<-7.5||Math.abs(this.roll)>.55||this.pitch<-.3){this.y=l,this.crash();return}this.y=l,this.pitch=Math.max(0,this.pitch*.3),this.roll=0}this.forwardSpeed=a}updateHeli(t,e,i,n){this.rotorSpin=Math.min(1,this.rotorSpin+t*.5);let s=this.rotorSpin;this.h-=e.roll*1.5*t;let a=e.pitch;this.pitch+=(-a*.32-this.pitch)*Math.min(1,3*t),this.roll+=(e.roll*.18-this.roll)*Math.min(1,3*t);let o=Math.sin(this.h),l=Math.cos(this.h),h=o*a*42,c=l*a*42,u=Math.min(1,1.1*t);this.vx+=(h-this.vx)*u,this.vz+=(c-this.vz)*u;let f=s>.75?e.lift*10:-6;this.vy+=(f-this.vy)*Math.min(1,2*t),n&&this.vy<0&&(this.vy=0,this.vx*=Math.exp(-4*t),this.vz*=Math.exp(-4*t)),this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let d=this.game.world.groundHeight(this.x,this.z,this.y);if(this.y<d){if(this.vy<-9||Math.hypot(this.vx,this.vz)>22){this.y=d,this.crash();return}this.y=d,this.vy=0}this.v=Math.hypot(this.vx,this.vz),this.forwardSpeed=this.v}syncModel(t){let e=this.model;e.position.set(this.x,this.y,this.z),e.rotation.order="YXZ",e.rotation.y=this.h,e.rotation.x=-this.pitch,e.rotation.z=this.roll,this.sinking>0&&(e.position.y-=Math.min(6,this.sinking));let i=this.parts,n=this.dead?0:this.spec.kind==="heli"?this.rotorSpin*28:8+this.thr*50;for(let s of i.spinners)s.rotation.z+=n*t*(this.driver||this.thr>0?1:0);i.rotor&&(i.rotor.rotation.y+=n*t*(this.driver?1:.15),i.tailRotor.rotation.x+=n*t*2),i.burner&&(i.burner.visible=!this.dead&&this.thr>.05,i.burner.scale.set(1,1,.3+this.thr*.9))}collideStatic(){return 0}remove(){this.game.scene.remove(this.model),this.removed=!0}};var sl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Iy=new $s(-1,1,1,-1,0,1),jc=class extends pe{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},Ly=new jc,On=class{constructor(t){this._mesh=new Ct(Ly,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Iy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var hr=class extends Fi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=rn.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new On(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var sa=class extends Fi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},rl=class extends Fi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var al=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new st);this._width=i.width,this._height=i.height,e=new ci(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ki}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hr(sl),this.copyPass.material.blending=nn,this.clock=new bo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}sa!==void 0&&(a instanceof sa?i=!0:a instanceof rl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ol=class extends Fi{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new bt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}};var vd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var cr=class r extends Fi{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new bt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ci(s,a,{type:ki}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new ci(s,a,{type:ki});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new ci(s,a,{type:ki});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=vd;this.highPassUniforms=rn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new st(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=sl;this.copyUniforms=rn.clone(c.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Xe,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new bt,this.oldClearAlpha=1,this.basic=new oe,this.fsQuad=new On(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new st(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new He({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};cr.BlurDirectionX=new st(1,0);cr.BlurDirectionY=new st(0,1);var yd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ll=class extends Fi{constructor(){super();let t=yd;this.uniforms=rn.clone(t.uniforms),this.material=new xo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new On(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ac&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ur=class r extends Ct{constructor(){let t=r.SkyShader,e=new He({name:t.name,uniforms:rn.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:ai,depthWrite:!1});super(new _t(1,1,1),e),this.isSky=!0}};ur.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new D},up:{value:new D(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var zy={uniforms:{tDiffuse:{value:null},saturation:{value:1.12},warmth:{value:.06},vignette:{value:.32},night:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float saturation; uniform float warmth; uniform float vignette; uniform float night; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      c.rgb = mix(vec3(l), c.rgb, saturation);
      // split-tone: warm highlights, cool shadows (cooler and bluer at night)
      vec3 hi = vec3(1.0 + warmth, 1.0 + warmth * 0.35, 1.0 - warmth * 0.6);
      vec3 lo = mix(vec3(0.97, 1.0, 1.03), vec3(0.92, 0.97, 1.08), night);
      c.rgb *= mix(lo, hi, smoothstep(0.15, 0.85, l));
      // gentle S-curve
      c.rgb = mix(c.rgb, c.rgb * c.rgb * (3.0 - 2.0 * c.rgb), 0.25);
      vec2 d = vUv - 0.5;
      c.rgb *= 1.0 - vignette * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      gl_FragColor = c;
    }`};function _d(r,t){let e=r.material;e.uniforms.skyGain={value:t},e.fragmentShader=`uniform float skyGain;
`+e.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","float sl = dot(retColor, vec3(0.2126, 0.7152, 0.0722)); retColor = mix(vec3(sl), retColor, 1.35); gl_FragColor = vec4( max(retColor, 0.0) * skyGain, 1.0 );"),e.needsUpdate=!0}var hl=class{constructor(t){this.game=t;let e=t.renderer;this.post=t.quality==="high",e.toneMapping=Kr,e.toneMappingExposure=.55,this.sky=new ur,this.sky.scale.setScalar(3e3),this.sky.material.depthWrite=!1;let i=this.sky.material.uniforms;i.turbidity.value=2.6,i.rayleigh.value=2,i.mieCoefficient.value=.004,i.mieDirectionalG.value=.82,_d(this.sky,.55),t.scene.add(this.sky),this.envScene=new Ks,this.envSky=new ur,this.envSky.scale.setScalar(100),this.envSky.material.uniforms.turbidity.value=2.6,this.envSky.material.uniforms.rayleigh.value=2,this.envSky.material.uniforms.mieCoefficient.value=.004,this.envSky.material.uniforms.mieDirectionalG.value=.82,_d(this.envSky,.7),this.envScene.add(this.envSky);let n=new Ct(new De(90,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new oe({color:"#3a3f44",side:ai}));if(this.envGround=n,this.envScene.add(n),this.pmrem=new Js(e),this.envRT=null,this.envT=0,this.lastSun=new D(9,9,9),this.post){let s=e.getDrawingBufferSize(new st),a=new ci(s.x,s.y,{type:ki,samples:4});this.composer=new al(e,a),this.composer.addPass(new ol(t.scene,t.camera)),this.bloom=new cr(new st(s.x/2,s.y/2),.32,.55,.92),this.composer.addPass(this.bloom),this.composer.addPass(new ll),this.grade=new hr(zy),this.composer.addPass(this.grade)}}setSun(t,e,i){let n=this.sky.material.uniforms;n.sunPosition.value.copy(t),n.turbidity.value=2.6+i*14,n.rayleigh.value=2+i*1.5,this.envSky.material.uniforms.sunPosition.value.copy(t),this.envSky.material.uniforms.turbidity.value=n.turbidity.value,this.envSky.material.uniforms.rayleigh.value=n.rayleigh.value,this.envGround.material.color.setRGB(.22-e*.18,.24-e*.19,.27-e*.18),this.night=e,this.grade&&(this.grade.uniforms.night.value=e,this.grade.uniforms.warmth.value=.07*(1-e)-i*.04,this.grade.uniforms.saturation.value=1.12-i*.2),this.bloom&&(this.bloom.strength=.28+e*.35,this.bloom.threshold=.9-e*.15),this.game.renderer.toneMappingExposure=.6+e*.25}updateEnv(t){this.envT-=t;let e=this.envSky.material.uniforms.sunPosition.value;if(this.envT>0&&e.distanceTo(this.lastSun)<.03)return;this.envT=3,this.lastSun.copy(e);let i=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,200),this.game.scene.environment=this.envRT.texture,i&&i.dispose()}follow(t){this.sky.position.copy(t.position)}resize(t,e){if(!this.composer)return;let i=this.game.renderer.getPixelRatio();this.composer.setSize(t,e),this.bloom.resolution.set(t*i/2,e*i/2)}render(){this.composer?this.composer.render():this.game.renderer.render(this.game.scene,this.game.camera)}};var cl="solanoHeat.save.v1",Dy=[["sedan",30],["compact",20],["taxi",10],["suv",12],["van",7],["muscle",6],["sports",5],["truck",4],["police",4]];function Md(r){let t=0;for(let[,i]of r)t+=i;let e=Math.random()*t;for(let[i,n]of r)if(e-=n,e<=0)return i;return r[0][0]}var ul=class{constructor(t){this.container=t;let e=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,i=null;try{i=localStorage.getItem("solanoHeat.quality")}catch{}this.quality=i||(e?"low":"high");let n=this.quality==="high",s=this.renderer=new eo({antialias:n,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.75:1)),s.setSize(innerWidth,innerHeight),s.shadowMap.enabled=n,s.shadowMap.type=bc,s.domElement.id="game",t.prepend(s.domElement);let a=this.scene=new Ks;this.camera=new gi(70,innerWidth/innerHeight,.4,2600),a.fog=new io("#a9d0f5",n?260:160,n?950:600),this.hemi=new yo("#cfe6ff","#5a5040",.9),a.add(this.hemi),this.sun=new Mo("#fff3e0",2.2),this.sun.castShadow=n,this.sun.shadow.mapSize.set(2048,2048);let o=this.sun.shadow.camera;o.left=-120,o.right=120,o.top=120,o.bottom=-120,o.near=10,o.far=600,this.sun.shadow.bias=-4e-4,this.sun.shadow.radius=3,this.sun.shadow.normalBias=.05,a.add(this.sun,this.sun.target),this.buildSky(),this.world=new zo(a,this.quality),this.lights=new el(this),this.headlightMat=new oe({map:this.world.glowTex,color:"#fff2c8",transparent:!0,opacity:.5,blending:Xe,depthWrite:!1}),this.effects=new Do(a,this.world.glowTex),this.audio=new Uo(this),this.input=new No(s.domElement),this.hud=new Oo(this),this.police=new Wo(this),this.npcs=new Yo(this),this.vehicles=[],this.pickups=new Zo(this),this.markers=new $o(this),this.projectiles=new Fo(this),this.missions=new Ko(this),this.player=new jo(this),this.rig=new Qo(this.camera,this),this.weather=new il(this),this.timeScale=1,n||(this.npcs.maxCiv=22),this.maxTraffic=n?26:16,this.time=0,this.clock=15.5,this.money=250,this.stats={kills:0,shots:0,missions:0,packages:0,stunts:0,helis:0},this.nightFactor=0,this.paused=!0,this.started=!1,this.trafficT=0,this.stuntsDone=new Set,this.packagesTaken=new Set,this.godMode=!1,this.Vehicle=Vi,this.setupWorldStuff(),this.Aircraft=na,this.spawnAircraft(),this.input.isTouch&&hd(this.input,document.getElementById("ui")),addEventListener("resize",()=>this.onResize()),this.setupMenus();let l=this.world.locations.safehouse;this.placePlayerAt({x:l.x+5,z:l.z},Math.PI),this.last=performance.now(),this.renderer.setAnimationLoop(()=>this.frame())}buildSky(){this.pipeline=new hl(this);let t=[];for(let i=0;i<1500;i++){let n=Math.random()*Math.PI*2,s=Math.random()*.9+.05,a=1300;t.push(Math.cos(n)*Math.sqrt(1-s*s)*a,s*a,Math.sin(n)*Math.sqrt(1-s*s)*a)}let e=new pe;e.setAttribute("position",new qt(t,3)),this.starMat=new Gr({color:"#ffffff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.stars=new oo(e,this.starMat),this.scene.add(this.stars)}updateDayNight(t){this.clock=(this.clock+t/60)%24;let e=(this.clock-6)/24*Math.PI*2,i=new D(Math.cos(e),Math.sin(e),.35).normalize(),n=i.y,s=Nn.smoothstep(n,-.1,.25),a=1-s,o=Math.exp(-Math.pow((n-.06)*5,2)),l=this.weather?this.weather.rain:0;this.nightFactor=a;let h=_=>new bt(_);this.pipeline.setSun(i,a,l),(this.started||this.titleT!==void 0)&&this.pipeline.updateEnv(t||.016);let c=h("#0d1324").lerp(h("#8fb0d4"),s).lerp(h("#f2b48a"),o*.7).lerp(h("#7d8790").multiplyScalar(1-a*.8),l*.8);this.scene.fog.color.copy(c),this.world.mountainMat.color.copy(c).lerp(h("#3d4f63").multiplyScalar(1-a*.85),.35),this.starMat.opacity=Math.max(0,a-.3)*1.2*(1-l);let u=this.player,f=u.vehicle?u.vehicle.x:u.x,d=u.vehicle?u.vehicle.z:u.z,g=n>-.05?i:new D(-i.x,-i.y,i.z),x=240/2048,m=Math.round(f/x)*x,p=Math.round(d/x)*x;this.sun.position.set(m+g.x*220,g.y*220,p+g.z*220),this.sun.target.position.set(m,0,p),this.sun.intensity=(n>-.05?.6+s*5.6:.9)*(1-l*.75),this.scene.environmentIntensity=.55+a*.25+l*.3,this.sun.color.copy(h("#8fa6ff").lerp(h("#fff1dc"),s).lerp(h("#ffa45c"),o*.75)),this.hemi.intensity=(.3+s*.15)*(1+l*.8),this.hemi.color.copy(h("#4a5c99").lerp(h("#d6e8ff"),s)),this.hemi.groundColor.copy(h("#1e1c26").lerp(h("#6b5e4a"),s)),this.world.setNight(a,l),this.headlightMat.opacity=a*.55,this.pipeline.follow(this.camera),this.stars.position.copy(this.camera.position)}setupWorldStuff(){let t=this.world.locations,e=this.markers;this.shopMarkers=[];for(let s of["gunshop","gunshop2"])this.shopMarkers.push({kind:"gun",mk:e.add(t[s].x,t[s].z,"#e0e0e0",{label:"G",radius:1.3})});for(let s of["respray","respray2"])this.shopMarkers.push({kind:"respray",mk:e.add(t[s].x,t[s].z,"#c77dff",{label:"R",radius:4,height:3})});this.shopMarkers.push({kind:"save",mk:e.add(t.safehouse.x,t.safehouse.z,"#3ddc84",{label:"H",radius:1.3})}),this.pickups.spawn("health",t.hospital.x+3,t.hospital.z,0,{respawn:60}),this.pickups.spawn("armor",t.police.x+3,t.police.z,0,{respawn:120}),this.pickups.spawn("health",t.safehouse.x-3,t.safehouse.z,0,{respawn:90});let i=(s,a)=>ii(s,a),n=[["pistol",i(2,7).x0+2,i(2,7).z0+2],["smg",(i(2,3).x0+i(2,3).x1)/2+8,(i(2,3).z0+i(2,3).z1)/2+8],["shotgun",i(10,9).x0+2,i(10,9).z1-2],["rifle",560,-420],["grenade",i(11,7).x1-2,i(11,7).z0+2],["pistol",i(6,2).x1-2,i(6,2).z1-2],["smg",i(4,9).x0+2,i(4,9).z1-2]];for(let[s,a,o]of n)this.pickups.spawn("weapon",a,o,s,{respawn:300});for(let s=0;s<6;s++)this.pickups.spawn("armor",...this.randomSidewalk(),0,{respawn:400});for(let s=0;s<8;s++)this.pickups.spawn("health",...this.randomSidewalk(),0,{respawn:300});this.spawnPackages()}spawnAircraft(){for(let t of this.world.planeSlots||[]){if(t.v&&!t.v.removed&&!t.v.dead)continue;let e=new na(this,t.type,t.x,t.z,t.h);e.airportSlot=t,t.v=e,this.vehicles.push(e)}}spawnPackages(){for(let t of this.pickups.list.filter(e=>e.type==="package"&&e.hidden))this.scene.remove(t.grp);this.pickups.list=this.pickups.list.filter(t=>!(t.type==="package"&&t.hidden)),this.world.packages.forEach((t,e)=>{if(this.packagesTaken.has(e))return;let i=this.pickups.spawn("package",t.x,t.z,0,{onTake:()=>{this.packagesTaken.add(e),this.stats.packages=this.packagesTaken.size,this.addMoney(250);let n=this.packagesTaken.size;this.hud.msg("HIDDEN PACKAGE",`${n} of ${this.world.packages.length} found  +$250`,3,"#ffb84d"),n===this.world.packages.length&&(this.addMoney(1e4),this.hud.help("All packages found! +$10,000 and armor stashed at your safehouse.")),this.save()}});i.hidden=!0})}randomSidewalk(){let t=Math.floor(ct(0,Zt)),e=Math.floor(ct(0,Zt)),i=ii(t,e);return[i.x0+2+Math.random()*(i.x1-i.x0-4),i.z0+2]}placePlayerAt(t,e=0){let i=this.player;i.x=t.x,i.z=t.z,i.y=this.world.groundHeight(i.x,i.z),i.h=e,i.vx=i.vz=i.vy=0,this.rig.yaw=e,i.syncModel()}makeBoat(t,e){let i=new me,n=new Ct(new _t(4,1.4,11),new Ki({color:"#f4f4f4",shininess:80}));n.position.y=.3;let s=new Ct(new _t(4.05,.3,11.05),new Le({color:"#1d6fd6"}));s.position.y=.2;let a=new Ct(new _t(3,1.4,4),new Ki({color:"#dddddd"}));a.position.set(0,1.6,-.5);let o=new Ct(new _t(2.8,.7,.1),new Ki({color:"#1d2a36",shininess:120}));return o.position.set(0,1.9,1.55),i.add(n,s,a,o),i.position.set(t,fi+.2,e),i.rotation.y=Math.PI/2,this.scene.add(i),this.boat=i,i}setupMenus(){let t=i=>document.getElementById(i),e=!1;try{e=!!localStorage.getItem(cl)}catch{}t("btnContinue").style.display=e?"block":"none",t("btnContinue").onclick=()=>this.begin(!1),t("btnNew").onclick=()=>this.begin(!0),t("btnResume").onclick=()=>this.setPaused(!1),t("btnSave").onclick=()=>{this.save(),t("btnSave").textContent="Saved!",setTimeout(()=>t("btnSave").textContent="Save Game",1200)},t("btnQuit").onclick=()=>location.reload(),t("volume").oninput=i=>this.audio.setVolume(+i.target.value),t("music").oninput=i=>this.audio.musicVolume=+i.target.value,t("sens").oninput=i=>this.rig.sens=+i.target.value,t("invert").onchange=i=>this.rig.invert=i.target.checked,t("quality").value=this.quality,t("quality").onchange=i=>{try{localStorage.setItem("solanoHeat.quality",i.target.value)}catch{}t("qnote").style.display="block"},t("btnTime").onclick=()=>{this.clock=(this.clock+6)%24},t("game").addEventListener("click",()=>{this.started&&!this.paused&&!this.input.locked&&!this.input.lockFailed&&this.input.lock()}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.started&&!this.paused&&!this.input.isTouch&&!this.hud.mapOpen&&!this.hud.shopOpen&&this.setPaused(!0)}),document.addEventListener("pointerlockerror",()=>{this.started&&!this.input.isTouch&&this.hud.help("Mouse capture is blocked here, so <b>hold a mouse button and drag</b> to look around.",6)}),t("mapclose").onclick=()=>this.hud.toggleMap(!1)}begin(t){let e=i=>document.getElementById(i);if(e("title").style.display="none",e("hud").style.display="block",this.audio.init(),!t)this.load();else try{localStorage.removeItem(cl)}catch{}this.started=!0,this.setPaused(!1),this.missions.refreshGivers(),t||this.missions.completed.size===0?setTimeout(()=>{this.hud.subtitle("Port Solano. Sun, sea and a whole lot of trouble.",4),this.hud.help(this.input.isTouch?'Left side: move. Right side: look. Head to the <b style="color:#ffb000">I</b> marker on your map to meet Ines.':'<b>WASD</b> move, <b>Mouse</b> look, <b>Shift</b> sprint, <b>F</b> enter/exit cars, <b>LMB</b> attack, <b>RMB</b> aim, <b>M</b> map.<br>Follow the purple GPS line to the <b style="color:#ffb000">I</b> marker to meet Ines.',12),this.hud.waypoint={x:this.world.locations.ines.x,z:this.world.locations.ines.z}},800):this.hud.help(`Welcome back. ${Ge(this.money)} in the bank.`,4)}setPaused(t){let e=i=>document.getElementById(i);this.paused=t,e("pause").style.display=t&&this.started?"flex":"none",t?(e("stats").innerHTML=`Jobs done: <b>${this.missions.completed.size}/${Jo.length}</b><br>Hidden packages: <b>${this.packagesTaken.size}/${this.world.packages.length}</b><br>Unique stunts: <b>${this.stuntsDone.size}/${this.world.stuntJumps.length}</b><br>Kills: <b>${this.stats.kills}</b> &nbsp; Shots fired: <b>${this.stats.shots}</b><br>Helicopters downed: <b>${this.stats.helis||0}</b>`,document.pointerLockElement&&document.exitPointerLock()):this.input.isTouch||this.input.lock(),this.audio.pauseAll(t)}save(){let t=this.player,e={money:this.money,clock:this.clock,completed:[...this.missions.completed],owned:[...t.owned],ammo:t.ammo,clip:t.clip,armor:t.armor,packages:[...this.packagesTaken],stunts:[...this.stuntsDone],stats:this.stats};try{localStorage.setItem(cl,JSON.stringify(e))}catch{}}load(){let t;try{t=JSON.parse(localStorage.getItem(cl))}catch{return}if(!t)return;let e=this.player;this.money=t.money??this.money,this.clock=t.clock??this.clock,this.missions.completed=new Set(t.completed||[]),e.owned=new Set(t.owned||["fist"]),e.ammo=t.ammo||{},e.clip=t.clip||{},e.armor=t.armor||0,this.packagesTaken=new Set(t.packages||[]),this.stuntsDone=new Set(t.stunts||[]),this.stats={...this.stats,...t.stats||{}},this.hud.moneyShown=this.money,this.spawnPackages()}addMoney(t){this.money=Math.max(0,this.money+t)}camShake(t){this.rig.shake=Math.min(1.2,this.rig.shake+t)}noise(t,e,i,n){this.npcs.noise(t,e,i,n)}explosion(t,e,i,n,s,a,o){this.effects.explosion(t,e,i,n),this.audio.explosion({x:t,z:i});let l=this.player,h=Math.hypot((l.vehicle?l.vehicle.x:l.x)-t,(l.vehicle?l.vehicle.z:l.z)-i);this.camShake(Gt(1.2-h/60,0,1));let c=n*1.6;for(let f of this.npcs.list){if(f.dead&&f.knocked<=0)continue;let d=f.vehicle?f.vehicle.x:f.x,g=f.vehicle?f.vehicle.z:f.z,x=Math.hypot(d-t,g-i);if(x>c)continue;let m=1-x/c;if(f.vehicle){f.damage(s*m*.5,a,t,i,"explosion");continue}f.damage(s*m,a,t,i,"explosion");let p=(d-t)/(x||1),_=(g-i)/(x||1);f.vx=p*12*m,f.vz=_*12*m,f.vy=6*m+2,f.knocked=1.5}if(!l.dead&&h<c){let f=1-h/c;if(l.vehicle)l.vehicle.damage(s*f*2);else{l.damage(s*f*.6);let d=(l.x-t)/(h||1),g=(l.z-i)/(h||1);l.vx=d*10*f,l.vz=g*10*f,l.vy=5*f,l.knocked=1}}for(let f of this.vehicles){if(f===o)continue;let d=Math.hypot(f.x-t,f.z-i);if(d>c+2)continue;let g=1-d/(c+2);a==="player"&&(f.lastAttacker="player"),f.damage(s*g*3,a);let x=(f.x-t)/(d||1),m=(f.z-i)/(d||1),p=8e3*g/f.spec.mass;f.vx+=x*p,f.vz+=m*p,f.vy+=p*.6,f.y+=.05,f.spin+=ct(-1,1)*g*2,f.type==="police"&&a==="player"&&this.police.crime("copcar",f.x,f.z)}let u=this.police.heli;u&&!u.dead&&Math.hypot(u.x-t,u.y-e,u.z-i)<c*1.5&&u.damage(s*2),a==="player"&&this.police.crime("explode",t,i),this.noise(t,i,80,"explosion")}playerDied(t){let e=this.player;e.dead||(e.dead=!0,e.deathT=0,this.deathKind=t,t==="busted"&&e.vehicle&&e.exitVehicle(!0),this.missions.abort(t==="busted"?"You were arrested":"You died"),t==="busted"?this.hud.msg("ARRESTED","The cops took you in",4,"#4d8dff"):this.hud.msg("FLATLINED","Patched up at Solano General",4,"#ff3b3b"),this.audio.failed(),this.timeScale=.35,this.renderer.domElement.style.filter=t==="busted"?"saturate(0.3) brightness(0.9)":"grayscale(0.85) contrast(1.1)",setTimeout(()=>this.respawn(),4500))}respawn(){let t=this.player,e=this.world.locations,i=this.deathKind==="busted";this.timeScale=1,this.renderer.domElement.style.filter="";let n=Math.min(this.money,i?500:300);this.money-=n,t.dead=!1,t.health=t.maxHealth,t.knocked=0,i&&(t.armor=0),t.m.body.rotation.x=0,t.m.body.position.y=0,this.police.clear(),this.police.heli&&(this.police.heli.remove(),this.police.heli=null),this.placePlayerAt(i?e.police:e.hospital,0),this.hud.help(`${i?"Bail":"Hospital bill"}: ${Ge(n)}`,4)}finale(){let t=e=>document.getElementById(e);setTimeout(()=>{t("credits").style.display="flex",setTimeout(()=>t("credits").style.display="none",11e3)},3500)}onEnterVehicle(t){if(t.isAircraft){this.hud.help(t.spec.kind==="heli"?"<b>Shift</b> climb, <b>Space</b> descend, <b>W/S</b> tilt forward/back, <b>A/D</b> turn. <b>F</b> to jump out.":"<b>Shift</b> throttle up, <b>Space</b> throttle down / brake, <b>A/D</b> roll (steer on the ground), <b>S</b> pull up, <b>W</b> nose down. Take off from the runway. <b>F</b> bails out with a parachute.",9),t.airportSlot&&!t.stolen&&(t.stolen=!0,this.hud.subtitle("Unauthorized aircraft movement on the apron. Security is on the way!",3.5,"Tower"),this.police.setLevel(Math.max(1,this.police.level)));return}t.type==="taxi"&&!this.missions.active?this.hud.help("Press <b>T</b> (or JOB) to start taxi fares.",4):t.type==="police"&&!this.missions.active&&this.hud.help("Press <b>T</b> (or JOB) for vigilante missions, <b>G</b> to toggle the siren.",4);let e=this.audio.currentStation();e&&this.hud.radio(e)}gpsTarget(){let t=this.missions.target();return t||(this.hud.waypoint?{...this.hud.waypoint,color:"#c04dff"}:null)}blips(t=!1){let e=[],i=this.world.locations;for(let n of["ines","dex"])this.missions.giverMarkers[n]&&e.push({x:i[n].x,z:i[n].z,color:"#ffb000",icon:n==="ines"?"I":"D",size:7,edge:!0});if(e.push({x:i.safehouse.x,z:i.safehouse.z,color:"#3ddc84",icon:"H",size:6}),i.airport&&e.push({x:i.airport.x,z:i.airport.z+40,color:"#9fd3ff",icon:"\u2708",size:7,edge:t}),(t||this.police.level===0)&&(e.push({x:i.gunshop.x,z:i.gunshop.z,color:"#e0e0e0",icon:"G",size:6},{x:i.gunshop2.x,z:i.gunshop2.z,color:"#e0e0e0",icon:"G",size:6}),e.push({x:i.hospital.x,z:i.hospital.z,color:"#ff4d6d",icon:"+",size:6},{x:i.police.x,z:i.police.z,color:"#4d8dff",icon:"P",size:6})),e.push({x:i.respray.x,z:i.respray.z,color:"#c77dff",icon:"R",size:6},{x:i.respray2.x,z:i.respray2.z,color:"#c77dff",icon:"R",size:6}),this.hud.waypoint&&e.push({x:this.hud.waypoint.x,z:this.hud.waypoint.z,color:"#c04dff",size:9,edge:!0,shape:"square"}),e.push(...this.missions.blips()),this.police.level>0){let n=Math.floor(this.time*4)%2;for(let s of this.vehicles)s.isPolice&&!s.dead&&e.push({x:s.x,z:s.z,color:n?"#ff3030":"#3060ff",size:7,shape:"square"});for(let s of this.npcs.list)(s.kind==="cop"||s.kind==="swat")&&!s.dead&&!s.vehicle&&e.push({x:s.x,z:s.z,color:"#5fa0ff",size:5});this.police.heli&&!this.police.heli.dead&&e.push({x:this.police.heli.x,z:this.police.heli.z,color:"#ff3030",size:9,icon:"\u271A"})}return e}updateTraffic(t){let e=this.player,i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z,s=this.rig.dir;for(let o=this.vehicles.length-1;o>=0;o--){let l=this.vehicles[o],h=Math.hypot(l.x-i,l.z-n),c=l.persistent||l===e.vehicle||l.isPolice&&this.police.level>0&&h<400,u=h>230||l.dead&&h>100||l.sinking>6;!c&&u&&(l.driver&&l.driver.npc&&l.driver.remove(),l.remove(),this.vehicles.splice(o,1),l.parkedSpot&&(l.parkedSpot.v=null))}this.trafficT-=t;let a=0;for(let o of this.vehicles)o.ai&&o.ai.kind==="traffic"&&a++;if(this.trafficT<=0&&a<this.maxTraffic){this.trafficT=.25;let o=Math.floor(ct(0,Zt+1)),l=Math.floor(ct(0,Zt+1)),h=[[1,0],[-1,0],[0,1],[0,-1]].filter(([p,_])=>o+p>=0&&o+p<=Zt&&l+_>=0&&l+_<=Zt),[c,u]=Fe(h),f=ct(12,60),d=Wt(o)+c*f,g=Wt(l)+u*f,x=Math.hypot(d-i,g-n),m=((d-i)*s.x+(g-n)*s.z)/(x||1)>.5;if(x>70&&x<200&&!(m&&x<130)&&this.vehicles.every(_=>Math.abs(_.x-d)+Math.abs(_.z-g)>14)){let _=Md(Dy),v=new Vi(this,_,d,g,0);Vo.spawnOnRoad(this,v,o,l,c,u,f);let y=this.npcs.spawn(_==="police"?"cop":"civ",v.x,v.z);this.npcs.putInVehicle(y,v),_==="police"&&(v.isPatrol=!0),this.vehicles.push(v)}}if(Math.hypot(i,n-700)>500){for(let o of this.world.planeSlots||[])o.v&&(o.v.dead||o.v.removed)&&o.v!==e.vehicle&&(o.v.removed||(o.v.remove(),this.vehicles.splice(this.vehicles.indexOf(o.v),1)),o.v=null);this.spawnAircraft()}for(let o of this.world.parkedSpots){if(o.v)continue;let l=Math.hypot(o.x-i,o.z-n);if(l<150&&l>60){let h=new Vi(this,Md([["sedan",30],["compact",25],["suv",15],["muscle",10],["sports",8],["van",6]]),o.x,o.z,o.h+ct(-.05,.05));h.parkedSpot=o,o.v=h,this.vehicles.push(h)}}}updateShops(t){let e=this.player,i=this;for(let n of this.shopMarkers){let s=e.vehicle?e.vehicle.x:e.x,a=e.vehicle?e.vehicle.z:e.z;if(!this.markers.inside(n.mk,s,a)){n.used&&(n.used=!1),n.open&&(n.open=!1,this.hud.hideShop());continue}if(!(n.used||e.dead))if(n.kind==="gun"&&!e.vehicle)n.used=!0,n.open=!0,this.openGunShop(n);else if(n.kind==="respray"&&e.vehicle&&e.vehicle.speed<4){n.used=!0;let l=250;if(this.money<l){this.hud.help(`A respray costs ${Ge(l)}. Come back with some cash.`,3);continue}if(this.police.seen&&this.police.level>0){this.hud.help("Not while they're watching you!",2),n.used=!1;continue}this.addMoney(-l);let h=e.vehicle;h.health=h.maxHealth,h.burnTimer=-1;let c=Fe(["#c0392b","#2980b9","#ecf0f1","#16a085","#f39c12","#8e44ad","#111","#e84393","#27ae60"]);for(let u of h.parts.paintMeshes)u.material=u.material.clone(),u.material.color.set(c);this.police.clear(),this.audio.cash(),this.hud.msg("FRESH COAT",`New paint, no heat. ${Ge(l)}`,3,"#c77dff")}else n.kind==="save"&&!e.vehicle&&(n.used=!0,e.health=e.maxHealth,this.packagesTaken.size===this.world.packages.length&&(e.armor=100),this.save(),this.hud.msg("GAME SAVED","Rested at your safehouse",2.5,"#3ddc84"),this.audio.pickup())}}openGunShop(t){let e=this.player,i=["pistol","smg","shotgun","rifle","grenade","rpg"],n=()=>[...i.map(o=>{let l=$e[o],h=e.owned.has(o);return{id:o,name:l.name,desc:h?`ammo +${l.ammoPack}`:`with ${l.ammoPack} rounds`,price:h?l.ammoPrice:l.price}}),{id:"armor",name:"Body Armor",desc:e.armor>=100?"full":"absorbs damage",price:500,disabled:e.armor>=100}],s=n(),a=o=>{let l=s[o];if(!(!l||l.disabled)){if(this.money<l.price){this.audio.click(),this.hud.help("You can't afford that.",2);return}this.addMoney(-l.price),l.id==="armor"?e.armor=100:(e.giveWeapon(l.id,$e[l.id].ammoPack),e.weapon=l.id),this.audio.cash(),this.hud.moneyShown=this.money,s.splice(0,s.length,...n())}};this.shopBuy=a,this.hud.showShop("IRON &amp; LEAD",s,a,()=>{t.open=!1,this.hud.hideShop()})}updateStunts(t){let e=this.player.vehicle;if(!e||e.isAircraft){this.stunt=null;return}let i=this.world;if(e.grounded){if(this.stunt&&this.stunt.air>1){let n=Math.hypot(e.x-this.stunt.x,e.z-this.stunt.z),s=this.stunt.ramp,a=s!=null&&!this.stuntsDone.has(s),o=Math.round(n*4+this.stunt.air*60);a&&(o+=500,this.stuntsDone.add(s),this.stats.stunts=this.stuntsDone.size,this.save()),this.addMoney(o),this.hud.msg(a?"UNIQUE STUNT BONUS":"STUNT BONUS",`${Math.round(n)}m, ${this.stunt.air.toFixed(1)}s air  +${Ge(o)}`,2.5,"#3dff8a"),this.audio.cash()}this.stunt=null;for(let n=0;n<i.ramps.length;n++){let s=i.ramps[n],a=e.x-s.x,o=e.z-s.z,l=a*s.dx+o*s.dz,h=-a*s.dz+o*s.dx;l>=0&&l<=s.len+.5&&Math.abs(h)<=s.w/2+.5&&(this.lastRamp={i:n,t:this.time})}}else this.stunt||(this.stunt={x:e.x,z:e.z,air:0,ramp:this.lastRamp&&this.time-this.lastRamp.t<1?this.lastRamp.i:null}),this.stunt.air=e.airTime}onResize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.pipeline.resize(innerWidth,innerHeight)}frame(){let t=performance.now(),e=Math.min(.05,(t-this.last)/1e3)*this.timeScale;this.last=t,this.started&&this.handleGlobalKeys(),!this.paused&&this.started?this.update(e):this.started||this.titleUpdate(e),this.pipeline.render(),this.input.endFrame()}simulate(t,e=1/30){for(let i=0;i<t;i+=e)this.update(e),this.input.endFrame()}titleUpdate(t){this.titleT=(this.titleT||0)+t*.04;let e=260;this.camera.position.set(Math.cos(this.titleT)*e,120,Math.sin(this.titleT)*e),this.camera.lookAt(0,30,0),this.updateDayNight(0),this.world.setNight(this.nightFactor)}handleGlobalKeys(){let t=this.input;if(t.hit("Escape")||t.hit("KeyP"))if(this.hud.mapOpen)this.hud.toggleMap(!1);else if(this.hud.shopOpen){this.hud.hideShop();for(let e of this.shopMarkers)e.open=!1}else this.setPaused(!this.paused);if(t.hit("KeyM")&&!this.paused&&(this.hud.toggleMap(),this.hud.mapOpen&&document.pointerLockElement&&document.exitPointerLock(),!this.hud.mapOpen&&!t.isTouch&&t.lock()),this.hud.shopOpen)for(let e=1;e<=7;e++)t.hit("Digit"+e)&&(this.shopBuy(e-1),this.hud.shopRender());this.checkCheats(t)}checkCheats(t){for(let e of t.pressed){if(!e.startsWith("Key"))continue;this.cheatBuf=((this.cheatBuf||"")+e.slice(3)).slice(-12);let i=this.player,n=a=>this.cheatBuf.endsWith(a),s=null;if(n("GUNSMITH")){for(let a of["pistol","smg","shotgun","rifle","rpg","grenade"])i.giveWeapon(a,$e[a].ammoPack*3);s="All weapons"}else if(n("PATCHUP"))i.health=i.maxHealth,i.armor=100,s="Health and armor";else if(n("COOLDOWN"))this.police.clear(),s="Wanted level cleared";else if(n("MOREHEAT"))this.police.setLevel(this.police.level+1),s="More heat";else if(n("BIGBUCKS"))this.addMoney(25e3),s="+$25,000";else if(n("NITRO")&&!i.vehicle){let a=new Vi(this,"sports",i.x+Math.sin(i.h)*5,i.z+Math.cos(i.h)*5,i.h);this.vehicles.push(a),s="Furia GT delivered"}s&&(this.cheatBuf="",this.cheated=!0,this.hud.popup("CHEAT: "+s),this.audio.pickup())}}update(t){this.time+=t;let e=this.input;this.hud.mapOpen&&(e.dx=e.dy=0);let i=this.player;if(this.hud.shopOpen)for(let o=1;o<=7;o++)e.pressed.delete("Digit"+o);i.update(t,e),this.missions.update(t);for(let o of this.vehicles)o.ai&&o.driver!=="player"&&o.ai.update(t);let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,a=[];for(let o of this.vehicles)o.removed||Math.abs(o.x-n)+Math.abs(o.z-s)>320&&!o.persistent||(o.update(t),(o.speed>.05||o.driver||!o.grounded)&&o.collideStatic(),a.push(o));if(ud(a,this),this.npcs.update(t),this.police.update(t),this.projectiles.update(t),this.pickups.update(t),this.markers.update(t),this.lights.update(t),this.world.update(t),this.fireT=(this.fireT||0)-t,this.fireT<=0&&this.world.fires){this.fireT=.09;let o=this.player;for(let l of this.world.fires)Math.abs(l.x-o.x)<70&&Math.abs(l.z-o.z)<70&&this.effects.fire(l.x+ct(-.2,.2),l.y,l.z+ct(-.2,.2))}this.effects.update(t),this.updateTraffic(t),this.updateShops(t),this.updateStunts(t),this.rig.update(t,e),this.updateDayNight(t),this.weather.update(t),this.hud.update(t),this.audio.update(t),e.hit("Backquote")&&(this.showFps=!this.showFps),this.showFps?(this.fpsAcc=(this.fpsAcc||0)*.95+1/Math.max(t,.001)*.05,document.getElementById("fps").textContent=`${this.fpsAcc.toFixed(0)} fps | ${this.renderer.info.render.calls} calls | ${this.vehicles.length} cars | ${this.npcs.length} peds`):document.getElementById("fps").textContent=""}};function ky(){try{window.game=new ul(document.getElementById("app"))}catch(t){console.error(t);let e=document.getElementById("loading");e&&(e.innerHTML='<div style="max-width:420px;text-align:center">Sorry, the game could not start.<br><small>'+(t&&t.message?t.message:t)+"</small><br><br>It needs a browser with WebGL enabled.</div>");return}let r=document.getElementById("loading");r&&r.remove()}requestAnimationFrame(()=>setTimeout(ky,30));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
