var Dd=Object.defineProperty;var kd=(r,t,e)=>t in r?Dd(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var be=(r,t,e)=>kd(r,typeof t!="symbol"?t+"":t,e);var zc="170";var Ud=0,cu=1,Nd=2;var Rf=1,Dc=2,_n=3,Hn=0,ri=1,Ue=2,an=0,qs=1,Ze=2,uu=3,fu=4,Bd=5,ss=100,Fd=101,Od=102,Hd=103,Gd=104,Vd=200,Wd=201,Xd=202,Yd=203,oh=204,ah=205,qd=206,Zd=207,$d=208,Jd=209,Kd=210,jd=211,Qd=212,tp=213,ep=214,lh=0,hh=1,ch=2,Ks=3,uh=4,fh=5,dh=6,ph=7,Ua=0,ip=1,np=2,On=0,kc=1,Uc=2,Nc=3,ho=4,sp=5,Bc=6,Fc=7;var Cf=300,js=301,Qs=302,mh=303,gh=304,Na=306,tr=1e3,os=1001,xh=1002,Bi=1003,rp=1004;var _o=1005;var rn=1006,El=1007;var as=1008;var En=1009,Pf=1010,If=1011,qr=1012,Oc=1013,ls=1014,on=1015,Fi=1016,Hc=1017,Gc=1018,er=1020,Lf=35902,zf=1021,Df=1022,Qi=1023,kf=1024,Uf=1025,Zs=1026,ir=1027,Vc=1028,Wc=1029,Nf=1030,Xc=1031;var Yc=1033,ta=33776,ea=33777,ia=33778,na=33779,vh=35840,yh=35841,Mh=35842,_h=35843,bh=36196,Sh=37492,wh=37496,Eh=37808,Th=37809,Ah=37810,Rh=37811,Ch=37812,Ph=37813,Ih=37814,Lh=37815,zh=37816,Dh=37817,kh=37818,Uh=37819,Nh=37820,Bh=37821,sa=36492,Fh=36494,Oh=36495,Bf=36283,Hh=36284,Gh=36285,Vh=36286;var ra=2300,Wh=2301,Tl=2302,du=2400,pu=2401,mu=2402;var op=3200,ap=3201;var Ba=0,lp=1,Bn="",Ie="srgb",cr="srgb-linear",Fa="linear",Ee="srgb";var Ts=7680;var gu=519,hp=512,cp=513,up=514,Ff=515,fp=516,dp=517,pp=518,mp=519,Xh=35044,ur=35048;var xu="300 es",Sn=2e3,oa=2001,Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vu=1234567,Hr=Math.PI/180,Zr=180/Math.PI;function ln(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function Ke(r,t,e){return Math.max(t,Math.min(e,r))}function qc(r,t){return(r%t+t)%t}function gp(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function xp(r,t,e){return r!==t?(e-r)/(t-r):0}function Gr(r,t,e){return(1-e)*r+e*t}function vp(r,t,e,i){return Gr(r,t,1-Math.exp(-e*i))}function yp(r,t=1){return t-Math.abs(qc(r,t*2)-t)}function Mp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function _p(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function bp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Sp(r,t){return r+Math.random()*(t-r)}function wp(r){return r*(.5-Math.random())}function Ep(r){r!==void 0&&(vu=r);let t=vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tp(r){return r*Hr}function Ap(r){return r*Zr}function Rp(r){return(r&r-1)===0&&r!==0}function Cp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Pp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ip(r,t,e,i,n){let s=Math.cos,o=Math.sin,l=s(e/2),a=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":r.set(l*h,a*u,a*f,l*c);break;case"YZY":r.set(a*f,l*h,a*u,l*c);break;case"ZXZ":r.set(a*u,a*f,l*h,l*c);break;case"XZX":r.set(l*h,a*g,a*d,l*c);break;case"YXY":r.set(a*d,l*h,a*g,l*c);break;case"ZYZ":r.set(a*g,a*d,l*h,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ji(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Te(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Wn={DEG2RAD:Hr,RAD2DEG:Zr,generateUUID:ln,clamp:Ke,euclideanModulo:qc,mapLinear:gp,inverseLerp:xp,lerp:Gr,damp:vp,pingpong:yp,smoothstep:Mp,smootherstep:_p,randInt:bp,randFloat:Sp,randFloatSpread:wp,seededRandom:Ep,degToRad:Tp,radToDeg:Ap,isPowerOfTwo:Rp,ceilPowerOfTwo:Cp,floorPowerOfTwo:Pp,setQuaternionFromProperEuler:Ip,normalize:Te,denormalize:ji},ht=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class r{constructor(t,e,i,n,s,o,l,a,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,l,a,c)}set(t,e,i,n,s,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=l,h[3]=e,h[4]=s,h[5]=a,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],l=i[3],a=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=n[0],m=n[3],p=n[6],M=n[1],v=n[4],y=n[7],E=n[2],b=n[5],R=n[8];return s[0]=o*x+l*M+a*E,s[3]=o*m+l*v+a*b,s[6]=o*p+l*y+a*R,s[1]=c*x+h*M+u*E,s[4]=c*m+h*v+u*b,s[7]=c*p+h*y+u*R,s[2]=f*x+d*M+g*E,s[5]=f*m+d*v+g*b,s[8]=f*p+d*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-i*s*h+i*l*a+n*s*c-n*o*a}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*s,d=c*s-o*a,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(l*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*a)*x,t[5]=(n*s-l*e)*x,t[6]=d*x,t[7]=(i*a-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,l){let a=Math.cos(s),c=Math.sin(s);return this.set(i*a,i*c,-i*(a*o+c*l)+o+t,-n*c,n*a,-n*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Al=new ce;function Of(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function aa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Lp(){let r=aa("canvas");return r.style.display="block",r}var yu={};function Fr(r){r in yu||(yu[r]=!0,console.warn(r))}function zp(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Dp(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function kp(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ye={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(r.r=wn(r.r),r.g=wn(r.g),r.b=wn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(r.r=$s(r.r),r.g=$s(r.g),r.b=$s(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bn?Fa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function wn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $s(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Mu=[.64,.33,.3,.6,.15,.06],_u=[.2126,.7152,.0722],bu=[.3127,.329],Su=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[cr]:{primaries:Mu,whitePoint:bu,transfer:Fa,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:_u,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:Mu,whitePoint:bu,transfer:Ee,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:_u,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});var As,Yh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=aa("canvas")),As.width=t.width,As.height=t.height;let i=As.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=wn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wn(e[i]/255)*255):e[i]=wn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Up=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ln(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,l=n.length;o<l;o++)n[o].isDataTexture?s.push(Rl(n[o].image)):s.push(Rl(n[o]))}else s=Rl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Rl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Yh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Np=0,Ai=class r extends Gn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=os,n=os,s=rn,o=as,l=Qi,a=En,c=r.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ln(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case xh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case xh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=Cf;Ai.DEFAULT_ANISOTROPY=1;var Re=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],d=a[5],g=a[9],x=a[2],m=a[6],p=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,E=(p+1)/2,b=(h+f)/4,R=(u+x)/4,A=(g+m)/4;return v>y&&v>E?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=b/i,s=R/i):y>E?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=b/n,s=A/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=R/s,n=A/s),this.set(i,n,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qh=class extends Gn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ai(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends qh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ha=class extends Ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zh=class extends Ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,l){let a=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(l===0){t[e+0]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(l===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||a!==f||c!==d||h!==g){let m=1-l,p=a*f+c*d+h*g+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),b=Math.atan2(E,p*M);m=Math.sin(m*b)/E,l=Math.sin(l*b)/E}let y=l*M;if(a=a*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-l){let E=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=E,c*=E,h*=E,u*=E}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){let l=i[n],a=i[n+1],c=i[n+2],h=i[n+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=l*g+h*u+a*d-c*f,t[e+1]=a*g+h*f+c*u-l*d,t[e+2]=c*g+h*d+l*f-a*u,t[e+3]=h*g-l*u-a*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(i/2),h=l(n/2),u=l(s/2),f=a(i/2),d=a(n/2),g=a(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=i+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-a)*d,this._y=(s-c)*d,this._z=(o-n)*d}else if(i>l&&i>u){let d=2*Math.sqrt(1+i-l-u);this._w=(h-a)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(s+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-i-u);this._w=(s-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+u-i-l);this._w=(o-n)/d,this._x=(s+c)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=i*h+o*l+n*c-s*a,this._y=n*h+o*a+s*l-i*c,this._z=s*h+o*c+i*a-n*l,this._w=o*h-i*l-n*a-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,l=o*t._w+i*t._x+n*t._y+s*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let a=1-l*l;if(a<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,l),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*n-l*i),h=2*(l*e-s*n),u=2*(s*i-o*e);return this.x=e+a*c+o*u-l*h,this.y=i+a*h+l*c-s*u,this.z=n+a*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,l=e.y,a=e.z;return this.x=n*a-s*l,this.y=s*o-i*a,this.z=i*l-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new k,Eu=new Ri,Tn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,$i):$i.fromBufferAttribute(s,o),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bo.copy(i.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),So.subVectors(this.max,Rr),Rs.subVectors(t.a,Rr),Cs.subVectors(t.b,Rr),Ps.subVectors(t.c,Rr),Ln.subVectors(Cs,Rs),zn.subVectors(Ps,Cs),Kn.subVectors(Rs,Ps);let e=[0,-Ln.z,Ln.y,0,-zn.z,zn.y,0,-Kn.z,Kn.y,Ln.z,0,-Ln.x,zn.z,0,-zn.x,Kn.z,0,-Kn.x,-Ln.y,Ln.x,0,-zn.y,zn.x,0,-Kn.y,Kn.x,0];return!Pl(e,Rs,Cs,Ps,So)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,Rs,Cs,Ps,So))?!1:(wo.crossVectors(Ln,zn),e=[wo.x,wo.y,wo.z],Pl(e,Rs,Cs,Ps,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gn=[new k,new k,new k,new k,new k,new k,new k,new k],$i=new k,bo=new Tn,Rs=new k,Cs=new k,Ps=new k,Ln=new k,zn=new k,Kn=new k,Rr=new k,So=new k,wo=new k,jn=new k;function Pl(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){jn.fromArray(r,s);let l=n.x*Math.abs(jn.x)+n.y*Math.abs(jn.y)+n.z*Math.abs(jn.z),a=t.dot(jn),c=e.dot(jn),h=i.dot(jn);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Bp=new Tn,Cr=new k,Il=new k,An=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Cr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Il)),this.expandByPoint(Cr.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xn=new k,Ll=new k,Eo=new k,Dn=new k,zl=new k,To=new k,Dl=new k,$r=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ll.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),Dn.copy(this.origin).sub(Ll);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),l=Dn.dot(this.direction),a=-Dn.dot(Eo),c=Dn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*a-l,f=o*l-a,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=s,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f=-s,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f<=-g?(u=Math.max(0,-(-o*s+l)),f=u>0?-s:Math.min(Math.max(-s,-a),s),d=-u*u+f*(f+2*a)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-a),s),d=f*(f+2*a)+c):(u=Math.max(0,-(o*s+l)),f=u>0?s:Math.min(Math.max(-s,-a),s),d=-u*u+f*(f+2*a)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ll).addScaledVector(Eo,f),d}intersectSphere(t,e){xn.subVectors(t.center,this.origin);let i=xn.dot(this.direction),n=xn.dot(xn)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),i>a||l>n)||((l>i||i!==i)&&(i=l),(a<n||n!==n)&&(n=a),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,i,n,s){zl.subVectors(e,t),To.subVectors(i,t),Dl.crossVectors(zl,To);let o=this.direction.dot(Dl),l;if(o>0){if(n)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Dn.subVectors(this.origin,t);let a=l*this.direction.dot(To.crossVectors(Dn,To));if(a<0)return null;let c=l*this.direction.dot(zl.cross(Dn));if(c<0||a+c>o)return null;let h=-l*Dn.dot(Dl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class r{constructor(t,e,i,n,s,o,l,a,c,h,u,f,d,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,l,a,c,h,u,f,d,g,x,m)}set(t,e,i,n,s,o,l,a,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=l,p[13]=a,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Is.setFromMatrixColumn(t,0).length(),s=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=l*h,x=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-l*a,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,d=a*u,g=c*h,x=c*u;e[0]=f+x*l,e[4]=g*l-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=d*l-g,e[6]=x+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,d=a*u,g=c*h,x=c*u;e[0]=f-x*l,e[4]=-o*u,e[8]=g+d*l,e[1]=d+g*l,e[5]=o*h,e[9]=x-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=l*h,x=l*u;e[0]=a*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=a*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,d=o*c,g=l*a,x=l*c;e[0]=a*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*a,d=o*c,g=l*a,x=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=l*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Op)}lookAt(t,e,i){let n=this.elements;return Ui.subVectors(t,e),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),kn.crossVectors(i,Ui),kn.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),kn.crossVectors(i,Ui)),kn.normalize(),Ao.crossVectors(Ui,kn),n[0]=kn.x,n[4]=Ao.x,n[8]=Ui.x,n[1]=kn.y,n[5]=Ao.y,n[9]=Ui.y,n[2]=kn.z,n[6]=Ao.z,n[10]=Ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],l=i[4],a=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],v=i[7],y=i[11],E=i[15],b=n[0],R=n[4],A=n[8],S=n[12],_=n[1],L=n[5],V=n[9],B=n[13],X=n[2],tt=n[6],K=n[10],ot=n[14],Q=n[3],yt=n[7],wt=n[11],Tt=n[15];return s[0]=o*b+l*_+a*X+c*Q,s[4]=o*R+l*L+a*tt+c*yt,s[8]=o*A+l*V+a*K+c*wt,s[12]=o*S+l*B+a*ot+c*Tt,s[1]=h*b+u*_+f*X+d*Q,s[5]=h*R+u*L+f*tt+d*yt,s[9]=h*A+u*V+f*K+d*wt,s[13]=h*S+u*B+f*ot+d*Tt,s[2]=g*b+x*_+m*X+p*Q,s[6]=g*R+x*L+m*tt+p*yt,s[10]=g*A+x*V+m*K+p*wt,s[14]=g*S+x*B+m*ot+p*Tt,s[3]=M*b+v*_+y*X+E*Q,s[7]=M*R+v*L+y*tt+E*yt,s[11]=M*A+v*V+y*K+E*wt,s[15]=M*S+v*B+y*ot+E*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*a*u-n*c*u-s*l*f+i*c*f+n*l*d-i*a*d)+x*(+e*a*d-e*c*f+s*o*f-n*o*d+n*c*h-s*a*h)+m*(+e*c*u-e*l*d-s*o*u+i*o*d+s*l*h-i*c*h)+p*(-n*l*h-e*a*u+e*l*f+n*o*u-i*o*f+i*a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*c-x*f*c+x*a*d-l*m*d-u*a*p+l*f*p,v=g*f*c-h*m*c-g*a*d+o*m*d+h*a*p-o*f*p,y=h*x*c-g*u*c+g*l*d-o*x*d-h*l*p+o*u*p,E=g*u*a-h*x*a-g*l*f+o*x*f+h*l*m-o*u*m,b=e*M+i*v+n*y+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return t[0]=M*R,t[1]=(x*f*s-u*m*s-x*n*d+i*m*d+u*n*p-i*f*p)*R,t[2]=(l*m*s-x*a*s+x*n*c-i*m*c-l*n*p+i*a*p)*R,t[3]=(u*a*s-l*f*s-u*n*c+i*f*c+l*n*d-i*a*d)*R,t[4]=v*R,t[5]=(h*m*s-g*f*s+g*n*d-e*m*d-h*n*p+e*f*p)*R,t[6]=(g*a*s-o*m*s-g*n*c+e*m*c+o*n*p-e*a*p)*R,t[7]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*d+e*a*d)*R,t[8]=y*R,t[9]=(g*u*s-h*x*s-g*i*d+e*x*d+h*i*p-e*u*p)*R,t[10]=(o*x*s-g*l*s+g*i*c-e*x*c-o*i*p+e*l*p)*R,t[11]=(h*l*s-o*u*s-h*i*c+e*u*c+o*i*d-e*l*d)*R,t[12]=E*R,t[13]=(h*x*n-g*u*n+g*i*f-e*x*f-h*i*m+e*u*m)*R,t[14]=(g*l*n-o*x*n-g*i*a+e*x*a+o*i*m-e*l*m)*R,t[15]=(o*u*n-h*l*n+h*i*a-e*u*a-o*i*f+e*l*f)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,l=t.y,a=t.z,c=s*o,h=s*l;return this.set(c*o+i,c*l-n*a,c*a+n*l,0,c*l+n*a,h*l+i,h*a-n*o,0,c*a-n*l,h*a+n*o,s*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,l=e._z,a=e._w,c=s+s,h=o+o,u=l+l,f=s*c,d=s*h,g=s*u,x=o*h,m=o*u,p=l*u,M=a*c,v=a*h,y=a*u,E=i.x,b=i.y,R=i.z;return n[0]=(1-(x+p))*E,n[1]=(d+y)*E,n[2]=(g-v)*E,n[3]=0,n[4]=(d-y)*b,n[5]=(1-(f+p))*b,n[6]=(m+M)*b,n[7]=0,n[8]=(g+v)*R,n[9]=(m-M)*R,n[10]=(1-(f+x))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Is.set(n[0],n[1],n[2]).length(),o=Is.set(n[4],n[5],n[6]).length(),l=Is.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Ji.copy(this);let c=1/s,h=1/o,u=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,e.setFromRotationMatrix(Ji),i.x=s,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,o,l=Sn){let a=this.elements,c=2*s/(e-t),h=2*s/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),d,g;if(l===Sn)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(l===oa)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=c,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=h,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=g,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,i,n,s,o,l=Sn){let a=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-s),f=(e+t)*c,d=(i+n)*h,g,x;if(l===Sn)g=(o+s)*u,x=-2*u;else if(l===oa)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-f,a[1]=0,a[5]=2*h,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=x,a[14]=-g,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Is=new k,Ji=new ue,Fp=new k(0,0,0),Op=new k(1,1,1),kn=new k,Ao=new k,Ui=new k,Tu=new ue,Au=new Ri,Ci=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],l=n[8],a=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,Ru=new k,Ls=new Ri,vn=new ue,Ro=new k,Pr=new k,Gp=new k,Vp=new Ri,Cu=new k(1,0,0),Pu=new k(0,1,0),Iu=new k(0,0,1),Lu={type:"added"},Wp={type:"removed"},zs={type:"childadded",child:null},kl={type:"childremoved",child:null},oi=class r extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new k,e=new Ci,i=new Ri,n=new k(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new ce}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Pu,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Ru.copy(t).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Pu,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ro.copy(t):Ro.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Pr,Ro,this.up):vn.lookAt(Ro,Pr,this.up),this.quaternion.setFromRotationMatrix(vn),n&&(vn.extractRotation(n.matrixWorld),Ls.setFromRotationMatrix(vn),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];s(t.shapes,u)}else s(t.shapes,a)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(s(t.materials,this.material[a]));n.material=l}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let l=0;l<this.children.length;l++)n.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];n.animations.push(s(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};oi.DEFAULT_UP=new k(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new k,yn=new k,Ul=new k,Mn=new k,Ds=new k,ks=new k,zu=new k,Nl=new k,Bl=new k,Fl=new k,Ol=new Re,Hl=new Re,Gl=new Re,Fn=class r{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ki.subVectors(t,e),n.cross(Ki);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ki.subVectors(n,e),yn.subVectors(i,e),Ul.subVectors(t,e);let o=Ki.dot(Ki),l=Ki.dot(yn),a=Ki.dot(Ul),c=yn.dot(yn),h=yn.dot(Ul),u=o*c-l*l;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*a-l*h)*f,g=(o*h-l*a)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,i,n,s,o,l,a){return this.getBarycoord(t,e,i,n,Mn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,Mn.x),a.addScaledVector(o,Mn.y),a.addScaledVector(l,Mn.z),a)}static getInterpolatedAttribute(t,e,i,n,s,o){return Ol.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),Ol.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,i),Gl.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Ol,s.x),o.addScaledVector(Hl,s.y),o.addScaledVector(Gl,s.z),o}static isFrontFacing(t,e,i,n){return Ki.subVectors(i,e),yn.subVectors(t,e),Ki.cross(yn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Ki.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,l;Ds.subVectors(n,i),ks.subVectors(s,i),Nl.subVectors(t,i);let a=Ds.dot(Nl),c=ks.dot(Nl);if(a<=0&&c<=0)return e.copy(i);Bl.subVectors(t,n);let h=Ds.dot(Bl),u=ks.dot(Bl);if(h>=0&&u<=h)return e.copy(n);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0)return o=a/(a-h),e.copy(i).addScaledVector(Ds,o);Fl.subVectors(t,s);let d=Ds.dot(Fl),g=ks.dot(Fl);if(g>=0&&d<=g)return e.copy(s);let x=d*c-a*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(i).addScaledVector(ks,l);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return zu.subVectors(s,n),l=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(zu,l);let p=1/(m+x+f);return o=x*p,l=f*p,e.copy(i).addScaledVector(Ds,o).addScaledVector(ks,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Co={h:0,s:0,l:0};function Vl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var St=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ye.workingColorSpace){if(t=qc(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Vl(o,s,t+1/3),this.g=Vl(o,s,t),this.b=Vl(o,s,t-1/3)}return ye.toWorkingColorSpace(this,n),this}setStyle(t,e=Ie){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],l=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let i=Hf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ye.fromWorkingColorSpace(pi.copy(this),t),Math.round(Ke(pi.r*255,0,255))*65536+Math.round(Ke(pi.g*255,0,255))*256+Math.round(Ke(pi.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(pi.copy(this),e);let i=pi.r,n=pi.g,s=pi.b,o=Math.max(i,n,s),l=Math.min(i,n,s),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case i:a=(n-s)/u+(n<s?6:0);break;case n:a=(s-i)/u+2;break;case s:a=(i-n)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(pi.copy(this),e),t.r=pi.r,t.g=pi.g,t.b=pi.b,t}getStyle(t=Ie){ye.fromWorkingColorSpace(pi.copy(this),t);let e=pi.r,i=pi.g,n=pi.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Co);let i=Gr(Un.h,Co.h,e),n=Gr(Un.s,Co.s,e),s=Gr(Un.l,Co.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new St;St.NAMES=Hf;var Xp=0,Vi=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ln(),this.name="",this.blending=qs,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=ah,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oh&&(i.blendSrc=this.blendSrc),this.blendDst!==ah&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let l in s){let a=s[l];delete a.metadata,o.push(a)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},le=class extends Vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new k,Po=new ht,Se=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xh,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xh&&(t.usage=this.usage),t}};var ua=class extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fa=class extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yp=0,Gi=new ue,Wl=new oi,Us=new k,Ni=new Tn,Ir=new Tn,si=new k,pe=class r extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?fa:ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ce().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{for(let i=0,n=e.count;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ni.setFromBufferAttribute(s),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];Ir.setFromBufferAttribute(l),this.morphTargetsRelative?(si.addVectors(Ni.min,Ir.min),Ni.expandByPoint(si),si.addVectors(Ni.max,Ir.max),Ni.expandByPoint(si)):(Ni.expandByPoint(Ir.min),Ni.expandByPoint(Ir.max))}Ni.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)si.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(si));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)si.fromBufferAttribute(l,c),a&&(Us.fromBufferAttribute(t,c),si.add(Us)),n=Math.max(n,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),l=[],a=[];for(let A=0;A<i.count;A++)l[A]=new k,a[A]=new k;let c=new k,h=new k,u=new k,f=new ht,d=new ht,g=new ht,x=new k,m=new k;function p(A,S,_){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,_),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),l[A].add(x),l[S].add(x),l[_].add(x),a[A].add(m),a[S].add(m),a[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,S=M.length;A<S;++A){let _=M[A],L=_.start,V=_.count;for(let B=L,X=L+V;B<X;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new k,y=new k,E=new k,b=new k;function R(A){E.fromBufferAttribute(n,A),b.copy(E);let S=l[A];v.copy(S),v.sub(E.multiplyScalar(E.dot(S))).normalize(),y.crossVectors(b,S);let L=y.dot(a[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,L)}for(let A=0,S=M.length;A<S;++A){let _=M[A],L=_.start,V=_.count;for(let B=L,X=L+V;B<X;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new k,s=new k,o=new k,l=new k,a=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),l.fromBufferAttribute(i,g),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),l.add(h),a.add(h),c.add(h),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),d=0,g=0;for(let x=0,m=a.length;x<m;x++){l.isInterleavedBufferAttribute?d=a[x]*l.data.stride+l.offset:d=a[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let l in n){let a=n[l],c=t(a,i);e.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let a=[],c=s[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);a.push(d)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let c=i[a];t.data.attributes[a]=c.toJSON(t.data)}let n={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[a]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new ue,Qn=new $r,Io=new An,ku=new k,Lo=new k,zo=new k,Do=new k,Xl=new k,ko=new k,Uu=new k,Uo=new k,At=class extends oi{constructor(t=new pe,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let l=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let l=this.morphTargetInfluences;if(s&&l){ko.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let h=l[a],u=s[a];h!==0&&(Xl.fromBufferAttribute(u,t),o?ko.addScaledVector(Xl,h):ko.addScaledVector(Xl.sub(e),h))}e.add(ko)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Qn.copy(t.ray).recast(t.near),!(Io.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Io,ku)===null||Qn.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(Du.copy(s).invert(),Qn.copy(t.ray).applyMatrix4(Du),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,l=s.index,a=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,E=v;y<E;y+=3){let b=l.getX(y),R=l.getX(y+1),A=l.getX(y+2);n=No(this,p,t,i,c,h,u,b,R,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=l.getX(m),v=l.getX(m+1),y=l.getX(m+2);n=No(this,o,t,i,c,h,u,M,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,E=v;y<E;y+=3){let b=y,R=y+1,A=y+2;n=No(this,p,t,i,c,h,u,b,R,A),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,v=m+1,y=m+2;n=No(this,o,t,i,c,h,u,M,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function qp(r,t,e,i,n,s,o,l){let a;if(t.side===ri?a=i.intersectTriangle(o,s,n,!0,l):a=i.intersectTriangle(n,s,o,t.side===Hn,l),a===null)return null;Uo.copy(l),Uo.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Uo);return c<e.near||c>e.far?null:{distance:c,point:Uo.clone(),object:r}}function No(r,t,e,i,n,s,o,l,a,c){r.getVertexPosition(l,Lo),r.getVertexPosition(a,zo),r.getVertexPosition(c,Do);let h=qp(r,t,e,i,Lo,zo,Do,Uu);if(h){let u=new k;Fn.getBarycoord(Uu,Lo,zo,Do,u),n&&(h.uv=Fn.getInterpolatedAttribute(n,l,a,c,u,new ht)),s&&(h.uv1=Fn.getInterpolatedAttribute(s,l,a,c,u,new ht)),o&&(h.normal=Fn.getInterpolatedAttribute(o,l,a,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new k,materialIndex:0};Fn.getNormal(Lo,zo,Do,f.normal),h.face=f,h.barycoord=u}return h}var bt=class r extends pe{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let l=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(x,m,p,M,v,y,E,b,R,A,S){let _=y/R,L=E/A,V=y/2,B=E/2,X=b/2,tt=R+1,K=A+1,ot=0,Q=0,yt=new k;for(let wt=0;wt<K;wt++){let Tt=wt*L-B;for(let Vt=0;Vt<tt;Vt++){let me=Vt*_-V;yt[x]=me*M,yt[m]=Tt*v,yt[p]=X,c.push(yt.x,yt.y,yt.z),yt[x]=0,yt[m]=0,yt[p]=b>0?1:-1,h.push(yt.x,yt.y,yt.z),u.push(Vt/R),u.push(1-wt/A),ot+=1}}for(let wt=0;wt<A;wt++)for(let Tt=0;Tt<R;Tt++){let Vt=f+Tt+tt*wt,me=f+Tt+tt*(wt+1),st=f+(Tt+1)+tt*(wt+1),xt=f+(Tt+1)+tt*wt;a.push(Vt,me,xt),a.push(me,st,xt),Q+=6}l.addGroup(d,Q,S),d+=Q,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function nr(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function _i(r){let t={};for(let e=0;e<r.length;e++){let i=nr(r[e]);for(let n in i)t[n]=i[n]}return t}function Zp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Gf(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var hn={clone:nr,merge:_i},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends Vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},da=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Sn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new k,Nu=new ht,Bu=new ht,mi=class extends da{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,Bu),e.subVectors(Bu,Nu)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/a,e-=o.offsetY*i/c,n*=o.width/a,i*=o.height/c}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,Bs=1,$h=class extends oi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new mi(Ns,Bs,t,e);n.layers=this.layers,this.add(n);let s=new mi(Ns,Bs,t,e);s.layers=this.layers,this.add(s);let o=new mi(Ns,Bs,t,e);o.layers=this.layers,this.add(o);let l=new mi(Ns,Bs,t,e);l.layers=this.layers,this.add(l);let a=new mi(Ns,Bs,t,e);a.layers=this.layers,this.add(a);let c=new mi(Ns,Bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,l,a]=e;for(let c of e)this.remove(c);if(t===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,l),t.setRenderTarget(i,3,n),t.render(e,a),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},pa=class extends Ai{constructor(t,e,i,n,s,o,l,a,c,h){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,i,n,s,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jh=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new pa(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new bt(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:an});s.uniforms.tEquirect.value=e;let o=new At(n,s),l=e.minFilter;return e.minFilter===as&&(e.minFilter=rn),new $h(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Yl=new k,Kp=new k,jp=new ce,bn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Yl.subVectors(i,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Yl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jp.getNormalMatrix(t),n=this.coplanarPoint(Yl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new An,Bo=new k,Jr=class{constructor(t=new bn,e=new bn,i=new bn,n=new bn,s=new bn,o=new bn){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(n),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Sn){let i=this.planes,n=t.elements,s=n[0],o=n[1],l=n[2],a=n[3],c=n[4],h=n[5],u=n[6],f=n[7],d=n[8],g=n[9],x=n[10],m=n[11],p=n[12],M=n[13],v=n[14],y=n[15];if(i[0].setComponents(a-s,f-c,m-d,y-p).normalize(),i[1].setComponents(a+s,f+c,m+d,y+p).normalize(),i[2].setComponents(a+o,f+h,m+g,y+M).normalize(),i[3].setComponents(a-o,f-h,m-g,y-M).normalize(),i[4].setComponents(a-l,f-u,m-x,y-v).normalize(),e===Sn)i[5].setComponents(a+l,f+u,m+x,y+v).normalize();else if(e===oa)i[5].setComponents(l,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Bo.x=n.normal.x>0?t.max.x:t.min.x,Bo.y=n.normal.y>0?t.max.y:t.min.y,Bo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vf(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Qp(r){let t=new WeakMap;function e(l,a){let c=l.array,h=l.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(a,f),r.bufferData(a,c,h),l.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,a,c){let h=a.array,u=a.updateRanges;if(r.bindBuffer(c,l),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}a.clearUpdateRanges()}a.onUploadCallback()}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(r.deleteBuffer(a.buffer),t.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,a),c.version=l.version}}return{get:n,remove:s,update:o}}var je=class r extends pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,l=Math.floor(i),a=Math.floor(n),c=l+1,h=a+1,u=t/l,f=e/a,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let v=0;v<c;v++){let y=v*u-s;g.push(y,-M,0),x.push(0,0,1),m.push(v/l),m.push(1-p/a)}}for(let p=0;p<a;p++)for(let M=0;M<l;M++){let v=M+c*p,y=M+c*(p+1),E=M+1+c*(p+1),b=M+1+c*p;d.push(v,y,b),d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,jm=`struct PhysicalMaterial {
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
}`,Qm=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:tm,alphahash_pars_fragment:em,alphamap_fragment:im,alphamap_pars_fragment:nm,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:om,aomap_pars_fragment:am,batching_pars_vertex:lm,batching_vertex:hm,begin_vertex:cm,beginnormal_vertex:um,bsdfs:fm,iridescence_fragment:dm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:xm,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:_m,color_vertex:bm,common:Sm,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Pm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:zm,envmap_pars_fragment:Dm,envmap_pars_vertex:km,envmap_physical_pars_fragment:Ym,envmap_vertex:Um,fog_vertex:Nm,fog_pars_vertex:Bm,fog_fragment:Fm,fog_pars_fragment:Om,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:qm,lights_toon_pars_fragment:Zm,lights_phong_fragment:$m,lights_phong_pars_fragment:Jm,lights_physical_fragment:Km,lights_physical_pars_fragment:jm,lights_fragment_begin:Qm,lights_fragment_maps:t0,lights_fragment_end:e0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:o0,map_pars_fragment:a0,map_particle_fragment:l0,map_particle_pars_fragment:h0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:u0,morphinstance_vertex:f0,morphcolor_vertex:d0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:x0,normal_fragment_maps:v0,normal_pars_fragment:y0,normal_pars_vertex:M0,normal_vertex:_0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:T0,opaque_fragment:A0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:P0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:U0,shadowmap_vertex:N0,shadowmask_pars_fragment:B0,skinbase_vertex:F0,skinning_pars_vertex:O0,skinning_vertex:H0,skinnormal_vertex:G0,specularmap_fragment:V0,specularmap_pars_fragment:W0,tonemapping_fragment:X0,tonemapping_pars_fragment:Y0,transmission_fragment:q0,transmission_pars_fragment:Z0,uv_pars_fragment:$0,uv_pars_vertex:J0,uv_vertex:K0,worldpos_vertex:j0,background_vert:Q0,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ig,cube_vert:ng,cube_frag:sg,depth_vert:rg,depth_frag:og,distanceRGBA_vert:ag,distanceRGBA_frag:lg,equirect_vert:hg,equirect_frag:cg,linedashed_vert:ug,linedashed_frag:fg,meshbasic_vert:dg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:xg,meshmatcap_frag:vg,meshnormal_vert:yg,meshnormal_frag:Mg,meshphong_vert:_g,meshphong_frag:bg,meshphysical_vert:Sg,meshphysical_frag:wg,meshtoon_vert:Eg,meshtoon_frag:Tg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Pg,sprite_vert:Ig,sprite_frag:Lg},It={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},sn={basic:{uniforms:_i([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:_i([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new St(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:_i([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:_i([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:_i([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new St(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:_i([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:_i([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:_i([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:_i([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:_i([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:_i([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:_i([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:_i([It.lights,It.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};sn.physical={uniforms:_i([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Fo={r:0,b:0,g:0},es=new Ci,zg=new ue;function Dg(r,t,e,i,n,s,o){let l=new St(0),a=s===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1,y=g(M);y===null?p(l,a):y&&y.isColor&&(p(y,1),v=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===Na)?(h===void 0&&(h=new At(new bt(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:nr(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),es.copy(v.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(es)),h.material.toneMapped=ye.getTransfer(y.colorSpace)!==Ee,(u!==y||f!==y.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new At(new je(2,2),new We({name:"BackgroundMaterial",uniforms:nr(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ye.getTransfer(y.colorSpace)!==Ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Fo,Gf(r)),i.buffers.color.setClear(Fo.r,Fo.g,Fo.b,v,o)}return{getClearColor:function(){return l},setClearColor:function(M,v=1){l.set(M),a=v,p(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,p(l,a)},render:x,addToRenderList:m}}function kg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,o=!1;function l(_,L,V,B,X){let tt=!1,K=u(B,V,L);s!==K&&(s=K,c(s.object)),tt=d(_,B,V,X),tt&&g(_,B,V,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,y(_,L,V,B),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function a(){return r.createVertexArray()}function c(_){return r.bindVertexArray(_)}function h(_){return r.deleteVertexArray(_)}function u(_,L,V){let B=V.wireframe===!0,X=i[_.id];X===void 0&&(X={},i[_.id]=X);let tt=X[L.id];tt===void 0&&(tt={},X[L.id]=tt);let K=tt[B];return K===void 0&&(K=f(a()),tt[B]=K),K}function f(_){let L=[],V=[],B=[];for(let X=0;X<e;X++)L[X]=0,V[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:B,object:_,attributes:{},index:null}}function d(_,L,V,B){let X=s.attributes,tt=L.attributes,K=0,ot=V.getAttributes();for(let Q in ot)if(ot[Q].location>=0){let wt=X[Q],Tt=tt[Q];if(Tt===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(Tt=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(Tt=_.instanceColor)),wt===void 0||wt.attribute!==Tt||Tt&&wt.data!==Tt.data)return!0;K++}return s.attributesNum!==K||s.index!==B}function g(_,L,V,B){let X={},tt=L.attributes,K=0,ot=V.getAttributes();for(let Q in ot)if(ot[Q].location>=0){let wt=tt[Q];wt===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(wt=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(wt=_.instanceColor));let Tt={};Tt.attribute=wt,wt&&wt.data&&(Tt.data=wt.data),X[Q]=Tt,K++}s.attributes=X,s.attributesNum=K,s.index=B}function x(){let _=s.newAttributes;for(let L=0,V=_.length;L<V;L++)_[L]=0}function m(_){p(_,0)}function p(_,L){let V=s.newAttributes,B=s.enabledAttributes,X=s.attributeDivisors;V[_]=1,B[_]===0&&(r.enableVertexAttribArray(_),B[_]=1),X[_]!==L&&(r.vertexAttribDivisor(_,L),X[_]=L)}function M(){let _=s.newAttributes,L=s.enabledAttributes;for(let V=0,B=L.length;V<B;V++)L[V]!==_[V]&&(r.disableVertexAttribArray(V),L[V]=0)}function v(_,L,V,B,X,tt,K){K===!0?r.vertexAttribIPointer(_,L,V,X,tt):r.vertexAttribPointer(_,L,V,B,X,tt)}function y(_,L,V,B){x();let X=B.attributes,tt=V.getAttributes(),K=L.defaultAttributeValues;for(let ot in tt){let Q=tt[ot];if(Q.location>=0){let yt=X[ot];if(yt===void 0&&(ot==="instanceMatrix"&&_.instanceMatrix&&(yt=_.instanceMatrix),ot==="instanceColor"&&_.instanceColor&&(yt=_.instanceColor)),yt!==void 0){let wt=yt.normalized,Tt=yt.itemSize,Vt=t.get(yt);if(Vt===void 0)continue;let me=Vt.buffer,st=Vt.type,xt=Vt.bytesPerElement,Nt=st===r.INT||st===r.UNSIGNED_INT||yt.gpuType===Oc;if(yt.isInterleavedBufferAttribute){let mt=yt.data,Yt=mt.stride,ie=yt.offset;if(mt.isInstancedInterleavedBuffer){for(let Qt=0;Qt<Q.locationSize;Qt++)p(Q.location+Qt,mt.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Qt=0;Qt<Q.locationSize;Qt++)m(Q.location+Qt);r.bindBuffer(r.ARRAY_BUFFER,me);for(let Qt=0;Qt<Q.locationSize;Qt++)v(Q.location+Qt,Tt/Q.locationSize,st,wt,Yt*xt,(ie+Tt/Q.locationSize*Qt)*xt,Nt)}else{if(yt.isInstancedBufferAttribute){for(let mt=0;mt<Q.locationSize;mt++)p(Q.location+mt,yt.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let mt=0;mt<Q.locationSize;mt++)m(Q.location+mt);r.bindBuffer(r.ARRAY_BUFFER,me);for(let mt=0;mt<Q.locationSize;mt++)v(Q.location+mt,Tt/Q.locationSize,st,wt,Tt*xt,Tt/Q.locationSize*mt*xt,Nt)}}else if(K!==void 0){let wt=K[ot];if(wt!==void 0)switch(wt.length){case 2:r.vertexAttrib2fv(Q.location,wt);break;case 3:r.vertexAttrib3fv(Q.location,wt);break;case 4:r.vertexAttrib4fv(Q.location,wt);break;default:r.vertexAttrib1fv(Q.location,wt)}}}}M()}function E(){A();for(let _ in i){let L=i[_];for(let V in L){let B=L[V];for(let X in B)h(B[X].object),delete B[X];delete L[V]}delete i[_]}}function b(_){if(i[_.id]===void 0)return;let L=i[_.id];for(let V in L){let B=L[V];for(let X in B)h(B[X].object),delete B[X];delete L[V]}delete i[_.id]}function R(_){for(let L in i){let V=i[L];if(V[_.id]===void 0)continue;let B=V[_.id];for(let X in B)h(B[X].object),delete B[X];delete V[_.id]}}function A(){S(),o=!0,s!==n&&(s=n,c(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:l,reset:A,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Ug(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function l(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function a(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function Ng(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==Qi&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(R){let A=R===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==En&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==on&&!A)}function a(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:E,maxSamples:b}}function Bg(r){let t=this,e=null,i=0,n=!1,s=!1,o=new bn,l=new ce,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{let M=s?0:i,v=M*4,y=p.clippingState||null;a.value=y,y=h(g,f,v,d);for(let E=0;E!==v;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=a.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(M,l),o.normal.toArray(m,y),m[y+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Fg(r){let t=new WeakMap;function e(o,l){return l===mh?o.mapping=js:l===gh&&(o.mapping=Qs),o}function i(o){if(o&&o.isTexture){let l=o.mapping;if(l===mh||l===gh)if(t.has(o)){let a=t.get(o).texture;return e(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let c=new Jh(a.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let l=o.target;l.removeEventListener("dispose",n);let a=t.get(l);a!==void 0&&(t.delete(l),a.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var sr=class extends da{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,l=n+e,a=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xs=4,Fu=[.125,.215,.35,.446,.526,.582],rs=20,ql=new sr,Ou=new St,Zl=null,$l=0,Jl=0,Kl=!1,ns=(1+Math.sqrt(5))/2,Fs=1/ns,Hu=[new k(-ns,Fs,0),new k(ns,Fs,0),new k(-Fs,0,ns),new k(Fs,0,ns),new k(0,ns,-Fs),new k(0,ns,Fs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],rr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zl,$l,Jl),this._renderer.xr.enabled=Kl,t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Fi,format:Qi,colorSpace:cr,depthBuffer:!1},n=Gu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(s)),this._blurMaterial=Hg(s,t,e)}return n}_compileMaterial(t){let e=new At(this._lodPlanes[0],t);this._renderer.compile(e,ql)}_sceneToCubeUV(t,e,i,n){let l=new mi(90,1,e,i),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ou),h.toneMapping=On,h.autoClear=!1;let d=new le({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),g=new At(new bt,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Ou),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(l.up.set(0,a[p],0),l.lookAt(c[p],0,0)):M===1?(l.up.set(0,0,a[p]),l.lookAt(0,c[p],0)):(l.up.set(0,a[p],0),l.lookAt(0,0,c[p]));let v=this._cubeSize;Oo(n,M*v,p>2?v:0,v,v),h.setRenderTarget(n),x&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===js||t.mapping===Qs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());let s=n?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=t;let a=this._cubeSize;Oo(e,0,0,3*a,2*a),i.setRenderTarget(e),i.render(o,ql)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=Hu[(n-s-1)%Hu.length];this._blur(t,s-1,s,o,l)}e.autoClear=i}_blur(t,e,i,n,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,l){let a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new At(this._lodPlanes[n],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*rs-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):rs;m>rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let p=[],M=0;for(let R=0;R<rs;++R){let A=R/x,S=Math.exp(-A*A/2);p.push(S),R===0?M+=S:R<m&&(M+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let y=this._sizeLods[n],E=3*y*(n>v-Xs?n-v+Xs:0),b=4*(this._cubeSize-y);Oo(e,E,b,3*y,2*y),a.setRenderTarget(e),a.render(u,ql)}};function Og(r){let t=[],e=[],i=[],n=r,s=r-Xs+1+Fu.length;for(let o=0;o<s;o++){let l=Math.pow(2,n);e.push(l);let a=1/l;o>r-Xs?a=Fu[o-r+Xs-1]:o===0&&(a=0),i.push(a);let c=1/(l-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let b=0;b<d;b++){let R=b%3*2/3-1,A=b>2?0:-1,S=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];M.set(S,x*g*b),v.set(f,m*g*b);let _=[b,b,b,b,b,b];y.set(_,p*g*b)}let E=new pe;E.setAttribute("position",new Se(M,x)),E.setAttribute("uv",new Se(v,m)),E.setAttribute("faceIndex",new Se(y,p)),t.push(E),n>Xs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gu(r,t,e){let i=new hi(r,t,e);return i.texture.mapping=Na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oo(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Hg(r,t,e){let i=new Float32Array(rs),n=new k(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function Vu(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function Wu(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:an,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function Gg(r){let t=new WeakMap,e=null;function i(l){if(l&&l.isTexture){let a=l.mapping,c=a===mh||a===gh,h=a===js||a===Qs;if(c||h){let u=t.get(l),f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return e===null&&(e=new rr(r)),u=c?e.fromEquirectangular(l,u):e.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),u.texture;if(u!==void 0)return u.texture;{let d=l.image;return c&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new rr(r)),u=c?e.fromEquirectangular(l):e.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),l.addEventListener("dispose",s),u.texture):null}}}return l}function n(l){let a=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&a++;return a===c}function s(l){let a=l.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Vg(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Wg(r,t,e,i){let n={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete n[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function a(u){let f=u.attributes;for(let g in f)t.update(f[g],r.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let v=0,y=M.length;v<y;v+=3){let E=M[v+0],b=M[v+1],R=M[v+2];f.push(E,b,b,R,R,E)}}else if(g!==void 0){let M=g.array;x=g.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let E=v+0,b=v+1,R=v+2;f.push(E,b,b,R,R,E)}}else return;let m=new(Of(f)?fa:ua)(f,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:l,update:a,getWireframeAttribute:h}}function Xg(r,t,e){let i;function n(f){i=f}let s,o;function l(f){s=f.type,o=f.bytesPerElement}function a(f,d){r.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];e.update(p,i,1)}}this.setMode=n,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=l*(s/3);break;case r.LINES:e.lines+=l*(s/2);break;case r.LINE_STRIP:e.lines+=l*(s-1);break;case r.LINE_LOOP:e.lines+=l*s;break;case r.POINTS:e.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function qg(r,t,e){let i=new WeakMap,n=new Re;function s(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(l);if(f===void 0||f.count!==u){let S=function(){R.dispose(),i.delete(l),l.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=l.attributes.position.count*v,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*E*4*u),R=new ha(b,y,E,u);R.type=on,R.needsUpdate=!0;let A=v*4;for(let _=0;_<u;_++){let L=m[_],V=p[_],B=M[_],X=y*E*4*_;for(let tt=0;tt<L.count;tt++){let K=tt*A;d===!0&&(n.fromBufferAttribute(L,tt),b[X+K+0]=n.x,b[X+K+1]=n.y,b[X+K+2]=n.z,b[X+K+3]=0),g===!0&&(n.fromBufferAttribute(V,tt),b[X+K+4]=n.x,b[X+K+5]=n.y,b[X+K+6]=n.z,b[X+K+7]=0),x===!0&&(n.fromBufferAttribute(B,tt),b[X+K+8]=n.x,b[X+K+9]=n.y,b[X+K+10]=n.z,b[X+K+11]=B.itemSize===4?n.w:1)}}f={count:u,texture:R,size:new ht(y,E)},i.set(l,f),l.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(r,"morphTargetBaseInfluence",g),a.getUniforms().setValue(r,"morphTargetInfluences",c)}a.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Zg(r,t,e,i){let n=new WeakMap;function s(a){let c=i.render.frame,h=a.geometry,u=t.get(a,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),n.get(a)!==c&&(e.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,c))),a.isSkinnedMesh){let f=a.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return u}function o(){n=new WeakMap}function l(a){let c=a.target;c.removeEventListener("dispose",l),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var ma=class extends Ai{constructor(t,e,i,n,s,o,l,a,c,h=Zs){if(h!==Zs&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Zs&&(i=ls),i===void 0&&h===ir&&(i=er),super(null,n,s,o,l,a,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=l!==void 0?l:Bi,this.minFilter=a!==void 0?a:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wf=new Ai,Xu=new ma(1,1),Xf=new ha,Yf=new Zh,qf=new pa,Yu=[],qu=[],Zu=new Float32Array(16),$u=new Float32Array(9),Ju=new Float32Array(4);function fr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Yu[n];if(s===void 0&&(s=new Float32Array(n),Yu[n]=s),t!==0){i.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,r[o].toArray(s,l)}return s}function Qe(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ti(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Oa(r,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function $g(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Jg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2fv(this.addr,t),ti(e,t)}}function Kg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;r.uniform3fv(this.addr,t),ti(e,t)}}function jg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4fv(this.addr,t),ti(e,t)}}function Qg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Ju.set(i),r.uniformMatrix2fv(this.addr,!1,Ju),ti(e,i)}}function tx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;$u.set(i),r.uniformMatrix3fv(this.addr,!1,$u),ti(e,i)}}function ex(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Zu.set(i),r.uniformMatrix4fv(this.addr,!1,Zu),ti(e,i)}}function ix(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function nx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2iv(this.addr,t),ti(e,t)}}function sx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;r.uniform3iv(this.addr,t),ti(e,t)}}function rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4iv(this.addr,t),ti(e,t)}}function ox(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function ax(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2uiv(this.addr,t),ti(e,t)}}function lx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;r.uniform3uiv(this.addr,t),ti(e,t)}}function hx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4uiv(this.addr,t),ti(e,t)}}function cx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Xu.compareFunction=Ff,s=Xu):s=Wf,e.setTexture2D(t||s,n)}function ux(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Yf,n)}function fx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||qf,n)}function dx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Xf,n)}function px(r){switch(r){case 5126:return $g;case 35664:return Jg;case 35665:return Kg;case 35666:return jg;case 35674:return Qg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return ix;case 35667:case 35671:return nx;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}function mx(r,t){r.uniform1fv(this.addr,t)}function gx(r,t){let e=fr(t,this.size,2);r.uniform2fv(this.addr,e)}function xx(r,t){let e=fr(t,this.size,3);r.uniform3fv(this.addr,e)}function vx(r,t){let e=fr(t,this.size,4);r.uniform4fv(this.addr,e)}function yx(r,t){let e=fr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Mx(r,t){let e=fr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function _x(r,t){let e=fr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function bx(r,t){r.uniform1iv(this.addr,t)}function Sx(r,t){r.uniform2iv(this.addr,t)}function wx(r,t){r.uniform3iv(this.addr,t)}function Ex(r,t){r.uniform4iv(this.addr,t)}function Tx(r,t){r.uniform1uiv(this.addr,t)}function Ax(r,t){r.uniform2uiv(this.addr,t)}function Rx(r,t){r.uniform3uiv(this.addr,t)}function Cx(r,t){r.uniform4uiv(this.addr,t)}function Px(r,t,e){let i=this.cache,n=t.length,s=Oa(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),ti(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Wf,s[o])}function Ix(r,t,e){let i=this.cache,n=t.length,s=Oa(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),ti(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Yf,s[o])}function Lx(r,t,e){let i=this.cache,n=t.length,s=Oa(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),ti(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||qf,s[o])}function zx(r,t,e){let i=this.cache,n=t.length,s=Oa(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),ti(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Xf,s[o])}function Dx(r){switch(r){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return vx;case 35674:return yx;case 35675:return Mx;case 35676:return _x;case 5124:case 35670:return bx;case 35667:case 35671:return Sx;case 35668:case 35672:return wx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return zx}}var Kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=px(e.type)}},jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dx(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let l=n[s];l.setValue(t,e[l.id],i)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Ku(r,t){r.seq.push(t),r.map[t.id]=t}function kx(r,t,e){let i=r.name,n=i.length;for(jl.lastIndex=0;;){let s=jl.exec(i),o=jl.lastIndex,l=s[1],a=s[2]==="]",c=s[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===n){Ku(e,c===void 0?new Kh(l,r,t):new jh(l,r,t));break}else{let u=e.map[l];u===void 0&&(u=new Qh(l),Ku(e,u)),e=u}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);kx(s,o,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let l=e[s],a=i[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function ju(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Ux=37297,Nx=0;function Bx(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let l=o+1;i.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return i.join(`
`)}var Qu=new ce;function Fx(r){ye._getMatrix(Qu,ye.workingColorSpace,r);let t=`mat3( ${Qu.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(r)){case Fa:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function tf(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+Bx(r.getShaderSource(t),o)}else return n}function Ox(r,t){let e=Fx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hx(r,t){let e;switch(t){case kc:e="Linear";break;case Uc:e="Reinhard";break;case Nc:e="Cineon";break;case ho:e="ACESFilmic";break;case Bc:e="AgX";break;case Fc:e="Neutral";break;case sp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ho=new k;function Gx(){ye.getLuminanceCoefficients(Ho);let r=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Wx(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Xx(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,l=1;s.type===r.FLOAT_MAT2&&(l=2),s.type===r.FLOAT_MAT3&&(l=3),s.type===r.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:l}}return e}function Or(r){return r!==""}function ef(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(r){return r.replace(Yx,Zx)}var qx=new Map;function Zx(r,t){let e=de[t];if(e===void 0){let i=qx.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tc(e)}var $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(r){return r.replace($x,Jx)}function Jx(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function rf(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Kx(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Rf?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Dc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function jx(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case js:case Qs:t="ENVMAP_TYPE_CUBE";break;case Na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qx(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function tv(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ua:t="ENVMAP_BLENDING_MULTIPLY";break;case ip:t="ENVMAP_BLENDING_MIX";break;case np:t="ENVMAP_BLENDING_ADD";break}return t}function ev(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function iv(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Kx(e),c=jx(e),h=Qx(e),u=tv(e),f=ev(e),d=Vx(e),g=Wx(s),x=n.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?de.tonemapping_pars_fragment:"",e.toneMapping!==On?Hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Ox("linearToOutputTexel",e.outputColorSpace),Gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),o=tc(o),o=ef(o,e),o=nf(o,e),l=tc(l),l=ef(l,e),l=nf(l,e),o=sf(o),l=sf(l),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+o,y=M+p+l,E=ju(n,n.VERTEX_SHADER,v),b=ju(n,n.FRAGMENT_SHADER,y);n.attachShader(x,E),n.attachShader(x,b),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function R(L){if(r.debug.checkShaderErrors){let V=n.getProgramInfoLog(x).trim(),B=n.getShaderInfoLog(E).trim(),X=n.getShaderInfoLog(b).trim(),tt=!0,K=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(tt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,E,b);else{let ot=tf(n,E,"vertex"),Q=tf(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+ot+`
`+Q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||X==="")&&(K=!1);K&&(L.diagnostics={runnable:tt,programLog:V,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:p}})}n.deleteShader(E),n.deleteShader(b),A=new Js(n,x),S=Xx(n,x)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(x,Ux)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=b,this}var nv=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ic(t),e.set(t,i)),i}},ic=class{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}};function sv(r,t,e,i,n,s,o){let l=new ca,a=new ec,c=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,_,L,V,B){let X=V.fog,tt=B.geometry,K=S.isMeshStandardMaterial?V.environment:null,ot=(S.isMeshStandardMaterial?e:t).get(S.envMap||K),Q=ot&&ot.mapping===Na?ot.image.height:null,yt=g[S.type];S.precision!==null&&(d=n.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let wt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Tt=wt!==void 0?wt.length:0,Vt=0;tt.morphAttributes.position!==void 0&&(Vt=1),tt.morphAttributes.normal!==void 0&&(Vt=2),tt.morphAttributes.color!==void 0&&(Vt=3);let me,st,xt,Nt;if(yt){let Me=sn[yt];me=Me.vertexShader,st=Me.fragmentShader}else me=S.vertexShader,st=S.fragmentShader,a.update(S),xt=a.getVertexShaderID(S),Nt=a.getFragmentShaderID(S);let mt=r.getRenderTarget(),Yt=r.state.buffers.depth.getReversed(),ie=B.isInstancedMesh===!0,Qt=B.isBatchedMesh===!0,ve=!!S.map,ft=!!S.matcap,_t=!!ot,N=!!S.aoMap,Bt=!!S.lightMap,gt=!!S.bumpMap,Rt=!!S.normalMap,Et=!!S.displacementMap,Dt=!!S.emissiveMap,kt=!!S.metalnessMap,z=!!S.roughnessMap,C=S.anisotropy>0,j=S.clearcoat>0,rt=S.dispersion>0,dt=S.iridescence>0,at=S.sheen>0,Wt=S.transmission>0,Ct=C&&!!S.anisotropyMap,Ut=j&&!!S.clearcoatMap,ge=j&&!!S.clearcoatNormalMap,Mt=j&&!!S.clearcoatRoughnessMap,Ht=dt&&!!S.iridescenceMap,Jt=dt&&!!S.iridescenceThicknessMap,ne=at&&!!S.sheenColorMap,Ft=at&&!!S.sheenRoughnessMap,Kt=!!S.specularMap,ae=!!S.specularColorMap,Ae=!!S.specularIntensityMap,Y=Wt&&!!S.transmissionMap,Lt=Wt&&!!S.thicknessMap,et=!!S.gradientMap,ct=!!S.alphaMap,zt=S.alphaTest>0,Pt=!!S.alphaHash,re=!!S.extensions,Ne=On;S.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Ne=r.toneMapping);let ii={shaderID:yt,shaderType:S.type,shaderName:S.name,vertexShader:me,fragmentShader:st,defines:S.defines,customVertexShaderID:xt,customFragmentShaderID:Nt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Qt,batchingColor:Qt&&B._colorsTexture!==null,instancing:ie,instancingColor:ie&&B.instanceColor!==null,instancingMorph:ie&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:mt===null?r.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:cr,alphaToCoverage:!!S.alphaToCoverage,map:ve,matcap:ft,envMap:_t,envMapMode:_t&&ot.mapping,envMapCubeUVHeight:Q,aoMap:N,lightMap:Bt,bumpMap:gt,normalMap:Rt,displacementMap:f&&Et,emissiveMap:Dt,normalMapObjectSpace:Rt&&S.normalMapType===lp,normalMapTangentSpace:Rt&&S.normalMapType===Ba,metalnessMap:kt,roughnessMap:z,anisotropy:C,anisotropyMap:Ct,clearcoat:j,clearcoatMap:Ut,clearcoatNormalMap:ge,clearcoatRoughnessMap:Mt,dispersion:rt,iridescence:dt,iridescenceMap:Ht,iridescenceThicknessMap:Jt,sheen:at,sheenColorMap:ne,sheenRoughnessMap:Ft,specularMap:Kt,specularColorMap:ae,specularIntensityMap:Ae,transmission:Wt,transmissionMap:Y,thicknessMap:Lt,gradientMap:et,opaque:S.transparent===!1&&S.blending===qs&&S.alphaToCoverage===!1,alphaMap:ct,alphaTest:zt,alphaHash:Pt,combine:S.combine,mapUv:ve&&x(S.map.channel),aoMapUv:N&&x(S.aoMap.channel),lightMapUv:Bt&&x(S.lightMap.channel),bumpMapUv:gt&&x(S.bumpMap.channel),normalMapUv:Rt&&x(S.normalMap.channel),displacementMapUv:Et&&x(S.displacementMap.channel),emissiveMapUv:Dt&&x(S.emissiveMap.channel),metalnessMapUv:kt&&x(S.metalnessMap.channel),roughnessMapUv:z&&x(S.roughnessMap.channel),anisotropyMapUv:Ct&&x(S.anisotropyMap.channel),clearcoatMapUv:Ut&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(S.sheenRoughnessMap.channel),specularMapUv:Kt&&x(S.specularMap.channel),specularColorMapUv:ae&&x(S.specularColorMap.channel),specularIntensityMapUv:Ae&&x(S.specularIntensityMap.channel),transmissionMapUv:Y&&x(S.transmissionMap.channel),thicknessMapUv:Lt&&x(S.thicknessMap.channel),alphaMapUv:ct&&x(S.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(Rt||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!tt.attributes.uv&&(ve||ct),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Yt,skinning:B.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Vt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ne,decodeVideoTexture:ve&&S.map.isVideoTexture===!0&&ye.getTransfer(S.map.colorSpace)===Ee,decodeVideoTextureEmissive:Dt&&S.emissiveMap.isVideoTexture===!0&&ye.getTransfer(S.emissiveMap.colorSpace)===Ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ue,flipSided:S.side===ri,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:re&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&S.extensions.multiDraw===!0||Qt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ii.vertexUv1s=c.has(1),ii.vertexUv2s=c.has(2),ii.vertexUv3s=c.has(3),c.clear(),ii}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)_.push(L),_.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(M(_,S),v(_,S),_.push(r.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function M(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function v(S,_){l.disableAll(),_.supportsVertexTextures&&l.enable(0),_.instancing&&l.enable(1),_.instancingColor&&l.enable(2),_.instancingMorph&&l.enable(3),_.matcap&&l.enable(4),_.envMap&&l.enable(5),_.normalMapObjectSpace&&l.enable(6),_.normalMapTangentSpace&&l.enable(7),_.clearcoat&&l.enable(8),_.iridescence&&l.enable(9),_.alphaTest&&l.enable(10),_.vertexColors&&l.enable(11),_.vertexAlphas&&l.enable(12),_.vertexUv1s&&l.enable(13),_.vertexUv2s&&l.enable(14),_.vertexUv3s&&l.enable(15),_.vertexTangents&&l.enable(16),_.anisotropy&&l.enable(17),_.alphaHash&&l.enable(18),_.batching&&l.enable(19),_.dispersion&&l.enable(20),_.batchingColor&&l.enable(21),S.push(l.mask),l.disableAll(),_.fog&&l.enable(0),_.useFog&&l.enable(1),_.flatShading&&l.enable(2),_.logarithmicDepthBuffer&&l.enable(3),_.reverseDepthBuffer&&l.enable(4),_.skinning&&l.enable(5),_.morphTargets&&l.enable(6),_.morphNormals&&l.enable(7),_.morphColors&&l.enable(8),_.premultipliedAlpha&&l.enable(9),_.shadowMapEnabled&&l.enable(10),_.doubleSided&&l.enable(11),_.flipSided&&l.enable(12),_.useDepthPacking&&l.enable(13),_.dithering&&l.enable(14),_.transmission&&l.enable(15),_.sheen&&l.enable(16),_.opaque&&l.enable(17),_.pointsUvs&&l.enable(18),_.decodeVideoTexture&&l.enable(19),_.decodeVideoTextureEmissive&&l.enable(20),_.alphaToCoverage&&l.enable(21),S.push(l.mask)}function y(S){let _=g[S.type],L;if(_){let V=sn[_];L=hn.clone(V.uniforms)}else L=S.uniforms;return L}function E(S,_){let L;for(let V=0,B=h.length;V<B;V++){let X=h[V];if(X.cacheKey===_){L=X,++L.usedTimes;break}}return L===void 0&&(L=new iv(r,_,S,s),h.push(L)),L}function b(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function R(S){a.remove(S)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:A}}function rv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let l=r.get(o);return l===void 0&&(l={},r.set(o,l)),l}function i(o){r.delete(o)}function n(o,l,a){r.get(o)[l]=a}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function ov(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function of(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function af(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,d,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||ov),i.length>1&&i.sort(f||of),n.length>1&&n.sort(f||of)}function h(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:a,finish:h,sort:c}}function av(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new af,r.set(i,[o])):n>=s.length?(o=new af,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function lv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new St};break;case"SpotLight":e={position:new k,direction:new k,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new k,halfWidth:new k,halfHeight:new k};break}return r[t.id]=e,e}}}function hv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var cv=0;function uv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function fv(r){let t=new lv,e=hv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let n=new k,s=new ue,o=new ue;function l(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,v=0,y=0,E=0,b=0,R=0;c.sort(uv);for(let S=0,_=c.length;S<_;S++){let L=c[S],V=L.color,B=L.intensity,X=L.distance,tt=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=V.r*B,u+=V.g*B,f+=V.b*B;else if(L.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(L.sh.coefficients[K],B);R++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ot=L.shadow,Q=e.get(L);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,i.directionalShadow[d]=Q,i.directionalShadowMap[d]=tt,i.directionalShadowMatrix[d]=L.shadow.matrix,M++}i.directional[d]=K,d++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(V).multiplyScalar(B),K.distance=X,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[x]=K;let ot=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,ot.updateMatrices(L),L.castShadow&&b++),i.spotLightMatrix[x]=ot.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,i.spotShadow[x]=Q,i.spotShadowMap[x]=tt,y++}x++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(V).multiplyScalar(B),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=K,m++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let ot=L.shadow,Q=e.get(L);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,Q.shadowCameraNear=ot.camera.near,Q.shadowCameraFar=ot.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=tt,i.pointShadowMatrix[g]=L.shadow.matrix,v++}i.point[g]=K,g++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(B),K.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[p]=K,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==E||A.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=E,A.numLightProbes=R,i.version=cv++)}function a(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:l,setupView:a,state:i}}function lf(r){let t=new fv(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function l(){t.setup(e)}function a(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:l,setupLightsView:a,pushLight:s,pushShadow:o}}function dv(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),l;return o===void 0?(l=new lf(r),t.set(n,[l])):s>=o.length?(l=new lf(r),o.push(l)):l=o[s],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var nc=class extends Vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sc=class extends Vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(r,t,e){let i=new Jr,n=new ht,s=new ht,o=new Re,l=new nc({depthPacking:ap}),a=new sc,c={},h=e.maxTextureSize,u={[Hn]:ri,[ri]:Hn,[Ue]:Ue},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rf;let p=this.type;this.render=function(b,R,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=r.getRenderTarget(),_=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),V=r.state;V.setBlending(an),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let B=p!==_n&&this.type===_n,X=p===_n&&this.type!==_n;for(let tt=0,K=b.length;tt<K;tt++){let ot=b[tt],Q=ot.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;n.copy(Q.mapSize);let yt=Q.getFrameExtents();if(n.multiply(yt),s.copy(Q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/yt.x),n.x=s.x*yt.x,Q.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/yt.y),n.y=s.y*yt.y,Q.mapSize.y=s.y)),Q.map===null||B===!0||X===!0){let Tt=this.type!==_n?{minFilter:Bi,magFilter:Bi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new hi(n.x,n.y,Tt),Q.map.texture.name=ot.name+".shadowMap",Q.camera.updateProjectionMatrix()}r.setRenderTarget(Q.map),r.clear();let wt=Q.getViewportCount();for(let Tt=0;Tt<wt;Tt++){let Vt=Q.getViewport(Tt);o.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),V.viewport(o),Q.updateMatrices(ot,Tt),i=Q.getFrustum(),y(R,A,Q.camera,ot,this.type)}Q.isPointLightShadow!==!0&&this.type===_n&&M(Q,A),Q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,_,L)};function M(b,R){let A=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new hi(n.x,n.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(R,null,A,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(R,null,A,d,x,null)}function v(b,R,A,S){let _=null,L=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)_=L;else if(_=A.isPointLight===!0?a:l,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let V=_.uuid,B=R.uuid,X=c[V];X===void 0&&(X={},c[V]=X);let tt=X[B];tt===void 0&&(tt=_.clone(),X[B]=tt,R.addEventListener("dispose",E)),_=tt}if(_.visible=R.visible,_.wireframe=R.wireframe,S===_n?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let V=r.properties.get(_);V.light=A}return _}function y(b,R,A,S,_){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===_n)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let B=t.update(b),X=b.material;if(Array.isArray(X)){let tt=B.groups;for(let K=0,ot=tt.length;K<ot;K++){let Q=tt[K],yt=X[Q.materialIndex];if(yt&&yt.visible){let wt=v(b,yt,S,_);b.onBeforeShadow(r,b,R,A,B,wt,Q),r.renderBufferDirect(A,null,B,wt,b,Q),b.onAfterShadow(r,b,R,A,B,wt,Q)}}}else if(X.visible){let tt=v(b,X,S,_);b.onBeforeShadow(r,b,R,A,B,tt,null),r.renderBufferDirect(A,null,B,tt,b,null),b.onAfterShadow(r,b,R,A,B,tt,null)}}let V=b.children;for(let B=0,X=V.length;B<X;B++)y(V[B],R,A,S,_)}function E(b){b.target.removeEventListener("dispose",E);for(let A in c){let S=c[A],_=b.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var xv={[lh]:hh,[ch]:dh,[uh]:ph,[Ks]:fh,[hh]:lh,[dh]:ch,[ph]:uh,[fh]:Ks};function vv(r,t){function e(){let Y=!1,Lt=new Re,et=null,ct=new Re(0,0,0,0);return{setMask:function(zt){et!==zt&&!Y&&(r.colorMask(zt,zt,zt,zt),et=zt)},setLocked:function(zt){Y=zt},setClear:function(zt,Pt,re,Ne,ii){ii===!0&&(zt*=Ne,Pt*=Ne,re*=Ne),Lt.set(zt,Pt,re,Ne),ct.equals(Lt)===!1&&(r.clearColor(zt,Pt,re,Ne),ct.copy(Lt))},reset:function(){Y=!1,et=null,ct.set(-1,0,0,0)}}}function i(){let Y=!1,Lt=!1,et=null,ct=null,zt=null;return{setReversed:function(Pt){if(Lt!==Pt){let re=t.get("EXT_clip_control");Lt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let Ne=zt;zt=null,this.setClear(Ne)}Lt=Pt},getReversed:function(){return Lt},setTest:function(Pt){Pt?mt(r.DEPTH_TEST):Yt(r.DEPTH_TEST)},setMask:function(Pt){et!==Pt&&!Y&&(r.depthMask(Pt),et=Pt)},setFunc:function(Pt){if(Lt&&(Pt=xv[Pt]),ct!==Pt){switch(Pt){case lh:r.depthFunc(r.NEVER);break;case hh:r.depthFunc(r.ALWAYS);break;case ch:r.depthFunc(r.LESS);break;case Ks:r.depthFunc(r.LEQUAL);break;case uh:r.depthFunc(r.EQUAL);break;case fh:r.depthFunc(r.GEQUAL);break;case dh:r.depthFunc(r.GREATER);break;case ph:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ct=Pt}},setLocked:function(Pt){Y=Pt},setClear:function(Pt){zt!==Pt&&(Lt&&(Pt=1-Pt),r.clearDepth(Pt),zt=Pt)},reset:function(){Y=!1,et=null,ct=null,zt=null,Lt=!1}}}function n(){let Y=!1,Lt=null,et=null,ct=null,zt=null,Pt=null,re=null,Ne=null,ii=null;return{setTest:function(Me){Y||(Me?mt(r.STENCIL_TEST):Yt(r.STENCIL_TEST))},setMask:function(Me){Lt!==Me&&!Y&&(r.stencilMask(Me),Lt=Me)},setFunc:function(Me,yi,wi){(et!==Me||ct!==yi||zt!==wi)&&(r.stencilFunc(Me,yi,wi),et=Me,ct=yi,zt=wi)},setOp:function(Me,yi,wi){(Pt!==Me||re!==yi||Ne!==wi)&&(r.stencilOp(Me,yi,wi),Pt=Me,re=yi,Ne=wi)},setLocked:function(Me){Y=Me},setClear:function(Me){ii!==Me&&(r.clearStencil(Me),ii=Me)},reset:function(){Y=!1,Lt=null,et=null,ct=null,zt=null,Pt=null,re=null,Ne=null,ii=null}}}let s=new e,o=new i,l=new n,a=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,v=null,y=null,E=null,b=null,R=new St(0,0,0),A=0,S=!1,_=null,L=null,V=null,B=null,X=null,tt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ot=0,Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Q)[1]),K=ot>=1):Q.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),K=ot>=2);let yt=null,wt={},Tt=r.getParameter(r.SCISSOR_BOX),Vt=r.getParameter(r.VIEWPORT),me=new Re().fromArray(Tt),st=new Re().fromArray(Vt);function xt(Y,Lt,et,ct){let zt=new Uint8Array(4),Pt=r.createTexture();r.bindTexture(Y,Pt),r.texParameteri(Y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(Y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let re=0;re<et;re++)Y===r.TEXTURE_3D||Y===r.TEXTURE_2D_ARRAY?r.texImage3D(Lt,0,r.RGBA,1,1,ct,0,r.RGBA,r.UNSIGNED_BYTE,zt):r.texImage2D(Lt+re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,zt);return Pt}let Nt={};Nt[r.TEXTURE_2D]=xt(r.TEXTURE_2D,r.TEXTURE_2D,1),Nt[r.TEXTURE_CUBE_MAP]=xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[r.TEXTURE_2D_ARRAY]=xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Nt[r.TEXTURE_3D]=xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),mt(r.DEPTH_TEST),o.setFunc(Ks),gt(!1),Rt(cu),mt(r.CULL_FACE),N(an);function mt(Y){h[Y]!==!0&&(r.enable(Y),h[Y]=!0)}function Yt(Y){h[Y]!==!1&&(r.disable(Y),h[Y]=!1)}function ie(Y,Lt){return u[Y]!==Lt?(r.bindFramebuffer(Y,Lt),u[Y]=Lt,Y===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=Lt),Y===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Qt(Y,Lt){let et=d,ct=!1;if(Y){et=f.get(Lt),et===void 0&&(et=[],f.set(Lt,et));let zt=Y.textures;if(et.length!==zt.length||et[0]!==r.COLOR_ATTACHMENT0){for(let Pt=0,re=zt.length;Pt<re;Pt++)et[Pt]=r.COLOR_ATTACHMENT0+Pt;et.length=zt.length,ct=!0}}else et[0]!==r.BACK&&(et[0]=r.BACK,ct=!0);ct&&r.drawBuffers(et)}function ve(Y){return g!==Y?(r.useProgram(Y),g=Y,!0):!1}let ft={[ss]:r.FUNC_ADD,[Fd]:r.FUNC_SUBTRACT,[Od]:r.FUNC_REVERSE_SUBTRACT};ft[Hd]=r.MIN,ft[Gd]=r.MAX;let _t={[Vd]:r.ZERO,[Wd]:r.ONE,[Xd]:r.SRC_COLOR,[oh]:r.SRC_ALPHA,[Kd]:r.SRC_ALPHA_SATURATE,[$d]:r.DST_COLOR,[qd]:r.DST_ALPHA,[Yd]:r.ONE_MINUS_SRC_COLOR,[ah]:r.ONE_MINUS_SRC_ALPHA,[Jd]:r.ONE_MINUS_DST_COLOR,[Zd]:r.ONE_MINUS_DST_ALPHA,[jd]:r.CONSTANT_COLOR,[Qd]:r.ONE_MINUS_CONSTANT_COLOR,[tp]:r.CONSTANT_ALPHA,[ep]:r.ONE_MINUS_CONSTANT_ALPHA};function N(Y,Lt,et,ct,zt,Pt,re,Ne,ii,Me){if(Y===an){x===!0&&(Yt(r.BLEND),x=!1);return}if(x===!1&&(mt(r.BLEND),x=!0),Y!==Bd){if(Y!==m||Me!==S){if((p!==ss||y!==ss)&&(r.blendEquation(r.FUNC_ADD),p=ss,y=ss),Me)switch(Y){case qs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ze:r.blendFunc(r.ONE,r.ONE);break;case uu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case fu:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ze:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case uu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case fu:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}M=null,v=null,E=null,b=null,R.set(0,0,0),A=0,m=Y,S=Me}return}zt=zt||Lt,Pt=Pt||et,re=re||ct,(Lt!==p||zt!==y)&&(r.blendEquationSeparate(ft[Lt],ft[zt]),p=Lt,y=zt),(et!==M||ct!==v||Pt!==E||re!==b)&&(r.blendFuncSeparate(_t[et],_t[ct],_t[Pt],_t[re]),M=et,v=ct,E=Pt,b=re),(Ne.equals(R)===!1||ii!==A)&&(r.blendColor(Ne.r,Ne.g,Ne.b,ii),R.copy(Ne),A=ii),m=Y,S=!1}function Bt(Y,Lt){Y.side===Ue?Yt(r.CULL_FACE):mt(r.CULL_FACE);let et=Y.side===ri;Lt&&(et=!et),gt(et),Y.blending===qs&&Y.transparent===!1?N(an):N(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let ct=Y.stencilWrite;l.setTest(ct),ct&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Dt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?mt(r.SAMPLE_ALPHA_TO_COVERAGE):Yt(r.SAMPLE_ALPHA_TO_COVERAGE)}function gt(Y){_!==Y&&(Y?r.frontFace(r.CW):r.frontFace(r.CCW),_=Y)}function Rt(Y){Y!==Ud?(mt(r.CULL_FACE),Y!==L&&(Y===cu?r.cullFace(r.BACK):Y===Nd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Yt(r.CULL_FACE),L=Y}function Et(Y){Y!==V&&(K&&r.lineWidth(Y),V=Y)}function Dt(Y,Lt,et){Y?(mt(r.POLYGON_OFFSET_FILL),(B!==Lt||X!==et)&&(r.polygonOffset(Lt,et),B=Lt,X=et)):Yt(r.POLYGON_OFFSET_FILL)}function kt(Y){Y?mt(r.SCISSOR_TEST):Yt(r.SCISSOR_TEST)}function z(Y){Y===void 0&&(Y=r.TEXTURE0+tt-1),yt!==Y&&(r.activeTexture(Y),yt=Y)}function C(Y,Lt,et){et===void 0&&(yt===null?et=r.TEXTURE0+tt-1:et=yt);let ct=wt[et];ct===void 0&&(ct={type:void 0,texture:void 0},wt[et]=ct),(ct.type!==Y||ct.texture!==Lt)&&(yt!==et&&(r.activeTexture(et),yt=et),r.bindTexture(Y,Lt||Nt[Y]),ct.type=Y,ct.texture=Lt)}function j(){let Y=wt[yt];Y!==void 0&&Y.type!==void 0&&(r.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function rt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function dt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function at(){try{r.texSubImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Wt(){try{r.texSubImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ct(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ut(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ge(){try{r.texStorage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{r.texStorage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ht(){try{r.texImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Jt(){try{r.texImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ne(Y){me.equals(Y)===!1&&(r.scissor(Y.x,Y.y,Y.z,Y.w),me.copy(Y))}function Ft(Y){st.equals(Y)===!1&&(r.viewport(Y.x,Y.y,Y.z,Y.w),st.copy(Y))}function Kt(Y,Lt){let et=c.get(Lt);et===void 0&&(et=new WeakMap,c.set(Lt,et));let ct=et.get(Y);ct===void 0&&(ct=r.getUniformBlockIndex(Lt,Y.name),et.set(Y,ct))}function ae(Y,Lt){let ct=c.get(Lt).get(Y);a.get(Lt)!==ct&&(r.uniformBlockBinding(Lt,ct,Y.__bindingPointIndex),a.set(Lt,ct))}function Ae(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},yt=null,wt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,v=null,y=null,E=null,b=null,R=new St(0,0,0),A=0,S=!1,_=null,L=null,V=null,B=null,X=null,me.set(0,0,r.canvas.width,r.canvas.height),st.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:mt,disable:Yt,bindFramebuffer:ie,drawBuffers:Qt,useProgram:ve,setBlending:N,setMaterial:Bt,setFlipSided:gt,setCullFace:Rt,setLineWidth:Et,setPolygonOffset:Dt,setScissorTest:kt,activeTexture:z,bindTexture:C,unbindTexture:j,compressedTexImage2D:rt,compressedTexImage3D:dt,texImage2D:Ht,texImage3D:Jt,updateUBOMapping:Kt,uniformBlockBinding:ae,texStorage2D:ge,texStorage3D:Mt,texSubImage2D:at,texSubImage3D:Wt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ut,scissor:ne,viewport:Ft,reset:Ae}}function hf(r,t,e,i){let n=yv(i);switch(e){case zf:return r*t;case kf:return r*t;case Uf:return r*t*2;case Vc:return r*t/n.components*n.byteLength;case Wc:return r*t/n.components*n.byteLength;case Nf:return r*t*2/n.components*n.byteLength;case Xc:return r*t*2/n.components*n.byteLength;case Df:return r*t*3/n.components*n.byteLength;case Qi:return r*t*4/n.components*n.byteLength;case Yc:return r*t*4/n.components*n.byteLength;case ta:case ea:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ia:case na:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yh:case _h:return Math.max(r,16)*Math.max(t,8)/4;case vh:case Mh:return Math.max(r,8)*Math.max(t,8)/2;case bh:case Sh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case wh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case zh:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case kh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Uh:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Bh:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case sa:case Fh:case Oh:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Bf:case Hh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Gh:case Vh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yv(r){switch(r){case En:case Pf:return{byteLength:1,components:1};case qr:case If:case Fi:return{byteLength:2,components:1};case Hc:case Gc:return{byteLength:2,components:4};case ls:case Oc:case on:return{byteLength:4,components:1};case Lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Mv(r,t,e,i,n,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,C){return d?new OffscreenCanvas(z,C):aa("canvas")}function x(z,C,j){let rt=1,dt=kt(z);if((dt.width>j||dt.height>j)&&(rt=j/Math.max(dt.width,dt.height)),rt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let at=Math.floor(rt*dt.width),Wt=Math.floor(rt*dt.height);u===void 0&&(u=g(at,Wt));let Ct=C?g(at,Wt):u;return Ct.width=at,Ct.height=Wt,Ct.getContext("2d").drawImage(z,0,0,at,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+at+"x"+Wt+")."),Ct}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),z;return z}function m(z){return z.generateMipmaps}function p(z){r.generateMipmap(z)}function M(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(z,C,j,rt,dt=!1){if(z!==null){if(r[z]!==void 0)return r[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let at=C;if(C===r.RED&&(j===r.FLOAT&&(at=r.R32F),j===r.HALF_FLOAT&&(at=r.R16F),j===r.UNSIGNED_BYTE&&(at=r.R8)),C===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.R8UI),j===r.UNSIGNED_SHORT&&(at=r.R16UI),j===r.UNSIGNED_INT&&(at=r.R32UI),j===r.BYTE&&(at=r.R8I),j===r.SHORT&&(at=r.R16I),j===r.INT&&(at=r.R32I)),C===r.RG&&(j===r.FLOAT&&(at=r.RG32F),j===r.HALF_FLOAT&&(at=r.RG16F),j===r.UNSIGNED_BYTE&&(at=r.RG8)),C===r.RG_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.RG8UI),j===r.UNSIGNED_SHORT&&(at=r.RG16UI),j===r.UNSIGNED_INT&&(at=r.RG32UI),j===r.BYTE&&(at=r.RG8I),j===r.SHORT&&(at=r.RG16I),j===r.INT&&(at=r.RG32I)),C===r.RGB_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.RGB8UI),j===r.UNSIGNED_SHORT&&(at=r.RGB16UI),j===r.UNSIGNED_INT&&(at=r.RGB32UI),j===r.BYTE&&(at=r.RGB8I),j===r.SHORT&&(at=r.RGB16I),j===r.INT&&(at=r.RGB32I)),C===r.RGBA_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.RGBA8UI),j===r.UNSIGNED_SHORT&&(at=r.RGBA16UI),j===r.UNSIGNED_INT&&(at=r.RGBA32UI),j===r.BYTE&&(at=r.RGBA8I),j===r.SHORT&&(at=r.RGBA16I),j===r.INT&&(at=r.RGBA32I)),C===r.RGB&&j===r.UNSIGNED_INT_5_9_9_9_REV&&(at=r.RGB9_E5),C===r.RGBA){let Wt=dt?Fa:ye.getTransfer(rt);j===r.FLOAT&&(at=r.RGBA32F),j===r.HALF_FLOAT&&(at=r.RGBA16F),j===r.UNSIGNED_BYTE&&(at=Wt===Ee?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT_4_4_4_4&&(at=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(at=r.RGB5_A1)}return(at===r.R16F||at===r.R32F||at===r.RG16F||at===r.RG32F||at===r.RGBA16F||at===r.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function y(z,C){let j;return z?C===null||C===ls||C===er?j=r.DEPTH24_STENCIL8:C===on?j=r.DEPTH32F_STENCIL8:C===qr&&(j=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ls||C===er?j=r.DEPTH_COMPONENT24:C===on?j=r.DEPTH_COMPONENT32F:C===qr&&(j=r.DEPTH_COMPONENT16),j}function E(z,C){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==Bi&&z.minFilter!==rn?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function b(z){let C=z.target;C.removeEventListener("dispose",b),A(C),C.isVideoTexture&&h.delete(C)}function R(z){let C=z.target;C.removeEventListener("dispose",R),_(C)}function A(z){let C=i.get(z);if(C.__webglInit===void 0)return;let j=z.source,rt=f.get(j);if(rt){let dt=rt[C.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(z),Object.keys(rt).length===0&&f.delete(j)}i.remove(z)}function S(z){let C=i.get(z);r.deleteTexture(C.__webglTexture);let j=z.source,rt=f.get(j);delete rt[C.__cacheKey],o.memory.textures--}function _(z){let C=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(C.__webglFramebuffer[rt]))for(let dt=0;dt<C.__webglFramebuffer[rt].length;dt++)r.deleteFramebuffer(C.__webglFramebuffer[rt][dt]);else r.deleteFramebuffer(C.__webglFramebuffer[rt]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[rt])}else{if(Array.isArray(C.__webglFramebuffer))for(let rt=0;rt<C.__webglFramebuffer.length;rt++)r.deleteFramebuffer(C.__webglFramebuffer[rt]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let rt=0;rt<C.__webglColorRenderbuffer.length;rt++)C.__webglColorRenderbuffer[rt]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[rt]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let j=z.textures;for(let rt=0,dt=j.length;rt<dt;rt++){let at=i.get(j[rt]);at.__webglTexture&&(r.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(j[rt])}i.remove(z)}let L=0;function V(){L=0}function B(){let z=L;return z>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+n.maxTextures),L+=1,z}function X(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function tt(z,C){let j=i.get(z);if(z.isVideoTexture&&Et(z),z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){let rt=z.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(j,z,C);return}}e.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+C)}function K(z,C){let j=i.get(z);if(z.version>0&&j.__version!==z.version){st(j,z,C);return}e.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+C)}function ot(z,C){let j=i.get(z);if(z.version>0&&j.__version!==z.version){st(j,z,C);return}e.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+C)}function Q(z,C){let j=i.get(z);if(z.version>0&&j.__version!==z.version){xt(j,z,C);return}e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+C)}let yt={[tr]:r.REPEAT,[os]:r.CLAMP_TO_EDGE,[xh]:r.MIRRORED_REPEAT},wt={[Bi]:r.NEAREST,[rp]:r.NEAREST_MIPMAP_NEAREST,[_o]:r.NEAREST_MIPMAP_LINEAR,[rn]:r.LINEAR,[El]:r.LINEAR_MIPMAP_NEAREST,[as]:r.LINEAR_MIPMAP_LINEAR},Tt={[hp]:r.NEVER,[mp]:r.ALWAYS,[cp]:r.LESS,[Ff]:r.LEQUAL,[up]:r.EQUAL,[pp]:r.GEQUAL,[fp]:r.GREATER,[dp]:r.NOTEQUAL};function Vt(z,C){if(C.type===on&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===rn||C.magFilter===El||C.magFilter===_o||C.magFilter===as||C.minFilter===rn||C.minFilter===El||C.minFilter===_o||C.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,yt[C.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,yt[C.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,yt[C.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,wt[C.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,wt[C.minFilter]),C.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,Tt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Bi||C.minFilter!==_o&&C.minFilter!==as||C.type===on&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");r.texParameterf(z,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function me(z,C){let j=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",b));let rt=C.source,dt=f.get(rt);dt===void 0&&(dt={},f.set(rt,dt));let at=X(C);if(at!==z.__cacheKey){dt[at]===void 0&&(dt[at]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,j=!0),dt[at].usedTimes++;let Wt=dt[z.__cacheKey];Wt!==void 0&&(dt[z.__cacheKey].usedTimes--,Wt.usedTimes===0&&S(C)),z.__cacheKey=at,z.__webglTexture=dt[at].texture}return j}function st(z,C,j){let rt=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(rt=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(rt=r.TEXTURE_3D);let dt=me(z,C),at=C.source;e.bindTexture(rt,z.__webglTexture,r.TEXTURE0+j);let Wt=i.get(at);if(at.version!==Wt.__version||dt===!0){e.activeTexture(r.TEXTURE0+j);let Ct=ye.getPrimaries(ye.workingColorSpace),Ut=C.colorSpace===Bn?null:ye.getPrimaries(C.colorSpace),ge=C.colorSpace===Bn||Ct===Ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Mt=x(C.image,!1,n.maxTextureSize);Mt=Dt(C,Mt);let Ht=s.convert(C.format,C.colorSpace),Jt=s.convert(C.type),ne=v(C.internalFormat,Ht,Jt,C.colorSpace,C.isVideoTexture);Vt(rt,C);let Ft,Kt=C.mipmaps,ae=C.isVideoTexture!==!0,Ae=Wt.__version===void 0||dt===!0,Y=at.dataReady,Lt=E(C,Mt);if(C.isDepthTexture)ne=y(C.format===ir,C.type),Ae&&(ae?e.texStorage2D(r.TEXTURE_2D,1,ne,Mt.width,Mt.height):e.texImage2D(r.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,Ht,Jt,null));else if(C.isDataTexture)if(Kt.length>0){ae&&Ae&&e.texStorage2D(r.TEXTURE_2D,Lt,ne,Kt[0].width,Kt[0].height);for(let et=0,ct=Kt.length;et<ct;et++)Ft=Kt[et],ae?Y&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,Ft.width,Ft.height,Ht,Jt,Ft.data):e.texImage2D(r.TEXTURE_2D,et,ne,Ft.width,Ft.height,0,Ht,Jt,Ft.data);C.generateMipmaps=!1}else ae?(Ae&&e.texStorage2D(r.TEXTURE_2D,Lt,ne,Mt.width,Mt.height),Y&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Ht,Jt,Mt.data)):e.texImage2D(r.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,Ht,Jt,Mt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ae&&Ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Lt,ne,Kt[0].width,Kt[0].height,Mt.depth);for(let et=0,ct=Kt.length;et<ct;et++)if(Ft=Kt[et],C.format!==Qi)if(Ht!==null)if(ae){if(Y)if(C.layerUpdates.size>0){let zt=hf(Ft.width,Ft.height,C.format,C.type);for(let Pt of C.layerUpdates){let re=Ft.data.subarray(Pt*zt/Ft.data.BYTES_PER_ELEMENT,(Pt+1)*zt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,Pt,Ft.width,Ft.height,1,Ht,re)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,Ft.width,Ft.height,Mt.depth,Ht,Ft.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,et,ne,Ft.width,Ft.height,Mt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Y&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,Ft.width,Ft.height,Mt.depth,Ht,Jt,Ft.data):e.texImage3D(r.TEXTURE_2D_ARRAY,et,ne,Ft.width,Ft.height,Mt.depth,0,Ht,Jt,Ft.data)}else{ae&&Ae&&e.texStorage2D(r.TEXTURE_2D,Lt,ne,Kt[0].width,Kt[0].height);for(let et=0,ct=Kt.length;et<ct;et++)Ft=Kt[et],C.format!==Qi?Ht!==null?ae?Y&&e.compressedTexSubImage2D(r.TEXTURE_2D,et,0,0,Ft.width,Ft.height,Ht,Ft.data):e.compressedTexImage2D(r.TEXTURE_2D,et,ne,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Y&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,Ft.width,Ft.height,Ht,Jt,Ft.data):e.texImage2D(r.TEXTURE_2D,et,ne,Ft.width,Ft.height,0,Ht,Jt,Ft.data)}else if(C.isDataArrayTexture)if(ae){if(Ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Lt,ne,Mt.width,Mt.height,Mt.depth),Y)if(C.layerUpdates.size>0){let et=hf(Mt.width,Mt.height,C.format,C.type);for(let ct of C.layerUpdates){let zt=Mt.data.subarray(ct*et/Mt.data.BYTES_PER_ELEMENT,(ct+1)*et/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ct,Mt.width,Mt.height,1,Ht,Jt,zt)}C.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ht,Jt,Mt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,ne,Mt.width,Mt.height,Mt.depth,0,Ht,Jt,Mt.data);else if(C.isData3DTexture)ae?(Ae&&e.texStorage3D(r.TEXTURE_3D,Lt,ne,Mt.width,Mt.height,Mt.depth),Y&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ht,Jt,Mt.data)):e.texImage3D(r.TEXTURE_3D,0,ne,Mt.width,Mt.height,Mt.depth,0,Ht,Jt,Mt.data);else if(C.isFramebufferTexture){if(Ae)if(ae)e.texStorage2D(r.TEXTURE_2D,Lt,ne,Mt.width,Mt.height);else{let et=Mt.width,ct=Mt.height;for(let zt=0;zt<Lt;zt++)e.texImage2D(r.TEXTURE_2D,zt,ne,et,ct,0,Ht,Jt,null),et>>=1,ct>>=1}}else if(Kt.length>0){if(ae&&Ae){let et=kt(Kt[0]);e.texStorage2D(r.TEXTURE_2D,Lt,ne,et.width,et.height)}for(let et=0,ct=Kt.length;et<ct;et++)Ft=Kt[et],ae?Y&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,Ht,Jt,Ft):e.texImage2D(r.TEXTURE_2D,et,ne,Ht,Jt,Ft);C.generateMipmaps=!1}else if(ae){if(Ae){let et=kt(Mt);e.texStorage2D(r.TEXTURE_2D,Lt,ne,et.width,et.height)}Y&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Ht,Jt,Mt)}else e.texImage2D(r.TEXTURE_2D,0,ne,Ht,Jt,Mt);m(C)&&p(rt),Wt.__version=at.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function xt(z,C,j){if(C.image.length!==6)return;let rt=me(z,C),dt=C.source;e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+j);let at=i.get(dt);if(dt.version!==at.__version||rt===!0){e.activeTexture(r.TEXTURE0+j);let Wt=ye.getPrimaries(ye.workingColorSpace),Ct=C.colorSpace===Bn?null:ye.getPrimaries(C.colorSpace),Ut=C.colorSpace===Bn||Wt===Ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let ge=C.isCompressedTexture||C.image[0].isCompressedTexture,Mt=C.image[0]&&C.image[0].isDataTexture,Ht=[];for(let ct=0;ct<6;ct++)!ge&&!Mt?Ht[ct]=x(C.image[ct],!0,n.maxCubemapSize):Ht[ct]=Mt?C.image[ct].image:C.image[ct],Ht[ct]=Dt(C,Ht[ct]);let Jt=Ht[0],ne=s.convert(C.format,C.colorSpace),Ft=s.convert(C.type),Kt=v(C.internalFormat,ne,Ft,C.colorSpace),ae=C.isVideoTexture!==!0,Ae=at.__version===void 0||rt===!0,Y=dt.dataReady,Lt=E(C,Jt);Vt(r.TEXTURE_CUBE_MAP,C);let et;if(ge){ae&&Ae&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,Kt,Jt.width,Jt.height);for(let ct=0;ct<6;ct++){et=Ht[ct].mipmaps;for(let zt=0;zt<et.length;zt++){let Pt=et[zt];C.format!==Qi?ne!==null?ae?Y&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Pt.width,Pt.height,ne,Pt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,Kt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Pt.width,Pt.height,ne,Ft,Pt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,Kt,Pt.width,Pt.height,0,ne,Ft,Pt.data)}}}else{if(et=C.mipmaps,ae&&Ae){et.length>0&&Lt++;let ct=kt(Ht[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,Kt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(Mt){ae?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ht[ct].width,Ht[ct].height,ne,Ft,Ht[ct].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Kt,Ht[ct].width,Ht[ct].height,0,ne,Ft,Ht[ct].data);for(let zt=0;zt<et.length;zt++){let re=et[zt].image[ct].image;ae?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,re.width,re.height,ne,Ft,re.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,Kt,re.width,re.height,0,ne,Ft,re.data)}}else{ae?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,ne,Ft,Ht[ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Kt,ne,Ft,Ht[ct]);for(let zt=0;zt<et.length;zt++){let Pt=et[zt];ae?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,ne,Ft,Pt.image[ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,Kt,ne,Ft,Pt.image[ct])}}}m(C)&&p(r.TEXTURE_CUBE_MAP),at.__version=dt.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function Nt(z,C,j,rt,dt,at){let Wt=s.convert(j.format,j.colorSpace),Ct=s.convert(j.type),Ut=v(j.internalFormat,Wt,Ct,j.colorSpace),ge=i.get(C),Mt=i.get(j);if(Mt.__renderTarget=C,!ge.__hasExternalTextures){let Ht=Math.max(1,C.width>>at),Jt=Math.max(1,C.height>>at);dt===r.TEXTURE_3D||dt===r.TEXTURE_2D_ARRAY?e.texImage3D(dt,at,Ut,Ht,Jt,C.depth,0,Wt,Ct,null):e.texImage2D(dt,at,Ut,Ht,Jt,0,Wt,Ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,z),Rt(C)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,rt,dt,Mt.__webglTexture,0,gt(C)):(dt===r.TEXTURE_2D||dt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,rt,dt,Mt.__webglTexture,at),e.bindFramebuffer(r.FRAMEBUFFER,null)}function mt(z,C,j){if(r.bindRenderbuffer(r.RENDERBUFFER,z),C.depthBuffer){let rt=C.depthTexture,dt=rt&&rt.isDepthTexture?rt.type:null,at=y(C.stencilBuffer,dt),Wt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ct=gt(C);Rt(C)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ct,at,C.width,C.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,at,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,at,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Wt,r.RENDERBUFFER,z)}else{let rt=C.textures;for(let dt=0;dt<rt.length;dt++){let at=rt[dt],Wt=s.convert(at.format,at.colorSpace),Ct=s.convert(at.type),Ut=v(at.internalFormat,Wt,Ct,at.colorSpace),ge=gt(C);j&&Rt(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,Ut,C.width,C.height):Rt(C)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ge,Ut,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,Ut,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Yt(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=i.get(C.depthTexture);rt.__renderTarget=C,(!rt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),tt(C.depthTexture,0);let dt=rt.__webglTexture,at=gt(C);if(C.depthTexture.format===Zs)Rt(C)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,dt,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,dt,0);else if(C.depthTexture.format===ir)Rt(C)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,dt,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function ie(z){let C=i.get(z),j=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let rt=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),rt){let dt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,rt.removeEventListener("dispose",dt)};rt.addEventListener("dispose",dt),C.__depthDisposeCallback=dt}C.__boundDepthTexture=rt}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Yt(C.__webglFramebuffer,z)}else if(j){C.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[rt]),C.__webglDepthbuffer[rt]===void 0)C.__webglDepthbuffer[rt]=r.createRenderbuffer(),mt(C.__webglDepthbuffer[rt],z,!1);else{let dt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=C.__webglDepthbuffer[rt];r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,at)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),mt(C.__webglDepthbuffer,z,!1);else{let rt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,dt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Qt(z,C,j){let rt=i.get(z);C!==void 0&&Nt(rt.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&ie(z)}function ve(z){let C=z.texture,j=i.get(z),rt=i.get(C);z.addEventListener("dispose",R);let dt=z.textures,at=z.isWebGLCubeRenderTarget===!0,Wt=dt.length>1;if(Wt||(rt.__webglTexture===void 0&&(rt.__webglTexture=r.createTexture()),rt.__version=C.version,o.memory.textures++),at){j.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[Ct]=[];for(let Ut=0;Ut<C.mipmaps.length;Ut++)j.__webglFramebuffer[Ct][Ut]=r.createFramebuffer()}else j.__webglFramebuffer[Ct]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let Ct=0;Ct<C.mipmaps.length;Ct++)j.__webglFramebuffer[Ct]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(Wt)for(let Ct=0,Ut=dt.length;Ct<Ut;Ct++){let ge=i.get(dt[Ct]);ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture(),o.memory.textures++)}if(z.samples>0&&Rt(z)===!1){j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Ct=0;Ct<dt.length;Ct++){let Ut=dt[Ct];j.__webglColorRenderbuffer[Ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[Ct]);let ge=s.convert(Ut.format,Ut.colorSpace),Mt=s.convert(Ut.type),Ht=v(Ut.internalFormat,ge,Mt,Ut.colorSpace,z.isXRRenderTarget===!0),Jt=gt(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt,Ht,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,j.__webglColorRenderbuffer[Ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),mt(j.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(at){e.bindTexture(r.TEXTURE_CUBE_MAP,rt.__webglTexture),Vt(r.TEXTURE_CUBE_MAP,C);for(let Ct=0;Ct<6;Ct++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ut=0;Ut<C.mipmaps.length;Ut++)Nt(j.__webglFramebuffer[Ct][Ut],z,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut);else Nt(j.__webglFramebuffer[Ct],z,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);m(C)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let Ct=0,Ut=dt.length;Ct<Ut;Ct++){let ge=dt[Ct],Mt=i.get(ge);e.bindTexture(r.TEXTURE_2D,Mt.__webglTexture),Vt(r.TEXTURE_2D,ge),Nt(j.__webglFramebuffer,z,ge,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,0),m(ge)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let Ct=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Ct=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Ct,rt.__webglTexture),Vt(Ct,C),C.mipmaps&&C.mipmaps.length>0)for(let Ut=0;Ut<C.mipmaps.length;Ut++)Nt(j.__webglFramebuffer[Ut],z,C,r.COLOR_ATTACHMENT0,Ct,Ut);else Nt(j.__webglFramebuffer,z,C,r.COLOR_ATTACHMENT0,Ct,0);m(C)&&p(Ct),e.unbindTexture()}z.depthBuffer&&ie(z)}function ft(z){let C=z.textures;for(let j=0,rt=C.length;j<rt;j++){let dt=C[j];if(m(dt)){let at=M(z),Wt=i.get(dt).__webglTexture;e.bindTexture(at,Wt),p(at),e.unbindTexture()}}}let _t=[],N=[];function Bt(z){if(z.samples>0){if(Rt(z)===!1){let C=z.textures,j=z.width,rt=z.height,dt=r.COLOR_BUFFER_BIT,at=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Wt=i.get(z),Ct=C.length>1;if(Ct)for(let Ut=0;Ut<C.length;Ut++)e.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ut=0;Ut<C.length;Ut++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(dt|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(dt|=r.STENCIL_BUFFER_BIT)),Ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ut]);let ge=i.get(C[Ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ge,0)}r.blitFramebuffer(0,0,j,rt,0,0,j,rt,dt,r.NEAREST),a===!0&&(_t.length=0,N.length=0,_t.push(r.COLOR_ATTACHMENT0+Ut),z.depthBuffer&&z.resolveDepthBuffer===!1&&(_t.push(at),N.push(at),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ct)for(let Ut=0;Ut<C.length;Ut++){e.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ut]);let ge=i.get(C[Ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,ge,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&a){let C=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function gt(z){return Math.min(n.maxSamples,z.samples)}function Rt(z){let C=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Et(z){let C=o.render.frame;h.get(z)!==C&&(h.set(z,C),z.update())}function Dt(z,C){let j=z.colorSpace,rt=z.format,dt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||j!==cr&&j!==Bn&&(ye.getTransfer(j)===Ee?(rt!==Qi||dt!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function kt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=V,this.setTexture2D=tt,this.setTexture2DArray=K,this.setTexture3D=ot,this.setTextureCube=Q,this.rebindTextures=Qt,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Rt}function _v(r,t){function e(i,n=Bn){let s,o=ye.getTransfer(n);if(i===En)return r.UNSIGNED_BYTE;if(i===Hc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Gc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Lf)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Pf)return r.BYTE;if(i===If)return r.SHORT;if(i===qr)return r.UNSIGNED_SHORT;if(i===Oc)return r.INT;if(i===ls)return r.UNSIGNED_INT;if(i===on)return r.FLOAT;if(i===Fi)return r.HALF_FLOAT;if(i===zf)return r.ALPHA;if(i===Df)return r.RGB;if(i===Qi)return r.RGBA;if(i===kf)return r.LUMINANCE;if(i===Uf)return r.LUMINANCE_ALPHA;if(i===Zs)return r.DEPTH_COMPONENT;if(i===ir)return r.DEPTH_STENCIL;if(i===Vc)return r.RED;if(i===Wc)return r.RED_INTEGER;if(i===Nf)return r.RG;if(i===Xc)return r.RG_INTEGER;if(i===Yc)return r.RGBA_INTEGER;if(i===ta||i===ea||i===ia||i===na)if(o===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ta)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ta)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vh||i===yh||i===Mh||i===_h)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===vh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_h)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bh||i===Sh||i===wh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bh||i===Sh)return o===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Eh||i===Th||i===Ah||i===Rh||i===Ch||i===Ph||i===Ih||i===Lh||i===zh||i===Dh||i===kh||i===Uh||i===Nh||i===Bh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Eh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Th)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ah)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ch)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ph)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ih)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sa||i===Fh||i===Oh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===sa)return o===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bf||i===Hh||i===Gh||i===Vh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===sa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var rc=class extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xe=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},bv={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return l!==null&&(l.visible=n!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new Ai,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new We({vertexShader:Sv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends Gn{constructor(t,e){super();let i=this,n=null,s=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new oc,m=e.getContextAttributes(),p=null,M=null,v=[],y=[],E=new ht,b=null,R=new mi;R.viewport=new Re;let A=new mi;A.viewport=new Re;let S=[R,A],_=new rc,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let xt=v[st];return xt===void 0&&(xt=new Vr,v[st]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(st){let xt=v[st];return xt===void 0&&(xt=new Vr,v[st]=xt),xt.getGripSpace()},this.getHand=function(st){let xt=v[st];return xt===void 0&&(xt=new Vr,v[st]=xt),xt.getHandSpace()};function B(st){let xt=y.indexOf(st.inputSource);if(xt===-1)return;let Nt=v[xt];Nt!==void 0&&(Nt.update(st.inputSource,st.frame,c||o),Nt.dispatchEvent({type:st.type,data:st.inputSource}))}function X(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",tt);for(let st=0;st<v.length;st++){let xt=y[st];xt!==null&&(y[st]=null,v[st].disconnect(xt))}L=null,V=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,n=null,M=null,me.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){s=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){l=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(st){if(n=st,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",X),n.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),n.renderState.layers===void 0){let xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,xt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new hi(d.framebufferWidth,d.framebufferHeight,{format:Qi,type:En,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let xt=null,Nt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?ir:Zs,Nt=m.stencil?er:ls);let Yt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};u=new XRWebGLBinding(n,e),f=u.createProjectionLayer(Yt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new hi(f.textureWidth,f.textureHeight,{format:Qi,type:En,depthTexture:new ma(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await n.requestReferenceSpace(l),me.setContext(n),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt(st){for(let xt=0;xt<st.removed.length;xt++){let Nt=st.removed[xt],mt=y.indexOf(Nt);mt>=0&&(y[mt]=null,v[mt].disconnect(Nt))}for(let xt=0;xt<st.added.length;xt++){let Nt=st.added[xt],mt=y.indexOf(Nt);if(mt===-1){for(let ie=0;ie<v.length;ie++)if(ie>=y.length){y.push(Nt),mt=ie;break}else if(y[ie]===null){y[ie]=Nt,mt=ie;break}if(mt===-1)break}let Yt=v[mt];Yt&&Yt.connect(Nt)}}let K=new k,ot=new k;function Q(st,xt,Nt){K.setFromMatrixPosition(xt.matrixWorld),ot.setFromMatrixPosition(Nt.matrixWorld);let mt=K.distanceTo(ot),Yt=xt.projectionMatrix.elements,ie=Nt.projectionMatrix.elements,Qt=Yt[14]/(Yt[10]-1),ve=Yt[14]/(Yt[10]+1),ft=(Yt[9]+1)/Yt[5],_t=(Yt[9]-1)/Yt[5],N=(Yt[8]-1)/Yt[0],Bt=(ie[8]+1)/ie[0],gt=Qt*N,Rt=Qt*Bt,Et=mt/(-N+Bt),Dt=Et*-N;if(xt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Dt),st.translateZ(Et),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Yt[10]===-1)st.projectionMatrix.copy(xt.projectionMatrix),st.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let kt=Qt+Et,z=ve+Et,C=gt-Dt,j=Rt+(mt-Dt),rt=ft*ve/z*kt,dt=_t*ve/z*kt;st.projectionMatrix.makePerspective(C,j,rt,dt,kt,z),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function yt(st,xt){xt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(xt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(n===null)return;let xt=st.near,Nt=st.far;x.texture!==null&&(x.depthNear>0&&(xt=x.depthNear),x.depthFar>0&&(Nt=x.depthFar)),_.near=A.near=R.near=xt,_.far=A.far=R.far=Nt,(L!==_.near||V!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),L=_.near,V=_.far),R.layers.mask=st.layers.mask|2,A.layers.mask=st.layers.mask|4,_.layers.mask=R.layers.mask|A.layers.mask;let mt=st.parent,Yt=_.cameras;yt(_,mt);for(let ie=0;ie<Yt.length;ie++)yt(Yt[ie],mt);Yt.length===2?Q(_,R,A):_.projectionMatrix.copy(R.projectionMatrix),wt(st,_,mt)};function wt(st,xt,Nt){Nt===null?st.matrix.copy(xt.matrixWorld):(st.matrix.copy(Nt.matrixWorld),st.matrix.invert(),st.matrix.multiply(xt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(xt.projectionMatrix),st.projectionMatrixInverse.copy(xt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Zr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return a},this.setFoveation=function(st){a=st,f!==null&&(f.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Tt=null;function Vt(st,xt){if(h=xt.getViewerPose(c||o),g=xt,h!==null){let Nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let mt=!1;Nt.length!==_.cameras.length&&(_.cameras.length=0,mt=!0);for(let ie=0;ie<Nt.length;ie++){let Qt=Nt[ie],ve=null;if(d!==null)ve=d.getViewport(Qt);else{let _t=u.getViewSubImage(f,Qt);ve=_t.viewport,ie===0&&(t.setRenderTargetTextures(M,_t.colorTexture,f.ignoreDepthValues?void 0:_t.depthStencilTexture),t.setRenderTarget(M))}let ft=S[ie];ft===void 0&&(ft=new mi,ft.layers.enable(ie),ft.viewport=new Re,S[ie]=ft),ft.matrix.fromArray(Qt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Qt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ve.x,ve.y,ve.width,ve.height),ie===0&&(_.matrix.copy(ft.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),mt===!0&&_.cameras.push(ft)}let Yt=n.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){let ie=u.getDepthInformation(Nt[0]);ie&&ie.isValid&&ie.texture&&x.init(t,ie,n.renderState)}}for(let Nt=0;Nt<v.length;Nt++){let mt=y[Nt],Yt=v[Nt];mt!==null&&Yt!==void 0&&Yt.update(mt,xt,c||o)}Tt&&Tt(st,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),g=null}let me=new Vf;me.setAnimationLoop(Vt),this.setAnimationLoop=function(st){Tt=st},this.dispose=function(){}}},is=new Ci,Ev=new ue;function Tv(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gf(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?a(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ri&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ri&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,y=M.envMapRotation;v&&(m.envMap.value=v,is.copy(y),is.x*=-1,is.y*=-1,is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(is)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function a(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ri&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Av(r,t,e,i){let n={},s={},o=[],l=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function a(M,v){let y=v.program;i.uniformBlockBinding(M,y)}function c(M,v){let y=n[M.id];y===void 0&&(g(M),y=h(M),n[M.id]=y,M.addEventListener("dispose",m));let E=v.program;i.updateUBOMapping(M,E);let b=t.render.frame;s[M.id]!==b&&(f(M),s[M.id]=b)}function h(M){let v=u();M.__bindingPointIndex=v;let y=r.createBuffer(),E=M.__size,b=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,E,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y}function u(){for(let M=0;M<l;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=n[M.id],y=M.uniforms,E=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let b=0,R=y.length;b<R;b++){let A=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,_=A.length;S<_;S++){let L=A[S];if(d(L,b,S,E)===!0){let V=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],X=0;for(let tt=0;tt<B.length;tt++){let K=B[tt],ot=x(K);typeof K=="number"||typeof K=="boolean"?(L.__data[0]=K,r.bufferSubData(r.UNIFORM_BUFFER,V+X,L.__data)):K.isMatrix3?(L.__data[0]=K.elements[0],L.__data[1]=K.elements[1],L.__data[2]=K.elements[2],L.__data[3]=0,L.__data[4]=K.elements[3],L.__data[5]=K.elements[4],L.__data[6]=K.elements[5],L.__data[7]=0,L.__data[8]=K.elements[6],L.__data[9]=K.elements[7],L.__data[10]=K.elements[8],L.__data[11]=0):(K.toArray(L.__data,X),X+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(M,v,y,E){let b=M.value,R=v+"_"+y;if(E[R]===void 0)return typeof b=="number"||typeof b=="boolean"?E[R]=b:E[R]=b.clone(),!0;{let A=E[R];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return E[R]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(M){let v=M.uniforms,y=0,E=16;for(let R=0,A=v.length;R<A;R++){let S=Array.isArray(v[R])?v[R]:[v[R]];for(let _=0,L=S.length;_<L;_++){let V=S[_],B=Array.isArray(V.value)?V.value:[V.value];for(let X=0,tt=B.length;X<tt;X++){let K=B[X],ot=x(K),Q=y%E,yt=Q%ot.boundary,wt=Q+yt;y+=yt,wt!==0&&E-wt<ot.storage&&(y+=E-wt),V.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=ot.storage}}}let b=y%E;return b>0&&(y+=E-b),M.__size=y,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function p(){for(let M in n)r.deleteBuffer(n[M]);o=[],n={},s={}}return{bind:a,update:c,dispose:p}}var ga=class{constructor(t={}){let{canvas:e=Lp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=On,this.toneMappingExposure=1;let y=this,E=!1,b=0,R=0,A=null,S=-1,_=null,L=new Re,V=new Re,B=null,X=new St(0),tt=0,K=e.width,ot=e.height,Q=1,yt=null,wt=null,Tt=new Re(0,0,K,ot),Vt=new Re(0,0,K,ot),me=!1,st=new Jr,xt=!1,Nt=!1,mt=new ue,Yt=new ue,ie=new k,Qt=new Re,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function _t(){return A===null?Q:1}let N=i;function Bt(I,q){return e.getContext(I,q)}try{let I={alpha:!0,depth:n,stencil:s,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),N===null){let q="webgl2";if(N=Bt(q,I),N===null)throw Bt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let gt,Rt,Et,Dt,kt,z,C,j,rt,dt,at,Wt,Ct,Ut,ge,Mt,Ht,Jt,ne,Ft,Kt,ae,Ae,Y;function Lt(){gt=new Vg(N),gt.init(),ae=new _v(N,gt),Rt=new Ng(N,gt,t,ae),Et=new vv(N,gt),Rt.reverseDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),Dt=new Yg(N),kt=new rv,z=new Mv(N,gt,Et,kt,Rt,ae,Dt),C=new Fg(y),j=new Gg(y),rt=new Qp(N),Ae=new kg(N,rt),dt=new Wg(N,rt,Dt,Ae),at=new Zg(N,dt,rt,Dt),ne=new qg(N,Rt,z),Mt=new Bg(kt),Wt=new sv(y,C,j,gt,Rt,Ae,Mt),Ct=new Tv(y,kt),Ut=new av,ge=new dv(gt),Jt=new Dg(y,C,j,Et,at,d,a),Ht=new gv(y,at,Rt),Y=new Av(N,Dt,Rt,Et),Ft=new Ug(N,gt,Dt),Kt=new Xg(N,gt,Dt),Dt.programs=Wt.programs,y.capabilities=Rt,y.extensions=gt,y.properties=kt,y.renderLists=Ut,y.shadowMap=Ht,y.state=Et,y.info=Dt}Lt();let et=new ac(y,N);this.xr=et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let I=gt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=gt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(I){I!==void 0&&(Q=I,this.setSize(K,ot,!1))},this.getSize=function(I){return I.set(K,ot)},this.setSize=function(I,q,w=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=I,ot=q,e.width=Math.floor(I*Q),e.height=Math.floor(q*Q),w===!0&&(e.style.width=I+"px",e.style.height=q+"px"),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(K*Q,ot*Q).floor()},this.setDrawingBufferSize=function(I,q,w){K=I,ot=q,Q=w,e.width=Math.floor(I*w),e.height=Math.floor(q*w),this.setViewport(0,0,I,q)},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(Tt)},this.setViewport=function(I,q,w,P){I.isVector4?Tt.set(I.x,I.y,I.z,I.w):Tt.set(I,q,w,P),Et.viewport(L.copy(Tt).multiplyScalar(Q).round())},this.getScissor=function(I){return I.copy(Vt)},this.setScissor=function(I,q,w,P){I.isVector4?Vt.set(I.x,I.y,I.z,I.w):Vt.set(I,q,w,P),Et.scissor(V.copy(Vt).multiplyScalar(Q).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(I){Et.setScissorTest(me=I)},this.setOpaqueSort=function(I){yt=I},this.setTransparentSort=function(I){wt=I},this.getClearColor=function(I){return I.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(I=!0,q=!0,w=!0){let P=0;if(I){let T=!1;if(A!==null){let D=A.texture.format;T=D===Yc||D===Xc||D===Wc}if(T){let D=A.texture.type,U=D===En||D===ls||D===qr||D===er||D===Hc||D===Gc,H=Jt.getClearColor(),O=Jt.getClearAlpha(),G=H.r,nt=H.g,it=H.b;U?(g[0]=G,g[1]=nt,g[2]=it,g[3]=O,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=G,x[1]=nt,x[2]=it,x[3]=O,N.clearBufferiv(N.COLOR,0,x))}else P|=N.COLOR_BUFFER_BIT}q&&(P|=N.DEPTH_BUFFER_BIT),w&&(P|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Ut.dispose(),ge.dispose(),kt.dispose(),C.dispose(),j.dispose(),at.dispose(),Ae.dispose(),Y.dispose(),Wt.dispose(),et.dispose(),et.removeEventListener("sessionstart",Ei),et.removeEventListener("sessionend",mn),Ti.stop()};function ct(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let I=Dt.autoReset,q=Ht.enabled,w=Ht.autoUpdate,P=Ht.needsUpdate,T=Ht.type;Lt(),Dt.autoReset=I,Ht.enabled=q,Ht.autoUpdate=w,Ht.needsUpdate=P,Ht.type=T}function Pt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function re(I){let q=I.target;q.removeEventListener("dispose",re),Ne(q)}function Ne(I){ii(I),kt.remove(I)}function ii(I){let q=kt.get(I).programs;q!==void 0&&(q.forEach(function(w){Wt.releaseProgram(w)}),I.isShaderMaterial&&Wt.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,w,P,T,D){q===null&&(q=ve);let U=T.isMesh&&T.matrixWorld.determinant()<0,H=Mo(I,q,w,P,T);Et.setMaterial(P,U);let O=w.index,G=1;if(P.wireframe===!0){if(O=dt.getWireframeAttribute(w),O===void 0)return;G=2}let nt=w.drawRange,it=w.attributes.position,F=nt.start*G,W=(nt.start+nt.count)*G;D!==null&&(F=Math.max(F,D.start*G),W=Math.min(W,(D.start+D.count)*G)),O!==null?(F=Math.max(F,0),W=Math.min(W,O.count)):it!=null&&(F=Math.max(F,0),W=Math.min(W,it.count));let Z=W-F;if(Z<0||Z===1/0)return;Ae.setup(T,P,H,w,O);let lt,vt=Ft;if(O!==null&&(lt=rt.get(O),vt=Kt,vt.setIndex(lt)),T.isMesh)P.wireframe===!0?(Et.setLineWidth(P.wireframeLinewidth*_t()),vt.setMode(N.LINES)):vt.setMode(N.TRIANGLES);else if(T.isLine){let pt=P.linewidth;pt===void 0&&(pt=1),Et.setLineWidth(pt*_t()),T.isLineSegments?vt.setMode(N.LINES):T.isLineLoop?vt.setMode(N.LINE_LOOP):vt.setMode(N.LINE_STRIP)}else T.isPoints?vt.setMode(N.POINTS):T.isSprite&&vt.setMode(N.TRIANGLES);if(T.isBatchedMesh)if(T._multiDrawInstances!==null)vt.renderMultiDrawInstances(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount,T._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))vt.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else{let pt=T._multiDrawStarts,Gt=T._multiDrawCounts,Ot=T._multiDrawCount,_e=O?rt.get(O).bytesPerElement:1,Ve=kt.get(P).currentProgram.getUniforms();for(let se=0;se<Ot;se++)Ve.setValue(N,"_gl_DrawID",se),vt.render(pt[se]/_e,Gt[se])}else if(T.isInstancedMesh)vt.renderInstances(F,Z,T.count);else if(w.isInstancedBufferGeometry){let pt=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,Gt=Math.min(w.instanceCount,pt);vt.renderInstances(F,Z,Gt)}else vt.render(F,Z)};function Me(I,q,w){I.transparent===!0&&I.side===Ue&&I.forceSinglePass===!1?(I.side=ri,I.needsUpdate=!0,In(I,q,w),I.side=Hn,I.needsUpdate=!0,In(I,q,w),I.side=Ue):In(I,q,w)}this.compile=function(I,q,w=null){w===null&&(w=I),p=ge.get(w),p.init(q),v.push(p),w.traverseVisible(function(T){T.isLight&&T.layers.test(q.layers)&&(p.pushLight(T),T.castShadow&&p.pushShadow(T))}),I!==w&&I.traverseVisible(function(T){T.isLight&&T.layers.test(q.layers)&&(p.pushLight(T),T.castShadow&&p.pushShadow(T))}),p.setupLights();let P=new Set;return I.traverse(function(T){if(!(T.isMesh||T.isPoints||T.isLine||T.isSprite))return;let D=T.material;if(D)if(Array.isArray(D))for(let U=0;U<D.length;U++){let H=D[U];Me(H,w,T),P.add(H)}else Me(D,w,T),P.add(D)}),v.pop(),p=null,P},this.compileAsync=function(I,q,w=null){let P=this.compile(I,q,w);return new Promise(T=>{function D(){if(P.forEach(function(U){kt.get(U).currentProgram.isReady()&&P.delete(U)}),P.size===0){T(I);return}setTimeout(D,10)}gt.get("KHR_parallel_shader_compile")!==null?D():setTimeout(D,10)})};let yi=null;function wi(I){yi&&yi(I)}function Ei(){Ti.stop()}function mn(){Ti.start()}let Ti=new Vf;Ti.setAnimationLoop(wi),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(I){yi=I,et.setAnimationLoop(I),I===null?Ti.stop():Ti.start()},et.addEventListener("sessionstart",Ei),et.addEventListener("sessionend",mn),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(q),q=et.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,q,A),p=ge.get(I,v.length),p.init(q),v.push(p),Yt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),st.setFromProjectionMatrix(Yt),Nt=this.localClippingEnabled,xt=Mt.init(this.clippingPlanes,Nt),m=Ut.get(I,M.length),m.init(),M.push(m),et.enabled===!0&&et.isPresenting===!0){let D=y.xr.getDepthSensingMesh();D!==null&&nn(D,q,-1/0,y.sortObjects)}nn(I,q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(yt,wt),ft=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ft&&Jt.addToRenderList(m,I),this.info.render.frame++,xt===!0&&Mt.beginShadows();let w=p.state.shadowsArray;Ht.render(w,I,q),xt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let P=m.opaque,T=m.transmissive;if(p.setupLights(),q.isArrayCamera){let D=q.cameras;if(T.length>0)for(let U=0,H=D.length;U<H;U++){let O=D[U];ws(P,T,I,O)}ft&&Jt.render(I);for(let U=0,H=D.length;U<H;U++){let O=D[U];wr(m,I,O,O.viewport)}}else T.length>0&&ws(P,T,I,q),ft&&Jt.render(I),wr(m,I,q);A!==null&&(z.updateMultisampleRenderTarget(A),z.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(y,I,q),Ae.resetDefaultState(),S=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],xt===!0&&Mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function nn(I,q,w,P){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)w=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||st.intersectsSprite(I)){P&&Qt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Yt);let U=at.update(I),H=I.material;H.visible&&m.push(I,U,H,w,Qt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||st.intersectsObject(I))){let U=at.update(I),H=I.material;if(P&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Qt.copy(I.boundingSphere.center)):(U.boundingSphere===null&&U.computeBoundingSphere(),Qt.copy(U.boundingSphere.center)),Qt.applyMatrix4(I.matrixWorld).applyMatrix4(Yt)),Array.isArray(H)){let O=U.groups;for(let G=0,nt=O.length;G<nt;G++){let it=O[G],F=H[it.materialIndex];F&&F.visible&&m.push(I,U,F,w,Qt.z,it)}}else H.visible&&m.push(I,U,H,w,Qt.z,null)}}let D=I.children;for(let U=0,H=D.length;U<H;U++)nn(D[U],q,w,P)}function wr(I,q,w,P){let T=I.opaque,D=I.transmissive,U=I.transparent;p.setupLightsView(w),xt===!0&&Mt.setGlobalState(y.clippingPlanes,w),P&&Et.viewport(L.copy(P)),T.length>0&&$n(T,q,w),D.length>0&&$n(D,q,w),U.length>0&&$n(U,q,w),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ws(I,q,w,P){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[P.id]===void 0&&(p.state.transmissionRenderTarget[P.id]=new hi(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Fi:En,minFilter:as,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let D=p.state.transmissionRenderTarget[P.id],U=P.viewport||L;D.setSize(U.z,U.w);let H=y.getRenderTarget();y.setRenderTarget(D),y.getClearColor(X),tt=y.getClearAlpha(),tt<1&&y.setClearColor(16777215,.5),y.clear(),ft&&Jt.render(w);let O=y.toneMapping;y.toneMapping=On;let G=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),p.setupLightsView(P),xt===!0&&Mt.setGlobalState(y.clippingPlanes,P),$n(I,w,P),z.updateMultisampleRenderTarget(D),z.updateRenderTargetMipmap(D),gt.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let it=0,F=q.length;it<F;it++){let W=q[it],Z=W.object,lt=W.geometry,vt=W.material,pt=W.group;if(vt.side===Ue&&Z.layers.test(P.layers)){let Gt=vt.side;vt.side=ri,vt.needsUpdate=!0,Es(Z,w,P,lt,vt,pt),vt.side=Gt,vt.needsUpdate=!0,nt=!0}}nt===!0&&(z.updateMultisampleRenderTarget(D),z.updateRenderTargetMipmap(D))}y.setRenderTarget(H),y.setClearColor(X,tt),G!==void 0&&(P.viewport=G),y.toneMapping=O}function $n(I,q,w){let P=q.isScene===!0?q.overrideMaterial:null;for(let T=0,D=I.length;T<D;T++){let U=I[T],H=U.object,O=U.geometry,G=P===null?U.material:P,nt=U.group;H.layers.test(w.layers)&&Es(H,q,w,O,G,nt)}}function Es(I,q,w,P,T,D){I.onBeforeRender(y,q,w,P,T,D),I.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),T.onBeforeRender(y,q,w,P,I,D),T.transparent===!0&&T.side===Ue&&T.forceSinglePass===!1?(T.side=ri,T.needsUpdate=!0,y.renderBufferDirect(w,q,P,T,I,D),T.side=Hn,T.needsUpdate=!0,y.renderBufferDirect(w,q,P,T,I,D),T.side=Ue):y.renderBufferDirect(w,q,P,T,I,D),I.onAfterRender(y,q,w,P,T,D)}function In(I,q,w){q.isScene!==!0&&(q=ve);let P=kt.get(I),T=p.state.lights,D=p.state.shadowsArray,U=T.state.version,H=Wt.getParameters(I,T.state,D,q,w),O=Wt.getProgramCacheKey(H),G=P.programs;P.environment=I.isMeshStandardMaterial?q.environment:null,P.fog=q.fog,P.envMap=(I.isMeshStandardMaterial?j:C).get(I.envMap||P.environment),P.envMapRotation=P.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,G===void 0&&(I.addEventListener("dispose",re),G=new Map,P.programs=G);let nt=G.get(O);if(nt!==void 0){if(P.currentProgram===nt&&P.lightsStateVersion===U)return Tr(I,H),nt}else H.uniforms=Wt.getUniforms(I),I.onBeforeCompile(H,y),nt=Wt.acquireProgram(H,O),G.set(O,nt),P.uniforms=H.uniforms;let it=P.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(it.clippingPlanes=Mt.uniform),Tr(I,H),P.needsLights=Ar(I),P.lightsStateVersion=U,P.needsLights&&(it.ambientLightColor.value=T.state.ambient,it.lightProbe.value=T.state.probe,it.directionalLights.value=T.state.directional,it.directionalLightShadows.value=T.state.directionalShadow,it.spotLights.value=T.state.spot,it.spotLightShadows.value=T.state.spotShadow,it.rectAreaLights.value=T.state.rectArea,it.ltc_1.value=T.state.rectAreaLTC1,it.ltc_2.value=T.state.rectAreaLTC2,it.pointLights.value=T.state.point,it.pointLightShadows.value=T.state.pointShadow,it.hemisphereLights.value=T.state.hemi,it.directionalShadowMap.value=T.state.directionalShadowMap,it.directionalShadowMatrix.value=T.state.directionalShadowMatrix,it.spotShadowMap.value=T.state.spotShadowMap,it.spotLightMatrix.value=T.state.spotLightMatrix,it.spotLightMap.value=T.state.spotLightMap,it.pointShadowMap.value=T.state.pointShadowMap,it.pointShadowMatrix.value=T.state.pointShadowMatrix),P.currentProgram=nt,P.uniformsList=null,nt}function Er(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=Js.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function Tr(I,q){let w=kt.get(I);w.outputColorSpace=q.outputColorSpace,w.batching=q.batching,w.batchingColor=q.batchingColor,w.instancing=q.instancing,w.instancingColor=q.instancingColor,w.instancingMorph=q.instancingMorph,w.skinning=q.skinning,w.morphTargets=q.morphTargets,w.morphNormals=q.morphNormals,w.morphColors=q.morphColors,w.morphTargetsCount=q.morphTargetsCount,w.numClippingPlanes=q.numClippingPlanes,w.numIntersection=q.numClipIntersection,w.vertexAlphas=q.vertexAlphas,w.vertexTangents=q.vertexTangents,w.toneMapping=q.toneMapping}function Mo(I,q,w,P,T){q.isScene!==!0&&(q=ve),z.resetTextureUnits();let D=q.fog,U=P.isMeshStandardMaterial?q.environment:null,H=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:cr,O=(P.isMeshStandardMaterial?j:C).get(P.envMap||U),G=P.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,nt=!!w.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),it=!!w.morphAttributes.position,F=!!w.morphAttributes.normal,W=!!w.morphAttributes.color,Z=On;P.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Z=y.toneMapping);let lt=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,vt=lt!==void 0?lt.length:0,pt=kt.get(P),Gt=p.state.lights;if(xt===!0&&(Nt===!0||I!==_)){let ze=I===_&&P.id===S;Mt.setState(P,I,ze)}let Ot=!1;P.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==Gt.state.version||pt.outputColorSpace!==H||T.isBatchedMesh&&pt.batching===!1||!T.isBatchedMesh&&pt.batching===!0||T.isBatchedMesh&&pt.batchingColor===!0&&T.colorTexture===null||T.isBatchedMesh&&pt.batchingColor===!1&&T.colorTexture!==null||T.isInstancedMesh&&pt.instancing===!1||!T.isInstancedMesh&&pt.instancing===!0||T.isSkinnedMesh&&pt.skinning===!1||!T.isSkinnedMesh&&pt.skinning===!0||T.isInstancedMesh&&pt.instancingColor===!0&&T.instanceColor===null||T.isInstancedMesh&&pt.instancingColor===!1&&T.instanceColor!==null||T.isInstancedMesh&&pt.instancingMorph===!0&&T.morphTexture===null||T.isInstancedMesh&&pt.instancingMorph===!1&&T.morphTexture!==null||pt.envMap!==O||P.fog===!0&&pt.fog!==D||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Mt.numPlanes||pt.numIntersection!==Mt.numIntersection)||pt.vertexAlphas!==G||pt.vertexTangents!==nt||pt.morphTargets!==it||pt.morphNormals!==F||pt.morphColors!==W||pt.toneMapping!==Z||pt.morphTargetsCount!==vt)&&(Ot=!0):(Ot=!0,pt.__version=P.version);let _e=pt.currentProgram;Ot===!0&&(_e=In(P,q,T));let Ve=!1,se=!1,Le=!1,fe=_e.getUniforms(),ni=pt.uniforms;if(Et.useProgram(_e.program)&&(Ve=!0,se=!0,Le=!0),P.id!==S&&(S=P.id,se=!0),Ve||_!==I){Et.buffers.depth.getReversed()?(mt.copy(I.projectionMatrix),Dp(mt),kp(mt),fe.setValue(N,"projectionMatrix",mt)):fe.setValue(N,"projectionMatrix",I.projectionMatrix),fe.setValue(N,"viewMatrix",I.matrixWorldInverse);let Di=fe.map.cameraPosition;Di!==void 0&&Di.setValue(N,ie.setFromMatrixPosition(I.matrixWorld)),Rt.logarithmicDepthBuffer&&fe.setValue(N,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&fe.setValue(N,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,se=!0,Le=!0)}if(T.isSkinnedMesh){fe.setOptional(N,T,"bindMatrix"),fe.setOptional(N,T,"bindMatrixInverse");let ze=T.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),fe.setValue(N,"boneTexture",ze.boneTexture,z))}T.isBatchedMesh&&(fe.setOptional(N,T,"batchingTexture"),fe.setValue(N,"batchingTexture",T._matricesTexture,z),fe.setOptional(N,T,"batchingIdTexture"),fe.setValue(N,"batchingIdTexture",T._indirectTexture,z),fe.setOptional(N,T,"batchingColorTexture"),T._colorsTexture!==null&&fe.setValue(N,"batchingColorTexture",T._colorsTexture,z));let zi=w.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&ne.update(T,w,_e),(se||pt.receiveShadow!==T.receiveShadow)&&(pt.receiveShadow=T.receiveShadow,fe.setValue(N,"receiveShadow",T.receiveShadow)),P.isMeshGouraudMaterial&&P.envMap!==null&&(ni.envMap.value=O,ni.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1),P.isMeshStandardMaterial&&P.envMap===null&&q.environment!==null&&(ni.envMapIntensity.value=q.environmentIntensity),se&&(fe.setValue(N,"toneMappingExposure",y.toneMappingExposure),pt.needsLights&&wl(ni,Le),D&&P.fog===!0&&Ct.refreshFogUniforms(ni,D),Ct.refreshMaterialUniforms(ni,P,Q,ot,p.state.transmissionRenderTarget[I.id]),Js.upload(N,Er(pt),ni,z)),P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(Js.upload(N,Er(pt),ni,z),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&fe.setValue(N,"center",T.center),fe.setValue(N,"modelViewMatrix",T.modelViewMatrix),fe.setValue(N,"normalMatrix",T.normalMatrix),fe.setValue(N,"modelMatrix",T.matrixWorld),P.isShaderMaterial||P.isRawShaderMaterial){let ze=P.uniformsGroups;for(let Di=0,ki=ze.length;Di<ki;Di++){let Jn=ze[Di];Y.update(Jn,_e),Y.bind(Jn,_e)}}return _e}function wl(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function Ar(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,q,w){kt.get(I.texture).__webglTexture=q,kt.get(I.depthTexture).__webglTexture=w;let P=kt.get(I);P.__hasExternalTextures=!0,P.__autoAllocateDepthBuffer=w===void 0,P.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),P.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,q){let w=kt.get(I);w.__webglFramebuffer=q,w.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,w=0){A=I,b=q,R=w;let P=!0,T=null,D=!1,U=!1;if(I){let O=kt.get(I);if(O.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(N.FRAMEBUFFER,null),P=!1;else if(O.__webglFramebuffer===void 0)z.setupRenderTarget(I);else if(O.__hasExternalTextures)z.rebindTextures(I,kt.get(I.texture).__webglTexture,kt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let it=I.depthTexture;if(O.__boundDepthTexture!==it){if(it!==null&&kt.has(it)&&(I.width!==it.image.width||I.height!==it.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(I)}}let G=I.texture;(G.isData3DTexture||G.isDataArrayTexture||G.isCompressedArrayTexture)&&(U=!0);let nt=kt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[q])?T=nt[q][w]:T=nt[q],D=!0):I.samples>0&&z.useMultisampledRTT(I)===!1?T=kt.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?T=nt[w]:T=nt,L.copy(I.viewport),V.copy(I.scissor),B=I.scissorTest}else L.copy(Tt).multiplyScalar(Q).floor(),V.copy(Vt).multiplyScalar(Q).floor(),B=me;if(Et.bindFramebuffer(N.FRAMEBUFFER,T)&&P&&Et.drawBuffers(I,T),Et.viewport(L),Et.scissor(V),Et.setScissorTest(B),D){let O=kt.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,O.__webglTexture,w)}else if(U){let O=kt.get(I.texture),G=q||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,O.__webglTexture,w||0,G)}S=-1},this.readRenderTargetPixels=function(I,q,w,P,T,D,U){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=kt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&U!==void 0&&(H=H[U]),H){Et.bindFramebuffer(N.FRAMEBUFFER,H);try{let O=I.texture,G=O.format,nt=O.type;if(!Rt.textureFormatReadable(G)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-P&&w>=0&&w<=I.height-T&&N.readPixels(q,w,P,T,ae.convert(G),ae.convert(nt),D)}finally{let O=A!==null?kt.get(A).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,O)}}},this.readRenderTargetPixelsAsync=async function(I,q,w,P,T,D,U){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=kt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&U!==void 0&&(H=H[U]),H){let O=I.texture,G=O.format,nt=O.type;if(!Rt.textureFormatReadable(G))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=I.width-P&&w>=0&&w<=I.height-T){Et.bindFramebuffer(N.FRAMEBUFFER,H);let it=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.bufferData(N.PIXEL_PACK_BUFFER,D.byteLength,N.STREAM_READ),N.readPixels(q,w,P,T,ae.convert(G),ae.convert(nt),0);let F=A!==null?kt.get(A).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,F);let W=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await zp(N,W,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,D),N.deleteBuffer(it),N.deleteSync(W),D}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,q=null,w=0){I.isTexture!==!0&&(Fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,I=arguments[1]);let P=Math.pow(2,-w),T=Math.floor(I.image.width*P),D=Math.floor(I.image.height*P),U=q!==null?q.x:0,H=q!==null?q.y:0;z.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,w,0,0,U,H,T,D),Et.unbindTexture()},this.copyTextureToTexture=function(I,q,w=null,P=null,T=0){I.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture function signature has changed."),P=arguments[0]||null,I=arguments[1],q=arguments[2],T=arguments[3]||0,w=null);let D,U,H,O,G,nt,it,F,W,Z=I.isCompressedTexture?I.mipmaps[T]:I.image;w!==null?(D=w.max.x-w.min.x,U=w.max.y-w.min.y,H=w.isBox3?w.max.z-w.min.z:1,O=w.min.x,G=w.min.y,nt=w.isBox3?w.min.z:0):(D=Z.width,U=Z.height,H=Z.depth||1,O=0,G=0,nt=0),P!==null?(it=P.x,F=P.y,W=P.z):(it=0,F=0,W=0);let lt=ae.convert(q.format),vt=ae.convert(q.type),pt;q.isData3DTexture?(z.setTexture3D(q,0),pt=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(z.setTexture2DArray(q,0),pt=N.TEXTURE_2D_ARRAY):(z.setTexture2D(q,0),pt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);let Gt=N.getParameter(N.UNPACK_ROW_LENGTH),Ot=N.getParameter(N.UNPACK_IMAGE_HEIGHT),_e=N.getParameter(N.UNPACK_SKIP_PIXELS),Ve=N.getParameter(N.UNPACK_SKIP_ROWS),se=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Z.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Z.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,O),N.pixelStorei(N.UNPACK_SKIP_ROWS,G),N.pixelStorei(N.UNPACK_SKIP_IMAGES,nt);let Le=I.isDataArrayTexture||I.isData3DTexture,fe=q.isDataArrayTexture||q.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let ni=kt.get(I),zi=kt.get(q),ze=kt.get(ni.__renderTarget),Di=kt.get(zi.__renderTarget);Et.bindFramebuffer(N.READ_FRAMEBUFFER,ze.__webglFramebuffer),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let ki=0;ki<H;ki++)Le&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(I).__webglTexture,T,nt+ki),I.isDepthTexture?(fe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(q).__webglTexture,T,W+ki),N.blitFramebuffer(O,G,D,U,it,F,D,U,N.DEPTH_BUFFER_BIT,N.NEAREST)):fe?N.copyTexSubImage3D(pt,T,it,F,W+ki,O,G,D,U):N.copyTexSubImage2D(pt,T,it,F,W+ki,O,G,D,U);Et.bindFramebuffer(N.READ_FRAMEBUFFER,null),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fe?I.isDataTexture||I.isData3DTexture?N.texSubImage3D(pt,T,it,F,W,D,U,H,lt,vt,Z.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(pt,T,it,F,W,D,U,H,lt,Z.data):N.texSubImage3D(pt,T,it,F,W,D,U,H,lt,vt,Z):I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,T,it,F,D,U,lt,vt,Z.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,T,it,F,Z.width,Z.height,lt,Z.data):N.texSubImage2D(N.TEXTURE_2D,T,it,F,D,U,lt,vt,Z);N.pixelStorei(N.UNPACK_ROW_LENGTH,Gt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ot),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_e),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),N.pixelStorei(N.UNPACK_SKIP_IMAGES,se),T===0&&q.generateMipmaps&&N.generateMipmap(pt),Et.unbindTexture()},this.copyTextureToTexture3D=function(I,q,w=null,P=null,T=0){return I.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),w=arguments[0]||null,P=arguments[1]||null,I=arguments[2],q=arguments[3],T=arguments[4]||0),Fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,q,w,P,T)},this.initRenderTarget=function(I){kt.get(I).__webglFramebuffer===void 0&&z.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?z.setTextureCube(I,0):I.isData3DTexture?z.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?z.setTexture2DArray(I,0):z.setTexture2D(I,0),Et.unbindTexture()},this.resetState=function(){b=0,R=0,A=null,Et.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var xa=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xh,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mi=new k,Kr=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Mi.fromBufferAttribute(this,e),Mi.applyMatrix4(t),this.setXYZ(e,Mi.x,Mi.y,Mi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mi.fromBufferAttribute(this,e),Mi.applyNormalMatrix(t),this.setXYZ(e,Mi.x,Mi.y,Mi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mi.fromBufferAttribute(this,e),Mi.transformDirection(t),this.setXYZ(e,Mi.x,Mi.y,Mi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ji(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ji(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ji(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ji(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jr=class extends Vi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Os,Lr=new k,Hs=new k,Gs=new k,Vs=new ht,zr=new ht,Zf=new ue,Go=new k,Dr=new k,Vo=new k,cf=new ht,Ql=new ht,uf=new ht,ya=class extends oi{constructor(t=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new va(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Kr(i,3,0,!1)),Os.setAttribute("uv",new Kr(i,2,3,!1))}this.geometry=Os,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Zf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let o=this.center;Wo(Go.set(-.5,-.5,0),Gs,o,Hs,n,s),Wo(Dr.set(.5,-.5,0),Gs,o,Hs,n,s),Wo(Vo.set(.5,.5,0),Gs,o,Hs,n,s),cf.set(0,0),Ql.set(1,0),uf.set(1,1);let l=t.ray.intersectTriangle(Go,Dr,Vo,!1,Lr);if(l===null&&(Wo(Dr.set(-.5,.5,0),Gs,o,Hs,n,s),Ql.set(0,1),l=t.ray.intersectTriangle(Go,Vo,Dr,!1,Lr),l===null))return;let a=t.ray.origin.distanceTo(Lr);a<t.near||a>t.far||e.push({distance:a,point:Lr.clone(),uv:Fn.getInterpolation(Lr,Go,Dr,Vo,cf,Ql,uf,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Wo(r,t,e,i,n,s){Vs.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(zr.x=s*Vs.x-n*Vs.y,zr.y=n*Vs.x+s*Vs.y):zr.copy(Vs),r.copy(t),r.x+=zr.x,r.y+=zr.y,r.applyMatrix4(Zf)}var lc=class extends Ai{constructor(t=null,e=1,i=1,n,s,o,l,a,c=Bi,h=Bi,u,f){super(null,o,l,a,c,h,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends Se{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new ue,ff=new ue,Xo=[],df=new Tn,Rv=new ue,kr=new At,Ur=new An,Xe=class extends At{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Rv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ws),df.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(df)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ws),Ur.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let l=0;l<i.length;l++)i[l]=n[o+l]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ws),ff.multiplyMatrices(i,Ws),kr.matrixWorld=ff,kr.raycast(t,Xo);for(let o=0,l=Xo.length;o<l;o++){let a=Xo[o];a.instanceId=s,a.object=this,e.push(a)}Xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new lc(new Float32Array(n*this.count),n,this.count,Vc,on));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=n*t;s[a]=l,s.set(i,a+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var hs=class extends Vi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ma=new k,_a=new k,pf=new ue,Nr=new $r,Yo=new An,th=new k,mf=new k,hc=class extends oi{constructor(t=new pe,e=new hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Ma.fromBufferAttribute(e,n-1),_a.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ma.distanceTo(_a);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(n),Yo.radius+=s,t.ray.intersectsSphere(Yo)===!1)return;pf.copy(n).invert(),Nr.copy(t.ray).applyMatrix4(pf);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),M=h.getX(x+1),v=qo(this,t,Nr,a,p,M);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=qo(this,t,Nr,a,x,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=qo(this,t,Nr,a,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=qo(this,t,Nr,a,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let l=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function qo(r,t,e,i,n,s){let o=r.geometry.attributes.position;if(Ma.fromBufferAttribute(o,n),_a.fromBufferAttribute(o,s),e.distanceSqToSegment(Ma,_a,th,mf)>i)return;th.applyMatrix4(r.matrixWorld);let a=t.ray.origin.distanceTo(th);if(!(a<t.near||a>t.far))return{distance:a,point:mf.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}var gf=new k,xf=new k,ar=class extends hc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)gf.fromBufferAttribute(e,n),xf.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+gf.distanceTo(xf);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var to=class extends Vi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vf=new ue,cc=new $r,Zo=new An,$o=new k,ba=class extends oi{constructor(t=new pe,e=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(n),Zo.radius+=s,t.ray.intersectsSphere(Zo)===!1)return;vf.copy(n).invert(),cc.copy(t.ray).applyMatrix4(vf);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);$o.fromBufferAttribute(u,m),yf($o,m,a,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)$o.fromBufferAttribute(u,g),yf($o,g,a,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let l=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function yf(r,t,e,i,n,s,o){let l=cc.distanceSqToPoint(r);if(l<e){let a=new k;cc.closestPointToPoint(r,a),a.applyMatrix4(i);let c=n.ray.origin.distanceTo(a);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ci=class extends Ai{constructor(t,e,i,n,s,o,l,a,c){super(t,e,i,n,s,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let l=0,a=s-1,c;for(;l<=a;)if(n=Math.floor(l+(a-l)/2),c=i[n]-o,c<0)l=n+1;else if(c>0)a=n-1;else{a=n;break}if(n=a,i[n]===o)return n/(s-1);let h=i[n],f=i[n+1]-h,d=(o-h)/f;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),l=this.getPoint(s),a=e||(o.isVector2?new ht:new k);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new k,n=[],s=[],o=[],l=new k,a=new ue;for(let d=0;d<=t;d++){let g=d/t;n[d]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),l.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],l),o[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(n[d-1],n[d]),l.length()>Number.EPSILON){l.normalize();let g=Math.acos(Ke(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(l,g))}o[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(Ke(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(l.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(a.makeRotationAxis(n[g],d*g)),o[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},eo=class extends Wi{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new ht){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let l=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,d=c-this.aY;a=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uc=class extends eo{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let r=0,t=0,e=0,i=0;function n(s,o,l,a){r=s,t=l,e=-3*s+3*o-2*l-a,i=2*s-2*o+l+a}return{initCatmullRom:function(s,o,l,a,c){n(o,l,c*(l-s),c*(a-o))},initNonuniformCatmullRom:function(s,o,l,a,c,h,u){let f=(o-s)/c-(l-s)/(c+h)+(l-o)/h,d=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,d*=h,n(o,l,f,d)},calc:function(s){let o=s*s,l=o*s;return r+t*s+e*o+i*l}}}var Jo=new k,eh=new $c,ih=new $c,nh=new $c,fc=class extends Wi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new k){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:a===0&&l===s-1&&(l=s-2,a=1);let c,h;this.closed||l>0?c=n[(l-1)%s]:(Jo.subVectors(n[0],n[1]).add(n[0]),c=Jo);let u=n[l%s],f=n[(l+1)%s];if(this.closed||l+2<s?h=n[(l+2)%s]:(Jo.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),eh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),ih.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),nh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ih.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),nh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(eh.calc(a),ih.calc(a),nh.calc(a)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new k().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mf(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,l=r*r,a=r*l;return(2*e-2*i+s+o)*a+(-3*e+3*i-2*s-o)*l+s*r+e}function Cv(r,t){let e=1-r;return e*e*t}function Pv(r,t){return 2*(1-r)*r*t}function Iv(r,t){return r*r*t}function Wr(r,t,e,i){return Cv(r,t)+Pv(r,e)+Iv(r,i)}function Lv(r,t){let e=1-r;return e*e*e*t}function zv(r,t){let e=1-r;return 3*e*e*r*t}function Dv(r,t){return 3*(1-r)*r*r*t}function kv(r,t){return r*r*r*t}function Xr(r,t,e,i,n){return Lv(r,t)+zv(r,e)+Dv(r,i)+kv(r,n)}var Sa=class extends Wi{constructor(t=new ht,e=new ht,i=new ht,n=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ht){let i=e,n=this.v0,s=this.v1,o=this.v2,l=this.v3;return i.set(Xr(t,n.x,s.x,o.x,l.x),Xr(t,n.y,s.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dc=class extends Wi{constructor(t=new k,e=new k,i=new k,n=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new k){let i=e,n=this.v0,s=this.v1,o=this.v2,l=this.v3;return i.set(Xr(t,n.x,s.x,o.x,l.x),Xr(t,n.y,s.y,o.y,l.y),Xr(t,n.z,s.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends Wi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends Wi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Wi{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Wr(t,n.x,s.x,o.x),Wr(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mc=class extends Wi{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Wr(t,n.x,s.x,o.x),Wr(t,n.y,s.y,o.y),Wr(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),l=s-o,a=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Mf(l,a.x,c.x,h.x,u.x),Mf(l,a.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ht().fromArray(n))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:fc,CubicBezierCurve:Sa,CubicBezierCurve3:dc,EllipseCurve:eo,LineCurve:wa,LineCurve3:pc,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:mc,SplineCurve:Ta}),xc=class extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,l=this.curves[s],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new gc[n.type]().fromJSON(n))}return this}},io=class extends xc{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wa(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new Ea(this.currentPoint.clone(),new ht(t,e),new ht(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let l=new Sa(this.currentPoint.clone(),new ht(t,e),new ht(i,n),new ht(s,o));return this.curves.push(l),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ta(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,o,l,a),this}absellipse(t,e,i,n,s,o,l,a){let c=new eo(t,e,i,n,s,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},no=class r extends pe{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ke(n,0,Math.PI*2);let s=[],o=[],l=[],a=[],c=[],h=1/e,u=new k,f=new ht,d=new k,g=new k,x=new k,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case t.length-1:a.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),a.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=e;M++){let v=i+M*h*n,y=Math.sin(v),E=Math.cos(v);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*E,o.push(u.x,u.y,u.z),f.x=M/e,f.y=b/(t.length-1),l.push(f.x,f.y);let R=a[3*b+0]*y,A=a[3*b+1],S=a[3*b+0]*E;c.push(R,A,S)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let y=v+M*t.length,E=y,b=y+t.length,R=y+t.length+1,A=y+1;s.push(E,b,A),s.push(R,A,b)}this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Pi=class r extends no{constructor(t=1,e=1,i=4,n=8){let s=new io;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},Aa=class r extends pe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],l=[],a=[],c=new k,h=new ht;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ee=class r extends pe{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:a};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function M(){let y=new k,E=new k,b=0,R=(e-t)/i;for(let A=0;A<=s;A++){let S=[],_=A/s,L=_*(e-t)+t;for(let V=0;V<=n;V++){let B=V/n,X=B*a+l,tt=Math.sin(X),K=Math.cos(X);E.x=L*tt,E.y=-_*i+m,E.z=L*K,u.push(E.x,E.y,E.z),y.set(tt,R,K).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-_),S.push(g++)}x.push(S)}for(let A=0;A<n;A++)for(let S=0;S<s;S++){let _=x[S][A],L=x[S+1][A],V=x[S+1][A+1],B=x[S][A+1];(t>0||S!==0)&&(h.push(_,L,B),b+=3),(e>0||S!==s-1)&&(h.push(L,V,B),b+=3)}c.addGroup(p,b,0),p+=b}function v(y){let E=g,b=new ht,R=new k,A=0,S=y===!0?t:e,_=y===!0?1:-1;for(let V=1;V<=n;V++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let L=g;for(let V=0;V<=n;V++){let X=V/n*a+l,tt=Math.cos(X),K=Math.sin(X);R.x=S*K,R.y=m*_,R.z=S*tt,u.push(R.x,R.y,R.z),f.push(0,_,0),b.x=tt*.5+.5,b.y=K*.5*_+.5,d.push(b.x,b.y),g++}for(let V=0;V<n;V++){let B=E+V,X=L+V;y===!0?h.push(X,X+1,B):h.push(X+1,X,B),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class r extends ee{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,l=Math.PI*2){super(0,t,e,i,n,s,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vc=class r extends pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];l(n),c(i),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let v=new k,y=new k,E=new k;for(let b=0;b<e.length;b+=3)d(e[b+0],v),d(e[b+1],y),d(e[b+2],E),a(v,y,E,M)}function a(M,v,y,E){let b=E+1,R=[];for(let A=0;A<=b;A++){R[A]=[];let S=M.clone().lerp(y,A/b),_=v.clone().lerp(y,A/b),L=b-A;for(let V=0;V<=L;V++)V===0&&A===b?R[A][V]=S:R[A][V]=S.clone().lerp(_,V/L)}for(let A=0;A<b;A++)for(let S=0;S<2*(b-A)-1;S++){let _=Math.floor(S/2);S%2===0?(f(R[A][_+1]),f(R[A+1][_]),f(R[A][_])):(f(R[A][_+1]),f(R[A+1][_+1]),f(R[A+1][_]))}}function c(M){let v=new k;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(M),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function h(){let M=new k;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];let y=m(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;o.push(y,1-E)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],E=o[M+4],b=Math.max(v,y,E),R=Math.min(v,y,E);b>.9&&R<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let M=new k,v=new k,y=new k,E=new k,b=new ht,R=new ht,A=new ht;for(let S=0,_=0;S<s.length;S+=9,_+=6){M.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),b.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),E.copy(M).add(v).add(y).divideScalar(3);let L=m(E);x(b,_+0,M,L),x(R,_+2,v,L),x(A,_+4,y,L)}}function x(M,v,y,E){E<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var cs=class extends io{constructor(t){super(t),this.uuid=ln(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new io().fromJSON(n))}return this}},Uv={triangulate:function(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=$f(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let l,a,c,h,u,f,d;if(i&&(s=Hv(r,t,s,e)),r.length>80*e){l=c=r[0],a=h=r[1];for(let g=e;g<n;g+=e)u=r[g],f=r[g+1],u<l&&(l=u),f<a&&(a=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-l,h-a),d=d!==0?32767/d:0}return so(s,o,e,l,a,d,0),o}};function $f(r,t,e,i,n){let s,o;if(n===jv(r,t,e,i)>0)for(s=t;s<e;s+=i)o=_f(s,r[s],r[s+1],o);else for(s=e-i;s>=t;s-=i)o=_f(s,r[s],r[s+1],o);return o&&Ha(o,o.next)&&(oo(o),o=o.next),o}function us(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Ha(e,e.next)||Oe(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function so(r,t,e,i,n,s,o){if(!r)return;!o&&s&&Yv(r,i,n,s);let l=r,a,c;for(;r.prev!==r.next;){if(a=r.prev,c=r.next,s?Bv(r,i,n,s):Nv(r)){t.push(a.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),oo(r),r=c.next,l=c.next;continue}if(r=c,r===l){o?o===1?(r=Fv(us(r),t,e),so(r,t,e,i,n,s,2)):o===2&&Ov(r,t,e,i,n,s):so(us(r),t,e,i,n,s,1);break}}}function Nv(r){let t=r.prev,e=r,i=r.next;if(Oe(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,l=t.y,a=e.y,c=i.y,h=n<s?n<o?n:o:s<o?s:o,u=l<a?l<c?l:c:a<c?a:c,f=n>s?n>o?n:o:s>o?s:o,d=l>a?l>c?l:c:a>c?a:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ys(n,l,s,a,o,c,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bv(r,t,e,i){let n=r.prev,s=r,o=r.next;if(Oe(n,s,o)>=0)return!1;let l=n.x,a=s.x,c=o.x,h=n.y,u=s.y,f=o.y,d=l<a?l<c?l:c:a<c?a:c,g=h<u?h<f?h:f:u<f?u:f,x=l>a?l>c?l:c:a>c?a:c,m=h>u?h>f?h:f:u>f?u:f,p=yc(d,g,t,e,i),M=yc(x,m,t,e,i),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=p&&y&&y.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&Ys(l,h,a,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==n&&y!==o&&Ys(l,h,a,u,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&Ys(l,h,a,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==n&&y!==o&&Ys(l,h,a,u,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fv(r,t,e){let i=r;do{let n=i.prev,s=i.next.next;!Ha(n,s)&&Jf(n,i,i.next,s)&&ro(n,s)&&ro(s,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),oo(i),oo(i.next),i=r=s),i=i.next}while(i!==r);return us(i)}function Ov(r,t,e,i,n,s){let o=r;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&$v(o,l)){let a=Kf(o,l);o=us(o,o.next),a=us(a,a.next),so(o,t,e,i,n,s,0),so(a,t,e,i,n,s,0);return}l=l.next}o=o.next}while(o!==r)}function Hv(r,t,e,i){let n=[],s,o,l,a,c;for(s=0,o=t.length;s<o;s++)l=t[s]*i,a=s<o-1?t[s+1]*i:r.length,c=$f(r,l,a,i,!1),c===c.next&&(c.steiner=!0),n.push(Zv(c));for(n.sort(Gv),s=0;s<n.length;s++)e=Vv(n[s],e);return e}function Gv(r,t){return r.x-t.x}function Vv(r,t){let e=Wv(r,t);if(!e)return t;let i=Kf(e,r);return us(i,i.next),us(e,e.next)}function Wv(r,t){let e=t,i=-1/0,n,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,n=e.x<e.next.x?e:e.next,f===s))return n}e=e.next}while(e!==t);if(!n)return null;let l=n,a=n.x,c=n.y,h=1/0,u;e=n;do s>=e.x&&e.x>=a&&s!==e.x&&Ys(o<c?s:i,o,a,c,o<c?i:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),ro(e,r)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&Xv(n,e)))&&(n=e,h=u)),e=e.next;while(e!==l);return n}function Xv(r,t){return Oe(r.prev,r,t.prev)<0&&Oe(t.next,r,r.next)<0}function Yv(r,t,e,i){let n=r;do n.z===0&&(n.z=yc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,qv(n)}function qv(r){let t,e,i,n,s,o,l,a,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,i=e,l=0,t=0;t<c&&(l++,i=i.nextZ,!!i);t++);for(a=c;l>0||a>0&&i;)l!==0&&(a===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,l--):(n=i,i=i.nextZ,a--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;e=i}s.nextZ=null,c*=2}while(o>1);return r}function yc(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Zv(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ys(r,t,e,i,n,s,o,l){return(n-o)*(t-l)>=(r-o)*(s-l)&&(r-o)*(i-l)>=(e-o)*(t-l)&&(e-o)*(s-l)>=(n-o)*(i-l)}function $v(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Jv(r,t)&&(ro(r,t)&&ro(t,r)&&Kv(r,t)&&(Oe(r.prev,r,t.prev)||Oe(r,t.prev,t))||Ha(r,t)&&Oe(r.prev,r,r.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Ha(r,t){return r.x===t.x&&r.y===t.y}function Jf(r,t,e,i){let n=jo(Oe(r,t,e)),s=jo(Oe(r,t,i)),o=jo(Oe(e,i,r)),l=jo(Oe(e,i,t));return!!(n!==s&&o!==l||n===0&&Ko(r,e,t)||s===0&&Ko(r,i,t)||o===0&&Ko(e,r,i)||l===0&&Ko(e,t,i))}function Ko(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function jo(r){return r>0?1:r<0?-1:0}function Jv(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Jf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ro(r,t){return Oe(r.prev,r,r.next)<0?Oe(r,t,r.next)>=0&&Oe(r,r.prev,t)>=0:Oe(r,t,r.prev)<0||Oe(r,r.next,t)<0}function Kv(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function Kf(r,t){let e=new Mc(r.i,r.x,r.y),i=new Mc(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function _f(r,t,e,i){let n=new Mc(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function oo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Mc(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jv(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var Yr=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];bf(t),Sf(i,t);let o=t.length;e.forEach(bf);for(let a=0;a<e.length;a++)n.push(o),o+=e[a].length,Sf(i,e[a]);let l=Uv.triangulate(i,n);for(let a=0;a<l.length;a+=3)s.push(l.slice(a,a+3));return s}};function bf(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Sf(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var lr=class r extends pe{constructor(t=new cs([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new Xt(n,3)),this.setAttribute("uv",new Xt(s,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Qv,v,y=!1,E,b,R,A;p&&(v=p.getSpacedPoints(h),y=!0,f=!1,E=p.computeFrenetFrames(h,!1),b=new k,R=new k,A=new k),f||(m=0,d=0,g=0,x=0);let S=l.extractPoints(c),_=S.shape,L=S.holes;if(!Yr.isClockWise(_)){_=_.reverse();for(let ft=0,_t=L.length;ft<_t;ft++){let N=L[ft];Yr.isClockWise(N)&&(L[ft]=N.reverse())}}let B=Yr.triangulateShape(_,L),X=_;for(let ft=0,_t=L.length;ft<_t;ft++){let N=L[ft];_=_.concat(N)}function tt(ft,_t,N){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(_t,N)}let K=_.length,ot=B.length;function Q(ft,_t,N){let Bt,gt,Rt,Et=ft.x-_t.x,Dt=ft.y-_t.y,kt=N.x-ft.x,z=N.y-ft.y,C=Et*Et+Dt*Dt,j=Et*z-Dt*kt;if(Math.abs(j)>Number.EPSILON){let rt=Math.sqrt(C),dt=Math.sqrt(kt*kt+z*z),at=_t.x-Dt/rt,Wt=_t.y+Et/rt,Ct=N.x-z/dt,Ut=N.y+kt/dt,ge=((Ct-at)*z-(Ut-Wt)*kt)/(Et*z-Dt*kt);Bt=at+Et*ge-ft.x,gt=Wt+Dt*ge-ft.y;let Mt=Bt*Bt+gt*gt;if(Mt<=2)return new ht(Bt,gt);Rt=Math.sqrt(Mt/2)}else{let rt=!1;Et>Number.EPSILON?kt>Number.EPSILON&&(rt=!0):Et<-Number.EPSILON?kt<-Number.EPSILON&&(rt=!0):Math.sign(Dt)===Math.sign(z)&&(rt=!0),rt?(Bt=-Dt,gt=Et,Rt=Math.sqrt(C)):(Bt=Et,gt=Dt,Rt=Math.sqrt(C/2))}return new ht(Bt/Rt,gt/Rt)}let yt=[];for(let ft=0,_t=X.length,N=_t-1,Bt=ft+1;ft<_t;ft++,N++,Bt++)N===_t&&(N=0),Bt===_t&&(Bt=0),yt[ft]=Q(X[ft],X[N],X[Bt]);let wt=[],Tt,Vt=yt.concat();for(let ft=0,_t=L.length;ft<_t;ft++){let N=L[ft];Tt=[];for(let Bt=0,gt=N.length,Rt=gt-1,Et=Bt+1;Bt<gt;Bt++,Rt++,Et++)Rt===gt&&(Rt=0),Et===gt&&(Et=0),Tt[Bt]=Q(N[Bt],N[Rt],N[Et]);wt.push(Tt),Vt=Vt.concat(Tt)}for(let ft=0;ft<m;ft++){let _t=ft/m,N=d*Math.cos(_t*Math.PI/2),Bt=g*Math.sin(_t*Math.PI/2)+x;for(let gt=0,Rt=X.length;gt<Rt;gt++){let Et=tt(X[gt],yt[gt],Bt);mt(Et.x,Et.y,-N)}for(let gt=0,Rt=L.length;gt<Rt;gt++){let Et=L[gt];Tt=wt[gt];for(let Dt=0,kt=Et.length;Dt<kt;Dt++){let z=tt(Et[Dt],Tt[Dt],Bt);mt(z.x,z.y,-N)}}}let me=g+x;for(let ft=0;ft<K;ft++){let _t=f?tt(_[ft],Vt[ft],me):_[ft];y?(R.copy(E.normals[0]).multiplyScalar(_t.x),b.copy(E.binormals[0]).multiplyScalar(_t.y),A.copy(v[0]).add(R).add(b),mt(A.x,A.y,A.z)):mt(_t.x,_t.y,0)}for(let ft=1;ft<=h;ft++)for(let _t=0;_t<K;_t++){let N=f?tt(_[_t],Vt[_t],me):_[_t];y?(R.copy(E.normals[ft]).multiplyScalar(N.x),b.copy(E.binormals[ft]).multiplyScalar(N.y),A.copy(v[ft]).add(R).add(b),mt(A.x,A.y,A.z)):mt(N.x,N.y,u/h*ft)}for(let ft=m-1;ft>=0;ft--){let _t=ft/m,N=d*Math.cos(_t*Math.PI/2),Bt=g*Math.sin(_t*Math.PI/2)+x;for(let gt=0,Rt=X.length;gt<Rt;gt++){let Et=tt(X[gt],yt[gt],Bt);mt(Et.x,Et.y,u+N)}for(let gt=0,Rt=L.length;gt<Rt;gt++){let Et=L[gt];Tt=wt[gt];for(let Dt=0,kt=Et.length;Dt<kt;Dt++){let z=tt(Et[Dt],Tt[Dt],Bt);y?mt(z.x,z.y+v[h-1].y,v[h-1].x+N):mt(z.x,z.y,u+N)}}}st(),xt();function st(){let ft=n.length/3;if(f){let _t=0,N=K*_t;for(let Bt=0;Bt<ot;Bt++){let gt=B[Bt];Yt(gt[2]+N,gt[1]+N,gt[0]+N)}_t=h+m*2,N=K*_t;for(let Bt=0;Bt<ot;Bt++){let gt=B[Bt];Yt(gt[0]+N,gt[1]+N,gt[2]+N)}}else{for(let _t=0;_t<ot;_t++){let N=B[_t];Yt(N[2],N[1],N[0])}for(let _t=0;_t<ot;_t++){let N=B[_t];Yt(N[0]+K*h,N[1]+K*h,N[2]+K*h)}}i.addGroup(ft,n.length/3-ft,0)}function xt(){let ft=n.length/3,_t=0;Nt(X,_t),_t+=X.length;for(let N=0,Bt=L.length;N<Bt;N++){let gt=L[N];Nt(gt,_t),_t+=gt.length}i.addGroup(ft,n.length/3-ft,1)}function Nt(ft,_t){let N=ft.length;for(;--N>=0;){let Bt=N,gt=N-1;gt<0&&(gt=ft.length-1);for(let Rt=0,Et=h+m*2;Rt<Et;Rt++){let Dt=K*Rt,kt=K*(Rt+1),z=_t+Bt+Dt,C=_t+gt+Dt,j=_t+gt+kt,rt=_t+Bt+kt;ie(z,C,j,rt)}}}function mt(ft,_t,N){a.push(ft),a.push(_t),a.push(N)}function Yt(ft,_t,N){Qt(ft),Qt(_t),Qt(N);let Bt=n.length/3,gt=M.generateTopUV(i,n,Bt-3,Bt-2,Bt-1);ve(gt[0]),ve(gt[1]),ve(gt[2])}function ie(ft,_t,N,Bt){Qt(ft),Qt(_t),Qt(Bt),Qt(_t),Qt(N),Qt(Bt);let gt=n.length/3,Rt=M.generateSideWallUV(i,n,gt-6,gt-3,gt-2,gt-1);ve(Rt[0]),ve(Rt[1]),ve(Rt[3]),ve(Rt[1]),ve(Rt[2]),ve(Rt[3])}function Qt(ft){n.push(a[ft*3+0]),n.push(a[ft*3+1]),n.push(a[ft*3+2])}function ve(ft){s.push(ft.x),s.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ty(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let l=e[t.shapes[s]];i.push(l)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new gc[n.type]().fromJSON(n)),new r(i,t.options)}},Qv={generateTopUV:function(r,t,e,i,n){let s=t[e*3],o=t[e*3+1],l=t[i*3],a=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new ht(s,o),new ht(l,a),new ht(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new ht(o,1-a),new ht(c,1-u),new ht(f,1-g),new ht(x,1-p)]:[new ht(l,1-a),new ht(h,1-u),new ht(d,1-g),new ht(m,1-p)]}};function ty(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fs=class r extends vc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ra=class r extends pe{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let l=[],a=[],c=[],h=[],u=t,f=(e-t)/n,d=new k,g=new ht;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),a.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<n;x++){let m=x*(i+1);for(let p=0;p<i;p++){let M=p+m,v=M,y=M+i+1,E=M+i+2,b=M+1;l.push(v,y,b),l.push(y,E,b)}}this.setIndex(l),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ce=class r extends pe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new k,f=new k,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let M=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&a===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let b=E/e;u.x=-t*Math.cos(n+b*s)*Math.sin(o+v*l),u.y=t*Math.cos(o+v*l),u.z=t*Math.sin(n+b*s)*Math.sin(o+v*l),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(b+y,1-v),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let v=h[p][M+1],y=h[p][M],E=h[p+1][M],b=h[p+1][M+1];(p!==0||o>0)&&d.push(v,y,b),(p!==i-1||a<Math.PI)&&d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class r extends pe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],a=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){let x=g/n*s,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),l.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),a.push(f.x,f.y,f.z),c.push(g/n),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=n;g++){let x=(n+1)*d+g-1,m=(n+1)*(d-1)+g-1,p=(n+1)*(d-1)+g,M=(n+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ca=class r extends pe{constructor(t=1,e=.4,i=64,n=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:s,q:o},i=Math.floor(i),n=Math.floor(n);let l=[],a=[],c=[],h=[],u=new k,f=new k,d=new k,g=new k,x=new k,m=new k,p=new k;for(let v=0;v<=i;++v){let y=v/i*s*Math.PI*2;M(y,s,o,t,d),M(y+.01,s,o,t,g),m.subVectors(g,d),p.addVectors(g,d),x.crossVectors(m,p),p.crossVectors(x,m),x.normalize(),p.normalize();for(let E=0;E<=n;++E){let b=E/n*Math.PI*2,R=-e*Math.cos(b),A=e*Math.sin(b);u.x=d.x+(R*p.x+A*x.x),u.y=d.y+(R*p.y+A*x.y),u.z=d.z+(R*p.z+A*x.z),a.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(v/i),h.push(E/n)}}for(let v=1;v<=i;v++)for(let y=1;y<=n;y++){let E=(n+1)*(v-1)+(y-1),b=(n+1)*v+(y-1),R=(n+1)*v+y,A=(n+1)*(v-1)+y;l.push(E,b,A),l.push(b,R,A)}this.setIndex(l),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2));function M(v,y,E,b,R){let A=Math.cos(v),S=Math.sin(v),_=E/y*v,L=Math.cos(_);R.x=b*(2+L)*.5*A,R.y=b*(2+L)*S*.5,R.z=b*Math.sin(_)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};var Pa=class extends We{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},$t=class extends Vi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yi=class extends $t{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},tn=class extends Vi{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new St(16777215),this.specular=new St(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var De=class extends Vi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Qo(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ey(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var hr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let l=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(i=2,s=l);for(let a=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let l=i+o>>>1;t<e[l]?o=l:i=l+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_c=class extends hr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,l=n[s],a=n[o];if(l===void 0)switch(this.getSettings_().endingStart){case pu:s=t,l=2*e-i;break;case mu:s=n.length-2,l=e+n[s]-n[s+1];break;default:s=t,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case pu:o=t,a=2*i-e;break;case mu:o=1,a=i+n[1]-n[0];break;default:o=t-1,a=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let E=0;E!==l;++E)s[E]=p*o[h+E]+M*o[c+E]+v*o[a+E]+y*o[u+E];return s}},bc=class extends hr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==l;++f)s[f]=o[c+f]*u+o[a+f]*h;return s}},Sc=class extends hr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},en=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qo(e,this.TimeBufferType),this.values=Qo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qo(t.times,Array),values:Qo(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _c(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case Wh:e=this.InterpolantFactoryMethodLinear;break;case Tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Wh;case this.InterpolantFactoryMethodSmooth:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(n!==void 0&&ey(n))for(let l=0,a=n.length;l!==a;++l){let c=n[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Tl,s=t.length-1,o=1;for(let l=1;l<s;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(n)a=!0;else{let u=l*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let l=s*i,a=o*i,c=0;c!==i;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Wh;var ds=class extends en{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ra;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends en{};wc.prototype.ValueTypeName="color";var Ec=class extends en{};Ec.prototype.ValueTypeName="number";var Tc=class extends hr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-e)/(n-e),c=t*l;for(let h=c+l;c!==h;c+=4)Ri.slerpFlat(s,0,o,c-l,o,c,a);return s}},Ia=class extends en{InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends en{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ra;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends en{};Ac.prototype.ValueTypeName="vector";var Rc=class{constructor(t,e,i){let n=this,s=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){l++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},iy=new Rc,Cc=class{constructor(t){this.manager=t!==void 0?t:iy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends oi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},La=class extends ao{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sh=new ue,wf=new k,Ef=new k,za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ef),e.updateMatrixWorld(),sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Tf=new ue,Br=new k,rh=new k,Pc=class extends za{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Br.setFromMatrixPosition(t.matrixWorld),i.position.copy(Br),rh.copy(i.position),rh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(rh),i.updateMatrixWorld(),n.makeTranslation(-Br.x,-Br.y,-Br.z),Tf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tf)}},lo=class extends ao{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Pc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ic=class extends za{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ka=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Af(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Af();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Af(){return performance.now()}var Jc="\\[\\]\\.:\\/",ny=new RegExp("["+Jc+"]","g"),Kc="[^"+Jc+"]",sy="[^"+Jc.replace("\\.","")+"]",ry=/((?:WC+[\/:])*)/.source.replace("WC",Kc),oy=/(WCOD+)?/.source.replace("WCOD",sy),ay=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),ly=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),hy=new RegExp("^"+ry+oy+ay+ly+"$"),cy=["material","materials","bones","map"],Lc=class{constructor(t,e,i){let n=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ny,"")}static parseTrackName(t){let e=hy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);cy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let a=i(l.children);if(a)return a}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Lc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);var jt=(r,t,e)=>r<t?t:r>e?e:r;var ut=(r=0,t=1)=>r+Math.random()*(t-r);var ke=r=>r[Math.floor(Math.random()*r.length)],bi=r=>Math.random()<r;function Ii(r,t){let e=t-r;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function ai(r){let t=r>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ye(r){return"$"+Math.floor(r).toLocaleString("en-US")}function jf(r){r=Math.max(0,Math.ceil(r));let t=Math.floor(r/60),e=r%60;return t+":"+(e<10?"0":"")+e}function Rn(r,t,e,i){let n=jt(r,i.minX,i.maxX),s=jt(t,i.minZ,i.maxZ),o=r-n,l=t-s,a=o*o+l*l;if(a>e*e)return null;if(a>1e-8){let g=Math.sqrt(a);return{nx:o/g,nz:l/g,pen:e-g}}let c=r-i.minX,h=i.maxX-r,u=t-i.minZ,f=i.maxZ-t,d=Math.min(c,h,u,f);return d===c?{nx:-1,nz:0,pen:c+e}:d===h?{nx:1,nz:0,pen:h+e}:d===u?{nx:0,nz:-1,pen:u+e}:{nx:0,nz:1,pen:f+e}}function jc(r,t,e,i,n,s,o,l,a,c,h,u,f){let d=0,g=f;if(Math.abs(i)<1e-9){if(r<o||r>c)return 1/0}else{let x=(o-r)/i,m=(c-r)/i;if(x>m){let p=x;x=m,m=p}if(d=Math.max(d,x),g=Math.min(g,m),d>g)return 1/0}if(Math.abs(n)<1e-9){if(t<l||t>h)return 1/0}else{let x=(l-t)/n,m=(h-t)/n;if(x>m){let p=x;x=m,m=p}if(d=Math.max(d,x),g=Math.min(g,m),d>g)return 1/0}if(Math.abs(s)<1e-9){if(e<a||e>u)return 1/0}else{let x=(a-e)/s,m=(u-e)/s;if(x>m){let p=x;x=m,m=p}if(d=Math.max(d,x),g=Math.min(g,m),d>g)return 1/0}return d}function dr(r,t,e,i,n,s,o,l,a,c,h){let u=o-r,f=l-t,d=a-e,g=u*i+f*n+d*s;if(g<0)return 1/0;let x=u*u+f*f+d*d-g*g;if(x>c*c)return 1/0;let m=Math.sqrt(c*c-x),p=g-m;return p>h?1/0:p<0?0:p}function Qf(r,t,e,i,n,s,o,l,a,c,h,u,f,d){let g=Math.cos(c),x=Math.sin(c),m=r-o,p=e-a,M=m*g-p*x,v=m*x+p*g,y=i*g-s*x,E=i*x+s*g;return jc(M,t-l,v,y,n,E,-h,0,-f,h,u*2,f,d)}function Ga(r,t,e,i,n,s,o,l){let a=Math.cos(s),c=Math.sin(s),h=r-i,u=t-n,f=h*a-u*c,d=h*c+u*a,g=Rn(f,d,e,{minX:-o,maxX:o,minZ:-l,maxZ:l});if(!g)return null;let x=g.nx*a+g.nz*c,m=-g.nx*c+g.nz*a;return{nx:x,nz:m,pen:g.pen,lx:f,lz:d}}function pr(r,t=!1){let e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},o={},l=r[0].morphTargetsRelative,a=new pe,c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=r[f].attributes.position.count}a.setIndex(u)}for(let h in s){let u=td(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=td(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(g)}}return a}function td(r){let t,e,i,n=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),l=new Se(o,e,i),a=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);l.setComponent(f+u,g,x)}}else o.set(h.array,a);a+=h.count*e}return n!==void 0&&(l.gpuType=n),l}function ed(r,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=r.getIndex(),n=r.getAttribute("position"),s=i?i.count:n.count,o=0,l=Object.keys(r.attributes),a={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let M=0,v=l.length;M<v;M++){let y=l[M],E=r.attributes[y];a[y]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let b=r.morphAttributes[y];b&&(c[y]||(c[y]=[]),b.forEach((R,A)=>{let S=new R.array.constructor(R.count*R.itemSize);c[y][A]=new R.constructor(S,R.itemSize,R.normalized)}))}let d=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),m=d*x;for(let M=0;M<s;M++){let v=i?i.getX(M):M,y="";for(let E=0,b=l.length;E<b;E++){let R=l[E],A=r.getAttribute(R),S=A.itemSize;for(let _=0;_<S;_++)y+=`${~~(A[u[_]](v)*x+m)},`}if(y in e)h.push(e[y]);else{for(let E=0,b=l.length;E<b;E++){let R=l[E],A=r.getAttribute(R),S=r.morphAttributes[R],_=A.itemSize,L=a[R],V=c[R];for(let B=0;B<_;B++){let X=u[B],tt=f[B];if(L[tt](o,A[X](v)),S)for(let K=0,ot=S.length;K<ot;K++)V[K][tt](o,S[K][X](v))}}e[y]=o,h.push(o),o++}}let p=r.clone();for(let M in r.attributes){let v=a[M];if(p.setAttribute(M,new v.constructor(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)),M in c)for(let y=0;y<c[M].length;y++){let E=c[M][y];p.morphAttributes[M][y]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(h),p}function id(r,t=Math.PI/3){let e=Math.cos(t),i=(1+1e-10)*100,n=[new k,new k,new k],s=new k,o=new k,l=new k,a=new k;function c(x){let m=~~(x.x*i),p=~~(x.y*i),M=~~(x.z*i);return`${m},${p},${M}`}let h=r.index?r.toNonIndexed():r,u=h.attributes.position,f={};for(let x=0,m=u.count/3;x<m;x++){let p=3*x,M=n[0].fromBufferAttribute(u,p+0),v=n[1].fromBufferAttribute(u,p+1),y=n[2].fromBufferAttribute(u,p+2);s.subVectors(y,v),o.subVectors(M,v);let E=new k().crossVectors(s,o).normalize();for(let b=0;b<3;b++){let R=n[b],A=c(R);A in f||(f[A]=[]),f[A].push(E)}}let d=new Float32Array(u.count*3),g=new Se(d,3,!1);for(let x=0,m=u.count/3;x<m;x++){let p=3*x,M=n[0].fromBufferAttribute(u,p+0),v=n[1].fromBufferAttribute(u,p+1),y=n[2].fromBufferAttribute(u,p+2);s.subVectors(y,v),o.subVectors(M,v),l.crossVectors(s,o).normalize();for(let E=0;E<3;E++){let b=n[E],R=c(b),A=f[R];a.set(0,0,0);for(let S=0,_=A.length;S<_;S++){let L=A[S];l.dot(L)>e&&a.add(L)}a.normalize(),g.setXYZ(p+E,a.x,a.y,a.z)}}return h.setAttribute("normal",g),h}function ui(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function mr(r,t=!0){let e=new ci(r);return t&&(e.wrapS=e.wrapT=tr),e.colorSpace=Ie,e.anisotropy=8,e}function nd(){let r=ai(1234),t=512,e=8,i=t/e,n=ui(t,t),s=n.getContext("2d"),o=ui(t,t),l=o.getContext("2d");s.fillStyle="#ececec",s.fillRect(0,0,t,t),l.fillStyle="#000",l.fillRect(0,0,t,t);for(let a=0;a<e;a++){s.fillStyle="#d4d4d4",s.fillRect(0,a*i+i-4,t,4);for(let c=0;c<e;c++){let h=c*i+8,u=a*i+12,f=i-16,d=i-22,g=s.createLinearGradient(h,u,h+f,u+d);if(g.addColorStop(0,"#3d5468"),g.addColorStop(.5,"#6f8ca5"),g.addColorStop(1,"#2a3a4a"),s.fillStyle=g,s.fillRect(h,u,f,d),s.fillStyle="rgba(255,255,255,0.18)",s.fillRect(h+f/2-1,u,2,d),r()<.4){let x=r()<.75,m=.55+r()*.45;l.fillStyle=x?`rgb(${255*m|0},${205*m|0},${120*m|0})`:`rgb(${190*m|0},${225*m|0},${255*m|0})`,l.fillRect(h,u,f,d)}}}return{map:mr(n),emissive:mr(o)}}function sd(){let t=ui(256,256),e=t.getContext("2d"),i=ai(7);e.fillStyle="#b9b6ae",e.fillRect(0,0,256,256);for(let n=0;n<3e3;n++){let s=150+i()*60|0;e.fillStyle=`rgba(${s},${s},${s-6},0.35)`,e.fillRect(i()*256,i()*256,2,2)}e.strokeStyle="rgba(80,80,80,0.45)",e.lineWidth=2;for(let n=0;n<=4;n++)e.beginPath(),e.moveTo(n*256/4,0),e.lineTo(n*256/4,256),e.stroke(),e.beginPath(),e.moveTo(0,n*256/4),e.lineTo(256,n*256/4),e.stroke();return mr(t)}function rd(){let t=ui(256,256),e=t.getContext("2d"),i=ai(11);e.fillStyle="#5d8a3a",e.fillRect(0,0,256,256);for(let n=0;n<6e3;n++){let s=70+i()*40|0,o=120+i()*60|0;e.fillStyle=`rgba(${s},${o},${40+i()*30|0},0.5)`,e.fillRect(i()*256,i()*256,2,3)}return mr(t)}function od(){let t=ui(256,256),e=t.getContext("2d"),i=ai(13);e.fillStyle="#e3cf9a",e.fillRect(0,0,256,256);for(let n=0;n<6e3;n++){let s=i();e.fillStyle=s<.5?"rgba(200,180,130,0.5)":"rgba(245,230,190,0.5)",e.fillRect(i()*256,i()*256,2,2)}return mr(t)}function ad(){let t=ui(256,256),e=t.getContext("2d");e.fillStyle="#7a5a3a",e.fillRect(0,0,256,256);for(let i=0;i<8;i++)e.fillStyle=i%2?"#6c4f33":"#82613f",e.fillRect(0,i*32,256,30);return mr(t)}function ld(){let t=ui(128,128),e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.45)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);let n=new ci(t);return n.colorSpace=Ie,n}function Si(r,t=!0){let e=new ci(r);return e.wrapS=e.wrapT=tr,t&&(e.colorSpace=Ie),e.anisotropy=8,e}var li=(r,t,e)=>`rgb(${r|0},${t|0},${e|0})`;function Qc(r,t){let e=ai(t),i=512,n=8,s=i/n,o=()=>{let g=ui(i,i);return[g,g.getContext("2d")]},[l,a]=o(),[c,h]=o(),[u,f]=o();h.fillStyle="#000",h.fillRect(0,0,i,i);let d=(g,x)=>li(0,g*255,x*255);if(r==="office"){a.fillStyle="#e9e6e0",a.fillRect(0,0,i,i);for(let g=0;g<2500;g++){let x=200+e()*40;a.fillStyle=li(x,x-2,x-6),a.fillRect(e()*i,e()*i,2,2)}f.fillStyle=d(.88,0),f.fillRect(0,0,i,i);for(let g=0;g<n;g++){a.fillStyle="#cfcac2",a.fillRect(0,g*s+s-5,i,5);for(let x=0;x<n;x++){let m=x*s+9,p=g*s+11,M=s-18,v=s-22;a.fillStyle="#bdb8b0",a.fillRect(m-3,p-3,M+6,v+7);let y=a.createLinearGradient(m,p,m,p+v);if(y.addColorStop(0,"#5b7287"),y.addColorStop(.55,"#33475a"),y.addColorStop(1,"#23303d"),a.fillStyle=y,a.fillRect(m,p,M,v),a.fillStyle="rgba(30,40,50,0.6)",a.fillRect(m+M/2-1,p,2,v),a.fillStyle="#f2efe9",a.fillRect(m-4,p+v+2,M+8,3),f.fillStyle=d(.06,.9),f.fillRect(m,p,M,v),e()<.42){let E=e()<.78,b=.5+e()*.5;h.fillStyle=E?li(255*b,196*b,120*b):li(185*b,220*b,255*b),h.fillRect(m,p,M,v),e()<.5&&(h.fillStyle="rgba(0,0,0,0.55)",h.fillRect(m,p,M*(.2+e()*.4),v))}}}}else{let g=["#4f7590","#3f6680","#5a8a9a","#46607a"][Math.floor(e()*4)];a.fillStyle=g,a.fillRect(0,0,i,i);for(let x=0;x<n;x++){let m=a.createLinearGradient(0,x*s,0,x*s+s);m.addColorStop(0,"rgba(255,255,255,0.10)"),m.addColorStop(1,"rgba(0,0,0,0.12)"),a.fillStyle=m,a.fillRect(0,x*s,i,s)}f.fillStyle=d(.04,1),f.fillRect(0,0,i,i);for(let x=0;x<n;x++){a.fillStyle="#2b3a46",a.fillRect(0,x*s+s-12,i,12),f.fillStyle=d(.35,.6),f.fillRect(0,x*s+s-12,i,12);for(let m=0;m<n;m++)if(e()<.38){let p=.45+e()*.55,M=e()<.6;h.fillStyle=M?li(255*p,210*p,140*p):li(200*p,230*p,255*p),h.fillRect(m*s+2,x*s,s-4,s-12)}}a.fillStyle="#9aa7b2",f.fillStyle=d(.4,.8);for(let x=0;x<=n;x++)a.fillRect(x*s-1,0,3,i),f.fillRect(x*s-1,0,3,i)}return{map:Si(l),emissive:Si(c),rm:Si(u,!1)}}function hd(){let r=ai(77),t=512,e=384,i=()=>{let m=ui(t,e);return[m,m.getContext("2d")]},[n,s]=i(),[o,l]=i(),[a,c]=i();s.fillStyle="#2a2622",s.fillRect(0,0,t,e),c.fillStyle=li(0,.6*255,.3*255),c.fillRect(0,0,t,e),l.fillStyle="#000",l.fillRect(0,0,t,e),s.fillStyle="#1b1b1d",s.fillRect(0,0,t,70);let h=24,u=90,f=300,d=270,g=s.createLinearGradient(0,u,0,u+d);g.addColorStop(0,"#3e4a52"),g.addColorStop(1,"#1d2328"),s.fillStyle=g,s.fillRect(h,u,f,d),c.fillStyle=li(0,.05*255,.6*255),c.fillRect(h,u,f,d);let x=l.createLinearGradient(0,u,0,u+d);x.addColorStop(0,"#ffe2b0"),x.addColorStop(1,"#a06a30"),l.fillStyle=x,l.globalAlpha=.85,l.fillRect(h,u,f,d),l.globalAlpha=1,l.fillStyle="rgba(0,0,0,0.5)";for(let m=0;m<4;m++)l.fillRect(h,u+60+m*55,f,10);for(let m=0;m<18;m++)l.fillStyle=`hsla(${r()*360},70%,55%,0.9)`,l.fillRect(h+10+r()*(f-40),u+30+Math.floor(r()*4)*55,14+r()*20,22);return s.fillStyle="#3a4248",s.fillRect(360,110,120,260),s.fillStyle="#121518",s.fillRect(372,122,96,240),l.fillStyle="rgba(255,220,160,0.5)",l.fillRect(372,122,96,240),c.fillStyle=li(0,.08*255,.7*255),c.fillRect(372,122,96,240),s.strokeStyle="#8c8f92",s.lineWidth=6,s.strokeRect(h,u,f,d),s.strokeRect(366,116,108,252),{map:Si(n),emissive:Si(o),rm:Si(a,!1)}}function cd(){let t=ui(256,256),e=t.getContext("2d"),i=e.createImageData(256,256),n=new Float32Array(256*256),s=ai(5),o=[];for(let l=0;l<14;l++)o.push([Math.floor(s()*6)+1,Math.floor(s()*6)-3,s()*6.28,.3+s()*.7]);for(let l=0;l<256;l++)for(let a=0;a<256;a++){let c=0;for(let[h,u,f,d]of o)c+=Math.sin((h*a+u*l)/256*Math.PI*2+f)*d/(Math.abs(h)+Math.abs(u)+1);n[l*256+a]=c}for(let l=0;l<256;l++)for(let a=0;a<256;a++){let c=n[l*256+(a+1)%256]-n[l*256+(a-1+256)%256],h=n[(l+1)%256*256+a]-n[(l-1+256)%256*256+a],u=-c*2,f=-h*2,d=1,g=Math.hypot(u,f,d),x=(l*256+a)*4;i.data[x]=(u/g*.5+.5)*255,i.data[x+1]=(f/g*.5+.5)*255,i.data[x+2]=(d/g*.5+.5)*255,i.data[x+3]=255}return e.putImageData(i,0,0),Si(t,!1)}function ud(){let e=ui(1536,512),i=e.getContext("2d");[{bg:["#ff3d6e","#ff9a3d"],title:"FIZZ",sub:"the loud cola",fg:"#fff"},{bg:["#0b2a4a","#1f7ac2"],title:"CORAL COAST",sub:"condos from $9.9M",fg:"#ffe7b0"},{bg:["#ffd23d","#ff8a1a"],title:"BURGER BLAST",sub:"now 40% more blast",fg:"#3a1400"},{bg:["#141414","#3a3a3a"],title:"VOLTRA",sub:"drive the future. maybe.",fg:"#3dff8a"},{bg:["#6a2cff","#ff2ec4"],title:"NEON 88.1",sub:"synthwave all night",fg:"#fff"},{bg:["#e8f4ff","#9ad0ff"],title:"SOLANO AIR",sub:"leave while you still can",fg:"#0b2a4a"}].forEach((o,l)=>{let a=l%3*512,c=Math.floor(l/3)*256,h=i.createLinearGradient(a,c,a+512,c+256);h.addColorStop(0,o.bg[0]),h.addColorStop(1,o.bg[1]),i.fillStyle=h,i.fillRect(a,c,512,256),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.arc(a+512*.85,c+256*.3,110,0,Math.PI*2),i.fill(),i.fillStyle=o.fg,i.textAlign="left",i.textBaseline="middle",i.font="italic 900 88px sans-serif",i.fillText(o.title,a+28,c+256*.42,456),i.font="600 34px sans-serif",i.fillText(o.sub,a+30,c+256*.78,452),i.strokeStyle="rgba(0,0,0,0.5)",i.lineWidth=10,i.strokeRect(a+5,c+5,502,246)});let s=new ci(e);return s.colorSpace=Ie,s.anisotropy=8,s}function fd(){let r=ai(808),t=512,e=8,i=t/e,n=()=>{let x=ui(t,t);return[x,x.getContext("2d")]},[s,o]=n(),[l,a]=n(),[c,h]=n();a.fillStyle="#000",a.fillRect(0,0,t,t),h.fillStyle=li(0,.92*255,0),h.fillRect(0,0,t,t),o.fillStyle="#d8d0c8",o.fillRect(0,0,t,t);let u=8,f=22;for(let x=0;x<t;x+=u){let m=x/u%2?f/2:0;for(let p=-f;p<t;p+=f){let M=.8+r()*.3;o.fillStyle=li(225*M,215*M,205*M),o.fillRect(p+m+1,x+1,f-2,u-2)}}for(let x=0;x<e;x++)for(let m=0;m<e;m++){let p=m*i+14,M=x*i+10,v=i-28,y=i-18;if(o.fillStyle="#e8e2d8",o.fillRect(p-3,M-4,v+6,5),o.fillRect(p-3,M+y,v+6,4),r()<.12){o.fillStyle="#7a6448",o.fillRect(p,M,v,y),o.strokeStyle="#5a4630",o.lineWidth=3;for(let b=0;b<3;b++)o.beginPath(),o.moveTo(p,M+8+b*14),o.lineTo(p+v,M+4+b*14),o.stroke()}else{let b=o.createLinearGradient(p,M,p,M+y);if(b.addColorStop(0,"#4a5a66"),b.addColorStop(1,"#1e262c"),o.fillStyle=b,o.fillRect(p,M,v,y),o.fillStyle="#ddd",o.fillRect(p+v/2-1,M,2,y),o.fillRect(p,M+y/2-1,v,2),h.fillStyle=uy(.1,.6),h.fillRect(p,M,v,y),r()<.35){let R=.5+r()*.5;a.fillStyle=r()<.8?li(255*R,190*R,110*R):li(140*R,180*R,255*R),a.fillRect(p,M,v,y),r()<.6&&(a.fillStyle="rgba(0,0,0,0.6)",a.fillRect(p,M,v,y*(.3+r()*.4)))}}}let d=["#ff3d9a","#3dd6ff","#ffe23d","#7dff5a","#ff7a1a","#b48cff","#ffffff"],g=["SOUTH","KINGS","RAZE","ZEK","MOB","SKY","NOVA","BLAZE","305","OG"];for(let x=0;x<9;x++){let m=r()*t,p=t-14-r()*40;o.save(),o.translate(m,p),o.rotate((r()-.5)*.25),o.font=`italic 900 ${22+r()*18}px sans-serif`,o.lineWidth=5,o.strokeStyle="#111",o.fillStyle=d[Math.floor(r()*d.length)];let M=g[Math.floor(r()*g.length)];o.strokeText(M,0,0),o.fillText(M,0,0),o.restore()}return{map:Si(s),emissive:Si(l),rm:Si(c,!1)}}var uy=(r,t)=>li(0,r*255,t*255);function dd(){let t=ui(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128),e.strokeStyle="#b8bec4",e.lineWidth=3;for(let i=-128;i<128*2;i+=16)e.beginPath(),e.moveTo(i,0),e.lineTo(i+128,128),e.stroke(),e.beginPath(),e.moveTo(i,128),e.lineTo(i+128,0),e.stroke();return e.fillStyle="#8a9096",e.fillRect(0,0,6,128),e.fillRect(0,0,128,5),Si(t)}function pd(){let e=ui(256,512),i=e.getContext("2d"),n=ai(42);i.fillStyle="#3b3c40",i.fillRect(0,0,256,512);for(let o=0;o<5e3;o++){let l=45+n()*30|0;i.fillStyle=li(l,l,l+3),i.fillRect(n()*256,n()*512,2,2)}let s=256/14;i.fillStyle="#e0e0e0",i.fillRect(.5*s,0,.15*s,512),i.fillRect(256-.65*s,0,.15*s,512),i.fillStyle="#e8c547",i.fillRect(7*s-.3*s,0,.15*s,512),i.fillRect(7*s+.15*s,0,.15*s,512),i.fillStyle="#e6e6e6";for(let o=0;o<512;o+=64)i.fillRect(3.6*s,o,.15*s,30),i.fillRect(10.3*s,o,.15*s,30);return Si(e)}function md(){let e=ui(256,1024),i=e.getContext("2d"),n=ai(17);i.fillStyle="#2f3034",i.fillRect(0,0,256,1024);for(let o=0;o<9e3;o++){let l=38+n()*26|0;i.fillStyle=li(l,l,l+2),i.fillRect(n()*256,n()*1024,2,2)}for(let o=0;o<14;o++)i.fillStyle="rgba(15,15,15,0.35)",i.fillRect(256*.3+n()*256*.4,n()*1024,6+n()*10,60+n()*120);let s=256/30;i.fillStyle="#ececec",i.fillRect(.6*s,0,.5*s,1024),i.fillRect(256-1.1*s,0,.5*s,1024);for(let o=0;o<1024;o+=256)i.fillRect(256/2-.45*s,o,.9*s,128);for(let o of[-1,1])for(let l=300;l<700;l+=100)i.fillRect(256/2+o*6*s-1.2*s,l,2.4*s,50);return Si(e)}function gd(r,t){let i=Math.round(r*16),n=640,s=ui(i,n),o=s.getContext("2d"),l=ai(r*7+(t?1:0));o.fillStyle="#3a3b3f",o.fillRect(0,0,i,n);for(let h=0;h<i*n/40;h++){let u=44+l()*28|0;o.fillStyle=li(u,u,u+3),o.fillRect(l()*i,l()*n,2,2)}for(let h=0;h<6;h++)o.fillStyle="rgba(20,20,22,0.25)",o.fillRect(l()*i,l()*n,30+l()*60,20+l()*80);let a=h=>(r/2+h)*16,c=(h,u,f,d=0)=>{if(o.fillStyle=f,!d)o.fillRect(a(h)-u*16/2,0,u*16,n);else for(let g=0;g<n;g+=d*2*16)o.fillRect(a(h)-u*16/2,g,u*16,d*16)};return c(-r/2+.4,.15,"#d8d8d8"),c(r/2-.4,.15,"#d8d8d8"),t?(c(-5.2,.15,"#e6e6e6",3),c(5.2,.15,"#e6e6e6",3)):(c(-.17,.12,"#e8c547"),c(.17,.12,"#e8c547"),c(-4.6,.1,"rgba(230,230,230,0.7)"),c(4.6,.1,"rgba(230,230,230,0.7)")),Si(s)}function tu(){let t=ui(256,256),e=t.getContext("2d"),i=ai(3);e.fillStyle="#3a3b3f",e.fillRect(0,0,256,256);for(let n=0;n<4e3;n++){let s=44+i()*28|0;e.fillStyle=li(s,s,s+3),e.fillRect(i()*256,i()*256,2,2)}return Si(t)}var gr=80,Xn=16,qt=12,xi=qt*gr/2,Yn=4,$=.15,oe=xi+40,fi=-1.1,fy=[100,92,84,76,64,60,60,64,76,84,92,108],he=[-xi];for(let r of fy)he.push(he[he.length-1]+r);var ms=new Set([3,6,9]),Fe=r=>ms.has(r)?24:16,cn=1.2,Zt=r=>he[Math.max(0,Math.min(qt,r))];function vi(r){let t=0,e=1/0;for(let i=0;i<=qt;i++){let n=Math.abs(r-he[i]);n<e&&(e=n,t=i)}return t}function fn(r){if(r<he[0])return-1;for(let t=0;t<qt;t++)if(r<he[t+1])return t;return qt}var nu=r=>ms.has(r)?[3.2,7.2]:[2.2],Cn={minX:-400,maxX:400,minZ:590,maxZ:840},Pn={minX:-10,maxX:10,minZ:520,maxZ:590},Va=(r,t,e)=>t>=r.minX&&t<=r.maxX&&e>=r.minZ&&e<=r.maxZ;function ei(r,t){return{x0:Zt(r)+Fe(r)/2,x1:Zt(r+1)-Fe(r+1)/2,z0:Zt(t)+Fe(t)/2,z1:Zt(t+1)-Fe(t+1)/2}}var dy=new Set(["7,9","4,6","9,1","5,0","1,4"]),py=new Set(["8,4","6,10"]);function fo(r,t){let e=r+","+t;return e==="2,2"?"observatory":e==="6,5"?"plaza":e==="8,8"?"arena":e==="2,10"?"court":dy.has(e)?"park":py.has(e)?"parking":r>=10&&t>=6?"industrial":r>=10?"beach":r>=4&&r<=7&&t>=3&&t<=7?"downtown":r<=4&&t<=3?"rich":r<=3&&t>=8?"hood":r<=3?"residential":"midtown"}var my={downtown:"Downtown",midtown:"Midtown",residential:"West Palms",beach:"Coral Beach",industrial:"The Docks",park:"Park",parking:"Midtown",rich:"Vista Heights",hood:"Southside",observatory:"Vista Heights",plaza:"Solano Plaza",arena:"Midtown",court:"Southside"},uo=(r,t,e)=>{let i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)},eu=(r,t,e,i,n,s)=>{let o=Math.hypot(r-e,t-i)/s;return o>=1?0:n*(.5+.5*Math.cos(Math.PI*o))};function xd(r,t){if(r>-60||t>-60||r<-500||t<-500)return 0;let e=uo(-486,-430,r)*uo(-486,-430,t)*(1-uo(-150,-84,r))*(1-uo(-150,-84,t));return e<=0?0:(eu(r,t,-285,-300,34,230)+eu(r,t,-390,-170,12,130)+eu(r,t,-165,-390,10,130))*e}function te(r,t){let e=xd(r,t);if(e===0)return 0;let i=he[vi(r)],n=he[vi(t)],s=Math.max(Math.abs(r-i),Math.abs(t-n));if(s>30)return e;let o=xd(i,n),l=s<8?1:.5+.5*Math.cos(Math.PI*(s-8)/22);return e+(o-e)*l*.85}var un={D:504,R:46,half:7,top:9.5};function co(r,t){let e=un.D-un.R,i=Math.abs(r)-e,n=Math.abs(t)-e,s=Math.max(i,0),o=Math.max(n,0);return Math.hypot(s,o)+Math.min(Math.max(i,n),0)-un.R}function vd(r,t){let e=Math.abs(r)>Math.abs(t)?Math.abs(t):Math.abs(r);return $+.08+(un.top-$-.08)*uo(24,120,e)}var Ge=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.idx=[],this.lift=0}get count(){return this.pos.length/3}face(t,e,i,n,s){let o=e[1]*i[2]-e[2]*i[1],l=e[2]*i[0]-e[0]*i[2],a=e[0]*i[1]-e[1]*i[0],c=Math.hypot(o,l,a)||1,h=this.count,u=[t,[t[0]+e[0],t[1]+e[1],t[2]+e[2]],[t[0]+e[0]+i[0],t[1]+e[1]+i[1],t[2]+e[2]+i[2]],[t[0]+i[0],t[1]+i[1],t[2]+i[2]]],f=s||[.01,.01,.01,.01,.01,.01,.01,.01];for(let d=0;d<4;d++)this.pos.push(u[d][0],u[d][1]+this.lift,u[d][2]),this.nor.push(o/c,l/c,a/c),this.col.push(n.r,n.g,n.b),this.uv.push(f[d*2],f[d*2+1]);this.idx.push(h,h+1,h+2,h,h+2,h+3)}tri(t,e,i,n){let s=e[0]-t[0],o=e[1]-t[1],l=e[2]-t[2],a=i[0]-t[0],c=i[1]-t[1],h=i[2]-t[2],u=o*h-l*c,f=l*a-s*h,d=s*c-o*a,g=Math.hypot(u,f,d)||1,x=this.count;for(let m of[t,e,i])this.pos.push(m[0],m[1]+this.lift,m[2]),this.nor.push(u/g,f/g,d/g),this.col.push(n.r,n.g,n.b),this.uv.push(.01,.01);this.idx.push(x,x+1,x+2)}box(t,e,i,n,s,o,l,a,c=!0){let h=e-t,u=n-i,f=o-s,d=g=>{if(!a)return null;let x=a.ou,m=a.ou+g/a.su,p=a.ov,M=a.ov+u/a.sv;return[x,p,m,p,m,M,x,M]};this.face([e,i,o],[0,0,-f],[0,u,0],l,d(f)),this.face([t,i,s],[0,0,f],[0,u,0],l,d(f)),this.face([t,i,o],[h,0,0],[0,u,0],l,d(h)),this.face([e,i,s],[-h,0,0],[0,u,0],l,d(h)),c&&this.face([t,n,o],[h,0,0],[0,0,-f],l,null)}plane(t,e,i,n,s,o,l=0){let a=l?[t/l,-n/l,e/l,-n/l,e/l,-i/l,t/l,-i/l]:null;this.face([t,s,n],[e-t,0,0],[0,0,-(n-i)],o,a)}roof(t,e,i,n,s,o,l,a){if(a){let c=(i+n)/2;this.face([t,s,n],[e-t,0,0],[0,o,c-n],l),this.face([e,s,i],[t-e,0,0],[0,o,c-i],l),this.tri([t,s,i],[t,s,n],[t,s+o,c],l),this.tri([e,s,n],[e,s,i],[e,s+o,c],l)}else{let c=(t+e)/2;this.face([e,s,n],[0,0,i-n],[c-e,o,0],l),this.face([t,s,i],[0,0,n-i],[c-t,o,0],l),this.tri([t,s,n],[e,s,n],[c,s+o,n],l),this.tri([e,s,i],[t,s,i],[c,s+o,i],l)}}terrainPlane(t,e,i,n,s,o,l=0,a=4){if(te(t,i)===0&&te(e,i)===0&&te(t,n)===0&&te(e,n)===0&&te((t+e)/2,(i+n)/2)===0){let d=this.lift;this.lift=0,this.plane(t,e,i,n,s,o,l),this.lift=d;return}let h=Math.max(1,Math.ceil((e-t)/a)),u=Math.max(1,Math.ceil((n-i)/a)),f=this.count;for(let d=0;d<=u;d++)for(let g=0;g<=h;g++){let x=t+(e-t)*g/h,m=i+(n-i)*d/u,p=.6,M=te(x+p,m)-te(x-p,m),v=te(x,m+p)-te(x,m-p),y=[-M,2*p,-v],E=Math.hypot(y[0],y[1],y[2]);this.pos.push(x,te(x,m)+s,m),this.nor.push(y[0]/E,y[1]/E,y[2]/E),this.col.push(o.r,o.g,o.b),this.uv.push(l?x/l:.01,l?-m/l:.01)}for(let d=0;d<u;d++)for(let g=0;g<h;g++){let x=f+d*(h+1)+g,m=x+1,p=x+h+1,M=p+1;this.idx.push(x,p,m,m,p,M)}}groundQuad(t,e,i,n,s,o,l,a=3){let c=te(t,i)===0&&te(e,i)===0&&te(t,n)===0&&te(e,n)===0&&te((t+e)/2,(i+n)/2)===0,h=c?1:Math.max(1,Math.ceil((e-t)/a)),u=c?1:Math.max(1,Math.ceil((n-i)/a)),f=this.count;for(let d=0;d<=u;d++)for(let g=0;g<=h;g++){let x=t+(e-t)*g/h,m=i+(n-i)*d/u,p=.6,M=te(x+p,m)-te(x-p,m),v=te(x,m+p)-te(x,m-p),y=[-M,2*p,-v],E=Math.hypot(y[0],y[1],y[2]);this.pos.push(x,te(x,m)+s,m),this.nor.push(y[0]/E,y[1]/E,y[2]/E),this.col.push(l.r,l.g,l.b);let b=o(x,m);this.uv.push(b[0],b[1])}for(let d=0;d<u;d++)for(let g=0;g<h;g++){let x=f+d*(h+1)+g,m=x+1,p=x+h+1,M=p+1;this.idx.push(x,p,m,m,p,M)}}terrainSlab(t,e,i,n,s,o){this.terrainPlane(t,e,i,n,s,o,0,3);let l=(a,c,h,u)=>{let f=te(a,c)===0&&te(h,u)===0&&te((a+h)/2,(c+u)/2)===0?1:Math.max(1,Math.ceil(Math.hypot(h-a,u-c)/3));for(let d=0;d<f;d++){let g=d/f,x=(d+1)/f,m=a+(h-a)*g,p=c+(u-c)*g,M=a+(h-a)*x,v=c+(u-c)*x,y=te(m,p),E=te(M,v),b=this.count,R=v-p,A=-(M-m),S=Math.hypot(R,A)||1;for(let[_,L,V]of[[m,y-.3,p],[M,E-.3,v],[M,E+s,v],[m,y+s,p]])this.pos.push(_,L,V),this.nor.push(R/S,0,A/S),this.col.push(o.r,o.g,o.b),this.uv.push(.01,.01);this.idx.push(b,b+1,b+2,b,b+2,b+3)}};l(t,n,e,n),l(e,i,t,i),l(e,n,e,i),l(t,i,t,n)}build(){let t=new pe;return t.setAttribute("position",new Xt(this.pos,3)),t.setAttribute("normal",new Xt(this.nor,3)),t.setAttribute("uv",new Xt(this.uv,2)),t.setAttribute("color",new Xt(this.col,3)),t.setIndex(this.idx),t.computeBoundingSphere(),t}},J=r=>new St(r);function iu(r,t=1){return r.polygonOffset=!0,r.polygonOffsetFactor=-t,r.polygonOffsetUnits=-t*2,r}var Wa=class{constructor(t,e="high"){this.scene=t,this.quality=e,this.colliders=[],this.gridSize=20,this.grid=new Map,this.stamp=0,this.ramps=[],this.piers=[],this.parkedSpots=[],this.lamps=[],this.locations={},this.packages=[],this.stuntJumps=[],this.neonMats=[],this.lightPools=null,this.mapCanvas=null,this.rnd=ai(20261127),this.build()}addCollider(t){t.minY=t.minY||0,t.alive=!0,this.colliders.push(t);let e=this.gridSize,i=Math.floor(t.minX/e),n=Math.floor(t.maxX/e),s=Math.floor(t.minZ/e),o=Math.floor(t.maxZ/e);for(let l=i;l<=n;l++)for(let a=s;a<=o;a++){let c=l*10007+a,h=this.grid.get(c);h||(h=[],this.grid.set(c,h)),h.push(t)}return t}query(t,e,i,n=[]){n.length=0;let s=this.gridSize,o=++this.stamp,l=Math.floor((t-i)/s),a=Math.floor((t+i)/s),c=Math.floor((e-i)/s),h=Math.floor((e+i)/s);for(let u=l;u<=a;u++)for(let f=c;f<=h;f++){let d=this.grid.get(u*10007+f);if(d)for(let g of d)g._st===o||!g.alive||(g._st=o,n.push(g))}return n}raycast(t,e,i,n,s,o,l,a=!1){let c=this.gridSize,h=Math.floor(t/c),u=Math.floor(i/c),f=n>0?1:-1,d=o>0?1:-1,g=Math.abs(n)>1e-9?Math.abs(c/n):1/0,x=Math.abs(o)>1e-9?Math.abs(c/o):1/0,m=Math.abs(n)>1e-9?(n>0?(h+1)*c-t:t-h*c)/Math.abs(n):1/0,p=Math.abs(o)>1e-9?(o>0?(u+1)*c-i:i-u*c)/Math.abs(o):1/0,M=++this.stamp,v=1/0,y=null,E=0;for(let b=0;b<200&&E<=l;b++){let R=this.grid.get(h*10007+u);if(R)for(let A of R){if(A._st===M||!A.alive||(A._st=M,a&&(A.type==="lamp"||A.type==="tree"||A.type==="pole")))continue;let S=jc(t,e,i,n,s,o,A.minX,A.minY,A.minZ,A.maxX,A.maxY,A.maxZ,l);S<v&&(v=S,y=A)}if(v<=Math.min(m,p))break;m<p?(E=m,m+=g,h+=f):(E=p,p+=x,u+=d)}if(s<-1e-6){let b=(this.groundHeight(t,i)-e)/s;b>=0&&b<v&&b<=l&&(v=b,y={ground:!0})}return v<=l?{t:v,collider:y}:null}lineOfSight(t,e,i,n,s,o){let l=n-t,a=s-e,c=o-i,h=Math.hypot(l,a,c);if(h<.01)return!0;if(t<-60&&i<-60||n<-60&&o<-60)for(let f=1;f<8;f++){let d=f/8,g=t+l*d,x=i+c*d;if(e+a*d<te(g,x)+.2)return!1}let u=this.raycast(t,e,i,l/h,a/h,c/h,h);return u?u.t>h-.5:!0}isWater(t,e){if(Math.abs(t)<=oe&&Math.abs(e)<=oe||Va(Cn,t,e)||Va(Pn,t,e)||t>oe&&t<=580&&e>=-oe&&e<=0)return!1;for(let i of this.piers)if(t>=i.minX&&t<=i.maxX&&e>=i.minZ&&e<=i.maxZ)return!1;return!0}isRoad(t,e){if(Math.abs(t)>xi+Xn/2||Math.abs(e)>xi+Xn/2)return!1;let i=vi(t),n=vi(e),s=Math.abs(t-he[i]),o=Math.abs(e-he[n]),l=s<Fe(i)/2,a=o<Fe(n)/2;return!(!l&&!a||l&&!a&&ms.has(i)&&s<cn||a&&!l&&ms.has(n)&&o<cn)}groundHeight(t,e,i=.5){let n;if(this.isWater(t,e)){n=-4;for(let s of this.piers)t>=s.minX&&t<=s.maxX&&e>=s.minZ&&e<=s.maxZ&&(n=.4)}else this.isRoad(t,e)?n=te(t,e):n=te(t,e)+$;if(this._curb=n>te(t,e)+.1&&!this.isRoad(t,e)&&n-te(t,e)<$+.01?$:0,Math.abs(co(t,e))<=un.half+.6){let s=vd(t,e);s<=i+1.6&&s>n&&(n=s,this._curb=0)}for(let s of this.ramps){let o=t-s.x,l=e-s.z,a=o*s.dx+l*s.dz,c=-o*s.dz+l*s.dx;if(a>=0&&a<=s.len&&Math.abs(c)<=s.w/2){let h=$+s.h*a/s.len;h>n&&(n=h,this._curb=0)}}return n}smoothGround(t,e,i){return this.groundHeight(t,e,i)-(this._curb||0)}nearestNode(t,e){return{i:vi(t),j:vi(e)}}nodePos(t,e){return{x:Zt(t),z:Zt(e)}}nearestRoadPoint(t,e){let i=he[vi(t)],n=he[vi(e)],s=jt(t,-xi,xi),o=jt(e,-xi,xi);return Math.abs(t-i)<Math.abs(e-n)?{x:i,z:o,axis:"z"}:{x:s,z:n,axis:"x"}}districtAt(t,e){if(Math.abs(co(t,e))<8)return"Solano Freeway";if(Va(Cn,t,e))return"Solano International";if(Va(Pn,t,e))return"Airport Causeway";if(this.isWater(t,e))return"Port Solano Bay";let i=fn(t),n=fn(e);return i<0||n<0||i>=qt||n>=qt?t>xi?e<0?"Coral Beach":"The Docks":"Island Edge":my[fo(i,n)]}build(){let t=nd();this.windowTex=t;let e=this.rnd,i=this.scene,n=new Ge,s=new Ge,o=new Ge,l=new Ge;this.props={bench:[],bin:[],hydrant:[],shelter:[]};let a=new Ge,c=new Ge,h=new Ge,u=new Ge,f=new Ge,d=new Ge,g=new Ge,x=new Ge,m=new Ge,p=new Ge,M=[n,s,o,l,a,c,h,u,f,d,g,x,m,p],v=w=>{for(let P of M)P.lift=w},y=(w,P,T,D)=>Math.max(te(w,T),te(P,T),te(w,D),te(P,D),te((w+P)/2,(T+D)/2)),E=(w,P,T,D)=>Math.min(te(w,T),te(P,T),te(w,D),te(P,D),te((w+P)/2,(T+D)/2));this.landmarks=[],this.trees=[],this.palms=[];let b=(w,P,T,D,U)=>this.addCollider({minX:w,maxX:P,minZ:T,maxZ:D,maxY:U+n.lift,minY:n.lift-3,type:"building"}),R=["#f4d6c6","#f7e7b4","#c9e4de","#f2c6d8","#d9d4f2","#fff1e0","#bfe3f2"],A=["#c8ccd2","#a9b4c2","#d6d1c4","#9fb1bd","#e0dcd2","#b7c2c9","#8d9aa6","#c2b49c"],S=["#7fa3c0","#6d8fb0","#8fb7c9","#5f7d99","#9ab0c4","#4f6f8f"],_=["#e8d8c0","#f0e6d2","#d6c4a8","#f3dfc1","#cfd8dc","#e7c9b0","#f6efe0"],L=["#8a3b2e","#6b4a3a","#4f5b66","#9a5a3c","#5c3d2e"],V=["#ff2e88","#20e3ff","#ffe03a","#9d4dff","#3dff8a","#ff7a1a"],B=w=>w[Math.floor(e()*w.length)],X=(w=24,P=25.6)=>({su:w,sv:P,ou:Math.floor(e()*8)/8,ov:Math.floor(e()*8)/8}),tt=["#b8322a","#1f6b4a","#24497a","#d9a21b","#e8e1d0","#7a2a4a","#2c2c2c"],K=(w,P,T,D)=>{let G=J("#ffffff"),nt=Z=>{let lt=Math.floor(e()*4);return[lt,0,lt+Z/6,0,lt+Z/6,1,lt,1]},it=P-w,F=D-T,W=4.4-.15;o.face([w,.15,D+.04],[it,0,0],[0,W,0],G,nt(it)),o.face([P,.15,T-.04],[-it,0,0],[0,W,0],G,nt(it)),o.face([P+.04,.15,D],[0,0,-F],[0,W,0],G,nt(F)),o.face([w-.04,.15,T],[0,0,F],[0,W,0],G,nt(F)),a.box(w-.25,P+.25,4.4,4.4+.35,T-.25,D+.25,J("#d8d2c6"));for(let Z=0;Z<4;Z++){if(e()<.45)continue;let lt=J(B(tt)),vt=3.3,pt=3.6,Gt=1.6,Ot=Z<2?it:F,_e=Math.max(1,Math.floor(Ot/7));for(let Ve=0;Ve<_e;Ve++){if(e()<.3)continue;let se=.6+Ve*Ot/_e,Le=(Ve+1)*Ot/_e-.6;Z===0&&a.box(w+se,w+Le,vt,pt,D,D+Gt,lt),Z===1&&a.box(w+se,w+Le,vt,pt,T-Gt,T,lt),Z===2&&a.box(P,P+Gt,vt,pt,T+se,T+Le,lt),Z===3&&a.box(w-Gt,w,vt,pt,T+se,T+Le,lt)}}},ot=(w,P,T,D,U,H)=>{let O=H==="glass",G=O?s:n,nt=J(B(O?S:A)),it=X(O?18:24,O?22:25.6);if(K(w,P,T,D),U>50&&e()<.7){let F=8+e()*6;n.box(w,P,0,F,T,D,J(B(A)),X());let W=Math.min(P-w,D-T)*(.12+e()*.12);if(G.box(w+W,P-W,F,U,T+W,D-W,nt,it),e()<.5){let vt=W+(P-w)*.12;G.box(w+vt,P-vt,U,U+U*.12,T+vt,D-vt,nt,it),U=U*1.12}b(w,P,T,D,U);let Z=(w+P)/2,lt=(T+D)/2;a.box(Z-3,Z+3,U,U+3,lt-3,lt+3,J("#777")),e()<.5&&a.box(Z-.3,Z+.3,U+3,U+16+e()*10,lt-.3,lt+.3,J("#aaa"))}else{G.box(w,P,0,U,T,D,nt,it),b(w,P,T,D,U),a.box(w,P,U,U+.8,T,T+.4,J("#888")),a.box(w,P,U,U+.8,D-.4,D,J("#888"));for(let F=0;F<2;F++){let W=w+2+e()*(P-w-5),Z=T+2+e()*(D-T-5);a.box(W,W+2,U,U+1.4,Z,Z+2,J("#9a9a9a"))}}if(U<70&&U>10&&e()<.3){let F=Math.floor(e()*6),W=F%3/3,Z=Math.floor(F/3)/2,lt=[W,1-Z-.5,W+1/3,1-Z-.5,W+1/3,1-Z,W,1-Z],vt=Math.min(14,(P-w)*.8),pt=vt/2,Gt=U+3,Ot=(w+P)/2,_e=(T+D)/2,Ve=J("#ffffff");if(e()<.5){let se=e()<.5?D-1:T+1,Le=se>_e?1:-1;l.face(Le>0?[Ot-vt/2,Gt,se+.06]:[Ot+vt/2,Gt,se-.06],[Le*vt,0,0],[0,pt,0],Ve,lt),a.box(Ot-vt/2,Ot+vt/2,Gt,Gt+pt,se-.05*Le-.05,se-.05*Le+.05,J("#30343a"));for(let fe of[Ot-vt/3,Ot+vt/3])a.box(fe-.15,fe+.15,U,Gt,se-.15,se+.15,J("#4a4f55"))}else{let se=e()<.5?P-1:w+1,Le=se>Ot?1:-1;l.face(Le>0?[se+.06,Gt,_e+vt/2]:[se-.06,Gt,_e-vt/2],[0,0,-Le*vt],[0,pt,0],Ve,lt),a.box(se-.05,se+.05,Gt,Gt+pt,_e-vt/2,_e+vt/2,J("#30343a"));for(let fe of[_e-vt/3,_e+vt/3])a.box(se-.15,se+.15,U,Gt,fe-.15,fe+.15,J("#4a4f55"))}}if((H==="neon"||e()<.25)&&U<120){let F=J(B(V)),W=4+e()*Math.min(U-6,12),Z=Math.floor(e()*4),lt=.25;Z===0&&f.box(w+2,P-2,W,W+.7,D,D+lt,F),Z===1&&f.box(w+2,P-2,W,W+.7,T-lt,T,F),Z===2&&f.box(P,P+lt,W,W+.7,T+2,D-2,F),Z===3&&f.box(w-lt,w,W,W+.7,T+2,D-2,F)}return U},Q=(w,P,T,D)=>{let U=10+e()*5,H=9+e()*4,O=(w+P)/2+(e()-.5)*4,G=(T+D)/2+(e()-.5)*4,nt=O-U/2,it=O+U/2,F=G-H/2,W=G+H/2,lt=(e()<.35?2:1)*3.4,vt=J(B(_));v(y(nt,it,F,W)),a.box(nt-.3,it+.3,-8,$+.1,F-.3,W+.3,J("#8d8478")),n.box(nt,it,$,lt,F,W,vt,{su:U/2*8/2.2,sv:3.4*8,ou:0,ov:.25},!1);let pt=U>H;if(a.roof(nt-.5,it+.5,F-.5,W+.5,lt,2+e()*1.2,J(B(L)),pt),a.face([nt-.5,lt,F-.5],[it-nt+1,0,0],[0,0,W-F+1],J("#555")),b(nt,it,F,W,lt+2),a.box(O-.6,O+.6,$,2.3,W,W+.08,J("#5a3a28")),e()<.3){let Gt=jt(O-3,w+1,P-7),Ot=jt(F-7,T+1,D-5);Ot+4<F-.5&&g.plane(Gt,Gt+6,Ot,Ot+4,$+.03,J("#3fc6e0"))}e()<.8&&this.trees.push({x:w+2.5,z:T+2.5,s:.8+e()*.6}),e()<.5&&this.trees.push({x:P-2.5,z:D-2.5,s:.8+e()*.6}),v(0)},yt=(w,P,T,D)=>{let U=9+e()*6,H=J(B(["#8c7b6b","#6f7d86","#9b8e74","#7d6b5d","#5f6b72"]));n.box(w,P,0,U,T,D,H,{su:60,sv:60,ou:.01,ov:.01}),a.roof(w,P,T,D,U,2.5,J("#6a6a6a"),P-w>D-T),b(w,P,T,D,U+2);let O=(w+P)/2;a.box(O-3,O+3,0,5,D,D+.1,J("#3d4247"))},wt=(w,P,T,D)=>{let U=["#b03a2e","#2e6db0","#2eb05a","#d4a020","#6b6b6b","#c4552b"];for(let H=w;H+12.5<P;H+=13.5)for(let O=T;O+2.6<D;O+=3.6){if(e()<.3)continue;let G=1+Math.floor(e()*3);for(let nt=0;nt<G;nt++)a.box(H,H+12,$+nt*2.6,$+(nt+1)*2.6,O,O+2.5,J(B(U)));this.addCollider({minX:H,maxX:H+12,minZ:O,maxZ:O+2.5,maxY:$+G*2.6,type:"container"})}},Tt=["#b0624a","#9a5040","#c07a5a","#8a4a3a","#a86a50","#7d5a4a"],Vt=(w,P,T,D)=>{let U=3+Math.floor(e()*2),H=U*3.2+.6;x.box(w,P,0,H,T,D,J(B(Tt)),{su:22,sv:25.6,ou:Math.floor(e()*8)/8,ov:0}),b(w,P,T,D,H),a.box(w-.15,P+.15,H,H+.6,T-.15,D+.15,J("#6b5a50"));let O=Math.floor(e()*4),G=J("#2a2c2e");for(let nt=1;nt<U;nt++){let it=nt*3.2,F=e()<.5?.3:.6;if(O<2){let W=O===0?D:T-1.2,Z=w+(P-w)*F;a.box(Z-3,Z+3,it,it+.1,W,W+1.2,G),a.box(Z-3,Z+3,it+.95,it+1,W+(O===0?1.15:0),W+(O===0?1.2:.05),G),a.box(Z+2.95,Z+3,it-3.2,it+1,W+.55,W+.65,G)}else{let W=O===2?P:w-1.2,Z=T+(D-T)*F;a.box(W,W+1.2,it,it+.1,Z-3,Z+3,G),a.box(W+(O===2?1.15:0),W+(O===2?1.2:.05),it+.95,it+1,Z-3,Z+3,G),a.box(W+.55,W+.65,it-3.2,it+1,Z+2.95,Z+3,G)}}if(e()<.6){let nt=w+3+e()*(P-w-6),it=T+3+e()*(D-T-6);for(let[F,W]of[[-1,-1],[1,-1],[-1,1],[1,1]])a.box(nt+F*.9-.08,nt+F*.9+.08,H,H+2.2,it+W*.9-.08,it+W*.9+.08,J("#3a3330"));this.landmarks.push({kind:"tank",x:nt,y:H+2.2+x.lift,z:it})}e()<.35&&K(w,P,T,D)},me=(w,P,T,D)=>{let U=8+e()*3,H=8+e()*2,O=(w+P)/2+(e()-.5)*3,G=(T+D)/2+(e()-.5)*3,nt=J(B(["#a89a7c","#8c9a8a","#b8a58a","#9a8a90","#a0a8b0"]));n.box(O-U/2,O+U/2,$,3.4,G-H/2,G+H/2,nt,{su:U*1.8,sv:27.2,ou:0,ov:.25},!1),a.roof(O-U/2-.4,O+U/2+.4,G-H/2-.4,G+H/2+.4,3.4,1.4,J("#55504a"),U>H),b(O-U/2,O+U/2,G-H/2,G+H/2,5),st(w+.5,P-.5,T+.5,D-.5)},st=(w,P,T,D,U=1)=>{let O=J("#ffffff"),G=(it,F,W,Z)=>{let lt=Math.hypot(W-it,Z-F);p.face([it,$,F],[W-it,0,Z-F],[0,1.9,0],O,[0,0,lt/2,0,lt/2,1,0,1]),p.face([W,$,Z],[it-W,0,F-Z],[0,1.9,0],O,[0,0,lt/2,0,lt/2,1,0,1]),this.addCollider({minX:Math.min(it,W)-.05,maxX:Math.max(it,W)+.05,minZ:Math.min(F,Z)-.05,maxZ:Math.max(F,Z)+.05,maxY:1.9+.2,type:"fence"})},nt=(w+P)/2;U===1?(G(w,D,nt-2,D),G(nt+2,D,P,D)):G(w,D,P,D),G(P,D,P,T),G(P,T,w,T),G(w,T,w,D)},xt=(w,P,T)=>{let H=Math.cos(T),O=Math.sin(T),G=w-(Math.abs(H)*1.8+Math.abs(O)*4.4)/2,nt=w+(Math.abs(H)*1.8+Math.abs(O)*4.4)/2,it=P-(Math.abs(O)*1.8+Math.abs(H)*4.4)/2,F=P+(Math.abs(O)*1.8+Math.abs(H)*4.4)/2;a.box(G,nt,$+.1,$+.75,it,F,J(B(["#5a3a2a","#3a3a3a","#6a5a3a"]))),a.box(G+.3,nt-.3,$+.75,$+1.3,it+.5,F-.8,J("#2a2624")),this.addCollider({minX:G,maxX:nt,minZ:it,maxZ:F,maxY:$+1.3,type:"prop"})},Nt=[],mt=["#e8322a","#1f6fd6","#16a35a","#f2a81a","#7a3ad6"],Yt=(w,P,T,D)=>{c.plane(w,P,T,D,$+.01,J("#9c9a94"));let U=(w+P)/2,H=(T+D)/2+2,O=J(B(mt));a.box(U-11,U+11,5.2,6,H-7,H+7,J("#f2f2f2")),f.box(U-11.05,U+11.05,5.4,5.9,H-7.05,H+7.05,O);for(let[Z,lt]of[[-8,-4],[8,-4],[-8,4],[8,4]])a.box(U+Z-.3,U+Z+.3,$,5.2,H+lt-.3,H+lt+.3,J("#d8d8d8")),this.addCollider({minX:U+Z-.3,maxX:U+Z+.3,minZ:H+lt-.3,maxZ:H+lt+.3,maxY:5.2,type:"pole"});for(let Z of[-5,5]){a.box(U+Z-.9,U+Z+.9,$,$+.25,H-3.5,H+3.5,J("#cfcac0"));for(let lt of[-1.8,1.8])a.box(U+Z-.4,U+Z+.4,$+.25,2,H+lt-.3,H+lt+.3,O);this.addCollider({minX:U+Z-.9,maxX:U+Z+.9,minZ:H-3.5,maxZ:H+3.5,maxY:2,type:"prop"})}let G=w+4,nt=P-4,it=T+2,F=T+10;a.box(G,nt,$,4.5,it,F,J("#e8e4dc")),f.box(G,nt,3.6,4,F,F+.1,O),o.face([G,$,F+.04],[nt-G,0,0],[0,3.3,0],J("#ffffff"),[0,0,(nt-G)/6,0,(nt-G)/6,1,0,1]),b(G,nt,it,F,4.5);let W={x:P-3,z:D-3};a.box(W.x-.3,W.x+.3,$,7,W.z-.3,W.z+.3,J("#555")),Nt.push({text:"GAS",sub:"$4.19",x:W.x,y:8.5,z:W.z,w:3.2,h:3,col:O.getStyle(),face:"both"}),this.addCollider({minX:W.x-.3,maxX:W.x+.3,minZ:W.z-.3,maxZ:W.z+.3,maxY:10,type:"pole"})},ie=(w,P,T,D,U=!0)=>{c.plane(w,P,T,D,$+.01,J("#6e6e72"));let H=14,O=U?T+1:D-1-H,G=O+H,nt=J(B(["#e8dcc8","#d8c8b0","#f0e8dc","#cfd6dc"]));a.box(w+1,P-1,$,6.5,O,G,nt);let it=U?G:O,F=U?1:-1,W=P-w-2;o.face(F>0?[w+1,$,it+.04]:[P-1,$,it-.04],[F*W,0,0],[0,4.2,0],J("#ffffff"),[0,0,W/6,0,W/6,1,0,1]);let Z=Math.floor(W/9);for(let vt=0;vt<Z;vt++){let pt=w+1.5+vt*(W/Z),Gt=pt+W/Z-1;f.box(pt,Gt,4.6,5.5,it-(F>0?0:.15),it+(F>0?.15:0),J(B(V)))}a.box(w+1,P-1,6.5,7.2,it-(F>0?0:1.5),it+(F>0?1.5:0),J("#b8b0a0")),b(w+1,P-1,O,G,6.5);let lt=U?G+9:O-9;for(let vt=w+4;vt<P-3;vt+=3.2)a.box(vt-.05,vt+.05,$+.01,$+.02,lt-2.6,lt+2.6,J("#eee")),e()<.4&&this.parkedSpots.push({x:vt+1.6,z:lt,h:U?Math.PI:0});Nt.push({text:B(["PALM PLAZA","BAYSIDE CENTER","SUNSET MALL","CORAL COURT"]),sub:"",x:P-3,y:9,z:U?D-2:T+2,w:6,h:2.2,col:"#1d3b6e",face:"both"}),a.box(P-3.2,P-2.8,$,8,(U?D-2:T+2)-.2,(U?D-2:T+2)+.2,J("#555"))},Qt=(w,P,T,D)=>{let U=4+Math.floor(e()*3),H=3.2,O=J("#bdb8ae");for(let G=0;G<=U;G++){let nt=G*H;a.box(w,P,nt+(G?0:$),nt+.35+(G?0:$),T,D,O),G&&(a.box(w,P,nt+.35,nt+1.2,T,T+.3,J("#cfcac0")),a.box(w,P,nt+.35,nt+1.2,D-.3,D,J("#cfcac0")),a.box(w,w+.3,nt+.35,nt+1.2,T,D,J("#cfcac0")),a.box(P-.3,P,nt+.35,nt+1.2,T,D,J("#cfcac0")))}for(let G=w+.3;G<P;G+=8)for(let nt=T+.3;nt<D;nt+=8)a.box(G,G+.6,$,U*H,nt,nt+.6,J("#a8a399"));f.box(w+2,w+9,U*H-2.2,U*H-.8,D,D+.15,J("#3dd6ff")),b(w,P,T,D,U*H+1.2);for(let G=0;G<4;G++)this.landmarks.push({kind:"deckCar",x:w+4+e()*(P-w-8),y:U*H+.35,z:T+4+e()*(D-T-8),h:e()<.5?0:Math.PI})},ve=(w,P,T,D)=>{c.plane(w,P,T,D,$+.01,J("#7a7672"));let U=J(B(["#e8c8a0","#d8e0d0","#f0d0c0","#c8d8e8"])),H=T+1,O=T+10;a.box(w+1,P-1,$,6.8,H,O,U),a.box(w+1,P-1,3.3,3.55,O,O+2,J("#b8b2a8")),a.box(w+1,P-1,3.55,4.5,O+1.9,O+2,J("#ececec")),a.box(w+1,P-1,6.8,7.3,H-.3,O+2.3,J("#7a3a2a"));for(let G=w+3;G<P-2;G+=4.5)for(let nt of[$,3.55])a.box(G,G+1.1,nt,nt+2.2,O,O+.05,J(B(["#2f5f8f","#8f2f2f","#2f7f5f"]))),a.box(G+1.6,G+3.1,nt+1,nt+2,O,O+.05,J("#203040"));b(w+1,P-1,H,O,7.3);for(let G=w+4;G<P-3;G+=3.2)e()<.45&&this.parkedSpots.push({x:G,z:O+7,h:Math.PI,types:[["sedan",40],["compact",30],["van",15],["muscle",15]]});Nt.push({text:"MOTEL",sub:B(["VACANCY","NO VACANCY","WEEKLY RATES"]),x:P-4,y:9.5,z:D-3,w:5,h:3,col:"#c8142a",face:"both"}),a.box(P-4.2,P-3.8,$,8,D-3.2,D-2.8,J("#555")),this.addCollider({minX:P-4.3,maxX:P-3.7,minZ:D-3.3,maxZ:D-2.7,maxY:11,type:"pole"})};this.signs=Nt;let ft=["#f4f1ea","#ece6dc","#f7f7f5","#e6e0d4","#d9d4cc"],_t=(w,P,T,D,U)=>{let H=P-w,O=D-T,G=(w+P)/2,nt=(T+D)/2,it=J("#2f5a2a"),F=2.2,W=(ze,Di,ki,Jn)=>{v(0),a.terrainSlab(ze,Di,ki,Jn,F,it),this.addCollider({minX:ze,maxX:Di,minZ:ki,maxZ:Jn,maxY:F+y(ze,Di,ki,Jn),minY:E(ze,Di,ki,Jn)-3,type:"fence"})};W(w,G-4,D-.8,D),W(G+4,P,D-.8,D),W(w,P,T,T+.8),W(w,w+.8,T,D),W(P-.8,P,T,D),v(y(w+3,P-3,T+3,D-3)),a.box(w+3,P-3,-16,$+.2,T+3,D-3,J("#cfc6b6"));let Z=J(B(ft)),lt=w+8,vt=w+8+H*.5,pt=T+7,Gt=T+7+O*.42;a.box(lt,vt,$,4.2,pt,Gt,Z),m.box(lt+.6,vt-.6,$,4,Gt,Gt+.06,J("#ffffff"),{su:4,sv:4,ou:0,ov:0},!1);let Ot=lt+H*.18,_e=Math.min(P-6,Ot+H*.5),Ve=pt-1,se=Gt+3;a.box(Ot,_e,4.2,7.6,Ve,se,Z),m.box(Ot+.6,_e-.6,4.4,7.4,se,se+.06,J("#ffffff"),{su:4,sv:4,ou:0,ov:0},!1),a.box(Ot-.8,_e+.8,7.6,7.85,Ve-.8,se+1.6,J("#e8e4dc")),a.box(lt-.6,vt+.6,4.2,4.4,Gt,Gt+2.4,J("#e8e4dc")),b(lt,vt,pt,Gt,4.4),b(Ot,_e,Ve,se,7.9);let Le=P-16,fe=T+7;a.box(Le,Le+9,$,3.4,fe,fe+7,Z),a.box(Le+1,Le+8,$,2.8,fe+7,fe+7.05,J("#3a3f45")),b(Le,Le+9,fe,fe+7,3.4),d.box(G-3,G+3,$-.1,$+.02,fe+7,D-1,J("#9a9590")),this.parkedSpots.push({x:Le+4.5,z:fe+11,h:0,types:[["sports",40],["suv",30],["muscle",20],["sedan",10]]});let ni=lt,zi=Gt+4;d.box(ni-1.5,ni+16,$,$+.25,zi-1.5,zi+8.5,J("#ffffff")),g.plane(ni,ni+14.5,zi,zi+7,$+.27,J("#36d0f0")),this.landmarks.push({kind:"poolLight",x:ni+7,y:$+.3+g.lift,z:zi+3.5});for(let ze=0;ze<4;ze++)this.palms.push({x:w+3+e()*(H-6),z:T+2.5+ze%2*(O-5),s:.9+e()*.4});for(let ze=0;ze<3;ze++)a.box(ni+2+ze*3,ni+3.2+ze*3,$+.25,$+.6,zi+7.6,zi+9.4,J("#f2f2f2"));v(0)};for(let w=0;w<qt;w++)for(let P=0;P<qt;P++){let T=ei(w,P),D=fo(w,P),U=T.x0+Yn,H=T.x1-Yn,O=T.z0+Yn,G=T.z1-Yn,nt=J(D==="hood"||D==="court"?"#a49c90":"#bdb8ae");c.terrainSlab(T.x0,T.x1,T.z0,T.z0+Yn,$,nt),c.terrainSlab(T.x0,T.x1,T.z1-Yn,T.z1,$,nt),c.terrainSlab(T.x0,T.x0+Yn,O,G,$,nt),c.terrainSlab(T.x1-Yn,T.x1,O,G,$,nt);let it=E(U,H,O,G);if(D==="park"){h.terrainPlane(U,H,O,G,$,J("#ffffff"),8),v(it),c.plane(U,H,(O+G)/2-1.5,(O+G)/2+1.5,$+.02,J("#d8cfc0")),c.plane((U+H)/2-1.5,(U+H)/2+1.5,O,G,$+.02,J("#d8cfc0"));let F=e()<.5?U+6:(U+H)/2+6,W=e()<.5?O+6:(O+G)/2+6;g.plane(F,F+14,W,W+12,$+.03,J("#3a8fb0"));let Z=(U+H)/2,lt=(O+G)/2;a.box(Z-3,Z+3,$,$+.7,lt-3,lt+3,J("#cfcac0")),g.plane(Z-2.6,Z+2.6,lt-2.6,lt+2.6,$+.72,J("#58c0e0")),a.box(Z-.4,Z+.4,$,$+2.5,lt-.4,lt+.4,J("#cfcac0")),this.addCollider({minX:Z-3,maxX:Z+3,minZ:lt-3,maxZ:lt+3,maxY:$+.9+it,type:"prop"}),v(0);for(let vt=0;vt<18;vt++){let pt=U+2+e()*(H-U-4),Gt=O+2+e()*(G-O-4);Math.abs(pt-Z)<3||Math.abs(Gt-lt)<3||pt>F-1&&pt<F+15&&Gt>W-1&&Gt<W+13||this.trees.push({x:pt,z:Gt,s:1+e()*.8})}}else if(D==="parking"){c.plane(U,H,O,G,$+.01,J("#7d7d80"));for(let F=0;F<3;F++){let W=O+9+F*17;for(let Z=0;Z<9;Z++){let lt=U+4+Z*5.6;a.box(lt-2.5,lt-2.4,$+.02,$+.03,W-3,W+3,J("#eee")),e()<.55&&this.parkedSpots.push({x:lt,z:W,h:F%2?0:Math.PI})}}}else if(D==="rich")h.terrainPlane(U,H,O,G,$+.005,J("#ffffff"),8),_t(U,H,O,G);else if(D==="observatory"){h.terrainPlane(U,H,O,G,$+.005,J("#ffffff"),8),v(y(U+6,H-6,O+6,G-6));let F=(U+H)/2,W=(O+G)/2-4;a.box(U+6,H-6,-14,$+.3,O+6,G-6,J("#d9d2c4")),a.box(F-16,F+16,$+.3,9,W-8,W+8,J("#f2eee6"));for(let Z=-14;Z<=14;Z+=4)a.box(F+Z-.5,F+Z+.5,$+.3,9,W+8,W+8.6,J("#e6e0d4"));b(F-16,F+16,W-8,W+8,9),a.box(F-5,F+5,9,14,W-5,W+5,J("#ece6da")),b(F-5,F+5,W-5,W+5,14),this.landmarks.push({kind:"dome",x:F,y:14+a.lift,z:W,r:6.4}),this.landmarks.push({kind:"dome",x:F-13,y:9+a.lift,z:W,r:3}),this.landmarks.push({kind:"dome",x:F+13,y:9+a.lift,z:W,r:3});for(let Z=0;Z<6;Z++)this.palms.push({x:U+4+Z*10,z:G-4,s:1.1});v(0),this.observatory={x:F,z:T.z1+5}}else if(D==="hood"||D==="court"){c.terrainPlane(U,H,O,G,$+.005,J("#8d8478"));let F=(U+H)/2,W=(O+G)/2;if(D==="court"){a.box(U+6,H-6,$,$+.03,O+10,G-10,J("#3c6e8f")),a.box(U+10,H-10,$+.03,$+.05,O+14,G-14,J("#b5543a")),a.box(F-.1,F+.1,$+.05,$+.06,O+14,G-14,J("#ffffff"));for(let Z of[O+13,G-13]){let lt=Z<W?1:-1;a.box(F-.12,F+.12,$,3.9,Z-.12,Z+.12,J("#222")),a.box(F-.9,F+.9,3,4.1,Z+lt*.6-.04,Z+lt*.6+.04,J("#f2f2f2")),a.box(F-.25,F+.25,3.05,3.1,Z+lt*.75,Z+lt*1.2,J("#ff5a1a")),this.addCollider({minX:F-.2,maxX:F+.2,minZ:Z-.2,maxZ:Z+.2,maxY:4,type:"pole"})}st(U+5,H-5,O+9,G-9);for(let Z=0;Z<5;Z++)this.trees.push({x:U+2+Z*12,z:O+3,s:.9});this.landmarks.push({kind:"mural",x:U+2,z:G-2})}else{let Z=[[U,F-1,O,W-1],[F+1,H,O,W-1],[U,F-1,W+1,G],[F+1,H,W+1,G]];for(let[lt,vt,pt,Gt]of Z){let Ot=e();Ot<.1?ve(lt,vt,pt,Gt):Ot<.16?Yt(lt,vt,pt,Gt):Ot<.5?Vt(lt+1,vt-1,pt+1,Gt-1):Ot<.8?me(lt,vt,pt,Gt):(u.plane(lt+1,vt-1,pt+1,Gt-1,$+.02,J("#7a6a55"),10),xt(lt+8,pt+9,e()*3),e()<.6&&xt(vt-8,Gt-9,e()*3),st(lt+.5,vt-.5,pt+.5,Gt-.5),this.landmarks.push({kind:"barrel",x:(lt+vt)/2,z:(pt+Gt)/2}))}}for(let Z=T.x0+12;Z<T.x1-6;Z+=30)e()<.5&&this.trees.push({x:Z,z:T.z1-1.1,s:.7,street:!0})}else if(D==="plaza"){c.plane(U,H,O,G,$+.01,J("#d9cdb8"));for(let Z=0;Z<6;Z++)c.plane(U+Z*9.4,U+Z*9.4+.6,O,G,$+.015,J("#a99880"));let F=(U+H)/2,W=(O+G)/2;a.box(F-9,F+9,$,$+.8,W-9,W+9,J("#cfc8bb")),g.plane(F-8.4,F+8.4,W-8.4,W+8.4,$+.75,J("#4fc6e8")),a.box(F-1.2,F+1.2,$,$+4.5,W-1.2,W+1.2,J("#bfb6a6")),this.addCollider({minX:F-9,maxX:F+9,minZ:W-9,maxZ:W+9,maxY:$+1,type:"prop"}),this.landmarks.push({kind:"statue",x:F,y:$+4.5,z:W}),this.landmarks.push({kind:"jets",x:F,y:$+.8,z:W});for(let[Z,lt]of[[U+4,O+4],[H-4,O+4],[U+4,G-4],[H-4,G-4],[F,O+4],[F,G-4],[U+4,W],[H-4,W]])this.palms.push({x:Z,z:lt,s:1.15});for(let[Z,lt,vt]of[[F-13,W,Math.PI/2],[F+13,W,-Math.PI/2],[F,W-13,0],[F,W+13,Math.PI]])this.props.bench.push({x:Z,z:lt,h:vt})}else if(D==="arena"){c.plane(U,H,O,G,$+.005,J("#a8a49c"));let F=(U+H)/2,W=(O+G)/2;this.landmarks.push({kind:"arena",x:F,z:W,r:25}),this.addCollider({minX:F-22,maxX:F+22,minZ:W-22,maxZ:W+22,maxY:22,type:"building"}),this.addCollider({minX:F-25,maxX:F+25,minZ:W-12,maxZ:W+12,maxY:22,type:"building"}),this.addCollider({minX:F-12,maxX:F+12,minZ:W-25,maxZ:W+25,maxY:22,type:"building"})}else{if(D==="residential"?h.terrainPlane(U,H,O,G,$+.005,J("#ffffff"),8):c.terrainPlane(U,H,O,G,$+.005,J("#a8a49c")),v(it),D==="residential"&&e()<.15&&it===0)v(0),ie(U,H,O,G,e()<.5);else if(D==="residential"){v(0);let F=(U+H)/2,W=(O+G)/2;Q(U,F-1,O,W-1),Q(F+1,H,O,W-1),Q(U,F-1,W+1,G),Q(F+1,H,W+1,G)}else if(D==="downtown")if(w===5&&P===5){let F=ot(U+4,H-4,O+4,G-4,190,"glass"),W=(U+H)/2,Z=(O+G)/2;a.box(W-.6,W+.6,F,F+45,Z-.6,Z+.6,J("#d0d0d0")),f.box(W-1,W+1,F+44,F+46,Z-1,Z+1,J("#ff2040"))}else if(e()<.12){let F=(U+H)/2;Qt(U+1,F-1,O+1,G-1),ot(F+1,H-1,O+1,G-1,60+e()*80,"glass")}else if(e()<.35)ot(U+1,H-1,O+1,G-1,70+e()*90,e()<.5?"glass":"office");else{let F=(U+H)/2,W=(O+G)/2;ot(U,F-2,O,W-2,30+e()*100,e()<.5?"glass":"neon"),ot(F+2,H,O,W-2,30+e()*100,e()<.5?"glass":"office"),ot(U,F-2,W+2,G,30+e()*100,e()<.5?"office":"neon"),ot(F+2,H,W+2,G,30+e()*100,"glass")}else if(D==="midtown"){let F=(U+H)/2,W=(O+G)/2,Z=e();Z<.14?(Yt(U,F-1,O,G),ot(F+2,H,O,G,12+e()*25,"office")):Z<.28?ie(U,H,O,G,e()<.5):Z<.4?(Qt(U+2,F-2,O+2,G-2),ot(F+2,H,O,G,14+e()*30,e()<.3?"neon":"office")):Z<.7?(ot(U,H,O,W-2,12+e()*30,e()<.3?"neon":"office"),ot(U,F-2,W+2,G,10+e()*25,"office"),ot(F+2,H,W+2,G,10+e()*25,e()<.3?"neon":"office")):(ot(U,F-2,O,G,14+e()*35,"office"),ot(F+2,H,O,W-2,10+e()*25,"neon"),ot(F+2,H,W+2,G,10+e()*30,"office"))}else if(D==="beach"){let F=(U+H)/2,W=J(B(R)),Z=14+e()*28;if(n.box(U,F+6,0,Z,O+4,G-4,W,X(20,24)),K(U,F+6,O+4,G-4),b(U,F+6,O+4,G-4,Z),a.box(U,F+6,Z,Z+1,O+4,G-4,J("#fff")),e()<.6){let lt=J(B(V));f.box(F+6,F+6.25,Z-6,Z-4,O+8,G-8,lt)}u.plane(F+8,H,O,G,$+.01,J("#ffffff"),10),g.plane(F+10,F+20,O+10,O+22,$+.04,J("#3fd0e8"));for(let lt=0;lt<6;lt++)this.palms.push({x:F+9+e()*(H-F-10),z:O+2+e()*(G-O-4),s:.9+e()*.5})}else if(D==="industrial"){let F=(O+G)/2;e()<.5?(yt(U+2,H-2,O+2,F+6),wt(U+2,H-2,F+10,G-1)):(wt(U+1,H-1,O+1,F-8),yt(U+4,H-4,F-4,G-3))}v(0)}if(D==="downtown"||D==="midtown"||D==="beach"||D==="hood")for(let[W,Z]of[[0,30],[1,48],[2,30],[3,48]]){let lt=e(),vt=D==="hood"?lt<.5?"bin":"hydrant":lt<.35?"bench":lt<.65?"bin":lt<.85?"hydrant":"shelter",pt,Gt,Ot;W===0?(pt=T.x0+Z,Gt=T.z0+1,Ot=Math.PI):W===1?(pt=T.x0+Z,Gt=T.z1-1,Ot=0):W===2?(pt=T.x0+1,Gt=T.z0+Z,Ot=-Math.PI/2):(pt=T.x1-1,Gt=T.z0+Z,Ot=Math.PI/2),this.props[vt].push({x:pt,z:Gt,h:Ot})}if(D==="residential"||D==="midtown")for(let F=T.x0+8;F<T.x1-6;F+=16)e()<.6&&this.trees.push({x:F,z:T.z0+1.1,s:.7+e()*.3,street:!0}),e()<.6&&this.trees.push({x:F,z:T.z1-1.1,s:.7+e()*.3,street:!0});if(D==="rich"||D==="beach"||D==="downtown")for(let F=T.z0+8;F<T.z1-6;F+=D==="downtown"?24:14)this.palms.push({x:T.x0+1.1,z:F,s:.85+e()*.3,street:!0}),D==="rich"&&this.palms.push({x:T.x1-1.1,z:F+5,s:.85+e()*.3,street:!0})}let N=-xi-Xn/2,Bt=xi+Xn/2;c.box(-oe,oe,-3,$,-oe,N,J("#8fa070"),null),c.box(-oe,oe,-3,$,Bt,oe,J("#8fa070"),null),c.box(-oe,N,-3,$,N,Bt,J("#8fa070"),null),c.box(Bt,oe,-3,$,N,Bt,J("#c9b98a"),null),h.plane(-oe,oe,-oe,N,$+.01,J("#ffffff"),8),h.plane(-oe,oe,Bt,oe,$+.01,J("#ffffff"),8),h.plane(-oe,N,N,Bt,$+.01,J("#ffffff"),8),u.plane(Bt,oe,N,Bt,$+.01,J("#ffffff"),10),c.box(oe,580,-4,$,-oe,0,J("#c9b98a"),null),u.plane(oe,580,-oe,0,$+.01,J("#ffffff"),10);for(let w=0;w<40;w++)this.palms.push({x:Bt+4+e()*(575-Bt-4),z:-oe+10+e()*(oe-20),s:.9+e()*.6});for(let w=0;w<120;w++){let P=Math.floor(e()*3),T,D;P===0?(T=-oe+4+e()*(2*oe-8),D=-oe+4+e()*26):P===1?(T=-oe+4+e()*(oe*2-100),D=oe-4-e()*26):(T=-oe+4+e()*26,D=-oe+4+e()*(2*oe-8)),this.trees.push({x:T,z:D,s:1+e()*.8})}for(let w of[100,180,260,340,420]){let P={minX:oe-2,maxX:640,minZ:w-8,maxZ:w+8};this.piers.push(P),d.box(P.minX,P.maxX,-3,.4,P.minZ,P.maxZ,J("#ffffff"),null);for(let T=P.minX+6;T<P.maxX;T+=12)a.box(T-.4,T+.4,-3,1.2,P.minZ-.4,P.minZ+.4,J("#5a4632")),a.box(T-.4,T+.4,-3,1.2,P.maxZ-.4,P.maxZ+.4,J("#5a4632"))}for(let w of[140,300])a.box(594,595,0,30,w-1,w+1,J("#d4a020")),a.box(605,606,0,30,w-1,w+1,J("#d4a020")),a.box(570,620,30,33,w-1.5,w+1.5,J("#d4a020"));let gt=(w,P,T,D,U,H,O,G)=>{let nt={x:w,z:P,dx:T,dz:D,len:U,w:H,h:O};this.ramps.push(nt);let it=-D,F=T,W=[w+it*H/2,$,P+F*H/2],Z=[w-it*H/2,$,P-F*H/2],lt=w+T*U,vt=P+D*U,pt=[lt-it*H/2,$+O,vt-F*H/2],Gt=[lt+it*H/2,$+O,vt+F*H/2],Ot=[lt-it*H/2,0,vt-F*H/2],_e=[lt+it*H/2,0,vt+F*H/2],Ve=J("#d6c34a"),se=J("#555");a.tri(W,Z,pt,Ve),a.tri(W,pt,Gt,Ve),a.tri(Z,Ot,pt,se),a.tri(W,Gt,_e,se),a.tri(pt,Ot,_e,se),a.tri(pt,_e,Gt,se),this.stuntJumps.push({x:lt,z:vt,dx:T,dz:D,done:!1,label:G})};{let w=ei(5,0);gt(w.x0+8,w.z1-12,1,0,14,6,3.2,"Park Hop");let P=ei(7,9);gt(P.x0+12,(P.z0+P.z1)/2+12,1,0,14,6,3.2,"Fountain Flyer"),gt(530,-300,1,0,16,7,4,"Ocean Launch"),gt(548,-120,0,1,14,6,3,"Beach Bump");let T=ei(9,1);gt(T.x0+10,T.z1-14,1,0,14,6,3.4,"Rooftop Peek");let D=ei(4,6);gt((D.x0+D.x1)/2-8,D.z0+8,0,1,14,6,3,"Midtown Leap")}let Rt=(w,P,T)=>{let D=ei(w,P),U=(D.x0+D.x1)/2,H=(D.z0+D.z1)/2;return T==="s"?{x:U,z:D.z1-2,rx:U,rz:D.z1+5}:T==="n"?{x:U,z:D.z0+2,rx:U,rz:D.z0-5}:T==="e"?{x:D.x1-2,z:H,rx:D.x1+5,rz:H}:{x:D.x0+2,z:H,rx:D.x0-5,rz:H}};this.locations={ines:{...Rt(1,6,"e"),name:"Ines' Garage",color:"#ff9f1a",icon:"I"},dex:{...Rt(10,8,"w"),name:"Dex (Docks)",color:"#ff9f1a",icon:"D"},safehouse:{...Rt(2,7,"n"),name:"Safehouse",color:"#3ddc84",icon:"H"},hospital:{...Rt(7,2,"s"),name:"Solano General",color:"#ff4d6d",icon:"+"},police:{...Rt(5,8,"n"),name:"Police HQ",color:"#4d8dff",icon:"P"},gunshop:{...Rt(8,6,"w"),name:"Iron & Lead",color:"#e0e0e0",icon:"G"},respray:{...Rt(3,4,"s"),name:"Fresh Coat Respray",color:"#c77dff",icon:"R"},gunshop2:{...Rt(11,2,"w"),name:"Iron & Lead",color:"#e0e0e0",icon:"G"},respray2:{...Rt(9,10,"n"),name:"Fresh Coat Respray",color:"#c77dff",icon:"R"}};for(let w of["respray","respray2"]){let P=this.locations[w];a.box(P.x-4,P.x+4,$,$+.03,P.z-1.5,P.z+1.5,J("#c77dff"))}let Et=new Ge;this.buildFreeway(Et,a,f),this.trees=this.trees.filter(w=>Math.abs(co(w.x,w.z))>10),this.palms=this.palms.filter(w=>Math.abs(co(w.x,w.z))>10);let Dt={minX:576,maxX:700,minZ:-262,maxZ:-238};this.piers.push(Dt),d.box(Dt.minX,Dt.maxX,-3,.4,Dt.minZ,Dt.maxZ,J("#ffffff"),null);for(let w=Dt.minX+6;w<Dt.maxX;w+=12)for(let P of[Dt.minZ,Dt.maxZ])a.box(w-.4,w+.4,-3,1.2,P-.4,P+.4,J("#5a4632"));for(let w=Dt.minX+4;w<Dt.maxX;w+=3)for(let P of[Dt.minZ+.2,Dt.maxZ-.2])a.box(w-.06,w+.06,.4,1.4,P-.06,P+.06,J("#e8e2d6"));this.addCollider({minX:Dt.minX,maxX:Dt.maxX,minZ:Dt.minZ-.3,maxZ:Dt.minZ+.3,maxY:1.5,minY:0,type:"fence"}),this.addCollider({minX:Dt.minX,maxX:Dt.maxX,minZ:Dt.maxZ-.3,maxZ:Dt.maxZ+.3,maxY:1.5,minY:0,type:"fence"}),this.landmarks.push({kind:"ferris",x:662,z:-250}),this.addCollider({minX:657,maxX:667,minZ:-262,maxZ:-238,maxY:50,type:"building"}),this.landmarks.push({kind:"lighthouse",x:566,z:-498}),this.buildAirport({walk:c,grass:h,plain:a,gls:s,neon:f,wood:d}),this.addCollider({minX:562,maxX:570,minZ:-502,maxZ:-494,maxY:34,type:"building"});let kt=ai(555);for(let w=0;w<20;w++){let P,T,D=0;do P=-xi+kt()*qt*gr,T=-xi+kt()*qt*gr,D++;while(D<50&&(this.isRoad(P,T)||this.query(P,T,1.5).length));this.packages.push({x:P,z:T,taken:!1})}for(let w=0;w<qt;w++)for(let P=0;P<qt;P++){let T=ei(w,P);for(let D=T.x0+10;D<T.x1-5;D+=26)this.lamps.push({x:D,z:T.z0+.6,dir:Math.PI}),this.lamps.push({x:D,z:T.z1-.6,dir:0});for(let D=T.z0+10;D<T.z1-5;D+=26)this.lamps.push({x:T.x0+.6,z:D,dir:-Math.PI/2}),this.lamps.push({x:T.x1-.6,z:D,dir:Math.PI/2})}let z=w=>new $t({map:w.map,vertexColors:!0,roughnessMap:w.rm,metalnessMap:w.rm,roughness:1,metalness:1,emissive:new St("#ffffff"),emissiveMap:w.emissive,emissiveIntensity:0,envMapIntensity:1.2}),C=z(Qc("office",1234)),j=z(Qc("glass",4321)),rt=hd(),dt=new $t({map:rt.map,roughnessMap:rt.rm,metalnessMap:rt.rm,roughness:1,metalness:1,emissive:new St("#ffffff"),emissiveMap:rt.emissive,emissiveIntensity:.3});this.buildingMats=[C,j],this.shopMat=dt;let at=C;this.buildingMat=at;let Wt=new $t({vertexColors:!0,roughness:.75,metalness:.05}),Ct=sd(),Ut=new $t({vertexColors:!0,map:Ct,roughness:.92});this.walkMat=Ut;let ge=new $t({map:rd(),roughness:1}),Mt=new $t({map:od(),roughness:1,color:"#d9c7a0"}),Ht=new $t({map:ad(),roughness:.85}),Jt=new le({vertexColors:!0});this.neonMat=Jt;let ne=new $t({vertexColors:!0,roughness:.05,metalness:.1,emissive:"#06303c"}),Ft=(w,P)=>{for(let T=0;T<w.count;T++)w.uv[T*2]=w.pos[T*3]/P+w.pos[T*3+1]/P,w.uv[T*2+1]=w.pos[T*3+2]/P};Ft(c,4),Ft(d,3);let Kt=(w,P,T=!0,D=!0)=>{if(!w.count)return null;let U=new At(w.build(),P);return U.castShadow=T,U.receiveShadow=D,U.matrixAutoUpdate=!1,U.updateMatrix(),i.add(U),U};Kt(n,C,!0,!0),Kt(s,j,!0,!0),Kt(o,dt,!1,!0);let ae=ud();this.adMat=new $t({map:ae,emissiveMap:ae,emissive:new St("#ffffff"),emissiveIntensity:.15,roughness:.5}),Kt(l,this.adMat,!1,!1),this.buildProps(),this.buildMountains(),this.buildLandmarks();let Ae=pd();this.fwyMat=new $t({map:Ae,roughness:.85}),Kt(Et,this.fwyMat,!0,!0);let Y=fd();this.buildingMats.push(z(Y)),Kt(x,this.buildingMats[this.buildingMats.length-1],!0,!0),Kt(m,j,!1,!0);let Lt=dd();Kt(p,new $t({map:Lt,alphaTest:.4,side:Ue,roughness:.5,metalness:.6}),!1,!0),Kt(a,Wt,!0,!0),Kt(c,Ut,!1,!0),Kt(h,ge,!1,!0),Kt(u,Mt,!1,!0),Kt(d,Ht,!1,!0),Kt(f,Jt,!1,!1),Kt(g,ne,!1,!0),this.buildRoads(Kt),this.seaNormal=cd(),this.seaNormal.repeat.set(220,220);let et=new At(new je(6e3,6e3),new $t({color:"#0a4a5e",roughness:.12,metalness:.05,normalMap:this.seaNormal,normalScale:new ht(.7,.7),transparent:!0,opacity:.95,envMapIntensity:.75}));et.rotation.x=-Math.PI/2,et.position.y=fi,i.add(et),this.sea=et;let ct=new At(new je(6e3,6e3),new $t({color:"#2d4f50",roughness:1}));ct.rotation.x=-Math.PI/2,ct.position.y=-4,i.add(ct);let zt=new ee(.18,.28,3,6);zt.translate(0,1.5,0);let Pt=(w,P,T,D,U=0)=>{let H=new fs(w,U),O=H.attributes.position;for(let G=0;G<O.count;G++){let nt=1+Math.sin(O.getX(G)*5.1+O.getY(G)*3.7)*.08;O.setXYZ(G,O.getX(G)*nt,O.getY(G)*nt*.85,O.getZ(G)*nt)}return H.translate(P,T,D),H},re=pr([Pt(1.5,0,4.1,0,this.quality==="high"?1:0),Pt(1.1,.9,3.6,.4),Pt(1.15,-.7,3.7,-.6),Pt(1,.1,5,-.2)]);re.computeVertexNormals();let Ne=new $t({color:"#5e4128",roughness:1}),ii=new $t({color:"#ffffff",roughness:.85,flatShading:!0}),Me=this.trees.length,yi=new Xe(zt,Ne,Me),wi=new Xe(re,ii,Me),Ei=new ue,mn=new Ri,Ti=new k,nn=new k,wr=new St;this.trees.forEach((w,P)=>{mn.setFromAxisAngle(new k(0,1,0),e()*6.28),Ti.set(w.s,w.s,w.s),nn.set(w.x,this.groundHeight(w.x,w.z),w.z),Ei.compose(nn,mn,Ti),yi.setMatrixAt(P,Ei),wi.setMatrixAt(P,Ei),wr.setHSL(.25+e()*.08,.45+e()*.2,.28+e()*.1),wi.setColorAt(P,wr),this.addCollider({minX:w.x-.3*w.s,maxX:w.x+.3*w.s,minZ:w.z-.3*w.s,maxZ:w.z+.3*w.s,maxY:5*w.s+te(w.x,w.z),type:"tree"})}),yi.castShadow=wi.castShadow=!0,i.add(yi,wi);let ws=gy(),$n=this.palms.length,Es=new Xe(ws.trunk,new $t({color:"#9a7d5c",roughness:.95}),$n),In=new Xe(ws.crown,new $t({map:ws.leafTex,alphaTest:.45,side:Ue,roughness:.8}),$n);this.palms.forEach((w,P)=>{mn.setFromAxisAngle(new k(0,1,0),e()*6.28),Ti.set(w.s,w.s,w.s),nn.set(w.x,this.groundHeight(w.x,w.z),w.z),Ei.compose(nn,mn,Ti),Es.setMatrixAt(P,Ei),In.setMatrixAt(P,Ei),this.addCollider({minX:w.x-.3,maxX:w.x+.3,minZ:w.z-.3,maxZ:w.z+.3,maxY:7+te(w.x,w.z),type:"tree"})}),Es.castShadow=In.castShadow=!0,i.add(Es,In);let Er=new ee(.09,.12,6.5,6);Er.translate(0,3.25,0);let Tr=new bt(.12,.12,2);Tr.translate(0,6.4,.9);let Mo=new bt(.5,.18,.8);Mo.translate(0,6.3,1.8);let wl=xy([Er,Tr]),Ar=this.lamps.length;this.lampPoles=new Xe(wl,new $t({color:"#3a4046",roughness:.5,metalness:.7}),Ar),this.lampHeadMat=new le({color:"#777"}),this.lampHeads=new Xe(Mo,this.lampHeadMat,Ar);let I=ld();this.glowTex=I;let q=new je(12,12);q.rotateX(-Math.PI/2),this.lightPoolMat=new le({map:I,color:"#ffcf8a",transparent:!0,opacity:0,blending:Ze,depthWrite:!1}),this.lightPools=new Xe(q,this.lightPoolMat,Ar),this.lamps.forEach((w,P)=>{mn.setFromAxisAngle(new k(0,1,0),w.dir),Ti.set(1,1,1),nn.set(w.x,this.groundHeight(w.x,w.z),w.z),Ei.compose(nn,mn,Ti),this.lampPoles.setMatrixAt(P,Ei),this.lampHeads.setMatrixAt(P,Ei);let T=w.x+Math.sin(w.dir)*2.2,D=w.z+Math.cos(w.dir)*2.2;Ei.makeTranslation(T,te(T,D)+.05,D),this.lightPools.setMatrixAt(P,Ei),w.index=P,w.collider=this.addCollider({minX:w.x-.15,maxX:w.x+.15,minZ:w.z-.15,maxZ:w.z+.15,maxY:6.5+te(w.x,w.z),type:"lamp",lamp:w})}),this.lampPoles.castShadow=!0,this.lightPools.renderOrder=2,i.add(this.lampPoles,this.lampHeads,this.lightPools),this.buildMapCanvas()}knockLamp(t,e,i){if(!t.collider.alive)return;t.collider.alive=!1;let n=new ue,s=new Ri().setFromEuler(new Ci(0,0,0)),o=new k(i,0,-e).normalize();s.setFromAxisAngle(o,Math.PI/2-.15),s.multiply(new Ri().setFromAxisAngle(new k(0,1,0),t.dir)),n.compose(new k(t.x,this.groundHeight(t.x,t.z),t.z),s,new k(1,1,1)),this.lampPoles.setMatrixAt(t.index,n),this.lampPoles.instanceMatrix.needsUpdate=!0,this.lampHeads.setMatrixAt(t.index,n),this.lampHeads.instanceMatrix.needsUpdate=!0,n.makeScale(0,0,0),this.lightPools.setMatrixAt(t.index,n),this.lightPools.instanceMatrix.needsUpdate=!0}buildRoads(t){let e=new Ge,i=new Ge,n=new Ge,s=new Ge,o=new Ge,l=J("#ffffff"),a=J("#e4e4e4");for(let v=0;v<=qt;v++){let y=Fe(v),E=ms.has(v)?i:e;for(let b=0;b<qt;b++){let R=he[b]+Fe(b)/2,A=he[b+1]-Fe(b+1)/2;E.groundQuad(he[v]-y/2,he[v]+y/2,R,A,.01,(L,V)=>[(L-he[v]+y/2)/y,V/40],l);let S=he[b]+Fe(b)/2,_=he[b+1]-Fe(b+1)/2;if(E.groundQuad(S,_,he[v]-y/2,he[v]+y/2,.01,(L,V)=>[(V-he[v]+y/2)/y,L/40],l),ms.has(v)){o.terrainSlab(he[v]-cn,he[v]+cn,R+2,A-2,.3,J("#5a8a3a")),o.terrainSlab(S+2,_-2,he[v]-cn,he[v]+cn,.3,J("#5a8a3a"));let L=(V,B,X,tt)=>this.addCollider({minX:V,maxX:B,minZ:X,maxZ:tt,maxY:.45+Math.max(te(V,X),te(B,tt)),minY:-2,type:"median"});L(he[v]-cn,he[v]+cn,R+2,A-2),L(S+2,_-2,he[v]-cn,he[v]+cn);for(let V=R+10;V<A-6;V+=22)this.palms.push({x:he[v],z:V,s:.95});for(let V=S+10;V<_-6;V+=22)this.palms.push({x:V,z:he[v],s:.95})}}}let c=ai(4242),h=Object.values(this.locations),u=(v,y)=>h.every(E=>Math.hypot((E.rx??E.x)-v,(E.rz??E.z)-y)>12)&&Math.abs(co(v,y))>10;for(let v=1;v<qt;v++)if(!ms.has(v))for(let y=0;y<qt;y++){let E=he[y]+Fe(y)/2+9,b=he[y+1]-Fe(y+1)/2-9;for(let R=E;R<b;R+=11)for(let A of[-1,1]){if(c()>.3)continue;let S=he[v]+A*6.1,_=R;u(S,_)&&this.parkedSpots.push({x:S,z:_,h:A<0?0:Math.PI,curb:!0}),S=R,_=he[v]+A*6.1,c()<.5&&u(S,_)&&this.parkedSpots.push({x:S,z:_,h:A>0?Math.PI/2:-Math.PI/2,curb:!0})}}for(let v=0;v<=qt;v++)for(let y=0;y<=qt;y++){let E=he[v],b=he[y],R=Fe(v)/2,A=Fe(y)/2;n.groundQuad(E-R,E+R,b-A,b+A,.012,(_,L)=>[_/8,L/8],l);let S=(_,L,V,B)=>s.groundQuad(_,L,V,B,.03,()=>[.01,.01],a,1.5);for(let _ of[-1,1]){if(_<0&&y===0||_>0&&y===qt)continue;let L=_>0?b+A+.6:b-A-3.4;for(let X=E-R+.8;X<E+R-.6;X+=1.3)S(X,X+.65,L,L+2.8);let V=_>0?[E-R+.4,E-.3]:[E+.3,E+R-.4],B=_>0?b+A+3.8:b-A-4.2;S(V[0],V[1],B,B+.4)}for(let _ of[-1,1]){if(_<0&&v===0||_>0&&v===qt)continue;let L=_>0?E+R+.6:E-R-3.4;for(let X=b-A+.8;X<b+A-.6;X+=1.3)S(L,L+2.8,X,X+.65);let V=_>0?[b+.3,b+A-.4]:[b-A+.4,b-.3],B=_>0?E+R+3.8:E-R-4.2;S(B,B+.4,V[0],V[1])}}let f=(v,y)=>new $t({map:gd(v,y),roughness:.88}),d=f(16,!1),g=f(24,!0),x=tu(),m=new $t({map:x,roughness:.88});this.roadMats=[d,g,m];for(let v of this.roadMats)iu(v,1);this.roadMat=d,t(e,d,!1,!0),t(i,g,!1,!0),t(n,m,!1,!0),t(s,iu(new $t({vertexColors:!0,roughness:.7}),3),!1,!0),t(o,new $t({vertexColors:!0,roughness:.9}),!1,!0);let p=tu();p.repeat.set(130,130);let M=new At(new je(1040,1040),new $t({map:p,roughness:.9}));M.rotation.x=-Math.PI/2,M.position.y=-.03,M.receiveShadow=!0,this.scene.add(M)}buildFreeway(t,e,i){let{D:n,R:s,half:o}=un,l=n-s,a=[],c=(M,v,y,E)=>{let b=Math.hypot(y-M,E-v),R=Math.ceil(b/3);for(let A=0;A<R;A++)a.push([M+(y-M)*A/R,v+(E-v)*A/R])},h=(M,v,y,E)=>{let b=Math.ceil(Math.abs(E-y)*s/3);for(let R=0;R<b;R++){let A=y+(E-y)*R/b;a.push([M+Math.cos(A)*s,v+Math.sin(A)*s])}};c(-l,-n,l,-n),h(l,-l,-Math.PI/2,0),c(n,-l,n,l),h(l,l,0,Math.PI/2),c(l,n,-l,n),h(-l,l,Math.PI/2,Math.PI),c(-n,l,-n,-l),h(-l,-l,Math.PI,Math.PI*1.5);let u=a.length,f=J("#b9b4aa"),d=J("#8f8a82"),g=J("#d6d1c6"),x=0,m=a.map(([M,v],y)=>{let[E,b]=a[(y+1)%u],[R,A]=a[(y-1+u)%u],S=E-R,_=b-A,L=Math.hypot(S,_);S/=L,_/=L;let V=_,B=-S;return V*M+B*v<0&&(V=-V,B=-B),{x:M,z:v,y:vd(M,v),ox:V,oz:B}}),p=t.count;for(let M=0;M<=u;M++){let v=m[M%u];if(M>0){let y=m[M-1];x+=Math.hypot(v.x-y.x,v.z-y.z)}for(let y of[-1,1])t.pos.push(v.x+v.ox*o*y,v.y,v.z+v.oz*o*y),t.nor.push(0,1,0),t.col.push(1,1,1),t.uv.push(y<0?0:1,x/36);if(M>0){let y=p+(M-1)*2;t.idx.push(y,y+2,y+1,y+1,y+2,y+3)}}for(let M=0;M<u;M++){let v=m[M],y=m[(M+1)%u];for(let E of[-1,1]){let b=v.x+v.ox*o*E,R=v.z+v.oz*o*E,A=y.x+y.ox*o*E,S=y.z+y.oz*o*E,_=v.y<4.5,L=y.y<4.5,V=_?-.5:v.y-1.3,B=L?-.5:y.y-1.3,X=E>0?[[b,V,R],[A,B,S],[A,y.y,S],[b,v.y,R]]:[[A,B,S],[b,V,R],[b,v.y,R],[A,y.y,S]],tt=e.count;for(let mt of X)e.pos.push(mt[0],mt[1],mt[2]),e.nor.push(v.ox*E,0,v.oz*E),e.col.push(f.r,f.g,f.b),e.uv.push(.01,.01);if(e.idx.push(tt,tt+1,tt+2,tt,tt+2,tt+3),E<0&&v.y<1.2&&y.y<1.2||E>0&&v.y<1.2&&y.y<1.2&&v.z>0&&Math.abs(v.x)<18)continue;let K=o-.45,ot=v.x+v.ox*K*E,Q=v.z+v.oz*K*E,yt=y.x+y.ox*K*E,wt=y.z+y.oz*K*E,Tt=e.count;for(let mt of[[ot,v.y,Q],[yt,y.y,wt],[yt,y.y+1.05,wt],[ot,v.y+1.05,Q]])e.pos.push(mt[0],mt[1],mt[2]),e.nor.push(-v.ox*E,0,-v.oz*E),e.col.push(g.r,g.g,g.b),e.uv.push(.01,.01);E>0?e.idx.push(Tt,Tt+2,Tt+1,Tt,Tt+3,Tt+2):e.idx.push(Tt,Tt+1,Tt+2,Tt,Tt+2,Tt+3);let Vt=e.count;for(let mt of[[ot,v.y+1.05,Q],[yt,y.y+1.05,wt],[y.x+y.ox*o*E,y.y+1.05,y.z+y.oz*o*E],[v.x+v.ox*o*E,v.y+1.05,v.z+v.oz*o*E]])e.pos.push(mt[0],mt[1],mt[2]),e.nor.push(0,1,0),e.col.push(g.r,g.g,g.b),e.uv.push(.01,.01);e.idx.push(Vt,Vt+2,Vt+1,Vt,Vt+3,Vt+2,Vt,Vt+1,Vt+2,Vt,Vt+2,Vt+3);let me=Math.min(ot,yt,b,A),st=Math.max(ot,yt,b,A),xt=Math.min(Q,wt,R,S),Nt=Math.max(Q,wt,R,S);this.addCollider({minX:me-.05,maxX:st+.05,minZ:xt-.05,maxZ:Nt+.05,minY:Math.min(v.y,y.y)-.4,maxY:Math.max(v.y,y.y)+1.05,type:"barrier"})}if(v.y>4.5&&y.y>4.5){let E=e.count;for(let b of[[v.x-v.ox*o,v.y-1.3,v.z-v.oz*o],[v.x+v.ox*o,v.y-1.3,v.z+v.oz*o],[y.x+y.ox*o,y.y-1.3,y.z+y.oz*o],[y.x-y.ox*o,y.y-1.3,y.z-y.oz*o]])e.pos.push(b[0],b[1],b[2]),e.nor.push(0,-1,0),e.col.push(d.r,d.g,d.b),e.uv.push(.01,.01);e.idx.push(E,E+1,E+2,E,E+2,E+3,E,E+2,E+1,E,E+3,E+2)}if(M%10===0&&v.y>4.5&&(e.box(v.x-1,v.x+1,-.5,v.y-1.2,v.z-1,v.z+1,d),this.addCollider({minX:v.x-1,maxX:v.x+1,minZ:v.z-1,maxZ:v.z+1,minY:-1,maxY:v.y-1.3,type:"building"})),M%14===7){let E=v.x+v.ox*(o-.2),b=v.z+v.oz*(o-.2);e.box(E-.1,E+.1,v.y+1,v.y+8,b-.1,b+.1,J("#4a4f55"));let R=v.x+v.ox*(o-2),A=v.z+v.oz*(o-2);e.box(Math.min(E,R)-.08,Math.max(E,R)+.08,v.y+7.9,v.y+8.05,Math.min(b,A)-.08,Math.max(b,A)+.08,J("#4a4f55")),i.box(R-.35,R+.35,v.y+7.75,v.y+7.9,A-.35,A+.35,J("#ffe6b8"))}}this.fwyPath=m}buildAirport({walk:t,grass:e,plain:i,gls:n,neon:s}){let o=Cn,l=Pn;t.box(o.minX,o.maxX,-4,$,o.minZ,o.maxZ,J("#8fa070"),null),e.plane(o.minX,o.maxX,o.minZ,o.maxZ,$+.005,J("#ffffff"),8),t.box(l.minX,l.maxX,-4,$,l.minZ,l.maxZ,J("#9a958c"),null),i.box(l.minX+1,l.maxX-1,$,$+.06,un.D+un.half-.2,o.minZ+2,J("#36373b"));for(let h=un.D+un.half+2;h<o.minZ;h+=6)i.box(-.1,.1,$+.06,$+.075,h,h+3,J("#e8c547"));for(let h of[l.minX,l.maxX-.4])i.box(h,h+.4,$,$+1,l.minZ,l.maxZ,J("#d6d1c6")),this.addCollider({minX:h,maxX:h+.4,minZ:l.minZ,maxZ:l.maxZ,maxY:1.2,type:"barrier"});let a=J("#37383c"),c=J("#a6a49c");i.box(-280,12,$,$+.04,590,600,a),t.plane(20,130,590,622,$+.05,J("#6e6e72"));for(let h=25;h<128;h+=5.5)for(let u of[600,614])i.box(h-.05,h+.05,$+.01,$+.02,u-3,u+3,J("#eee")),Math.random()<.6&&this.parkedSpots.push({x:h+2.7,z:u,h:u<607?Math.PI:0});n.box(-260,-40,$,15,602,622,J("#7fa3c0"),{su:18,sv:22,ou:0,ov:0}),i.box(-266,-34,15,16.2,597,627,J("#e8e8ea"));for(let h=-255;h<=-45;h+=15)i.box(h-.3,h+.3,$,15,597.5,598.1,J("#d8d8da"));this.addCollider({minX:-260,maxX:-40,minZ:602,maxZ:622,maxY:16,type:"building"}),this.landmarks.push({kind:"airsign",x:-150,y:16.2,z:597});for(let h of[-220,-160,-100])i.box(h-1.5,h+1.5,4,7,622,636,J("#c8c8cc")),this.addCollider({minX:h-1.5,maxX:h+1.5,minZ:622,maxZ:636,minY:3.6,maxY:7.2,type:"building"});t.plane(-300,130,626,682,$+.05,c),i.box(-370,370,$,$+.06,684,698,a);for(let h=-370;h<370;h+=10)i.box(h,h+6,$+.06,$+.075,690.8,691.2,J("#e8c547"));for(let h of[-300,0,300])i.box(h-7,h+7,$,$+.06,698,706,a);this.runway={minX:-370,maxX:370,minZ:705,maxZ:735},i.box(-345,-305,$,$+.3,622,662,J("#5a5a5e")),this.landmarks.push({kind:"helipad",x:-325,y:$+.31,z:642});for(let h of[160,215,270])i.box(h-24,h+24,$,3,600,650,J("#8e9296")),this.landmarks.push({kind:"hangar",x:h,z:625}),this.addCollider({minX:h-24,maxX:h+24,minZ:600,maxZ:650,maxY:24,type:"building"});this.landmarks.push({kind:"tower",x:95,z:640}),this.addCollider({minX:91,maxX:99,minZ:636,maxZ:644,maxY:46,type:"building"}),this.airLights=[];for(let h=-370;h<=370;h+=30)for(let u of[704,736])this.airLights.push({x:h,z:u});for(let h=1;h<=6;h++)for(let u of[-1,1])this.airLights.push({x:u*(370+h*12),z:720});this.planeSlots=[{type:"skylark",x:-240,z:650,h:0},{type:"skylark",x:-205,z:650,h:0},{type:"vortex",x:-160,z:654,h:0},{type:"albatross",x:-70,z:655,h:0},{type:"hornet",x:-325,z:642,h:Math.PI/2}],this.locations.airport={x:0,z:600,name:"Solano International",icon:"\u2708",color:"#9fd3ff"}}buildLandmarks(){let t=this.scene,e=()=>new Yi({color:"#16222c",metalness:.3,roughness:.05,envMapIntensity:1.6});if(this.runway){let a=this.runway,c=md();c.repeat.set(1,(a.maxX-a.minX)/120);let h=new je(a.maxZ-a.minZ,a.maxX-a.minX);h.rotateX(-Math.PI/2),h.rotateY(Math.PI/2);let u=new At(h,this.runwayMat=new $t({map:c,roughness:.85}));u.position.set((a.minX+a.maxX)/2,$+.07,(a.minZ+a.maxZ)/2),u.receiveShadow=!0,iu(this.runwayMat,2),t.add(u);let f=new $t({color:"#ececec",roughness:.7});for(let m of[a.minX+6,a.maxX-18])for(let p=0;p<8;p++){let M=a.minZ+3+p*3.2,v=new At(new je(12,1.6).rotateX(-Math.PI/2),f);v.position.set(m+6,$+.09,M),t.add(v)}let d=this.airLights;this.airLightMat=new le({color:"#ffffff"});let g=new Xe(new bt(.5,.35,.5),this.airLightMat,d.length),x=new ue;d.forEach((m,p)=>{x.makeTranslation(m.x,$+.2,m.z),g.setMatrixAt(p,x)}),t.add(g)}let i=(a,c=.6,h=0,u={})=>new $t({color:a,roughness:c,metalness:h,...u}),n=(a,c,h,u,f,d=!0)=>{let g=new At(a,c);return g.position.set(h,u,f),g.castShadow=d,g.receiveShadow=!0,t.add(g),g};this.animated=[];let s=i("#dfe3e8",.25,.85),o=i("#d9a93a",.25,1);this.signMats=[];for(let a of this.signs||[]){let c=document.createElement("canvas");c.width=256,c.height=Math.round(256*a.h/a.w);let h=c.getContext("2d");h.fillStyle=a.col,h.fillRect(0,0,c.width,c.height),h.strokeStyle="rgba(255,255,255,0.8)",h.lineWidth=6,h.strokeRect(6,6,c.width-12,c.height-12),h.fillStyle="#ffffff",h.textAlign="center",h.textBaseline="middle",h.font=`900 ${Math.min(72,c.height*(a.sub?.42:.6))}px sans-serif`,h.fillText(a.text,c.width/2,c.height*(a.sub?.36:.52),c.width-24),a.sub&&(h.font=`700 ${c.height*.22}px sans-serif`,h.fillStyle="#ffe9a0",h.fillText(a.sub,c.width/2,c.height*.76,c.width-24));let u=new ci(c);u.colorSpace=Ie;let f=new $t({map:u,emissiveMap:u,emissive:new St("#ffffff"),emissiveIntensity:.3,roughness:.5});this.signMats.push(f);let d=new At(new bt(a.w,a.h,.3),[i("#333"),i("#333"),i("#333"),i("#333"),f,f]);d.position.set(a.x,a.y,a.z),d.castShadow=!0,t.add(d)}let l=this.landmarks.filter(a=>a.kind==="deckCar");if(l.length){let a=new bt(1.8,1.3,4.3).translate(0,.65,0),c=new Xe(a,new Yi({color:"#ffffff",metalness:.5,roughness:.35,clearcoat:1}),l.length),h=new ue,u=new Ri,f=new k(0,1,0),d=new St;l.forEach((g,x)=>{u.setFromAxisAngle(f,g.h),h.compose(new k(g.x,g.y,g.z),u,new k(1,1,1)),c.setMatrixAt(x,h),c.setColorAt(x,d.set(["#c0392b","#2980b9","#ecf0f1","#2c3e50","#7f8c8d","#111"][x%6]))}),c.castShadow=!0,t.add(c)}for(let a of this.landmarks)if(a.kind==="dome")n(new Ce(a.r,28,14,0,Math.PI*2,0,Math.PI/2),s,a.x,a.y,a.z),a.r>5&&n(new bt(1.4,a.r*.95,a.r*2.05),i("#22262b",.5,.3),a.x,a.y+a.r*.45,a.z);else if(a.kind==="tank")n(new ee(1.4,1.4,2.6,14),i("#7a5a3c",.9),a.x,a.y+1.3,a.z),n(new Xi(1.55,1,14),i("#4a4038",.8),a.x,a.y+3.1,a.z);else if(a.kind==="statue"){let c=new Ca(1.3,.38,80,10,2,3),h=n(c,o,a.x,a.y+2.2,a.z);this.animated.push({kind:"spin",obj:h,speed:.25})}else if(a.kind==="jets"){let c=new $t({color:"#dff6ff",transparent:!0,opacity:.55,roughness:.1});for(let h=0;h<8;h++){let u=h/8*Math.PI*2,f=n(new ee(.05,.12,1,6).translate(0,.5,0),c,a.x+Math.cos(u)*5.5,a.y,a.z+Math.sin(u)*5.5,!1);this.animated.push({kind:"jet",obj:f,phase:h*.7})}}else if(a.kind==="arena"){let c=n(new ee(a.r,a.r+1.5,18,48,1,!0),i("#c9ccd2",.4,.5,{side:Ue}),a.x,9.15,a.z);c.receiveShadow=!0,n(new Ce(a.r+1,48,10,0,Math.PI*2,0,Math.PI*.32),i("#e8ecf0",.35,.4),a.x,18.15-(a.r+1)*Math.cos(Math.PI*.32)+.5,a.z);let h=new At(new ee(a.r+.08,a.r+.08,3,48,1,!0),this.arenaLedMat=new le({color:"#2ad4ff"}));h.position.set(a.x,13,a.z),t.add(h);for(let u=0;u<4;u++){let f=u/4*Math.PI*2+Math.PI/4;n(new bt(8,5,4),i("#3a3f45",.4,.6),a.x+Math.cos(f)*(a.r+1),2.6,a.z+Math.sin(f)*(a.r+1)).rotation.y=-f}}else if(a.kind==="mural"){let c=document.createElement("canvas");c.width=512,c.height=256;let h=c.getContext("2d"),u=h.createLinearGradient(0,0,0,256);u.addColorStop(0,"#ff6a3d"),u.addColorStop(.55,"#ffc46b"),u.addColorStop(1,"#6a2c70"),h.fillStyle=u,h.fillRect(0,0,512,256),h.fillStyle="#ffe9a8",h.beginPath(),h.arc(256,150,60,0,Math.PI*2),h.fill(),h.fillStyle="#2a1030";for(let g of[80,420,460]){h.fillRect(g,90,8,170);for(let x=0;x<6;x++)h.beginPath(),h.ellipse(g+4,90,50,10,x*.5,0,Math.PI*2),h.fill()}h.fillRect(0,200,512,56),h.font="italic 900 64px sans-serif",h.textAlign="center",h.lineWidth=8,h.strokeStyle="#2a1030",h.fillStyle="#ffffff",h.strokeText("SOUTHSIDE",256,240),h.fillText("SOUTHSIDE",256,240);let f=new ci(c);f.colorSpace=Ie,n(new bt(.5,7,16),i("#9a5040",.9),a.x,$+3.5,a.z-8);let d=n(new je(16,7),i("#ffffff",.8,0,{map:f}),a.x+.26,$+3.5,a.z-8,!1);d.rotation.y=Math.PI/2,this.addCollider({minX:a.x-.25,maxX:a.x+.25,minZ:a.z-16,maxZ:a.z,maxY:7.2,type:"building"})}else if(a.kind==="barrel")n(new ee(.4,.4,1,12),i("#5a4a3a",.7,.5),a.x,$+.5,a.z),this.addCollider({minX:a.x-.4,maxX:a.x+.4,minZ:a.z-.4,maxZ:a.z+.4,maxY:1.2,type:"pole"}),(this.fires=this.fires||[]).push({x:a.x,y:$+1.05,z:a.z});else if(a.kind==="ferris"){let c=new xe;c.position.set(a.x,27,a.z),t.add(c);let h=i("#f4f4f4",.35,.6),u=new ee(.45,.6,28,8);for(let[v,y]of[[-9,-2],[9,-2],[-9,2],[9,2]]){let E=n(u,h,a.x+y,13.8,a.z+v);E.rotation.x=(v>0?1:-1)*.32}n(new ee(.8,.8,6,12).rotateZ(Math.PI/2),h,a.x,27,a.z);let f=new xe;c.add(f);let d=22;for(let v of[-1.4,1.4]){let y=new At(new Vn(d,.32,6,72).rotateY(Math.PI/2),h);y.position.x=v,f.add(y)}let g=18,x=this.ferrisBulbMat=new le({color:"#ffffff"}),m=new Xe(new Ce(.28,6,4),x,g*4),p=new ue,M=0;for(let v=0;v<g;v++){let y=v/g*Math.PI*2,E=new At(new bt(.2,d,.2),h);E.position.set(0,Math.cos(y)*d/2,Math.sin(y)*d/2),E.rotation.x=-y,f.add(E);for(let S of[.55,.78,1])for(let _ of S===1?[-1.4,1.4]:[0]){if(M>=g*4)break;p.makeTranslation(_,Math.cos(y)*d*S,Math.sin(y)*d*S),m.setMatrixAt(M++,p)}let b=new xe;b.position.set(0,Math.cos(y)*d,Math.sin(y)*d);let R=new At(new ee(1.3,1.1,2,8),i(["#ff4d6d","#ffd23d","#3dd6ff","#7dff5a"][v%4],.4,.2));R.position.y=-1.8,R.castShadow=!0;let A=new At(new Xi(1.4,.6,8),h);A.position.y=-.5,b.add(R,A),f.add(b),this.animated.push({kind:"gondola",obj:b,wheel:f})}m.count=M,f.add(m),this.animated.push({kind:"wheel",obj:f,speed:.06})}else if(a.kind==="hangar"){let c=new ee(24,24,50,32,1,!0,-Math.PI/2,Math.PI);c.rotateX(Math.PI/2);let h=n(c,i("#c4c9ce",.4,.7,{side:Ue}),a.x,3,a.z);h.scale.y=.85,n(new Aa(24,32,0,Math.PI),i("#9aa0a6",.6,.5,{side:Ue}),a.x,3,a.z-25).scale.y=.85;let u=n(new je(40,17),i("#3a3f45",.5,.6,{side:Ue}),a.x,11.5,a.z+25.05);u.receiveShadow=!1}else if(a.kind==="tower")n(new ee(2.6,3.4,36,16),i("#e6e4de",.5,.1),a.x,$+18,a.z),n(new ee(6,4.2,6,16),e(),a.x,$+39,a.z),n(new ee(6.6,6.6,.8,16),i("#3a3f45",.5,.6),a.x,$+42.4,a.z),n(new ee(.15,.15,6,6),i("#d0d0d0",.3,.8),a.x,$+45.8,a.z),this.towerBeacon=n(new Ce(.4,8,6),new le({color:new St(3,.2,.2)}),a.x,$+49,a.z,!1);else if(a.kind==="airsign"){let c=document.createElement("canvas");c.width=1024,c.height=128;let h=c.getContext("2d");h.fillStyle="#0d2a4a",h.fillRect(0,0,1024,128),h.fillStyle="#ffffff",h.font="bold 84px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("SOLANO INTERNATIONAL",512,68);let u=new ci(c);u.colorSpace=Ie;let f=n(new je(64,8),new $t({map:u,emissiveMap:u,emissive:new St("#ffffff"),emissiveIntensity:.4}),a.x,a.y+4.2,a.z-.1,!1);f.rotation.y=Math.PI,this.airSignMat=f.material}else if(a.kind==="helipad"){let c=document.createElement("canvas");c.width=256,c.height=256;let h=c.getContext("2d");h.fillStyle="#4a4a4e",h.fillRect(0,0,256,256),h.strokeStyle="#f2f2f2",h.lineWidth=10,h.beginPath(),h.arc(128,128,100,0,Math.PI*2),h.stroke(),h.fillStyle="#f2f2f2",h.font="bold 150px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("H",128,136);let u=new ci(c);u.colorSpace=Ie,n(new je(36,36).rotateX(-Math.PI/2),i("#ffffff",.8,0,{map:u}),a.x,a.y+.01,a.z,!1)}else if(a.kind==="lighthouse"){let h=new ee(2,3,30,16,10),u=[],f=h.attributes.position;for(let g=0;g<f.count;g++){let m=Math.floor((f.getY(g)+15)/30*5+.001)%2===1;u.push(m?.75:.95,m?.12:.95,m?.1:.95)}h.setAttribute("color",new Xt(u,3)),n(h,i("#ffffff",.6,0,{vertexColors:!0}),a.x,$+30/2,a.z),n(new ee(2.8,2.8,.4,16),i("#2a2c30",.5,.6),a.x,$+30+.2,a.z),this.lighthouseLamp=n(new ee(1.5,1.5,2.2,12),new le({color:"#fff4c8"}),a.x,$+30+1.5,a.z,!1),n(new Xi(1.9,1.6,12),i("#b01818",.5,.3),a.x,$+30+3.4,a.z);let d=new At(new Xi(5,90,16,1,!0).translate(0,-45,0).rotateZ(Math.PI/2),new le({color:"#fff6d0",transparent:!0,opacity:.12,blending:Ze,depthWrite:!1,side:Ue}));d.position.set(a.x,$+30+1.5,a.z),t.add(d),this.lighthouseBeam=d}}buildProps(){let t=this.scene,e=(u,f,d=.6,g=.2)=>({geo:pr(u),mat:new $t({color:f,roughness:d,metalness:g})}),i=(u,f,d,g,x,m)=>new bt(u,f,d).translate(g,x,m),n={bench:[e([i(1.8,.08,.45,0,.62,0),i(1.8,.4,.06,0,.9,-.2)],"#6b4a2e",.8,0),e([i(.08,.47,.4,-.8,.39,0),i(.08,.47,.4,.8,.39,0)],"#2b2f33",.4,.8)],bin:[e([new ee(.28,.25,.95,12).translate(0,.62,0)],"#2f5a3a",.5,.4)],hydrant:[e([new ee(.13,.16,.6,10).translate(0,.45,0),new Ce(.14,10,6).translate(0,.75,0),i(.42,.09,.09,0,.55,0)],"#c8261e",.45,.3)],shelter:[e([i(3.2,.1,1.5,0,2.6,-.1),i(.08,2.45,.08,-1.5,1.38,-.75),i(.08,2.45,.08,1.5,1.38,-.75),i(3,.08,.4,0,.6,-.6)],"#3a3f45",.4,.7),e([i(3,1.9,.04,0,1.55,-.8)],"#9fc3d8",.05,.6)]},s={bench:.5,bin:.3,hydrant:.2,shelter:0},o=new ue,l=new Ri,a=new k(0,1,0),c=new k(1,1,1),h=new k;for(let[u,f]of Object.entries(this.props))if(f.length){for(let d of n[u]){let g=new Xe(d.geo,d.mat,f.length);f.forEach((x,m)=>{l.setFromAxisAngle(a,x.h),h.set(x.x,this.groundHeight(x.x,x.z),x.z),o.compose(h,l,c),g.setMatrixAt(m,o)}),g.castShadow=!0,u==="shelter"&&d===n.shelter[1]&&(d.mat.transparent=!0,d.mat.opacity=.45,g.castShadow=!1),t.add(g)}if(s[u])for(let d of f)this.addCollider({minX:d.x-s[u],maxX:d.x+s[u],minZ:d.z-s[u],maxZ:d.z+s[u],maxY:1.1+te(d.x,d.z),type:"pole"})}}buildMountains(){let t=[],e=[],s=ai(31),o=[];for(let c=0;c<=120;c++){let h=c/120*Math.PI*2,u=Math.max(0,Math.cos(h-Math.PI*1.25)),f=(40+160*u*u)*(.6+.6*Math.abs(Math.sin(h*7.3+s()*2))+s()*.3);if(o.push(f),t.push(Math.cos(h)*1250,-5,Math.sin(h)*1250,Math.cos(h)*1370,f,Math.sin(h)*1370),c<120){let d=c*2;e.push(d,d+1,d+2,d+1,d+3,d+2)}}let l=new pe;l.setAttribute("position",new Xt(t,3)),l.setIndex(e),this.mountainMat=new le({color:"#7f93a8",fog:!1,side:Ue});let a=new At(l,this.mountainMat);a.renderOrder=-.5,this.scene.add(a)}setNight(t,e=0){for(let n of this.buildingMats)n.emissiveIntensity=t*.95;this.shopMat.emissiveIntensity=.25+t*.85,this.lightPoolMat.opacity=t*.9,this.lampHeadMat.color.setRGB(.5+t*2.8,.5+t*2.3,.5+t*1.4);let i=.9+t*1.8;this.neonMat.color.setRGB(i,i,i);for(let n of this.roadMats)n.roughness=.88-e*.62,n.color.setScalar(1-e*.35);if(this.walkMat.roughness=.92-e*.5,this.adMat.emissiveIntensity=.12+t*.9,this.fwyMat.roughness=.85-e*.55,this.night=t,this.ferrisBulbMat){let n=.4+t*2.6;this.ferrisBulbMat.color.setRGB(n,n*.85,n*.6)}this.arenaLedMat&&this.arenaLedMat.color.setRGB(.3+t*.6,.9+t*1.4,1.2+t*1.8),this.lighthouseBeam&&(this.lighthouseBeam.visible=t>.3),this.airLightMat&&this.airLightMat.color.setRGB(.8+t*2.5,.8+t*2.2,.7+t*1.4),this.airSignMat&&(this.airSignMat.emissiveIntensity=.3+t*1.2);for(let n of this.signMats||[])n.emissiveIntensity=.25+t*1.3;this.lighthouseLamp&&this.lighthouseLamp.material.color.setScalar(.9+t*2.5)}update(t){this.seaNormal.offset.x+=t*.004,this.seaNormal.offset.y+=t*.0025,this.t=(this.t||0)+t;for(let e of this.animated||[])e.kind==="wheel"?e.obj.rotation.x+=e.speed*t:e.kind==="gondola"?e.obj.rotation.x=-e.wheel.rotation.x:e.kind==="spin"?e.obj.rotation.y+=e.speed*t:e.kind==="jet"&&(e.obj.scale.y=3+Math.sin(this.t*2+e.phase)*1.2);this.lighthouseBeam&&this.lighthouseBeam.visible&&(this.lighthouseBeam.rotation.y+=t*.8),this.towerBeacon&&(this.towerBeacon.visible=Math.floor(this.t*1.2)%2===0)}buildMapCanvas(){let i=document.createElement("canvas");i.width=i.height=1280;let n=i.getContext("2d"),s=1280/(880*2),o=a=>(a+880)*s,l=a=>(a+880)*s;n.fillStyle="#1b4e66",n.fillRect(0,0,1280,1280),n.fillStyle="#3d4a3a",n.fillRect(o(-oe),l(-oe),2*oe*s,2*oe*s),n.fillStyle="#b8a77a",n.fillRect(o(oe-32),l(-oe),(580-oe+32)*s,oe*s),n.fillStyle="#6d5a42";for(let a of this.piers)n.fillRect(o(a.minX),l(a.minZ),(a.maxX-a.minX)*s,(a.maxZ-a.minZ)*s);n.fillStyle="#9a9a9a";for(let a=0;a<=qt;a++){let c=Zt(a),h=Fe(a);n.fillRect(o(c-h/2),l(-xi-Xn/2),h*s,(qt*gr+Xn)*s),n.fillRect(o(-xi-Xn/2),l(c-h/2),(qt*gr+Xn)*s,h*s)}for(let a=0;a<qt;a++)for(let c=0;c<qt;c++){let h=ei(a,c),u=fo(a,c);n.fillStyle={park:"#4f7a3c",parking:"#5c5c60",residential:"#5a6b4c",downtown:"#4a4f5a",midtown:"#555a60",beach:"#8a8060",industrial:"#5b5249",rich:"#4f6e48",hood:"#6a5448",observatory:"#7a8a70",plaza:"#8a7d68",arena:"#5a6a7a",court:"#5a5a70"}[u],n.fillRect(o(h.x0),l(h.z0),(h.x1-h.x0)*s,(h.z1-h.z0)*s)}n.fillStyle="#2f343c";for(let a of this.colliders)a.type!=="building"&&a.type!=="container"||n.fillRect(o(a.minX),l(a.minZ),Math.max(1,(a.maxX-a.minX)*s),Math.max(1,(a.maxZ-a.minZ)*s));n.fillStyle="#4a5a40",n.fillRect(o(Cn.minX),l(Cn.minZ),(Cn.maxX-Cn.minX)*s,(Cn.maxZ-Cn.minZ)*s),n.fillStyle="#8a8a8a",n.fillRect(o(Pn.minX),l(Pn.minZ),(Pn.maxX-Pn.minX)*s,(Pn.maxZ-Pn.minZ)*s),n.fillStyle="#9a9890",n.fillRect(o(-300),l(626),430*s,56*s),n.fillStyle="#2a2a2e",n.fillRect(o(-370),l(705),740*s,30*s),n.fillRect(o(-370),l(684),740*s,14*s),n.fillStyle="#e0e0e0",n.fillRect(o(-370),l(719.5),740*s,1),n.fillStyle="#2f343c",n.fillRect(o(-260),l(602),220*s,20*s);for(let a=-500;a<-60;a+=6)for(let c=-500;c<-60;c+=6){let h=te(c,a);h>1&&(n.fillStyle=`rgba(255,240,200,${Math.min(.28,h/160)})`,n.fillRect(o(c),l(a),6*s+1,6*s+1))}this.fwyPath&&(n.strokeStyle="#2b2b2b",n.lineWidth=16*s,n.beginPath(),this.fwyPath.forEach((a,c)=>c?n.lineTo(o(a.x),l(a.z)):n.moveTo(o(a.x),l(a.z))),n.closePath(),n.stroke(),n.strokeStyle="#c9c4b8",n.lineWidth=12*s,n.stroke(),n.strokeStyle="#e8c547",n.lineWidth=1,n.stroke()),n.fillStyle="#e8e8e8";for(let a of this.landmarks)a.kind==="arena"&&(n.beginPath(),n.arc(o(a.x),l(a.z),a.r*s,0,Math.PI*2),n.fill());this.mapCanvas=i,this.mapExt=880}};function gy(){let t=new ee(.15,.27,7.5,7,7);t.translate(0,7.5/2,0);let e=t.attributes.position,i=u=>.03*u*u;for(let u=0;u<e.count;u++){let f=e.getY(u),d=1+.06*Math.sin(f*9);e.setXYZ(u,e.getX(u)*d+i(f),f,e.getZ(u)*d)}t.computeVertexNormals();let n=document.createElement("canvas");n.width=64,n.height=256;let s=n.getContext("2d");s.strokeStyle="#5a7a2e",s.lineWidth=3,s.beginPath(),s.moveTo(32,0),s.lineTo(32,256),s.stroke();for(let u=6;u<250;u+=6){let f=30*Math.sin(u/256*Math.PI)**.7;s.strokeStyle=`rgb(${60+u%20},${120+u%30},40)`,s.lineWidth=3,s.beginPath(),s.moveTo(32,u),s.lineTo(32-f,u+10),s.stroke(),s.beginPath(),s.moveTo(32,u),s.lineTo(32+f,u+10),s.stroke()}let o=new ci(n);o.colorSpace=Ie;let l=[],a=[i(7.5),7.5,0],c=10;for(let u=0;u<c;u++){let f=3.6+u%3*.5,d=8,g=[],x=[],m=[];for(let M=0;M<=d;M++){let v=M/d,y=v*f,E=.6*v*f*.5-1.6*v*v*(1+u%2*.4),b=.55;if(g.push(y,E,-b,y,E,b),x.push(0,1-v,1,1-v),M<d){let R=M*2;m.push(R,R+2,R+1,R+1,R+2,R+3)}}let p=new pe;p.setAttribute("position",new Xt(g,3)),p.setAttribute("uv",new Xt(x,2)),p.setIndex(m),p.rotateX((u%2?1:-1)*.25),p.rotateY(u/c*Math.PI*2+u%3*.2),p.translate(a[0],a[1],a[2]),p.computeVertexNormals(),l.push(p)}let h=pr(l);return{trunk:t,crown:h,leafTex:o}}function xy(r){let t=[],e=[],i=[],n=[],s=0;for(let l of r){let a=(l.index,l),c=a.attributes.position,h=a.attributes.normal,u=a.attributes.uv;for(let f=0;f<c.count;f++)t.push(c.getX(f),c.getY(f),c.getZ(f)),e.push(h.getX(f),h.getY(f),h.getZ(f)),i.push(u?u.getX(f):0,u?u.getY(f):0);if(a.index)for(let f=0;f<a.index.count;f++)n.push(a.index.getX(f)+s);else for(let f=0;f<c.count;f++)n.push(f+s);s+=c.count}let o=new pe;return o.setAttribute("position",new Xt(t,3)),o.setAttribute("normal",new Xt(e,3)),o.setAttribute("uv",new Xt(i,2)),o.setIndex(n),o}var xr=class{constructor(t,e,i,n){this.max=e,this.mesh=new Xe(i,n,e),this.mesh.instanceMatrix.setUsage(ur),this.mesh.frustumCulled=!1,this.mesh.count=e;let s=new St(1,1,1);for(let o=0;o<e;o++)this.mesh.setColorAt(o,s);this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.size=new Float32Array(e),this.grow=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.next=0,this.m4=new ue,this.zero=new ue().makeScale(0,0,0);for(let o=0;o<e;o++)this.mesh.setMatrixAt(o,this.zero);t.add(this.mesh),this.tmpC=new St}spawn(t,e,i,n,s,o,l,a,c,h,u,f=0){let d=this.next;this.next=(this.next+1)%this.max,this.p[d*3]=t,this.p[d*3+1]=e,this.p[d*3+2]=i,this.v[d*3]=n,this.v[d*3+1]=s,this.v[d*3+2]=o,this.life[d]=l,this.maxLife[d]=l,this.size[d]=a,this.grow[d]=c,this.grav[d]=h,this.drag[d]=f,this.mesh.setColorAt(d,this.tmpC.set(u)),this.mesh.instanceColor.needsUpdate=!0}update(t){let e=this.m4,i=!1;for(let n=0;n<this.max;n++){if(this.life[n]<=0)continue;if(i=!0,this.life[n]-=t,this.life[n]<=0){this.mesh.setMatrixAt(n,this.zero);continue}let s=n*3,o=Math.exp(-this.drag[n]*t);this.v[s]*=o,this.v[s+1]=this.v[s+1]*o-this.grav[n]*t,this.v[s+2]*=o,this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t;let l=1-this.life[n]/this.maxLife[n],a=this.size[n]+this.grow[n]*l;a*=Math.min(1,(1-l)*3),e.makeScale(a,a,a),e.setPosition(this.p[s],this.p[s+1],this.p[s+2]),this.mesh.setMatrixAt(n,e)}i&&(this.mesh.instanceMatrix.needsUpdate=!0)}},Xa=class{constructor(t,e){this.scene=t;let i=new fs(.5,0),n=new fs(.5,2);this.add=new xr(t,500,i,new le({blending:Ze,transparent:!0,depthWrite:!1,opacity:.95})),this.norm=new xr(t,700,i,new De({transparent:!0,opacity:.75,depthWrite:!1})),this.solid=new xr(t,300,new bt(.5,.5,.5),new De({})),this.big=new xr(t,24,n,new le({blending:Ze,transparent:!0,depthWrite:!1,opacity:.55})),this.tMax=64;let s=new pe;this.tPos=new Float32Array(this.tMax*6),this.tCol=new Float32Array(this.tMax*6),s.setAttribute("position",new Se(this.tPos,3).setUsage(ur)),s.setAttribute("color",new Se(this.tCol,3).setUsage(ur)),this.tLife=new Float32Array(this.tMax),this.tNext=0,this.tracers=new ar(s,new hs({vertexColors:!0,blending:Ze,transparent:!0,depthWrite:!1})),this.tracers.frustumCulled=!1,t.add(this.tracers),this.light=new lo("#ffaa55",0,60,1.5),t.add(this.light),this.lightT=0,this.flashLight=new lo("#ffd27a",0,14,2),t.add(this.flashLight)}tracer(t,e,i,n,s,o,l=[1,.85,.5]){let a=this.tNext;this.tNext=(this.tNext+1)%this.tMax,this.tPos.set([t,e,i,n,s,o],a*6),this.tCol.set([l[0],l[1],l[2],l[0]*.4,l[1]*.4,l[2]*.4],a*6),this.tLife[a]=.07}flash(t,e,i){this.add.spawn(t,e,i,0,0,0,.06,.45,.2,0,"#ffd27a"),this.flashLight.position.set(t,e,i),this.flashLight.intensity=30}impact(t,e,i){for(let n=0;n<4;n++)this.add.spawn(t,e,i,ut(-3,3),ut(0,4),ut(-3,3),.2,.1,-.05,12,"#ffcc66");this.norm.spawn(t,e,i,0,.5,0,.5,.25,.4,0,"#999")}blood(t,e,i,n=6){for(let s=0;s<n;s++)this.norm.spawn(t,e,i,ut(-2,2),ut(0,3),ut(-2,2),.5,.18,0,12,"#8a0a0a")}sparks(t,e,i,n=10){for(let s=0;s<n;s++)this.add.spawn(t,e,i,ut(-6,6),ut(1,6),ut(-6,6),.35,.09,0,15,"#ffb84d")}smoke(t,e,i,n=.6){let s=new St().setScalar(n*.5+.1);this.norm.spawn(t,e,i,ut(-.4,.4),ut(1.5,2.5),ut(-.4,.4),2.2,.5,2.2,-.3,s,.5)}fire(t,e,i){this.add.spawn(t,e,i,ut(-.5,.5),ut(2,4),ut(-.5,.5),.6,.9,-.5,-1,Math.random()<.5?"#ff7a1a":"#ffbf3a"),Math.random()<.3&&this.smoke(t,e+1,i,.15)}fireSmall(t,e,i){this.add.spawn(t,e,i,0,0,0,.12,.35,-.2,0,"#ffb04a")}splash(t,e,i){for(let n=0;n<30;n++)this.norm.spawn(t+ut(-1.5,1.5),e,i+ut(-1.5,1.5),ut(-3,3),ut(4,9),ut(-3,3),1.2,.3,0,18,"#e8f6ff")}money(t,e,i){for(let n=0;n<6;n++)this.add.spawn(t,e,i,ut(-1.5,1.5),ut(2,4),ut(-1.5,1.5),.6,.15,0,9,"#4dff88")}explosion(t,e,i,n=6){this.big.spawn(t,e,i,0,0,0,.3,n*.5,n*1.2,0,"#ffb35a"),this.big.spawn(t,e+.5,i,0,2,0,.5,n*.3,n*.9,0,"#ff6a1a");for(let s=0;s<40;s++)this.add.spawn(t,e,i,ut(-1,1)*n*2,ut(0,1.5)*n*1.5,ut(-1,1)*n*2,ut(.5,1.1),ut(.8,1.6),1.5,2,Math.random()<.5?"#ff6a00":"#ffc23a",3);for(let s=0;s<26;s++)this.norm.spawn(t+ut(-1,1),e+ut(0,2),i+ut(-1,1),ut(-4,4),ut(2,7),ut(-4,4),ut(2.5,4.5),1.2,4,-.4,new St().setScalar(ut(.08,.25)),1.2);for(let s=0;s<14;s++)this.solid.spawn(t,e+.5,i,ut(-12,12),ut(6,16),ut(-12,12),ut(1,2),ut(.2,.5),0,22,"#2a2a2a");this.light.position.set(t,e+2,i),this.light.intensity=400,this.lightT=.6}update(t){this.add.update(t),this.norm.update(t),this.solid.update(t),this.big.update(t);let e=!1;for(let i=0;i<this.tMax;i++)this.tLife[i]<=0||(this.tLife[i]-=t,e=!0,this.tLife[i]<=0&&this.tPos.fill(0,i*6,i*6+6));e&&(this.tracers.geometry.attributes.position.needsUpdate=!0,this.tracers.geometry.attributes.color.needsUpdate=!0),this.lightT>0&&(this.lightT-=t,this.light.intensity=Math.max(0,this.lightT/.6)*400),this.flashLight.intensity*=Math.exp(-t*40)}};var Oi=r=>440*Math.pow(2,(r-69)/12),Ya=[{name:"NEON 88.1",genre:"Synthwave",bpm:104,chords:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],drums:{kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,1]},bass:"saw",bassPat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],arp:!0,lead:"square"},{name:"BAYSIDE 94.7",genre:"Hip-hop",bpm:88,chords:[[50,53,57],[46,50,53],[43,46,50],[45,49,52]],drums:{kick:[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1]},bass:"sine",bassPat:[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],arp:!1,lead:"triangle",keys:!0},{name:"TROPICA 101.3",genre:"Island Pop",bpm:96,chords:[[48,52,55],[55,59,62],[57,60,64],[53,57,60]],drums:{kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,1,0,0,1,0,0,0,0,1,0,0,1,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0]},bass:"triangle",bassPat:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],arp:!0,lead:"triangle"}],qa=class{constructor(t){this.game=t,this.ctx=null,this.station=0,this.radioOn=!0,this.volume=.8,this.musicVolume=.5}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.volume;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,this.master.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.music=e.createGain(),this.music.gain.value=0,this.music.connect(this.master);let n=e.sampleRate*2,s=e.createBuffer(1,n,e.sampleRate),o=s.getChannelData(0);for(let a=0;a<n;a++)o[a]=Math.random()*2-1;this.noiseBuf=s,this.eng={o1:e.createOscillator(),o2:e.createOscillator(),f:e.createBiquadFilter(),g:e.createGain()},this.eng.o1.type="sawtooth",this.eng.o2.type="square",this.eng.f.type="lowpass",this.eng.f.frequency.value=600,this.eng.g.gain.value=0,this.eng.o1.connect(this.eng.f),this.eng.o2.connect(this.eng.f),this.eng.f.connect(this.eng.g),this.eng.g.connect(this.sfx),this.eng.o1.start(),this.eng.o2.start(),this.skid={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.skid.src.buffer=s,this.skid.src.loop=!0,this.skid.f.type="bandpass",this.skid.f.frequency.value=1800,this.skid.f.Q.value=3,this.skid.g.gain.value=0,this.skid.src.connect(this.skid.f),this.skid.f.connect(this.skid.g),this.skid.g.connect(this.sfx),this.skid.src.start(),this.siren={o:e.createOscillator(),lfo:e.createOscillator(),lg:e.createGain(),g:e.createGain()},this.siren.o.type="square",this.siren.o.frequency.value=700,this.siren.lfo.frequency.value=.5,this.siren.lg.gain.value=250,this.siren.lfo.connect(this.siren.lg),this.siren.lg.connect(this.siren.o.frequency);let l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=2200,this.siren.o.connect(l),l.connect(this.siren.g),this.siren.g.gain.value=0,this.siren.g.connect(this.sfx),this.siren.o.start(),this.siren.lfo.start(),this.amb={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.amb.src.buffer=s,this.amb.src.loop=!0,this.amb.f.type="lowpass",this.amb.f.frequency.value=400,this.amb.g.gain.value=.03,this.amb.src.connect(this.amb.f),this.amb.f.connect(this.amb.g),this.amb.g.connect(this.sfx),this.amb.src.start(),this.rainN={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.rainN.src.buffer=s,this.rainN.src.loop=!0,this.rainN.f.type="highpass",this.rainN.f.frequency.value=1200,this.rainN.g.gain.value=0,this.rainN.src.connect(this.rainN.f),this.rainN.f.connect(this.rainN.g),this.rainN.g.connect(this.sfx),this.rainN.src.start(),this.step=0,this.nextTime=e.currentTime+.1,this.musicTimer=setInterval(()=>this.schedule(),25)}setRain(t){this.rainN&&this.rainN.g.gain.setTargetAtTime(t*.07,this.ctx.currentTime,.5)}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}distGain(t,e=120){if(!t)return 1;let i=this.game.camera.position,n=t.x??t.position?.x,s=t.z??t.position?.z;if(n==null)return 1;let o=Math.hypot(n-i.x,s-i.z);return jt(1-o/e,0,1)**1.5}noise(t,e,i,n,s=1,o=0,l=this.sfx){if(!this.ctx||n<=.001)return;let a=this.ctx,c=a.currentTime+o,h=a.createBufferSource();h.buffer=this.noiseBuf,h.playbackRate.value=.8+Math.random()*.4;let u=a.createBiquadFilter();u.type=e,u.frequency.value=i,u.Q.value=s;let f=a.createGain();f.gain.setValueAtTime(n,c),f.gain.exponentialRampToValueAtTime(.001,c+t),h.connect(u),u.connect(f),f.connect(l),h.start(c,Math.random()),h.stop(c+t+.05)}tone(t,e,i,n,s=null,o=0,l=this.sfx,a=.005){if(!this.ctx||n<=.001)return;let c=this.ctx,h=c.currentTime+o,u=c.createOscillator();u.type=i,u.frequency.setValueAtTime(t,h),s&&u.frequency.exponentialRampToValueAtTime(s,h+e);let f=c.createGain();f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(n,h+a),f.gain.exponentialRampToValueAtTime(1e-4,h+e),u.connect(f),f.connect(l),u.start(h),u.stop(h+e+.05)}gunshot(t,e){let i=this.distGain(e,160);t==="shotgun"?(this.noise(.35,"lowpass",1500,.9*i),this.tone(90,.25,"sine",.8*i,40)):t==="rpg"?this.noise(.6,"lowpass",800,.7*i):t==="smg"||t==="rifle"?(this.noise(.12,"bandpass",t==="rifle"?1400:2200,.7*i,.8),this.tone(120,.08,"sine",.4*i,50)):(this.noise(.18,"bandpass",1800,.8*i,.7),this.tone(140,.12,"sine",.5*i,50))}explosion(t){let e=this.distGain(t,300);this.noise(1.6,"lowpass",500,1.2*e),this.tone(60,1.2,"sine",1*e,25),this.noise(.4,"highpass",2e3,.3*e)}crash(t,e){let i=this.distGain(e,80);this.noise(.25+t*.3,"lowpass",900+t*1500,(.3+t*.7)*i),this.tone(80,.2,"triangle",.4*t*i,40)}punch(t){let e=this.distGain(t,40);this.noise(.1,"lowpass",600,.6*e),this.tone(110,.08,"sine",.5*e,60)}swing(){this.noise(.12,"bandpass",900,.15,2)}thud(t){let e=this.distGain(t,60);this.noise(.2,"lowpass",400,.8*e),this.tone(70,.15,"sine",.6*e,40)}hurt(t){let e=this.distGain(t,40);this.tone(300+Math.random()*120,.15,"sawtooth",.08*e,180)}scream(t){let e=this.distGain(t,60),i=600+Math.random()*300;this.tone(i,.5,"sawtooth",.05*e,i*1.4)}horn(t){let e=this.distGain(t,90);this.tone(392,.45,"square",.12*e,null,0,this.sfx,.01),this.tone(494,.45,"square",.1*e,null,0,this.sfx,.01)}click(){this.tone(1200,.03,"square",.1)}reload(){this.noise(.05,"highpass",3e3,.25),this.noise(.06,"highpass",2500,.25,1,.35)}pickup(){[72,76,79].forEach((t,e)=>this.tone(Oi(t),.15,"triangle",.18,null,e*.06))}cash(){[84,88].forEach((t,e)=>this.tone(Oi(t),.12,"square",.08,null,e*.07))}enterCar(){this.noise(.12,"lowpass",700,.4),this.noise(.1,"lowpass",500,.4,1,.25)}wanted(){this.tone(880,.12,"square",.1),this.tone(660,.12,"square",.1,null,.14)}passed(){[60,64,67,72,76,79,84].forEach((t,e)=>this.tone(Oi(t),.5,"triangle",.16,null,e*.09)),[48,55].forEach(t=>this.tone(Oi(t),1.4,"sawtooth",.06,null,.6))}failed(){[64,61,57,52].forEach((t,e)=>this.tone(Oi(t),.5,"sawtooth",.09,null,e*.18))}checkpoint(){this.tone(Oi(81),.15,"square",.1),this.tone(Oi(88),.2,"square",.1,null,.08)}beep(){this.tone(Oi(76),.08,"square",.07)}splash(){this.noise(.8,"lowpass",1200,.6)}nextStation(){this.radioOn?this.station>=Ya.length-1?this.radioOn=!1:this.station++:(this.radioOn=!0,this.station=0),this.game.hud.radio(this.radioOn?Ya[this.station]:null)}currentStation(){return this.radioOn?Ya[this.station]:null}schedule(){if(!this.ctx)return;let t=this.ctx,e=Ya[this.station],i=60/e.bpm/4;for(;this.nextTime<t.currentTime+.12;){let n=this.step%16,s=Math.floor(this.step/16)%4,o=this.nextTime-t.currentTime,l=this.music;if(this.musicGainTarget>.01){let c=e.chords[s];if(e.drums.kick[n]&&this.tone(150,.25,"sine",.7,40,o,l),e.drums.snare[n]&&(this.noise(.15,"highpass",1500,.35,1,o,l),this.tone(190,.08,"triangle",.2,120,o,l)),e.drums.hat[n]&&this.noise(.04,"highpass",7e3,.12,1,o,l),e.bassPat[n]&&this.tone(Oi(c[0]-12),i*1.8,e.bass,.22,null,o,l,.01),n===0)for(let h of c)this.tone(Oi(h),i*15,"triangle",.045,null,o,l,.08);if(e.keys&&(n===4||n===10))for(let h of c)this.tone(Oi(h+12),i*2.5,"sine",.05,null,o,l);if(e.arp&&n%2===0){let h=c[n/2%3]+12+(n>=8?12:0);this.tone(Oi(h),i*1.4,e.lead,.035,null,o,l)}if(Math.floor(this.step/64)%2===1&&(n===0||n===6||n===10)){let h=c[(n+s)%3]+24;this.tone(Oi(h),i*3,"sine",.05,null,o,l,.02)}}this.nextTime+=i,this.step++}}update(t){if(!this.ctx)return;let e=this.game,i=e.player,n=this.ctx,s=n.currentTime,o=i.vehicle;if(o&&!o.dead&&o.isAircraft){let c=o.spec.kind==="heli",h=c?.6+Math.abs(o.ctl.lift||0)*.3:.3+o.thr*.7,u=o.type==="vortex"?95:c?32:44;this.eng.o1.frequency.setTargetAtTime(u*(1+h),s,.1),this.eng.o2.frequency.setTargetAtTime(u*(1+h)*(c?.25:.5),s,.1),this.eng.f.frequency.setTargetAtTime(400+h*(o.type==="vortex"?2600:900),s,.1),this.eng.g.gain.setTargetAtTime(.07+h*.08,s,.1),this.skid.g.gain.setTargetAtTime(0,s,.05)}else if(o&&!o.dead){let c=Math.abs(o.forwardSpeed),h=Math.min(4,Math.floor(c/14)),u=.25+(c-h*14)/14*.6+Math.abs(o.ctl.throttle)*.15,f=o.type==="truck"||o.type==="van"||o.type==="armored"?35:o.type==="sports"?60:48,d=f+u*f*1.8;this.eng.o1.frequency.setTargetAtTime(d,s,.05),this.eng.o2.frequency.setTargetAtTime(d*.5,s,.05),this.eng.f.frequency.setTargetAtTime(300+u*1200+Math.abs(o.ctl.throttle)*400,s,.05),this.eng.g.gain.setTargetAtTime(.06+Math.abs(o.ctl.throttle)*.07,s,.08);let g=Math.abs(o.lateralSpeed||0);this.skid.g.gain.setTargetAtTime(o.grounded&&g>4?Math.min(.25,(g-4)*.04):0,s,.05)}else this.eng.g.gain.setTargetAtTime(0,s,.1),this.skid.g.gain.setTargetAtTime(0,s,.05);let l=0;for(let c of e.vehicles)c.sirenOn&&!c.dead&&(l=Math.max(l,this.distGain(c,200)));this.game.police.heli&&!this.game.police.heli.dead&&(l=Math.max(l,.2)),this.siren.g.gain.setTargetAtTime(l*.06,s,.1);let a=this.currentStation();this.musicGainTarget=o&&a&&!e.paused?this.musicVolume*.9:0,this.music.gain.setTargetAtTime(this.musicGainTarget,s,.3),this.amb.g.gain.setTargetAtTime(o?.01+Math.min(.08,o.speed*.002):.025,s,.3)}pauseAll(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}};var Za=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.virtual=new Set,this.virtualPressed=new Set,this.mouse=[!1,!1,!1],this.clicked=[!1,!1,!1],this.dx=0,this.dy=0,this.wheel=0,this.locked=!1,this.joy={x:0,y:0,active:!1},this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.enabled=!0,addEventListener("keydown",e=>{e.repeat||(["Space","ArrowUp","ArrowDown","Tab"].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),this.pressed.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.mouse=[!1,!1,!1]}),addEventListener("mousemove",e=>{Math.abs(e.movementX)>=200||Math.abs(e.movementY)>=200||(this.locked?(this.dx+=e.movementX,this.dy+=e.movementY):this.lockFailed&&(this.mouse[0]||this.mouse[1]||this.mouse[2])&&(this.dx+=e.movementX*1.5,this.dy+=e.movementY*1.5))}),t.addEventListener("mousedown",e=>{this.mouse[e.button]=!0,this.clicked[e.button]=!0}),addEventListener("mouseup",e=>{this.mouse[e.button]=!1}),addEventListener("wheel",e=>{this.wheel+=Math.sign(e.deltaY)},{passive:!0}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked&&(this.lockFailed=!1)}),document.addEventListener("pointerlockerror",()=>{this.lockFailed=!0})}lock(){if(!this.isTouch)try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{this.lockFailed=!0})}catch{this.lockFailed=!0}}down(t){return this.keys.has(t)||this.virtual.has(t)}hit(t){return this.pressed.has(t)||this.virtualPressed.has(t)}axisX(){let t=(this.down("KeyD")||this.down("ArrowRight")?1:0)-(this.down("KeyA")||this.down("ArrowLeft")?1:0);return this.joy.active&&(t=this.joy.x),t}axisY(){let t=(this.down("KeyW")||this.down("ArrowUp")?1:0)-(this.down("KeyS")||this.down("ArrowDown")?1:0);return this.joy.active&&(t=this.joy.y),t}fire(){return this.mouse[0]||this.virtual.has("Fire")}fireHit(){return this.clicked[0]||this.virtualPressed.has("Fire")}aim(){return this.mouse[2]||this.virtual.has("Aim")}aimHit(){return this.clicked[2]||this.virtualPressed.has("Aim")}vpress(t){this.virtual.add(t),this.virtualPressed.add(t)}vrelease(t){this.virtual.delete(t)}endFrame(){this.pressed.clear(),this.virtualPressed.clear(),this.clicked=[!1,!1,!1],this.dx=0,this.dy=0,this.wheel=0}};function yd(r,t){let e=document.createElement("div");e.id="touch",e.innerHTML=`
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
  `,t.appendChild(e);let i=e.querySelector("#joyBase"),n=e.querySelector("#joyKnob"),s=null,o=null,l=0,a=0,c=0,h=0,u=55;for(let g of e.querySelectorAll(".tbtn")){let x=g.dataset.code;g.addEventListener("touchstart",p=>{p.preventDefault(),p.stopPropagation(),r.vpress(x),g.classList.add("on")},{passive:!1});let m=p=>{p.preventDefault(),r.vrelease(x),g.classList.remove("on")};g.addEventListener("touchend",m,{passive:!1}),g.addEventListener("touchcancel",m,{passive:!1})}let f=r.canvas;f.addEventListener("touchstart",g=>{g.preventDefault();for(let x of g.changedTouches)x.clientX<innerWidth*.42&&s===null?(s=x.identifier,l=x.clientX,a=x.clientY,i.style.display="block",i.style.left=l-70+"px",i.style.top=a-70+"px",n.style.transform="translate(0px,0px)",r.joy.active=!0,r.joy.x=0,r.joy.y=0):o===null&&(o=x.identifier,c=x.clientX,h=x.clientY)},{passive:!1}),f.addEventListener("touchmove",g=>{g.preventDefault();for(let x of g.changedTouches)if(x.identifier===s){let m=x.clientX-l,p=x.clientY-a,M=Math.hypot(m,p);M>u&&(m*=u/M,p*=u/M),n.style.transform=`translate(${m}px,${p}px)`,r.joy.x=m/u,r.joy.y=-p/u,r.joy.run=M>u*.95}else x.identifier===o&&(r.dx+=(x.clientX-c)*2.2,r.dy+=(x.clientY-h)*2.2,c=x.clientX,h=x.clientY)},{passive:!1});let d=g=>{for(let x of g.changedTouches)x.identifier===s&&(s=null,r.joy.active=!1,r.joy.x=r.joy.y=0,r.joy.run=!1,i.style.display="none"),x.identifier===o&&(o=null)};return f.addEventListener("touchend",d),f.addEventListener("touchcancel",d),e}var $e={fist:{name:"Fists",damage:14,rate:.42,melee:!0,icon:"\u270A"},pistol:{name:"Pistol",damage:30,rate:.26,clip:12,spread:.012,range:140,price:300,ammoPrice:60,ammoPack:36,icon:"\u{1F52B}",reload:1.1},smg:{name:"SMG",damage:17,rate:.085,clip:30,spread:.035,range:110,auto:!0,price:1200,ammoPrice:120,ammoPack:90,icon:"\u25A4",reload:1.4,twoHanded:!0},shotgun:{name:"Shotgun",damage:15,pellets:8,rate:.9,clip:6,spread:.075,range:45,price:1800,ammoPrice:120,ammoPack:18,icon:"\u2550",reload:1.8,twoHanded:!0},rifle:{name:"Assault Rifle",damage:32,rate:.11,clip:30,spread:.018,range:200,auto:!0,price:3500,ammoPrice:200,ammoPack:90,icon:"\u2564",reload:1.6,twoHanded:!0},rpg:{name:"Rocket Launcher",damage:0,rate:1.2,clip:1,spread:0,range:300,projectile:"rocket",price:9e3,ammoPrice:600,ammoPack:3,icon:"\u{1F680}",reload:1.6,twoHanded:!0},grenade:{name:"Grenades",damage:0,rate:.8,clip:1,thrown:!0,price:800,ammoPrice:300,ammoPack:5,icon:"\u25CF",reload:.4}},su=["fist","pistol","smg","shotgun","rifle","rpg","grenade"];function vr(r,t,e,i,n,s,o,l,a){let c=l,h=null,u=r.world.raycast(t,e,i,n,s,o,l);u&&(c=u.t,h={type:"world",t:u.t});for(let f of r.vehicles){if(f===a||f.removed)continue;let d=Qf(t,e,i,n,s,o,f.x,f.y,f.z,f.h,f.spec.wid/2,f.spec.hgt/2,f.spec.len/2,c);d<c&&(c=d,h={type:"vehicle",v:f,t:d})}for(let f of r.npcs){if(f===a||f.removed)continue;let d=f.x,g=f.y,x=f.z;if(f.vehicle){let p=f.vehicle;d=p.x+Math.cos(p.h)*p.spec.wid*.22,x=p.z-Math.sin(p.h)*p.spec.wid*.22,g=p.y+.2}if(f.dead){let p=dr(t,e,i,n,s,o,d,g+.2,x,.45,c);p<c&&(c=p,h={type:"npc",n:f,t:p,dead:!0});continue}let m=dr(t,e,i,n,s,o,d,g+1.62,x,.2,c);m<c&&(c=m,h={type:"npc",n:f,t:m,head:!0}),m=dr(t,e,i,n,s,o,d,g+1.12,x,.36,c),m<c&&(c=m,h={type:"npc",n:f,t:m,head:!1}),m=dr(t,e,i,n,s,o,d,g+.5,x,.3,c),m<c&&(c=m,h={type:"npc",n:f,t:m,head:!1})}if(r.police.heli&&!r.police.heli.dead){let f=r.police.heli,d=dr(t,e,i,n,s,o,f.x,f.y,f.z,3,c);d<c&&(c=d,h={type:"heli",heli:f,t:d})}return h?(h.x=t+n*h.t,h.y=e+s*h.t,h.z=i+o*h.t,h):{type:"none",t:l,x:t+n*l,y:e+s*l,z:i+o*l}}var $a=class{constructor(t){this.game=t,this.list=[],this.rocketGeo=new ee(.08,.08,.7,6).rotateX(Math.PI/2),this.rocketMat=new De({color:"#556b2f"}),this.nadeGeo=new Ce(.12,8,6),this.nadeMat=new De({color:"#3d4a2a"})}rocket(t,e,i,n,s,o,l,a={}){let c=new At(this.rocketGeo,this.rocketMat);c.position.set(t,e,i),c.lookAt(t+n,e+s,i+o),a.scale&&c.scale.setScalar(a.scale),this.game.scene.add(c);let h=a.speed||70;this.list.push({kind:"rocket",m:c,x:t,y:e,z:i,vx:n*h,vy:s*h,vz:o*h,life:a.life||5,owner:l,target:a.target||null,ignore:a.ignore||null})}grenade(t,e,i,n,s,o,l){let a=new At(this.nadeGeo,this.nadeMat);a.position.set(t,e,i),this.game.scene.add(a),this.list.push({kind:"grenade",m:a,x:t,y:e,z:i,vx:n,vy:s,vz:o,life:2.6,owner:l})}update(t){let e=this.game,i=e.world;for(let n=this.list.length-1;n>=0;n--){let s=this.list[n];s.life-=t;let o=s.life<=0;if(s.kind==="rocket"){let l=Math.hypot(s.vx,s.vy,s.vz),a=s.target;if(a&&!a.dead&&!a.removed){let g=(a.y||0)+(a.spec?a.spec.hgt*.5:0),x=a.x-s.x,m=g-s.y,p=a.z-s.z,M=Math.hypot(x,m,p)||1;x/=M,m/=M,p/=M;let v=Math.min(1,t*3.2);s.vx+=(x*l-s.vx)*v,s.vy+=(m*l-s.vy)*v,s.vz+=(p*l-s.vz)*v,l=Math.hypot(s.vx,s.vy,s.vz),s.m.lookAt(s.x+s.vx,s.y+s.vy,s.z+s.vz)}let c=s.vx/l,h=s.vy/l,u=s.vz/l,f=l*t,d=vr(e,s.x,s.y,s.z,c,h,u,f,s.ignore||(s.owner==="player"&&e.player.vehicle?e.player.vehicle:null));d.type!=="none"?(s.x=d.x-c*.3,s.y=d.y-h*.3,s.z=d.z-u*.3,o=!0):(s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t),e.effects.smoke(s.x,s.y,s.z,.3),e.effects.fireSmall(s.x,s.y,s.z)}else{s.vy-=18*t;let l=s.x+s.vx*t,a=s.y+s.vy*t,c=s.z+s.vz*t,h=i.groundHeight(l,c,a);a<h+.12&&(a=h+.12,s.vy=Math.abs(s.vy)*.35,s.vx*=.6,s.vz*=.6);for(let u of i.query(l,c,.3))l>u.minX&&l<u.maxX&&c>u.minZ&&c<u.maxZ&&a<u.maxY&&(s.x<=u.minX||s.x>=u.maxX?s.vx*=-.5:s.vz*=-.5,l=s.x,c=s.z);s.x=l,s.y=a,s.z=c,s.m.rotation.x+=t*8}s.m.position.set(s.x,s.y,s.z),o&&(e.scene.remove(s.m),this.list.splice(n,1),e.explosion(s.x,s.y,s.z,7,260,s.owner))}}};var gs=new k,we=r=>document.getElementById(r),Ja=class{constructor(t){this.game=t,this.mm=we("minimap"),this.mmc=this.mm.getContext("2d"),this.fm=we("fullmap"),this.fmc=this.fm.getContext("2d"),this.msgT=0,this.subT=0,this.helpT=0,this.popT=0,this.radioT=0,this.distT=0,this.lastDistrict="",this.mapOpen=!1,this.moneyShown=0,this.dmgFlash=0,this.waypoint=null,this.mapT=0,this.helpQueue=[],this.fm.addEventListener("click",e=>this.onMapClick(e)),this.fm.addEventListener("contextmenu",e=>{e.preventDefault(),this.waypoint=null})}msg(t,e="",i=3,n="#ffd34d"){let s=we("bigmsg");s.innerHTML=`<div class="big" style="color:${n}">${t}</div>${e?`<div class="bigsub">${e}</div>`:""}`,s.style.opacity=1,this.msgT=i}subtitle(t,e=4,i=""){let n=we("subtitle");n.innerHTML=i?`<span class="spk">${i}:</span> ${t}`:t,n.style.opacity=1,this.subT=e}help(t,e=5){let i=we("help");i.innerHTML=t,i.style.opacity=1,this.helpT=e}objective(t){let e=we("objective");e.innerHTML=t||"",e.style.display=t?"block":"none"}timer(t,e=""){let i=we("timer");if(t==null){i.style.display="none";return}i.style.display="block",i.innerHTML=`${e?`<small>${e}</small> `:""}${jf(t)}`,i.classList.toggle("urgent",t<10)}counter(t){let e=we("counter");if(!t){e.style.display="none";return}e.style.display="block",e.innerHTML=t}popup(t){let e=we("popup");e.innerHTML=t,e.style.opacity=1,this.popT=2.5}vehicleName(t){this.popup(t)}radio(t){let e=we("radio");e.innerHTML=t?`<b>${t.name}</b><br><small>${t.genre}</small>`:"<b>RADIO OFF</b>",e.style.opacity=1,this.radioT=2.5}flashDamage(){this.dmgFlash=.5}damageFrom(t,e){let i=this.game.player,n=this.game.rig.yaw,s=Math.atan2(t-i.x,e-i.z)-n,o=we("dmgdir");o.style.transform=`translate(-50%,-50%) rotate(${-s}rad)`,o.style.opacity=1,this.dmgDirT=1}weaponChanged(){this.wpnPulse=.3}wantedUp(){this.game.audio.wanted(),this.starPulse=1}wantedCleared(){this.popup("Wanted level cleared")}update(t){let e=this.game,i=e.player,n=(v,y)=>{this[v]>0&&(this[v]-=t,this[v]<=0&&(we(y).style.opacity=0))};n("msgT","bigmsg"),n("subT","subtitle"),n("helpT","help"),n("popT","popup"),n("radioT","radio"),n("distT","district"),this.dmgDirT>0&&(this.dmgDirT-=t,we("dmgdir").style.opacity=Math.max(0,this.dmgDirT)),this.moneyShown+=(e.money-this.moneyShown)*Math.min(1,t*6),Math.abs(e.money-this.moneyShown)<1&&(this.moneyShown=e.money),we("money").textContent=Ye(this.moneyShown);let s=Math.floor(e.clock)%24,o=Math.floor(e.clock%1*60);we("clock").textContent=`${s<10?"0":""}${s}:${o<10?"0":""}${o}`,we("hpbar").style.width=jt(i.health/i.maxHealth,0,1)*100+"%",we("hpbar").classList.toggle("low",i.health<30),we("arbar").style.width=jt(i.armor/100,0,1)*100+"%",we("arwrap").style.display=i.armor>0?"block":"none";let l=$e[i.weapon],a="";l.clip&&(a=i.reloadT>0?"RELOADING":`${i.clip[i.weapon]||0} <small>/ ${i.ammo[i.weapon]||0}</small>`),we("weapon").innerHTML=`<span class="wicon">${l.icon}</span><span class="wname">${l.name}</span><span class="ammo">${a}</span>`;let c=e.police.level,h=c>0&&!e.police.seen&&Math.floor(e.police.flash*3)%2===0,u="";for(let v=1;v<=5;v++)u+=`<span class="star ${v<=c?h?"on dim":"on":""}">\u2605</span>`;we("stars").innerHTML=u;let f=i.vehicle&&i.vehicle.isAircraft&&i.vehicle.spec.guns&&!i.vehicle.dead,d=f||(i.vehicle?i.aiming:!l.melee&&!i.swimming),g=we("crosshair");g.style.display=d&&!i.dead?"block":"none",g.classList.toggle("aim",i.aiming),g.classList.toggle("air",!!f);let x=we("lock");if(f){let v=i.vehicle,[y,E,b]=v.forward();gs.set(v.x+y*300,v.y+E*300,v.z+b*300).project(e.camera),g.style.left=(gs.x+1)/2*100+"%",g.style.top=(1-gs.y)/2*100+"%",this.lockT=(this.lockT||0)-t,this.lockT<=0&&(this.lockT=.15,this.lockTarget=v.findLock());let R=this.lockTarget;R&&!R.dead&&!R.removed?(gs.set(R.x,(R.y||0)+1.5,R.z).project(e.camera),x.style.display=gs.z<1?"block":"none",x.style.left=(gs.x+1)/2*100+"%",x.style.top=(1-gs.y)/2*100+"%"):x.style.display="none"}else g.style.left="50%",g.style.top="50%",x.style.display="none";let m=we("speedo");if(i.vehicle&&i.vehicle.isAircraft){let v=i.vehicle;m.style.display="block";let y=(v.spec.kind==="heli"?"":`<div class="fl">THR ${Math.round(v.thr*100)}%</div>`)+(v.spec.missiles?`<div class="fl">MSL ${v.missileAmmo}</div>`:"");m.innerHTML=`${Math.round(Math.hypot(v.vx,v.vy,v.vz)*3.6)}<small> km/h</small><div class="fl">ALT ${Math.max(0,Math.round(v.altitude))} m</div>${y}<div class="vhp"><div style="width:${jt(v.health/v.maxHealth,0,1)*100}%"></div></div>`}else i.vehicle?(m.style.display="block",m.innerHTML=`${Math.round(Math.abs(i.vehicle.forwardSpeed)*3.6)}<small> km/h</small><div class="vhp"><div style="width:${jt(i.vehicle.health/i.vehicle.maxHealth,0,1)*100}%"></div></div>`):m.style.display="none";this.dmgFlash>0&&(this.dmgFlash-=t);let p=i.health<25&&!i.dead?.35+Math.sin(e.time*6)*.15:0;we("vignette").style.opacity=Math.max(this.dmgFlash*1.5,p);let M=e.world.districtAt(i.x,i.z);if(M!==this.lastDistrict){this.lastDistrict=M;let v=we("district");v.textContent=M,v.style.opacity=1,this.distT=3}we("stamina").style.width=i.stamina*100+"%",we("stamwrap").style.opacity=i.stamina<.99&&!i.vehicle?1:0,this.mapT-=t,this.mapT<=0&&(this.mapT=1/30,this.drawMinimap()),this.mapOpen&&this.drawFullMap()}route(t,e,i,n){let s=h=>vi(h),o=[s(t),s(e)],l=[s(i),s(n)],a=[[t,e],[Zt(o[0]),Zt(o[1])]];return Math.abs(t-Zt(o[0]))<Math.abs(e-Zt(o[1]))?a.push([Zt(o[0]),Zt(l[1])]):a.push([Zt(l[0]),Zt(o[1])]),a.push([Zt(l[0]),Zt(l[1])],[i,n]),a}drawMinimap(){let t=this.game,e=t.player,i=this.mmc,n=this.mm.width,s=this.mm.height,o=n/2,l=s/2,a=n/2-4,c=e.vehicle?e.vehicle.x:e.x,h=e.vehicle?e.vehicle.z:e.z,u=e.vehicle?e.vehicle.speed:0,f=n/220*(e.vehicle?jt(.85-u*.008,.45,.85):1),d=t.rig.yaw+Math.PI,g=t.world.mapCanvas,x=t.world.mapExt,m=g.width/(x*2);i.save(),i.clearRect(0,0,n,s),i.beginPath(),i.arc(o,l,a,0,Math.PI*2),i.clip(),i.fillStyle="#1b4e66",i.fillRect(0,0,n,s),i.translate(o,l),i.rotate(d);let p=f/m;i.drawImage(g,-(c+x)*m*p,-(h+x)*m*p,g.width*p,g.height*p);let M=t.gpsTarget();if(M){let _=this.route(c,h,M.x,M.z);i.strokeStyle=M.color||"#c04dff",i.lineWidth=4,i.lineJoin="round",i.beginPath(),_.forEach(([L,V],B)=>{let X=(L-c)*f,tt=(V-h)*f;B?i.lineTo(X,tt):i.moveTo(X,tt)}),i.stroke()}i.restore();let v=Math.cos(d),y=Math.sin(d);for(let _ of t.blips()){let L=(_.x-c)*f,V=(_.z-h)*f,B=L*v-V*y,X=L*y+V*v,tt=Math.hypot(B,X),K=!1;if(tt>a-8){if(!_.edge)continue;B*=(a-8)/tt,X*=(a-8)/tt,K=!0}this.drawBlip(i,o+B,l+X,_,K)}i.save(),i.translate(o,l);let E=e.vehicle?e.vehicle.h:e.h;i.rotate(d-E+Math.PI),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-9),i.lineTo(6,7),i.lineTo(0,3),i.lineTo(-6,7),i.closePath(),i.fill(),i.stroke(),i.restore();let b=-Math.sin(d)*0+0,R=-1,A=b*v-R*y,S=b*y+R*v;i.fillStyle="#fff",i.font="bold 12px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("N",o+A*(a-10),l+S*(a-10)),i.strokeStyle=t.police.level>0?Math.floor(t.time*4)%2?"#ff2b2b":"#2b6bff":"rgba(0,0,0,0.6)",i.lineWidth=4,i.beginPath(),i.arc(o,l,a,0,Math.PI*2),i.stroke()}drawBlip(t,e,i,n,s){t.save(),t.translate(e,i);let o=n.size||6;s?(t.fillStyle=n.color,t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.arc(0,0,o*.8,0,Math.PI*2),t.fill(),t.stroke()):n.icon?(t.fillStyle="#111",t.beginPath(),t.arc(0,0,o+3,0,Math.PI*2),t.fill(),t.fillStyle=n.color,t.font=`bold ${o*1.7}px sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(n.icon,0,1)):n.shape==="square"?(t.fillStyle=n.color,t.strokeStyle="#000",t.fillRect(-o/2,-o/2,o,o),t.strokeRect(-o/2,-o/2,o,o)):(t.fillStyle=n.color,t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.arc(0,0,o/2,0,Math.PI*2),t.fill(),t.stroke()),t.restore()}toggleMap(t){if(this.mapOpen=t??!this.mapOpen,we("mapwrap").style.display=this.mapOpen?"flex":"none",this.mapOpen){let e=Math.min(innerWidth,innerHeight)*.86;this.fm.width=this.fm.height=Math.floor(e*Math.min(devicePixelRatio,2)),this.fm.style.width=this.fm.style.height=e+"px"}}mapToWorld(t,e){let i=this.game.world.mapExt;return{x:t/this.fm.width*i*2-i,z:e/this.fm.height*i*2-i}}onMapClick(t){let e=this.fm.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*this.fm.width,n=(t.clientY-e.top)/e.height*this.fm.height,s=this.mapToWorld(i,n);this.waypoint=this.waypoint&&Math.hypot(this.waypoint.x-s.x,this.waypoint.z-s.z)<25?null:s}drawFullMap(){let t=this.game,e=this.fmc,i=this.fm.width,n=t.world.mapExt,s=i/(n*2);e.drawImage(t.world.mapCanvas,0,0,i,i),e.fillStyle="rgba(0,0,0,0.15)",e.fillRect(0,0,i,i);let o=t.player,l=t.gpsTarget();if(l){let h=this.route(o.x,o.z,l.x,l.z);e.strokeStyle=l.color||"#c04dff",e.lineWidth=4,e.beginPath(),h.forEach(([u,f],d)=>{let g=(u+n)*s,x=(f+n)*s;d?e.lineTo(g,x):e.moveTo(g,x)}),e.stroke()}for(let h of t.blips(!0))this.drawBlip(e,(h.x+n)*s,(h.z+n)*s,{...h,size:(h.size||6)*i/700},!1);e.fillStyle="rgba(255,255,255,0.75)",e.font=`bold ${i/50}px sans-serif`,e.textAlign="center";let a=[["WEST PALMS",-320,0],["DOWNTOWN",0,-40],["MIDTOWN",180,-300],["CORAL BEACH",450,-250],["THE DOCKS",470,300],["MIDTOWN",0,360]];for(let[h,u,f]of a)e.fillText(h,(u+n)*s,(f+n)*s);e.save(),e.translate((o.x+n)*s,(o.z+n)*s),e.rotate(Math.PI-(o.vehicle?o.vehicle.h:o.h)),e.fillStyle="#fff",e.strokeStyle="#000",e.lineWidth=2;let c=i/90;e.beginPath(),e.moveTo(0,-c),e.lineTo(c*.7,c),e.lineTo(0,c*.4),e.lineTo(-c*.7,c),e.closePath(),e.fill(),e.stroke(),e.restore()}showShop(t,e,i,n){let s=we("shop");s.style.display="block";let o=()=>{s.innerHTML=`<h2>${t}</h2><div class="shopmoney">${Ye(this.game.money)}</div>`+e.map((l,a)=>`<div class="shopitem ${l.disabled?"dis":""}" data-i="${a}"><span class="k">${a+1}</span><span class="n">${l.name}</span><span class="d">${l.desc||""}</span><span class="p">${l.price?Ye(l.price):""}</span></div>`).join("")+'<div class="shopclose">Walk away or press <b>Esc</b> / tap here to close</div>',s.querySelectorAll(".shopitem").forEach(l=>l.addEventListener("click",()=>{i(+l.dataset.i),o()})),s.querySelector(".shopclose").addEventListener("click",()=>n())};o(),this.shopRender=o,this.shopOpen=!0}hideShop(){we("shop").style.display="none",this.shopOpen=!1}};var ru={compact:{name:"Pico",len:3.8,wid:1.75,hgt:1.45,mass:900,accel:11,maxSpeed:38,grip:7,steer:.62,brake:24,health:700,cabin:[.55,-.15]},sedan:{name:"Meridian",len:4.6,wid:1.9,hgt:1.45,mass:1300,accel:12.5,maxSpeed:45,grip:7.5,steer:.55,brake:26,health:900,cabin:[.5,-.1]},taxi:{name:"Solano Cab",len:4.6,wid:1.9,hgt:1.45,mass:1300,accel:12.5,maxSpeed:44,grip:7.5,steer:.55,brake:26,health:900,cabin:[.5,-.1]},sports:{name:"Furia GT",len:4.4,wid:1.98,hgt:1.15,mass:1200,accel:20,maxSpeed:66,grip:9.5,steer:.55,brake:34,health:800,cabin:[.42,-.2]},muscle:{name:"Stallion",len:4.8,wid:2,hgt:1.3,mass:1500,accel:17,maxSpeed:56,grip:6.2,steer:.52,brake:26,health:1e3,cabin:[.42,-.15]},police:{name:"Interceptor",len:4.7,wid:1.95,hgt:1.45,mass:1500,accel:17,maxSpeed:58,grip:8.5,steer:.55,brake:32,health:1200,cabin:[.5,-.1]},suv:{name:"Ranger",len:4.8,wid:2.05,hgt:1.85,mass:2e3,accel:12,maxSpeed:42,grip:7,steer:.5,brake:24,health:1300,cabin:[.6,-.1]},van:{name:"Mule Van",len:5.4,wid:2.1,hgt:2.4,mass:2300,accel:9,maxSpeed:35,grip:6.5,steer:.5,brake:22,health:1400,cabin:[.8,0]},truck:{name:"Hauler",len:7.2,wid:2.4,hgt:3.1,mass:5500,accel:6.5,maxSpeed:31,grip:6,steer:.45,brake:18,health:2200,cabin:[.3,.3]},armored:{name:"Strongbox",len:6.2,wid:2.4,hgt:2.7,mass:6500,accel:8,maxSpeed:36,grip:7,steer:.45,brake:20,health:3500,cabin:[.3,.3]}},vy=["#c0392b","#2980b9","#ecf0f1","#2c3e50","#16a085","#f39c12","#8e44ad","#7f8c8d","#d35400","#27ae60","#111","#bdc3c7","#e84393","#0b3d91","#6d4c41"],Md=new Map;function yy(r){let t=Md.get(r);return t||(t=new Yi({color:r,metalness:.55,roughness:.32,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.4}),Md.set(r,t)),t}var Pe={glass:new Yi({color:"#0b1218",metalness:.3,roughness:.03,envMapIntensity:1.8}),tire:new $t({color:"#141414",roughness:.92}),rim:new $t({color:"#d0d4d8",metalness:1,roughness:.22}),chrome:new $t({color:"#e6e8ea",metalness:1,roughness:.12}),dark:new $t({color:"#1c1d1f",roughness:.6,metalness:.2}),head:new le({color:new St(2.2,2.1,1.8)}),tail:new le({color:new St(1.4,.05,.05)}),red:new le({color:new St(3,.1,.1)}),blue:new le({color:new St(.1,.4,3)}),off:new le({color:"#333"}),yellow:new $t({color:"#ffd21a",roughness:.4,emissive:"#3a2a00"}),burnt:new $t({color:"#141414",roughness:1}),white:new Yi({color:"#f2f2f2",metalness:.2,roughness:.3,clearcoat:1,clearcoatRoughness:.05}),steel:new $t({color:"#8f969c",metalness:.9,roughness:.35}),cargo:new $t({color:"#e8e8e8",roughness:.6})},k1=new ee(.36,.36,.27,22).rotateZ(Math.PI/2),U1=new ee(.235,.235,.29,14).rotateZ(Math.PI/2),po={sedan:{belt:.58,pts:[[-.47,0],[-.5,.12],[-.5,.48],[-.47,.56],[-.37,.59],[-.27,.62],[-.19,.86],[-.12,.96],[.06,.98],[.13,.94],[.29,.62],[.36,.58],[.47,.52],[.5,.42],[.5,.12],[.47,0]]},sports:{belt:.6,pts:[[-.47,0],[-.5,.15],[-.5,.5],[-.46,.6],[-.32,.64],[-.2,.82],[-.06,.97],[.07,.97],[.15,.9],[.31,.6],[.43,.5],[.5,.34],[.5,.14],[.47,0]]},muscle:{belt:.62,pts:[[-.47,0],[-.5,.12],[-.5,.58],[-.45,.62],[-.29,.63],[-.21,.92],[-.15,.98],[.06,.98],[.12,.93],[.24,.64],[.47,.6],[.5,.52],[.5,.12],[.47,0]]},compact:{belt:.58,pts:[[-.46,0],[-.5,.12],[-.5,.62],[-.48,.86],[-.43,.97],[.08,.98],[.15,.93],[.3,.62],[.45,.55],[.5,.42],[.5,.12],[.46,0]]},suv:{belt:.6,pts:[[-.46,0],[-.5,.1],[-.5,.9],[-.47,.98],[.17,.98],[.23,.94],[.33,.64],[.47,.59],[.5,.46],[.5,.1],[.46,0]]},van:{belt:.6,glassFrom:.2,pts:[[-.47,0],[-.5,.06],[-.5,.95],[-.47,.99],[.27,.99],[.32,.95],[.42,.63],[.49,.56],[.5,.42],[.5,.06],[.47,0]]},armored:{belt:.66,glassFrom:.26,pts:[[-.48,0],[-.5,.06],[-.5,.96],[-.48,.99],[.3,.99],[.34,.95],[.42,.68],[.49,.6],[.5,.45],[.5,.06],[.48,0]]}};po.taxi=po.sedan;po.police=po.sedan;var mo={sedan:{top:[[0,.5],[.06,.58],[.2,.62],[.29,.86],[.37,.98],[.57,1],[.65,.93],[.74,.64],[.9,.57],[1,.48]],belt:.6,e:.24},sports:{top:[[0,.5],[.1,.6],[.24,.66],[.36,.9],[.48,.99],[.58,.93],[.71,.62],[.9,.46],[1,.36]],belt:.6,e:.36},muscle:{top:[[0,.6],[.14,.64],[.25,.67],[.31,.93],[.4,1],[.57,1],[.63,.92],[.71,.67],[1,.6]],belt:.64,e:.2},compact:{top:[[0,.58],[.03,.88],[.1,.99],[.58,1],[.67,.9],[.76,.62],[.92,.55],[1,.44]],belt:.58,e:.28},suv:{top:[[0,.86],[.05,.98],[.66,1],[.72,.92],[.78,.64],[.93,.58],[1,.5]],belt:.6,e:.18},van:{top:[[0,.95],[.04,1],[.74,1],[.8,.93],[.88,.63],[1,.55]],belt:.6,e:.14,glassFrom:.72},armored:{top:[[0,.96],[.04,1],[.76,1],[.82,.93],[.9,.66],[1,.58]],belt:.66,e:.12,glassFrom:.78}};mo.taxi=mo.sedan;mo.police=mo.sedan;var _d=(r,t)=>Math.sign(r)*Math.pow(Math.abs(r),t);function bd(r){return t=>{if(t<=r[0][0])return r[0][1];for(let e=1;e<r.length;e++)if(t<=r[e][0]){let[i,n]=r[e-1],[s,o]=r[e],l=(t-i)/(s-i),a=l*l*(3-2*l);return n+(o-n)*a}return r[r.length-1][1]}}function My(r,t,e,i,n,s){let o=mo[r],l=bd(o.top),a=bd([[0,.9],[.12,.99],[.5,1],[.88,.99],[1,.9]]),c=i-n,h=n+o.belt*c,u=44,f=30,d=[],g=[];for(let y=0;y<=u;y++){let E=.5-.5*Math.cos(Math.PI*y/u),b=Math.pow(Math.max(0,1-Math.pow(Math.abs(2*E-1),7)),1/7),R=(E-.5)*t,A=n+l(E)*c,S=n,_=(A+S)/2,L=(A-S)/2,V=e/2*a(E);for(let B=0;B<f;B++){let X=B/f*Math.PI*2,tt=V*b*_d(Math.cos(X),o.e),K=_+L*Math.pow(b,.3)*_d(Math.sin(X),o.e);K>h&&(tt*=1-.16*Math.min(1,(K-h)/Math.max(.1,A-h)));for(let ot of[s,-s]){let Q=Math.hypot(R-ot,(K-.36)*1.1);Q<.5&&Math.abs(tt)>V*.55&&K<n+.55&&(tt*=.78+.22*(Q/.5)**4)}d.push(tt,K,R),g.push(E)}}let x={paint:[],glass:[],dark:[]},m=y=>[d[y*3],d[y*3+1],d[y*3+2]],p=o.top.find(([,y])=>y>o.belt+.2)?.[0]??.3;for(let y=0;y<u;y++)for(let E=0;E<f;E++){let b=y*f+E,R=y*f+(E+1)%f,A=(y+1)*f+E,S=(y+1)*f+(E+1)%f,_=m(b),L=m(R),V=m(A),B=m(S),X=(_[0]+L[0]+V[0]+B[0])/4,tt=(_[1]+L[1]+V[1]+B[1])/4,K=(_[2]+L[2]+V[2]+B[2])/4,ot=(g[b]+g[A])/2,Q=[V[0]-_[0],V[1]-_[1],V[2]-_[2]],yt=[L[0]-_[0],L[1]-_[1],L[2]-_[2]],wt=Q[1]*yt[2]-Q[2]*yt[1],Tt=Q[2]*yt[0]-Q[0]*yt[2],Vt=Q[0]*yt[1]-Q[1]*yt[0],me=Math.hypot(wt,Tt,Vt)||1;wt/=me,Tt/=me,Vt/=me;let st=n+l(ot)*c,xt="paint";if(l(ot)>o.belt+.18&&(o.glassFrom==null||ot>o.glassFrom)&&tt>h+.03&&tt<st-.07&&Math.abs(Tt)<.9){xt="glass";let mt=Math.abs(wt)>.42&&Math.abs(Vt)>.32,Yt=Math.abs(wt)>.6&&Math.abs(ot-(p+.5)/2-.08)<.022;(mt||Yt)&&(xt="paint")}tt<n+.1&&(xt="dark");for(let mt of[s,-s])Math.hypot(K-mt,(tt-.36)*1.1)<.47&&Math.abs(X)>e*.3&&tt<n+.5&&(xt="dark");x[xt].push(b,R,A,R,S,A)}let M=new pe;M.setAttribute("position",new Xt(d,3));let v=[...x.paint,...x.glass,...x.dark];return M.setIndex(v),M.addGroup(0,x.paint.length,0),M.addGroup(x.paint.length,x.glass.length,1),M.addGroup(x.paint.length+x.glass.length,x.dark.length,2),M.computeVertexNormals(),{geo:M,beltY:h}}var _y=new Vn(.255,.105,10,24).rotateY(Math.PI/2),by=(()=>{let r=[new ee(.22,.22,.05,18).rotateZ(Math.PI/2).translate(.1,0,0),new ee(.06,.06,.12,10).rotateZ(Math.PI/2).translate(.13,0,0)];for(let t=0;t<5;t++){let e=new bt(.04,.2,.05).translate(0,.1,0);e.rotateX(t/5*Math.PI*2),e.translate(.14,0,0),r.push(e)}return pr(r.map(t=>t.index?t.toNonIndexed():t).map(t=>(t.deleteAttribute("uv"),t)))})();function Sy(r,t,e,i=null){let n=new cs(r.map(([l,a])=>new ht(l,a))),s=Math.max(.05,t-e*2),o=new lr(n,{depth:s,bevelEnabled:!0,bevelThickness:e,bevelSize:e*.8,bevelSegments:3,curveSegments:4});if(o.rotateY(-Math.PI/2),o.translate(s/2,0,0),i){let l=o.attributes.position;for(let a=0;a<l.count;a++){let c=l.getY(a);l.setX(a,l.getX(a)*i(c))}}return o.deleteAttribute("uv"),o=ed(o,1e-4),id(o,.7)}function wy(r,t){let e=ru[r],i=new xe,n=new xe;i.add(n);let s=e.len,o=e.wid,l=e.hgt,a=yy(t),c={body:n,wheels:[],frontPivots:[],paintMeshes:[],lightbar:null},h=.3,u=(y,E)=>{let b=new At(y,E);return b.castShadow=!0,n.add(b),b},f=po[r],d=h+(l-h)*.6,g=s/2,x=s/2-(r==="truck"?1.2:Math.min(.95,s*.19)),m=null;if(f){let y=l-h,E=h+.98*y,b=My(r,s,o,l,h,x);d=b.beltY,m=new At(b.geo,[a,Pe.glass,Pe.dark]),m.castShadow=!0;let R=-s*.2,A=s*.25,S=new bt(o*.5,.18,.06);S.translate(0,h+.25,s/2+.02),u(S,Pe.dark);let _=new bt(o*.96,.12,.12);_.translate(0,h+.1,s/2-.02);let L=new bt(o*.96,.12,.12);L.translate(0,h+.1,-s/2+.02),u(_,Pe.dark),u(L,Pe.dark);for(let B of[-1,1]){let X=new bt(.2,.11,.14);X.translate(B*(o/2+.02),d+.08,A),c.paintMeshes.push(u(X,a))}let V=new bt(.5,.12,.03);V.translate(0,h+.22,-s/2-.005),u(V,Pe.white);for(let B of[-1,1])for(let X of[.25,-.55]){let tt=new bt(.04,.035,.16);tt.translate(B*(o/2-.02),d-.08,X),u(tt,Pe.chrome)}g=s/2}else{let E=[[-1.1,.3],[-1.1,2.4],[.8,2.45],[1.1,2.1],[1.1,.3]].map(([S,_])=>[S+s/2-1.1,_]);c.paintMeshes.push(u(Sy(E,o,.1),a));let b=new bt(o*.86,.7,.05);b.translate(0,1.9,s/2-.12),b.rotateX(0),u(b,Pe.glass);let R=new bt(o+.1,l-.9,s-2.2-.3);R.translate(0,h+.6+(l-.9)/2,-2.2/2-.1),u(R,Pe.cargo);let A=new bt(o*.9,.4,s-.2);A.translate(0,h+.25,0),u(A,Pe.dark),d=1.6}if(r==="armored"){let y=new bt(o+.06,.1,s*.55);y.translate(0,l*.45,-s*.15),u(y,Pe.steel)}if(r==="sports"){let y=new bt(o*.86,.05,.32);y.translate(0,h+(l-h)*.66+.18,-s/2+.22),u(y,Pe.dark);for(let E of[-.6,.6]){let b=new bt(.05,.18,.1);b.translate(E,h+(l-h)*.64+.08,-s/2+.25),u(b,Pe.dark)}}if(r==="muscle"){for(let E of[-.18,.18])new bt(.14,.01,s*.95).translate(E,0,0);let y=new bt(.55,.1,.7);y.translate(0,h+(l-h)*.62+.04,s*.3),u(y,Pe.dark)}if(r==="taxi"){let y=new bt(.7,.2,.28);y.translate(0,l+.1,-s*.05),u(y,Pe.yellow)}if(r==="police"){let y=new bt(o+.03,.34,s*.42);y.translate(0,d-.25,0),u(y,Pe.white);let E=new xe;E.position.set(0,l+.06,-s*.04);let b=Ka(.55,.12,.25,Pe.red,.3,0,0,E),R=Ka(.55,.12,.25,Pe.blue,-.3,0,0,E);n.add(E),c.lightbar={r:b,b:R}}let p=h+(f?(d-h)*.62:.4);for(let y of[-1,1]){let E=new bt(.36,.11,.06);E.translate(y*(o/2-.3),p,g+.01),u(E,Pe.head)}c.tails=[Ka(.42,.1,.05,Pe.tail,o/2-.32,p,-s/2-.03,n),Ka(.42,.1,.05,Pe.tail,-o/2+.32,p,-s/2-.03,n)];let M=x,v=[[o/2-.12,M,!0],[-o/2+.12,M,!0],[o/2-.12,-M,!1],[-o/2+.12,-M,!1]];r==="truck"&&v.push([o/2-.12,-M+1,!1],[-o/2+.12,-M+1,!1]),Ey(n,c),m&&(n.add(m),c.paintMeshes.push(m));for(let[y,E,b]of v){let R=new xe;R.position.set(y,.36,E);let A=new xe,S=new At(_y,Pe.tire);S.castShadow=!0;let _=new At(by,Pe.rim);y<0&&(_.scale.x=-1),A.add(S,_),R.add(A),i.add(R),c.wheels.push(A),b&&c.frontPivots.push(R)}return{group:i,parts:c}}function Ka(r,t,e,i,n,s,o,l){let a=new At(new bt(r,t,e),i);return a.position.set(n,s,o),a.castShadow=!0,l.add(a),a}function Ey(r,t){let e=new Set(t.tails),i=new Map;r.updateMatrixWorld(!0);for(let s of[...r.children]){if(!s.isMesh||e.has(s))continue;let o=s.material;i.has(o)||i.set(o,[]);let l=s.geometry.clone();s.updateMatrix(),l.applyMatrix4(s.matrix),i.get(o).push(l.index?l.toNonIndexed():l),r.remove(s)}let n=new Set(t.paintMeshes.map(s=>s.material));t.paintMeshes=[];for(let[s,o]of i){let l=0;for(let d of o)l+=d.attributes.position.count;let a=new Float32Array(l*3),c=new Float32Array(l*3),h=0;for(let d of o)a.set(d.attributes.position.array,h*3),c.set(d.attributes.normal.array,h*3),h+=d.attributes.position.count;let u=new pe;u.setAttribute("position",new Se(a,3)),u.setAttribute("normal",new Se(c,3)),u.computeBoundingSphere();let f=new At(u,s);f.castShadow=!0,r.add(f),n.has(s)&&t.paintMeshes.push(f)}}var Ty=1,qi=class{constructor(t,e,i,n,s,o){this.id=Ty++,this.game=t,this.type=e,this.spec=ru[e],this.color=o||(e==="taxi"?"#f5c518":e==="police"?"#15171c":e==="armored"?"#4a5560":ke(vy));let{group:l,parts:a}=wy(e,this.color);this.model=l,this.parts=a,t.scene.add(l),this.x=i,this.z=n,this.h=s,this.y=t.world.groundHeight(i,n),this.vx=0,this.vz=0,this.vy=0,this.spin=0,this.steerAngle=0,this.forwardSpeed=0,this.ctl={throttle:0,steer:0,handbrake:0},this.health=this.spec.health,this.maxHealth=this.spec.health,this.driver=null,this.dead=!1,this.burnTimer=-1,this.sirenOn=!1,this.sinking=0,this.airTime=0,this.grounded=!0,this.lastCrash=0,this.ai=null,this.persistent=!1,this.mission=null,this.smokeT=0,this.horn=0,this.radius=Math.hypot(this.spec.len,this.spec.wid)/2;let c=new At(new je(5,9).rotateX(-Math.PI/2).translate(0,.06,this.spec.len/2+4.5),t.headlightMat);c.visible=!1,l.add(c),this.glow=c,this.syncModel(0)}get speed(){return Math.hypot(this.vx,this.vz)}circles(){let t=this.spec,e=t.wid/2,i=Math.sin(this.h),n=Math.cos(this.h),s=t.len/2-e,o=[{x:this.x+i*s,z:this.z+n*s,r:e,ox:i*s,oz:n*s},{x:this.x-i*s,z:this.z-n*s,r:e,ox:-i*s,oz:-n*s}];return t.len>5&&o.push({x:this.x,z:this.z,r:e,ox:0,oz:0}),o}damage(t,e){this.dead||(this.health-=t,this.health<=0&&this.burnTimer<0&&(this.health=0,this.burnTimer=3.5+Math.random()*1.5),e==="player"&&this.ai&&this.ai.onAttacked&&this.ai.onAttacked())}update(t){let e=this.game,i=e.world,n=this.spec,s=this.dead||this.sinking>0?{throttle:0,steer:0,handbrake:1}:this.ctl,o=i.groundHeight(this.x,this.z,this.y);this.grounded=this.y<=o+.08;let l=Math.sin(this.h),a=Math.cos(this.h),c=-a,h=l,u=this.vx*l+this.vz*a,f=this.vx*c+this.vz*h,d=this.health<this.maxHealth*.25?.6:1;if(this.grounded){this.airTime=0,s.throttle>0?u<-1?u+=n.brake*t*s.throttle:u+=n.accel*d*s.throttle*t*Math.max(0,1-Math.max(0,u)/n.maxSpeed):s.throttle<0?u>1?u-=n.brake*t*-s.throttle:u-=n.accel*.6*-s.throttle*t*Math.max(0,1-Math.max(0,-u)/(n.maxSpeed*.3)):u-=Math.sign(u)*Math.min(Math.abs(u),2.2*t),s.handbrake&&(u-=Math.sign(u)*Math.min(Math.abs(u),9*t));let m=n.len*.5,p=(i.groundHeight(this.x+l*m,this.z+a*m,this.y)-i.groundHeight(this.x-l*m,this.z-a*m,this.y))/n.len;Math.abs(p)<1.2&&(u-=9.8*p*t*.85,this.slope=p);let M=e.weather?1-e.weather.rain*.22:1,v=(s.handbrake?n.grip*.16:n.grip*(Math.abs(f)>7?.55:1))*M;f-=f*Math.min(1,v*t);let y=Math.min(1,Math.abs(u)/n.maxSpeed),E=s.steer*n.steer*(1-.6*y);this.steerAngle+=(E-this.steerAngle)*Math.min(1,10*t);let b=u*Math.tan(this.steerAngle)/(n.len*.6);s.handbrake&&Math.abs(u)>5&&(b*=1.4),this.h+=(b+this.spin)*t}else this.airTime+=t,this.h+=this.spin*t,this.vy-=22*t;this.spin*=Math.exp(-3.5*t),this.vx=l*u+c*f,this.vz=a*u+h*f,this.forwardSpeed=u,this.lateralSpeed=f,this.x+=this.vx*t,this.z+=this.vz*t;let g=i.groundHeight(this.x,this.z,this.y),x=i.smoothGround(this.x,this.z,this.y);if(this.grounded){let m=this.lastSG==null?0:(x-this.lastSG)/Math.max(t,.001);g<o-.35||(this.vy-m)/Math.max(t,.001)>26?(this.vy-=22*t,this.y+=this.vy*t,this.y<g&&(this.y=g)):(this.vy=Math.max(-25,Math.min(18,m)),this.y=g)}else this.y+=this.vy*t,this.y<=g&&(this.vy<-9&&(this.damage((-this.vy-9)*25),e.audio&&e.audio.crash(Math.min(1,-this.vy/20),this)),this.y=g,this.vy=0);if(this.lastSG=this.y<=g+.05?x:null,i.isWater(this.x,this.z)&&this.y<fi+.3&&(this.sinking+=t,this.vx*=Math.exp(-2*t),this.vz*=Math.exp(-2*t),this.sinking>.1&&!this.splashed&&(this.splashed=!0,e.effects.splash(this.x,fi,this.z)),this.sinking>4&&!this.dead&&(this.dead=!0,this.health=0)),this.burnTimer>=0&&!this.dead)this.burnTimer-=t,this.smokeT-=t,this.smokeT<0&&(this.smokeT=.05,e.effects.fire(this.x+ut(-.5,.5),this.y+1,this.z+ut(-.5,.5))),this.burnTimer<=0&&this.explode();else if(!this.dead&&this.health<this.maxHealth*.3&&(this.smokeT-=t,this.smokeT<0)){this.smokeT=this.health<this.maxHealth*.15?.08:.18;let m=Math.sin(this.h)*n.len*.4,p=Math.cos(this.h)*n.len*.4;e.effects.smoke(this.x+m,this.y+n.hgt*.6,this.z+p,this.health<this.maxHealth*.15?.25:.6)}this.syncModel(t)}explode(){if(!(this.dead&&this.exploded)){this.dead=!0,this.exploded=!0,this.health=0,this.burnTimer=-1;for(let t of this.parts.paintMeshes)t.material=Pe.burnt;this.vy=7,this.y+=.1,this.spin+=ut(-2,2),this.game.explosion(this.x,this.y+.8,this.z,8,220,this.lastAttacker||null,this)}}syncModel(t){let e=this.model;if(e.position.set(this.x,this.y,this.z),e.rotation.order="YXZ",e.rotation.y=this.h,this.grounded){let a=this.game.world,c=this.spec,h=Math.sin(this.h),u=Math.cos(this.h),f=-u,d=h,g=a.groundHeight(this.x+h*c.len*.45,this.z+u*c.len*.45,this.y),x=a.groundHeight(this.x-h*c.len*.45,this.z-u*c.len*.45,this.y),m=a.groundHeight(this.x+f*c.wid*.45,this.z+d*c.wid*.45,this.y),p=a.groundHeight(this.x-f*c.wid*.45,this.z-d*c.wid*.45,this.y),M=Math.abs(g-x)<2?-Math.atan2(g-x,c.len*.9):0,v=Math.abs(m-p)<1?Math.atan2(m-p,c.wid*.9):0;this.tiltP=(this.tiltP||0)+(M-(this.tiltP||0))*Math.min(1,t*12||1),this.tiltR=(this.tiltR||0)+(v-(this.tiltR||0))*Math.min(1,t*12||1)}else this.tiltP=(this.tiltP||0)*.98,this.tiltR=(this.tiltR||0)*.98;e.rotation.x=this.tiltP||0,e.rotation.z=this.tiltR||0;let i=this.parts.body,n=jt((this.lateralSpeed||0)*.012,-.08,.08),s=this.grounded?jt(-(this.ctl.throttle||0)*.02,-.04,.04):jt(-this.vy*.025,-.35,.35);i.rotation.z=Wn.lerp(i.rotation.z,n,Math.min(1,t*6)),i.rotation.x=Wn.lerp(i.rotation.x,s,Math.min(1,t*5)),this.sinking>0&&(e.rotation.x=Math.min(.4,this.sinking*.1));let o=(this.forwardSpeed||0)*t/.36;for(let a of this.parts.wheels)a.rotation.x+=o;for(let a of this.parts.frontPivots)a.rotation.y=this.steerAngle;let l=!this.dead&&(this.ctl.throttle<0&&this.forwardSpeed>.5||this.ctl.handbrake);for(let a of this.parts.tails)a.scale.setScalar(l?1.4:1);if(this.parts.lightbar){let a=this.sirenOn&&!this.dead,c=Math.floor(performance.now()/160)%2;this.parts.lightbar.r.material=a&&c?Pe.red:Pe.off,this.parts.lightbar.b.material=a&&!c?Pe.blue:Pe.off}this.glow.visible=!this.dead&&this.game.nightFactor>.35&&this.driver!=null}collideStatic(){let t=this.game.world,e=0;for(let i of this.circles()){let n=t.query(i.x,i.z,i.r+.2);for(let s of n){if(s.maxY<this.y+.3||s.minY>this.y+this.spec.hgt)continue;let o=Rn(i.x,i.z,i.r,s);if(!o)continue;if(s.type==="lamp"&&this.speed>7){t.knockLamp(s.lamp,this.vx,this.vz),this.vx*=.82,this.vz*=.82,this.game.audio&&this.game.audio.crash(.4,this),this.driver==="player"&&this.game.police.crime("property",this.x,this.z);continue}this.x+=o.nx*o.pen,this.z+=o.nz*o.pen,i.x+=o.nx*o.pen,i.z+=o.nz*o.pen;let l=this.vx*o.nx+this.vz*o.nz;if(l<0){let a=-l*o.nx*1.3,c=-l*o.nz*1.3;this.vx+=a,this.vz+=c,this.vx*=.97,this.vz*=.97,this.spin+=(i.oz*a-i.ox*c)*.06,e=Math.max(e,-l)}}}return e>4&&this.onImpact(e),e}onImpact(t,e=1){let i=this.game.time;this.damage(t*t*.4*e),i-this.lastCrash>.25&&(this.lastCrash=i,this.game.audio&&this.game.audio.crash(Math.min(1,t/25),this),t>8&&this.game.effects.sparks(this.x,this.y+.6,this.z,Math.min(20,t|0)),this.driver==="player"&&this.game.camShake(Math.min(.6,t*.02)))}remove(){this.game.scene.remove(this.model),this.removed=!0}};function Sd(r,t){for(let e=0;e<r.length;e++){let i=r[e];for(let n=e+1;n<r.length;n++){let s=r[n],o=i.x-s.x,l=i.z-s.z,a=i.radius+s.radius;if(o*o+l*l>a*a||Math.abs(i.y-s.y)>2)continue;let c=i.circles(),h=s.circles(),u=!1;for(let f of c){for(let d of h){let g=f.x-d.x,x=f.z-d.z,m=Math.hypot(g,x),p=f.r+d.r;if(m>=p||m<1e-4)continue;let M=g/m,v=x/m,y=p-m,E=i.spec.mass*(i.dead?1.5:1),b=s.spec.mass*(s.dead?1.5:1),R=b/(E+b),A=E/(E+b);i.x+=M*y*R,i.z+=v*y*R,s.x-=M*y*A,s.z-=v*y*A;let S=(i.vx-s.vx)*M+(i.vz-s.vz)*v;if(S<0){let _=-1.25*S/(1/E+1/b);i.vx+=M*_/E,i.vz+=v*_/E,s.vx-=M*_/b,s.vz-=v*_/b,i.spin+=(f.oz*M-f.ox*v)*_/E*.05,s.spin-=(d.oz*M-d.ox*v)*_/b*.05;let L=-S;if(L>3){let B=i.driver==="player"||s.driver==="player"?1:.4;if(i.onImpact(L*Math.sqrt(b/E)*.8,B),s.onImpact(L*Math.sqrt(E/b)*.8,B),i.driver==="player"||s.driver==="player"){let X=i.driver==="player"?s:i;X.lastAttacker="player",X.ai&&X.ai.onRammed&&X.ai.onRammed(L),X.type==="police"&&L>6&&t.police.crime("copcar",X.x,X.z)}i.ai&&i.ai.onRammed&&s.driver!=="player"&&i.ai.onRammed(L*.3),s.ai&&s.ai.onRammed&&i.driver!=="player"&&s.ai.onRammed(L*.3)}}u=!0;break}if(u)break}}}}var wd=[[1,0],[-1,0],[0,1],[0,-1]],ja=class{constructor(t,e){this.game=t,this.v=e,e.ai=this,this.stuckT=0,this.reverseT=0,this.reverseSteer=0,this.ignoreT=0,this.blockedT=0}steerTo(t,e){let i=this.v,n=Math.atan2(t-i.x,e-i.z),s=Ii(i.h,n);return this.angErr=s,jt(s*2.6,-1,1)}drive(t,e,i,n){let s=this.v,o=this.steerTo(e,i);n*=jt(1.2-Math.abs(this.angErr)/1.4,.3,1);let l=jt((n-s.forwardSpeed)*.35,-1,1);if(Math.abs(this.angErr)>1.3&&s.forwardSpeed>8&&(l=-.6),this.reverseT>0){this.reverseT-=t,s.ctl.throttle=-1,s.ctl.steer=this.reverseSteer,s.ctl.handbrake=0;return}l>.3&&Math.abs(s.forwardSpeed)<.8?(this.stuckT+=t,this.stuckT>1.4&&(this.stuckT=0,this.reverseT=1.1,this.reverseSteer=-Math.sign(o||1))):this.stuckT=Math.max(0,this.stuckT-t),Math.abs(this.angErr)>2.4&&Math.abs(s.forwardSpeed)<4&&n>2&&(this.reverseT=.9,this.reverseSteer=-Math.sign(this.angErr)),s.ctl.throttle=l,s.ctl.steer=o,s.ctl.handbrake=0}obstacleAhead(t,e=1.8){let i=this.v,n=this.game,s=Math.sin(i.h),o=Math.cos(i.h),l=-o,a=s,c=1/0,h=(f,d,g)=>{let x=f-i.x,m=d-i.z,p=x*s+m*o;if(p<=0||p>t)return;Math.abs(x*l+m*a)<e+g&&(c=Math.min(c,p))};for(let f of n.vehicles)f===i||f.removed||Math.abs(f.x-i.x)>t+5||Math.abs(f.z-i.z)>t+5||h(f.x,f.z,f.spec.wid/2);let u=n.player;!u.vehicle&&!u.dead&&h(u.x,u.z,.4);for(let f of n.npcs)f.dead||f.vehicle||Math.abs(f.x-i.x)>t||Math.abs(f.z-i.z)>t||h(f.x,f.z,.4);return c}},Qa=class r extends ja{constructor(t,e,i,n,s,o){super(t,e),this.kind="traffic",this.i=i,this.j=n,this.di=s,this.dj=o,this.lane=ke(nu(s!==0?n:i)),this.next=null,this.cruise=ut(10,14),this.panic=0,this.honkT=0}static spawnOnRoad(t,e,i,n,s,o,l){let a=new r(t,e,i,n,s,o),c=t.world.nodePos(i,n),h=-o,u=s;return e.x=c.x+s*l+h*a.lane,e.z=c.z+o*l+u*a.lane,e.h=Math.atan2(s,o),e.y=t.world.groundHeight(e.x,e.z),e.vx=s*a.cruise*.7,e.vz=o*a.cruise*.7,a}chooseNext(){let t=this.i+this.di,e=this.j+this.dj,i=[];for(let[n,s]of wd){if(n===-this.di&&s===-this.dj)continue;let o=t+n,l=e+s;if(o<0||l<0||o>qt||l>qt)continue;let a=n===this.di&&s===this.dj?2:1;for(let c=0;c<a;c++)i.push([n,s])}i.length||i.push([-this.di,-this.dj]),this.next=ke(i)}onAttacked(){this.panic=12,this.v.driver&&this.v.driver.npc&&Math.random()<.35&&this.v.speed<6&&this.game.npcs.exitVehicle(this.v.driver,!0)}onRammed(t){t>5&&this.onAttacked()}update(t){let e=this.v;if(!e.driver||e.dead){e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=e.dead?1:.5;return}this.panic=Math.max(0,this.panic-t);let i=this.game.world,n=i.nodePos(this.i,this.j),s=i.nodePos(this.i+this.di,this.j+this.dj),o=-this.dj,l=this.di,a=(e.x-n.x)*this.di+(e.z-n.z)*this.dj,c=Math.abs(s.x-n.x)+Math.abs(s.z-n.z),h=this.i+this.di,u=this.j+this.dj,f=Fe(this.di!==0?h:u)/2,d=c-f-4.5;if(a>c-f-10&&!this.next){this.chooseNext();let[v]=this.next;this.nextLane=ke(nu(v!==0?u:h))}let g,x,m=6+Math.abs(e.forwardSpeed)*.5,p=this.panic>0?24:this.cruise;if(a<c-f-3){let v=Math.min(a+m,c-f-1);g=n.x+this.di*v+o*this.lane,x=n.z+this.dj*v+l*this.lane}else{let[v,y]=this.next,E=-y,b=v,R=Fe(v!==0?h:u)/2+2,A=this.nextLane||this.lane;g=s.x+v*R+E*A,x=s.z+y*R+b*A,(v!==this.di||y!==this.dj)&&(p=Math.min(p,this.panic>0?12:7)),((e.x-s.x)*v+(e.z-s.z)*y>R-1||a>c+10)&&(this.i=h,this.j=u,this.di=v,this.dj=y,this.next=null,this.lane=A)}let M=this.game.lights;if(M&&this.panic<=0&&a>d-28&&a<d+1.5){let v=M.state(h,u,this.di!==0?"x":"z");(v==="red"||v==="yellow"&&a<d-7)&&(p=Math.min(p,Math.max(0,(d-1-a)*.9)),p<1&&(this.blockedT=0))}if(this.ignoreT>0)this.ignoreT-=t;else{let v=this.obstacleAhead(this.panic>0?10:22);v<1/0?(p=Math.min(p,Math.max(0,(v-6.5)*.9)),p<1&&(this.blockedT+=t,this.blockedT>2.5&&this.honkT<=0&&(this.honkT=3,this.game.audio&&this.game.audio.horn(e)),this.blockedT>6&&(this.ignoreT=2,this.blockedT=0))):this.blockedT=0}this.honkT-=t,this.drive(t,g,x,p),p<.5&&e.forwardSpeed<2&&this.reverseT<=0&&(e.ctl.throttle=e.forwardSpeed>.2?-1:0,e.ctl.handbrake=1,this.stuckT=0)}},Zi=class extends ja{constructor(t,e,i){super(t,e),this.kind=i.kind||"nav",this.mode=i.mode||"chase",this.getTarget=i.target,this.speedF=i.speedF||1,this.ram=!!i.ram,this.avoid=i.avoid!==!1,this.wp=null,this.wpT=0,this.arriveDist=i.arriveDist||6,this.stopAtTarget=!!i.stopAtTarget}roadInfo(t,e){let i=vi(t),n=vi(e),s=Math.abs(t-he[i]),o=Math.abs(e-he[n]),l=Fe(i)/2+2,a=Fe(n)/2+2;if(s<l&&o<a)return{type:"node",i,j:n};if(s<l){let c=jt(fn(e),0,qt-1);return{type:"v",i,a:[i,c],b:[i,c+1]}}if(o<a){let c=jt(fn(t),0,qt-1);return{type:"h",j:n,a:[c,n],b:[c+1,n]}}return{type:"off",i,j:n}}score(t,e){let i=Zt(t[0]),n=Zt(t[1]);return this.mode==="flee"?-Math.hypot(i-e.x,n-e.z)+ut(0,30):Math.abs(i-e.x)+Math.abs(n-e.z)}pickWaypoint(t){let e=this.v,i=this.roadInfo(e.x,e.z),n=Math.sin(e.h),s=Math.cos(e.h),o=h=>{let u=Zt(h[0])-e.x,f=Zt(h[1])-e.z,d=Math.hypot(u,f)||1;return(u*n+f*s)/d<-.3?60:0},l;if(i.type==="node"){l=[];for(let[h,u]of wd){let f=i.i+h,d=i.j+u;f<0||d<0||f>qt||d>qt||l.push([f,d])}}else if(i.type==="off"){let h=this.game.world.nearestRoadPoint(e.x,e.z);return{x:h.x,z:h.z}}else l=[i.a,i.b];let a=null,c=1/0;for(let h of l){let u=this.score(h,t)+o(h);u<c&&(c=u,a=h)}return{x:Zt(a[0]),z:Zt(a[1]),node:a}}update(t){let e=this.v,i=this.game;if(!e.driver||e.dead||this.frozen){e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=1;return}let n=this.getTarget();if(!n){e.ctl.throttle=0,e.ctl.handbrake=1;return}let s=n.x-e.x,o=n.z-e.z,l=Math.hypot(s,o),a,c,h=e.spec.maxSpeed*this.speedF;if(this.mode!=="flee"&&l<45&&i.world.lineOfSight(e.x,e.y+1,e.z,n.x,(n.y||0)+1,n.z)){let f=this.ram&&n.veh?Math.min(1.2,l/25):0;a=n.x+(n.vx||0)*f,c=n.z+(n.vz||0)*f;let d=this.ram&&n.veh;this.mode==="chase"&&!d&&(h=Math.min(h,Math.sqrt(Math.max(0,2*e.spec.brake*.5*(l-9))))),this.stopAtTarget&&l<30&&(h=Math.min(h,Math.max(3,l*.6))),this.wp=null}else{this.wpT-=t,(!this.wp||this.wpT<=0||Math.hypot(this.wp.x-e.x,this.wp.z-e.z)<9)&&(this.wp=this.pickWaypoint(n),this.wpT=1.5),a=this.wp.x,c=this.wp.z;let f=Math.hypot(a-e.x,c-e.z),d=(a-e.x)/(f||1),g=(c-e.z)/(f||1),x=n.x-a,m=n.z-c,p=Math.hypot(x,m)||1;(d*x+g*m)/p<.7&&f<40&&(h=Math.min(h,13+f*.4))}if(this.avoid&&!this.ram){let f=this.obstacleAhead(14,1.5);f<1/0&&this.ignoreT<=0?(h=Math.min(h,Math.max(2,f-5)),this.blockedT+=t,this.blockedT>3&&(this.ignoreT=2,this.blockedT=0)):this.blockedT=0,this.ignoreT-=t}this.drive(t,a,c,h)}};var Ed=[0,10,45,110,230,420],Ay={shoot:{heat:12,needCop:!0,radius:45},assault:{heat:6,needCop:!0,radius:35},kill:{heat:30,needCop:!1},runover:{heat:14,needCop:!1},hurtcop:{heat:30,needCop:!1},killcop:{heat:70,needCop:!1},carjack:{heat:12,needCop:!0,radius:40},copcar:{heat:25,needCop:!1},stealcop:{heat:30,needCop:!1},property:{heat:4,needCop:!0,radius:30},explode:{heat:25,needCop:!1}},ou=class{constructor(t){this.game=t;let e=new xe,i=new At(new bt(2.2,2,5),new tn({color:"#1b2a4a",shininess:60}));i.position.y=0;let n=new At(new bt(2,1.3,1.4),new tn({color:"#1d2a36",shininess:120}));n.position.set(0,.2,2.6);let s=new At(new bt(.5,.6,5),new tn({color:"#1b2a4a"}));s.position.set(0,.4,-4.5);let o=new At(new bt(.15,1.6,.9),new tn({color:"#eee"}));o.position.set(0,1,-6.8);let l=new De({color:"#333"}),a=new At(new bt(.15,.15,4.5),l);a.position.set(1,-1.3,0);let c=a.clone();c.position.x=-1,this.rotor=new At(new bt(11,.08,.4),new De({color:"#222"})),this.rotor.position.y=1.3;let h=this.rotor.clone();h.rotation.y=Math.PI/2,this.rotor.add(h),h.position.set(0,0,0),this.tailRotor=new At(new bt(.08,1.8,.2),new De({color:"#222"})),this.tailRotor.position.set(.3,.8,-6.8),e.add(i,n,s,o,a,c,this.rotor,this.tailRotor),i.castShadow=!0;let u=new At(new Xi(6,40,16,1,!0).translate(0,-20,0),new le({color:"#fffbe0",transparent:!0,opacity:.08,blending:Ze,depthWrite:!1,side:Ue}));this.cone=u,e.add(u),this.group=e,t.scene.add(e);let f=t.player,d=ut(0,Math.PI*2);this.x=f.x+Math.cos(d)*200,this.z=f.z+Math.sin(d)*200,this.y=60,this.h=0,this.vx=0,this.vz=0,this.health=600,this.dead=!1,this.fireT=2,this.orbit=ut(0,6.28)}damage(t){this.dead||(this.health-=t,this.health<=0&&(this.dead=!0,this.fallV=0,this.game.police.crime("explode",this.x,this.z),this.game.stats.helis=(this.game.stats.helis||0)+1))}update(t){let e=this.game,i=e.player;if(this.rotor.rotation.y+=t*30,this.tailRotor.rotation.x+=t*40,this.dead){this.fallV+=15*t,this.y-=this.fallV*t,this.h+=t*4,e.effects.fire(this.x,this.y,this.z);let n=e.world.groundHeight(this.x,this.z);if(this.y<n+1||e.world.query(this.x,this.z,2).some(s=>s.maxY>this.y))return e.explosion(this.x,this.y,this.z,9,300,null),this.remove(),"gone"}else{let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z;this.orbit+=t*.25;let o=n+Math.cos(this.orbit)*30,l=s+Math.sin(this.orbit)*30,a=o-this.x,c=l-this.z,h=Math.hypot(a,c),u=Math.min(40,h*.8);this.vx+=(a/(h||1)*u-this.vx)*Math.min(1,t*1.2),this.vz+=(c/(h||1)*u-this.vz)*Math.min(1,t*1.2),this.x+=this.vx*t,this.z+=this.vz*t;let f=0;for(let m of e.world.query(this.x,this.z,15))f=Math.max(f,m.maxY);let d=Math.max(45,f+18);this.y+=(d-this.y)*Math.min(1,t*.8);let g=Math.atan2(n-this.x,s-this.z);this.h+=Ii(this.h,g)*Math.min(1,t*2);let x=Math.hypot(n-this.x,s-this.z);if(this.fireT-=t,this.fireT<=0&&x<70&&!i.dead){this.fireT=.25,this.burst=(this.burst||0)+1,this.burst>6&&(this.burst=0,this.fireT=2.5);let m=(i.vehicle?i.vehicle.y:i.y)+1;if(e.world.lineOfSight(this.x,this.y-2,this.z,n,m,s)){let p=Math.random()<.25,M=n+(p?0:ut(-3,3)),v=s+(p?0:ut(-3,3));e.effects.tracer(this.x,this.y-1.5,this.z,M,m,v),e.audio.gunshot("rifle",this),p?i.vehicle?i.vehicle.damage(25):i.damage(9,this):e.effects.impact(M,e.world.groundHeight(M,v)+.1,v)}}if(this.cone.visible=e.nightFactor>.3,this.cone.visible){let m=this.y-(i.vehicle?i.vehicle.y:i.y),p=Math.atan2(x,m);this.cone.rotation.set(0,0,0),this.cone.lookAt(n,i.vehicle?i.vehicle.y:i.y,s),this.cone.rotateX(-Math.PI/2),this.cone.scale.set(1,Math.hypot(x,m)/40,1)}}this.group.position.set(this.x,this.y,this.z),this.group.rotation.set(jt(Math.hypot(this.vx,this.vz)*.008,0,.25),this.h,0,"YXZ")}remove(){this.game.scene.remove(this.group),this.removed=!0}},tl=class{constructor(t){this.game=t,this.heat=0,this.level=0,this.seen=!1,this.unseenT=0,this.lastSeen={x:0,z:0},this.cars=[],this.heli=null,this.spawnT=0,this.arrestT=0,this.flash=0,this.chaseTarget=()=>{if(this.level===0)return null;let e=this.game.player;return this.seen?e.vehicle?{x:e.vehicle.x,z:e.vehicle.z,vx:e.vehicle.vx,vz:e.vehicle.vz,y:e.vehicle.y,veh:!0}:{x:e.x,z:e.z,vx:e.vx,vz:e.vz,y:e.y}:{x:this.lastSeen.x,z:this.lastSeen.z}}}setLevel(t){if(t=jt(t,0,5),t>this.level){this.level=t,this.heat=Math.max(this.heat,Ed[t]),this.unseenT=0,this.game.hud.wantedUp();let e=this.game.player;this.lastSeen={x:e.x,z:e.z}}}clear(){this.level=0,this.heat=0,this.unseenT=0;for(let t of this.cars)t.sirenOn=!1,t.policeRelease=!0;this.cars=[],this.game.hud.wantedCleared&&this.game.hud.wantedCleared()}copNear(t,e,i){for(let n of this.game.npcs)if((n.kind==="cop"||n.kind==="swat")&&!n.dead){let s=n.vehicle?n.vehicle.x:n.x,o=n.vehicle?n.vehicle.z:n.z;if(Math.hypot(s-t,o-e)<i)return!0}return!1}crime(t,e,i){let n=Ay[t];if(!n||this.game.noPolice||n.needCop&&this.level===0&&!this.copNear(e,i,n.radius))return;this.heat+=n.heat;let s=0;for(let o=1;o<=5;o++)this.heat>=Ed[o]&&(s=o);s>this.level&&this.setLevel(s),this.level>0&&(this.unseenT=0,this.lastSeen={x:e,z:i})}spawnCar(){let t=this.game,e=t.player,i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z;for(let s=0;s<12;s++){let o=Math.floor(ut(0,qt+1)),l=Math.floor(ut(0,qt+1)),a=Zt(o),c=Zt(l),h=Math.hypot(a-i,c-n);if(h<100||h>220)continue;let u=this.level>=4&&Math.random()<.4?"suv":"police",f=new qi(t,u,a,c,Math.atan2(i-a,n-c),u==="suv"?"#111":void 0);t.vehicles.push(f);let d=this.level>=4?"swat":"cop",g=t.npcs.spawn(d,a,c);t.npcs.putInVehicle(g,f),f.isPolice=!0,f.sirenOn=!0;let x=new Zi(t,f,{kind:"police",mode:"chase",ram:this.level>=3,speedF:.85+this.level*.03,target:this.chaseTarget});return x.isCop=!0,this.level>=2&&(f.passengerKind=d),this.cars.push(f),f}return null}spawnRoadblock(t){let e=this.game,i=t.speed||1,n=t.vx/i,s=t.vz/i,o=Math.abs(n)>Math.abs(s),l=vi(t.x),a=vi(t.z);for(let c=2;c<=3;c++){let h=o?l+Math.sign(n)*c:l,u=o?a:a+Math.sign(s)*c;if(h<0||u<0||h>qt||u>qt)continue;let f=Zt(h),d=Zt(u);if(Math.hypot(f-t.x,d-t.z)<110)continue;let g=o?0:Math.PI/2;for(let x of[-3,3]){let m=o?f-Math.sign(n)*10:f+x,p=o?d+x:d-Math.sign(s)*10,M=new qi(e,this.level>=4?"suv":"police",m,p,g+(x>0?.3:-.3),this.level>=4?"#111":void 0);M.isPolice=!0,M.sirenOn=!0,M.roadblock=!0,e.vehicles.push(M);let v=e.npcs.spawn(this.level>=4?"swat":"cop",m-(o?Math.sign(n)*3:0),p-(o?0:Math.sign(s)*3));v.state="attack",v.target=e.player}e.hud.help("Roadblock ahead!",2);return}}update(t){let e=this.game,i=e.player;if(this.flash+=t,i.dead||e.inCutscene)return;this.cars=this.cars.filter(l=>!l.removed&&!l.dead);let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,o=(i.vehicle?i.vehicle.y:i.y)+1.2;if(this.level>0){let l=55+this.level*15,a=!1;for(let h of e.npcs){if(h.dead||h.kind!=="cop"&&h.kind!=="swat")continue;let u=h.vehicle?h.vehicle.x:h.x,f=h.vehicle?h.vehicle.z:h.z,d=Math.hypot(u-n,f-s);if(d<18||d<l&&e.world.lineOfSight(u,(h.vehicle?h.vehicle.y:h.y)+1.5,f,n,o,s)){a=!0;break}}this.heli&&!this.heli.dead&&Math.hypot(this.heli.x-n,this.heli.z-s)<90&&e.world.lineOfSight(this.heli.x,this.heli.y-2,this.heli.z,n,o,s)&&(a=!0),this.seen=a,a?(this.unseenT=0,this.lastSeen={x:n,z:s}):(this.unseenT+=t,this.unseenT>8+this.level*4&&this.clear());let c=[0,1,2,3,4,6][this.level];this.spawnT-=t,this.cars.length<c&&this.spawnT<=0&&(this.spawnT=3.5-this.level*.4,this.spawnCar()),this.level>=4&&!this.heli&&(this.heli=new ou(e)),this.roadblockT=(this.roadblockT??12)-t,this.level>=3&&i.vehicle&&i.vehicle.speed>12&&this.roadblockT<=0&&(this.roadblockT=30-this.level*3,this.spawnRoadblock(i.vehicle));for(let h of e.vehicles){if(!h.isPatrol||h.isPolice||h.dead||!(h.driver&&h.driver.npc)||Math.hypot(h.x-n,h.z-s)>160||this.cars.length>=8)continue;h.isPolice=!0,h.sirenOn=!0;let u=new Zi(e,h,{kind:"police",mode:"chase",ram:this.level>=3,speedF:.85,target:this.chaseTarget});u.isCop=!0,this.cars.push(h)}for(let h of this.cars){let u=Math.hypot(h.x-n,h.z-s);if(h.driver&&h.driver.npc&&u<16&&h.speed<4&&(!i.vehicle||i.vehicle.speed<5)){let f=h.driver;if(e.npcs.exitVehicle(f,!1),f.state="attack",f.target=i,h.passengerKind){let d=e.npcs.spawn(h.passengerKind,h.x-Math.cos(h.h)*1.6,h.z+Math.sin(h.h)*1.6);d.state="attack",d.target=i,h.passengerKind=null}}}if(!i.vehicle||i.vehicle.speed<1){let h=!1;for(let u of e.npcs)if((u.kind==="cop"||u.kind==="swat")&&!u.dead&&!u.vehicle&&Math.hypot(u.x-n,u.z-s)<1.6){h=!0;break}h&&(this.level<=1||i.vehicle==null&&i.speed<1.5&&this.level<=2)?(this.arrestT+=t,this.arrestT>(i.vehicle?2:1.2)&&(this.arrestT=0,e.playerDied("busted"))):this.arrestT=Math.max(0,this.arrestT-t)}else this.arrestT=0}this.heli&&(this.level<4&&!this.heli.dead?(this.heli.y+=t*10,this.heli.x+=t*30,this.heli.group.position.set(this.heli.x,this.heli.y,this.heli.z),this.heli.y>140&&(this.heli.remove(),this.heli=null)):this.heli.update(t)==="gone"&&(this.heli=null));for(let l of e.vehicles)l.policeRelease&&l.ai&&l.ai.kind==="police"&&(l.ai.getTarget=()=>({x:e.player.x,z:e.player.z}),l.ai.mode="flee",l.sirenOn=!1)}};function Ry(r){let t=0,e=[],i=[],n=[];for(let o of r){let l=o.attributes.position,a=o.attributes.normal;for(let c=0;c<l.count;c++)e.push(l.getX(c),l.getY(c),l.getZ(c)),i.push(a.getX(c),a.getY(c),a.getZ(c));for(let c=0;c<o.index.count;c++)n.push(o.index.getX(c)+t);t+=l.count}let s=new pe;return s.setAttribute("position",new Xt(e,3)),s.setAttribute("normal",new Xt(i,3)),s.setIndex(n),s}function go(r,t){let e=r.attributes.position;for(let i=0;i<e.count;i++){let n=t(e.getX(i),e.getY(i),e.getZ(i));e.setXYZ(i,n[0],n[1],n[2])}return r.computeVertexNormals(),r}var dn={torso:go(new Pi(.17,.34,4,12),(r,t,e)=>{let i=(t+.34)/.68,n=1.05+.4*Math.min(1,i*1.3);return[r*n,t*.92+.31,e*.72]}),neck:new ee(.055,.06,.12,8).translate(0,-.02,0),head:new Ce(.125,16,12).scale(.95,1.12,1.02).translate(0,.13,.01),nose:new bt(.03,.05,.04).translate(0,.12,.13),hair:Ry([new Ce(.134,14,6,0,Math.PI*2,0,Math.PI*.4).scale(1,1.05,1.08).translate(0,.16,-.012),new Ce(.136,12,6,Math.PI,Math.PI,Math.PI*.3,Math.PI*.36).scale(1,1.08,1.08).translate(0,.14,-.01)]),hairLong:new Pi(.11,.2,3,10).scale(1.15,1,.55).translate(0,.04,-.09),cap:new Ce(.138,14,8,0,Math.PI*2,0,Math.PI*.5).translate(0,.17,0),visor:new bt(.2,.02,.12).translate(0,.18,.15),arm:new Pi(.058,.42,3,8).translate(0,-.27,0),hand:new Ce(.058,8,6).scale(.9,1.2,.75).translate(0,-.55,.01),leg:go(new Pi(.082,.6,3,10),(r,t,e)=>{let i=(t+.38)/.76;return[r*(.78+.32*i),t-.38,e*(.85+.2*i)]}),shoe:new Pi(.06,.13,3,8).rotateX(Math.PI/2).scale(1.15,.85,1).translate(0,-.77,.05),gun:new bt(.06,.13,.3).translate(0,-.58,.12),vest:go(new Pi(.18,.2,4,12),(r,t,e)=>[r*1.45,t+.33,e*.85]),skirt:new ee(.2,.27,.36,12).translate(0,-.1,0)},Td=new Map;function Cy(r){let t=Td.get(r);return t||(t=new De({color:r}),Td.set(r,t)),t}var Py=["#f1c9a5","#e0ac82","#c68a5e","#8d5a3b","#6b4229","#f6d8bf"],Iy=["#1c1410","#3b2a1e","#6b4a2a","#b08850","#d9c08a","#555","#8a3a22"],Ly=["#d94f4f","#4f7fd9","#f2f2f2","#2d2d2d","#5fb36b","#f2c14f","#9b59b6","#e67e22","#1abc9c","#ff7eb3","#7f8c8d"],zy=["#2c3e50","#34495e","#1f1f1f","#6b5b45","#4a6fa5","#8c7a5b","#3d3d3d"];function xs(){let r=Math.random()<.4;return{skin:ke(Py),hair:ke(Iy),shirt:ke(Ly),pants:ke(zy),shoes:ke(["#222","#eee","#5a3a28"]),longHair:r,skirt:r&&Math.random()<.4?ke(["#2c3e50","#8e44ad","#c0392b","#f2f2f2","#16a085"]):null}}var Dy=new $t({vertexColors:!0,roughness:.75}),el=new St;function He(r,t,e=0,i=0,n=0){let s=r.clone();s.translate(e,i,n),el.set(t);let o=s.attributes.position.count,l=new Float32Array(o*3);for(let a=0;a<o;a++)l[a*3]=el.r,l[a*3+1]=el.g,l[a*3+2]=el.b;return s.setAttribute("color",new Se(l,3)),s}function il(r){let t=0,e=0;for(let h of r)t+=h.attributes.position.count,e+=h.index.count;let i=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint16Array(e),l=0,a=0;for(let h of r){i.set(h.attributes.position.array,l*3),n.set(h.attributes.normal.array,l*3),s.set(h.attributes.color.array,l*3);let u=h.index.array;for(let f=0;f<u.length;f++)o[a+f]=u[f]+l;l+=h.attributes.position.count,a+=u.length}let c=new pe;return c.setAttribute("position",new Se(i,3)),c.setAttribute("normal",new Se(n,3)),c.setAttribute("color",new Se(s,3)),c.setIndex(new Se(o,1)),c.computeBoundingSphere(),c}function nl(r){let t=new At(r,Dy);return t.castShadow=!0,t}var au=new Map;function ky(r,t,e){let i=r+t+e;if(au.has(i))return au.get(i);let n=document.createElement("canvas");n.width=256,n.height=128;let s=n.getContext("2d");s.fillStyle=r,s.fillRect(0,0,256,128);let o=64,l=58,a=11+e%2,c=t;for(let f of[-1,1])s.fillStyle="#f4f1ec",s.beginPath(),s.ellipse(o+f*a,l,6.2,4.2,0,0,Math.PI*2),s.fill(),s.fillStyle=["#3b2a1a","#2a4a6a","#3a5a2a","#1a1a1a"][e%4],s.beginPath(),s.arc(o+f*a,l+.4,3.2,0,Math.PI*2),s.fill(),s.fillStyle="#0a0a0a",s.beginPath(),s.arc(o+f*a,l+.4,1.5,0,Math.PI*2),s.fill(),s.strokeStyle=c,s.lineWidth=3.2,s.beginPath(),s.moveTo(o+f*(a-6),l-8+(e%3===0?1:0)),s.lineTo(o+f*(a+6),l-9.5),s.stroke();s.strokeStyle="rgba(0,0,0,0.25)",s.lineWidth=1.5,s.beginPath(),s.moveTo(o,l+2),s.lineTo(o-2,l+12),s.lineTo(o+2,l+13),s.stroke(),s.strokeStyle="#7a3a32",s.lineWidth=2.4,s.beginPath(),e%3===1?s.arc(o,l+16,6,.2,Math.PI-.2):(s.moveTo(o-6,l+20),s.quadraticCurveTo(o,l+22,o+6,l+20)),s.stroke(),e%5===4&&(s.fillStyle=t,s.globalAlpha=.55,s.beginPath(),s.ellipse(o,l+22,14,9,0,0,Math.PI),s.fill(),s.globalAlpha=1);let h=new ci(n);h.colorSpace=Ie;let u=new $t({map:h,roughness:.7});return au.set(i,u),u}var Uy=new Ce(.125,18,14).scale(.95,1.12,1.02),Li={thigh:go(new Pi(.088,.3,3,10),(r,t,e)=>[r*(.9+.2*(t+.24)/.48),t-.22,e]),shin:go(new Pi(.07,.3,3,10),(r,t,e)=>[r,t-.21,e*(1+.15*(t+.22)/.44)]),shoe:new Pi(.06,.13,3,8).rotateX(Math.PI/2).scale(1.15,.85,1).translate(0,-.42,.05),upper:new Pi(.06,.2,3,8).translate(0,-.15,0),fore:new Pi(.052,.18,3,8).translate(0,-.13,0),hand:new Ce(.056,8,6).scale(.9,1.2,.75).translate(0,-.29,.01),belt:new ee(.205,.205,.06,14).scale(1.12,1,.74).translate(0,.02,0),collar:new Vn(.075,.02,6,12).rotateX(Math.PI/2).translate(0,.62,.01)};function sl(r=xs()){let t=new xe,e=new xe;t.add(e);let i=[He(dn.torso,r.shirt),He(Li.belt,"#2a2420"),He(Li.collar,r.shirt)];r.skirt&&i.push(He(dn.skirt,r.skirt)),r.vest&&i.push(He(dn.vest,r.vest,0,.05,0));let n=nl(il(i));n.position.set(0,.86,0),e.add(n);let s=new xe;s.position.set(0,1.48,0),e.add(s);let o=Math.floor(Math.random()*20),l=new At(Uy,ky(r.skin,r.hair,o));l.position.y=.13,l.castShadow=!0,s.add(l);let a=[He(dn.neck,r.skin),He(dn.nose,r.skin),r.cap?He(dn.cap,r.cap):He(dn.hair,r.hair)];r.cap&&a.push(He(dn.visor,r.cap)),r.longHair&&!r.cap&&a.push(He(dn.hairLong,r.hair)),s.add(nl(il(a)));let c=r.sleeves||r.skin,h=r.skirt?r.skin:r.pants,u=(E,b,R,A,S,_)=>{let L=new xe;L.position.set(b,R,0),E.add(L),L.add(nl(il(A)));let V=new xe;return V.position.y=_,L.add(V),V.add(nl(il(S))),[L,V]},[f,d]=u(e,.11,.88,[He(Li.thigh,r.skirt?r.skin:r.pants)],[He(Li.shin,h),He(Li.shoe,r.shoes||"#222")],-.45),[g,x]=u(e,-.11,.88,[He(Li.thigh,r.skirt?r.skin:r.pants)],[He(Li.shin,h),He(Li.shoe,r.shoes||"#222")],-.45),[m,p]=u(e,.29,1.42,[He(Li.upper,r.shirt)],[He(Li.fore,c),He(Li.hand,r.skin)],-.3),[M,v]=u(e,-.29,1.42,[He(Li.upper,r.shirt)],[He(Li.fore,c),He(Li.hand,r.skin)],-.3),y=new At(dn.gun,Cy("#222"));return y.position.y=.3,v.add(y),y.visible=!1,{root:t,body:e,torso:n,headPivot:s,armL:m,armR:M,legL:f,legR:g,kneeL:d,kneeR:x,elbowL:p,elbowR:v,gun:y,phase:Math.random()*6,look:r}}function qn(r,t,e,i={}){let n=Math.min(1,t*12),s=(u,f,d)=>{u.rotation[f]+=(d-u.rotation[f])*n};if(i.dead){r.body.rotation.x=Wn.lerp(r.body.rotation.x,-Math.PI/2,Math.min(1,t*8)),r.body.position.y=Wn.lerp(r.body.position.y,.18,Math.min(1,t*8)),r.legL.rotation.x=.1,r.legR.rotation.x=-.15,r.kneeL.rotation.x=.3,r.kneeR.rotation.x=.1,r.armL.rotation.z=.9,r.armR.rotation.z=-.9,r.armL.rotation.x=r.armR.rotation.x=0,r.elbowL.rotation.x=-.4,r.elbowR.rotation.x=-.2;return}if(r.body.rotation.x=0,r.armL.rotation.z=.06,r.armR.rotation.z=-.06,i.seated){r.body.position.y=0,r.legL.rotation.x=r.legR.rotation.x=-1.45,r.kneeL.rotation.x=r.kneeR.rotation.x=1.4,r.armL.rotation.x=r.armR.rotation.x=-.75,r.elbowL.rotation.x=r.elbowR.rotation.x=-.7;return}let o=Math.min(1,e/6),l=Math.max(0,Math.min(1,(e-3)/4));r.phase+=t*(3+e*1.55);let a=r.phase,c=Math.sin(a),h=c*o*(.75+l*.25);if(s(r.legL,"x",h),s(r.legR,"x",-h),s(r.kneeL,"x",Math.max(0,-Math.sin(a-.9))*(.25+o*.95)+l*.15),s(r.kneeR,"x",Math.max(0,Math.sin(a-.9))*(.25+o*.95)+l*.15),s(r.armL,"x",-h*.75),s(r.armR,"x",h*.75),s(r.elbowL,"x",-.15-l*1.1-Math.max(0,h)*.3),s(r.elbowR,"x",-.15-l*1.1-Math.max(0,-h)*.3),r.body.rotation.x=l*.16,r.body.position.y=Math.abs(Math.sin(a))*.05*o,r.torso.rotation.y=c*.12*o,i.airborne&&(s(r.legL,"x",-.7),s(r.legR,"x",.2),s(r.kneeL,"x",1.2),s(r.kneeR,"x",.6),s(r.armL,"x",-2.4),s(r.armR,"x",-2.4)),i.swim&&(r.legL.rotation.x=h*.5,r.legR.rotation.x=-h*.5,r.armL.rotation.x=-2.6+h,r.armR.rotation.x=-2.6-h,r.elbowL.rotation.x=r.elbowR.rotation.x=-.2),i.punch>0){let u=Math.sin(Math.min(1,i.punch)*Math.PI);r.armR.rotation.x=-Math.PI/2*u,r.elbowR.rotation.x=-1.6*(1-u)}i.aim?(r.armR.rotation.x=-Math.PI/2+(i.aimPitch||0),r.elbowR.rotation.x=0,i.twoHanded?(r.armL.rotation.x=-Math.PI/2+(i.aimPitch||0),r.armL.rotation.y=-.55,r.elbowL.rotation.x=-.25):r.armL.rotation.y=0):r.armL.rotation.y=0,i.handsUp&&(r.armL.rotation.x=r.armR.rotation.x=-Math.PI,r.elbowL.rotation.x=r.elbowR.rotation.x=-.3),r.gun.visible=!!i.gun,r.headPivot.rotation.x=i.headPitch||0}var Ny=()=>({skin:xs().skin,hair:"#222",shirt:"#1d3b6e",pants:"#14213d",shoes:"#111",cap:"#14213d",sleeves:"#1d3b6e"}),By=()=>({skin:xs().skin,hair:"#222",shirt:"#2b2b2b",pants:"#1f1f1f",shoes:"#111",cap:"#111",vest:"#3a3a3a",sleeves:"#2b2b2b"}),Fy=()=>({...xs(),shirt:ke(["#b3122e","#8e0e22","#d11a3a"]),cap:bi(.5)?"#b3122e":null,pants:"#1f1f1f"}),Oy=()=>({...xs(),shirt:ke(["#e0821f","#f2f2f2","#c8711a"]),cap:bi(.6)?"#e0821f":null,pants:ke(["#2b3a55","#1f1f1f","#5a5a5a"]),longHair:!1,skirt:null}),Hy=1,lu=class{constructor(t,e,i,n,s){this.id=Hy++,this.npc=!0,this.game=t,this.kind=e;let o=s||(e==="cop"?Ny():e==="swat"?By():e==="gang"?Fy():xs());this.m=sl(o),t.scene.add(this.m.root),this.x=i,this.z=n,this.y=t.world.groundHeight(i,n),this.h=ut(0,6.28),this.vx=0,this.vz=0,this.vy=0,this.health=e==="swat"?160:e==="cop"?110:e==="gang"?100:80,this.state="wander",this.vehicle=null,this.weapon=e==="cop"?"pistol":e==="swat"?"smg":e==="gang"?bi(.5)?"pistol":"smg":null,this.fireT=ut(.5,1.5),this.dead=!1,this.deadT=0,this.speed=0,this.fleeT=0,this.fleeX=0,this.fleeZ=0,this.persistent=!1,this.hostile=!1,this.brawler=e==="civ"&&bi(.12),this.walkSpeed=ut(1.2,1.8),this.punchT=0,this.punchAnim=0,this.knocked=0,this.radius=.35,this.target=null,this.reactT=0,this.home={x:i,z:n},this.surrender=0,this.initPath()}initPath(){let t=this.game,e=jt(fn(this.x),0,qt-1),i=jt(fn(this.z),0,qt-1);this.bx=e,this.bz=i;let n=0,s=1/0;for(let o=0;o<4;o++){let l=this.cornerPos(o),a=Math.hypot(l.x-this.x,l.z-this.z);a<s&&(s=a,n=o)}this.corner=n,this.cdir=bi(.5)?1:-1,this.goal=this.cornerPos(n)}cornerPos(t,e=this.bx,i=this.bz){let n=ei(e,i),s=2,o=[n.x0+s,n.x1-s,n.x1-s,n.x0+s],l=[n.z0+s,n.z0+s,n.z1-s,n.z1-s];return{x:o[t],z:l[t]}}nextCorner(){if(bi(.25)){let t=this.corner,e=[],i={0:[[-1,0,1],[0,-1,3]],1:[[1,0,0],[0,-1,2]],2:[[1,0,3],[0,1,1]],3:[[-1,0,2],[0,1,0]]};for(let[n,s,o]of i[t]){let l=this.bx+n,a=this.bz+s;l>=0&&a>=0&&l<qt&&a<qt&&e.push([l,a,o])}if(e.length){let[n,s,o]=ke(e);this.bx=n,this.bz=s,this.corner=o,this.goal=this.cornerPos(o);return}}this.corner=(this.corner+this.cdir+4)%4,this.goal=this.cornerPos(this.corner)}damage(t,e,i,n,s){if(!this.dead){if(this.kind==="swat"&&(t*=.7),this.health-=t,this.game.effects.blood(this.x,this.y+1.2,this.z),e==="player"){this.lastAttacker="player";let o=this.game.police;this.kind==="cop"||this.kind==="swat"?o.crime("hurtcop",this.x,this.z):this.kind==="civ"&&o.crime("assault",this.x,this.z)}if(this.health<=0){this.die(e,s);return}this.kind==="civ"?this.brawler&&s==="fist"?(this.state="attack",this.target=e==="player"?this.game.player:null):this.startFlee(i??this.x,n??this.z,12):(this.kind==="gang"||this.kind==="target")&&e==="player"&&(this.hostile=!0,this.state="attack",this.target=this.game.player),this.game.audio&&this.game.audio.hurt(this)}}die(t,e){this.dead=!0,this.state="dead",this.health=0,this.deadT=0,this.vehicle&&this.game.npcs.exitVehicle(this,!1);let i=this.game;i.effects.blood(this.x,this.y+.5,this.z,14),t==="player"&&(this.kind==="cop"||this.kind==="swat"?i.police.crime("killcop",this.x,this.z):this.kind==="civ"&&i.police.crime("kill",this.x,this.z),i.stats.kills++),this.kind==="civ"?i.pickups.spawn("cash",this.x,this.z,Math.floor(ut(5,60))):this.kind==="cop"?i.pickups.spawn("ammo",this.x,this.z,"pistol"):this.kind==="swat"?i.pickups.spawn("ammo",this.x,this.z,"smg"):this.kind==="gang"&&(bi(.5)?i.pickups.spawn("ammo",this.x,this.z,this.weapon||"pistol"):i.pickups.spawn("cash",this.x,this.z,Math.floor(ut(40,150)))),this.onDeath&&this.onDeath(t),i.noise(this.x,this.z,25,"death")}startFlee(t,e,i){this.dead||this.vehicle||this.kind==="civ"&&(this.state="flee",this.fleeX=t,this.fleeZ=e,this.fleeT=i+ut(0,4),bi(.3)&&this.game.audio&&this.game.audio.scream(this))}hearNoise(t,e,i){this.dead||this.vehicle||(this.kind==="civ"?this.state!=="attack"&&this.startFlee(t,e,10):this.kind==="gang"&&i==="shot"&&Math.hypot(t-this.x,e-this.z)<30&&(this.persistent||this.game.player.lastShotNear(this.x,this.z,30))&&(this.hostile=!0,this.state="attack",this.target=this.game.player))}hitByVehicle(t,e){let i=e*7,n=t.vx/(e||1),s=t.vz/(e||1);this.vx=t.vx*.9+ut(-1,1),this.vz=t.vz*.9+ut(-1,1),this.vy=3+e*.25,this.knocked=1.6,this.game.audio&&this.game.audio.thud(this),t.driver==="player"&&(this.lastAttacker="player",this.kind==="civ"&&this.game.police.crime("runover",this.x,this.z),(this.kind==="cop"||this.kind==="swat")&&this.game.police.crime("hurtcop",this.x,this.z)),this.health-=i,this.health<=0?this.die(t.driver==="player"?"player":null,"car"):this.kind==="civ"&&this.startFlee(this.x-n,this.z-s,10)}move(t,e,i,n){let s=this.game,o=s.world,l=Math.hypot(e,i);if(l>.01){let c=e/l*n,h=i/l*n;this.vx+=(c-this.vx)*Math.min(1,t*8),this.vz+=(h-this.vz)*Math.min(1,t*8);let u=Math.atan2(e,i);this.h+=Ii(this.h,u)*Math.min(1,t*10)}else this.vx*=Math.exp(-t*10),this.vz*=Math.exp(-t*10);this.x+=this.vx*t,this.z+=this.vz*t;let a=o.query(this.x,this.z,1);for(let c of a){if(c.maxY<this.y+.5||c.minY>this.y+1.7)continue;let h=Rn(this.x,this.z,this.radius,c);h&&(this.x+=h.nx*h.pen,this.z+=h.nz*h.pen,this.blocked=!0)}this.speed=Math.hypot(this.vx,this.vz)}update(t){let e=this.game,i=e.world,n=e.player;if(this.vehicle){qn(this.m,t,0,{seated:!0,gun:!1});return}if(this.knocked>0){this.knocked-=t,this.vy-=20*t,this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t;let u=i.groundHeight(this.x,this.z,this.y);this.y<=u&&(this.y=u,this.vy=0,this.vx*=.6,this.vz*=.6);for(let f of i.query(this.x,this.z,1)){let d=Rn(this.x,this.z,this.radius,f);d&&f.maxY>this.y&&(this.x+=d.nx*d.pen,this.z+=d.nz*d.pen,this.vx*=-.3,this.vz*=-.3)}this.m.body.rotation.x-=t*9,this.syncModel(),this.knocked<=0&&!this.dead&&(this.m.body.rotation.x=0);return}if(this.dead){this.deadT+=t,qn(this.m,t,0,{dead:!0}),this.y=i.groundHeight(this.x,this.z,this.y),this.syncModel();return}this.reactT-=t,this.punchT-=t,this.punchAnim=Math.max(0,this.punchAnim-t*3);let s=0,o=0,l=0,a=!1,c=Math.hypot(n.x-this.x,n.z-this.z);if(n.vehicle&&c<12&&this.state!=="attack"&&this.kind==="civ"){let u=n.vehicle,f=u.speed;if(f>6){let d=this.x-u.x,g=this.z-u.z,x=(d*u.vx+g*u.vz)/f,m=Math.abs(d*u.vz-g*u.vx)/f;if(x>0&&x<f*1.2&&m<2.5&&this.reactT<=0){this.reactT=1,this.state="flee",this.fleeT=3,this.fleeX=u.x,this.fleeZ=u.z;let p=d*u.vz-g*u.vx>0?1:-1;this.vx=u.vz/f*p*6,this.vz=-u.vx/f*p*6}}}switch((this.kind==="cop"||this.kind==="swat")&&e.police.level>0&&!n.dead?(this.state="attack",this.target=n):(this.kind==="cop"||this.kind==="swat")&&this.state==="attack"&&(this.state="wander",this.initPath()),this.state){case"wander":{let u=this.goal.x-this.x,f=this.goal.z-this.z;if(Math.hypot(u,f)<1.2&&this.nextCorner(),s=u,o=f,l=this.walkSpeed,this.kind==="gang"&&!this.hostile&&c<16&&n.aiming&&!n.vehicle&&(this.hostile=!0,this.state="attack",this.target=n,bi(.5)&&this.game.hud.subtitle(ke(["You lost, homie?","Wrong block, fool!","Point that somewhere else!"]),2.2,"Southside")),this.kind==="gang"&&this.guard){let d=this.home.x-this.x,g=this.home.z-this.z;Math.hypot(d,g)>4?(s=d,o=g,l=1.5):(s=0,o=0,l=0),c<18&&(n.aiming||this.persistent)&&(this.hostile=!0,this.state="attack",this.target=n)}break}case"idle":s=0,o=0;break;case"flee":{if(this.fleeT-=t,s=this.x-this.fleeX,o=this.z-this.fleeZ,this.blocked){let u=s;s=-o,o=u}l=5.2,this.fleeT<=0&&(this.state="wander",this.initPath());break}case"attack":{let u=this.target;if(!u||u.dead){this.state=(this.kind==="civ","wander"),this.initPath();break}let f=u.vehicle?u.vehicle.x:u.x,d=u.vehicle?u.vehicle.z:u.z,g=f-this.x,x=d-this.z,m=Math.hypot(g,x),p=e.police.level,M=this.kind==="cop"||this.kind==="swat",v=m<60&&i.lineOfSight(this.x,this.y+1.5,this.z,f,(u.y||0)+1.2,d);if(M&&p<=1)m>1.3?(s=g,o=x,l=5.5):(s=0,o=0,this.h=Math.atan2(g,x)),a=m<15;else if(!this.weapon)m>1.2?(s=g,o=x,l=5):(this.h=Math.atan2(g,x),this.punchT<=0&&(this.punchT=.8,this.punchAnim=1,u.vehicle||u.damage(8,this),e.audio&&e.audio.punch(this))),m>50&&(this.state="wander",this.initPath());else{let y=this.weapon==="shotgun"?10:28;if(!v||m>y?(s=g,o=x,l=5.5):m<6?(s=-g,o=-x,l=2):(s=0,o=0),v&&m<y+10&&(a=!0,this.h+=Ii(this.h,Math.atan2(g,x))*Math.min(1,t*12),this.fireT-=t,this.fireT<=0)){let E=$e[this.weapon];this.fireT=E.rate*(this.kind==="swat"?2.2:3.5)+ut(.1,.6),this.shootAt(u,f,d,m)}}break}}this.blocked=!1,this.move(t,s,o,l);for(let u of e.vehicles){if(Math.abs(u.x-this.x)>6||Math.abs(u.z-this.z)>6)continue;let f=Ga(this.x,this.z,this.radius,u.x,u.z,u.h,u.spec.wid/2,u.spec.len/2);if(!f)continue;let d=u.speed;if(d>5&&Math.abs(u.y-this.y)<1.5){this.hitByVehicle(u,d);return}this.x+=f.nx*f.pen,this.z+=f.nz*f.pen}let h=i.groundHeight(this.x,this.z,this.y);this.y=h<fi?fi-.9:h,qn(this.m,t,this.speed,{aim:a,gun:!!this.weapon&&a,punch:this.punchAnim,handsUp:this.surrender>0,twoHanded:this.weapon==="smg"||this.weapon==="shotgun"}),this.syncModel()}shootAt(t,e,i,n){let s=this.game,o=$e[this.weapon],l=jt(.6-n/50,.08,.45),a=s.police.level;(this.kind==="cop"||this.kind==="swat")&&(l*=[1,.6,.7,.85,1,1.1][a]||1),t.vehicle&&(l*=.8),t.speed>5&&(l*=.6),s.difficulty&&(l*=s.difficulty);let c=Math.random()<l,h=this.x+Math.sin(this.h)*.5-Math.cos(this.h)*.3,u=this.z+Math.cos(this.h)*.5+Math.sin(this.h)*.3,f=this.y+1.35,d=c?e:e+ut(-2.5,2.5),g=c?i:i+ut(-2.5,2.5),x=(t.y||0)+(c?1.1:ut(.3,2.5));s.effects.tracer(h,f,u,d,x,g),s.effects.flash(h,f,u),s.audio&&s.audio.gunshot(this.weapon,this),c?t.vehicle?(t.vehicle.damage(o.damage*.8),Math.random()<.25&&t.damage(o.damage*.3,this)):t.damage(o.damage*.35,this):s.effects.impact(d,x,g)}syncModel(){this.m.root.position.set(this.x,this.y,this.z),this.m.root.rotation.y=this.h}remove(){this.m.root.parent&&this.m.root.parent.remove(this.m.root),this.removed=!0}},rl=class{constructor(t){this.game=t,this.list=[],this.spawnT=0,this.maxCiv=34}[Symbol.iterator](){return this.list[Symbol.iterator]()}get length(){return this.list.length}add(t){return this.list.push(t),t}spawn(t,e,i,n){return this.add(new lu(this.game,t,e,i,n))}putInVehicle(t,e){t.vehicle=e,e.driver=t,t.state="driving";let i=e.spec;e.model.add(t.m.root),t.m.root.position.set(i.wid*.22,i.hgt>2?.28:Math.min(-.32,i.hgt-1.78),i.len*(i.cabin[1]+.02)),t.m.root.rotation.set(0,0,0)}exitVehicle(t,e){let i=t.vehicle;if(!i)return;i.driver=null,t.vehicle=null,i.model.remove(t.m.root),this.game.scene.add(t.m.root);let n=Math.cos(i.h),s=-Math.sin(i.h);t.x=i.x+n*(i.spec.wid/2+.6),t.z=i.z+s*(i.spec.wid/2+.6),t.y=this.game.world.groundHeight(t.x,t.z,i.y),t.h=i.h,t.state="wander",t.initPath(),e&&t.startFlee(this.game.player.x,this.game.player.z,14),t.syncModel()}update(t){let e=this.game,i=e.player,n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z;this.spawnT-=t;let o=0;for(let l of this.list)l.kind==="civ"&&!l.vehicle&&o++;if(this.spawnT<=0&&o<this.maxCiv){this.spawnT=.15;let l=ut(0,Math.PI*2),a=ut(45,100),c=n+Math.cos(l)*a,h=s+Math.sin(l)*a,u=fn(c),f=fn(h);if(u>=0&&f>=0&&u<qt&&f<qt){let d=ei(u,f),g=Math.floor(ut(0,4)),x,m,p=ut(.1,.9);g===0?(x=d.x0+2+(d.x1-d.x0-4)*p,m=d.z0+2):g===1?(x=d.x0+2+(d.x1-d.x0-4)*p,m=d.z1-2):g===2?(x=d.x0+2,m=d.z0+2+(d.z1-d.z0-4)*p):(x=d.x1-2,m=d.z0+2+(d.z1-d.z0-4)*p);let M=fo(u,f);if((M==="hood"||M==="court")&&bi(.35)){let v=this.spawn("gang",x,m,Oy());v.weapon=bi(.55)?"pistol":null,v.turf=!0}else if(M!=="industrial"||bi(.4)){let v=this.spawn("civ",x,m);M==="industrial"&&bi(.5)&&(v.kind="gang",v.weapon=bi(.5)?"pistol":null)}}}for(let l=this.list.length-1;l>=0;l--){let a=this.list[l];if(a.removed){this.list.splice(l,1);continue}let c=a.vehicle?a.vehicle.x-n:a.x-n,h=a.vehicle?a.vehicle.z-s:a.z-s,u=c*c+h*h,f=u>160*160;if(!a.persistent&&(f&&!a.vehicle||a.dead&&(a.deadT>40||u>90*90))){a.remove(),this.list.splice(l,1);continue}if(a.vehicle&&a.vehicle.removed){a.remove(),this.list.splice(l,1);continue}u>220*220&&!a.persistent||a.update(t)}}noise(t,e,i,n){for(let s of this.list){if(s.dead)continue;Math.hypot(s.x-t,s.z-e)<i&&s.hearNoise(t,e,n)}}};var Gy=new bt(.5,.25,.3),Vy=new bt(.45,.45,.45),Wy=new bt(.6,.6,.6),Xy=(()=>{let r=new bt(.6,.2,.2),t=new bt(.2,.6,.2);return[r,t]})(),xo={cash:new De({color:"#3ecf5a",emissive:"#0d4a1a"}),ammo:new De({color:"#c9a227",emissive:"#3a2a00"}),health:new De({color:"#ff3b3b",emissive:"#550000"}),armor:new De({color:"#3b7bff",emissive:"#001a55"}),weapon:new De({color:"#dddddd",emissive:"#333"}),package:new De({color:"#b07a3a",emissive:"#4a2a00"})},ol=class{constructor(t){this.game=t,this.list=[],this.glowMat=new le({map:t.world.glowTex,transparent:!0,depthWrite:!1,blending:Ze,opacity:.6}),this.glowGeo=new je(1.6,1.6).rotateX(-Math.PI/2)}spawn(t,e,i,n,s={}){let o=this.game,l=new xe,a;if(t==="health"){a=new xe;for(let f of Xy)a.add(new At(f,xo.health))}else t==="cash"?a=new At(Gy,xo.cash):t==="package"?a=new At(Wy,xo.package):a=new At(Vy,xo[t]||xo.weapon);a.position.y=.7,l.add(a);let c=new At(this.glowGeo,this.glowMat);c.position.y=.05,l.add(c);let h=o.world.groundHeight(e,i);l.position.set(e,h,i),o.scene.add(l);let u={type:t,x:e,z:i,y:h,value:n,grp:l,mesh:a,t:ut(0,6),life:s.life??(t==="cash"||t==="ammo"?40:1/0),respawn:s.respawn||0,onTake:s.onTake,blip:s.blip};return this.list.push(u),u}update(t){let e=this.game,i=e.player,n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,o=i.vehicle?i.vehicle.y:i.y;for(let l=this.list.length-1;l>=0;l--){let a=this.list[l];if(a.hiddenT>0){a.hiddenT-=t,a.hiddenT<=0&&(a.grp.visible=!0);continue}if(a.t+=t,a.life-=t,a.mesh.rotation.y=a.t*2,a.mesh.position.y=.7+Math.sin(a.t*3)*.12,a.life<=0){e.scene.remove(a.grp),this.list.splice(l,1);continue}let c=i.vehicle?2.8:1.4;!i.dead&&Math.abs(n-a.x)<c&&Math.abs(s-a.z)<c&&Math.abs(o-a.y)<2.5&&this.take(a)&&(a.respawn?(a.hiddenT=a.respawn,a.grp.visible=!1):(e.scene.remove(a.grp),this.list.splice(l,1)))}}take(t){let e=this.game,i=e.player;switch(t.type){case"cash":return e.addMoney(t.value),e.audio.cash(),e.effects.money(t.x,t.y+.8,t.z),!0;case"health":return i.health>=i.maxHealth?!1:(i.health=i.maxHealth,e.audio.pickup(),e.hud.popup("Health restored"),!0);case"armor":return i.armor>=100?!1:(i.armor=100,e.audio.pickup(),e.hud.popup("Body armor"),!0);case"ammo":{let n=t.value,s=$e[n];return i.owned.has(n)?i.giveWeapon(n,Math.ceil(s.ammoPack/3)):i.giveWeapon(n,Math.ceil(s.ammoPack/2)),e.audio.pickup(),e.hud.popup(`${s.name} ammo`),!0}case"weapon":{let n=$e[t.value];return i.giveWeapon(t.value,n.ammoPack),i.weapon==="fist"&&(i.weapon=t.value),e.audio.pickup(),e.hud.popup(`Picked up: ${n.name}`),!0}case"package":return e.audio.passed(),t.onTake&&t.onTake(),!0}return!1}},al=class{constructor(t){this.game=t,this.list=[],this.geo=new ee(1,1,1,24,1,!0).translate(0,.5,0),this.ringGeo=new Ra(.85,1,32).rotateX(-Math.PI/2)}add(t,e,i,n={}){let s=this.game,o=n.radius||1.4,l=n.height||2.2,a=new le({color:i,transparent:!0,opacity:.35,side:Ue,depthWrite:!1,blending:Ze}),c=new At(this.geo,a);c.scale.set(o,l,o);let h=new At(this.ringGeo,new le({color:i,transparent:!0,opacity:.8,depthWrite:!1,side:Ue}));h.scale.set(o,1,o),h.position.y=.08;let u=new xe;u.add(c,h);let f=null;if(n.label){let x=document.createElement("canvas");x.width=128,x.height=128;let m=x.getContext("2d");m.fillStyle="rgba(0,0,0,0.6)",m.beginPath(),m.arc(64,64,56,0,6.3),m.fill(),m.fillStyle=i,m.font="bold 72px sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(n.label,64,68);let p=new ci(x);p.colorSpace=Ie,f=new ya(new jr({map:p,depthTest:!0,transparent:!0})),f.scale.set(1.4,1.4,1),f.position.y=l+1,u.add(f)}let d=n.y??s.world.groundHeight(t,e);u.position.set(t,d,e),s.scene.add(u);let g={x:t,z:e,y:d,r:o,grp:u,mat:a,color:i,opts:n,active:!0,t:0,label:f};return this.list.push(g),g}remove(t){if(!t)return;this.game.scene.remove(t.grp),t.active=!1;let e=this.list.indexOf(t);e>=0&&this.list.splice(e,1)}inside(t,e,i,n=0){return t&&t.active&&Math.hypot(t.x-e,t.z-i)<t.r+n}update(t){for(let e of this.list)e.t+=t,e.mat.opacity=.25+Math.sin(e.t*3)*.1,e.label&&(e.label.position.y=(e.opts.height||2.2)+1+Math.sin(e.t*2)*.15)}};var pn=class{constructor(t,e){this.game=t,this.mm=e,this.stage="intro",this.lines=[],this.lineT=0,this.markers=[],this.vehicles=[],this.npcs=[],this.pickups=[],this.blipList=[],this.timeLeft=null,this.t=0}say(t){this.lines.push(...t)}get talking(){return this.lines.length>0||this.lineT>0}marker(t,e,i="#ffd34d",n={}){let s=this.game.markers.add(t,e,i,n);return this.markers.push(s),s}removeMarker(t){this.game.markers.remove(t),this.markers=this.markers.filter(e=>e!==t)}vehicle(t,e,i,n,s){let o=new qi(this.game,t,e,i,n,s);return o.persistent=!0,o.mission=this,this.game.vehicles.push(o),this.vehicles.push(o),o}npc(t,e,i,n){let s=this.game.npcs.spawn(t,e,i,n);return s.persistent=!0,this.npcs.push(s),s}objective(t){this.game.hud.objective(t)}get p(){return this.game.player}get pv(){return this.game.player.vehicle}pos(){let t=this.p;return t.vehicle?{x:t.vehicle.x,z:t.vehicle.z}:{x:t.x,z:t.z}}near(t,e,i){let n=this.pos();return Math.hypot(n.x-t,n.z-e)<i}pass(){this.mm.pass(this)}fail(t){this.mm.fail(this,t)}baseUpdate(t){if(this.t+=t,this.lineT>0)this.lineT-=t;else if(this.lines.length){let[e,i,n]=this.lines.shift(),s=n||Math.max(2.5,i.length*.055);this.game.hud.subtitle(i,s,e),this.lineT=s}return this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0)?(this.fail("You ran out of time"),!1):!0}cleanup(){for(let t of this.markers)this.game.markers.remove(t);for(let t of this.vehicles)t.persistent=!1,t.mission=null,t.blip=null;for(let t of this.npcs)t.persistent=!1,t.blip=null;for(let t of this.pickups){this.game.scene.remove(t.grp);let e=this.game.pickups.list.indexOf(t);e>=0&&this.game.pickups.list.splice(e,1)}this.game.hud.timer(null),this.game.hud.objective(""),this.game.hud.counter("")}blips(){return this.blipList}target(){return null}};var vs=class extends pn{start(){let t=this.game.world.locations;this.say([["Ines","So you're Marco's cousin. Fresh off the ferry and already broke, huh?"],["Ines","I got a buyer who wants a Furia GT. Red one, parked by the hotels on Coral Beach."],["Ines","Bring it back here in one piece. Scratches come out of your cut."]]);let e=ei(10,2);this.car=this.vehicle("sports",e.x1-30,e.z0+10,Math.PI/2,"#d4141e"),this.car.locked=!1,this.garage={x:t.ines.rx,z:t.ines.rz},this.stage="steal",this.objective('Steal the <b style="color:#4da3ff">Furia GT</b> from Coral Beach')}update(t){if(this.car.dead)return this.fail("The car was destroyed");if(this.stage==="steal")this.blipList=[{x:this.car.x,z:this.car.z,color:"#4da3ff",size:9,edge:!0}],this.pv===this.car&&(this.stage="return",this.game.police.setLevel(1),this.game.hud.help("The alarm tripped! Lose the cops or just get the car to Ines."),this.objective(`Take the car to <b style="color:#ffd34d">Ines' Garage</b>`),this.dest=this.marker(this.garage.x,this.garage.z,"#ffd34d",{radius:3.5}));else if(this.stage==="return"&&(this.blipList=[{x:this.garage.x,z:this.garage.z,color:"#ffd34d",size:9,edge:!0}],this.pv!==this.car?(this.blipList.push({x:this.car.x,z:this.car.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">Furia GT</b>')):this.objective(`Take the car to <b style="color:#ffd34d">Ines' Garage</b>`),this.pv===this.car&&this.game.markers.inside(this.dest,this.car.x,this.car.z,1)&&this.car.speed<6)){let e=this.car.health/this.car.maxHealth;this.reward=1e3+Math.round(e*1e3),this.game.player.exitVehicle(!0),this.car.locked=!0,this.say([["Ines",e>.8?"Not a scratch. Maybe you are worth something.":"Looks like you drove it through a car wash made of rocks. Still, it runs."]]),this.pass()}}target(){return this.stage==="steal"?{x:this.car.x,z:this.car.z,color:"#4da3ff"}:{...this.garage,color:"#ffd34d"}}};be(vs,"id","wheels"),be(vs,"title","Wheels Up"),be(vs,"giver","ines"),be(vs,"requires",[]);var ys=class extends pn{start(){this.say([["Ines",'Benny Rocha owes me eight grand and keeps "forgetting".'],["Ines","He hangs out in Northgate Park with a couple of his boys. Remind him."],["Ines","Here, take my old pistol. Try not to shoot yourself."]]),this.p.giveWeapon("pistol",48),this.p.weapon="pistol";let t=ei(5,0),e=(t.x0+t.x1)/2,i=(t.z0+t.z1)/2;this.benny=this.npc("target",e+6,i+6,{skin:"#d9a77a",hair:"#2a1a10",shirt:"#f5d142",pants:"#2b2b2b",shoes:"#fff"}),this.benny.state="idle",this.benny.weapon="pistol",this.benny.health=140,this.guards=[this.npc("gang",e+3,i+9),this.npc("gang",e+9,i+3)];for(let n of this.guards)n.guard=!0,n.home={x:n.x,z:n.z},n.state="wander";this.car=this.vehicle("muscle",e,t.z1+5,Math.PI/2,"#f5d142"),this.stage="find",this.objective('Find <b style="color:#ff4d4d">Benny</b> in Northgate Park'),this.escapeT=0}update(t){let e=this.benny;if(e.dead)return this.say([["Ines","Benny's not going to forget again. Good work."]]),this.reward=3e3,this.pass();let i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z;this.blipList=[{x:i,z:n,color:"#ff4d4d",size:9,edge:!0}];for(let s of this.guards)s.dead||this.blipList.push({x:s.x,z:s.z,color:"#ff8080",size:5});if(this.stage==="find"){if(this.near(i,n,28)||e.health<140){this.stage="flee",this.say([["Benny","Ines sent you? Tell her she can wait! Boys, handle this!"]]);for(let s of this.guards)s.hostile=!0,s.state="attack",s.target=this.p;e.state="runToCar",this.objective('Take out <b style="color:#ff4d4d">Benny</b>')}}else if(this.stage==="flee"){if(!e.vehicle&&e.state==="runToCar"&&!this.car.dead&&this.car.driver==null){let o=this.car.x-e.x,l=this.car.z-e.z;e.state="idle",e.move(t,o,l,5.5),e.state="runToCar",Math.hypot(o,l)<3&&(this.game.npcs.putInVehicle(e,this.car),new Zi(this.game,this.car,{mode:"flee",speedF:.75,target:()=>this.pos()}),this.game.hud.help("He's getting away! Wreck his car or shoot him out of it."))}else!e.vehicle&&e.state==="runToCar"&&(e.state="attack",e.hostile=!0,e.target=this.p);if(e.vehicle&&(e.vehicle.health<e.vehicle.maxHealth*.4||e.vehicle.sinking)&&(this.game.npcs.exitVehicle(e,!1),e.state="attack",e.hostile=!0,e.target=this.p),Math.hypot(i-this.pos().x,n-this.pos().z)>320){if(this.escapeT+=t,this.game.hud.help("Benny is getting away!",1),this.escapeT>8)return this.fail("Benny got away")}else this.escapeT=0}}target(){let t=this.benny;return{x:t.vehicle?t.vehicle.x:t.x,z:t.vehicle?t.vehicle.z:t.z,color:"#ff4d4d"}}};be(ys,"id","collections"),be(ys,"title","Collections"),be(ys,"giver","ines"),be(ys,"requires",["wheels"]);var Ms=class extends pn{start(){let t=this.game.world.locations;this.say([["Dex","Ines says you can drive. Let's find out."],["Dex","Van's out front. Package goes up to the observatory on top of Vista Heights."],["Dex","Cops are already watching this place. Don't you dare lead them to the drop."]]),this.van=this.vehicle("van",t.dex.rx,t.dex.rz+10,0,"#e8e8e8"),this.drop=this.game.world.observatory?{...this.game.world.observatory}:{x:Zt(0)+2,z:Zt(0)-22},this.stage="getin",this.objective('Get in the <b style="color:#4da3ff">van</b>')}update(t){if(this.van.dead)return this.fail("The van was destroyed");if(this.stage==="getin")this.blipList=[{x:this.van.x,z:this.van.z,color:"#4da3ff",size:9,edge:!0}],this.pv===this.van&&(this.stage="drive",this.game.police.setLevel(2),this.timeLeft=240,this.dest=this.marker(this.drop.x,this.drop.z,"#ffd34d",{radius:4}),this.game.hud.help("Police are on you! Lose your wanted level before reaching the drop."));else if(this.stage==="drive"){let e=this.game.police.level>0;if(this.blipList=[{x:this.drop.x,z:this.drop.z,color:"#ffd34d",size:9,edge:!0}],this.pv!==this.van?(this.blipList.push({x:this.van.x,z:this.van.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">van</b>')):this.objective(e?'<b style="color:#ff6060">Lose the cops</b>, then go to the <b style="color:#ffd34d">drop</b>':'Deliver the package to the <b style="color:#ffd34d">drop</b>'),this.pv===this.van&&this.game.markers.inside(this.dest,this.van.x,this.van.z,1.5)){if(e){this.game.hud.help("Not with the cops on your tail!",2);return}this.van.speed<6&&(this.reward=4e3+Math.max(0,Math.round(this.timeLeft*5)),this.say([["Dex","Clean drop. You're hired."]]),this.pass())}}}target(){return this.stage==="getin"?{x:this.van.x,z:this.van.z,color:"#4da3ff"}:{...this.drop,color:"#ffd34d"}}};be(Ms,"id","package"),be(Ms,"title","Hot Package"),be(Ms,"giver","dex"),be(Ms,"requires",["wheels"]);var _s=class extends pn{start(){this.say([["Dex","Rich kids run a street race through downtown on the weekends."],["Dex","I put your name down. Win, and the purse is yours. I brought you something fast."]]);let t=[[4,3],[8,3],[8,6],[10,6],[10,9],[6,9],[6,7],[3,7],[3,4],[4,3]];this.cps=t.map(([n,s])=>({x:Zt(n),z:Zt(s)}));let e=Zt(4)-60,i=Zt(3);this.startPos={x:e,z:i},this.stage="goto",this.startMarker=this.marker(e,i+2,"#ffd34d",{radius:5}),this.myCar=this.vehicle("sports",e-30,i+5,Math.PI/2,"#20e3ff"),this.objective('Go to the <b style="color:#ffd34d">race start</b>')}setupRace(){let t=this.game;this.removeMarker(this.startMarker);let e=this.pv;e.x=this.startPos.x,e.z=this.startPos.z+2.5,e.h=Math.PI/2,e.vx=e.vz=0,e.spin=0,this.racers=[],[["sports","#ff2e88"],["muscle","#ffe03a"],["sports","#9d4dff"]].forEach(([n,s],o)=>{let l=[-2.5,2.5,-2.5][o],a=o===2||o===1?-8:0,c=this.vehicle(n,this.startPos.x+a,this.startPos.z+l-0,Math.PI/2,s);o===0&&(c.z=this.startPos.z-2.5),c.health=c.maxHealth=c.maxHealth*2;let h=this.npc("civ",c.x,c.z);h.health=400,t.npcs.putInVehicle(h,c);let u={v:c,cp:0,done:!1};new Zi(t,c,{mode:"goto",speedF:[.86,.82,.8][o],avoid:!1,target:()=>this.cps[Math.min(u.cp,this.cps.length-1)]}),c.ai.frozen=!0,this.racers.push(u)}),this.myCp=0,this.count=4,this.stage="countdown",this.objective("Get ready...")}update(t){let e=this.game;if(this.stage==="goto"){if(this.blipList=[{x:this.startPos.x,z:this.startPos.z,color:"#ffd34d",size:9,edge:!0}],this.myCar.dead||this.blipList.push({x:this.myCar.x,z:this.myCar.z,color:"#4da3ff",size:7}),this.pv&&this.game.markers.inside(this.startMarker,this.pv.x,this.pv.z,2)){if(this.pv.spec.maxSpeed<50){e.hud.help("You need something faster. Grab the car Dex left nearby.",2);return}this.setupRace()}else this.pv?this.objective('Go to the <b style="color:#ffd34d">race start</b>'):this.objective('Get a fast car and go to the <b style="color:#ffd34d">race start</b>');return}if(this.stage==="countdown"){let i=Math.ceil(this.count);this.count-=t;let n=Math.ceil(this.count);this.pv&&(this.pv.vx=this.pv.vz=0);for(let s of this.racers)s.v.ctl.throttle=0,s.v.vx=s.v.vz=0;if(n!==i&&n>0&&n<4&&(e.hud.msg(String(n),"",.9,"#fff"),e.audio.beep()),this.count<=0){e.hud.msg("GO!","",1,"#3dff8a"),e.audio.checkpoint(),this.stage="race";for(let s of this.racers)s.v.ai.frozen=!1;this.cpMarker=this.marker(this.cps[0].x,this.cps[0].z,"#ffd34d",{radius:8,height:4}),this.raceT=0}return}if(this.stage==="race"){if(this.raceT+=t,!this.pv||this.pv.dead){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in a car!",1),this.offT>15)return this.fail("You abandoned the race")}else this.offT=0;for(let a of this.racers){if(a.done||a.v.dead)continue;let c=this.cps[a.cp];Math.hypot(a.v.x-c.x,a.v.z-c.z)<14&&(a.cp++,a.cp>=this.cps.length&&(a.done=!0,a.finishT=this.raceT,a.v.ai.frozen=!0))}let i=this.cps[this.myCp],n=this.pos();if(Math.hypot(n.x-i.x,n.z-i.z)<10){if(this.myCp++,e.audio.checkpoint(),this.removeMarker(this.cpMarker),this.myCp>=this.cps.length){let c=this.racers.filter(h=>h.done).length;return c===0?(this.reward=5e3,e.hud.subtitle("First place! The purse is yours.",3),this.pass()):this.fail(`You finished ${["1st","2nd","3rd","4th"][c]}`)}let a=this.cps[this.myCp];this.cpMarker=this.marker(a.x,a.z,"#ffd34d",{radius:8,height:4})}let s=this.myCp*1e4-Math.hypot(n.x-i.x,n.z-i.z),o=1;for(let a of this.racers){let c=this.cps[Math.min(a.cp,this.cps.length-1)];(a.done?1e9:a.cp*1e4-Math.hypot(a.v.x-c.x,a.v.z-c.z))>s&&o++}e.hud.counter(`POS <b>${o}/4</b> &nbsp; CP <b>${this.myCp}/${this.cps.length}</b>`),this.objective("Win the race!"),this.blipList=[{x:i.x,z:i.z,color:"#ffd34d",size:9,edge:!0}];let l=this.cps[this.myCp+1];l&&this.blipList.push({x:l.x,z:l.z,color:"#ffd34d",size:5});for(let a of this.racers)this.blipList.push({x:a.v.x,z:a.v.z,color:"#4da3ff",size:6})}}target(){return this.stage==="goto"?{...this.startPos,color:"#ffd34d"}:this.stage==="race"?{...this.cps[this.myCp],color:"#ffd34d"}:null}};be(_s,"id","race"),be(_s,"title","Street Race"),be(_s,"giver","dex"),be(_s,"requires",["package"]);var bs=class extends pn{start(){this.say([["Dex","The Red Tide crew jacked one of my trucks. It's sitting in their container yard down south."],["Dex","Get it back and drive it to Ines. Take this, you'll need more than a pistol."]]),this.p.giveWeapon("smg",150),this.p.weapon="smg";let t=ei(11,11),e=(t.x0+t.x1)/2,i=t.z1+5;this.truck=this.vehicle("truck",e,i,Math.PI/2,"#3d6b9b"),this.gang=[];for(let n=0;n<7;n++){let s=this.npc("gang",e-14+n*4.5+ut(-1,1),i+(n%2?-4:4));s.guard=!0,s.home={x:s.x,z:s.z},s.weapon=n%3===0?"smg":"pistol",s.state="wander",this.gang.push(s)}this.stage="yard",this.objective('Steal the <b style="color:#4da3ff">truck</b> from the Red Tide yard'),this.L=this.game.world.locations}update(t){let e=this.game;if(this.truck.dead)return this.fail("The truck was destroyed");let i=this.gang.filter(n=>!n.dead);if(this.blipList=i.map(n=>({x:n.x,z:n.z,color:"#ff4d4d",size:5})),this.stage==="yard"){if(this.blipList.push({x:this.truck.x,z:this.truck.z,color:"#4da3ff",size:9,edge:!0}),this.near(this.truck.x,this.truck.z,35))for(let n of i)n.hostile=!0,n.state!=="attack"&&(n.state="attack",n.target=this.p);if(this.pv===this.truck){this.stage="deliver",this.dest=this.marker(this.L.ines.rx,this.L.ines.rz,"#ffd34d",{radius:4.5}),this.say([["Dex","They'll come after you. Keep moving!"]]);for(let n=0;n<2;n++){let s=this.vehicle(ke(["muscle","suv"]),Zt(10)+6,Zt(9+n)+20,0,"#8e0e22"),o=this.npc("gang",s.x,s.z);o.weapon="smg",e.npcs.putInVehicle(o,s),new Zi(e,s,{mode:"chase",ram:!0,speedF:.8,target:()=>{let l=this.game.player.vehicle;return l?{x:l.x,z:l.z,vx:l.vx,vz:l.vz,veh:!0}:{x:this.p.x,z:this.p.z}}}),s.gangChaser=!0}}}else if(this.stage==="deliver"){this.blipList.push({x:this.L.ines.rx,z:this.L.ines.rz,color:"#ffd34d",size:9,edge:!0});for(let n of this.vehicles)if(n.gangChaser&&!n.dead&&(this.blipList.push({x:n.x,z:n.z,color:"#ff4d4d",size:7}),n.driver&&n.driver.npc&&!this.pv&&Math.hypot(n.x-this.p.x,n.z-this.p.z)<20&&n.speed<5)){let s=n.driver;e.npcs.exitVehicle(s,!1),s.hostile=!0,s.state="attack",s.target=this.p}this.pv!==this.truck?(this.blipList.push({x:this.truck.x,z:this.truck.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">truck</b>')):this.objective(`Deliver the truck to <b style="color:#ffd34d">Ines' Garage</b>`),this.pv===this.truck&&e.markers.inside(this.dest,this.truck.x,this.truck.z,2)&&this.truck.speed<6&&(this.reward=7e3,this.say([["Ines","Dex's truck, in my garage? You two are getting along. Good."]]),this.pass())}}target(){return this.stage==="yard"?{x:this.truck.x,z:this.truck.z,color:"#4da3ff"}:{x:this.L.ines.rx,z:this.L.ines.rz,color:"#ffd34d"}}};be(bs,"id","docks"),be(bs,"title","Red Tide"),be(bs,"giver","dex"),be(bs,"requires",["package"]);var Ss=class extends pn{start(){this.say([["Ines","This is the big one. Every night an armored truck moves casino money across downtown."],["Ines","We hit it, we split it, and you're on a boat out of Port Solano before sunrise."],["Ines","There's a rocket launcher in the trunk. Strongbox trucks don't stop for anything else."]]),this.p.giveWeapon("rpg",4);let t=this.game;this.truck=this.vehicle("armored",Zt(6)-6,Zt(4)+20,0,"#4a5560");let e=this.npc("swat",this.truck.x,this.truck.z);t.npcs.putInVehicle(e,this.truck);let i=[[6,8],[9,8],[9,3],[3,3],[3,8],[6,8]];this.route=i.map(([s,o])=>({x:Zt(s),z:Zt(o)})),this.ri=0,new Zi(t,this.truck,{mode:"goto",speedF:.55,avoid:!0,target:()=>this.route[this.ri%this.route.length]}),this.escort=this.vehicle("police",this.truck.x,this.truck.z-14,0);let n=this.npc("cop",this.escort.x,this.escort.z);t.npcs.putInVehicle(n,this.escort),new Zi(t,this.escort,{mode:"chase",speedF:.6,target:()=>({x:this.truck.x,z:this.truck.z,vx:this.truck.vx,vz:this.truck.vz})}),this.stage="hit",this.objective('Stop the <b style="color:#ff4d4d">armored truck</b>'),this.boat={x:628,z:420}}update(t){let e=this.game;if(this.stage==="hit"){let i=this.truck;if(Math.hypot(i.x-this.route[this.ri%this.route.length].x,i.z-this.route[this.ri%this.route.length].z)<12&&this.ri++,this.blipList=[{x:i.x,z:i.z,color:"#ff4d4d",size:10,edge:!0}],i.health<i.maxHealth*.45||i.dead){if(i.driver&&i.driver.npc){let o=i.driver;e.npcs.exitVehicle(o,!1),o.state="attack",o.target=this.p}i.ai=null,i.ctl.throttle=0,i.ctl.handbrake=1,this.stage="loot",e.hud.help("The truck doors are open. Grab the cash!");let n=i.x-Math.sin(i.h)*5,s=i.z-Math.cos(i.h)*5;this.cash=e.pickups.spawn("package",n,s,0,{onTake:()=>{this.looted=!0}}),this.pickups.push(this.cash),this.cashPos={x:n,z:s},this.objective('Grab the <b style="color:#3dff8a">cash</b>'),e.police.setLevel(3)}}else this.stage==="loot"?(this.blipList=[{x:this.cashPos.x,z:this.cashPos.z,color:"#3dff8a",size:9,edge:!0}],this.looted&&(this.pickups=[],e.police.setLevel(4),this.stage="escape",this.say([["Ines","That's the whole city coming for you now. Get to the boat at the end of the south pier!"]]),this.dest=this.marker(this.boat.x,this.boat.z,"#3dff8a",{radius:4,y:.4}),this.boatModel=this.game.makeBoat(this.boat.x+10,this.boat.z))):this.stage==="escape"&&(this.objective('Escape to the <b style="color:#3dff8a">boat</b> at the south pier'),this.blipList=[{x:this.boat.x,z:this.boat.z,color:"#3dff8a",size:10,edge:!0}],this.near(this.boat.x,this.boat.z,5)&&(this.reward=5e4,e.police.clear(),this.pass(),e.finale()))}target(){return this.stage==="hit"?{x:this.truck.x,z:this.truck.z,color:"#ff4d4d"}:this.stage==="loot"?{...this.cashPos,color:"#3dff8a"}:{...this.boat,color:"#3dff8a"}}};be(Ss,"id","finale"),be(Ss,"title","Solano Heat"),be(Ss,"giver","ines"),be(Ss,"requires",["collections","race","docks"]);var yr=class extends pn{start(){this.fares=0,this.earned=0,this.newFare(),this.game.hud.help("Pick up the passenger, then drive them to their stop. Press <b>T</b> to quit.")}newFare(){let t=this.game,e=this.pos(),i,n;for(let s=0;s<30;s++){let o=Math.floor(ut(0,12)),l=Math.floor(ut(0,12)),a=ei(o,l);i=(a.x0+a.x1)/2,n=a.z1-2;let c=Math.hypot(i-e.x,n-e.z);if(c>80&&c<260)break}this.ped=this.npc("civ",i,n),this.ped.state="idle",this.pickupPos={x:i,z:n+6},this.stage="pickup",this.objective('Pick up the <b style="color:#4da3ff">passenger</b>')}update(t){let e=this.game,i=this.pv;if(!i||i.type!=="taxi"){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in your taxi!",1),this.offT>12)return this.end()}else this.offT=0;if(e.input.hit("KeyT"))return this.end();if(this.stage==="pickup"){if(this.ped.dead)return this.cleanupPed(),this.newFare();if(this.blipList=[{x:this.ped.x,z:this.ped.z,color:"#4da3ff",size:9,edge:!0}],i&&Math.hypot(i.x-this.ped.x,i.z-this.ped.z)<9&&i.speed<2.5){this.ped.remove();let n=this.pos(),s,o;for(let a=0;a<30;a++){let c=Math.floor(ut(0,12)),h=Math.floor(ut(0,12));s=Zt(c)+6,o=Zt(h)+40;let u=Math.hypot(s-n.x,o-n.z);if(u>200&&u<600)break}this.dropPos={x:s,z:o};let l=Math.hypot(s-n.x,o-n.z);this.fareValue=Math.round(60+l*.9),this.timeLeft=25+l/11,this.dest=this.marker(s,o,"#ffd34d",{radius:4}),this.stage="drop",e.hud.subtitle(ke(["Take me downtown, and step on it.","Coral Beach please. I have a reservation.","Just drive. Fast.","The meter better be honest, pal.","Follow that... no, just go."]),3,"Passenger")}}else if(this.stage==="drop"&&(this.blipList=[{x:this.dropPos.x,z:this.dropPos.z,color:"#ffd34d",size:9,edge:!0}],this.objective(`Drive the passenger to the <b style="color:#ffd34d">destination</b> &nbsp; fare ${Ye(this.fareValue)}`),i&&e.markers.inside(this.dest,i.x,i.z,1.5)&&i.speed<4)){let n=Math.round(Math.max(0,this.timeLeft)*4);e.addMoney(this.fareValue+n),e.audio.cash(),this.fares++,this.earned+=this.fareValue+n,e.hud.popup(`Fare ${Ye(this.fareValue)} + tip ${Ye(n)}`),this.removeMarker(this.dest),this.timeLeft=null,e.hud.timer(null),e.hud.counter(`FARES <b>${this.fares}</b> &nbsp; EARNED <b>${Ye(this.earned)}</b>`),this.fares%5===0&&(e.addMoney(500),e.hud.msg("5 FARES IN A ROW","+$500 bonus",2.5)),this.newFare()}}baseUpdate(t){return this.t+=t,this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0&&(this.game.hud.help("The passenger got out. Too slow!",3),this.removeMarker(this.dest),this.timeLeft=null,this.game.hud.timer(null),this.newFare())),!0}cleanupPed(){this.ped&&!this.ped.removed&&(this.ped.persistent=!1)}end(){this.game.hud.msg("TAXI SHIFT OVER",`${this.fares} fares, ${Ye(this.earned)}`,3,"#ffd34d"),this.mm.endSide(this)}target(){return this.stage==="pickup"?{x:this.ped.x,z:this.ped.z,color:"#4da3ff"}:this.dropPos?{...this.dropPos,color:"#ffd34d"}:null}};be(yr,"id","taxi"),be(yr,"title","Taxi Driver"),be(yr,"side",!0);var Mr=class extends pn{start(){this.level=0,this.earned=0,this.game.hud.help("Take down the suspects before they escape. Press <b>T</b> to quit."),this.next()}next(){let t=this.game;this.level++;let e=this.pos(),i=0,n=0;for(let l=0;l<40;l++){let a=Math.floor(ut(0,13)),c=Math.floor(ut(0,13));i=Zt(a),n=Zt(c);let h=Math.hypot(i-e.x,n-e.z);if(h>120&&h<260)break}this.car=this.vehicle(ke(["muscle","sedan","suv","sports"]),i,n,ut(0,6.28),"#2b2b2b"),this.crooks=[];let s=Math.min(3,1+Math.floor(this.level/2)),o=this.npc("gang",i,n);o.weapon="pistol",t.npcs.putInVehicle(o,this.car),this.crooks.push(o),this.extra=s-1,new Zi(t,this.car,{mode:"flee",speedF:.65+Math.min(.25,this.level*.03),target:()=>this.pos()}),this.timeLeft=120,this.bailed=!1,this.objective(`Level ${this.level}: take down the <b style="color:#ff4d4d">suspects</b>`)}update(t){let e=this.game,i=this.pv;if(e.input.hit("KeyT"))return this.end();if(!i||i.type!=="police"){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in a police car!",1),this.offT>15)return this.end()}else this.offT=0;if(!this.bailed&&(this.car.health<this.car.maxHealth*.35||this.car.sinking||this.car.dead)){this.bailed=!0;for(let s=0;s<this.extra;s++){let o=this.npc("gang",this.car.x-Math.cos(this.car.h)*2,this.car.z+Math.sin(this.car.h)*2+s);o.weapon="smg",this.crooks.push(o)}for(let s of this.crooks)s.vehicle&&e.npcs.exitVehicle(s,!1),s.hostile=!0,s.state="attack",s.target=this.p}let n=this.crooks.filter(s=>!s.dead);if(this.blipList=this.bailed?n.map(s=>({x:s.x,z:s.z,color:"#ff4d4d",size:7,edge:!0})):[{x:this.car.x,z:this.car.z,color:"#ff4d4d",size:9,edge:!0}],!n.length){let s=250*this.level;e.addMoney(s),e.audio.cash(),this.earned+=s,e.hud.popup(`Suspects down +${Ye(s)}`),e.hud.counter(`VIGILANTE LVL <b>${this.level}</b> &nbsp; EARNED <b>${Ye(this.earned)}</b>`);for(let o of this.vehicles)o.persistent=!1;for(let o of this.crooks)o.persistent=!1;this.vehicles=[],this.npcs=[],this.next();return}if(!this.bailed&&Math.hypot(this.car.x-this.pos().x,this.car.z-this.pos().z)>420)return this.escape()}baseUpdate(t){return this.t+=t,this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0)?(this.escape(),!1):!0}escape(){this.game.hud.help("The suspects got away.",3),this.end()}end(){this.game.hud.msg("VIGILANTE OVER",`Reached level ${this.level}, earned ${Ye(this.earned)}`,3,"#4d8dff"),this.mm.endSide(this)}target(){let t=this.bailed?this.crooks.find(e=>!e.dead):null;return t?{x:t.x,z:t.z,color:"#ff4d4d"}:{x:this.car.x,z:this.car.z,color:"#ff4d4d"}}};be(Mr,"id","vigilante"),be(Mr,"title","Vigilante"),be(Mr,"side",!0);var ll=[vs,ys,Ms,_s,bs,Ss],hl=class{constructor(t){this.game=t,this.active=null,this.completed=new Set,this.giverMarkers={},this.cooldown=0}available(t){return ll.filter(e=>e.giver===t&&!this.completed.has(e.id)&&e.requires.every(i=>this.completed.has(i)))}refreshGivers(){let t=this.game.world.locations;for(let e of["ines","dex"]){let i=!this.active&&this.available(e).length>0;i&&!this.giverMarkers[e]?this.giverMarkers[e]=this.game.markers.add(t[e].x,t[e].z,"#ffb000",{label:e==="ines"?"I":"D",radius:1.3}):!i&&this.giverMarkers[e]&&(this.game.markers.remove(this.giverMarkers[e]),this.giverMarkers[e]=null)}}start(t){let e=this.game,i=new t(e,this);i.id=t.id,i.title=t.title,i.side=!!t.side,this.active=i,this.refreshGivers(),i.side||e.hud.msg(t.title.toUpperCase(),"",3,"#fff"),i.start()}pass(t){let e=this.game,i=t.reward||0;this.completed.add(t.id),e.addMoney(i),e.audio.passed(),e.hud.msg("JOB COMPLETE",`${Ye(i)}`,4,"#ffd34d"),e.stats.missions=this.completed.size,this.finish(t),e.save(),setTimeout(()=>{let n=ll.filter(s=>!this.completed.has(s.id)&&s.requires.every(o=>this.completed.has(o)));n.length&&e.hud.help(`New job${n.length>1?"s":""} available: ${n.map(s=>`<b>${s.title}</b> (${s.giver==="ines"?"Ines":"Dex"})`).join(", ")}`,7)},5e3)}fail(t,e){let i=this.game;i.audio.failed(),i.hud.msg("JOB FAILED",e||"",4,"#ff4d4d"),this.finish(t)}endSide(t){this.finish(t)}finish(t){let e=t.lines;if(t.cleanup(),this.active=null,this.cooldown=4,this.refreshGivers(),e&&e.length){let i=0;for(let[n,s]of e)setTimeout(()=>this.game.hud.subtitle(s,3.5,n),i),i+=3600}}abort(t){this.active&&(this.active.side?this.endSide(this.active):this.fail(this.active,t))}update(t){let e=this.game,i=e.player;if(this.cooldown-=t,this.active){this.active.baseUpdate(t)!==!1&&this.active&&this.active.update(t);return}if(!(this.cooldown>0||i.dead)){for(let n of["ines","dex"]){let s=this.giverMarkers[n];if(s&&!i.vehicle&&e.markers.inside(s,i.x,i.z)){if(e.police.level>0){e.hud.help("Lose your wanted level first.",2);continue}let o=this.available(n)[0];o&&this.start(o);return}}i.vehicle&&i.vehicle.type==="taxi"&&e.input.hit("KeyT")&&this.start(yr),i.vehicle&&i.vehicle.type==="police"&&e.input.hit("KeyT")&&(e.police.level>0?e.hud.help("Lose your wanted level first.",2):this.start(Mr))}}target(){return this.active?this.active.target():null}blips(){return this.active?this.active.blips():[]}};var cl=class{constructor(t){this.game=t,this.m=sl({skin:"#b97a50",hair:"#1a120d",shirt:"#f2f2f2",pants:"#34507a",shoes:"#eeeeee",sleeves:"#b97a50"}),t.scene.add(this.m.root),this.x=0,this.z=0,this.y=.15,this.h=0,this.vx=0,this.vz=0,this.vy=0,this.health=100,this.maxHealth=100,this.armor=0,this.dead=!1,this.deathT=0,this.vehicle=null,this.owned=new Set(["fist"]),this.ammo={},this.clip={},this.weapon="fist",this.fireT=0,this.reloadT=0,this.aiming=!1,this.speed=0,this.grounded=!0,this.swimming=!1,this.punchAnim=0,this.knocked=0,this.enterT=0,this.enterTarget=null,this.lastShot={x:0,z:0,t:-99},this.stamina=1,this.radius=.35,this.player=!0}giveWeapon(t,e){this.owned.add(t),this.ammo[t]=(this.ammo[t]||0)+e,this.clip[t]==null&&(this.clip[t]=0),this.autoReload(t)}autoReload(t){let e=$e[t];if(!e.clip)return;let i=e.clip-this.clip[t],n=Math.min(i,this.ammo[t]||0);this.clip[t]+=n,this.ammo[t]-=n}totalAmmo(t){return(this.ammo[t]||0)+(this.clip[t]||0)}cycleWeapon(t){let e=su.filter(n=>this.owned.has(n)&&(n==="fist"||this.totalAmmo(n)>0)),i=e.indexOf(this.weapon);i=(i+t+e.length)%e.length,this.weapon=e[i],this.reloadT=0,this.game.hud.weaponChanged()}lastShotNear(t,e,i){return this.game.time-this.lastShot.t<3&&Math.hypot(this.lastShot.x-t,this.lastShot.z-e)<i}damage(t,e){if(!(this.dead||this.game.godMode)){if(this.armor>0){let i=Math.min(this.armor,t*.75);this.armor-=i,t-=i}this.health-=t,this.game.hud.flashDamage(),e&&e.x!=null&&this.game.hud.damageFrom(e.x,e.z),this.health<=0&&(this.health=0,this.game.playerDied("wasted"))}}get aimDir(){return this.game.rig.dir}update(t,e){let i=this.game;if(this.dead){this.deathT+=t,this.vehicle&&this.exitVehicle(!0),qn(this.m,t,0,{dead:!0}),this.syncModel();return}this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0&&this.autoReload(this.weapon)),e.wheel&&this.cycleWeapon(e.wheel>0?1:-1),e.hit("KeyE")&&this.cycleWeapon(1),e.hit("KeyQ")&&this.cycleWeapon(-1);for(let n=1;n<=7;n++)if(e.hit("Digit"+n)){let s=su[n-1];this.owned.has(s)&&(s==="fist"||this.totalAmmo(s)>0)&&(this.weapon=s,this.reloadT=0,i.hud.weaponChanged())}e.hit("KeyR")&&!this.vehicle&&this.reload(),this.vehicle?this.updateVehicle(t,e):this.updateOnFoot(t,e)}reload(){let t=$e[this.weapon];!t.clip||this.reloadT>0||this.clip[this.weapon]>=t.clip||!(this.ammo[this.weapon]>0)||(this.reloadT=t.reload,this.game.audio.reload())}findEnterableVehicle(){let t=null,e=4.5;for(let i of this.game.vehicles){if(i.dead||i.removed||i.locked)continue;let n=Math.hypot(i.x-this.x,i.z-this.z)-i.spec.len*.3;n<e&&Math.abs(i.y-this.y)<2&&(e=n,t=i)}return t}enterVehicle(t){let e=this.game;if(t.driver&&t.driver.npc){let n=t.driver;e.npcs.exitVehicle(n,!0),e.audio.punch(this),n.kind==="cop"||t.type==="police"?e.police.crime("copcar",t.x,t.z):e.police.crime("carjack",t.x,t.z),n.brawler&&(n.state="attack",n.target=this)}else t.type==="police"&&e.police.crime("stealcop",t.x,t.z);this.vehicle=t,t.driver="player",t.ai&&(t.ai=null);let i=t.spec;t.model.add(this.m.root),t.seat?this.m.root.position.set(t.seat[0],t.seat[1],t.seat[2]):this.m.root.position.set(i.wid*.22,i.hgt>2?.28:Math.min(-.32,i.hgt-1.78),i.len*(i.cabin[1]+.02)),this.m.root.rotation.set(0,0,0),qn(this.m,.016,0,{seated:!0}),this.aiming=!1,e.hud.vehicleName(i.name),e.audio.enterCar(),e.onEnterVehicle&&e.onEnterVehicle(t),e.rig&&(e.rig.idle=2)}exitVehicle(t=!1){let e=this.vehicle;if(!e)return;let i=this.game,n=e.speed>12;e.driver=null,e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=n?0:1,e.model.remove(this.m.root),i.scene.add(this.m.root),this.vehicle=null;let s=Math.cos(e.h),o=-Math.sin(e.h),l=1,a=e.spec.wid/2+.7,c=u=>{let f=e.x+s*a*u,d=e.z+o*a*u;return i.world.query(f,d,.4).every(g=>!Rn(f,d,.4,g)||g.maxY<e.y+.5)?{x:f,z:d}:null},h=c(1)||(l=-1,c(-1))||{x:e.x,z:e.z};h||(h={x:e.x,z:e.z}),this.x=h.x,this.z=h.z,this.y=Math.max(e.y,i.world.groundHeight(this.x,this.z,e.y)),this.h=e.h,this.vx=n?e.vx*.5:0,this.vz=n?e.vz*.5:0,this.vy=0,e.isAircraft&&!e.grounded?(this.x=e.x,this.z=e.z,this.y=e.y-2,this.vx=e.vx*.4,this.vz=e.vz*.4,this.vy=0,this.grounded=!1,i.hud.help("Bailed out! Your parachute opens automatically.",3)):n&&!t&&(this.knocked=1,this.damage(Math.min(30,e.speed*.8))),i.onExitVehicle&&i.onExitVehicle(e)}updateVehicle(t,e){let i=this.vehicle,n=this.game;if(i.dead&&i.exploded){this.exitVehicle(!0);return}if(i.sinking>1.2){this.exitVehicle(!0);return}if(i.isAircraft){let l=e.down("ShiftLeft")||e.down("ShiftRight")||e.joy.run?1:0,a=e.down("Space")?1:0;if(i.spec.kind==="heli"?(i.ctl.pitch=e.axisY(),i.ctl.roll=e.axisX(),i.ctl.lift=l-a):(i.ctl.pitch=-e.axisY(),i.ctl.roll=e.axisX(),i.ctl.throttle=l-a),e.hit("KeyR")&&n.audio.nextStation(),e.hit("KeyF")){this.exitVehicle();return}i.spec.guns&&!i.dead&&(e.fire()&&i.fireGuns(),(e.aimHit()||e.hit("ControlLeft")||e.hit("KeyX"))&&i.fireMissile()),this.x=i.x,this.z=i.z,this.y=i.y,this.speed=i.speed;return}let s=e.axisY();if(i.ctl.throttle=s,i.ctl.steer=-e.axisX(),i.ctl.handbrake=e.down("Space")?1:0,e.hit("KeyH")&&n.audio.horn(i),e.hit("KeyR")&&n.audio.nextStation(),e.hit("KeyF")&&i.speed<30){this.exitVehicle();return}i.type==="police"&&e.hit("KeyG")&&(i.sirenOn=!i.sirenOn),this.x=i.x,this.z=i.z,this.y=i.y,this.speed=i.speed;let o=$e[this.weapon];this.aiming=e.aim()&&!o.melee&&!o.thrown&&this.weapon!=="rpg",this.aiming&&e.fire()&&this.tryFire(e)}updateOnFoot(t,e){let i=this.game,n=i.world;if(e.hit("KeyF")){let A=this.findEnterableVehicle();if(A){this.enterVehicle(A);return}}let s=$e[this.weapon];this.aiming=!this.swimming&&e.aim()&&!s.melee;let o=e.axisX(),l=e.axisY(),a=i.rig.yaw,c=Math.sin(a),h=Math.cos(a),u=-Math.cos(a),f=Math.sin(a),d=c*l+u*o,g=h*l+f*o,x=Math.hypot(d,g);x>1&&(d/=x,g/=x);let m=(e.down("ShiftLeft")||e.down("ShiftRight")||e.joy.run)&&this.stamina>.05,p=this.swimming?2.6:this.aiming?2.4:m?7.8:4.6;m&&x>.1&&!this.swimming?this.stamina=Math.max(0,this.stamina-t*.12):this.stamina=Math.min(1,this.stamina+t*.2),this.knocked>0&&(this.knocked-=t,p=0);let M=d*p,v=g*p,y=this.grounded||this.swimming?12:2;this.vx+=(M-this.vx)*Math.min(1,t*y),this.vz+=(v-this.vz)*Math.min(1,t*y),this.aiming||e.fire()&&!s.melee?this.h+=Ii(this.h,a)*Math.min(1,t*18):x>.1&&(this.h+=Ii(this.h,Math.atan2(d,g))*Math.min(1,t*12)),e.hit("Space")&&this.grounded&&!this.swimming&&(this.vy=6.2,this.grounded=!1),this.vy-=20*t;let E=this.y-n.groundHeight(this.x,this.z,this.y);!this.chute&&!this.grounded&&this.vy<-9&&E>14&&(this.chute=new At(new Ce(3.2,16,8,0,Math.PI*2,0,Math.PI*.42),new $t({color:"#ff6a1a",side:Ue,roughness:.7})),this.chute.position.y=6,this.chute.scale.y=.55,this.m.root.add(this.chute),i.audio.swing()),this.chute&&(this.vy=Math.max(this.vy,-4.5),this.vx+=(d*9-this.vx)*Math.min(1,t*1.5),this.vz+=(g*9-this.vz)*Math.min(1,t*1.5),(E<.4||this.swimming)&&(this.m.root.remove(this.chute),this.chute=null)),this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t;for(let A of n.query(this.x,this.z,1)){if(A.minY>this.y+1.7)continue;if(A.maxY<this.y+.3){this.x>A.minX-.2&&this.x<A.maxX+.2&&this.z>A.minZ-.2&&this.z<A.maxZ+.2&&this.y<A.maxY+.05&&this.vy<=0&&(this.y=A.maxY,this.vy=0,this.grounded=!0,this.standingOn=A);continue}let S=Rn(this.x,this.z,this.radius,A);if(S){if(A.type==="container"&&A.maxY-this.y<1.2&&this.vy>0)continue;this.x+=S.nx*S.pen,this.z+=S.nz*S.pen}}for(let A of i.vehicles){if(Math.abs(A.x-this.x)>6||Math.abs(A.z-this.z)>6)continue;let S=Ga(this.x,this.z,this.radius,A.x,A.z,A.h,A.spec.wid/2,A.spec.len/2);if(!S)continue;let _=A.y+A.spec.hgt;if(this.y>_-.4){this.vy<=0&&(this.y=_,this.vy=0,this.grounded=!0,this.x+=A.vx*t,this.z+=A.vz*t);continue}let L=A.speed;L>6&&A.driver!==null&&this.knocked<=0&&(this.damage(L*2.5,A.driver==="player"?null:A.driver),this.vx=A.vx*.8,this.vz=A.vz*.8,this.vy=3+L*.15,this.knocked=1.2,i.audio.thud(this)),this.x+=S.nx*S.pen,this.z+=S.nz*S.pen}let b=n.groundHeight(this.x,this.z,this.y);n.isWater(this.x,this.z)&&b<fi&&this.y<fi-.8?(this.swimming=!0,this.y=fi-.9,this.vy=0,this.grounded=!1,this.aiming=!1):(this.swimming=!1,this.y<=b?(this.vy<-13&&this.damage((-this.vy-13)*8),this.y=b,this.vy=0,this.grounded=!0):this.y>b+.05&&this.vy<-.5&&(this.grounded=this.grounded&&this.y-b<.1)),this.speed=Math.hypot(this.vx,this.vz),!this.swimming&&this.knocked<=0&&(s.auto?e.fire():e.fireHit())&&this.tryFire(e),this.punchAnim=Math.max(0,this.punchAnim-t*3.5),qn(this.m,t,this.speed,{aim:this.aiming||this.fireT>-.4&&!s.melee,aimPitch:-i.rig.pitch*.8,gun:!s.melee&&!s.thrown,punch:this.punchAnim,airborne:!this.grounded&&!this.swimming&&this.vy>1,swim:this.swimming,twoHanded:s.twoHanded}),this.syncModel()}tryFire(t){let e=this.game,i=this.weapon,n=$e[i];if(this.fireT>0||this.reloadT>0)return;if(n.melee){this.punch();return}if(n.clip){if(this.clip[i]<=0){this.ammo[i]>0?this.reload():(e.audio.click(),this.fireT=.3,this.totalAmmo(i)<=0&&this.cycleWeapon(1));return}this.clip[i]--}this.fireT=n.rate;let s=e.camera,o=this.aimDir.clone(),l=this.vehicle?Math.atan2(o.x,o.z):this.h,a=(this.vehicle?this.vehicle.x:this.x)+Math.sin(l)*.6-Math.cos(l)*.3,c=(this.vehicle?this.vehicle.z:this.z)+Math.cos(l)*.6+Math.sin(l)*.3,h=(this.vehicle?this.vehicle.y+this.vehicle.spec.hgt*.8:this.y)+(this.vehicle?0:1.4),u=s.position.x,f=s.position.y,d=s.position.z,g=Math.max(0,(a-u)*o.x+(h-f)*o.y+(c-d)*o.z),x=u+o.x*g,m=f+o.y*g,p=d+o.z*g,M=this.findAssistTarget(x,m,p,o,t&&e.input.isTouch?.12:.045);if(M&&(o=M),e.effects.flash(a,h,c),e.audio.gunshot(i,null),this.lastShot={x:this.x,z:this.z,t:e.time},e.noise(this.x,this.z,70,"shot"),e.police.crime("shoot",this.x,this.z),e.stats.shots++,e.camShake(i==="shotgun"||i==="rpg"?.25:.06),n.projectile==="rocket"){let y=vr(e,x,m,p,o.x,o.y,o.z,n.range,this.vehicle),E=y.x-a,b=y.y-h,R=y.z-c,A=Math.hypot(E,b,R)||1;e.projectiles.rocket(a+E/A,h+b/A,c+R/A,E/A,b/A,R/A,"player");return}if(n.thrown){e.projectiles.grenade(a,h+.2,c,o.x*15+this.vx,o.y*15+5,o.z*15+this.vz,"player"),this.totalAmmo(i)<=0&&this.cycleWeapon(1);return}let v=n.pellets||1;for(let y=0;y<v;y++){let E=n.spread*(this.aiming?.6:1)*(this.speed>3?1.6:1),b=o.x+ut(-E,E),R=o.y+ut(-E,E),A=o.z+ut(-E,E),S=Math.hypot(b,R,A),_=vr(e,x,m,p,b/S,R/S,A/S,n.range,this.vehicle);y<3&&e.effects.tracer(a,h,c,_.x,_.y,_.z),this.applyHit(_,n,b/S,A/S)}n.clip&&this.clip[i]<=0&&this.ammo[i]>0&&this.reload()}findAssistTarget(t,e,i,n,s){let o=this.game,l=null,a=s;for(let c of o.npcs){if(c.dead||c.removed)continue;let h=c.vehicle?c.vehicle.x:c.x,u=c.vehicle?c.vehicle.z:c.z,f=(c.vehicle?c.vehicle.y:c.y)+1.15,d=h-t,g=f-e,x=u-i,m=Math.hypot(d,g,x);if(m>60||m<.5)continue;let p=(d*n.x+g*n.y+x*n.z)/m,M=Math.acos(jt(p,-1,1)),v=c.kind==="civ"?.6:1;M<a*v&&o.world.lineOfSight(t,e,i,h,f,u)&&(a=M,l=new k(d/m,g/m,x/m))}return l}applyHit(t,e,i,n){let s=this.game;if(t.type==="npc"){let o=t.n;if(o.dead){s.effects.blood(t.x,t.y,t.z,3);return}let l=e.damage*(t.head?2.5:1);o.damage(l,"player",this.x,this.z,this.weapon),o.dead||(o.vx+=i*1.5,o.vz+=n*1.5)}else t.type==="vehicle"?(t.v.lastAttacker="player",t.v.damage(e.damage*1.2,"player"),s.effects.sparks(t.x,t.y,t.z,3),t.v.type==="police"&&s.police.crime("copcar",t.v.x,t.v.z),t.v.driver&&t.v.driver.npc&&Math.random()<.15&&t.v.driver.damage(e.damage*.8,"player",this.x,this.z,this.weapon)):t.type==="heli"?(t.heli.damage(e.damage),s.effects.sparks(t.x,t.y,t.z,4)):t.type==="world"&&s.effects.impact(t.x,t.y,t.z)}punch(){let t=this.game;this.fireT=$e.fist.rate,this.punchAnim=1,t.audio.swing();let e=Math.sin(this.h),i=Math.cos(this.h);for(let n of t.npcs){if(n.dead||n.vehicle)continue;let s=n.x-this.x,o=n.z-this.z,l=Math.hypot(s,o);if(l<1.8&&(s*e+o*i)/(l||1)>.4){n.damage($e.fist.damage,"player",this.x,this.z,"fist"),n.vx+=e*4,n.vz+=i*4,t.audio.punch(this);break}}}syncModel(){this.vehicle||(this.m.root.position.set(this.x,this.y,this.z),this.m.root.rotation.y=this.h)}};var ul=class{constructor(t,e){this.cam=t,this.game=e,this.yaw=0,this.pitch=.22,this.dist=5,this.curDist=5,this.idle=0,this.shake=0,this.target=new k,this.dir=new k(0,0,1),this.fov=70,this.sens=1,this.invert=!1,this.lookBack=!1}update(t,e){let i=this.game,n=i.player,s=this.cam,o=.0024*this.sens;Math.abs(e.dx)+Math.abs(e.dy)>0?this.idle=0:this.idle+=t,this.yaw-=e.dx*o,this.pitch+=e.dy*o*(this.invert?-1:1);let a=70,c=0,h=n.vehicle;if(h&&h.isAircraft){if(this.pitch=jt(this.pitch,-.8,1.2),this.target.set(h.x,h.y+h.spec.hgt*.8,h.z),this.dist=9+h.spec.len*.9,this.idle>.6){let B=h.v>3?Math.atan2(h.vx,h.vz):h.h;this.yaw+=Ii(this.yaw,h.grounded?h.h:B)*Math.min(1,t*2.5);let X=h.grounded?.18:jt(.16-h.pitch*.6,-.5,.9);this.pitch+=(X-this.pitch)*Math.min(1,t*2)}a=68+jt(h.v-30,0,80)*.15}else if(h){this.pitch=jt(this.pitch,-.15,1.1),this.target.set(h.x,h.y+Math.max(1.6,h.spec.hgt+.3),h.z),this.dist=5.5+h.spec.len*.75;let B=h.speed;if(this.idle>1&&B>2){let X=h.forwardSpeed<-1?h.h+Math.PI:h.h,tt=Math.atan2(h.vx,h.vz),K=h.forwardSpeed<-1?X:tt;this.yaw+=Ii(this.yaw,K)*Math.min(1,t*2.5),this.pitch+=(.2-this.pitch)*Math.min(1,t*1.5)}a=70+jt(B-15,0,40)*.35,n.aiming&&(a=60)}else{this.pitch=jt(this.pitch,-.9,1.25);let B=n.swimming?.6:1.55;this.target.set(n.x,n.y+B,n.z),n.aiming?(this.dist=2.4,c=.75,a=55):this.dist=4.6,n.dead&&(this.dist=7,this.yaw+=t*.3)}this.fov+=(a-this.fov)*Math.min(1,t*6),Math.abs(s.fov-this.fov)>.05&&(s.fov=this.fov,s.updateProjectionMatrix());let u=Math.cos(this.pitch),f=Math.sin(this.pitch),d=Math.sin(this.yaw)*u,g=Math.cos(this.yaw)*u;this.dir.set(d,-f,g).normalize();let x=-Math.cos(this.yaw),m=Math.sin(this.yaw),p=this.target.x+x*c,M=this.target.z+m*c,v=this.target.y,y=this.dist,E=-this.dir.x,b=-this.dir.y,R=-this.dir.z,A=i.world.raycast(p,v,M,E,b,R,y+.3,!0);A&&(y=Math.max(.6,A.t-.35)),y<this.curDist?this.curDist=y:this.curDist+=(y-this.curDist)*Math.min(1,t*4);let S=p+E*this.curDist,_=v+b*this.curDist,L=M+R*this.curDist,V=i.world.groundHeight(S,L,_);if(_<V+.4&&(_=V+.4),this.shake>0){this.shake=Math.max(0,this.shake-t*1.5);let B=this.shake;S+=(Math.random()-.5)*B,_+=(Math.random()-.5)*B,L+=(Math.random()-.5)*B}s.position.set(S,_,L),s.lookAt(S+this.dir.x,_+this.dir.y,L+this.dir.z)}};var Ad=18,fl={green:new St("#2dff6a"),yellow:new St("#ffc21a"),red:new St("#ff2a2a")},dl=class{constructor(t){this.game=t;let e=(qt+1)*(qt+1),i=new ee(.1,.12,5,6).translate(0,2.5+$,0),n=new bt(.55,.9,.55).translate(0,5.2+$,0),s=new bt(.62,.28,.62);this.poles=new Xe(i,new De({color:"#2b2f33"}),e),this.boxes=new Xe(n,new De({color:"#1b1d20"}),e);let o=new le({color:"#ffffff"});this.lampX=new Xe(s,o,e),this.lampZ=new Xe(s,o,e),this.nodes=[];let l=new ue,a=0;for(let c=0;c<=qt;c++)for(let h=0;h<=qt;h++){let u=Zt(c)+Fe(c)/2+.7,f=Zt(h)+Fe(h)/2+.7,d=te(u,f);l.makeTranslation(u,d,f),this.poles.setMatrixAt(a,l),this.boxes.setMatrixAt(a,l),l.makeTranslation(u,5.45+$+d,f),this.lampX.setMatrixAt(a,l),l.makeTranslation(u,4.95+$+d,f),this.lampZ.setMatrixAt(a,l),this.lampX.setColorAt(a,fl.red),this.lampZ.setColorAt(a,fl.red),t.world.addCollider({minX:u-.15,maxX:u+.15,minZ:f-.15,maxZ:f+.15,maxY:5.5+d,type:"pole"}),this.nodes.push({i:c,j:h,k:a}),a++}this.poles.castShadow=!0,t.scene.add(this.poles,this.boxes,this.lampX,this.lampZ),this.t=0}phase(t,e){let i=(t*7+e*13)%Ad;return(this.game.time+i)%Ad}state(t,e,i){let n=this.phase(t,e);return i==="x"?n<7.5?"green":n<9?"yellow":"red":n<9?"red":n<16.5?"green":"yellow"}update(t){if(this.t-=t,!(this.t>0)){this.t=.25;for(let e of this.nodes)this.lampX.setColorAt(e.k,fl[this.state(e.i,e.j,"x")]),this.lampZ.setColorAt(e.k,fl[this.state(e.i,e.j,"z")]);this.lampX.instanceColor.needsUpdate=!0,this.lampZ.instanceColor.needsUpdate=!0}}};var pl=class{constructor(t){this.game=t,this.rain=0,this.target=0,this.nextChange=ut(150,300),this.count=t.quality==="high"?2600:1200;let e=new Float32Array(this.count*6);this.offsets=new Float32Array(this.count*3);for(let n=0;n<this.count;n++)this.offsets[n*3]=ut(-40,40),this.offsets[n*3+1]=ut(0,30),this.offsets[n*3+2]=ut(-40,40);let i=new pe;i.setAttribute("position",new Se(e,3).setUsage(ur)),this.mat=new hs({color:"#aac4e0",transparent:!0,opacity:0,depthWrite:!1}),this.lines=new ar(i,this.mat),this.lines.frustumCulled=!1,this.lines.visible=!1,t.scene.add(this.lines)}setRain(t){this.target=t,this.rain=t}update(t){let e=this.game;this.nextChange-=t,this.nextChange<=0&&(this.target=Math.random()<.35?ut(.5,1):0,this.nextChange=this.target>0?ut(90,200):ut(180,400),this.target>0&&e.started&&e.hud.popup("Rain rolling in")),this.rain+=jt(this.target-this.rain,-t*.08,t*.08);let i=this.rain;if(this.lines.visible=i>.02,this.mat.opacity=i*.45,this.lines.visible){let o=e.camera.position,l=this.lines.geometry.attributes.position.array,a=26*t,c=Math.floor(this.count*i);for(let h=0;h<this.count;h++){let u=h*3;this.offsets[u+1]-=a,this.offsets[u+1]<-6&&(this.offsets[u+1]+=36);let f=o.x+this.offsets[u],d=o.y+this.offsets[u+1],g=o.z+this.offsets[u+2],x=h*6;h<c?(l[x]=f,l[x+1]=d,l[x+2]=g,l[x+3]=f+.08,l[x+4]=d+.9,l[x+5]=g+.05):l.fill(0,x,x+6)}this.lines.geometry.attributes.position.needsUpdate=!0}let n=e.scene.fog,s=e.quality==="high";n.near=(s?260:160)*(1-i*.65),n.far=(s?950:600)*(1-i*.6),e.audio.setRain&&e.audio.setRain(i)}};var Cd={skylark:{name:"Skylark",kind:"plane",len:8.2,wid:11,hgt:2.6,mass:1100,thrust:15,drag:.0036,stall:21,rotate:25,pitchRate:.7,rollRate:1.9,health:700,seat:[0,.35,1],color:"#f4f4f4",trim:"#d4141e"},vortex:{name:"Vortex Jet",kind:"plane",len:13,wid:9,hgt:3.4,mass:9e3,thrust:44,drag:.0017,stall:40,rotate:50,pitchRate:1.1,rollRate:3.2,health:1e3,seat:[0,.65,2.4],color:"#4a525c",trim:"#ff7a1a",guns:[[-1.1,1.3,2.8],[1.1,1.3,2.8]],missiles:[[-3.4,1.15,-2.5],[3.4,1.15,-2.5]],missileAmmo:16},albatross:{name:"Albatross Cargo",kind:"plane",len:30,wid:34,hgt:9,mass:4e4,thrust:17,drag:.0012,stall:46,rotate:58,pitchRate:.38,rollRate:.8,health:3200,seat:[.6,1.6,12.5],color:"#f2f2f2",trim:"#1d4f9a"},hornet:{name:"Hornet Heli",kind:"heli",len:11,wid:2.4,hgt:3.3,mass:2500,health:900,seat:[.45,-.1,1.5],color:"#1f2a44",trim:"#ffd23d",guns:[[0,.75,2.4]],missiles:[[-1.3,1,.2],[1.3,1,.2]],missileAmmo:12}},Rd=r=>new Yi({color:r,metalness:.5,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),Je={glass:new Yi({color:"#0b1218",metalness:.3,roughness:.03,envMapIntensity:1.8}),dark:new $t({color:"#1c1d1f",roughness:.6,metalness:.3}),metal:new $t({color:"#b8bcc0",metalness:1,roughness:.3}),tire:new $t({color:"#141414",roughness:.9}),glow:new le({color:new St(3,1.4,.4),transparent:!0,opacity:.9,blending:Ze,depthWrite:!1}),red:new le({color:new St(3,.1,.1)}),green:new le({color:new St(.1,3,.2)}),burnt:new $t({color:"#141414",roughness:1})};function ml(r,t=18){let e=new no(r.map(([i,n])=>new ht(i,n)),t);return e.rotateX(Math.PI/2),e.computeVertexNormals(),e}function Yy(r,t){let e=new cs(r.map(([n,s])=>new ht(n,s))),i=new lr(e,{depth:t,bevelEnabled:!0,bevelThickness:t*.3,bevelSize:t*.4,bevelSegments:1});return i.rotateX(Math.PI/2),i}function qy(r){let t=Cd[r],e=new xe,i=new xe;e.add(i);let n=Rd(t.color),s=Rd(t.trim),o={body:i,paintMeshes:[],spinners:[],burner:null,rotor:null,tailRotor:null,wheels:[]},l=(h,u,f=0,d=0,g=0,x=i)=>{let m=new At(h,u);return m.position.set(f,d,g),m.castShadow=!0,x.add(m),(u===n||u===s)&&o.paintMeshes.push(m),m},a=(h,u,f,d)=>{l(new ee(.06,.06,d,6),Je.metal,h,-d/2,u),l(new ee(f,f,f*.8,12).rotateZ(Math.PI/2),Je.tire,h,-d,u)};if(r==="skylark"){let h=t.len;l(ml([[.02,-h/2],[.22,-h/2+.4],[.42,-1.2],[.62,.6],[.66,1.8],[.55,h/2-.7],[.32,h/2-.15],[.02,h/2]]),n,0,.9,0),l(new Ce(.6,16,10).scale(.95,.75,1.9),Je.glass,0,1.3,1),l(new bt(11,.16,1.55),n,0,1.62,.9),l(new bt(1.2,.17,1.56),s,5,1.62,.9),l(new bt(1.2,.17,1.56),s,-5,1.62,.9),l(new bt(.1,1.5,1.2),s,0,1.8,-h/2+.8),l(new bt(3.6,.1,.9),n,0,1.05,-h/2+.7),l(new bt(1.36,.08,h*.7),s,0,.95,.3).scale.set(1,1,1);let u=new xe;u.position.set(0,.9,h/2+.05),i.add(u),l(new Xi(.25,.5,12).rotateX(Math.PI/2),Je.metal,0,0,.1,u),l(new bt(.16,2.1,.06),Je.dark,0,0,0,u),o.spinners.push(u),a(1.1,1.4,.28,.6),a(-1.1,1.4,.28,.6),a(0,-h/2+.9,.18,.4);for(let f of i.children)f.position.y+=.15}else if(r==="vortex"){let h=t.len;l(ml([[.05,-h/2],[.7,-h/2+.4],[.85,-2.5],[.9,.5],[.78,3],[.45,5],[.04,h/2]]),n,0,1.4,0),l(new Ce(.55,16,10).scale(.9,.8,2.4),Je.glass,0,2.05,2.4),l(Yy([[-.6,2.2],[-4.5,-3.4],[-4.5,-4.6],[4.5,-4.6],[4.5,-3.4],[.6,2.2]],.16),n,0,1.3,0);for(let u of[-1,1]){let f=l(new bt(.12,2,1.8),s,u*1,2.6,-h/2+1.4);f.rotation.z=u*.35}l(new bt(4.2,.1,1.1),n,0,1.4,-h/2+.8),l(new ee(.5,.45,1,14).rotateX(Math.PI/2),Je.dark,0,1.4,-h/2-.1),o.burner=l(new Xi(.45,3,12).rotateX(-Math.PI/2),Je.glow,0,1.4,-h/2-1.9),a(1.3,-1,.32,.9),a(-1.3,-1,.32,.9),a(0,3.5,.24,.9);for(let u of i.children)u.position.y+=.25}else if(r==="albatross"){let h=t.len;l(ml([[.1,-h/2],[1.1,-h/2+2],[2.2,-7],[2.4,0],[2.3,9],[1.6,h/2-1.5],[.4,h/2]],20),n,0,3.6,0),l(new bt(2.2,.7,1.2),Je.glass,0,4.9,h/2-2.2),l(new bt(34,.5,4.2),n,0,5.6,1.5);for(let u of[-11,-5.5,5.5,11]){l(new ee(.75,.6,3.6,14).rotateX(Math.PI/2),n,u,5,2.6);let f=new xe;f.position.set(u,5,4.5),i.add(f),l(new bt(.22,3.6,.08),Je.dark,0,0,0,f),o.spinners.push(f)}l(new bt(.3,6.5,4.2),s,0,8.2,-h/2+2.5),l(new bt(11,.3,2.8),s,0,11.3,-h/2+2.2),l(new bt(4.9,.3,h*.86),s,0,3,0),a(2.2,0,.6,1.6),a(-2.2,0,.6,1.6),a(2.2,-2,.6,1.6),a(-2.2,-2,.6,1.6),a(0,h/2-4,.45,1.6);for(let u of i.children)u.position.y+=.5}else{l(ml([[.1,-2.2],[.9,-1.8],[1.15,-.2],[1.1,1.2],[.8,2.2],[.1,2.6]]),n,0,1.5,0),l(new Ce(1.05,16,10,0,Math.PI*2,0,Math.PI*.6).scale(.95,.85,1.25),Je.glass,0,1.55,1.25).rotation.x=Math.PI/2.2,l(new ee(.22,.35,5.5,10).rotateX(Math.PI/2),n,0,1.75,-4.4),l(new bt(.12,1.5,.9),s,0,2.3,-7),l(new bt(1.8,.1,.6),s,0,1.8,-6.6),l(new bt(2.3,.12,2.6),s,0,1,0),l(new ee(.18,.25,.6,10),Je.dark,0,2.85,0);for(let f of[-.85,.85]){l(new ee(.06,.06,3.6,6).rotateX(Math.PI/2),Je.metal,f,.05,.2);for(let d of[-.8,1])l(new ee(.05,.05,.75,6),Je.metal,f,.4,d)}let h=new xe;h.position.set(0,3.15,0),i.add(h),l(new bt(10.5,.07,.35),Je.dark,0,0,0,h),l(new bt(.35,.07,10.5),Je.dark,0,0,0,h),o.rotor=h;let u=new xe;u.position.set(.18,2.3,-7),i.add(u),l(new bt(.05,1.6,.18),Je.dark,0,0,0,u),o.tailRotor=u}let c=t.wid/2;if(t.kind==="plane"){let h=r==="albatross"?6.1:r==="skylark"?1.77:1.6;l(new Ce(.12,6,4),Je.red,-c+.1,h,r==="vortex"?-4.4:.9),l(new Ce(.12,6,4),Je.green,c-.1,h,r==="vortex"?-4.4:.9)}return{group:e,parts:o}}var Zy=9e4,vo=class{constructor(t,e,i,n,s){this.id=Zy++,this.game=t,this.type=e,this.isAircraft=!0,this.spec=Cd[e];let{group:o,parts:l}=qy(e);this.model=o,this.parts=l,t.scene.add(o),this.x=i,this.z=n,this.h=s,this.y=t.world.groundHeight(i,n),this.vx=this.vy=this.vz=0,this.v=0,this.pitch=0,this.roll=0,this.thr=0,this.spin=0,this.forwardSpeed=0,this.lateralSpeed=0,this.steerAngle=0,this.ctl={throttle:0,pitch:0,roll:0,lift:0,steer:0,handbrake:0},this.health=this.spec.health,this.maxHealth=this.spec.health,this.driver=null,this.dead=!1,this.persistent=!0,this.grounded=!0,this.sinking=0,this.airTime=0,this.radius=Math.max(this.spec.len,this.spec.wid)/2,this.rotorSpin=0,this.burnTimer=-1,this.seat=this.spec.seat,this.missileAmmo=this.spec.missileAmmo,this.parts.tails=[],this.syncModel(0)}get speed(){return Math.hypot(this.vx,this.vz)}get altitude(){return this.y-this.game.world.groundHeight(this.x,this.z,this.y)}circles(){let t=Math.min(1.6,this.spec.wid/2),e=Math.sin(this.h),i=Math.cos(this.h),n=this.spec.len*.3;return[{x:this.x+e*n,z:this.z+i*n,r:t,ox:e*n,oz:i*n},{x:this.x-e*n,z:this.z-i*n,r:t,ox:-e*n,oz:-i*n}]}damage(t,e){this.dead||(this.health-=t,e==="player"&&(this.lastAttacker="player"),this.health<=0&&(this.health=0,this.burnTimer=this.grounded?3:.01))}onImpact(t){this.damage(t*t*.5),t>8&&this.game.effects.sparks(this.x,this.y+1,this.z,10)}explode(){if(!this.exploded){this.dead=!0,this.exploded=!0,this.health=0;for(let t of this.parts.paintMeshes)t.material=Je.burnt;this.parts.burner&&(this.parts.burner.visible=!1),this.game.explosion(this.x,this.y+1,this.z,this.spec.kind==="heli"?9:Math.min(14,6+this.spec.len*.25),300,this.lastAttacker||null,this),this.v=0,this.vx*=.3,this.vz*=.3}}crash(){this.damage(this.maxHealth*2),this.explode()}update(t){let e=this.game.world,i=this.dead||!this.driver?{throttle:-1,pitch:0,roll:0,lift:-1}:this.ctl,n=e.groundHeight(this.x,this.z,this.y),s=this.y<=n+.06;if(this.grounded=s,this.burnTimer>=0&&!this.exploded&&(this.burnTimer-=t,this.game.effects.fire(this.x,this.y+1.5,this.z),this.burnTimer<=0&&this.explode()),this.dead){s||(this.vy-=20*t,this.y+=this.vy*t,this.x+=this.vx*t,this.z+=this.vz*t),this.y<n&&(this.y=n,this.vy=0,this.vx*=.5,this.vz*=.5),e.isWater(this.x,this.z)&&this.y<fi&&(this.sinking+=t),this.syncModel(t);return}this.spec.missiles&&this.missileAmmo<this.spec.missileAmmo&&(this.rearm=(this.rearm||0)+t,this.rearm>6&&(this.rearm=0,this.missileAmmo++)),this.spec.kind==="heli"?this.updateHeli(t,i,n,s):this.updatePlane(t,i,n,s);for(let o of e.query(this.x,this.z,2.5))if(!(this.y+.5>o.maxY||this.y+this.spec.hgt*.6<o.minY)&&this.x>o.minX-1&&this.x<o.maxX+1&&this.z>o.minZ-1&&this.z<o.maxZ+1){if(Math.hypot(this.vx,this.vy,this.vz)>12){this.crash();return}this.x-=this.vx*t*2,this.z-=this.vz*t*2,this.vx*=-.2,this.vz*=-.2,this.v*=.2}e.isWater(this.x,this.z)&&this.y<fi+.6&&(this.game.effects.splash(this.x,fi,this.z),this.crash(),this.sinking=.1),this.syncModel(t)}updatePlane(t,e,i,n){let s=this.spec;this.thr=jt(this.thr+e.throttle*.55*t,0,1);let o=this.v;if(n){this.airTime=0,this.roll*=Math.exp(-6*t),o+=(s.thrust*this.thr-s.drag*o*o-(o>.1?1:0))*t,e.throttle<0&&this.thr===0&&(o-=9*t),o=Math.max(0,o),this.h-=e.roll*.75*Math.min(1,o/6)*t;let c=o>s.rotate&&e.pitch>.2?.22:0;this.pitch+=(c-this.pitch)*Math.min(1,2.2*t)}else{this.airTime+=t,e.roll?this.roll+=e.roll*s.rollRate*t:this.roll*=Math.exp(-1.1*t),this.roll=jt(this.roll,-1.35,1.35);let c=jt(o/s.stall,.15,1);this.pitch+=e.pitch*s.pitchRate*c*t,e.pitch||(this.pitch*=Math.exp(-.35*t)),o<s.stall&&(this.pitch-=(s.stall-o)/s.stall*1.1*t),this.pitch=jt(this.pitch,-1,.95),this.h-=9.8*Math.tan(this.roll)/Math.max(o,18)*t*1.15;let h=this.pitch>0?2.4:1.2;o+=(s.thrust*this.thr-s.drag*o*o-9.8*h*Math.sin(this.pitch))*t,o=Math.max(0,o)}this.v=o;let l=Math.cos(this.pitch);this.vx=Math.sin(this.h)*l*o,this.vz=Math.cos(this.h)*l*o,this.vy=Math.sin(this.pitch)*o,!n&&o<s.stall&&(this.vy-=(s.stall-o)*.7),n&&this.vy<0&&(this.vy=0),this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let a=this.game.world.groundHeight(this.x,this.z,this.y);if(n&&this.y<a+.25&&!(this.pitch>.12&&o>s.rotate))this.y=a;else if(this.y<a){if(this.vy<-7.5||Math.abs(this.roll)>.55||this.pitch<-.3){this.y=a,this.crash();return}this.y=a,this.pitch=Math.max(0,this.pitch*.3),this.roll=0}this.forwardSpeed=o}updateHeli(t,e,i,n){this.rotorSpin=Math.min(1,this.rotorSpin+t*.5);let s=this.rotorSpin;this.h-=e.roll*1.5*t;let o=e.pitch;this.pitch+=(-o*.32-this.pitch)*Math.min(1,3*t),this.roll+=(e.roll*.18-this.roll)*Math.min(1,3*t);let l=Math.sin(this.h),a=Math.cos(this.h),c=l*o*42,h=a*o*42,u=Math.min(1,1.1*t);this.vx+=(c-this.vx)*u,this.vz+=(h-this.vz)*u;let f=s>.75?e.lift*10:-6;this.vy+=(f-this.vy)*Math.min(1,2*t),n&&this.vy<0&&(this.vy=0,this.vx*=Math.exp(-4*t),this.vz*=Math.exp(-4*t)),this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let d=this.game.world.groundHeight(this.x,this.z,this.y);if(this.y<d){if(this.vy<-9||Math.hypot(this.vx,this.vz)>22){this.y=d,this.crash();return}this.y=d,this.vy=0}this.v=Math.hypot(this.vx,this.vz),this.forwardSpeed=this.v}syncModel(t){let e=this.model;e.position.set(this.x,this.y,this.z),e.rotation.order="YXZ",e.rotation.y=this.h,e.rotation.x=-this.pitch,e.rotation.z=this.roll,this.sinking>0&&(e.position.y-=Math.min(6,this.sinking));let i=this.parts,n=this.dead?0:this.spec.kind==="heli"?this.rotorSpin*28:8+this.thr*50;for(let s of i.spinners)s.rotation.z+=n*t*(this.driver||this.thr>0?1:0);i.rotor&&(i.rotor.rotation.y+=n*t*(this.driver?1:.15),i.tailRotor.rotation.x+=n*t*2),i.burner&&(i.burner.visible=!this.dead&&this.thr>.05,i.burner.scale.set(1,1,.3+this.thr*.9))}forward(){let t=Math.cos(this.pitch);return[Math.sin(this.h)*t,Math.sin(this.pitch),Math.cos(this.h)*t]}local(t){let[e,i,n]=t,s=Math.cos(this.h),o=Math.sin(this.h),l=Math.cos(this.pitch),a=Math.sin(this.pitch),c=i*l+n*a,h=-i*a+n*l;return[this.x+e*s+h*o,this.y+c,this.z-e*o+h*s]}findLock(){let t=this.game,[e,i,n]=this.forward(),s=null,o=1/0,l=(c,h,u,f)=>{let d=h-this.x,g=u-this.y,x=f-this.z,m=Math.hypot(d,g,x);if(m<15||m>750)return;let p=(d*e+g*i+x*n)/m;if(p<.94)return;let M=m*(2-p);M<o&&(o=M,s=c)};for(let c of t.vehicles)c!==this&&!c.dead&&!c.removed&&l(c,c.x,c.y+1,c.z);let a=t.police.heli;return a&&!a.dead&&l(a,a.x,a.y,a.z),s}fireGuns(){let t=this.game;if((this.gunT||0)>t.time||!this.spec.guns)return;this.gunT=t.time+.07;let[e,i,n]=this.forward(),s=this.gunSide=!this.gunSide,o=this.spec.guns[this.spec.guns.length>1&&s?1:0],[l,a,c]=this.local(o),h=.012,u=e+(Math.random()-.5)*h,f=i+(Math.random()-.5)*h,d=n+(Math.random()-.5)*h,g=Math.hypot(u,f,d),x=vr(t,l,a,c,u/g,f/g,d/g,450,this);t.effects.tracer(l,a,c,x.x,x.y,x.z,[1,.8,.35]),t.effects.flash(l,a,c),t.audio.gunshot("smg",null),t.camShake(.03),x.type==="npc"?x.n.damage(26,"player",l,c,"smg"):x.type==="vehicle"?(x.v.lastAttacker="player",x.v.damage(45,"player"),t.effects.sparks(x.x,x.y,x.z,3),x.v.type==="police"&&t.police.crime("copcar",x.v.x,x.v.z)):x.type==="heli"?x.heli.damage(40):x.type==="world"&&t.effects.impact(x.x,x.y,x.z),t.noise(x.x,x.z,60,"shot"),t.police.crime("shoot",this.x,this.z)}fireMissile(){let t=this.game;if(!this.spec.missiles)return!1;if(this.missileAmmo==null&&(this.missileAmmo=this.spec.missileAmmo),this.missileAmmo<=0||(this.msT||0)>t.time)return this.missileAmmo<=0&&t.audio.click(),!1;this.msT=t.time+.55,this.missileAmmo--,this.msSide=!this.msSide;let[e,i,n]=this.local(this.spec.missiles[this.msSide?1:0]),[s,o,l]=this.forward(),a=this.findLock();return t.projectiles.rocket(e+s*2,i+o*2,n+l*2,s,o,l,"player",{speed:Math.max(90,this.v+80),target:a,life:6,ignore:this,scale:1.6}),t.audio.gunshot("rpg",null),t.police.crime("shoot",this.x,this.z),!0}collideStatic(){return 0}remove(){this.game.scene.remove(this.model),this.removed=!0}};var gl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$y=new sr(-1,1,1,-1,0,1),hu=class extends pe{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},Jy=new hu,Zn=class{constructor(t){this._mesh=new At(Jy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$y)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var _r=class extends Hi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof We?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=hn.clone(t.uniforms),this.material=new We({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Zn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var yo=class extends Hi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},xl=class extends Hi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ht);this._width=i.width,this._height=i.height,e=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _r(gl),this.copyPass.material.blending=an,this.clock=new ka}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}yo!==void 0&&(o instanceof yo?i=!0:o instanceof xl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yl=class extends Hi{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new St}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var Pd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var br=class r extends Hi{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new St(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hi(s,o,{type:Fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new hi(s,o,{type:Fi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new hi(s,o,{type:Fi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}let l=Pd;this.highPassUniforms=hn.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new We({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(a[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ht(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=gl;this.copyUniforms=hn.clone(h.uniforms),this.blendMaterial=new We({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ze,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new St,this.oldClearAlpha=1,this.basic=new le,this.fsQuad=new Zn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new ht(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this.fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[a]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[a]),t.clear(),this.fsQuad.render(t),l=this.renderTargetsVertical[a];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new We({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new We({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};br.BlurDirectionX=new ht(1,0);br.BlurDirectionY=new ht(0,1);var Id={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ml=class extends Hi{constructor(){super();let t=Id;this.uniforms=hn.clone(t.uniforms),this.material=new Pa({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Zn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Sr=class r extends At{constructor(){let t=r.SkyShader,e=new We({name:t.name,uniforms:hn.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:ri,depthWrite:!1});super(new bt(1,1,1),e),this.isSky=!0}};Sr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new k},up:{value:new k(0,1,0)}},vertexShader:`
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

		}`};var Ky={uniforms:{tDiffuse:{value:null},saturation:{value:1.12},warmth:{value:.06},vignette:{value:.32},night:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float saturation; uniform float warmth; uniform float vignette; uniform float night; varying vec2 vUv;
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
    }`};function Ld(r,t){let e=r.material;e.uniforms.skyGain={value:t},e.fragmentShader=`uniform float skyGain;
`+e.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","float sl = dot(retColor, vec3(0.2126, 0.7152, 0.0722)); retColor = mix(vec3(sl), retColor, 1.35); gl_FragColor = vec4( max(retColor, 0.0) * skyGain, 1.0 );"),e.needsUpdate=!0}var _l=class{constructor(t){this.game=t;let e=t.renderer;this.post=t.quality==="high",e.toneMapping=ho,e.toneMappingExposure=.55,this.sky=new Sr,this.sky.scale.setScalar(3e3),this.sky.material.depthWrite=!1;let i=this.sky.material.uniforms;i.turbidity.value=2.6,i.rayleigh.value=2,i.mieCoefficient.value=.004,i.mieDirectionalG.value=.82,Ld(this.sky,.55),t.scene.add(this.sky),this.envScene=new or,this.envSky=new Sr,this.envSky.scale.setScalar(100),this.envSky.material.uniforms.turbidity.value=2.6,this.envSky.material.uniforms.rayleigh.value=2,this.envSky.material.uniforms.mieCoefficient.value=.004,this.envSky.material.uniforms.mieDirectionalG.value=.82,Ld(this.envSky,.7),this.envScene.add(this.envSky);let n=new At(new Ce(90,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new le({color:"#3a3f44",side:ri}));if(this.envGround=n,this.envScene.add(n),this.pmrem=new rr(e),this.envRT=null,this.envT=0,this.lastSun=new k(9,9,9),this.post){let s=e.getDrawingBufferSize(new ht),o=new hi(s.x,s.y,{type:Fi,samples:4});this.composer=new vl(e,o),this.composer.addPass(new yl(t.scene,t.camera)),this.bloom=new br(new ht(s.x/2,s.y/2),.32,.55,.92),this.composer.addPass(this.bloom),this.composer.addPass(new Ml),this.grade=new _r(Ky),this.composer.addPass(this.grade)}}setSun(t,e,i){let n=this.sky.material.uniforms;n.sunPosition.value.copy(t),n.turbidity.value=2.6+i*14,n.rayleigh.value=2+i*1.5,this.envSky.material.uniforms.sunPosition.value.copy(t),this.envSky.material.uniforms.turbidity.value=n.turbidity.value,this.envSky.material.uniforms.rayleigh.value=n.rayleigh.value,this.envGround.material.color.setRGB(.22-e*.18,.24-e*.19,.27-e*.18),this.night=e,this.grade&&(this.grade.uniforms.night.value=e,this.grade.uniforms.warmth.value=.07*(1-e)-i*.04,this.grade.uniforms.saturation.value=1.12-i*.2),this.bloom&&(this.bloom.strength=.28+e*.35,this.bloom.threshold=.9-e*.15),this.game.renderer.toneMappingExposure=.6+e*.25}updateEnv(t){this.envT-=t;let e=this.envSky.material.uniforms.sunPosition.value;if(this.envT>0&&e.distanceTo(this.lastSun)<.03)return;this.envT=3,this.lastSun.copy(e);let i=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,200),this.game.scene.environment=this.envRT.texture,i&&i.dispose()}follow(t){this.sky.position.copy(t.position)}resize(t,e){if(!this.composer)return;let i=this.game.renderer.getPixelRatio();this.composer.setSize(t,e),this.bloom.resolution.set(t*i/2,e*i/2)}render(){this.composer?this.composer.render():this.game.renderer.render(this.game.scene,this.game.camera)}};var bl="solanoHeat.save.v1",jy=[["sedan",30],["compact",20],["taxi",10],["suv",12],["van",7],["muscle",6],["sports",5],["truck",4],["police",4]];function zd(r){let t=0;for(let[,i]of r)t+=i;let e=Math.random()*t;for(let[i,n]of r)if(e-=n,e<=0)return i;return r[0][0]}var Sl=class{constructor(t){this.container=t;let e=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,i=null;try{i=localStorage.getItem("solanoHeat.quality")}catch{}this.quality=i||(e?"low":"high");let n=this.quality==="high",s=this.renderer=new ga({antialias:n,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.75:1)),s.setSize(innerWidth,innerHeight),s.shadowMap.enabled=n,s.shadowMap.type=Dc,s.domElement.id="game",t.prepend(s.domElement);let o=this.scene=new or;this.camera=new mi(70,innerWidth/innerHeight,.6,2600),o.fog=new xa("#a9d0f5",n?260:160,n?950:600),this.hemi=new La("#cfe6ff","#5a5040",.9),o.add(this.hemi),this.sun=new Da("#fff3e0",2.2),this.sun.castShadow=n,this.sun.shadow.mapSize.set(2048,2048);let l=this.sun.shadow.camera;l.left=-120,l.right=120,l.top=120,l.bottom=-120,l.near=10,l.far=600,this.sun.shadow.bias=-4e-4,this.sun.shadow.radius=3,this.sun.shadow.normalBias=.05,o.add(this.sun,this.sun.target),this.buildSky(),this.world=new Wa(o,this.quality),this.lights=new dl(this),this.headlightMat=new le({map:this.world.glowTex,color:"#fff2c8",transparent:!0,opacity:.5,blending:Ze,depthWrite:!1}),this.effects=new Xa(o,this.world.glowTex),this.audio=new qa(this),this.input=new Za(s.domElement),this.hud=new Ja(this),this.police=new tl(this),this.npcs=new rl(this),this.vehicles=[],this.pickups=new ol(this),this.markers=new al(this),this.projectiles=new $a(this),this.missions=new hl(this),this.player=new cl(this),this.rig=new ul(this.camera,this),this.weather=new pl(this),this.timeScale=1,n||(this.npcs.maxCiv=22),this.maxTraffic=n?26:16,this.time=0,this.clock=15.5,this.money=250,this.stats={kills:0,shots:0,missions:0,packages:0,stunts:0,helis:0},this.nightFactor=0,this.paused=!0,this.started=!1,this.trafficT=0,this.stuntsDone=new Set,this.packagesTaken=new Set,this.godMode=!1,this.Vehicle=qi,this.setupWorldStuff(),this.Aircraft=vo,this.spawnAircraft(),this.input.isTouch&&yd(this.input,document.getElementById("ui")),addEventListener("resize",()=>this.onResize()),this.setupMenus();let a=this.world.locations.safehouse;this.placePlayerAt({x:a.x+5,z:a.z},Math.PI),this.last=performance.now(),this.renderer.setAnimationLoop(()=>this.frame())}buildSky(){this.pipeline=new _l(this);let t=[];for(let i=0;i<1500;i++){let n=Math.random()*Math.PI*2,s=Math.random()*.9+.05,o=1300;t.push(Math.cos(n)*Math.sqrt(1-s*s)*o,s*o,Math.sin(n)*Math.sqrt(1-s*s)*o)}let e=new pe;e.setAttribute("position",new Xt(t,3)),this.starMat=new to({color:"#ffffff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.stars=new ba(e,this.starMat),this.scene.add(this.stars)}updateDayNight(t){this.clock=(this.clock+t/60)%24;let e=(this.clock-6)/24*Math.PI*2,i=new k(Math.cos(e),Math.sin(e),.35).normalize(),n=i.y,s=Wn.smoothstep(n,-.1,.25),o=1-s,l=Math.exp(-Math.pow((n-.06)*5,2)),a=this.weather?this.weather.rain:0;this.nightFactor=o;let c=M=>new St(M);this.pipeline.setSun(i,o,a),(this.started||this.titleT!==void 0)&&this.pipeline.updateEnv(t||.016);let h=c("#0d1324").lerp(c("#8fb0d4"),s).lerp(c("#f2b48a"),l*.7).lerp(c("#7d8790").multiplyScalar(1-o*.8),a*.8);this.scene.fog.color.copy(h),this.world.mountainMat.color.copy(h).lerp(c("#3d4f63").multiplyScalar(1-o*.85),.35),this.starMat.opacity=Math.max(0,o-.3)*1.2*(1-a);let u=this.player,f=u.vehicle?u.vehicle.x:u.x,d=u.vehicle?u.vehicle.z:u.z,g=n>-.05?i:new k(-i.x,-i.y,i.z),x=240/2048,m=Math.round(f/x)*x,p=Math.round(d/x)*x;this.sun.position.set(m+g.x*220,g.y*220,p+g.z*220),this.sun.target.position.set(m,0,p),this.sun.intensity=(n>-.05?.6+s*5.6:.9)*(1-a*.75),this.scene.environmentIntensity=.55+o*.25+a*.3,this.sun.color.copy(c("#8fa6ff").lerp(c("#fff1dc"),s).lerp(c("#ffa45c"),l*.75)),this.hemi.intensity=(.3+s*.15)*(1+a*.8),this.hemi.color.copy(c("#4a5c99").lerp(c("#d6e8ff"),s)),this.hemi.groundColor.copy(c("#1e1c26").lerp(c("#6b5e4a"),s)),this.world.setNight(o,a),this.headlightMat.opacity=o*.55,this.pipeline.follow(this.camera),this.stars.position.copy(this.camera.position)}setupWorldStuff(){let t=this.world.locations,e=this.markers;this.shopMarkers=[];for(let s of["gunshop","gunshop2"])this.shopMarkers.push({kind:"gun",mk:e.add(t[s].x,t[s].z,"#e0e0e0",{label:"G",radius:1.3})});for(let s of["respray","respray2"])this.shopMarkers.push({kind:"respray",mk:e.add(t[s].x,t[s].z,"#c77dff",{label:"R",radius:4,height:3})});this.shopMarkers.push({kind:"save",mk:e.add(t.safehouse.x,t.safehouse.z,"#3ddc84",{label:"H",radius:1.3})}),this.pickups.spawn("health",t.hospital.x+3,t.hospital.z,0,{respawn:60}),this.pickups.spawn("armor",t.police.x+3,t.police.z,0,{respawn:120}),this.pickups.spawn("health",t.safehouse.x-3,t.safehouse.z,0,{respawn:90});let i=(s,o)=>ei(s,o),n=[["pistol",i(2,7).x0+2,i(2,7).z0+2],["smg",(i(2,3).x0+i(2,3).x1)/2+8,(i(2,3).z0+i(2,3).z1)/2+8],["shotgun",i(10,9).x0+2,i(10,9).z1-2],["rifle",560,-420],["grenade",i(11,7).x1-2,i(11,7).z0+2],["pistol",i(6,2).x1-2,i(6,2).z1-2],["smg",i(4,9).x0+2,i(4,9).z1-2]];for(let[s,o,l]of n)this.pickups.spawn("weapon",o,l,s,{respawn:300});for(let s=0;s<6;s++)this.pickups.spawn("armor",...this.randomSidewalk(),0,{respawn:400});for(let s=0;s<8;s++)this.pickups.spawn("health",...this.randomSidewalk(),0,{respawn:300});this.spawnPackages()}spawnAircraft(){for(let t of this.world.planeSlots||[]){if(t.v&&!t.v.removed&&!t.v.dead)continue;let e=new vo(this,t.type,t.x,t.z,t.h);e.airportSlot=t,t.v=e,this.vehicles.push(e)}}spawnPackages(){for(let t of this.pickups.list.filter(e=>e.type==="package"&&e.hidden))this.scene.remove(t.grp);this.pickups.list=this.pickups.list.filter(t=>!(t.type==="package"&&t.hidden)),this.world.packages.forEach((t,e)=>{if(this.packagesTaken.has(e))return;let i=this.pickups.spawn("package",t.x,t.z,0,{onTake:()=>{this.packagesTaken.add(e),this.stats.packages=this.packagesTaken.size,this.addMoney(250);let n=this.packagesTaken.size;this.hud.msg("HIDDEN PACKAGE",`${n} of ${this.world.packages.length} found  +$250`,3,"#ffb84d"),n===this.world.packages.length&&(this.addMoney(1e4),this.hud.help("All packages found! +$10,000 and armor stashed at your safehouse.")),this.save()}});i.hidden=!0})}randomSidewalk(){let t=Math.floor(ut(0,qt)),e=Math.floor(ut(0,qt)),i=ei(t,e);return[i.x0+2+Math.random()*(i.x1-i.x0-4),i.z0+2]}placePlayerAt(t,e=0){let i=this.player;i.x=t.x,i.z=t.z,i.y=this.world.groundHeight(i.x,i.z),i.h=e,i.vx=i.vz=i.vy=0,this.rig.yaw=e,i.syncModel()}makeBoat(t,e){let i=new xe,n=new At(new bt(4,1.4,11),new tn({color:"#f4f4f4",shininess:80}));n.position.y=.3;let s=new At(new bt(4.05,.3,11.05),new De({color:"#1d6fd6"}));s.position.y=.2;let o=new At(new bt(3,1.4,4),new tn({color:"#dddddd"}));o.position.set(0,1.6,-.5);let l=new At(new bt(2.8,.7,.1),new tn({color:"#1d2a36",shininess:120}));return l.position.set(0,1.9,1.55),i.add(n,s,o,l),i.position.set(t,fi+.2,e),i.rotation.y=Math.PI/2,this.scene.add(i),this.boat=i,i}setupMenus(){let t=i=>document.getElementById(i),e=!1;try{e=!!localStorage.getItem(bl)}catch{}t("btnContinue").style.display=e?"block":"none",t("btnContinue").onclick=()=>this.begin(!1),t("btnNew").onclick=()=>this.begin(!0),t("btnResume").onclick=()=>this.setPaused(!1),t("btnSave").onclick=()=>{this.save(),t("btnSave").textContent="Saved!",setTimeout(()=>t("btnSave").textContent="Save Game",1200)},t("btnQuit").onclick=()=>location.reload(),t("volume").oninput=i=>this.audio.setVolume(+i.target.value),t("music").oninput=i=>this.audio.musicVolume=+i.target.value,t("sens").oninput=i=>this.rig.sens=+i.target.value,t("invert").onchange=i=>this.rig.invert=i.target.checked,t("quality").value=this.quality,t("quality").onchange=i=>{try{localStorage.setItem("solanoHeat.quality",i.target.value)}catch{}t("qnote").style.display="block"},t("btnTime").onclick=()=>{this.clock=(this.clock+6)%24},t("game").addEventListener("click",()=>{this.started&&!this.paused&&!this.input.locked&&!this.input.lockFailed&&this.input.lock()}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.started&&!this.paused&&!this.input.isTouch&&!this.hud.mapOpen&&!this.hud.shopOpen&&this.setPaused(!0)}),document.addEventListener("pointerlockerror",()=>{this.started&&!this.input.isTouch&&this.hud.help("Mouse capture is blocked here, so <b>hold a mouse button and drag</b> to look around.",6)}),t("mapclose").onclick=()=>this.hud.toggleMap(!1)}begin(t){let e=i=>document.getElementById(i);if(e("title").style.display="none",e("hud").style.display="block",this.audio.init(),!t)this.load();else try{localStorage.removeItem(bl)}catch{}this.started=!0,this.setPaused(!1),this.missions.refreshGivers(),t||this.missions.completed.size===0?setTimeout(()=>{this.hud.subtitle("Port Solano. Sun, sea and a whole lot of trouble.",4),this.hud.help(this.input.isTouch?'Left side: move. Right side: look. Head to the <b style="color:#ffb000">I</b> marker on your map to meet Ines.':'<b>WASD</b> move, <b>Mouse</b> look, <b>Shift</b> sprint, <b>F</b> enter/exit cars, <b>LMB</b> attack, <b>RMB</b> aim, <b>M</b> map.<br>Follow the purple GPS line to the <b style="color:#ffb000">I</b> marker to meet Ines.',12),this.hud.waypoint={x:this.world.locations.ines.x,z:this.world.locations.ines.z}},800):this.hud.help(`Welcome back. ${Ye(this.money)} in the bank.`,4)}setPaused(t){let e=i=>document.getElementById(i);this.paused=t,e("pause").style.display=t&&this.started?"flex":"none",t?(e("stats").innerHTML=`Jobs done: <b>${this.missions.completed.size}/${ll.length}</b><br>Hidden packages: <b>${this.packagesTaken.size}/${this.world.packages.length}</b><br>Unique stunts: <b>${this.stuntsDone.size}/${this.world.stuntJumps.length}</b><br>Kills: <b>${this.stats.kills}</b> &nbsp; Shots fired: <b>${this.stats.shots}</b><br>Helicopters downed: <b>${this.stats.helis||0}</b>`,document.pointerLockElement&&document.exitPointerLock()):this.input.isTouch||this.input.lock(),this.audio.pauseAll(t)}save(){let t=this.player,e={money:this.money,clock:this.clock,completed:[...this.missions.completed],owned:[...t.owned],ammo:t.ammo,clip:t.clip,armor:t.armor,packages:[...this.packagesTaken],stunts:[...this.stuntsDone],stats:this.stats};try{localStorage.setItem(bl,JSON.stringify(e))}catch{}}load(){let t;try{t=JSON.parse(localStorage.getItem(bl))}catch{return}if(!t)return;let e=this.player;this.money=t.money??this.money,this.clock=t.clock??this.clock,this.missions.completed=new Set(t.completed||[]),e.owned=new Set(t.owned||["fist"]),e.ammo=t.ammo||{},e.clip=t.clip||{},e.armor=t.armor||0,this.packagesTaken=new Set(t.packages||[]),this.stuntsDone=new Set(t.stunts||[]),this.stats={...this.stats,...t.stats||{}},this.hud.moneyShown=this.money,this.spawnPackages()}addMoney(t){this.money=Math.max(0,this.money+t)}camShake(t){this.rig.shake=Math.min(1.2,this.rig.shake+t)}noise(t,e,i,n){this.npcs.noise(t,e,i,n)}explosion(t,e,i,n,s,o,l){this.effects.explosion(t,e,i,n),this.audio.explosion({x:t,z:i});let a=this.player,c=Math.hypot((a.vehicle?a.vehicle.x:a.x)-t,(a.vehicle?a.vehicle.z:a.z)-i);this.camShake(jt(1.2-c/60,0,1));let h=n*1.6;for(let f of this.npcs.list){if(f.dead&&f.knocked<=0)continue;let d=f.vehicle?f.vehicle.x:f.x,g=f.vehicle?f.vehicle.z:f.z,x=Math.hypot(d-t,g-i);if(x>h)continue;let m=1-x/h;if(f.vehicle){f.damage(s*m*.5,o,t,i,"explosion");continue}f.damage(s*m,o,t,i,"explosion");let p=(d-t)/(x||1),M=(g-i)/(x||1);f.vx=p*12*m,f.vz=M*12*m,f.vy=6*m+2,f.knocked=1.5}if(!a.dead&&c<h){let f=1-c/h;if(a.vehicle)a.vehicle.damage(s*f*2);else{a.damage(s*f*.6);let d=(a.x-t)/(c||1),g=(a.z-i)/(c||1);a.vx=d*10*f,a.vz=g*10*f,a.vy=5*f,a.knocked=1}}for(let f of this.vehicles){if(f===l)continue;let d=Math.hypot(f.x-t,f.z-i);if(d>h+2)continue;let g=1-d/(h+2);o==="player"&&(f.lastAttacker="player"),f.damage(s*g*3,o);let x=(f.x-t)/(d||1),m=(f.z-i)/(d||1),p=8e3*g/f.spec.mass;f.vx+=x*p,f.vz+=m*p,f.vy+=p*.6,f.y+=.05,f.spin+=ut(-1,1)*g*2,f.type==="police"&&o==="player"&&this.police.crime("copcar",f.x,f.z)}let u=this.police.heli;u&&!u.dead&&Math.hypot(u.x-t,u.y-e,u.z-i)<h*1.5&&u.damage(s*2),o==="player"&&this.police.crime("explode",t,i),this.noise(t,i,80,"explosion")}playerDied(t){let e=this.player;e.dead||(e.dead=!0,e.deathT=0,this.deathKind=t,t==="busted"&&e.vehicle&&e.exitVehicle(!0),this.missions.abort(t==="busted"?"You were arrested":"You died"),t==="busted"?this.hud.msg("ARRESTED","The cops took you in",4,"#4d8dff"):this.hud.msg("FLATLINED","Patched up at Solano General",4,"#ff3b3b"),this.audio.failed(),this.timeScale=.35,this.renderer.domElement.style.filter=t==="busted"?"saturate(0.3) brightness(0.9)":"grayscale(0.85) contrast(1.1)",setTimeout(()=>this.respawn(),4500))}respawn(){let t=this.player,e=this.world.locations,i=this.deathKind==="busted";this.timeScale=1,this.renderer.domElement.style.filter="";let n=Math.min(this.money,i?500:300);this.money-=n,t.dead=!1,t.health=t.maxHealth,t.knocked=0,i&&(t.armor=0),t.m.body.rotation.x=0,t.m.body.position.y=0,this.police.clear(),this.police.heli&&(this.police.heli.remove(),this.police.heli=null),this.placePlayerAt(i?e.police:e.hospital,0),this.hud.help(`${i?"Bail":"Hospital bill"}: ${Ye(n)}`,4)}finale(){let t=e=>document.getElementById(e);setTimeout(()=>{t("credits").style.display="flex",setTimeout(()=>t("credits").style.display="none",11e3)},3500)}onEnterVehicle(t){if(t.isAircraft){this.hud.help(t.spec.kind==="heli"?"<b>Shift</b> climb, <b>Space</b> descend, <b>W/S</b> tilt forward/back, <b>A/D</b> turn. <b>F</b> to jump out.":"<b>Shift</b> throttle up, <b>Space</b> throttle down / brake, <b>A/D</b> roll (steer on the ground), <b>S</b> pull up, <b>W</b> nose down. Take off from the runway. <b>F</b> bails out with a parachute.",9),t.airportSlot&&!t.stolen&&(t.stolen=!0,this.hud.subtitle("Unauthorized aircraft movement on the apron. Security is on the way!",3.5,"Tower"),this.police.setLevel(Math.max(1,this.police.level)));return}t.type==="taxi"&&!this.missions.active?this.hud.help("Press <b>T</b> (or JOB) to start taxi fares.",4):t.type==="police"&&!this.missions.active&&this.hud.help("Press <b>T</b> (or JOB) for vigilante missions, <b>G</b> to toggle the siren.",4);let e=this.audio.currentStation();e&&this.hud.radio(e)}gpsTarget(){let t=this.missions.target();return t||(this.hud.waypoint?{...this.hud.waypoint,color:"#c04dff"}:null)}blips(t=!1){let e=[],i=this.world.locations;for(let n of["ines","dex"])this.missions.giverMarkers[n]&&e.push({x:i[n].x,z:i[n].z,color:"#ffb000",icon:n==="ines"?"I":"D",size:7,edge:!0});if(e.push({x:i.safehouse.x,z:i.safehouse.z,color:"#3ddc84",icon:"H",size:6}),i.airport&&e.push({x:i.airport.x,z:i.airport.z+40,color:"#9fd3ff",icon:"\u2708",size:7,edge:t}),(t||this.police.level===0)&&(e.push({x:i.gunshop.x,z:i.gunshop.z,color:"#e0e0e0",icon:"G",size:6},{x:i.gunshop2.x,z:i.gunshop2.z,color:"#e0e0e0",icon:"G",size:6}),e.push({x:i.hospital.x,z:i.hospital.z,color:"#ff4d6d",icon:"+",size:6},{x:i.police.x,z:i.police.z,color:"#4d8dff",icon:"P",size:6})),e.push({x:i.respray.x,z:i.respray.z,color:"#c77dff",icon:"R",size:6},{x:i.respray2.x,z:i.respray2.z,color:"#c77dff",icon:"R",size:6}),this.hud.waypoint&&e.push({x:this.hud.waypoint.x,z:this.hud.waypoint.z,color:"#c04dff",size:9,edge:!0,shape:"square"}),e.push(...this.missions.blips()),this.police.level>0){let n=Math.floor(this.time*4)%2;for(let s of this.vehicles)s.isPolice&&!s.dead&&e.push({x:s.x,z:s.z,color:n?"#ff3030":"#3060ff",size:7,shape:"square"});for(let s of this.npcs.list)(s.kind==="cop"||s.kind==="swat")&&!s.dead&&!s.vehicle&&e.push({x:s.x,z:s.z,color:"#5fa0ff",size:5});this.police.heli&&!this.police.heli.dead&&e.push({x:this.police.heli.x,z:this.police.heli.z,color:"#ff3030",size:9,icon:"\u271A"})}return e}updateTraffic(t){let e=this.player,i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z,s=this.rig.dir;for(let l=this.vehicles.length-1;l>=0;l--){let a=this.vehicles[l],c=Math.hypot(a.x-i,a.z-n),h=a.persistent||a===e.vehicle||a.isPolice&&this.police.level>0&&c<400,u=c>230||a.parkedSpot&&a.driver==null&&c>160||a.dead&&c>100||a.sinking>6;!h&&u&&(a.driver&&a.driver.npc&&a.driver.remove(),a.remove(),this.vehicles.splice(l,1),a.parkedSpot&&(a.parkedSpot.v=null))}this.trafficT-=t;let o=0;for(let l of this.vehicles)l.ai&&l.ai.kind==="traffic"&&o++;if(this.trafficT<=0&&o<this.maxTraffic){this.trafficT=.25;let l=Math.floor(ut(0,qt+1)),a=Math.floor(ut(0,qt+1)),c=[[1,0],[-1,0],[0,1],[0,-1]].filter(([M,v])=>l+M>=0&&l+M<=qt&&a+v>=0&&a+v<=qt),[h,u]=ke(c),f=Math.abs(Zt(l+h)-Zt(l))+Math.abs(Zt(a+u)-Zt(a)),d=ut(14,f-24),g=Zt(l)+h*d,x=Zt(a)+u*d,m=Math.hypot(g-i,x-n),p=((g-i)*s.x+(x-n)*s.z)/(m||1)>.5;if(m>70&&m<200&&!(p&&m<130)&&this.vehicles.every(v=>Math.abs(v.x-g)+Math.abs(v.z-x)>14)){let v=zd(jy),y=new qi(this,v,g,x,0);Qa.spawnOnRoad(this,y,l,a,h,u,d);let E=this.npcs.spawn(v==="police"?"cop":"civ",y.x,y.z);this.npcs.putInVehicle(E,y),v==="police"&&(y.isPatrol=!0),this.vehicles.push(y)}}if(Math.hypot(i,n-700)>500){for(let l of this.world.planeSlots||[])l.v&&(l.v.dead||l.v.removed)&&l.v!==e.vehicle&&(l.v.removed||(l.v.remove(),this.vehicles.splice(this.vehicles.indexOf(l.v),1)),l.v=null);this.spawnAircraft()}for(let l of this.world.parkedSpots){if(l.v)continue;let a=Math.hypot(l.x-i,l.z-n);if(a<130&&a>50){let c=new qi(this,zd(l.types||[["sedan",30],["compact",25],["suv",15],["muscle",10],["sports",8],["van",6]]),l.x,l.z,l.h+ut(-.03,.03));c.parkedSpot=l,l.v=c,this.vehicles.push(c)}}}updateShops(t){let e=this.player,i=this;for(let n of this.shopMarkers){let s=e.vehicle?e.vehicle.x:e.x,o=e.vehicle?e.vehicle.z:e.z;if(!this.markers.inside(n.mk,s,o)){n.used&&(n.used=!1),n.open&&(n.open=!1,this.hud.hideShop());continue}if(!(n.used||e.dead))if(n.kind==="gun"&&!e.vehicle)n.used=!0,n.open=!0,this.openGunShop(n);else if(n.kind==="respray"&&e.vehicle&&e.vehicle.speed<4){n.used=!0;let a=250;if(this.money<a){this.hud.help(`A respray costs ${Ye(a)}. Come back with some cash.`,3);continue}if(this.police.seen&&this.police.level>0){this.hud.help("Not while they're watching you!",2),n.used=!1;continue}this.addMoney(-a);let c=e.vehicle;c.health=c.maxHealth,c.burnTimer=-1;let h=ke(["#c0392b","#2980b9","#ecf0f1","#16a085","#f39c12","#8e44ad","#111","#e84393","#27ae60"]);for(let u of c.parts.paintMeshes)Array.isArray(u.material)?(u.material=u.material.slice(),u.material[0]=u.material[0].clone(),u.material[0].color.set(h)):(u.material=u.material.clone(),u.material.color.set(h));this.police.clear(),this.audio.cash(),this.hud.msg("FRESH COAT",`New paint, no heat. ${Ye(a)}`,3,"#c77dff")}else n.kind==="save"&&!e.vehicle&&(n.used=!0,e.health=e.maxHealth,this.packagesTaken.size===this.world.packages.length&&(e.armor=100),this.save(),this.hud.msg("GAME SAVED","Rested at your safehouse",2.5,"#3ddc84"),this.audio.pickup())}}openGunShop(t){let e=this.player,i=["pistol","smg","shotgun","rifle","grenade","rpg"],n=()=>[...i.map(l=>{let a=$e[l],c=e.owned.has(l);return{id:l,name:a.name,desc:c?`ammo +${a.ammoPack}`:`with ${a.ammoPack} rounds`,price:c?a.ammoPrice:a.price}}),{id:"armor",name:"Body Armor",desc:e.armor>=100?"full":"absorbs damage",price:500,disabled:e.armor>=100}],s=n(),o=l=>{let a=s[l];if(!(!a||a.disabled)){if(this.money<a.price){this.audio.click(),this.hud.help("You can't afford that.",2);return}this.addMoney(-a.price),a.id==="armor"?e.armor=100:(e.giveWeapon(a.id,$e[a.id].ammoPack),e.weapon=a.id),this.audio.cash(),this.hud.moneyShown=this.money,s.splice(0,s.length,...n())}};this.shopBuy=o,this.hud.showShop("IRON &amp; LEAD",s,o,()=>{t.open=!1,this.hud.hideShop()})}updateStunts(t){let e=this.player.vehicle;if(!e||e.isAircraft){this.stunt=null;return}let i=this.world;if(e.grounded){if(this.stunt&&this.stunt.air>1){let n=Math.hypot(e.x-this.stunt.x,e.z-this.stunt.z),s=this.stunt.ramp,o=s!=null&&!this.stuntsDone.has(s),l=Math.round(n*4+this.stunt.air*60);o&&(l+=500,this.stuntsDone.add(s),this.stats.stunts=this.stuntsDone.size,this.save()),this.addMoney(l),this.hud.msg(o?"UNIQUE STUNT BONUS":"STUNT BONUS",`${Math.round(n)}m, ${this.stunt.air.toFixed(1)}s air  +${Ye(l)}`,2.5,"#3dff8a"),this.audio.cash()}this.stunt=null;for(let n=0;n<i.ramps.length;n++){let s=i.ramps[n],o=e.x-s.x,l=e.z-s.z,a=o*s.dx+l*s.dz,c=-o*s.dz+l*s.dx;a>=0&&a<=s.len+.5&&Math.abs(c)<=s.w/2+.5&&(this.lastRamp={i:n,t:this.time})}}else this.stunt||(this.stunt={x:e.x,z:e.z,air:0,ramp:this.lastRamp&&this.time-this.lastRamp.t<1?this.lastRamp.i:null}),this.stunt.air=e.airTime}onResize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.pipeline.resize(innerWidth,innerHeight)}frame(){let t=performance.now(),e=Math.min(.05,(t-this.last)/1e3)*this.timeScale;this.last=t,this.started&&this.handleGlobalKeys(),!this.paused&&this.started?this.update(e):this.started||this.titleUpdate(e),this.pipeline.render(),this.input.endFrame()}simulate(t,e=1/30){for(let i=0;i<t;i+=e)this.update(e),this.input.endFrame()}titleUpdate(t){this.titleT=(this.titleT||0)+t*.04;let e=260;this.camera.position.set(Math.cos(this.titleT)*e,120,Math.sin(this.titleT)*e),this.camera.lookAt(0,30,0),this.updateDayNight(0),this.world.setNight(this.nightFactor)}handleGlobalKeys(){let t=this.input;if(t.hit("Escape")||t.hit("KeyP"))if(this.hud.mapOpen)this.hud.toggleMap(!1);else if(this.hud.shopOpen){this.hud.hideShop();for(let e of this.shopMarkers)e.open=!1}else this.setPaused(!this.paused);if(t.hit("KeyM")&&!this.paused&&(this.hud.toggleMap(),this.hud.mapOpen&&document.pointerLockElement&&document.exitPointerLock(),!this.hud.mapOpen&&!t.isTouch&&t.lock()),this.hud.shopOpen)for(let e=1;e<=7;e++)t.hit("Digit"+e)&&(this.shopBuy(e-1),this.hud.shopRender());this.checkCheats(t)}checkCheats(t){for(let e of t.pressed){if(!e.startsWith("Key"))continue;this.cheatBuf=((this.cheatBuf||"")+e.slice(3)).slice(-12);let i=this.player,n=o=>this.cheatBuf.endsWith(o),s=null;if(n("GUNSMITH")){for(let o of["pistol","smg","shotgun","rifle","rpg","grenade"])i.giveWeapon(o,$e[o].ammoPack*3);s="All weapons"}else if(n("PATCHUP"))i.health=i.maxHealth,i.armor=100,s="Health and armor";else if(n("COOLDOWN"))this.police.clear(),s="Wanted level cleared";else if(n("MOREHEAT"))this.police.setLevel(this.police.level+1),s="More heat";else if(n("BIGBUCKS"))this.addMoney(25e3),s="+$25,000";else if(n("NITRO")&&!i.vehicle){let o=new qi(this,"sports",i.x+Math.sin(i.h)*5,i.z+Math.cos(i.h)*5,i.h);this.vehicles.push(o),s="Furia GT delivered"}s&&(this.cheatBuf="",this.cheated=!0,this.hud.popup("CHEAT: "+s),this.audio.pickup())}}update(t){this.time+=t;let e=this.input;this.hud.mapOpen&&(e.dx=e.dy=0);let i=this.player;if(this.hud.shopOpen)for(let l=1;l<=7;l++)e.pressed.delete("Digit"+l);i.update(t,e),this.missions.update(t);for(let l of this.vehicles)l.ai&&l.driver!=="player"&&l.ai.update(t);let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,o=[];for(let l of this.vehicles)l.removed||Math.abs(l.x-n)+Math.abs(l.z-s)>320&&!l.persistent||(l.update(t),(l.speed>.05||l.driver||!l.grounded)&&l.collideStatic(),o.push(l));if(Sd(o,this),this.npcs.update(t),this.police.update(t),this.projectiles.update(t),this.pickups.update(t),this.markers.update(t),this.lights.update(t),this.world.update(t),this.fireT=(this.fireT||0)-t,this.fireT<=0&&this.world.fires){this.fireT=.09;let l=this.player;for(let a of this.world.fires)Math.abs(a.x-l.x)<70&&Math.abs(a.z-l.z)<70&&this.effects.fire(a.x+ut(-.2,.2),a.y,a.z+ut(-.2,.2))}this.effects.update(t),this.updateTraffic(t),this.updateShops(t),this.updateStunts(t),this.rig.update(t,e),this.updateDayNight(t),this.weather.update(t),this.hud.update(t),this.audio.update(t),e.hit("Backquote")&&(this.showFps=!this.showFps),this.showFps?(this.fpsAcc=(this.fpsAcc||0)*.95+1/Math.max(t,.001)*.05,document.getElementById("fps").textContent=`${this.fpsAcc.toFixed(0)} fps | ${this.renderer.info.render.calls} calls | ${this.vehicles.length} cars | ${this.npcs.length} peds`):document.getElementById("fps").textContent=""}};function Qy(){try{window.game=new Sl(document.getElementById("app"))}catch(t){console.error(t);let e=document.getElementById("loading");e&&(e.innerHTML='<div style="max-width:420px;text-align:center">Sorry, the game could not start.<br><small>'+(t&&t.message?t.message:t)+"</small><br><br>It needs a browser with WebGL enabled.</div>");return}let r=document.getElementById("loading");r&&r.remove()}requestAnimationFrame(()=>setTimeout(Qy,30));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
