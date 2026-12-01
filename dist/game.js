var Ld=Object.defineProperty;var zd=(r,t,e)=>t in r?Ld(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var be=(r,t,e)=>zd(r,typeof t!="symbol"?t+"":t,e);var Lc="170";var Dd=0,lu=1,kd=2;var Tf=1,zc=2,Mn=3,Hn=0,ri=1,Ue=2,an=0,Ys=1,Ze=2,hu=3,cu=4,Ud=5,ss=100,Nd=101,Bd=102,Fd=103,Od=104,Hd=200,Gd=201,Vd=202,Wd=203,rh=204,oh=205,Xd=206,Yd=207,qd=208,Zd=209,$d=210,Jd=211,Kd=212,jd=213,Qd=214,ah=0,lh=1,hh=2,Js=3,ch=4,uh=5,fh=6,dh=7,Da=0,tp=1,ep=2,On=0,Dc=1,kc=2,Uc=3,ao=4,ip=5,Nc=6,Bc=7;var Af=300,Ks=301,js=302,ph=303,mh=304,ka=306,Qs=1e3,os=1001,gh=1002,Bi=1003,np=1004;var yo=1005;var rn=1006,wl=1007;var as=1008;var En=1009,Rf=1010,Cf=1011,Xr=1012,Fc=1013,ls=1014,on=1015,Fi=1016,Oc=1017,Hc=1018,tr=1020,Pf=35902,If=1021,Lf=1022,Qi=1023,zf=1024,Df=1025,qs=1026,er=1027,Gc=1028,Vc=1029,kf=1030,Wc=1031;var Xc=1033,jo=33776,Qo=33777,ta=33778,ea=33779,xh=35840,vh=35841,yh=35842,_h=35843,Mh=36196,bh=37492,Sh=37496,wh=37808,Eh=37809,Th=37810,Ah=37811,Rh=37812,Ch=37813,Ph=37814,Ih=37815,Lh=37816,zh=37817,Dh=37818,kh=37819,Uh=37820,Nh=37821,ia=36492,Bh=36494,Fh=36495,Uf=36283,Oh=36284,Hh=36285,Gh=36286;var na=2300,Vh=2301,El=2302,uu=2400,fu=2401,du=2402;var sp=3200,rp=3201;var Ua=0,op=1,Bn="",Ie="srgb",hr="srgb-linear",Na="linear",Ee="srgb";var Es=7680;var pu=519,ap=512,lp=513,hp=514,Nf=515,cp=516,up=517,fp=518,dp=519,Wh=35044,cr=35048;var mu="300 es",Sn=2e3,sa=2001,Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gu=1234567,Fr=Math.PI/180,Yr=180/Math.PI;function ln(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function Ke(r,t,e){return Math.max(t,Math.min(e,r))}function Yc(r,t){return(r%t+t)%t}function pp(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function mp(r,t,e){return r!==t?(e-r)/(t-r):0}function Or(r,t,e){return(1-e)*r+e*t}function gp(r,t,e,i){return Or(r,t,1-Math.exp(-e*i))}function xp(r,t=1){return t-Math.abs(Yc(r,t*2)-t)}function vp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function yp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function _p(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Mp(r,t){return r+Math.random()*(t-r)}function bp(r){return r*(.5-Math.random())}function Sp(r){r!==void 0&&(gu=r);let t=gu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wp(r){return r*Fr}function Ep(r){return r*Yr}function Tp(r){return(r&r-1)===0&&r!==0}function Ap(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Rp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Cp(r,t,e,i,n){let s=Math.cos,o=Math.sin,l=s(e/2),a=o(e/2),c=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":r.set(l*h,a*u,a*f,l*c);break;case"YZY":r.set(a*f,l*h,a*u,l*c);break;case"ZXZ":r.set(a*u,a*f,l*h,l*c);break;case"XZX":r.set(l*h,a*g,a*d,l*c);break;case"YXY":r.set(a*d,l*h,a*g,l*c);break;case"ZYZ":r.set(a*g,a*d,l*h,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ji(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Te(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Wn={DEG2RAD:Fr,RAD2DEG:Yr,generateUUID:ln,clamp:Ke,euclideanModulo:Yc,mapLinear:pp,inverseLerp:mp,lerp:Or,damp:gp,pingpong:xp,smoothstep:vp,smootherstep:yp,randInt:_p,randFloat:Mp,randFloatSpread:bp,seededRandom:Sp,degToRad:wp,radToDeg:Ep,isPowerOfTwo:Tp,ceilPowerOfTwo:Ap,floorPowerOfTwo:Rp,setQuaternionFromProperEuler:Cp,normalize:Te,denormalize:ji},ht=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class r{constructor(t,e,i,n,s,o,l,a,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,l,a,c)}set(t,e,i,n,s,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=l,h[3]=e,h[4]=s,h[5]=a,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],l=i[3],a=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=n[0],p=n[3],m=n[6],_=n[1],y=n[4],v=n[7],E=n[2],b=n[5],R=n[8];return s[0]=o*x+l*_+a*E,s[3]=o*p+l*y+a*b,s[6]=o*m+l*v+a*R,s[1]=c*x+h*_+u*E,s[4]=c*p+h*y+u*b,s[7]=c*m+h*v+u*R,s[2]=f*x+d*_+g*E,s[5]=f*p+d*y+g*b,s[8]=f*m+d*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-i*s*h+i*l*a+n*s*c-n*o*a}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*s,d=c*s-o*a,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(l*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*a)*x,t[5]=(n*s-l*e)*x,t[6]=d*x,t[7]=(i*a-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,l){let a=Math.cos(s),c=Math.sin(s);return this.set(i*a,i*c,-i*(a*o+c*l)+o+t,-n*c,n*a,-n*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(Tl.makeScale(t,e)),this}rotate(t){return this.premultiply(Tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new ce;function Bf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ra(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Pp(){let r=ra("canvas");return r.style.display="block",r}var xu={};function Nr(r){r in xu||(xu[r]=!0,console.warn(r))}function Ip(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Lp(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zp(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ye={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(r.r=wn(r.r),r.g=wn(r.g),r.b=wn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(r.r=Zs(r.r),r.g=Zs(r.g),r.b=Zs(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bn?Na:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function wn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Zs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var vu=[.64,.33,.3,.6,.15,.06],yu=[.2126,.7152,.0722],_u=[.3127,.329],Mu=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[hr]:{primaries:vu,whitePoint:_u,transfer:Na,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:yu,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:vu,whitePoint:_u,transfer:Ee,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:yu,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});var Ts,Xh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=ra("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=wn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wn(e[i]/255)*255):e[i]=wn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ln(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,l=n.length;o<l;o++)n[o].isDataTexture?s.push(Al(n[o].image)):s.push(Al(n[o]))}else s=Al(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Al(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kp=0,Ai=class r extends Gn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=os,n=os,s=rn,o=as,l=Qi,a=En,c=r.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ln(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qs:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case gh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qs:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case gh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=Af;Ai.DEFAULT_ANISOTROPY=1;var Re=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],d=a[5],g=a[9],x=a[2],p=a[6],m=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,E=(m+1)/2,b=(h+f)/4,R=(u+x)/4,A=(g+p)/4;return y>v&&y>E?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=b/i,s=R/i):v>E?v<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(v),i=b/n,s=A/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=R/s,n=A/s),this.set(i,n,s,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yh=class extends Gn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ai(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new oa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Yh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},aa=class extends Ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qh=class extends Ai{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,l){let a=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(l===0){t[e+0]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(l===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||a!==f||c!==d||h!==g){let p=1-l,m=a*f+c*d+h*g+u*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let E=Math.sqrt(y),b=Math.atan2(E,m*_);p=Math.sin(p*b)/E,l=Math.sin(l*b)/E}let v=l*_;if(a=a*p+f*v,c=c*p+d*v,h=h*p+g*v,u=u*p+x*v,p===1-l){let E=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=E,c*=E,h*=E,u*=E}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){let l=i[n],a=i[n+1],c=i[n+2],h=i[n+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=l*g+h*u+a*d-c*f,t[e+1]=a*g+h*f+c*u-l*d,t[e+2]=c*g+h*d+l*f-a*u,t[e+3]=h*g-l*u-a*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(i/2),h=l(n/2),u=l(s/2),f=a(i/2),d=a(n/2),g=a(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=i+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-a)*d,this._y=(s-c)*d,this._z=(o-n)*d}else if(i>l&&i>u){let d=2*Math.sqrt(1+i-l-u);this._w=(h-a)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(s+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-i-u);this._w=(s-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+u-i-l);this._w=(o-n)/d,this._x=(s+c)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=i*h+o*l+n*c-s*a,this._y=n*h+o*a+s*l-i*c,this._z=s*h+o*c+i*a-n*l,this._w=o*h-i*l-n*a-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,l=o*t._w+i*t._x+n*t._y+s*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let a=1-l*l;if(a<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,l),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*n-l*i),h=2*(l*e-s*n),u=2*(s*i-o*e);return this.x=e+a*c+o*u-l*h,this.y=i+a*h+l*c-s*u,this.z=n+a*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,l=e.y,a=e.z;return this.x=n*a-s*l,this.y=s*o-i*a,this.z=i*l-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new k,Su=new Ri,Tn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,$i):$i.fromBufferAttribute(s,o),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),Mo.subVectors(this.max,Tr),As.subVectors(t.a,Tr),Rs.subVectors(t.b,Tr),Cs.subVectors(t.c,Tr),Ln.subVectors(Rs,As),zn.subVectors(Cs,Rs),Kn.subVectors(As,Cs);let e=[0,-Ln.z,Ln.y,0,-zn.z,zn.y,0,-Kn.z,Kn.y,Ln.z,0,-Ln.x,zn.z,0,-zn.x,Kn.z,0,-Kn.x,-Ln.y,Ln.x,0,-zn.y,zn.x,0,-Kn.y,Kn.x,0];return!Cl(e,As,Rs,Cs,Mo)||(e=[1,0,0,0,1,0,0,0,1],!Cl(e,As,Rs,Cs,Mo))?!1:(bo.crossVectors(Ln,zn),e=[bo.x,bo.y,bo.z],Cl(e,As,Rs,Cs,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gn=[new k,new k,new k,new k,new k,new k,new k,new k],$i=new k,_o=new Tn,As=new k,Rs=new k,Cs=new k,Ln=new k,zn=new k,Kn=new k,Tr=new k,Mo=new k,bo=new k,jn=new k;function Cl(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){jn.fromArray(r,s);let l=n.x*Math.abs(jn.x)+n.y*Math.abs(jn.y)+n.z*Math.abs(jn.z),a=t.dot(jn),c=e.dot(jn),h=i.dot(jn);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Up=new Tn,Ar=new k,Pl=new k,An=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Up.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ar,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Pl)),this.expandByPoint(Ar.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xn=new k,Il=new k,So=new k,Dn=new k,Ll=new k,wo=new k,zl=new k,qr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Il.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),Dn.copy(this.origin).sub(Il);let s=t.distanceTo(e)*.5,o=-this.direction.dot(So),l=Dn.dot(this.direction),a=-Dn.dot(So),c=Dn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*a-l,f=o*l-a,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=s,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f=-s,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f<=-g?(u=Math.max(0,-(-o*s+l)),f=u>0?-s:Math.min(Math.max(-s,-a),s),d=-u*u+f*(f+2*a)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-a),s),d=f*(f+2*a)+c):(u=Math.max(0,-(o*s+l)),f=u>0?s:Math.min(Math.max(-s,-a),s),d=-u*u+f*(f+2*a)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Il).addScaledVector(So,f),d}intersectSphere(t,e){xn.subVectors(t.center,this.origin);let i=xn.dot(this.direction),n=xn.dot(xn)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),i>a||l>n)||((l>i||i!==i)&&(i=l),(a<n||n!==n)&&(n=a),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,i,n,s){Ll.subVectors(e,t),wo.subVectors(i,t),zl.crossVectors(Ll,wo);let o=this.direction.dot(zl),l;if(o>0){if(n)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Dn.subVectors(this.origin,t);let a=l*this.direction.dot(wo.crossVectors(Dn,wo));if(a<0)return null;let c=l*this.direction.dot(Ll.cross(Dn));if(c<0||a+c>o)return null;let h=-l*Dn.dot(zl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class r{constructor(t,e,i,n,s,o,l,a,c,h,u,f,d,g,x,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,l,a,c,h,u,f,d,g,x,p)}set(t,e,i,n,s,o,l,a,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=o,m[9]=l,m[13]=a,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Ps.setFromMatrixColumn(t,0).length(),s=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=l*h,x=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-l*a,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,d=a*u,g=c*h,x=c*u;e[0]=f+x*l,e[4]=g*l-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=d*l-g,e[6]=x+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,d=a*u,g=c*h,x=c*u;e[0]=f-x*l,e[4]=-o*u,e[8]=g+d*l,e[1]=d+g*l,e[5]=o*h,e[9]=x-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=l*h,x=l*u;e[0]=a*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=a*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,d=o*c,g=l*a,x=l*c;e[0]=a*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*a,d=o*c,g=l*a,x=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=l*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Bp)}lookAt(t,e,i){let n=this.elements;return Ui.subVectors(t,e),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),kn.crossVectors(i,Ui),kn.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),kn.crossVectors(i,Ui)),kn.normalize(),Eo.crossVectors(Ui,kn),n[0]=kn.x,n[4]=Eo.x,n[8]=Ui.x,n[1]=kn.y,n[5]=Eo.y,n[9]=Ui.y,n[2]=kn.z,n[6]=Eo.z,n[10]=Ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],l=i[4],a=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],_=i[3],y=i[7],v=i[11],E=i[15],b=n[0],R=n[4],A=n[8],S=n[12],M=n[1],L=n[5],V=n[9],B=n[13],X=n[2],tt=n[6],K=n[10],ot=n[14],Q=n[3],yt=n[7],wt=n[11],Tt=n[15];return s[0]=o*b+l*M+a*X+c*Q,s[4]=o*R+l*L+a*tt+c*yt,s[8]=o*A+l*V+a*K+c*wt,s[12]=o*S+l*B+a*ot+c*Tt,s[1]=h*b+u*M+f*X+d*Q,s[5]=h*R+u*L+f*tt+d*yt,s[9]=h*A+u*V+f*K+d*wt,s[13]=h*S+u*B+f*ot+d*Tt,s[2]=g*b+x*M+p*X+m*Q,s[6]=g*R+x*L+p*tt+m*yt,s[10]=g*A+x*V+p*K+m*wt,s[14]=g*S+x*B+p*ot+m*Tt,s[3]=_*b+y*M+v*X+E*Q,s[7]=_*R+y*L+v*tt+E*yt,s[11]=_*A+y*V+v*K+E*wt,s[15]=_*S+y*B+v*ot+E*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+s*a*u-n*c*u-s*l*f+i*c*f+n*l*d-i*a*d)+x*(+e*a*d-e*c*f+s*o*f-n*o*d+n*c*h-s*a*h)+p*(+e*c*u-e*l*d-s*o*u+i*o*d+s*l*h-i*c*h)+m*(-n*l*h-e*a*u+e*l*f+n*o*u-i*o*f+i*a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=u*p*c-x*f*c+x*a*d-l*p*d-u*a*m+l*f*m,y=g*f*c-h*p*c-g*a*d+o*p*d+h*a*m-o*f*m,v=h*x*c-g*u*c+g*l*d-o*x*d-h*l*m+o*u*m,E=g*u*a-h*x*a-g*l*f+o*x*f+h*l*p-o*u*p,b=e*_+i*y+n*v+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return t[0]=_*R,t[1]=(x*f*s-u*p*s-x*n*d+i*p*d+u*n*m-i*f*m)*R,t[2]=(l*p*s-x*a*s+x*n*c-i*p*c-l*n*m+i*a*m)*R,t[3]=(u*a*s-l*f*s-u*n*c+i*f*c+l*n*d-i*a*d)*R,t[4]=y*R,t[5]=(h*p*s-g*f*s+g*n*d-e*p*d-h*n*m+e*f*m)*R,t[6]=(g*a*s-o*p*s-g*n*c+e*p*c+o*n*m-e*a*m)*R,t[7]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*d+e*a*d)*R,t[8]=v*R,t[9]=(g*u*s-h*x*s-g*i*d+e*x*d+h*i*m-e*u*m)*R,t[10]=(o*x*s-g*l*s+g*i*c-e*x*c-o*i*m+e*l*m)*R,t[11]=(h*l*s-o*u*s-h*i*c+e*u*c+o*i*d-e*l*d)*R,t[12]=E*R,t[13]=(h*x*n-g*u*n+g*i*f-e*x*f-h*i*p+e*u*p)*R,t[14]=(g*l*n-o*x*n-g*i*a+e*x*a+o*i*p-e*l*p)*R,t[15]=(o*u*n-h*l*n+h*i*a-e*u*a-o*i*f+e*l*f)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,l=t.y,a=t.z,c=s*o,h=s*l;return this.set(c*o+i,c*l-n*a,c*a+n*l,0,c*l+n*a,h*l+i,h*a-n*o,0,c*a-n*l,h*a+n*o,s*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,l=e._z,a=e._w,c=s+s,h=o+o,u=l+l,f=s*c,d=s*h,g=s*u,x=o*h,p=o*u,m=l*u,_=a*c,y=a*h,v=a*u,E=i.x,b=i.y,R=i.z;return n[0]=(1-(x+m))*E,n[1]=(d+v)*E,n[2]=(g-y)*E,n[3]=0,n[4]=(d-v)*b,n[5]=(1-(f+m))*b,n[6]=(p+_)*b,n[7]=0,n[8]=(g+y)*R,n[9]=(p-_)*R,n[10]=(1-(f+x))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Ps.set(n[0],n[1],n[2]).length(),o=Ps.set(n[4],n[5],n[6]).length(),l=Ps.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Ji.copy(this);let c=1/s,h=1/o,u=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,e.setFromRotationMatrix(Ji),i.x=s,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,o,l=Sn){let a=this.elements,c=2*s/(e-t),h=2*s/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),d,g;if(l===Sn)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(l===sa)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=c,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=h,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=g,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,i,n,s,o,l=Sn){let a=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-s),f=(e+t)*c,d=(i+n)*h,g,x;if(l===Sn)g=(o+s)*u,x=-2*u;else if(l===sa)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-f,a[1]=0,a[5]=2*h,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=x,a[14]=-g,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ps=new k,Ji=new ue,Np=new k(0,0,0),Bp=new k(1,1,1),kn=new k,Eo=new k,Ui=new k,wu=new ue,Eu=new Ri,Ci=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],l=n[8],a=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fp=0,Tu=new k,Is=new Ri,vn=new ue,To=new k,Rr=new k,Op=new k,Hp=new Ri,Au=new k(1,0,0),Ru=new k(0,1,0),Cu=new k(0,0,1),Pu={type:"added"},Gp={type:"removed"},Ls={type:"childadded",child:null},Dl={type:"childremoved",child:null},oi=class r extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new k,e=new Ci,i=new Ri,n=new k(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new ce}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?To.copy(t):To.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Rr,To,this.up):vn.lookAt(To,Rr,this.up),this.quaternion.setFromRotationMatrix(vn),n&&(vn.extractRotation(n.matrixWorld),Is.setFromRotationMatrix(vn),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gp),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,Op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];s(t.shapes,u)}else s(t.shapes,a)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(s(t.materials,this.material[a]));n.material=l}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let l=0;l<this.children.length;l++)n.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];n.animations.push(s(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};oi.DEFAULT_UP=new k(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new k,yn=new k,kl=new k,_n=new k,zs=new k,Ds=new k,Iu=new k,Ul=new k,Nl=new k,Bl=new k,Fl=new Re,Ol=new Re,Hl=new Re,Fn=class r{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ki.subVectors(t,e),n.cross(Ki);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ki.subVectors(n,e),yn.subVectors(i,e),kl.subVectors(t,e);let o=Ki.dot(Ki),l=Ki.dot(yn),a=Ki.dot(kl),c=yn.dot(yn),h=yn.dot(kl),u=o*c-l*l;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*a-l*h)*f,g=(o*h-l*a)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,i,n,s,o,l,a){return this.getBarycoord(t,e,i,n,_n)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,_n.x),a.addScaledVector(o,_n.y),a.addScaledVector(l,_n.z),a)}static getInterpolatedAttribute(t,e,i,n,s,o){return Fl.setScalar(0),Ol.setScalar(0),Hl.setScalar(0),Fl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,i),Hl.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Fl,s.x),o.addScaledVector(Ol,s.y),o.addScaledVector(Hl,s.z),o}static isFrontFacing(t,e,i,n){return Ki.subVectors(i,e),yn.subVectors(t,e),Ki.cross(yn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Ki.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,l;zs.subVectors(n,i),Ds.subVectors(s,i),Ul.subVectors(t,i);let a=zs.dot(Ul),c=Ds.dot(Ul);if(a<=0&&c<=0)return e.copy(i);Nl.subVectors(t,n);let h=zs.dot(Nl),u=Ds.dot(Nl);if(h>=0&&u<=h)return e.copy(n);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0)return o=a/(a-h),e.copy(i).addScaledVector(zs,o);Bl.subVectors(t,s);let d=zs.dot(Bl),g=Ds.dot(Bl);if(g>=0&&d<=g)return e.copy(s);let x=d*c-a*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(i).addScaledVector(Ds,l);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Iu.subVectors(s,n),l=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(Iu,l);let m=1/(p+x+f);return o=x*m,l=f*m,e.copy(i).addScaledVector(zs,o).addScaledVector(Ds,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Gl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var St=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ye.workingColorSpace){if(t=Yc(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Gl(o,s,t+1/3),this.g=Gl(o,s,t),this.b=Gl(o,s,t-1/3)}return ye.toWorkingColorSpace(this,n),this}setStyle(t,e=Ie){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],l=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let i=Ff[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ye.fromWorkingColorSpace(pi.copy(this),t),Math.round(Ke(pi.r*255,0,255))*65536+Math.round(Ke(pi.g*255,0,255))*256+Math.round(Ke(pi.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(pi.copy(this),e);let i=pi.r,n=pi.g,s=pi.b,o=Math.max(i,n,s),l=Math.min(i,n,s),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case i:a=(n-s)/u+(n<s?6:0);break;case n:a=(s-i)/u+2;break;case s:a=(i-n)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(pi.copy(this),e),t.r=pi.r,t.g=pi.g,t.b=pi.b,t}getStyle(t=Ie){ye.fromWorkingColorSpace(pi.copy(this),t);let e=pi.r,i=pi.g,n=pi.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Ao);let i=Or(Un.h,Ao.h,e),n=Or(Un.s,Ao.s,e),s=Or(Un.l,Ao.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new St;St.NAMES=Ff;var Vp=0,Vi=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ln(),this.name="",this.blending=Ys,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=oh,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rh&&(i.blendSrc=this.blendSrc),this.blendDst!==oh&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let l in s){let a=s[l];delete a.metadata,o.push(a)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},le=class extends Vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new k,Ro=new ht,Se=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wh,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wh&&(t.usage=this.usage),t}};var ha=class extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ca=class extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}},Wp=0,Gi=new ue,Vl=new oi,ks=new k,Ni=new Tn,Cr=new Tn,si=new k,pe=class r extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?ca:ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ce().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{for(let i=0,n=e.count;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ni.setFromBufferAttribute(s),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];Cr.setFromBufferAttribute(l),this.morphTargetsRelative?(si.addVectors(Ni.min,Cr.min),Ni.expandByPoint(si),si.addVectors(Ni.max,Cr.max),Ni.expandByPoint(si)):(Ni.expandByPoint(Cr.min),Ni.expandByPoint(Cr.max))}Ni.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)si.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(si));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)si.fromBufferAttribute(l,c),a&&(ks.fromBufferAttribute(t,c),si.add(ks)),n=Math.max(n,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),l=[],a=[];for(let A=0;A<i.count;A++)l[A]=new k,a[A]=new k;let c=new k,h=new k,u=new k,f=new ht,d=new ht,g=new ht,x=new k,p=new k;function m(A,S,M){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),l[A].add(x),l[S].add(x),l[M].add(x),a[A].add(p),a[S].add(p),a[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,S=_.length;A<S;++A){let M=_[A],L=M.start,V=M.count;for(let B=L,X=L+V;B<X;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new k,v=new k,E=new k,b=new k;function R(A){E.fromBufferAttribute(n,A),b.copy(E);let S=l[A];y.copy(S),y.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(b,S);let L=v.dot(a[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,L)}for(let A=0,S=_.length;A<S;++A){let M=_[A],L=M.start,V=M.count;for(let B=L,X=L+V;B<X;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new k,s=new k,o=new k,l=new k,a=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),l.fromBufferAttribute(i,g),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),l.add(h),a.add(h),c.add(h),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),d=0,g=0;for(let x=0,p=a.length;x<p;x++){l.isInterleavedBufferAttribute?d=a[x]*l.data.stride+l.offset:d=a[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Se(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let l in n){let a=n[l],c=t(a,i);e.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let a=[],c=s[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);a.push(d)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let c=i[a];t.data.attributes[a]=c.toJSON(t.data)}let n={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[a]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lu=new ue,Qn=new qr,Co=new An,zu=new k,Po=new k,Io=new k,Lo=new k,Wl=new k,zo=new k,Du=new k,Do=new k,At=class extends oi{constructor(t=new pe,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let l=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let l=this.morphTargetInfluences;if(s&&l){zo.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let h=l[a],u=s[a];h!==0&&(Wl.fromBufferAttribute(u,t),o?zo.addScaledVector(Wl,h):zo.addScaledVector(Wl.sub(e),h))}e.add(zo)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(s),Qn.copy(t.ray).recast(t.near),!(Co.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Co,zu)===null||Qn.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Lu.copy(s).invert(),Qn.copy(t.ray).applyMatrix4(Lu),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,l=s.index,a=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){let b=l.getX(v),R=l.getX(v+1),A=l.getX(v+2);n=ko(this,m,t,i,c,h,u,b,R,A),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=l.getX(p),y=l.getX(p+1),v=l.getX(p+2);n=ko(this,o,t,i,c,h,u,_,y,v),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){let b=v,R=v+1,A=v+2;n=ko(this,m,t,i,c,h,u,b,R,A),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,y=p+1,v=p+2;n=ko(this,o,t,i,c,h,u,_,y,v),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Xp(r,t,e,i,n,s,o,l){let a;if(t.side===ri?a=i.intersectTriangle(o,s,n,!0,l):a=i.intersectTriangle(n,s,o,t.side===Hn,l),a===null)return null;Do.copy(l),Do.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:r}}function ko(r,t,e,i,n,s,o,l,a,c){r.getVertexPosition(l,Po),r.getVertexPosition(a,Io),r.getVertexPosition(c,Lo);let h=Xp(r,t,e,i,Po,Io,Lo,Du);if(h){let u=new k;Fn.getBarycoord(Du,Po,Io,Lo,u),n&&(h.uv=Fn.getInterpolatedAttribute(n,l,a,c,u,new ht)),s&&(h.uv1=Fn.getInterpolatedAttribute(s,l,a,c,u,new ht)),o&&(h.normal=Fn.getInterpolatedAttribute(o,l,a,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new k,materialIndex:0};Fn.getNormal(Po,Io,Lo,f.normal),h.face=f,h.barycoord=u}return h}var bt=class r extends pe{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let l=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(x,p,m,_,y,v,E,b,R,A,S){let M=v/R,L=E/A,V=v/2,B=E/2,X=b/2,tt=R+1,K=A+1,ot=0,Q=0,yt=new k;for(let wt=0;wt<K;wt++){let Tt=wt*L-B;for(let Vt=0;Vt<tt;Vt++){let me=Vt*M-V;yt[x]=me*_,yt[p]=Tt*y,yt[m]=X,c.push(yt.x,yt.y,yt.z),yt[x]=0,yt[p]=0,yt[m]=b>0?1:-1,h.push(yt.x,yt.y,yt.z),u.push(Vt/R),u.push(1-wt/A),ot+=1}}for(let wt=0;wt<A;wt++)for(let Tt=0;Tt<R;Tt++){let Vt=f+Tt+tt*wt,me=f+Tt+tt*(wt+1),st=f+(Tt+1)+tt*(wt+1),xt=f+(Tt+1)+tt*wt;a.push(Vt,me,xt),a.push(me,st,xt),Q+=6}l.addGroup(d,Q,S),d+=Q,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function _i(r){let t={};for(let e=0;e<r.length;e++){let i=ir(r[e]);for(let n in i)t[n]=i[n]}return t}function Yp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Of(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var hn={clone:ir,merge:_i},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends Vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ua=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Sn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new k,ku=new ht,Uu=new ht,mi=class extends ua{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Uu),e.subVectors(Uu,ku)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/a,e-=o.offsetY*i/c,n*=o.width/a,i*=o.height/c}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Ns=1,Zh=class extends oi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new mi(Us,Ns,t,e);n.layers=this.layers,this.add(n);let s=new mi(Us,Ns,t,e);s.layers=this.layers,this.add(s);let o=new mi(Us,Ns,t,e);o.layers=this.layers,this.add(o);let l=new mi(Us,Ns,t,e);l.layers=this.layers,this.add(l);let a=new mi(Us,Ns,t,e);a.layers=this.layers,this.add(a);let c=new mi(Us,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,l,a]=e;for(let c of e)this.remove(c);if(t===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,l),t.setRenderTarget(i,3,n),t.render(e,a),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fa=class extends Ai{constructor(t,e,i,n,s,o,l,a,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ks,super(t,e,i,n,s,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$h=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new fa(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new bt(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:an});s.uniforms.tEquirect.value=e;let o=new At(n,s),l=e.minFilter;return e.minFilter===as&&(e.minFilter=rn),new Zh(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}},Xl=new k,$p=new k,Jp=new ce,bn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Xl.subVectors(i,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Xl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jp.getNormalMatrix(t),n=this.coplanarPoint(Xl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new An,Uo=new k,Zr=class{constructor(t=new bn,e=new bn,i=new bn,n=new bn,s=new bn,o=new bn){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(n),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Sn){let i=this.planes,n=t.elements,s=n[0],o=n[1],l=n[2],a=n[3],c=n[4],h=n[5],u=n[6],f=n[7],d=n[8],g=n[9],x=n[10],p=n[11],m=n[12],_=n[13],y=n[14],v=n[15];if(i[0].setComponents(a-s,f-c,p-d,v-m).normalize(),i[1].setComponents(a+s,f+c,p+d,v+m).normalize(),i[2].setComponents(a+o,f+h,p+g,v+_).normalize(),i[3].setComponents(a-o,f-h,p-g,v-_).normalize(),i[4].setComponents(a-l,f-u,p-x,v-y).normalize(),e===Sn)i[5].setComponents(a+l,f+u,p+x,v+y).normalize();else if(e===sa)i[5].setComponents(l,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Uo.x=n.normal.x>0?t.max.x:t.min.x,Uo.y=n.normal.y>0?t.max.y:t.min.y,Uo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hf(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Kp(r){let t=new WeakMap;function e(l,a){let c=l.array,h=l.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(a,f),r.bufferData(a,c,h),l.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,a,c){let h=a.array,u=a.updateRanges;if(r.bindBuffer(c,l),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}a.clearUpdateRanges()}a.onUploadCallback()}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(r.deleteBuffer(a.buffer),t.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,a),c.version=l.version}}return{get:n,remove:s,update:o}}var je=class r extends pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,l=Math.floor(i),a=Math.floor(n),c=l+1,h=a+1,u=t/l,f=e/a,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let y=0;y<c;y++){let v=y*u-s;g.push(v,-_,0),x.push(0,0,1),p.push(y/l),p.push(1-m/a)}}for(let m=0;m<a;m++)for(let _=0;_<l;_++){let y=_+c*m,v=_+c*(m+1),E=_+1+c*(m+1),b=_+1+c*m;d.push(y,v,b),d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,um=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mm=`#define PI 3.141592653589793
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
} // validated`,bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Jm=`struct PhysicalMaterial {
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
}`,Km=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j0=`uniform sampler2D t2D;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,xg=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:jp,alphahash_pars_fragment:Qp,alphamap_fragment:tm,alphamap_pars_fragment:em,alphatest_fragment:im,alphatest_pars_fragment:nm,aomap_fragment:sm,aomap_pars_fragment:rm,batching_pars_vertex:om,batching_vertex:am,begin_vertex:lm,beginnormal_vertex:hm,bsdfs:cm,iridescence_fragment:um,bumpmap_pars_fragment:fm,clipping_planes_fragment:dm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:xm,color_pars_fragment:vm,color_pars_vertex:ym,color_vertex:_m,common:Mm,cube_uv_reflection_fragment:bm,defaultnormal_vertex:Sm,displacementmap_pars_vertex:wm,displacementmap_vertex:Em,emissivemap_fragment:Tm,emissivemap_pars_fragment:Am,colorspace_fragment:Rm,colorspace_pars_fragment:Cm,envmap_fragment:Pm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Lm,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Wm,envmap_vertex:Dm,fog_vertex:km,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:Bm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Vm,lights_toon_fragment:Xm,lights_toon_pars_fragment:Ym,lights_phong_fragment:qm,lights_phong_pars_fragment:Zm,lights_physical_fragment:$m,lights_physical_pars_fragment:Jm,lights_fragment_begin:Km,lights_fragment_maps:jm,lights_fragment_end:Qm,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:n0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:o0,map_particle_pars_fragment:a0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:h0,morphinstance_vertex:c0,morphcolor_vertex:u0,morphnormal_vertex:f0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:x0,normal_pars_vertex:v0,normal_vertex:y0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:w0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:D0,shadowmap_vertex:k0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:B0,skinning_vertex:F0,skinnormal_vertex:O0,specularmap_fragment:H0,specularmap_pars_fragment:G0,tonemapping_fragment:V0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:Y0,uv_pars_fragment:q0,uv_pars_vertex:Z0,uv_vertex:$0,worldpos_vertex:J0,background_vert:K0,background_frag:j0,backgroundCube_vert:Q0,backgroundCube_frag:tg,cube_vert:eg,cube_frag:ig,depth_vert:ng,depth_frag:sg,distanceRGBA_vert:rg,distanceRGBA_frag:og,equirect_vert:ag,equirect_frag:lg,linedashed_vert:hg,linedashed_frag:cg,meshbasic_vert:ug,meshbasic_frag:fg,meshlambert_vert:dg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:xg,meshnormal_frag:vg,meshphong_vert:yg,meshphong_frag:_g,meshphysical_vert:Mg,meshphysical_frag:bg,meshtoon_vert:Sg,meshtoon_frag:wg,points_vert:Eg,points_frag:Tg,shadow_vert:Ag,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Pg},It={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},sn={basic:{uniforms:_i([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:_i([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new St(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:_i([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:_i([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:_i([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new St(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:_i([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:_i([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:_i([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:_i([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:_i([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:_i([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:_i([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:_i([It.lights,It.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};sn.physical={uniforms:_i([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var No={r:0,b:0,g:0},es=new Ci,Ig=new ue;function Lg(r,t,e,i,n,s,o){let l=new St(0),a=s===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,v=g(_);v===null?m(l,a):v&&v.isColor&&(m(v,1),y=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(_,y){let v=g(y);v&&(v.isCubeTexture||v.mapping===ka)?(h===void 0&&(h=new At(new bt(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:ir(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),es.copy(y.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(es)),h.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ee,(u!==v||f!==v.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new At(new je(2,2),new We({name:"BackgroundMaterial",uniforms:ir(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ee,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(No,Of(r)),i.buffers.color.setClear(No.r,No.g,No.b,y,o)}return{getClearColor:function(){return l},setClearColor:function(_,y=1){l.set(_),a=y,m(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(l,a)},render:x,addToRenderList:p}}function zg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,o=!1;function l(M,L,V,B,X){let tt=!1,K=u(B,V,L);s!==K&&(s=K,c(s.object)),tt=d(M,B,V,X),tt&&g(M,B,V,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,v(M,L,V,B),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function a(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,L,V){let B=V.wireframe===!0,X=i[M.id];X===void 0&&(X={},i[M.id]=X);let tt=X[L.id];tt===void 0&&(tt={},X[L.id]=tt);let K=tt[B];return K===void 0&&(K=f(a()),tt[B]=K),K}function f(M){let L=[],V=[],B=[];for(let X=0;X<e;X++)L[X]=0,V[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,L,V,B){let X=s.attributes,tt=L.attributes,K=0,ot=V.getAttributes();for(let Q in ot)if(ot[Q].location>=0){let wt=X[Q],Tt=tt[Q];if(Tt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor)),wt===void 0||wt.attribute!==Tt||Tt&&wt.data!==Tt.data)return!0;K++}return s.attributesNum!==K||s.index!==B}function g(M,L,V,B){let X={},tt=L.attributes,K=0,ot=V.getAttributes();for(let Q in ot)if(ot[Q].location>=0){let wt=tt[Q];wt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor));let Tt={};Tt.attribute=wt,wt&&wt.data&&(Tt.data=wt.data),X[Q]=Tt,K++}s.attributes=X,s.attributesNum=K,s.index=B}function x(){let M=s.newAttributes;for(let L=0,V=M.length;L<V;L++)M[L]=0}function p(M){m(M,0)}function m(M,L){let V=s.newAttributes,B=s.enabledAttributes,X=s.attributeDivisors;V[M]=1,B[M]===0&&(r.enableVertexAttribArray(M),B[M]=1),X[M]!==L&&(r.vertexAttribDivisor(M,L),X[M]=L)}function _(){let M=s.newAttributes,L=s.enabledAttributes;for(let V=0,B=L.length;V<B;V++)L[V]!==M[V]&&(r.disableVertexAttribArray(V),L[V]=0)}function y(M,L,V,B,X,tt,K){K===!0?r.vertexAttribIPointer(M,L,V,X,tt):r.vertexAttribPointer(M,L,V,B,X,tt)}function v(M,L,V,B){x();let X=B.attributes,tt=V.getAttributes(),K=L.defaultAttributeValues;for(let ot in tt){let Q=tt[ot];if(Q.location>=0){let yt=X[ot];if(yt===void 0&&(ot==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),ot==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),yt!==void 0){let wt=yt.normalized,Tt=yt.itemSize,Vt=t.get(yt);if(Vt===void 0)continue;let me=Vt.buffer,st=Vt.type,xt=Vt.bytesPerElement,Nt=st===r.INT||st===r.UNSIGNED_INT||yt.gpuType===Fc;if(yt.isInterleavedBufferAttribute){let mt=yt.data,Yt=mt.stride,ie=yt.offset;if(mt.isInstancedInterleavedBuffer){for(let Qt=0;Qt<Q.locationSize;Qt++)m(Q.location+Qt,mt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Qt=0;Qt<Q.locationSize;Qt++)p(Q.location+Qt);r.bindBuffer(r.ARRAY_BUFFER,me);for(let Qt=0;Qt<Q.locationSize;Qt++)y(Q.location+Qt,Tt/Q.locationSize,st,wt,Yt*xt,(ie+Tt/Q.locationSize*Qt)*xt,Nt)}else{if(yt.isInstancedBufferAttribute){for(let mt=0;mt<Q.locationSize;mt++)m(Q.location+mt,yt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let mt=0;mt<Q.locationSize;mt++)p(Q.location+mt);r.bindBuffer(r.ARRAY_BUFFER,me);for(let mt=0;mt<Q.locationSize;mt++)y(Q.location+mt,Tt/Q.locationSize,st,wt,Tt*xt,Tt/Q.locationSize*mt*xt,Nt)}}else if(K!==void 0){let wt=K[ot];if(wt!==void 0)switch(wt.length){case 2:r.vertexAttrib2fv(Q.location,wt);break;case 3:r.vertexAttrib3fv(Q.location,wt);break;case 4:r.vertexAttrib4fv(Q.location,wt);break;default:r.vertexAttrib1fv(Q.location,wt)}}}}_()}function E(){A();for(let M in i){let L=i[M];for(let V in L){let B=L[V];for(let X in B)h(B[X].object),delete B[X];delete L[V]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let V in L){let B=L[V];for(let X in B)h(B[X].object),delete B[X];delete L[V]}delete i[M.id]}function R(M){for(let L in i){let V=i[L];if(V[M.id]===void 0)continue;let B=V[M.id];for(let X in B)h(B[X].object),delete B[X];delete V[M.id]}}function A(){S(),o=!0,s!==n&&(s=n,c(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:l,reset:A,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Dg(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function l(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function a(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function kg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==Qi&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(R){let A=R===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==En&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==on&&!A)}function a(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:b}}function Ug(r){let t=this,e=null,i=0,n=!1,s=!1,o=new bn,l=new ce,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=r.get(u);if(!n||g===null||g.length===0||s&&!p)s?h(null):c();else{let _=s?0:i,y=_*4,v=m.clippingState||null;a.value=v,v=h(g,f,y,d);for(let E=0;E!==y;++E)v[E]=e[E];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=a.value,g!==!0||p===null){let m=d+x*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,l),o.normal.toArray(p,v),p[v+3]=o.constant}a.value=p,a.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Ng(r){let t=new WeakMap;function e(o,l){return l===ph?o.mapping=Ks:l===mh&&(o.mapping=js),o}function i(o){if(o&&o.isTexture){let l=o.mapping;if(l===ph||l===mh)if(t.has(o)){let a=t.get(o).texture;return e(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let c=new $h(a.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let l=o.target;l.removeEventListener("dispose",n);let a=t.get(l);a!==void 0&&(t.delete(l),a.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var nr=class extends ua{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,l=n+e,a=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,Nu=[.125,.215,.35,.446,.526,.582],rs=20,Yl=new nr,Bu=new St,ql=null,Zl=0,$l=0,Jl=!1,ns=(1+Math.sqrt(5))/2,Bs=1/ns,Fu=[new k(-ns,Bs,0),new k(ns,Bs,0),new k(-Bs,0,ns),new k(Bs,0,ns),new k(0,ns,-Bs),new k(0,ns,Bs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],sr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){ql=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ql,Zl,$l),this._renderer.xr.enabled=Jl,t.scissorTest=!1,Bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ql=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Fi,format:Qi,colorSpace:hr,depthBuffer:!1},n=Ou(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(s)),this._blurMaterial=Fg(s,t,e)}return n}_compileMaterial(t){let e=new At(this._lodPlanes[0],t);this._renderer.compile(e,Yl)}_sceneToCubeUV(t,e,i,n){let l=new mi(90,1,e,i),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Bu),h.toneMapping=On,h.autoClear=!1;let d=new le({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),g=new At(new bt,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(Bu),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(l.up.set(0,a[m],0),l.lookAt(c[m],0,0)):_===1?(l.up.set(0,0,a[m]),l.lookAt(0,c[m],0)):(l.up.set(0,a[m],0),l.lookAt(0,0,c[m]));let y=this._cubeSize;Bo(n,_*y,m>2?y:0,y,y),h.setRenderTarget(n),x&&h.render(g,l),h.render(t,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Ks||t.mapping===js;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let s=n?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=t;let a=this._cubeSize;Bo(e,0,0,3*a,2*a),i.setRenderTarget(e),i.render(o,Yl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=Fu[(n-s-1)%Fu.length];this._blur(t,s-1,s,o,l)}e.autoClear=i}_blur(t,e,i,n,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,l){let a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new At(this._lodPlanes[n],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*rs-1),x=s/g,p=isFinite(s)?1+Math.floor(h*x):rs;p>rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rs}`);let m=[],_=0;for(let R=0;R<rs;++R){let A=R/x,S=Math.exp(-A*A/2);m.push(S),R===0?_+=S:R<p&&(_+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let v=this._sizeLods[n],E=3*v*(n>y-Ws?n-y+Ws:0),b=4*(this._cubeSize-v);Bo(e,E,b,3*v,2*v),a.setRenderTarget(e),a.render(u,Yl)}};function Bg(r){let t=[],e=[],i=[],n=r,s=r-Ws+1+Nu.length;for(let o=0;o<s;o++){let l=Math.pow(2,n);e.push(l);let a=1/l;o>r-Ws?a=Nu[o-r+Ws-1]:o===0&&(a=0),i.push(a);let c=1/(l-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*d),y=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let b=0;b<d;b++){let R=b%3*2/3-1,A=b>2?0:-1,S=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];_.set(S,x*g*b),y.set(f,p*g*b);let M=[b,b,b,b,b,b];v.set(M,m*g*b)}let E=new pe;E.setAttribute("position",new Se(_,x)),E.setAttribute("uv",new Se(y,p)),E.setAttribute("faceIndex",new Se(v,m)),t.push(E),n>Ws&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ou(r,t,e){let i=new hi(r,t,e);return i.texture.mapping=ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bo(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Fg(r,t,e){let i=new Float32Array(rs),n=new k(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:qc(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function Hu(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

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
		`,blending:an,depthTest:!1,depthWrite:!1})}function Gu(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:an,depthTest:!1,depthWrite:!1})}function qc(){return`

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
	`}function Og(r){let t=new WeakMap,e=null;function i(l){if(l&&l.isTexture){let a=l.mapping,c=a===ph||a===mh,h=a===Ks||a===js;if(c||h){let u=t.get(l),f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return e===null&&(e=new sr(r)),u=c?e.fromEquirectangular(l,u):e.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),u.texture;if(u!==void 0)return u.texture;{let d=l.image;return c&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new sr(r)),u=c?e.fromEquirectangular(l):e.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),l.addEventListener("dispose",s),u.texture):null}}}return l}function n(l){let a=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&a++;return a===c}function s(l){let a=l.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Hg(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Gg(r,t,e,i){let n={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}f.removeEventListener("dispose",o),delete n[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function a(u){let f=u.attributes;for(let g in f)t.update(f[g],r.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],r.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let E=_[y+0],b=_[y+1],R=_[y+2];f.push(E,b,b,R,R,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let E=y+0,b=y+1,R=y+2;f.push(E,b,b,R,R,E)}}else return;let p=new(Bf(f)?ca:ha)(f,1);p.version=x;let m=s.get(u);m&&t.remove(m),s.set(u,p)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:l,update:a,getWireframeAttribute:h}}function Vg(r,t,e){let i;function n(f){i=f}let s,o;function l(f){s=f.type,o=f.bytesPerElement}function a(f,d){r.drawElements(i,d,s,f*o),e.update(d,i,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,i,1)}function u(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=d[_]*x[_];e.update(m,i,1)}}this.setMode=n,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=l*(s/3);break;case r.LINES:e.lines+=l*(s/2);break;case r.LINE_STRIP:e.lines+=l*(s-1);break;case r.LINE_LOOP:e.lines+=l*s;break;case r.POINTS:e.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Xg(r,t,e){let i=new WeakMap,n=new Re;function s(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(l);if(f===void 0||f.count!==u){let S=function(){R.dispose(),i.delete(l),l.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=l.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*E*4*u),R=new aa(b,v,E,u);R.type=on,R.needsUpdate=!0;let A=y*4;for(let M=0;M<u;M++){let L=p[M],V=m[M],B=_[M],X=v*E*4*M;for(let tt=0;tt<L.count;tt++){let K=tt*A;d===!0&&(n.fromBufferAttribute(L,tt),b[X+K+0]=n.x,b[X+K+1]=n.y,b[X+K+2]=n.z,b[X+K+3]=0),g===!0&&(n.fromBufferAttribute(V,tt),b[X+K+4]=n.x,b[X+K+5]=n.y,b[X+K+6]=n.z,b[X+K+7]=0),x===!0&&(n.fromBufferAttribute(B,tt),b[X+K+8]=n.x,b[X+K+9]=n.y,b[X+K+10]=n.z,b[X+K+11]=B.itemSize===4?n.w:1)}}f={count:u,texture:R,size:new ht(v,E)},i.set(l,f),l.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(r,"morphTargetBaseInfluence",g),a.getUniforms().setValue(r,"morphTargetInfluences",c)}a.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Yg(r,t,e,i){let n=new WeakMap;function s(a){let c=i.render.frame,h=a.geometry,u=t.get(a,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),n.get(a)!==c&&(e.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,c))),a.isSkinnedMesh){let f=a.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return u}function o(){n=new WeakMap}function l(a){let c=a.target;c.removeEventListener("dispose",l),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var da=class extends Ai{constructor(t,e,i,n,s,o,l,a,c,h=qs){if(h!==qs&&h!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qs&&(i=ls),i===void 0&&h===er&&(i=tr),super(null,n,s,o,l,a,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=l!==void 0?l:Bi,this.minFilter=a!==void 0?a:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gf=new Ai,Vu=new da(1,1),Vf=new aa,Wf=new qh,Xf=new fa,Wu=[],Xu=[],Yu=new Float32Array(16),qu=new Float32Array(9),Zu=new Float32Array(4);function ur(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Wu[n];if(s===void 0&&(s=new Float32Array(n),Wu[n]=s),t!==0){i.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,r[o].toArray(s,l)}return s}function Qe(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ti(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Ba(r,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function qg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Zg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2fv(this.addr,t),ti(e,t)}}function $g(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;r.uniform3fv(this.addr,t),ti(e,t)}}function Jg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4fv(this.addr,t),ti(e,t)}}function Kg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Zu.set(i),r.uniformMatrix2fv(this.addr,!1,Zu),ti(e,i)}}function jg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;qu.set(i),r.uniformMatrix3fv(this.addr,!1,qu),ti(e,i)}}function Qg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Yu.set(i),r.uniformMatrix4fv(this.addr,!1,Yu),ti(e,i)}}function tx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function ex(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2iv(this.addr,t),ti(e,t)}}function ix(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;r.uniform3iv(this.addr,t),ti(e,t)}}function nx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4iv(this.addr,t),ti(e,t)}}function sx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;r.uniform2uiv(this.addr,t),ti(e,t)}}function ox(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;r.uniform3uiv(this.addr,t),ti(e,t)}}function ax(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;r.uniform4uiv(this.addr,t),ti(e,t)}}function lx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Vu.compareFunction=Nf,s=Vu):s=Gf,e.setTexture2D(t||s,n)}function hx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Wf,n)}function cx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Xf,n)}function ux(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Vf,n)}function fx(r){switch(r){case 5126:return qg;case 35664:return Zg;case 35665:return $g;case 35666:return Jg;case 35674:return Kg;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return ix;case 35669:case 35673:return nx;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return ux}}function dx(r,t){r.uniform1fv(this.addr,t)}function px(r,t){let e=ur(t,this.size,2);r.uniform2fv(this.addr,e)}function mx(r,t){let e=ur(t,this.size,3);r.uniform3fv(this.addr,e)}function gx(r,t){let e=ur(t,this.size,4);r.uniform4fv(this.addr,e)}function xx(r,t){let e=ur(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function vx(r,t){let e=ur(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function yx(r,t){let e=ur(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function _x(r,t){r.uniform1iv(this.addr,t)}function Mx(r,t){r.uniform2iv(this.addr,t)}function bx(r,t){r.uniform3iv(this.addr,t)}function Sx(r,t){r.uniform4iv(this.addr,t)}function wx(r,t){r.uniform1uiv(this.addr,t)}function Ex(r,t){r.uniform2uiv(this.addr,t)}function Tx(r,t){r.uniform3uiv(this.addr,t)}function Ax(r,t){r.uniform4uiv(this.addr,t)}function Rx(r,t,e){let i=this.cache,n=t.length,s=Ba(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),ti(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Gf,s[o])}function Cx(r,t,e){let i=this.cache,n=t.length,s=Ba(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),ti(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Wf,s[o])}function Px(r,t,e){let i=this.cache,n=t.length,s=Ba(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),ti(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Xf,s[o])}function Ix(r,t,e){let i=this.cache,n=t.length,s=Ba(e,n);Qe(i,s)||(r.uniform1iv(this.addr,s),ti(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Vf,s[o])}function Lx(r){switch(r){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return vx;case 35676:return yx;case 5124:case 35670:return _x;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}var Jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fx(e.type)}},Kh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lx(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let l=n[s];l.setValue(t,e[l.id],i)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function $u(r,t){r.seq.push(t),r.map[t.id]=t}function zx(r,t,e){let i=r.name,n=i.length;for(Kl.lastIndex=0;;){let s=Kl.exec(i),o=Kl.lastIndex,l=s[1],a=s[2]==="]",c=s[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===n){$u(e,c===void 0?new Jh(l,r,t):new Kh(l,r,t));break}else{let u=e.map[l];u===void 0&&(u=new jh(l),$u(e,u)),e=u}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);zx(s,o,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let l=e[s],a=i[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Ju(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Dx=37297,kx=0;function Ux(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let l=o+1;i.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return i.join(`
`)}var Ku=new ce;function Nx(r){ye._getMatrix(Ku,ye.workingColorSpace,r);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(r)){case Na:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ju(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+Ux(r.getShaderSource(t),o)}else return n}function Bx(r,t){let e=Nx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fx(r,t){let e;switch(t){case Dc:e="Linear";break;case kc:e="Reinhard";break;case Uc:e="Cineon";break;case ao:e="ACESFilmic";break;case Nc:e="AgX";break;case Bc:e="Neutral";break;case ip:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new k;function Ox(){ye.getLuminanceCoefficients(Fo);let r=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Gx(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vx(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,l=1;s.type===r.FLOAT_MAT2&&(l=2),s.type===r.FLOAT_MAT3&&(l=3),s.type===r.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:l}}return e}function Br(r){return r!==""}function Qu(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(r){return r.replace(Wx,Yx)}var Xx=new Map;function Yx(r,t){let e=de[t];if(e===void 0){let i=Xx.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qh(e)}var qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(r){return r.replace(qx,Zx)}function Zx(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function nf(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function $x(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Tf?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function Jx(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ks:case js:t="ENVMAP_TYPE_CUBE";break;case ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kx(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case js:t="ENVMAP_MODE_REFRACTION";break}return t}function jx(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Da:t="ENVMAP_BLENDING_MULTIPLY";break;case tp:t="ENVMAP_BLENDING_MIX";break;case ep:t="ENVMAP_BLENDING_ADD";break}return t}function Qx(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function tv(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,a=$x(e),c=Jx(e),h=Kx(e),u=jx(e),f=Qx(e),d=Hx(e),g=Gx(s),x=n.createProgram(),p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),m.length>0&&(m+=`
`)):(p=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),m=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?de.tonemapping_pars_fragment:"",e.toneMapping!==On?Fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Bx("linearToOutputTexel",e.outputColorSpace),Ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=Qh(o),o=Qu(o,e),o=tf(o,e),l=Qh(l),l=Qu(l,e),l=tf(l,e),o=ef(o),l=ef(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+p+o,v=_+m+l,E=Ju(n,n.VERTEX_SHADER,y),b=Ju(n,n.FRAGMENT_SHADER,v);n.attachShader(x,E),n.attachShader(x,b),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function R(L){if(r.debug.checkShaderErrors){let V=n.getProgramInfoLog(x).trim(),B=n.getShaderInfoLog(E).trim(),X=n.getShaderInfoLog(b).trim(),tt=!0,K=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(tt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,E,b);else{let ot=ju(n,E,"vertex"),Q=ju(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+ot+`
`+Q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||X==="")&&(K=!1);K&&(L.diagnostics={runnable:tt,programLog:V,vertexShader:{log:B,prefix:p},fragmentShader:{log:X,prefix:m}})}n.deleteShader(E),n.deleteShader(b),A=new $s(n,x),S=Vx(n,x)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(x,Dx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=b,this}var ev=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ec(t),e.set(t,i)),i}},ec=class{constructor(t){this.id=ev++,this.code=t,this.usedTimes=0}};function iv(r,t,e,i,n,s,o){let l=new la,a=new tc,c=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,L,V,B){let X=V.fog,tt=B.geometry,K=S.isMeshStandardMaterial?V.environment:null,ot=(S.isMeshStandardMaterial?e:t).get(S.envMap||K),Q=ot&&ot.mapping===ka?ot.image.height:null,yt=g[S.type];S.precision!==null&&(d=n.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let wt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Tt=wt!==void 0?wt.length:0,Vt=0;tt.morphAttributes.position!==void 0&&(Vt=1),tt.morphAttributes.normal!==void 0&&(Vt=2),tt.morphAttributes.color!==void 0&&(Vt=3);let me,st,xt,Nt;if(yt){let _e=sn[yt];me=_e.vertexShader,st=_e.fragmentShader}else me=S.vertexShader,st=S.fragmentShader,a.update(S),xt=a.getVertexShaderID(S),Nt=a.getFragmentShaderID(S);let mt=r.getRenderTarget(),Yt=r.state.buffers.depth.getReversed(),ie=B.isInstancedMesh===!0,Qt=B.isBatchedMesh===!0,ve=!!S.map,ft=!!S.matcap,Mt=!!ot,N=!!S.aoMap,Bt=!!S.lightMap,gt=!!S.bumpMap,Rt=!!S.normalMap,Et=!!S.displacementMap,Dt=!!S.emissiveMap,kt=!!S.metalnessMap,z=!!S.roughnessMap,C=S.anisotropy>0,j=S.clearcoat>0,rt=S.dispersion>0,dt=S.iridescence>0,at=S.sheen>0,Wt=S.transmission>0,Ct=C&&!!S.anisotropyMap,Ut=j&&!!S.clearcoatMap,ge=j&&!!S.clearcoatNormalMap,_t=j&&!!S.clearcoatRoughnessMap,Ht=dt&&!!S.iridescenceMap,Jt=dt&&!!S.iridescenceThicknessMap,ne=at&&!!S.sheenColorMap,Ft=at&&!!S.sheenRoughnessMap,Kt=!!S.specularMap,ae=!!S.specularColorMap,Ae=!!S.specularIntensityMap,Y=Wt&&!!S.transmissionMap,Lt=Wt&&!!S.thicknessMap,et=!!S.gradientMap,ct=!!S.alphaMap,zt=S.alphaTest>0,Pt=!!S.alphaHash,re=!!S.extensions,Ne=On;S.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Ne=r.toneMapping);let ii={shaderID:yt,shaderType:S.type,shaderName:S.name,vertexShader:me,fragmentShader:st,defines:S.defines,customVertexShaderID:xt,customFragmentShaderID:Nt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Qt,batchingColor:Qt&&B._colorsTexture!==null,instancing:ie,instancingColor:ie&&B.instanceColor!==null,instancingMorph:ie&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:mt===null?r.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:hr,alphaToCoverage:!!S.alphaToCoverage,map:ve,matcap:ft,envMap:Mt,envMapMode:Mt&&ot.mapping,envMapCubeUVHeight:Q,aoMap:N,lightMap:Bt,bumpMap:gt,normalMap:Rt,displacementMap:f&&Et,emissiveMap:Dt,normalMapObjectSpace:Rt&&S.normalMapType===op,normalMapTangentSpace:Rt&&S.normalMapType===Ua,metalnessMap:kt,roughnessMap:z,anisotropy:C,anisotropyMap:Ct,clearcoat:j,clearcoatMap:Ut,clearcoatNormalMap:ge,clearcoatRoughnessMap:_t,dispersion:rt,iridescence:dt,iridescenceMap:Ht,iridescenceThicknessMap:Jt,sheen:at,sheenColorMap:ne,sheenRoughnessMap:Ft,specularMap:Kt,specularColorMap:ae,specularIntensityMap:Ae,transmission:Wt,transmissionMap:Y,thicknessMap:Lt,gradientMap:et,opaque:S.transparent===!1&&S.blending===Ys&&S.alphaToCoverage===!1,alphaMap:ct,alphaTest:zt,alphaHash:Pt,combine:S.combine,mapUv:ve&&x(S.map.channel),aoMapUv:N&&x(S.aoMap.channel),lightMapUv:Bt&&x(S.lightMap.channel),bumpMapUv:gt&&x(S.bumpMap.channel),normalMapUv:Rt&&x(S.normalMap.channel),displacementMapUv:Et&&x(S.displacementMap.channel),emissiveMapUv:Dt&&x(S.emissiveMap.channel),metalnessMapUv:kt&&x(S.metalnessMap.channel),roughnessMapUv:z&&x(S.roughnessMap.channel),anisotropyMapUv:Ct&&x(S.anisotropyMap.channel),clearcoatMapUv:Ut&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(S.sheenRoughnessMap.channel),specularMapUv:Kt&&x(S.specularMap.channel),specularColorMapUv:ae&&x(S.specularColorMap.channel),specularIntensityMapUv:Ae&&x(S.specularIntensityMap.channel),transmissionMapUv:Y&&x(S.transmissionMap.channel),thicknessMapUv:Lt&&x(S.thicknessMap.channel),alphaMapUv:ct&&x(S.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(Rt||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!tt.attributes.uv&&(ve||ct),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Yt,skinning:B.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ne,decodeVideoTexture:ve&&S.map.isVideoTexture===!0&&ye.getTransfer(S.map.colorSpace)===Ee,decodeVideoTextureEmissive:Dt&&S.emissiveMap.isVideoTexture===!0&&ye.getTransfer(S.emissiveMap.colorSpace)===Ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ue,flipSided:S.side===ri,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:re&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&S.extensions.multiDraw===!0||Qt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ii.vertexUv1s=c.has(1),ii.vertexUv2s=c.has(2),ii.vertexUv3s=c.has(3),c.clear(),ii}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){l.disableAll(),M.supportsVertexTextures&&l.enable(0),M.instancing&&l.enable(1),M.instancingColor&&l.enable(2),M.instancingMorph&&l.enable(3),M.matcap&&l.enable(4),M.envMap&&l.enable(5),M.normalMapObjectSpace&&l.enable(6),M.normalMapTangentSpace&&l.enable(7),M.clearcoat&&l.enable(8),M.iridescence&&l.enable(9),M.alphaTest&&l.enable(10),M.vertexColors&&l.enable(11),M.vertexAlphas&&l.enable(12),M.vertexUv1s&&l.enable(13),M.vertexUv2s&&l.enable(14),M.vertexUv3s&&l.enable(15),M.vertexTangents&&l.enable(16),M.anisotropy&&l.enable(17),M.alphaHash&&l.enable(18),M.batching&&l.enable(19),M.dispersion&&l.enable(20),M.batchingColor&&l.enable(21),S.push(l.mask),l.disableAll(),M.fog&&l.enable(0),M.useFog&&l.enable(1),M.flatShading&&l.enable(2),M.logarithmicDepthBuffer&&l.enable(3),M.reverseDepthBuffer&&l.enable(4),M.skinning&&l.enable(5),M.morphTargets&&l.enable(6),M.morphNormals&&l.enable(7),M.morphColors&&l.enable(8),M.premultipliedAlpha&&l.enable(9),M.shadowMapEnabled&&l.enable(10),M.doubleSided&&l.enable(11),M.flipSided&&l.enable(12),M.useDepthPacking&&l.enable(13),M.dithering&&l.enable(14),M.transmission&&l.enable(15),M.sheen&&l.enable(16),M.opaque&&l.enable(17),M.pointsUvs&&l.enable(18),M.decodeVideoTexture&&l.enable(19),M.decodeVideoTextureEmissive&&l.enable(20),M.alphaToCoverage&&l.enable(21),S.push(l.mask)}function v(S){let M=g[S.type],L;if(M){let V=sn[M];L=hn.clone(V.uniforms)}else L=S.uniforms;return L}function E(S,M){let L;for(let V=0,B=h.length;V<B;V++){let X=h[V];if(X.cacheKey===M){L=X,++L.usedTimes;break}}return L===void 0&&(L=new tv(r,M,S,s),h.push(L)),L}function b(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){a.remove(S)}function A(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:A}}function nv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let l=r.get(o);return l===void 0&&(l={},r.set(o,l)),l}function i(o){r.delete(o)}function n(o,l,a){r.get(o)[l]=a}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function sv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function sf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function rf(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,d,g,x,p){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},r[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function l(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?i.push(m):d.transparent===!0?n.push(m):e.push(m)}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?i.unshift(m):d.transparent===!0?n.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||sv),i.length>1&&i.sort(f||sf),n.length>1&&n.sort(f||sf)}function h(){for(let u=t,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:a,finish:h,sort:c}}function rv(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new rf,r.set(i,[o])):n>=s.length?(o=new rf,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function ov(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new St};break;case"SpotLight":e={position:new k,direction:new k,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new k,halfWidth:new k,halfHeight:new k};break}return r[t.id]=e,e}}}function av(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var lv=0;function hv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function cv(r){let t=new ov,e=av(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let n=new k,s=new ue,o=new ue;function l(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,_=0,y=0,v=0,E=0,b=0,R=0;c.sort(hv);for(let S=0,M=c.length;S<M;S++){let L=c[S],V=L.color,B=L.intensity,X=L.distance,tt=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=V.r*B,u+=V.g*B,f+=V.b*B;else if(L.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(L.sh.coefficients[K],B);R++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ot=L.shadow,Q=e.get(L);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,i.directionalShadow[d]=Q,i.directionalShadowMap[d]=tt,i.directionalShadowMatrix[d]=L.shadow.matrix,_++}i.directional[d]=K,d++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(V).multiplyScalar(B),K.distance=X,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[x]=K;let ot=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,ot.updateMatrices(L),L.castShadow&&b++),i.spotLightMatrix[x]=ot.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,i.spotShadow[x]=Q,i.spotShadowMap[x]=tt,v++}x++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(V).multiplyScalar(B),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[p]=K,p++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let ot=L.shadow,Q=e.get(L);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,Q.shadowCameraNear=ot.camera.near,Q.shadowCameraFar=ot.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=tt,i.pointShadowMatrix[g]=L.shadow.matrix,y++}i.point[g]=K,g++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(B),K.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[m]=K,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==E||A.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=E,A.numLightProbes=R,i.version=lv++)}function a(c,h){let u=0,f=0,d=0,g=0,x=0,p=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(p),u++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:l,setupView:a,state:i}}function of(r){let t=new cv(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function l(){t.setup(e)}function a(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:l,setupLightsView:a,pushLight:s,pushShadow:o}}function uv(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),l;return o===void 0?(l=new of(r),t.set(n,[l])):s>=o.length?(l=new of(r),o.push(l)):l=o[s],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var ic=class extends Vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nc=class extends Vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function pv(r,t,e){let i=new Zr,n=new ht,s=new ht,o=new Re,l=new ic({depthPacking:rp}),a=new nc,c={},h=e.maxTextureSize,u={[Hn]:ri,[ri]:Hn,[Ue]:Ue},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:fv,fragmentShader:dv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tf;let m=this.type;this.render=function(b,R,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let S=r.getRenderTarget(),M=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),V=r.state;V.setBlending(an),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let B=m!==Mn&&this.type===Mn,X=m===Mn&&this.type!==Mn;for(let tt=0,K=b.length;tt<K;tt++){let ot=b[tt],Q=ot.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;n.copy(Q.mapSize);let yt=Q.getFrameExtents();if(n.multiply(yt),s.copy(Q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/yt.x),n.x=s.x*yt.x,Q.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/yt.y),n.y=s.y*yt.y,Q.mapSize.y=s.y)),Q.map===null||B===!0||X===!0){let Tt=this.type!==Mn?{minFilter:Bi,magFilter:Bi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new hi(n.x,n.y,Tt),Q.map.texture.name=ot.name+".shadowMap",Q.camera.updateProjectionMatrix()}r.setRenderTarget(Q.map),r.clear();let wt=Q.getViewportCount();for(let Tt=0;Tt<wt;Tt++){let Vt=Q.getViewport(Tt);o.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),V.viewport(o),Q.updateMatrices(ot,Tt),i=Q.getFrustum(),v(R,A,Q.camera,ot,this.type)}Q.isPointLightShadow!==!0&&this.type===Mn&&_(Q,A),Q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(S,M,L)};function _(b,R){let A=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new hi(n.x,n.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(R,null,A,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(R,null,A,d,x,null)}function y(b,R,A,S){let M=null,L=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)M=L;else if(M=A.isPointLight===!0?a:l,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let V=M.uuid,B=R.uuid,X=c[V];X===void 0&&(X={},c[V]=X);let tt=X[B];tt===void 0&&(tt=M.clone(),X[B]=tt,R.addEventListener("dispose",E)),M=tt}if(M.visible=R.visible,M.wireframe=R.wireframe,S===Mn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=r.properties.get(M);V.light=A}return M}function v(b,R,A,S,M){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Mn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let B=t.update(b),X=b.material;if(Array.isArray(X)){let tt=B.groups;for(let K=0,ot=tt.length;K<ot;K++){let Q=tt[K],yt=X[Q.materialIndex];if(yt&&yt.visible){let wt=y(b,yt,S,M);b.onBeforeShadow(r,b,R,A,B,wt,Q),r.renderBufferDirect(A,null,B,wt,b,Q),b.onAfterShadow(r,b,R,A,B,wt,Q)}}}else if(X.visible){let tt=y(b,X,S,M);b.onBeforeShadow(r,b,R,A,B,tt,null),r.renderBufferDirect(A,null,B,tt,b,null),b.onAfterShadow(r,b,R,A,B,tt,null)}}let V=b.children;for(let B=0,X=V.length;B<X;B++)v(V[B],R,A,S,M)}function E(b){b.target.removeEventListener("dispose",E);for(let A in c){let S=c[A],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var mv={[ah]:lh,[hh]:fh,[ch]:dh,[Js]:uh,[lh]:ah,[fh]:hh,[dh]:ch,[uh]:Js};function gv(r,t){function e(){let Y=!1,Lt=new Re,et=null,ct=new Re(0,0,0,0);return{setMask:function(zt){et!==zt&&!Y&&(r.colorMask(zt,zt,zt,zt),et=zt)},setLocked:function(zt){Y=zt},setClear:function(zt,Pt,re,Ne,ii){ii===!0&&(zt*=Ne,Pt*=Ne,re*=Ne),Lt.set(zt,Pt,re,Ne),ct.equals(Lt)===!1&&(r.clearColor(zt,Pt,re,Ne),ct.copy(Lt))},reset:function(){Y=!1,et=null,ct.set(-1,0,0,0)}}}function i(){let Y=!1,Lt=!1,et=null,ct=null,zt=null;return{setReversed:function(Pt){if(Lt!==Pt){let re=t.get("EXT_clip_control");Lt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let Ne=zt;zt=null,this.setClear(Ne)}Lt=Pt},getReversed:function(){return Lt},setTest:function(Pt){Pt?mt(r.DEPTH_TEST):Yt(r.DEPTH_TEST)},setMask:function(Pt){et!==Pt&&!Y&&(r.depthMask(Pt),et=Pt)},setFunc:function(Pt){if(Lt&&(Pt=mv[Pt]),ct!==Pt){switch(Pt){case ah:r.depthFunc(r.NEVER);break;case lh:r.depthFunc(r.ALWAYS);break;case hh:r.depthFunc(r.LESS);break;case Js:r.depthFunc(r.LEQUAL);break;case ch:r.depthFunc(r.EQUAL);break;case uh:r.depthFunc(r.GEQUAL);break;case fh:r.depthFunc(r.GREATER);break;case dh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ct=Pt}},setLocked:function(Pt){Y=Pt},setClear:function(Pt){zt!==Pt&&(Lt&&(Pt=1-Pt),r.clearDepth(Pt),zt=Pt)},reset:function(){Y=!1,et=null,ct=null,zt=null,Lt=!1}}}function n(){let Y=!1,Lt=null,et=null,ct=null,zt=null,Pt=null,re=null,Ne=null,ii=null;return{setTest:function(_e){Y||(_e?mt(r.STENCIL_TEST):Yt(r.STENCIL_TEST))},setMask:function(_e){Lt!==_e&&!Y&&(r.stencilMask(_e),Lt=_e)},setFunc:function(_e,vi,wi){(et!==_e||ct!==vi||zt!==wi)&&(r.stencilFunc(_e,vi,wi),et=_e,ct=vi,zt=wi)},setOp:function(_e,vi,wi){(Pt!==_e||re!==vi||Ne!==wi)&&(r.stencilOp(_e,vi,wi),Pt=_e,re=vi,Ne=wi)},setLocked:function(_e){Y=_e},setClear:function(_e){ii!==_e&&(r.clearStencil(_e),ii=_e)},reset:function(){Y=!1,Lt=null,et=null,ct=null,zt=null,Pt=null,re=null,Ne=null,ii=null}}}let s=new e,o=new i,l=new n,a=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,_=null,y=null,v=null,E=null,b=null,R=new St(0,0,0),A=0,S=!1,M=null,L=null,V=null,B=null,X=null,tt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ot=0,Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Q)[1]),K=ot>=1):Q.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),K=ot>=2);let yt=null,wt={},Tt=r.getParameter(r.SCISSOR_BOX),Vt=r.getParameter(r.VIEWPORT),me=new Re().fromArray(Tt),st=new Re().fromArray(Vt);function xt(Y,Lt,et,ct){let zt=new Uint8Array(4),Pt=r.createTexture();r.bindTexture(Y,Pt),r.texParameteri(Y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(Y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let re=0;re<et;re++)Y===r.TEXTURE_3D||Y===r.TEXTURE_2D_ARRAY?r.texImage3D(Lt,0,r.RGBA,1,1,ct,0,r.RGBA,r.UNSIGNED_BYTE,zt):r.texImage2D(Lt+re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,zt);return Pt}let Nt={};Nt[r.TEXTURE_2D]=xt(r.TEXTURE_2D,r.TEXTURE_2D,1),Nt[r.TEXTURE_CUBE_MAP]=xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[r.TEXTURE_2D_ARRAY]=xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Nt[r.TEXTURE_3D]=xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),mt(r.DEPTH_TEST),o.setFunc(Js),gt(!1),Rt(lu),mt(r.CULL_FACE),N(an);function mt(Y){h[Y]!==!0&&(r.enable(Y),h[Y]=!0)}function Yt(Y){h[Y]!==!1&&(r.disable(Y),h[Y]=!1)}function ie(Y,Lt){return u[Y]!==Lt?(r.bindFramebuffer(Y,Lt),u[Y]=Lt,Y===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=Lt),Y===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Qt(Y,Lt){let et=d,ct=!1;if(Y){et=f.get(Lt),et===void 0&&(et=[],f.set(Lt,et));let zt=Y.textures;if(et.length!==zt.length||et[0]!==r.COLOR_ATTACHMENT0){for(let Pt=0,re=zt.length;Pt<re;Pt++)et[Pt]=r.COLOR_ATTACHMENT0+Pt;et.length=zt.length,ct=!0}}else et[0]!==r.BACK&&(et[0]=r.BACK,ct=!0);ct&&r.drawBuffers(et)}function ve(Y){return g!==Y?(r.useProgram(Y),g=Y,!0):!1}let ft={[ss]:r.FUNC_ADD,[Nd]:r.FUNC_SUBTRACT,[Bd]:r.FUNC_REVERSE_SUBTRACT};ft[Fd]=r.MIN,ft[Od]=r.MAX;let Mt={[Hd]:r.ZERO,[Gd]:r.ONE,[Vd]:r.SRC_COLOR,[rh]:r.SRC_ALPHA,[$d]:r.SRC_ALPHA_SATURATE,[qd]:r.DST_COLOR,[Xd]:r.DST_ALPHA,[Wd]:r.ONE_MINUS_SRC_COLOR,[oh]:r.ONE_MINUS_SRC_ALPHA,[Zd]:r.ONE_MINUS_DST_COLOR,[Yd]:r.ONE_MINUS_DST_ALPHA,[Jd]:r.CONSTANT_COLOR,[Kd]:r.ONE_MINUS_CONSTANT_COLOR,[jd]:r.CONSTANT_ALPHA,[Qd]:r.ONE_MINUS_CONSTANT_ALPHA};function N(Y,Lt,et,ct,zt,Pt,re,Ne,ii,_e){if(Y===an){x===!0&&(Yt(r.BLEND),x=!1);return}if(x===!1&&(mt(r.BLEND),x=!0),Y!==Ud){if(Y!==p||_e!==S){if((m!==ss||v!==ss)&&(r.blendEquation(r.FUNC_ADD),m=ss,v=ss),_e)switch(Y){case Ys:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ze:r.blendFunc(r.ONE,r.ONE);break;case hu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case cu:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ys:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ze:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case hu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case cu:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}_=null,y=null,E=null,b=null,R.set(0,0,0),A=0,p=Y,S=_e}return}zt=zt||Lt,Pt=Pt||et,re=re||ct,(Lt!==m||zt!==v)&&(r.blendEquationSeparate(ft[Lt],ft[zt]),m=Lt,v=zt),(et!==_||ct!==y||Pt!==E||re!==b)&&(r.blendFuncSeparate(Mt[et],Mt[ct],Mt[Pt],Mt[re]),_=et,y=ct,E=Pt,b=re),(Ne.equals(R)===!1||ii!==A)&&(r.blendColor(Ne.r,Ne.g,Ne.b,ii),R.copy(Ne),A=ii),p=Y,S=!1}function Bt(Y,Lt){Y.side===Ue?Yt(r.CULL_FACE):mt(r.CULL_FACE);let et=Y.side===ri;Lt&&(et=!et),gt(et),Y.blending===Ys&&Y.transparent===!1?N(an):N(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let ct=Y.stencilWrite;l.setTest(ct),ct&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Dt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?mt(r.SAMPLE_ALPHA_TO_COVERAGE):Yt(r.SAMPLE_ALPHA_TO_COVERAGE)}function gt(Y){M!==Y&&(Y?r.frontFace(r.CW):r.frontFace(r.CCW),M=Y)}function Rt(Y){Y!==Dd?(mt(r.CULL_FACE),Y!==L&&(Y===lu?r.cullFace(r.BACK):Y===kd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Yt(r.CULL_FACE),L=Y}function Et(Y){Y!==V&&(K&&r.lineWidth(Y),V=Y)}function Dt(Y,Lt,et){Y?(mt(r.POLYGON_OFFSET_FILL),(B!==Lt||X!==et)&&(r.polygonOffset(Lt,et),B=Lt,X=et)):Yt(r.POLYGON_OFFSET_FILL)}function kt(Y){Y?mt(r.SCISSOR_TEST):Yt(r.SCISSOR_TEST)}function z(Y){Y===void 0&&(Y=r.TEXTURE0+tt-1),yt!==Y&&(r.activeTexture(Y),yt=Y)}function C(Y,Lt,et){et===void 0&&(yt===null?et=r.TEXTURE0+tt-1:et=yt);let ct=wt[et];ct===void 0&&(ct={type:void 0,texture:void 0},wt[et]=ct),(ct.type!==Y||ct.texture!==Lt)&&(yt!==et&&(r.activeTexture(et),yt=et),r.bindTexture(Y,Lt||Nt[Y]),ct.type=Y,ct.texture=Lt)}function j(){let Y=wt[yt];Y!==void 0&&Y.type!==void 0&&(r.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function rt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function dt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function at(){try{r.texSubImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Wt(){try{r.texSubImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ct(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ut(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ge(){try{r.texStorage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{r.texStorage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ht(){try{r.texImage2D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Jt(){try{r.texImage3D.apply(r,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ne(Y){me.equals(Y)===!1&&(r.scissor(Y.x,Y.y,Y.z,Y.w),me.copy(Y))}function Ft(Y){st.equals(Y)===!1&&(r.viewport(Y.x,Y.y,Y.z,Y.w),st.copy(Y))}function Kt(Y,Lt){let et=c.get(Lt);et===void 0&&(et=new WeakMap,c.set(Lt,et));let ct=et.get(Y);ct===void 0&&(ct=r.getUniformBlockIndex(Lt,Y.name),et.set(Y,ct))}function ae(Y,Lt){let ct=c.get(Lt).get(Y);a.get(Lt)!==ct&&(r.uniformBlockBinding(Lt,ct,Y.__bindingPointIndex),a.set(Lt,ct))}function Ae(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},yt=null,wt={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,_=null,y=null,v=null,E=null,b=null,R=new St(0,0,0),A=0,S=!1,M=null,L=null,V=null,B=null,X=null,me.set(0,0,r.canvas.width,r.canvas.height),st.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:mt,disable:Yt,bindFramebuffer:ie,drawBuffers:Qt,useProgram:ve,setBlending:N,setMaterial:Bt,setFlipSided:gt,setCullFace:Rt,setLineWidth:Et,setPolygonOffset:Dt,setScissorTest:kt,activeTexture:z,bindTexture:C,unbindTexture:j,compressedTexImage2D:rt,compressedTexImage3D:dt,texImage2D:Ht,texImage3D:Jt,updateUBOMapping:Kt,uniformBlockBinding:ae,texStorage2D:ge,texStorage3D:_t,texSubImage2D:at,texSubImage3D:Wt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ut,scissor:ne,viewport:Ft,reset:Ae}}function af(r,t,e,i){let n=xv(i);switch(e){case If:return r*t;case zf:return r*t;case Df:return r*t*2;case Gc:return r*t/n.components*n.byteLength;case Vc:return r*t/n.components*n.byteLength;case kf:return r*t*2/n.components*n.byteLength;case Wc:return r*t*2/n.components*n.byteLength;case Lf:return r*t*3/n.components*n.byteLength;case Qi:return r*t*4/n.components*n.byteLength;case Xc:return r*t*4/n.components*n.byteLength;case jo:case Qo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ta:case ea:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case vh:case _h:return Math.max(r,16)*Math.max(t,8)/4;case xh:case yh:return Math.max(r,8)*Math.max(t,8)/2;case Mh:case bh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Sh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case zh:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case kh:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ia:case Bh:case Fh:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Uf:case Oh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Hh:case Gh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xv(r){switch(r){case En:case Rf:return{byteLength:1,components:1};case Xr:case Cf:case Fi:return{byteLength:2,components:1};case Oc:case Hc:return{byteLength:2,components:4};case ls:case Fc:case on:return{byteLength:4,components:1};case Pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function vv(r,t,e,i,n,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,C){return d?new OffscreenCanvas(z,C):ra("canvas")}function x(z,C,j){let rt=1,dt=kt(z);if((dt.width>j||dt.height>j)&&(rt=j/Math.max(dt.width,dt.height)),rt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let at=Math.floor(rt*dt.width),Wt=Math.floor(rt*dt.height);u===void 0&&(u=g(at,Wt));let Ct=C?g(at,Wt):u;return Ct.width=at,Ct.height=Wt,Ct.getContext("2d").drawImage(z,0,0,at,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+at+"x"+Wt+")."),Ct}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),z;return z}function p(z){return z.generateMipmaps}function m(z){r.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(z,C,j,rt,dt=!1){if(z!==null){if(r[z]!==void 0)return r[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let at=C;if(C===r.RED&&(j===r.FLOAT&&(at=r.R32F),j===r.HALF_FLOAT&&(at=r.R16F),j===r.UNSIGNED_BYTE&&(at=r.R8)),C===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.R8UI),j===r.UNSIGNED_SHORT&&(at=r.R16UI),j===r.UNSIGNED_INT&&(at=r.R32UI),j===r.BYTE&&(at=r.R8I),j===r.SHORT&&(at=r.R16I),j===r.INT&&(at=r.R32I)),C===r.RG&&(j===r.FLOAT&&(at=r.RG32F),j===r.HALF_FLOAT&&(at=r.RG16F),j===r.UNSIGNED_BYTE&&(at=r.RG8)),C===r.RG_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.RG8UI),j===r.UNSIGNED_SHORT&&(at=r.RG16UI),j===r.UNSIGNED_INT&&(at=r.RG32UI),j===r.BYTE&&(at=r.RG8I),j===r.SHORT&&(at=r.RG16I),j===r.INT&&(at=r.RG32I)),C===r.RGB_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.RGB8UI),j===r.UNSIGNED_SHORT&&(at=r.RGB16UI),j===r.UNSIGNED_INT&&(at=r.RGB32UI),j===r.BYTE&&(at=r.RGB8I),j===r.SHORT&&(at=r.RGB16I),j===r.INT&&(at=r.RGB32I)),C===r.RGBA_INTEGER&&(j===r.UNSIGNED_BYTE&&(at=r.RGBA8UI),j===r.UNSIGNED_SHORT&&(at=r.RGBA16UI),j===r.UNSIGNED_INT&&(at=r.RGBA32UI),j===r.BYTE&&(at=r.RGBA8I),j===r.SHORT&&(at=r.RGBA16I),j===r.INT&&(at=r.RGBA32I)),C===r.RGB&&j===r.UNSIGNED_INT_5_9_9_9_REV&&(at=r.RGB9_E5),C===r.RGBA){let Wt=dt?Na:ye.getTransfer(rt);j===r.FLOAT&&(at=r.RGBA32F),j===r.HALF_FLOAT&&(at=r.RGBA16F),j===r.UNSIGNED_BYTE&&(at=Wt===Ee?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT_4_4_4_4&&(at=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(at=r.RGB5_A1)}return(at===r.R16F||at===r.R32F||at===r.RG16F||at===r.RG32F||at===r.RGBA16F||at===r.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(z,C){let j;return z?C===null||C===ls||C===tr?j=r.DEPTH24_STENCIL8:C===on?j=r.DEPTH32F_STENCIL8:C===Xr&&(j=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ls||C===tr?j=r.DEPTH_COMPONENT24:C===on?j=r.DEPTH_COMPONENT32F:C===Xr&&(j=r.DEPTH_COMPONENT16),j}function E(z,C){return p(z)===!0||z.isFramebufferTexture&&z.minFilter!==Bi&&z.minFilter!==rn?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function b(z){let C=z.target;C.removeEventListener("dispose",b),A(C),C.isVideoTexture&&h.delete(C)}function R(z){let C=z.target;C.removeEventListener("dispose",R),M(C)}function A(z){let C=i.get(z);if(C.__webglInit===void 0)return;let j=z.source,rt=f.get(j);if(rt){let dt=rt[C.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(z),Object.keys(rt).length===0&&f.delete(j)}i.remove(z)}function S(z){let C=i.get(z);r.deleteTexture(C.__webglTexture);let j=z.source,rt=f.get(j);delete rt[C.__cacheKey],o.memory.textures--}function M(z){let C=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(C.__webglFramebuffer[rt]))for(let dt=0;dt<C.__webglFramebuffer[rt].length;dt++)r.deleteFramebuffer(C.__webglFramebuffer[rt][dt]);else r.deleteFramebuffer(C.__webglFramebuffer[rt]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[rt])}else{if(Array.isArray(C.__webglFramebuffer))for(let rt=0;rt<C.__webglFramebuffer.length;rt++)r.deleteFramebuffer(C.__webglFramebuffer[rt]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let rt=0;rt<C.__webglColorRenderbuffer.length;rt++)C.__webglColorRenderbuffer[rt]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[rt]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let j=z.textures;for(let rt=0,dt=j.length;rt<dt;rt++){let at=i.get(j[rt]);at.__webglTexture&&(r.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(j[rt])}i.remove(z)}let L=0;function V(){L=0}function B(){let z=L;return z>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+n.maxTextures),L+=1,z}function X(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function tt(z,C){let j=i.get(z);if(z.isVideoTexture&&Et(z),z.isRenderTargetTexture===!1&&z.version>0&&j.__version!==z.version){let rt=z.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(j,z,C);return}}e.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+C)}function K(z,C){let j=i.get(z);if(z.version>0&&j.__version!==z.version){st(j,z,C);return}e.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+C)}function ot(z,C){let j=i.get(z);if(z.version>0&&j.__version!==z.version){st(j,z,C);return}e.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+C)}function Q(z,C){let j=i.get(z);if(z.version>0&&j.__version!==z.version){xt(j,z,C);return}e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+C)}let yt={[Qs]:r.REPEAT,[os]:r.CLAMP_TO_EDGE,[gh]:r.MIRRORED_REPEAT},wt={[Bi]:r.NEAREST,[np]:r.NEAREST_MIPMAP_NEAREST,[yo]:r.NEAREST_MIPMAP_LINEAR,[rn]:r.LINEAR,[wl]:r.LINEAR_MIPMAP_NEAREST,[as]:r.LINEAR_MIPMAP_LINEAR},Tt={[ap]:r.NEVER,[dp]:r.ALWAYS,[lp]:r.LESS,[Nf]:r.LEQUAL,[hp]:r.EQUAL,[fp]:r.GEQUAL,[cp]:r.GREATER,[up]:r.NOTEQUAL};function Vt(z,C){if(C.type===on&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===rn||C.magFilter===wl||C.magFilter===yo||C.magFilter===as||C.minFilter===rn||C.minFilter===wl||C.minFilter===yo||C.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,yt[C.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,yt[C.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,yt[C.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,wt[C.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,wt[C.minFilter]),C.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,Tt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Bi||C.minFilter!==yo&&C.minFilter!==as||C.type===on&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");r.texParameterf(z,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function me(z,C){let j=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",b));let rt=C.source,dt=f.get(rt);dt===void 0&&(dt={},f.set(rt,dt));let at=X(C);if(at!==z.__cacheKey){dt[at]===void 0&&(dt[at]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,j=!0),dt[at].usedTimes++;let Wt=dt[z.__cacheKey];Wt!==void 0&&(dt[z.__cacheKey].usedTimes--,Wt.usedTimes===0&&S(C)),z.__cacheKey=at,z.__webglTexture=dt[at].texture}return j}function st(z,C,j){let rt=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(rt=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(rt=r.TEXTURE_3D);let dt=me(z,C),at=C.source;e.bindTexture(rt,z.__webglTexture,r.TEXTURE0+j);let Wt=i.get(at);if(at.version!==Wt.__version||dt===!0){e.activeTexture(r.TEXTURE0+j);let Ct=ye.getPrimaries(ye.workingColorSpace),Ut=C.colorSpace===Bn?null:ye.getPrimaries(C.colorSpace),ge=C.colorSpace===Bn||Ct===Ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let _t=x(C.image,!1,n.maxTextureSize);_t=Dt(C,_t);let Ht=s.convert(C.format,C.colorSpace),Jt=s.convert(C.type),ne=y(C.internalFormat,Ht,Jt,C.colorSpace,C.isVideoTexture);Vt(rt,C);let Ft,Kt=C.mipmaps,ae=C.isVideoTexture!==!0,Ae=Wt.__version===void 0||dt===!0,Y=at.dataReady,Lt=E(C,_t);if(C.isDepthTexture)ne=v(C.format===er,C.type),Ae&&(ae?e.texStorage2D(r.TEXTURE_2D,1,ne,_t.width,_t.height):e.texImage2D(r.TEXTURE_2D,0,ne,_t.width,_t.height,0,Ht,Jt,null));else if(C.isDataTexture)if(Kt.length>0){ae&&Ae&&e.texStorage2D(r.TEXTURE_2D,Lt,ne,Kt[0].width,Kt[0].height);for(let et=0,ct=Kt.length;et<ct;et++)Ft=Kt[et],ae?Y&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,Ft.width,Ft.height,Ht,Jt,Ft.data):e.texImage2D(r.TEXTURE_2D,et,ne,Ft.width,Ft.height,0,Ht,Jt,Ft.data);C.generateMipmaps=!1}else ae?(Ae&&e.texStorage2D(r.TEXTURE_2D,Lt,ne,_t.width,_t.height),Y&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t.width,_t.height,Ht,Jt,_t.data)):e.texImage2D(r.TEXTURE_2D,0,ne,_t.width,_t.height,0,Ht,Jt,_t.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ae&&Ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Lt,ne,Kt[0].width,Kt[0].height,_t.depth);for(let et=0,ct=Kt.length;et<ct;et++)if(Ft=Kt[et],C.format!==Qi)if(Ht!==null)if(ae){if(Y)if(C.layerUpdates.size>0){let zt=af(Ft.width,Ft.height,C.format,C.type);for(let Pt of C.layerUpdates){let re=Ft.data.subarray(Pt*zt/Ft.data.BYTES_PER_ELEMENT,(Pt+1)*zt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,Pt,Ft.width,Ft.height,1,Ht,re)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,Ft.width,Ft.height,_t.depth,Ht,Ft.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,et,ne,Ft.width,Ft.height,_t.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Y&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,Ft.width,Ft.height,_t.depth,Ht,Jt,Ft.data):e.texImage3D(r.TEXTURE_2D_ARRAY,et,ne,Ft.width,Ft.height,_t.depth,0,Ht,Jt,Ft.data)}else{ae&&Ae&&e.texStorage2D(r.TEXTURE_2D,Lt,ne,Kt[0].width,Kt[0].height);for(let et=0,ct=Kt.length;et<ct;et++)Ft=Kt[et],C.format!==Qi?Ht!==null?ae?Y&&e.compressedTexSubImage2D(r.TEXTURE_2D,et,0,0,Ft.width,Ft.height,Ht,Ft.data):e.compressedTexImage2D(r.TEXTURE_2D,et,ne,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Y&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,Ft.width,Ft.height,Ht,Jt,Ft.data):e.texImage2D(r.TEXTURE_2D,et,ne,Ft.width,Ft.height,0,Ht,Jt,Ft.data)}else if(C.isDataArrayTexture)if(ae){if(Ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Lt,ne,_t.width,_t.height,_t.depth),Y)if(C.layerUpdates.size>0){let et=af(_t.width,_t.height,C.format,C.type);for(let ct of C.layerUpdates){let zt=_t.data.subarray(ct*et/_t.data.BYTES_PER_ELEMENT,(ct+1)*et/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ct,_t.width,_t.height,1,Ht,Jt,zt)}C.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ht,Jt,_t.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,ne,_t.width,_t.height,_t.depth,0,Ht,Jt,_t.data);else if(C.isData3DTexture)ae?(Ae&&e.texStorage3D(r.TEXTURE_3D,Lt,ne,_t.width,_t.height,_t.depth),Y&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ht,Jt,_t.data)):e.texImage3D(r.TEXTURE_3D,0,ne,_t.width,_t.height,_t.depth,0,Ht,Jt,_t.data);else if(C.isFramebufferTexture){if(Ae)if(ae)e.texStorage2D(r.TEXTURE_2D,Lt,ne,_t.width,_t.height);else{let et=_t.width,ct=_t.height;for(let zt=0;zt<Lt;zt++)e.texImage2D(r.TEXTURE_2D,zt,ne,et,ct,0,Ht,Jt,null),et>>=1,ct>>=1}}else if(Kt.length>0){if(ae&&Ae){let et=kt(Kt[0]);e.texStorage2D(r.TEXTURE_2D,Lt,ne,et.width,et.height)}for(let et=0,ct=Kt.length;et<ct;et++)Ft=Kt[et],ae?Y&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,Ht,Jt,Ft):e.texImage2D(r.TEXTURE_2D,et,ne,Ht,Jt,Ft);C.generateMipmaps=!1}else if(ae){if(Ae){let et=kt(_t);e.texStorage2D(r.TEXTURE_2D,Lt,ne,et.width,et.height)}Y&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Ht,Jt,_t)}else e.texImage2D(r.TEXTURE_2D,0,ne,Ht,Jt,_t);p(C)&&m(rt),Wt.__version=at.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function xt(z,C,j){if(C.image.length!==6)return;let rt=me(z,C),dt=C.source;e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+j);let at=i.get(dt);if(dt.version!==at.__version||rt===!0){e.activeTexture(r.TEXTURE0+j);let Wt=ye.getPrimaries(ye.workingColorSpace),Ct=C.colorSpace===Bn?null:ye.getPrimaries(C.colorSpace),Ut=C.colorSpace===Bn||Wt===Ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let ge=C.isCompressedTexture||C.image[0].isCompressedTexture,_t=C.image[0]&&C.image[0].isDataTexture,Ht=[];for(let ct=0;ct<6;ct++)!ge&&!_t?Ht[ct]=x(C.image[ct],!0,n.maxCubemapSize):Ht[ct]=_t?C.image[ct].image:C.image[ct],Ht[ct]=Dt(C,Ht[ct]);let Jt=Ht[0],ne=s.convert(C.format,C.colorSpace),Ft=s.convert(C.type),Kt=y(C.internalFormat,ne,Ft,C.colorSpace),ae=C.isVideoTexture!==!0,Ae=at.__version===void 0||rt===!0,Y=dt.dataReady,Lt=E(C,Jt);Vt(r.TEXTURE_CUBE_MAP,C);let et;if(ge){ae&&Ae&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,Kt,Jt.width,Jt.height);for(let ct=0;ct<6;ct++){et=Ht[ct].mipmaps;for(let zt=0;zt<et.length;zt++){let Pt=et[zt];C.format!==Qi?ne!==null?ae?Y&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Pt.width,Pt.height,ne,Pt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,Kt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Pt.width,Pt.height,ne,Ft,Pt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,Kt,Pt.width,Pt.height,0,ne,Ft,Pt.data)}}}else{if(et=C.mipmaps,ae&&Ae){et.length>0&&Lt++;let ct=kt(Ht[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Lt,Kt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(_t){ae?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ht[ct].width,Ht[ct].height,ne,Ft,Ht[ct].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Kt,Ht[ct].width,Ht[ct].height,0,ne,Ft,Ht[ct].data);for(let zt=0;zt<et.length;zt++){let re=et[zt].image[ct].image;ae?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,re.width,re.height,ne,Ft,re.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,Kt,re.width,re.height,0,ne,Ft,re.data)}}else{ae?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,ne,Ft,Ht[ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Kt,ne,Ft,Ht[ct]);for(let zt=0;zt<et.length;zt++){let Pt=et[zt];ae?Y&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,ne,Ft,Pt.image[ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,Kt,ne,Ft,Pt.image[ct])}}}p(C)&&m(r.TEXTURE_CUBE_MAP),at.__version=dt.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function Nt(z,C,j,rt,dt,at){let Wt=s.convert(j.format,j.colorSpace),Ct=s.convert(j.type),Ut=y(j.internalFormat,Wt,Ct,j.colorSpace),ge=i.get(C),_t=i.get(j);if(_t.__renderTarget=C,!ge.__hasExternalTextures){let Ht=Math.max(1,C.width>>at),Jt=Math.max(1,C.height>>at);dt===r.TEXTURE_3D||dt===r.TEXTURE_2D_ARRAY?e.texImage3D(dt,at,Ut,Ht,Jt,C.depth,0,Wt,Ct,null):e.texImage2D(dt,at,Ut,Ht,Jt,0,Wt,Ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,z),Rt(C)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,rt,dt,_t.__webglTexture,0,gt(C)):(dt===r.TEXTURE_2D||dt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,rt,dt,_t.__webglTexture,at),e.bindFramebuffer(r.FRAMEBUFFER,null)}function mt(z,C,j){if(r.bindRenderbuffer(r.RENDERBUFFER,z),C.depthBuffer){let rt=C.depthTexture,dt=rt&&rt.isDepthTexture?rt.type:null,at=v(C.stencilBuffer,dt),Wt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ct=gt(C);Rt(C)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ct,at,C.width,C.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,at,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,at,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Wt,r.RENDERBUFFER,z)}else{let rt=C.textures;for(let dt=0;dt<rt.length;dt++){let at=rt[dt],Wt=s.convert(at.format,at.colorSpace),Ct=s.convert(at.type),Ut=y(at.internalFormat,Wt,Ct,at.colorSpace),ge=gt(C);j&&Rt(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ge,Ut,C.width,C.height):Rt(C)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ge,Ut,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,Ut,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Yt(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=i.get(C.depthTexture);rt.__renderTarget=C,(!rt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),tt(C.depthTexture,0);let dt=rt.__webglTexture,at=gt(C);if(C.depthTexture.format===qs)Rt(C)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,dt,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,dt,0);else if(C.depthTexture.format===er)Rt(C)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,dt,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function ie(z){let C=i.get(z),j=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let rt=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),rt){let dt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,rt.removeEventListener("dispose",dt)};rt.addEventListener("dispose",dt),C.__depthDisposeCallback=dt}C.__boundDepthTexture=rt}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Yt(C.__webglFramebuffer,z)}else if(j){C.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[rt]),C.__webglDepthbuffer[rt]===void 0)C.__webglDepthbuffer[rt]=r.createRenderbuffer(),mt(C.__webglDepthbuffer[rt],z,!1);else{let dt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=C.__webglDepthbuffer[rt];r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,at)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),mt(C.__webglDepthbuffer,z,!1);else{let rt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,dt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Qt(z,C,j){let rt=i.get(z);C!==void 0&&Nt(rt.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&ie(z)}function ve(z){let C=z.texture,j=i.get(z),rt=i.get(C);z.addEventListener("dispose",R);let dt=z.textures,at=z.isWebGLCubeRenderTarget===!0,Wt=dt.length>1;if(Wt||(rt.__webglTexture===void 0&&(rt.__webglTexture=r.createTexture()),rt.__version=C.version,o.memory.textures++),at){j.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[Ct]=[];for(let Ut=0;Ut<C.mipmaps.length;Ut++)j.__webglFramebuffer[Ct][Ut]=r.createFramebuffer()}else j.__webglFramebuffer[Ct]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let Ct=0;Ct<C.mipmaps.length;Ct++)j.__webglFramebuffer[Ct]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(Wt)for(let Ct=0,Ut=dt.length;Ct<Ut;Ct++){let ge=i.get(dt[Ct]);ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture(),o.memory.textures++)}if(z.samples>0&&Rt(z)===!1){j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Ct=0;Ct<dt.length;Ct++){let Ut=dt[Ct];j.__webglColorRenderbuffer[Ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[Ct]);let ge=s.convert(Ut.format,Ut.colorSpace),_t=s.convert(Ut.type),Ht=y(Ut.internalFormat,ge,_t,Ut.colorSpace,z.isXRRenderTarget===!0),Jt=gt(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt,Ht,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,j.__webglColorRenderbuffer[Ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),mt(j.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(at){e.bindTexture(r.TEXTURE_CUBE_MAP,rt.__webglTexture),Vt(r.TEXTURE_CUBE_MAP,C);for(let Ct=0;Ct<6;Ct++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ut=0;Ut<C.mipmaps.length;Ut++)Nt(j.__webglFramebuffer[Ct][Ut],z,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut);else Nt(j.__webglFramebuffer[Ct],z,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);p(C)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let Ct=0,Ut=dt.length;Ct<Ut;Ct++){let ge=dt[Ct],_t=i.get(ge);e.bindTexture(r.TEXTURE_2D,_t.__webglTexture),Vt(r.TEXTURE_2D,ge),Nt(j.__webglFramebuffer,z,ge,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,0),p(ge)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let Ct=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Ct=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Ct,rt.__webglTexture),Vt(Ct,C),C.mipmaps&&C.mipmaps.length>0)for(let Ut=0;Ut<C.mipmaps.length;Ut++)Nt(j.__webglFramebuffer[Ut],z,C,r.COLOR_ATTACHMENT0,Ct,Ut);else Nt(j.__webglFramebuffer,z,C,r.COLOR_ATTACHMENT0,Ct,0);p(C)&&m(Ct),e.unbindTexture()}z.depthBuffer&&ie(z)}function ft(z){let C=z.textures;for(let j=0,rt=C.length;j<rt;j++){let dt=C[j];if(p(dt)){let at=_(z),Wt=i.get(dt).__webglTexture;e.bindTexture(at,Wt),m(at),e.unbindTexture()}}}let Mt=[],N=[];function Bt(z){if(z.samples>0){if(Rt(z)===!1){let C=z.textures,j=z.width,rt=z.height,dt=r.COLOR_BUFFER_BIT,at=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Wt=i.get(z),Ct=C.length>1;if(Ct)for(let Ut=0;Ut<C.length;Ut++)e.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ut=0;Ut<C.length;Ut++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(dt|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(dt|=r.STENCIL_BUFFER_BIT)),Ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ut]);let ge=i.get(C[Ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ge,0)}r.blitFramebuffer(0,0,j,rt,0,0,j,rt,dt,r.NEAREST),a===!0&&(Mt.length=0,N.length=0,Mt.push(r.COLOR_ATTACHMENT0+Ut),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Mt.push(at),N.push(at),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ct)for(let Ut=0;Ut<C.length;Ut++){e.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ut]);let ge=i.get(C[Ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ut,r.TEXTURE_2D,ge,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&a){let C=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function gt(z){return Math.min(n.maxSamples,z.samples)}function Rt(z){let C=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Et(z){let C=o.render.frame;h.get(z)!==C&&(h.set(z,C),z.update())}function Dt(z,C){let j=z.colorSpace,rt=z.format,dt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||j!==hr&&j!==Bn&&(ye.getTransfer(j)===Ee?(rt!==Qi||dt!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function kt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=V,this.setTexture2D=tt,this.setTexture2DArray=K,this.setTexture3D=ot,this.setTextureCube=Q,this.rebindTextures=Qt,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Rt}function yv(r,t){function e(i,n=Bn){let s,o=ye.getTransfer(n);if(i===En)return r.UNSIGNED_BYTE;if(i===Oc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Hc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Pf)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Rf)return r.BYTE;if(i===Cf)return r.SHORT;if(i===Xr)return r.UNSIGNED_SHORT;if(i===Fc)return r.INT;if(i===ls)return r.UNSIGNED_INT;if(i===on)return r.FLOAT;if(i===Fi)return r.HALF_FLOAT;if(i===If)return r.ALPHA;if(i===Lf)return r.RGB;if(i===Qi)return r.RGBA;if(i===zf)return r.LUMINANCE;if(i===Df)return r.LUMINANCE_ALPHA;if(i===qs)return r.DEPTH_COMPONENT;if(i===er)return r.DEPTH_STENCIL;if(i===Gc)return r.RED;if(i===Vc)return r.RED_INTEGER;if(i===kf)return r.RG;if(i===Wc)return r.RG_INTEGER;if(i===Xc)return r.RGBA_INTEGER;if(i===jo||i===Qo||i===ta||i===ea)if(o===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===jo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===jo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xh||i===vh||i===yh||i===_h)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_h)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mh||i===bh||i===Sh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Mh||i===bh)return o===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Sh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wh||i===Eh||i===Th||i===Ah||i===Rh||i===Ch||i===Ph||i===Ih||i===Lh||i===zh||i===Dh||i===kh||i===Uh||i===Nh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ch)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ph)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ih)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nh)return o===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ia||i===Bh||i===Fh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ia)return o===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uf||i===Oh||i===Hh||i===Gh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ia)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Oh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var sc=class extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xe=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},_v={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(_v)))}return l!==null&&(l.visible=n!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new Ai,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new We({vertexShader:Mv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new je(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oc=class extends Gn{constructor(t,e){super();let i=this,n=null,s=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new rc,p=e.getContextAttributes(),m=null,_=null,y=[],v=[],E=new ht,b=null,R=new mi;R.viewport=new Re;let A=new mi;A.viewport=new Re;let S=[R,A],M=new sc,L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let xt=y[st];return xt===void 0&&(xt=new Hr,y[st]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(st){let xt=y[st];return xt===void 0&&(xt=new Hr,y[st]=xt),xt.getGripSpace()},this.getHand=function(st){let xt=y[st];return xt===void 0&&(xt=new Hr,y[st]=xt),xt.getHandSpace()};function B(st){let xt=v.indexOf(st.inputSource);if(xt===-1)return;let Nt=y[xt];Nt!==void 0&&(Nt.update(st.inputSource,st.frame,c||o),Nt.dispatchEvent({type:st.type,data:st.inputSource}))}function X(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",tt);for(let st=0;st<y.length;st++){let xt=v[st];xt!==null&&(v[st]=null,y[st].disconnect(xt))}L=null,V=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,n=null,_=null,me.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){s=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){l=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(st){if(n=st,n!==null){if(m=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",X),n.addEventListener("inputsourceschange",tt),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),n.renderState.layers===void 0){let xt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,xt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new hi(d.framebufferWidth,d.framebufferHeight,{format:Qi,type:En,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let xt=null,Nt=null,mt=null;p.depth&&(mt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=p.stencil?er:qs,Nt=p.stencil?tr:ls);let Yt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};u=new XRWebGLBinding(n,e),f=u.createProjectionLayer(Yt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new hi(f.textureWidth,f.textureHeight,{format:Qi,type:En,depthTexture:new da(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await n.requestReferenceSpace(l),me.setContext(n),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt(st){for(let xt=0;xt<st.removed.length;xt++){let Nt=st.removed[xt],mt=v.indexOf(Nt);mt>=0&&(v[mt]=null,y[mt].disconnect(Nt))}for(let xt=0;xt<st.added.length;xt++){let Nt=st.added[xt],mt=v.indexOf(Nt);if(mt===-1){for(let ie=0;ie<y.length;ie++)if(ie>=v.length){v.push(Nt),mt=ie;break}else if(v[ie]===null){v[ie]=Nt,mt=ie;break}if(mt===-1)break}let Yt=y[mt];Yt&&Yt.connect(Nt)}}let K=new k,ot=new k;function Q(st,xt,Nt){K.setFromMatrixPosition(xt.matrixWorld),ot.setFromMatrixPosition(Nt.matrixWorld);let mt=K.distanceTo(ot),Yt=xt.projectionMatrix.elements,ie=Nt.projectionMatrix.elements,Qt=Yt[14]/(Yt[10]-1),ve=Yt[14]/(Yt[10]+1),ft=(Yt[9]+1)/Yt[5],Mt=(Yt[9]-1)/Yt[5],N=(Yt[8]-1)/Yt[0],Bt=(ie[8]+1)/ie[0],gt=Qt*N,Rt=Qt*Bt,Et=mt/(-N+Bt),Dt=Et*-N;if(xt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Dt),st.translateZ(Et),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Yt[10]===-1)st.projectionMatrix.copy(xt.projectionMatrix),st.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let kt=Qt+Et,z=ve+Et,C=gt-Dt,j=Rt+(mt-Dt),rt=ft*ve/z*kt,dt=Mt*ve/z*kt;st.projectionMatrix.makePerspective(C,j,rt,dt,kt,z),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function yt(st,xt){xt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(xt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(n===null)return;let xt=st.near,Nt=st.far;x.texture!==null&&(x.depthNear>0&&(xt=x.depthNear),x.depthFar>0&&(Nt=x.depthFar)),M.near=A.near=R.near=xt,M.far=A.far=R.far=Nt,(L!==M.near||V!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,V=M.far),R.layers.mask=st.layers.mask|2,A.layers.mask=st.layers.mask|4,M.layers.mask=R.layers.mask|A.layers.mask;let mt=st.parent,Yt=M.cameras;yt(M,mt);for(let ie=0;ie<Yt.length;ie++)yt(Yt[ie],mt);Yt.length===2?Q(M,R,A):M.projectionMatrix.copy(R.projectionMatrix),wt(st,M,mt)};function wt(st,xt,Nt){Nt===null?st.matrix.copy(xt.matrixWorld):(st.matrix.copy(Nt.matrixWorld),st.matrix.invert(),st.matrix.multiply(xt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(xt.projectionMatrix),st.projectionMatrixInverse.copy(xt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Yr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return a},this.setFoveation=function(st){a=st,f!==null&&(f.fixedFoveation=st),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=st)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Tt=null;function Vt(st,xt){if(h=xt.getViewerPose(c||o),g=xt,h!==null){let Nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let mt=!1;Nt.length!==M.cameras.length&&(M.cameras.length=0,mt=!0);for(let ie=0;ie<Nt.length;ie++){let Qt=Nt[ie],ve=null;if(d!==null)ve=d.getViewport(Qt);else{let Mt=u.getViewSubImage(f,Qt);ve=Mt.viewport,ie===0&&(t.setRenderTargetTextures(_,Mt.colorTexture,f.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(_))}let ft=S[ie];ft===void 0&&(ft=new mi,ft.layers.enable(ie),ft.viewport=new Re,S[ie]=ft),ft.matrix.fromArray(Qt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(Qt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ve.x,ve.y,ve.width,ve.height),ie===0&&(M.matrix.copy(ft.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),mt===!0&&M.cameras.push(ft)}let Yt=n.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){let ie=u.getDepthInformation(Nt[0]);ie&&ie.isValid&&ie.texture&&x.init(t,ie,n.renderState)}}for(let Nt=0;Nt<y.length;Nt++){let mt=v[Nt],Yt=y[Nt];mt!==null&&Yt!==void 0&&Yt.update(mt,xt,c||o)}Tt&&Tt(st,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),g=null}let me=new Hf;me.setAnimationLoop(Vt),this.setAnimationLoop=function(st){Tt=st},this.dispose=function(){}}},is=new Ci,Sv=new ue;function wv(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Of(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&l(p,m)):m.isPointsMaterial?a(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ri&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ri&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(p.envMap.value=y,is.copy(v),is.x*=-1,is.y*=-1,is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),p.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(is)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function l(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function a(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ri&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ev(r,t,e,i){let n={},s={},o=[],l=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function a(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=n[_.id];v===void 0&&(g(_),v=h(_),n[_.id]=v,_.addEventListener("dispose",p));let E=y.program;i.updateUBOMapping(_,E);let b=t.render.frame;s[_.id]!==b&&(f(_),s[_.id]=b)}function h(_){let y=u();_.__bindingPointIndex=y;let v=r.createBuffer(),E=_.__size,b=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,E,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<l;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=n[_.id],v=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let b=0,R=v.length;b<R;b++){let A=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,M=A.length;S<M;S++){let L=A[S];if(d(L,b,S,E)===!0){let V=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],X=0;for(let tt=0;tt<B.length;tt++){let K=B[tt],ot=x(K);typeof K=="number"||typeof K=="boolean"?(L.__data[0]=K,r.bufferSubData(r.UNIFORM_BUFFER,V+X,L.__data)):K.isMatrix3?(L.__data[0]=K.elements[0],L.__data[1]=K.elements[1],L.__data[2]=K.elements[2],L.__data[3]=0,L.__data[4]=K.elements[3],L.__data[5]=K.elements[4],L.__data[6]=K.elements[5],L.__data[7]=0,L.__data[8]=K.elements[6],L.__data[9]=K.elements[7],L.__data[10]=K.elements[8],L.__data[11]=0):(K.toArray(L.__data,X),X+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,y,v,E){let b=_.value,R=y+"_"+v;if(E[R]===void 0)return typeof b=="number"||typeof b=="boolean"?E[R]=b:E[R]=b.clone(),!0;{let A=E[R];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return E[R]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(_){let y=_.uniforms,v=0,E=16;for(let R=0,A=y.length;R<A;R++){let S=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,L=S.length;M<L;M++){let V=S[M],B=Array.isArray(V.value)?V.value:[V.value];for(let X=0,tt=B.length;X<tt;X++){let K=B[X],ot=x(K),Q=v%E,yt=Q%ot.boundary,wt=Q+yt;v+=yt,wt!==0&&E-wt<ot.storage&&(v+=E-wt),V.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=ot.storage}}}let b=v%E;return b>0&&(v+=E-b),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function m(){for(let _ in n)r.deleteBuffer(n[_]);o=[],n={},s={}}return{bind:a,update:c,dispose:m}}var pa=class{constructor(t={}){let{canvas:e=Pp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=On,this.toneMappingExposure=1;let v=this,E=!1,b=0,R=0,A=null,S=-1,M=null,L=new Re,V=new Re,B=null,X=new St(0),tt=0,K=e.width,ot=e.height,Q=1,yt=null,wt=null,Tt=new Re(0,0,K,ot),Vt=new Re(0,0,K,ot),me=!1,st=new Zr,xt=!1,Nt=!1,mt=new ue,Yt=new ue,ie=new k,Qt=new Re,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Mt(){return A===null?Q:1}let N=i;function Bt(I,q){return e.getContext(I,q)}try{let I={alpha:!0,depth:n,stencil:s,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),N===null){let q="webgl2";if(N=Bt(q,I),N===null)throw Bt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let gt,Rt,Et,Dt,kt,z,C,j,rt,dt,at,Wt,Ct,Ut,ge,_t,Ht,Jt,ne,Ft,Kt,ae,Ae,Y;function Lt(){gt=new Hg(N),gt.init(),ae=new yv(N,gt),Rt=new kg(N,gt,t,ae),Et=new gv(N,gt),Rt.reverseDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),Dt=new Wg(N),kt=new nv,z=new vv(N,gt,Et,kt,Rt,ae,Dt),C=new Ng(v),j=new Og(v),rt=new Kp(N),Ae=new zg(N,rt),dt=new Gg(N,rt,Dt,Ae),at=new Yg(N,dt,rt,Dt),ne=new Xg(N,Rt,z),_t=new Ug(kt),Wt=new iv(v,C,j,gt,Rt,Ae,_t),Ct=new wv(v,kt),Ut=new rv,ge=new uv(gt),Jt=new Lg(v,C,j,Et,at,d,a),Ht=new pv(v,at,Rt),Y=new Ev(N,Dt,Rt,Et),Ft=new Dg(N,gt,Dt),Kt=new Vg(N,gt,Dt),Dt.programs=Wt.programs,v.capabilities=Rt,v.extensions=gt,v.properties=kt,v.renderLists=Ut,v.shadowMap=Ht,v.state=Et,v.info=Dt}Lt();let et=new oc(v,N);this.xr=et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let I=gt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=gt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(I){I!==void 0&&(Q=I,this.setSize(K,ot,!1))},this.getSize=function(I){return I.set(K,ot)},this.setSize=function(I,q,w=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=I,ot=q,e.width=Math.floor(I*Q),e.height=Math.floor(q*Q),w===!0&&(e.style.width=I+"px",e.style.height=q+"px"),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(K*Q,ot*Q).floor()},this.setDrawingBufferSize=function(I,q,w){K=I,ot=q,Q=w,e.width=Math.floor(I*w),e.height=Math.floor(q*w),this.setViewport(0,0,I,q)},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(Tt)},this.setViewport=function(I,q,w,P){I.isVector4?Tt.set(I.x,I.y,I.z,I.w):Tt.set(I,q,w,P),Et.viewport(L.copy(Tt).multiplyScalar(Q).round())},this.getScissor=function(I){return I.copy(Vt)},this.setScissor=function(I,q,w,P){I.isVector4?Vt.set(I.x,I.y,I.z,I.w):Vt.set(I,q,w,P),Et.scissor(V.copy(Vt).multiplyScalar(Q).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(I){Et.setScissorTest(me=I)},this.setOpaqueSort=function(I){yt=I},this.setTransparentSort=function(I){wt=I},this.getClearColor=function(I){return I.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(I=!0,q=!0,w=!0){let P=0;if(I){let T=!1;if(A!==null){let D=A.texture.format;T=D===Xc||D===Wc||D===Vc}if(T){let D=A.texture.type,U=D===En||D===ls||D===Xr||D===tr||D===Oc||D===Hc,H=Jt.getClearColor(),O=Jt.getClearAlpha(),G=H.r,nt=H.g,it=H.b;U?(g[0]=G,g[1]=nt,g[2]=it,g[3]=O,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=G,x[1]=nt,x[2]=it,x[3]=O,N.clearBufferiv(N.COLOR,0,x))}else P|=N.COLOR_BUFFER_BIT}q&&(P|=N.DEPTH_BUFFER_BIT),w&&(P|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Ut.dispose(),ge.dispose(),kt.dispose(),C.dispose(),j.dispose(),at.dispose(),Ae.dispose(),Y.dispose(),Wt.dispose(),et.dispose(),et.removeEventListener("sessionstart",Ei),et.removeEventListener("sessionend",mn),Ti.stop()};function ct(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let I=Dt.autoReset,q=Ht.enabled,w=Ht.autoUpdate,P=Ht.needsUpdate,T=Ht.type;Lt(),Dt.autoReset=I,Ht.enabled=q,Ht.autoUpdate=w,Ht.needsUpdate=P,Ht.type=T}function Pt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function re(I){let q=I.target;q.removeEventListener("dispose",re),Ne(q)}function Ne(I){ii(I),kt.remove(I)}function ii(I){let q=kt.get(I).programs;q!==void 0&&(q.forEach(function(w){Wt.releaseProgram(w)}),I.isShaderMaterial&&Wt.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,w,P,T,D){q===null&&(q=ve);let U=T.isMesh&&T.matrixWorld.determinant()<0,H=vo(I,q,w,P,T);Et.setMaterial(P,U);let O=w.index,G=1;if(P.wireframe===!0){if(O=dt.getWireframeAttribute(w),O===void 0)return;G=2}let nt=w.drawRange,it=w.attributes.position,F=nt.start*G,W=(nt.start+nt.count)*G;D!==null&&(F=Math.max(F,D.start*G),W=Math.min(W,(D.start+D.count)*G)),O!==null?(F=Math.max(F,0),W=Math.min(W,O.count)):it!=null&&(F=Math.max(F,0),W=Math.min(W,it.count));let Z=W-F;if(Z<0||Z===1/0)return;Ae.setup(T,P,H,w,O);let lt,vt=Ft;if(O!==null&&(lt=rt.get(O),vt=Kt,vt.setIndex(lt)),T.isMesh)P.wireframe===!0?(Et.setLineWidth(P.wireframeLinewidth*Mt()),vt.setMode(N.LINES)):vt.setMode(N.TRIANGLES);else if(T.isLine){let pt=P.linewidth;pt===void 0&&(pt=1),Et.setLineWidth(pt*Mt()),T.isLineSegments?vt.setMode(N.LINES):T.isLineLoop?vt.setMode(N.LINE_LOOP):vt.setMode(N.LINE_STRIP)}else T.isPoints?vt.setMode(N.POINTS):T.isSprite&&vt.setMode(N.TRIANGLES);if(T.isBatchedMesh)if(T._multiDrawInstances!==null)vt.renderMultiDrawInstances(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount,T._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))vt.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else{let pt=T._multiDrawStarts,Gt=T._multiDrawCounts,Ot=T._multiDrawCount,Me=O?rt.get(O).bytesPerElement:1,Ve=kt.get(P).currentProgram.getUniforms();for(let se=0;se<Ot;se++)Ve.setValue(N,"_gl_DrawID",se),vt.render(pt[se]/Me,Gt[se])}else if(T.isInstancedMesh)vt.renderInstances(F,Z,T.count);else if(w.isInstancedBufferGeometry){let pt=w._maxInstanceCount!==void 0?w._maxInstanceCount:1/0,Gt=Math.min(w.instanceCount,pt);vt.renderInstances(F,Z,Gt)}else vt.render(F,Z)};function _e(I,q,w){I.transparent===!0&&I.side===Ue&&I.forceSinglePass===!1?(I.side=ri,I.needsUpdate=!0,In(I,q,w),I.side=Hn,I.needsUpdate=!0,In(I,q,w),I.side=Ue):In(I,q,w)}this.compile=function(I,q,w=null){w===null&&(w=I),m=ge.get(w),m.init(q),y.push(m),w.traverseVisible(function(T){T.isLight&&T.layers.test(q.layers)&&(m.pushLight(T),T.castShadow&&m.pushShadow(T))}),I!==w&&I.traverseVisible(function(T){T.isLight&&T.layers.test(q.layers)&&(m.pushLight(T),T.castShadow&&m.pushShadow(T))}),m.setupLights();let P=new Set;return I.traverse(function(T){if(!(T.isMesh||T.isPoints||T.isLine||T.isSprite))return;let D=T.material;if(D)if(Array.isArray(D))for(let U=0;U<D.length;U++){let H=D[U];_e(H,w,T),P.add(H)}else _e(D,w,T),P.add(D)}),y.pop(),m=null,P},this.compileAsync=function(I,q,w=null){let P=this.compile(I,q,w);return new Promise(T=>{function D(){if(P.forEach(function(U){kt.get(U).currentProgram.isReady()&&P.delete(U)}),P.size===0){T(I);return}setTimeout(D,10)}gt.get("KHR_parallel_shader_compile")!==null?D():setTimeout(D,10)})};let vi=null;function wi(I){vi&&vi(I)}function Ei(){Ti.stop()}function mn(){Ti.start()}let Ti=new Hf;Ti.setAnimationLoop(wi),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(I){vi=I,et.setAnimationLoop(I),I===null?Ti.stop():Ti.start()},et.addEventListener("sessionstart",Ei),et.addEventListener("sessionend",mn),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(q),q=et.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,q,A),m=ge.get(I,y.length),m.init(q),y.push(m),Yt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),st.setFromProjectionMatrix(Yt),Nt=this.localClippingEnabled,xt=_t.init(this.clippingPlanes,Nt),p=Ut.get(I,_.length),p.init(),_.push(p),et.enabled===!0&&et.isPresenting===!0){let D=v.xr.getDepthSensingMesh();D!==null&&nn(D,q,-1/0,v.sortObjects)}nn(I,q,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(yt,wt),ft=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ft&&Jt.addToRenderList(p,I),this.info.render.frame++,xt===!0&&_t.beginShadows();let w=m.state.shadowsArray;Ht.render(w,I,q),xt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let P=p.opaque,T=p.transmissive;if(m.setupLights(),q.isArrayCamera){let D=q.cameras;if(T.length>0)for(let U=0,H=D.length;U<H;U++){let O=D[U];Ss(P,T,I,O)}ft&&Jt.render(I);for(let U=0,H=D.length;U<H;U++){let O=D[U];br(p,I,O,O.viewport)}}else T.length>0&&Ss(P,T,I,q),ft&&Jt.render(I),br(p,I,q);A!==null&&(z.updateMultisampleRenderTarget(A),z.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(v,I,q),Ae.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],xt===!0&&_t.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function nn(I,q,w,P){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)w=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||st.intersectsSprite(I)){P&&Qt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Yt);let U=at.update(I),H=I.material;H.visible&&p.push(I,U,H,w,Qt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||st.intersectsObject(I))){let U=at.update(I),H=I.material;if(P&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Qt.copy(I.boundingSphere.center)):(U.boundingSphere===null&&U.computeBoundingSphere(),Qt.copy(U.boundingSphere.center)),Qt.applyMatrix4(I.matrixWorld).applyMatrix4(Yt)),Array.isArray(H)){let O=U.groups;for(let G=0,nt=O.length;G<nt;G++){let it=O[G],F=H[it.materialIndex];F&&F.visible&&p.push(I,U,F,w,Qt.z,it)}}else H.visible&&p.push(I,U,H,w,Qt.z,null)}}let D=I.children;for(let U=0,H=D.length;U<H;U++)nn(D[U],q,w,P)}function br(I,q,w,P){let T=I.opaque,D=I.transmissive,U=I.transparent;m.setupLightsView(w),xt===!0&&_t.setGlobalState(v.clippingPlanes,w),P&&Et.viewport(L.copy(P)),T.length>0&&$n(T,q,w),D.length>0&&$n(D,q,w),U.length>0&&$n(U,q,w),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ss(I,q,w,P){if((w.isScene===!0?w.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[P.id]===void 0&&(m.state.transmissionRenderTarget[P.id]=new hi(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Fi:En,minFilter:as,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let D=m.state.transmissionRenderTarget[P.id],U=P.viewport||L;D.setSize(U.z,U.w);let H=v.getRenderTarget();v.setRenderTarget(D),v.getClearColor(X),tt=v.getClearAlpha(),tt<1&&v.setClearColor(16777215,.5),v.clear(),ft&&Jt.render(w);let O=v.toneMapping;v.toneMapping=On;let G=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),m.setupLightsView(P),xt===!0&&_t.setGlobalState(v.clippingPlanes,P),$n(I,w,P),z.updateMultisampleRenderTarget(D),z.updateRenderTargetMipmap(D),gt.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let it=0,F=q.length;it<F;it++){let W=q[it],Z=W.object,lt=W.geometry,vt=W.material,pt=W.group;if(vt.side===Ue&&Z.layers.test(P.layers)){let Gt=vt.side;vt.side=ri,vt.needsUpdate=!0,ws(Z,w,P,lt,vt,pt),vt.side=Gt,vt.needsUpdate=!0,nt=!0}}nt===!0&&(z.updateMultisampleRenderTarget(D),z.updateRenderTargetMipmap(D))}v.setRenderTarget(H),v.setClearColor(X,tt),G!==void 0&&(P.viewport=G),v.toneMapping=O}function $n(I,q,w){let P=q.isScene===!0?q.overrideMaterial:null;for(let T=0,D=I.length;T<D;T++){let U=I[T],H=U.object,O=U.geometry,G=P===null?U.material:P,nt=U.group;H.layers.test(w.layers)&&ws(H,q,w,O,G,nt)}}function ws(I,q,w,P,T,D){I.onBeforeRender(v,q,w,P,T,D),I.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),T.onBeforeRender(v,q,w,P,I,D),T.transparent===!0&&T.side===Ue&&T.forceSinglePass===!1?(T.side=ri,T.needsUpdate=!0,v.renderBufferDirect(w,q,P,T,I,D),T.side=Hn,T.needsUpdate=!0,v.renderBufferDirect(w,q,P,T,I,D),T.side=Ue):v.renderBufferDirect(w,q,P,T,I,D),I.onAfterRender(v,q,w,P,T,D)}function In(I,q,w){q.isScene!==!0&&(q=ve);let P=kt.get(I),T=m.state.lights,D=m.state.shadowsArray,U=T.state.version,H=Wt.getParameters(I,T.state,D,q,w),O=Wt.getProgramCacheKey(H),G=P.programs;P.environment=I.isMeshStandardMaterial?q.environment:null,P.fog=q.fog,P.envMap=(I.isMeshStandardMaterial?j:C).get(I.envMap||P.environment),P.envMapRotation=P.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,G===void 0&&(I.addEventListener("dispose",re),G=new Map,P.programs=G);let nt=G.get(O);if(nt!==void 0){if(P.currentProgram===nt&&P.lightsStateVersion===U)return wr(I,H),nt}else H.uniforms=Wt.getUniforms(I),I.onBeforeCompile(H,v),nt=Wt.acquireProgram(H,O),G.set(O,nt),P.uniforms=H.uniforms;let it=P.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(it.clippingPlanes=_t.uniform),wr(I,H),P.needsLights=Er(I),P.lightsStateVersion=U,P.needsLights&&(it.ambientLightColor.value=T.state.ambient,it.lightProbe.value=T.state.probe,it.directionalLights.value=T.state.directional,it.directionalLightShadows.value=T.state.directionalShadow,it.spotLights.value=T.state.spot,it.spotLightShadows.value=T.state.spotShadow,it.rectAreaLights.value=T.state.rectArea,it.ltc_1.value=T.state.rectAreaLTC1,it.ltc_2.value=T.state.rectAreaLTC2,it.pointLights.value=T.state.point,it.pointLightShadows.value=T.state.pointShadow,it.hemisphereLights.value=T.state.hemi,it.directionalShadowMap.value=T.state.directionalShadowMap,it.directionalShadowMatrix.value=T.state.directionalShadowMatrix,it.spotShadowMap.value=T.state.spotShadowMap,it.spotLightMatrix.value=T.state.spotLightMatrix,it.spotLightMap.value=T.state.spotLightMap,it.pointShadowMap.value=T.state.pointShadowMap,it.pointShadowMatrix.value=T.state.pointShadowMatrix),P.currentProgram=nt,P.uniformsList=null,nt}function Sr(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=$s.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function wr(I,q){let w=kt.get(I);w.outputColorSpace=q.outputColorSpace,w.batching=q.batching,w.batchingColor=q.batchingColor,w.instancing=q.instancing,w.instancingColor=q.instancingColor,w.instancingMorph=q.instancingMorph,w.skinning=q.skinning,w.morphTargets=q.morphTargets,w.morphNormals=q.morphNormals,w.morphColors=q.morphColors,w.morphTargetsCount=q.morphTargetsCount,w.numClippingPlanes=q.numClippingPlanes,w.numIntersection=q.numClipIntersection,w.vertexAlphas=q.vertexAlphas,w.vertexTangents=q.vertexTangents,w.toneMapping=q.toneMapping}function vo(I,q,w,P,T){q.isScene!==!0&&(q=ve),z.resetTextureUnits();let D=q.fog,U=P.isMeshStandardMaterial?q.environment:null,H=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:hr,O=(P.isMeshStandardMaterial?j:C).get(P.envMap||U),G=P.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,nt=!!w.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),it=!!w.morphAttributes.position,F=!!w.morphAttributes.normal,W=!!w.morphAttributes.color,Z=On;P.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Z=v.toneMapping);let lt=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,vt=lt!==void 0?lt.length:0,pt=kt.get(P),Gt=m.state.lights;if(xt===!0&&(Nt===!0||I!==M)){let ze=I===M&&P.id===S;_t.setState(P,I,ze)}let Ot=!1;P.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==Gt.state.version||pt.outputColorSpace!==H||T.isBatchedMesh&&pt.batching===!1||!T.isBatchedMesh&&pt.batching===!0||T.isBatchedMesh&&pt.batchingColor===!0&&T.colorTexture===null||T.isBatchedMesh&&pt.batchingColor===!1&&T.colorTexture!==null||T.isInstancedMesh&&pt.instancing===!1||!T.isInstancedMesh&&pt.instancing===!0||T.isSkinnedMesh&&pt.skinning===!1||!T.isSkinnedMesh&&pt.skinning===!0||T.isInstancedMesh&&pt.instancingColor===!0&&T.instanceColor===null||T.isInstancedMesh&&pt.instancingColor===!1&&T.instanceColor!==null||T.isInstancedMesh&&pt.instancingMorph===!0&&T.morphTexture===null||T.isInstancedMesh&&pt.instancingMorph===!1&&T.morphTexture!==null||pt.envMap!==O||P.fog===!0&&pt.fog!==D||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==_t.numPlanes||pt.numIntersection!==_t.numIntersection)||pt.vertexAlphas!==G||pt.vertexTangents!==nt||pt.morphTargets!==it||pt.morphNormals!==F||pt.morphColors!==W||pt.toneMapping!==Z||pt.morphTargetsCount!==vt)&&(Ot=!0):(Ot=!0,pt.__version=P.version);let Me=pt.currentProgram;Ot===!0&&(Me=In(P,q,T));let Ve=!1,se=!1,Le=!1,fe=Me.getUniforms(),ni=pt.uniforms;if(Et.useProgram(Me.program)&&(Ve=!0,se=!0,Le=!0),P.id!==S&&(S=P.id,se=!0),Ve||M!==I){Et.buffers.depth.getReversed()?(mt.copy(I.projectionMatrix),Lp(mt),zp(mt),fe.setValue(N,"projectionMatrix",mt)):fe.setValue(N,"projectionMatrix",I.projectionMatrix),fe.setValue(N,"viewMatrix",I.matrixWorldInverse);let Di=fe.map.cameraPosition;Di!==void 0&&Di.setValue(N,ie.setFromMatrixPosition(I.matrixWorld)),Rt.logarithmicDepthBuffer&&fe.setValue(N,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&fe.setValue(N,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,se=!0,Le=!0)}if(T.isSkinnedMesh){fe.setOptional(N,T,"bindMatrix"),fe.setOptional(N,T,"bindMatrixInverse");let ze=T.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),fe.setValue(N,"boneTexture",ze.boneTexture,z))}T.isBatchedMesh&&(fe.setOptional(N,T,"batchingTexture"),fe.setValue(N,"batchingTexture",T._matricesTexture,z),fe.setOptional(N,T,"batchingIdTexture"),fe.setValue(N,"batchingIdTexture",T._indirectTexture,z),fe.setOptional(N,T,"batchingColorTexture"),T._colorsTexture!==null&&fe.setValue(N,"batchingColorTexture",T._colorsTexture,z));let zi=w.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&ne.update(T,w,Me),(se||pt.receiveShadow!==T.receiveShadow)&&(pt.receiveShadow=T.receiveShadow,fe.setValue(N,"receiveShadow",T.receiveShadow)),P.isMeshGouraudMaterial&&P.envMap!==null&&(ni.envMap.value=O,ni.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1),P.isMeshStandardMaterial&&P.envMap===null&&q.environment!==null&&(ni.envMapIntensity.value=q.environmentIntensity),se&&(fe.setValue(N,"toneMappingExposure",v.toneMappingExposure),pt.needsLights&&Sl(ni,Le),D&&P.fog===!0&&Ct.refreshFogUniforms(ni,D),Ct.refreshMaterialUniforms(ni,P,Q,ot,m.state.transmissionRenderTarget[I.id]),$s.upload(N,Sr(pt),ni,z)),P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&($s.upload(N,Sr(pt),ni,z),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&fe.setValue(N,"center",T.center),fe.setValue(N,"modelViewMatrix",T.modelViewMatrix),fe.setValue(N,"normalMatrix",T.normalMatrix),fe.setValue(N,"modelMatrix",T.matrixWorld),P.isShaderMaterial||P.isRawShaderMaterial){let ze=P.uniformsGroups;for(let Di=0,ki=ze.length;Di<ki;Di++){let Jn=ze[Di];Y.update(Jn,Me),Y.bind(Jn,Me)}}return Me}function Sl(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function Er(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,q,w){kt.get(I.texture).__webglTexture=q,kt.get(I.depthTexture).__webglTexture=w;let P=kt.get(I);P.__hasExternalTextures=!0,P.__autoAllocateDepthBuffer=w===void 0,P.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),P.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,q){let w=kt.get(I);w.__webglFramebuffer=q,w.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,w=0){A=I,b=q,R=w;let P=!0,T=null,D=!1,U=!1;if(I){let O=kt.get(I);if(O.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(N.FRAMEBUFFER,null),P=!1;else if(O.__webglFramebuffer===void 0)z.setupRenderTarget(I);else if(O.__hasExternalTextures)z.rebindTextures(I,kt.get(I.texture).__webglTexture,kt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let it=I.depthTexture;if(O.__boundDepthTexture!==it){if(it!==null&&kt.has(it)&&(I.width!==it.image.width||I.height!==it.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(I)}}let G=I.texture;(G.isData3DTexture||G.isDataArrayTexture||G.isCompressedArrayTexture)&&(U=!0);let nt=kt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[q])?T=nt[q][w]:T=nt[q],D=!0):I.samples>0&&z.useMultisampledRTT(I)===!1?T=kt.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?T=nt[w]:T=nt,L.copy(I.viewport),V.copy(I.scissor),B=I.scissorTest}else L.copy(Tt).multiplyScalar(Q).floor(),V.copy(Vt).multiplyScalar(Q).floor(),B=me;if(Et.bindFramebuffer(N.FRAMEBUFFER,T)&&P&&Et.drawBuffers(I,T),Et.viewport(L),Et.scissor(V),Et.setScissorTest(B),D){let O=kt.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,O.__webglTexture,w)}else if(U){let O=kt.get(I.texture),G=q||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,O.__webglTexture,w||0,G)}S=-1},this.readRenderTargetPixels=function(I,q,w,P,T,D,U){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let H=kt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&U!==void 0&&(H=H[U]),H){Et.bindFramebuffer(N.FRAMEBUFFER,H);try{let O=I.texture,G=O.format,nt=O.type;if(!Rt.textureFormatReadable(G)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-P&&w>=0&&w<=I.height-T&&N.readPixels(q,w,P,T,ae.convert(G),ae.convert(nt),D)}finally{let O=A!==null?kt.get(A).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,O)}}},this.readRenderTargetPixelsAsync=async function(I,q,w,P,T,D,U){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let H=kt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&U!==void 0&&(H=H[U]),H){let O=I.texture,G=O.format,nt=O.type;if(!Rt.textureFormatReadable(G))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=I.width-P&&w>=0&&w<=I.height-T){Et.bindFramebuffer(N.FRAMEBUFFER,H);let it=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.bufferData(N.PIXEL_PACK_BUFFER,D.byteLength,N.STREAM_READ),N.readPixels(q,w,P,T,ae.convert(G),ae.convert(nt),0);let F=A!==null?kt.get(A).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,F);let W=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ip(N,W,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,D),N.deleteBuffer(it),N.deleteSync(W),D}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,q=null,w=0){I.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,I=arguments[1]);let P=Math.pow(2,-w),T=Math.floor(I.image.width*P),D=Math.floor(I.image.height*P),U=q!==null?q.x:0,H=q!==null?q.y:0;z.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,w,0,0,U,H,T,D),Et.unbindTexture()},this.copyTextureToTexture=function(I,q,w=null,P=null,T=0){I.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),P=arguments[0]||null,I=arguments[1],q=arguments[2],T=arguments[3]||0,w=null);let D,U,H,O,G,nt,it,F,W,Z=I.isCompressedTexture?I.mipmaps[T]:I.image;w!==null?(D=w.max.x-w.min.x,U=w.max.y-w.min.y,H=w.isBox3?w.max.z-w.min.z:1,O=w.min.x,G=w.min.y,nt=w.isBox3?w.min.z:0):(D=Z.width,U=Z.height,H=Z.depth||1,O=0,G=0,nt=0),P!==null?(it=P.x,F=P.y,W=P.z):(it=0,F=0,W=0);let lt=ae.convert(q.format),vt=ae.convert(q.type),pt;q.isData3DTexture?(z.setTexture3D(q,0),pt=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(z.setTexture2DArray(q,0),pt=N.TEXTURE_2D_ARRAY):(z.setTexture2D(q,0),pt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);let Gt=N.getParameter(N.UNPACK_ROW_LENGTH),Ot=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Me=N.getParameter(N.UNPACK_SKIP_PIXELS),Ve=N.getParameter(N.UNPACK_SKIP_ROWS),se=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Z.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Z.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,O),N.pixelStorei(N.UNPACK_SKIP_ROWS,G),N.pixelStorei(N.UNPACK_SKIP_IMAGES,nt);let Le=I.isDataArrayTexture||I.isData3DTexture,fe=q.isDataArrayTexture||q.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let ni=kt.get(I),zi=kt.get(q),ze=kt.get(ni.__renderTarget),Di=kt.get(zi.__renderTarget);Et.bindFramebuffer(N.READ_FRAMEBUFFER,ze.__webglFramebuffer),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let ki=0;ki<H;ki++)Le&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(I).__webglTexture,T,nt+ki),I.isDepthTexture?(fe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(q).__webglTexture,T,W+ki),N.blitFramebuffer(O,G,D,U,it,F,D,U,N.DEPTH_BUFFER_BIT,N.NEAREST)):fe?N.copyTexSubImage3D(pt,T,it,F,W+ki,O,G,D,U):N.copyTexSubImage2D(pt,T,it,F,W+ki,O,G,D,U);Et.bindFramebuffer(N.READ_FRAMEBUFFER,null),Et.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fe?I.isDataTexture||I.isData3DTexture?N.texSubImage3D(pt,T,it,F,W,D,U,H,lt,vt,Z.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(pt,T,it,F,W,D,U,H,lt,Z.data):N.texSubImage3D(pt,T,it,F,W,D,U,H,lt,vt,Z):I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,T,it,F,D,U,lt,vt,Z.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,T,it,F,Z.width,Z.height,lt,Z.data):N.texSubImage2D(N.TEXTURE_2D,T,it,F,D,U,lt,vt,Z);N.pixelStorei(N.UNPACK_ROW_LENGTH,Gt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ot),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Me),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),N.pixelStorei(N.UNPACK_SKIP_IMAGES,se),T===0&&q.generateMipmaps&&N.generateMipmap(pt),Et.unbindTexture()},this.copyTextureToTexture3D=function(I,q,w=null,P=null,T=0){return I.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),w=arguments[0]||null,P=arguments[1]||null,I=arguments[2],q=arguments[3],T=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,q,w,P,T)},this.initRenderTarget=function(I){kt.get(I).__webglFramebuffer===void 0&&z.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?z.setTextureCube(I,0):I.isData3DTexture?z.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?z.setTexture2DArray(I,0):z.setTexture2D(I,0),Et.unbindTexture()},this.resetState=function(){b=0,R=0,A=null,Et.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var ma=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rr=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ga=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wh,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yi=new k,$r=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)yi.fromBufferAttribute(this,e),yi.applyMatrix4(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yi.fromBufferAttribute(this,e),yi.applyNormalMatrix(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yi.fromBufferAttribute(this,e),yi.transformDirection(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ji(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ji(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ji(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ji(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jr=class extends Vi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Pr=new k,Os=new k,Hs=new k,Gs=new ht,Ir=new ht,Yf=new ue,Oo=new k,Lr=new k,Ho=new k,lf=new ht,jl=new ht,hf=new ht,xa=class extends oi{constructor(t=new Jr){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ga(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new $r(i,3,0,!1)),Fs.setAttribute("uv",new $r(i,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Yf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Hs.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let o=this.center;Go(Oo.set(-.5,-.5,0),Hs,o,Os,n,s),Go(Lr.set(.5,-.5,0),Hs,o,Os,n,s),Go(Ho.set(.5,.5,0),Hs,o,Os,n,s),lf.set(0,0),jl.set(1,0),hf.set(1,1);let l=t.ray.intersectTriangle(Oo,Lr,Ho,!1,Pr);if(l===null&&(Go(Lr.set(-.5,.5,0),Hs,o,Os,n,s),jl.set(0,1),l=t.ray.intersectTriangle(Oo,Ho,Lr,!1,Pr),l===null))return;let a=t.ray.origin.distanceTo(Pr);a<t.near||a>t.far||e.push({distance:a,point:Pr.clone(),uv:Fn.getInterpolation(Pr,Oo,Lr,Ho,lf,jl,hf,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Go(r,t,e,i,n,s){Gs.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(Ir.x=s*Gs.x-n*Gs.y,Ir.y=n*Gs.x+s*Gs.y):Ir.copy(Gs),r.copy(t),r.x+=Ir.x,r.y+=Ir.y,r.applyMatrix4(Yf)}var ac=class extends Ai{constructor(t=null,e=1,i=1,n,s,o,l,a,c=Bi,h=Bi,u,f){super(null,o,l,a,c,h,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends Se{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new ue,cf=new ue,Vo=[],uf=new Tn,Tv=new ue,zr=new At,Dr=new An,Xe=class extends At{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Tv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),uf.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(uf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Dr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let l=0;l<i.length;l++)i[l]=n[o+l]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(i),t.ray.intersectsSphere(Dr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Vs),cf.multiplyMatrices(i,Vs),zr.matrixWorld=cf,zr.raycast(t,Vo);for(let o=0,l=Vo.length;o<l;o++){let a=Vo[o];a.instanceId=s,a.object=this,e.push(a)}Vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ac(new Float32Array(n*this.count),n,this.count,Gc,on));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=n*t;s[a]=l,s.set(i,a+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var hs=class extends Vi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},va=new k,ya=new k,ff=new ue,kr=new qr,Wo=new An,Ql=new k,df=new k,lc=class extends oi{constructor(t=new pe,e=new hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)va.fromBufferAttribute(e,n-1),ya.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=va.distanceTo(ya);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(n),Wo.radius+=s,t.ray.intersectsSphere(Wo)===!1)return;ff.copy(n).invert(),kr.copy(t.ray).applyMatrix4(ff);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=h.getX(x),_=h.getX(x+1),y=Xo(this,t,kr,a,m,_);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=Xo(this,t,kr,a,x,p);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let m=Xo(this,t,kr,a,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Xo(this,t,kr,a,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let l=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Xo(r,t,e,i,n,s){let o=r.geometry.attributes.position;if(va.fromBufferAttribute(o,n),ya.fromBufferAttribute(o,s),e.distanceSqToSegment(va,ya,Ql,df)>i)return;Ql.applyMatrix4(r.matrixWorld);let a=t.ray.origin.distanceTo(Ql);if(!(a<t.near||a>t.far))return{distance:a,point:df.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}var pf=new k,mf=new k,or=class extends lc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)pf.fromBufferAttribute(e,n),mf.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+pf.distanceTo(mf);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jr=class extends Vi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gf=new ue,hc=new qr,Yo=new An,qo=new k,_a=class extends oi{constructor(t=new pe,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(n),Yo.radius+=s,t.ray.intersectsSphere(Yo)===!1)return;gf.copy(n).invert(),hc.copy(t.ray).applyMatrix4(gf);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);qo.fromBufferAttribute(u,p),xf(qo,p,a,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)qo.fromBufferAttribute(u,g),xf(qo,g,a,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let l=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function xf(r,t,e,i,n,s,o){let l=hc.distanceSqToPoint(r);if(l<e){let a=new k;hc.closestPointToPoint(r,a),a.applyMatrix4(i);let c=n.ray.origin.distanceTo(a);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ci=class extends Ai{constructor(t,e,i,n,s,o,l,a,c){super(t,e,i,n,s,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),n=0,s=i.length,o;e?o=e:o=t*i[s-1];let l=0,a=s-1,c;for(;l<=a;)if(n=Math.floor(l+(a-l)/2),c=i[n]-o,c<0)l=n+1;else if(c>0)a=n-1;else{a=n;break}if(n=a,i[n]===o)return n/(s-1);let h=i[n],f=i[n+1]-h,d=(o-h)/f;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),l=this.getPoint(s),a=e||(o.isVector2?new ht:new k);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new k,n=[],s=[],o=[],l=new k,a=new ue;for(let d=0;d<=t;d++){let g=d/t;n[d]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),l.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],l),o[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(n[d-1],n[d]),l.length()>Number.EPSILON){l.normalize();let g=Math.acos(Ke(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(l,g))}o[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(Ke(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(l.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(a.makeRotationAxis(n[g],d*g)),o[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends Wi{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new ht){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let l=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,d=c-this.aY;a=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cc=class extends Qr{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let r=0,t=0,e=0,i=0;function n(s,o,l,a){r=s,t=l,e=-3*s+3*o-2*l-a,i=2*s-2*o+l+a}return{initCatmullRom:function(s,o,l,a,c){n(o,l,c*(l-s),c*(a-o))},initNonuniformCatmullRom:function(s,o,l,a,c,h,u){let f=(o-s)/c-(l-s)/(c+h)+(l-o)/h,d=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,d*=h,n(o,l,f,d)},calc:function(s){let o=s*s,l=o*s;return r+t*s+e*o+i*l}}}var Zo=new k,th=new Zc,eh=new Zc,ih=new Zc,uc=class extends Wi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new k){let i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:a===0&&l===s-1&&(l=s-2,a=1);let c,h;this.closed||l>0?c=n[(l-1)%s]:(Zo.subVectors(n[0],n[1]).add(n[0]),c=Zo);let u=n[l%s],f=n[(l+1)%s];if(this.closed||l+2<s?h=n[(l+2)%s]:(Zo.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),th.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),eh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),ih.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(th.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),eh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ih.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(th.calc(a),eh.calc(a),ih.calc(a)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new k().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vf(r,t,e,i,n){let s=(i-t)*.5,o=(n-e)*.5,l=r*r,a=r*l;return(2*e-2*i+s+o)*a+(-3*e+3*i-2*s-o)*l+s*r+e}function Av(r,t){let e=1-r;return e*e*t}function Rv(r,t){return 2*(1-r)*r*t}function Cv(r,t){return r*r*t}function Gr(r,t,e,i){return Av(r,t)+Rv(r,e)+Cv(r,i)}function Pv(r,t){let e=1-r;return e*e*e*t}function Iv(r,t){let e=1-r;return 3*e*e*r*t}function Lv(r,t){return 3*(1-r)*r*r*t}function zv(r,t){return r*r*r*t}function Vr(r,t,e,i,n){return Pv(r,t)+Iv(r,e)+Lv(r,i)+zv(r,n)}var Ma=class extends Wi{constructor(t=new ht,e=new ht,i=new ht,n=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ht){let i=e,n=this.v0,s=this.v1,o=this.v2,l=this.v3;return i.set(Vr(t,n.x,s.x,o.x,l.x),Vr(t,n.y,s.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fc=class extends Wi{constructor(t=new k,e=new k,i=new k,n=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new k){let i=e,n=this.v0,s=this.v1,o=this.v2,l=this.v3;return i.set(Vr(t,n.x,s.x,o.x,l.x),Vr(t,n.y,s.y,o.y,l.y),Vr(t,n.z,s.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends Wi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends Wi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Wi{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Gr(t,n.x,s.x,o.x),Gr(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pc=class extends Wi{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(Gr(t,n.x,s.x,o.x),Gr(t,n.y,s.y,o.y),Gr(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),l=s-o,a=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(vf(l,a.x,c.x,h.x,u.x),vf(l,a.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ht().fromArray(n))}return this}},mc=Object.freeze({__proto__:null,ArcCurve:cc,CatmullRomCurve3:uc,CubicBezierCurve:Ma,CubicBezierCurve3:fc,EllipseCurve:Qr,LineCurve:ba,LineCurve3:dc,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:pc,SplineCurve:wa}),gc=class extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,l=this.curves[s],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new mc[n.type]().fromJSON(n))}return this}},to=class extends gc{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ba(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new Sa(this.currentPoint.clone(),new ht(t,e),new ht(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){let l=new Ma(this.currentPoint.clone(),new ht(t,e),new ht(i,n),new ht(s,o));return this.curves.push(l),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new wa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,o,l,a),this}absellipse(t,e,i,n,s,o,l,a){let c=new Qr(t,e,i,n,s,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},eo=class r extends pe{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ke(n,0,Math.PI*2);let s=[],o=[],l=[],a=[],c=[],h=1/e,u=new k,f=new ht,d=new k,g=new k,x=new k,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case t.length-1:a.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),a.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){let y=i+_*h*n,v=Math.sin(y),E=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*E,o.push(u.x,u.y,u.z),f.x=_/e,f.y=b/(t.length-1),l.push(f.x,f.y);let R=a[3*b+0]*v,A=a[3*b+1],S=a[3*b+0]*E;c.push(R,A,S)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,E=v,b=v+t.length,R=v+t.length+1,A=v+1;s.push(E,b,A),s.push(R,A,b)}this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Pi=class r extends eo{constructor(t=1,e=1,i=4,n=8){let s=new to;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},Ea=class r extends pe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],l=[],a=[],c=new k,h=new ht;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ee=class r extends pe{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:a};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,x=[],p=i/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function _(){let v=new k,E=new k,b=0,R=(e-t)/i;for(let A=0;A<=s;A++){let S=[],M=A/s,L=M*(e-t)+t;for(let V=0;V<=n;V++){let B=V/n,X=B*a+l,tt=Math.sin(X),K=Math.cos(X);E.x=L*tt,E.y=-M*i+p,E.z=L*K,u.push(E.x,E.y,E.z),v.set(tt,R,K).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-M),S.push(g++)}x.push(S)}for(let A=0;A<n;A++)for(let S=0;S<s;S++){let M=x[S][A],L=x[S+1][A],V=x[S+1][A+1],B=x[S][A+1];(t>0||S!==0)&&(h.push(M,L,B),b+=3),(e>0||S!==s-1)&&(h.push(L,V,B),b+=3)}c.addGroup(m,b,0),m+=b}function y(v){let E=g,b=new ht,R=new k,A=0,S=v===!0?t:e,M=v===!0?1:-1;for(let V=1;V<=n;V++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;let L=g;for(let V=0;V<=n;V++){let X=V/n*a+l,tt=Math.cos(X),K=Math.sin(X);R.x=S*K,R.y=p*M,R.z=S*tt,u.push(R.x,R.y,R.z),f.push(0,M,0),b.x=tt*.5+.5,b.y=K*.5*M+.5,d.push(b.x,b.y),g++}for(let V=0;V<n;V++){let B=E+V,X=L+V;v===!0?h.push(X,X+1,B):h.push(X+1,X,B),A+=3}c.addGroup(m,A,v===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class r extends ee{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,l=Math.PI*2){super(0,t,e,i,n,s,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xc=class r extends pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];l(n),c(i),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let y=new k,v=new k,E=new k;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],v),d(e[b+2],E),a(y,v,E,_)}function a(_,y,v,E){let b=E+1,R=[];for(let A=0;A<=b;A++){R[A]=[];let S=_.clone().lerp(v,A/b),M=y.clone().lerp(v,A/b),L=b-A;for(let V=0;V<=L;V++)V===0&&A===b?R[A][V]=S:R[A][V]=S.clone().lerp(M,V/L)}for(let A=0;A<b;A++)for(let S=0;S<2*(b-A)-1;S++){let M=Math.floor(S/2);S%2===0?(f(R[A][M+1]),f(R[A+1][M]),f(R[A][M])):(f(R[A][M+1]),f(R[A+1][M+1]),f(R[A+1][M]))}}function c(_){let y=new k;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new k;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=p(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],E=o[_+4],b=Math.max(y,v,E),R=Math.min(y,v,E);b>.9&&R<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new k,y=new k,v=new k,E=new k,b=new ht,R=new ht,A=new ht;for(let S=0,M=0;S<s.length;S+=9,M+=6){_.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),b.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),E.copy(_).add(y).add(v).divideScalar(3);let L=p(E);x(b,M+0,_,L),x(R,M+2,y,L),x(A,M+4,v,L)}}function x(_,y,v,E){E<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var cs=class extends to{constructor(t){super(t),this.uuid=ln(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new to().fromJSON(n))}return this}},Dv={triangulate:function(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=qf(r,0,n,e,!0),o=[];if(!s||s.next===s.prev)return o;let l,a,c,h,u,f,d;if(i&&(s=Fv(r,t,s,e)),r.length>80*e){l=c=r[0],a=h=r[1];for(let g=e;g<n;g+=e)u=r[g],f=r[g+1],u<l&&(l=u),f<a&&(a=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-l,h-a),d=d!==0?32767/d:0}return io(s,o,e,l,a,d,0),o}};function qf(r,t,e,i,n){let s,o;if(n===Jv(r,t,e,i)>0)for(s=t;s<e;s+=i)o=yf(s,r[s],r[s+1],o);else for(s=e-i;s>=t;s-=i)o=yf(s,r[s],r[s+1],o);return o&&Fa(o,o.next)&&(so(o),o=o.next),o}function us(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Fa(e,e.next)||Oe(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function io(r,t,e,i,n,s,o){if(!r)return;!o&&s&&Wv(r,i,n,s);let l=r,a,c;for(;r.prev!==r.next;){if(a=r.prev,c=r.next,s?Uv(r,i,n,s):kv(r)){t.push(a.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),so(r),r=c.next,l=c.next;continue}if(r=c,r===l){o?o===1?(r=Nv(us(r),t,e),io(r,t,e,i,n,s,2)):o===2&&Bv(r,t,e,i,n,s):io(us(r),t,e,i,n,s,1);break}}}function kv(r){let t=r.prev,e=r,i=r.next;if(Oe(t,e,i)>=0)return!1;let n=t.x,s=e.x,o=i.x,l=t.y,a=e.y,c=i.y,h=n<s?n<o?n:o:s<o?s:o,u=l<a?l<c?l:c:a<c?a:c,f=n>s?n>o?n:o:s>o?s:o,d=l>a?l>c?l:c:a>c?a:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Xs(n,l,s,a,o,c,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Uv(r,t,e,i){let n=r.prev,s=r,o=r.next;if(Oe(n,s,o)>=0)return!1;let l=n.x,a=s.x,c=o.x,h=n.y,u=s.y,f=o.y,d=l<a?l<c?l:c:a<c?a:c,g=h<u?h<f?h:f:u<f?u:f,x=l>a?l>c?l:c:a>c?a:c,p=h>u?h>f?h:f:u>f?u:f,m=vc(d,g,t,e,i),_=vc(x,p,t,e,i),y=r.prevZ,v=r.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==n&&y!==o&&Xs(l,h,a,u,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==n&&v!==o&&Xs(l,h,a,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==n&&y!==o&&Xs(l,h,a,u,c,f,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==n&&v!==o&&Xs(l,h,a,u,c,f,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Nv(r,t,e){let i=r;do{let n=i.prev,s=i.next.next;!Fa(n,s)&&Zf(n,i,i.next,s)&&no(n,s)&&no(s,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),so(i),so(i.next),i=r=s),i=i.next}while(i!==r);return us(i)}function Bv(r,t,e,i,n,s){let o=r;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&qv(o,l)){let a=$f(o,l);o=us(o,o.next),a=us(a,a.next),io(o,t,e,i,n,s,0),io(a,t,e,i,n,s,0);return}l=l.next}o=o.next}while(o!==r)}function Fv(r,t,e,i){let n=[],s,o,l,a,c;for(s=0,o=t.length;s<o;s++)l=t[s]*i,a=s<o-1?t[s+1]*i:r.length,c=qf(r,l,a,i,!1),c===c.next&&(c.steiner=!0),n.push(Yv(c));for(n.sort(Ov),s=0;s<n.length;s++)e=Hv(n[s],e);return e}function Ov(r,t){return r.x-t.x}function Hv(r,t){let e=Gv(r,t);if(!e)return t;let i=$f(e,r);return us(i,i.next),us(e,e.next)}function Gv(r,t){let e=t,i=-1/0,n,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,n=e.x<e.next.x?e:e.next,f===s))return n}e=e.next}while(e!==t);if(!n)return null;let l=n,a=n.x,c=n.y,h=1/0,u;e=n;do s>=e.x&&e.x>=a&&s!==e.x&&Xs(o<c?s:i,o,a,c,o<c?i:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),no(e,r)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&Vv(n,e)))&&(n=e,h=u)),e=e.next;while(e!==l);return n}function Vv(r,t){return Oe(r.prev,r,t.prev)<0&&Oe(t.next,r,r.next)<0}function Wv(r,t,e,i){let n=r;do n.z===0&&(n.z=vc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,Xv(n)}function Xv(r){let t,e,i,n,s,o,l,a,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,i=e,l=0,t=0;t<c&&(l++,i=i.nextZ,!!i);t++);for(a=c;l>0||a>0&&i;)l!==0&&(a===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,l--):(n=i,i=i.nextZ,a--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;e=i}s.nextZ=null,c*=2}while(o>1);return r}function vc(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Yv(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Xs(r,t,e,i,n,s,o,l){return(n-o)*(t-l)>=(r-o)*(s-l)&&(r-o)*(i-l)>=(e-o)*(t-l)&&(e-o)*(s-l)>=(n-o)*(i-l)}function qv(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Zv(r,t)&&(no(r,t)&&no(t,r)&&$v(r,t)&&(Oe(r.prev,r,t.prev)||Oe(r,t.prev,t))||Fa(r,t)&&Oe(r.prev,r,r.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Fa(r,t){return r.x===t.x&&r.y===t.y}function Zf(r,t,e,i){let n=Jo(Oe(r,t,e)),s=Jo(Oe(r,t,i)),o=Jo(Oe(e,i,r)),l=Jo(Oe(e,i,t));return!!(n!==s&&o!==l||n===0&&$o(r,e,t)||s===0&&$o(r,i,t)||o===0&&$o(e,r,i)||l===0&&$o(e,t,i))}function $o(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Jo(r){return r>0?1:r<0?-1:0}function Zv(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Zf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function no(r,t){return Oe(r.prev,r,r.next)<0?Oe(r,t,r.next)>=0&&Oe(r,r.prev,t)>=0:Oe(r,t,r.prev)<0||Oe(r,r.next,t)<0}function $v(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function $f(r,t){let e=new yc(r.i,r.x,r.y),i=new yc(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function yf(r,t,e,i){let n=new yc(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function so(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function yc(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jv(r,t,e,i){let n=0;for(let s=t,o=e-i;s<e;s+=i)n+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return n}var Wr=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];_f(t),Mf(i,t);let o=t.length;e.forEach(_f);for(let a=0;a<e.length;a++)n.push(o),o+=e[a].length,Mf(i,e[a]);let l=Dv.triangulate(i,n);for(let a=0;a<l.length;a+=3)s.push(l.slice(a,a+3));return s}};function _f(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Mf(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var ar=class r extends pe{constructor(t=new cs([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new Xt(n,3)),this.setAttribute("uv",new Xt(s,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Kv,y,v=!1,E,b,R,A;m&&(y=m.getSpacedPoints(h),v=!0,f=!1,E=m.computeFrenetFrames(h,!1),b=new k,R=new k,A=new k),f||(p=0,d=0,g=0,x=0);let S=l.extractPoints(c),M=S.shape,L=S.holes;if(!Wr.isClockWise(M)){M=M.reverse();for(let ft=0,Mt=L.length;ft<Mt;ft++){let N=L[ft];Wr.isClockWise(N)&&(L[ft]=N.reverse())}}let B=Wr.triangulateShape(M,L),X=M;for(let ft=0,Mt=L.length;ft<Mt;ft++){let N=L[ft];M=M.concat(N)}function tt(ft,Mt,N){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Mt,N)}let K=M.length,ot=B.length;function Q(ft,Mt,N){let Bt,gt,Rt,Et=ft.x-Mt.x,Dt=ft.y-Mt.y,kt=N.x-ft.x,z=N.y-ft.y,C=Et*Et+Dt*Dt,j=Et*z-Dt*kt;if(Math.abs(j)>Number.EPSILON){let rt=Math.sqrt(C),dt=Math.sqrt(kt*kt+z*z),at=Mt.x-Dt/rt,Wt=Mt.y+Et/rt,Ct=N.x-z/dt,Ut=N.y+kt/dt,ge=((Ct-at)*z-(Ut-Wt)*kt)/(Et*z-Dt*kt);Bt=at+Et*ge-ft.x,gt=Wt+Dt*ge-ft.y;let _t=Bt*Bt+gt*gt;if(_t<=2)return new ht(Bt,gt);Rt=Math.sqrt(_t/2)}else{let rt=!1;Et>Number.EPSILON?kt>Number.EPSILON&&(rt=!0):Et<-Number.EPSILON?kt<-Number.EPSILON&&(rt=!0):Math.sign(Dt)===Math.sign(z)&&(rt=!0),rt?(Bt=-Dt,gt=Et,Rt=Math.sqrt(C)):(Bt=Et,gt=Dt,Rt=Math.sqrt(C/2))}return new ht(Bt/Rt,gt/Rt)}let yt=[];for(let ft=0,Mt=X.length,N=Mt-1,Bt=ft+1;ft<Mt;ft++,N++,Bt++)N===Mt&&(N=0),Bt===Mt&&(Bt=0),yt[ft]=Q(X[ft],X[N],X[Bt]);let wt=[],Tt,Vt=yt.concat();for(let ft=0,Mt=L.length;ft<Mt;ft++){let N=L[ft];Tt=[];for(let Bt=0,gt=N.length,Rt=gt-1,Et=Bt+1;Bt<gt;Bt++,Rt++,Et++)Rt===gt&&(Rt=0),Et===gt&&(Et=0),Tt[Bt]=Q(N[Bt],N[Rt],N[Et]);wt.push(Tt),Vt=Vt.concat(Tt)}for(let ft=0;ft<p;ft++){let Mt=ft/p,N=d*Math.cos(Mt*Math.PI/2),Bt=g*Math.sin(Mt*Math.PI/2)+x;for(let gt=0,Rt=X.length;gt<Rt;gt++){let Et=tt(X[gt],yt[gt],Bt);mt(Et.x,Et.y,-N)}for(let gt=0,Rt=L.length;gt<Rt;gt++){let Et=L[gt];Tt=wt[gt];for(let Dt=0,kt=Et.length;Dt<kt;Dt++){let z=tt(Et[Dt],Tt[Dt],Bt);mt(z.x,z.y,-N)}}}let me=g+x;for(let ft=0;ft<K;ft++){let Mt=f?tt(M[ft],Vt[ft],me):M[ft];v?(R.copy(E.normals[0]).multiplyScalar(Mt.x),b.copy(E.binormals[0]).multiplyScalar(Mt.y),A.copy(y[0]).add(R).add(b),mt(A.x,A.y,A.z)):mt(Mt.x,Mt.y,0)}for(let ft=1;ft<=h;ft++)for(let Mt=0;Mt<K;Mt++){let N=f?tt(M[Mt],Vt[Mt],me):M[Mt];v?(R.copy(E.normals[ft]).multiplyScalar(N.x),b.copy(E.binormals[ft]).multiplyScalar(N.y),A.copy(y[ft]).add(R).add(b),mt(A.x,A.y,A.z)):mt(N.x,N.y,u/h*ft)}for(let ft=p-1;ft>=0;ft--){let Mt=ft/p,N=d*Math.cos(Mt*Math.PI/2),Bt=g*Math.sin(Mt*Math.PI/2)+x;for(let gt=0,Rt=X.length;gt<Rt;gt++){let Et=tt(X[gt],yt[gt],Bt);mt(Et.x,Et.y,u+N)}for(let gt=0,Rt=L.length;gt<Rt;gt++){let Et=L[gt];Tt=wt[gt];for(let Dt=0,kt=Et.length;Dt<kt;Dt++){let z=tt(Et[Dt],Tt[Dt],Bt);v?mt(z.x,z.y+y[h-1].y,y[h-1].x+N):mt(z.x,z.y,u+N)}}}st(),xt();function st(){let ft=n.length/3;if(f){let Mt=0,N=K*Mt;for(let Bt=0;Bt<ot;Bt++){let gt=B[Bt];Yt(gt[2]+N,gt[1]+N,gt[0]+N)}Mt=h+p*2,N=K*Mt;for(let Bt=0;Bt<ot;Bt++){let gt=B[Bt];Yt(gt[0]+N,gt[1]+N,gt[2]+N)}}else{for(let Mt=0;Mt<ot;Mt++){let N=B[Mt];Yt(N[2],N[1],N[0])}for(let Mt=0;Mt<ot;Mt++){let N=B[Mt];Yt(N[0]+K*h,N[1]+K*h,N[2]+K*h)}}i.addGroup(ft,n.length/3-ft,0)}function xt(){let ft=n.length/3,Mt=0;Nt(X,Mt),Mt+=X.length;for(let N=0,Bt=L.length;N<Bt;N++){let gt=L[N];Nt(gt,Mt),Mt+=gt.length}i.addGroup(ft,n.length/3-ft,1)}function Nt(ft,Mt){let N=ft.length;for(;--N>=0;){let Bt=N,gt=N-1;gt<0&&(gt=ft.length-1);for(let Rt=0,Et=h+p*2;Rt<Et;Rt++){let Dt=K*Rt,kt=K*(Rt+1),z=Mt+Bt+Dt,C=Mt+gt+Dt,j=Mt+gt+kt,rt=Mt+Bt+kt;ie(z,C,j,rt)}}}function mt(ft,Mt,N){a.push(ft),a.push(Mt),a.push(N)}function Yt(ft,Mt,N){Qt(ft),Qt(Mt),Qt(N);let Bt=n.length/3,gt=_.generateTopUV(i,n,Bt-3,Bt-2,Bt-1);ve(gt[0]),ve(gt[1]),ve(gt[2])}function ie(ft,Mt,N,Bt){Qt(ft),Qt(Mt),Qt(Bt),Qt(Mt),Qt(N),Qt(Bt);let gt=n.length/3,Rt=_.generateSideWallUV(i,n,gt-6,gt-3,gt-2,gt-1);ve(Rt[0]),ve(Rt[1]),ve(Rt[3]),ve(Rt[1]),ve(Rt[2]),ve(Rt[3])}function Qt(ft){n.push(a[ft*3+0]),n.push(a[ft*3+1]),n.push(a[ft*3+2])}function ve(ft){s.push(ft.x),s.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return jv(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let l=e[t.shapes[s]];i.push(l)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new mc[n.type]().fromJSON(n)),new r(i,t.options)}},Kv={generateTopUV:function(r,t,e,i,n){let s=t[e*3],o=t[e*3+1],l=t[i*3],a=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new ht(s,o),new ht(l,a),new ht(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new ht(o,1-a),new ht(c,1-u),new ht(f,1-g),new ht(x,1-m)]:[new ht(l,1-a),new ht(h,1-u),new ht(d,1-g),new ht(p,1-m)]}};function jv(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fs=class r extends xc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ta=class r extends pe{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let l=[],a=[],c=[],h=[],u=t,f=(e-t)/n,d=new k,g=new ht;for(let x=0;x<=n;x++){for(let p=0;p<=i;p++){let m=s+p/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),a.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<n;x++){let p=x*(i+1);for(let m=0;m<i;m++){let _=m+p,y=_,v=_+i+1,E=_+i+2,b=_+1;l.push(y,v,b),l.push(v,E,b)}}this.setIndex(l),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ce=class r extends pe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new k,f=new k,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let _=[],y=m/i,v=0;m===0&&o===0?v=.5/e:m===i&&a===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let b=E/e;u.x=-t*Math.cos(n+b*s)*Math.sin(o+y*l),u.y=t*Math.cos(o+y*l),u.z=t*Math.sin(n+b*s)*Math.sin(o+y*l),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(b+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let y=h[m][_+1],v=h[m][_],E=h[m+1][_],b=h[m+1][_+1];(m!==0||o>0)&&d.push(y,v,b),(m!==i-1||a<Math.PI)&&d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class r extends pe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],a=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){let x=g/n*s,p=d/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),l.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),a.push(f.x,f.y,f.z),c.push(g/n),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=n;g++){let x=(n+1)*d+g-1,p=(n+1)*(d-1)+g-1,m=(n+1)*(d-1)+g,_=(n+1)*d+g;o.push(x,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Aa=class r extends pe{constructor(t=1,e=.4,i=64,n=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:s,q:o},i=Math.floor(i),n=Math.floor(n);let l=[],a=[],c=[],h=[],u=new k,f=new k,d=new k,g=new k,x=new k,p=new k,m=new k;for(let y=0;y<=i;++y){let v=y/i*s*Math.PI*2;_(v,s,o,t,d),_(v+.01,s,o,t,g),p.subVectors(g,d),m.addVectors(g,d),x.crossVectors(p,m),m.crossVectors(x,p),x.normalize(),m.normalize();for(let E=0;E<=n;++E){let b=E/n*Math.PI*2,R=-e*Math.cos(b),A=e*Math.sin(b);u.x=d.x+(R*m.x+A*x.x),u.y=d.y+(R*m.y+A*x.y),u.z=d.z+(R*m.z+A*x.z),a.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(y/i),h.push(E/n)}}for(let y=1;y<=i;y++)for(let v=1;v<=n;v++){let E=(n+1)*(y-1)+(v-1),b=(n+1)*y+(v-1),R=(n+1)*y+v,A=(n+1)*(y-1)+v;l.push(E,b,A),l.push(b,R,A)}this.setIndex(l),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2));function _(y,v,E,b,R){let A=Math.cos(y),S=Math.sin(y),M=E/v*y,L=Math.cos(M);R.x=b*(2+L)*.5*A,R.y=b*(2+L)*S*.5,R.z=b*Math.sin(M)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};var Ra=class extends We{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},$t=class extends Vi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yi=class extends $t{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},tn=class extends Vi{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new St(16777215),this.specular=new St(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var De=class extends Vi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ko(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Qv(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var lr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let l=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(i=2,s=l);for(let a=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let l=i+o>>>1;t<e[l]?o=l:i=l+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_c=class extends lr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,l=n[s],a=n[o];if(l===void 0)switch(this.getSettings_().endingStart){case fu:s=t,l=2*e-i;break;case du:s=n.length-2,l=e+n[s]-n[s+1];break;default:s=t,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case fu:o=t,a=2*i-e;break;case du:o=1,a=i+n[1]-n[0];break;default:o=t-1,a=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,v=d*p-d*x;for(let E=0;E!==l;++E)s[E]=m*o[h+E]+_*o[c+E]+y*o[a+E]+v*o[u+E];return s}},Mc=class extends lr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==l;++f)s[f]=o[c+f]*u+o[a+f]*h;return s}},bc=class extends lr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},en=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ko(e,this.TimeBufferType),this.values=Ko(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ko(t.times,Array),values:Ko(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _c(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Vh:e=this.InterpolantFactoryMethodLinear;break;case El:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Vh;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(n!==void 0&&Qv(n))for(let l=0,a=n.length;l!==a;++l){let c=n[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===El,s=t.length-1,o=1;for(let l=1;l<s;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(n)a=!0;else{let u=l*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let l=s*i,a=o*i,c=0;c!==i;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Vh;var ds=class extends en{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=na;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends en{};Sc.prototype.ValueTypeName="color";var wc=class extends en{};wc.prototype.ValueTypeName="number";var Ec=class extends lr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-e)/(n-e),c=t*l;for(let h=c+l;c!==h;c+=4)Ri.slerpFlat(s,0,o,c-l,o,c,a);return s}},Ca=class extends en{InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends en{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=na;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends en{};Tc.prototype.ValueTypeName="vector";var Ac=class{constructor(t,e,i){let n=this,s=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){l++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},ty=new Ac,Rc=class{constructor(t){this.manager=t!==void 0?t:ty,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends oi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Pa=class extends ro{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nh=new ue,bf=new k,Sf=new k,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(bf),Sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sf),e.updateMatrixWorld(),nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wf=new ue,Ur=new k,sh=new k,Cc=class extends Ia{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ur.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ur),sh.copy(i.position),sh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(sh),i.updateMatrixWorld(),n.makeTranslation(-Ur.x,-Ur.y,-Ur.z),wf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wf)}},oo=class extends ro{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Pc=class extends Ia{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var za=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ef(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ef();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Ef(){return performance.now()}var $c="\\[\\]\\.:\\/",ey=new RegExp("["+$c+"]","g"),Jc="[^"+$c+"]",iy="[^"+$c.replace("\\.","")+"]",ny=/((?:WC+[\/:])*)/.source.replace("WC",Jc),sy=/(WCOD+)?/.source.replace("WCOD",iy),ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),ay=new RegExp("^"+ny+sy+ry+oy+"$"),ly=["material","materials","bones","map"],Ic=class{constructor(t,e,i){let n=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ey,"")}static parseTrackName(t){let e=ay.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);ly.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let a=i(l.children);if(a)return a}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Ic;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);var jt=(r,t,e)=>r<t?t:r>e?e:r;var ut=(r=0,t=1)=>r+Math.random()*(t-r);var ke=r=>r[Math.floor(Math.random()*r.length)],bi=r=>Math.random()<r;function Ii(r,t){let e=t-r;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function ai(r){let t=r>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ye(r){return"$"+Math.floor(r).toLocaleString("en-US")}function Jf(r){r=Math.max(0,Math.ceil(r));let t=Math.floor(r/60),e=r%60;return t+":"+(e<10?"0":"")+e}function Rn(r,t,e,i){let n=jt(r,i.minX,i.maxX),s=jt(t,i.minZ,i.maxZ),o=r-n,l=t-s,a=o*o+l*l;if(a>e*e)return null;if(a>1e-8){let g=Math.sqrt(a);return{nx:o/g,nz:l/g,pen:e-g}}let c=r-i.minX,h=i.maxX-r,u=t-i.minZ,f=i.maxZ-t,d=Math.min(c,h,u,f);return d===c?{nx:-1,nz:0,pen:c+e}:d===h?{nx:1,nz:0,pen:h+e}:d===u?{nx:0,nz:-1,pen:u+e}:{nx:0,nz:1,pen:f+e}}function Kc(r,t,e,i,n,s,o,l,a,c,h,u,f){let d=0,g=f;if(Math.abs(i)<1e-9){if(r<o||r>c)return 1/0}else{let x=(o-r)/i,p=(c-r)/i;if(x>p){let m=x;x=p,p=m}if(d=Math.max(d,x),g=Math.min(g,p),d>g)return 1/0}if(Math.abs(n)<1e-9){if(t<l||t>h)return 1/0}else{let x=(l-t)/n,p=(h-t)/n;if(x>p){let m=x;x=p,p=m}if(d=Math.max(d,x),g=Math.min(g,p),d>g)return 1/0}if(Math.abs(s)<1e-9){if(e<a||e>u)return 1/0}else{let x=(a-e)/s,p=(u-e)/s;if(x>p){let m=x;x=p,p=m}if(d=Math.max(d,x),g=Math.min(g,p),d>g)return 1/0}return d}function fr(r,t,e,i,n,s,o,l,a,c,h){let u=o-r,f=l-t,d=a-e,g=u*i+f*n+d*s;if(g<0)return 1/0;let x=u*u+f*f+d*d-g*g;if(x>c*c)return 1/0;let p=Math.sqrt(c*c-x),m=g-p;return m>h?1/0:m<0?0:m}function Kf(r,t,e,i,n,s,o,l,a,c,h,u,f,d){let g=Math.cos(c),x=Math.sin(c),p=r-o,m=e-a,_=p*g-m*x,y=p*x+m*g,v=i*g-s*x,E=i*x+s*g;return Kc(_,t-l,y,v,n,E,-h,0,-f,h,u*2,f,d)}function Oa(r,t,e,i,n,s,o,l){let a=Math.cos(s),c=Math.sin(s),h=r-i,u=t-n,f=h*a-u*c,d=h*c+u*a,g=Rn(f,d,e,{minX:-o,maxX:o,minZ:-l,maxZ:l});if(!g)return null;let x=g.nx*a+g.nz*c,p=-g.nx*c+g.nz*a;return{nx:x,nz:p,pen:g.pen,lx:f,lz:d}}function dr(r,t=!1){let e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},o={},l=r[0].morphTargetsRelative,a=new pe,c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=r[f].attributes.position.count}a.setIndex(u)}for(let h in s){let u=jf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=jf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(g)}}return a}function jf(r){let t,e,i,n=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),l=new Se(o,e,i),a=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);l.setComponent(f+u,g,x)}}else o.set(h.array,a);a+=h.count*e}return n!==void 0&&(l.gpuType=n),l}function Qf(r,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=r.getIndex(),n=r.getAttribute("position"),s=i?i.count:n.count,o=0,l=Object.keys(r.attributes),a={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,y=l.length;_<y;_++){let v=l[_],E=r.attributes[v];a[v]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let b=r.morphAttributes[v];b&&(c[v]||(c[v]=[]),b.forEach((R,A)=>{let S=new R.array.constructor(R.count*R.itemSize);c[v][A]=new R.constructor(S,R.itemSize,R.normalized)}))}let d=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),p=d*x;for(let _=0;_<s;_++){let y=i?i.getX(_):_,v="";for(let E=0,b=l.length;E<b;E++){let R=l[E],A=r.getAttribute(R),S=A.itemSize;for(let M=0;M<S;M++)v+=`${~~(A[u[M]](y)*x+p)},`}if(v in e)h.push(e[v]);else{for(let E=0,b=l.length;E<b;E++){let R=l[E],A=r.getAttribute(R),S=r.morphAttributes[R],M=A.itemSize,L=a[R],V=c[R];for(let B=0;B<M;B++){let X=u[B],tt=f[B];if(L[tt](o,A[X](y)),S)for(let K=0,ot=S.length;K<ot;K++)V[K][tt](o,S[K][X](y))}}e[v]=o,h.push(o),o++}}let m=r.clone();for(let _ in r.attributes){let y=a[_];if(m.setAttribute(_,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),_ in c)for(let v=0;v<c[_].length;v++){let E=c[_][v];m.morphAttributes[_][v]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return m.setIndex(h),m}function td(r,t=Math.PI/3){let e=Math.cos(t),i=(1+1e-10)*100,n=[new k,new k,new k],s=new k,o=new k,l=new k,a=new k;function c(x){let p=~~(x.x*i),m=~~(x.y*i),_=~~(x.z*i);return`${p},${m},${_}`}let h=r.index?r.toNonIndexed():r,u=h.attributes.position,f={};for(let x=0,p=u.count/3;x<p;x++){let m=3*x,_=n[0].fromBufferAttribute(u,m+0),y=n[1].fromBufferAttribute(u,m+1),v=n[2].fromBufferAttribute(u,m+2);s.subVectors(v,y),o.subVectors(_,y);let E=new k().crossVectors(s,o).normalize();for(let b=0;b<3;b++){let R=n[b],A=c(R);A in f||(f[A]=[]),f[A].push(E)}}let d=new Float32Array(u.count*3),g=new Se(d,3,!1);for(let x=0,p=u.count/3;x<p;x++){let m=3*x,_=n[0].fromBufferAttribute(u,m+0),y=n[1].fromBufferAttribute(u,m+1),v=n[2].fromBufferAttribute(u,m+2);s.subVectors(v,y),o.subVectors(_,y),l.crossVectors(s,o).normalize();for(let E=0;E<3;E++){let b=n[E],R=c(b),A=f[R];a.set(0,0,0);for(let S=0,M=A.length;S<M;S++){let L=A[S];l.dot(L)>e&&a.add(L)}a.normalize(),g.setXYZ(m+E,a.x,a.y,a.z)}}return h.setAttribute("normal",g),h}function ui(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function pr(r,t=!0){let e=new ci(r);return t&&(e.wrapS=e.wrapT=Qs),e.colorSpace=Ie,e.anisotropy=8,e}function ed(){let r=ai(1234),t=512,e=8,i=t/e,n=ui(t,t),s=n.getContext("2d"),o=ui(t,t),l=o.getContext("2d");s.fillStyle="#ececec",s.fillRect(0,0,t,t),l.fillStyle="#000",l.fillRect(0,0,t,t);for(let a=0;a<e;a++){s.fillStyle="#d4d4d4",s.fillRect(0,a*i+i-4,t,4);for(let c=0;c<e;c++){let h=c*i+8,u=a*i+12,f=i-16,d=i-22,g=s.createLinearGradient(h,u,h+f,u+d);if(g.addColorStop(0,"#3d5468"),g.addColorStop(.5,"#6f8ca5"),g.addColorStop(1,"#2a3a4a"),s.fillStyle=g,s.fillRect(h,u,f,d),s.fillStyle="rgba(255,255,255,0.18)",s.fillRect(h+f/2-1,u,2,d),r()<.4){let x=r()<.75,p=.55+r()*.45;l.fillStyle=x?`rgb(${255*p|0},${205*p|0},${120*p|0})`:`rgb(${190*p|0},${225*p|0},${255*p|0})`,l.fillRect(h,u,f,d)}}}return{map:pr(n),emissive:pr(o)}}function id(){let t=ui(256,256),e=t.getContext("2d"),i=ai(7);e.fillStyle="#b9b6ae",e.fillRect(0,0,256,256);for(let n=0;n<3e3;n++){let s=150+i()*60|0;e.fillStyle=`rgba(${s},${s},${s-6},0.35)`,e.fillRect(i()*256,i()*256,2,2)}e.strokeStyle="rgba(80,80,80,0.45)",e.lineWidth=2;for(let n=0;n<=4;n++)e.beginPath(),e.moveTo(n*256/4,0),e.lineTo(n*256/4,256),e.stroke(),e.beginPath(),e.moveTo(0,n*256/4),e.lineTo(256,n*256/4),e.stroke();return pr(t)}function nd(){let t=ui(256,256),e=t.getContext("2d"),i=ai(11);e.fillStyle="#5d8a3a",e.fillRect(0,0,256,256);for(let n=0;n<6e3;n++){let s=70+i()*40|0,o=120+i()*60|0;e.fillStyle=`rgba(${s},${o},${40+i()*30|0},0.5)`,e.fillRect(i()*256,i()*256,2,3)}return pr(t)}function sd(){let t=ui(256,256),e=t.getContext("2d"),i=ai(13);e.fillStyle="#e3cf9a",e.fillRect(0,0,256,256);for(let n=0;n<6e3;n++){let s=i();e.fillStyle=s<.5?"rgba(200,180,130,0.5)":"rgba(245,230,190,0.5)",e.fillRect(i()*256,i()*256,2,2)}return pr(t)}function rd(){let t=ui(256,256),e=t.getContext("2d");e.fillStyle="#7a5a3a",e.fillRect(0,0,256,256);for(let i=0;i<8;i++)e.fillStyle=i%2?"#6c4f33":"#82613f",e.fillRect(0,i*32,256,30);return pr(t)}function od(){let t=ui(128,128),e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.45)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);let n=new ci(t);return n.colorSpace=Ie,n}function Si(r,t=!0){let e=new ci(r);return e.wrapS=e.wrapT=Qs,t&&(e.colorSpace=Ie),e.anisotropy=8,e}var li=(r,t,e)=>`rgb(${r|0},${t|0},${e|0})`;function jc(r,t){let e=ai(t),i=512,n=8,s=i/n,o=()=>{let g=ui(i,i);return[g,g.getContext("2d")]},[l,a]=o(),[c,h]=o(),[u,f]=o();h.fillStyle="#000",h.fillRect(0,0,i,i);let d=(g,x)=>li(0,g*255,x*255);if(r==="office"){a.fillStyle="#e9e6e0",a.fillRect(0,0,i,i);for(let g=0;g<2500;g++){let x=200+e()*40;a.fillStyle=li(x,x-2,x-6),a.fillRect(e()*i,e()*i,2,2)}f.fillStyle=d(.88,0),f.fillRect(0,0,i,i);for(let g=0;g<n;g++){a.fillStyle="#cfcac2",a.fillRect(0,g*s+s-5,i,5);for(let x=0;x<n;x++){let p=x*s+9,m=g*s+11,_=s-18,y=s-22;a.fillStyle="#bdb8b0",a.fillRect(p-3,m-3,_+6,y+7);let v=a.createLinearGradient(p,m,p,m+y);if(v.addColorStop(0,"#5b7287"),v.addColorStop(.55,"#33475a"),v.addColorStop(1,"#23303d"),a.fillStyle=v,a.fillRect(p,m,_,y),a.fillStyle="rgba(30,40,50,0.6)",a.fillRect(p+_/2-1,m,2,y),a.fillStyle="#f2efe9",a.fillRect(p-4,m+y+2,_+8,3),f.fillStyle=d(.06,.9),f.fillRect(p,m,_,y),e()<.42){let E=e()<.78,b=.5+e()*.5;h.fillStyle=E?li(255*b,196*b,120*b):li(185*b,220*b,255*b),h.fillRect(p,m,_,y),e()<.5&&(h.fillStyle="rgba(0,0,0,0.55)",h.fillRect(p,m,_*(.2+e()*.4),y))}}}}else{let g=["#4f7590","#3f6680","#5a8a9a","#46607a"][Math.floor(e()*4)];a.fillStyle=g,a.fillRect(0,0,i,i);for(let x=0;x<n;x++){let p=a.createLinearGradient(0,x*s,0,x*s+s);p.addColorStop(0,"rgba(255,255,255,0.10)"),p.addColorStop(1,"rgba(0,0,0,0.12)"),a.fillStyle=p,a.fillRect(0,x*s,i,s)}f.fillStyle=d(.04,1),f.fillRect(0,0,i,i);for(let x=0;x<n;x++){a.fillStyle="#2b3a46",a.fillRect(0,x*s+s-12,i,12),f.fillStyle=d(.35,.6),f.fillRect(0,x*s+s-12,i,12);for(let p=0;p<n;p++)if(e()<.38){let m=.45+e()*.55,_=e()<.6;h.fillStyle=_?li(255*m,210*m,140*m):li(200*m,230*m,255*m),h.fillRect(p*s+2,x*s,s-4,s-12)}}a.fillStyle="#9aa7b2",f.fillStyle=d(.4,.8);for(let x=0;x<=n;x++)a.fillRect(x*s-1,0,3,i),f.fillRect(x*s-1,0,3,i)}return{map:Si(l),emissive:Si(c),rm:Si(u,!1)}}function ad(){let r=ai(77),t=512,e=384,i=()=>{let p=ui(t,e);return[p,p.getContext("2d")]},[n,s]=i(),[o,l]=i(),[a,c]=i();s.fillStyle="#2a2622",s.fillRect(0,0,t,e),c.fillStyle=li(0,.6*255,.3*255),c.fillRect(0,0,t,e),l.fillStyle="#000",l.fillRect(0,0,t,e),s.fillStyle="#1b1b1d",s.fillRect(0,0,t,70);let h=24,u=90,f=300,d=270,g=s.createLinearGradient(0,u,0,u+d);g.addColorStop(0,"#3e4a52"),g.addColorStop(1,"#1d2328"),s.fillStyle=g,s.fillRect(h,u,f,d),c.fillStyle=li(0,.05*255,.6*255),c.fillRect(h,u,f,d);let x=l.createLinearGradient(0,u,0,u+d);x.addColorStop(0,"#ffe2b0"),x.addColorStop(1,"#a06a30"),l.fillStyle=x,l.globalAlpha=.85,l.fillRect(h,u,f,d),l.globalAlpha=1,l.fillStyle="rgba(0,0,0,0.5)";for(let p=0;p<4;p++)l.fillRect(h,u+60+p*55,f,10);for(let p=0;p<18;p++)l.fillStyle=`hsla(${r()*360},70%,55%,0.9)`,l.fillRect(h+10+r()*(f-40),u+30+Math.floor(r()*4)*55,14+r()*20,22);return s.fillStyle="#3a4248",s.fillRect(360,110,120,260),s.fillStyle="#121518",s.fillRect(372,122,96,240),l.fillStyle="rgba(255,220,160,0.5)",l.fillRect(372,122,96,240),c.fillStyle=li(0,.08*255,.7*255),c.fillRect(372,122,96,240),s.strokeStyle="#8c8f92",s.lineWidth=6,s.strokeRect(h,u,f,d),s.strokeRect(366,116,108,252),{map:Si(n),emissive:Si(o),rm:Si(a,!1)}}function ld(){let t=ui(256,256),e=t.getContext("2d"),i=e.createImageData(256,256),n=new Float32Array(256*256),s=ai(5),o=[];for(let l=0;l<14;l++)o.push([Math.floor(s()*6)+1,Math.floor(s()*6)-3,s()*6.28,.3+s()*.7]);for(let l=0;l<256;l++)for(let a=0;a<256;a++){let c=0;for(let[h,u,f,d]of o)c+=Math.sin((h*a+u*l)/256*Math.PI*2+f)*d/(Math.abs(h)+Math.abs(u)+1);n[l*256+a]=c}for(let l=0;l<256;l++)for(let a=0;a<256;a++){let c=n[l*256+(a+1)%256]-n[l*256+(a-1+256)%256],h=n[(l+1)%256*256+a]-n[(l-1+256)%256*256+a],u=-c*2,f=-h*2,d=1,g=Math.hypot(u,f,d),x=(l*256+a)*4;i.data[x]=(u/g*.5+.5)*255,i.data[x+1]=(f/g*.5+.5)*255,i.data[x+2]=(d/g*.5+.5)*255,i.data[x+3]=255}return e.putImageData(i,0,0),Si(t,!1)}function hd(){let e=ui(1536,512),i=e.getContext("2d");[{bg:["#ff3d6e","#ff9a3d"],title:"FIZZ",sub:"the loud cola",fg:"#fff"},{bg:["#0b2a4a","#1f7ac2"],title:"CORAL COAST",sub:"condos from $9.9M",fg:"#ffe7b0"},{bg:["#ffd23d","#ff8a1a"],title:"BURGER BLAST",sub:"now 40% more blast",fg:"#3a1400"},{bg:["#141414","#3a3a3a"],title:"VOLTRA",sub:"drive the future. maybe.",fg:"#3dff8a"},{bg:["#6a2cff","#ff2ec4"],title:"NEON 88.1",sub:"synthwave all night",fg:"#fff"},{bg:["#e8f4ff","#9ad0ff"],title:"SOLANO AIR",sub:"leave while you still can",fg:"#0b2a4a"}].forEach((o,l)=>{let a=l%3*512,c=Math.floor(l/3)*256,h=i.createLinearGradient(a,c,a+512,c+256);h.addColorStop(0,o.bg[0]),h.addColorStop(1,o.bg[1]),i.fillStyle=h,i.fillRect(a,c,512,256),i.fillStyle="rgba(255,255,255,0.12)",i.beginPath(),i.arc(a+512*.85,c+256*.3,110,0,Math.PI*2),i.fill(),i.fillStyle=o.fg,i.textAlign="left",i.textBaseline="middle",i.font="italic 900 88px sans-serif",i.fillText(o.title,a+28,c+256*.42,456),i.font="600 34px sans-serif",i.fillText(o.sub,a+30,c+256*.78,452),i.strokeStyle="rgba(0,0,0,0.5)",i.lineWidth=10,i.strokeRect(a+5,c+5,502,246)});let s=new ci(e);return s.colorSpace=Ie,s.anisotropy=8,s}function cd(){let r=ai(808),t=512,e=8,i=t/e,n=()=>{let x=ui(t,t);return[x,x.getContext("2d")]},[s,o]=n(),[l,a]=n(),[c,h]=n();a.fillStyle="#000",a.fillRect(0,0,t,t),h.fillStyle=li(0,.92*255,0),h.fillRect(0,0,t,t),o.fillStyle="#d8d0c8",o.fillRect(0,0,t,t);let u=8,f=22;for(let x=0;x<t;x+=u){let p=x/u%2?f/2:0;for(let m=-f;m<t;m+=f){let _=.8+r()*.3;o.fillStyle=li(225*_,215*_,205*_),o.fillRect(m+p+1,x+1,f-2,u-2)}}for(let x=0;x<e;x++)for(let p=0;p<e;p++){let m=p*i+14,_=x*i+10,y=i-28,v=i-18;if(o.fillStyle="#e8e2d8",o.fillRect(m-3,_-4,y+6,5),o.fillRect(m-3,_+v,y+6,4),r()<.12){o.fillStyle="#7a6448",o.fillRect(m,_,y,v),o.strokeStyle="#5a4630",o.lineWidth=3;for(let b=0;b<3;b++)o.beginPath(),o.moveTo(m,_+8+b*14),o.lineTo(m+y,_+4+b*14),o.stroke()}else{let b=o.createLinearGradient(m,_,m,_+v);if(b.addColorStop(0,"#4a5a66"),b.addColorStop(1,"#1e262c"),o.fillStyle=b,o.fillRect(m,_,y,v),o.fillStyle="#ddd",o.fillRect(m+y/2-1,_,2,v),o.fillRect(m,_+v/2-1,y,2),h.fillStyle=hy(.1,.6),h.fillRect(m,_,y,v),r()<.35){let R=.5+r()*.5;a.fillStyle=r()<.8?li(255*R,190*R,110*R):li(140*R,180*R,255*R),a.fillRect(m,_,y,v),r()<.6&&(a.fillStyle="rgba(0,0,0,0.6)",a.fillRect(m,_,y,v*(.3+r()*.4)))}}}let d=["#ff3d9a","#3dd6ff","#ffe23d","#7dff5a","#ff7a1a","#b48cff","#ffffff"],g=["SOUTH","KINGS","RAZE","ZEK","MOB","SKY","NOVA","BLAZE","305","OG"];for(let x=0;x<9;x++){let p=r()*t,m=t-14-r()*40;o.save(),o.translate(p,m),o.rotate((r()-.5)*.25),o.font=`italic 900 ${22+r()*18}px sans-serif`,o.lineWidth=5,o.strokeStyle="#111",o.fillStyle=d[Math.floor(r()*d.length)];let _=g[Math.floor(r()*g.length)];o.strokeText(_,0,0),o.fillText(_,0,0),o.restore()}return{map:Si(s),emissive:Si(l),rm:Si(c,!1)}}var hy=(r,t)=>li(0,r*255,t*255);function ud(){let t=ui(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128),e.strokeStyle="#b8bec4",e.lineWidth=3;for(let i=-128;i<128*2;i+=16)e.beginPath(),e.moveTo(i,0),e.lineTo(i+128,128),e.stroke(),e.beginPath(),e.moveTo(i,128),e.lineTo(i+128,0),e.stroke();return e.fillStyle="#8a9096",e.fillRect(0,0,6,128),e.fillRect(0,0,128,5),Si(t)}function fd(){let e=ui(256,512),i=e.getContext("2d"),n=ai(42);i.fillStyle="#3b3c40",i.fillRect(0,0,256,512);for(let o=0;o<5e3;o++){let l=45+n()*30|0;i.fillStyle=li(l,l,l+3),i.fillRect(n()*256,n()*512,2,2)}let s=256/14;i.fillStyle="#e0e0e0",i.fillRect(.5*s,0,.15*s,512),i.fillRect(256-.65*s,0,.15*s,512),i.fillStyle="#e8c547",i.fillRect(7*s-.3*s,0,.15*s,512),i.fillRect(7*s+.15*s,0,.15*s,512),i.fillStyle="#e6e6e6";for(let o=0;o<512;o+=64)i.fillRect(3.6*s,o,.15*s,30),i.fillRect(10.3*s,o,.15*s,30);return Si(e)}function dd(){let e=ui(256,1024),i=e.getContext("2d"),n=ai(17);i.fillStyle="#2f3034",i.fillRect(0,0,256,1024);for(let o=0;o<9e3;o++){let l=38+n()*26|0;i.fillStyle=li(l,l,l+2),i.fillRect(n()*256,n()*1024,2,2)}for(let o=0;o<14;o++)i.fillStyle="rgba(15,15,15,0.35)",i.fillRect(256*.3+n()*256*.4,n()*1024,6+n()*10,60+n()*120);let s=256/30;i.fillStyle="#ececec",i.fillRect(.6*s,0,.5*s,1024),i.fillRect(256-1.1*s,0,.5*s,1024);for(let o=0;o<1024;o+=256)i.fillRect(256/2-.45*s,o,.9*s,128);for(let o of[-1,1])for(let l=300;l<700;l+=100)i.fillRect(256/2+o*6*s-1.2*s,l,2.4*s,50);return Si(e)}function pd(r,t){let i=Math.round(r*16),n=640,s=ui(i,n),o=s.getContext("2d"),l=ai(r*7+(t?1:0));o.fillStyle="#3a3b3f",o.fillRect(0,0,i,n);for(let h=0;h<i*n/40;h++){let u=44+l()*28|0;o.fillStyle=li(u,u,u+3),o.fillRect(l()*i,l()*n,2,2)}for(let h=0;h<6;h++)o.fillStyle="rgba(20,20,22,0.25)",o.fillRect(l()*i,l()*n,30+l()*60,20+l()*80);let a=h=>(r/2+h)*16,c=(h,u,f,d=0)=>{if(o.fillStyle=f,!d)o.fillRect(a(h)-u*16/2,0,u*16,n);else for(let g=0;g<n;g+=d*2*16)o.fillRect(a(h)-u*16/2,g,u*16,d*16)};return c(-r/2+.4,.15,"#d8d8d8"),c(r/2-.4,.15,"#d8d8d8"),t?(c(-5.2,.15,"#e6e6e6",3),c(5.2,.15,"#e6e6e6",3)):(c(-.17,.12,"#e8c547"),c(.17,.12,"#e8c547"),c(-4.6,.1,"rgba(230,230,230,0.7)"),c(4.6,.1,"rgba(230,230,230,0.7)")),Si(s)}function Qc(){let t=ui(256,256),e=t.getContext("2d"),i=ai(3);e.fillStyle="#3a3b3f",e.fillRect(0,0,256,256);for(let n=0;n<4e3;n++){let s=44+i()*28|0;e.fillStyle=li(s,s,s+3),e.fillRect(i()*256,i()*256,2,2)}return Si(t)}var mr=80,Xn=16,qt=12,gi=qt*mr/2,Yn=4,$=.15,oe=gi+40,fi=-1.1,cy=[100,92,84,76,64,60,60,64,76,84,92,108],he=[-gi];for(let r of cy)he.push(he[he.length-1]+r);var ms=new Set([3,6,9]),Fe=r=>ms.has(r)?24:16,cn=1.2,Zt=r=>he[Math.max(0,Math.min(qt,r))];function xi(r){let t=0,e=1/0;for(let i=0;i<=qt;i++){let n=Math.abs(r-he[i]);n<e&&(e=n,t=i)}return t}function fn(r){if(r<he[0])return-1;for(let t=0;t<qt;t++)if(r<he[t+1])return t;return qt}var eu=r=>ms.has(r)?[3.2,7.2]:[2.2],Cn={minX:-400,maxX:400,minZ:590,maxZ:840},Pn={minX:-10,maxX:10,minZ:520,maxZ:590},Ha=(r,t,e)=>t>=r.minX&&t<=r.maxX&&e>=r.minZ&&e<=r.maxZ;function ei(r,t){return{x0:Zt(r)+Fe(r)/2,x1:Zt(r+1)-Fe(r+1)/2,z0:Zt(t)+Fe(t)/2,z1:Zt(t+1)-Fe(t+1)/2}}var uy=new Set(["7,9","4,6","9,1","5,0","1,4"]),fy=new Set(["8,4","6,10"]);function co(r,t){let e=r+","+t;return e==="2,2"?"observatory":e==="6,5"?"plaza":e==="8,8"?"arena":e==="2,10"?"court":uy.has(e)?"park":fy.has(e)?"parking":r>=10&&t>=6?"industrial":r>=10?"beach":r>=4&&r<=7&&t>=3&&t<=7?"downtown":r<=4&&t<=3?"rich":r<=3&&t>=8?"hood":r<=3?"residential":"midtown"}var dy={downtown:"Downtown",midtown:"Midtown",residential:"West Palms",beach:"Coral Beach",industrial:"The Docks",park:"Park",parking:"Midtown",rich:"Vista Heights",hood:"Southside",observatory:"Vista Heights",plaza:"Solano Plaza",arena:"Midtown",court:"Southside"},ho=(r,t,e)=>{let i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)},tu=(r,t,e,i,n,s)=>{let o=Math.hypot(r-e,t-i)/s;return o>=1?0:n*(.5+.5*Math.cos(Math.PI*o))};function md(r,t){if(r>-60||t>-60||r<-500||t<-500)return 0;let e=ho(-486,-430,r)*ho(-486,-430,t)*(1-ho(-150,-84,r))*(1-ho(-150,-84,t));return e<=0?0:(tu(r,t,-285,-300,34,230)+tu(r,t,-390,-170,12,130)+tu(r,t,-165,-390,10,130))*e}function te(r,t){let e=md(r,t);if(e===0)return 0;let i=he[xi(r)],n=he[xi(t)],s=Math.max(Math.abs(r-i),Math.abs(t-n));if(s>30)return e;let o=md(i,n),l=s<8?1:.5+.5*Math.cos(Math.PI*(s-8)/22);return e+(o-e)*l*.85}var un={D:504,R:46,half:7,top:9.5};function lo(r,t){let e=un.D-un.R,i=Math.abs(r)-e,n=Math.abs(t)-e,s=Math.max(i,0),o=Math.max(n,0);return Math.hypot(s,o)+Math.min(Math.max(i,n),0)-un.R}function gd(r,t){let e=Math.abs(r)>Math.abs(t)?Math.abs(t):Math.abs(r);return $+.08+(un.top-$-.08)*ho(24,120,e)}var Ge=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.idx=[],this.lift=0}get count(){return this.pos.length/3}face(t,e,i,n,s){let o=e[1]*i[2]-e[2]*i[1],l=e[2]*i[0]-e[0]*i[2],a=e[0]*i[1]-e[1]*i[0],c=Math.hypot(o,l,a)||1,h=this.count,u=[t,[t[0]+e[0],t[1]+e[1],t[2]+e[2]],[t[0]+e[0]+i[0],t[1]+e[1]+i[1],t[2]+e[2]+i[2]],[t[0]+i[0],t[1]+i[1],t[2]+i[2]]],f=s||[.01,.01,.01,.01,.01,.01,.01,.01];for(let d=0;d<4;d++)this.pos.push(u[d][0],u[d][1]+this.lift,u[d][2]),this.nor.push(o/c,l/c,a/c),this.col.push(n.r,n.g,n.b),this.uv.push(f[d*2],f[d*2+1]);this.idx.push(h,h+1,h+2,h,h+2,h+3)}tri(t,e,i,n){let s=e[0]-t[0],o=e[1]-t[1],l=e[2]-t[2],a=i[0]-t[0],c=i[1]-t[1],h=i[2]-t[2],u=o*h-l*c,f=l*a-s*h,d=s*c-o*a,g=Math.hypot(u,f,d)||1,x=this.count;for(let p of[t,e,i])this.pos.push(p[0],p[1]+this.lift,p[2]),this.nor.push(u/g,f/g,d/g),this.col.push(n.r,n.g,n.b),this.uv.push(.01,.01);this.idx.push(x,x+1,x+2)}box(t,e,i,n,s,o,l,a,c=!0){let h=e-t,u=n-i,f=o-s,d=g=>{if(!a)return null;let x=a.ou,p=a.ou+g/a.su,m=a.ov,_=a.ov+u/a.sv;return[x,m,p,m,p,_,x,_]};this.face([e,i,o],[0,0,-f],[0,u,0],l,d(f)),this.face([t,i,s],[0,0,f],[0,u,0],l,d(f)),this.face([t,i,o],[h,0,0],[0,u,0],l,d(h)),this.face([e,i,s],[-h,0,0],[0,u,0],l,d(h)),c&&this.face([t,n,o],[h,0,0],[0,0,-f],l,null)}plane(t,e,i,n,s,o,l=0){let a=l?[t/l,-n/l,e/l,-n/l,e/l,-i/l,t/l,-i/l]:null;this.face([t,s,n],[e-t,0,0],[0,0,-(n-i)],o,a)}roof(t,e,i,n,s,o,l,a){if(a){let c=(i+n)/2;this.face([t,s,n],[e-t,0,0],[0,o,c-n],l),this.face([e,s,i],[t-e,0,0],[0,o,c-i],l),this.tri([t,s,i],[t,s,n],[t,s+o,c],l),this.tri([e,s,n],[e,s,i],[e,s+o,c],l)}else{let c=(t+e)/2;this.face([e,s,n],[0,0,i-n],[c-e,o,0],l),this.face([t,s,i],[0,0,n-i],[c-t,o,0],l),this.tri([t,s,n],[e,s,n],[c,s+o,n],l),this.tri([e,s,i],[t,s,i],[c,s+o,i],l)}}terrainPlane(t,e,i,n,s,o,l=0,a=4){if(te(t,i)===0&&te(e,i)===0&&te(t,n)===0&&te(e,n)===0&&te((t+e)/2,(i+n)/2)===0){let d=this.lift;this.lift=0,this.plane(t,e,i,n,s,o,l),this.lift=d;return}let h=Math.max(1,Math.ceil((e-t)/a)),u=Math.max(1,Math.ceil((n-i)/a)),f=this.count;for(let d=0;d<=u;d++)for(let g=0;g<=h;g++){let x=t+(e-t)*g/h,p=i+(n-i)*d/u,m=.6,_=te(x+m,p)-te(x-m,p),y=te(x,p+m)-te(x,p-m),v=[-_,2*m,-y],E=Math.hypot(v[0],v[1],v[2]);this.pos.push(x,te(x,p)+s,p),this.nor.push(v[0]/E,v[1]/E,v[2]/E),this.col.push(o.r,o.g,o.b),this.uv.push(l?x/l:.01,l?-p/l:.01)}for(let d=0;d<u;d++)for(let g=0;g<h;g++){let x=f+d*(h+1)+g,p=x+1,m=x+h+1,_=m+1;this.idx.push(x,m,p,p,m,_)}}groundQuad(t,e,i,n,s,o,l,a=3){let c=te(t,i)===0&&te(e,i)===0&&te(t,n)===0&&te(e,n)===0&&te((t+e)/2,(i+n)/2)===0,h=c?1:Math.max(1,Math.ceil((e-t)/a)),u=c?1:Math.max(1,Math.ceil((n-i)/a)),f=this.count;for(let d=0;d<=u;d++)for(let g=0;g<=h;g++){let x=t+(e-t)*g/h,p=i+(n-i)*d/u,m=.6,_=te(x+m,p)-te(x-m,p),y=te(x,p+m)-te(x,p-m),v=[-_,2*m,-y],E=Math.hypot(v[0],v[1],v[2]);this.pos.push(x,te(x,p)+s,p),this.nor.push(v[0]/E,v[1]/E,v[2]/E),this.col.push(l.r,l.g,l.b);let b=o(x,p);this.uv.push(b[0],b[1])}for(let d=0;d<u;d++)for(let g=0;g<h;g++){let x=f+d*(h+1)+g,p=x+1,m=x+h+1,_=m+1;this.idx.push(x,m,p,p,m,_)}}terrainSlab(t,e,i,n,s,o){this.terrainPlane(t,e,i,n,s,o,0,3);let l=(a,c,h,u)=>{let f=te(a,c)===0&&te(h,u)===0&&te((a+h)/2,(c+u)/2)===0?1:Math.max(1,Math.ceil(Math.hypot(h-a,u-c)/3));for(let d=0;d<f;d++){let g=d/f,x=(d+1)/f,p=a+(h-a)*g,m=c+(u-c)*g,_=a+(h-a)*x,y=c+(u-c)*x,v=te(p,m),E=te(_,y),b=this.count,R=y-m,A=-(_-p),S=Math.hypot(R,A)||1;for(let[M,L,V]of[[p,v-.3,m],[_,E-.3,y],[_,E+s,y],[p,v+s,m]])this.pos.push(M,L,V),this.nor.push(R/S,0,A/S),this.col.push(o.r,o.g,o.b),this.uv.push(.01,.01);this.idx.push(b,b+1,b+2,b,b+2,b+3)}};l(t,n,e,n),l(e,i,t,i),l(e,n,e,i),l(t,i,t,n)}build(){let t=new pe;return t.setAttribute("position",new Xt(this.pos,3)),t.setAttribute("normal",new Xt(this.nor,3)),t.setAttribute("uv",new Xt(this.uv,2)),t.setAttribute("color",new Xt(this.col,3)),t.setIndex(this.idx),t.computeBoundingSphere(),t}},J=r=>new St(r),Ga=class{constructor(t,e="high"){this.scene=t,this.quality=e,this.colliders=[],this.gridSize=20,this.grid=new Map,this.stamp=0,this.ramps=[],this.piers=[],this.parkedSpots=[],this.lamps=[],this.locations={},this.packages=[],this.stuntJumps=[],this.neonMats=[],this.lightPools=null,this.mapCanvas=null,this.rnd=ai(20261127),this.build()}addCollider(t){t.minY=t.minY||0,t.alive=!0,this.colliders.push(t);let e=this.gridSize,i=Math.floor(t.minX/e),n=Math.floor(t.maxX/e),s=Math.floor(t.minZ/e),o=Math.floor(t.maxZ/e);for(let l=i;l<=n;l++)for(let a=s;a<=o;a++){let c=l*10007+a,h=this.grid.get(c);h||(h=[],this.grid.set(c,h)),h.push(t)}return t}query(t,e,i,n=[]){n.length=0;let s=this.gridSize,o=++this.stamp,l=Math.floor((t-i)/s),a=Math.floor((t+i)/s),c=Math.floor((e-i)/s),h=Math.floor((e+i)/s);for(let u=l;u<=a;u++)for(let f=c;f<=h;f++){let d=this.grid.get(u*10007+f);if(d)for(let g of d)g._st===o||!g.alive||(g._st=o,n.push(g))}return n}raycast(t,e,i,n,s,o,l,a=!1){let c=this.gridSize,h=Math.floor(t/c),u=Math.floor(i/c),f=n>0?1:-1,d=o>0?1:-1,g=Math.abs(n)>1e-9?Math.abs(c/n):1/0,x=Math.abs(o)>1e-9?Math.abs(c/o):1/0,p=Math.abs(n)>1e-9?(n>0?(h+1)*c-t:t-h*c)/Math.abs(n):1/0,m=Math.abs(o)>1e-9?(o>0?(u+1)*c-i:i-u*c)/Math.abs(o):1/0,_=++this.stamp,y=1/0,v=null,E=0;for(let b=0;b<200&&E<=l;b++){let R=this.grid.get(h*10007+u);if(R)for(let A of R){if(A._st===_||!A.alive||(A._st=_,a&&(A.type==="lamp"||A.type==="tree"||A.type==="pole")))continue;let S=Kc(t,e,i,n,s,o,A.minX,A.minY,A.minZ,A.maxX,A.maxY,A.maxZ,l);S<y&&(y=S,v=A)}if(y<=Math.min(p,m))break;p<m?(E=p,p+=g,h+=f):(E=m,m+=x,u+=d)}if(s<-1e-6){let b=(this.groundHeight(t,i)-e)/s;b>=0&&b<y&&b<=l&&(y=b,v={ground:!0})}return y<=l?{t:y,collider:v}:null}lineOfSight(t,e,i,n,s,o){let l=n-t,a=s-e,c=o-i,h=Math.hypot(l,a,c);if(h<.01)return!0;if(t<-60&&i<-60||n<-60&&o<-60)for(let f=1;f<8;f++){let d=f/8,g=t+l*d,x=i+c*d;if(e+a*d<te(g,x)+.2)return!1}let u=this.raycast(t,e,i,l/h,a/h,c/h,h);return u?u.t>h-.5:!0}isWater(t,e){if(Math.abs(t)<=oe&&Math.abs(e)<=oe||Ha(Cn,t,e)||Ha(Pn,t,e)||t>oe&&t<=580&&e>=-oe&&e<=0)return!1;for(let i of this.piers)if(t>=i.minX&&t<=i.maxX&&e>=i.minZ&&e<=i.maxZ)return!1;return!0}isRoad(t,e){if(Math.abs(t)>gi+Xn/2||Math.abs(e)>gi+Xn/2)return!1;let i=xi(t),n=xi(e),s=Math.abs(t-he[i]),o=Math.abs(e-he[n]),l=s<Fe(i)/2,a=o<Fe(n)/2;return!(!l&&!a||l&&!a&&ms.has(i)&&s<cn||a&&!l&&ms.has(n)&&o<cn)}groundHeight(t,e,i=.5){let n;if(this.isWater(t,e)){n=-4;for(let s of this.piers)t>=s.minX&&t<=s.maxX&&e>=s.minZ&&e<=s.maxZ&&(n=.4)}else this.isRoad(t,e)?n=te(t,e):n=te(t,e)+$;if(this._curb=n>te(t,e)+.1&&!this.isRoad(t,e)&&n-te(t,e)<$+.01?$:0,Math.abs(lo(t,e))<=un.half+.6){let s=gd(t,e);s<=i+1.6&&s>n&&(n=s,this._curb=0)}for(let s of this.ramps){let o=t-s.x,l=e-s.z,a=o*s.dx+l*s.dz,c=-o*s.dz+l*s.dx;if(a>=0&&a<=s.len&&Math.abs(c)<=s.w/2){let h=$+s.h*a/s.len;h>n&&(n=h,this._curb=0)}}return n}smoothGround(t,e,i){return this.groundHeight(t,e,i)-(this._curb||0)}nearestNode(t,e){return{i:xi(t),j:xi(e)}}nodePos(t,e){return{x:Zt(t),z:Zt(e)}}nearestRoadPoint(t,e){let i=he[xi(t)],n=he[xi(e)],s=jt(t,-gi,gi),o=jt(e,-gi,gi);return Math.abs(t-i)<Math.abs(e-n)?{x:i,z:o,axis:"z"}:{x:s,z:n,axis:"x"}}districtAt(t,e){if(Math.abs(lo(t,e))<8)return"Solano Freeway";if(Ha(Cn,t,e))return"Solano International";if(Ha(Pn,t,e))return"Airport Causeway";if(this.isWater(t,e))return"Port Solano Bay";let i=fn(t),n=fn(e);return i<0||n<0||i>=qt||n>=qt?t>gi?e<0?"Coral Beach":"The Docks":"Island Edge":dy[co(i,n)]}build(){let t=ed();this.windowTex=t;let e=this.rnd,i=this.scene,n=new Ge,s=new Ge,o=new Ge,l=new Ge;this.props={bench:[],bin:[],hydrant:[],shelter:[]};let a=new Ge,c=new Ge,h=new Ge,u=new Ge,f=new Ge,d=new Ge,g=new Ge,x=new Ge,p=new Ge,m=new Ge,_=[n,s,o,l,a,c,h,u,f,d,g,x,p,m],y=w=>{for(let P of _)P.lift=w},v=(w,P,T,D)=>Math.max(te(w,T),te(P,T),te(w,D),te(P,D),te((w+P)/2,(T+D)/2)),E=(w,P,T,D)=>Math.min(te(w,T),te(P,T),te(w,D),te(P,D),te((w+P)/2,(T+D)/2));this.landmarks=[],this.trees=[],this.palms=[];let b=(w,P,T,D,U)=>this.addCollider({minX:w,maxX:P,minZ:T,maxZ:D,maxY:U+n.lift,minY:n.lift-3,type:"building"}),R=["#f4d6c6","#f7e7b4","#c9e4de","#f2c6d8","#d9d4f2","#fff1e0","#bfe3f2"],A=["#c8ccd2","#a9b4c2","#d6d1c4","#9fb1bd","#e0dcd2","#b7c2c9","#8d9aa6","#c2b49c"],S=["#7fa3c0","#6d8fb0","#8fb7c9","#5f7d99","#9ab0c4","#4f6f8f"],M=["#e8d8c0","#f0e6d2","#d6c4a8","#f3dfc1","#cfd8dc","#e7c9b0","#f6efe0"],L=["#8a3b2e","#6b4a3a","#4f5b66","#9a5a3c","#5c3d2e"],V=["#ff2e88","#20e3ff","#ffe03a","#9d4dff","#3dff8a","#ff7a1a"],B=w=>w[Math.floor(e()*w.length)],X=(w=24,P=25.6)=>({su:w,sv:P,ou:Math.floor(e()*8)/8,ov:Math.floor(e()*8)/8}),tt=["#b8322a","#1f6b4a","#24497a","#d9a21b","#e8e1d0","#7a2a4a","#2c2c2c"],K=(w,P,T,D)=>{let G=J("#ffffff"),nt=Z=>{let lt=Math.floor(e()*4);return[lt,0,lt+Z/6,0,lt+Z/6,1,lt,1]},it=P-w,F=D-T,W=4.4-.15;o.face([w,.15,D+.04],[it,0,0],[0,W,0],G,nt(it)),o.face([P,.15,T-.04],[-it,0,0],[0,W,0],G,nt(it)),o.face([P+.04,.15,D],[0,0,-F],[0,W,0],G,nt(F)),o.face([w-.04,.15,T],[0,0,F],[0,W,0],G,nt(F)),a.box(w-.25,P+.25,4.4,4.4+.35,T-.25,D+.25,J("#d8d2c6"));for(let Z=0;Z<4;Z++){if(e()<.45)continue;let lt=J(B(tt)),vt=3.3,pt=3.6,Gt=1.6,Ot=Z<2?it:F,Me=Math.max(1,Math.floor(Ot/7));for(let Ve=0;Ve<Me;Ve++){if(e()<.3)continue;let se=.6+Ve*Ot/Me,Le=(Ve+1)*Ot/Me-.6;Z===0&&a.box(w+se,w+Le,vt,pt,D,D+Gt,lt),Z===1&&a.box(w+se,w+Le,vt,pt,T-Gt,T,lt),Z===2&&a.box(P,P+Gt,vt,pt,T+se,T+Le,lt),Z===3&&a.box(w-Gt,w,vt,pt,T+se,T+Le,lt)}}},ot=(w,P,T,D,U,H)=>{let O=H==="glass",G=O?s:n,nt=J(B(O?S:A)),it=X(O?18:24,O?22:25.6);if(K(w,P,T,D),U>50&&e()<.7){let F=8+e()*6;n.box(w,P,0,F,T,D,J(B(A)),X());let W=Math.min(P-w,D-T)*(.12+e()*.12);if(G.box(w+W,P-W,F,U,T+W,D-W,nt,it),e()<.5){let vt=W+(P-w)*.12;G.box(w+vt,P-vt,U,U+U*.12,T+vt,D-vt,nt,it),U=U*1.12}b(w,P,T,D,U);let Z=(w+P)/2,lt=(T+D)/2;a.box(Z-3,Z+3,U,U+3,lt-3,lt+3,J("#777")),e()<.5&&a.box(Z-.3,Z+.3,U+3,U+16+e()*10,lt-.3,lt+.3,J("#aaa"))}else{G.box(w,P,0,U,T,D,nt,it),b(w,P,T,D,U),a.box(w,P,U,U+.8,T,T+.4,J("#888")),a.box(w,P,U,U+.8,D-.4,D,J("#888"));for(let F=0;F<2;F++){let W=w+2+e()*(P-w-5),Z=T+2+e()*(D-T-5);a.box(W,W+2,U,U+1.4,Z,Z+2,J("#9a9a9a"))}}if(U<70&&U>10&&e()<.3){let F=Math.floor(e()*6),W=F%3/3,Z=Math.floor(F/3)/2,lt=[W,1-Z-.5,W+1/3,1-Z-.5,W+1/3,1-Z,W,1-Z],vt=Math.min(14,(P-w)*.8),pt=vt/2,Gt=U+3,Ot=(w+P)/2,Me=(T+D)/2,Ve=J("#ffffff");if(e()<.5){let se=e()<.5?D-1:T+1,Le=se>Me?1:-1;l.face(Le>0?[Ot-vt/2,Gt,se+.06]:[Ot+vt/2,Gt,se-.06],[Le*vt,0,0],[0,pt,0],Ve,lt),a.box(Ot-vt/2,Ot+vt/2,Gt,Gt+pt,se-.05*Le-.05,se-.05*Le+.05,J("#30343a"));for(let fe of[Ot-vt/3,Ot+vt/3])a.box(fe-.15,fe+.15,U,Gt,se-.15,se+.15,J("#4a4f55"))}else{let se=e()<.5?P-1:w+1,Le=se>Ot?1:-1;l.face(Le>0?[se+.06,Gt,Me+vt/2]:[se-.06,Gt,Me-vt/2],[0,0,-Le*vt],[0,pt,0],Ve,lt),a.box(se-.05,se+.05,Gt,Gt+pt,Me-vt/2,Me+vt/2,J("#30343a"));for(let fe of[Me-vt/3,Me+vt/3])a.box(se-.15,se+.15,U,Gt,fe-.15,fe+.15,J("#4a4f55"))}}if((H==="neon"||e()<.25)&&U<120){let F=J(B(V)),W=4+e()*Math.min(U-6,12),Z=Math.floor(e()*4),lt=.25;Z===0&&f.box(w+2,P-2,W,W+.7,D,D+lt,F),Z===1&&f.box(w+2,P-2,W,W+.7,T-lt,T,F),Z===2&&f.box(P,P+lt,W,W+.7,T+2,D-2,F),Z===3&&f.box(w-lt,w,W,W+.7,T+2,D-2,F)}return U},Q=(w,P,T,D)=>{let U=10+e()*5,H=9+e()*4,O=(w+P)/2+(e()-.5)*4,G=(T+D)/2+(e()-.5)*4,nt=O-U/2,it=O+U/2,F=G-H/2,W=G+H/2,lt=(e()<.35?2:1)*3.4,vt=J(B(M));y(v(nt,it,F,W)),a.box(nt-.3,it+.3,-8,$+.1,F-.3,W+.3,J("#8d8478")),n.box(nt,it,$,lt,F,W,vt,{su:U/2*8/2.2,sv:3.4*8,ou:0,ov:.25},!1);let pt=U>H;if(a.roof(nt-.5,it+.5,F-.5,W+.5,lt,2+e()*1.2,J(B(L)),pt),a.face([nt-.5,lt,F-.5],[it-nt+1,0,0],[0,0,W-F+1],J("#555")),b(nt,it,F,W,lt+2),a.box(O-.6,O+.6,$,2.3,W,W+.08,J("#5a3a28")),e()<.3){let Gt=jt(O-3,w+1,P-7),Ot=jt(F-7,T+1,D-5);Ot+4<F-.5&&g.plane(Gt,Gt+6,Ot,Ot+4,$+.03,J("#3fc6e0"))}e()<.8&&this.trees.push({x:w+2.5,z:T+2.5,s:.8+e()*.6}),e()<.5&&this.trees.push({x:P-2.5,z:D-2.5,s:.8+e()*.6}),y(0)},yt=(w,P,T,D)=>{let U=9+e()*6,H=J(B(["#8c7b6b","#6f7d86","#9b8e74","#7d6b5d","#5f6b72"]));n.box(w,P,0,U,T,D,H,{su:60,sv:60,ou:.01,ov:.01}),a.roof(w,P,T,D,U,2.5,J("#6a6a6a"),P-w>D-T),b(w,P,T,D,U+2);let O=(w+P)/2;a.box(O-3,O+3,0,5,D,D+.1,J("#3d4247"))},wt=(w,P,T,D)=>{let U=["#b03a2e","#2e6db0","#2eb05a","#d4a020","#6b6b6b","#c4552b"];for(let H=w;H+12.5<P;H+=13.5)for(let O=T;O+2.6<D;O+=3.6){if(e()<.3)continue;let G=1+Math.floor(e()*3);for(let nt=0;nt<G;nt++)a.box(H,H+12,$+nt*2.6,$+(nt+1)*2.6,O,O+2.5,J(B(U)));this.addCollider({minX:H,maxX:H+12,minZ:O,maxZ:O+2.5,maxY:$+G*2.6,type:"container"})}},Tt=["#b0624a","#9a5040","#c07a5a","#8a4a3a","#a86a50","#7d5a4a"],Vt=(w,P,T,D)=>{let U=3+Math.floor(e()*2),H=U*3.2+.6;x.box(w,P,0,H,T,D,J(B(Tt)),{su:22,sv:25.6,ou:Math.floor(e()*8)/8,ov:0}),b(w,P,T,D,H),a.box(w-.15,P+.15,H,H+.6,T-.15,D+.15,J("#6b5a50"));let O=Math.floor(e()*4),G=J("#2a2c2e");for(let nt=1;nt<U;nt++){let it=nt*3.2,F=e()<.5?.3:.6;if(O<2){let W=O===0?D:T-1.2,Z=w+(P-w)*F;a.box(Z-3,Z+3,it,it+.1,W,W+1.2,G),a.box(Z-3,Z+3,it+.95,it+1,W+(O===0?1.15:0),W+(O===0?1.2:.05),G),a.box(Z+2.95,Z+3,it-3.2,it+1,W+.55,W+.65,G)}else{let W=O===2?P:w-1.2,Z=T+(D-T)*F;a.box(W,W+1.2,it,it+.1,Z-3,Z+3,G),a.box(W+(O===2?1.15:0),W+(O===2?1.2:.05),it+.95,it+1,Z-3,Z+3,G),a.box(W+.55,W+.65,it-3.2,it+1,Z+2.95,Z+3,G)}}if(e()<.6){let nt=w+3+e()*(P-w-6),it=T+3+e()*(D-T-6);for(let[F,W]of[[-1,-1],[1,-1],[-1,1],[1,1]])a.box(nt+F*.9-.08,nt+F*.9+.08,H,H+2.2,it+W*.9-.08,it+W*.9+.08,J("#3a3330"));this.landmarks.push({kind:"tank",x:nt,y:H+2.2+x.lift,z:it})}e()<.35&&K(w,P,T,D)},me=(w,P,T,D)=>{let U=8+e()*3,H=8+e()*2,O=(w+P)/2+(e()-.5)*3,G=(T+D)/2+(e()-.5)*3,nt=J(B(["#a89a7c","#8c9a8a","#b8a58a","#9a8a90","#a0a8b0"]));n.box(O-U/2,O+U/2,$,3.4,G-H/2,G+H/2,nt,{su:U*1.8,sv:27.2,ou:0,ov:.25},!1),a.roof(O-U/2-.4,O+U/2+.4,G-H/2-.4,G+H/2+.4,3.4,1.4,J("#55504a"),U>H),b(O-U/2,O+U/2,G-H/2,G+H/2,5),st(w+.5,P-.5,T+.5,D-.5)},st=(w,P,T,D,U=1)=>{let O=J("#ffffff"),G=(it,F,W,Z)=>{let lt=Math.hypot(W-it,Z-F);m.face([it,$,F],[W-it,0,Z-F],[0,1.9,0],O,[0,0,lt/2,0,lt/2,1,0,1]),m.face([W,$,Z],[it-W,0,F-Z],[0,1.9,0],O,[0,0,lt/2,0,lt/2,1,0,1]),this.addCollider({minX:Math.min(it,W)-.05,maxX:Math.max(it,W)+.05,minZ:Math.min(F,Z)-.05,maxZ:Math.max(F,Z)+.05,maxY:1.9+.2,type:"fence"})},nt=(w+P)/2;U===1?(G(w,D,nt-2,D),G(nt+2,D,P,D)):G(w,D,P,D),G(P,D,P,T),G(P,T,w,T),G(w,T,w,D)},xt=(w,P,T)=>{let H=Math.cos(T),O=Math.sin(T),G=w-(Math.abs(H)*1.8+Math.abs(O)*4.4)/2,nt=w+(Math.abs(H)*1.8+Math.abs(O)*4.4)/2,it=P-(Math.abs(O)*1.8+Math.abs(H)*4.4)/2,F=P+(Math.abs(O)*1.8+Math.abs(H)*4.4)/2;a.box(G,nt,$+.1,$+.75,it,F,J(B(["#5a3a2a","#3a3a3a","#6a5a3a"]))),a.box(G+.3,nt-.3,$+.75,$+1.3,it+.5,F-.8,J("#2a2624")),this.addCollider({minX:G,maxX:nt,minZ:it,maxZ:F,maxY:$+1.3,type:"prop"})},Nt=[],mt=["#e8322a","#1f6fd6","#16a35a","#f2a81a","#7a3ad6"],Yt=(w,P,T,D)=>{c.plane(w,P,T,D,$+.01,J("#9c9a94"));let U=(w+P)/2,H=(T+D)/2+2,O=J(B(mt));a.box(U-11,U+11,5.2,6,H-7,H+7,J("#f2f2f2")),f.box(U-11.05,U+11.05,5.4,5.9,H-7.05,H+7.05,O);for(let[Z,lt]of[[-8,-4],[8,-4],[-8,4],[8,4]])a.box(U+Z-.3,U+Z+.3,$,5.2,H+lt-.3,H+lt+.3,J("#d8d8d8")),this.addCollider({minX:U+Z-.3,maxX:U+Z+.3,minZ:H+lt-.3,maxZ:H+lt+.3,maxY:5.2,type:"pole"});for(let Z of[-5,5]){a.box(U+Z-.9,U+Z+.9,$,$+.25,H-3.5,H+3.5,J("#cfcac0"));for(let lt of[-1.8,1.8])a.box(U+Z-.4,U+Z+.4,$+.25,2,H+lt-.3,H+lt+.3,O);this.addCollider({minX:U+Z-.9,maxX:U+Z+.9,minZ:H-3.5,maxZ:H+3.5,maxY:2,type:"prop"})}let G=w+4,nt=P-4,it=T+2,F=T+10;a.box(G,nt,$,4.5,it,F,J("#e8e4dc")),f.box(G,nt,3.6,4,F,F+.1,O),o.face([G,$,F+.04],[nt-G,0,0],[0,3.3,0],J("#ffffff"),[0,0,(nt-G)/6,0,(nt-G)/6,1,0,1]),b(G,nt,it,F,4.5);let W={x:P-3,z:D-3};a.box(W.x-.3,W.x+.3,$,7,W.z-.3,W.z+.3,J("#555")),Nt.push({text:"GAS",sub:"$4.19",x:W.x,y:8.5,z:W.z,w:3.2,h:3,col:O.getStyle(),face:"both"}),this.addCollider({minX:W.x-.3,maxX:W.x+.3,minZ:W.z-.3,maxZ:W.z+.3,maxY:10,type:"pole"})},ie=(w,P,T,D,U=!0)=>{c.plane(w,P,T,D,$+.01,J("#6e6e72"));let H=14,O=U?T+1:D-1-H,G=O+H,nt=J(B(["#e8dcc8","#d8c8b0","#f0e8dc","#cfd6dc"]));a.box(w+1,P-1,$,6.5,O,G,nt);let it=U?G:O,F=U?1:-1,W=P-w-2;o.face(F>0?[w+1,$,it+.04]:[P-1,$,it-.04],[F*W,0,0],[0,4.2,0],J("#ffffff"),[0,0,W/6,0,W/6,1,0,1]);let Z=Math.floor(W/9);for(let vt=0;vt<Z;vt++){let pt=w+1.5+vt*(W/Z),Gt=pt+W/Z-1;f.box(pt,Gt,4.6,5.5,it-(F>0?0:.15),it+(F>0?.15:0),J(B(V)))}a.box(w+1,P-1,6.5,7.2,it-(F>0?0:1.5),it+(F>0?1.5:0),J("#b8b0a0")),b(w+1,P-1,O,G,6.5);let lt=U?G+9:O-9;for(let vt=w+4;vt<P-3;vt+=3.2)a.box(vt-.05,vt+.05,$+.01,$+.02,lt-2.6,lt+2.6,J("#eee")),e()<.4&&this.parkedSpots.push({x:vt+1.6,z:lt,h:U?Math.PI:0});Nt.push({text:B(["PALM PLAZA","BAYSIDE CENTER","SUNSET MALL","CORAL COURT"]),sub:"",x:P-3,y:9,z:U?D-2:T+2,w:6,h:2.2,col:"#1d3b6e",face:"both"}),a.box(P-3.2,P-2.8,$,8,(U?D-2:T+2)-.2,(U?D-2:T+2)+.2,J("#555"))},Qt=(w,P,T,D)=>{let U=4+Math.floor(e()*3),H=3.2,O=J("#bdb8ae");for(let G=0;G<=U;G++){let nt=G*H;a.box(w,P,nt+(G?0:$),nt+.35+(G?0:$),T,D,O),G&&(a.box(w,P,nt+.35,nt+1.2,T,T+.3,J("#cfcac0")),a.box(w,P,nt+.35,nt+1.2,D-.3,D,J("#cfcac0")),a.box(w,w+.3,nt+.35,nt+1.2,T,D,J("#cfcac0")),a.box(P-.3,P,nt+.35,nt+1.2,T,D,J("#cfcac0")))}for(let G=w+.3;G<P;G+=8)for(let nt=T+.3;nt<D;nt+=8)a.box(G,G+.6,$,U*H,nt,nt+.6,J("#a8a399"));f.box(w+2,w+9,U*H-2.2,U*H-.8,D,D+.15,J("#3dd6ff")),b(w,P,T,D,U*H+1.2);for(let G=0;G<4;G++)this.landmarks.push({kind:"deckCar",x:w+4+e()*(P-w-8),y:U*H+.35,z:T+4+e()*(D-T-8),h:e()<.5?0:Math.PI})},ve=(w,P,T,D)=>{c.plane(w,P,T,D,$+.01,J("#7a7672"));let U=J(B(["#e8c8a0","#d8e0d0","#f0d0c0","#c8d8e8"])),H=T+1,O=T+10;a.box(w+1,P-1,$,6.8,H,O,U),a.box(w+1,P-1,3.3,3.55,O,O+2,J("#b8b2a8")),a.box(w+1,P-1,3.55,4.5,O+1.9,O+2,J("#ececec")),a.box(w+1,P-1,6.8,7.3,H-.3,O+2.3,J("#7a3a2a"));for(let G=w+3;G<P-2;G+=4.5)for(let nt of[$,3.55])a.box(G,G+1.1,nt,nt+2.2,O,O+.05,J(B(["#2f5f8f","#8f2f2f","#2f7f5f"]))),a.box(G+1.6,G+3.1,nt+1,nt+2,O,O+.05,J("#203040"));b(w+1,P-1,H,O,7.3);for(let G=w+4;G<P-3;G+=3.2)e()<.45&&this.parkedSpots.push({x:G,z:O+7,h:Math.PI,types:[["sedan",40],["compact",30],["van",15],["muscle",15]]});Nt.push({text:"MOTEL",sub:B(["VACANCY","NO VACANCY","WEEKLY RATES"]),x:P-4,y:9.5,z:D-3,w:5,h:3,col:"#c8142a",face:"both"}),a.box(P-4.2,P-3.8,$,8,D-3.2,D-2.8,J("#555")),this.addCollider({minX:P-4.3,maxX:P-3.7,minZ:D-3.3,maxZ:D-2.7,maxY:11,type:"pole"})};this.signs=Nt;let ft=["#f4f1ea","#ece6dc","#f7f7f5","#e6e0d4","#d9d4cc"],Mt=(w,P,T,D,U)=>{let H=P-w,O=D-T,G=(w+P)/2,nt=(T+D)/2,it=J("#2f5a2a"),F=2.2,W=(ze,Di,ki,Jn)=>{y(0),a.terrainSlab(ze,Di,ki,Jn,F,it),this.addCollider({minX:ze,maxX:Di,minZ:ki,maxZ:Jn,maxY:F+v(ze,Di,ki,Jn),minY:E(ze,Di,ki,Jn)-3,type:"fence"})};W(w,G-4,D-.8,D),W(G+4,P,D-.8,D),W(w,P,T,T+.8),W(w,w+.8,T,D),W(P-.8,P,T,D),y(v(w+3,P-3,T+3,D-3)),a.box(w+3,P-3,-16,$+.2,T+3,D-3,J("#cfc6b6"));let Z=J(B(ft)),lt=w+8,vt=w+8+H*.5,pt=T+7,Gt=T+7+O*.42;a.box(lt,vt,$,4.2,pt,Gt,Z),p.box(lt+.6,vt-.6,$,4,Gt,Gt+.06,J("#ffffff"),{su:4,sv:4,ou:0,ov:0},!1);let Ot=lt+H*.18,Me=Math.min(P-6,Ot+H*.5),Ve=pt-1,se=Gt+3;a.box(Ot,Me,4.2,7.6,Ve,se,Z),p.box(Ot+.6,Me-.6,4.4,7.4,se,se+.06,J("#ffffff"),{su:4,sv:4,ou:0,ov:0},!1),a.box(Ot-.8,Me+.8,7.6,7.85,Ve-.8,se+1.6,J("#e8e4dc")),a.box(lt-.6,vt+.6,4.2,4.4,Gt,Gt+2.4,J("#e8e4dc")),b(lt,vt,pt,Gt,4.4),b(Ot,Me,Ve,se,7.9);let Le=P-16,fe=T+7;a.box(Le,Le+9,$,3.4,fe,fe+7,Z),a.box(Le+1,Le+8,$,2.8,fe+7,fe+7.05,J("#3a3f45")),b(Le,Le+9,fe,fe+7,3.4),d.box(G-3,G+3,$-.1,$+.02,fe+7,D-1,J("#9a9590")),this.parkedSpots.push({x:Le+4.5,z:fe+11,h:0,types:[["sports",40],["suv",30],["muscle",20],["sedan",10]]});let ni=lt,zi=Gt+4;d.box(ni-1.5,ni+16,$,$+.25,zi-1.5,zi+8.5,J("#ffffff")),g.plane(ni,ni+14.5,zi,zi+7,$+.27,J("#36d0f0")),this.landmarks.push({kind:"poolLight",x:ni+7,y:$+.3+g.lift,z:zi+3.5});for(let ze=0;ze<4;ze++)this.palms.push({x:w+3+e()*(H-6),z:T+2.5+ze%2*(O-5),s:.9+e()*.4});for(let ze=0;ze<3;ze++)a.box(ni+2+ze*3,ni+3.2+ze*3,$+.25,$+.6,zi+7.6,zi+9.4,J("#f2f2f2"));y(0)};for(let w=0;w<qt;w++)for(let P=0;P<qt;P++){let T=ei(w,P),D=co(w,P),U=T.x0+Yn,H=T.x1-Yn,O=T.z0+Yn,G=T.z1-Yn,nt=J(D==="hood"||D==="court"?"#a49c90":"#bdb8ae");c.terrainSlab(T.x0,T.x1,T.z0,T.z0+Yn,$,nt),c.terrainSlab(T.x0,T.x1,T.z1-Yn,T.z1,$,nt),c.terrainSlab(T.x0,T.x0+Yn,O,G,$,nt),c.terrainSlab(T.x1-Yn,T.x1,O,G,$,nt);let it=E(U,H,O,G);if(D==="park"){h.terrainPlane(U,H,O,G,$,J("#ffffff"),8),y(it),c.plane(U,H,(O+G)/2-1.5,(O+G)/2+1.5,$+.02,J("#d8cfc0")),c.plane((U+H)/2-1.5,(U+H)/2+1.5,O,G,$+.02,J("#d8cfc0"));let F=e()<.5?U+6:(U+H)/2+6,W=e()<.5?O+6:(O+G)/2+6;g.plane(F,F+14,W,W+12,$+.03,J("#3a8fb0"));let Z=(U+H)/2,lt=(O+G)/2;a.box(Z-3,Z+3,$,$+.7,lt-3,lt+3,J("#cfcac0")),g.plane(Z-2.6,Z+2.6,lt-2.6,lt+2.6,$+.72,J("#58c0e0")),a.box(Z-.4,Z+.4,$,$+2.5,lt-.4,lt+.4,J("#cfcac0")),this.addCollider({minX:Z-3,maxX:Z+3,minZ:lt-3,maxZ:lt+3,maxY:$+.9+it,type:"prop"}),y(0);for(let vt=0;vt<18;vt++){let pt=U+2+e()*(H-U-4),Gt=O+2+e()*(G-O-4);Math.abs(pt-Z)<3||Math.abs(Gt-lt)<3||pt>F-1&&pt<F+15&&Gt>W-1&&Gt<W+13||this.trees.push({x:pt,z:Gt,s:1+e()*.8})}}else if(D==="parking"){c.plane(U,H,O,G,$+.01,J("#7d7d80"));for(let F=0;F<3;F++){let W=O+9+F*17;for(let Z=0;Z<9;Z++){let lt=U+4+Z*5.6;a.box(lt-2.5,lt-2.4,$+.02,$+.03,W-3,W+3,J("#eee")),e()<.55&&this.parkedSpots.push({x:lt,z:W,h:F%2?0:Math.PI})}}}else if(D==="rich")h.terrainPlane(U,H,O,G,$+.005,J("#ffffff"),8),Mt(U,H,O,G);else if(D==="observatory"){h.terrainPlane(U,H,O,G,$+.005,J("#ffffff"),8),y(v(U+6,H-6,O+6,G-6));let F=(U+H)/2,W=(O+G)/2-4;a.box(U+6,H-6,-14,$+.3,O+6,G-6,J("#d9d2c4")),a.box(F-16,F+16,$+.3,9,W-8,W+8,J("#f2eee6"));for(let Z=-14;Z<=14;Z+=4)a.box(F+Z-.5,F+Z+.5,$+.3,9,W+8,W+8.6,J("#e6e0d4"));b(F-16,F+16,W-8,W+8,9),a.box(F-5,F+5,9,14,W-5,W+5,J("#ece6da")),b(F-5,F+5,W-5,W+5,14),this.landmarks.push({kind:"dome",x:F,y:14+a.lift,z:W,r:6.4}),this.landmarks.push({kind:"dome",x:F-13,y:9+a.lift,z:W,r:3}),this.landmarks.push({kind:"dome",x:F+13,y:9+a.lift,z:W,r:3});for(let Z=0;Z<6;Z++)this.palms.push({x:U+4+Z*10,z:G-4,s:1.1});y(0),this.observatory={x:F,z:T.z1+5}}else if(D==="hood"||D==="court"){c.terrainPlane(U,H,O,G,$+.005,J("#8d8478"));let F=(U+H)/2,W=(O+G)/2;if(D==="court"){a.box(U+6,H-6,$,$+.03,O+10,G-10,J("#3c6e8f")),a.box(U+10,H-10,$+.03,$+.05,O+14,G-14,J("#b5543a")),a.box(F-.1,F+.1,$+.05,$+.06,O+14,G-14,J("#ffffff"));for(let Z of[O+13,G-13]){let lt=Z<W?1:-1;a.box(F-.12,F+.12,$,3.9,Z-.12,Z+.12,J("#222")),a.box(F-.9,F+.9,3,4.1,Z+lt*.6-.04,Z+lt*.6+.04,J("#f2f2f2")),a.box(F-.25,F+.25,3.05,3.1,Z+lt*.75,Z+lt*1.2,J("#ff5a1a")),this.addCollider({minX:F-.2,maxX:F+.2,minZ:Z-.2,maxZ:Z+.2,maxY:4,type:"pole"})}st(U+5,H-5,O+9,G-9);for(let Z=0;Z<5;Z++)this.trees.push({x:U+2+Z*12,z:O+3,s:.9});this.landmarks.push({kind:"mural",x:U+2,z:G-2})}else{let Z=[[U,F-1,O,W-1],[F+1,H,O,W-1],[U,F-1,W+1,G],[F+1,H,W+1,G]];for(let[lt,vt,pt,Gt]of Z){let Ot=e();Ot<.1?ve(lt,vt,pt,Gt):Ot<.16?Yt(lt,vt,pt,Gt):Ot<.5?Vt(lt+1,vt-1,pt+1,Gt-1):Ot<.8?me(lt,vt,pt,Gt):(u.plane(lt+1,vt-1,pt+1,Gt-1,$+.02,J("#7a6a55"),10),xt(lt+8,pt+9,e()*3),e()<.6&&xt(vt-8,Gt-9,e()*3),st(lt+.5,vt-.5,pt+.5,Gt-.5),this.landmarks.push({kind:"barrel",x:(lt+vt)/2,z:(pt+Gt)/2}))}}for(let Z=T.x0+12;Z<T.x1-6;Z+=30)e()<.5&&this.trees.push({x:Z,z:T.z1-1.1,s:.7,street:!0})}else if(D==="plaza"){c.plane(U,H,O,G,$+.01,J("#d9cdb8"));for(let Z=0;Z<6;Z++)c.plane(U+Z*9.4,U+Z*9.4+.6,O,G,$+.015,J("#a99880"));let F=(U+H)/2,W=(O+G)/2;a.box(F-9,F+9,$,$+.8,W-9,W+9,J("#cfc8bb")),g.plane(F-8.4,F+8.4,W-8.4,W+8.4,$+.75,J("#4fc6e8")),a.box(F-1.2,F+1.2,$,$+4.5,W-1.2,W+1.2,J("#bfb6a6")),this.addCollider({minX:F-9,maxX:F+9,minZ:W-9,maxZ:W+9,maxY:$+1,type:"prop"}),this.landmarks.push({kind:"statue",x:F,y:$+4.5,z:W}),this.landmarks.push({kind:"jets",x:F,y:$+.8,z:W});for(let[Z,lt]of[[U+4,O+4],[H-4,O+4],[U+4,G-4],[H-4,G-4],[F,O+4],[F,G-4],[U+4,W],[H-4,W]])this.palms.push({x:Z,z:lt,s:1.15});for(let[Z,lt,vt]of[[F-13,W,Math.PI/2],[F+13,W,-Math.PI/2],[F,W-13,0],[F,W+13,Math.PI]])this.props.bench.push({x:Z,z:lt,h:vt})}else if(D==="arena"){c.plane(U,H,O,G,$+.005,J("#a8a49c"));let F=(U+H)/2,W=(O+G)/2;this.landmarks.push({kind:"arena",x:F,z:W,r:25}),this.addCollider({minX:F-22,maxX:F+22,minZ:W-22,maxZ:W+22,maxY:22,type:"building"}),this.addCollider({minX:F-25,maxX:F+25,minZ:W-12,maxZ:W+12,maxY:22,type:"building"}),this.addCollider({minX:F-12,maxX:F+12,minZ:W-25,maxZ:W+25,maxY:22,type:"building"})}else{if(D==="residential"?h.terrainPlane(U,H,O,G,$+.005,J("#ffffff"),8):c.terrainPlane(U,H,O,G,$+.005,J("#a8a49c")),y(it),D==="residential"&&e()<.15&&it===0)y(0),ie(U,H,O,G,e()<.5);else if(D==="residential"){y(0);let F=(U+H)/2,W=(O+G)/2;Q(U,F-1,O,W-1),Q(F+1,H,O,W-1),Q(U,F-1,W+1,G),Q(F+1,H,W+1,G)}else if(D==="downtown")if(w===5&&P===5){let F=ot(U+4,H-4,O+4,G-4,190,"glass"),W=(U+H)/2,Z=(O+G)/2;a.box(W-.6,W+.6,F,F+45,Z-.6,Z+.6,J("#d0d0d0")),f.box(W-1,W+1,F+44,F+46,Z-1,Z+1,J("#ff2040"))}else if(e()<.12){let F=(U+H)/2;Qt(U+1,F-1,O+1,G-1),ot(F+1,H-1,O+1,G-1,60+e()*80,"glass")}else if(e()<.35)ot(U+1,H-1,O+1,G-1,70+e()*90,e()<.5?"glass":"office");else{let F=(U+H)/2,W=(O+G)/2;ot(U,F-2,O,W-2,30+e()*100,e()<.5?"glass":"neon"),ot(F+2,H,O,W-2,30+e()*100,e()<.5?"glass":"office"),ot(U,F-2,W+2,G,30+e()*100,e()<.5?"office":"neon"),ot(F+2,H,W+2,G,30+e()*100,"glass")}else if(D==="midtown"){let F=(U+H)/2,W=(O+G)/2,Z=e();Z<.14?(Yt(U,F-1,O,G),ot(F+2,H,O,G,12+e()*25,"office")):Z<.28?ie(U,H,O,G,e()<.5):Z<.4?(Qt(U+2,F-2,O+2,G-2),ot(F+2,H,O,G,14+e()*30,e()<.3?"neon":"office")):Z<.7?(ot(U,H,O,W-2,12+e()*30,e()<.3?"neon":"office"),ot(U,F-2,W+2,G,10+e()*25,"office"),ot(F+2,H,W+2,G,10+e()*25,e()<.3?"neon":"office")):(ot(U,F-2,O,G,14+e()*35,"office"),ot(F+2,H,O,W-2,10+e()*25,"neon"),ot(F+2,H,W+2,G,10+e()*30,"office"))}else if(D==="beach"){let F=(U+H)/2,W=J(B(R)),Z=14+e()*28;if(n.box(U,F+6,0,Z,O+4,G-4,W,X(20,24)),K(U,F+6,O+4,G-4),b(U,F+6,O+4,G-4,Z),a.box(U,F+6,Z,Z+1,O+4,G-4,J("#fff")),e()<.6){let lt=J(B(V));f.box(F+6,F+6.25,Z-6,Z-4,O+8,G-8,lt)}u.plane(F+8,H,O,G,$+.01,J("#ffffff"),10),g.plane(F+10,F+20,O+10,O+22,$+.04,J("#3fd0e8"));for(let lt=0;lt<6;lt++)this.palms.push({x:F+9+e()*(H-F-10),z:O+2+e()*(G-O-4),s:.9+e()*.5})}else if(D==="industrial"){let F=(O+G)/2;e()<.5?(yt(U+2,H-2,O+2,F+6),wt(U+2,H-2,F+10,G-1)):(wt(U+1,H-1,O+1,F-8),yt(U+4,H-4,F-4,G-3))}y(0)}if(D==="downtown"||D==="midtown"||D==="beach"||D==="hood")for(let[W,Z]of[[0,30],[1,48],[2,30],[3,48]]){let lt=e(),vt=D==="hood"?lt<.5?"bin":"hydrant":lt<.35?"bench":lt<.65?"bin":lt<.85?"hydrant":"shelter",pt,Gt,Ot;W===0?(pt=T.x0+Z,Gt=T.z0+1,Ot=Math.PI):W===1?(pt=T.x0+Z,Gt=T.z1-1,Ot=0):W===2?(pt=T.x0+1,Gt=T.z0+Z,Ot=-Math.PI/2):(pt=T.x1-1,Gt=T.z0+Z,Ot=Math.PI/2),this.props[vt].push({x:pt,z:Gt,h:Ot})}if(D==="residential"||D==="midtown")for(let F=T.x0+8;F<T.x1-6;F+=16)e()<.6&&this.trees.push({x:F,z:T.z0+1.1,s:.7+e()*.3,street:!0}),e()<.6&&this.trees.push({x:F,z:T.z1-1.1,s:.7+e()*.3,street:!0});if(D==="rich"||D==="beach"||D==="downtown")for(let F=T.z0+8;F<T.z1-6;F+=D==="downtown"?24:14)this.palms.push({x:T.x0+1.1,z:F,s:.85+e()*.3,street:!0}),D==="rich"&&this.palms.push({x:T.x1-1.1,z:F+5,s:.85+e()*.3,street:!0})}let N=-gi-Xn/2,Bt=gi+Xn/2;c.box(-oe,oe,-3,$,-oe,N,J("#8fa070"),null),c.box(-oe,oe,-3,$,Bt,oe,J("#8fa070"),null),c.box(-oe,N,-3,$,N,Bt,J("#8fa070"),null),c.box(Bt,oe,-3,$,N,Bt,J("#c9b98a"),null),h.plane(-oe,oe,-oe,N,$+.01,J("#ffffff"),8),h.plane(-oe,oe,Bt,oe,$+.01,J("#ffffff"),8),h.plane(-oe,N,N,Bt,$+.01,J("#ffffff"),8),u.plane(Bt,oe,N,Bt,$+.01,J("#ffffff"),10),c.box(oe,580,-4,$,-oe,0,J("#c9b98a"),null),u.plane(oe,580,-oe,0,$+.01,J("#ffffff"),10);for(let w=0;w<40;w++)this.palms.push({x:Bt+4+e()*(575-Bt-4),z:-oe+10+e()*(oe-20),s:.9+e()*.6});for(let w=0;w<120;w++){let P=Math.floor(e()*3),T,D;P===0?(T=-oe+4+e()*(2*oe-8),D=-oe+4+e()*26):P===1?(T=-oe+4+e()*(oe*2-100),D=oe-4-e()*26):(T=-oe+4+e()*26,D=-oe+4+e()*(2*oe-8)),this.trees.push({x:T,z:D,s:1+e()*.8})}for(let w of[100,180,260,340,420]){let P={minX:oe-2,maxX:640,minZ:w-8,maxZ:w+8};this.piers.push(P),d.box(P.minX,P.maxX,-3,.4,P.minZ,P.maxZ,J("#ffffff"),null);for(let T=P.minX+6;T<P.maxX;T+=12)a.box(T-.4,T+.4,-3,1.2,P.minZ-.4,P.minZ+.4,J("#5a4632")),a.box(T-.4,T+.4,-3,1.2,P.maxZ-.4,P.maxZ+.4,J("#5a4632"))}for(let w of[140,300])a.box(594,595,0,30,w-1,w+1,J("#d4a020")),a.box(605,606,0,30,w-1,w+1,J("#d4a020")),a.box(570,620,30,33,w-1.5,w+1.5,J("#d4a020"));let gt=(w,P,T,D,U,H,O,G)=>{let nt={x:w,z:P,dx:T,dz:D,len:U,w:H,h:O};this.ramps.push(nt);let it=-D,F=T,W=[w+it*H/2,$,P+F*H/2],Z=[w-it*H/2,$,P-F*H/2],lt=w+T*U,vt=P+D*U,pt=[lt-it*H/2,$+O,vt-F*H/2],Gt=[lt+it*H/2,$+O,vt+F*H/2],Ot=[lt-it*H/2,0,vt-F*H/2],Me=[lt+it*H/2,0,vt+F*H/2],Ve=J("#d6c34a"),se=J("#555");a.tri(W,Z,pt,Ve),a.tri(W,pt,Gt,Ve),a.tri(Z,Ot,pt,se),a.tri(W,Gt,Me,se),a.tri(pt,Ot,Me,se),a.tri(pt,Me,Gt,se),this.stuntJumps.push({x:lt,z:vt,dx:T,dz:D,done:!1,label:G})};{let w=ei(5,0);gt(w.x0+8,w.z1-12,1,0,14,6,3.2,"Park Hop");let P=ei(7,9);gt(P.x0+12,(P.z0+P.z1)/2+12,1,0,14,6,3.2,"Fountain Flyer"),gt(530,-300,1,0,16,7,4,"Ocean Launch"),gt(548,-120,0,1,14,6,3,"Beach Bump");let T=ei(9,1);gt(T.x0+10,T.z1-14,1,0,14,6,3.4,"Rooftop Peek");let D=ei(4,6);gt((D.x0+D.x1)/2-8,D.z0+8,0,1,14,6,3,"Midtown Leap")}let Rt=(w,P,T)=>{let D=ei(w,P),U=(D.x0+D.x1)/2,H=(D.z0+D.z1)/2;return T==="s"?{x:U,z:D.z1-2,rx:U,rz:D.z1+5}:T==="n"?{x:U,z:D.z0+2,rx:U,rz:D.z0-5}:T==="e"?{x:D.x1-2,z:H,rx:D.x1+5,rz:H}:{x:D.x0+2,z:H,rx:D.x0-5,rz:H}};this.locations={ines:{...Rt(1,6,"e"),name:"Ines' Garage",color:"#ff9f1a",icon:"I"},dex:{...Rt(10,8,"w"),name:"Dex (Docks)",color:"#ff9f1a",icon:"D"},safehouse:{...Rt(2,7,"n"),name:"Safehouse",color:"#3ddc84",icon:"H"},hospital:{...Rt(7,2,"s"),name:"Solano General",color:"#ff4d6d",icon:"+"},police:{...Rt(5,8,"n"),name:"Police HQ",color:"#4d8dff",icon:"P"},gunshop:{...Rt(8,6,"w"),name:"Iron & Lead",color:"#e0e0e0",icon:"G"},respray:{...Rt(3,4,"s"),name:"Fresh Coat Respray",color:"#c77dff",icon:"R"},gunshop2:{...Rt(11,2,"w"),name:"Iron & Lead",color:"#e0e0e0",icon:"G"},respray2:{...Rt(9,10,"n"),name:"Fresh Coat Respray",color:"#c77dff",icon:"R"}};for(let w of["respray","respray2"]){let P=this.locations[w];a.box(P.x-4,P.x+4,$,$+.03,P.z-1.5,P.z+1.5,J("#c77dff"))}let Et=new Ge;this.buildFreeway(Et,a,f),this.trees=this.trees.filter(w=>Math.abs(lo(w.x,w.z))>10),this.palms=this.palms.filter(w=>Math.abs(lo(w.x,w.z))>10);let Dt={minX:576,maxX:700,minZ:-262,maxZ:-238};this.piers.push(Dt),d.box(Dt.minX,Dt.maxX,-3,.4,Dt.minZ,Dt.maxZ,J("#ffffff"),null);for(let w=Dt.minX+6;w<Dt.maxX;w+=12)for(let P of[Dt.minZ,Dt.maxZ])a.box(w-.4,w+.4,-3,1.2,P-.4,P+.4,J("#5a4632"));for(let w=Dt.minX+4;w<Dt.maxX;w+=3)for(let P of[Dt.minZ+.2,Dt.maxZ-.2])a.box(w-.06,w+.06,.4,1.4,P-.06,P+.06,J("#e8e2d6"));this.addCollider({minX:Dt.minX,maxX:Dt.maxX,minZ:Dt.minZ-.3,maxZ:Dt.minZ+.3,maxY:1.5,minY:0,type:"fence"}),this.addCollider({minX:Dt.minX,maxX:Dt.maxX,minZ:Dt.maxZ-.3,maxZ:Dt.maxZ+.3,maxY:1.5,minY:0,type:"fence"}),this.landmarks.push({kind:"ferris",x:662,z:-250}),this.addCollider({minX:657,maxX:667,minZ:-262,maxZ:-238,maxY:50,type:"building"}),this.landmarks.push({kind:"lighthouse",x:566,z:-498}),this.buildAirport({walk:c,grass:h,plain:a,gls:s,neon:f,wood:d}),this.addCollider({minX:562,maxX:570,minZ:-502,maxZ:-494,maxY:34,type:"building"});let kt=ai(555);for(let w=0;w<20;w++){let P,T,D=0;do P=-gi+kt()*qt*mr,T=-gi+kt()*qt*mr,D++;while(D<50&&(this.isRoad(P,T)||this.query(P,T,1.5).length));this.packages.push({x:P,z:T,taken:!1})}for(let w=0;w<qt;w++)for(let P=0;P<qt;P++){let T=ei(w,P);for(let D=T.x0+10;D<T.x1-5;D+=26)this.lamps.push({x:D,z:T.z0+.6,dir:Math.PI}),this.lamps.push({x:D,z:T.z1-.6,dir:0});for(let D=T.z0+10;D<T.z1-5;D+=26)this.lamps.push({x:T.x0+.6,z:D,dir:-Math.PI/2}),this.lamps.push({x:T.x1-.6,z:D,dir:Math.PI/2})}let z=w=>new $t({map:w.map,vertexColors:!0,roughnessMap:w.rm,metalnessMap:w.rm,roughness:1,metalness:1,emissive:new St("#ffffff"),emissiveMap:w.emissive,emissiveIntensity:0,envMapIntensity:1.2}),C=z(jc("office",1234)),j=z(jc("glass",4321)),rt=ad(),dt=new $t({map:rt.map,roughnessMap:rt.rm,metalnessMap:rt.rm,roughness:1,metalness:1,emissive:new St("#ffffff"),emissiveMap:rt.emissive,emissiveIntensity:.3});this.buildingMats=[C,j],this.shopMat=dt;let at=C;this.buildingMat=at;let Wt=new $t({vertexColors:!0,roughness:.75,metalness:.05}),Ct=id(),Ut=new $t({vertexColors:!0,map:Ct,roughness:.92});this.walkMat=Ut;let ge=new $t({map:nd(),roughness:1}),_t=new $t({map:sd(),roughness:1,color:"#d9c7a0"}),Ht=new $t({map:rd(),roughness:.85}),Jt=new le({vertexColors:!0});this.neonMat=Jt;let ne=new $t({vertexColors:!0,roughness:.05,metalness:.1,emissive:"#06303c"}),Ft=(w,P)=>{for(let T=0;T<w.count;T++)w.uv[T*2]=w.pos[T*3]/P+w.pos[T*3+1]/P,w.uv[T*2+1]=w.pos[T*3+2]/P};Ft(c,4),Ft(d,3);let Kt=(w,P,T=!0,D=!0)=>{if(!w.count)return null;let U=new At(w.build(),P);return U.castShadow=T,U.receiveShadow=D,U.matrixAutoUpdate=!1,U.updateMatrix(),i.add(U),U};Kt(n,C,!0,!0),Kt(s,j,!0,!0),Kt(o,dt,!1,!0);let ae=hd();this.adMat=new $t({map:ae,emissiveMap:ae,emissive:new St("#ffffff"),emissiveIntensity:.15,roughness:.5}),Kt(l,this.adMat,!1,!1),this.buildProps(),this.buildMountains(),this.buildLandmarks();let Ae=fd();this.fwyMat=new $t({map:Ae,roughness:.85}),Kt(Et,this.fwyMat,!0,!0);let Y=cd();this.buildingMats.push(z(Y)),Kt(x,this.buildingMats[this.buildingMats.length-1],!0,!0),Kt(p,j,!1,!0);let Lt=ud();Kt(m,new $t({map:Lt,alphaTest:.4,side:Ue,roughness:.5,metalness:.6}),!1,!0),Kt(a,Wt,!0,!0),Kt(c,Ut,!1,!0),Kt(h,ge,!1,!0),Kt(u,_t,!1,!0),Kt(d,Ht,!1,!0),Kt(f,Jt,!1,!1),Kt(g,ne,!1,!0),this.buildRoads(Kt),this.seaNormal=ld(),this.seaNormal.repeat.set(220,220);let et=new At(new je(6e3,6e3),new $t({color:"#0a4a5e",roughness:.12,metalness:.05,normalMap:this.seaNormal,normalScale:new ht(.7,.7),transparent:!0,opacity:.95,envMapIntensity:.75}));et.rotation.x=-Math.PI/2,et.position.y=fi,i.add(et),this.sea=et;let ct=new At(new je(6e3,6e3),new $t({color:"#2d4f50",roughness:1}));ct.rotation.x=-Math.PI/2,ct.position.y=-4,i.add(ct);let zt=new ee(.18,.28,3,6);zt.translate(0,1.5,0);let Pt=(w,P,T,D,U=0)=>{let H=new fs(w,U),O=H.attributes.position;for(let G=0;G<O.count;G++){let nt=1+Math.sin(O.getX(G)*5.1+O.getY(G)*3.7)*.08;O.setXYZ(G,O.getX(G)*nt,O.getY(G)*nt*.85,O.getZ(G)*nt)}return H.translate(P,T,D),H},re=dr([Pt(1.5,0,4.1,0,this.quality==="high"?1:0),Pt(1.1,.9,3.6,.4),Pt(1.15,-.7,3.7,-.6),Pt(1,.1,5,-.2)]);re.computeVertexNormals();let Ne=new $t({color:"#5e4128",roughness:1}),ii=new $t({color:"#ffffff",roughness:.85,flatShading:!0}),_e=this.trees.length,vi=new Xe(zt,Ne,_e),wi=new Xe(re,ii,_e),Ei=new ue,mn=new Ri,Ti=new k,nn=new k,br=new St;this.trees.forEach((w,P)=>{mn.setFromAxisAngle(new k(0,1,0),e()*6.28),Ti.set(w.s,w.s,w.s),nn.set(w.x,this.groundHeight(w.x,w.z),w.z),Ei.compose(nn,mn,Ti),vi.setMatrixAt(P,Ei),wi.setMatrixAt(P,Ei),br.setHSL(.25+e()*.08,.45+e()*.2,.28+e()*.1),wi.setColorAt(P,br),this.addCollider({minX:w.x-.3*w.s,maxX:w.x+.3*w.s,minZ:w.z-.3*w.s,maxZ:w.z+.3*w.s,maxY:5*w.s+te(w.x,w.z),type:"tree"})}),vi.castShadow=wi.castShadow=!0,i.add(vi,wi);let Ss=py(),$n=this.palms.length,ws=new Xe(Ss.trunk,new $t({color:"#9a7d5c",roughness:.95}),$n),In=new Xe(Ss.crown,new $t({map:Ss.leafTex,alphaTest:.45,side:Ue,roughness:.8}),$n);this.palms.forEach((w,P)=>{mn.setFromAxisAngle(new k(0,1,0),e()*6.28),Ti.set(w.s,w.s,w.s),nn.set(w.x,this.groundHeight(w.x,w.z),w.z),Ei.compose(nn,mn,Ti),ws.setMatrixAt(P,Ei),In.setMatrixAt(P,Ei),this.addCollider({minX:w.x-.3,maxX:w.x+.3,minZ:w.z-.3,maxZ:w.z+.3,maxY:7+te(w.x,w.z),type:"tree"})}),ws.castShadow=In.castShadow=!0,i.add(ws,In);let Sr=new ee(.09,.12,6.5,6);Sr.translate(0,3.25,0);let wr=new bt(.12,.12,2);wr.translate(0,6.4,.9);let vo=new bt(.5,.18,.8);vo.translate(0,6.3,1.8);let Sl=my([Sr,wr]),Er=this.lamps.length;this.lampPoles=new Xe(Sl,new $t({color:"#3a4046",roughness:.5,metalness:.7}),Er),this.lampHeadMat=new le({color:"#777"}),this.lampHeads=new Xe(vo,this.lampHeadMat,Er);let I=od();this.glowTex=I;let q=new je(12,12);q.rotateX(-Math.PI/2),this.lightPoolMat=new le({map:I,color:"#ffcf8a",transparent:!0,opacity:0,blending:Ze,depthWrite:!1}),this.lightPools=new Xe(q,this.lightPoolMat,Er),this.lamps.forEach((w,P)=>{mn.setFromAxisAngle(new k(0,1,0),w.dir),Ti.set(1,1,1),nn.set(w.x,this.groundHeight(w.x,w.z),w.z),Ei.compose(nn,mn,Ti),this.lampPoles.setMatrixAt(P,Ei),this.lampHeads.setMatrixAt(P,Ei);let T=w.x+Math.sin(w.dir)*2.2,D=w.z+Math.cos(w.dir)*2.2;Ei.makeTranslation(T,te(T,D)+.05,D),this.lightPools.setMatrixAt(P,Ei),w.index=P,w.collider=this.addCollider({minX:w.x-.15,maxX:w.x+.15,minZ:w.z-.15,maxZ:w.z+.15,maxY:6.5+te(w.x,w.z),type:"lamp",lamp:w})}),this.lampPoles.castShadow=!0,this.lightPools.renderOrder=2,i.add(this.lampPoles,this.lampHeads,this.lightPools),this.buildMapCanvas()}knockLamp(t,e,i){if(!t.collider.alive)return;t.collider.alive=!1;let n=new ue,s=new Ri().setFromEuler(new Ci(0,0,0)),o=new k(i,0,-e).normalize();s.setFromAxisAngle(o,Math.PI/2-.15),s.multiply(new Ri().setFromAxisAngle(new k(0,1,0),t.dir)),n.compose(new k(t.x,this.groundHeight(t.x,t.z),t.z),s,new k(1,1,1)),this.lampPoles.setMatrixAt(t.index,n),this.lampPoles.instanceMatrix.needsUpdate=!0,this.lampHeads.setMatrixAt(t.index,n),this.lampHeads.instanceMatrix.needsUpdate=!0,n.makeScale(0,0,0),this.lightPools.setMatrixAt(t.index,n),this.lightPools.instanceMatrix.needsUpdate=!0}buildRoads(t){let e=new Ge,i=new Ge,n=new Ge,s=new Ge,o=new Ge,l=J("#ffffff"),a=J("#e4e4e4");for(let y=0;y<=qt;y++){let v=Fe(y),E=ms.has(y)?i:e;for(let b=0;b<qt;b++){let R=he[b]+Fe(b)/2,A=he[b+1]-Fe(b+1)/2;E.groundQuad(he[y]-v/2,he[y]+v/2,R,A,.01,(L,V)=>[(L-he[y]+v/2)/v,V/40],l);let S=he[b]+Fe(b)/2,M=he[b+1]-Fe(b+1)/2;if(E.groundQuad(S,M,he[y]-v/2,he[y]+v/2,.01,(L,V)=>[(V-he[y]+v/2)/v,L/40],l),ms.has(y)){o.terrainSlab(he[y]-cn,he[y]+cn,R+2,A-2,.3,J("#5a8a3a")),o.terrainSlab(S+2,M-2,he[y]-cn,he[y]+cn,.3,J("#5a8a3a"));let L=(V,B,X,tt)=>this.addCollider({minX:V,maxX:B,minZ:X,maxZ:tt,maxY:.45+Math.max(te(V,X),te(B,tt)),minY:-2,type:"median"});L(he[y]-cn,he[y]+cn,R+2,A-2),L(S+2,M-2,he[y]-cn,he[y]+cn);for(let V=R+10;V<A-6;V+=22)this.palms.push({x:he[y],z:V,s:.95});for(let V=S+10;V<M-6;V+=22)this.palms.push({x:V,z:he[y],s:.95})}}}let c=ai(4242),h=Object.values(this.locations),u=(y,v)=>h.every(E=>Math.hypot((E.rx??E.x)-y,(E.rz??E.z)-v)>12)&&Math.abs(lo(y,v))>10;for(let y=1;y<qt;y++)if(!ms.has(y))for(let v=0;v<qt;v++){let E=he[v]+Fe(v)/2+9,b=he[v+1]-Fe(v+1)/2-9;for(let R=E;R<b;R+=11)for(let A of[-1,1]){if(c()>.3)continue;let S=he[y]+A*6.1,M=R;u(S,M)&&this.parkedSpots.push({x:S,z:M,h:A<0?0:Math.PI,curb:!0}),S=R,M=he[y]+A*6.1,c()<.5&&u(S,M)&&this.parkedSpots.push({x:S,z:M,h:A>0?Math.PI/2:-Math.PI/2,curb:!0})}}for(let y=0;y<=qt;y++)for(let v=0;v<=qt;v++){let E=he[y],b=he[v],R=Fe(y)/2,A=Fe(v)/2;n.groundQuad(E-R,E+R,b-A,b+A,.012,(M,L)=>[M/8,L/8],l);let S=(M,L,V,B)=>s.groundQuad(M,L,V,B,.03,()=>[.01,.01],a,1.5);for(let M of[-1,1]){if(M<0&&v===0||M>0&&v===qt)continue;let L=M>0?b+A+.6:b-A-3.4;for(let X=E-R+.8;X<E+R-.6;X+=1.3)S(X,X+.65,L,L+2.8);let V=M>0?[E-R+.4,E-.3]:[E+.3,E+R-.4],B=M>0?b+A+3.8:b-A-4.2;S(V[0],V[1],B,B+.4)}for(let M of[-1,1]){if(M<0&&y===0||M>0&&y===qt)continue;let L=M>0?E+R+.6:E-R-3.4;for(let X=b-A+.8;X<b+A-.6;X+=1.3)S(L,L+2.8,X,X+.65);let V=M>0?[b+.3,b+A-.4]:[b-A+.4,b-.3],B=M>0?E+R+3.8:E-R-4.2;S(B,B+.4,V[0],V[1])}}let f=(y,v)=>new $t({map:pd(y,v),roughness:.88}),d=f(16,!1),g=f(24,!0),x=Qc(),p=new $t({map:x,roughness:.88});this.roadMats=[d,g,p],this.roadMat=d,t(e,d,!1,!0),t(i,g,!1,!0),t(n,p,!1,!0),t(s,new $t({vertexColors:!0,roughness:.7}),!1,!0),t(o,new $t({vertexColors:!0,roughness:.9}),!1,!0);let m=Qc();m.repeat.set(130,130);let _=new At(new je(1040,1040),new $t({map:m,roughness:.9}));_.rotation.x=-Math.PI/2,_.position.y=-.03,_.receiveShadow=!0,this.scene.add(_)}buildFreeway(t,e,i){let{D:n,R:s,half:o}=un,l=n-s,a=[],c=(_,y,v,E)=>{let b=Math.hypot(v-_,E-y),R=Math.ceil(b/3);for(let A=0;A<R;A++)a.push([_+(v-_)*A/R,y+(E-y)*A/R])},h=(_,y,v,E)=>{let b=Math.ceil(Math.abs(E-v)*s/3);for(let R=0;R<b;R++){let A=v+(E-v)*R/b;a.push([_+Math.cos(A)*s,y+Math.sin(A)*s])}};c(-l,-n,l,-n),h(l,-l,-Math.PI/2,0),c(n,-l,n,l),h(l,l,0,Math.PI/2),c(l,n,-l,n),h(-l,l,Math.PI/2,Math.PI),c(-n,l,-n,-l),h(-l,-l,Math.PI,Math.PI*1.5);let u=a.length,f=J("#b9b4aa"),d=J("#8f8a82"),g=J("#d6d1c6"),x=0,p=a.map(([_,y],v)=>{let[E,b]=a[(v+1)%u],[R,A]=a[(v-1+u)%u],S=E-R,M=b-A,L=Math.hypot(S,M);S/=L,M/=L;let V=M,B=-S;return V*_+B*y<0&&(V=-V,B=-B),{x:_,z:y,y:gd(_,y),ox:V,oz:B}}),m=t.count;for(let _=0;_<=u;_++){let y=p[_%u];if(_>0){let v=p[_-1];x+=Math.hypot(y.x-v.x,y.z-v.z)}for(let v of[-1,1])t.pos.push(y.x+y.ox*o*v,y.y,y.z+y.oz*o*v),t.nor.push(0,1,0),t.col.push(1,1,1),t.uv.push(v<0?0:1,x/36);if(_>0){let v=m+(_-1)*2;t.idx.push(v,v+2,v+1,v+1,v+2,v+3)}}for(let _=0;_<u;_++){let y=p[_],v=p[(_+1)%u];for(let E of[-1,1]){let b=y.x+y.ox*o*E,R=y.z+y.oz*o*E,A=v.x+v.ox*o*E,S=v.z+v.oz*o*E,M=y.y<4.5,L=v.y<4.5,V=M?-.5:y.y-1.3,B=L?-.5:v.y-1.3,X=E>0?[[b,V,R],[A,B,S],[A,v.y,S],[b,y.y,R]]:[[A,B,S],[b,V,R],[b,y.y,R],[A,v.y,S]],tt=e.count;for(let mt of X)e.pos.push(mt[0],mt[1],mt[2]),e.nor.push(y.ox*E,0,y.oz*E),e.col.push(f.r,f.g,f.b),e.uv.push(.01,.01);if(e.idx.push(tt,tt+1,tt+2,tt,tt+2,tt+3),E<0&&y.y<1.2&&v.y<1.2||E>0&&y.y<1.2&&v.y<1.2&&y.z>0&&Math.abs(y.x)<18)continue;let K=o-.45,ot=y.x+y.ox*K*E,Q=y.z+y.oz*K*E,yt=v.x+v.ox*K*E,wt=v.z+v.oz*K*E,Tt=e.count;for(let mt of[[ot,y.y,Q],[yt,v.y,wt],[yt,v.y+1.05,wt],[ot,y.y+1.05,Q]])e.pos.push(mt[0],mt[1],mt[2]),e.nor.push(-y.ox*E,0,-y.oz*E),e.col.push(g.r,g.g,g.b),e.uv.push(.01,.01);E>0?e.idx.push(Tt,Tt+2,Tt+1,Tt,Tt+3,Tt+2):e.idx.push(Tt,Tt+1,Tt+2,Tt,Tt+2,Tt+3);let Vt=e.count;for(let mt of[[ot,y.y+1.05,Q],[yt,v.y+1.05,wt],[v.x+v.ox*o*E,v.y+1.05,v.z+v.oz*o*E],[y.x+y.ox*o*E,y.y+1.05,y.z+y.oz*o*E]])e.pos.push(mt[0],mt[1],mt[2]),e.nor.push(0,1,0),e.col.push(g.r,g.g,g.b),e.uv.push(.01,.01);e.idx.push(Vt,Vt+2,Vt+1,Vt,Vt+3,Vt+2,Vt,Vt+1,Vt+2,Vt,Vt+2,Vt+3);let me=Math.min(ot,yt,b,A),st=Math.max(ot,yt,b,A),xt=Math.min(Q,wt,R,S),Nt=Math.max(Q,wt,R,S);this.addCollider({minX:me-.05,maxX:st+.05,minZ:xt-.05,maxZ:Nt+.05,minY:Math.min(y.y,v.y)-.4,maxY:Math.max(y.y,v.y)+1.05,type:"barrier"})}if(y.y>4.5&&v.y>4.5){let E=e.count;for(let b of[[y.x-y.ox*o,y.y-1.3,y.z-y.oz*o],[y.x+y.ox*o,y.y-1.3,y.z+y.oz*o],[v.x+v.ox*o,v.y-1.3,v.z+v.oz*o],[v.x-v.ox*o,v.y-1.3,v.z-v.oz*o]])e.pos.push(b[0],b[1],b[2]),e.nor.push(0,-1,0),e.col.push(d.r,d.g,d.b),e.uv.push(.01,.01);e.idx.push(E,E+1,E+2,E,E+2,E+3,E,E+2,E+1,E,E+3,E+2)}if(_%10===0&&y.y>4.5&&(e.box(y.x-1,y.x+1,-.5,y.y-1.2,y.z-1,y.z+1,d),this.addCollider({minX:y.x-1,maxX:y.x+1,minZ:y.z-1,maxZ:y.z+1,minY:-1,maxY:y.y-1.3,type:"building"})),_%14===7){let E=y.x+y.ox*(o-.2),b=y.z+y.oz*(o-.2);e.box(E-.1,E+.1,y.y+1,y.y+8,b-.1,b+.1,J("#4a4f55"));let R=y.x+y.ox*(o-2),A=y.z+y.oz*(o-2);e.box(Math.min(E,R)-.08,Math.max(E,R)+.08,y.y+7.9,y.y+8.05,Math.min(b,A)-.08,Math.max(b,A)+.08,J("#4a4f55")),i.box(R-.35,R+.35,y.y+7.75,y.y+7.9,A-.35,A+.35,J("#ffe6b8"))}}this.fwyPath=p}buildAirport({walk:t,grass:e,plain:i,gls:n,neon:s}){let o=Cn,l=Pn;t.box(o.minX,o.maxX,-4,$,o.minZ,o.maxZ,J("#8fa070"),null),e.plane(o.minX,o.maxX,o.minZ,o.maxZ,$+.005,J("#ffffff"),8),t.box(l.minX,l.maxX,-4,$,l.minZ,l.maxZ,J("#9a958c"),null),i.box(l.minX+1,l.maxX-1,$,$+.06,un.D+un.half-.2,o.minZ+2,J("#36373b"));for(let h=un.D+un.half+2;h<o.minZ;h+=6)i.box(-.1,.1,$+.06,$+.075,h,h+3,J("#e8c547"));for(let h of[l.minX,l.maxX-.4])i.box(h,h+.4,$,$+1,l.minZ,l.maxZ,J("#d6d1c6")),this.addCollider({minX:h,maxX:h+.4,minZ:l.minZ,maxZ:l.maxZ,maxY:1.2,type:"barrier"});let a=J("#37383c"),c=J("#a6a49c");i.box(-280,12,$,$+.04,590,600,a),t.plane(20,130,590,622,$+.01,J("#6e6e72"));for(let h=25;h<128;h+=5.5)for(let u of[600,614])i.box(h-.05,h+.05,$+.01,$+.02,u-3,u+3,J("#eee")),Math.random()<.6&&this.parkedSpots.push({x:h+2.7,z:u,h:u<607?Math.PI:0});n.box(-260,-40,$,15,602,622,J("#7fa3c0"),{su:18,sv:22,ou:0,ov:0}),i.box(-266,-34,15,16.2,597,627,J("#e8e8ea"));for(let h=-255;h<=-45;h+=15)i.box(h-.3,h+.3,$,15,597.5,598.1,J("#d8d8da"));this.addCollider({minX:-260,maxX:-40,minZ:602,maxZ:622,maxY:16,type:"building"}),this.landmarks.push({kind:"airsign",x:-150,y:16.2,z:597});for(let h of[-220,-160,-100])i.box(h-1.5,h+1.5,4,7,622,636,J("#c8c8cc")),this.addCollider({minX:h-1.5,maxX:h+1.5,minZ:622,maxZ:636,minY:3.6,maxY:7.2,type:"building"});t.plane(-300,130,626,682,$+.01,c),i.box(-370,370,$,$+.012,684,698,a);for(let h=-370;h<370;h+=10)i.box(h,h+6,$+.012,$+.02,690.8,691.2,J("#e8c547"));for(let h of[-300,0,300])i.box(h-7,h+7,$,$+.012,698,706,a);this.runway={minX:-370,maxX:370,minZ:705,maxZ:735},i.box(-345,-305,$,$+.3,622,662,J("#5a5a5e")),this.landmarks.push({kind:"helipad",x:-325,y:$+.31,z:642});for(let h of[160,215,270])i.box(h-24,h+24,$,3,600,650,J("#8e9296")),this.landmarks.push({kind:"hangar",x:h,z:625}),this.addCollider({minX:h-24,maxX:h+24,minZ:600,maxZ:650,maxY:24,type:"building"});this.landmarks.push({kind:"tower",x:95,z:640}),this.addCollider({minX:91,maxX:99,minZ:636,maxZ:644,maxY:46,type:"building"}),this.airLights=[];for(let h=-370;h<=370;h+=30)for(let u of[704,736])this.airLights.push({x:h,z:u});for(let h=1;h<=6;h++)for(let u of[-1,1])this.airLights.push({x:u*(370+h*12),z:720});this.planeSlots=[{type:"skylark",x:-240,z:650,h:0},{type:"skylark",x:-205,z:650,h:0},{type:"vortex",x:-160,z:654,h:0},{type:"albatross",x:-70,z:655,h:0},{type:"hornet",x:-325,z:642,h:Math.PI/2}],this.locations.airport={x:0,z:600,name:"Solano International",icon:"\u2708",color:"#9fd3ff"}}buildLandmarks(){let t=this.scene,e=()=>new Yi({color:"#16222c",metalness:.3,roughness:.05,envMapIntensity:1.6});if(this.runway){let a=this.runway,c=dd();c.repeat.set(1,(a.maxX-a.minX)/120);let h=new je(a.maxZ-a.minZ,a.maxX-a.minX);h.rotateX(-Math.PI/2),h.rotateY(Math.PI/2);let u=new At(h,this.runwayMat=new $t({map:c,roughness:.85}));u.position.set((a.minX+a.maxX)/2,$+.02,(a.minZ+a.maxZ)/2),u.receiveShadow=!0,t.add(u);let f=new $t({color:"#ececec",roughness:.7});for(let p of[a.minX+6,a.maxX-18])for(let m=0;m<8;m++){let _=a.minZ+3+m*3.2,y=new At(new je(12,1.6).rotateX(-Math.PI/2),f);y.position.set(p+6,$+.03,_),t.add(y)}let d=this.airLights;this.airLightMat=new le({color:"#ffffff"});let g=new Xe(new bt(.5,.35,.5),this.airLightMat,d.length),x=new ue;d.forEach((p,m)=>{x.makeTranslation(p.x,$+.2,p.z),g.setMatrixAt(m,x)}),t.add(g)}let i=(a,c=.6,h=0,u={})=>new $t({color:a,roughness:c,metalness:h,...u}),n=(a,c,h,u,f,d=!0)=>{let g=new At(a,c);return g.position.set(h,u,f),g.castShadow=d,g.receiveShadow=!0,t.add(g),g};this.animated=[];let s=i("#dfe3e8",.25,.85),o=i("#d9a93a",.25,1);this.signMats=[];for(let a of this.signs||[]){let c=document.createElement("canvas");c.width=256,c.height=Math.round(256*a.h/a.w);let h=c.getContext("2d");h.fillStyle=a.col,h.fillRect(0,0,c.width,c.height),h.strokeStyle="rgba(255,255,255,0.8)",h.lineWidth=6,h.strokeRect(6,6,c.width-12,c.height-12),h.fillStyle="#ffffff",h.textAlign="center",h.textBaseline="middle",h.font=`900 ${Math.min(72,c.height*(a.sub?.42:.6))}px sans-serif`,h.fillText(a.text,c.width/2,c.height*(a.sub?.36:.52),c.width-24),a.sub&&(h.font=`700 ${c.height*.22}px sans-serif`,h.fillStyle="#ffe9a0",h.fillText(a.sub,c.width/2,c.height*.76,c.width-24));let u=new ci(c);u.colorSpace=Ie;let f=new $t({map:u,emissiveMap:u,emissive:new St("#ffffff"),emissiveIntensity:.3,roughness:.5});this.signMats.push(f);let d=new At(new bt(a.w,a.h,.3),[i("#333"),i("#333"),i("#333"),i("#333"),f,f]);d.position.set(a.x,a.y,a.z),d.castShadow=!0,t.add(d)}let l=this.landmarks.filter(a=>a.kind==="deckCar");if(l.length){let a=new bt(1.8,1.3,4.3).translate(0,.65,0),c=new Xe(a,new Yi({color:"#ffffff",metalness:.5,roughness:.35,clearcoat:1}),l.length),h=new ue,u=new Ri,f=new k(0,1,0),d=new St;l.forEach((g,x)=>{u.setFromAxisAngle(f,g.h),h.compose(new k(g.x,g.y,g.z),u,new k(1,1,1)),c.setMatrixAt(x,h),c.setColorAt(x,d.set(["#c0392b","#2980b9","#ecf0f1","#2c3e50","#7f8c8d","#111"][x%6]))}),c.castShadow=!0,t.add(c)}for(let a of this.landmarks)if(a.kind==="dome")n(new Ce(a.r,28,14,0,Math.PI*2,0,Math.PI/2),s,a.x,a.y,a.z),a.r>5&&n(new bt(1.4,a.r*.95,a.r*2.05),i("#22262b",.5,.3),a.x,a.y+a.r*.45,a.z);else if(a.kind==="tank")n(new ee(1.4,1.4,2.6,14),i("#7a5a3c",.9),a.x,a.y+1.3,a.z),n(new Xi(1.55,1,14),i("#4a4038",.8),a.x,a.y+3.1,a.z);else if(a.kind==="statue"){let c=new Aa(1.3,.38,80,10,2,3),h=n(c,o,a.x,a.y+2.2,a.z);this.animated.push({kind:"spin",obj:h,speed:.25})}else if(a.kind==="jets"){let c=new $t({color:"#dff6ff",transparent:!0,opacity:.55,roughness:.1});for(let h=0;h<8;h++){let u=h/8*Math.PI*2,f=n(new ee(.05,.12,1,6).translate(0,.5,0),c,a.x+Math.cos(u)*5.5,a.y,a.z+Math.sin(u)*5.5,!1);this.animated.push({kind:"jet",obj:f,phase:h*.7})}}else if(a.kind==="arena"){let c=n(new ee(a.r,a.r+1.5,18,48,1,!0),i("#c9ccd2",.4,.5,{side:Ue}),a.x,9.15,a.z);c.receiveShadow=!0,n(new Ce(a.r+1,48,10,0,Math.PI*2,0,Math.PI*.32),i("#e8ecf0",.35,.4),a.x,18.15-(a.r+1)*Math.cos(Math.PI*.32)+.5,a.z);let h=new At(new ee(a.r+.08,a.r+.08,3,48,1,!0),this.arenaLedMat=new le({color:"#2ad4ff"}));h.position.set(a.x,13,a.z),t.add(h);for(let u=0;u<4;u++){let f=u/4*Math.PI*2+Math.PI/4;n(new bt(8,5,4),i("#3a3f45",.4,.6),a.x+Math.cos(f)*(a.r+1),2.6,a.z+Math.sin(f)*(a.r+1)).rotation.y=-f}}else if(a.kind==="mural"){let c=document.createElement("canvas");c.width=512,c.height=256;let h=c.getContext("2d"),u=h.createLinearGradient(0,0,0,256);u.addColorStop(0,"#ff6a3d"),u.addColorStop(.55,"#ffc46b"),u.addColorStop(1,"#6a2c70"),h.fillStyle=u,h.fillRect(0,0,512,256),h.fillStyle="#ffe9a8",h.beginPath(),h.arc(256,150,60,0,Math.PI*2),h.fill(),h.fillStyle="#2a1030";for(let g of[80,420,460]){h.fillRect(g,90,8,170);for(let x=0;x<6;x++)h.beginPath(),h.ellipse(g+4,90,50,10,x*.5,0,Math.PI*2),h.fill()}h.fillRect(0,200,512,56),h.font="italic 900 64px sans-serif",h.textAlign="center",h.lineWidth=8,h.strokeStyle="#2a1030",h.fillStyle="#ffffff",h.strokeText("SOUTHSIDE",256,240),h.fillText("SOUTHSIDE",256,240);let f=new ci(c);f.colorSpace=Ie,n(new bt(.5,7,16),i("#9a5040",.9),a.x,$+3.5,a.z-8);let d=n(new je(16,7),i("#ffffff",.8,0,{map:f}),a.x+.26,$+3.5,a.z-8,!1);d.rotation.y=Math.PI/2,this.addCollider({minX:a.x-.25,maxX:a.x+.25,minZ:a.z-16,maxZ:a.z,maxY:7.2,type:"building"})}else if(a.kind==="barrel")n(new ee(.4,.4,1,12),i("#5a4a3a",.7,.5),a.x,$+.5,a.z),this.addCollider({minX:a.x-.4,maxX:a.x+.4,minZ:a.z-.4,maxZ:a.z+.4,maxY:1.2,type:"pole"}),(this.fires=this.fires||[]).push({x:a.x,y:$+1.05,z:a.z});else if(a.kind==="ferris"){let c=new xe;c.position.set(a.x,27,a.z),t.add(c);let h=i("#f4f4f4",.35,.6),u=new ee(.45,.6,28,8);for(let[y,v]of[[-9,-2],[9,-2],[-9,2],[9,2]]){let E=n(u,h,a.x+v,13.8,a.z+y);E.rotation.x=(y>0?1:-1)*.32}n(new ee(.8,.8,6,12).rotateZ(Math.PI/2),h,a.x,27,a.z);let f=new xe;c.add(f);let d=22;for(let y of[-1.4,1.4]){let v=new At(new Vn(d,.32,6,72).rotateY(Math.PI/2),h);v.position.x=y,f.add(v)}let g=18,x=this.ferrisBulbMat=new le({color:"#ffffff"}),p=new Xe(new Ce(.28,6,4),x,g*4),m=new ue,_=0;for(let y=0;y<g;y++){let v=y/g*Math.PI*2,E=new At(new bt(.2,d,.2),h);E.position.set(0,Math.cos(v)*d/2,Math.sin(v)*d/2),E.rotation.x=-v,f.add(E);for(let S of[.55,.78,1])for(let M of S===1?[-1.4,1.4]:[0]){if(_>=g*4)break;m.makeTranslation(M,Math.cos(v)*d*S,Math.sin(v)*d*S),p.setMatrixAt(_++,m)}let b=new xe;b.position.set(0,Math.cos(v)*d,Math.sin(v)*d);let R=new At(new ee(1.3,1.1,2,8),i(["#ff4d6d","#ffd23d","#3dd6ff","#7dff5a"][y%4],.4,.2));R.position.y=-1.8,R.castShadow=!0;let A=new At(new Xi(1.4,.6,8),h);A.position.y=-.5,b.add(R,A),f.add(b),this.animated.push({kind:"gondola",obj:b,wheel:f})}p.count=_,f.add(p),this.animated.push({kind:"wheel",obj:f,speed:.06})}else if(a.kind==="hangar"){let c=new ee(24,24,50,32,1,!0,-Math.PI/2,Math.PI);c.rotateX(Math.PI/2);let h=n(c,i("#c4c9ce",.4,.7,{side:Ue}),a.x,3,a.z);h.scale.y=.85,n(new Ea(24,32,0,Math.PI),i("#9aa0a6",.6,.5,{side:Ue}),a.x,3,a.z-25).scale.y=.85;let u=n(new je(40,17),i("#3a3f45",.5,.6,{side:Ue}),a.x,11.5,a.z+25.05);u.receiveShadow=!1}else if(a.kind==="tower")n(new ee(2.6,3.4,36,16),i("#e6e4de",.5,.1),a.x,$+18,a.z),n(new ee(6,4.2,6,16),e(),a.x,$+39,a.z),n(new ee(6.6,6.6,.8,16),i("#3a3f45",.5,.6),a.x,$+42.4,a.z),n(new ee(.15,.15,6,6),i("#d0d0d0",.3,.8),a.x,$+45.8,a.z),this.towerBeacon=n(new Ce(.4,8,6),new le({color:new St(3,.2,.2)}),a.x,$+49,a.z,!1);else if(a.kind==="airsign"){let c=document.createElement("canvas");c.width=1024,c.height=128;let h=c.getContext("2d");h.fillStyle="#0d2a4a",h.fillRect(0,0,1024,128),h.fillStyle="#ffffff",h.font="bold 84px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("SOLANO INTERNATIONAL",512,68);let u=new ci(c);u.colorSpace=Ie;let f=n(new je(64,8),new $t({map:u,emissiveMap:u,emissive:new St("#ffffff"),emissiveIntensity:.4}),a.x,a.y+4.2,a.z-.1,!1);f.rotation.y=Math.PI,this.airSignMat=f.material}else if(a.kind==="helipad"){let c=document.createElement("canvas");c.width=256,c.height=256;let h=c.getContext("2d");h.fillStyle="#4a4a4e",h.fillRect(0,0,256,256),h.strokeStyle="#f2f2f2",h.lineWidth=10,h.beginPath(),h.arc(128,128,100,0,Math.PI*2),h.stroke(),h.fillStyle="#f2f2f2",h.font="bold 150px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("H",128,136);let u=new ci(c);u.colorSpace=Ie,n(new je(36,36).rotateX(-Math.PI/2),i("#ffffff",.8,0,{map:u}),a.x,a.y+.01,a.z,!1)}else if(a.kind==="lighthouse"){let h=new ee(2,3,30,16,10),u=[],f=h.attributes.position;for(let g=0;g<f.count;g++){let p=Math.floor((f.getY(g)+15)/30*5+.001)%2===1;u.push(p?.75:.95,p?.12:.95,p?.1:.95)}h.setAttribute("color",new Xt(u,3)),n(h,i("#ffffff",.6,0,{vertexColors:!0}),a.x,$+30/2,a.z),n(new ee(2.8,2.8,.4,16),i("#2a2c30",.5,.6),a.x,$+30+.2,a.z),this.lighthouseLamp=n(new ee(1.5,1.5,2.2,12),new le({color:"#fff4c8"}),a.x,$+30+1.5,a.z,!1),n(new Xi(1.9,1.6,12),i("#b01818",.5,.3),a.x,$+30+3.4,a.z);let d=new At(new Xi(5,90,16,1,!0).translate(0,-45,0).rotateZ(Math.PI/2),new le({color:"#fff6d0",transparent:!0,opacity:.12,blending:Ze,depthWrite:!1,side:Ue}));d.position.set(a.x,$+30+1.5,a.z),t.add(d),this.lighthouseBeam=d}}buildProps(){let t=this.scene,e=(u,f,d=.6,g=.2)=>({geo:dr(u),mat:new $t({color:f,roughness:d,metalness:g})}),i=(u,f,d,g,x,p)=>new bt(u,f,d).translate(g,x,p),n={bench:[e([i(1.8,.08,.45,0,.62,0),i(1.8,.4,.06,0,.9,-.2)],"#6b4a2e",.8,0),e([i(.08,.47,.4,-.8,.39,0),i(.08,.47,.4,.8,.39,0)],"#2b2f33",.4,.8)],bin:[e([new ee(.28,.25,.95,12).translate(0,.62,0)],"#2f5a3a",.5,.4)],hydrant:[e([new ee(.13,.16,.6,10).translate(0,.45,0),new Ce(.14,10,6).translate(0,.75,0),i(.42,.09,.09,0,.55,0)],"#c8261e",.45,.3)],shelter:[e([i(3.2,.1,1.5,0,2.6,-.1),i(.08,2.45,.08,-1.5,1.38,-.75),i(.08,2.45,.08,1.5,1.38,-.75),i(3,.08,.4,0,.6,-.6)],"#3a3f45",.4,.7),e([i(3,1.9,.04,0,1.55,-.8)],"#9fc3d8",.05,.6)]},s={bench:.5,bin:.3,hydrant:.2,shelter:0},o=new ue,l=new Ri,a=new k(0,1,0),c=new k(1,1,1),h=new k;for(let[u,f]of Object.entries(this.props))if(f.length){for(let d of n[u]){let g=new Xe(d.geo,d.mat,f.length);f.forEach((x,p)=>{l.setFromAxisAngle(a,x.h),h.set(x.x,this.groundHeight(x.x,x.z),x.z),o.compose(h,l,c),g.setMatrixAt(p,o)}),g.castShadow=!0,u==="shelter"&&d===n.shelter[1]&&(d.mat.transparent=!0,d.mat.opacity=.45,g.castShadow=!1),t.add(g)}if(s[u])for(let d of f)this.addCollider({minX:d.x-s[u],maxX:d.x+s[u],minZ:d.z-s[u],maxZ:d.z+s[u],maxY:1.1+te(d.x,d.z),type:"pole"})}}buildMountains(){let t=[],e=[],s=ai(31),o=[];for(let c=0;c<=120;c++){let h=c/120*Math.PI*2,u=Math.max(0,Math.cos(h-Math.PI*1.25)),f=(40+160*u*u)*(.6+.6*Math.abs(Math.sin(h*7.3+s()*2))+s()*.3);if(o.push(f),t.push(Math.cos(h)*1250,-5,Math.sin(h)*1250,Math.cos(h)*1370,f,Math.sin(h)*1370),c<120){let d=c*2;e.push(d,d+1,d+2,d+1,d+3,d+2)}}let l=new pe;l.setAttribute("position",new Xt(t,3)),l.setIndex(e),this.mountainMat=new le({color:"#7f93a8",fog:!1,side:Ue});let a=new At(l,this.mountainMat);a.renderOrder=-.5,this.scene.add(a)}setNight(t,e=0){for(let n of this.buildingMats)n.emissiveIntensity=t*.95;this.shopMat.emissiveIntensity=.25+t*.85,this.lightPoolMat.opacity=t*.9,this.lampHeadMat.color.setRGB(.5+t*2.8,.5+t*2.3,.5+t*1.4);let i=.9+t*1.8;this.neonMat.color.setRGB(i,i,i);for(let n of this.roadMats)n.roughness=.88-e*.62,n.color.setScalar(1-e*.35);if(this.walkMat.roughness=.92-e*.5,this.adMat.emissiveIntensity=.12+t*.9,this.fwyMat.roughness=.85-e*.55,this.night=t,this.ferrisBulbMat){let n=.4+t*2.6;this.ferrisBulbMat.color.setRGB(n,n*.85,n*.6)}this.arenaLedMat&&this.arenaLedMat.color.setRGB(.3+t*.6,.9+t*1.4,1.2+t*1.8),this.lighthouseBeam&&(this.lighthouseBeam.visible=t>.3),this.airLightMat&&this.airLightMat.color.setRGB(.8+t*2.5,.8+t*2.2,.7+t*1.4),this.airSignMat&&(this.airSignMat.emissiveIntensity=.3+t*1.2);for(let n of this.signMats||[])n.emissiveIntensity=.25+t*1.3;this.lighthouseLamp&&this.lighthouseLamp.material.color.setScalar(.9+t*2.5)}update(t){this.seaNormal.offset.x+=t*.004,this.seaNormal.offset.y+=t*.0025,this.t=(this.t||0)+t;for(let e of this.animated||[])e.kind==="wheel"?e.obj.rotation.x+=e.speed*t:e.kind==="gondola"?e.obj.rotation.x=-e.wheel.rotation.x:e.kind==="spin"?e.obj.rotation.y+=e.speed*t:e.kind==="jet"&&(e.obj.scale.y=3+Math.sin(this.t*2+e.phase)*1.2);this.lighthouseBeam&&this.lighthouseBeam.visible&&(this.lighthouseBeam.rotation.y+=t*.8),this.towerBeacon&&(this.towerBeacon.visible=Math.floor(this.t*1.2)%2===0)}buildMapCanvas(){let i=document.createElement("canvas");i.width=i.height=1280;let n=i.getContext("2d"),s=1280/(880*2),o=a=>(a+880)*s,l=a=>(a+880)*s;n.fillStyle="#1b4e66",n.fillRect(0,0,1280,1280),n.fillStyle="#3d4a3a",n.fillRect(o(-oe),l(-oe),2*oe*s,2*oe*s),n.fillStyle="#b8a77a",n.fillRect(o(oe-32),l(-oe),(580-oe+32)*s,oe*s),n.fillStyle="#6d5a42";for(let a of this.piers)n.fillRect(o(a.minX),l(a.minZ),(a.maxX-a.minX)*s,(a.maxZ-a.minZ)*s);n.fillStyle="#9a9a9a";for(let a=0;a<=qt;a++){let c=Zt(a),h=Fe(a);n.fillRect(o(c-h/2),l(-gi-Xn/2),h*s,(qt*mr+Xn)*s),n.fillRect(o(-gi-Xn/2),l(c-h/2),(qt*mr+Xn)*s,h*s)}for(let a=0;a<qt;a++)for(let c=0;c<qt;c++){let h=ei(a,c),u=co(a,c);n.fillStyle={park:"#4f7a3c",parking:"#5c5c60",residential:"#5a6b4c",downtown:"#4a4f5a",midtown:"#555a60",beach:"#8a8060",industrial:"#5b5249",rich:"#4f6e48",hood:"#6a5448",observatory:"#7a8a70",plaza:"#8a7d68",arena:"#5a6a7a",court:"#5a5a70"}[u],n.fillRect(o(h.x0),l(h.z0),(h.x1-h.x0)*s,(h.z1-h.z0)*s)}n.fillStyle="#2f343c";for(let a of this.colliders)a.type!=="building"&&a.type!=="container"||n.fillRect(o(a.minX),l(a.minZ),Math.max(1,(a.maxX-a.minX)*s),Math.max(1,(a.maxZ-a.minZ)*s));n.fillStyle="#4a5a40",n.fillRect(o(Cn.minX),l(Cn.minZ),(Cn.maxX-Cn.minX)*s,(Cn.maxZ-Cn.minZ)*s),n.fillStyle="#8a8a8a",n.fillRect(o(Pn.minX),l(Pn.minZ),(Pn.maxX-Pn.minX)*s,(Pn.maxZ-Pn.minZ)*s),n.fillStyle="#9a9890",n.fillRect(o(-300),l(626),430*s,56*s),n.fillStyle="#2a2a2e",n.fillRect(o(-370),l(705),740*s,30*s),n.fillRect(o(-370),l(684),740*s,14*s),n.fillStyle="#e0e0e0",n.fillRect(o(-370),l(719.5),740*s,1),n.fillStyle="#2f343c",n.fillRect(o(-260),l(602),220*s,20*s);for(let a=-500;a<-60;a+=6)for(let c=-500;c<-60;c+=6){let h=te(c,a);h>1&&(n.fillStyle=`rgba(255,240,200,${Math.min(.28,h/160)})`,n.fillRect(o(c),l(a),6*s+1,6*s+1))}this.fwyPath&&(n.strokeStyle="#2b2b2b",n.lineWidth=16*s,n.beginPath(),this.fwyPath.forEach((a,c)=>c?n.lineTo(o(a.x),l(a.z)):n.moveTo(o(a.x),l(a.z))),n.closePath(),n.stroke(),n.strokeStyle="#c9c4b8",n.lineWidth=12*s,n.stroke(),n.strokeStyle="#e8c547",n.lineWidth=1,n.stroke()),n.fillStyle="#e8e8e8";for(let a of this.landmarks)a.kind==="arena"&&(n.beginPath(),n.arc(o(a.x),l(a.z),a.r*s,0,Math.PI*2),n.fill());this.mapCanvas=i,this.mapExt=880}};function py(){let t=new ee(.15,.27,7.5,7,7);t.translate(0,7.5/2,0);let e=t.attributes.position,i=u=>.03*u*u;for(let u=0;u<e.count;u++){let f=e.getY(u),d=1+.06*Math.sin(f*9);e.setXYZ(u,e.getX(u)*d+i(f),f,e.getZ(u)*d)}t.computeVertexNormals();let n=document.createElement("canvas");n.width=64,n.height=256;let s=n.getContext("2d");s.strokeStyle="#5a7a2e",s.lineWidth=3,s.beginPath(),s.moveTo(32,0),s.lineTo(32,256),s.stroke();for(let u=6;u<250;u+=6){let f=30*Math.sin(u/256*Math.PI)**.7;s.strokeStyle=`rgb(${60+u%20},${120+u%30},40)`,s.lineWidth=3,s.beginPath(),s.moveTo(32,u),s.lineTo(32-f,u+10),s.stroke(),s.beginPath(),s.moveTo(32,u),s.lineTo(32+f,u+10),s.stroke()}let o=new ci(n);o.colorSpace=Ie;let l=[],a=[i(7.5),7.5,0],c=10;for(let u=0;u<c;u++){let f=3.6+u%3*.5,d=8,g=[],x=[],p=[];for(let _=0;_<=d;_++){let y=_/d,v=y*f,E=.6*y*f*.5-1.6*y*y*(1+u%2*.4),b=.55;if(g.push(v,E,-b,v,E,b),x.push(0,1-y,1,1-y),_<d){let R=_*2;p.push(R,R+2,R+1,R+1,R+2,R+3)}}let m=new pe;m.setAttribute("position",new Xt(g,3)),m.setAttribute("uv",new Xt(x,2)),m.setIndex(p),m.rotateX((u%2?1:-1)*.25),m.rotateY(u/c*Math.PI*2+u%3*.2),m.translate(a[0],a[1],a[2]),m.computeVertexNormals(),l.push(m)}let h=dr(l);return{trunk:t,crown:h,leafTex:o}}function my(r){let t=[],e=[],i=[],n=[],s=0;for(let l of r){let a=(l.index,l),c=a.attributes.position,h=a.attributes.normal,u=a.attributes.uv;for(let f=0;f<c.count;f++)t.push(c.getX(f),c.getY(f),c.getZ(f)),e.push(h.getX(f),h.getY(f),h.getZ(f)),i.push(u?u.getX(f):0,u?u.getY(f):0);if(a.index)for(let f=0;f<a.index.count;f++)n.push(a.index.getX(f)+s);else for(let f=0;f<c.count;f++)n.push(f+s);s+=c.count}let o=new pe;return o.setAttribute("position",new Xt(t,3)),o.setAttribute("normal",new Xt(e,3)),o.setAttribute("uv",new Xt(i,2)),o.setIndex(n),o}var gr=class{constructor(t,e,i,n){this.max=e,this.mesh=new Xe(i,n,e),this.mesh.instanceMatrix.setUsage(cr),this.mesh.frustumCulled=!1,this.mesh.count=e;let s=new St(1,1,1);for(let o=0;o<e;o++)this.mesh.setColorAt(o,s);this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.size=new Float32Array(e),this.grow=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.next=0,this.m4=new ue,this.zero=new ue().makeScale(0,0,0);for(let o=0;o<e;o++)this.mesh.setMatrixAt(o,this.zero);t.add(this.mesh),this.tmpC=new St}spawn(t,e,i,n,s,o,l,a,c,h,u,f=0){let d=this.next;this.next=(this.next+1)%this.max,this.p[d*3]=t,this.p[d*3+1]=e,this.p[d*3+2]=i,this.v[d*3]=n,this.v[d*3+1]=s,this.v[d*3+2]=o,this.life[d]=l,this.maxLife[d]=l,this.size[d]=a,this.grow[d]=c,this.grav[d]=h,this.drag[d]=f,this.mesh.setColorAt(d,this.tmpC.set(u)),this.mesh.instanceColor.needsUpdate=!0}update(t){let e=this.m4,i=!1;for(let n=0;n<this.max;n++){if(this.life[n]<=0)continue;if(i=!0,this.life[n]-=t,this.life[n]<=0){this.mesh.setMatrixAt(n,this.zero);continue}let s=n*3,o=Math.exp(-this.drag[n]*t);this.v[s]*=o,this.v[s+1]=this.v[s+1]*o-this.grav[n]*t,this.v[s+2]*=o,this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t;let l=1-this.life[n]/this.maxLife[n],a=this.size[n]+this.grow[n]*l;a*=Math.min(1,(1-l)*3),e.makeScale(a,a,a),e.setPosition(this.p[s],this.p[s+1],this.p[s+2]),this.mesh.setMatrixAt(n,e)}i&&(this.mesh.instanceMatrix.needsUpdate=!0)}},Va=class{constructor(t,e){this.scene=t;let i=new fs(.5,0),n=new fs(.5,2);this.add=new gr(t,500,i,new le({blending:Ze,transparent:!0,depthWrite:!1,opacity:.95})),this.norm=new gr(t,700,i,new De({transparent:!0,opacity:.75,depthWrite:!1})),this.solid=new gr(t,300,new bt(.5,.5,.5),new De({})),this.big=new gr(t,24,n,new le({blending:Ze,transparent:!0,depthWrite:!1,opacity:.55})),this.tMax=64;let s=new pe;this.tPos=new Float32Array(this.tMax*6),this.tCol=new Float32Array(this.tMax*6),s.setAttribute("position",new Se(this.tPos,3).setUsage(cr)),s.setAttribute("color",new Se(this.tCol,3).setUsage(cr)),this.tLife=new Float32Array(this.tMax),this.tNext=0,this.tracers=new or(s,new hs({vertexColors:!0,blending:Ze,transparent:!0,depthWrite:!1})),this.tracers.frustumCulled=!1,t.add(this.tracers),this.light=new oo("#ffaa55",0,60,1.5),t.add(this.light),this.lightT=0,this.flashLight=new oo("#ffd27a",0,14,2),t.add(this.flashLight)}tracer(t,e,i,n,s,o,l=[1,.85,.5]){let a=this.tNext;this.tNext=(this.tNext+1)%this.tMax,this.tPos.set([t,e,i,n,s,o],a*6),this.tCol.set([l[0],l[1],l[2],l[0]*.4,l[1]*.4,l[2]*.4],a*6),this.tLife[a]=.07}flash(t,e,i){this.add.spawn(t,e,i,0,0,0,.06,.45,.2,0,"#ffd27a"),this.flashLight.position.set(t,e,i),this.flashLight.intensity=30}impact(t,e,i){for(let n=0;n<4;n++)this.add.spawn(t,e,i,ut(-3,3),ut(0,4),ut(-3,3),.2,.1,-.05,12,"#ffcc66");this.norm.spawn(t,e,i,0,.5,0,.5,.25,.4,0,"#999")}blood(t,e,i,n=6){for(let s=0;s<n;s++)this.norm.spawn(t,e,i,ut(-2,2),ut(0,3),ut(-2,2),.5,.18,0,12,"#8a0a0a")}sparks(t,e,i,n=10){for(let s=0;s<n;s++)this.add.spawn(t,e,i,ut(-6,6),ut(1,6),ut(-6,6),.35,.09,0,15,"#ffb84d")}smoke(t,e,i,n=.6){let s=new St().setScalar(n*.5+.1);this.norm.spawn(t,e,i,ut(-.4,.4),ut(1.5,2.5),ut(-.4,.4),2.2,.5,2.2,-.3,s,.5)}fire(t,e,i){this.add.spawn(t,e,i,ut(-.5,.5),ut(2,4),ut(-.5,.5),.6,.9,-.5,-1,Math.random()<.5?"#ff7a1a":"#ffbf3a"),Math.random()<.3&&this.smoke(t,e+1,i,.15)}fireSmall(t,e,i){this.add.spawn(t,e,i,0,0,0,.12,.35,-.2,0,"#ffb04a")}splash(t,e,i){for(let n=0;n<30;n++)this.norm.spawn(t+ut(-1.5,1.5),e,i+ut(-1.5,1.5),ut(-3,3),ut(4,9),ut(-3,3),1.2,.3,0,18,"#e8f6ff")}money(t,e,i){for(let n=0;n<6;n++)this.add.spawn(t,e,i,ut(-1.5,1.5),ut(2,4),ut(-1.5,1.5),.6,.15,0,9,"#4dff88")}explosion(t,e,i,n=6){this.big.spawn(t,e,i,0,0,0,.3,n*.5,n*1.2,0,"#ffb35a"),this.big.spawn(t,e+.5,i,0,2,0,.5,n*.3,n*.9,0,"#ff6a1a");for(let s=0;s<40;s++)this.add.spawn(t,e,i,ut(-1,1)*n*2,ut(0,1.5)*n*1.5,ut(-1,1)*n*2,ut(.5,1.1),ut(.8,1.6),1.5,2,Math.random()<.5?"#ff6a00":"#ffc23a",3);for(let s=0;s<26;s++)this.norm.spawn(t+ut(-1,1),e+ut(0,2),i+ut(-1,1),ut(-4,4),ut(2,7),ut(-4,4),ut(2.5,4.5),1.2,4,-.4,new St().setScalar(ut(.08,.25)),1.2);for(let s=0;s<14;s++)this.solid.spawn(t,e+.5,i,ut(-12,12),ut(6,16),ut(-12,12),ut(1,2),ut(.2,.5),0,22,"#2a2a2a");this.light.position.set(t,e+2,i),this.light.intensity=400,this.lightT=.6}update(t){this.add.update(t),this.norm.update(t),this.solid.update(t),this.big.update(t);let e=!1;for(let i=0;i<this.tMax;i++)this.tLife[i]<=0||(this.tLife[i]-=t,e=!0,this.tLife[i]<=0&&this.tPos.fill(0,i*6,i*6+6));e&&(this.tracers.geometry.attributes.position.needsUpdate=!0,this.tracers.geometry.attributes.color.needsUpdate=!0),this.lightT>0&&(this.lightT-=t,this.light.intensity=Math.max(0,this.lightT/.6)*400),this.flashLight.intensity*=Math.exp(-t*40)}};var Oi=r=>440*Math.pow(2,(r-69)/12),Wa=[{name:"NEON 88.1",genre:"Synthwave",bpm:104,chords:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],drums:{kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,1]},bass:"saw",bassPat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],arp:!0,lead:"square"},{name:"BAYSIDE 94.7",genre:"Hip-hop",bpm:88,chords:[[50,53,57],[46,50,53],[43,46,50],[45,49,52]],drums:{kick:[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1]},bass:"sine",bassPat:[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],arp:!1,lead:"triangle",keys:!0},{name:"TROPICA 101.3",genre:"Island Pop",bpm:96,chords:[[48,52,55],[55,59,62],[57,60,64],[53,57,60]],drums:{kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,1,0,0,1,0,0,0,0,1,0,0,1,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0]},bass:"triangle",bassPat:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],arp:!0,lead:"triangle"}],Xa=class{constructor(t){this.game=t,this.ctx=null,this.station=0,this.radioOn=!0,this.volume=.8,this.musicVolume=.5}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.volume;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,this.master.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.music=e.createGain(),this.music.gain.value=0,this.music.connect(this.master);let n=e.sampleRate*2,s=e.createBuffer(1,n,e.sampleRate),o=s.getChannelData(0);for(let a=0;a<n;a++)o[a]=Math.random()*2-1;this.noiseBuf=s,this.eng={o1:e.createOscillator(),o2:e.createOscillator(),f:e.createBiquadFilter(),g:e.createGain()},this.eng.o1.type="sawtooth",this.eng.o2.type="square",this.eng.f.type="lowpass",this.eng.f.frequency.value=600,this.eng.g.gain.value=0,this.eng.o1.connect(this.eng.f),this.eng.o2.connect(this.eng.f),this.eng.f.connect(this.eng.g),this.eng.g.connect(this.sfx),this.eng.o1.start(),this.eng.o2.start(),this.skid={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.skid.src.buffer=s,this.skid.src.loop=!0,this.skid.f.type="bandpass",this.skid.f.frequency.value=1800,this.skid.f.Q.value=3,this.skid.g.gain.value=0,this.skid.src.connect(this.skid.f),this.skid.f.connect(this.skid.g),this.skid.g.connect(this.sfx),this.skid.src.start(),this.siren={o:e.createOscillator(),lfo:e.createOscillator(),lg:e.createGain(),g:e.createGain()},this.siren.o.type="square",this.siren.o.frequency.value=700,this.siren.lfo.frequency.value=.5,this.siren.lg.gain.value=250,this.siren.lfo.connect(this.siren.lg),this.siren.lg.connect(this.siren.o.frequency);let l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=2200,this.siren.o.connect(l),l.connect(this.siren.g),this.siren.g.gain.value=0,this.siren.g.connect(this.sfx),this.siren.o.start(),this.siren.lfo.start(),this.amb={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.amb.src.buffer=s,this.amb.src.loop=!0,this.amb.f.type="lowpass",this.amb.f.frequency.value=400,this.amb.g.gain.value=.03,this.amb.src.connect(this.amb.f),this.amb.f.connect(this.amb.g),this.amb.g.connect(this.sfx),this.amb.src.start(),this.rainN={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.rainN.src.buffer=s,this.rainN.src.loop=!0,this.rainN.f.type="highpass",this.rainN.f.frequency.value=1200,this.rainN.g.gain.value=0,this.rainN.src.connect(this.rainN.f),this.rainN.f.connect(this.rainN.g),this.rainN.g.connect(this.sfx),this.rainN.src.start(),this.step=0,this.nextTime=e.currentTime+.1,this.musicTimer=setInterval(()=>this.schedule(),25)}setRain(t){this.rainN&&this.rainN.g.gain.setTargetAtTime(t*.07,this.ctx.currentTime,.5)}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}distGain(t,e=120){if(!t)return 1;let i=this.game.camera.position,n=t.x??t.position?.x,s=t.z??t.position?.z;if(n==null)return 1;let o=Math.hypot(n-i.x,s-i.z);return jt(1-o/e,0,1)**1.5}noise(t,e,i,n,s=1,o=0,l=this.sfx){if(!this.ctx||n<=.001)return;let a=this.ctx,c=a.currentTime+o,h=a.createBufferSource();h.buffer=this.noiseBuf,h.playbackRate.value=.8+Math.random()*.4;let u=a.createBiquadFilter();u.type=e,u.frequency.value=i,u.Q.value=s;let f=a.createGain();f.gain.setValueAtTime(n,c),f.gain.exponentialRampToValueAtTime(.001,c+t),h.connect(u),u.connect(f),f.connect(l),h.start(c,Math.random()),h.stop(c+t+.05)}tone(t,e,i,n,s=null,o=0,l=this.sfx,a=.005){if(!this.ctx||n<=.001)return;let c=this.ctx,h=c.currentTime+o,u=c.createOscillator();u.type=i,u.frequency.setValueAtTime(t,h),s&&u.frequency.exponentialRampToValueAtTime(s,h+e);let f=c.createGain();f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(n,h+a),f.gain.exponentialRampToValueAtTime(1e-4,h+e),u.connect(f),f.connect(l),u.start(h),u.stop(h+e+.05)}gunshot(t,e){let i=this.distGain(e,160);t==="shotgun"?(this.noise(.35,"lowpass",1500,.9*i),this.tone(90,.25,"sine",.8*i,40)):t==="rpg"?this.noise(.6,"lowpass",800,.7*i):t==="smg"||t==="rifle"?(this.noise(.12,"bandpass",t==="rifle"?1400:2200,.7*i,.8),this.tone(120,.08,"sine",.4*i,50)):(this.noise(.18,"bandpass",1800,.8*i,.7),this.tone(140,.12,"sine",.5*i,50))}explosion(t){let e=this.distGain(t,300);this.noise(1.6,"lowpass",500,1.2*e),this.tone(60,1.2,"sine",1*e,25),this.noise(.4,"highpass",2e3,.3*e)}crash(t,e){let i=this.distGain(e,80);this.noise(.25+t*.3,"lowpass",900+t*1500,(.3+t*.7)*i),this.tone(80,.2,"triangle",.4*t*i,40)}punch(t){let e=this.distGain(t,40);this.noise(.1,"lowpass",600,.6*e),this.tone(110,.08,"sine",.5*e,60)}swing(){this.noise(.12,"bandpass",900,.15,2)}thud(t){let e=this.distGain(t,60);this.noise(.2,"lowpass",400,.8*e),this.tone(70,.15,"sine",.6*e,40)}hurt(t){let e=this.distGain(t,40);this.tone(300+Math.random()*120,.15,"sawtooth",.08*e,180)}scream(t){let e=this.distGain(t,60),i=600+Math.random()*300;this.tone(i,.5,"sawtooth",.05*e,i*1.4)}horn(t){let e=this.distGain(t,90);this.tone(392,.45,"square",.12*e,null,0,this.sfx,.01),this.tone(494,.45,"square",.1*e,null,0,this.sfx,.01)}click(){this.tone(1200,.03,"square",.1)}reload(){this.noise(.05,"highpass",3e3,.25),this.noise(.06,"highpass",2500,.25,1,.35)}pickup(){[72,76,79].forEach((t,e)=>this.tone(Oi(t),.15,"triangle",.18,null,e*.06))}cash(){[84,88].forEach((t,e)=>this.tone(Oi(t),.12,"square",.08,null,e*.07))}enterCar(){this.noise(.12,"lowpass",700,.4),this.noise(.1,"lowpass",500,.4,1,.25)}wanted(){this.tone(880,.12,"square",.1),this.tone(660,.12,"square",.1,null,.14)}passed(){[60,64,67,72,76,79,84].forEach((t,e)=>this.tone(Oi(t),.5,"triangle",.16,null,e*.09)),[48,55].forEach(t=>this.tone(Oi(t),1.4,"sawtooth",.06,null,.6))}failed(){[64,61,57,52].forEach((t,e)=>this.tone(Oi(t),.5,"sawtooth",.09,null,e*.18))}checkpoint(){this.tone(Oi(81),.15,"square",.1),this.tone(Oi(88),.2,"square",.1,null,.08)}beep(){this.tone(Oi(76),.08,"square",.07)}splash(){this.noise(.8,"lowpass",1200,.6)}nextStation(){this.radioOn?this.station>=Wa.length-1?this.radioOn=!1:this.station++:(this.radioOn=!0,this.station=0),this.game.hud.radio(this.radioOn?Wa[this.station]:null)}currentStation(){return this.radioOn?Wa[this.station]:null}schedule(){if(!this.ctx)return;let t=this.ctx,e=Wa[this.station],i=60/e.bpm/4;for(;this.nextTime<t.currentTime+.12;){let n=this.step%16,s=Math.floor(this.step/16)%4,o=this.nextTime-t.currentTime,l=this.music;if(this.musicGainTarget>.01){let c=e.chords[s];if(e.drums.kick[n]&&this.tone(150,.25,"sine",.7,40,o,l),e.drums.snare[n]&&(this.noise(.15,"highpass",1500,.35,1,o,l),this.tone(190,.08,"triangle",.2,120,o,l)),e.drums.hat[n]&&this.noise(.04,"highpass",7e3,.12,1,o,l),e.bassPat[n]&&this.tone(Oi(c[0]-12),i*1.8,e.bass,.22,null,o,l,.01),n===0)for(let h of c)this.tone(Oi(h),i*15,"triangle",.045,null,o,l,.08);if(e.keys&&(n===4||n===10))for(let h of c)this.tone(Oi(h+12),i*2.5,"sine",.05,null,o,l);if(e.arp&&n%2===0){let h=c[n/2%3]+12+(n>=8?12:0);this.tone(Oi(h),i*1.4,e.lead,.035,null,o,l)}if(Math.floor(this.step/64)%2===1&&(n===0||n===6||n===10)){let h=c[(n+s)%3]+24;this.tone(Oi(h),i*3,"sine",.05,null,o,l,.02)}}this.nextTime+=i,this.step++}}update(t){if(!this.ctx)return;let e=this.game,i=e.player,n=this.ctx,s=n.currentTime,o=i.vehicle;if(o&&!o.dead&&o.isAircraft){let c=o.spec.kind==="heli",h=c?.6+Math.abs(o.ctl.lift||0)*.3:.3+o.thr*.7,u=o.type==="vortex"?95:c?32:44;this.eng.o1.frequency.setTargetAtTime(u*(1+h),s,.1),this.eng.o2.frequency.setTargetAtTime(u*(1+h)*(c?.25:.5),s,.1),this.eng.f.frequency.setTargetAtTime(400+h*(o.type==="vortex"?2600:900),s,.1),this.eng.g.gain.setTargetAtTime(.07+h*.08,s,.1),this.skid.g.gain.setTargetAtTime(0,s,.05)}else if(o&&!o.dead){let c=Math.abs(o.forwardSpeed),h=Math.min(4,Math.floor(c/14)),u=.25+(c-h*14)/14*.6+Math.abs(o.ctl.throttle)*.15,f=o.type==="truck"||o.type==="van"||o.type==="armored"?35:o.type==="sports"?60:48,d=f+u*f*1.8;this.eng.o1.frequency.setTargetAtTime(d,s,.05),this.eng.o2.frequency.setTargetAtTime(d*.5,s,.05),this.eng.f.frequency.setTargetAtTime(300+u*1200+Math.abs(o.ctl.throttle)*400,s,.05),this.eng.g.gain.setTargetAtTime(.06+Math.abs(o.ctl.throttle)*.07,s,.08);let g=Math.abs(o.lateralSpeed||0);this.skid.g.gain.setTargetAtTime(o.grounded&&g>4?Math.min(.25,(g-4)*.04):0,s,.05)}else this.eng.g.gain.setTargetAtTime(0,s,.1),this.skid.g.gain.setTargetAtTime(0,s,.05);let l=0;for(let c of e.vehicles)c.sirenOn&&!c.dead&&(l=Math.max(l,this.distGain(c,200)));this.game.police.heli&&!this.game.police.heli.dead&&(l=Math.max(l,.2)),this.siren.g.gain.setTargetAtTime(l*.06,s,.1);let a=this.currentStation();this.musicGainTarget=o&&a&&!e.paused?this.musicVolume*.9:0,this.music.gain.setTargetAtTime(this.musicGainTarget,s,.3),this.amb.g.gain.setTargetAtTime(o?.01+Math.min(.08,o.speed*.002):.025,s,.3)}pauseAll(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}};var Ya=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.virtual=new Set,this.virtualPressed=new Set,this.mouse=[!1,!1,!1],this.clicked=[!1,!1,!1],this.dx=0,this.dy=0,this.wheel=0,this.locked=!1,this.joy={x:0,y:0,active:!1},this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.enabled=!0,addEventListener("keydown",e=>{e.repeat||(["Space","ArrowUp","ArrowDown","Tab"].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),this.pressed.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.mouse=[!1,!1,!1]}),addEventListener("mousemove",e=>{Math.abs(e.movementX)>=200||Math.abs(e.movementY)>=200||(this.locked?(this.dx+=e.movementX,this.dy+=e.movementY):this.lockFailed&&(this.mouse[0]||this.mouse[1]||this.mouse[2])&&(this.dx+=e.movementX*1.5,this.dy+=e.movementY*1.5))}),t.addEventListener("mousedown",e=>{this.mouse[e.button]=!0,this.clicked[e.button]=!0}),addEventListener("mouseup",e=>{this.mouse[e.button]=!1}),addEventListener("wheel",e=>{this.wheel+=Math.sign(e.deltaY)},{passive:!0}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked&&(this.lockFailed=!1)}),document.addEventListener("pointerlockerror",()=>{this.lockFailed=!0})}lock(){if(!this.isTouch)try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{this.lockFailed=!0})}catch{this.lockFailed=!0}}down(t){return this.keys.has(t)||this.virtual.has(t)}hit(t){return this.pressed.has(t)||this.virtualPressed.has(t)}axisX(){let t=(this.down("KeyD")||this.down("ArrowRight")?1:0)-(this.down("KeyA")||this.down("ArrowLeft")?1:0);return this.joy.active&&(t=this.joy.x),t}axisY(){let t=(this.down("KeyW")||this.down("ArrowUp")?1:0)-(this.down("KeyS")||this.down("ArrowDown")?1:0);return this.joy.active&&(t=this.joy.y),t}fire(){return this.mouse[0]||this.virtual.has("Fire")}fireHit(){return this.clicked[0]||this.virtualPressed.has("Fire")}aim(){return this.mouse[2]||this.virtual.has("Aim")}vpress(t){this.virtual.add(t),this.virtualPressed.add(t)}vrelease(t){this.virtual.delete(t)}endFrame(){this.pressed.clear(),this.virtualPressed.clear(),this.clicked=[!1,!1,!1],this.dx=0,this.dy=0,this.wheel=0}};function xd(r,t){let e=document.createElement("div");e.id="touch",e.innerHTML=`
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
  `,t.appendChild(e);let i=e.querySelector("#joyBase"),n=e.querySelector("#joyKnob"),s=null,o=null,l=0,a=0,c=0,h=0,u=55;for(let g of e.querySelectorAll(".tbtn")){let x=g.dataset.code;g.addEventListener("touchstart",m=>{m.preventDefault(),m.stopPropagation(),r.vpress(x),g.classList.add("on")},{passive:!1});let p=m=>{m.preventDefault(),r.vrelease(x),g.classList.remove("on")};g.addEventListener("touchend",p,{passive:!1}),g.addEventListener("touchcancel",p,{passive:!1})}let f=r.canvas;f.addEventListener("touchstart",g=>{g.preventDefault();for(let x of g.changedTouches)x.clientX<innerWidth*.42&&s===null?(s=x.identifier,l=x.clientX,a=x.clientY,i.style.display="block",i.style.left=l-70+"px",i.style.top=a-70+"px",n.style.transform="translate(0px,0px)",r.joy.active=!0,r.joy.x=0,r.joy.y=0):o===null&&(o=x.identifier,c=x.clientX,h=x.clientY)},{passive:!1}),f.addEventListener("touchmove",g=>{g.preventDefault();for(let x of g.changedTouches)if(x.identifier===s){let p=x.clientX-l,m=x.clientY-a,_=Math.hypot(p,m);_>u&&(p*=u/_,m*=u/_),n.style.transform=`translate(${p}px,${m}px)`,r.joy.x=p/u,r.joy.y=-m/u,r.joy.run=_>u*.95}else x.identifier===o&&(r.dx+=(x.clientX-c)*2.2,r.dy+=(x.clientY-h)*2.2,c=x.clientX,h=x.clientY)},{passive:!1});let d=g=>{for(let x of g.changedTouches)x.identifier===s&&(s=null,r.joy.active=!1,r.joy.x=r.joy.y=0,r.joy.run=!1,i.style.display="none"),x.identifier===o&&(o=null)};return f.addEventListener("touchend",d),f.addEventListener("touchcancel",d),e}var $e={fist:{name:"Fists",damage:14,rate:.42,melee:!0,icon:"\u270A"},pistol:{name:"Pistol",damage:30,rate:.26,clip:12,spread:.012,range:140,price:300,ammoPrice:60,ammoPack:36,icon:"\u{1F52B}",reload:1.1},smg:{name:"SMG",damage:17,rate:.085,clip:30,spread:.035,range:110,auto:!0,price:1200,ammoPrice:120,ammoPack:90,icon:"\u25A4",reload:1.4,twoHanded:!0},shotgun:{name:"Shotgun",damage:15,pellets:8,rate:.9,clip:6,spread:.075,range:45,price:1800,ammoPrice:120,ammoPack:18,icon:"\u2550",reload:1.8,twoHanded:!0},rifle:{name:"Assault Rifle",damage:32,rate:.11,clip:30,spread:.018,range:200,auto:!0,price:3500,ammoPrice:200,ammoPack:90,icon:"\u2564",reload:1.6,twoHanded:!0},rpg:{name:"Rocket Launcher",damage:0,rate:1.2,clip:1,spread:0,range:300,projectile:"rocket",price:9e3,ammoPrice:600,ammoPack:3,icon:"\u{1F680}",reload:1.6,twoHanded:!0},grenade:{name:"Grenades",damage:0,rate:.8,clip:1,thrown:!0,price:800,ammoPrice:300,ammoPack:5,icon:"\u25CF",reload:.4}},iu=["fist","pistol","smg","shotgun","rifle","rpg","grenade"];function Za(r,t,e,i,n,s,o,l,a){let c=l,h=null,u=r.world.raycast(t,e,i,n,s,o,l);u&&(c=u.t,h={type:"world",t:u.t});for(let f of r.vehicles){if(f===a||f.removed)continue;let d=Kf(t,e,i,n,s,o,f.x,f.y,f.z,f.h,f.spec.wid/2,f.spec.hgt/2,f.spec.len/2,c);d<c&&(c=d,h={type:"vehicle",v:f,t:d})}for(let f of r.npcs){if(f===a||f.removed)continue;let d=f.x,g=f.y,x=f.z;if(f.vehicle){let m=f.vehicle;d=m.x+Math.cos(m.h)*m.spec.wid*.22,x=m.z-Math.sin(m.h)*m.spec.wid*.22,g=m.y+.2}if(f.dead){let m=fr(t,e,i,n,s,o,d,g+.2,x,.45,c);m<c&&(c=m,h={type:"npc",n:f,t:m,dead:!0});continue}let p=fr(t,e,i,n,s,o,d,g+1.62,x,.2,c);p<c&&(c=p,h={type:"npc",n:f,t:p,head:!0}),p=fr(t,e,i,n,s,o,d,g+1.12,x,.36,c),p<c&&(c=p,h={type:"npc",n:f,t:p,head:!1}),p=fr(t,e,i,n,s,o,d,g+.5,x,.3,c),p<c&&(c=p,h={type:"npc",n:f,t:p,head:!1})}if(r.police.heli&&!r.police.heli.dead){let f=r.police.heli,d=fr(t,e,i,n,s,o,f.x,f.y,f.z,3,c);d<c&&(c=d,h={type:"heli",heli:f,t:d})}return h?(h.x=t+n*h.t,h.y=e+s*h.t,h.z=i+o*h.t,h):{type:"none",t:l,x:t+n*l,y:e+s*l,z:i+o*l}}var qa=class{constructor(t){this.game=t,this.list=[],this.rocketGeo=new ee(.08,.08,.7,6).rotateX(Math.PI/2),this.rocketMat=new De({color:"#556b2f"}),this.nadeGeo=new Ce(.12,8,6),this.nadeMat=new De({color:"#3d4a2a"})}rocket(t,e,i,n,s,o,l){let a=new At(this.rocketGeo,this.rocketMat);a.position.set(t,e,i),a.lookAt(t+n,e+s,i+o),this.game.scene.add(a),this.list.push({kind:"rocket",m:a,x:t,y:e,z:i,vx:n*70,vy:s*70,vz:o*70,life:5,owner:l})}grenade(t,e,i,n,s,o,l){let a=new At(this.nadeGeo,this.nadeMat);a.position.set(t,e,i),this.game.scene.add(a),this.list.push({kind:"grenade",m:a,x:t,y:e,z:i,vx:n,vy:s,vz:o,life:2.6,owner:l})}update(t){let e=this.game,i=e.world;for(let n=this.list.length-1;n>=0;n--){let s=this.list[n];s.life-=t;let o=s.life<=0;if(s.kind==="rocket"){let l=Math.hypot(s.vx,s.vy,s.vz),a=s.vx/l,c=s.vy/l,h=s.vz/l,u=l*t,f=Za(e,s.x,s.y,s.z,a,c,h,u,s.owner==="player"&&e.player.vehicle?e.player.vehicle:null);f.type!=="none"?(s.x=f.x-a*.3,s.y=f.y-c*.3,s.z=f.z-h*.3,o=!0):(s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t),e.effects.smoke(s.x,s.y,s.z,.3),e.effects.fireSmall(s.x,s.y,s.z)}else{s.vy-=18*t;let l=s.x+s.vx*t,a=s.y+s.vy*t,c=s.z+s.vz*t,h=i.groundHeight(l,c,a);a<h+.12&&(a=h+.12,s.vy=Math.abs(s.vy)*.35,s.vx*=.6,s.vz*=.6);for(let u of i.query(l,c,.3))l>u.minX&&l<u.maxX&&c>u.minZ&&c<u.maxZ&&a<u.maxY&&(s.x<=u.minX||s.x>=u.maxX?s.vx*=-.5:s.vz*=-.5,l=s.x,c=s.z);s.x=l,s.y=a,s.z=c,s.m.rotation.x+=t*8}s.m.position.set(s.x,s.y,s.z),o&&(e.scene.remove(s.m),this.list.splice(n,1),e.explosion(s.x,s.y,s.z,7,260,s.owner))}}};var we=r=>document.getElementById(r),$a=class{constructor(t){this.game=t,this.mm=we("minimap"),this.mmc=this.mm.getContext("2d"),this.fm=we("fullmap"),this.fmc=this.fm.getContext("2d"),this.msgT=0,this.subT=0,this.helpT=0,this.popT=0,this.radioT=0,this.distT=0,this.lastDistrict="",this.mapOpen=!1,this.moneyShown=0,this.dmgFlash=0,this.waypoint=null,this.mapT=0,this.helpQueue=[],this.fm.addEventListener("click",e=>this.onMapClick(e)),this.fm.addEventListener("contextmenu",e=>{e.preventDefault(),this.waypoint=null})}msg(t,e="",i=3,n="#ffd34d"){let s=we("bigmsg");s.innerHTML=`<div class="big" style="color:${n}">${t}</div>${e?`<div class="bigsub">${e}</div>`:""}`,s.style.opacity=1,this.msgT=i}subtitle(t,e=4,i=""){let n=we("subtitle");n.innerHTML=i?`<span class="spk">${i}:</span> ${t}`:t,n.style.opacity=1,this.subT=e}help(t,e=5){let i=we("help");i.innerHTML=t,i.style.opacity=1,this.helpT=e}objective(t){let e=we("objective");e.innerHTML=t||"",e.style.display=t?"block":"none"}timer(t,e=""){let i=we("timer");if(t==null){i.style.display="none";return}i.style.display="block",i.innerHTML=`${e?`<small>${e}</small> `:""}${Jf(t)}`,i.classList.toggle("urgent",t<10)}counter(t){let e=we("counter");if(!t){e.style.display="none";return}e.style.display="block",e.innerHTML=t}popup(t){let e=we("popup");e.innerHTML=t,e.style.opacity=1,this.popT=2.5}vehicleName(t){this.popup(t)}radio(t){let e=we("radio");e.innerHTML=t?`<b>${t.name}</b><br><small>${t.genre}</small>`:"<b>RADIO OFF</b>",e.style.opacity=1,this.radioT=2.5}flashDamage(){this.dmgFlash=.5}damageFrom(t,e){let i=this.game.player,n=this.game.rig.yaw,s=Math.atan2(t-i.x,e-i.z)-n,o=we("dmgdir");o.style.transform=`translate(-50%,-50%) rotate(${-s}rad)`,o.style.opacity=1,this.dmgDirT=1}weaponChanged(){this.wpnPulse=.3}wantedUp(){this.game.audio.wanted(),this.starPulse=1}wantedCleared(){this.popup("Wanted level cleared")}update(t){let e=this.game,i=e.player,n=(p,m)=>{this[p]>0&&(this[p]-=t,this[p]<=0&&(we(m).style.opacity=0))};n("msgT","bigmsg"),n("subT","subtitle"),n("helpT","help"),n("popT","popup"),n("radioT","radio"),n("distT","district"),this.dmgDirT>0&&(this.dmgDirT-=t,we("dmgdir").style.opacity=Math.max(0,this.dmgDirT)),this.moneyShown+=(e.money-this.moneyShown)*Math.min(1,t*6),Math.abs(e.money-this.moneyShown)<1&&(this.moneyShown=e.money),we("money").textContent=Ye(this.moneyShown);let s=Math.floor(e.clock)%24,o=Math.floor(e.clock%1*60);we("clock").textContent=`${s<10?"0":""}${s}:${o<10?"0":""}${o}`,we("hpbar").style.width=jt(i.health/i.maxHealth,0,1)*100+"%",we("hpbar").classList.toggle("low",i.health<30),we("arbar").style.width=jt(i.armor/100,0,1)*100+"%",we("arwrap").style.display=i.armor>0?"block":"none";let l=$e[i.weapon],a="";l.clip&&(a=i.reloadT>0?"RELOADING":`${i.clip[i.weapon]||0} <small>/ ${i.ammo[i.weapon]||0}</small>`),we("weapon").innerHTML=`<span class="wicon">${l.icon}</span><span class="wname">${l.name}</span><span class="ammo">${a}</span>`;let c=e.police.level,h=c>0&&!e.police.seen&&Math.floor(e.police.flash*3)%2===0,u="";for(let p=1;p<=5;p++)u+=`<span class="star ${p<=c?h?"on dim":"on":""}">\u2605</span>`;we("stars").innerHTML=u;let f=i.vehicle?i.aiming:!l.melee&&!i.swimming;we("crosshair").style.display=f&&!i.dead?"block":"none",we("crosshair").classList.toggle("aim",i.aiming);let d=we("speedo");if(i.vehicle&&i.vehicle.isAircraft){let p=i.vehicle;d.style.display="block";let m=p.spec.kind==="heli"?"":`<div class="fl">THR ${Math.round(p.thr*100)}%</div>`;d.innerHTML=`${Math.round(Math.hypot(p.vx,p.vy,p.vz)*3.6)}<small> km/h</small><div class="fl">ALT ${Math.max(0,Math.round(p.altitude))} m</div>${m}<div class="vhp"><div style="width:${jt(p.health/p.maxHealth,0,1)*100}%"></div></div>`}else i.vehicle?(d.style.display="block",d.innerHTML=`${Math.round(Math.abs(i.vehicle.forwardSpeed)*3.6)}<small> km/h</small><div class="vhp"><div style="width:${jt(i.vehicle.health/i.vehicle.maxHealth,0,1)*100}%"></div></div>`):d.style.display="none";this.dmgFlash>0&&(this.dmgFlash-=t);let g=i.health<25&&!i.dead?.35+Math.sin(e.time*6)*.15:0;we("vignette").style.opacity=Math.max(this.dmgFlash*1.5,g);let x=e.world.districtAt(i.x,i.z);if(x!==this.lastDistrict){this.lastDistrict=x;let p=we("district");p.textContent=x,p.style.opacity=1,this.distT=3}we("stamina").style.width=i.stamina*100+"%",we("stamwrap").style.opacity=i.stamina<.99&&!i.vehicle?1:0,this.mapT-=t,this.mapT<=0&&(this.mapT=1/30,this.drawMinimap()),this.mapOpen&&this.drawFullMap()}route(t,e,i,n){let s=h=>xi(h),o=[s(t),s(e)],l=[s(i),s(n)],a=[[t,e],[Zt(o[0]),Zt(o[1])]];return Math.abs(t-Zt(o[0]))<Math.abs(e-Zt(o[1]))?a.push([Zt(o[0]),Zt(l[1])]):a.push([Zt(l[0]),Zt(o[1])]),a.push([Zt(l[0]),Zt(l[1])],[i,n]),a}drawMinimap(){let t=this.game,e=t.player,i=this.mmc,n=this.mm.width,s=this.mm.height,o=n/2,l=s/2,a=n/2-4,c=e.vehicle?e.vehicle.x:e.x,h=e.vehicle?e.vehicle.z:e.z,u=e.vehicle?e.vehicle.speed:0,f=n/220*(e.vehicle?jt(.85-u*.008,.45,.85):1),d=t.rig.yaw+Math.PI,g=t.world.mapCanvas,x=t.world.mapExt,p=g.width/(x*2);i.save(),i.clearRect(0,0,n,s),i.beginPath(),i.arc(o,l,a,0,Math.PI*2),i.clip(),i.fillStyle="#1b4e66",i.fillRect(0,0,n,s),i.translate(o,l),i.rotate(d);let m=f/p;i.drawImage(g,-(c+x)*p*m,-(h+x)*p*m,g.width*m,g.height*m);let _=t.gpsTarget();if(_){let M=this.route(c,h,_.x,_.z);i.strokeStyle=_.color||"#c04dff",i.lineWidth=4,i.lineJoin="round",i.beginPath(),M.forEach(([L,V],B)=>{let X=(L-c)*f,tt=(V-h)*f;B?i.lineTo(X,tt):i.moveTo(X,tt)}),i.stroke()}i.restore();let y=Math.cos(d),v=Math.sin(d);for(let M of t.blips()){let L=(M.x-c)*f,V=(M.z-h)*f,B=L*y-V*v,X=L*v+V*y,tt=Math.hypot(B,X),K=!1;if(tt>a-8){if(!M.edge)continue;B*=(a-8)/tt,X*=(a-8)/tt,K=!0}this.drawBlip(i,o+B,l+X,M,K)}i.save(),i.translate(o,l);let E=e.vehicle?e.vehicle.h:e.h;i.rotate(d-E+Math.PI),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-9),i.lineTo(6,7),i.lineTo(0,3),i.lineTo(-6,7),i.closePath(),i.fill(),i.stroke(),i.restore();let b=-Math.sin(d)*0+0,R=-1,A=b*y-R*v,S=b*v+R*y;i.fillStyle="#fff",i.font="bold 12px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("N",o+A*(a-10),l+S*(a-10)),i.strokeStyle=t.police.level>0?Math.floor(t.time*4)%2?"#ff2b2b":"#2b6bff":"rgba(0,0,0,0.6)",i.lineWidth=4,i.beginPath(),i.arc(o,l,a,0,Math.PI*2),i.stroke()}drawBlip(t,e,i,n,s){t.save(),t.translate(e,i);let o=n.size||6;s?(t.fillStyle=n.color,t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.arc(0,0,o*.8,0,Math.PI*2),t.fill(),t.stroke()):n.icon?(t.fillStyle="#111",t.beginPath(),t.arc(0,0,o+3,0,Math.PI*2),t.fill(),t.fillStyle=n.color,t.font=`bold ${o*1.7}px sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(n.icon,0,1)):n.shape==="square"?(t.fillStyle=n.color,t.strokeStyle="#000",t.fillRect(-o/2,-o/2,o,o),t.strokeRect(-o/2,-o/2,o,o)):(t.fillStyle=n.color,t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.arc(0,0,o/2,0,Math.PI*2),t.fill(),t.stroke()),t.restore()}toggleMap(t){if(this.mapOpen=t??!this.mapOpen,we("mapwrap").style.display=this.mapOpen?"flex":"none",this.mapOpen){let e=Math.min(innerWidth,innerHeight)*.86;this.fm.width=this.fm.height=Math.floor(e*Math.min(devicePixelRatio,2)),this.fm.style.width=this.fm.style.height=e+"px"}}mapToWorld(t,e){let i=this.game.world.mapExt;return{x:t/this.fm.width*i*2-i,z:e/this.fm.height*i*2-i}}onMapClick(t){let e=this.fm.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*this.fm.width,n=(t.clientY-e.top)/e.height*this.fm.height,s=this.mapToWorld(i,n);this.waypoint=this.waypoint&&Math.hypot(this.waypoint.x-s.x,this.waypoint.z-s.z)<25?null:s}drawFullMap(){let t=this.game,e=this.fmc,i=this.fm.width,n=t.world.mapExt,s=i/(n*2);e.drawImage(t.world.mapCanvas,0,0,i,i),e.fillStyle="rgba(0,0,0,0.15)",e.fillRect(0,0,i,i);let o=t.player,l=t.gpsTarget();if(l){let h=this.route(o.x,o.z,l.x,l.z);e.strokeStyle=l.color||"#c04dff",e.lineWidth=4,e.beginPath(),h.forEach(([u,f],d)=>{let g=(u+n)*s,x=(f+n)*s;d?e.lineTo(g,x):e.moveTo(g,x)}),e.stroke()}for(let h of t.blips(!0))this.drawBlip(e,(h.x+n)*s,(h.z+n)*s,{...h,size:(h.size||6)*i/700},!1);e.fillStyle="rgba(255,255,255,0.75)",e.font=`bold ${i/50}px sans-serif`,e.textAlign="center";let a=[["WEST PALMS",-320,0],["DOWNTOWN",0,-40],["MIDTOWN",180,-300],["CORAL BEACH",450,-250],["THE DOCKS",470,300],["MIDTOWN",0,360]];for(let[h,u,f]of a)e.fillText(h,(u+n)*s,(f+n)*s);e.save(),e.translate((o.x+n)*s,(o.z+n)*s),e.rotate(Math.PI-(o.vehicle?o.vehicle.h:o.h)),e.fillStyle="#fff",e.strokeStyle="#000",e.lineWidth=2;let c=i/90;e.beginPath(),e.moveTo(0,-c),e.lineTo(c*.7,c),e.lineTo(0,c*.4),e.lineTo(-c*.7,c),e.closePath(),e.fill(),e.stroke(),e.restore()}showShop(t,e,i,n){let s=we("shop");s.style.display="block";let o=()=>{s.innerHTML=`<h2>${t}</h2><div class="shopmoney">${Ye(this.game.money)}</div>`+e.map((l,a)=>`<div class="shopitem ${l.disabled?"dis":""}" data-i="${a}"><span class="k">${a+1}</span><span class="n">${l.name}</span><span class="d">${l.desc||""}</span><span class="p">${l.price?Ye(l.price):""}</span></div>`).join("")+'<div class="shopclose">Walk away or press <b>Esc</b> / tap here to close</div>',s.querySelectorAll(".shopitem").forEach(l=>l.addEventListener("click",()=>{i(+l.dataset.i),o()})),s.querySelector(".shopclose").addEventListener("click",()=>n())};o(),this.shopRender=o,this.shopOpen=!0}hideShop(){we("shop").style.display="none",this.shopOpen=!1}};var nu={compact:{name:"Pico",len:3.8,wid:1.75,hgt:1.45,mass:900,accel:11,maxSpeed:38,grip:7,steer:.62,brake:24,health:700,cabin:[.55,-.15]},sedan:{name:"Meridian",len:4.6,wid:1.9,hgt:1.45,mass:1300,accel:12.5,maxSpeed:45,grip:7.5,steer:.55,brake:26,health:900,cabin:[.5,-.1]},taxi:{name:"Solano Cab",len:4.6,wid:1.9,hgt:1.45,mass:1300,accel:12.5,maxSpeed:44,grip:7.5,steer:.55,brake:26,health:900,cabin:[.5,-.1]},sports:{name:"Furia GT",len:4.4,wid:1.98,hgt:1.15,mass:1200,accel:20,maxSpeed:66,grip:9.5,steer:.55,brake:34,health:800,cabin:[.42,-.2]},muscle:{name:"Stallion",len:4.8,wid:2,hgt:1.3,mass:1500,accel:17,maxSpeed:56,grip:6.2,steer:.52,brake:26,health:1e3,cabin:[.42,-.15]},police:{name:"Interceptor",len:4.7,wid:1.95,hgt:1.45,mass:1500,accel:17,maxSpeed:58,grip:8.5,steer:.55,brake:32,health:1200,cabin:[.5,-.1]},suv:{name:"Ranger",len:4.8,wid:2.05,hgt:1.85,mass:2e3,accel:12,maxSpeed:42,grip:7,steer:.5,brake:24,health:1300,cabin:[.6,-.1]},van:{name:"Mule Van",len:5.4,wid:2.1,hgt:2.4,mass:2300,accel:9,maxSpeed:35,grip:6.5,steer:.5,brake:22,health:1400,cabin:[.8,0]},truck:{name:"Hauler",len:7.2,wid:2.4,hgt:3.1,mass:5500,accel:6.5,maxSpeed:31,grip:6,steer:.45,brake:18,health:2200,cabin:[.3,.3]},armored:{name:"Strongbox",len:6.2,wid:2.4,hgt:2.7,mass:6500,accel:8,maxSpeed:36,grip:7,steer:.45,brake:20,health:3500,cabin:[.3,.3]}},gy=["#c0392b","#2980b9","#ecf0f1","#2c3e50","#16a085","#f39c12","#8e44ad","#7f8c8d","#d35400","#27ae60","#111","#bdc3c7","#e84393","#0b3d91","#6d4c41"],vd=new Map;function xy(r){let t=vd.get(r);return t||(t=new Yi({color:r,metalness:.55,roughness:.32,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.4}),vd.set(r,t)),t}var Pe={glass:new Yi({color:"#0b1218",metalness:.3,roughness:.03,envMapIntensity:1.8}),tire:new $t({color:"#141414",roughness:.92}),rim:new $t({color:"#d0d4d8",metalness:1,roughness:.22}),chrome:new $t({color:"#e6e8ea",metalness:1,roughness:.12}),dark:new $t({color:"#1c1d1f",roughness:.6,metalness:.2}),head:new le({color:new St(2.2,2.1,1.8)}),tail:new le({color:new St(1.4,.05,.05)}),red:new le({color:new St(3,.1,.1)}),blue:new le({color:new St(.1,.4,3)}),off:new le({color:"#333"}),yellow:new $t({color:"#ffd21a",roughness:.4,emissive:"#3a2a00"}),burnt:new $t({color:"#141414",roughness:1}),white:new Yi({color:"#f2f2f2",metalness:.2,roughness:.3,clearcoat:1,clearcoatRoughness:.05}),steel:new $t({color:"#8f969c",metalness:.9,roughness:.35}),cargo:new $t({color:"#e8e8e8",roughness:.6})},z1=new ee(.36,.36,.27,22).rotateZ(Math.PI/2),D1=new ee(.235,.235,.29,14).rotateZ(Math.PI/2),uo={sedan:{belt:.58,pts:[[-.47,0],[-.5,.12],[-.5,.48],[-.47,.56],[-.37,.59],[-.27,.62],[-.19,.86],[-.12,.96],[.06,.98],[.13,.94],[.29,.62],[.36,.58],[.47,.52],[.5,.42],[.5,.12],[.47,0]]},sports:{belt:.6,pts:[[-.47,0],[-.5,.15],[-.5,.5],[-.46,.6],[-.32,.64],[-.2,.82],[-.06,.97],[.07,.97],[.15,.9],[.31,.6],[.43,.5],[.5,.34],[.5,.14],[.47,0]]},muscle:{belt:.62,pts:[[-.47,0],[-.5,.12],[-.5,.58],[-.45,.62],[-.29,.63],[-.21,.92],[-.15,.98],[.06,.98],[.12,.93],[.24,.64],[.47,.6],[.5,.52],[.5,.12],[.47,0]]},compact:{belt:.58,pts:[[-.46,0],[-.5,.12],[-.5,.62],[-.48,.86],[-.43,.97],[.08,.98],[.15,.93],[.3,.62],[.45,.55],[.5,.42],[.5,.12],[.46,0]]},suv:{belt:.6,pts:[[-.46,0],[-.5,.1],[-.5,.9],[-.47,.98],[.17,.98],[.23,.94],[.33,.64],[.47,.59],[.5,.46],[.5,.1],[.46,0]]},van:{belt:.6,glassFrom:.2,pts:[[-.47,0],[-.5,.06],[-.5,.95],[-.47,.99],[.27,.99],[.32,.95],[.42,.63],[.49,.56],[.5,.42],[.5,.06],[.47,0]]},armored:{belt:.66,glassFrom:.26,pts:[[-.48,0],[-.5,.06],[-.5,.96],[-.48,.99],[.3,.99],[.34,.95],[.42,.68],[.49,.6],[.5,.45],[.5,.06],[.48,0]]}};uo.taxi=uo.sedan;uo.police=uo.sedan;var fo={sedan:{top:[[0,.5],[.06,.58],[.2,.62],[.29,.86],[.37,.98],[.57,1],[.65,.93],[.74,.64],[.9,.57],[1,.48]],belt:.6,e:.24},sports:{top:[[0,.5],[.1,.6],[.24,.66],[.36,.9],[.48,.99],[.58,.93],[.71,.62],[.9,.46],[1,.36]],belt:.6,e:.36},muscle:{top:[[0,.6],[.14,.64],[.25,.67],[.31,.93],[.4,1],[.57,1],[.63,.92],[.71,.67],[1,.6]],belt:.64,e:.2},compact:{top:[[0,.58],[.03,.88],[.1,.99],[.58,1],[.67,.9],[.76,.62],[.92,.55],[1,.44]],belt:.58,e:.28},suv:{top:[[0,.86],[.05,.98],[.66,1],[.72,.92],[.78,.64],[.93,.58],[1,.5]],belt:.6,e:.18},van:{top:[[0,.95],[.04,1],[.74,1],[.8,.93],[.88,.63],[1,.55]],belt:.6,e:.14,glassFrom:.72},armored:{top:[[0,.96],[.04,1],[.76,1],[.82,.93],[.9,.66],[1,.58]],belt:.66,e:.12,glassFrom:.78}};fo.taxi=fo.sedan;fo.police=fo.sedan;var yd=(r,t)=>Math.sign(r)*Math.pow(Math.abs(r),t);function _d(r){return t=>{if(t<=r[0][0])return r[0][1];for(let e=1;e<r.length;e++)if(t<=r[e][0]){let[i,n]=r[e-1],[s,o]=r[e],l=(t-i)/(s-i),a=l*l*(3-2*l);return n+(o-n)*a}return r[r.length-1][1]}}function vy(r,t,e,i,n,s){let o=fo[r],l=_d(o.top),a=_d([[0,.9],[.12,.99],[.5,1],[.88,.99],[1,.9]]),c=i-n,h=n+o.belt*c,u=44,f=30,d=[],g=[];for(let v=0;v<=u;v++){let E=.5-.5*Math.cos(Math.PI*v/u),b=Math.pow(Math.max(0,1-Math.pow(Math.abs(2*E-1),7)),1/7),R=(E-.5)*t,A=n+l(E)*c,S=n,M=(A+S)/2,L=(A-S)/2,V=e/2*a(E);for(let B=0;B<f;B++){let X=B/f*Math.PI*2,tt=V*b*yd(Math.cos(X),o.e),K=M+L*Math.pow(b,.3)*yd(Math.sin(X),o.e);K>h&&(tt*=1-.16*Math.min(1,(K-h)/Math.max(.1,A-h)));for(let ot of[s,-s]){let Q=Math.hypot(R-ot,(K-.36)*1.1);Q<.5&&Math.abs(tt)>V*.55&&K<n+.55&&(tt*=.78+.22*(Q/.5)**4)}d.push(tt,K,R),g.push(E)}}let x={paint:[],glass:[],dark:[]},p=v=>[d[v*3],d[v*3+1],d[v*3+2]],m=o.top.find(([,v])=>v>o.belt+.2)?.[0]??.3;for(let v=0;v<u;v++)for(let E=0;E<f;E++){let b=v*f+E,R=v*f+(E+1)%f,A=(v+1)*f+E,S=(v+1)*f+(E+1)%f,M=p(b),L=p(R),V=p(A),B=p(S),X=(M[0]+L[0]+V[0]+B[0])/4,tt=(M[1]+L[1]+V[1]+B[1])/4,K=(M[2]+L[2]+V[2]+B[2])/4,ot=(g[b]+g[A])/2,Q=[V[0]-M[0],V[1]-M[1],V[2]-M[2]],yt=[L[0]-M[0],L[1]-M[1],L[2]-M[2]],wt=Q[1]*yt[2]-Q[2]*yt[1],Tt=Q[2]*yt[0]-Q[0]*yt[2],Vt=Q[0]*yt[1]-Q[1]*yt[0],me=Math.hypot(wt,Tt,Vt)||1;wt/=me,Tt/=me,Vt/=me;let st=n+l(ot)*c,xt="paint";if(l(ot)>o.belt+.18&&(o.glassFrom==null||ot>o.glassFrom)&&tt>h+.03&&tt<st-.07&&Math.abs(Tt)<.9){xt="glass";let mt=Math.abs(wt)>.42&&Math.abs(Vt)>.32,Yt=Math.abs(wt)>.6&&Math.abs(ot-(m+.5)/2-.08)<.022;(mt||Yt)&&(xt="paint")}tt<n+.1&&(xt="dark");for(let mt of[s,-s])Math.hypot(K-mt,(tt-.36)*1.1)<.47&&Math.abs(X)>e*.3&&tt<n+.5&&(xt="dark");x[xt].push(b,R,A,R,S,A)}let _=new pe;_.setAttribute("position",new Xt(d,3));let y=[...x.paint,...x.glass,...x.dark];return _.setIndex(y),_.addGroup(0,x.paint.length,0),_.addGroup(x.paint.length,x.glass.length,1),_.addGroup(x.paint.length+x.glass.length,x.dark.length,2),_.computeVertexNormals(),{geo:_,beltY:h}}var yy=new Vn(.255,.105,10,24).rotateY(Math.PI/2),_y=(()=>{let r=[new ee(.22,.22,.05,18).rotateZ(Math.PI/2).translate(.1,0,0),new ee(.06,.06,.12,10).rotateZ(Math.PI/2).translate(.13,0,0)];for(let t=0;t<5;t++){let e=new bt(.04,.2,.05).translate(0,.1,0);e.rotateX(t/5*Math.PI*2),e.translate(.14,0,0),r.push(e)}return dr(r.map(t=>t.index?t.toNonIndexed():t).map(t=>(t.deleteAttribute("uv"),t)))})();function My(r,t,e,i=null){let n=new cs(r.map(([l,a])=>new ht(l,a))),s=Math.max(.05,t-e*2),o=new ar(n,{depth:s,bevelEnabled:!0,bevelThickness:e,bevelSize:e*.8,bevelSegments:3,curveSegments:4});if(o.rotateY(-Math.PI/2),o.translate(s/2,0,0),i){let l=o.attributes.position;for(let a=0;a<l.count;a++){let c=l.getY(a);l.setX(a,l.getX(a)*i(c))}}return o.deleteAttribute("uv"),o=Qf(o,1e-4),td(o,.7)}function by(r,t){let e=nu[r],i=new xe,n=new xe;i.add(n);let s=e.len,o=e.wid,l=e.hgt,a=xy(t),c={body:n,wheels:[],frontPivots:[],paintMeshes:[],lightbar:null},h=.3,u=(v,E)=>{let b=new At(v,E);return b.castShadow=!0,n.add(b),b},f=uo[r],d=h+(l-h)*.6,g=s/2,x=s/2-(r==="truck"?1.2:Math.min(.95,s*.19)),p=null;if(f){let v=l-h,E=h+.98*v,b=vy(r,s,o,l,h,x);d=b.beltY,p=new At(b.geo,[a,Pe.glass,Pe.dark]),p.castShadow=!0;let R=-s*.2,A=s*.25,S=new bt(o*.5,.18,.06);S.translate(0,h+.25,s/2+.02),u(S,Pe.dark);let M=new bt(o*.96,.12,.12);M.translate(0,h+.1,s/2-.02);let L=new bt(o*.96,.12,.12);L.translate(0,h+.1,-s/2+.02),u(M,Pe.dark),u(L,Pe.dark);for(let B of[-1,1]){let X=new bt(.2,.11,.14);X.translate(B*(o/2+.02),d+.08,A),c.paintMeshes.push(u(X,a))}let V=new bt(.5,.12,.03);V.translate(0,h+.22,-s/2-.005),u(V,Pe.white);for(let B of[-1,1])for(let X of[.25,-.55]){let tt=new bt(.04,.035,.16);tt.translate(B*(o/2-.02),d-.08,X),u(tt,Pe.chrome)}g=s/2}else{let E=[[-1.1,.3],[-1.1,2.4],[.8,2.45],[1.1,2.1],[1.1,.3]].map(([S,M])=>[S+s/2-1.1,M]);c.paintMeshes.push(u(My(E,o,.1),a));let b=new bt(o*.86,.7,.05);b.translate(0,1.9,s/2-.12),b.rotateX(0),u(b,Pe.glass);let R=new bt(o+.1,l-.9,s-2.2-.3);R.translate(0,h+.6+(l-.9)/2,-2.2/2-.1),u(R,Pe.cargo);let A=new bt(o*.9,.4,s-.2);A.translate(0,h+.25,0),u(A,Pe.dark),d=1.6}if(r==="armored"){let v=new bt(o+.06,.1,s*.55);v.translate(0,l*.45,-s*.15),u(v,Pe.steel)}if(r==="sports"){let v=new bt(o*.86,.05,.32);v.translate(0,h+(l-h)*.66+.18,-s/2+.22),u(v,Pe.dark);for(let E of[-.6,.6]){let b=new bt(.05,.18,.1);b.translate(E,h+(l-h)*.64+.08,-s/2+.25),u(b,Pe.dark)}}if(r==="muscle"){for(let E of[-.18,.18])new bt(.14,.01,s*.95).translate(E,0,0);let v=new bt(.55,.1,.7);v.translate(0,h+(l-h)*.62+.04,s*.3),u(v,Pe.dark)}if(r==="taxi"){let v=new bt(.7,.2,.28);v.translate(0,l+.1,-s*.05),u(v,Pe.yellow)}if(r==="police"){let v=new bt(o+.03,.34,s*.42);v.translate(0,d-.25,0),u(v,Pe.white);let E=new xe;E.position.set(0,l+.06,-s*.04);let b=Ja(.55,.12,.25,Pe.red,.3,0,0,E),R=Ja(.55,.12,.25,Pe.blue,-.3,0,0,E);n.add(E),c.lightbar={r:b,b:R}}let m=h+(f?(d-h)*.62:.4);for(let v of[-1,1]){let E=new bt(.36,.11,.06);E.translate(v*(o/2-.3),m,g+.01),u(E,Pe.head)}c.tails=[Ja(.42,.1,.05,Pe.tail,o/2-.32,m,-s/2-.03,n),Ja(.42,.1,.05,Pe.tail,-o/2+.32,m,-s/2-.03,n)];let _=x,y=[[o/2-.12,_,!0],[-o/2+.12,_,!0],[o/2-.12,-_,!1],[-o/2+.12,-_,!1]];r==="truck"&&y.push([o/2-.12,-_+1,!1],[-o/2+.12,-_+1,!1]),Sy(n,c),p&&(n.add(p),c.paintMeshes.push(p));for(let[v,E,b]of y){let R=new xe;R.position.set(v,.36,E);let A=new xe,S=new At(yy,Pe.tire);S.castShadow=!0;let M=new At(_y,Pe.rim);v<0&&(M.scale.x=-1),A.add(S,M),R.add(A),i.add(R),c.wheels.push(A),b&&c.frontPivots.push(R)}return{group:i,parts:c}}function Ja(r,t,e,i,n,s,o,l){let a=new At(new bt(r,t,e),i);return a.position.set(n,s,o),a.castShadow=!0,l.add(a),a}function Sy(r,t){let e=new Set(t.tails),i=new Map;r.updateMatrixWorld(!0);for(let s of[...r.children]){if(!s.isMesh||e.has(s))continue;let o=s.material;i.has(o)||i.set(o,[]);let l=s.geometry.clone();s.updateMatrix(),l.applyMatrix4(s.matrix),i.get(o).push(l.index?l.toNonIndexed():l),r.remove(s)}let n=new Set(t.paintMeshes.map(s=>s.material));t.paintMeshes=[];for(let[s,o]of i){let l=0;for(let d of o)l+=d.attributes.position.count;let a=new Float32Array(l*3),c=new Float32Array(l*3),h=0;for(let d of o)a.set(d.attributes.position.array,h*3),c.set(d.attributes.normal.array,h*3),h+=d.attributes.position.count;let u=new pe;u.setAttribute("position",new Se(a,3)),u.setAttribute("normal",new Se(c,3)),u.computeBoundingSphere();let f=new At(u,s);f.castShadow=!0,r.add(f),n.has(s)&&t.paintMeshes.push(f)}}var wy=1,qi=class{constructor(t,e,i,n,s,o){this.id=wy++,this.game=t,this.type=e,this.spec=nu[e],this.color=o||(e==="taxi"?"#f5c518":e==="police"?"#15171c":e==="armored"?"#4a5560":ke(gy));let{group:l,parts:a}=by(e,this.color);this.model=l,this.parts=a,t.scene.add(l),this.x=i,this.z=n,this.h=s,this.y=t.world.groundHeight(i,n),this.vx=0,this.vz=0,this.vy=0,this.spin=0,this.steerAngle=0,this.forwardSpeed=0,this.ctl={throttle:0,steer:0,handbrake:0},this.health=this.spec.health,this.maxHealth=this.spec.health,this.driver=null,this.dead=!1,this.burnTimer=-1,this.sirenOn=!1,this.sinking=0,this.airTime=0,this.grounded=!0,this.lastCrash=0,this.ai=null,this.persistent=!1,this.mission=null,this.smokeT=0,this.horn=0,this.radius=Math.hypot(this.spec.len,this.spec.wid)/2;let c=new At(new je(5,9).rotateX(-Math.PI/2).translate(0,.06,this.spec.len/2+4.5),t.headlightMat);c.visible=!1,l.add(c),this.glow=c,this.syncModel(0)}get speed(){return Math.hypot(this.vx,this.vz)}circles(){let t=this.spec,e=t.wid/2,i=Math.sin(this.h),n=Math.cos(this.h),s=t.len/2-e,o=[{x:this.x+i*s,z:this.z+n*s,r:e,ox:i*s,oz:n*s},{x:this.x-i*s,z:this.z-n*s,r:e,ox:-i*s,oz:-n*s}];return t.len>5&&o.push({x:this.x,z:this.z,r:e,ox:0,oz:0}),o}damage(t,e){this.dead||(this.health-=t,this.health<=0&&this.burnTimer<0&&(this.health=0,this.burnTimer=3.5+Math.random()*1.5),e==="player"&&this.ai&&this.ai.onAttacked&&this.ai.onAttacked())}update(t){let e=this.game,i=e.world,n=this.spec,s=this.dead||this.sinking>0?{throttle:0,steer:0,handbrake:1}:this.ctl,o=i.groundHeight(this.x,this.z,this.y);this.grounded=this.y<=o+.08;let l=Math.sin(this.h),a=Math.cos(this.h),c=-a,h=l,u=this.vx*l+this.vz*a,f=this.vx*c+this.vz*h,d=this.health<this.maxHealth*.25?.6:1;if(this.grounded){this.airTime=0,s.throttle>0?u<-1?u+=n.brake*t*s.throttle:u+=n.accel*d*s.throttle*t*Math.max(0,1-Math.max(0,u)/n.maxSpeed):s.throttle<0?u>1?u-=n.brake*t*-s.throttle:u-=n.accel*.6*-s.throttle*t*Math.max(0,1-Math.max(0,-u)/(n.maxSpeed*.3)):u-=Math.sign(u)*Math.min(Math.abs(u),2.2*t),s.handbrake&&(u-=Math.sign(u)*Math.min(Math.abs(u),9*t));let p=n.len*.5,m=(i.groundHeight(this.x+l*p,this.z+a*p,this.y)-i.groundHeight(this.x-l*p,this.z-a*p,this.y))/n.len;Math.abs(m)<1.2&&(u-=9.8*m*t*.85,this.slope=m);let _=e.weather?1-e.weather.rain*.22:1,y=(s.handbrake?n.grip*.16:n.grip*(Math.abs(f)>7?.55:1))*_;f-=f*Math.min(1,y*t);let v=Math.min(1,Math.abs(u)/n.maxSpeed),E=s.steer*n.steer*(1-.6*v);this.steerAngle+=(E-this.steerAngle)*Math.min(1,10*t);let b=u*Math.tan(this.steerAngle)/(n.len*.6);s.handbrake&&Math.abs(u)>5&&(b*=1.4),this.h+=(b+this.spin)*t}else this.airTime+=t,this.h+=this.spin*t,this.vy-=22*t;this.spin*=Math.exp(-3.5*t),this.vx=l*u+c*f,this.vz=a*u+h*f,this.forwardSpeed=u,this.lateralSpeed=f,this.x+=this.vx*t,this.z+=this.vz*t;let g=i.groundHeight(this.x,this.z,this.y),x=i.smoothGround(this.x,this.z,this.y);if(this.grounded){let p=this.lastSG==null?0:(x-this.lastSG)/Math.max(t,.001);g<o-.35||(this.vy-p)/Math.max(t,.001)>26?(this.vy-=22*t,this.y+=this.vy*t,this.y<g&&(this.y=g)):(this.vy=Math.max(-25,Math.min(18,p)),this.y=g)}else this.y+=this.vy*t,this.y<=g&&(this.vy<-9&&(this.damage((-this.vy-9)*25),e.audio&&e.audio.crash(Math.min(1,-this.vy/20),this)),this.y=g,this.vy=0);if(this.lastSG=this.y<=g+.05?x:null,i.isWater(this.x,this.z)&&this.y<fi+.3&&(this.sinking+=t,this.vx*=Math.exp(-2*t),this.vz*=Math.exp(-2*t),this.sinking>.1&&!this.splashed&&(this.splashed=!0,e.effects.splash(this.x,fi,this.z)),this.sinking>4&&!this.dead&&(this.dead=!0,this.health=0)),this.burnTimer>=0&&!this.dead)this.burnTimer-=t,this.smokeT-=t,this.smokeT<0&&(this.smokeT=.05,e.effects.fire(this.x+ut(-.5,.5),this.y+1,this.z+ut(-.5,.5))),this.burnTimer<=0&&this.explode();else if(!this.dead&&this.health<this.maxHealth*.3&&(this.smokeT-=t,this.smokeT<0)){this.smokeT=this.health<this.maxHealth*.15?.08:.18;let p=Math.sin(this.h)*n.len*.4,m=Math.cos(this.h)*n.len*.4;e.effects.smoke(this.x+p,this.y+n.hgt*.6,this.z+m,this.health<this.maxHealth*.15?.25:.6)}this.syncModel(t)}explode(){if(!(this.dead&&this.exploded)){this.dead=!0,this.exploded=!0,this.health=0,this.burnTimer=-1;for(let t of this.parts.paintMeshes)t.material=Pe.burnt;this.vy=7,this.y+=.1,this.spin+=ut(-2,2),this.game.explosion(this.x,this.y+.8,this.z,8,220,this.lastAttacker||null,this)}}syncModel(t){let e=this.model;if(e.position.set(this.x,this.y,this.z),e.rotation.order="YXZ",e.rotation.y=this.h,this.grounded){let a=this.game.world,c=this.spec,h=Math.sin(this.h),u=Math.cos(this.h),f=-u,d=h,g=a.groundHeight(this.x+h*c.len*.45,this.z+u*c.len*.45,this.y),x=a.groundHeight(this.x-h*c.len*.45,this.z-u*c.len*.45,this.y),p=a.groundHeight(this.x+f*c.wid*.45,this.z+d*c.wid*.45,this.y),m=a.groundHeight(this.x-f*c.wid*.45,this.z-d*c.wid*.45,this.y),_=Math.abs(g-x)<2?-Math.atan2(g-x,c.len*.9):0,y=Math.abs(p-m)<1?Math.atan2(p-m,c.wid*.9):0;this.tiltP=(this.tiltP||0)+(_-(this.tiltP||0))*Math.min(1,t*12||1),this.tiltR=(this.tiltR||0)+(y-(this.tiltR||0))*Math.min(1,t*12||1)}else this.tiltP=(this.tiltP||0)*.98,this.tiltR=(this.tiltR||0)*.98;e.rotation.x=this.tiltP||0,e.rotation.z=this.tiltR||0;let i=this.parts.body,n=jt((this.lateralSpeed||0)*.012,-.08,.08),s=this.grounded?jt(-(this.ctl.throttle||0)*.02,-.04,.04):jt(-this.vy*.025,-.35,.35);i.rotation.z=Wn.lerp(i.rotation.z,n,Math.min(1,t*6)),i.rotation.x=Wn.lerp(i.rotation.x,s,Math.min(1,t*5)),this.sinking>0&&(e.rotation.x=Math.min(.4,this.sinking*.1));let o=(this.forwardSpeed||0)*t/.36;for(let a of this.parts.wheels)a.rotation.x+=o;for(let a of this.parts.frontPivots)a.rotation.y=this.steerAngle;let l=!this.dead&&(this.ctl.throttle<0&&this.forwardSpeed>.5||this.ctl.handbrake);for(let a of this.parts.tails)a.scale.setScalar(l?1.4:1);if(this.parts.lightbar){let a=this.sirenOn&&!this.dead,c=Math.floor(performance.now()/160)%2;this.parts.lightbar.r.material=a&&c?Pe.red:Pe.off,this.parts.lightbar.b.material=a&&!c?Pe.blue:Pe.off}this.glow.visible=!this.dead&&this.game.nightFactor>.35&&this.driver!=null}collideStatic(){let t=this.game.world,e=0;for(let i of this.circles()){let n=t.query(i.x,i.z,i.r+.2);for(let s of n){if(s.maxY<this.y+.3||s.minY>this.y+this.spec.hgt)continue;let o=Rn(i.x,i.z,i.r,s);if(!o)continue;if(s.type==="lamp"&&this.speed>7){t.knockLamp(s.lamp,this.vx,this.vz),this.vx*=.82,this.vz*=.82,this.game.audio&&this.game.audio.crash(.4,this),this.driver==="player"&&this.game.police.crime("property",this.x,this.z);continue}this.x+=o.nx*o.pen,this.z+=o.nz*o.pen,i.x+=o.nx*o.pen,i.z+=o.nz*o.pen;let l=this.vx*o.nx+this.vz*o.nz;if(l<0){let a=-l*o.nx*1.3,c=-l*o.nz*1.3;this.vx+=a,this.vz+=c,this.vx*=.97,this.vz*=.97,this.spin+=(i.oz*a-i.ox*c)*.06,e=Math.max(e,-l)}}}return e>4&&this.onImpact(e),e}onImpact(t,e=1){let i=this.game.time;this.damage(t*t*.4*e),i-this.lastCrash>.25&&(this.lastCrash=i,this.game.audio&&this.game.audio.crash(Math.min(1,t/25),this),t>8&&this.game.effects.sparks(this.x,this.y+.6,this.z,Math.min(20,t|0)),this.driver==="player"&&this.game.camShake(Math.min(.6,t*.02)))}remove(){this.game.scene.remove(this.model),this.removed=!0}};function Md(r,t){for(let e=0;e<r.length;e++){let i=r[e];for(let n=e+1;n<r.length;n++){let s=r[n],o=i.x-s.x,l=i.z-s.z,a=i.radius+s.radius;if(o*o+l*l>a*a||Math.abs(i.y-s.y)>2)continue;let c=i.circles(),h=s.circles(),u=!1;for(let f of c){for(let d of h){let g=f.x-d.x,x=f.z-d.z,p=Math.hypot(g,x),m=f.r+d.r;if(p>=m||p<1e-4)continue;let _=g/p,y=x/p,v=m-p,E=i.spec.mass*(i.dead?1.5:1),b=s.spec.mass*(s.dead?1.5:1),R=b/(E+b),A=E/(E+b);i.x+=_*v*R,i.z+=y*v*R,s.x-=_*v*A,s.z-=y*v*A;let S=(i.vx-s.vx)*_+(i.vz-s.vz)*y;if(S<0){let M=-1.25*S/(1/E+1/b);i.vx+=_*M/E,i.vz+=y*M/E,s.vx-=_*M/b,s.vz-=y*M/b,i.spin+=(f.oz*_-f.ox*y)*M/E*.05,s.spin-=(d.oz*_-d.ox*y)*M/b*.05;let L=-S;if(L>3){let B=i.driver==="player"||s.driver==="player"?1:.4;if(i.onImpact(L*Math.sqrt(b/E)*.8,B),s.onImpact(L*Math.sqrt(E/b)*.8,B),i.driver==="player"||s.driver==="player"){let X=i.driver==="player"?s:i;X.lastAttacker="player",X.ai&&X.ai.onRammed&&X.ai.onRammed(L),X.type==="police"&&L>6&&t.police.crime("copcar",X.x,X.z)}i.ai&&i.ai.onRammed&&s.driver!=="player"&&i.ai.onRammed(L*.3),s.ai&&s.ai.onRammed&&i.driver!=="player"&&s.ai.onRammed(L*.3)}}u=!0;break}if(u)break}}}}var bd=[[1,0],[-1,0],[0,1],[0,-1]],Ka=class{constructor(t,e){this.game=t,this.v=e,e.ai=this,this.stuckT=0,this.reverseT=0,this.reverseSteer=0,this.ignoreT=0,this.blockedT=0}steerTo(t,e){let i=this.v,n=Math.atan2(t-i.x,e-i.z),s=Ii(i.h,n);return this.angErr=s,jt(s*2.6,-1,1)}drive(t,e,i,n){let s=this.v,o=this.steerTo(e,i);n*=jt(1.2-Math.abs(this.angErr)/1.4,.3,1);let l=jt((n-s.forwardSpeed)*.35,-1,1);if(Math.abs(this.angErr)>1.3&&s.forwardSpeed>8&&(l=-.6),this.reverseT>0){this.reverseT-=t,s.ctl.throttle=-1,s.ctl.steer=this.reverseSteer,s.ctl.handbrake=0;return}l>.3&&Math.abs(s.forwardSpeed)<.8?(this.stuckT+=t,this.stuckT>1.4&&(this.stuckT=0,this.reverseT=1.1,this.reverseSteer=-Math.sign(o||1))):this.stuckT=Math.max(0,this.stuckT-t),Math.abs(this.angErr)>2.4&&Math.abs(s.forwardSpeed)<4&&n>2&&(this.reverseT=.9,this.reverseSteer=-Math.sign(this.angErr)),s.ctl.throttle=l,s.ctl.steer=o,s.ctl.handbrake=0}obstacleAhead(t,e=1.8){let i=this.v,n=this.game,s=Math.sin(i.h),o=Math.cos(i.h),l=-o,a=s,c=1/0,h=(f,d,g)=>{let x=f-i.x,p=d-i.z,m=x*s+p*o;if(m<=0||m>t)return;Math.abs(x*l+p*a)<e+g&&(c=Math.min(c,m))};for(let f of n.vehicles)f===i||f.removed||Math.abs(f.x-i.x)>t+5||Math.abs(f.z-i.z)>t+5||h(f.x,f.z,f.spec.wid/2);let u=n.player;!u.vehicle&&!u.dead&&h(u.x,u.z,.4);for(let f of n.npcs)f.dead||f.vehicle||Math.abs(f.x-i.x)>t||Math.abs(f.z-i.z)>t||h(f.x,f.z,.4);return c}},ja=class r extends Ka{constructor(t,e,i,n,s,o){super(t,e),this.kind="traffic",this.i=i,this.j=n,this.di=s,this.dj=o,this.lane=ke(eu(s!==0?n:i)),this.next=null,this.cruise=ut(10,14),this.panic=0,this.honkT=0}static spawnOnRoad(t,e,i,n,s,o,l){let a=new r(t,e,i,n,s,o),c=t.world.nodePos(i,n),h=-o,u=s;return e.x=c.x+s*l+h*a.lane,e.z=c.z+o*l+u*a.lane,e.h=Math.atan2(s,o),e.y=t.world.groundHeight(e.x,e.z),e.vx=s*a.cruise*.7,e.vz=o*a.cruise*.7,a}chooseNext(){let t=this.i+this.di,e=this.j+this.dj,i=[];for(let[n,s]of bd){if(n===-this.di&&s===-this.dj)continue;let o=t+n,l=e+s;if(o<0||l<0||o>qt||l>qt)continue;let a=n===this.di&&s===this.dj?2:1;for(let c=0;c<a;c++)i.push([n,s])}i.length||i.push([-this.di,-this.dj]),this.next=ke(i)}onAttacked(){this.panic=12,this.v.driver&&this.v.driver.npc&&Math.random()<.35&&this.v.speed<6&&this.game.npcs.exitVehicle(this.v.driver,!0)}onRammed(t){t>5&&this.onAttacked()}update(t){let e=this.v;if(!e.driver||e.dead){e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=e.dead?1:.5;return}this.panic=Math.max(0,this.panic-t);let i=this.game.world,n=i.nodePos(this.i,this.j),s=i.nodePos(this.i+this.di,this.j+this.dj),o=-this.dj,l=this.di,a=(e.x-n.x)*this.di+(e.z-n.z)*this.dj,c=Math.abs(s.x-n.x)+Math.abs(s.z-n.z),h=this.i+this.di,u=this.j+this.dj,f=Fe(this.di!==0?h:u)/2,d=c-f-4.5;if(a>c-f-10&&!this.next){this.chooseNext();let[y]=this.next;this.nextLane=ke(eu(y!==0?u:h))}let g,x,p=6+Math.abs(e.forwardSpeed)*.5,m=this.panic>0?24:this.cruise;if(a<c-f-3){let y=Math.min(a+p,c-f-1);g=n.x+this.di*y+o*this.lane,x=n.z+this.dj*y+l*this.lane}else{let[y,v]=this.next,E=-v,b=y,R=Fe(y!==0?h:u)/2+2,A=this.nextLane||this.lane;g=s.x+y*R+E*A,x=s.z+v*R+b*A,(y!==this.di||v!==this.dj)&&(m=Math.min(m,this.panic>0?12:7)),((e.x-s.x)*y+(e.z-s.z)*v>R-1||a>c+10)&&(this.i=h,this.j=u,this.di=y,this.dj=v,this.next=null,this.lane=A)}let _=this.game.lights;if(_&&this.panic<=0&&a>d-28&&a<d+1.5){let y=_.state(h,u,this.di!==0?"x":"z");(y==="red"||y==="yellow"&&a<d-7)&&(m=Math.min(m,Math.max(0,(d-1-a)*.9)),m<1&&(this.blockedT=0))}if(this.ignoreT>0)this.ignoreT-=t;else{let y=this.obstacleAhead(this.panic>0?10:22);y<1/0?(m=Math.min(m,Math.max(0,(y-6.5)*.9)),m<1&&(this.blockedT+=t,this.blockedT>2.5&&this.honkT<=0&&(this.honkT=3,this.game.audio&&this.game.audio.horn(e)),this.blockedT>6&&(this.ignoreT=2,this.blockedT=0))):this.blockedT=0}this.honkT-=t,this.drive(t,g,x,m),m<.5&&e.forwardSpeed<2&&this.reverseT<=0&&(e.ctl.throttle=e.forwardSpeed>.2?-1:0,e.ctl.handbrake=1,this.stuckT=0)}},Zi=class extends Ka{constructor(t,e,i){super(t,e),this.kind=i.kind||"nav",this.mode=i.mode||"chase",this.getTarget=i.target,this.speedF=i.speedF||1,this.ram=!!i.ram,this.avoid=i.avoid!==!1,this.wp=null,this.wpT=0,this.arriveDist=i.arriveDist||6,this.stopAtTarget=!!i.stopAtTarget}roadInfo(t,e){let i=xi(t),n=xi(e),s=Math.abs(t-he[i]),o=Math.abs(e-he[n]),l=Fe(i)/2+2,a=Fe(n)/2+2;if(s<l&&o<a)return{type:"node",i,j:n};if(s<l){let c=jt(fn(e),0,qt-1);return{type:"v",i,a:[i,c],b:[i,c+1]}}if(o<a){let c=jt(fn(t),0,qt-1);return{type:"h",j:n,a:[c,n],b:[c+1,n]}}return{type:"off",i,j:n}}score(t,e){let i=Zt(t[0]),n=Zt(t[1]);return this.mode==="flee"?-Math.hypot(i-e.x,n-e.z)+ut(0,30):Math.abs(i-e.x)+Math.abs(n-e.z)}pickWaypoint(t){let e=this.v,i=this.roadInfo(e.x,e.z),n=Math.sin(e.h),s=Math.cos(e.h),o=h=>{let u=Zt(h[0])-e.x,f=Zt(h[1])-e.z,d=Math.hypot(u,f)||1;return(u*n+f*s)/d<-.3?60:0},l;if(i.type==="node"){l=[];for(let[h,u]of bd){let f=i.i+h,d=i.j+u;f<0||d<0||f>qt||d>qt||l.push([f,d])}}else if(i.type==="off"){let h=this.game.world.nearestRoadPoint(e.x,e.z);return{x:h.x,z:h.z}}else l=[i.a,i.b];let a=null,c=1/0;for(let h of l){let u=this.score(h,t)+o(h);u<c&&(c=u,a=h)}return{x:Zt(a[0]),z:Zt(a[1]),node:a}}update(t){let e=this.v,i=this.game;if(!e.driver||e.dead||this.frozen){e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=1;return}let n=this.getTarget();if(!n){e.ctl.throttle=0,e.ctl.handbrake=1;return}let s=n.x-e.x,o=n.z-e.z,l=Math.hypot(s,o),a,c,h=e.spec.maxSpeed*this.speedF;if(this.mode!=="flee"&&l<45&&i.world.lineOfSight(e.x,e.y+1,e.z,n.x,(n.y||0)+1,n.z)){let f=this.ram&&n.veh?Math.min(1.2,l/25):0;a=n.x+(n.vx||0)*f,c=n.z+(n.vz||0)*f;let d=this.ram&&n.veh;this.mode==="chase"&&!d&&(h=Math.min(h,Math.sqrt(Math.max(0,2*e.spec.brake*.5*(l-9))))),this.stopAtTarget&&l<30&&(h=Math.min(h,Math.max(3,l*.6))),this.wp=null}else{this.wpT-=t,(!this.wp||this.wpT<=0||Math.hypot(this.wp.x-e.x,this.wp.z-e.z)<9)&&(this.wp=this.pickWaypoint(n),this.wpT=1.5),a=this.wp.x,c=this.wp.z;let f=Math.hypot(a-e.x,c-e.z),d=(a-e.x)/(f||1),g=(c-e.z)/(f||1),x=n.x-a,p=n.z-c,m=Math.hypot(x,p)||1;(d*x+g*p)/m<.7&&f<40&&(h=Math.min(h,13+f*.4))}if(this.avoid&&!this.ram){let f=this.obstacleAhead(14,1.5);f<1/0&&this.ignoreT<=0?(h=Math.min(h,Math.max(2,f-5)),this.blockedT+=t,this.blockedT>3&&(this.ignoreT=2,this.blockedT=0)):this.blockedT=0,this.ignoreT-=t}this.drive(t,a,c,h)}};var Sd=[0,10,45,110,230,420],Ey={shoot:{heat:12,needCop:!0,radius:45},assault:{heat:6,needCop:!0,radius:35},kill:{heat:30,needCop:!1},runover:{heat:14,needCop:!1},hurtcop:{heat:30,needCop:!1},killcop:{heat:70,needCop:!1},carjack:{heat:12,needCop:!0,radius:40},copcar:{heat:25,needCop:!1},stealcop:{heat:30,needCop:!1},property:{heat:4,needCop:!0,radius:30},explode:{heat:25,needCop:!1}},su=class{constructor(t){this.game=t;let e=new xe,i=new At(new bt(2.2,2,5),new tn({color:"#1b2a4a",shininess:60}));i.position.y=0;let n=new At(new bt(2,1.3,1.4),new tn({color:"#1d2a36",shininess:120}));n.position.set(0,.2,2.6);let s=new At(new bt(.5,.6,5),new tn({color:"#1b2a4a"}));s.position.set(0,.4,-4.5);let o=new At(new bt(.15,1.6,.9),new tn({color:"#eee"}));o.position.set(0,1,-6.8);let l=new De({color:"#333"}),a=new At(new bt(.15,.15,4.5),l);a.position.set(1,-1.3,0);let c=a.clone();c.position.x=-1,this.rotor=new At(new bt(11,.08,.4),new De({color:"#222"})),this.rotor.position.y=1.3;let h=this.rotor.clone();h.rotation.y=Math.PI/2,this.rotor.add(h),h.position.set(0,0,0),this.tailRotor=new At(new bt(.08,1.8,.2),new De({color:"#222"})),this.tailRotor.position.set(.3,.8,-6.8),e.add(i,n,s,o,a,c,this.rotor,this.tailRotor),i.castShadow=!0;let u=new At(new Xi(6,40,16,1,!0).translate(0,-20,0),new le({color:"#fffbe0",transparent:!0,opacity:.08,blending:Ze,depthWrite:!1,side:Ue}));this.cone=u,e.add(u),this.group=e,t.scene.add(e);let f=t.player,d=ut(0,Math.PI*2);this.x=f.x+Math.cos(d)*200,this.z=f.z+Math.sin(d)*200,this.y=60,this.h=0,this.vx=0,this.vz=0,this.health=600,this.dead=!1,this.fireT=2,this.orbit=ut(0,6.28)}damage(t){this.dead||(this.health-=t,this.health<=0&&(this.dead=!0,this.fallV=0,this.game.police.crime("explode",this.x,this.z),this.game.stats.helis=(this.game.stats.helis||0)+1))}update(t){let e=this.game,i=e.player;if(this.rotor.rotation.y+=t*30,this.tailRotor.rotation.x+=t*40,this.dead){this.fallV+=15*t,this.y-=this.fallV*t,this.h+=t*4,e.effects.fire(this.x,this.y,this.z);let n=e.world.groundHeight(this.x,this.z);if(this.y<n+1||e.world.query(this.x,this.z,2).some(s=>s.maxY>this.y))return e.explosion(this.x,this.y,this.z,9,300,null),this.remove(),"gone"}else{let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z;this.orbit+=t*.25;let o=n+Math.cos(this.orbit)*30,l=s+Math.sin(this.orbit)*30,a=o-this.x,c=l-this.z,h=Math.hypot(a,c),u=Math.min(40,h*.8);this.vx+=(a/(h||1)*u-this.vx)*Math.min(1,t*1.2),this.vz+=(c/(h||1)*u-this.vz)*Math.min(1,t*1.2),this.x+=this.vx*t,this.z+=this.vz*t;let f=0;for(let p of e.world.query(this.x,this.z,15))f=Math.max(f,p.maxY);let d=Math.max(45,f+18);this.y+=(d-this.y)*Math.min(1,t*.8);let g=Math.atan2(n-this.x,s-this.z);this.h+=Ii(this.h,g)*Math.min(1,t*2);let x=Math.hypot(n-this.x,s-this.z);if(this.fireT-=t,this.fireT<=0&&x<70&&!i.dead){this.fireT=.25,this.burst=(this.burst||0)+1,this.burst>6&&(this.burst=0,this.fireT=2.5);let p=(i.vehicle?i.vehicle.y:i.y)+1;if(e.world.lineOfSight(this.x,this.y-2,this.z,n,p,s)){let m=Math.random()<.25,_=n+(m?0:ut(-3,3)),y=s+(m?0:ut(-3,3));e.effects.tracer(this.x,this.y-1.5,this.z,_,p,y),e.audio.gunshot("rifle",this),m?i.vehicle?i.vehicle.damage(25):i.damage(9,this):e.effects.impact(_,e.world.groundHeight(_,y)+.1,y)}}if(this.cone.visible=e.nightFactor>.3,this.cone.visible){let p=this.y-(i.vehicle?i.vehicle.y:i.y),m=Math.atan2(x,p);this.cone.rotation.set(0,0,0),this.cone.lookAt(n,i.vehicle?i.vehicle.y:i.y,s),this.cone.rotateX(-Math.PI/2),this.cone.scale.set(1,Math.hypot(x,p)/40,1)}}this.group.position.set(this.x,this.y,this.z),this.group.rotation.set(jt(Math.hypot(this.vx,this.vz)*.008,0,.25),this.h,0,"YXZ")}remove(){this.game.scene.remove(this.group),this.removed=!0}},Qa=class{constructor(t){this.game=t,this.heat=0,this.level=0,this.seen=!1,this.unseenT=0,this.lastSeen={x:0,z:0},this.cars=[],this.heli=null,this.spawnT=0,this.arrestT=0,this.flash=0,this.chaseTarget=()=>{if(this.level===0)return null;let e=this.game.player;return this.seen?e.vehicle?{x:e.vehicle.x,z:e.vehicle.z,vx:e.vehicle.vx,vz:e.vehicle.vz,y:e.vehicle.y,veh:!0}:{x:e.x,z:e.z,vx:e.vx,vz:e.vz,y:e.y}:{x:this.lastSeen.x,z:this.lastSeen.z}}}setLevel(t){if(t=jt(t,0,5),t>this.level){this.level=t,this.heat=Math.max(this.heat,Sd[t]),this.unseenT=0,this.game.hud.wantedUp();let e=this.game.player;this.lastSeen={x:e.x,z:e.z}}}clear(){this.level=0,this.heat=0,this.unseenT=0;for(let t of this.cars)t.sirenOn=!1,t.policeRelease=!0;this.cars=[],this.game.hud.wantedCleared&&this.game.hud.wantedCleared()}copNear(t,e,i){for(let n of this.game.npcs)if((n.kind==="cop"||n.kind==="swat")&&!n.dead){let s=n.vehicle?n.vehicle.x:n.x,o=n.vehicle?n.vehicle.z:n.z;if(Math.hypot(s-t,o-e)<i)return!0}return!1}crime(t,e,i){let n=Ey[t];if(!n||this.game.noPolice||n.needCop&&this.level===0&&!this.copNear(e,i,n.radius))return;this.heat+=n.heat;let s=0;for(let o=1;o<=5;o++)this.heat>=Sd[o]&&(s=o);s>this.level&&this.setLevel(s),this.level>0&&(this.unseenT=0,this.lastSeen={x:e,z:i})}spawnCar(){let t=this.game,e=t.player,i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z;for(let s=0;s<12;s++){let o=Math.floor(ut(0,qt+1)),l=Math.floor(ut(0,qt+1)),a=Zt(o),c=Zt(l),h=Math.hypot(a-i,c-n);if(h<100||h>220)continue;let u=this.level>=4&&Math.random()<.4?"suv":"police",f=new qi(t,u,a,c,Math.atan2(i-a,n-c),u==="suv"?"#111":void 0);t.vehicles.push(f);let d=this.level>=4?"swat":"cop",g=t.npcs.spawn(d,a,c);t.npcs.putInVehicle(g,f),f.isPolice=!0,f.sirenOn=!0;let x=new Zi(t,f,{kind:"police",mode:"chase",ram:this.level>=3,speedF:.85+this.level*.03,target:this.chaseTarget});return x.isCop=!0,this.level>=2&&(f.passengerKind=d),this.cars.push(f),f}return null}spawnRoadblock(t){let e=this.game,i=t.speed||1,n=t.vx/i,s=t.vz/i,o=Math.abs(n)>Math.abs(s),l=xi(t.x),a=xi(t.z);for(let c=2;c<=3;c++){let h=o?l+Math.sign(n)*c:l,u=o?a:a+Math.sign(s)*c;if(h<0||u<0||h>qt||u>qt)continue;let f=Zt(h),d=Zt(u);if(Math.hypot(f-t.x,d-t.z)<110)continue;let g=o?0:Math.PI/2;for(let x of[-3,3]){let p=o?f-Math.sign(n)*10:f+x,m=o?d+x:d-Math.sign(s)*10,_=new qi(e,this.level>=4?"suv":"police",p,m,g+(x>0?.3:-.3),this.level>=4?"#111":void 0);_.isPolice=!0,_.sirenOn=!0,_.roadblock=!0,e.vehicles.push(_);let y=e.npcs.spawn(this.level>=4?"swat":"cop",p-(o?Math.sign(n)*3:0),m-(o?0:Math.sign(s)*3));y.state="attack",y.target=e.player}e.hud.help("Roadblock ahead!",2);return}}update(t){let e=this.game,i=e.player;if(this.flash+=t,i.dead||e.inCutscene)return;this.cars=this.cars.filter(l=>!l.removed&&!l.dead);let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,o=(i.vehicle?i.vehicle.y:i.y)+1.2;if(this.level>0){let l=55+this.level*15,a=!1;for(let h of e.npcs){if(h.dead||h.kind!=="cop"&&h.kind!=="swat")continue;let u=h.vehicle?h.vehicle.x:h.x,f=h.vehicle?h.vehicle.z:h.z,d=Math.hypot(u-n,f-s);if(d<18||d<l&&e.world.lineOfSight(u,(h.vehicle?h.vehicle.y:h.y)+1.5,f,n,o,s)){a=!0;break}}this.heli&&!this.heli.dead&&Math.hypot(this.heli.x-n,this.heli.z-s)<90&&e.world.lineOfSight(this.heli.x,this.heli.y-2,this.heli.z,n,o,s)&&(a=!0),this.seen=a,a?(this.unseenT=0,this.lastSeen={x:n,z:s}):(this.unseenT+=t,this.unseenT>8+this.level*4&&this.clear());let c=[0,1,2,3,4,6][this.level];this.spawnT-=t,this.cars.length<c&&this.spawnT<=0&&(this.spawnT=3.5-this.level*.4,this.spawnCar()),this.level>=4&&!this.heli&&(this.heli=new su(e)),this.roadblockT=(this.roadblockT??12)-t,this.level>=3&&i.vehicle&&i.vehicle.speed>12&&this.roadblockT<=0&&(this.roadblockT=30-this.level*3,this.spawnRoadblock(i.vehicle));for(let h of e.vehicles){if(!h.isPatrol||h.isPolice||h.dead||!(h.driver&&h.driver.npc)||Math.hypot(h.x-n,h.z-s)>160||this.cars.length>=8)continue;h.isPolice=!0,h.sirenOn=!0;let u=new Zi(e,h,{kind:"police",mode:"chase",ram:this.level>=3,speedF:.85,target:this.chaseTarget});u.isCop=!0,this.cars.push(h)}for(let h of this.cars){let u=Math.hypot(h.x-n,h.z-s);if(h.driver&&h.driver.npc&&u<16&&h.speed<4&&(!i.vehicle||i.vehicle.speed<5)){let f=h.driver;if(e.npcs.exitVehicle(f,!1),f.state="attack",f.target=i,h.passengerKind){let d=e.npcs.spawn(h.passengerKind,h.x-Math.cos(h.h)*1.6,h.z+Math.sin(h.h)*1.6);d.state="attack",d.target=i,h.passengerKind=null}}}if(!i.vehicle||i.vehicle.speed<1){let h=!1;for(let u of e.npcs)if((u.kind==="cop"||u.kind==="swat")&&!u.dead&&!u.vehicle&&Math.hypot(u.x-n,u.z-s)<1.6){h=!0;break}h&&(this.level<=1||i.vehicle==null&&i.speed<1.5&&this.level<=2)?(this.arrestT+=t,this.arrestT>(i.vehicle?2:1.2)&&(this.arrestT=0,e.playerDied("busted"))):this.arrestT=Math.max(0,this.arrestT-t)}else this.arrestT=0}this.heli&&(this.level<4&&!this.heli.dead?(this.heli.y+=t*10,this.heli.x+=t*30,this.heli.group.position.set(this.heli.x,this.heli.y,this.heli.z),this.heli.y>140&&(this.heli.remove(),this.heli=null)):this.heli.update(t)==="gone"&&(this.heli=null));for(let l of e.vehicles)l.policeRelease&&l.ai&&l.ai.kind==="police"&&(l.ai.getTarget=()=>({x:e.player.x,z:e.player.z}),l.ai.mode="flee",l.sirenOn=!1)}};function Ty(r){let t=0,e=[],i=[],n=[];for(let o of r){let l=o.attributes.position,a=o.attributes.normal;for(let c=0;c<l.count;c++)e.push(l.getX(c),l.getY(c),l.getZ(c)),i.push(a.getX(c),a.getY(c),a.getZ(c));for(let c=0;c<o.index.count;c++)n.push(o.index.getX(c)+t);t+=l.count}let s=new pe;return s.setAttribute("position",new Xt(e,3)),s.setAttribute("normal",new Xt(i,3)),s.setIndex(n),s}function po(r,t){let e=r.attributes.position;for(let i=0;i<e.count;i++){let n=t(e.getX(i),e.getY(i),e.getZ(i));e.setXYZ(i,n[0],n[1],n[2])}return r.computeVertexNormals(),r}var dn={torso:po(new Pi(.17,.34,4,12),(r,t,e)=>{let i=(t+.34)/.68,n=1.05+.4*Math.min(1,i*1.3);return[r*n,t*.92+.31,e*.72]}),neck:new ee(.055,.06,.12,8).translate(0,-.02,0),head:new Ce(.125,16,12).scale(.95,1.12,1.02).translate(0,.13,.01),nose:new bt(.03,.05,.04).translate(0,.12,.13),hair:Ty([new Ce(.134,14,6,0,Math.PI*2,0,Math.PI*.4).scale(1,1.05,1.08).translate(0,.16,-.012),new Ce(.136,12,6,Math.PI,Math.PI,Math.PI*.3,Math.PI*.36).scale(1,1.08,1.08).translate(0,.14,-.01)]),hairLong:new Pi(.11,.2,3,10).scale(1.15,1,.55).translate(0,.04,-.09),cap:new Ce(.138,14,8,0,Math.PI*2,0,Math.PI*.5).translate(0,.17,0),visor:new bt(.2,.02,.12).translate(0,.18,.15),arm:new Pi(.058,.42,3,8).translate(0,-.27,0),hand:new Ce(.058,8,6).scale(.9,1.2,.75).translate(0,-.55,.01),leg:po(new Pi(.082,.6,3,10),(r,t,e)=>{let i=(t+.38)/.76;return[r*(.78+.32*i),t-.38,e*(.85+.2*i)]}),shoe:new Pi(.06,.13,3,8).rotateX(Math.PI/2).scale(1.15,.85,1).translate(0,-.77,.05),gun:new bt(.06,.13,.3).translate(0,-.58,.12),vest:po(new Pi(.18,.2,4,12),(r,t,e)=>[r*1.45,t+.33,e*.85]),skirt:new ee(.2,.27,.36,12).translate(0,-.1,0)},wd=new Map;function Ay(r){let t=wd.get(r);return t||(t=new De({color:r}),wd.set(r,t)),t}var Ry=["#f1c9a5","#e0ac82","#c68a5e","#8d5a3b","#6b4229","#f6d8bf"],Cy=["#1c1410","#3b2a1e","#6b4a2a","#b08850","#d9c08a","#555","#8a3a22"],Py=["#d94f4f","#4f7fd9","#f2f2f2","#2d2d2d","#5fb36b","#f2c14f","#9b59b6","#e67e22","#1abc9c","#ff7eb3","#7f8c8d"],Iy=["#2c3e50","#34495e","#1f1f1f","#6b5b45","#4a6fa5","#8c7a5b","#3d3d3d"];function gs(){let r=Math.random()<.4;return{skin:ke(Ry),hair:ke(Cy),shirt:ke(Py),pants:ke(Iy),shoes:ke(["#222","#eee","#5a3a28"]),longHair:r,skirt:r&&Math.random()<.4?ke(["#2c3e50","#8e44ad","#c0392b","#f2f2f2","#16a085"]):null}}var Ly=new $t({vertexColors:!0,roughness:.75}),tl=new St;function He(r,t,e=0,i=0,n=0){let s=r.clone();s.translate(e,i,n),tl.set(t);let o=s.attributes.position.count,l=new Float32Array(o*3);for(let a=0;a<o;a++)l[a*3]=tl.r,l[a*3+1]=tl.g,l[a*3+2]=tl.b;return s.setAttribute("color",new Se(l,3)),s}function el(r){let t=0,e=0;for(let h of r)t+=h.attributes.position.count,e+=h.index.count;let i=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),o=new Uint16Array(e),l=0,a=0;for(let h of r){i.set(h.attributes.position.array,l*3),n.set(h.attributes.normal.array,l*3),s.set(h.attributes.color.array,l*3);let u=h.index.array;for(let f=0;f<u.length;f++)o[a+f]=u[f]+l;l+=h.attributes.position.count,a+=u.length}let c=new pe;return c.setAttribute("position",new Se(i,3)),c.setAttribute("normal",new Se(n,3)),c.setAttribute("color",new Se(s,3)),c.setIndex(new Se(o,1)),c.computeBoundingSphere(),c}function il(r){let t=new At(r,Ly);return t.castShadow=!0,t}var ru=new Map;function zy(r,t,e){let i=r+t+e;if(ru.has(i))return ru.get(i);let n=document.createElement("canvas");n.width=256,n.height=128;let s=n.getContext("2d");s.fillStyle=r,s.fillRect(0,0,256,128);let o=64,l=58,a=11+e%2,c=t;for(let f of[-1,1])s.fillStyle="#f4f1ec",s.beginPath(),s.ellipse(o+f*a,l,6.2,4.2,0,0,Math.PI*2),s.fill(),s.fillStyle=["#3b2a1a","#2a4a6a","#3a5a2a","#1a1a1a"][e%4],s.beginPath(),s.arc(o+f*a,l+.4,3.2,0,Math.PI*2),s.fill(),s.fillStyle="#0a0a0a",s.beginPath(),s.arc(o+f*a,l+.4,1.5,0,Math.PI*2),s.fill(),s.strokeStyle=c,s.lineWidth=3.2,s.beginPath(),s.moveTo(o+f*(a-6),l-8+(e%3===0?1:0)),s.lineTo(o+f*(a+6),l-9.5),s.stroke();s.strokeStyle="rgba(0,0,0,0.25)",s.lineWidth=1.5,s.beginPath(),s.moveTo(o,l+2),s.lineTo(o-2,l+12),s.lineTo(o+2,l+13),s.stroke(),s.strokeStyle="#7a3a32",s.lineWidth=2.4,s.beginPath(),e%3===1?s.arc(o,l+16,6,.2,Math.PI-.2):(s.moveTo(o-6,l+20),s.quadraticCurveTo(o,l+22,o+6,l+20)),s.stroke(),e%5===4&&(s.fillStyle=t,s.globalAlpha=.55,s.beginPath(),s.ellipse(o,l+22,14,9,0,0,Math.PI),s.fill(),s.globalAlpha=1);let h=new ci(n);h.colorSpace=Ie;let u=new $t({map:h,roughness:.7});return ru.set(i,u),u}var Dy=new Ce(.125,18,14).scale(.95,1.12,1.02),Li={thigh:po(new Pi(.088,.3,3,10),(r,t,e)=>[r*(.9+.2*(t+.24)/.48),t-.22,e]),shin:po(new Pi(.07,.3,3,10),(r,t,e)=>[r,t-.21,e*(1+.15*(t+.22)/.44)]),shoe:new Pi(.06,.13,3,8).rotateX(Math.PI/2).scale(1.15,.85,1).translate(0,-.42,.05),upper:new Pi(.06,.2,3,8).translate(0,-.15,0),fore:new Pi(.052,.18,3,8).translate(0,-.13,0),hand:new Ce(.056,8,6).scale(.9,1.2,.75).translate(0,-.29,.01),belt:new ee(.205,.205,.06,14).scale(1.12,1,.74).translate(0,.02,0),collar:new Vn(.075,.02,6,12).rotateX(Math.PI/2).translate(0,.62,.01)};function nl(r=gs()){let t=new xe,e=new xe;t.add(e);let i=[He(dn.torso,r.shirt),He(Li.belt,"#2a2420"),He(Li.collar,r.shirt)];r.skirt&&i.push(He(dn.skirt,r.skirt)),r.vest&&i.push(He(dn.vest,r.vest,0,.05,0));let n=il(el(i));n.position.set(0,.86,0),e.add(n);let s=new xe;s.position.set(0,1.48,0),e.add(s);let o=Math.floor(Math.random()*20),l=new At(Dy,zy(r.skin,r.hair,o));l.position.y=.13,l.castShadow=!0,s.add(l);let a=[He(dn.neck,r.skin),He(dn.nose,r.skin),r.cap?He(dn.cap,r.cap):He(dn.hair,r.hair)];r.cap&&a.push(He(dn.visor,r.cap)),r.longHair&&!r.cap&&a.push(He(dn.hairLong,r.hair)),s.add(il(el(a)));let c=r.sleeves||r.skin,h=r.skirt?r.skin:r.pants,u=(E,b,R,A,S,M)=>{let L=new xe;L.position.set(b,R,0),E.add(L),L.add(il(el(A)));let V=new xe;return V.position.y=M,L.add(V),V.add(il(el(S))),[L,V]},[f,d]=u(e,.11,.88,[He(Li.thigh,r.skirt?r.skin:r.pants)],[He(Li.shin,h),He(Li.shoe,r.shoes||"#222")],-.45),[g,x]=u(e,-.11,.88,[He(Li.thigh,r.skirt?r.skin:r.pants)],[He(Li.shin,h),He(Li.shoe,r.shoes||"#222")],-.45),[p,m]=u(e,.29,1.42,[He(Li.upper,r.shirt)],[He(Li.fore,c),He(Li.hand,r.skin)],-.3),[_,y]=u(e,-.29,1.42,[He(Li.upper,r.shirt)],[He(Li.fore,c),He(Li.hand,r.skin)],-.3),v=new At(dn.gun,Ay("#222"));return v.position.y=.3,y.add(v),v.visible=!1,{root:t,body:e,torso:n,headPivot:s,armL:p,armR:_,legL:f,legR:g,kneeL:d,kneeR:x,elbowL:m,elbowR:y,gun:v,phase:Math.random()*6,look:r}}function qn(r,t,e,i={}){let n=Math.min(1,t*12),s=(u,f,d)=>{u.rotation[f]+=(d-u.rotation[f])*n};if(i.dead){r.body.rotation.x=Wn.lerp(r.body.rotation.x,-Math.PI/2,Math.min(1,t*8)),r.body.position.y=Wn.lerp(r.body.position.y,.18,Math.min(1,t*8)),r.legL.rotation.x=.1,r.legR.rotation.x=-.15,r.kneeL.rotation.x=.3,r.kneeR.rotation.x=.1,r.armL.rotation.z=.9,r.armR.rotation.z=-.9,r.armL.rotation.x=r.armR.rotation.x=0,r.elbowL.rotation.x=-.4,r.elbowR.rotation.x=-.2;return}if(r.body.rotation.x=0,r.armL.rotation.z=.06,r.armR.rotation.z=-.06,i.seated){r.body.position.y=0,r.legL.rotation.x=r.legR.rotation.x=-1.45,r.kneeL.rotation.x=r.kneeR.rotation.x=1.4,r.armL.rotation.x=r.armR.rotation.x=-.75,r.elbowL.rotation.x=r.elbowR.rotation.x=-.7;return}let o=Math.min(1,e/6),l=Math.max(0,Math.min(1,(e-3)/4));r.phase+=t*(3+e*1.55);let a=r.phase,c=Math.sin(a),h=c*o*(.75+l*.25);if(s(r.legL,"x",h),s(r.legR,"x",-h),s(r.kneeL,"x",Math.max(0,-Math.sin(a-.9))*(.25+o*.95)+l*.15),s(r.kneeR,"x",Math.max(0,Math.sin(a-.9))*(.25+o*.95)+l*.15),s(r.armL,"x",-h*.75),s(r.armR,"x",h*.75),s(r.elbowL,"x",-.15-l*1.1-Math.max(0,h)*.3),s(r.elbowR,"x",-.15-l*1.1-Math.max(0,-h)*.3),r.body.rotation.x=l*.16,r.body.position.y=Math.abs(Math.sin(a))*.05*o,r.torso.rotation.y=c*.12*o,i.airborne&&(s(r.legL,"x",-.7),s(r.legR,"x",.2),s(r.kneeL,"x",1.2),s(r.kneeR,"x",.6),s(r.armL,"x",-2.4),s(r.armR,"x",-2.4)),i.swim&&(r.legL.rotation.x=h*.5,r.legR.rotation.x=-h*.5,r.armL.rotation.x=-2.6+h,r.armR.rotation.x=-2.6-h,r.elbowL.rotation.x=r.elbowR.rotation.x=-.2),i.punch>0){let u=Math.sin(Math.min(1,i.punch)*Math.PI);r.armR.rotation.x=-Math.PI/2*u,r.elbowR.rotation.x=-1.6*(1-u)}i.aim?(r.armR.rotation.x=-Math.PI/2+(i.aimPitch||0),r.elbowR.rotation.x=0,i.twoHanded?(r.armL.rotation.x=-Math.PI/2+(i.aimPitch||0),r.armL.rotation.y=-.55,r.elbowL.rotation.x=-.25):r.armL.rotation.y=0):r.armL.rotation.y=0,i.handsUp&&(r.armL.rotation.x=r.armR.rotation.x=-Math.PI,r.elbowL.rotation.x=r.elbowR.rotation.x=-.3),r.gun.visible=!!i.gun,r.headPivot.rotation.x=i.headPitch||0}var ky=()=>({skin:gs().skin,hair:"#222",shirt:"#1d3b6e",pants:"#14213d",shoes:"#111",cap:"#14213d",sleeves:"#1d3b6e"}),Uy=()=>({skin:gs().skin,hair:"#222",shirt:"#2b2b2b",pants:"#1f1f1f",shoes:"#111",cap:"#111",vest:"#3a3a3a",sleeves:"#2b2b2b"}),Ny=()=>({...gs(),shirt:ke(["#b3122e","#8e0e22","#d11a3a"]),cap:bi(.5)?"#b3122e":null,pants:"#1f1f1f"}),By=()=>({...gs(),shirt:ke(["#e0821f","#f2f2f2","#c8711a"]),cap:bi(.6)?"#e0821f":null,pants:ke(["#2b3a55","#1f1f1f","#5a5a5a"]),longHair:!1,skirt:null}),Fy=1,ou=class{constructor(t,e,i,n,s){this.id=Fy++,this.npc=!0,this.game=t,this.kind=e;let o=s||(e==="cop"?ky():e==="swat"?Uy():e==="gang"?Ny():gs());this.m=nl(o),t.scene.add(this.m.root),this.x=i,this.z=n,this.y=t.world.groundHeight(i,n),this.h=ut(0,6.28),this.vx=0,this.vz=0,this.vy=0,this.health=e==="swat"?160:e==="cop"?110:e==="gang"?100:80,this.state="wander",this.vehicle=null,this.weapon=e==="cop"?"pistol":e==="swat"?"smg":e==="gang"?bi(.5)?"pistol":"smg":null,this.fireT=ut(.5,1.5),this.dead=!1,this.deadT=0,this.speed=0,this.fleeT=0,this.fleeX=0,this.fleeZ=0,this.persistent=!1,this.hostile=!1,this.brawler=e==="civ"&&bi(.12),this.walkSpeed=ut(1.2,1.8),this.punchT=0,this.punchAnim=0,this.knocked=0,this.radius=.35,this.target=null,this.reactT=0,this.home={x:i,z:n},this.surrender=0,this.initPath()}initPath(){let t=this.game,e=jt(fn(this.x),0,qt-1),i=jt(fn(this.z),0,qt-1);this.bx=e,this.bz=i;let n=0,s=1/0;for(let o=0;o<4;o++){let l=this.cornerPos(o),a=Math.hypot(l.x-this.x,l.z-this.z);a<s&&(s=a,n=o)}this.corner=n,this.cdir=bi(.5)?1:-1,this.goal=this.cornerPos(n)}cornerPos(t,e=this.bx,i=this.bz){let n=ei(e,i),s=2,o=[n.x0+s,n.x1-s,n.x1-s,n.x0+s],l=[n.z0+s,n.z0+s,n.z1-s,n.z1-s];return{x:o[t],z:l[t]}}nextCorner(){if(bi(.25)){let t=this.corner,e=[],i={0:[[-1,0,1],[0,-1,3]],1:[[1,0,0],[0,-1,2]],2:[[1,0,3],[0,1,1]],3:[[-1,0,2],[0,1,0]]};for(let[n,s,o]of i[t]){let l=this.bx+n,a=this.bz+s;l>=0&&a>=0&&l<qt&&a<qt&&e.push([l,a,o])}if(e.length){let[n,s,o]=ke(e);this.bx=n,this.bz=s,this.corner=o,this.goal=this.cornerPos(o);return}}this.corner=(this.corner+this.cdir+4)%4,this.goal=this.cornerPos(this.corner)}damage(t,e,i,n,s){if(!this.dead){if(this.kind==="swat"&&(t*=.7),this.health-=t,this.game.effects.blood(this.x,this.y+1.2,this.z),e==="player"){this.lastAttacker="player";let o=this.game.police;this.kind==="cop"||this.kind==="swat"?o.crime("hurtcop",this.x,this.z):this.kind==="civ"&&o.crime("assault",this.x,this.z)}if(this.health<=0){this.die(e,s);return}this.kind==="civ"?this.brawler&&s==="fist"?(this.state="attack",this.target=e==="player"?this.game.player:null):this.startFlee(i??this.x,n??this.z,12):(this.kind==="gang"||this.kind==="target")&&e==="player"&&(this.hostile=!0,this.state="attack",this.target=this.game.player),this.game.audio&&this.game.audio.hurt(this)}}die(t,e){this.dead=!0,this.state="dead",this.health=0,this.deadT=0,this.vehicle&&this.game.npcs.exitVehicle(this,!1);let i=this.game;i.effects.blood(this.x,this.y+.5,this.z,14),t==="player"&&(this.kind==="cop"||this.kind==="swat"?i.police.crime("killcop",this.x,this.z):this.kind==="civ"&&i.police.crime("kill",this.x,this.z),i.stats.kills++),this.kind==="civ"?i.pickups.spawn("cash",this.x,this.z,Math.floor(ut(5,60))):this.kind==="cop"?i.pickups.spawn("ammo",this.x,this.z,"pistol"):this.kind==="swat"?i.pickups.spawn("ammo",this.x,this.z,"smg"):this.kind==="gang"&&(bi(.5)?i.pickups.spawn("ammo",this.x,this.z,this.weapon||"pistol"):i.pickups.spawn("cash",this.x,this.z,Math.floor(ut(40,150)))),this.onDeath&&this.onDeath(t),i.noise(this.x,this.z,25,"death")}startFlee(t,e,i){this.dead||this.vehicle||this.kind==="civ"&&(this.state="flee",this.fleeX=t,this.fleeZ=e,this.fleeT=i+ut(0,4),bi(.3)&&this.game.audio&&this.game.audio.scream(this))}hearNoise(t,e,i){this.dead||this.vehicle||(this.kind==="civ"?this.state!=="attack"&&this.startFlee(t,e,10):this.kind==="gang"&&i==="shot"&&Math.hypot(t-this.x,e-this.z)<30&&(this.persistent||this.game.player.lastShotNear(this.x,this.z,30))&&(this.hostile=!0,this.state="attack",this.target=this.game.player))}hitByVehicle(t,e){let i=e*7,n=t.vx/(e||1),s=t.vz/(e||1);this.vx=t.vx*.9+ut(-1,1),this.vz=t.vz*.9+ut(-1,1),this.vy=3+e*.25,this.knocked=1.6,this.game.audio&&this.game.audio.thud(this),t.driver==="player"&&(this.lastAttacker="player",this.kind==="civ"&&this.game.police.crime("runover",this.x,this.z),(this.kind==="cop"||this.kind==="swat")&&this.game.police.crime("hurtcop",this.x,this.z)),this.health-=i,this.health<=0?this.die(t.driver==="player"?"player":null,"car"):this.kind==="civ"&&this.startFlee(this.x-n,this.z-s,10)}move(t,e,i,n){let s=this.game,o=s.world,l=Math.hypot(e,i);if(l>.01){let c=e/l*n,h=i/l*n;this.vx+=(c-this.vx)*Math.min(1,t*8),this.vz+=(h-this.vz)*Math.min(1,t*8);let u=Math.atan2(e,i);this.h+=Ii(this.h,u)*Math.min(1,t*10)}else this.vx*=Math.exp(-t*10),this.vz*=Math.exp(-t*10);this.x+=this.vx*t,this.z+=this.vz*t;let a=o.query(this.x,this.z,1);for(let c of a){if(c.maxY<this.y+.5||c.minY>this.y+1.7)continue;let h=Rn(this.x,this.z,this.radius,c);h&&(this.x+=h.nx*h.pen,this.z+=h.nz*h.pen,this.blocked=!0)}this.speed=Math.hypot(this.vx,this.vz)}update(t){let e=this.game,i=e.world,n=e.player;if(this.vehicle){qn(this.m,t,0,{seated:!0,gun:!1});return}if(this.knocked>0){this.knocked-=t,this.vy-=20*t,this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t;let u=i.groundHeight(this.x,this.z,this.y);this.y<=u&&(this.y=u,this.vy=0,this.vx*=.6,this.vz*=.6);for(let f of i.query(this.x,this.z,1)){let d=Rn(this.x,this.z,this.radius,f);d&&f.maxY>this.y&&(this.x+=d.nx*d.pen,this.z+=d.nz*d.pen,this.vx*=-.3,this.vz*=-.3)}this.m.body.rotation.x-=t*9,this.syncModel(),this.knocked<=0&&!this.dead&&(this.m.body.rotation.x=0);return}if(this.dead){this.deadT+=t,qn(this.m,t,0,{dead:!0}),this.y=i.groundHeight(this.x,this.z,this.y),this.syncModel();return}this.reactT-=t,this.punchT-=t,this.punchAnim=Math.max(0,this.punchAnim-t*3);let s=0,o=0,l=0,a=!1,c=Math.hypot(n.x-this.x,n.z-this.z);if(n.vehicle&&c<12&&this.state!=="attack"&&this.kind==="civ"){let u=n.vehicle,f=u.speed;if(f>6){let d=this.x-u.x,g=this.z-u.z,x=(d*u.vx+g*u.vz)/f,p=Math.abs(d*u.vz-g*u.vx)/f;if(x>0&&x<f*1.2&&p<2.5&&this.reactT<=0){this.reactT=1,this.state="flee",this.fleeT=3,this.fleeX=u.x,this.fleeZ=u.z;let m=d*u.vz-g*u.vx>0?1:-1;this.vx=u.vz/f*m*6,this.vz=-u.vx/f*m*6}}}switch((this.kind==="cop"||this.kind==="swat")&&e.police.level>0&&!n.dead?(this.state="attack",this.target=n):(this.kind==="cop"||this.kind==="swat")&&this.state==="attack"&&(this.state="wander",this.initPath()),this.state){case"wander":{let u=this.goal.x-this.x,f=this.goal.z-this.z;if(Math.hypot(u,f)<1.2&&this.nextCorner(),s=u,o=f,l=this.walkSpeed,this.kind==="gang"&&!this.hostile&&c<16&&n.aiming&&!n.vehicle&&(this.hostile=!0,this.state="attack",this.target=n,bi(.5)&&this.game.hud.subtitle(ke(["You lost, homie?","Wrong block, fool!","Point that somewhere else!"]),2.2,"Southside")),this.kind==="gang"&&this.guard){let d=this.home.x-this.x,g=this.home.z-this.z;Math.hypot(d,g)>4?(s=d,o=g,l=1.5):(s=0,o=0,l=0),c<18&&(n.aiming||this.persistent)&&(this.hostile=!0,this.state="attack",this.target=n)}break}case"idle":s=0,o=0;break;case"flee":{if(this.fleeT-=t,s=this.x-this.fleeX,o=this.z-this.fleeZ,this.blocked){let u=s;s=-o,o=u}l=5.2,this.fleeT<=0&&(this.state="wander",this.initPath());break}case"attack":{let u=this.target;if(!u||u.dead){this.state=(this.kind==="civ","wander"),this.initPath();break}let f=u.vehicle?u.vehicle.x:u.x,d=u.vehicle?u.vehicle.z:u.z,g=f-this.x,x=d-this.z,p=Math.hypot(g,x),m=e.police.level,_=this.kind==="cop"||this.kind==="swat",y=p<60&&i.lineOfSight(this.x,this.y+1.5,this.z,f,(u.y||0)+1.2,d);if(_&&m<=1)p>1.3?(s=g,o=x,l=5.5):(s=0,o=0,this.h=Math.atan2(g,x)),a=p<15;else if(!this.weapon)p>1.2?(s=g,o=x,l=5):(this.h=Math.atan2(g,x),this.punchT<=0&&(this.punchT=.8,this.punchAnim=1,u.vehicle||u.damage(8,this),e.audio&&e.audio.punch(this))),p>50&&(this.state="wander",this.initPath());else{let v=this.weapon==="shotgun"?10:28;if(!y||p>v?(s=g,o=x,l=5.5):p<6?(s=-g,o=-x,l=2):(s=0,o=0),y&&p<v+10&&(a=!0,this.h+=Ii(this.h,Math.atan2(g,x))*Math.min(1,t*12),this.fireT-=t,this.fireT<=0)){let E=$e[this.weapon];this.fireT=E.rate*(this.kind==="swat"?2.2:3.5)+ut(.1,.6),this.shootAt(u,f,d,p)}}break}}this.blocked=!1,this.move(t,s,o,l);for(let u of e.vehicles){if(Math.abs(u.x-this.x)>6||Math.abs(u.z-this.z)>6)continue;let f=Oa(this.x,this.z,this.radius,u.x,u.z,u.h,u.spec.wid/2,u.spec.len/2);if(!f)continue;let d=u.speed;if(d>5&&Math.abs(u.y-this.y)<1.5){this.hitByVehicle(u,d);return}this.x+=f.nx*f.pen,this.z+=f.nz*f.pen}let h=i.groundHeight(this.x,this.z,this.y);this.y=h<fi?fi-.9:h,qn(this.m,t,this.speed,{aim:a,gun:!!this.weapon&&a,punch:this.punchAnim,handsUp:this.surrender>0,twoHanded:this.weapon==="smg"||this.weapon==="shotgun"}),this.syncModel()}shootAt(t,e,i,n){let s=this.game,o=$e[this.weapon],l=jt(.6-n/50,.08,.45),a=s.police.level;(this.kind==="cop"||this.kind==="swat")&&(l*=[1,.6,.7,.85,1,1.1][a]||1),t.vehicle&&(l*=.8),t.speed>5&&(l*=.6),s.difficulty&&(l*=s.difficulty);let c=Math.random()<l,h=this.x+Math.sin(this.h)*.5-Math.cos(this.h)*.3,u=this.z+Math.cos(this.h)*.5+Math.sin(this.h)*.3,f=this.y+1.35,d=c?e:e+ut(-2.5,2.5),g=c?i:i+ut(-2.5,2.5),x=(t.y||0)+(c?1.1:ut(.3,2.5));s.effects.tracer(h,f,u,d,x,g),s.effects.flash(h,f,u),s.audio&&s.audio.gunshot(this.weapon,this),c?t.vehicle?(t.vehicle.damage(o.damage*.8),Math.random()<.25&&t.damage(o.damage*.3,this)):t.damage(o.damage*.35,this):s.effects.impact(d,x,g)}syncModel(){this.m.root.position.set(this.x,this.y,this.z),this.m.root.rotation.y=this.h}remove(){this.m.root.parent&&this.m.root.parent.remove(this.m.root),this.removed=!0}},sl=class{constructor(t){this.game=t,this.list=[],this.spawnT=0,this.maxCiv=34}[Symbol.iterator](){return this.list[Symbol.iterator]()}get length(){return this.list.length}add(t){return this.list.push(t),t}spawn(t,e,i,n){return this.add(new ou(this.game,t,e,i,n))}putInVehicle(t,e){t.vehicle=e,e.driver=t,t.state="driving";let i=e.spec;e.model.add(t.m.root),t.m.root.position.set(i.wid*.22,i.hgt>2?.28:Math.min(-.32,i.hgt-1.78),i.len*(i.cabin[1]+.02)),t.m.root.rotation.set(0,0,0)}exitVehicle(t,e){let i=t.vehicle;if(!i)return;i.driver=null,t.vehicle=null,i.model.remove(t.m.root),this.game.scene.add(t.m.root);let n=Math.cos(i.h),s=-Math.sin(i.h);t.x=i.x+n*(i.spec.wid/2+.6),t.z=i.z+s*(i.spec.wid/2+.6),t.y=this.game.world.groundHeight(t.x,t.z,i.y),t.h=i.h,t.state="wander",t.initPath(),e&&t.startFlee(this.game.player.x,this.game.player.z,14),t.syncModel()}update(t){let e=this.game,i=e.player,n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z;this.spawnT-=t;let o=0;for(let l of this.list)l.kind==="civ"&&!l.vehicle&&o++;if(this.spawnT<=0&&o<this.maxCiv){this.spawnT=.15;let l=ut(0,Math.PI*2),a=ut(45,100),c=n+Math.cos(l)*a,h=s+Math.sin(l)*a,u=fn(c),f=fn(h);if(u>=0&&f>=0&&u<qt&&f<qt){let d=ei(u,f),g=Math.floor(ut(0,4)),x,p,m=ut(.1,.9);g===0?(x=d.x0+2+(d.x1-d.x0-4)*m,p=d.z0+2):g===1?(x=d.x0+2+(d.x1-d.x0-4)*m,p=d.z1-2):g===2?(x=d.x0+2,p=d.z0+2+(d.z1-d.z0-4)*m):(x=d.x1-2,p=d.z0+2+(d.z1-d.z0-4)*m);let _=co(u,f);if((_==="hood"||_==="court")&&bi(.35)){let y=this.spawn("gang",x,p,By());y.weapon=bi(.55)?"pistol":null,y.turf=!0}else if(_!=="industrial"||bi(.4)){let y=this.spawn("civ",x,p);_==="industrial"&&bi(.5)&&(y.kind="gang",y.weapon=bi(.5)?"pistol":null)}}}for(let l=this.list.length-1;l>=0;l--){let a=this.list[l];if(a.removed){this.list.splice(l,1);continue}let c=a.vehicle?a.vehicle.x-n:a.x-n,h=a.vehicle?a.vehicle.z-s:a.z-s,u=c*c+h*h,f=u>160*160;if(!a.persistent&&(f&&!a.vehicle||a.dead&&(a.deadT>40||u>90*90))){a.remove(),this.list.splice(l,1);continue}if(a.vehicle&&a.vehicle.removed){a.remove(),this.list.splice(l,1);continue}u>220*220&&!a.persistent||a.update(t)}}noise(t,e,i,n){for(let s of this.list){if(s.dead)continue;Math.hypot(s.x-t,s.z-e)<i&&s.hearNoise(t,e,n)}}};var Oy=new bt(.5,.25,.3),Hy=new bt(.45,.45,.45),Gy=new bt(.6,.6,.6),Vy=(()=>{let r=new bt(.6,.2,.2),t=new bt(.2,.6,.2);return[r,t]})(),mo={cash:new De({color:"#3ecf5a",emissive:"#0d4a1a"}),ammo:new De({color:"#c9a227",emissive:"#3a2a00"}),health:new De({color:"#ff3b3b",emissive:"#550000"}),armor:new De({color:"#3b7bff",emissive:"#001a55"}),weapon:new De({color:"#dddddd",emissive:"#333"}),package:new De({color:"#b07a3a",emissive:"#4a2a00"})},rl=class{constructor(t){this.game=t,this.list=[],this.glowMat=new le({map:t.world.glowTex,transparent:!0,depthWrite:!1,blending:Ze,opacity:.6}),this.glowGeo=new je(1.6,1.6).rotateX(-Math.PI/2)}spawn(t,e,i,n,s={}){let o=this.game,l=new xe,a;if(t==="health"){a=new xe;for(let f of Vy)a.add(new At(f,mo.health))}else t==="cash"?a=new At(Oy,mo.cash):t==="package"?a=new At(Gy,mo.package):a=new At(Hy,mo[t]||mo.weapon);a.position.y=.7,l.add(a);let c=new At(this.glowGeo,this.glowMat);c.position.y=.05,l.add(c);let h=o.world.groundHeight(e,i);l.position.set(e,h,i),o.scene.add(l);let u={type:t,x:e,z:i,y:h,value:n,grp:l,mesh:a,t:ut(0,6),life:s.life??(t==="cash"||t==="ammo"?40:1/0),respawn:s.respawn||0,onTake:s.onTake,blip:s.blip};return this.list.push(u),u}update(t){let e=this.game,i=e.player,n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,o=i.vehicle?i.vehicle.y:i.y;for(let l=this.list.length-1;l>=0;l--){let a=this.list[l];if(a.hiddenT>0){a.hiddenT-=t,a.hiddenT<=0&&(a.grp.visible=!0);continue}if(a.t+=t,a.life-=t,a.mesh.rotation.y=a.t*2,a.mesh.position.y=.7+Math.sin(a.t*3)*.12,a.life<=0){e.scene.remove(a.grp),this.list.splice(l,1);continue}let c=i.vehicle?2.8:1.4;!i.dead&&Math.abs(n-a.x)<c&&Math.abs(s-a.z)<c&&Math.abs(o-a.y)<2.5&&this.take(a)&&(a.respawn?(a.hiddenT=a.respawn,a.grp.visible=!1):(e.scene.remove(a.grp),this.list.splice(l,1)))}}take(t){let e=this.game,i=e.player;switch(t.type){case"cash":return e.addMoney(t.value),e.audio.cash(),e.effects.money(t.x,t.y+.8,t.z),!0;case"health":return i.health>=i.maxHealth?!1:(i.health=i.maxHealth,e.audio.pickup(),e.hud.popup("Health restored"),!0);case"armor":return i.armor>=100?!1:(i.armor=100,e.audio.pickup(),e.hud.popup("Body armor"),!0);case"ammo":{let n=t.value,s=$e[n];return i.owned.has(n)?i.giveWeapon(n,Math.ceil(s.ammoPack/3)):i.giveWeapon(n,Math.ceil(s.ammoPack/2)),e.audio.pickup(),e.hud.popup(`${s.name} ammo`),!0}case"weapon":{let n=$e[t.value];return i.giveWeapon(t.value,n.ammoPack),i.weapon==="fist"&&(i.weapon=t.value),e.audio.pickup(),e.hud.popup(`Picked up: ${n.name}`),!0}case"package":return e.audio.passed(),t.onTake&&t.onTake(),!0}return!1}},ol=class{constructor(t){this.game=t,this.list=[],this.geo=new ee(1,1,1,24,1,!0).translate(0,.5,0),this.ringGeo=new Ta(.85,1,32).rotateX(-Math.PI/2)}add(t,e,i,n={}){let s=this.game,o=n.radius||1.4,l=n.height||2.2,a=new le({color:i,transparent:!0,opacity:.35,side:Ue,depthWrite:!1,blending:Ze}),c=new At(this.geo,a);c.scale.set(o,l,o);let h=new At(this.ringGeo,new le({color:i,transparent:!0,opacity:.8,depthWrite:!1,side:Ue}));h.scale.set(o,1,o),h.position.y=.08;let u=new xe;u.add(c,h);let f=null;if(n.label){let x=document.createElement("canvas");x.width=128,x.height=128;let p=x.getContext("2d");p.fillStyle="rgba(0,0,0,0.6)",p.beginPath(),p.arc(64,64,56,0,6.3),p.fill(),p.fillStyle=i,p.font="bold 72px sans-serif",p.textAlign="center",p.textBaseline="middle",p.fillText(n.label,64,68);let m=new ci(x);m.colorSpace=Ie,f=new xa(new Jr({map:m,depthTest:!0,transparent:!0})),f.scale.set(1.4,1.4,1),f.position.y=l+1,u.add(f)}let d=n.y??s.world.groundHeight(t,e);u.position.set(t,d,e),s.scene.add(u);let g={x:t,z:e,y:d,r:o,grp:u,mat:a,color:i,opts:n,active:!0,t:0,label:f};return this.list.push(g),g}remove(t){if(!t)return;this.game.scene.remove(t.grp),t.active=!1;let e=this.list.indexOf(t);e>=0&&this.list.splice(e,1)}inside(t,e,i,n=0){return t&&t.active&&Math.hypot(t.x-e,t.z-i)<t.r+n}update(t){for(let e of this.list)e.t+=t,e.mat.opacity=.25+Math.sin(e.t*3)*.1,e.label&&(e.label.position.y=(e.opts.height||2.2)+1+Math.sin(e.t*2)*.15)}};var pn=class{constructor(t,e){this.game=t,this.mm=e,this.stage="intro",this.lines=[],this.lineT=0,this.markers=[],this.vehicles=[],this.npcs=[],this.pickups=[],this.blipList=[],this.timeLeft=null,this.t=0}say(t){this.lines.push(...t)}get talking(){return this.lines.length>0||this.lineT>0}marker(t,e,i="#ffd34d",n={}){let s=this.game.markers.add(t,e,i,n);return this.markers.push(s),s}removeMarker(t){this.game.markers.remove(t),this.markers=this.markers.filter(e=>e!==t)}vehicle(t,e,i,n,s){let o=new qi(this.game,t,e,i,n,s);return o.persistent=!0,o.mission=this,this.game.vehicles.push(o),this.vehicles.push(o),o}npc(t,e,i,n){let s=this.game.npcs.spawn(t,e,i,n);return s.persistent=!0,this.npcs.push(s),s}objective(t){this.game.hud.objective(t)}get p(){return this.game.player}get pv(){return this.game.player.vehicle}pos(){let t=this.p;return t.vehicle?{x:t.vehicle.x,z:t.vehicle.z}:{x:t.x,z:t.z}}near(t,e,i){let n=this.pos();return Math.hypot(n.x-t,n.z-e)<i}pass(){this.mm.pass(this)}fail(t){this.mm.fail(this,t)}baseUpdate(t){if(this.t+=t,this.lineT>0)this.lineT-=t;else if(this.lines.length){let[e,i,n]=this.lines.shift(),s=n||Math.max(2.5,i.length*.055);this.game.hud.subtitle(i,s,e),this.lineT=s}return this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0)?(this.fail("You ran out of time"),!1):!0}cleanup(){for(let t of this.markers)this.game.markers.remove(t);for(let t of this.vehicles)t.persistent=!1,t.mission=null,t.blip=null;for(let t of this.npcs)t.persistent=!1,t.blip=null;for(let t of this.pickups){this.game.scene.remove(t.grp);let e=this.game.pickups.list.indexOf(t);e>=0&&this.game.pickups.list.splice(e,1)}this.game.hud.timer(null),this.game.hud.objective(""),this.game.hud.counter("")}blips(){return this.blipList}target(){return null}};var xs=class extends pn{start(){let t=this.game.world.locations;this.say([["Ines","So you're Marco's cousin. Fresh off the ferry and already broke, huh?"],["Ines","I got a buyer who wants a Furia GT. Red one, parked by the hotels on Coral Beach."],["Ines","Bring it back here in one piece. Scratches come out of your cut."]]);let e=ei(10,2);this.car=this.vehicle("sports",e.x1-30,e.z0+10,Math.PI/2,"#d4141e"),this.car.locked=!1,this.garage={x:t.ines.rx,z:t.ines.rz},this.stage="steal",this.objective('Steal the <b style="color:#4da3ff">Furia GT</b> from Coral Beach')}update(t){if(this.car.dead)return this.fail("The car was destroyed");if(this.stage==="steal")this.blipList=[{x:this.car.x,z:this.car.z,color:"#4da3ff",size:9,edge:!0}],this.pv===this.car&&(this.stage="return",this.game.police.setLevel(1),this.game.hud.help("The alarm tripped! Lose the cops or just get the car to Ines."),this.objective(`Take the car to <b style="color:#ffd34d">Ines' Garage</b>`),this.dest=this.marker(this.garage.x,this.garage.z,"#ffd34d",{radius:3.5}));else if(this.stage==="return"&&(this.blipList=[{x:this.garage.x,z:this.garage.z,color:"#ffd34d",size:9,edge:!0}],this.pv!==this.car?(this.blipList.push({x:this.car.x,z:this.car.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">Furia GT</b>')):this.objective(`Take the car to <b style="color:#ffd34d">Ines' Garage</b>`),this.pv===this.car&&this.game.markers.inside(this.dest,this.car.x,this.car.z,1)&&this.car.speed<6)){let e=this.car.health/this.car.maxHealth;this.reward=1e3+Math.round(e*1e3),this.game.player.exitVehicle(!0),this.car.locked=!0,this.say([["Ines",e>.8?"Not a scratch. Maybe you are worth something.":"Looks like you drove it through a car wash made of rocks. Still, it runs."]]),this.pass()}}target(){return this.stage==="steal"?{x:this.car.x,z:this.car.z,color:"#4da3ff"}:{...this.garage,color:"#ffd34d"}}};be(xs,"id","wheels"),be(xs,"title","Wheels Up"),be(xs,"giver","ines"),be(xs,"requires",[]);var vs=class extends pn{start(){this.say([["Ines",'Benny Rocha owes me eight grand and keeps "forgetting".'],["Ines","He hangs out in Northgate Park with a couple of his boys. Remind him."],["Ines","Here, take my old pistol. Try not to shoot yourself."]]),this.p.giveWeapon("pistol",48),this.p.weapon="pistol";let t=ei(5,0),e=(t.x0+t.x1)/2,i=(t.z0+t.z1)/2;this.benny=this.npc("target",e+6,i+6,{skin:"#d9a77a",hair:"#2a1a10",shirt:"#f5d142",pants:"#2b2b2b",shoes:"#fff"}),this.benny.state="idle",this.benny.weapon="pistol",this.benny.health=140,this.guards=[this.npc("gang",e+3,i+9),this.npc("gang",e+9,i+3)];for(let n of this.guards)n.guard=!0,n.home={x:n.x,z:n.z},n.state="wander";this.car=this.vehicle("muscle",e,t.z1+5,Math.PI/2,"#f5d142"),this.stage="find",this.objective('Find <b style="color:#ff4d4d">Benny</b> in Northgate Park'),this.escapeT=0}update(t){let e=this.benny;if(e.dead)return this.say([["Ines","Benny's not going to forget again. Good work."]]),this.reward=3e3,this.pass();let i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z;this.blipList=[{x:i,z:n,color:"#ff4d4d",size:9,edge:!0}];for(let s of this.guards)s.dead||this.blipList.push({x:s.x,z:s.z,color:"#ff8080",size:5});if(this.stage==="find"){if(this.near(i,n,28)||e.health<140){this.stage="flee",this.say([["Benny","Ines sent you? Tell her she can wait! Boys, handle this!"]]);for(let s of this.guards)s.hostile=!0,s.state="attack",s.target=this.p;e.state="runToCar",this.objective('Take out <b style="color:#ff4d4d">Benny</b>')}}else if(this.stage==="flee"){if(!e.vehicle&&e.state==="runToCar"&&!this.car.dead&&this.car.driver==null){let o=this.car.x-e.x,l=this.car.z-e.z;e.state="idle",e.move(t,o,l,5.5),e.state="runToCar",Math.hypot(o,l)<3&&(this.game.npcs.putInVehicle(e,this.car),new Zi(this.game,this.car,{mode:"flee",speedF:.75,target:()=>this.pos()}),this.game.hud.help("He's getting away! Wreck his car or shoot him out of it."))}else!e.vehicle&&e.state==="runToCar"&&(e.state="attack",e.hostile=!0,e.target=this.p);if(e.vehicle&&(e.vehicle.health<e.vehicle.maxHealth*.4||e.vehicle.sinking)&&(this.game.npcs.exitVehicle(e,!1),e.state="attack",e.hostile=!0,e.target=this.p),Math.hypot(i-this.pos().x,n-this.pos().z)>320){if(this.escapeT+=t,this.game.hud.help("Benny is getting away!",1),this.escapeT>8)return this.fail("Benny got away")}else this.escapeT=0}}target(){let t=this.benny;return{x:t.vehicle?t.vehicle.x:t.x,z:t.vehicle?t.vehicle.z:t.z,color:"#ff4d4d"}}};be(vs,"id","collections"),be(vs,"title","Collections"),be(vs,"giver","ines"),be(vs,"requires",["wheels"]);var ys=class extends pn{start(){let t=this.game.world.locations;this.say([["Dex","Ines says you can drive. Let's find out."],["Dex","Van's out front. Package goes up to the observatory on top of Vista Heights."],["Dex","Cops are already watching this place. Don't you dare lead them to the drop."]]),this.van=this.vehicle("van",t.dex.rx,t.dex.rz+10,0,"#e8e8e8"),this.drop=this.game.world.observatory?{...this.game.world.observatory}:{x:Zt(0)+2,z:Zt(0)-22},this.stage="getin",this.objective('Get in the <b style="color:#4da3ff">van</b>')}update(t){if(this.van.dead)return this.fail("The van was destroyed");if(this.stage==="getin")this.blipList=[{x:this.van.x,z:this.van.z,color:"#4da3ff",size:9,edge:!0}],this.pv===this.van&&(this.stage="drive",this.game.police.setLevel(2),this.timeLeft=240,this.dest=this.marker(this.drop.x,this.drop.z,"#ffd34d",{radius:4}),this.game.hud.help("Police are on you! Lose your wanted level before reaching the drop."));else if(this.stage==="drive"){let e=this.game.police.level>0;if(this.blipList=[{x:this.drop.x,z:this.drop.z,color:"#ffd34d",size:9,edge:!0}],this.pv!==this.van?(this.blipList.push({x:this.van.x,z:this.van.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">van</b>')):this.objective(e?'<b style="color:#ff6060">Lose the cops</b>, then go to the <b style="color:#ffd34d">drop</b>':'Deliver the package to the <b style="color:#ffd34d">drop</b>'),this.pv===this.van&&this.game.markers.inside(this.dest,this.van.x,this.van.z,1.5)){if(e){this.game.hud.help("Not with the cops on your tail!",2);return}this.van.speed<6&&(this.reward=4e3+Math.max(0,Math.round(this.timeLeft*5)),this.say([["Dex","Clean drop. You're hired."]]),this.pass())}}}target(){return this.stage==="getin"?{x:this.van.x,z:this.van.z,color:"#4da3ff"}:{...this.drop,color:"#ffd34d"}}};be(ys,"id","package"),be(ys,"title","Hot Package"),be(ys,"giver","dex"),be(ys,"requires",["wheels"]);var _s=class extends pn{start(){this.say([["Dex","Rich kids run a street race through downtown on the weekends."],["Dex","I put your name down. Win, and the purse is yours. I brought you something fast."]]);let t=[[4,3],[8,3],[8,6],[10,6],[10,9],[6,9],[6,7],[3,7],[3,4],[4,3]];this.cps=t.map(([n,s])=>({x:Zt(n),z:Zt(s)}));let e=Zt(4)-60,i=Zt(3);this.startPos={x:e,z:i},this.stage="goto",this.startMarker=this.marker(e,i+2,"#ffd34d",{radius:5}),this.myCar=this.vehicle("sports",e-30,i+5,Math.PI/2,"#20e3ff"),this.objective('Go to the <b style="color:#ffd34d">race start</b>')}setupRace(){let t=this.game;this.removeMarker(this.startMarker);let e=this.pv;e.x=this.startPos.x,e.z=this.startPos.z+2.5,e.h=Math.PI/2,e.vx=e.vz=0,e.spin=0,this.racers=[],[["sports","#ff2e88"],["muscle","#ffe03a"],["sports","#9d4dff"]].forEach(([n,s],o)=>{let l=[-2.5,2.5,-2.5][o],a=o===2||o===1?-8:0,c=this.vehicle(n,this.startPos.x+a,this.startPos.z+l-0,Math.PI/2,s);o===0&&(c.z=this.startPos.z-2.5),c.health=c.maxHealth=c.maxHealth*2;let h=this.npc("civ",c.x,c.z);h.health=400,t.npcs.putInVehicle(h,c);let u={v:c,cp:0,done:!1};new Zi(t,c,{mode:"goto",speedF:[.86,.82,.8][o],avoid:!1,target:()=>this.cps[Math.min(u.cp,this.cps.length-1)]}),c.ai.frozen=!0,this.racers.push(u)}),this.myCp=0,this.count=4,this.stage="countdown",this.objective("Get ready...")}update(t){let e=this.game;if(this.stage==="goto"){if(this.blipList=[{x:this.startPos.x,z:this.startPos.z,color:"#ffd34d",size:9,edge:!0}],this.myCar.dead||this.blipList.push({x:this.myCar.x,z:this.myCar.z,color:"#4da3ff",size:7}),this.pv&&this.game.markers.inside(this.startMarker,this.pv.x,this.pv.z,2)){if(this.pv.spec.maxSpeed<50){e.hud.help("You need something faster. Grab the car Dex left nearby.",2);return}this.setupRace()}else this.pv?this.objective('Go to the <b style="color:#ffd34d">race start</b>'):this.objective('Get a fast car and go to the <b style="color:#ffd34d">race start</b>');return}if(this.stage==="countdown"){let i=Math.ceil(this.count);this.count-=t;let n=Math.ceil(this.count);this.pv&&(this.pv.vx=this.pv.vz=0);for(let s of this.racers)s.v.ctl.throttle=0,s.v.vx=s.v.vz=0;if(n!==i&&n>0&&n<4&&(e.hud.msg(String(n),"",.9,"#fff"),e.audio.beep()),this.count<=0){e.hud.msg("GO!","",1,"#3dff8a"),e.audio.checkpoint(),this.stage="race";for(let s of this.racers)s.v.ai.frozen=!1;this.cpMarker=this.marker(this.cps[0].x,this.cps[0].z,"#ffd34d",{radius:8,height:4}),this.raceT=0}return}if(this.stage==="race"){if(this.raceT+=t,!this.pv||this.pv.dead){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in a car!",1),this.offT>15)return this.fail("You abandoned the race")}else this.offT=0;for(let a of this.racers){if(a.done||a.v.dead)continue;let c=this.cps[a.cp];Math.hypot(a.v.x-c.x,a.v.z-c.z)<14&&(a.cp++,a.cp>=this.cps.length&&(a.done=!0,a.finishT=this.raceT,a.v.ai.frozen=!0))}let i=this.cps[this.myCp],n=this.pos();if(Math.hypot(n.x-i.x,n.z-i.z)<10){if(this.myCp++,e.audio.checkpoint(),this.removeMarker(this.cpMarker),this.myCp>=this.cps.length){let c=this.racers.filter(h=>h.done).length;return c===0?(this.reward=5e3,e.hud.subtitle("First place! The purse is yours.",3),this.pass()):this.fail(`You finished ${["1st","2nd","3rd","4th"][c]}`)}let a=this.cps[this.myCp];this.cpMarker=this.marker(a.x,a.z,"#ffd34d",{radius:8,height:4})}let s=this.myCp*1e4-Math.hypot(n.x-i.x,n.z-i.z),o=1;for(let a of this.racers){let c=this.cps[Math.min(a.cp,this.cps.length-1)];(a.done?1e9:a.cp*1e4-Math.hypot(a.v.x-c.x,a.v.z-c.z))>s&&o++}e.hud.counter(`POS <b>${o}/4</b> &nbsp; CP <b>${this.myCp}/${this.cps.length}</b>`),this.objective("Win the race!"),this.blipList=[{x:i.x,z:i.z,color:"#ffd34d",size:9,edge:!0}];let l=this.cps[this.myCp+1];l&&this.blipList.push({x:l.x,z:l.z,color:"#ffd34d",size:5});for(let a of this.racers)this.blipList.push({x:a.v.x,z:a.v.z,color:"#4da3ff",size:6})}}target(){return this.stage==="goto"?{...this.startPos,color:"#ffd34d"}:this.stage==="race"?{...this.cps[this.myCp],color:"#ffd34d"}:null}};be(_s,"id","race"),be(_s,"title","Street Race"),be(_s,"giver","dex"),be(_s,"requires",["package"]);var Ms=class extends pn{start(){this.say([["Dex","The Red Tide crew jacked one of my trucks. It's sitting in their container yard down south."],["Dex","Get it back and drive it to Ines. Take this, you'll need more than a pistol."]]),this.p.giveWeapon("smg",150),this.p.weapon="smg";let t=ei(11,11),e=(t.x0+t.x1)/2,i=t.z1+5;this.truck=this.vehicle("truck",e,i,Math.PI/2,"#3d6b9b"),this.gang=[];for(let n=0;n<7;n++){let s=this.npc("gang",e-14+n*4.5+ut(-1,1),i+(n%2?-4:4));s.guard=!0,s.home={x:s.x,z:s.z},s.weapon=n%3===0?"smg":"pistol",s.state="wander",this.gang.push(s)}this.stage="yard",this.objective('Steal the <b style="color:#4da3ff">truck</b> from the Red Tide yard'),this.L=this.game.world.locations}update(t){let e=this.game;if(this.truck.dead)return this.fail("The truck was destroyed");let i=this.gang.filter(n=>!n.dead);if(this.blipList=i.map(n=>({x:n.x,z:n.z,color:"#ff4d4d",size:5})),this.stage==="yard"){if(this.blipList.push({x:this.truck.x,z:this.truck.z,color:"#4da3ff",size:9,edge:!0}),this.near(this.truck.x,this.truck.z,35))for(let n of i)n.hostile=!0,n.state!=="attack"&&(n.state="attack",n.target=this.p);if(this.pv===this.truck){this.stage="deliver",this.dest=this.marker(this.L.ines.rx,this.L.ines.rz,"#ffd34d",{radius:4.5}),this.say([["Dex","They'll come after you. Keep moving!"]]);for(let n=0;n<2;n++){let s=this.vehicle(ke(["muscle","suv"]),Zt(10)+6,Zt(9+n)+20,0,"#8e0e22"),o=this.npc("gang",s.x,s.z);o.weapon="smg",e.npcs.putInVehicle(o,s),new Zi(e,s,{mode:"chase",ram:!0,speedF:.8,target:()=>{let l=this.game.player.vehicle;return l?{x:l.x,z:l.z,vx:l.vx,vz:l.vz,veh:!0}:{x:this.p.x,z:this.p.z}}}),s.gangChaser=!0}}}else if(this.stage==="deliver"){this.blipList.push({x:this.L.ines.rx,z:this.L.ines.rz,color:"#ffd34d",size:9,edge:!0});for(let n of this.vehicles)if(n.gangChaser&&!n.dead&&(this.blipList.push({x:n.x,z:n.z,color:"#ff4d4d",size:7}),n.driver&&n.driver.npc&&!this.pv&&Math.hypot(n.x-this.p.x,n.z-this.p.z)<20&&n.speed<5)){let s=n.driver;e.npcs.exitVehicle(s,!1),s.hostile=!0,s.state="attack",s.target=this.p}this.pv!==this.truck?(this.blipList.push({x:this.truck.x,z:this.truck.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">truck</b>')):this.objective(`Deliver the truck to <b style="color:#ffd34d">Ines' Garage</b>`),this.pv===this.truck&&e.markers.inside(this.dest,this.truck.x,this.truck.z,2)&&this.truck.speed<6&&(this.reward=7e3,this.say([["Ines","Dex's truck, in my garage? You two are getting along. Good."]]),this.pass())}}target(){return this.stage==="yard"?{x:this.truck.x,z:this.truck.z,color:"#4da3ff"}:{x:this.L.ines.rx,z:this.L.ines.rz,color:"#ffd34d"}}};be(Ms,"id","docks"),be(Ms,"title","Red Tide"),be(Ms,"giver","dex"),be(Ms,"requires",["package"]);var bs=class extends pn{start(){this.say([["Ines","This is the big one. Every night an armored truck moves casino money across downtown."],["Ines","We hit it, we split it, and you're on a boat out of Port Solano before sunrise."],["Ines","There's a rocket launcher in the trunk. Strongbox trucks don't stop for anything else."]]),this.p.giveWeapon("rpg",4);let t=this.game;this.truck=this.vehicle("armored",Zt(6)-6,Zt(4)+20,0,"#4a5560");let e=this.npc("swat",this.truck.x,this.truck.z);t.npcs.putInVehicle(e,this.truck);let i=[[6,8],[9,8],[9,3],[3,3],[3,8],[6,8]];this.route=i.map(([s,o])=>({x:Zt(s),z:Zt(o)})),this.ri=0,new Zi(t,this.truck,{mode:"goto",speedF:.55,avoid:!0,target:()=>this.route[this.ri%this.route.length]}),this.escort=this.vehicle("police",this.truck.x,this.truck.z-14,0);let n=this.npc("cop",this.escort.x,this.escort.z);t.npcs.putInVehicle(n,this.escort),new Zi(t,this.escort,{mode:"chase",speedF:.6,target:()=>({x:this.truck.x,z:this.truck.z,vx:this.truck.vx,vz:this.truck.vz})}),this.stage="hit",this.objective('Stop the <b style="color:#ff4d4d">armored truck</b>'),this.boat={x:628,z:420}}update(t){let e=this.game;if(this.stage==="hit"){let i=this.truck;if(Math.hypot(i.x-this.route[this.ri%this.route.length].x,i.z-this.route[this.ri%this.route.length].z)<12&&this.ri++,this.blipList=[{x:i.x,z:i.z,color:"#ff4d4d",size:10,edge:!0}],i.health<i.maxHealth*.45||i.dead){if(i.driver&&i.driver.npc){let o=i.driver;e.npcs.exitVehicle(o,!1),o.state="attack",o.target=this.p}i.ai=null,i.ctl.throttle=0,i.ctl.handbrake=1,this.stage="loot",e.hud.help("The truck doors are open. Grab the cash!");let n=i.x-Math.sin(i.h)*5,s=i.z-Math.cos(i.h)*5;this.cash=e.pickups.spawn("package",n,s,0,{onTake:()=>{this.looted=!0}}),this.pickups.push(this.cash),this.cashPos={x:n,z:s},this.objective('Grab the <b style="color:#3dff8a">cash</b>'),e.police.setLevel(3)}}else this.stage==="loot"?(this.blipList=[{x:this.cashPos.x,z:this.cashPos.z,color:"#3dff8a",size:9,edge:!0}],this.looted&&(this.pickups=[],e.police.setLevel(4),this.stage="escape",this.say([["Ines","That's the whole city coming for you now. Get to the boat at the end of the south pier!"]]),this.dest=this.marker(this.boat.x,this.boat.z,"#3dff8a",{radius:4,y:.4}),this.boatModel=this.game.makeBoat(this.boat.x+10,this.boat.z))):this.stage==="escape"&&(this.objective('Escape to the <b style="color:#3dff8a">boat</b> at the south pier'),this.blipList=[{x:this.boat.x,z:this.boat.z,color:"#3dff8a",size:10,edge:!0}],this.near(this.boat.x,this.boat.z,5)&&(this.reward=5e4,e.police.clear(),this.pass(),e.finale()))}target(){return this.stage==="hit"?{x:this.truck.x,z:this.truck.z,color:"#ff4d4d"}:this.stage==="loot"?{...this.cashPos,color:"#3dff8a"}:{...this.boat,color:"#3dff8a"}}};be(bs,"id","finale"),be(bs,"title","Solano Heat"),be(bs,"giver","ines"),be(bs,"requires",["collections","race","docks"]);var xr=class extends pn{start(){this.fares=0,this.earned=0,this.newFare(),this.game.hud.help("Pick up the passenger, then drive them to their stop. Press <b>T</b> to quit.")}newFare(){let t=this.game,e=this.pos(),i,n;for(let s=0;s<30;s++){let o=Math.floor(ut(0,12)),l=Math.floor(ut(0,12)),a=ei(o,l);i=(a.x0+a.x1)/2,n=a.z1-2;let c=Math.hypot(i-e.x,n-e.z);if(c>80&&c<260)break}this.ped=this.npc("civ",i,n),this.ped.state="idle",this.pickupPos={x:i,z:n+6},this.stage="pickup",this.objective('Pick up the <b style="color:#4da3ff">passenger</b>')}update(t){let e=this.game,i=this.pv;if(!i||i.type!=="taxi"){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in your taxi!",1),this.offT>12)return this.end()}else this.offT=0;if(e.input.hit("KeyT"))return this.end();if(this.stage==="pickup"){if(this.ped.dead)return this.cleanupPed(),this.newFare();if(this.blipList=[{x:this.ped.x,z:this.ped.z,color:"#4da3ff",size:9,edge:!0}],i&&Math.hypot(i.x-this.ped.x,i.z-this.ped.z)<9&&i.speed<2.5){this.ped.remove();let n=this.pos(),s,o;for(let a=0;a<30;a++){let c=Math.floor(ut(0,12)),h=Math.floor(ut(0,12));s=Zt(c)+6,o=Zt(h)+40;let u=Math.hypot(s-n.x,o-n.z);if(u>200&&u<600)break}this.dropPos={x:s,z:o};let l=Math.hypot(s-n.x,o-n.z);this.fareValue=Math.round(60+l*.9),this.timeLeft=25+l/11,this.dest=this.marker(s,o,"#ffd34d",{radius:4}),this.stage="drop",e.hud.subtitle(ke(["Take me downtown, and step on it.","Coral Beach please. I have a reservation.","Just drive. Fast.","The meter better be honest, pal.","Follow that... no, just go."]),3,"Passenger")}}else if(this.stage==="drop"&&(this.blipList=[{x:this.dropPos.x,z:this.dropPos.z,color:"#ffd34d",size:9,edge:!0}],this.objective(`Drive the passenger to the <b style="color:#ffd34d">destination</b> &nbsp; fare ${Ye(this.fareValue)}`),i&&e.markers.inside(this.dest,i.x,i.z,1.5)&&i.speed<4)){let n=Math.round(Math.max(0,this.timeLeft)*4);e.addMoney(this.fareValue+n),e.audio.cash(),this.fares++,this.earned+=this.fareValue+n,e.hud.popup(`Fare ${Ye(this.fareValue)} + tip ${Ye(n)}`),this.removeMarker(this.dest),this.timeLeft=null,e.hud.timer(null),e.hud.counter(`FARES <b>${this.fares}</b> &nbsp; EARNED <b>${Ye(this.earned)}</b>`),this.fares%5===0&&(e.addMoney(500),e.hud.msg("5 FARES IN A ROW","+$500 bonus",2.5)),this.newFare()}}baseUpdate(t){return this.t+=t,this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0&&(this.game.hud.help("The passenger got out. Too slow!",3),this.removeMarker(this.dest),this.timeLeft=null,this.game.hud.timer(null),this.newFare())),!0}cleanupPed(){this.ped&&!this.ped.removed&&(this.ped.persistent=!1)}end(){this.game.hud.msg("TAXI SHIFT OVER",`${this.fares} fares, ${Ye(this.earned)}`,3,"#ffd34d"),this.mm.endSide(this)}target(){return this.stage==="pickup"?{x:this.ped.x,z:this.ped.z,color:"#4da3ff"}:this.dropPos?{...this.dropPos,color:"#ffd34d"}:null}};be(xr,"id","taxi"),be(xr,"title","Taxi Driver"),be(xr,"side",!0);var vr=class extends pn{start(){this.level=0,this.earned=0,this.game.hud.help("Take down the suspects before they escape. Press <b>T</b> to quit."),this.next()}next(){let t=this.game;this.level++;let e=this.pos(),i=0,n=0;for(let l=0;l<40;l++){let a=Math.floor(ut(0,13)),c=Math.floor(ut(0,13));i=Zt(a),n=Zt(c);let h=Math.hypot(i-e.x,n-e.z);if(h>120&&h<260)break}this.car=this.vehicle(ke(["muscle","sedan","suv","sports"]),i,n,ut(0,6.28),"#2b2b2b"),this.crooks=[];let s=Math.min(3,1+Math.floor(this.level/2)),o=this.npc("gang",i,n);o.weapon="pistol",t.npcs.putInVehicle(o,this.car),this.crooks.push(o),this.extra=s-1,new Zi(t,this.car,{mode:"flee",speedF:.65+Math.min(.25,this.level*.03),target:()=>this.pos()}),this.timeLeft=120,this.bailed=!1,this.objective(`Level ${this.level}: take down the <b style="color:#ff4d4d">suspects</b>`)}update(t){let e=this.game,i=this.pv;if(e.input.hit("KeyT"))return this.end();if(!i||i.type!=="police"){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in a police car!",1),this.offT>15)return this.end()}else this.offT=0;if(!this.bailed&&(this.car.health<this.car.maxHealth*.35||this.car.sinking||this.car.dead)){this.bailed=!0;for(let s=0;s<this.extra;s++){let o=this.npc("gang",this.car.x-Math.cos(this.car.h)*2,this.car.z+Math.sin(this.car.h)*2+s);o.weapon="smg",this.crooks.push(o)}for(let s of this.crooks)s.vehicle&&e.npcs.exitVehicle(s,!1),s.hostile=!0,s.state="attack",s.target=this.p}let n=this.crooks.filter(s=>!s.dead);if(this.blipList=this.bailed?n.map(s=>({x:s.x,z:s.z,color:"#ff4d4d",size:7,edge:!0})):[{x:this.car.x,z:this.car.z,color:"#ff4d4d",size:9,edge:!0}],!n.length){let s=250*this.level;e.addMoney(s),e.audio.cash(),this.earned+=s,e.hud.popup(`Suspects down +${Ye(s)}`),e.hud.counter(`VIGILANTE LVL <b>${this.level}</b> &nbsp; EARNED <b>${Ye(this.earned)}</b>`);for(let o of this.vehicles)o.persistent=!1;for(let o of this.crooks)o.persistent=!1;this.vehicles=[],this.npcs=[],this.next();return}if(!this.bailed&&Math.hypot(this.car.x-this.pos().x,this.car.z-this.pos().z)>420)return this.escape()}baseUpdate(t){return this.t+=t,this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0)?(this.escape(),!1):!0}escape(){this.game.hud.help("The suspects got away.",3),this.end()}end(){this.game.hud.msg("VIGILANTE OVER",`Reached level ${this.level}, earned ${Ye(this.earned)}`,3,"#4d8dff"),this.mm.endSide(this)}target(){let t=this.bailed?this.crooks.find(e=>!e.dead):null;return t?{x:t.x,z:t.z,color:"#ff4d4d"}:{x:this.car.x,z:this.car.z,color:"#ff4d4d"}}};be(vr,"id","vigilante"),be(vr,"title","Vigilante"),be(vr,"side",!0);var al=[xs,vs,ys,_s,Ms,bs],ll=class{constructor(t){this.game=t,this.active=null,this.completed=new Set,this.giverMarkers={},this.cooldown=0}available(t){return al.filter(e=>e.giver===t&&!this.completed.has(e.id)&&e.requires.every(i=>this.completed.has(i)))}refreshGivers(){let t=this.game.world.locations;for(let e of["ines","dex"]){let i=!this.active&&this.available(e).length>0;i&&!this.giverMarkers[e]?this.giverMarkers[e]=this.game.markers.add(t[e].x,t[e].z,"#ffb000",{label:e==="ines"?"I":"D",radius:1.3}):!i&&this.giverMarkers[e]&&(this.game.markers.remove(this.giverMarkers[e]),this.giverMarkers[e]=null)}}start(t){let e=this.game,i=new t(e,this);i.id=t.id,i.title=t.title,i.side=!!t.side,this.active=i,this.refreshGivers(),i.side||e.hud.msg(t.title.toUpperCase(),"",3,"#fff"),i.start()}pass(t){let e=this.game,i=t.reward||0;this.completed.add(t.id),e.addMoney(i),e.audio.passed(),e.hud.msg("JOB COMPLETE",`${Ye(i)}`,4,"#ffd34d"),e.stats.missions=this.completed.size,this.finish(t),e.save(),setTimeout(()=>{let n=al.filter(s=>!this.completed.has(s.id)&&s.requires.every(o=>this.completed.has(o)));n.length&&e.hud.help(`New job${n.length>1?"s":""} available: ${n.map(s=>`<b>${s.title}</b> (${s.giver==="ines"?"Ines":"Dex"})`).join(", ")}`,7)},5e3)}fail(t,e){let i=this.game;i.audio.failed(),i.hud.msg("JOB FAILED",e||"",4,"#ff4d4d"),this.finish(t)}endSide(t){this.finish(t)}finish(t){let e=t.lines;if(t.cleanup(),this.active=null,this.cooldown=4,this.refreshGivers(),e&&e.length){let i=0;for(let[n,s]of e)setTimeout(()=>this.game.hud.subtitle(s,3.5,n),i),i+=3600}}abort(t){this.active&&(this.active.side?this.endSide(this.active):this.fail(this.active,t))}update(t){let e=this.game,i=e.player;if(this.cooldown-=t,this.active){this.active.baseUpdate(t)!==!1&&this.active&&this.active.update(t);return}if(!(this.cooldown>0||i.dead)){for(let n of["ines","dex"]){let s=this.giverMarkers[n];if(s&&!i.vehicle&&e.markers.inside(s,i.x,i.z)){if(e.police.level>0){e.hud.help("Lose your wanted level first.",2);continue}let o=this.available(n)[0];o&&this.start(o);return}}i.vehicle&&i.vehicle.type==="taxi"&&e.input.hit("KeyT")&&this.start(xr),i.vehicle&&i.vehicle.type==="police"&&e.input.hit("KeyT")&&(e.police.level>0?e.hud.help("Lose your wanted level first.",2):this.start(vr))}}target(){return this.active?this.active.target():null}blips(){return this.active?this.active.blips():[]}};var hl=class{constructor(t){this.game=t,this.m=nl({skin:"#b97a50",hair:"#1a120d",shirt:"#f2f2f2",pants:"#34507a",shoes:"#eeeeee",sleeves:"#b97a50"}),t.scene.add(this.m.root),this.x=0,this.z=0,this.y=.15,this.h=0,this.vx=0,this.vz=0,this.vy=0,this.health=100,this.maxHealth=100,this.armor=0,this.dead=!1,this.deathT=0,this.vehicle=null,this.owned=new Set(["fist"]),this.ammo={},this.clip={},this.weapon="fist",this.fireT=0,this.reloadT=0,this.aiming=!1,this.speed=0,this.grounded=!0,this.swimming=!1,this.punchAnim=0,this.knocked=0,this.enterT=0,this.enterTarget=null,this.lastShot={x:0,z:0,t:-99},this.stamina=1,this.radius=.35,this.player=!0}giveWeapon(t,e){this.owned.add(t),this.ammo[t]=(this.ammo[t]||0)+e,this.clip[t]==null&&(this.clip[t]=0),this.autoReload(t)}autoReload(t){let e=$e[t];if(!e.clip)return;let i=e.clip-this.clip[t],n=Math.min(i,this.ammo[t]||0);this.clip[t]+=n,this.ammo[t]-=n}totalAmmo(t){return(this.ammo[t]||0)+(this.clip[t]||0)}cycleWeapon(t){let e=iu.filter(n=>this.owned.has(n)&&(n==="fist"||this.totalAmmo(n)>0)),i=e.indexOf(this.weapon);i=(i+t+e.length)%e.length,this.weapon=e[i],this.reloadT=0,this.game.hud.weaponChanged()}lastShotNear(t,e,i){return this.game.time-this.lastShot.t<3&&Math.hypot(this.lastShot.x-t,this.lastShot.z-e)<i}damage(t,e){if(!(this.dead||this.game.godMode)){if(this.armor>0){let i=Math.min(this.armor,t*.75);this.armor-=i,t-=i}this.health-=t,this.game.hud.flashDamage(),e&&e.x!=null&&this.game.hud.damageFrom(e.x,e.z),this.health<=0&&(this.health=0,this.game.playerDied("wasted"))}}get aimDir(){return this.game.rig.dir}update(t,e){let i=this.game;if(this.dead){this.deathT+=t,this.vehicle&&this.exitVehicle(!0),qn(this.m,t,0,{dead:!0}),this.syncModel();return}this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0&&this.autoReload(this.weapon)),e.wheel&&this.cycleWeapon(e.wheel>0?1:-1),e.hit("KeyE")&&this.cycleWeapon(1),e.hit("KeyQ")&&this.cycleWeapon(-1);for(let n=1;n<=7;n++)if(e.hit("Digit"+n)){let s=iu[n-1];this.owned.has(s)&&(s==="fist"||this.totalAmmo(s)>0)&&(this.weapon=s,this.reloadT=0,i.hud.weaponChanged())}e.hit("KeyR")&&!this.vehicle&&this.reload(),this.vehicle?this.updateVehicle(t,e):this.updateOnFoot(t,e)}reload(){let t=$e[this.weapon];!t.clip||this.reloadT>0||this.clip[this.weapon]>=t.clip||!(this.ammo[this.weapon]>0)||(this.reloadT=t.reload,this.game.audio.reload())}findEnterableVehicle(){let t=null,e=4.5;for(let i of this.game.vehicles){if(i.dead||i.removed||i.locked)continue;let n=Math.hypot(i.x-this.x,i.z-this.z)-i.spec.len*.3;n<e&&Math.abs(i.y-this.y)<2&&(e=n,t=i)}return t}enterVehicle(t){let e=this.game;if(t.driver&&t.driver.npc){let n=t.driver;e.npcs.exitVehicle(n,!0),e.audio.punch(this),n.kind==="cop"||t.type==="police"?e.police.crime("copcar",t.x,t.z):e.police.crime("carjack",t.x,t.z),n.brawler&&(n.state="attack",n.target=this)}else t.type==="police"&&e.police.crime("stealcop",t.x,t.z);this.vehicle=t,t.driver="player",t.ai&&(t.ai=null);let i=t.spec;t.model.add(this.m.root),t.seat?this.m.root.position.set(t.seat[0],t.seat[1],t.seat[2]):this.m.root.position.set(i.wid*.22,i.hgt>2?.28:Math.min(-.32,i.hgt-1.78),i.len*(i.cabin[1]+.02)),this.m.root.rotation.set(0,0,0),qn(this.m,.016,0,{seated:!0}),this.aiming=!1,e.hud.vehicleName(i.name),e.audio.enterCar(),e.onEnterVehicle&&e.onEnterVehicle(t),e.rig&&(e.rig.idle=2)}exitVehicle(t=!1){let e=this.vehicle;if(!e)return;let i=this.game,n=e.speed>12;e.driver=null,e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=n?0:1,e.model.remove(this.m.root),i.scene.add(this.m.root),this.vehicle=null;let s=Math.cos(e.h),o=-Math.sin(e.h),l=1,a=e.spec.wid/2+.7,c=u=>{let f=e.x+s*a*u,d=e.z+o*a*u;return i.world.query(f,d,.4).every(g=>!Rn(f,d,.4,g)||g.maxY<e.y+.5)?{x:f,z:d}:null},h=c(1)||(l=-1,c(-1))||{x:e.x,z:e.z};h||(h={x:e.x,z:e.z}),this.x=h.x,this.z=h.z,this.y=Math.max(e.y,i.world.groundHeight(this.x,this.z,e.y)),this.h=e.h,this.vx=n?e.vx*.5:0,this.vz=n?e.vz*.5:0,this.vy=0,e.isAircraft&&!e.grounded?(this.x=e.x,this.z=e.z,this.y=e.y-2,this.vx=e.vx*.4,this.vz=e.vz*.4,this.vy=0,this.grounded=!1,i.hud.help("Bailed out! Your parachute opens automatically.",3)):n&&!t&&(this.knocked=1,this.damage(Math.min(30,e.speed*.8))),i.onExitVehicle&&i.onExitVehicle(e)}updateVehicle(t,e){let i=this.vehicle,n=this.game;if(i.dead&&i.exploded){this.exitVehicle(!0);return}if(i.sinking>1.2){this.exitVehicle(!0);return}if(i.isAircraft){let l=e.down("ShiftLeft")||e.down("ShiftRight")||e.joy.run?1:0,a=e.down("Space")?1:0;if(i.spec.kind==="heli"?(i.ctl.pitch=e.axisY(),i.ctl.roll=e.axisX(),i.ctl.lift=l-a):(i.ctl.pitch=-e.axisY(),i.ctl.roll=e.axisX(),i.ctl.throttle=l-a),e.hit("KeyR")&&n.audio.nextStation(),e.hit("KeyF")){this.exitVehicle();return}this.x=i.x,this.z=i.z,this.y=i.y,this.speed=i.speed;return}let s=e.axisY();if(i.ctl.throttle=s,i.ctl.steer=-e.axisX(),i.ctl.handbrake=e.down("Space")?1:0,e.hit("KeyH")&&n.audio.horn(i),e.hit("KeyR")&&n.audio.nextStation(),e.hit("KeyF")&&i.speed<30){this.exitVehicle();return}i.type==="police"&&e.hit("KeyG")&&(i.sirenOn=!i.sirenOn),this.x=i.x,this.z=i.z,this.y=i.y,this.speed=i.speed;let o=$e[this.weapon];this.aiming=e.aim()&&!o.melee&&!o.thrown&&this.weapon!=="rpg",this.aiming&&e.fire()&&this.tryFire(e)}updateOnFoot(t,e){let i=this.game,n=i.world;if(e.hit("KeyF")){let A=this.findEnterableVehicle();if(A){this.enterVehicle(A);return}}let s=$e[this.weapon];this.aiming=!this.swimming&&e.aim()&&!s.melee;let o=e.axisX(),l=e.axisY(),a=i.rig.yaw,c=Math.sin(a),h=Math.cos(a),u=-Math.cos(a),f=Math.sin(a),d=c*l+u*o,g=h*l+f*o,x=Math.hypot(d,g);x>1&&(d/=x,g/=x);let p=(e.down("ShiftLeft")||e.down("ShiftRight")||e.joy.run)&&this.stamina>.05,m=this.swimming?2.6:this.aiming?2.4:p?7.8:4.6;p&&x>.1&&!this.swimming?this.stamina=Math.max(0,this.stamina-t*.12):this.stamina=Math.min(1,this.stamina+t*.2),this.knocked>0&&(this.knocked-=t,m=0);let _=d*m,y=g*m,v=this.grounded||this.swimming?12:2;this.vx+=(_-this.vx)*Math.min(1,t*v),this.vz+=(y-this.vz)*Math.min(1,t*v),this.aiming||e.fire()&&!s.melee?this.h+=Ii(this.h,a)*Math.min(1,t*18):x>.1&&(this.h+=Ii(this.h,Math.atan2(d,g))*Math.min(1,t*12)),e.hit("Space")&&this.grounded&&!this.swimming&&(this.vy=6.2,this.grounded=!1),this.vy-=20*t;let E=this.y-n.groundHeight(this.x,this.z,this.y);!this.chute&&!this.grounded&&this.vy<-9&&E>14&&(this.chute=new At(new Ce(3.2,16,8,0,Math.PI*2,0,Math.PI*.42),new $t({color:"#ff6a1a",side:Ue,roughness:.7})),this.chute.position.y=6,this.chute.scale.y=.55,this.m.root.add(this.chute),i.audio.swing()),this.chute&&(this.vy=Math.max(this.vy,-4.5),this.vx+=(d*9-this.vx)*Math.min(1,t*1.5),this.vz+=(g*9-this.vz)*Math.min(1,t*1.5),(E<.4||this.swimming)&&(this.m.root.remove(this.chute),this.chute=null)),this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t;for(let A of n.query(this.x,this.z,1)){if(A.minY>this.y+1.7)continue;if(A.maxY<this.y+.3){this.x>A.minX-.2&&this.x<A.maxX+.2&&this.z>A.minZ-.2&&this.z<A.maxZ+.2&&this.y<A.maxY+.05&&this.vy<=0&&(this.y=A.maxY,this.vy=0,this.grounded=!0,this.standingOn=A);continue}let S=Rn(this.x,this.z,this.radius,A);if(S){if(A.type==="container"&&A.maxY-this.y<1.2&&this.vy>0)continue;this.x+=S.nx*S.pen,this.z+=S.nz*S.pen}}for(let A of i.vehicles){if(Math.abs(A.x-this.x)>6||Math.abs(A.z-this.z)>6)continue;let S=Oa(this.x,this.z,this.radius,A.x,A.z,A.h,A.spec.wid/2,A.spec.len/2);if(!S)continue;let M=A.y+A.spec.hgt;if(this.y>M-.4){this.vy<=0&&(this.y=M,this.vy=0,this.grounded=!0,this.x+=A.vx*t,this.z+=A.vz*t);continue}let L=A.speed;L>6&&A.driver!==null&&this.knocked<=0&&(this.damage(L*2.5,A.driver==="player"?null:A.driver),this.vx=A.vx*.8,this.vz=A.vz*.8,this.vy=3+L*.15,this.knocked=1.2,i.audio.thud(this)),this.x+=S.nx*S.pen,this.z+=S.nz*S.pen}let b=n.groundHeight(this.x,this.z,this.y);n.isWater(this.x,this.z)&&b<fi&&this.y<fi-.8?(this.swimming=!0,this.y=fi-.9,this.vy=0,this.grounded=!1,this.aiming=!1):(this.swimming=!1,this.y<=b?(this.vy<-13&&this.damage((-this.vy-13)*8),this.y=b,this.vy=0,this.grounded=!0):this.y>b+.05&&this.vy<-.5&&(this.grounded=this.grounded&&this.y-b<.1)),this.speed=Math.hypot(this.vx,this.vz),!this.swimming&&this.knocked<=0&&(s.auto?e.fire():e.fireHit())&&this.tryFire(e),this.punchAnim=Math.max(0,this.punchAnim-t*3.5),qn(this.m,t,this.speed,{aim:this.aiming||this.fireT>-.4&&!s.melee,aimPitch:-i.rig.pitch*.8,gun:!s.melee&&!s.thrown,punch:this.punchAnim,airborne:!this.grounded&&!this.swimming&&this.vy>1,swim:this.swimming,twoHanded:s.twoHanded}),this.syncModel()}tryFire(t){let e=this.game,i=this.weapon,n=$e[i];if(this.fireT>0||this.reloadT>0)return;if(n.melee){this.punch();return}if(n.clip){if(this.clip[i]<=0){this.ammo[i]>0?this.reload():(e.audio.click(),this.fireT=.3,this.totalAmmo(i)<=0&&this.cycleWeapon(1));return}this.clip[i]--}this.fireT=n.rate;let s=e.camera,o=this.aimDir.clone(),l=this.vehicle?Math.atan2(o.x,o.z):this.h,a=(this.vehicle?this.vehicle.x:this.x)+Math.sin(l)*.6-Math.cos(l)*.3,c=(this.vehicle?this.vehicle.z:this.z)+Math.cos(l)*.6+Math.sin(l)*.3,h=(this.vehicle?this.vehicle.y+this.vehicle.spec.hgt*.8:this.y)+(this.vehicle?0:1.4),u=s.position.x,f=s.position.y,d=s.position.z,g=Math.max(0,(a-u)*o.x+(h-f)*o.y+(c-d)*o.z),x=u+o.x*g,p=f+o.y*g,m=d+o.z*g,_=this.findAssistTarget(x,p,m,o,t&&e.input.isTouch?.12:.045);if(_&&(o=_),e.effects.flash(a,h,c),e.audio.gunshot(i,null),this.lastShot={x:this.x,z:this.z,t:e.time},e.noise(this.x,this.z,70,"shot"),e.police.crime("shoot",this.x,this.z),e.stats.shots++,e.camShake(i==="shotgun"||i==="rpg"?.25:.06),n.projectile==="rocket"){let v=Za(e,x,p,m,o.x,o.y,o.z,n.range,this.vehicle),E=v.x-a,b=v.y-h,R=v.z-c,A=Math.hypot(E,b,R)||1;e.projectiles.rocket(a+E/A,h+b/A,c+R/A,E/A,b/A,R/A,"player");return}if(n.thrown){e.projectiles.grenade(a,h+.2,c,o.x*15+this.vx,o.y*15+5,o.z*15+this.vz,"player"),this.totalAmmo(i)<=0&&this.cycleWeapon(1);return}let y=n.pellets||1;for(let v=0;v<y;v++){let E=n.spread*(this.aiming?.6:1)*(this.speed>3?1.6:1),b=o.x+ut(-E,E),R=o.y+ut(-E,E),A=o.z+ut(-E,E),S=Math.hypot(b,R,A),M=Za(e,x,p,m,b/S,R/S,A/S,n.range,this.vehicle);v<3&&e.effects.tracer(a,h,c,M.x,M.y,M.z),this.applyHit(M,n,b/S,A/S)}n.clip&&this.clip[i]<=0&&this.ammo[i]>0&&this.reload()}findAssistTarget(t,e,i,n,s){let o=this.game,l=null,a=s;for(let c of o.npcs){if(c.dead||c.removed)continue;let h=c.vehicle?c.vehicle.x:c.x,u=c.vehicle?c.vehicle.z:c.z,f=(c.vehicle?c.vehicle.y:c.y)+1.15,d=h-t,g=f-e,x=u-i,p=Math.hypot(d,g,x);if(p>60||p<.5)continue;let m=(d*n.x+g*n.y+x*n.z)/p,_=Math.acos(jt(m,-1,1)),y=c.kind==="civ"?.6:1;_<a*y&&o.world.lineOfSight(t,e,i,h,f,u)&&(a=_,l=new k(d/p,g/p,x/p))}return l}applyHit(t,e,i,n){let s=this.game;if(t.type==="npc"){let o=t.n;if(o.dead){s.effects.blood(t.x,t.y,t.z,3);return}let l=e.damage*(t.head?2.5:1);o.damage(l,"player",this.x,this.z,this.weapon),o.dead||(o.vx+=i*1.5,o.vz+=n*1.5)}else t.type==="vehicle"?(t.v.lastAttacker="player",t.v.damage(e.damage*1.2,"player"),s.effects.sparks(t.x,t.y,t.z,3),t.v.type==="police"&&s.police.crime("copcar",t.v.x,t.v.z),t.v.driver&&t.v.driver.npc&&Math.random()<.15&&t.v.driver.damage(e.damage*.8,"player",this.x,this.z,this.weapon)):t.type==="heli"?(t.heli.damage(e.damage),s.effects.sparks(t.x,t.y,t.z,4)):t.type==="world"&&s.effects.impact(t.x,t.y,t.z)}punch(){let t=this.game;this.fireT=$e.fist.rate,this.punchAnim=1,t.audio.swing();let e=Math.sin(this.h),i=Math.cos(this.h);for(let n of t.npcs){if(n.dead||n.vehicle)continue;let s=n.x-this.x,o=n.z-this.z,l=Math.hypot(s,o);if(l<1.8&&(s*e+o*i)/(l||1)>.4){n.damage($e.fist.damage,"player",this.x,this.z,"fist"),n.vx+=e*4,n.vz+=i*4,t.audio.punch(this);break}}}syncModel(){this.vehicle||(this.m.root.position.set(this.x,this.y,this.z),this.m.root.rotation.y=this.h)}};var cl=class{constructor(t,e){this.cam=t,this.game=e,this.yaw=0,this.pitch=.22,this.dist=5,this.curDist=5,this.idle=0,this.shake=0,this.target=new k,this.dir=new k(0,0,1),this.fov=70,this.sens=1,this.invert=!1,this.lookBack=!1}update(t,e){let i=this.game,n=i.player,s=this.cam,o=.0024*this.sens;Math.abs(e.dx)+Math.abs(e.dy)>0?this.idle=0:this.idle+=t,this.yaw-=e.dx*o,this.pitch+=e.dy*o*(this.invert?-1:1);let a=70,c=0,h=n.vehicle;if(h&&h.isAircraft){if(this.pitch=jt(this.pitch,-.8,1.2),this.target.set(h.x,h.y+h.spec.hgt*.8,h.z),this.dist=9+h.spec.len*.9,this.idle>.6){let B=h.v>3?Math.atan2(h.vx,h.vz):h.h;this.yaw+=Ii(this.yaw,h.grounded?h.h:B)*Math.min(1,t*2.5);let X=h.grounded?.18:jt(.16-h.pitch*.6,-.5,.9);this.pitch+=(X-this.pitch)*Math.min(1,t*2)}a=68+jt(h.v-30,0,80)*.15}else if(h){this.pitch=jt(this.pitch,-.15,1.1),this.target.set(h.x,h.y+Math.max(1.6,h.spec.hgt+.3),h.z),this.dist=5.5+h.spec.len*.75;let B=h.speed;if(this.idle>1&&B>2){let X=h.forwardSpeed<-1?h.h+Math.PI:h.h,tt=Math.atan2(h.vx,h.vz),K=h.forwardSpeed<-1?X:tt;this.yaw+=Ii(this.yaw,K)*Math.min(1,t*2.5),this.pitch+=(.2-this.pitch)*Math.min(1,t*1.5)}a=70+jt(B-15,0,40)*.35,n.aiming&&(a=60)}else{this.pitch=jt(this.pitch,-.9,1.25);let B=n.swimming?.6:1.55;this.target.set(n.x,n.y+B,n.z),n.aiming?(this.dist=2.4,c=.75,a=55):this.dist=4.6,n.dead&&(this.dist=7,this.yaw+=t*.3)}this.fov+=(a-this.fov)*Math.min(1,t*6),Math.abs(s.fov-this.fov)>.05&&(s.fov=this.fov,s.updateProjectionMatrix());let u=Math.cos(this.pitch),f=Math.sin(this.pitch),d=Math.sin(this.yaw)*u,g=Math.cos(this.yaw)*u;this.dir.set(d,-f,g).normalize();let x=-Math.cos(this.yaw),p=Math.sin(this.yaw),m=this.target.x+x*c,_=this.target.z+p*c,y=this.target.y,v=this.dist,E=-this.dir.x,b=-this.dir.y,R=-this.dir.z,A=i.world.raycast(m,y,_,E,b,R,v+.3,!0);A&&(v=Math.max(.6,A.t-.35)),v<this.curDist?this.curDist=v:this.curDist+=(v-this.curDist)*Math.min(1,t*4);let S=m+E*this.curDist,M=y+b*this.curDist,L=_+R*this.curDist,V=i.world.groundHeight(S,L,M);if(M<V+.4&&(M=V+.4),this.shake>0){this.shake=Math.max(0,this.shake-t*1.5);let B=this.shake;S+=(Math.random()-.5)*B,M+=(Math.random()-.5)*B,L+=(Math.random()-.5)*B}s.position.set(S,M,L),s.lookAt(S+this.dir.x,M+this.dir.y,L+this.dir.z)}};var Ed=18,ul={green:new St("#2dff6a"),yellow:new St("#ffc21a"),red:new St("#ff2a2a")},fl=class{constructor(t){this.game=t;let e=(qt+1)*(qt+1),i=new ee(.1,.12,5,6).translate(0,2.5+$,0),n=new bt(.55,.9,.55).translate(0,5.2+$,0),s=new bt(.62,.28,.62);this.poles=new Xe(i,new De({color:"#2b2f33"}),e),this.boxes=new Xe(n,new De({color:"#1b1d20"}),e);let o=new le({color:"#ffffff"});this.lampX=new Xe(s,o,e),this.lampZ=new Xe(s,o,e),this.nodes=[];let l=new ue,a=0;for(let c=0;c<=qt;c++)for(let h=0;h<=qt;h++){let u=Zt(c)+Fe(c)/2+.7,f=Zt(h)+Fe(h)/2+.7,d=te(u,f);l.makeTranslation(u,d,f),this.poles.setMatrixAt(a,l),this.boxes.setMatrixAt(a,l),l.makeTranslation(u,5.45+$+d,f),this.lampX.setMatrixAt(a,l),l.makeTranslation(u,4.95+$+d,f),this.lampZ.setMatrixAt(a,l),this.lampX.setColorAt(a,ul.red),this.lampZ.setColorAt(a,ul.red),t.world.addCollider({minX:u-.15,maxX:u+.15,minZ:f-.15,maxZ:f+.15,maxY:5.5+d,type:"pole"}),this.nodes.push({i:c,j:h,k:a}),a++}this.poles.castShadow=!0,t.scene.add(this.poles,this.boxes,this.lampX,this.lampZ),this.t=0}phase(t,e){let i=(t*7+e*13)%Ed;return(this.game.time+i)%Ed}state(t,e,i){let n=this.phase(t,e);return i==="x"?n<7.5?"green":n<9?"yellow":"red":n<9?"red":n<16.5?"green":"yellow"}update(t){if(this.t-=t,!(this.t>0)){this.t=.25;for(let e of this.nodes)this.lampX.setColorAt(e.k,ul[this.state(e.i,e.j,"x")]),this.lampZ.setColorAt(e.k,ul[this.state(e.i,e.j,"z")]);this.lampX.instanceColor.needsUpdate=!0,this.lampZ.instanceColor.needsUpdate=!0}}};var dl=class{constructor(t){this.game=t,this.rain=0,this.target=0,this.nextChange=ut(150,300),this.count=t.quality==="high"?2600:1200;let e=new Float32Array(this.count*6);this.offsets=new Float32Array(this.count*3);for(let n=0;n<this.count;n++)this.offsets[n*3]=ut(-40,40),this.offsets[n*3+1]=ut(0,30),this.offsets[n*3+2]=ut(-40,40);let i=new pe;i.setAttribute("position",new Se(e,3).setUsage(cr)),this.mat=new hs({color:"#aac4e0",transparent:!0,opacity:0,depthWrite:!1}),this.lines=new or(i,this.mat),this.lines.frustumCulled=!1,this.lines.visible=!1,t.scene.add(this.lines)}setRain(t){this.target=t,this.rain=t}update(t){let e=this.game;this.nextChange-=t,this.nextChange<=0&&(this.target=Math.random()<.35?ut(.5,1):0,this.nextChange=this.target>0?ut(90,200):ut(180,400),this.target>0&&e.started&&e.hud.popup("Rain rolling in")),this.rain+=jt(this.target-this.rain,-t*.08,t*.08);let i=this.rain;if(this.lines.visible=i>.02,this.mat.opacity=i*.45,this.lines.visible){let o=e.camera.position,l=this.lines.geometry.attributes.position.array,a=26*t,c=Math.floor(this.count*i);for(let h=0;h<this.count;h++){let u=h*3;this.offsets[u+1]-=a,this.offsets[u+1]<-6&&(this.offsets[u+1]+=36);let f=o.x+this.offsets[u],d=o.y+this.offsets[u+1],g=o.z+this.offsets[u+2],x=h*6;h<c?(l[x]=f,l[x+1]=d,l[x+2]=g,l[x+3]=f+.08,l[x+4]=d+.9,l[x+5]=g+.05):l.fill(0,x,x+6)}this.lines.geometry.attributes.position.needsUpdate=!0}let n=e.scene.fog,s=e.quality==="high";n.near=(s?260:160)*(1-i*.65),n.far=(s?950:600)*(1-i*.6),e.audio.setRain&&e.audio.setRain(i)}};var Ad={skylark:{name:"Skylark",kind:"plane",len:8.2,wid:11,hgt:2.6,mass:1100,thrust:15,drag:.0036,stall:21,rotate:25,pitchRate:.7,rollRate:1.9,health:700,seat:[0,.35,1],color:"#f4f4f4",trim:"#d4141e"},vortex:{name:"Vortex Jet",kind:"plane",len:13,wid:9,hgt:3.4,mass:9e3,thrust:44,drag:.0017,stall:40,rotate:50,pitchRate:1.1,rollRate:3.2,health:1e3,seat:[0,.65,2.4],color:"#4a525c",trim:"#ff7a1a"},albatross:{name:"Albatross Cargo",kind:"plane",len:30,wid:34,hgt:9,mass:4e4,thrust:17,drag:.0012,stall:46,rotate:58,pitchRate:.38,rollRate:.8,health:3200,seat:[.6,1.6,12.5],color:"#f2f2f2",trim:"#1d4f9a"},hornet:{name:"Hornet Heli",kind:"heli",len:11,wid:2.4,hgt:3.3,mass:2500,health:900,seat:[.45,-.1,1.5],color:"#1f2a44",trim:"#ffd23d"}},Td=r=>new Yi({color:r,metalness:.5,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),Je={glass:new Yi({color:"#0b1218",metalness:.3,roughness:.03,envMapIntensity:1.8}),dark:new $t({color:"#1c1d1f",roughness:.6,metalness:.3}),metal:new $t({color:"#b8bcc0",metalness:1,roughness:.3}),tire:new $t({color:"#141414",roughness:.9}),glow:new le({color:new St(3,1.4,.4),transparent:!0,opacity:.9,blending:Ze,depthWrite:!1}),red:new le({color:new St(3,.1,.1)}),green:new le({color:new St(.1,3,.2)}),burnt:new $t({color:"#141414",roughness:1})};function pl(r,t=18){let e=new eo(r.map(([i,n])=>new ht(i,n)),t);return e.rotateX(Math.PI/2),e.computeVertexNormals(),e}function Wy(r,t){let e=new cs(r.map(([n,s])=>new ht(n,s))),i=new ar(e,{depth:t,bevelEnabled:!0,bevelThickness:t*.3,bevelSize:t*.4,bevelSegments:1});return i.rotateX(Math.PI/2),i}function Xy(r){let t=Ad[r],e=new xe,i=new xe;e.add(i);let n=Td(t.color),s=Td(t.trim),o={body:i,paintMeshes:[],spinners:[],burner:null,rotor:null,tailRotor:null,wheels:[]},l=(h,u,f=0,d=0,g=0,x=i)=>{let p=new At(h,u);return p.position.set(f,d,g),p.castShadow=!0,x.add(p),(u===n||u===s)&&o.paintMeshes.push(p),p},a=(h,u,f,d)=>{l(new ee(.06,.06,d,6),Je.metal,h,-d/2,u),l(new ee(f,f,f*.8,12).rotateZ(Math.PI/2),Je.tire,h,-d,u)};if(r==="skylark"){let h=t.len;l(pl([[.02,-h/2],[.22,-h/2+.4],[.42,-1.2],[.62,.6],[.66,1.8],[.55,h/2-.7],[.32,h/2-.15],[.02,h/2]]),n,0,.9,0),l(new Ce(.6,16,10).scale(.95,.75,1.9),Je.glass,0,1.3,1),l(new bt(11,.16,1.55),n,0,1.62,.9),l(new bt(1.2,.17,1.56),s,5,1.62,.9),l(new bt(1.2,.17,1.56),s,-5,1.62,.9),l(new bt(.1,1.5,1.2),s,0,1.8,-h/2+.8),l(new bt(3.6,.1,.9),n,0,1.05,-h/2+.7),l(new bt(1.36,.08,h*.7),s,0,.95,.3).scale.set(1,1,1);let u=new xe;u.position.set(0,.9,h/2+.05),i.add(u),l(new Xi(.25,.5,12).rotateX(Math.PI/2),Je.metal,0,0,.1,u),l(new bt(.16,2.1,.06),Je.dark,0,0,0,u),o.spinners.push(u),a(1.1,1.4,.28,.6),a(-1.1,1.4,.28,.6),a(0,-h/2+.9,.18,.4);for(let f of i.children)f.position.y+=.15}else if(r==="vortex"){let h=t.len;l(pl([[.05,-h/2],[.7,-h/2+.4],[.85,-2.5],[.9,.5],[.78,3],[.45,5],[.04,h/2]]),n,0,1.4,0),l(new Ce(.55,16,10).scale(.9,.8,2.4),Je.glass,0,2.05,2.4),l(Wy([[-.6,2.2],[-4.5,-3.4],[-4.5,-4.6],[4.5,-4.6],[4.5,-3.4],[.6,2.2]],.16),n,0,1.3,0);for(let u of[-1,1]){let f=l(new bt(.12,2,1.8),s,u*1,2.6,-h/2+1.4);f.rotation.z=u*.35}l(new bt(4.2,.1,1.1),n,0,1.4,-h/2+.8),l(new ee(.5,.45,1,14).rotateX(Math.PI/2),Je.dark,0,1.4,-h/2-.1),o.burner=l(new Xi(.45,3,12).rotateX(-Math.PI/2),Je.glow,0,1.4,-h/2-1.9),a(1.3,-1,.32,.9),a(-1.3,-1,.32,.9),a(0,3.5,.24,.9);for(let u of i.children)u.position.y+=.25}else if(r==="albatross"){let h=t.len;l(pl([[.1,-h/2],[1.1,-h/2+2],[2.2,-7],[2.4,0],[2.3,9],[1.6,h/2-1.5],[.4,h/2]],20),n,0,3.6,0),l(new bt(2.2,.7,1.2),Je.glass,0,4.9,h/2-2.2),l(new bt(34,.5,4.2),n,0,5.6,1.5);for(let u of[-11,-5.5,5.5,11]){l(new ee(.75,.6,3.6,14).rotateX(Math.PI/2),n,u,5,2.6);let f=new xe;f.position.set(u,5,4.5),i.add(f),l(new bt(.22,3.6,.08),Je.dark,0,0,0,f),o.spinners.push(f)}l(new bt(.3,6.5,4.2),s,0,8.2,-h/2+2.5),l(new bt(11,.3,2.8),s,0,11.3,-h/2+2.2),l(new bt(4.9,.3,h*.86),s,0,3,0),a(2.2,0,.6,1.6),a(-2.2,0,.6,1.6),a(2.2,-2,.6,1.6),a(-2.2,-2,.6,1.6),a(0,h/2-4,.45,1.6);for(let u of i.children)u.position.y+=.5}else{l(pl([[.1,-2.2],[.9,-1.8],[1.15,-.2],[1.1,1.2],[.8,2.2],[.1,2.6]]),n,0,1.5,0),l(new Ce(1.05,16,10,0,Math.PI*2,0,Math.PI*.6).scale(.95,.85,1.25),Je.glass,0,1.55,1.25).rotation.x=Math.PI/2.2,l(new ee(.22,.35,5.5,10).rotateX(Math.PI/2),n,0,1.75,-4.4),l(new bt(.12,1.5,.9),s,0,2.3,-7),l(new bt(1.8,.1,.6),s,0,1.8,-6.6),l(new bt(2.3,.12,2.6),s,0,1,0),l(new ee(.18,.25,.6,10),Je.dark,0,2.85,0);for(let f of[-.85,.85]){l(new ee(.06,.06,3.6,6).rotateX(Math.PI/2),Je.metal,f,.05,.2);for(let d of[-.8,1])l(new ee(.05,.05,.75,6),Je.metal,f,.4,d)}let h=new xe;h.position.set(0,3.15,0),i.add(h),l(new bt(10.5,.07,.35),Je.dark,0,0,0,h),l(new bt(.35,.07,10.5),Je.dark,0,0,0,h),o.rotor=h;let u=new xe;u.position.set(.18,2.3,-7),i.add(u),l(new bt(.05,1.6,.18),Je.dark,0,0,0,u),o.tailRotor=u}let c=t.wid/2;if(t.kind==="plane"){let h=r==="albatross"?6.1:r==="skylark"?1.77:1.6;l(new Ce(.12,6,4),Je.red,-c+.1,h,r==="vortex"?-4.4:.9),l(new Ce(.12,6,4),Je.green,c-.1,h,r==="vortex"?-4.4:.9)}return{group:e,parts:o}}var Yy=9e4,go=class{constructor(t,e,i,n,s){this.id=Yy++,this.game=t,this.type=e,this.isAircraft=!0,this.spec=Ad[e];let{group:o,parts:l}=Xy(e);this.model=o,this.parts=l,t.scene.add(o),this.x=i,this.z=n,this.h=s,this.y=t.world.groundHeight(i,n),this.vx=this.vy=this.vz=0,this.v=0,this.pitch=0,this.roll=0,this.thr=0,this.spin=0,this.forwardSpeed=0,this.lateralSpeed=0,this.steerAngle=0,this.ctl={throttle:0,pitch:0,roll:0,lift:0,steer:0,handbrake:0},this.health=this.spec.health,this.maxHealth=this.spec.health,this.driver=null,this.dead=!1,this.persistent=!0,this.grounded=!0,this.sinking=0,this.airTime=0,this.radius=Math.max(this.spec.len,this.spec.wid)/2,this.rotorSpin=0,this.burnTimer=-1,this.seat=this.spec.seat,this.parts.tails=[],this.syncModel(0)}get speed(){return Math.hypot(this.vx,this.vz)}get altitude(){return this.y-this.game.world.groundHeight(this.x,this.z,this.y)}circles(){let t=Math.min(1.6,this.spec.wid/2),e=Math.sin(this.h),i=Math.cos(this.h),n=this.spec.len*.3;return[{x:this.x+e*n,z:this.z+i*n,r:t,ox:e*n,oz:i*n},{x:this.x-e*n,z:this.z-i*n,r:t,ox:-e*n,oz:-i*n}]}damage(t,e){this.dead||(this.health-=t,e==="player"&&(this.lastAttacker="player"),this.health<=0&&(this.health=0,this.burnTimer=this.grounded?3:.01))}onImpact(t){this.damage(t*t*.5),t>8&&this.game.effects.sparks(this.x,this.y+1,this.z,10)}explode(){if(!this.exploded){this.dead=!0,this.exploded=!0,this.health=0;for(let t of this.parts.paintMeshes)t.material=Je.burnt;this.parts.burner&&(this.parts.burner.visible=!1),this.game.explosion(this.x,this.y+1,this.z,this.spec.kind==="heli"?9:Math.min(14,6+this.spec.len*.25),300,this.lastAttacker||null,this),this.v=0,this.vx*=.3,this.vz*=.3}}crash(){this.damage(this.maxHealth*2),this.explode()}update(t){let e=this.game.world,i=this.dead||!this.driver?{throttle:-1,pitch:0,roll:0,lift:-1}:this.ctl,n=e.groundHeight(this.x,this.z,this.y),s=this.y<=n+.06;if(this.grounded=s,this.burnTimer>=0&&!this.exploded&&(this.burnTimer-=t,this.game.effects.fire(this.x,this.y+1.5,this.z),this.burnTimer<=0&&this.explode()),this.dead){s||(this.vy-=20*t,this.y+=this.vy*t,this.x+=this.vx*t,this.z+=this.vz*t),this.y<n&&(this.y=n,this.vy=0,this.vx*=.5,this.vz*=.5),e.isWater(this.x,this.z)&&this.y<fi&&(this.sinking+=t),this.syncModel(t);return}this.spec.kind==="heli"?this.updateHeli(t,i,n,s):this.updatePlane(t,i,n,s);for(let o of e.query(this.x,this.z,2.5))if(!(this.y+.5>o.maxY||this.y+this.spec.hgt*.6<o.minY)&&this.x>o.minX-1&&this.x<o.maxX+1&&this.z>o.minZ-1&&this.z<o.maxZ+1){if(Math.hypot(this.vx,this.vy,this.vz)>12){this.crash();return}this.x-=this.vx*t*2,this.z-=this.vz*t*2,this.vx*=-.2,this.vz*=-.2,this.v*=.2}e.isWater(this.x,this.z)&&this.y<fi+.6&&(this.game.effects.splash(this.x,fi,this.z),this.crash(),this.sinking=.1),this.syncModel(t)}updatePlane(t,e,i,n){let s=this.spec;this.thr=jt(this.thr+e.throttle*.55*t,0,1);let o=this.v;if(n){this.airTime=0,this.roll*=Math.exp(-6*t),o+=(s.thrust*this.thr-s.drag*o*o-(o>.1?1:0))*t,e.throttle<0&&this.thr===0&&(o-=9*t),o=Math.max(0,o),this.h-=e.roll*.75*Math.min(1,o/6)*t;let c=o>s.rotate&&e.pitch>.2?.22:0;this.pitch+=(c-this.pitch)*Math.min(1,2.2*t)}else{this.airTime+=t,e.roll?this.roll+=e.roll*s.rollRate*t:this.roll*=Math.exp(-1.1*t),this.roll=jt(this.roll,-1.35,1.35);let c=jt(o/s.stall,.15,1);this.pitch+=e.pitch*s.pitchRate*c*t,e.pitch||(this.pitch*=Math.exp(-.35*t)),o<s.stall&&(this.pitch-=(s.stall-o)/s.stall*1.1*t),this.pitch=jt(this.pitch,-1,.95),this.h-=9.8*Math.tan(this.roll)/Math.max(o,18)*t*1.15;let h=this.pitch>0?2.4:1.2;o+=(s.thrust*this.thr-s.drag*o*o-9.8*h*Math.sin(this.pitch))*t,o=Math.max(0,o)}this.v=o;let l=Math.cos(this.pitch);this.vx=Math.sin(this.h)*l*o,this.vz=Math.cos(this.h)*l*o,this.vy=Math.sin(this.pitch)*o,!n&&o<s.stall&&(this.vy-=(s.stall-o)*.7),n&&this.vy<0&&(this.vy=0),this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let a=this.game.world.groundHeight(this.x,this.z,this.y);if(n&&this.y<a+.25&&!(this.pitch>.12&&o>s.rotate))this.y=a;else if(this.y<a){if(this.vy<-7.5||Math.abs(this.roll)>.55||this.pitch<-.3){this.y=a,this.crash();return}this.y=a,this.pitch=Math.max(0,this.pitch*.3),this.roll=0}this.forwardSpeed=o}updateHeli(t,e,i,n){this.rotorSpin=Math.min(1,this.rotorSpin+t*.5);let s=this.rotorSpin;this.h-=e.roll*1.5*t;let o=e.pitch;this.pitch+=(-o*.32-this.pitch)*Math.min(1,3*t),this.roll+=(e.roll*.18-this.roll)*Math.min(1,3*t);let l=Math.sin(this.h),a=Math.cos(this.h),c=l*o*42,h=a*o*42,u=Math.min(1,1.1*t);this.vx+=(c-this.vx)*u,this.vz+=(h-this.vz)*u;let f=s>.75?e.lift*10:-6;this.vy+=(f-this.vy)*Math.min(1,2*t),n&&this.vy<0&&(this.vy=0,this.vx*=Math.exp(-4*t),this.vz*=Math.exp(-4*t)),this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let d=this.game.world.groundHeight(this.x,this.z,this.y);if(this.y<d){if(this.vy<-9||Math.hypot(this.vx,this.vz)>22){this.y=d,this.crash();return}this.y=d,this.vy=0}this.v=Math.hypot(this.vx,this.vz),this.forwardSpeed=this.v}syncModel(t){let e=this.model;e.position.set(this.x,this.y,this.z),e.rotation.order="YXZ",e.rotation.y=this.h,e.rotation.x=-this.pitch,e.rotation.z=this.roll,this.sinking>0&&(e.position.y-=Math.min(6,this.sinking));let i=this.parts,n=this.dead?0:this.spec.kind==="heli"?this.rotorSpin*28:8+this.thr*50;for(let s of i.spinners)s.rotation.z+=n*t*(this.driver||this.thr>0?1:0);i.rotor&&(i.rotor.rotation.y+=n*t*(this.driver?1:.15),i.tailRotor.rotation.x+=n*t*2),i.burner&&(i.burner.visible=!this.dead&&this.thr>.05,i.burner.scale.set(1,1,.3+this.thr*.9))}collideStatic(){return 0}remove(){this.game.scene.remove(this.model),this.removed=!0}};var ml={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qy=new nr(-1,1,1,-1,0,1),au=class extends pe{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},Zy=new au,Zn=class{constructor(t){this._mesh=new At(Zy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,qy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var yr=class extends Hi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof We?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=hn.clone(t.uniforms),this.material=new We({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Zn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var xo=class extends Hi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},gl=class extends Hi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ht);this._width=i.width,this._height=i.height,e=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yr(ml),this.copyPass.material.blending=an,this.clock=new za}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}xo!==void 0&&(o instanceof xo?i=!0:o instanceof gl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vl=class extends Hi{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new St}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var Rd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _r=class r extends Hi{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new St(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hi(s,o,{type:Fi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new hi(s,o,{type:Fi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new hi(s,o,{type:Fi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}let l=Rd;this.highPassUniforms=hn.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new We({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(a[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ht(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ml;this.copyUniforms=hn.clone(h.uniforms),this.blendMaterial=new We({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ze,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new St,this.oldClearAlpha=1,this.basic=new le,this.fsQuad=new Zn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new ht(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this.fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[a]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[a]),t.clear(),this.fsQuad.render(t),l=this.renderTargetsVertical[a];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new We({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};_r.BlurDirectionX=new ht(1,0);_r.BlurDirectionY=new ht(0,1);var Cd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yl=class extends Hi{constructor(){super();let t=Cd;this.uniforms=hn.clone(t.uniforms),this.material=new Ra({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Zn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Mr=class r extends At{constructor(){let t=r.SkyShader,e=new We({name:t.name,uniforms:hn.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:ri,depthWrite:!1});super(new bt(1,1,1),e),this.isSky=!0}};Mr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new k},up:{value:new k(0,1,0)}},vertexShader:`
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

		}`};var $y={uniforms:{tDiffuse:{value:null},saturation:{value:1.12},warmth:{value:.06},vignette:{value:.32},night:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float saturation; uniform float warmth; uniform float vignette; uniform float night; varying vec2 vUv;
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
    }`};function Pd(r,t){let e=r.material;e.uniforms.skyGain={value:t},e.fragmentShader=`uniform float skyGain;
`+e.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","float sl = dot(retColor, vec3(0.2126, 0.7152, 0.0722)); retColor = mix(vec3(sl), retColor, 1.35); gl_FragColor = vec4( max(retColor, 0.0) * skyGain, 1.0 );"),e.needsUpdate=!0}var _l=class{constructor(t){this.game=t;let e=t.renderer;this.post=t.quality==="high",e.toneMapping=ao,e.toneMappingExposure=.55,this.sky=new Mr,this.sky.scale.setScalar(3e3),this.sky.material.depthWrite=!1;let i=this.sky.material.uniforms;i.turbidity.value=2.6,i.rayleigh.value=2,i.mieCoefficient.value=.004,i.mieDirectionalG.value=.82,Pd(this.sky,.55),t.scene.add(this.sky),this.envScene=new rr,this.envSky=new Mr,this.envSky.scale.setScalar(100),this.envSky.material.uniforms.turbidity.value=2.6,this.envSky.material.uniforms.rayleigh.value=2,this.envSky.material.uniforms.mieCoefficient.value=.004,this.envSky.material.uniforms.mieDirectionalG.value=.82,Pd(this.envSky,.7),this.envScene.add(this.envSky);let n=new At(new Ce(90,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new le({color:"#3a3f44",side:ri}));if(this.envGround=n,this.envScene.add(n),this.pmrem=new sr(e),this.envRT=null,this.envT=0,this.lastSun=new k(9,9,9),this.post){let s=e.getDrawingBufferSize(new ht),o=new hi(s.x,s.y,{type:Fi,samples:4});this.composer=new xl(e,o),this.composer.addPass(new vl(t.scene,t.camera)),this.bloom=new _r(new ht(s.x/2,s.y/2),.32,.55,.92),this.composer.addPass(this.bloom),this.composer.addPass(new yl),this.grade=new yr($y),this.composer.addPass(this.grade)}}setSun(t,e,i){let n=this.sky.material.uniforms;n.sunPosition.value.copy(t),n.turbidity.value=2.6+i*14,n.rayleigh.value=2+i*1.5,this.envSky.material.uniforms.sunPosition.value.copy(t),this.envSky.material.uniforms.turbidity.value=n.turbidity.value,this.envSky.material.uniforms.rayleigh.value=n.rayleigh.value,this.envGround.material.color.setRGB(.22-e*.18,.24-e*.19,.27-e*.18),this.night=e,this.grade&&(this.grade.uniforms.night.value=e,this.grade.uniforms.warmth.value=.07*(1-e)-i*.04,this.grade.uniforms.saturation.value=1.12-i*.2),this.bloom&&(this.bloom.strength=.28+e*.35,this.bloom.threshold=.9-e*.15),this.game.renderer.toneMappingExposure=.6+e*.25}updateEnv(t){this.envT-=t;let e=this.envSky.material.uniforms.sunPosition.value;if(this.envT>0&&e.distanceTo(this.lastSun)<.03)return;this.envT=3,this.lastSun.copy(e);let i=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,200),this.game.scene.environment=this.envRT.texture,i&&i.dispose()}follow(t){this.sky.position.copy(t.position)}resize(t,e){if(!this.composer)return;let i=this.game.renderer.getPixelRatio();this.composer.setSize(t,e),this.bloom.resolution.set(t*i/2,e*i/2)}render(){this.composer?this.composer.render():this.game.renderer.render(this.game.scene,this.game.camera)}};var Ml="solanoHeat.save.v1",Jy=[["sedan",30],["compact",20],["taxi",10],["suv",12],["van",7],["muscle",6],["sports",5],["truck",4],["police",4]];function Id(r){let t=0;for(let[,i]of r)t+=i;let e=Math.random()*t;for(let[i,n]of r)if(e-=n,e<=0)return i;return r[0][0]}var bl=class{constructor(t){this.container=t;let e=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,i=null;try{i=localStorage.getItem("solanoHeat.quality")}catch{}this.quality=i||(e?"low":"high");let n=this.quality==="high",s=this.renderer=new pa({antialias:n,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.75:1)),s.setSize(innerWidth,innerHeight),s.shadowMap.enabled=n,s.shadowMap.type=zc,s.domElement.id="game",t.prepend(s.domElement);let o=this.scene=new rr;this.camera=new mi(70,innerWidth/innerHeight,.4,2600),o.fog=new ma("#a9d0f5",n?260:160,n?950:600),this.hemi=new Pa("#cfe6ff","#5a5040",.9),o.add(this.hemi),this.sun=new La("#fff3e0",2.2),this.sun.castShadow=n,this.sun.shadow.mapSize.set(2048,2048);let l=this.sun.shadow.camera;l.left=-120,l.right=120,l.top=120,l.bottom=-120,l.near=10,l.far=600,this.sun.shadow.bias=-4e-4,this.sun.shadow.radius=3,this.sun.shadow.normalBias=.05,o.add(this.sun,this.sun.target),this.buildSky(),this.world=new Ga(o,this.quality),this.lights=new fl(this),this.headlightMat=new le({map:this.world.glowTex,color:"#fff2c8",transparent:!0,opacity:.5,blending:Ze,depthWrite:!1}),this.effects=new Va(o,this.world.glowTex),this.audio=new Xa(this),this.input=new Ya(s.domElement),this.hud=new $a(this),this.police=new Qa(this),this.npcs=new sl(this),this.vehicles=[],this.pickups=new rl(this),this.markers=new ol(this),this.projectiles=new qa(this),this.missions=new ll(this),this.player=new hl(this),this.rig=new cl(this.camera,this),this.weather=new dl(this),this.timeScale=1,n||(this.npcs.maxCiv=22),this.maxTraffic=n?26:16,this.time=0,this.clock=15.5,this.money=250,this.stats={kills:0,shots:0,missions:0,packages:0,stunts:0,helis:0},this.nightFactor=0,this.paused=!0,this.started=!1,this.trafficT=0,this.stuntsDone=new Set,this.packagesTaken=new Set,this.godMode=!1,this.Vehicle=qi,this.setupWorldStuff(),this.Aircraft=go,this.spawnAircraft(),this.input.isTouch&&xd(this.input,document.getElementById("ui")),addEventListener("resize",()=>this.onResize()),this.setupMenus();let a=this.world.locations.safehouse;this.placePlayerAt({x:a.x+5,z:a.z},Math.PI),this.last=performance.now(),this.renderer.setAnimationLoop(()=>this.frame())}buildSky(){this.pipeline=new _l(this);let t=[];for(let i=0;i<1500;i++){let n=Math.random()*Math.PI*2,s=Math.random()*.9+.05,o=1300;t.push(Math.cos(n)*Math.sqrt(1-s*s)*o,s*o,Math.sin(n)*Math.sqrt(1-s*s)*o)}let e=new pe;e.setAttribute("position",new Xt(t,3)),this.starMat=new jr({color:"#ffffff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.stars=new _a(e,this.starMat),this.scene.add(this.stars)}updateDayNight(t){this.clock=(this.clock+t/60)%24;let e=(this.clock-6)/24*Math.PI*2,i=new k(Math.cos(e),Math.sin(e),.35).normalize(),n=i.y,s=Wn.smoothstep(n,-.1,.25),o=1-s,l=Math.exp(-Math.pow((n-.06)*5,2)),a=this.weather?this.weather.rain:0;this.nightFactor=o;let c=_=>new St(_);this.pipeline.setSun(i,o,a),(this.started||this.titleT!==void 0)&&this.pipeline.updateEnv(t||.016);let h=c("#0d1324").lerp(c("#8fb0d4"),s).lerp(c("#f2b48a"),l*.7).lerp(c("#7d8790").multiplyScalar(1-o*.8),a*.8);this.scene.fog.color.copy(h),this.world.mountainMat.color.copy(h).lerp(c("#3d4f63").multiplyScalar(1-o*.85),.35),this.starMat.opacity=Math.max(0,o-.3)*1.2*(1-a);let u=this.player,f=u.vehicle?u.vehicle.x:u.x,d=u.vehicle?u.vehicle.z:u.z,g=n>-.05?i:new k(-i.x,-i.y,i.z),x=240/2048,p=Math.round(f/x)*x,m=Math.round(d/x)*x;this.sun.position.set(p+g.x*220,g.y*220,m+g.z*220),this.sun.target.position.set(p,0,m),this.sun.intensity=(n>-.05?.6+s*5.6:.9)*(1-a*.75),this.scene.environmentIntensity=.55+o*.25+a*.3,this.sun.color.copy(c("#8fa6ff").lerp(c("#fff1dc"),s).lerp(c("#ffa45c"),l*.75)),this.hemi.intensity=(.3+s*.15)*(1+a*.8),this.hemi.color.copy(c("#4a5c99").lerp(c("#d6e8ff"),s)),this.hemi.groundColor.copy(c("#1e1c26").lerp(c("#6b5e4a"),s)),this.world.setNight(o,a),this.headlightMat.opacity=o*.55,this.pipeline.follow(this.camera),this.stars.position.copy(this.camera.position)}setupWorldStuff(){let t=this.world.locations,e=this.markers;this.shopMarkers=[];for(let s of["gunshop","gunshop2"])this.shopMarkers.push({kind:"gun",mk:e.add(t[s].x,t[s].z,"#e0e0e0",{label:"G",radius:1.3})});for(let s of["respray","respray2"])this.shopMarkers.push({kind:"respray",mk:e.add(t[s].x,t[s].z,"#c77dff",{label:"R",radius:4,height:3})});this.shopMarkers.push({kind:"save",mk:e.add(t.safehouse.x,t.safehouse.z,"#3ddc84",{label:"H",radius:1.3})}),this.pickups.spawn("health",t.hospital.x+3,t.hospital.z,0,{respawn:60}),this.pickups.spawn("armor",t.police.x+3,t.police.z,0,{respawn:120}),this.pickups.spawn("health",t.safehouse.x-3,t.safehouse.z,0,{respawn:90});let i=(s,o)=>ei(s,o),n=[["pistol",i(2,7).x0+2,i(2,7).z0+2],["smg",(i(2,3).x0+i(2,3).x1)/2+8,(i(2,3).z0+i(2,3).z1)/2+8],["shotgun",i(10,9).x0+2,i(10,9).z1-2],["rifle",560,-420],["grenade",i(11,7).x1-2,i(11,7).z0+2],["pistol",i(6,2).x1-2,i(6,2).z1-2],["smg",i(4,9).x0+2,i(4,9).z1-2]];for(let[s,o,l]of n)this.pickups.spawn("weapon",o,l,s,{respawn:300});for(let s=0;s<6;s++)this.pickups.spawn("armor",...this.randomSidewalk(),0,{respawn:400});for(let s=0;s<8;s++)this.pickups.spawn("health",...this.randomSidewalk(),0,{respawn:300});this.spawnPackages()}spawnAircraft(){for(let t of this.world.planeSlots||[]){if(t.v&&!t.v.removed&&!t.v.dead)continue;let e=new go(this,t.type,t.x,t.z,t.h);e.airportSlot=t,t.v=e,this.vehicles.push(e)}}spawnPackages(){for(let t of this.pickups.list.filter(e=>e.type==="package"&&e.hidden))this.scene.remove(t.grp);this.pickups.list=this.pickups.list.filter(t=>!(t.type==="package"&&t.hidden)),this.world.packages.forEach((t,e)=>{if(this.packagesTaken.has(e))return;let i=this.pickups.spawn("package",t.x,t.z,0,{onTake:()=>{this.packagesTaken.add(e),this.stats.packages=this.packagesTaken.size,this.addMoney(250);let n=this.packagesTaken.size;this.hud.msg("HIDDEN PACKAGE",`${n} of ${this.world.packages.length} found  +$250`,3,"#ffb84d"),n===this.world.packages.length&&(this.addMoney(1e4),this.hud.help("All packages found! +$10,000 and armor stashed at your safehouse.")),this.save()}});i.hidden=!0})}randomSidewalk(){let t=Math.floor(ut(0,qt)),e=Math.floor(ut(0,qt)),i=ei(t,e);return[i.x0+2+Math.random()*(i.x1-i.x0-4),i.z0+2]}placePlayerAt(t,e=0){let i=this.player;i.x=t.x,i.z=t.z,i.y=this.world.groundHeight(i.x,i.z),i.h=e,i.vx=i.vz=i.vy=0,this.rig.yaw=e,i.syncModel()}makeBoat(t,e){let i=new xe,n=new At(new bt(4,1.4,11),new tn({color:"#f4f4f4",shininess:80}));n.position.y=.3;let s=new At(new bt(4.05,.3,11.05),new De({color:"#1d6fd6"}));s.position.y=.2;let o=new At(new bt(3,1.4,4),new tn({color:"#dddddd"}));o.position.set(0,1.6,-.5);let l=new At(new bt(2.8,.7,.1),new tn({color:"#1d2a36",shininess:120}));return l.position.set(0,1.9,1.55),i.add(n,s,o,l),i.position.set(t,fi+.2,e),i.rotation.y=Math.PI/2,this.scene.add(i),this.boat=i,i}setupMenus(){let t=i=>document.getElementById(i),e=!1;try{e=!!localStorage.getItem(Ml)}catch{}t("btnContinue").style.display=e?"block":"none",t("btnContinue").onclick=()=>this.begin(!1),t("btnNew").onclick=()=>this.begin(!0),t("btnResume").onclick=()=>this.setPaused(!1),t("btnSave").onclick=()=>{this.save(),t("btnSave").textContent="Saved!",setTimeout(()=>t("btnSave").textContent="Save Game",1200)},t("btnQuit").onclick=()=>location.reload(),t("volume").oninput=i=>this.audio.setVolume(+i.target.value),t("music").oninput=i=>this.audio.musicVolume=+i.target.value,t("sens").oninput=i=>this.rig.sens=+i.target.value,t("invert").onchange=i=>this.rig.invert=i.target.checked,t("quality").value=this.quality,t("quality").onchange=i=>{try{localStorage.setItem("solanoHeat.quality",i.target.value)}catch{}t("qnote").style.display="block"},t("btnTime").onclick=()=>{this.clock=(this.clock+6)%24},t("game").addEventListener("click",()=>{this.started&&!this.paused&&!this.input.locked&&!this.input.lockFailed&&this.input.lock()}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.started&&!this.paused&&!this.input.isTouch&&!this.hud.mapOpen&&!this.hud.shopOpen&&this.setPaused(!0)}),document.addEventListener("pointerlockerror",()=>{this.started&&!this.input.isTouch&&this.hud.help("Mouse capture is blocked here, so <b>hold a mouse button and drag</b> to look around.",6)}),t("mapclose").onclick=()=>this.hud.toggleMap(!1)}begin(t){let e=i=>document.getElementById(i);if(e("title").style.display="none",e("hud").style.display="block",this.audio.init(),!t)this.load();else try{localStorage.removeItem(Ml)}catch{}this.started=!0,this.setPaused(!1),this.missions.refreshGivers(),t||this.missions.completed.size===0?setTimeout(()=>{this.hud.subtitle("Port Solano. Sun, sea and a whole lot of trouble.",4),this.hud.help(this.input.isTouch?'Left side: move. Right side: look. Head to the <b style="color:#ffb000">I</b> marker on your map to meet Ines.':'<b>WASD</b> move, <b>Mouse</b> look, <b>Shift</b> sprint, <b>F</b> enter/exit cars, <b>LMB</b> attack, <b>RMB</b> aim, <b>M</b> map.<br>Follow the purple GPS line to the <b style="color:#ffb000">I</b> marker to meet Ines.',12),this.hud.waypoint={x:this.world.locations.ines.x,z:this.world.locations.ines.z}},800):this.hud.help(`Welcome back. ${Ye(this.money)} in the bank.`,4)}setPaused(t){let e=i=>document.getElementById(i);this.paused=t,e("pause").style.display=t&&this.started?"flex":"none",t?(e("stats").innerHTML=`Jobs done: <b>${this.missions.completed.size}/${al.length}</b><br>Hidden packages: <b>${this.packagesTaken.size}/${this.world.packages.length}</b><br>Unique stunts: <b>${this.stuntsDone.size}/${this.world.stuntJumps.length}</b><br>Kills: <b>${this.stats.kills}</b> &nbsp; Shots fired: <b>${this.stats.shots}</b><br>Helicopters downed: <b>${this.stats.helis||0}</b>`,document.pointerLockElement&&document.exitPointerLock()):this.input.isTouch||this.input.lock(),this.audio.pauseAll(t)}save(){let t=this.player,e={money:this.money,clock:this.clock,completed:[...this.missions.completed],owned:[...t.owned],ammo:t.ammo,clip:t.clip,armor:t.armor,packages:[...this.packagesTaken],stunts:[...this.stuntsDone],stats:this.stats};try{localStorage.setItem(Ml,JSON.stringify(e))}catch{}}load(){let t;try{t=JSON.parse(localStorage.getItem(Ml))}catch{return}if(!t)return;let e=this.player;this.money=t.money??this.money,this.clock=t.clock??this.clock,this.missions.completed=new Set(t.completed||[]),e.owned=new Set(t.owned||["fist"]),e.ammo=t.ammo||{},e.clip=t.clip||{},e.armor=t.armor||0,this.packagesTaken=new Set(t.packages||[]),this.stuntsDone=new Set(t.stunts||[]),this.stats={...this.stats,...t.stats||{}},this.hud.moneyShown=this.money,this.spawnPackages()}addMoney(t){this.money=Math.max(0,this.money+t)}camShake(t){this.rig.shake=Math.min(1.2,this.rig.shake+t)}noise(t,e,i,n){this.npcs.noise(t,e,i,n)}explosion(t,e,i,n,s,o,l){this.effects.explosion(t,e,i,n),this.audio.explosion({x:t,z:i});let a=this.player,c=Math.hypot((a.vehicle?a.vehicle.x:a.x)-t,(a.vehicle?a.vehicle.z:a.z)-i);this.camShake(jt(1.2-c/60,0,1));let h=n*1.6;for(let f of this.npcs.list){if(f.dead&&f.knocked<=0)continue;let d=f.vehicle?f.vehicle.x:f.x,g=f.vehicle?f.vehicle.z:f.z,x=Math.hypot(d-t,g-i);if(x>h)continue;let p=1-x/h;if(f.vehicle){f.damage(s*p*.5,o,t,i,"explosion");continue}f.damage(s*p,o,t,i,"explosion");let m=(d-t)/(x||1),_=(g-i)/(x||1);f.vx=m*12*p,f.vz=_*12*p,f.vy=6*p+2,f.knocked=1.5}if(!a.dead&&c<h){let f=1-c/h;if(a.vehicle)a.vehicle.damage(s*f*2);else{a.damage(s*f*.6);let d=(a.x-t)/(c||1),g=(a.z-i)/(c||1);a.vx=d*10*f,a.vz=g*10*f,a.vy=5*f,a.knocked=1}}for(let f of this.vehicles){if(f===l)continue;let d=Math.hypot(f.x-t,f.z-i);if(d>h+2)continue;let g=1-d/(h+2);o==="player"&&(f.lastAttacker="player"),f.damage(s*g*3,o);let x=(f.x-t)/(d||1),p=(f.z-i)/(d||1),m=8e3*g/f.spec.mass;f.vx+=x*m,f.vz+=p*m,f.vy+=m*.6,f.y+=.05,f.spin+=ut(-1,1)*g*2,f.type==="police"&&o==="player"&&this.police.crime("copcar",f.x,f.z)}let u=this.police.heli;u&&!u.dead&&Math.hypot(u.x-t,u.y-e,u.z-i)<h*1.5&&u.damage(s*2),o==="player"&&this.police.crime("explode",t,i),this.noise(t,i,80,"explosion")}playerDied(t){let e=this.player;e.dead||(e.dead=!0,e.deathT=0,this.deathKind=t,t==="busted"&&e.vehicle&&e.exitVehicle(!0),this.missions.abort(t==="busted"?"You were arrested":"You died"),t==="busted"?this.hud.msg("ARRESTED","The cops took you in",4,"#4d8dff"):this.hud.msg("FLATLINED","Patched up at Solano General",4,"#ff3b3b"),this.audio.failed(),this.timeScale=.35,this.renderer.domElement.style.filter=t==="busted"?"saturate(0.3) brightness(0.9)":"grayscale(0.85) contrast(1.1)",setTimeout(()=>this.respawn(),4500))}respawn(){let t=this.player,e=this.world.locations,i=this.deathKind==="busted";this.timeScale=1,this.renderer.domElement.style.filter="";let n=Math.min(this.money,i?500:300);this.money-=n,t.dead=!1,t.health=t.maxHealth,t.knocked=0,i&&(t.armor=0),t.m.body.rotation.x=0,t.m.body.position.y=0,this.police.clear(),this.police.heli&&(this.police.heli.remove(),this.police.heli=null),this.placePlayerAt(i?e.police:e.hospital,0),this.hud.help(`${i?"Bail":"Hospital bill"}: ${Ye(n)}`,4)}finale(){let t=e=>document.getElementById(e);setTimeout(()=>{t("credits").style.display="flex",setTimeout(()=>t("credits").style.display="none",11e3)},3500)}onEnterVehicle(t){if(t.isAircraft){this.hud.help(t.spec.kind==="heli"?"<b>Shift</b> climb, <b>Space</b> descend, <b>W/S</b> tilt forward/back, <b>A/D</b> turn. <b>F</b> to jump out.":"<b>Shift</b> throttle up, <b>Space</b> throttle down / brake, <b>A/D</b> roll (steer on the ground), <b>S</b> pull up, <b>W</b> nose down. Take off from the runway. <b>F</b> bails out with a parachute.",9),t.airportSlot&&!t.stolen&&(t.stolen=!0,this.hud.subtitle("Unauthorized aircraft movement on the apron. Security is on the way!",3.5,"Tower"),this.police.setLevel(Math.max(1,this.police.level)));return}t.type==="taxi"&&!this.missions.active?this.hud.help("Press <b>T</b> (or JOB) to start taxi fares.",4):t.type==="police"&&!this.missions.active&&this.hud.help("Press <b>T</b> (or JOB) for vigilante missions, <b>G</b> to toggle the siren.",4);let e=this.audio.currentStation();e&&this.hud.radio(e)}gpsTarget(){let t=this.missions.target();return t||(this.hud.waypoint?{...this.hud.waypoint,color:"#c04dff"}:null)}blips(t=!1){let e=[],i=this.world.locations;for(let n of["ines","dex"])this.missions.giverMarkers[n]&&e.push({x:i[n].x,z:i[n].z,color:"#ffb000",icon:n==="ines"?"I":"D",size:7,edge:!0});if(e.push({x:i.safehouse.x,z:i.safehouse.z,color:"#3ddc84",icon:"H",size:6}),i.airport&&e.push({x:i.airport.x,z:i.airport.z+40,color:"#9fd3ff",icon:"\u2708",size:7,edge:t}),(t||this.police.level===0)&&(e.push({x:i.gunshop.x,z:i.gunshop.z,color:"#e0e0e0",icon:"G",size:6},{x:i.gunshop2.x,z:i.gunshop2.z,color:"#e0e0e0",icon:"G",size:6}),e.push({x:i.hospital.x,z:i.hospital.z,color:"#ff4d6d",icon:"+",size:6},{x:i.police.x,z:i.police.z,color:"#4d8dff",icon:"P",size:6})),e.push({x:i.respray.x,z:i.respray.z,color:"#c77dff",icon:"R",size:6},{x:i.respray2.x,z:i.respray2.z,color:"#c77dff",icon:"R",size:6}),this.hud.waypoint&&e.push({x:this.hud.waypoint.x,z:this.hud.waypoint.z,color:"#c04dff",size:9,edge:!0,shape:"square"}),e.push(...this.missions.blips()),this.police.level>0){let n=Math.floor(this.time*4)%2;for(let s of this.vehicles)s.isPolice&&!s.dead&&e.push({x:s.x,z:s.z,color:n?"#ff3030":"#3060ff",size:7,shape:"square"});for(let s of this.npcs.list)(s.kind==="cop"||s.kind==="swat")&&!s.dead&&!s.vehicle&&e.push({x:s.x,z:s.z,color:"#5fa0ff",size:5});this.police.heli&&!this.police.heli.dead&&e.push({x:this.police.heli.x,z:this.police.heli.z,color:"#ff3030",size:9,icon:"\u271A"})}return e}updateTraffic(t){let e=this.player,i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z,s=this.rig.dir;for(let l=this.vehicles.length-1;l>=0;l--){let a=this.vehicles[l],c=Math.hypot(a.x-i,a.z-n),h=a.persistent||a===e.vehicle||a.isPolice&&this.police.level>0&&c<400,u=c>230||a.parkedSpot&&a.driver==null&&c>160||a.dead&&c>100||a.sinking>6;!h&&u&&(a.driver&&a.driver.npc&&a.driver.remove(),a.remove(),this.vehicles.splice(l,1),a.parkedSpot&&(a.parkedSpot.v=null))}this.trafficT-=t;let o=0;for(let l of this.vehicles)l.ai&&l.ai.kind==="traffic"&&o++;if(this.trafficT<=0&&o<this.maxTraffic){this.trafficT=.25;let l=Math.floor(ut(0,qt+1)),a=Math.floor(ut(0,qt+1)),c=[[1,0],[-1,0],[0,1],[0,-1]].filter(([_,y])=>l+_>=0&&l+_<=qt&&a+y>=0&&a+y<=qt),[h,u]=ke(c),f=Math.abs(Zt(l+h)-Zt(l))+Math.abs(Zt(a+u)-Zt(a)),d=ut(14,f-24),g=Zt(l)+h*d,x=Zt(a)+u*d,p=Math.hypot(g-i,x-n),m=((g-i)*s.x+(x-n)*s.z)/(p||1)>.5;if(p>70&&p<200&&!(m&&p<130)&&this.vehicles.every(y=>Math.abs(y.x-g)+Math.abs(y.z-x)>14)){let y=Id(Jy),v=new qi(this,y,g,x,0);ja.spawnOnRoad(this,v,l,a,h,u,d);let E=this.npcs.spawn(y==="police"?"cop":"civ",v.x,v.z);this.npcs.putInVehicle(E,v),y==="police"&&(v.isPatrol=!0),this.vehicles.push(v)}}if(Math.hypot(i,n-700)>500){for(let l of this.world.planeSlots||[])l.v&&(l.v.dead||l.v.removed)&&l.v!==e.vehicle&&(l.v.removed||(l.v.remove(),this.vehicles.splice(this.vehicles.indexOf(l.v),1)),l.v=null);this.spawnAircraft()}for(let l of this.world.parkedSpots){if(l.v)continue;let a=Math.hypot(l.x-i,l.z-n);if(a<130&&a>50){let c=new qi(this,Id(l.types||[["sedan",30],["compact",25],["suv",15],["muscle",10],["sports",8],["van",6]]),l.x,l.z,l.h+ut(-.03,.03));c.parkedSpot=l,l.v=c,this.vehicles.push(c)}}}updateShops(t){let e=this.player,i=this;for(let n of this.shopMarkers){let s=e.vehicle?e.vehicle.x:e.x,o=e.vehicle?e.vehicle.z:e.z;if(!this.markers.inside(n.mk,s,o)){n.used&&(n.used=!1),n.open&&(n.open=!1,this.hud.hideShop());continue}if(!(n.used||e.dead))if(n.kind==="gun"&&!e.vehicle)n.used=!0,n.open=!0,this.openGunShop(n);else if(n.kind==="respray"&&e.vehicle&&e.vehicle.speed<4){n.used=!0;let a=250;if(this.money<a){this.hud.help(`A respray costs ${Ye(a)}. Come back with some cash.`,3);continue}if(this.police.seen&&this.police.level>0){this.hud.help("Not while they're watching you!",2),n.used=!1;continue}this.addMoney(-a);let c=e.vehicle;c.health=c.maxHealth,c.burnTimer=-1;let h=ke(["#c0392b","#2980b9","#ecf0f1","#16a085","#f39c12","#8e44ad","#111","#e84393","#27ae60"]);for(let u of c.parts.paintMeshes)Array.isArray(u.material)?(u.material=u.material.slice(),u.material[0]=u.material[0].clone(),u.material[0].color.set(h)):(u.material=u.material.clone(),u.material.color.set(h));this.police.clear(),this.audio.cash(),this.hud.msg("FRESH COAT",`New paint, no heat. ${Ye(a)}`,3,"#c77dff")}else n.kind==="save"&&!e.vehicle&&(n.used=!0,e.health=e.maxHealth,this.packagesTaken.size===this.world.packages.length&&(e.armor=100),this.save(),this.hud.msg("GAME SAVED","Rested at your safehouse",2.5,"#3ddc84"),this.audio.pickup())}}openGunShop(t){let e=this.player,i=["pistol","smg","shotgun","rifle","grenade","rpg"],n=()=>[...i.map(l=>{let a=$e[l],c=e.owned.has(l);return{id:l,name:a.name,desc:c?`ammo +${a.ammoPack}`:`with ${a.ammoPack} rounds`,price:c?a.ammoPrice:a.price}}),{id:"armor",name:"Body Armor",desc:e.armor>=100?"full":"absorbs damage",price:500,disabled:e.armor>=100}],s=n(),o=l=>{let a=s[l];if(!(!a||a.disabled)){if(this.money<a.price){this.audio.click(),this.hud.help("You can't afford that.",2);return}this.addMoney(-a.price),a.id==="armor"?e.armor=100:(e.giveWeapon(a.id,$e[a.id].ammoPack),e.weapon=a.id),this.audio.cash(),this.hud.moneyShown=this.money,s.splice(0,s.length,...n())}};this.shopBuy=o,this.hud.showShop("IRON &amp; LEAD",s,o,()=>{t.open=!1,this.hud.hideShop()})}updateStunts(t){let e=this.player.vehicle;if(!e||e.isAircraft){this.stunt=null;return}let i=this.world;if(e.grounded){if(this.stunt&&this.stunt.air>1){let n=Math.hypot(e.x-this.stunt.x,e.z-this.stunt.z),s=this.stunt.ramp,o=s!=null&&!this.stuntsDone.has(s),l=Math.round(n*4+this.stunt.air*60);o&&(l+=500,this.stuntsDone.add(s),this.stats.stunts=this.stuntsDone.size,this.save()),this.addMoney(l),this.hud.msg(o?"UNIQUE STUNT BONUS":"STUNT BONUS",`${Math.round(n)}m, ${this.stunt.air.toFixed(1)}s air  +${Ye(l)}`,2.5,"#3dff8a"),this.audio.cash()}this.stunt=null;for(let n=0;n<i.ramps.length;n++){let s=i.ramps[n],o=e.x-s.x,l=e.z-s.z,a=o*s.dx+l*s.dz,c=-o*s.dz+l*s.dx;a>=0&&a<=s.len+.5&&Math.abs(c)<=s.w/2+.5&&(this.lastRamp={i:n,t:this.time})}}else this.stunt||(this.stunt={x:e.x,z:e.z,air:0,ramp:this.lastRamp&&this.time-this.lastRamp.t<1?this.lastRamp.i:null}),this.stunt.air=e.airTime}onResize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.pipeline.resize(innerWidth,innerHeight)}frame(){let t=performance.now(),e=Math.min(.05,(t-this.last)/1e3)*this.timeScale;this.last=t,this.started&&this.handleGlobalKeys(),!this.paused&&this.started?this.update(e):this.started||this.titleUpdate(e),this.pipeline.render(),this.input.endFrame()}simulate(t,e=1/30){for(let i=0;i<t;i+=e)this.update(e),this.input.endFrame()}titleUpdate(t){this.titleT=(this.titleT||0)+t*.04;let e=260;this.camera.position.set(Math.cos(this.titleT)*e,120,Math.sin(this.titleT)*e),this.camera.lookAt(0,30,0),this.updateDayNight(0),this.world.setNight(this.nightFactor)}handleGlobalKeys(){let t=this.input;if(t.hit("Escape")||t.hit("KeyP"))if(this.hud.mapOpen)this.hud.toggleMap(!1);else if(this.hud.shopOpen){this.hud.hideShop();for(let e of this.shopMarkers)e.open=!1}else this.setPaused(!this.paused);if(t.hit("KeyM")&&!this.paused&&(this.hud.toggleMap(),this.hud.mapOpen&&document.pointerLockElement&&document.exitPointerLock(),!this.hud.mapOpen&&!t.isTouch&&t.lock()),this.hud.shopOpen)for(let e=1;e<=7;e++)t.hit("Digit"+e)&&(this.shopBuy(e-1),this.hud.shopRender());this.checkCheats(t)}checkCheats(t){for(let e of t.pressed){if(!e.startsWith("Key"))continue;this.cheatBuf=((this.cheatBuf||"")+e.slice(3)).slice(-12);let i=this.player,n=o=>this.cheatBuf.endsWith(o),s=null;if(n("GUNSMITH")){for(let o of["pistol","smg","shotgun","rifle","rpg","grenade"])i.giveWeapon(o,$e[o].ammoPack*3);s="All weapons"}else if(n("PATCHUP"))i.health=i.maxHealth,i.armor=100,s="Health and armor";else if(n("COOLDOWN"))this.police.clear(),s="Wanted level cleared";else if(n("MOREHEAT"))this.police.setLevel(this.police.level+1),s="More heat";else if(n("BIGBUCKS"))this.addMoney(25e3),s="+$25,000";else if(n("NITRO")&&!i.vehicle){let o=new qi(this,"sports",i.x+Math.sin(i.h)*5,i.z+Math.cos(i.h)*5,i.h);this.vehicles.push(o),s="Furia GT delivered"}s&&(this.cheatBuf="",this.cheated=!0,this.hud.popup("CHEAT: "+s),this.audio.pickup())}}update(t){this.time+=t;let e=this.input;this.hud.mapOpen&&(e.dx=e.dy=0);let i=this.player;if(this.hud.shopOpen)for(let l=1;l<=7;l++)e.pressed.delete("Digit"+l);i.update(t,e),this.missions.update(t);for(let l of this.vehicles)l.ai&&l.driver!=="player"&&l.ai.update(t);let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,o=[];for(let l of this.vehicles)l.removed||Math.abs(l.x-n)+Math.abs(l.z-s)>320&&!l.persistent||(l.update(t),(l.speed>.05||l.driver||!l.grounded)&&l.collideStatic(),o.push(l));if(Md(o,this),this.npcs.update(t),this.police.update(t),this.projectiles.update(t),this.pickups.update(t),this.markers.update(t),this.lights.update(t),this.world.update(t),this.fireT=(this.fireT||0)-t,this.fireT<=0&&this.world.fires){this.fireT=.09;let l=this.player;for(let a of this.world.fires)Math.abs(a.x-l.x)<70&&Math.abs(a.z-l.z)<70&&this.effects.fire(a.x+ut(-.2,.2),a.y,a.z+ut(-.2,.2))}this.effects.update(t),this.updateTraffic(t),this.updateShops(t),this.updateStunts(t),this.rig.update(t,e),this.updateDayNight(t),this.weather.update(t),this.hud.update(t),this.audio.update(t),e.hit("Backquote")&&(this.showFps=!this.showFps),this.showFps?(this.fpsAcc=(this.fpsAcc||0)*.95+1/Math.max(t,.001)*.05,document.getElementById("fps").textContent=`${this.fpsAcc.toFixed(0)} fps | ${this.renderer.info.render.calls} calls | ${this.vehicles.length} cars | ${this.npcs.length} peds`):document.getElementById("fps").textContent=""}};function Ky(){try{window.game=new bl(document.getElementById("app"))}catch(t){console.error(t);let e=document.getElementById("loading");e&&(e.innerHTML='<div style="max-width:420px;text-align:center">Sorry, the game could not start.<br><small>'+(t&&t.message?t.message:t)+"</small><br><br>It needs a browser with WebGL enabled.</div>");return}let r=document.getElementById("loading");r&&r.remove()}requestAnimationFrame(()=>setTimeout(Ky,30));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
