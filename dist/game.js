var Mu=Object.defineProperty;var bu=(r,t,e)=>t in r?Mu(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var he=(r,t,e)=>bu(r,typeof t!="symbol"?t+"":t,e);var Zh="170";var Su=0,bc=1,wu=2;var zl=1,$h=2,Gi=3,pn=0,Ye=1,ti=2,dn=0,ds=1,je=2,Sc=3,wc=4,Eu=5,An=100,Tu=101,Au=102,Ru=103,Cu=104,Pu=200,Iu=201,Lu=202,Du=203,Co=204,Po=205,zu=206,Uu=207,Nu=208,ku=209,Fu=210,Ou=211,Bu=212,Hu=213,Vu=214,Io=0,Lo=1,Do=2,gs=3,zo=4,Uo=5,No=6,ko=7,_a=0,Gu=1,Wu=2,fn=0,Xu=1,qu=2,Yu=3,Jh=4,Zu=5,$u=6,Ju=7;var Ul=300,xs=301,vs=302,Fo=303,Oo=304,Ma=306,js=1e3,Cn=1001,Bo=1002,ai=1003,Ku=1004;var dr=1005;var Li=1006,Ja=1007;var Pn=1008;var Zi=1009,Nl=1010,kl=1011,Qs=1012,Kh=1013,In=1014,Di=1015,or=1016,jh=1017,Qh=1018,ys=1020,Fl=35902,Ol=1021,Bl=1022,Ei=1023,Hl=1024,Vl=1025,fs=1026,_s=1027,tc=1028,ec=1029,Gl=1030,ic=1031;var nc=1033,Vr=33776,Gr=33777,Wr=33778,Xr=33779,Ho=35840,Vo=35841,Go=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37808,$o=37809,Jo=37810,Ko=37811,jo=37812,Qo=37813,th=37814,eh=37815,ih=37816,nh=37817,sh=37818,rh=37819,ah=37820,oh=37821,qr=36492,hh=36494,ch=36495,Wl=36283,lh=36284,uh=36285,dh=36286;var Yr=2300,fh=2301,Ka=2302,Ec=2400,Tc=2401,Ac=2402;var ju=3200,Qu=3201;var sc=0,td=1,ln="",Oe="srgb",Ts="srgb-linear",ba="linear",ge="srgb";var qn=7680;var Rc=519,ed=512,id=513,nd=514,Xl=515,sd=516,rd=517,ad=518,od=519,ph=35044,As=35048;var Cc="300 es",Xi=2e3,Zr=2001,mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pc=1234567,$s=Math.PI/180,tr=180/Math.PI;function qi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[r&255]+We[r>>8&255]+We[r>>16&255]+We[r>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function Ke(r,t,e){return Math.max(t,Math.min(e,r))}function rc(r,t){return(r%t+t)%t}function hd(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function cd(r,t,e){return r!==t?(e-r)/(t-r):0}function Js(r,t,e){return(1-e)*r+e*t}function ld(r,t,e,i){return Js(r,t,1-Math.exp(-e*i))}function ud(r,t=1){return t-Math.abs(rc(r,t*2)-t)}function dd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function fd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function pd(r,t){return r+Math.floor(Math.random()*(t-r+1))}function md(r,t){return r+Math.random()*(t-r)}function gd(r){return r*(.5-Math.random())}function xd(r){r!==void 0&&(Pc=r);let t=Pc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vd(r){return r*$s}function yd(r){return r*tr}function _d(r){return(r&r-1)===0&&r!==0}function Md(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function bd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Sd(r,t,e,i,n){let s=Math.cos,a=Math.sin,o=s(e/2),h=a(e/2),c=s((t+i)/2),l=a((t+i)/2),d=s((t-i)/2),u=a((t-i)/2),f=s((i-t)/2),g=a((i-t)/2);switch(n){case"XYX":r.set(o*l,h*d,h*u,o*c);break;case"YZY":r.set(h*u,o*l,h*d,o*c);break;case"ZXZ":r.set(h*d,h*u,o*l,o*c);break;case"XZX":r.set(o*l,h*g,h*f,o*c);break;case"YXY":r.set(h*f,o*l,h*g,o*c);break;case"ZYZ":r.set(h*g,h*f,o*l,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function wi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function pe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var gn={DEG2RAD:$s,RAD2DEG:tr,generateUUID:qi,clamp:Ke,euclideanModulo:rc,mapLinear:hd,inverseLerp:cd,lerp:Js,damp:ld,pingpong:ud,smoothstep:dd,smootherstep:fd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:xd,degToRad:vd,radToDeg:yd,isPowerOfTwo:_d,ceilPowerOfTwo:Md,floorPowerOfTwo:bd,setQuaternionFromProperEuler:Sd,normalize:pe,denormalize:wi},Vt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class r{constructor(t,e,i,n,s,a,o,h,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,h,c)}set(t,e,i,n,s,a,o,h,c){let l=this.elements;return l[0]=t,l[1]=n,l[2]=o,l[3]=e,l[4]=s,l[5]=h,l[6]=i,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],h=i[6],c=i[1],l=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=n[0],m=n[3],p=n[6],_=n[1],M=n[4],y=n[7],P=n[2],A=n[5],T=n[8];return s[0]=a*x+o*_+h*P,s[3]=a*m+o*M+h*A,s[6]=a*p+o*y+h*T,s[1]=c*x+l*_+d*P,s[4]=c*m+l*M+d*A,s[7]=c*p+l*y+d*T,s[2]=u*x+f*_+g*P,s[5]=u*m+f*M+g*A,s[8]=u*p+f*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8];return e*a*l-e*o*c-i*s*l+i*o*h+n*s*c-n*a*h}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8],d=l*a-o*c,u=o*h-l*s,f=c*s-a*h,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(n*c-l*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(l*e-n*h)*x,t[5]=(n*s-o*e)*x,t[6]=f*x,t[7]=(i*h-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let h=Math.cos(s),c=Math.sin(s);return this.set(i*h,i*c,-i*(h*a+c*o)+a+t,-n*c,n*h,-n*(-c*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ja.makeScale(t,e)),this}rotate(t){return this.premultiply(ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ja=new qt;function ql(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function $r(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function wd(){let r=$r("canvas");return r.style.display="block",r}var Ic={};function Ys(r){r in Ic||(Ic[r]=!0,console.warn(r))}function Ed(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Td(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ad(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(r.r=ps(r.r),r.g=ps(r.g),r.b=ps(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ln?ba:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ps(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Lc=[.64,.33,.3,.6,.15,.06],Dc=[.2126,.7152,.0722],zc=[.3127,.329],Uc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Ts]:{primaries:Lc,whitePoint:zc,transfer:ba,toXYZ:Uc,fromXYZ:Nc,luminanceCoefficients:Dc,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:Lc,whitePoint:zc,transfer:ge,toXYZ:Uc,fromXYZ:Nc,luminanceCoefficients:Dc,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});var Yn,mh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yn===void 0&&(Yn=$r("canvas")),Yn.width=t.width,Yn.height=t.height;let i=Yn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Yn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Yi(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rd=0,Jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Qa(n[a].image)):s.push(Qa(n[a]))}else s=Qa(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Qa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?mh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cd=0,ei=class r extends mn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Cn,n=Cn,s=Li,a=Pn,o=Ei,h=Zi,c=r.DEFAULT_ANISOTROPY,l=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=qi(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=Ul;ei.DEFAULT_ANISOTROPY=1;var xe=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,h=t.elements,c=h[0],l=h[4],d=h[8],u=h[1],f=h[5],g=h[9],x=h[2],m=h[6],p=h[10];if(Math.abs(l-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,P=(p+1)/2,A=(l+u)/4,T=(d+x)/4,C=(g+m)/4;return M>y&&M>P?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=A/i,s=T/i):y>P?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=A/n,s=C/n):P<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(P),i=T/s,n=C/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-l)*(u-l));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-x)/_,this.z=(u-l)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gh=class extends mn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new ei(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Jr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$i=class extends gh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Kr=class extends ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ai,this.minFilter=ai,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xh=class extends ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ai,this.minFilter=ai,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let h=i[n+0],c=i[n+1],l=i[n+2],d=i[n+3],u=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(o===0){t[e+0]=h,t[e+1]=c,t[e+2]=l,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||h!==u||c!==f||l!==g){let m=1-o,p=h*u+c*f+l*g+d*x,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let P=Math.sqrt(M),A=Math.atan2(P,p*_);m=Math.sin(m*A)/P,o=Math.sin(o*A)/P}let y=o*_;if(h=h*m+u*y,c=c*m+f*y,l=l*m+g*y,d=d*m+x*y,m===1-o){let P=1/Math.sqrt(h*h+c*c+l*l+d*d);h*=P,c*=P,l*=P,d*=P}}t[e]=h,t[e+1]=c,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],h=i[n+1],c=i[n+2],l=i[n+3],d=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+l*d+h*f-c*u,t[e+1]=h*g+l*u+c*d-o*f,t[e+2]=c*g+l*f+o*u-h*d,t[e+3]=l*g-o*d-h*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,h=Math.sin,c=o(i/2),l=o(n/2),d=o(s/2),u=h(i/2),f=h(n/2),g=h(s/2);switch(a){case"XYZ":this._x=u*l*d+c*f*g,this._y=c*f*d-u*l*g,this._z=c*l*g+u*f*d,this._w=c*l*d-u*f*g;break;case"YXZ":this._x=u*l*d+c*f*g,this._y=c*f*d-u*l*g,this._z=c*l*g-u*f*d,this._w=c*l*d+u*f*g;break;case"ZXY":this._x=u*l*d-c*f*g,this._y=c*f*d+u*l*g,this._z=c*l*g+u*f*d,this._w=c*l*d-u*f*g;break;case"ZYX":this._x=u*l*d-c*f*g,this._y=c*f*d+u*l*g,this._z=c*l*g-u*f*d,this._w=c*l*d+u*f*g;break;case"YZX":this._x=u*l*d+c*f*g,this._y=c*f*d+u*l*g,this._z=c*l*g-u*f*d,this._w=c*l*d-u*f*g;break;case"XZY":this._x=u*l*d-c*f*g,this._y=c*f*d-u*l*g,this._z=c*l*g+u*f*d,this._w=c*l*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],h=e[9],c=e[2],l=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-h)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(l-h)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(h+l)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,h=e._y,c=e._z,l=e._w;return this._x=i*l+a*o+n*c-s*h,this._y=n*l+a*h+s*o-i*c,this._z=s*l+a*c+i*h-n*o,this._w=a*l-i*o-n*h-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,o),d=Math.sin((1-e)*l)/c,u=Math.sin(e*l)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,h=t.w,c=2*(a*n-o*i),l=2*(o*e-s*n),d=2*(s*i-a*e);return this.x=e+h*c+a*d-o*l,this.y=i+h*l+o*c-s*d,this.z=n+h*d+s*l-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,h=e.z;return this.x=n*h-s*o,this.y=s*a-i*h,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return to.copy(this).projectOnVector(t),this.sub(to)}reflect(t){return this.sub(to.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new L,kc=new mi,Ji=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(s,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fr.copy(i.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),pr.subVectors(this.max,Ns),Zn.subVectors(t.a,Ns),$n.subVectors(t.b,Ns),Jn.subVectors(t.c,Ns),sn.subVectors($n,Zn),rn.subVectors(Jn,$n),_n.subVectors(Zn,Jn);let e=[0,-sn.z,sn.y,0,-rn.z,rn.y,0,-_n.z,_n.y,sn.z,0,-sn.x,rn.z,0,-rn.x,_n.z,0,-_n.x,-sn.y,sn.x,0,-rn.y,rn.x,0,-_n.y,_n.x,0];return!eo(e,Zn,$n,Jn,pr)||(e=[1,0,0,0,1,0,0,0,1],!eo(e,Zn,$n,Jn,pr))?!1:(mr.crossVectors(sn,rn),e=[mr.x,mr.y,mr.z],eo(e,Zn,$n,Jn,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fi=[new L,new L,new L,new L,new L,new L,new L,new L],Mi=new L,fr=new Ji,Zn=new L,$n=new L,Jn=new L,sn=new L,rn=new L,_n=new L,Ns=new L,pr=new L,mr=new L,Mn=new L;function eo(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Mn.fromArray(r,s);let o=n.x*Math.abs(Mn.x)+n.y*Math.abs(Mn.y)+n.z*Math.abs(Mn.z),h=t.dot(Mn),c=e.dot(Mn),l=i.dot(Mn);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}var Pd=new Ji,ks=new L,io=new L,Ki=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ks,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(io)),this.expandByPoint(ks.copy(t.center).sub(io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new L,no=new L,gr=new L,an=new L,so=new L,xr=new L,ro=new L,er=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){no.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),an.copy(this.origin).sub(no);let s=t.distanceTo(e)*.5,a=-this.direction.dot(gr),o=an.dot(this.direction),h=-an.dot(gr),c=an.lengthSq(),l=Math.abs(1-a*a),d,u,f,g;if(l>0)if(d=a*h-o,u=a*o-h,g=s*l,d>=0)if(u>=-g)if(u<=g){let x=1/l;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*h)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*h)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*h)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-h),s),f=-d*d+u*(u+2*h)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-h),s),f=u*(u+2*h)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-h),s),f=-d*d+u*(u+2*h)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*h)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(no).addScaledVector(gr,u),f}intersectSphere(t,e){Oi.subVectors(t.center,this.origin);let i=Oi.dot(this.direction),n=Oi.dot(Oi)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,h=i+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,h,c=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),l>=0?(s=(t.min.y-u.y)*l,a=(t.max.y-u.y)*l):(s=(t.max.y-u.y)*l,a=(t.min.y-u.y)*l),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,h=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,h=(t.min.z-u.z)*d),i>h||o>n)||((o>i||i!==i)&&(i=o),(h<n||n!==n)&&(n=h),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,i,n,s){so.subVectors(e,t),xr.subVectors(i,t),ro.crossVectors(so,xr);let a=this.direction.dot(ro),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;an.subVectors(this.origin,t);let h=o*this.direction.dot(xr.crossVectors(an,xr));if(h<0)return null;let c=o*this.direction.dot(so.cross(an));if(c<0||h+c>a)return null;let l=-o*an.dot(ro);return l<0?null:this.at(l/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class r{constructor(t,e,i,n,s,a,o,h,c,l,d,u,f,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,h,c,l,d,u,f,g,x,m)}set(t,e,i,n,s,a,o,h,c,l,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=h,p[2]=c,p[6]=l,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Kn.setFromMatrixColumn(t,0).length(),s=1/Kn.setFromMatrixColumn(t,1).length(),a=1/Kn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),h=Math.cos(n),c=Math.sin(n),l=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=a*l,f=a*d,g=o*l,x=o*d;e[0]=h*l,e[4]=-h*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-o*h,e[2]=x-u*c,e[6]=g+f*c,e[10]=a*h}else if(t.order==="YXZ"){let u=h*l,f=h*d,g=c*l,x=c*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*l,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*h}else if(t.order==="ZXY"){let u=h*l,f=h*d,g=c*l,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*l,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let u=a*l,f=a*d,g=o*l,x=o*d;e[0]=h*l,e[4]=g*c-f,e[8]=u*c+x,e[1]=h*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let u=a*h,f=a*c,g=o*h,x=o*c;e[0]=h*l,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*l,e[9]=-o*l,e[2]=-c*l,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*h,f=a*c,g=o*h,x=o*c;e[0]=h*l,e[4]=-d,e[8]=c*l,e[1]=u*d+x,e[5]=a*l,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*l,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Id,t,Ld)}lookAt(t,e,i){let n=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),on.crossVectors(i,si),on.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),on.crossVectors(i,si)),on.normalize(),vr.crossVectors(si,on),n[0]=on.x,n[4]=vr.x,n[8]=si.x,n[1]=on.y,n[5]=vr.y,n[9]=si.y,n[2]=on.z,n[6]=vr.z,n[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],h=i[8],c=i[12],l=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],M=i[7],y=i[11],P=i[15],A=n[0],T=n[4],C=n[8],S=n[12],v=n[1],I=n[5],H=n[9],O=n[13],G=n[2],it=n[6],J=n[10],ct=n[14],j=n[3],pt=n[7],xt=n[11],Rt=n[15];return s[0]=a*A+o*v+h*G+c*j,s[4]=a*T+o*I+h*it+c*pt,s[8]=a*C+o*H+h*J+c*xt,s[12]=a*S+o*O+h*ct+c*Rt,s[1]=l*A+d*v+u*G+f*j,s[5]=l*T+d*I+u*it+f*pt,s[9]=l*C+d*H+u*J+f*xt,s[13]=l*S+d*O+u*ct+f*Rt,s[2]=g*A+x*v+m*G+p*j,s[6]=g*T+x*I+m*it+p*pt,s[10]=g*C+x*H+m*J+p*xt,s[14]=g*S+x*O+m*ct+p*Rt,s[3]=_*A+M*v+y*G+P*j,s[7]=_*T+M*I+y*it+P*pt,s[11]=_*C+M*H+y*J+P*xt,s[15]=_*S+M*O+y*ct+P*Rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],h=t[9],c=t[13],l=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*h*d-n*c*d-s*o*u+i*c*u+n*o*f-i*h*f)+x*(+e*h*f-e*c*u+s*a*u-n*a*f+n*c*l-s*h*l)+m*(+e*c*d-e*o*f-s*a*d+i*a*f+s*o*l-i*c*l)+p*(-n*o*l-e*h*d+e*o*u+n*a*d-i*a*u+i*h*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=d*m*c-x*u*c+x*h*f-o*m*f-d*h*p+o*u*p,M=g*u*c-l*m*c-g*h*f+a*m*f+l*h*p-a*u*p,y=l*x*c-g*d*c+g*o*f-a*x*f-l*o*p+a*d*p,P=g*d*h-l*x*h-g*o*u+a*x*u+l*o*m-a*d*m,A=e*_+i*M+n*y+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return t[0]=_*T,t[1]=(x*u*s-d*m*s-x*n*f+i*m*f+d*n*p-i*u*p)*T,t[2]=(o*m*s-x*h*s+x*n*c-i*m*c-o*n*p+i*h*p)*T,t[3]=(d*h*s-o*u*s-d*n*c+i*u*c+o*n*f-i*h*f)*T,t[4]=M*T,t[5]=(l*m*s-g*u*s+g*n*f-e*m*f-l*n*p+e*u*p)*T,t[6]=(g*h*s-a*m*s-g*n*c+e*m*c+a*n*p-e*h*p)*T,t[7]=(a*u*s-l*h*s+l*n*c-e*u*c-a*n*f+e*h*f)*T,t[8]=y*T,t[9]=(g*d*s-l*x*s-g*i*f+e*x*f+l*i*p-e*d*p)*T,t[10]=(a*x*s-g*o*s+g*i*c-e*x*c-a*i*p+e*o*p)*T,t[11]=(l*o*s-a*d*s-l*i*c+e*d*c+a*i*f-e*o*f)*T,t[12]=P*T,t[13]=(l*x*n-g*d*n+g*i*u-e*x*u-l*i*m+e*d*m)*T,t[14]=(g*o*n-a*x*n-g*i*h+e*x*h+a*i*m-e*o*m)*T,t[15]=(a*d*n-l*o*n+l*i*h-e*d*h-a*i*u+e*o*u)*T,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,h=t.z,c=s*a,l=s*o;return this.set(c*a+i,c*o-n*h,c*h+n*o,0,c*o+n*h,l*o+i,l*h-n*a,0,c*h-n*o,l*h+n*a,s*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,h=e._w,c=s+s,l=a+a,d=o+o,u=s*c,f=s*l,g=s*d,x=a*l,m=a*d,p=o*d,_=h*c,M=h*l,y=h*d,P=i.x,A=i.y,T=i.z;return n[0]=(1-(x+p))*P,n[1]=(f+y)*P,n[2]=(g-M)*P,n[3]=0,n[4]=(f-y)*A,n[5]=(1-(u+p))*A,n[6]=(m+_)*A,n[7]=0,n[8]=(g+M)*T,n[9]=(m-_)*T,n[10]=(1-(u+x))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Kn.set(n[0],n[1],n[2]).length(),a=Kn.set(n[4],n[5],n[6]).length(),o=Kn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],bi.copy(this);let c=1/s,l=1/a,d=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=l,bi.elements[5]*=l,bi.elements[6]*=l,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,e.setFromRotationMatrix(bi),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=Xi){let h=this.elements,c=2*s/(e-t),l=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n),f,g;if(o===Xi)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Zr)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=l,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Xi){let h=this.elements,c=1/(e-t),l=1/(i-n),d=1/(a-s),u=(e+t)*c,f=(i+n)*l,g,x;if(o===Xi)g=(a+s)*d,x=-2*d;else if(o===Zr)g=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*c,h[4]=0,h[8]=0,h[12]=-u,h[1]=0,h[5]=2*l,h[9]=0,h[13]=-f,h[2]=0,h[6]=0,h[10]=x,h[14]=-g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Kn=new L,bi=new jt,Id=new L(0,0,0),Ld=new L(1,1,1),on=new L,vr=new L,si=new L,Fc=new jt,Oc=new mi,oi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],h=n[1],c=n[5],l=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dd=0,Bc=new L,jn=new mi,Bi=new jt,yr=new L,Fs=new L,zd=new L,Ud=new mi,Hc=new L(1,0,0),Vc=new L(0,1,0),Gc=new L(0,0,1),Wc={type:"added"},Nd={type:"removed"},Qn={type:"childadded",child:null},ao={type:"childremoved",child:null},Fe=class r extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new L,e=new oi,i=new mi,n=new L(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new qt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jn.setFromAxisAngle(t,e),this.quaternion.multiply(jn),this}rotateOnWorldAxis(t,e){return jn.setFromAxisAngle(t,e),this.quaternion.premultiply(jn),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Vc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Vc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yr.copy(t):yr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Fs,yr,this.up):Bi.lookAt(yr,Fs,this.up),this.quaternion.setFromRotationMatrix(Bi),n&&(Bi.extractRotation(n.matrixWorld),jn.setFromRotationMatrix(Bi),this.quaternion.premultiply(jn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wc),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nd),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wc),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let d=h[c];s(t.shapes,d)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(s(t.materials,this.material[h]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];n.animations.push(s(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),c=a(t.textures),l=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let h=[];for(let c in o){let l=o[c];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Fe.DEFAULT_UP=new L(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new L,Hi=new L,oo=new L,Vi=new L,ts=new L,es=new L,Xc=new L,ho=new L,co=new L,lo=new L,uo=new xe,fo=new xe,po=new xe,un=class r{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Si.subVectors(t,e),n.cross(Si);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Si.subVectors(n,e),Hi.subVectors(i,e),oo.subVectors(t,e);let a=Si.dot(Si),o=Si.dot(Hi),h=Si.dot(oo),c=Hi.dot(Hi),l=Hi.dot(oo),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*h-o*l)*u,g=(a*l-o*h)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,n,s,a,o,h){return this.getBarycoord(t,e,i,n,Vi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,Vi.x),h.addScaledVector(a,Vi.y),h.addScaledVector(o,Vi.z),h)}static getInterpolatedAttribute(t,e,i,n,s,a){return uo.setScalar(0),fo.setScalar(0),po.setScalar(0),uo.fromBufferAttribute(t,e),fo.fromBufferAttribute(t,i),po.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(uo,s.x),a.addScaledVector(fo,s.y),a.addScaledVector(po,s.z),a}static isFrontFacing(t,e,i,n){return Si.subVectors(i,e),Hi.subVectors(t,e),Si.cross(Hi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),Si.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;ts.subVectors(n,i),es.subVectors(s,i),ho.subVectors(t,i);let h=ts.dot(ho),c=es.dot(ho);if(h<=0&&c<=0)return e.copy(i);co.subVectors(t,n);let l=ts.dot(co),d=es.dot(co);if(l>=0&&d<=l)return e.copy(n);let u=h*d-l*c;if(u<=0&&h>=0&&l<=0)return a=h/(h-l),e.copy(i).addScaledVector(ts,a);lo.subVectors(t,s);let f=ts.dot(lo),g=es.dot(lo);if(g>=0&&f<=g)return e.copy(s);let x=f*c-h*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(es,o);let m=l*g-f*d;if(m<=0&&d-l>=0&&f-g>=0)return Xc.subVectors(s,n),o=(d-l)/(d-l+(f-g)),e.copy(n).addScaledVector(Xc,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(i).addScaledVector(ts,a).addScaledVector(es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},_r={h:0,s:0,l:0};function mo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ie.workingColorSpace){if(t=rc(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=mo(a,s,t+1/3),this.g=mo(a,s,t),this.b=mo(a,s,t-1/3)}return ie.toWorkingColorSpace(this,n),this}setStyle(t,e=Oe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=Yl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ie.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Ke(Xe.r*255,0,255))*65536+Math.round(Ke(Xe.g*255,0,255))*256+Math.round(Ke(Xe.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Xe.copy(this),e);let i=Xe.r,n=Xe.g,s=Xe.b,a=Math.max(i,n,s),o=Math.min(i,n,s),h,c,l=(o+a)/2;if(o===a)h=0,c=0;else{let d=a-o;switch(c=l<=.5?d/(a+o):d/(2-a-o),a){case i:h=(n-s)/d+(n<s?6:0);break;case n:h=(s-i)/d+2;break;case s:h=(i-n)/d+4;break}h/=6}return t.h=h,t.s=c,t.l=l,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Oe){ie.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,n=Xe.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(_r);let i=Js(hn.h,_r.h,e),n=Js(hn.s,_r.s,e),s=Js(hn.l,_r.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new yt;yt.NAMES=Yl;var kd=0,Ti=class extends mn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=qi(),this.name="",this.blending=ds,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Po,this.blendEquation=An,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qn,this.stencilZFail=qn,this.stencilZPass=qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==pn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Co&&(i.blendSrc=this.blendSrc),this.blendDst!==Po&&(i.blendDst=this.blendDst),this.blendEquation!==An&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let h=s[o];delete h.metadata,a.push(h)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ye=class extends Ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=_a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new L,Mr=new Vt,ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ph,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ph&&(t.usage=this.usage),t}};var Qr=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ta=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Fd=0,pi=new jt,go=new Fe,is=new L,ri=new Ji,Os=new Ji,ke=new L,_e=class r extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ql(t)?ta:Qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return go.lookAt(t),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{for(let i=0,n=e.count;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(ri.min,Os.min),ri.expandByPoint(ke),ke.addVectors(ri.max,Os.max),ri.expandByPoint(ke)):(ri.expandByPoint(Os.min),ri.expandByPoint(Os.max))}ri.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)ke.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(ke));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)ke.fromBufferAttribute(o,c),h&&(is.fromBufferAttribute(t,c),ke.add(is)),n=Math.max(n,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let C=0;C<i.count;C++)o[C]=new L,h[C]=new L;let c=new L,l=new L,d=new L,u=new Vt,f=new Vt,g=new Vt,x=new L,m=new L;function p(C,S,v){c.fromBufferAttribute(i,C),l.fromBufferAttribute(i,S),d.fromBufferAttribute(i,v),u.fromBufferAttribute(s,C),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,v),l.sub(c),d.sub(c),f.sub(u),g.sub(u);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(l).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(l,-g.x).multiplyScalar(I),o[C].add(x),o[S].add(x),o[v].add(x),h[C].add(m),h[S].add(m),h[v].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,S=_.length;C<S;++C){let v=_[C],I=v.start,H=v.count;for(let O=I,G=I+H;O<G;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new L,y=new L,P=new L,A=new L;function T(C){P.fromBufferAttribute(n,C),A.copy(P);let S=o[C];M.copy(S),M.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(A,S);let I=y.dot(h[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,S=_.length;C<S;++C){let v=_[C],I=v.start,H=v.count;for(let O=I,G=I+H;O<G;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new L,s=new L,a=new L,o=new L,h=new L,c=new L,l=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),l.subVectors(a,s),d.subVectors(n,s),l.cross(d),o.fromBufferAttribute(i,g),h.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(l),h.add(l),c.add(l),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,h.x,h.y,h.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),l.subVectors(a,s),d.subVectors(n,s),l.cross(d),i.setXYZ(u+0,l.x,l.y,l.z),i.setXYZ(u+1,l.x,l.y,l.z),i.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,h){let c=o.array,l=o.itemSize,d=o.normalized,u=new c.constructor(h.length*l),f=0,g=0;for(let x=0,m=h.length;x<m;x++){o.isInterleavedBufferAttribute?f=h[x]*o.data.stride+o.offset:f=h[x]*l;for(let p=0;p<l;p++)u[g++]=c[f++]}return new ve(u,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let h=n[o],c=t(h,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let h=[],c=s[o];for(let l=0,d=c.length;l<d;l++){let u=c[l],f=t(u,i);h.push(f)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let c=i[h];t.data.attributes[h]=c.toJSON(t.data)}let n={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];l.push(f.toJSON(t.data))}l.length>0&&(n[h]=l,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let l=n[c];this.setAttribute(c,l.clone(e))}let s=t.morphAttributes;for(let c in s){let l=[],d=s[c];for(let u=0,f=d.length;u<f;u++)l.push(d[u].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,l=a.length;c<l;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qc=new jt,bn=new er,br=new Ki,Yc=new L,Sr=new L,wr=new L,Er=new L,xo=new L,Tr=new L,Zc=new L,Ar=new L,zt=class extends Fe{constructor(t=new _e,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){Tr.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let l=o[h],d=s[h];l!==0&&(xo.fromBufferAttribute(d,t),a?Tr.addScaledVector(xo,l):Tr.addScaledVector(xo.sub(e),l))}e.add(Tr)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(s),bn.copy(t.ray).recast(t.near),!(br.containsPoint(bn.origin)===!1&&(bn.intersectSphere(br,Yc)===null||bn.origin.distanceToSquared(Yc)>(t.far-t.near)**2))&&(qc.copy(s).invert(),bn.copy(t.ray).applyMatrix4(qc),!(i.boundingBox!==null&&bn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bn)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,h=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,P=M;y<P;y+=3){let A=o.getX(y),T=o.getX(y+1),C=o.getX(y+2);n=Rr(this,p,t,i,c,l,d,A,T,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);n=Rr(this,a,t,i,c,l,d,_,M,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(h.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,P=M;y<P;y+=3){let A=y,T=y+1,C=y+2;n=Rr(this,p,t,i,c,l,d,A,T,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(h.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,M=m+1,y=m+2;n=Rr(this,a,t,i,c,l,d,_,M,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Od(r,t,e,i,n,s,a,o){let h;if(t.side===Ye?h=i.intersectTriangle(a,s,n,!0,o):h=i.intersectTriangle(n,s,a,t.side===pn,o),h===null)return null;Ar.copy(o),Ar.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ar);return c<e.near||c>e.far?null:{distance:c,point:Ar.clone(),object:r}}function Rr(r,t,e,i,n,s,a,o,h,c){r.getVertexPosition(o,Sr),r.getVertexPosition(h,wr),r.getVertexPosition(c,Er);let l=Od(r,t,e,i,Sr,wr,Er,Zc);if(l){let d=new L;un.getBarycoord(Zc,Sr,wr,Er,d),n&&(l.uv=un.getInterpolatedAttribute(n,o,h,c,d,new Vt)),s&&(l.uv1=un.getInterpolatedAttribute(s,o,h,c,d,new Vt)),a&&(l.normal=un.getInterpolatedAttribute(a,o,h,c,d,new L),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let u={a:o,b:h,c,normal:new L,materialIndex:0};un.getNormal(Sr,wr,Er,u.normal),l.face=u,l.barycoord=d}return l}var Bt=class r extends _e{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let h=[],c=[],l=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(h),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(d,2));function g(x,m,p,_,M,y,P,A,T,C,S){let v=y/T,I=P/C,H=y/2,O=P/2,G=A/2,it=T+1,J=C+1,ct=0,j=0,pt=new L;for(let xt=0;xt<J;xt++){let Rt=xt*I-O;for(let Jt=0;Jt<it;Jt++){let le=Jt*v-H;pt[x]=le*_,pt[m]=Rt*M,pt[p]=G,c.push(pt.x,pt.y,pt.z),pt[x]=0,pt[m]=0,pt[p]=A>0?1:-1,l.push(pt.x,pt.y,pt.z),d.push(Jt/T),d.push(1-xt/C),ct+=1}}for(let xt=0;xt<C;xt++)for(let Rt=0;Rt<T;Rt++){let Jt=u+Rt+it*xt,le=u+Rt+it*(xt+1),Q=u+(Rt+1)+it*(xt+1),ot=u+(Rt+1)+it*xt;h.push(Jt,le,ot),h.push(le,Q,ot),j+=6}o.addGroup(f,j,S),f+=j,u+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ms(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Je(r){let t={};for(let e=0;e<r.length;e++){let i=Ms(r[e]);for(let n in i)t[n]=i[n]}return t}function Bd(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Zl(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Hd={clone:Ms,merge:Je},Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=Gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ea=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=new L,$c=new Vt,Jc=new Vt,qe=class extends ea{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cn.x,cn.y).multiplyScalar(-t/cn.z),cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cn.x,cn.y).multiplyScalar(-t/cn.z)}getViewSize(t,e){return this.getViewBounds(t,$c,Jc),e.subVectors(Jc,$c)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($s*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/h,e-=a.offsetY*i/c,n*=a.width/h,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,ss=1,vh=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new qe(ns,ss,t,e);n.layers=this.layers,this.add(n);let s=new qe(ns,ss,t,e);s.layers=this.layers,this.add(s);let a=new qe(ns,ss,t,e);a.layers=this.layers,this.add(a);let o=new qe(ns,ss,t,e);o.layers=this.layers,this.add(o);let h=new qe(ns,ss,t,e);h.layers=this.layers,this.add(h);let c=new qe(ns,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,h]=e;for(let c of e)this.remove(c);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,h,c,l]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,h),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,l),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ia=class extends ei{constructor(t,e,i,n,s,a,o,h,c,l){t=t!==void 0?t:[],e=e!==void 0?e:xs,super(t,e,i,n,s,a,o,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yh=class extends $i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ia(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Li}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Bt(5,5,5),s=new gi({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:dn});s.uniforms.tEquirect.value=e;let a=new zt(n,s),o=e.minFilter;return e.minFilter===Pn&&(e.minFilter=Li),new vh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},vo=new L,Wd=new L,Xd=new qt,Wi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=vo.subVectors(i,e).cross(Wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(vo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xd.getNormalMatrix(t),n=this.coplanarPoint(vo).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sn=new Ki,Cr=new L,ir=class{constructor(t=new Wi,e=new Wi,i=new Wi,n=new Wi,s=new Wi,a=new Wi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi){let i=this.planes,n=t.elements,s=n[0],a=n[1],o=n[2],h=n[3],c=n[4],l=n[5],d=n[6],u=n[7],f=n[8],g=n[9],x=n[10],m=n[11],p=n[12],_=n[13],M=n[14],y=n[15];if(i[0].setComponents(h-s,u-c,m-f,y-p).normalize(),i[1].setComponents(h+s,u+c,m+f,y+p).normalize(),i[2].setComponents(h+a,u+l,m+g,y+_).normalize(),i[3].setComponents(h-a,u-l,m-g,y-_).normalize(),i[4].setComponents(h-o,u-d,m-x,y-M).normalize(),e===Xi)i[5].setComponents(h+o,u+d,m+x,y+M).normalize();else if(e===Zr)i[5].setComponents(o,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sn)}intersectsSprite(t){return Sn.center.set(0,0,0),Sn.radius=.7071067811865476,Sn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Cr.x=n.normal.x>0?t.max.x:t.min.x,Cr.y=n.normal.y>0?t.max.y:t.min.y,Cr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $l(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function qd(r){let t=new WeakMap;function e(o,h){let c=o.array,l=o.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(h,u),r.bufferData(h,c,l),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,h,c){let l=h.array,d=h.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,l);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];r.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(r.deleteBuffer(h.buffer),t.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,h),c.version=o.version}}return{get:n,remove:s,update:a}}var hi=class r extends _e{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),h=Math.floor(n),c=o+1,l=h+1,d=t/o,u=e/h,f=[],g=[],x=[],m=[];for(let p=0;p<l;p++){let _=p*u-a;for(let M=0;M<c;M++){let y=M*d-s;g.push(y,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let _=0;_<o;_++){let M=_+c*p,y=_+c*(p+1),P=_+1+c*(p+1),A=_+1+c*p;f.push(M,y,A),f.push(y,P,A)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ef=`#ifdef USE_BATCHING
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
#endif`,nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,of=`#ifdef USE_IRIDESCENCE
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
#endif`,hf=`#ifdef USE_BUMPMAP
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,vf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yf=`vec3 transformedNormal = objectNormal;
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
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,qf=`struct PhysicalMaterial {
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
}`,Yf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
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
#endif`,lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lp=`float getShadowMask() {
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
}`,Dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,em=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,cm=`#define LAMBERT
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
}`,lm=`#define LAMBERT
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
}`,um=`#define MATCAP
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
}`,dm=`#define MATCAP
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
}`,fm=`#define NORMAL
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
}`,pm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,vm=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,_m=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,wm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Yd,alphahash_pars_fragment:Zd,alphamap_fragment:$d,alphamap_pars_fragment:Jd,alphatest_fragment:Kd,alphatest_pars_fragment:jd,aomap_fragment:Qd,aomap_pars_fragment:tf,batching_pars_vertex:ef,batching_vertex:nf,begin_vertex:sf,beginnormal_vertex:rf,bsdfs:af,iridescence_fragment:of,bumpmap_pars_fragment:hf,clipping_planes_fragment:cf,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:uf,clipping_planes_vertex:df,color_fragment:ff,color_pars_fragment:pf,color_pars_vertex:mf,color_vertex:gf,common:xf,cube_uv_reflection_fragment:vf,defaultnormal_vertex:yf,displacementmap_pars_vertex:_f,displacementmap_vertex:Mf,emissivemap_fragment:bf,emissivemap_pars_fragment:Sf,colorspace_fragment:wf,colorspace_pars_fragment:Ef,envmap_fragment:Tf,envmap_common_pars_fragment:Af,envmap_pars_fragment:Rf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:Bf,envmap_vertex:Pf,fog_vertex:If,fog_pars_vertex:Lf,fog_fragment:Df,fog_pars_fragment:zf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Nf,lights_lambert_fragment:kf,lights_lambert_pars_fragment:Ff,lights_pars_begin:Of,lights_toon_fragment:Hf,lights_toon_pars_fragment:Vf,lights_phong_fragment:Gf,lights_phong_pars_fragment:Wf,lights_physical_fragment:Xf,lights_physical_pars_fragment:qf,lights_fragment_begin:Yf,lights_fragment_maps:Zf,lights_fragment_end:$f,logdepthbuf_fragment:Jf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:Qf,map_fragment:tp,map_pars_fragment:ep,map_particle_fragment:ip,map_particle_pars_fragment:np,metalnessmap_fragment:sp,metalnessmap_pars_fragment:rp,morphinstance_vertex:ap,morphcolor_vertex:op,morphnormal_vertex:hp,morphtarget_pars_vertex:cp,morphtarget_vertex:lp,normal_fragment_begin:up,normal_fragment_maps:dp,normal_pars_fragment:fp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:yp,iridescence_pars_fragment:_p,opaque_fragment:Mp,packing:bp,premultiplied_alpha_fragment:Sp,project_vertex:wp,dithering_fragment:Ep,dithering_pars_fragment:Tp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Ip,shadowmask_pars_fragment:Lp,skinbase_vertex:Dp,skinning_pars_vertex:zp,skinning_vertex:Up,skinnormal_vertex:Np,specularmap_fragment:kp,specularmap_pars_fragment:Fp,tonemapping_fragment:Op,tonemapping_pars_fragment:Bp,transmission_fragment:Hp,transmission_pars_fragment:Vp,uv_pars_fragment:Gp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:qp,background_vert:Yp,background_frag:Zp,backgroundCube_vert:$p,backgroundCube_frag:Jp,cube_vert:Kp,cube_frag:jp,depth_vert:Qp,depth_frag:tm,distanceRGBA_vert:em,distanceRGBA_frag:im,equirect_vert:nm,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:am,meshbasic_vert:om,meshbasic_frag:hm,meshlambert_vert:cm,meshlambert_frag:lm,meshmatcap_vert:um,meshmatcap_frag:dm,meshnormal_vert:fm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:xm,meshphysical_frag:vm,meshtoon_vert:ym,meshtoon_frag:_m,points_vert:Mm,points_frag:bm,shadow_vert:Sm,shadow_frag:wm,sprite_vert:Em,sprite_frag:Tm},dt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Ii={basic:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new yt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Je([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Je([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new yt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Je([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Je([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Je([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Je([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Je([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Je([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Je([dt.common,dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Je([dt.lights,dt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Ii.physical={uniforms:Je([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Pr={r:0,b:0,g:0},wn=new oi,Am=new jt;function Rm(r,t,e,i,n,s,a){let o=new yt(0),h=s===!0?0:1,c,l,d=null,u=0,f=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function x(_){let M=!1,y=g(_);y===null?p(o,h):y&&y.isColor&&(p(y,1),M=!0);let P=r.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,M){let y=g(M);y&&(y.isCubeTexture||y.mapping===Ma)?(l===void 0&&(l=new zt(new Bt(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Ms(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),wn.copy(M.backgroundRotation),wn.x*=-1,wn.y*=-1,wn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wn.y*=-1,wn.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(wn)),l.material.toneMapped=ie.getTransfer(y.colorSpace)!==ge,(d!==y||u!==y.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,f=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new zt(new hi(2,2),new gi({name:"BackgroundMaterial",uniforms:Ms(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ie.getTransfer(y.colorSpace)!==ge,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Pr,Zl(r)),i.buffers.color.setClear(Pr.r,Pr.g,Pr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),h=M,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,p(o,h)},render:x,addToRenderList:m}}function Cm(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,a=!1;function o(v,I,H,O,G){let it=!1,J=d(O,H,I);s!==J&&(s=J,c(s.object)),it=f(v,O,H,G),it&&g(v,O,H,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,y(v,I,H,O),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function h(){return r.createVertexArray()}function c(v){return r.bindVertexArray(v)}function l(v){return r.deleteVertexArray(v)}function d(v,I,H){let O=H.wireframe===!0,G=i[v.id];G===void 0&&(G={},i[v.id]=G);let it=G[I.id];it===void 0&&(it={},G[I.id]=it);let J=it[O];return J===void 0&&(J=u(h()),it[O]=J),J}function u(v){let I=[],H=[],O=[];for(let G=0;G<e;G++)I[G]=0,H[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,I,H,O){let G=s.attributes,it=I.attributes,J=0,ct=H.getAttributes();for(let j in ct)if(ct[j].location>=0){let xt=G[j],Rt=it[j];if(Rt===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Rt=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Rt=v.instanceColor)),xt===void 0||xt.attribute!==Rt||Rt&&xt.data!==Rt.data)return!0;J++}return s.attributesNum!==J||s.index!==O}function g(v,I,H,O){let G={},it=I.attributes,J=0,ct=H.getAttributes();for(let j in ct)if(ct[j].location>=0){let xt=it[j];xt===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor));let Rt={};Rt.attribute=xt,xt&&xt.data&&(Rt.data=xt.data),G[j]=Rt,J++}s.attributes=G,s.attributesNum=J,s.index=O}function x(){let v=s.newAttributes;for(let I=0,H=v.length;I<H;I++)v[I]=0}function m(v){p(v,0)}function p(v,I){let H=s.newAttributes,O=s.enabledAttributes,G=s.attributeDivisors;H[v]=1,O[v]===0&&(r.enableVertexAttribArray(v),O[v]=1),G[v]!==I&&(r.vertexAttribDivisor(v,I),G[v]=I)}function _(){let v=s.newAttributes,I=s.enabledAttributes;for(let H=0,O=I.length;H<O;H++)I[H]!==v[H]&&(r.disableVertexAttribArray(H),I[H]=0)}function M(v,I,H,O,G,it,J){J===!0?r.vertexAttribIPointer(v,I,H,G,it):r.vertexAttribPointer(v,I,H,O,G,it)}function y(v,I,H,O){x();let G=O.attributes,it=H.getAttributes(),J=I.defaultAttributeValues;for(let ct in it){let j=it[ct];if(j.location>=0){let pt=G[ct];if(pt===void 0&&(ct==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),ct==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor)),pt!==void 0){let xt=pt.normalized,Rt=pt.itemSize,Jt=t.get(pt);if(Jt===void 0)continue;let le=Jt.buffer,Q=Jt.type,ot=Jt.bytesPerElement,_t=Q===r.INT||Q===r.UNSIGNED_INT||pt.gpuType===Kh;if(pt.isInterleavedBufferAttribute){let ut=pt.data,Dt=ut.stride,Ft=pt.offset;if(ut.isInstancedInterleavedBuffer){for(let Zt=0;Zt<j.locationSize;Zt++)p(j.location+Zt,ut.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Zt=0;Zt<j.locationSize;Zt++)m(j.location+Zt);r.bindBuffer(r.ARRAY_BUFFER,le);for(let Zt=0;Zt<j.locationSize;Zt++)M(j.location+Zt,Rt/j.locationSize,Q,xt,Dt*ot,(Ft+Rt/j.locationSize*Zt)*ot,_t)}else{if(pt.isInstancedBufferAttribute){for(let ut=0;ut<j.locationSize;ut++)p(j.location+ut,pt.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let ut=0;ut<j.locationSize;ut++)m(j.location+ut);r.bindBuffer(r.ARRAY_BUFFER,le);for(let ut=0;ut<j.locationSize;ut++)M(j.location+ut,Rt/j.locationSize,Q,xt,Rt*ot,Rt/j.locationSize*ut*ot,_t)}}else if(J!==void 0){let xt=J[ct];if(xt!==void 0)switch(xt.length){case 2:r.vertexAttrib2fv(j.location,xt);break;case 3:r.vertexAttrib3fv(j.location,xt);break;case 4:r.vertexAttrib4fv(j.location,xt);break;default:r.vertexAttrib1fv(j.location,xt)}}}}_()}function P(){C();for(let v in i){let I=i[v];for(let H in I){let O=I[H];for(let G in O)l(O[G].object),delete O[G];delete I[H]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;let I=i[v.id];for(let H in I){let O=I[H];for(let G in O)l(O[G].object),delete O[G];delete I[H]}delete i[v.id]}function T(v){for(let I in i){let H=i[I];if(H[v.id]===void 0)continue;let O=H[v.id];for(let G in O)l(O[G].object),delete O[G];delete H[v.id]}}function C(){S(),a=!0,s!==n&&(s=n,c(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Pm(r,t,e){let i;function n(c){i=c}function s(c,l){r.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,d){d!==0&&(r.drawArraysInstanced(i,c,l,d),e.update(l,i,d))}function o(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let f=0;for(let g=0;g<d;g++)f+=l[g];e.update(f,i,1)}function h(c,l,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],l[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,l,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=l[x]*u[x];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function Im(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(T){return!(T!==Ei&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Zi&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Di&&!C)}function h(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:P,maxSamples:A}}function Lm(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Wi,o=new qt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=l(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!n||g===null||g.length===0||s&&!m)s?l(null):c();else{let _=s?0:i,M=_*4,y=p.clippingState||null;h.value=y,y=l(g,u,M,f);for(let P=0;P!==M;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=h.value,g!==!0||m===null){let p=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==x;++M,y+=4)a.copy(d[M]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Dm(r){let t=new WeakMap;function e(a,o){return o===Fo?a.mapping=xs:o===Oo&&(a.mapping=vs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fo||o===Oo)if(t.has(a)){let h=t.get(a).texture;return e(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new yh(h.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var na=class extends ea{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,h=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},us=4,Kc=[.125,.215,.35,.446,.526,.582],Rn=20,yo=new na,jc=new yt,_o=null,Mo=0,bo=0,So=!1,Tn=(1+Math.sqrt(5))/2,rs=1/Tn,Qc=[new L(-Tn,rs,0),new L(Tn,rs,0),new L(-rs,0,Tn),new L(rs,0,Tn),new L(0,Tn,-rs),new L(0,Tn,rs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){_o=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_o,Mo,bo),this._renderer.xr.enabled=So,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_o=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:or,format:Ei,colorSpace:Ts,depthBuffer:!1},n=tl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(s)),this._blurMaterial=Um(s,t,e)}return n}_compileMaterial(t){let e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,i,n){let o=new qe(90,1,e,i),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,u=l.toneMapping;l.getClearColor(jc),l.toneMapping=fn,l.autoClear=!1;let f=new ye({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new zt(new Bt,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(jc),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,h[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,h[p]),o.lookAt(0,c[p],0)):(o.up.set(0,h[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;Ir(n,_*M,p>2?M:0,M,M),l.setRenderTarget(n),x&&l.render(g,o),l.render(t,o)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=u,l.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===xs||t.mapping===vs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=el());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new zt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let h=this._cubeSize;Ir(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(a,yo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Qc[(n-s-1)%Qc.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,d=new zt(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Rn-1),x=s/g,m=isFinite(s)?1+Math.floor(l*x):Rn;m>Rn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rn}`);let p=[],_=0;for(let T=0;T<Rn;++T){let C=T/x,S=Math.exp(-C*C/2);p.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;let y=this._sizeLods[n],P=3*y*(n>M-us?n-M+us:0),A=4*(this._cubeSize-y);Ir(e,P,A,3*y,2*y),h.setRenderTarget(e),h.render(d,yo)}};function zm(r){let t=[],e=[],i=[],n=r,s=r-us+1+Kc.length;for(let a=0;a<s;a++){let o=Math.pow(2,n);e.push(o);let h=1/o;a>r-us?h=Kc[a-r+us-1]:a===0&&(h=0),i.push(h);let c=1/(o-2),l=-c,d=1+c,u=[l,l,d,l,d,d,l,l,d,d,l,d],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),M=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let A=0;A<f;A++){let T=A%3*2/3-1,C=A>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];_.set(S,x*g*A),M.set(u,m*g*A);let v=[A,A,A,A,A,A];y.set(v,p*g*A)}let P=new _e;P.setAttribute("position",new ve(_,x)),P.setAttribute("uv",new ve(M,m)),P.setAttribute("faceIndex",new ve(y,p)),t.push(P),n>us&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tl(r,t,e){let i=new $i(r,t,e);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ir(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Um(r,t,e){let i=new Float32Array(Rn),n=new L(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Rn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ac(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function el(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function il(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function ac(){return`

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
	`}function Nm(r){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let h=o.mapping,c=h===Fo||h===Oo,l=h===xs||h===vs;if(c||l){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new sa(r)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||l&&f&&n(f)?(e===null&&(e=new sa(r)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function n(o){let h=0,c=6;for(let l=0;l<c;l++)o[l]!==void 0&&h++;return h===c}function s(o){let h=o.target;h.removeEventListener("dispose",s);let c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function km(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Fm(r,t,e,i){let n={},s=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete n[u.id];let f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function h(d){let u=d.attributes;for(let g in u)t.update(u[g],r.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let M=0,y=_.length;M<y;M+=3){let P=_[M+0],A=_[M+1],T=_[M+2];u.push(P,A,A,T,T,P)}}else if(g!==void 0){let _=g.array;x=g.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let P=M+0,A=M+1,T=M+2;u.push(P,A,A,T,T,P)}}else return;let m=new(ql(u)?ta:Qr)(u,1);m.version=x;let p=s.get(d);p&&t.remove(p),s.set(d,m)}function l(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:h,getWireframeAttribute:l}}function Om(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function h(u,f){r.drawElements(i,f,s,u*a),e.update(f,i,1)}function c(u,f,g){g!==0&&(r.drawElementsInstanced(i,f,s,u*a,g),e.update(f,i,g))}function l(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function Bm(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Hm(r,t,e){let i=new WeakMap,n=new xe;function s(a,o,h){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l!==void 0?l.length:0,u=i.get(o);if(u===void 0||u.count!==d){let S=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*P*4*d),T=new Kr(A,y,P,d);T.type=Di,T.needsUpdate=!0;let C=M*4;for(let v=0;v<d;v++){let I=m[v],H=p[v],O=_[v],G=y*P*4*v;for(let it=0;it<I.count;it++){let J=it*C;f===!0&&(n.fromBufferAttribute(I,it),A[G+J+0]=n.x,A[G+J+1]=n.y,A[G+J+2]=n.z,A[G+J+3]=0),g===!0&&(n.fromBufferAttribute(H,it),A[G+J+4]=n.x,A[G+J+5]=n.y,A[G+J+6]=n.z,A[G+J+7]=0),x===!0&&(n.fromBufferAttribute(O,it),A[G+J+8]=n.x,A[G+J+9]=n.y,A[G+J+10]=n.z,A[G+J+11]=O.itemSize===4?n.w:1)}}u={count:d,texture:T,size:new Vt(y,P)},i.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;h.getUniforms().setValue(r,"morphTargetBaseInfluence",g),h.getUniforms().setValue(r,"morphTargetInfluences",c)}h.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),h.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Vm(r,t,e,i){let n=new WeakMap;function s(h){let c=i.render.frame,l=h.geometry,d=t.get(h,l);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),n.get(h)!==c&&(e.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,r.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let u=h.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function a(){n=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}var ra=class extends ei{constructor(t,e,i,n,s,a,o,h,c,l=fs){if(l!==fs&&l!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===fs&&(i=In),i===void 0&&l===_s&&(i=ys),super(null,n,s,a,o,h,l,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ai,this.minFilter=h!==void 0?h:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jl=new ei,nl=new ra(1,1),Kl=new Kr,jl=new xh,Ql=new ia,sl=[],rl=[],al=new Float32Array(16),ol=new Float32Array(9),hl=new Float32Array(4);function Rs(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=sl[n];if(s===void 0&&(s=new Float32Array(n),sl[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ze(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ue(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Sa(r,t){let e=rl[t];e===void 0&&(e=new Int32Array(t),rl[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Gm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Wm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2fv(this.addr,t),Ue(e,t)}}function Xm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;r.uniform3fv(this.addr,t),Ue(e,t)}}function qm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4fv(this.addr,t),Ue(e,t)}}function Ym(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(ze(e,i))return;hl.set(i),r.uniformMatrix2fv(this.addr,!1,hl),Ue(e,i)}}function Zm(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(ze(e,i))return;ol.set(i),r.uniformMatrix3fv(this.addr,!1,ol),Ue(e,i)}}function $m(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(ze(e,i))return;al.set(i),r.uniformMatrix4fv(this.addr,!1,al),Ue(e,i)}}function Jm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Km(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2iv(this.addr,t),Ue(e,t)}}function jm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3iv(this.addr,t),Ue(e,t)}}function Qm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4iv(this.addr,t),Ue(e,t)}}function t0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function e0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;r.uniform2uiv(this.addr,t),Ue(e,t)}}function i0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;r.uniform3uiv(this.addr,t),Ue(e,t)}}function n0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;r.uniform4uiv(this.addr,t),Ue(e,t)}}function s0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(nl.compareFunction=Xl,s=nl):s=Jl,e.setTexture2D(t||s,n)}function r0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||jl,n)}function a0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ql,n)}function o0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Kl,n)}function h0(r){switch(r){case 5126:return Gm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return Ym;case 35675:return Zm;case 35676:return $m;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return jm;case 35669:case 35673:return Qm;case 5125:return t0;case 36294:return e0;case 36295:return i0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return o0}}function c0(r,t){r.uniform1fv(this.addr,t)}function l0(r,t){let e=Rs(t,this.size,2);r.uniform2fv(this.addr,e)}function u0(r,t){let e=Rs(t,this.size,3);r.uniform3fv(this.addr,e)}function d0(r,t){let e=Rs(t,this.size,4);r.uniform4fv(this.addr,e)}function f0(r,t){let e=Rs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function p0(r,t){let e=Rs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function m0(r,t){let e=Rs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function g0(r,t){r.uniform1iv(this.addr,t)}function x0(r,t){r.uniform2iv(this.addr,t)}function v0(r,t){r.uniform3iv(this.addr,t)}function y0(r,t){r.uniform4iv(this.addr,t)}function _0(r,t){r.uniform1uiv(this.addr,t)}function M0(r,t){r.uniform2uiv(this.addr,t)}function b0(r,t){r.uniform3uiv(this.addr,t)}function S0(r,t){r.uniform4uiv(this.addr,t)}function w0(r,t,e){let i=this.cache,n=t.length,s=Sa(e,n);ze(i,s)||(r.uniform1iv(this.addr,s),Ue(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Jl,s[a])}function E0(r,t,e){let i=this.cache,n=t.length,s=Sa(e,n);ze(i,s)||(r.uniform1iv(this.addr,s),Ue(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||jl,s[a])}function T0(r,t,e){let i=this.cache,n=t.length,s=Sa(e,n);ze(i,s)||(r.uniform1iv(this.addr,s),Ue(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Ql,s[a])}function A0(r,t,e){let i=this.cache,n=t.length,s=Sa(e,n);ze(i,s)||(r.uniform1iv(this.addr,s),Ue(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Kl,s[a])}function R0(r){switch(r){case 5126:return c0;case 35664:return l0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return x0;case 35668:case 35672:return v0;case 35669:case 35673:return y0;case 5125:return _0;case 36294:return M0;case 36295:return b0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}var _h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=h0(e.type)}},Mh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R0(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},wo=/(\w+)(\])?(\[|\.)?/g;function cl(r,t){r.seq.push(t),r.map[t.id]=t}function C0(r,t,e){let i=r.name,n=i.length;for(wo.lastIndex=0;;){let s=wo.exec(i),a=wo.lastIndex,o=s[1],h=s[2]==="]",c=s[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===n){cl(e,c===void 0?new _h(o,r,t):new Mh(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new bh(o),cl(e,d)),e=d}}}var ms=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);C0(s,a,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ll(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var P0=37297,I0=0;function L0(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ul=new qt;function D0(r){ie._getMatrix(ul,ie.workingColorSpace,r);let t=`mat3( ${ul.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(r)){case ba:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function dl(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+L0(r.getShaderSource(t),a)}else return n}function z0(r,t){let e=D0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U0(r,t){let e;switch(t){case Xu:e="Linear";break;case qu:e="Reinhard";break;case Yu:e="Cineon";break;case Jh:e="ACESFilmic";break;case $u:e="AgX";break;case Ju:e="Neutral";break;case Zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lr=new L;function N0(){ie.getLuminanceCoefficients(Lr);let r=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function F0(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function O0(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Zs(r){return r!==""}function fl(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(r){return r.replace(B0,V0)}var H0=new Map;function V0(r,t){let e=$t[t];if(e===void 0){let i=H0.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Sh(e)}var G0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(r){return r.replace(G0,W0)}function W0(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function gl(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function X0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===zl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function q0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case xs:case vs:t="ENVMAP_TYPE_CUBE";break;case Ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Y0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function Z0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case _a:t="ENVMAP_BLENDING_MULTIPLY";break;case Gu:t="ENVMAP_BLENDING_MIX";break;case Wu:t="ENVMAP_BLENDING_ADD";break}return t}function $0(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function J0(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,h=X0(e),c=q0(e),l=Y0(e),d=Z0(e),u=$0(e),f=k0(e),g=F0(s),x=n.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),p.length>0&&(p+=`
`)):(m=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),p=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fn?"#define TONE_MAPPING":"",e.toneMapping!==fn?$t.tonemapping_pars_fragment:"",e.toneMapping!==fn?U0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,z0("linearToOutputTexel",e.outputColorSpace),N0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=Sh(a),a=fl(a,e),a=pl(a,e),o=Sh(o),o=fl(o,e),o=pl(o,e),a=ml(a),o=ml(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+a,y=_+p+o,P=ll(n,n.VERTEX_SHADER,M),A=ll(n,n.FRAGMENT_SHADER,y);n.attachShader(x,P),n.attachShader(x,A),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function T(I){if(r.debug.checkShaderErrors){let H=n.getProgramInfoLog(x).trim(),O=n.getShaderInfoLog(P).trim(),G=n.getShaderInfoLog(A).trim(),it=!0,J=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(it=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,P,A);else{let ct=dl(n,P,"vertex"),j=dl(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+ct+`
`+j)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||G==="")&&(J=!1);J&&(I.diagnostics={runnable:it,programLog:H,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:p}})}n.deleteShader(P),n.deleteShader(A),C=new ms(n,x),S=O0(n,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=n.getProgramParameter(x,P0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}var K0=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eh(t),e.set(t,i)),i}},Eh=class{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}};function j0(r,t,e,i,n,s,a){let o=new jr,h=new wh,c=new Set,l=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,I,H,O){let G=H.fog,it=O.geometry,J=S.isMeshStandardMaterial?H.environment:null,ct=(S.isMeshStandardMaterial?e:t).get(S.envMap||J),j=ct&&ct.mapping===Ma?ct.image.height:null,pt=g[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let xt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Rt=xt!==void 0?xt.length:0,Jt=0;it.morphAttributes.position!==void 0&&(Jt=1),it.morphAttributes.normal!==void 0&&(Jt=2),it.morphAttributes.color!==void 0&&(Jt=3);let le,Q,ot,_t;if(pt){let Wt=Ii[pt];le=Wt.vertexShader,Q=Wt.fragmentShader}else le=S.vertexShader,Q=S.fragmentShader,h.update(S),ot=h.getVertexShaderID(S),_t=h.getFragmentShaderID(S);let ut=r.getRenderTarget(),Dt=r.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,Zt=O.isBatchedMesh===!0,Me=!!S.map,Qt=!!S.matcap,Ae=!!ct,N=!!S.aoMap,Ve=!!S.lightMap,Kt=!!S.bumpMap,Ot=!!S.normalMap,Ct=!!S.displacementMap,se=!!S.emissiveMap,Tt=!!S.metalnessMap,E=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,nt=S.dispersion>0,rt=S.iridescence>0,tt=S.sheen>0,Mt=S.transmission>0,ft=b&&!!S.anisotropyMap,gt=V&&!!S.clearcoatMap,te=V&&!!S.clearcoatNormalMap,at=V&&!!S.clearcoatRoughnessMap,vt=rt&&!!S.iridescenceMap,Ut=rt&&!!S.iridescenceThicknessMap,z=tt&&!!S.sheenColorMap,B=tt&&!!S.sheenRoughnessMap,q=!!S.specularMap,K=!!S.specularColorMap,et=!!S.specularIntensityMap,R=Mt&&!!S.transmissionMap,Y=Mt&&!!S.thicknessMap,F=!!S.gradientMap,D=!!S.alphaMap,Z=S.alphaTest>0,$=!!S.alphaHash,ht=!!S.extensions,ee=fn;S.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ee=r.toneMapping);let re={shaderID:pt,shaderType:S.type,shaderName:S.name,vertexShader:le,fragmentShader:Q,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:_t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Zt,batchingColor:Zt&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ut===null?r.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ts,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:Qt,envMap:Ae,envMapMode:Ae&&ct.mapping,envMapCubeUVHeight:j,aoMap:N,lightMap:Ve,bumpMap:Kt,normalMap:Ot,displacementMap:u&&Ct,emissiveMap:se,normalMapObjectSpace:Ot&&S.normalMapType===td,normalMapTangentSpace:Ot&&S.normalMapType===sc,metalnessMap:Tt,roughnessMap:E,anisotropy:b,anisotropyMap:ft,clearcoat:V,clearcoatMap:gt,clearcoatNormalMap:te,clearcoatRoughnessMap:at,dispersion:nt,iridescence:rt,iridescenceMap:vt,iridescenceThicknessMap:Ut,sheen:tt,sheenColorMap:z,sheenRoughnessMap:B,specularMap:q,specularColorMap:K,specularIntensityMap:et,transmission:Mt,transmissionMap:R,thicknessMap:Y,gradientMap:F,opaque:S.transparent===!1&&S.blending===ds&&S.alphaToCoverage===!1,alphaMap:D,alphaTest:Z,alphaHash:$,combine:S.combine,mapUv:Me&&x(S.map.channel),aoMapUv:N&&x(S.aoMap.channel),lightMapUv:Ve&&x(S.lightMap.channel),bumpMapUv:Kt&&x(S.bumpMap.channel),normalMapUv:Ot&&x(S.normalMap.channel),displacementMapUv:Ct&&x(S.displacementMap.channel),emissiveMapUv:se&&x(S.emissiveMap.channel),metalnessMapUv:Tt&&x(S.metalnessMap.channel),roughnessMapUv:E&&x(S.roughnessMap.channel),anisotropyMapUv:ft&&x(S.anisotropyMap.channel),clearcoatMapUv:gt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:z&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:B&&x(S.sheenRoughnessMap.channel),specularMapUv:q&&x(S.specularMap.channel),specularColorMapUv:K&&x(S.specularColorMap.channel),specularIntensityMapUv:et&&x(S.specularIntensityMap.channel),transmissionMapUv:R&&x(S.transmissionMap.channel),thicknessMapUv:Y&&x(S.thicknessMap.channel),alphaMapUv:D&&x(S.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(Ot||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!it.attributes.uv&&(Me||D),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Dt,skinning:O.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Jt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:ee,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ti,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ht&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&S.extensions.multiDraw===!0||Zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(_(v,S),M(v,S),v.push(r.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function _(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let v=g[S.type],I;if(v){let H=Ii[v];I=Hd.clone(H.uniforms)}else I=S.uniforms;return I}function P(S,v){let I;for(let H=0,O=l.length;H<O;H++){let G=l[H];if(G.cacheKey===v){I=G,++I.usedTimes;break}}return I===void 0&&(I=new J0(r,v,S,s),l.push(I)),I}function A(S){if(--S.usedTimes===0){let v=l.indexOf(S);l[v]=l[l.length-1],l.pop(),S.destroy()}}function T(S){h.remove(S)}function C(){h.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:A,releaseShaderCache:T,programs:l,dispose:C}}function Q0(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,h){r.get(a)[o]=h}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function tg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function xl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function vl(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(d,u,f,g,x,m){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function o(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function h(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||tg),i.length>1&&i.sort(u||xl),n.length>1&&n.sort(u||xl)}function l(){for(let d=t,u=r.length;d<u;d++){let f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:h,finish:l,sort:c}}function eg(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new vl,r.set(i,[a])):n>=s.length?(a=new vl,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function ig(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new yt};break;case"SpotLight":e={position:new L,direction:new L,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new L,halfWidth:new L,halfHeight:new L};break}return r[t.id]=e,e}}}function ng(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var sg=0;function rg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function ag(r){let t=new ig,e=ng(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let n=new L,s=new jt,a=new jt;function o(c){let l=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,M=0,y=0,P=0,A=0,T=0;c.sort(rg);for(let S=0,v=c.length;S<v;S++){let I=c[S],H=I.color,O=I.intensity,G=I.distance,it=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=H.r*O,d+=H.g*O,u+=H.b*O;else if(I.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(I.sh.coefficients[J],O);T++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ct=I.shadow,j=e.get(I);j.shadowIntensity=ct.intensity,j.shadowBias=ct.bias,j.shadowNormalBias=ct.normalBias,j.shadowRadius=ct.radius,j.shadowMapSize=ct.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=it,i.directionalShadowMatrix[f]=I.shadow.matrix,_++}i.directional[f]=J,f++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(H).multiplyScalar(O),J.distance=G,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,i.spot[x]=J;let ct=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,ct.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[x]=ct.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=ct.intensity,j.shadowBias=ct.bias,j.shadowNormalBias=ct.normalBias,j.shadowRadius=ct.radius,j.shadowMapSize=ct.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=it,y++}x++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(H).multiplyScalar(O),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=J,m++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let ct=I.shadow,j=e.get(I);j.shadowIntensity=ct.intensity,j.shadowBias=ct.bias,j.shadowNormalBias=ct.normalBias,j.shadowRadius=ct.radius,j.shadowMapSize=ct.mapSize,j.shadowCameraNear=ct.camera.near,j.shadowCameraFar=ct.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=it,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=J,g++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(O),J.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[p]=J,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==P||C.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=P,C.numLightProbes=T,i.version=sg++)}function h(c,l){let d=0,u=0,f=0,g=0,x=0,m=l.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let M=c[p];if(M.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),d++}else if(M.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:h,state:i}}function yl(r){let t=new ag(r),e=[],i=[];function n(l){c.camera=l,e.length=0,i.length=0}function s(l){e.push(l)}function a(l){i.push(l)}function o(){t.setup(e)}function h(l){t.setupView(e,l)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:a}}function og(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new yl(r),t.set(n,[o])):s>=a.length?(o=new yl(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Th=class extends Ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ah=class extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cg=`uniform sampler2D shadow_pass;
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
}`;function lg(r,t,e){let i=new ir,n=new Vt,s=new Vt,a=new xe,o=new Th({depthPacking:Qu}),h=new Ah,c={},l=e.maxTextureSize,d={[pn]:Ye,[Ye]:pn,[ti]:ti},u=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:hg,fragmentShader:cg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zl;let p=this.type;this.render=function(A,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=r.getRenderTarget(),v=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),H=r.state;H.setBlending(dn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=p!==Gi&&this.type===Gi,G=p===Gi&&this.type!==Gi;for(let it=0,J=A.length;it<J;it++){let ct=A[it],j=ct.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;n.copy(j.mapSize);let pt=j.getFrameExtents();if(n.multiply(pt),s.copy(j.mapSize),(n.x>l||n.y>l)&&(n.x>l&&(s.x=Math.floor(l/pt.x),n.x=s.x*pt.x,j.mapSize.x=s.x),n.y>l&&(s.y=Math.floor(l/pt.y),n.y=s.y*pt.y,j.mapSize.y=s.y)),j.map===null||O===!0||G===!0){let Rt=this.type!==Gi?{minFilter:ai,magFilter:ai}:{};j.map!==null&&j.map.dispose(),j.map=new $i(n.x,n.y,Rt),j.map.texture.name=ct.name+".shadowMap",j.camera.updateProjectionMatrix()}r.setRenderTarget(j.map),r.clear();let xt=j.getViewportCount();for(let Rt=0;Rt<xt;Rt++){let Jt=j.getViewport(Rt);a.set(s.x*Jt.x,s.y*Jt.y,s.x*Jt.z,s.y*Jt.w),H.viewport(a),j.updateMatrices(ct,Rt),i=j.getFrustum(),y(T,C,j.camera,ct,this.type)}j.isPointLightShadow!==!0&&this.type===Gi&&_(j,C),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,v,I)};function _(A,T){let C=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new $i(n.x,n.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(T,null,C,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(T,null,C,f,x,null)}function M(A,T,C,S){let v=null,I=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)v=I;else if(v=C.isPointLight===!0?h:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let H=v.uuid,O=T.uuid,G=c[H];G===void 0&&(G={},c[H]=G);let it=G[O];it===void 0&&(it=v.clone(),G[O]=it,T.addEventListener("dispose",P)),v=it}if(v.visible=T.visible,v.wireframe=T.wireframe,S===Gi?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:d[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let H=r.properties.get(v);H.light=C}return v}function y(A,T,C,S,v){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Gi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let O=t.update(A),G=A.material;if(Array.isArray(G)){let it=O.groups;for(let J=0,ct=it.length;J<ct;J++){let j=it[J],pt=G[j.materialIndex];if(pt&&pt.visible){let xt=M(A,pt,S,v);A.onBeforeShadow(r,A,T,C,O,xt,j),r.renderBufferDirect(C,null,O,xt,A,j),A.onAfterShadow(r,A,T,C,O,xt,j)}}}else if(G.visible){let it=M(A,G,S,v);A.onBeforeShadow(r,A,T,C,O,it,null),r.renderBufferDirect(C,null,O,it,A,null),A.onAfterShadow(r,A,T,C,O,it,null)}}let H=A.children;for(let O=0,G=H.length;O<G;O++)y(H[O],T,C,S,v)}function P(A){A.target.removeEventListener("dispose",P);for(let C in c){let S=c[C],v=A.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var ug={[Io]:Lo,[Do]:No,[zo]:ko,[gs]:Uo,[Lo]:Io,[No]:Do,[ko]:zo,[Uo]:gs};function dg(r,t){function e(){let R=!1,Y=new xe,F=null,D=new xe(0,0,0,0);return{setMask:function(Z){F!==Z&&!R&&(r.colorMask(Z,Z,Z,Z),F=Z)},setLocked:function(Z){R=Z},setClear:function(Z,$,ht,ee,re){re===!0&&(Z*=ee,$*=ee,ht*=ee),Y.set(Z,$,ht,ee),D.equals(Y)===!1&&(r.clearColor(Z,$,ht,ee),D.copy(Y))},reset:function(){R=!1,F=null,D.set(-1,0,0,0)}}}function i(){let R=!1,Y=!1,F=null,D=null,Z=null;return{setReversed:function($){if(Y!==$){let ht=t.get("EXT_clip_control");Y?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);let ee=Z;Z=null,this.setClear(ee)}Y=$},getReversed:function(){return Y},setTest:function($){$?ut(r.DEPTH_TEST):Dt(r.DEPTH_TEST)},setMask:function($){F!==$&&!R&&(r.depthMask($),F=$)},setFunc:function($){if(Y&&($=ug[$]),D!==$){switch($){case Io:r.depthFunc(r.NEVER);break;case Lo:r.depthFunc(r.ALWAYS);break;case Do:r.depthFunc(r.LESS);break;case gs:r.depthFunc(r.LEQUAL);break;case zo:r.depthFunc(r.EQUAL);break;case Uo:r.depthFunc(r.GEQUAL);break;case No:r.depthFunc(r.GREATER);break;case ko:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}D=$}},setLocked:function($){R=$},setClear:function($){Z!==$&&(Y&&($=1-$),r.clearDepth($),Z=$)},reset:function(){R=!1,F=null,D=null,Z=null,Y=!1}}}function n(){let R=!1,Y=null,F=null,D=null,Z=null,$=null,ht=null,ee=null,re=null;return{setTest:function(Wt){R||(Wt?ut(r.STENCIL_TEST):Dt(r.STENCIL_TEST))},setMask:function(Wt){Y!==Wt&&!R&&(r.stencilMask(Wt),Y=Wt)},setFunc:function(Wt,De,Ge){(F!==Wt||D!==De||Z!==Ge)&&(r.stencilFunc(Wt,De,Ge),F=Wt,D=De,Z=Ge)},setOp:function(Wt,De,Ge){($!==Wt||ht!==De||ee!==Ge)&&(r.stencilOp(Wt,De,Ge),$=Wt,ht=De,ee=Ge)},setLocked:function(Wt){R=Wt},setClear:function(Wt){re!==Wt&&(r.clearStencil(Wt),re=Wt)},reset:function(){R=!1,Y=null,F=null,D=null,Z=null,$=null,ht=null,ee=null,re=null}}}let s=new e,a=new i,o=new n,h=new WeakMap,c=new WeakMap,l={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,M=null,y=null,P=null,A=null,T=new yt(0,0,0),C=0,S=!1,v=null,I=null,H=null,O=null,G=null,it=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ct=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=ct>=1):j.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=ct>=2);let pt=null,xt={},Rt=r.getParameter(r.SCISSOR_BOX),Jt=r.getParameter(r.VIEWPORT),le=new xe().fromArray(Rt),Q=new xe().fromArray(Jt);function ot(R,Y,F,D){let Z=new Uint8Array(4),$=r.createTexture();r.bindTexture(R,$),r.texParameteri(R,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(R,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ht=0;ht<F;ht++)R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY?r.texImage3D(Y,0,r.RGBA,1,1,D,0,r.RGBA,r.UNSIGNED_BYTE,Z):r.texImage2D(Y+ht,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Z);return $}let _t={};_t[r.TEXTURE_2D]=ot(r.TEXTURE_2D,r.TEXTURE_2D,1),_t[r.TEXTURE_CUBE_MAP]=ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[r.TEXTURE_2D_ARRAY]=ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),_t[r.TEXTURE_3D]=ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(r.DEPTH_TEST),a.setFunc(gs),Kt(!1),Ot(bc),ut(r.CULL_FACE),N(dn);function ut(R){l[R]!==!0&&(r.enable(R),l[R]=!0)}function Dt(R){l[R]!==!1&&(r.disable(R),l[R]=!1)}function Ft(R,Y){return d[R]!==Y?(r.bindFramebuffer(R,Y),d[R]=Y,R===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Y),R===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Y),!0):!1}function Zt(R,Y){let F=f,D=!1;if(R){F=u.get(Y),F===void 0&&(F=[],u.set(Y,F));let Z=R.textures;if(F.length!==Z.length||F[0]!==r.COLOR_ATTACHMENT0){for(let $=0,ht=Z.length;$<ht;$++)F[$]=r.COLOR_ATTACHMENT0+$;F.length=Z.length,D=!0}}else F[0]!==r.BACK&&(F[0]=r.BACK,D=!0);D&&r.drawBuffers(F)}function Me(R){return g!==R?(r.useProgram(R),g=R,!0):!1}let Qt={[An]:r.FUNC_ADD,[Tu]:r.FUNC_SUBTRACT,[Au]:r.FUNC_REVERSE_SUBTRACT};Qt[Ru]=r.MIN,Qt[Cu]=r.MAX;let Ae={[Pu]:r.ZERO,[Iu]:r.ONE,[Lu]:r.SRC_COLOR,[Co]:r.SRC_ALPHA,[Fu]:r.SRC_ALPHA_SATURATE,[Nu]:r.DST_COLOR,[zu]:r.DST_ALPHA,[Du]:r.ONE_MINUS_SRC_COLOR,[Po]:r.ONE_MINUS_SRC_ALPHA,[ku]:r.ONE_MINUS_DST_COLOR,[Uu]:r.ONE_MINUS_DST_ALPHA,[Ou]:r.CONSTANT_COLOR,[Bu]:r.ONE_MINUS_CONSTANT_COLOR,[Hu]:r.CONSTANT_ALPHA,[Vu]:r.ONE_MINUS_CONSTANT_ALPHA};function N(R,Y,F,D,Z,$,ht,ee,re,Wt){if(R===dn){x===!0&&(Dt(r.BLEND),x=!1);return}if(x===!1&&(ut(r.BLEND),x=!0),R!==Eu){if(R!==m||Wt!==S){if((p!==An||y!==An)&&(r.blendEquation(r.FUNC_ADD),p=An,y=An),Wt)switch(R){case ds:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case je:r.blendFunc(r.ONE,r.ONE);break;case Sc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case ds:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case je:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Sc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}_=null,M=null,P=null,A=null,T.set(0,0,0),C=0,m=R,S=Wt}return}Z=Z||Y,$=$||F,ht=ht||D,(Y!==p||Z!==y)&&(r.blendEquationSeparate(Qt[Y],Qt[Z]),p=Y,y=Z),(F!==_||D!==M||$!==P||ht!==A)&&(r.blendFuncSeparate(Ae[F],Ae[D],Ae[$],Ae[ht]),_=F,M=D,P=$,A=ht),(ee.equals(T)===!1||re!==C)&&(r.blendColor(ee.r,ee.g,ee.b,re),T.copy(ee),C=re),m=R,S=!1}function Ve(R,Y){R.side===ti?Dt(r.CULL_FACE):ut(r.CULL_FACE);let F=R.side===Ye;Y&&(F=!F),Kt(F),R.blending===ds&&R.transparent===!1?N(dn):N(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),s.setMask(R.colorWrite);let D=R.stencilWrite;o.setTest(D),D&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),se(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ut(r.SAMPLE_ALPHA_TO_COVERAGE):Dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(R){v!==R&&(R?r.frontFace(r.CW):r.frontFace(r.CCW),v=R)}function Ot(R){R!==Su?(ut(r.CULL_FACE),R!==I&&(R===bc?r.cullFace(r.BACK):R===wu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Dt(r.CULL_FACE),I=R}function Ct(R){R!==H&&(J&&r.lineWidth(R),H=R)}function se(R,Y,F){R?(ut(r.POLYGON_OFFSET_FILL),(O!==Y||G!==F)&&(r.polygonOffset(Y,F),O=Y,G=F)):Dt(r.POLYGON_OFFSET_FILL)}function Tt(R){R?ut(r.SCISSOR_TEST):Dt(r.SCISSOR_TEST)}function E(R){R===void 0&&(R=r.TEXTURE0+it-1),pt!==R&&(r.activeTexture(R),pt=R)}function b(R,Y,F){F===void 0&&(pt===null?F=r.TEXTURE0+it-1:F=pt);let D=xt[F];D===void 0&&(D={type:void 0,texture:void 0},xt[F]=D),(D.type!==R||D.texture!==Y)&&(pt!==F&&(r.activeTexture(F),pt=F),r.bindTexture(R,Y||_t[R]),D.type=R,D.texture=Y)}function V(){let R=xt[pt];R!==void 0&&R.type!==void 0&&(r.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function nt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function rt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function tt(){try{r.texSubImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Mt(){try{r.texSubImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ft(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function gt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function te(){try{r.texStorage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function at(){try{r.texStorage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function vt(){try{r.texImage2D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ut(){try{r.texImage3D.apply(r,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function z(R){le.equals(R)===!1&&(r.scissor(R.x,R.y,R.z,R.w),le.copy(R))}function B(R){Q.equals(R)===!1&&(r.viewport(R.x,R.y,R.z,R.w),Q.copy(R))}function q(R,Y){let F=c.get(Y);F===void 0&&(F=new WeakMap,c.set(Y,F));let D=F.get(R);D===void 0&&(D=r.getUniformBlockIndex(Y,R.name),F.set(R,D))}function K(R,Y){let D=c.get(Y).get(R);h.get(Y)!==D&&(r.uniformBlockBinding(Y,D,R.__bindingPointIndex),h.set(Y,D))}function et(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),l={},pt=null,xt={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,M=null,y=null,P=null,A=null,T=new yt(0,0,0),C=0,S=!1,v=null,I=null,H=null,O=null,G=null,le.set(0,0,r.canvas.width,r.canvas.height),Q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ut,disable:Dt,bindFramebuffer:Ft,drawBuffers:Zt,useProgram:Me,setBlending:N,setMaterial:Ve,setFlipSided:Kt,setCullFace:Ot,setLineWidth:Ct,setPolygonOffset:se,setScissorTest:Tt,activeTexture:E,bindTexture:b,unbindTexture:V,compressedTexImage2D:nt,compressedTexImage3D:rt,texImage2D:vt,texImage3D:Ut,updateUBOMapping:q,uniformBlockBinding:K,texStorage2D:te,texStorage3D:at,texSubImage2D:tt,texSubImage3D:Mt,compressedTexSubImage2D:ft,compressedTexSubImage3D:gt,scissor:z,viewport:B,reset:et}}function _l(r,t,e,i){let n=fg(i);switch(e){case Ol:return r*t;case Hl:return r*t;case Vl:return r*t*2;case tc:return r*t/n.components*n.byteLength;case ec:return r*t/n.components*n.byteLength;case Gl:return r*t*2/n.components*n.byteLength;case ic:return r*t*2/n.components*n.byteLength;case Bl:return r*t*3/n.components*n.byteLength;case Ei:return r*t*4/n.components*n.byteLength;case nc:return r*t*4/n.components*n.byteLength;case Vr:case Gr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Wo:return Math.max(r,16)*Math.max(t,8)/4;case Ho:case Go:return Math.max(r,8)*Math.max(t,8)/2;case Xo:case qo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Yo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case th:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ih:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case nh:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case sh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case rh:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ah:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case oh:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case qr:case hh:case ch:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Wl:case lh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case uh:case dh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fg(r){switch(r){case Zi:case Nl:return{byteLength:1,components:1};case Qs:case kl:case or:return{byteLength:2,components:1};case jh:case Qh:return{byteLength:2,components:4};case In:case Kh:case Di:return{byteLength:4,components:1};case Fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function pg(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,l=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return f?new OffscreenCanvas(E,b):$r("canvas")}function x(E,b,V){let nt=1,rt=Tt(E);if((rt.width>V||rt.height>V)&&(nt=V/Math.max(rt.width,rt.height)),nt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let tt=Math.floor(nt*rt.width),Mt=Math.floor(nt*rt.height);d===void 0&&(d=g(tt,Mt));let ft=b?g(tt,Mt):d;return ft.width=tt,ft.height=Mt,ft.getContext("2d").drawImage(E,0,0,tt,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Mt+")."),ft}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){r.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(E,b,V,nt,rt=!1){if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let tt=b;if(b===r.RED&&(V===r.FLOAT&&(tt=r.R32F),V===r.HALF_FLOAT&&(tt=r.R16F),V===r.UNSIGNED_BYTE&&(tt=r.R8)),b===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(tt=r.R8UI),V===r.UNSIGNED_SHORT&&(tt=r.R16UI),V===r.UNSIGNED_INT&&(tt=r.R32UI),V===r.BYTE&&(tt=r.R8I),V===r.SHORT&&(tt=r.R16I),V===r.INT&&(tt=r.R32I)),b===r.RG&&(V===r.FLOAT&&(tt=r.RG32F),V===r.HALF_FLOAT&&(tt=r.RG16F),V===r.UNSIGNED_BYTE&&(tt=r.RG8)),b===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(tt=r.RG8UI),V===r.UNSIGNED_SHORT&&(tt=r.RG16UI),V===r.UNSIGNED_INT&&(tt=r.RG32UI),V===r.BYTE&&(tt=r.RG8I),V===r.SHORT&&(tt=r.RG16I),V===r.INT&&(tt=r.RG32I)),b===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(tt=r.RGB8UI),V===r.UNSIGNED_SHORT&&(tt=r.RGB16UI),V===r.UNSIGNED_INT&&(tt=r.RGB32UI),V===r.BYTE&&(tt=r.RGB8I),V===r.SHORT&&(tt=r.RGB16I),V===r.INT&&(tt=r.RGB32I)),b===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(tt=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(tt=r.RGBA16UI),V===r.UNSIGNED_INT&&(tt=r.RGBA32UI),V===r.BYTE&&(tt=r.RGBA8I),V===r.SHORT&&(tt=r.RGBA16I),V===r.INT&&(tt=r.RGBA32I)),b===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(tt=r.RGB9_E5),b===r.RGBA){let Mt=rt?ba:ie.getTransfer(nt);V===r.FLOAT&&(tt=r.RGBA32F),V===r.HALF_FLOAT&&(tt=r.RGBA16F),V===r.UNSIGNED_BYTE&&(tt=Mt===ge?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(tt=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(tt=r.RGB5_A1)}return(tt===r.R16F||tt===r.R32F||tt===r.RG16F||tt===r.RG32F||tt===r.RGBA16F||tt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(E,b){let V;return E?b===null||b===In||b===ys?V=r.DEPTH24_STENCIL8:b===Di?V=r.DEPTH32F_STENCIL8:b===Qs&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===In||b===ys?V=r.DEPTH_COMPONENT24:b===Di?V=r.DEPTH_COMPONENT32F:b===Qs&&(V=r.DEPTH_COMPONENT16),V}function P(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==ai&&E.minFilter!==Li?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function A(E){let b=E.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&l.delete(b)}function T(E){let b=E.target;b.removeEventListener("dispose",T),v(b)}function C(E){let b=i.get(E);if(b.__webglInit===void 0)return;let V=E.source,nt=u.get(V);if(nt){let rt=nt[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(E),Object.keys(nt).length===0&&u.delete(V)}i.remove(E)}function S(E){let b=i.get(E);r.deleteTexture(b.__webglTexture);let V=E.source,nt=u.get(V);delete nt[b.__cacheKey],a.memory.textures--}function v(E){let b=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let rt=0;rt<b.__webglFramebuffer[nt].length;rt++)r.deleteFramebuffer(b.__webglFramebuffer[nt][rt]);else r.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)r.deleteFramebuffer(b.__webglFramebuffer[nt]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=E.textures;for(let nt=0,rt=V.length;nt<rt;nt++){let tt=i.get(V[nt]);tt.__webglTexture&&(r.deleteTexture(tt.__webglTexture),a.memory.textures--),i.remove(V[nt])}i.remove(E)}let I=0;function H(){I=0}function O(){let E=I;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),I+=1,E}function G(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function it(E,b){let V=i.get(E);if(E.isVideoTexture&&Ct(E),E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){let nt=E.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,E,b);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+b)}function J(E,b){let V=i.get(E);if(E.version>0&&V.__version!==E.version){Q(V,E,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+b)}function ct(E,b){let V=i.get(E);if(E.version>0&&V.__version!==E.version){Q(V,E,b);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+b)}function j(E,b){let V=i.get(E);if(E.version>0&&V.__version!==E.version){ot(V,E,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+b)}let pt={[js]:r.REPEAT,[Cn]:r.CLAMP_TO_EDGE,[Bo]:r.MIRRORED_REPEAT},xt={[ai]:r.NEAREST,[Ku]:r.NEAREST_MIPMAP_NEAREST,[dr]:r.NEAREST_MIPMAP_LINEAR,[Li]:r.LINEAR,[Ja]:r.LINEAR_MIPMAP_NEAREST,[Pn]:r.LINEAR_MIPMAP_LINEAR},Rt={[ed]:r.NEVER,[od]:r.ALWAYS,[id]:r.LESS,[Xl]:r.LEQUAL,[nd]:r.EQUAL,[ad]:r.GEQUAL,[sd]:r.GREATER,[rd]:r.NOTEQUAL};function Jt(E,b){if(b.type===Di&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Li||b.magFilter===Ja||b.magFilter===dr||b.magFilter===Pn||b.minFilter===Li||b.minFilter===Ja||b.minFilter===dr||b.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,pt[b.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,pt[b.wrapT]),(E===r.TEXTURE_3D||E===r.TEXTURE_2D_ARRAY)&&r.texParameteri(E,r.TEXTURE_WRAP_R,pt[b.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,xt[b.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,xt[b.minFilter]),b.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,Rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ai||b.minFilter!==dr&&b.minFilter!==Pn||b.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function le(E,b){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",A));let nt=b.source,rt=u.get(nt);rt===void 0&&(rt={},u.set(nt,rt));let tt=G(b);if(tt!==E.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),rt[tt].usedTimes++;let Mt=rt[E.__cacheKey];Mt!==void 0&&(rt[E.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(b)),E.__cacheKey=tt,E.__webglTexture=rt[tt].texture}return V}function Q(E,b,V){let nt=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=r.TEXTURE_3D);let rt=le(E,b),tt=b.source;e.bindTexture(nt,E.__webglTexture,r.TEXTURE0+V);let Mt=i.get(tt);if(tt.version!==Mt.__version||rt===!0){e.activeTexture(r.TEXTURE0+V);let ft=ie.getPrimaries(ie.workingColorSpace),gt=b.colorSpace===ln?null:ie.getPrimaries(b.colorSpace),te=b.colorSpace===ln||ft===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let at=x(b.image,!1,n.maxTextureSize);at=se(b,at);let vt=s.convert(b.format,b.colorSpace),Ut=s.convert(b.type),z=M(b.internalFormat,vt,Ut,b.colorSpace,b.isVideoTexture);Jt(nt,b);let B,q=b.mipmaps,K=b.isVideoTexture!==!0,et=Mt.__version===void 0||rt===!0,R=tt.dataReady,Y=P(b,at);if(b.isDepthTexture)z=y(b.format===_s,b.type),et&&(K?e.texStorage2D(r.TEXTURE_2D,1,z,at.width,at.height):e.texImage2D(r.TEXTURE_2D,0,z,at.width,at.height,0,vt,Ut,null));else if(b.isDataTexture)if(q.length>0){K&&et&&e.texStorage2D(r.TEXTURE_2D,Y,z,q[0].width,q[0].height);for(let F=0,D=q.length;F<D;F++)B=q[F],K?R&&e.texSubImage2D(r.TEXTURE_2D,F,0,0,B.width,B.height,vt,Ut,B.data):e.texImage2D(r.TEXTURE_2D,F,z,B.width,B.height,0,vt,Ut,B.data);b.generateMipmaps=!1}else K?(et&&e.texStorage2D(r.TEXTURE_2D,Y,z,at.width,at.height),R&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,at.width,at.height,vt,Ut,at.data)):e.texImage2D(r.TEXTURE_2D,0,z,at.width,at.height,0,vt,Ut,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){K&&et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Y,z,q[0].width,q[0].height,at.depth);for(let F=0,D=q.length;F<D;F++)if(B=q[F],b.format!==Ei)if(vt!==null)if(K){if(R)if(b.layerUpdates.size>0){let Z=_l(B.width,B.height,b.format,b.type);for(let $ of b.layerUpdates){let ht=B.data.subarray($*Z/B.data.BYTES_PER_ELEMENT,($+1)*Z/B.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,F,0,0,$,B.width,B.height,1,vt,ht)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,F,0,0,0,B.width,B.height,at.depth,vt,B.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,F,z,B.width,B.height,at.depth,0,B.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?R&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,F,0,0,0,B.width,B.height,at.depth,vt,Ut,B.data):e.texImage3D(r.TEXTURE_2D_ARRAY,F,z,B.width,B.height,at.depth,0,vt,Ut,B.data)}else{K&&et&&e.texStorage2D(r.TEXTURE_2D,Y,z,q[0].width,q[0].height);for(let F=0,D=q.length;F<D;F++)B=q[F],b.format!==Ei?vt!==null?K?R&&e.compressedTexSubImage2D(r.TEXTURE_2D,F,0,0,B.width,B.height,vt,B.data):e.compressedTexImage2D(r.TEXTURE_2D,F,z,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?R&&e.texSubImage2D(r.TEXTURE_2D,F,0,0,B.width,B.height,vt,Ut,B.data):e.texImage2D(r.TEXTURE_2D,F,z,B.width,B.height,0,vt,Ut,B.data)}else if(b.isDataArrayTexture)if(K){if(et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Y,z,at.width,at.height,at.depth),R)if(b.layerUpdates.size>0){let F=_l(at.width,at.height,b.format,b.type);for(let D of b.layerUpdates){let Z=at.data.subarray(D*F/at.data.BYTES_PER_ELEMENT,(D+1)*F/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,D,at.width,at.height,1,vt,Ut,Z)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,Ut,at.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,z,at.width,at.height,at.depth,0,vt,Ut,at.data);else if(b.isData3DTexture)K?(et&&e.texStorage3D(r.TEXTURE_3D,Y,z,at.width,at.height,at.depth),R&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,Ut,at.data)):e.texImage3D(r.TEXTURE_3D,0,z,at.width,at.height,at.depth,0,vt,Ut,at.data);else if(b.isFramebufferTexture){if(et)if(K)e.texStorage2D(r.TEXTURE_2D,Y,z,at.width,at.height);else{let F=at.width,D=at.height;for(let Z=0;Z<Y;Z++)e.texImage2D(r.TEXTURE_2D,Z,z,F,D,0,vt,Ut,null),F>>=1,D>>=1}}else if(q.length>0){if(K&&et){let F=Tt(q[0]);e.texStorage2D(r.TEXTURE_2D,Y,z,F.width,F.height)}for(let F=0,D=q.length;F<D;F++)B=q[F],K?R&&e.texSubImage2D(r.TEXTURE_2D,F,0,0,vt,Ut,B):e.texImage2D(r.TEXTURE_2D,F,z,vt,Ut,B);b.generateMipmaps=!1}else if(K){if(et){let F=Tt(at);e.texStorage2D(r.TEXTURE_2D,Y,z,F.width,F.height)}R&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,vt,Ut,at)}else e.texImage2D(r.TEXTURE_2D,0,z,vt,Ut,at);m(b)&&p(nt),Mt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ot(E,b,V){if(b.image.length!==6)return;let nt=le(E,b),rt=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,E.__webglTexture,r.TEXTURE0+V);let tt=i.get(rt);if(rt.version!==tt.__version||nt===!0){e.activeTexture(r.TEXTURE0+V);let Mt=ie.getPrimaries(ie.workingColorSpace),ft=b.colorSpace===ln?null:ie.getPrimaries(b.colorSpace),gt=b.colorSpace===ln||Mt===ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let te=b.isCompressedTexture||b.image[0].isCompressedTexture,at=b.image[0]&&b.image[0].isDataTexture,vt=[];for(let D=0;D<6;D++)!te&&!at?vt[D]=x(b.image[D],!0,n.maxCubemapSize):vt[D]=at?b.image[D].image:b.image[D],vt[D]=se(b,vt[D]);let Ut=vt[0],z=s.convert(b.format,b.colorSpace),B=s.convert(b.type),q=M(b.internalFormat,z,B,b.colorSpace),K=b.isVideoTexture!==!0,et=tt.__version===void 0||nt===!0,R=rt.dataReady,Y=P(b,Ut);Jt(r.TEXTURE_CUBE_MAP,b);let F;if(te){K&&et&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Y,q,Ut.width,Ut.height);for(let D=0;D<6;D++){F=vt[D].mipmaps;for(let Z=0;Z<F.length;Z++){let $=F[Z];b.format!==Ei?z!==null?K?R&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,Z,0,0,$.width,$.height,z,$.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,Z,q,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?R&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,Z,0,0,$.width,$.height,z,B,$.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,Z,q,$.width,$.height,0,z,B,$.data)}}}else{if(F=b.mipmaps,K&&et){F.length>0&&Y++;let D=Tt(vt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Y,q,D.width,D.height)}for(let D=0;D<6;D++)if(at){K?R&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,vt[D].width,vt[D].height,z,B,vt[D].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,q,vt[D].width,vt[D].height,0,z,B,vt[D].data);for(let Z=0;Z<F.length;Z++){let ht=F[Z].image[D].image;K?R&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,Z+1,0,0,ht.width,ht.height,z,B,ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,Z+1,q,ht.width,ht.height,0,z,B,ht.data)}}else{K?R&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,z,B,vt[D]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,q,z,B,vt[D]);for(let Z=0;Z<F.length;Z++){let $=F[Z];K?R&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,Z+1,0,0,z,B,$.image[D]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+D,Z+1,q,z,B,$.image[D])}}}m(b)&&p(r.TEXTURE_CUBE_MAP),tt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function _t(E,b,V,nt,rt,tt){let Mt=s.convert(V.format,V.colorSpace),ft=s.convert(V.type),gt=M(V.internalFormat,Mt,ft,V.colorSpace),te=i.get(b),at=i.get(V);if(at.__renderTarget=b,!te.__hasExternalTextures){let vt=Math.max(1,b.width>>tt),Ut=Math.max(1,b.height>>tt);rt===r.TEXTURE_3D||rt===r.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,gt,vt,Ut,b.depth,0,Mt,ft,null):e.texImage2D(rt,tt,gt,vt,Ut,0,Mt,ft,null)}e.bindFramebuffer(r.FRAMEBUFFER,E),Ot(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,nt,rt,at.__webglTexture,0,Kt(b)):(rt===r.TEXTURE_2D||rt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,nt,rt,at.__webglTexture,tt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(E,b,V){if(r.bindRenderbuffer(r.RENDERBUFFER,E),b.depthBuffer){let nt=b.depthTexture,rt=nt&&nt.isDepthTexture?nt.type:null,tt=y(b.stencilBuffer,rt),Mt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=Kt(b);Ot(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft,tt,b.width,b.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft,tt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,tt,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,E)}else{let nt=b.textures;for(let rt=0;rt<nt.length;rt++){let tt=nt[rt],Mt=s.convert(tt.format,tt.colorSpace),ft=s.convert(tt.type),gt=M(tt.internalFormat,Mt,ft,tt.colorSpace),te=Kt(b);V&&Ot(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,te,gt,b.width,b.height):Ot(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,gt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,gt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Dt(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(b.depthTexture);nt.__renderTarget=b,(!nt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),it(b.depthTexture,0);let rt=nt.__webglTexture,tt=Kt(b);if(b.depthTexture.format===fs)Ot(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,rt,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,rt,0);else if(b.depthTexture.format===_s)Ot(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,rt,0,tt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Ft(E){let b=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let nt=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",rt)};nt.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=nt}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,E)}else if(V){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=r.createRenderbuffer(),ut(b.__webglDepthbuffer[nt],E,!1);else{let rt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[nt];r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),ut(b.__webglDepthbuffer,E,!1);else{let nt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,rt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Zt(E,b,V){let nt=i.get(E);b!==void 0&&_t(nt.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Ft(E)}function Me(E){let b=E.texture,V=i.get(E),nt=i.get(b);E.addEventListener("dispose",T);let rt=E.textures,tt=E.isWebGLCubeRenderTarget===!0,Mt=rt.length>1;if(Mt||(nt.__webglTexture===void 0&&(nt.__webglTexture=r.createTexture()),nt.__version=b.version,a.memory.textures++),tt){V.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[ft]=[];for(let gt=0;gt<b.mipmaps.length;gt++)V.__webglFramebuffer[ft][gt]=r.createFramebuffer()}else V.__webglFramebuffer[ft]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)V.__webglFramebuffer[ft]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Mt)for(let ft=0,gt=rt.length;ft<gt;ft++){let te=i.get(rt[ft]);te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture(),a.memory.textures++)}if(E.samples>0&&Ot(E)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ft=0;ft<rt.length;ft++){let gt=rt[ft];V.__webglColorRenderbuffer[ft]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[ft]);let te=s.convert(gt.format,gt.colorSpace),at=s.convert(gt.type),vt=M(gt.internalFormat,te,at,gt.colorSpace,E.isXRRenderTarget===!0),Ut=Kt(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,vt,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,V.__webglColorRenderbuffer[ft])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ut(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(tt){e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture),Jt(r.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)_t(V.__webglFramebuffer[ft][gt],E,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,gt);else _t(V.__webglFramebuffer[ft],E,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ft=0,gt=rt.length;ft<gt;ft++){let te=rt[ft],at=i.get(te);e.bindTexture(r.TEXTURE_2D,at.__webglTexture),Jt(r.TEXTURE_2D,te),_t(V.__webglFramebuffer,E,te,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,0),m(te)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ft=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ft=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),Jt(ft,b),b.mipmaps&&b.mipmaps.length>0)for(let gt=0;gt<b.mipmaps.length;gt++)_t(V.__webglFramebuffer[gt],E,b,r.COLOR_ATTACHMENT0,ft,gt);else _t(V.__webglFramebuffer,E,b,r.COLOR_ATTACHMENT0,ft,0);m(b)&&p(ft),e.unbindTexture()}E.depthBuffer&&Ft(E)}function Qt(E){let b=E.textures;for(let V=0,nt=b.length;V<nt;V++){let rt=b[V];if(m(rt)){let tt=_(E),Mt=i.get(rt).__webglTexture;e.bindTexture(tt,Mt),p(tt),e.unbindTexture()}}}let Ae=[],N=[];function Ve(E){if(E.samples>0){if(Ot(E)===!1){let b=E.textures,V=E.width,nt=E.height,rt=r.COLOR_BUFFER_BIT,tt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=i.get(E),ft=b.length>1;if(ft)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(rt|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(rt|=r.STENCIL_BUFFER_BIT)),ft){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);let te=i.get(b[gt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,te,0)}r.blitFramebuffer(0,0,V,nt,0,0,V,nt,rt,r.NEAREST),h===!0&&(Ae.length=0,N.length=0,Ae.push(r.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ae.push(tt),N.push(tt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ft)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[gt]);let te=i.get(b[gt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,te,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&h){let b=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Kt(E){return Math.min(n.maxSamples,E.samples)}function Ot(E){let b=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(E){let b=a.render.frame;l.get(E)!==b&&(l.set(E,b),E.update())}function se(E,b){let V=E.colorSpace,nt=E.format,rt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Ts&&V!==ln&&(ie.getTransfer(V)===ge?(nt!==Ei||rt!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Tt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=it,this.setTexture2DArray=J,this.setTexture3D=ct,this.setTextureCube=j,this.rebindTextures=Zt,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Ot}function mg(r,t){function e(i,n=ln){let s,a=ie.getTransfer(n);if(i===Zi)return r.UNSIGNED_BYTE;if(i===jh)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Qh)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Fl)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Nl)return r.BYTE;if(i===kl)return r.SHORT;if(i===Qs)return r.UNSIGNED_SHORT;if(i===Kh)return r.INT;if(i===In)return r.UNSIGNED_INT;if(i===Di)return r.FLOAT;if(i===or)return r.HALF_FLOAT;if(i===Ol)return r.ALPHA;if(i===Bl)return r.RGB;if(i===Ei)return r.RGBA;if(i===Hl)return r.LUMINANCE;if(i===Vl)return r.LUMINANCE_ALPHA;if(i===fs)return r.DEPTH_COMPONENT;if(i===_s)return r.DEPTH_STENCIL;if(i===tc)return r.RED;if(i===ec)return r.RED_INTEGER;if(i===Gl)return r.RG;if(i===ic)return r.RG_INTEGER;if(i===nc)return r.RGBA_INTEGER;if(i===Vr||i===Gr||i===Wr||i===Xr)if(a===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Vr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Vr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Vo||i===Go||i===Wo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Go)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===qo||i===Yo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Xo||i===qo)return a===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Yo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zo||i===$o||i===Jo||i===Ko||i===jo||i===Qo||i===th||i===eh||i===ih||i===nh||i===sh||i===rh||i===ah||i===oh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Zo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$o)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ko)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===th)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===eh)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ih)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nh)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sh)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rh)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ah)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oh)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qr||i===hh||i===ch)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===qr)return a===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ch)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wl||i===lh||i===uh||i===dh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===qr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Rh=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ee=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let l=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=l.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return o!==null&&(o.visible=n!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new ei,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new gi({vertexShader:xg,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends mn{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",h=1,c=null,l=null,d=null,u=null,f=null,g=null,x=new Ch,m=e.getContextAttributes(),p=null,_=null,M=[],y=[],P=new Vt,A=null,T=new qe;T.viewport=new xe;let C=new qe;C.viewport=new xe;let S=[T,C],v=new Rh,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=M[Q];return ot===void 0&&(ot=new Ks,M[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=M[Q];return ot===void 0&&(ot=new Ks,M[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=M[Q];return ot===void 0&&(ot=new Ks,M[Q]=ot),ot.getHandSpace()};function O(Q){let ot=y.indexOf(Q.inputSource);if(ot===-1)return;let _t=M[ot];_t!==void 0&&(_t.update(Q.inputSource,Q.frame,c||a),_t.dispatchEvent({type:Q.type,data:Q.inputSource}))}function G(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",it);for(let Q=0;Q<M.length;Q++){let ot=y[Q];ot!==null&&(y[Q]=null,M[Q].disconnect(ot))}I=null,H=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,_=null,le.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Q){if(n=Q,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",G),n.addEventListener("inputsourceschange",it),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),n.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,ot),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new $i(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,_t=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?_s:fs,_t=m.stencil?ys:In);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(Dt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new $i(u.textureWidth,u.textureHeight,{format:Ei,type:Zi,depthTexture:new ra(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await n.requestReferenceSpace(o),le.setContext(n),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function it(Q){for(let ot=0;ot<Q.removed.length;ot++){let _t=Q.removed[ot],ut=y.indexOf(_t);ut>=0&&(y[ut]=null,M[ut].disconnect(_t))}for(let ot=0;ot<Q.added.length;ot++){let _t=Q.added[ot],ut=y.indexOf(_t);if(ut===-1){for(let Ft=0;Ft<M.length;Ft++)if(Ft>=y.length){y.push(_t),ut=Ft;break}else if(y[Ft]===null){y[Ft]=_t,ut=Ft;break}if(ut===-1)break}let Dt=M[ut];Dt&&Dt.connect(_t)}}let J=new L,ct=new L;function j(Q,ot,_t){J.setFromMatrixPosition(ot.matrixWorld),ct.setFromMatrixPosition(_t.matrixWorld);let ut=J.distanceTo(ct),Dt=ot.projectionMatrix.elements,Ft=_t.projectionMatrix.elements,Zt=Dt[14]/(Dt[10]-1),Me=Dt[14]/(Dt[10]+1),Qt=(Dt[9]+1)/Dt[5],Ae=(Dt[9]-1)/Dt[5],N=(Dt[8]-1)/Dt[0],Ve=(Ft[8]+1)/Ft[0],Kt=Zt*N,Ot=Zt*Ve,Ct=ut/(-N+Ve),se=Ct*-N;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(se),Q.translateZ(Ct),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Dt[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Tt=Zt+Ct,E=Me+Ct,b=Kt-se,V=Ot+(ut-se),nt=Qt*Me/E*Tt,rt=Ae*Me/E*Tt;Q.projectionMatrix.makePerspective(b,V,nt,rt,Tt,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function pt(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(n===null)return;let ot=Q.near,_t=Q.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(_t=x.depthFar)),v.near=C.near=T.near=ot,v.far=C.far=T.far=_t,(I!==v.near||H!==v.far)&&(n.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,H=v.far),T.layers.mask=Q.layers.mask|2,C.layers.mask=Q.layers.mask|4,v.layers.mask=T.layers.mask|C.layers.mask;let ut=Q.parent,Dt=v.cameras;pt(v,ut);for(let Ft=0;Ft<Dt.length;Ft++)pt(Dt[Ft],ut);Dt.length===2?j(v,T,C):v.projectionMatrix.copy(T.projectionMatrix),xt(Q,v,ut)};function xt(Q,ot,_t){_t===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(_t.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=tr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&f===null))return h},this.setFoveation=function(Q){h=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Rt=null;function Jt(Q,ot){if(l=ot.getViewerPose(c||a),g=ot,l!==null){let _t=l.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ut=!1;_t.length!==v.cameras.length&&(v.cameras.length=0,ut=!0);for(let Ft=0;Ft<_t.length;Ft++){let Zt=_t[Ft],Me=null;if(f!==null)Me=f.getViewport(Zt);else{let Ae=d.getViewSubImage(u,Zt);Me=Ae.viewport,Ft===0&&(t.setRenderTargetTextures(_,Ae.colorTexture,u.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(_))}let Qt=S[Ft];Qt===void 0&&(Qt=new qe,Qt.layers.enable(Ft),Qt.viewport=new xe,S[Ft]=Qt),Qt.matrix.fromArray(Zt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Zt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Me.x,Me.y,Me.width,Me.height),Ft===0&&(v.matrix.copy(Qt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ut===!0&&v.cameras.push(Qt)}let Dt=n.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Ft=d.getDepthInformation(_t[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,n.renderState)}}for(let _t=0;_t<M.length;_t++){let ut=y[_t],Dt=M[_t];ut!==null&&Dt!==void 0&&Dt.update(ut,ot,c||a)}Rt&&Rt(Q,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}let le=new $l;le.setAnimationLoop(Jt),this.setAnimationLoop=function(Q){Rt=Q},this.dispose=function(){}}},En=new oi,yg=new jt;function _g(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Zl(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),l(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?h(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,En.copy(y),En.x*=-1,En.y*=-1,En.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),m.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(En)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Mg(r,t,e,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function h(_,M){let y=M.program;i.uniformBlockBinding(_,y)}function c(_,M){let y=n[_.id];y===void 0&&(g(_),y=l(_),n[_.id]=y,_.addEventListener("dispose",m));let P=M.program;i.updateUBOMapping(_,P);let A=t.render.frame;s[_.id]!==A&&(u(_),s[_.id]=A)}function l(_){let M=d();_.__bindingPointIndex=M;let y=r.createBuffer(),P=_.__size,A=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,P,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,y),y}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let M=n[_.id],y=_.uniforms,P=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let A=0,T=y.length;A<T;A++){let C=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,v=C.length;S<v;S++){let I=C[S];if(f(I,A,S,P)===!0){let H=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],G=0;for(let it=0;it<O.length;it++){let J=O[it],ct=x(J);typeof J=="number"||typeof J=="boolean"?(I.__data[0]=J,r.bufferSubData(r.UNIFORM_BUFFER,H+G,I.__data)):J.isMatrix3?(I.__data[0]=J.elements[0],I.__data[1]=J.elements[1],I.__data[2]=J.elements[2],I.__data[3]=0,I.__data[4]=J.elements[3],I.__data[5]=J.elements[4],I.__data[6]=J.elements[5],I.__data[7]=0,I.__data[8]=J.elements[6],I.__data[9]=J.elements[7],I.__data[10]=J.elements[8],I.__data[11]=0):(J.toArray(I.__data,G),G+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,H,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,M,y,P){let A=_.value,T=M+"_"+y;if(P[T]===void 0)return typeof A=="number"||typeof A=="boolean"?P[T]=A:P[T]=A.clone(),!0;{let C=P[T];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return P[T]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(_){let M=_.uniforms,y=0,P=16;for(let T=0,C=M.length;T<C;T++){let S=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,I=S.length;v<I;v++){let H=S[v],O=Array.isArray(H.value)?H.value:[H.value];for(let G=0,it=O.length;G<it;G++){let J=O[G],ct=x(J),j=y%P,pt=j%ct.boundary,xt=j+pt;y+=pt,xt!==0&&P-xt<ct.storage&&(y+=P-xt),H.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=ct.storage}}}let A=y%P;return A>0&&(y+=P-A),_.__size=y,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),r.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(let _ in n)r.deleteBuffer(n[_]);a=[],n={},s={}}return{bind:h,update:c,dispose:p}}var aa=class{constructor(t={}){let{canvas:e=wd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=fn,this.toneMappingExposure=1;let y=this,P=!1,A=0,T=0,C=null,S=-1,v=null,I=new xe,H=new xe,O=null,G=new yt(0),it=0,J=e.width,ct=e.height,j=1,pt=null,xt=null,Rt=new xe(0,0,J,ct),Jt=new xe(0,0,J,ct),le=!1,Q=new ir,ot=!1,_t=!1,ut=new jt,Dt=new jt,Ft=new L,Zt=new xe,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function Ae(){return C===null?j:1}let N=i;function Ve(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zh}`),e.addEventListener("webglcontextlost",D,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",$,!1),N===null){let U="webgl2";if(N=Ve(U,w),N===null)throw Ve(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Kt,Ot,Ct,se,Tt,E,b,V,nt,rt,tt,Mt,ft,gt,te,at,vt,Ut,z,B,q,K,et,R;function Y(){Kt=new km(N),Kt.init(),K=new mg(N,Kt),Ot=new Im(N,Kt,t,K),Ct=new dg(N,Kt),Ot.reverseDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),se=new Bm(N),Tt=new Q0,E=new pg(N,Kt,Ct,Tt,Ot,K,se),b=new Dm(y),V=new Nm(y),nt=new qd(N),et=new Cm(N,nt),rt=new Fm(N,nt,se,et),tt=new Vm(N,rt,nt,se),z=new Hm(N,Ot,E),at=new Lm(Tt),Mt=new j0(y,b,V,Kt,Ot,et,at),ft=new _g(y,Tt),gt=new eg,te=new og(Kt),Ut=new Rm(y,b,V,Ct,tt,f,h),vt=new lg(y,tt,Ot),R=new Mg(N,se,Ot,Ct),B=new Pm(N,Kt,se),q=new Om(N,Kt,se),se.programs=Mt.programs,y.capabilities=Ot,y.extensions=Kt,y.properties=Tt,y.renderLists=gt,y.shadowMap=vt,y.state=Ct,y.info=se}Y();let F=new Ph(y,N);this.xr=F,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(J,ct,!1))},this.getSize=function(w){return w.set(J,ct)},this.setSize=function(w,U,W=!0){if(F.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=w,ct=U,e.width=Math.floor(w*j),e.height=Math.floor(U*j),W===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(J*j,ct*j).floor()},this.setDrawingBufferSize=function(w,U,W){J=w,ct=U,j=W,e.width=Math.floor(w*W),e.height=Math.floor(U*W),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Rt)},this.setViewport=function(w,U,W,X){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,U,W,X),Ct.viewport(I.copy(Rt).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(Jt)},this.setScissor=function(w,U,W,X){w.isVector4?Jt.set(w.x,w.y,w.z,w.w):Jt.set(w,U,W,X),Ct.scissor(H.copy(Jt).multiplyScalar(j).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){Ct.setScissorTest(le=w)},this.setOpaqueSort=function(w){pt=w},this.setTransparentSort=function(w){xt=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(w=!0,U=!0,W=!0){let X=0;if(w){let k=!1;if(C!==null){let lt=C.texture.format;k=lt===nc||lt===ic||lt===ec}if(k){let lt=C.texture.type,mt=lt===Zi||lt===In||lt===Qs||lt===ys||lt===jh||lt===Qh,bt=Ut.getClearColor(),St=Ut.getClearAlpha(),Ht=bt.r,Xt=bt.g,wt=bt.b;mt?(g[0]=Ht,g[1]=Xt,g[2]=wt,g[3]=St,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Ht,x[1]=Xt,x[2]=wt,x[3]=St,N.clearBufferiv(N.COLOR,0,x))}else X|=N.COLOR_BUFFER_BIT}U&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",D,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",$,!1),gt.dispose(),te.dispose(),Tt.dispose(),b.dispose(),V.dispose(),tt.dispose(),et.dispose(),R.dispose(),Mt.dispose(),F.dispose(),F.removeEventListener("sessionstart",Ni),F.removeEventListener("sessionend",Wn),Ci.stop()};function D(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=se.autoReset,U=vt.enabled,W=vt.autoUpdate,X=vt.needsUpdate,k=vt.type;Y(),se.autoReset=w,vt.enabled=U,vt.autoUpdate=W,vt.needsUpdate=X,vt.type=k}function $(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ht(w){let U=w.target;U.removeEventListener("dispose",ht),ee(U)}function ee(w){re(w),Tt.remove(w)}function re(w){let U=Tt.get(w).programs;U!==void 0&&(U.forEach(function(W){Mt.releaseProgram(W)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,X,k,lt){U===null&&(U=Me);let mt=k.isMesh&&k.matrixWorld.determinant()<0,bt=vu(w,U,W,X,k);Ct.setMaterial(X,mt);let St=W.index,Ht=1;if(X.wireframe===!0){if(St=rt.getWireframeAttribute(W),St===void 0)return;Ht=2}let Xt=W.drawRange,wt=W.attributes.position,ae=Xt.start*Ht,be=(Xt.start+Xt.count)*Ht;lt!==null&&(ae=Math.max(ae,lt.start*Ht),be=Math.min(be,(lt.start+lt.count)*Ht)),St!==null?(ae=Math.max(ae,0),be=Math.min(be,St.count)):wt!=null&&(ae=Math.max(ae,0),be=Math.min(be,wt.count));let Se=be-ae;if(Se<0||Se===1/0)return;et.setup(k,X,bt,W,St);let Qe,ue=B;if(St!==null&&(Qe=nt.get(St),ue=q,ue.setIndex(Qe)),k.isMesh)X.wireframe===!0?(Ct.setLineWidth(X.wireframeLinewidth*Ae()),ue.setMode(N.LINES)):ue.setMode(N.TRIANGLES);else if(k.isLine){let Pt=X.linewidth;Pt===void 0&&(Pt=1),Ct.setLineWidth(Pt*Ae()),k.isLineSegments?ue.setMode(N.LINES):k.isLineLoop?ue.setMode(N.LINE_LOOP):ue.setMode(N.LINE_STRIP)}else k.isPoints?ue.setMode(N.POINTS):k.isSprite&&ue.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ue.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ue.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Pt=k._multiDrawStarts,ki=k._multiDrawCounts,de=k._multiDrawCount,_i=St?nt.get(St).bytesPerElement:1,Xn=Tt.get(X).currentProgram.getUniforms();for(let ni=0;ni<de;ni++)Xn.setValue(N,"_gl_DrawID",ni),ue.render(Pt[ni]/_i,ki[ni])}else if(k.isInstancedMesh)ue.renderInstances(ae,Se,k.count);else if(W.isInstancedBufferGeometry){let Pt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ki=Math.min(W.instanceCount,Pt);ue.renderInstances(ae,Se,ki)}else ue.render(ae,Se)};function Wt(w,U,W){w.transparent===!0&&w.side===ti&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,ur(w,U,W),w.side=pn,w.needsUpdate=!0,ur(w,U,W),w.side=ti):ur(w,U,W)}this.compile=function(w,U,W=null){W===null&&(W=w),p=te.get(W),p.init(U),M.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==W&&w.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let lt=k.material;if(lt)if(Array.isArray(lt))for(let mt=0;mt<lt.length;mt++){let bt=lt[mt];Wt(bt,W,k),X.add(bt)}else Wt(lt,W,k),X.add(lt)}),M.pop(),p=null,X},this.compileAsync=function(w,U,W=null){let X=this.compile(w,U,W);return new Promise(k=>{function lt(){if(X.forEach(function(mt){Tt.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){k(w);return}setTimeout(lt,10)}Kt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let De=null;function Ge(w){De&&De(w)}function Ni(){Ci.stop()}function Wn(){Ci.start()}let Ci=new $l;Ci.setAnimationLoop(Ge),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(w){De=w,F.setAnimationLoop(w),w===null?Ci.stop():Ci.start()},F.addEventListener("sessionstart",Ni),F.addEventListener("sessionend",Wn),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(F.cameraAutoUpdate===!0&&F.updateCamera(U),U=F.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,C),p=te.get(w,M.length),p.init(U),M.push(p),Dt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Q.setFromProjectionMatrix(Dt),_t=this.localClippingEnabled,ot=at.init(this.clippingPlanes,_t),m=gt.get(w,_.length),m.init(),_.push(m),F.enabled===!0&&F.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&tn(lt,U,-1/0,y.sortObjects)}tn(w,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(pt,xt),Qt=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,Qt&&Ut.addToRenderList(m,w),this.info.render.frame++,ot===!0&&at.beginShadows();let W=p.state.shadowsArray;vt.render(W,w,U),ot===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(p.setupLights(),U.isArrayCamera){let lt=U.cameras;if(k.length>0)for(let mt=0,bt=lt.length;mt<bt;mt++){let St=lt[mt];xc(X,k,w,St)}Qt&&Ut.render(w);for(let mt=0,bt=lt.length;mt<bt;mt++){let St=lt[mt];gc(m,w,St,St.viewport)}}else k.length>0&&xc(X,k,w,U),Qt&&Ut.render(w),gc(m,w,U);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(y,w,U),et.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],ot===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function tn(w,U,W,X){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Q.intersectsSprite(w)){X&&Zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);let mt=tt.update(w),bt=w.material;bt.visible&&m.push(w,mt,bt,W,Zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Q.intersectsObject(w))){let mt=tt.update(w),bt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Zt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Zt.copy(mt.boundingSphere.center)),Zt.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(bt)){let St=mt.groups;for(let Ht=0,Xt=St.length;Ht<Xt;Ht++){let wt=St[Ht],ae=bt[wt.materialIndex];ae&&ae.visible&&m.push(w,mt,ae,W,Zt.z,wt)}}else bt.visible&&m.push(w,mt,bt,W,Zt.z,null)}}let lt=w.children;for(let mt=0,bt=lt.length;mt<bt;mt++)tn(lt[mt],U,W,X)}function gc(w,U,W,X){let k=w.opaque,lt=w.transmissive,mt=w.transparent;p.setupLightsView(W),ot===!0&&at.setGlobalState(y.clippingPlanes,W),X&&Ct.viewport(I.copy(X)),k.length>0&&lr(k,U,W),lt.length>0&&lr(lt,U,W),mt.length>0&&lr(mt,U,W),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function xc(w,U,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new $i(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?or:Zi,minFilter:Pn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let lt=p.state.transmissionRenderTarget[X.id],mt=X.viewport||I;lt.setSize(mt.z,mt.w);let bt=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(G),it=y.getClearAlpha(),it<1&&y.setClearColor(16777215,.5),y.clear(),Qt&&Ut.render(W);let St=y.toneMapping;y.toneMapping=fn;let Ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ot===!0&&at.setGlobalState(y.clippingPlanes,X),lr(w,W,X),E.updateMultisampleRenderTarget(lt),E.updateRenderTargetMipmap(lt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let wt=0,ae=U.length;wt<ae;wt++){let be=U[wt],Se=be.object,Qe=be.geometry,ue=be.material,Pt=be.group;if(ue.side===ti&&Se.layers.test(X.layers)){let ki=ue.side;ue.side=Ye,ue.needsUpdate=!0,vc(Se,W,X,Qe,ue,Pt),ue.side=ki,ue.needsUpdate=!0,Xt=!0}}Xt===!0&&(E.updateMultisampleRenderTarget(lt),E.updateRenderTargetMipmap(lt))}y.setRenderTarget(bt),y.setClearColor(G,it),Ht!==void 0&&(X.viewport=Ht),y.toneMapping=St}function lr(w,U,W){let X=U.isScene===!0?U.overrideMaterial:null;for(let k=0,lt=w.length;k<lt;k++){let mt=w[k],bt=mt.object,St=mt.geometry,Ht=X===null?mt.material:X,Xt=mt.group;bt.layers.test(W.layers)&&vc(bt,U,W,St,Ht,Xt)}}function vc(w,U,W,X,k,lt){w.onBeforeRender(y,U,W,X,k,lt),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(y,U,W,X,w,lt),k.transparent===!0&&k.side===ti&&k.forceSinglePass===!1?(k.side=Ye,k.needsUpdate=!0,y.renderBufferDirect(W,U,X,k,w,lt),k.side=pn,k.needsUpdate=!0,y.renderBufferDirect(W,U,X,k,w,lt),k.side=ti):y.renderBufferDirect(W,U,X,k,w,lt),w.onAfterRender(y,U,W,X,k,lt)}function ur(w,U,W){U.isScene!==!0&&(U=Me);let X=Tt.get(w),k=p.state.lights,lt=p.state.shadowsArray,mt=k.state.version,bt=Mt.getParameters(w,k.state,lt,U,W),St=Mt.getProgramCacheKey(bt),Ht=X.programs;X.environment=w.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(w.isMeshStandardMaterial?V:b).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",ht),Ht=new Map,X.programs=Ht);let Xt=Ht.get(St);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===mt)return _c(w,bt),Xt}else bt.uniforms=Mt.getUniforms(w),w.onBeforeCompile(bt,y),Xt=Mt.acquireProgram(bt,St),Ht.set(St,Xt),X.uniforms=bt.uniforms;let wt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=at.uniform),_c(w,bt),X.needsLights=_u(w),X.lightsStateVersion=mt,X.needsLights&&(wt.ambientLightColor.value=k.state.ambient,wt.lightProbe.value=k.state.probe,wt.directionalLights.value=k.state.directional,wt.directionalLightShadows.value=k.state.directionalShadow,wt.spotLights.value=k.state.spot,wt.spotLightShadows.value=k.state.spotShadow,wt.rectAreaLights.value=k.state.rectArea,wt.ltc_1.value=k.state.rectAreaLTC1,wt.ltc_2.value=k.state.rectAreaLTC2,wt.pointLights.value=k.state.point,wt.pointLightShadows.value=k.state.pointShadow,wt.hemisphereLights.value=k.state.hemi,wt.directionalShadowMap.value=k.state.directionalShadowMap,wt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,wt.spotShadowMap.value=k.state.spotShadowMap,wt.spotLightMatrix.value=k.state.spotLightMatrix,wt.spotLightMap.value=k.state.spotLightMap,wt.pointShadowMap.value=k.state.pointShadowMap,wt.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Xt,X.uniformsList=null,Xt}function yc(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=ms.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function _c(w,U){let W=Tt.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function vu(w,U,W,X,k){U.isScene!==!0&&(U=Me),E.resetTextureUnits();let lt=U.fog,mt=X.isMeshStandardMaterial?U.environment:null,bt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ts,St=(X.isMeshStandardMaterial?V:b).get(X.envMap||mt),Ht=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),wt=!!W.morphAttributes.position,ae=!!W.morphAttributes.normal,be=!!W.morphAttributes.color,Se=fn;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Se=y.toneMapping);let Qe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ue=Qe!==void 0?Qe.length:0,Pt=Tt.get(X),ki=p.state.lights;if(ot===!0&&(_t===!0||w!==v)){let fi=w===v&&X.id===S;at.setState(X,w,fi)}let de=!1;X.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==ki.state.version||Pt.outputColorSpace!==bt||k.isBatchedMesh&&Pt.batching===!1||!k.isBatchedMesh&&Pt.batching===!0||k.isBatchedMesh&&Pt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Pt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Pt.instancing===!1||!k.isInstancedMesh&&Pt.instancing===!0||k.isSkinnedMesh&&Pt.skinning===!1||!k.isSkinnedMesh&&Pt.skinning===!0||k.isInstancedMesh&&Pt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Pt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Pt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Pt.instancingMorph===!1&&k.morphTexture!==null||Pt.envMap!==St||X.fog===!0&&Pt.fog!==lt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==Ht||Pt.vertexTangents!==Xt||Pt.morphTargets!==wt||Pt.morphNormals!==ae||Pt.morphColors!==be||Pt.toneMapping!==Se||Pt.morphTargetsCount!==ue)&&(de=!0):(de=!0,Pt.__version=X.version);let _i=Pt.currentProgram;de===!0&&(_i=ur(X,U,k));let Xn=!1,ni=!1,zs=!1,we=_i.getUniforms(),Pi=Pt.uniforms;if(Ct.useProgram(_i.program)&&(Xn=!0,ni=!0,zs=!0),X.id!==S&&(S=X.id,ni=!0),Xn||v!==w){Ct.buffers.depth.getReversed()?(ut.copy(w.projectionMatrix),Td(ut),Ad(ut),we.setValue(N,"projectionMatrix",ut)):we.setValue(N,"projectionMatrix",w.projectionMatrix),we.setValue(N,"viewMatrix",w.matrixWorldInverse);let en=we.map.cameraPosition;en!==void 0&&en.setValue(N,Ft.setFromMatrixPosition(w.matrixWorld)),Ot.logarithmicDepthBuffer&&we.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&we.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,ni=!0,zs=!0)}if(k.isSkinnedMesh){we.setOptional(N,k,"bindMatrix"),we.setOptional(N,k,"bindMatrixInverse");let fi=k.skeleton;fi&&(fi.boneTexture===null&&fi.computeBoneTexture(),we.setValue(N,"boneTexture",fi.boneTexture,E))}k.isBatchedMesh&&(we.setOptional(N,k,"batchingTexture"),we.setValue(N,"batchingTexture",k._matricesTexture,E),we.setOptional(N,k,"batchingIdTexture"),we.setValue(N,"batchingIdTexture",k._indirectTexture,E),we.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&we.setValue(N,"batchingColorTexture",k._colorsTexture,E));let Us=W.morphAttributes;if((Us.position!==void 0||Us.normal!==void 0||Us.color!==void 0)&&z.update(k,W,_i),(ni||Pt.receiveShadow!==k.receiveShadow)&&(Pt.receiveShadow=k.receiveShadow,we.setValue(N,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Pi.envMap.value=St,Pi.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(Pi.envMapIntensity.value=U.environmentIntensity),ni&&(we.setValue(N,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&yu(Pi,zs),lt&&X.fog===!0&&ft.refreshFogUniforms(Pi,lt),ft.refreshMaterialUniforms(Pi,X,j,ct,p.state.transmissionRenderTarget[w.id]),ms.upload(N,yc(Pt),Pi,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ms.upload(N,yc(Pt),Pi,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&we.setValue(N,"center",k.center),we.setValue(N,"modelViewMatrix",k.modelViewMatrix),we.setValue(N,"normalMatrix",k.normalMatrix),we.setValue(N,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let fi=X.uniformsGroups;for(let en=0,nn=fi.length;en<nn;en++){let Mc=fi[en];R.update(Mc,_i),R.bind(Mc,_i)}}return _i}function yu(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function _u(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,U,W){Tt.get(w.texture).__webglTexture=U,Tt.get(w.depthTexture).__webglTexture=W;let X=Tt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let W=Tt.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){C=w,A=U,T=W;let X=!0,k=null,lt=!1,mt=!1;if(w){let St=Tt.get(w);if(St.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(St.__hasExternalTextures)E.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let wt=w.depthTexture;if(St.__boundDepthTexture!==wt){if(wt!==null&&Tt.has(wt)&&(w.width!==wt.image.width||w.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Ht=w.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(mt=!0);let Xt=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[U])?k=Xt[U][W]:k=Xt[U],lt=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?k=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?k=Xt[W]:k=Xt,I.copy(w.viewport),H.copy(w.scissor),O=w.scissorTest}else I.copy(Rt).multiplyScalar(j).floor(),H.copy(Jt).multiplyScalar(j).floor(),O=le;if(Ct.bindFramebuffer(N.FRAMEBUFFER,k)&&X&&Ct.drawBuffers(w,k),Ct.viewport(I),Ct.scissor(H),Ct.setScissorTest(O),lt){let St=Tt.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,St.__webglTexture,W)}else if(mt){let St=Tt.get(w.texture),Ht=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.__webglTexture,W||0,Ht)}S=-1},this.readRenderTargetPixels=function(w,U,W,X,k,lt,mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt){Ct.bindFramebuffer(N.FRAMEBUFFER,bt);try{let St=w.texture,Ht=St.format,Xt=St.type;if(!Ot.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-X&&W>=0&&W<=w.height-k&&N.readPixels(U,W,X,k,K.convert(Ht),K.convert(Xt),lt)}finally{let St=C!==null?Tt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,X,k,lt,mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt){let St=w.texture,Ht=St.format,Xt=St.type;if(!Ot.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-X&&W>=0&&W<=w.height-k){Ct.bindFramebuffer(N.FRAMEBUFFER,bt);let wt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,wt),N.bufferData(N.PIXEL_PACK_BUFFER,lt.byteLength,N.STREAM_READ),N.readPixels(U,W,X,k,K.convert(Ht),K.convert(Xt),0);let ae=C!==null?Tt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,ae);let be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ed(N,be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,wt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,lt),N.deleteBuffer(wt),N.deleteSync(be),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,W=0){w.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),k=Math.floor(w.image.width*X),lt=Math.floor(w.image.height*X),mt=U!==null?U.x:0,bt=U!==null?U.y:0;E.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,mt,bt,k,lt),Ct.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,X=null,k=0){w.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],U=arguments[2],k=arguments[3]||0,W=null);let lt,mt,bt,St,Ht,Xt,wt,ae,be,Se=w.isCompressedTexture?w.mipmaps[k]:w.image;W!==null?(lt=W.max.x-W.min.x,mt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,St=W.min.x,Ht=W.min.y,Xt=W.isBox3?W.min.z:0):(lt=Se.width,mt=Se.height,bt=Se.depth||1,St=0,Ht=0,Xt=0),X!==null?(wt=X.x,ae=X.y,be=X.z):(wt=0,ae=0,be=0);let Qe=K.convert(U.format),ue=K.convert(U.type),Pt;U.isData3DTexture?(E.setTexture3D(U,0),Pt=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Pt=N.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Pt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let ki=N.getParameter(N.UNPACK_ROW_LENGTH),de=N.getParameter(N.UNPACK_IMAGE_HEIGHT),_i=N.getParameter(N.UNPACK_SKIP_PIXELS),Xn=N.getParameter(N.UNPACK_SKIP_ROWS),ni=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Se.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Se.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,St),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xt);let zs=w.isDataArrayTexture||w.isData3DTexture,we=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Pi=Tt.get(w),Us=Tt.get(U),fi=Tt.get(Pi.__renderTarget),en=Tt.get(Us.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,fi.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let nn=0;nn<bt;nn++)zs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,k,Xt+nn),w.isDepthTexture?(we&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,k,be+nn),N.blitFramebuffer(St,Ht,lt,mt,wt,ae,lt,mt,N.DEPTH_BUFFER_BIT,N.NEAREST)):we?N.copyTexSubImage3D(Pt,k,wt,ae,be+nn,St,Ht,lt,mt):N.copyTexSubImage2D(Pt,k,wt,ae,be+nn,St,Ht,lt,mt);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else we?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Pt,k,wt,ae,be,lt,mt,bt,Qe,ue,Se.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Pt,k,wt,ae,be,lt,mt,bt,Qe,Se.data):N.texSubImage3D(Pt,k,wt,ae,be,lt,mt,bt,Qe,ue,Se):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,k,wt,ae,lt,mt,Qe,ue,Se.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,k,wt,ae,Se.width,Se.height,Qe,Se.data):N.texSubImage2D(N.TEXTURE_2D,k,wt,ae,lt,mt,Qe,ue,Se);N.pixelStorei(N.UNPACK_ROW_LENGTH,ki),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_i),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ni),k===0&&U.generateMipmaps&&N.generateMipmap(Pt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,U,W=null,X=null,k=0){return w.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],U=arguments[3],k=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,W,X,k)},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){A=0,T=0,C=null,Ct.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var oa=class r{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ha=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ih=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$e=new L,ca=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},nr=class extends Ti{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},as,Bs=new L,os=new L,hs=new L,cs=new Vt,Hs=new Vt,tu=new jt,Dr=new L,Vs=new L,zr=new L,Ml=new Vt,Eo=new Vt,bl=new Vt,la=class extends Fe{constructor(t=new nr){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ih(e,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new ca(i,3,0,!1)),as.setAttribute("uv",new ca(i,2,3,!1))}this.geometry=as,this.material=t,this.center=new Vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),tu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-hs.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let a=this.center;Ur(Dr.set(-.5,-.5,0),hs,a,os,n,s),Ur(Vs.set(.5,-.5,0),hs,a,os,n,s),Ur(zr.set(.5,.5,0),hs,a,os,n,s),Ml.set(0,0),Eo.set(1,0),bl.set(1,1);let o=t.ray.intersectTriangle(Dr,Vs,zr,!1,Bs);if(o===null&&(Ur(Vs.set(-.5,.5,0),hs,a,os,n,s),Eo.set(0,1),o=t.ray.intersectTriangle(Dr,zr,Vs,!1,Bs),o===null))return;let h=t.ray.origin.distanceTo(Bs);h<t.near||h>t.far||e.push({distance:h,point:Bs.clone(),uv:un.getInterpolation(Bs,Dr,Vs,zr,Ml,Eo,bl,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ur(r,t,e,i,n,s){cs.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(Hs.x=s*cs.x-n*cs.y,Hs.y=n*cs.x+s*cs.y):Hs.copy(cs),r.copy(t),r.x+=Hs.x,r.y+=Hs.y,r.applyMatrix4(tu)}var Lh=class extends ei{constructor(t=null,e=1,i=1,n,s,a,o,h,c=ai,l=ai,d,u){super(null,a,o,h,c,l,n,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new jt,Sl=new jt,Nr=[],wl=new Ji,bg=new jt,Gs=new zt,Ws=new Ki,Be=class extends zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,bg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),wl.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(wl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),Ws.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(i),t.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,ls),Sl.multiplyMatrices(i,ls),Gs.matrixWorld=Sl,Gs.raycast(t,Nr);for(let a=0,o=Nr.length;a<o;a++){let h=Nr[a];h.instanceId=s,h.object=this,e.push(h)}Nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lh(new Float32Array(n*this.count),n,this.count,tc,Di));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,h=n*t;s[h]=o,s.set(i,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ln=class extends Ti{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},da=new L,fa=new L,El=new jt,Xs=new er,kr=new Ki,To=new L,Tl=new L,Dh=class extends Fe{constructor(t=new _e,e=new Ln){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)da.fromBufferAttribute(e,n-1),fa.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=da.distanceTo(fa);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(n),kr.radius+=s,t.ray.intersectsSphere(kr)===!1)return;El.copy(n).invert(),Xs.copy(t.ray).applyMatrix4(El);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=l.getX(x),_=l.getX(x+1),M=Fr(this,t,Xs,h,p,_);M&&e.push(M)}if(this.isLineLoop){let x=l.getX(g-1),m=l.getX(f),p=Fr(this,t,Xs,h,x,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=Fr(this,t,Xs,h,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Fr(this,t,Xs,h,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Fr(r,t,e,i,n,s){let a=r.geometry.attributes.position;if(da.fromBufferAttribute(a,n),fa.fromBufferAttribute(a,s),e.distanceSqToSegment(da,fa,To,Tl)>i)return;To.applyMatrix4(r.matrixWorld);let h=t.ray.origin.distanceTo(To);if(!(h<t.near||h>t.far))return{distance:h,point:Tl.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}var Al=new L,Rl=new L,bs=class extends Dh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Al.fromBufferAttribute(e,n),Rl.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Al.distanceTo(Rl);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sr=class extends Ti{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cl=new jt,zh=new er,Or=new Ki,Br=new L,pa=class extends Fe{constructor(t=new _e,e=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(n),Or.radius+=s,t.ray.intersectsSphere(Or)===!1)return;Cl.copy(n).invert(),zh.copy(t.ray).applyMatrix4(Cl);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,x=f;g<x;g++){let m=c.getX(g);Br.fromBufferAttribute(d,m),Pl(Br,m,h,n,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,x=f;g<x;g++)Br.fromBufferAttribute(d,g),Pl(Br,g,h,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Pl(r,t,e,i,n,s,a){let o=zh.distanceSqToPoint(r);if(o<e){let h=new L;zh.closestPointToPoint(r,h),h.applyMatrix4(i);let c=n.ray.origin.distanceTo(h);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Dn=class extends ei{constructor(t,e,i,n,s,a,o,h,c){super(t,e,i,n,s,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ze=class r extends _e{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:h};let c=this;n=Math.floor(n),s=Math.floor(s);let l=[],d=[],u=[],f=[],g=0,x=[],m=i/2,p=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function _(){let y=new L,P=new L,A=0,T=(e-t)/i;for(let C=0;C<=s;C++){let S=[],v=C/s,I=v*(e-t)+t;for(let H=0;H<=n;H++){let O=H/n,G=O*h+o,it=Math.sin(G),J=Math.cos(G);P.x=I*it,P.y=-v*i+m,P.z=I*J,d.push(P.x,P.y,P.z),y.set(it,T,J).normalize(),u.push(y.x,y.y,y.z),f.push(O,1-v),S.push(g++)}x.push(S)}for(let C=0;C<n;C++)for(let S=0;S<s;S++){let v=x[S][C],I=x[S+1][C],H=x[S+1][C+1],O=x[S][C+1];(t>0||S!==0)&&(l.push(v,I,O),A+=3),(e>0||S!==s-1)&&(l.push(I,H,O),A+=3)}c.addGroup(p,A,0),p+=A}function M(y){let P=g,A=new Vt,T=new L,C=0,S=y===!0?t:e,v=y===!0?1:-1;for(let H=1;H<=n;H++)d.push(0,m*v,0),u.push(0,v,0),f.push(.5,.5),g++;let I=g;for(let H=0;H<=n;H++){let G=H/n*h+o,it=Math.cos(G),J=Math.sin(G);T.x=S*J,T.y=m*v,T.z=S*it,d.push(T.x,T.y,T.z),u.push(0,v,0),A.x=it*.5+.5,A.y=J*.5*v+.5,f.push(A.x,A.y),g++}for(let H=0;H<n;H++){let O=P+H,G=I+H;y===!0?l.push(G,G+1,O):l.push(G+1,G,O),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ss=class r extends Ze{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Uh=class r extends _e{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];o(n),c(i),l(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new L,y=new L,P=new L;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],y),f(e[A+2],P),h(M,y,P,_)}function h(_,M,y,P){let A=P+1,T=[];for(let C=0;C<=A;C++){T[C]=[];let S=_.clone().lerp(y,C/A),v=M.clone().lerp(y,C/A),I=A-C;for(let H=0;H<=I;H++)H===0&&C===A?T[C][H]=S:T[C][H]=S.clone().lerp(v,H/I)}for(let C=0;C<A;C++)for(let S=0;S<2*(A-C)-1;S++){let v=Math.floor(S/2);S%2===0?(u(T[C][v+1]),u(T[C+1][v]),u(T[C][v])):(u(T[C][v+1]),u(T[C+1][v+1]),u(T[C+1][v]))}}function c(_){let M=new L;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(_),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function l(){let _=new L;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];let y=m(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;a.push(y,1-P)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],P=a[_+4],A=Math.max(M,y,P),T=Math.min(M,y,P);A>.9&&T<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let _=new L,M=new L,y=new L,P=new L,A=new Vt,T=new Vt,C=new Vt;for(let S=0,v=0;S<s.length;S+=9,v+=6){_.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),A.set(a[v+0],a[v+1]),T.set(a[v+2],a[v+3]),C.set(a[v+4],a[v+5]),P.copy(_).add(M).add(y).divideScalar(3);let I=m(P);x(A,v+0,_,I),x(T,v+2,M,I),x(C,v+4,y,I)}}function x(_,M,y,P){P<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=P/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var zn=class r extends Uh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var ma=class r extends _e{constructor(t=.5,e=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],h=[],c=[],l=[],d=t,u=(e-t)/n,f=new L,g=new Vt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let p=s+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),h.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,l.push(g.x,g.y)}d+=u}for(let x=0;x<n;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,M=_,y=_+i+1,P=_+i+2,A=_+1;o.push(M,y,A),o.push(y,P,A)}}this.setIndex(o),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ws=class r extends _e{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(a+o,Math.PI),c=0,l=[],d=new L,u=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],M=p/i,y=0;p===0&&a===0?y=.5/e:p===i&&h===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let A=P/e;d.x=-t*Math.cos(n+A*s)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(n+A*s)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(A+y,1-M),_.push(c++)}l.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let M=l[p][_+1],y=l[p][_],P=l[p+1][_],A=l[p+1][_+1];(p!==0||a>0)&&f.push(M,y,A),(p!==i-1||h<Math.PI)&&f.push(y,P,A)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var He=class extends Ti{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new yt(16777215),this.specular=new yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=_a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Nt=class extends Ti{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=_a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Hr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Sg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Es=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let h=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nh=class extends Es{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],h=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tc:s=t,o=2*e-i;break;case Ac:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Tc:a=t,h=2*i-e;break;case Ac:a=1,h=i+n[1]-n[0];break;default:a=t-1,h=e}let c=(i-e)*.5,l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(h-i),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let P=0;P!==o;++P)s[P]=p*a[l+P]+_*a[c+P]+M*a[h+P]+y*a[d+P];return s}},kh=class extends Es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=(i-e)/(n-e),d=1-l;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[h+u]*l;return s}},Fh=class extends Es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ai=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case fh:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return fh;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(n!==void 0&&Sg(n))for(let o=0,h=n.length;o!==h;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ka,s=t.length-1,a=1;for(let o=1;o<s;++o){let h=!1,c=t[o],l=t[o+1];if(c!==l&&(o!==1||c!==t[0]))if(n)h=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,h=a*i,c=0;c!==i;++c)e[h+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=fh;var Un=class extends Ai{constructor(t,e,i){super(t,e,i)}};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=Yr;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends Ai{};Oh.prototype.ValueTypeName="color";var Bh=class extends Ai{};Bh.prototype.ValueTypeName="number";var Hh=class extends Es{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(i-e)/(n-e),c=t*o;for(let l=c+o;c!==l;c+=4)mi.slerpFlat(s,0,a,c-o,a,c,h);return s}},ga=class extends Ai{InterpolantFactoryMethodLinear(t){return new Hh(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends Ai{constructor(t,e,i){super(t,e,i)}};Nn.prototype.ValueTypeName="string";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=Yr;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vh=class extends Ai{};Vh.prototype.ValueTypeName="vector";var Gh=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){o++,s===!1&&n.onStart!==void 0&&n.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,n.onProgress!==void 0&&n.onProgress(l,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(l){n.onError!==void 0&&n.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,d){return c.push(l,d),this},this.removeHandler=function(l){let d=c.indexOf(l);return d!==-1&&c.splice(d,2),this},this.getHandler=function(l){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(l))return g}return null}}},wg=new Gh,Wh=class{constructor(t){this.manager=t!==void 0?t:wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wh.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xa=class extends rr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ao=new jt,Il=new L,Ll=new L,va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Il.setFromMatrixPosition(t.matrixWorld),e.position.copy(Il),Ll.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ll),e.updateMatrixWorld(),Ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ao),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Dl=new jt,qs=new L,Ro=new L,Xh=class extends va{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),qs.setFromMatrixPosition(t.matrixWorld),i.position.copy(qs),Ro.copy(i.position),Ro.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ro),i.updateMatrixWorld(),n.makeTranslation(-qs.x,-qs.y,-qs.z),Dl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl)}},ar=class extends rr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},qh=class extends va{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new qh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oc="\\[\\]\\.:\\/",Eg=new RegExp("["+oc+"]","g"),hc="[^"+oc+"]",Tg="[^"+oc.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",hc),Rg=/(WCOD+)?/.source.replace("WCOD",Tg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),Pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),Ig=new RegExp("^"+Ag+Rg+Cg+Pg+"$"),Lg=["material","materials","bones","map"],Yh=class{constructor(t,e,i){let n=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(t){let e=Ig.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Lg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Yh;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ox=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zh);var kt=(r,t,e)=>r<t?t:r>e?e:r;var st=(r=0,t=1)=>r+Math.random()*(t-r);var Re=r=>r[Math.floor(Math.random()*r.length)],Ri=r=>Math.random()<r;function xi(r,t){let e=t-r;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function ji(r){let t=r>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ce(r){return"$"+Math.floor(r).toLocaleString("en-US")}function eu(r){r=Math.max(0,Math.ceil(r));let t=Math.floor(r/60),e=r%60;return t+":"+(e<10?"0":"")+e}function Qi(r,t,e,i){let n=kt(r,i.minX,i.maxX),s=kt(t,i.minZ,i.maxZ),a=r-n,o=t-s,h=a*a+o*o;if(h>e*e)return null;if(h>1e-8){let g=Math.sqrt(h);return{nx:a/g,nz:o/g,pen:e-g}}let c=r-i.minX,l=i.maxX-r,d=t-i.minZ,u=i.maxZ-t,f=Math.min(c,l,d,u);return f===c?{nx:-1,nz:0,pen:c+e}:f===l?{nx:1,nz:0,pen:l+e}:f===d?{nx:0,nz:-1,pen:d+e}:{nx:0,nz:1,pen:u+e}}function cc(r,t,e,i,n,s,a,o,h,c,l,d,u){let f=0,g=u;if(Math.abs(i)<1e-9){if(r<a||r>c)return 1/0}else{let x=(a-r)/i,m=(c-r)/i;if(x>m){let p=x;x=m,m=p}if(f=Math.max(f,x),g=Math.min(g,m),f>g)return 1/0}if(Math.abs(n)<1e-9){if(t<o||t>l)return 1/0}else{let x=(o-t)/n,m=(l-t)/n;if(x>m){let p=x;x=m,m=p}if(f=Math.max(f,x),g=Math.min(g,m),f>g)return 1/0}if(Math.abs(s)<1e-9){if(e<h||e>d)return 1/0}else{let x=(h-e)/s,m=(d-e)/s;if(x>m){let p=x;x=m,m=p}if(f=Math.max(f,x),g=Math.min(g,m),f>g)return 1/0}return f}function Cs(r,t,e,i,n,s,a,o,h,c,l){let d=a-r,u=o-t,f=h-e,g=d*i+u*n+f*s;if(g<0)return 1/0;let x=d*d+u*u+f*f-g*g;if(x>c*c)return 1/0;let m=Math.sqrt(c*c-x),p=g-m;return p>l?1/0:p<0?0:p}function iu(r,t,e,i,n,s,a,o,h,c,l,d,u,f){let g=Math.cos(c),x=Math.sin(c),m=r-a,p=e-h,_=m*g-p*x,M=m*x+p*g,y=i*g-s*x,P=i*x+s*g;return cc(_,t-o,M,y,n,P,-l,0,-u,l,d*2,u,f)}function wa(r,t,e,i,n,s,a,o){let h=Math.cos(s),c=Math.sin(s),l=r-i,d=t-n,u=l*h-d*c,f=l*c+d*h,g=Qi(u,f,e,{minX:-a,maxX:a,minZ:-o,maxZ:o});if(!g)return null;let x=g.nx*h+g.nz*c,m=-g.nx*c+g.nz*h;return{nx:x,nz:m,pen:g.pen,lx:u,lz:f}}function xn(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function kn(r,t=!0){let e=new Dn(r);return t&&(e.wrapS=e.wrapT=js),e.colorSpace=Oe,e.anisotropy=8,e}function nu(){let r=ji(1234),t=512,e=8,i=t/e,n=xn(t,t),s=n.getContext("2d"),a=xn(t,t),o=a.getContext("2d");s.fillStyle="#ececec",s.fillRect(0,0,t,t),o.fillStyle="#000",o.fillRect(0,0,t,t);for(let h=0;h<e;h++){s.fillStyle="#d4d4d4",s.fillRect(0,h*i+i-4,t,4);for(let c=0;c<e;c++){let l=c*i+8,d=h*i+12,u=i-16,f=i-22,g=s.createLinearGradient(l,d,l+u,d+f);if(g.addColorStop(0,"#3d5468"),g.addColorStop(.5,"#6f8ca5"),g.addColorStop(1,"#2a3a4a"),s.fillStyle=g,s.fillRect(l,d,u,f),s.fillStyle="rgba(255,255,255,0.18)",s.fillRect(l+u/2-1,d,2,f),r()<.4){let x=r()<.75,m=.55+r()*.45;o.fillStyle=x?`rgb(${255*m|0},${205*m|0},${120*m|0})`:`rgb(${190*m|0},${225*m|0},${255*m|0})`,o.fillRect(l,d,u,f)}}}return{map:kn(n),emissive:kn(a)}}function su(){let e=xn(1024,1024),i=e.getContext("2d");i.fillStyle="#3a3b3f",i.fillRect(0,0,1024,1024);let n=ji(99);for(let c=0;c<9e3;c++){let l=40+n()*30|0;i.fillStyle=`rgba(${l},${l},${l+4},0.5)`,i.fillRect(n()*1024,n()*1024,2,2)}let s=40*12.8,a=8*12.8,o=c=>{let l=(d,u)=>{i.fillStyle="#e8c547",c?(i.fillRect(d,s-4.4799999999999995,u-d,2.304),i.fillRect(d,s+2.176,u-d,2.304)):(i.fillRect(s-4.4799999999999995,d,2.304,u-d),i.fillRect(s+2.176,d,2.304,u-d)),i.fillStyle="#e6e6e6";for(let f=d;f<u;f+=76.80000000000001){let g=Math.min(38.400000000000006,u-f);for(let x of[-4,4])c?i.fillRect(f,s+x*12.8-1.024,g,2.048):i.fillRect(s+x*12.8-1.024,f,2.048,g)}i.fillStyle="#cfcfcf";for(let f of[-7.6,7.6])c?i.fillRect(d,s+f*12.8-.8960000000000001,u-d,1.7920000000000003):i.fillRect(s+f*12.8-.8960000000000001,d,1.7920000000000003,u-d)};l(0,s-a-3.5*12.8),l(s+a+3.5*12.8,1024),i.fillStyle="#e0e0e0";for(let d of[-1,1]){let u=d<0?s-a-40.96000000000001:s+a+5.120000000000001;for(let f=-7;f<=6.5;f+=1.2)c?i.fillRect(u,s+f*12.8,2.8*12.8,.6*12.8):i.fillRect(s+f*12.8,u,.6*12.8,2.8*12.8)}i.fillStyle="#eee",c?(i.fillRect(s-a-3.6*12.8,s,.4*12.8,8*12.8),i.fillRect(s+a+3.2*12.8,s-8*12.8,.4*12.8,8*12.8)):(i.fillRect(s-8*12.8,s-a-3.6*12.8,8*12.8,.4*12.8),i.fillRect(s,s+a+3.2*12.8,8*12.8,.4*12.8))};o(!0),o(!1);let h=kn(e);return h.anisotropy=16,h}function ru(){let t=xn(256,256),e=t.getContext("2d"),i=ji(7);e.fillStyle="#b9b6ae",e.fillRect(0,0,256,256);for(let n=0;n<3e3;n++){let s=150+i()*60|0;e.fillStyle=`rgba(${s},${s},${s-6},0.35)`,e.fillRect(i()*256,i()*256,2,2)}e.strokeStyle="rgba(80,80,80,0.45)",e.lineWidth=2;for(let n=0;n<=4;n++)e.beginPath(),e.moveTo(n*256/4,0),e.lineTo(n*256/4,256),e.stroke(),e.beginPath(),e.moveTo(0,n*256/4),e.lineTo(256,n*256/4),e.stroke();return kn(t)}function au(){let t=xn(256,256),e=t.getContext("2d"),i=ji(11);e.fillStyle="#5d8a3a",e.fillRect(0,0,256,256);for(let n=0;n<6e3;n++){let s=70+i()*40|0,a=120+i()*60|0;e.fillStyle=`rgba(${s},${a},${40+i()*30|0},0.5)`,e.fillRect(i()*256,i()*256,2,3)}return kn(t)}function ou(){let t=xn(256,256),e=t.getContext("2d"),i=ji(13);e.fillStyle="#e3cf9a",e.fillRect(0,0,256,256);for(let n=0;n<6e3;n++){let s=i();e.fillStyle=s<.5?"rgba(200,180,130,0.5)":"rgba(245,230,190,0.5)",e.fillRect(i()*256,i()*256,2,2)}return kn(t)}function hu(){let t=xn(256,256),e=t.getContext("2d");e.fillStyle="#7a5a3a",e.fillRect(0,0,256,256);for(let i=0;i<8;i++)e.fillStyle=i%2?"#6c4f33":"#82613f",e.fillRect(0,i*32,256,30);return kn(t)}function cu(){let t=xn(128,128),e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,0.45)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);let n=new Dn(t);return n.colorSpace=Oe,n}var Yt=80,Ie=16,Lt=12,me=Lt*Yt/2,vn=4,It=.15,Gt=me+40,li=-1.1,At=r=>-me+r*Yt;function Ne(r,t){return{x0:At(r)+Ie/2,x1:At(r+1)-Ie/2,z0:At(t)+Ie/2,z1:At(t+1)-Ie/2}}var Dg=new Set(["2,3","7,9","4,6","9,1","5,0"]),zg=new Set(["3,8","8,4","6,10","1,1"]);function hr(r,t){let e=r+","+t;return Dg.has(e)?"park":zg.has(e)?"parking":r>=10&&t>=6?"industrial":r>=10?"beach":r>=4&&r<=7&&t>=3&&t<=7?"downtown":r<=3?"residential":"midtown"}var Ug={downtown:"Downtown",midtown:"Midtown",residential:"West Palms",beach:"Coral Beach",industrial:"The Docks",park:"Park",parking:"Midtown"},zi=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.idx=[]}get count(){return this.pos.length/3}face(t,e,i,n,s){let a=e[1]*i[2]-e[2]*i[1],o=e[2]*i[0]-e[0]*i[2],h=e[0]*i[1]-e[1]*i[0],c=Math.hypot(a,o,h)||1,l=this.count,d=[t,[t[0]+e[0],t[1]+e[1],t[2]+e[2]],[t[0]+e[0]+i[0],t[1]+e[1]+i[1],t[2]+e[2]+i[2]],[t[0]+i[0],t[1]+i[1],t[2]+i[2]]],u=s||[.01,.01,.01,.01,.01,.01,.01,.01];for(let f=0;f<4;f++)this.pos.push(d[f][0],d[f][1],d[f][2]),this.nor.push(a/c,o/c,h/c),this.col.push(n.r,n.g,n.b),this.uv.push(u[f*2],u[f*2+1]);this.idx.push(l,l+1,l+2,l,l+2,l+3)}tri(t,e,i,n){let s=e[0]-t[0],a=e[1]-t[1],o=e[2]-t[2],h=i[0]-t[0],c=i[1]-t[1],l=i[2]-t[2],d=a*l-o*c,u=o*h-s*l,f=s*c-a*h,g=Math.hypot(d,u,f)||1,x=this.count;for(let m of[t,e,i])this.pos.push(m[0],m[1],m[2]),this.nor.push(d/g,u/g,f/g),this.col.push(n.r,n.g,n.b),this.uv.push(.01,.01);this.idx.push(x,x+1,x+2)}box(t,e,i,n,s,a,o,h,c=!0){let l=e-t,d=n-i,u=a-s,f=g=>{if(!h)return null;let x=h.ou,m=h.ou+g/h.su,p=h.ov,_=h.ov+d/h.sv;return[x,p,m,p,m,_,x,_]};this.face([e,i,a],[0,0,-u],[0,d,0],o,f(u)),this.face([t,i,s],[0,0,u],[0,d,0],o,f(u)),this.face([t,i,a],[l,0,0],[0,d,0],o,f(l)),this.face([e,i,s],[-l,0,0],[0,d,0],o,f(l)),c&&this.face([t,n,a],[l,0,0],[0,0,-u],o,null)}plane(t,e,i,n,s,a,o=0){let h=o?[t/o,-n/o,e/o,-n/o,e/o,-i/o,t/o,-i/o]:null;this.face([t,s,n],[e-t,0,0],[0,0,-(n-i)],a,h)}roof(t,e,i,n,s,a,o,h){if(h){let c=(i+n)/2;this.face([t,s,n],[e-t,0,0],[0,a,c-n],o),this.face([e,s,i],[t-e,0,0],[0,a,c-i],o),this.tri([t,s,i],[t,s,n],[t,s+a,c],o),this.tri([e,s,n],[e,s,i],[e,s+a,c],o)}else{let c=(t+e)/2;this.face([e,s,n],[0,0,i-n],[c-e,a,0],o),this.face([t,s,i],[0,0,n-i],[c-t,a,0],o),this.tri([t,s,n],[e,s,n],[c,s+a,n],o),this.tri([e,s,i],[t,s,i],[c,s+a,i],o)}}build(){let t=new _e;return t.setAttribute("position",new ne(this.pos,3)),t.setAttribute("normal",new ne(this.nor,3)),t.setAttribute("uv",new ne(this.uv,2)),t.setAttribute("color",new ne(this.col,3)),t.setIndex(this.idx),t.computeBoundingSphere(),t}},Et=r=>new yt(r),Ea=class{constructor(t){this.scene=t,this.colliders=[],this.gridSize=20,this.grid=new Map,this.stamp=0,this.ramps=[],this.piers=[],this.parkedSpots=[],this.lamps=[],this.locations={},this.packages=[],this.stuntJumps=[],this.neonMats=[],this.lightPools=null,this.mapCanvas=null,this.rnd=ji(20261127),this.build()}addCollider(t){t.minY=t.minY||0,t.alive=!0,this.colliders.push(t);let e=this.gridSize,i=Math.floor(t.minX/e),n=Math.floor(t.maxX/e),s=Math.floor(t.minZ/e),a=Math.floor(t.maxZ/e);for(let o=i;o<=n;o++)for(let h=s;h<=a;h++){let c=o*10007+h,l=this.grid.get(c);l||(l=[],this.grid.set(c,l)),l.push(t)}return t}query(t,e,i,n=[]){n.length=0;let s=this.gridSize,a=++this.stamp,o=Math.floor((t-i)/s),h=Math.floor((t+i)/s),c=Math.floor((e-i)/s),l=Math.floor((e+i)/s);for(let d=o;d<=h;d++)for(let u=c;u<=l;u++){let f=this.grid.get(d*10007+u);if(f)for(let g of f)g._st===a||!g.alive||(g._st=a,n.push(g))}return n}raycast(t,e,i,n,s,a,o,h=!1){let c=this.gridSize,l=Math.floor(t/c),d=Math.floor(i/c),u=n>0?1:-1,f=a>0?1:-1,g=Math.abs(n)>1e-9?Math.abs(c/n):1/0,x=Math.abs(a)>1e-9?Math.abs(c/a):1/0,m=Math.abs(n)>1e-9?(n>0?(l+1)*c-t:t-l*c)/Math.abs(n):1/0,p=Math.abs(a)>1e-9?(a>0?(d+1)*c-i:i-d*c)/Math.abs(a):1/0,_=++this.stamp,M=1/0,y=null,P=0;for(let A=0;A<200&&P<=o;A++){let T=this.grid.get(l*10007+d);if(T)for(let C of T){if(C._st===_||!C.alive||(C._st=_,h&&(C.type==="lamp"||C.type==="tree"||C.type==="pole")))continue;let S=cc(t,e,i,n,s,a,C.minX,C.minY,C.minZ,C.maxX,C.maxY,C.maxZ,o);S<M&&(M=S,y=C)}if(M<=Math.min(m,p))break;m<p?(P=m,m+=g,l+=u):(P=p,p+=x,d+=f)}if(s<-1e-6){let A=(this.groundHeight(t,i)-e)/s;A>=0&&A<M&&A<=o&&(M=A,y={ground:!0})}return M<=o?{t:M,collider:y}:null}lineOfSight(t,e,i,n,s,a){let o=n-t,h=s-e,c=a-i,l=Math.hypot(o,h,c);if(l<.01)return!0;let d=this.raycast(t,e,i,o/l,h/l,c/l,l);return d?d.t>l-.5:!0}isWater(t,e){if(Math.abs(t)<=Gt&&Math.abs(e)<=Gt||t>Gt&&t<=580&&e>=-Gt&&e<=0)return!1;for(let i of this.piers)if(t>=i.minX&&t<=i.maxX&&e>=i.minZ&&e<=i.maxZ)return!1;return!0}isRoad(t,e){if(Math.abs(t)>me+Ie/2||Math.abs(e)>me+Ie/2)return!1;let i=((t+me)%Yt+Yt)%Yt,n=((e+me)%Yt+Yt)%Yt,s=i<Ie/2||i>Yt-Ie/2,a=n<Ie/2||n>Yt-Ie/2;return s||a}groundHeight(t,e){let i;if(this.isWater(t,e)){i=-4;for(let n of this.piers)t>=n.minX&&t<=n.maxX&&e>=n.minZ&&e<=n.maxZ&&(i=.4)}else this.isRoad(t,e)?i=0:i=It;for(let n of this.ramps){let s=t-n.x,a=e-n.z,o=s*n.dx+a*n.dz,h=-s*n.dz+a*n.dx;o>=0&&o<=n.len&&Math.abs(h)<=n.w/2&&(i=Math.max(i,It+n.h*o/n.len))}return i}nearestNode(t,e){let i=kt(Math.round((t+me)/Yt),0,Lt),n=kt(Math.round((e+me)/Yt),0,Lt);return{i,j:n}}nodePos(t,e){return{x:At(t),z:At(e)}}nearestRoadPoint(t,e){let i=At(kt(Math.round((t+me)/Yt),0,Lt)),n=At(kt(Math.round((e+me)/Yt),0,Lt)),s=kt(t,-me,me),a=kt(e,-me,me);return Math.abs(t-i)<Math.abs(e-n)?{x:i,z:a,axis:"z"}:{x:s,z:n,axis:"x"}}districtAt(t,e){if(this.isWater(t,e))return"Port Solano Bay";let i=Math.floor((t+me)/Yt),n=Math.floor((e+me)/Yt);return i<0||n<0||i>=Lt||n>=Lt?t>me?e<0?"Coral Beach":"The Docks":"Island Edge":Ug[hr(i,n)]}build(){let t=nu();this.windowTex=t;let e=this.rnd,i=this.scene,n=new zi,s=new zi,a=new zi,o=new zi,h=new zi,c=new zi,l=new zi,d=new zi;this.trees=[],this.palms=[];let u=(z,B,q,K,et)=>this.addCollider({minX:z,maxX:B,minZ:q,maxZ:K,maxY:et,type:"building"}),f=["#f4d6c6","#f7e7b4","#c9e4de","#f2c6d8","#d9d4f2","#fff1e0","#bfe3f2"],g=["#c8ccd2","#a9b4c2","#d6d1c4","#9fb1bd","#e0dcd2","#b7c2c9","#8d9aa6","#c2b49c"],x=["#7fa3c0","#6d8fb0","#8fb7c9","#5f7d99","#9ab0c4","#4f6f8f"],m=["#e8d8c0","#f0e6d2","#d6c4a8","#f3dfc1","#cfd8dc","#e7c9b0","#f6efe0"],p=["#8a3b2e","#6b4a3a","#4f5b66","#9a5a3c","#5c3d2e"],_=["#ff2e88","#20e3ff","#ffe03a","#9d4dff","#3dff8a","#ff7a1a"],M=z=>z[Math.floor(e()*z.length)],y=(z=24,B=25.6)=>({su:z,sv:B,ou:Math.floor(e()*8)/8,ov:Math.floor(e()*8)/8}),P=(z,B,q,K,et,R)=>{let Y=Et(M(R==="glass"?x:g)),F=y(R==="glass"?18:24,R==="glass"?22:25.6);if(et>50&&e()<.7){let D=8+e()*6;n.box(z,B,0,D,q,K,Et(M(g)),y());let Z=Math.min(B-z,K-q)*(.12+e()*.12);if(n.box(z+Z,B-Z,D,et,q+Z,K-Z,Y,F),e()<.5){let ee=Z+(B-z)*.12;n.box(z+ee,B-ee,et,et+et*.12,q+ee,K-ee,Y,F),et=et*1.12}u(z,B,q,K,et);let $=(z+B)/2,ht=(q+K)/2;s.box($-3,$+3,et,et+3,ht-3,ht+3,Et("#777")),e()<.5&&s.box($-.3,$+.3,et+3,et+16+e()*10,ht-.3,ht+.3,Et("#aaa"))}else{n.box(z,B,0,et,q,K,Y,F),u(z,B,q,K,et),s.box(z,B,et,et+.8,q,q+.4,Et("#888")),s.box(z,B,et,et+.8,K-.4,K,Et("#888"));for(let D=0;D<2;D++){let Z=z+2+e()*(B-z-5),$=q+2+e()*(K-q-5);s.box(Z,Z+2,et,et+1.4,$,$+2,Et("#9a9a9a"))}}if((R==="neon"||e()<.25)&&et<120){let D=Et(M(_)),Z=4+e()*Math.min(et-6,12),$=Math.floor(e()*4),ht=.25;$===0&&c.box(z+2,B-2,Z,Z+.7,K,K+ht,D),$===1&&c.box(z+2,B-2,Z,Z+.7,q-ht,q,D),$===2&&c.box(B,B+ht,Z,Z+.7,q+2,K-2,D),$===3&&c.box(z-ht,z,Z,Z+.7,q+2,K-2,D)}return et},A=(z,B,q,K)=>{let et=10+e()*5,R=9+e()*4,Y=(z+B)/2+(e()-.5)*4,F=(q+K)/2+(e()-.5)*4,D=Y-et/2,Z=Y+et/2,$=F-R/2,ht=F+R/2,re=(e()<.35?2:1)*3.4,Wt=Et(M(m));n.box(D,Z,It,re,$,ht,Wt,{su:et/2*8/2.2,sv:3.4*8,ou:0,ov:.25},!1);let De=et>R;if(s.roof(D-.5,Z+.5,$-.5,ht+.5,re,2+e()*1.2,Et(M(p)),De),s.face([D-.5,re,$-.5],[Z-D+1,0,0],[0,0,ht-$+1],Et("#555")),u(D,Z,$,ht,re+2),s.box(Y-.6,Y+.6,It,2.3,ht,ht+.08,Et("#5a3a28")),e()<.3){let Ge=kt(Y-3,z+1,B-7),Ni=kt($-7,q+1,K-5);Ni+4<$-.5&&d.plane(Ge,Ge+6,Ni,Ni+4,It+.03,Et("#3fc6e0"))}e()<.8&&this.trees.push({x:z+2.5,z:q+2.5,s:.8+e()*.6}),e()<.5&&this.trees.push({x:B-2.5,z:K-2.5,s:.8+e()*.6})},T=(z,B,q,K)=>{let et=9+e()*6,R=Et(M(["#8c7b6b","#6f7d86","#9b8e74","#7d6b5d","#5f6b72"]));n.box(z,B,0,et,q,K,R,{su:60,sv:60,ou:.01,ov:.01}),s.roof(z,B,q,K,et,2.5,Et("#6a6a6a"),B-z>K-q),u(z,B,q,K,et+2);let Y=(z+B)/2;s.box(Y-3,Y+3,0,5,K,K+.1,Et("#3d4247"))},C=(z,B,q,K)=>{let et=["#b03a2e","#2e6db0","#2eb05a","#d4a020","#6b6b6b","#c4552b"];for(let R=z;R+12.5<B;R+=13.5)for(let Y=q;Y+2.6<K;Y+=3.6){if(e()<.3)continue;let F=1+Math.floor(e()*3);for(let D=0;D<F;D++)s.box(R,R+12,It+D*2.6,It+(D+1)*2.6,Y,Y+2.5,Et(M(et)));this.addCollider({minX:R,maxX:R+12,minZ:Y,maxZ:Y+2.5,maxY:It+F*2.6,type:"container"})}};for(let z=0;z<Lt;z++)for(let B=0;B<Lt;B++){let q=Ne(z,B),K=hr(z,B),et=q.x0+vn,R=q.x1-vn,Y=q.z0+vn,F=q.z1-vn;if(a.box(q.x0,q.x1,0,It,q.z0,q.z0+vn,Et("#bdb8ae"),null),a.box(q.x0,q.x1,0,It,q.z1-vn,q.z1,Et("#bdb8ae"),null),a.box(q.x0,q.x0+vn,0,It,Y,F,Et("#bdb8ae"),null),a.box(q.x1-vn,q.x1,0,It,Y,F,Et("#bdb8ae"),null),K==="park"){o.plane(et,R,Y,F,It,Et("#ffffff"),8),a.plane(et,R,(Y+F)/2-1.5,(Y+F)/2+1.5,It+.02,Et("#d8cfc0")),a.plane((et+R)/2-1.5,(et+R)/2+1.5,Y,F,It+.02,Et("#d8cfc0"));let D=e()<.5?et+6:(et+R)/2+6,Z=e()<.5?Y+6:(Y+F)/2+6;d.plane(D,D+14,Z,Z+12,It+.03,Et("#3a8fb0"));let $=(et+R)/2,ht=(Y+F)/2;s.box($-3,$+3,It,It+.7,ht-3,ht+3,Et("#cfcac0")),d.plane($-2.6,$+2.6,ht-2.6,ht+2.6,It+.72,Et("#58c0e0")),s.box($-.4,$+.4,It,It+2.5,ht-.4,ht+.4,Et("#cfcac0")),this.addCollider({minX:$-3,maxX:$+3,minZ:ht-3,maxZ:ht+3,maxY:It+.9,type:"prop"});for(let ee=0;ee<18;ee++){let re=et+2+e()*(R-et-4),Wt=Y+2+e()*(F-Y-4);Math.abs(re-$)<3||Math.abs(Wt-ht)<3||re>D-1&&re<D+15&&Wt>Z-1&&Wt<Z+13||this.trees.push({x:re,z:Wt,s:1+e()*.8})}continue}if(K==="parking"){a.plane(et,R,Y,F,It+.01,Et("#7d7d80"));for(let D=0;D<3;D++){let Z=Y+9+D*17;for(let $=0;$<9;$++){let ht=et+4+$*5.6;s.box(ht-2.5,ht-2.4,It+.02,It+.03,Z-3,Z+3,Et("#eee")),e()<.55&&this.parkedSpots.push({x:ht,z:Z,h:D%2?0:Math.PI})}}continue}if(K==="residential"?o.plane(et,R,Y,F,It+.005,Et("#ffffff"),8):a.plane(et,R,Y,F,It+.005,Et("#a8a49c")),K==="residential"){let D=(et+R)/2,Z=(Y+F)/2;A(et,D-1,Y,Z-1),A(D+1,R,Y,Z-1),A(et,D-1,Z+1,F),A(D+1,R,Z+1,F)}else if(K==="downtown")if((z===5||z===6)&&B===5&&z===5){let Z=P(et+4,R-4,Y+4,F-4,190,"glass"),$=(et+R)/2,ht=(Y+F)/2;s.box($-.6,$+.6,Z,Z+45,ht-.6,ht+.6,Et("#d0d0d0")),c.box($-1,$+1,Z+44,Z+46,ht-1,ht+1,Et("#ff2040"))}else if(e()<.35)P(et+1,R-1,Y+1,F-1,70+e()*90,e()<.5?"glass":"office");else{let Z=(et+R)/2,$=(Y+F)/2;P(et,Z-2,Y,$-2,30+e()*100,e()<.5?"glass":"neon"),P(Z+2,R,Y,$-2,30+e()*100,e()<.5?"glass":"office"),P(et,Z-2,$+2,F,30+e()*100,e()<.5?"office":"neon"),P(Z+2,R,$+2,F,30+e()*100,"glass")}else if(K==="midtown"){let D=(et+R)/2,Z=(Y+F)/2;e()<.5?(P(et,R,Y,Z-2,12+e()*30,e()<.3?"neon":"office"),P(et,D-2,Z+2,F,10+e()*25,"office"),P(D+2,R,Z+2,F,10+e()*25,e()<.3?"neon":"office")):(P(et,D-2,Y,F,14+e()*35,"office"),P(D+2,R,Y,Z-2,10+e()*25,"neon"),P(D+2,R,Z+2,F,10+e()*30,"office"))}else if(K==="beach"){let D=(et+R)/2,Z=Et(M(f)),$=14+e()*28;if(n.box(et,D+6,0,$,Y+4,F-4,Z,y(20,24)),u(et,D+6,Y+4,F-4,$),s.box(et,D+6,$,$+1,Y+4,F-4,Et("#fff")),e()<.6){let ht=Et(M(_));c.box(D+6,D+6.25,$-6,$-4,Y+8,F-8,ht)}h.plane(D+8,R,Y,F,It+.01,Et("#ffffff"),10),d.plane(D+10,D+20,Y+10,Y+22,It+.04,Et("#3fd0e8"));for(let ht=0;ht<6;ht++)this.palms.push({x:D+9+e()*(R-D-10),z:Y+2+e()*(F-Y-4),s:.9+e()*.5})}else if(K==="industrial"){let D=(Y+F)/2;e()<.5?(T(et+2,R-2,Y+2,D+6),C(et+2,R-2,D+10,F-1)):(C(et+1,R-1,Y+1,D-8),T(et+4,R-4,D-4,F-3))}if(K==="residential"||K==="midtown")for(let D=q.x0+8;D<q.x1-6;D+=16)e()<.6&&this.trees.push({x:D,z:q.z0+1.1,s:.7+e()*.3,street:!0}),e()<.6&&this.trees.push({x:D,z:q.z1-1.1,s:.7+e()*.3,street:!0});if(K==="beach")for(let D=q.z0+8;D<q.z1-6;D+=14)this.palms.push({x:q.x0+1.1,z:D,s:.8+e()*.3,street:!0})}let S=-me-Ie/2,v=me+Ie/2;a.box(-Gt,Gt,-3,It,-Gt,S,Et("#8fa070"),null),a.box(-Gt,Gt,-3,It,v,Gt,Et("#8fa070"),null),a.box(-Gt,S,-3,It,S,v,Et("#8fa070"),null),a.box(v,Gt,-3,It,S,v,Et("#c9b98a"),null),o.plane(-Gt,Gt,-Gt,S,It+.01,Et("#ffffff"),8),o.plane(-Gt,Gt,v,Gt,It+.01,Et("#ffffff"),8),o.plane(-Gt,S,S,v,It+.01,Et("#ffffff"),8),h.plane(v,Gt,S,v,It+.01,Et("#ffffff"),10),a.box(Gt,580,-4,It,-Gt,0,Et("#c9b98a"),null),h.plane(Gt,580,-Gt,0,It+.01,Et("#ffffff"),10);for(let z=0;z<40;z++)this.palms.push({x:v+4+e()*(575-v-4),z:-Gt+10+e()*(Gt-20),s:.9+e()*.6});for(let z=0;z<120;z++){let B=Math.floor(e()*3),q,K;B===0?(q=-Gt+4+e()*(2*Gt-8),K=-Gt+4+e()*26):B===1?(q=-Gt+4+e()*(Gt*2-100),K=Gt-4-e()*26):(q=-Gt+4+e()*26,K=-Gt+4+e()*(2*Gt-8)),this.trees.push({x:q,z:K,s:1+e()*.8})}for(let z of[100,180,260,340,420]){let B={minX:Gt-2,maxX:640,minZ:z-8,maxZ:z+8};this.piers.push(B),l.box(B.minX,B.maxX,-3,.4,B.minZ,B.maxZ,Et("#ffffff"),null);for(let q=B.minX+6;q<B.maxX;q+=12)s.box(q-.4,q+.4,-3,1.2,B.minZ-.4,B.minZ+.4,Et("#5a4632")),s.box(q-.4,q+.4,-3,1.2,B.maxZ-.4,B.maxZ+.4,Et("#5a4632"))}for(let z of[140,300])s.box(594,595,0,30,z-1,z+1,Et("#d4a020")),s.box(605,606,0,30,z-1,z+1,Et("#d4a020")),s.box(570,620,30,33,z-1.5,z+1.5,Et("#d4a020"));let I=(z,B,q,K,et,R,Y,F)=>{let D={x:z,z:B,dx:q,dz:K,len:et,w:R,h:Y};this.ramps.push(D);let Z=-K,$=q,ht=[z+Z*R/2,It,B+$*R/2],ee=[z-Z*R/2,It,B-$*R/2],re=z+q*et,Wt=B+K*et,De=[re-Z*R/2,It+Y,Wt-$*R/2],Ge=[re+Z*R/2,It+Y,Wt+$*R/2],Ni=[re-Z*R/2,0,Wt-$*R/2],Wn=[re+Z*R/2,0,Wt+$*R/2],Ci=Et("#d6c34a"),tn=Et("#555");s.tri(ht,ee,De,Ci),s.tri(ht,De,Ge,Ci),s.tri(ee,Ni,De,tn),s.tri(ht,Ge,Wn,tn),s.tri(De,Ni,Wn,tn),s.tri(De,Wn,Ge,tn),this.stuntJumps.push({x:re,z:Wt,dx:q,dz:K,done:!1,label:F})};{let z=Ne(2,3);I((z.x0+z.x1)/2-20,z.z0+10,1,0,14,6,3.2,"Park Hop");let B=Ne(7,9);I(B.x0+12,(B.z0+B.z1)/2+12,1,0,14,6,3.2,"Fountain Flyer"),I(530,-300,1,0,16,7,4,"Ocean Launch"),I(500,-120,0,1,14,6,3,"Beach Bump");let q=Ne(9,1);I(q.x0+10,q.z1-14,1,0,14,6,3.4,"Rooftop Peek");let K=Ne(4,6);I((K.x0+K.x1)/2-8,K.z0+8,0,1,14,6,3,"Midtown Leap")}let H=(z,B,q)=>{let K=Ne(z,B),et=(K.x0+K.x1)/2,R=(K.z0+K.z1)/2;return q==="s"?{x:et,z:K.z1-2,rx:et,rz:K.z1+5}:q==="n"?{x:et,z:K.z0+2,rx:et,rz:K.z0-5}:q==="e"?{x:K.x1-2,z:R,rx:K.x1+5,rz:R}:{x:K.x0+2,z:R,rx:K.x0-5,rz:R}};this.locations={ines:{...H(1,6,"e"),name:"Ines' Garage",color:"#ff9f1a",icon:"I"},dex:{...H(10,8,"w"),name:"Dex (Docks)",color:"#ff9f1a",icon:"D"},safehouse:{...H(2,7,"n"),name:"Safehouse",color:"#3ddc84",icon:"H"},hospital:{...H(7,2,"s"),name:"Solano General",color:"#ff4d6d",icon:"+"},police:{...H(5,8,"n"),name:"Police HQ",color:"#4d8dff",icon:"P"},gunshop:{...H(8,6,"w"),name:"Iron & Lead",color:"#e0e0e0",icon:"G"},respray:{...H(3,4,"s"),name:"Fresh Coat Respray",color:"#c77dff",icon:"R"},gunshop2:{...H(11,2,"w"),name:"Iron & Lead",color:"#e0e0e0",icon:"G"},respray2:{...H(9,10,"n"),name:"Fresh Coat Respray",color:"#c77dff",icon:"R"}};for(let z of["respray","respray2"]){let B=this.locations[z];s.box(B.x-4,B.x+4,It,It+.03,B.z-1.5,B.z+1.5,Et("#c77dff"))}let O=ji(555);for(let z=0;z<20;z++){let B,q,K=0;do B=-me+O()*Lt*Yt,q=-me+O()*Lt*Yt,K++;while(K<50&&(this.isRoad(B,q)||this.query(B,q,1.5).length));this.packages.push({x:B,z:q,taken:!1})}for(let z=0;z<Lt;z++)for(let B=0;B<Lt;B++){let q=Ne(z,B);for(let K=q.x0+10;K<q.x1-5;K+=26)this.lamps.push({x:K,z:q.z0+.6,dir:Math.PI}),this.lamps.push({x:K,z:q.z1-.6,dir:0});for(let K=q.z0+10;K<q.z1-5;K+=26)this.lamps.push({x:q.x0+.6,z:K,dir:-Math.PI/2}),this.lamps.push({x:q.x1-.6,z:K,dir:Math.PI/2})}let G=new Nt({map:t.map,vertexColors:!0,emissive:new yt("#ffffff"),emissiveMap:t.emissive,emissiveIntensity:0});this.buildingMat=G;let it=new Nt({vertexColors:!0}),J=ru(),ct=new Nt({vertexColors:!0,map:J}),j=new Nt({map:au()}),pt=new Nt({map:ou()}),xt=new Nt({map:hu()}),Rt=new ye({vertexColors:!0});this.neonMat=Rt;let Jt=new Nt({vertexColors:!0,emissive:"#0a3a48"}),le=(z,B)=>{for(let q=0;q<z.count;q++)z.uv[q*2]=z.pos[q*3]/B+z.pos[q*3+1]/B,z.uv[q*2+1]=z.pos[q*3+2]/B};le(a,4),le(l,3);let Q=(z,B,q=!0,K=!0)=>{if(!z.count)return null;let et=new zt(z.build(),B);return et.castShadow=q,et.receiveShadow=K,et.matrixAutoUpdate=!1,et.updateMatrix(),i.add(et),et};Q(n,G,!0,!0),Q(s,it,!0,!0),Q(a,ct,!1,!0),Q(o,j,!1,!0),Q(h,pt,!1,!0),Q(l,xt,!1,!0),Q(c,Rt,!1,!1),Q(d,Jt,!1,!0);let ot=su(),_t=Lt*Yt+Yt;ot.repeat.set(_t/Yt,_t/Yt);let ut=new zt(new hi(_t,_t),new Nt({map:ot}));ut.rotation.x=-Math.PI/2,ut.position.y=0,ut.receiveShadow=!0,i.add(ut);let Dt=new zt(new hi(6e3,6e3),new He({color:"#1f6f8b",shininess:80,specular:"#88c",transparent:!0,opacity:.92}));Dt.rotation.x=-Math.PI/2,Dt.position.y=li,i.add(Dt),this.sea=Dt;let Ft=new zt(new hi(6e3,6e3),new Nt({color:"#2d4f50"}));Ft.rotation.x=-Math.PI/2,Ft.position.y=-4,i.add(Ft);let Zt=new Ze(.18,.28,3,6);Zt.translate(0,1.5,0);let Me=new zn(1.8,0);Me.translate(0,4,0);let Qt=new Nt({color:"#6b4a2e"}),Ae=new Nt({color:"#3f7a35",flatShading:!0}),N=this.trees.length,Ve=new Be(Zt,Qt,N),Kt=new Be(Me,Ae,N),Ot=new jt,Ct=new mi,se=new L,Tt=new L,E=new yt;this.trees.forEach((z,B)=>{Ct.setFromAxisAngle(new L(0,1,0),e()*6.28),se.set(z.s,z.s,z.s),Tt.set(z.x,It,z.z),Ot.compose(Tt,Ct,se),Ve.setMatrixAt(B,Ot),Kt.setMatrixAt(B,Ot),E.setHSL(.25+e()*.08,.45+e()*.2,.28+e()*.1),Kt.setColorAt(B,E),this.addCollider({minX:z.x-.3*z.s,maxX:z.x+.3*z.s,minZ:z.z-.3*z.s,maxZ:z.z+.3*z.s,maxY:5*z.s,type:"tree"})}),Ve.castShadow=Kt.castShadow=!0,i.add(Ve,Kt);let b=new Ze(.15,.25,7,6);b.translate(0,3.5,0);let V=new Ss(2.6,1.2,7);V.translate(0,7.2,0);let nt=this.palms.length,rt=new Be(b,new Nt({color:"#8a6d4a"}),nt),tt=new Be(V,new Nt({color:"#4c8a3a",flatShading:!0}),nt);this.palms.forEach((z,B)=>{Ct.setFromAxisAngle(new L(0,1,0),e()*6.28),se.set(z.s,z.s,z.s),Tt.set(z.x,It,z.z),Ot.compose(Tt,Ct,se),rt.setMatrixAt(B,Ot),tt.setMatrixAt(B,Ot),this.addCollider({minX:z.x-.3,maxX:z.x+.3,minZ:z.z-.3,maxZ:z.z+.3,maxY:7,type:"tree"})}),rt.castShadow=tt.castShadow=!0,i.add(rt,tt);let Mt=new Ze(.09,.12,6.5,6);Mt.translate(0,3.25,0);let ft=new Bt(.12,.12,2);ft.translate(0,6.4,.9);let gt=new Bt(.5,.18,.8);gt.translate(0,6.3,1.8);let te=Ng([Mt,ft]),at=this.lamps.length;this.lampPoles=new Be(te,new Nt({color:"#40464d"}),at),this.lampHeadMat=new ye({color:"#777"}),this.lampHeads=new Be(gt,this.lampHeadMat,at);let vt=cu();this.glowTex=vt;let Ut=new hi(12,12);Ut.rotateX(-Math.PI/2),this.lightPoolMat=new ye({map:vt,color:"#ffcf8a",transparent:!0,opacity:0,blending:je,depthWrite:!1}),this.lightPools=new Be(Ut,this.lightPoolMat,at),this.lamps.forEach((z,B)=>{Ct.setFromAxisAngle(new L(0,1,0),z.dir),se.set(1,1,1),Tt.set(z.x,It,z.z),Ot.compose(Tt,Ct,se),this.lampPoles.setMatrixAt(B,Ot),this.lampHeads.setMatrixAt(B,Ot);let q=z.x+Math.sin(z.dir)*2.2,K=z.z+Math.cos(z.dir)*2.2;Ot.makeTranslation(q,.05,K),this.lightPools.setMatrixAt(B,Ot),z.index=B,z.collider=this.addCollider({minX:z.x-.15,maxX:z.x+.15,minZ:z.z-.15,maxZ:z.z+.15,maxY:6.5,type:"lamp",lamp:z})}),this.lampPoles.castShadow=!0,this.lightPools.renderOrder=2,i.add(this.lampPoles,this.lampHeads,this.lightPools),this.buildMapCanvas()}knockLamp(t,e,i){if(!t.collider.alive)return;t.collider.alive=!1;let n=new jt,s=new mi().setFromEuler(new oi(0,0,0)),a=new L(i,0,-e).normalize();s.setFromAxisAngle(a,Math.PI/2-.15),s.multiply(new mi().setFromAxisAngle(new L(0,1,0),t.dir)),n.compose(new L(t.x,It,t.z),s,new L(1,1,1)),this.lampPoles.setMatrixAt(t.index,n),this.lampPoles.instanceMatrix.needsUpdate=!0,this.lampHeads.setMatrixAt(t.index,n),this.lampHeads.instanceMatrix.needsUpdate=!0,n.makeScale(0,0,0),this.lightPools.setMatrixAt(t.index,n),this.lightPools.instanceMatrix.needsUpdate=!0}setNight(t){this.buildingMat.emissiveIntensity=t*1.1,this.lightPoolMat.opacity=t*.9,this.lampHeadMat.color.setRGB(.45+t*.55,.45+t*.4,.45+t*.15);let e=.55+t*.6;this.neonMat.color.setRGB(e,e,e)}buildMapCanvas(){let i=document.createElement("canvas");i.width=i.height=1024;let n=i.getContext("2d"),s=1024/(640*2),a=h=>(h+640)*s,o=h=>(h+640)*s;n.fillStyle="#1b4e66",n.fillRect(0,0,1024,1024),n.fillStyle="#3d4a3a",n.fillRect(a(-Gt),o(-Gt),2*Gt*s,2*Gt*s),n.fillStyle="#b8a77a",n.fillRect(a(Gt-32),o(-Gt),(580-Gt+32)*s,Gt*s),n.fillStyle="#6d5a42";for(let h of this.piers)n.fillRect(a(h.minX),o(h.minZ),(h.maxX-h.minX)*s,(h.maxZ-h.minZ)*s);n.fillStyle="#9a9a9a";for(let h=0;h<=Lt;h++){let c=At(h);n.fillRect(a(c-Ie/2),o(-me-Ie/2),Ie*s,(Lt*Yt+Ie)*s),n.fillRect(a(-me-Ie/2),o(c-Ie/2),(Lt*Yt+Ie)*s,Ie*s)}for(let h=0;h<Lt;h++)for(let c=0;c<Lt;c++){let l=Ne(h,c),d=hr(h,c);n.fillStyle={park:"#4f7a3c",parking:"#5c5c60",residential:"#5a6b4c",downtown:"#4a4f5a",midtown:"#555a60",beach:"#8a8060",industrial:"#5b5249"}[d],n.fillRect(a(l.x0),o(l.z0),(l.x1-l.x0)*s,(l.z1-l.z0)*s)}n.fillStyle="#2f343c";for(let h of this.colliders)h.type!=="building"&&h.type!=="container"||n.fillRect(a(h.minX),o(h.minZ),Math.max(1,(h.maxX-h.minX)*s),Math.max(1,(h.maxZ-h.minZ)*s));this.mapCanvas=i,this.mapExt=640}};function Ng(r){let t=[],e=[],i=[],n=[],s=0;for(let o of r){let h=(o.index,o),c=h.attributes.position,l=h.attributes.normal,d=h.attributes.uv;for(let u=0;u<c.count;u++)t.push(c.getX(u),c.getY(u),c.getZ(u)),e.push(l.getX(u),l.getY(u),l.getZ(u)),i.push(d?d.getX(u):0,d?d.getY(u):0);if(h.index)for(let u=0;u<h.index.count;u++)n.push(h.index.getX(u)+s);else for(let u=0;u<c.count;u++)n.push(u+s);s+=c.count}let a=new _e;return a.setAttribute("position",new ne(t,3)),a.setAttribute("normal",new ne(e,3)),a.setAttribute("uv",new ne(i,2)),a.setIndex(n),a}var Ps=class{constructor(t,e,i,n){this.max=e,this.mesh=new Be(i,n,e),this.mesh.instanceMatrix.setUsage(As),this.mesh.frustumCulled=!1,this.mesh.count=e;let s=new yt(1,1,1);for(let a=0;a<e;a++)this.mesh.setColorAt(a,s);this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.size=new Float32Array(e),this.grow=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.next=0,this.m4=new jt,this.zero=new jt().makeScale(0,0,0);for(let a=0;a<e;a++)this.mesh.setMatrixAt(a,this.zero);t.add(this.mesh),this.tmpC=new yt}spawn(t,e,i,n,s,a,o,h,c,l,d,u=0){let f=this.next;this.next=(this.next+1)%this.max,this.p[f*3]=t,this.p[f*3+1]=e,this.p[f*3+2]=i,this.v[f*3]=n,this.v[f*3+1]=s,this.v[f*3+2]=a,this.life[f]=o,this.maxLife[f]=o,this.size[f]=h,this.grow[f]=c,this.grav[f]=l,this.drag[f]=u,this.mesh.setColorAt(f,this.tmpC.set(d)),this.mesh.instanceColor.needsUpdate=!0}update(t){let e=this.m4,i=!1;for(let n=0;n<this.max;n++){if(this.life[n]<=0)continue;if(i=!0,this.life[n]-=t,this.life[n]<=0){this.mesh.setMatrixAt(n,this.zero);continue}let s=n*3,a=Math.exp(-this.drag[n]*t);this.v[s]*=a,this.v[s+1]=this.v[s+1]*a-this.grav[n]*t,this.v[s+2]*=a,this.p[s]+=this.v[s]*t,this.p[s+1]+=this.v[s+1]*t,this.p[s+2]+=this.v[s+2]*t;let o=1-this.life[n]/this.maxLife[n],h=this.size[n]+this.grow[n]*o;h*=Math.min(1,(1-o)*3),e.makeScale(h,h,h),e.setPosition(this.p[s],this.p[s+1],this.p[s+2]),this.mesh.setMatrixAt(n,e)}i&&(this.mesh.instanceMatrix.needsUpdate=!0)}},Ta=class{constructor(t,e){this.scene=t;let i=new zn(.5,0),n=new zn(.5,2);this.add=new Ps(t,500,i,new ye({blending:je,transparent:!0,depthWrite:!1,opacity:.95})),this.norm=new Ps(t,700,i,new Nt({transparent:!0,opacity:.75,depthWrite:!1})),this.solid=new Ps(t,300,new Bt(.5,.5,.5),new Nt({})),this.big=new Ps(t,24,n,new ye({blending:je,transparent:!0,depthWrite:!1,opacity:.55})),this.tMax=64;let s=new _e;this.tPos=new Float32Array(this.tMax*6),this.tCol=new Float32Array(this.tMax*6),s.setAttribute("position",new ve(this.tPos,3).setUsage(As)),s.setAttribute("color",new ve(this.tCol,3).setUsage(As)),this.tLife=new Float32Array(this.tMax),this.tNext=0,this.tracers=new bs(s,new Ln({vertexColors:!0,blending:je,transparent:!0,depthWrite:!1})),this.tracers.frustumCulled=!1,t.add(this.tracers),this.light=new ar("#ffaa55",0,60,1.5),t.add(this.light),this.lightT=0,this.flashLight=new ar("#ffd27a",0,14,2),t.add(this.flashLight)}tracer(t,e,i,n,s,a,o=[1,.85,.5]){let h=this.tNext;this.tNext=(this.tNext+1)%this.tMax,this.tPos.set([t,e,i,n,s,a],h*6),this.tCol.set([o[0],o[1],o[2],o[0]*.4,o[1]*.4,o[2]*.4],h*6),this.tLife[h]=.07}flash(t,e,i){this.add.spawn(t,e,i,0,0,0,.06,.45,.2,0,"#ffd27a"),this.flashLight.position.set(t,e,i),this.flashLight.intensity=30}impact(t,e,i){for(let n=0;n<4;n++)this.add.spawn(t,e,i,st(-3,3),st(0,4),st(-3,3),.2,.1,-.05,12,"#ffcc66");this.norm.spawn(t,e,i,0,.5,0,.5,.25,.4,0,"#999")}blood(t,e,i,n=6){for(let s=0;s<n;s++)this.norm.spawn(t,e,i,st(-2,2),st(0,3),st(-2,2),.5,.18,0,12,"#8a0a0a")}sparks(t,e,i,n=10){for(let s=0;s<n;s++)this.add.spawn(t,e,i,st(-6,6),st(1,6),st(-6,6),.35,.09,0,15,"#ffb84d")}smoke(t,e,i,n=.6){let s=new yt().setScalar(n*.5+.1);this.norm.spawn(t,e,i,st(-.4,.4),st(1.5,2.5),st(-.4,.4),2.2,.5,2.2,-.3,s,.5)}fire(t,e,i){this.add.spawn(t,e,i,st(-.5,.5),st(2,4),st(-.5,.5),.6,.9,-.5,-1,Math.random()<.5?"#ff7a1a":"#ffbf3a"),Math.random()<.3&&this.smoke(t,e+1,i,.15)}fireSmall(t,e,i){this.add.spawn(t,e,i,0,0,0,.12,.35,-.2,0,"#ffb04a")}splash(t,e,i){for(let n=0;n<30;n++)this.norm.spawn(t+st(-1.5,1.5),e,i+st(-1.5,1.5),st(-3,3),st(4,9),st(-3,3),1.2,.3,0,18,"#e8f6ff")}money(t,e,i){for(let n=0;n<6;n++)this.add.spawn(t,e,i,st(-1.5,1.5),st(2,4),st(-1.5,1.5),.6,.15,0,9,"#4dff88")}explosion(t,e,i,n=6){this.big.spawn(t,e,i,0,0,0,.3,n*.5,n*1.2,0,"#ffb35a"),this.big.spawn(t,e+.5,i,0,2,0,.5,n*.3,n*.9,0,"#ff6a1a");for(let s=0;s<40;s++)this.add.spawn(t,e,i,st(-1,1)*n*2,st(0,1.5)*n*1.5,st(-1,1)*n*2,st(.5,1.1),st(.8,1.6),1.5,2,Math.random()<.5?"#ff6a00":"#ffc23a",3);for(let s=0;s<26;s++)this.norm.spawn(t+st(-1,1),e+st(0,2),i+st(-1,1),st(-4,4),st(2,7),st(-4,4),st(2.5,4.5),1.2,4,-.4,new yt().setScalar(st(.08,.25)),1.2);for(let s=0;s<14;s++)this.solid.spawn(t,e+.5,i,st(-12,12),st(6,16),st(-12,12),st(1,2),st(.2,.5),0,22,"#2a2a2a");this.light.position.set(t,e+2,i),this.light.intensity=400,this.lightT=.6}update(t){this.add.update(t),this.norm.update(t),this.solid.update(t),this.big.update(t);let e=!1;for(let i=0;i<this.tMax;i++)this.tLife[i]<=0||(this.tLife[i]-=t,e=!0,this.tLife[i]<=0&&this.tPos.fill(0,i*6,i*6+6));e&&(this.tracers.geometry.attributes.position.needsUpdate=!0,this.tracers.geometry.attributes.color.needsUpdate=!0),this.lightT>0&&(this.lightT-=t,this.light.intensity=Math.max(0,this.lightT/.6)*400),this.flashLight.intensity*=Math.exp(-t*40)}};var ui=r=>440*Math.pow(2,(r-69)/12),Aa=[{name:"NEON 88.1",genre:"Synthwave",bpm:104,chords:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],drums:{kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,1]},bass:"saw",bassPat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],arp:!0,lead:"square"},{name:"BAYSIDE 94.7",genre:"Hip-hop",bpm:88,chords:[[50,53,57],[46,50,53],[43,46,50],[45,49,52]],drums:{kick:[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],hat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1]},bass:"sine",bassPat:[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],arp:!1,lead:"triangle",keys:!0},{name:"TROPICA 101.3",genre:"Island Pop",bpm:96,chords:[[48,52,55],[55,59,62],[57,60,64],[53,57,60]],drums:{kick:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],snare:[0,0,0,1,0,0,1,0,0,0,0,1,0,0,1,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0]},bass:"triangle",bassPat:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],arp:!0,lead:"triangle"}],Ra=class{constructor(t){this.game=t,this.ctx=null,this.station=0,this.radioOn=!0,this.volume=.8,this.musicVolume=.5}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.volume;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,this.master.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.music=e.createGain(),this.music.gain.value=0,this.music.connect(this.master);let n=e.sampleRate*2,s=e.createBuffer(1,n,e.sampleRate),a=s.getChannelData(0);for(let h=0;h<n;h++)a[h]=Math.random()*2-1;this.noiseBuf=s,this.eng={o1:e.createOscillator(),o2:e.createOscillator(),f:e.createBiquadFilter(),g:e.createGain()},this.eng.o1.type="sawtooth",this.eng.o2.type="square",this.eng.f.type="lowpass",this.eng.f.frequency.value=600,this.eng.g.gain.value=0,this.eng.o1.connect(this.eng.f),this.eng.o2.connect(this.eng.f),this.eng.f.connect(this.eng.g),this.eng.g.connect(this.sfx),this.eng.o1.start(),this.eng.o2.start(),this.skid={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.skid.src.buffer=s,this.skid.src.loop=!0,this.skid.f.type="bandpass",this.skid.f.frequency.value=1800,this.skid.f.Q.value=3,this.skid.g.gain.value=0,this.skid.src.connect(this.skid.f),this.skid.f.connect(this.skid.g),this.skid.g.connect(this.sfx),this.skid.src.start(),this.siren={o:e.createOscillator(),lfo:e.createOscillator(),lg:e.createGain(),g:e.createGain()},this.siren.o.type="square",this.siren.o.frequency.value=700,this.siren.lfo.frequency.value=.5,this.siren.lg.gain.value=250,this.siren.lfo.connect(this.siren.lg),this.siren.lg.connect(this.siren.o.frequency);let o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=2200,this.siren.o.connect(o),o.connect(this.siren.g),this.siren.g.gain.value=0,this.siren.g.connect(this.sfx),this.siren.o.start(),this.siren.lfo.start(),this.amb={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.amb.src.buffer=s,this.amb.src.loop=!0,this.amb.f.type="lowpass",this.amb.f.frequency.value=400,this.amb.g.gain.value=.03,this.amb.src.connect(this.amb.f),this.amb.f.connect(this.amb.g),this.amb.g.connect(this.sfx),this.amb.src.start(),this.rainN={src:e.createBufferSource(),f:e.createBiquadFilter(),g:e.createGain()},this.rainN.src.buffer=s,this.rainN.src.loop=!0,this.rainN.f.type="highpass",this.rainN.f.frequency.value=1200,this.rainN.g.gain.value=0,this.rainN.src.connect(this.rainN.f),this.rainN.f.connect(this.rainN.g),this.rainN.g.connect(this.sfx),this.rainN.src.start(),this.step=0,this.nextTime=e.currentTime+.1,this.musicTimer=setInterval(()=>this.schedule(),25)}setRain(t){this.rainN&&this.rainN.g.gain.setTargetAtTime(t*.07,this.ctx.currentTime,.5)}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}distGain(t,e=120){if(!t)return 1;let i=this.game.camera.position,n=t.x??t.position?.x,s=t.z??t.position?.z;if(n==null)return 1;let a=Math.hypot(n-i.x,s-i.z);return kt(1-a/e,0,1)**1.5}noise(t,e,i,n,s=1,a=0,o=this.sfx){if(!this.ctx||n<=.001)return;let h=this.ctx,c=h.currentTime+a,l=h.createBufferSource();l.buffer=this.noiseBuf,l.playbackRate.value=.8+Math.random()*.4;let d=h.createBiquadFilter();d.type=e,d.frequency.value=i,d.Q.value=s;let u=h.createGain();u.gain.setValueAtTime(n,c),u.gain.exponentialRampToValueAtTime(.001,c+t),l.connect(d),d.connect(u),u.connect(o),l.start(c,Math.random()),l.stop(c+t+.05)}tone(t,e,i,n,s=null,a=0,o=this.sfx,h=.005){if(!this.ctx||n<=.001)return;let c=this.ctx,l=c.currentTime+a,d=c.createOscillator();d.type=i,d.frequency.setValueAtTime(t,l),s&&d.frequency.exponentialRampToValueAtTime(s,l+e);let u=c.createGain();u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(n,l+h),u.gain.exponentialRampToValueAtTime(1e-4,l+e),d.connect(u),u.connect(o),d.start(l),d.stop(l+e+.05)}gunshot(t,e){let i=this.distGain(e,160);t==="shotgun"?(this.noise(.35,"lowpass",1500,.9*i),this.tone(90,.25,"sine",.8*i,40)):t==="rpg"?this.noise(.6,"lowpass",800,.7*i):t==="smg"||t==="rifle"?(this.noise(.12,"bandpass",t==="rifle"?1400:2200,.7*i,.8),this.tone(120,.08,"sine",.4*i,50)):(this.noise(.18,"bandpass",1800,.8*i,.7),this.tone(140,.12,"sine",.5*i,50))}explosion(t){let e=this.distGain(t,300);this.noise(1.6,"lowpass",500,1.2*e),this.tone(60,1.2,"sine",1*e,25),this.noise(.4,"highpass",2e3,.3*e)}crash(t,e){let i=this.distGain(e,80);this.noise(.25+t*.3,"lowpass",900+t*1500,(.3+t*.7)*i),this.tone(80,.2,"triangle",.4*t*i,40)}punch(t){let e=this.distGain(t,40);this.noise(.1,"lowpass",600,.6*e),this.tone(110,.08,"sine",.5*e,60)}swing(){this.noise(.12,"bandpass",900,.15,2)}thud(t){let e=this.distGain(t,60);this.noise(.2,"lowpass",400,.8*e),this.tone(70,.15,"sine",.6*e,40)}hurt(t){let e=this.distGain(t,40);this.tone(300+Math.random()*120,.15,"sawtooth",.08*e,180)}scream(t){let e=this.distGain(t,60),i=600+Math.random()*300;this.tone(i,.5,"sawtooth",.05*e,i*1.4)}horn(t){let e=this.distGain(t,90);this.tone(392,.45,"square",.12*e,null,0,this.sfx,.01),this.tone(494,.45,"square",.1*e,null,0,this.sfx,.01)}click(){this.tone(1200,.03,"square",.1)}reload(){this.noise(.05,"highpass",3e3,.25),this.noise(.06,"highpass",2500,.25,1,.35)}pickup(){[72,76,79].forEach((t,e)=>this.tone(ui(t),.15,"triangle",.18,null,e*.06))}cash(){[84,88].forEach((t,e)=>this.tone(ui(t),.12,"square",.08,null,e*.07))}enterCar(){this.noise(.12,"lowpass",700,.4),this.noise(.1,"lowpass",500,.4,1,.25)}wanted(){this.tone(880,.12,"square",.1),this.tone(660,.12,"square",.1,null,.14)}passed(){[60,64,67,72,76,79,84].forEach((t,e)=>this.tone(ui(t),.5,"triangle",.16,null,e*.09)),[48,55].forEach(t=>this.tone(ui(t),1.4,"sawtooth",.06,null,.6))}failed(){[64,61,57,52].forEach((t,e)=>this.tone(ui(t),.5,"sawtooth",.09,null,e*.18))}checkpoint(){this.tone(ui(81),.15,"square",.1),this.tone(ui(88),.2,"square",.1,null,.08)}beep(){this.tone(ui(76),.08,"square",.07)}splash(){this.noise(.8,"lowpass",1200,.6)}nextStation(){this.radioOn?this.station>=Aa.length-1?this.radioOn=!1:this.station++:(this.radioOn=!0,this.station=0),this.game.hud.radio(this.radioOn?Aa[this.station]:null)}currentStation(){return this.radioOn?Aa[this.station]:null}schedule(){if(!this.ctx)return;let t=this.ctx,e=Aa[this.station],i=60/e.bpm/4;for(;this.nextTime<t.currentTime+.12;){let n=this.step%16,s=Math.floor(this.step/16)%4,a=this.nextTime-t.currentTime,o=this.music;if(this.musicGainTarget>.01){let c=e.chords[s];if(e.drums.kick[n]&&this.tone(150,.25,"sine",.7,40,a,o),e.drums.snare[n]&&(this.noise(.15,"highpass",1500,.35,1,a,o),this.tone(190,.08,"triangle",.2,120,a,o)),e.drums.hat[n]&&this.noise(.04,"highpass",7e3,.12,1,a,o),e.bassPat[n]&&this.tone(ui(c[0]-12),i*1.8,e.bass,.22,null,a,o,.01),n===0)for(let l of c)this.tone(ui(l),i*15,"triangle",.045,null,a,o,.08);if(e.keys&&(n===4||n===10))for(let l of c)this.tone(ui(l+12),i*2.5,"sine",.05,null,a,o);if(e.arp&&n%2===0){let l=c[n/2%3]+12+(n>=8?12:0);this.tone(ui(l),i*1.4,e.lead,.035,null,a,o)}if(Math.floor(this.step/64)%2===1&&(n===0||n===6||n===10)){let l=c[(n+s)%3]+24;this.tone(ui(l),i*3,"sine",.05,null,a,o,.02)}}this.nextTime+=i,this.step++}}update(t){if(!this.ctx)return;let e=this.game,i=e.player,n=this.ctx,s=n.currentTime,a=i.vehicle;if(a&&!a.dead){let c=Math.abs(a.forwardSpeed),l=Math.min(4,Math.floor(c/14)),d=.25+(c-l*14)/14*.6+Math.abs(a.ctl.throttle)*.15,u=a.type==="truck"||a.type==="van"||a.type==="armored"?35:a.type==="sports"?60:48,f=u+d*u*1.8;this.eng.o1.frequency.setTargetAtTime(f,s,.05),this.eng.o2.frequency.setTargetAtTime(f*.5,s,.05),this.eng.f.frequency.setTargetAtTime(300+d*1200+Math.abs(a.ctl.throttle)*400,s,.05),this.eng.g.gain.setTargetAtTime(.06+Math.abs(a.ctl.throttle)*.07,s,.08);let g=Math.abs(a.lateralSpeed||0);this.skid.g.gain.setTargetAtTime(a.grounded&&g>4?Math.min(.25,(g-4)*.04):0,s,.05)}else this.eng.g.gain.setTargetAtTime(0,s,.1),this.skid.g.gain.setTargetAtTime(0,s,.05);let o=0;for(let c of e.vehicles)c.sirenOn&&!c.dead&&(o=Math.max(o,this.distGain(c,200)));this.game.police.heli&&!this.game.police.heli.dead&&(o=Math.max(o,.2)),this.siren.g.gain.setTargetAtTime(o*.06,s,.1);let h=this.currentStation();this.musicGainTarget=a&&h&&!e.paused?this.musicVolume*.9:0,this.music.gain.setTargetAtTime(this.musicGainTarget,s,.3),this.amb.g.gain.setTargetAtTime(a?.01+Math.min(.08,a.speed*.002):.025,s,.3)}pauseAll(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}};var Ca=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.virtual=new Set,this.virtualPressed=new Set,this.mouse=[!1,!1,!1],this.clicked=[!1,!1,!1],this.dx=0,this.dy=0,this.wheel=0,this.locked=!1,this.joy={x:0,y:0,active:!1},this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.enabled=!0,addEventListener("keydown",e=>{e.repeat||(["Space","ArrowUp","ArrowDown","Tab"].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),this.pressed.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.mouse=[!1,!1,!1]}),addEventListener("mousemove",e=>{Math.abs(e.movementX)>=200||Math.abs(e.movementY)>=200||(this.locked?(this.dx+=e.movementX,this.dy+=e.movementY):this.lockFailed&&(this.mouse[0]||this.mouse[1]||this.mouse[2])&&(this.dx+=e.movementX*1.5,this.dy+=e.movementY*1.5))}),t.addEventListener("mousedown",e=>{this.mouse[e.button]=!0,this.clicked[e.button]=!0}),addEventListener("mouseup",e=>{this.mouse[e.button]=!1}),addEventListener("wheel",e=>{this.wheel+=Math.sign(e.deltaY)},{passive:!0}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked&&(this.lockFailed=!1)}),document.addEventListener("pointerlockerror",()=>{this.lockFailed=!0})}lock(){if(!this.isTouch)try{let t=this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{this.lockFailed=!0})}catch{this.lockFailed=!0}}down(t){return this.keys.has(t)||this.virtual.has(t)}hit(t){return this.pressed.has(t)||this.virtualPressed.has(t)}axisX(){let t=(this.down("KeyD")||this.down("ArrowRight")?1:0)-(this.down("KeyA")||this.down("ArrowLeft")?1:0);return this.joy.active&&(t=this.joy.x),t}axisY(){let t=(this.down("KeyW")||this.down("ArrowUp")?1:0)-(this.down("KeyS")||this.down("ArrowDown")?1:0);return this.joy.active&&(t=this.joy.y),t}fire(){return this.mouse[0]||this.virtual.has("Fire")}fireHit(){return this.clicked[0]||this.virtualPressed.has("Fire")}aim(){return this.mouse[2]||this.virtual.has("Aim")}vpress(t){this.virtual.add(t),this.virtualPressed.add(t)}vrelease(t){this.virtual.delete(t)}endFrame(){this.pressed.clear(),this.virtualPressed.clear(),this.clicked=[!1,!1,!1],this.dx=0,this.dy=0,this.wheel=0}};function lu(r,t){let e=document.createElement("div");e.id="touch",e.innerHTML=`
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
  `,t.appendChild(e);let i=e.querySelector("#joyBase"),n=e.querySelector("#joyKnob"),s=null,a=null,o=0,h=0,c=0,l=0,d=55;for(let g of e.querySelectorAll(".tbtn")){let x=g.dataset.code;g.addEventListener("touchstart",p=>{p.preventDefault(),p.stopPropagation(),r.vpress(x),g.classList.add("on")},{passive:!1});let m=p=>{p.preventDefault(),r.vrelease(x),g.classList.remove("on")};g.addEventListener("touchend",m,{passive:!1}),g.addEventListener("touchcancel",m,{passive:!1})}let u=r.canvas;u.addEventListener("touchstart",g=>{g.preventDefault();for(let x of g.changedTouches)x.clientX<innerWidth*.42&&s===null?(s=x.identifier,o=x.clientX,h=x.clientY,i.style.display="block",i.style.left=o-70+"px",i.style.top=h-70+"px",n.style.transform="translate(0px,0px)",r.joy.active=!0,r.joy.x=0,r.joy.y=0):a===null&&(a=x.identifier,c=x.clientX,l=x.clientY)},{passive:!1}),u.addEventListener("touchmove",g=>{g.preventDefault();for(let x of g.changedTouches)if(x.identifier===s){let m=x.clientX-o,p=x.clientY-h,_=Math.hypot(m,p);_>d&&(m*=d/_,p*=d/_),n.style.transform=`translate(${m}px,${p}px)`,r.joy.x=m/d,r.joy.y=-p/d,r.joy.run=_>d*.95}else x.identifier===a&&(r.dx+=(x.clientX-c)*2.2,r.dy+=(x.clientY-l)*2.2,c=x.clientX,l=x.clientY)},{passive:!1});let f=g=>{for(let x of g.changedTouches)x.identifier===s&&(s=null,r.joy.active=!1,r.joy.x=r.joy.y=0,r.joy.run=!1,i.style.display="none"),x.identifier===a&&(a=null)};return u.addEventListener("touchend",f),u.addEventListener("touchcancel",f),e}var Le={fist:{name:"Fists",damage:14,rate:.42,melee:!0,icon:"\u270A"},pistol:{name:"Pistol",damage:30,rate:.26,clip:12,spread:.012,range:140,price:300,ammoPrice:60,ammoPack:36,icon:"\u{1F52B}",reload:1.1},smg:{name:"SMG",damage:17,rate:.085,clip:30,spread:.035,range:110,auto:!0,price:1200,ammoPrice:120,ammoPack:90,icon:"\u25A4",reload:1.4,twoHanded:!0},shotgun:{name:"Shotgun",damage:15,pellets:8,rate:.9,clip:6,spread:.075,range:45,price:1800,ammoPrice:120,ammoPack:18,icon:"\u2550",reload:1.8,twoHanded:!0},rifle:{name:"Assault Rifle",damage:32,rate:.11,clip:30,spread:.018,range:200,auto:!0,price:3500,ammoPrice:200,ammoPack:90,icon:"\u2564",reload:1.6,twoHanded:!0},rpg:{name:"Rocket Launcher",damage:0,rate:1.2,clip:1,spread:0,range:300,projectile:"rocket",price:9e3,ammoPrice:600,ammoPack:3,icon:"\u{1F680}",reload:1.6,twoHanded:!0},grenade:{name:"Grenades",damage:0,rate:.8,clip:1,thrown:!0,price:800,ammoPrice:300,ammoPack:5,icon:"\u25CF",reload:.4}},lc=["fist","pistol","smg","shotgun","rifle","rpg","grenade"];function Ia(r,t,e,i,n,s,a,o,h){let c=o,l=null,d=r.world.raycast(t,e,i,n,s,a,o);d&&(c=d.t,l={type:"world",t:d.t});for(let u of r.vehicles){if(u===h||u.removed)continue;let f=iu(t,e,i,n,s,a,u.x,u.y,u.z,u.h,u.spec.wid/2,u.spec.hgt/2,u.spec.len/2,c);f<c&&(c=f,l={type:"vehicle",v:u,t:f})}for(let u of r.npcs){if(u===h||u.removed)continue;let f=u.x,g=u.y,x=u.z;if(u.vehicle){let p=u.vehicle;f=p.x+Math.cos(p.h)*p.spec.wid*.22,x=p.z-Math.sin(p.h)*p.spec.wid*.22,g=p.y+.2}if(u.dead){let p=Cs(t,e,i,n,s,a,f,g+.2,x,.45,c);p<c&&(c=p,l={type:"npc",n:u,t:p,dead:!0});continue}let m=Cs(t,e,i,n,s,a,f,g+1.62,x,.2,c);m<c&&(c=m,l={type:"npc",n:u,t:m,head:!0}),m=Cs(t,e,i,n,s,a,f,g+1.12,x,.36,c),m<c&&(c=m,l={type:"npc",n:u,t:m,head:!1}),m=Cs(t,e,i,n,s,a,f,g+.5,x,.3,c),m<c&&(c=m,l={type:"npc",n:u,t:m,head:!1})}if(r.police.heli&&!r.police.heli.dead){let u=r.police.heli,f=Cs(t,e,i,n,s,a,u.x,u.y,u.z,3,c);f<c&&(c=f,l={type:"heli",heli:u,t:f})}return l?(l.x=t+n*l.t,l.y=e+s*l.t,l.z=i+a*l.t,l):{type:"none",t:o,x:t+n*o,y:e+s*o,z:i+a*o}}var Pa=class{constructor(t){this.game=t,this.list=[],this.rocketGeo=new Ze(.08,.08,.7,6).rotateX(Math.PI/2),this.rocketMat=new Nt({color:"#556b2f"}),this.nadeGeo=new ws(.12,8,6),this.nadeMat=new Nt({color:"#3d4a2a"})}rocket(t,e,i,n,s,a,o){let h=new zt(this.rocketGeo,this.rocketMat);h.position.set(t,e,i),h.lookAt(t+n,e+s,i+a),this.game.scene.add(h),this.list.push({kind:"rocket",m:h,x:t,y:e,z:i,vx:n*70,vy:s*70,vz:a*70,life:5,owner:o})}grenade(t,e,i,n,s,a,o){let h=new zt(this.nadeGeo,this.nadeMat);h.position.set(t,e,i),this.game.scene.add(h),this.list.push({kind:"grenade",m:h,x:t,y:e,z:i,vx:n,vy:s,vz:a,life:2.6,owner:o})}update(t){let e=this.game,i=e.world;for(let n=this.list.length-1;n>=0;n--){let s=this.list[n];s.life-=t;let a=s.life<=0;if(s.kind==="rocket"){let o=Math.hypot(s.vx,s.vy,s.vz),h=s.vx/o,c=s.vy/o,l=s.vz/o,d=o*t,u=Ia(e,s.x,s.y,s.z,h,c,l,d,s.owner==="player"&&e.player.vehicle?e.player.vehicle:null);u.type!=="none"?(s.x=u.x-h*.3,s.y=u.y-c*.3,s.z=u.z-l*.3,a=!0):(s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t),e.effects.smoke(s.x,s.y,s.z,.3),e.effects.fireSmall(s.x,s.y,s.z)}else{s.vy-=18*t;let o=s.x+s.vx*t,h=s.y+s.vy*t,c=s.z+s.vz*t,l=i.groundHeight(o,c);h<l+.12&&(h=l+.12,s.vy=Math.abs(s.vy)*.35,s.vx*=.6,s.vz*=.6);for(let d of i.query(o,c,.3))o>d.minX&&o<d.maxX&&c>d.minZ&&c<d.maxZ&&h<d.maxY&&(s.x<=d.minX||s.x>=d.maxX?s.vx*=-.5:s.vz*=-.5,o=s.x,c=s.z);s.x=o,s.y=h,s.z=c,s.m.rotation.x+=t*8}s.m.position.set(s.x,s.y,s.z),a&&(e.scene.remove(s.m),this.list.splice(n,1),e.explosion(s.x,s.y,s.z,7,260,s.owner))}}};var ce=r=>document.getElementById(r),La=class{constructor(t){this.game=t,this.mm=ce("minimap"),this.mmc=this.mm.getContext("2d"),this.fm=ce("fullmap"),this.fmc=this.fm.getContext("2d"),this.msgT=0,this.subT=0,this.helpT=0,this.popT=0,this.radioT=0,this.distT=0,this.lastDistrict="",this.mapOpen=!1,this.moneyShown=0,this.dmgFlash=0,this.waypoint=null,this.mapT=0,this.helpQueue=[],this.fm.addEventListener("click",e=>this.onMapClick(e)),this.fm.addEventListener("contextmenu",e=>{e.preventDefault(),this.waypoint=null})}msg(t,e="",i=3,n="#ffd34d"){let s=ce("bigmsg");s.innerHTML=`<div class="big" style="color:${n}">${t}</div>${e?`<div class="bigsub">${e}</div>`:""}`,s.style.opacity=1,this.msgT=i}subtitle(t,e=4,i=""){let n=ce("subtitle");n.innerHTML=i?`<span class="spk">${i}:</span> ${t}`:t,n.style.opacity=1,this.subT=e}help(t,e=5){let i=ce("help");i.innerHTML=t,i.style.opacity=1,this.helpT=e}objective(t){let e=ce("objective");e.innerHTML=t||"",e.style.display=t?"block":"none"}timer(t,e=""){let i=ce("timer");if(t==null){i.style.display="none";return}i.style.display="block",i.innerHTML=`${e?`<small>${e}</small> `:""}${eu(t)}`,i.classList.toggle("urgent",t<10)}counter(t){let e=ce("counter");if(!t){e.style.display="none";return}e.style.display="block",e.innerHTML=t}popup(t){let e=ce("popup");e.innerHTML=t,e.style.opacity=1,this.popT=2.5}vehicleName(t){this.popup(t)}radio(t){let e=ce("radio");e.innerHTML=t?`<b>${t.name}</b><br><small>${t.genre}</small>`:"<b>RADIO OFF</b>",e.style.opacity=1,this.radioT=2.5}flashDamage(){this.dmgFlash=.5}damageFrom(t,e){let i=this.game.player,n=this.game.rig.yaw,s=Math.atan2(t-i.x,e-i.z)-n,a=ce("dmgdir");a.style.transform=`translate(-50%,-50%) rotate(${-s}rad)`,a.style.opacity=1,this.dmgDirT=1}weaponChanged(){this.wpnPulse=.3}wantedUp(){this.game.audio.wanted(),this.starPulse=1}wantedCleared(){this.popup("Wanted level cleared")}update(t){let e=this.game,i=e.player,n=(m,p)=>{this[m]>0&&(this[m]-=t,this[m]<=0&&(ce(p).style.opacity=0))};n("msgT","bigmsg"),n("subT","subtitle"),n("helpT","help"),n("popT","popup"),n("radioT","radio"),n("distT","district"),this.dmgDirT>0&&(this.dmgDirT-=t,ce("dmgdir").style.opacity=Math.max(0,this.dmgDirT)),this.moneyShown+=(e.money-this.moneyShown)*Math.min(1,t*6),Math.abs(e.money-this.moneyShown)<1&&(this.moneyShown=e.money),ce("money").textContent=Ce(this.moneyShown);let s=Math.floor(e.clock)%24,a=Math.floor(e.clock%1*60);ce("clock").textContent=`${s<10?"0":""}${s}:${a<10?"0":""}${a}`,ce("hpbar").style.width=kt(i.health/i.maxHealth,0,1)*100+"%",ce("hpbar").classList.toggle("low",i.health<30),ce("arbar").style.width=kt(i.armor/100,0,1)*100+"%",ce("arwrap").style.display=i.armor>0?"block":"none";let o=Le[i.weapon],h="";o.clip&&(h=i.reloadT>0?"RELOADING":`${i.clip[i.weapon]||0} <small>/ ${i.ammo[i.weapon]||0}</small>`),ce("weapon").innerHTML=`<span class="wicon">${o.icon}</span><span class="wname">${o.name}</span><span class="ammo">${h}</span>`;let c=e.police.level,l=c>0&&!e.police.seen&&Math.floor(e.police.flash*3)%2===0,d="";for(let m=1;m<=5;m++)d+=`<span class="star ${m<=c?l?"on dim":"on":""}">\u2605</span>`;ce("stars").innerHTML=d;let u=i.vehicle?i.aiming:!o.melee&&!i.swimming;ce("crosshair").style.display=u&&!i.dead?"block":"none",ce("crosshair").classList.toggle("aim",i.aiming);let f=ce("speedo");i.vehicle?(f.style.display="block",f.innerHTML=`${Math.round(Math.abs(i.vehicle.forwardSpeed)*3.6)}<small> km/h</small><div class="vhp"><div style="width:${kt(i.vehicle.health/i.vehicle.maxHealth,0,1)*100}%"></div></div>`):f.style.display="none",this.dmgFlash>0&&(this.dmgFlash-=t);let g=i.health<25&&!i.dead?.35+Math.sin(e.time*6)*.15:0;ce("vignette").style.opacity=Math.max(this.dmgFlash*1.5,g);let x=e.world.districtAt(i.x,i.z);if(x!==this.lastDistrict){this.lastDistrict=x;let m=ce("district");m.textContent=x,m.style.opacity=1,this.distT=3}ce("stamina").style.width=i.stamina*100+"%",ce("stamwrap").style.opacity=i.stamina<.99&&!i.vehicle?1:0,this.mapT-=t,this.mapT<=0&&(this.mapT=1/30,this.drawMinimap()),this.mapOpen&&this.drawFullMap()}route(t,e,i,n){let s=l=>kt(Math.round((l+me)/Yt),0,Lt),a=[s(t),s(e)],o=[s(i),s(n)],h=[[t,e],[At(a[0]),At(a[1])]];return Math.abs(t-At(a[0]))<Math.abs(e-At(a[1]))?h.push([At(a[0]),At(o[1])]):h.push([At(o[0]),At(a[1])]),h.push([At(o[0]),At(o[1])],[i,n]),h}drawMinimap(){let t=this.game,e=t.player,i=this.mmc,n=this.mm.width,s=this.mm.height,a=n/2,o=s/2,h=n/2-4,c=e.vehicle?e.vehicle.x:e.x,l=e.vehicle?e.vehicle.z:e.z,d=e.vehicle?e.vehicle.speed:0,u=n/220*(e.vehicle?kt(.85-d*.008,.45,.85):1),f=t.rig.yaw+Math.PI,g=t.world.mapCanvas,x=t.world.mapExt,m=g.width/(x*2);i.save(),i.clearRect(0,0,n,s),i.beginPath(),i.arc(a,o,h,0,Math.PI*2),i.clip(),i.fillStyle="#1b4e66",i.fillRect(0,0,n,s),i.translate(a,o),i.rotate(f);let p=u/m;i.drawImage(g,-(c+x)*m*p,-(l+x)*m*p,g.width*p,g.height*p);let _=t.gpsTarget();if(_){let v=this.route(c,l,_.x,_.z);i.strokeStyle=_.color||"#c04dff",i.lineWidth=4,i.lineJoin="round",i.beginPath(),v.forEach(([I,H],O)=>{let G=(I-c)*u,it=(H-l)*u;O?i.lineTo(G,it):i.moveTo(G,it)}),i.stroke()}i.restore();let M=Math.cos(f),y=Math.sin(f);for(let v of t.blips()){let I=(v.x-c)*u,H=(v.z-l)*u,O=I*M-H*y,G=I*y+H*M,it=Math.hypot(O,G),J=!1;if(it>h-8){if(!v.edge)continue;O*=(h-8)/it,G*=(h-8)/it,J=!0}this.drawBlip(i,a+O,o+G,v,J)}i.save(),i.translate(a,o);let P=e.vehicle?e.vehicle.h:e.h;i.rotate(f-P+Math.PI),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-9),i.lineTo(6,7),i.lineTo(0,3),i.lineTo(-6,7),i.closePath(),i.fill(),i.stroke(),i.restore();let A=-Math.sin(f)*0+0,T=-1,C=A*M-T*y,S=A*y+T*M;i.fillStyle="#fff",i.font="bold 12px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("N",a+C*(h-10),o+S*(h-10)),i.strokeStyle=t.police.level>0?Math.floor(t.time*4)%2?"#ff2b2b":"#2b6bff":"rgba(0,0,0,0.6)",i.lineWidth=4,i.beginPath(),i.arc(a,o,h,0,Math.PI*2),i.stroke()}drawBlip(t,e,i,n,s){t.save(),t.translate(e,i);let a=n.size||6;s?(t.fillStyle=n.color,t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.arc(0,0,a*.8,0,Math.PI*2),t.fill(),t.stroke()):n.icon?(t.fillStyle="#111",t.beginPath(),t.arc(0,0,a+3,0,Math.PI*2),t.fill(),t.fillStyle=n.color,t.font=`bold ${a*1.7}px sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(n.icon,0,1)):n.shape==="square"?(t.fillStyle=n.color,t.strokeStyle="#000",t.fillRect(-a/2,-a/2,a,a),t.strokeRect(-a/2,-a/2,a,a)):(t.fillStyle=n.color,t.strokeStyle="#000",t.lineWidth=1,t.beginPath(),t.arc(0,0,a/2,0,Math.PI*2),t.fill(),t.stroke()),t.restore()}toggleMap(t){if(this.mapOpen=t??!this.mapOpen,ce("mapwrap").style.display=this.mapOpen?"flex":"none",this.mapOpen){let e=Math.min(innerWidth,innerHeight)*.86;this.fm.width=this.fm.height=Math.floor(e*Math.min(devicePixelRatio,2)),this.fm.style.width=this.fm.style.height=e+"px"}}mapToWorld(t,e){let i=this.game.world.mapExt;return{x:t/this.fm.width*i*2-i,z:e/this.fm.height*i*2-i}}onMapClick(t){let e=this.fm.getBoundingClientRect(),i=(t.clientX-e.left)/e.width*this.fm.width,n=(t.clientY-e.top)/e.height*this.fm.height,s=this.mapToWorld(i,n);this.waypoint=this.waypoint&&Math.hypot(this.waypoint.x-s.x,this.waypoint.z-s.z)<25?null:s}drawFullMap(){let t=this.game,e=this.fmc,i=this.fm.width,n=t.world.mapExt,s=i/(n*2);e.drawImage(t.world.mapCanvas,0,0,i,i),e.fillStyle="rgba(0,0,0,0.15)",e.fillRect(0,0,i,i);let a=t.player,o=t.gpsTarget();if(o){let l=this.route(a.x,a.z,o.x,o.z);e.strokeStyle=o.color||"#c04dff",e.lineWidth=4,e.beginPath(),l.forEach(([d,u],f)=>{let g=(d+n)*s,x=(u+n)*s;f?e.lineTo(g,x):e.moveTo(g,x)}),e.stroke()}for(let l of t.blips(!0))this.drawBlip(e,(l.x+n)*s,(l.z+n)*s,{...l,size:(l.size||6)*i/700},!1);e.fillStyle="rgba(255,255,255,0.75)",e.font=`bold ${i/50}px sans-serif`,e.textAlign="center";let h=[["WEST PALMS",-320,0],["DOWNTOWN",0,-40],["MIDTOWN",180,-300],["CORAL BEACH",450,-250],["THE DOCKS",470,300],["MIDTOWN",0,360]];for(let[l,d,u]of h)e.fillText(l,(d+n)*s,(u+n)*s);e.save(),e.translate((a.x+n)*s,(a.z+n)*s),e.rotate(Math.PI-(a.vehicle?a.vehicle.h:a.h)),e.fillStyle="#fff",e.strokeStyle="#000",e.lineWidth=2;let c=i/90;e.beginPath(),e.moveTo(0,-c),e.lineTo(c*.7,c),e.lineTo(0,c*.4),e.lineTo(-c*.7,c),e.closePath(),e.fill(),e.stroke(),e.restore()}showShop(t,e,i,n){let s=ce("shop");s.style.display="block";let a=()=>{s.innerHTML=`<h2>${t}</h2><div class="shopmoney">${Ce(this.game.money)}</div>`+e.map((o,h)=>`<div class="shopitem ${o.disabled?"dis":""}" data-i="${h}"><span class="k">${h+1}</span><span class="n">${o.name}</span><span class="d">${o.desc||""}</span><span class="p">${o.price?Ce(o.price):""}</span></div>`).join("")+'<div class="shopclose">Walk away or press <b>Esc</b> / tap here to close</div>',s.querySelectorAll(".shopitem").forEach(o=>o.addEventListener("click",()=>{i(+o.dataset.i),a()})),s.querySelector(".shopclose").addEventListener("click",()=>n())};a(),this.shopRender=a,this.shopOpen=!0}hideShop(){ce("shop").style.display="none",this.shopOpen=!1}};var uc={compact:{name:"Pico",len:3.8,wid:1.75,hgt:1.45,mass:900,accel:11,maxSpeed:38,grip:7,steer:.62,brake:24,health:700,cabin:[.55,-.15]},sedan:{name:"Meridian",len:4.6,wid:1.9,hgt:1.45,mass:1300,accel:12.5,maxSpeed:45,grip:7.5,steer:.55,brake:26,health:900,cabin:[.5,-.1]},taxi:{name:"Solano Cab",len:4.6,wid:1.9,hgt:1.45,mass:1300,accel:12.5,maxSpeed:44,grip:7.5,steer:.55,brake:26,health:900,cabin:[.5,-.1]},sports:{name:"Furia GT",len:4.4,wid:1.98,hgt:1.15,mass:1200,accel:20,maxSpeed:66,grip:9.5,steer:.55,brake:34,health:800,cabin:[.42,-.2]},muscle:{name:"Stallion",len:4.8,wid:2,hgt:1.3,mass:1500,accel:17,maxSpeed:56,grip:6.2,steer:.52,brake:26,health:1e3,cabin:[.42,-.15]},police:{name:"Interceptor",len:4.7,wid:1.95,hgt:1.45,mass:1500,accel:17,maxSpeed:58,grip:8.5,steer:.55,brake:32,health:1200,cabin:[.5,-.1]},suv:{name:"Ranger",len:4.8,wid:2.05,hgt:1.85,mass:2e3,accel:12,maxSpeed:42,grip:7,steer:.5,brake:24,health:1300,cabin:[.6,-.1]},van:{name:"Mule Van",len:5.4,wid:2.1,hgt:2.4,mass:2300,accel:9,maxSpeed:35,grip:6.5,steer:.5,brake:22,health:1400,cabin:[.8,0]},truck:{name:"Hauler",len:7.2,wid:2.4,hgt:3.1,mass:5500,accel:6.5,maxSpeed:31,grip:6,steer:.45,brake:18,health:2200,cabin:[.3,.3]},armored:{name:"Strongbox",len:6.2,wid:2.4,hgt:2.7,mass:6500,accel:8,maxSpeed:36,grip:7,steer:.45,brake:20,health:3500,cabin:[.3,.3]}},kg=["#c0392b","#2980b9","#ecf0f1","#2c3e50","#16a085","#f39c12","#8e44ad","#7f8c8d","#d35400","#27ae60","#111","#bdc3c7","#e84393","#0b3d91","#6d4c41"],uu=new Map;function Fg(r){let t=uu.get(r);return t||(t=new He({color:r,shininess:70,specular:"#555"}),uu.set(r,t)),t}var oe={glass:new He({color:"#1d2a36",shininess:120,specular:"#aac"}),tire:new Nt({color:"#151515"}),rim:new Nt({color:"#b5b5b5"}),dark:new Nt({color:"#222"}),head:new ye({color:"#fff8dd"}),tail:new ye({color:"#d01010"}),red:new ye({color:"#ff1a1a"}),blue:new ye({color:"#1a5cff"}),off:new ye({color:"#333"}),yellow:new Nt({color:"#ffd21a"}),burnt:new Nt({color:"#1a1a1a"}),white:new Nt({color:"#eeeeee"}),steel:new He({color:"#8f969c",shininess:60})},Og=new Ze(.36,.36,.26,12).rotateZ(Math.PI/2),Lx=new Ze(.2,.2,.28,8).rotateZ(Math.PI/2);function fe(r,t,e,i,n,s,a,o){let h=new zt(new Bt(r,t,e),i);return h.position.set(n,s,a),h.castShadow=!0,o.add(h),h}function Bg(r,t){let e=uc[r],i=new Ee,n=new Ee;i.add(n);let s=e.len,a=e.wid,o=e.hgt,h=Fg(t),c={body:n,wheels:[],frontPivots:[],paintMeshes:[],lightbar:null},l=.32;if(r==="van"||r==="armored")c.paintMeshes.push(fe(a,o-l-.1,s,h,0,l+(o-l)/2,0,n)),fe(a-.1,.55,.05,oe.glass,0,o-.75,s/2+.01,n),fe(.05,.5,1,oe.glass,a/2+.01,o-.75,s/2-.8,n),fe(.05,.5,1,oe.glass,-a/2-.01,o-.75,s/2-.8,n),r==="armored"&&(fe(a+.04,.12,s*.6,oe.steel,0,o*.55,-s*.15,n),fe(.6,.6,.06,oe.steel,.5,o*.5,-s/2-.02,n),fe(.6,.6,.06,oe.steel,-.5,o*.5,-s/2-.02,n));else if(r==="truck")c.paintMeshes.push(fe(a,2,2.2,h,0,l+1.15,s/2-2.2/2,n)),fe(a-.1,.7,.05,oe.glass,0,2.6,s/2+.01,n),fe(a+.1,o-.9,s-2.2-.3,oe.white,0,l+.6+(o-.9)/2,-2.2/2-.1,n),fe(a*.9,.4,s-.2,oe.dark,0,l+.25,0,n);else{let g=e.hgt*.45;c.paintMeshes.push(fe(a,g,s,h,0,l+g/2,0,n));let x=s*e.cabin[0],m=s*e.cabin[1],p=o-l-g;if(c.paintMeshes.push(fe(a*.86,p,x,h,0,l+g+p/2,m,n)),fe(a*.8,p*.75,.05,oe.glass,0,l+g+p*.48,m+x/2+.02,n),fe(a*.8,p*.7,.05,oe.glass,0,l+g+p*.48,m-x/2-.02,n),fe(.05,p*.65,x*.85,oe.glass,a*.43+.02,l+g+p*.48,m,n),fe(.05,p*.65,x*.85,oe.glass,-a*.43-.02,l+g+p*.48,m,n),fe(a+.04,.18,.15,oe.dark,0,l+.1,s/2+.02,n),fe(a+.04,.18,.15,oe.dark,0,l+.1,-s/2-.02,n),r==="sports"&&fe(a*.9,.06,.35,oe.dark,0,l+g+.25,-s/2+.2,n),r==="muscle"&&fe(.5,.12,s*.3,oe.dark,0,l+g+.05,s*.28,n),r==="taxi"&&(fe(.7,.22,.3,oe.yellow,0,o+.11,m,n),fe(a+.02,.12,s*.6,oe.dark,0,l+g*.6,0,n)),r==="police"){fe(a+.02,g*.5,s*.5,oe.white,0,l+g*.5,0,n);let _=new Ee;_.position.set(0,o+.08,m);let M=fe(.55,.14,.25,oe.red,.32,0,0,_),y=fe(.55,.14,.25,oe.blue,-.32,0,0,_);n.add(_),c.lightbar={r:M,b:y}}}let d=l+.32;fe(.32,.14,.05,oe.head,a/2-.3,d,s/2+.06,n),fe(.32,.14,.05,oe.head,-a/2+.3,d,s/2+.06,n),c.tails=[fe(.32,.14,.05,oe.tail,a/2-.3,d,-s/2-.06,n),fe(.32,.14,.05,oe.tail,-a/2+.3,d,-s/2-.06,n)];let u=s/2-(r==="truck"?1.2:.85),f=[[a/2-.1,u,!0],[-a/2+.1,u,!0],[a/2-.1,-u,!1],[-a/2+.1,-u,!1]];r==="truck"&&f.push([a/2-.1,-u+1,!1],[-a/2+.1,-u+1,!1]),Hg(n,c);for(let[g,x,m]of f){let p=new Ee;p.position.set(g,.36,x);let _=new Ee,M=new zt(Og,oe.tire);M.castShadow=!0,_.add(M),p.add(_),i.add(p),c.wheels.push(_),m&&c.frontPivots.push(p)}return{group:i,parts:c}}function Hg(r,t){let e=new Set(t.tails),i=new Map;r.updateMatrixWorld(!0);for(let s of[...r.children]){if(!s.isMesh||e.has(s))continue;let a=s.material;i.has(a)||i.set(a,[]);let o=s.geometry.clone();s.updateMatrix(),o.applyMatrix4(s.matrix),i.get(a).push(o.index?o.toNonIndexed():o),r.remove(s)}let n=new Set(t.paintMeshes.map(s=>s.material));t.paintMeshes=[];for(let[s,a]of i){let o=0;for(let f of a)o+=f.attributes.position.count;let h=new Float32Array(o*3),c=new Float32Array(o*3),l=0;for(let f of a)h.set(f.attributes.position.array,l*3),c.set(f.attributes.normal.array,l*3),l+=f.attributes.position.count;let d=new _e;d.setAttribute("position",new ve(h,3)),d.setAttribute("normal",new ve(c,3)),d.computeBoundingSphere();let u=new zt(d,s);u.castShadow=!0,r.add(u),n.has(s)&&t.paintMeshes.push(u)}}var Vg=1,vi=class{constructor(t,e,i,n,s,a){this.id=Vg++,this.game=t,this.type=e,this.spec=uc[e],this.color=a||(e==="taxi"?"#f5c518":e==="police"?"#15171c":e==="armored"?"#4a5560":Re(kg));let{group:o,parts:h}=Bg(e,this.color);this.model=o,this.parts=h,t.scene.add(o),this.x=i,this.z=n,this.h=s,this.y=t.world.groundHeight(i,n),this.vx=0,this.vz=0,this.vy=0,this.spin=0,this.steerAngle=0,this.forwardSpeed=0,this.ctl={throttle:0,steer:0,handbrake:0},this.health=this.spec.health,this.maxHealth=this.spec.health,this.driver=null,this.dead=!1,this.burnTimer=-1,this.sirenOn=!1,this.sinking=0,this.airTime=0,this.grounded=!0,this.lastCrash=0,this.ai=null,this.persistent=!1,this.mission=null,this.smokeT=0,this.horn=0,this.radius=Math.hypot(this.spec.len,this.spec.wid)/2;let c=new zt(new hi(5,9).rotateX(-Math.PI/2).translate(0,.06,this.spec.len/2+4.5),t.headlightMat);c.visible=!1,o.add(c),this.glow=c,this.syncModel(0)}get speed(){return Math.hypot(this.vx,this.vz)}circles(){let t=this.spec,e=t.wid/2,i=Math.sin(this.h),n=Math.cos(this.h),s=t.len/2-e,a=[{x:this.x+i*s,z:this.z+n*s,r:e,ox:i*s,oz:n*s},{x:this.x-i*s,z:this.z-n*s,r:e,ox:-i*s,oz:-n*s}];return t.len>5&&a.push({x:this.x,z:this.z,r:e,ox:0,oz:0}),a}damage(t,e){this.dead||(this.health-=t,this.health<=0&&this.burnTimer<0&&(this.health=0,this.burnTimer=3.5+Math.random()*1.5),e==="player"&&this.ai&&this.ai.onAttacked&&this.ai.onAttacked())}update(t){let e=this.game,i=e.world,n=this.spec,s=this.dead||this.sinking>0?{throttle:0,steer:0,handbrake:1}:this.ctl,a=i.groundHeight(this.x,this.z);this.grounded=this.y<=a+.08;let o=Math.sin(this.h),h=Math.cos(this.h),c=-h,l=o,d=this.vx*o+this.vz*h,u=this.vx*c+this.vz*l,f=this.health<this.maxHealth*.25?.6:1;if(this.grounded){this.airTime=0,s.throttle>0?d<-1?d+=n.brake*t*s.throttle:d+=n.accel*f*s.throttle*t*Math.max(0,1-Math.max(0,d)/n.maxSpeed):s.throttle<0?d>1?d-=n.brake*t*-s.throttle:d-=n.accel*.6*-s.throttle*t*Math.max(0,1-Math.max(0,-d)/(n.maxSpeed*.3)):d-=Math.sign(d)*Math.min(Math.abs(d),2.2*t),s.handbrake&&(d-=Math.sign(d)*Math.min(Math.abs(d),9*t));let x=e.weather?1-e.weather.rain*.22:1,m=(s.handbrake?n.grip*.16:n.grip*(Math.abs(u)>7?.55:1))*x;u-=u*Math.min(1,m*t);let p=Math.min(1,Math.abs(d)/n.maxSpeed),_=s.steer*n.steer*(1-.6*p);this.steerAngle+=(_-this.steerAngle)*Math.min(1,10*t);let M=d*Math.tan(this.steerAngle)/(n.len*.6);s.handbrake&&Math.abs(d)>5&&(M*=1.4),this.h+=(M+this.spin)*t}else this.airTime+=t,this.h+=this.spin*t,this.vy-=22*t;this.spin*=Math.exp(-3.5*t),this.vx=o*d+c*u,this.vz=h*d+l*u,this.forwardSpeed=d,this.lateralSpeed=u,this.x+=this.vx*t,this.z+=this.vz*t;let g=i.groundHeight(this.x,this.z);if(this.grounded?g>=a-.35?(this.vy=Math.min(14,(g-this.y)/Math.max(t,.001)),this.vy<0&&(this.vy=0),this.y=g):this.y+=this.vy*t:(this.y+=this.vy*t,this.y<=g&&(this.vy<-9&&(this.damage((-this.vy-9)*25),e.audio&&e.audio.crash(Math.min(1,-this.vy/20),this)),this.y=g,this.vy=0)),i.isWater(this.x,this.z)&&this.y<li+.3&&(this.sinking+=t,this.vx*=Math.exp(-2*t),this.vz*=Math.exp(-2*t),this.sinking>.1&&!this.splashed&&(this.splashed=!0,e.effects.splash(this.x,li,this.z)),this.sinking>4&&!this.dead&&(this.dead=!0,this.health=0)),this.burnTimer>=0&&!this.dead)this.burnTimer-=t,this.smokeT-=t,this.smokeT<0&&(this.smokeT=.05,e.effects.fire(this.x+st(-.5,.5),this.y+1,this.z+st(-.5,.5))),this.burnTimer<=0&&this.explode();else if(!this.dead&&this.health<this.maxHealth*.3&&(this.smokeT-=t,this.smokeT<0)){this.smokeT=this.health<this.maxHealth*.15?.08:.18;let x=Math.sin(this.h)*n.len*.4,m=Math.cos(this.h)*n.len*.4;e.effects.smoke(this.x+x,this.y+n.hgt*.6,this.z+m,this.health<this.maxHealth*.15?.25:.6)}this.syncModel(t)}explode(){if(!(this.dead&&this.exploded)){this.dead=!0,this.exploded=!0,this.health=0,this.burnTimer=-1;for(let t of this.parts.paintMeshes)t.material=oe.burnt;this.vy=7,this.y+=.1,this.spin+=st(-2,2),this.game.explosion(this.x,this.y+.8,this.z,8,220,this.lastAttacker||null,this)}}syncModel(t){let e=this.model;e.position.set(this.x,this.y,this.z),e.rotation.y=this.h;let i=this.parts.body,n=kt((this.lateralSpeed||0)*.012,-.08,.08),s=this.grounded?kt(-(this.ctl.throttle||0)*.02,-.04,.04):kt(-this.vy*.025,-.35,.35);i.rotation.z=gn.lerp(i.rotation.z,n,Math.min(1,t*6)),i.rotation.x=gn.lerp(i.rotation.x,s,Math.min(1,t*5)),this.sinking>0&&(e.rotation.x=Math.min(.4,this.sinking*.1));let a=(this.forwardSpeed||0)*t/.36;for(let h of this.parts.wheels)h.rotation.x+=a;for(let h of this.parts.frontPivots)h.rotation.y=this.steerAngle;let o=!this.dead&&(this.ctl.throttle<0&&this.forwardSpeed>.5||this.ctl.handbrake);for(let h of this.parts.tails)h.scale.setScalar(o?1.4:1);if(this.parts.lightbar){let h=this.sirenOn&&!this.dead,c=Math.floor(performance.now()/160)%2;this.parts.lightbar.r.material=h&&c?oe.red:oe.off,this.parts.lightbar.b.material=h&&!c?oe.blue:oe.off}this.glow.visible=!this.dead&&this.game.nightFactor>.35&&this.driver!=null}collideStatic(){let t=this.game.world,e=0;for(let i of this.circles()){let n=t.query(i.x,i.z,i.r+.2);for(let s of n){if(s.maxY<this.y+.3)continue;let a=Qi(i.x,i.z,i.r,s);if(!a)continue;if(s.type==="lamp"&&this.speed>7){t.knockLamp(s.lamp,this.vx,this.vz),this.vx*=.82,this.vz*=.82,this.game.audio&&this.game.audio.crash(.4,this),this.driver==="player"&&this.game.police.crime("property",this.x,this.z);continue}this.x+=a.nx*a.pen,this.z+=a.nz*a.pen,i.x+=a.nx*a.pen,i.z+=a.nz*a.pen;let o=this.vx*a.nx+this.vz*a.nz;if(o<0){let h=-o*a.nx*1.3,c=-o*a.nz*1.3;this.vx+=h,this.vz+=c,this.vx*=.97,this.vz*=.97,this.spin+=(i.oz*h-i.ox*c)*.06,e=Math.max(e,-o)}}}return e>4&&this.onImpact(e),e}onImpact(t,e=1){let i=this.game.time;this.damage(t*t*.4*e),i-this.lastCrash>.25&&(this.lastCrash=i,this.game.audio&&this.game.audio.crash(Math.min(1,t/25),this),t>8&&this.game.effects.sparks(this.x,this.y+.6,this.z,Math.min(20,t|0)),this.driver==="player"&&this.game.camShake(Math.min(.6,t*.02)))}remove(){this.game.scene.remove(this.model),this.removed=!0}};function du(r,t){for(let e=0;e<r.length;e++){let i=r[e];for(let n=e+1;n<r.length;n++){let s=r[n],a=i.x-s.x,o=i.z-s.z,h=i.radius+s.radius;if(a*a+o*o>h*h||Math.abs(i.y-s.y)>2)continue;let c=i.circles(),l=s.circles(),d=!1;for(let u of c){for(let f of l){let g=u.x-f.x,x=u.z-f.z,m=Math.hypot(g,x),p=u.r+f.r;if(m>=p||m<1e-4)continue;let _=g/m,M=x/m,y=p-m,P=i.spec.mass*(i.dead?1.5:1),A=s.spec.mass*(s.dead?1.5:1),T=A/(P+A),C=P/(P+A);i.x+=_*y*T,i.z+=M*y*T,s.x-=_*y*C,s.z-=M*y*C;let S=(i.vx-s.vx)*_+(i.vz-s.vz)*M;if(S<0){let v=-1.25*S/(1/P+1/A);i.vx+=_*v/P,i.vz+=M*v/P,s.vx-=_*v/A,s.vz-=M*v/A,i.spin+=(u.oz*_-u.ox*M)*v/P*.05,s.spin-=(f.oz*_-f.ox*M)*v/A*.05;let I=-S;if(I>3){let O=i.driver==="player"||s.driver==="player"?1:.4;if(i.onImpact(I*Math.sqrt(A/P)*.8,O),s.onImpact(I*Math.sqrt(P/A)*.8,O),i.driver==="player"||s.driver==="player"){let G=i.driver==="player"?s:i;G.lastAttacker="player",G.ai&&G.ai.onRammed&&G.ai.onRammed(I),G.type==="police"&&I>6&&t.police.crime("copcar",G.x,G.z)}i.ai&&i.ai.onRammed&&s.driver!=="player"&&i.ai.onRammed(I*.3),s.ai&&s.ai.onRammed&&i.driver!=="player"&&s.ai.onRammed(I*.3)}}d=!0;break}if(d)break}}}}var fu=[[1,0],[-1,0],[0,1],[0,-1]],Da=class{constructor(t,e){this.game=t,this.v=e,e.ai=this,this.stuckT=0,this.reverseT=0,this.reverseSteer=0,this.ignoreT=0,this.blockedT=0}steerTo(t,e){let i=this.v,n=Math.atan2(t-i.x,e-i.z),s=xi(i.h,n);return this.angErr=s,kt(s*2.6,-1,1)}drive(t,e,i,n){let s=this.v,a=this.steerTo(e,i);n*=kt(1.2-Math.abs(this.angErr)/1.4,.3,1);let o=kt((n-s.forwardSpeed)*.35,-1,1);if(Math.abs(this.angErr)>1.3&&s.forwardSpeed>8&&(o=-.6),this.reverseT>0){this.reverseT-=t,s.ctl.throttle=-1,s.ctl.steer=this.reverseSteer,s.ctl.handbrake=0;return}o>.3&&Math.abs(s.forwardSpeed)<.8?(this.stuckT+=t,this.stuckT>1.4&&(this.stuckT=0,this.reverseT=1.1,this.reverseSteer=-Math.sign(a||1))):this.stuckT=Math.max(0,this.stuckT-t),Math.abs(this.angErr)>2.4&&Math.abs(s.forwardSpeed)<4&&n>2&&(this.reverseT=.9,this.reverseSteer=-Math.sign(this.angErr)),s.ctl.throttle=o,s.ctl.steer=a,s.ctl.handbrake=0}obstacleAhead(t,e=1.8){let i=this.v,n=this.game,s=Math.sin(i.h),a=Math.cos(i.h),o=-a,h=s,c=1/0,l=(u,f,g)=>{let x=u-i.x,m=f-i.z,p=x*s+m*a;if(p<=0||p>t)return;Math.abs(x*o+m*h)<e+g&&(c=Math.min(c,p))};for(let u of n.vehicles)u===i||u.removed||Math.abs(u.x-i.x)>t+5||Math.abs(u.z-i.z)>t+5||l(u.x,u.z,u.spec.wid/2);let d=n.player;!d.vehicle&&!d.dead&&l(d.x,d.z,.4);for(let u of n.npcs)u.dead||u.vehicle||Math.abs(u.x-i.x)>t||Math.abs(u.z-i.z)>t||l(u.x,u.z,.4);return c}},za=class r extends Da{constructor(t,e,i,n,s,a){super(t,e),this.kind="traffic",this.i=i,this.j=n,this.di=s,this.dj=a,this.lane=Math.random()<.5?2.2:5.8,this.next=null,this.cruise=st(10,14),this.panic=0,this.honkT=0}static spawnOnRoad(t,e,i,n,s,a,o){let h=new r(t,e,i,n,s,a),c=t.world.nodePos(i,n),l=-a,d=s;return e.x=c.x+s*o+l*h.lane,e.z=c.z+a*o+d*h.lane,e.h=Math.atan2(s,a),e.y=t.world.groundHeight(e.x,e.z),e.vx=s*h.cruise*.7,e.vz=a*h.cruise*.7,h}chooseNext(){let t=this.i+this.di,e=this.j+this.dj,i=[];for(let[n,s]of fu){if(n===-this.di&&s===-this.dj)continue;let a=t+n,o=e+s;if(a<0||o<0||a>Lt||o>Lt)continue;let h=n===this.di&&s===this.dj?2:1;for(let c=0;c<h;c++)i.push([n,s])}i.length||i.push([-this.di,-this.dj]),this.next=Re(i)}onAttacked(){this.panic=12,this.v.driver&&this.v.driver.npc&&Math.random()<.35&&this.v.speed<6&&this.game.npcs.exitVehicle(this.v.driver,!0)}onRammed(t){t>5&&this.onAttacked()}update(t){let e=this.v;if(!e.driver||e.dead){e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=e.dead?1:.5;return}this.panic=Math.max(0,this.panic-t);let i=this.game.world,n=i.nodePos(this.i,this.j),s=i.nodePos(this.i+this.di,this.j+this.dj),a=-this.dj,o=this.di,h=(e.x-n.x)*this.di+(e.z-n.z)*this.dj;h>Yt-16&&!this.next&&this.chooseNext();let c,l,d=6+Math.abs(e.forwardSpeed)*.5,u=this.panic>0?24:this.cruise;if(h<Yt-11){let g=Math.min(h+d,Yt-9);c=n.x+this.di*g+a*this.lane,l=n.z+this.dj*g+o*this.lane}else{let[g,x]=this.next,m=-x,p=g;c=s.x+g*10+m*this.lane,l=s.z+x*10+p*this.lane,(g!==this.di||x!==this.dj)&&(u=Math.min(u,this.panic>0?12:7)),((e.x-s.x)*g+(e.z-s.z)*x>1||h>Yt+10)&&(this.i+=this.di,this.j+=this.dj,this.di=g,this.dj=x,this.next=null,Math.random()<.3&&(this.lane=Math.random()<.5?2.2:5.8))}let f=this.game.lights;if(f&&this.panic<=0&&h>Yt-40&&h<Yt-12.5){let g=f.state(this.i+this.di,this.j+this.dj,this.di!==0?"x":"z");(g==="red"||g==="yellow"&&h<Yt-20)&&(u=Math.min(u,Math.max(0,(Yt-14-h)*.9)),u<1&&(this.blockedT=0))}if(this.ignoreT>0)this.ignoreT-=t;else{let g=this.obstacleAhead(this.panic>0?10:22);g<1/0?(u=Math.min(u,Math.max(0,(g-6.5)*.9)),u<1&&(this.blockedT+=t,this.blockedT>2.5&&this.honkT<=0&&(this.honkT=3,this.game.audio&&this.game.audio.horn(e)),this.blockedT>6&&(this.ignoreT=2,this.blockedT=0))):this.blockedT=0}this.honkT-=t,this.drive(t,c,l,u),u<.5&&e.forwardSpeed<2&&this.reverseT<=0&&(e.ctl.throttle=e.forwardSpeed>.2?-1:0,e.ctl.handbrake=1,this.stuckT=0)}},yi=class extends Da{constructor(t,e,i){super(t,e),this.kind=i.kind||"nav",this.mode=i.mode||"chase",this.getTarget=i.target,this.speedF=i.speedF||1,this.ram=!!i.ram,this.avoid=i.avoid!==!1,this.wp=null,this.wpT=0,this.arriveDist=i.arriveDist||6,this.stopAtTarget=!!i.stopAtTarget}roadInfo(t,e){let i=(t+me)/Yt,n=(e+me)/Yt,s=kt(Math.round(i),0,Lt),a=kt(Math.round(n),0,Lt),o=Math.abs(t-At(s)),h=Math.abs(e-At(a));if(o<10&&h<10)return{type:"node",i:s,j:a};if(o<10){let c=kt(Math.floor(n),0,Lt-1);return{type:"v",i:s,a:[s,c],b:[s,c+1]}}if(h<10){let c=kt(Math.floor(i),0,Lt-1);return{type:"h",j:a,a:[c,a],b:[c+1,a]}}return{type:"off",i:s,j:a}}score(t,e){let i=At(t[0]),n=At(t[1]);return this.mode==="flee"?-Math.hypot(i-e.x,n-e.z)+st(0,30):Math.abs(i-e.x)+Math.abs(n-e.z)}pickWaypoint(t){let e=this.v,i=this.roadInfo(e.x,e.z),n=Math.sin(e.h),s=Math.cos(e.h),a=l=>{let d=At(l[0])-e.x,u=At(l[1])-e.z,f=Math.hypot(d,u)||1;return(d*n+u*s)/f<-.3?60:0},o;if(i.type==="node"){o=[];for(let[l,d]of fu){let u=i.i+l,f=i.j+d;u<0||f<0||u>Lt||f>Lt||o.push([u,f])}}else if(i.type==="off"){let l=this.game.world.nearestRoadPoint(e.x,e.z);return{x:l.x,z:l.z}}else o=[i.a,i.b];let h=null,c=1/0;for(let l of o){let d=this.score(l,t)+a(l);d<c&&(c=d,h=l)}return{x:At(h[0]),z:At(h[1]),node:h}}update(t){let e=this.v,i=this.game;if(!e.driver||e.dead||this.frozen){e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=1;return}let n=this.getTarget();if(!n){e.ctl.throttle=0,e.ctl.handbrake=1;return}let s=n.x-e.x,a=n.z-e.z,o=Math.hypot(s,a),h,c,l=e.spec.maxSpeed*this.speedF;if(this.mode!=="flee"&&o<45&&i.world.lineOfSight(e.x,e.y+1,e.z,n.x,(n.y||0)+1,n.z)){let u=this.ram&&n.veh?Math.min(1.2,o/25):0;h=n.x+(n.vx||0)*u,c=n.z+(n.vz||0)*u;let f=this.ram&&n.veh;this.mode==="chase"&&!f&&(l=Math.min(l,Math.sqrt(Math.max(0,2*e.spec.brake*.5*(o-9))))),this.stopAtTarget&&o<30&&(l=Math.min(l,Math.max(3,o*.6))),this.wp=null}else{this.wpT-=t,(!this.wp||this.wpT<=0||Math.hypot(this.wp.x-e.x,this.wp.z-e.z)<9)&&(this.wp=this.pickWaypoint(n),this.wpT=1.5),h=this.wp.x,c=this.wp.z;let u=Math.hypot(h-e.x,c-e.z),f=(h-e.x)/(u||1),g=(c-e.z)/(u||1),x=n.x-h,m=n.z-c,p=Math.hypot(x,m)||1;(f*x+g*m)/p<.7&&u<40&&(l=Math.min(l,13+u*.4))}if(this.avoid&&!this.ram){let u=this.obstacleAhead(14,1.5);u<1/0&&this.ignoreT<=0?(l=Math.min(l,Math.max(2,u-5)),this.blockedT+=t,this.blockedT>3&&(this.ignoreT=2,this.blockedT=0)):this.blockedT=0,this.ignoreT-=t}this.drive(t,h,c,l)}};var pu=[0,10,45,110,230,420],Gg={shoot:{heat:12,needCop:!0,radius:45},assault:{heat:6,needCop:!0,radius:35},kill:{heat:30,needCop:!1},runover:{heat:14,needCop:!1},hurtcop:{heat:30,needCop:!1},killcop:{heat:70,needCop:!1},carjack:{heat:12,needCop:!0,radius:40},copcar:{heat:25,needCop:!1},stealcop:{heat:30,needCop:!1},property:{heat:4,needCop:!0,radius:30},explode:{heat:25,needCop:!1}},dc=class{constructor(t){this.game=t;let e=new Ee,i=new zt(new Bt(2.2,2,5),new He({color:"#1b2a4a",shininess:60}));i.position.y=0;let n=new zt(new Bt(2,1.3,1.4),new He({color:"#1d2a36",shininess:120}));n.position.set(0,.2,2.6);let s=new zt(new Bt(.5,.6,5),new He({color:"#1b2a4a"}));s.position.set(0,.4,-4.5);let a=new zt(new Bt(.15,1.6,.9),new He({color:"#eee"}));a.position.set(0,1,-6.8);let o=new Nt({color:"#333"}),h=new zt(new Bt(.15,.15,4.5),o);h.position.set(1,-1.3,0);let c=h.clone();c.position.x=-1,this.rotor=new zt(new Bt(11,.08,.4),new Nt({color:"#222"})),this.rotor.position.y=1.3;let l=this.rotor.clone();l.rotation.y=Math.PI/2,this.rotor.add(l),l.position.set(0,0,0),this.tailRotor=new zt(new Bt(.08,1.8,.2),new Nt({color:"#222"})),this.tailRotor.position.set(.3,.8,-6.8),e.add(i,n,s,a,h,c,this.rotor,this.tailRotor),i.castShadow=!0;let d=new zt(new Ss(6,40,16,1,!0).translate(0,-20,0),new ye({color:"#fffbe0",transparent:!0,opacity:.08,blending:je,depthWrite:!1,side:ti}));this.cone=d,e.add(d),this.group=e,t.scene.add(e);let u=t.player,f=st(0,Math.PI*2);this.x=u.x+Math.cos(f)*200,this.z=u.z+Math.sin(f)*200,this.y=60,this.h=0,this.vx=0,this.vz=0,this.health=600,this.dead=!1,this.fireT=2,this.orbit=st(0,6.28)}damage(t){this.dead||(this.health-=t,this.health<=0&&(this.dead=!0,this.fallV=0,this.game.police.crime("explode",this.x,this.z),this.game.stats.helis=(this.game.stats.helis||0)+1))}update(t){let e=this.game,i=e.player;if(this.rotor.rotation.y+=t*30,this.tailRotor.rotation.x+=t*40,this.dead){this.fallV+=15*t,this.y-=this.fallV*t,this.h+=t*4,e.effects.fire(this.x,this.y,this.z);let n=e.world.groundHeight(this.x,this.z);if(this.y<n+1||e.world.query(this.x,this.z,2).some(s=>s.maxY>this.y))return e.explosion(this.x,this.y,this.z,9,300,null),this.remove(),"gone"}else{let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z;this.orbit+=t*.25;let a=n+Math.cos(this.orbit)*30,o=s+Math.sin(this.orbit)*30,h=a-this.x,c=o-this.z,l=Math.hypot(h,c),d=Math.min(40,l*.8);this.vx+=(h/(l||1)*d-this.vx)*Math.min(1,t*1.2),this.vz+=(c/(l||1)*d-this.vz)*Math.min(1,t*1.2),this.x+=this.vx*t,this.z+=this.vz*t;let u=0;for(let m of e.world.query(this.x,this.z,15))u=Math.max(u,m.maxY);let f=Math.max(45,u+18);this.y+=(f-this.y)*Math.min(1,t*.8);let g=Math.atan2(n-this.x,s-this.z);this.h+=xi(this.h,g)*Math.min(1,t*2);let x=Math.hypot(n-this.x,s-this.z);if(this.fireT-=t,this.fireT<=0&&x<70&&!i.dead){this.fireT=.25,this.burst=(this.burst||0)+1,this.burst>6&&(this.burst=0,this.fireT=2.5);let m=(i.vehicle?i.vehicle.y:i.y)+1;if(e.world.lineOfSight(this.x,this.y-2,this.z,n,m,s)){let p=Math.random()<.25,_=n+(p?0:st(-3,3)),M=s+(p?0:st(-3,3));e.effects.tracer(this.x,this.y-1.5,this.z,_,m,M),e.audio.gunshot("rifle",this),p?i.vehicle?i.vehicle.damage(25):i.damage(9,this):e.effects.impact(_,e.world.groundHeight(_,M)+.1,M)}}if(this.cone.visible=e.nightFactor>.3,this.cone.visible){let m=this.y-(i.vehicle?i.vehicle.y:i.y),p=Math.atan2(x,m);this.cone.rotation.set(0,0,0),this.cone.lookAt(n,i.vehicle?i.vehicle.y:i.y,s),this.cone.rotateX(-Math.PI/2),this.cone.scale.set(1,Math.hypot(x,m)/40,1)}}this.group.position.set(this.x,this.y,this.z),this.group.rotation.set(kt(Math.hypot(this.vx,this.vz)*.008,0,.25),this.h,0,"YXZ")}remove(){this.game.scene.remove(this.group),this.removed=!0}},Ua=class{constructor(t){this.game=t,this.heat=0,this.level=0,this.seen=!1,this.unseenT=0,this.lastSeen={x:0,z:0},this.cars=[],this.heli=null,this.spawnT=0,this.arrestT=0,this.flash=0,this.chaseTarget=()=>{if(this.level===0)return null;let e=this.game.player;return this.seen?e.vehicle?{x:e.vehicle.x,z:e.vehicle.z,vx:e.vehicle.vx,vz:e.vehicle.vz,y:e.vehicle.y,veh:!0}:{x:e.x,z:e.z,vx:e.vx,vz:e.vz,y:e.y}:{x:this.lastSeen.x,z:this.lastSeen.z}}}setLevel(t){if(t=kt(t,0,5),t>this.level){this.level=t,this.heat=Math.max(this.heat,pu[t]),this.unseenT=0,this.game.hud.wantedUp();let e=this.game.player;this.lastSeen={x:e.x,z:e.z}}}clear(){this.level=0,this.heat=0,this.unseenT=0;for(let t of this.cars)t.sirenOn=!1,t.policeRelease=!0;this.cars=[],this.game.hud.wantedCleared&&this.game.hud.wantedCleared()}copNear(t,e,i){for(let n of this.game.npcs)if((n.kind==="cop"||n.kind==="swat")&&!n.dead){let s=n.vehicle?n.vehicle.x:n.x,a=n.vehicle?n.vehicle.z:n.z;if(Math.hypot(s-t,a-e)<i)return!0}return!1}crime(t,e,i){let n=Gg[t];if(!n||this.game.noPolice||n.needCop&&this.level===0&&!this.copNear(e,i,n.radius))return;this.heat+=n.heat;let s=0;for(let a=1;a<=5;a++)this.heat>=pu[a]&&(s=a);s>this.level&&this.setLevel(s),this.level>0&&(this.unseenT=0,this.lastSeen={x:e,z:i})}spawnCar(){let t=this.game,e=t.player,i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z;for(let s=0;s<12;s++){let a=Math.floor(st(0,Lt+1)),o=Math.floor(st(0,Lt+1)),h=At(a),c=At(o),l=Math.hypot(h-i,c-n);if(l<100||l>220)continue;let d=this.level>=4&&Math.random()<.4?"suv":"police",u=new vi(t,d,h,c,Math.atan2(i-h,n-c),d==="suv"?"#111":void 0);t.vehicles.push(u);let f=this.level>=4?"swat":"cop",g=t.npcs.spawn(f,h,c);t.npcs.putInVehicle(g,u),u.isPolice=!0,u.sirenOn=!0;let x=new yi(t,u,{kind:"police",mode:"chase",ram:this.level>=3,speedF:.85+this.level*.03,target:this.chaseTarget});return x.isCop=!0,this.level>=2&&(u.passengerKind=f),this.cars.push(u),u}return null}spawnRoadblock(t){let e=this.game,i=t.speed||1,n=t.vx/i,s=t.vz/i,a=Math.abs(n)>Math.abs(s),o=Math.round((t.x+480)/Yt),h=Math.round((t.z+480)/Yt);for(let c=2;c<=3;c++){let l=a?o+Math.sign(n)*c:o,d=a?h:h+Math.sign(s)*c;if(l<0||d<0||l>Lt||d>Lt)continue;let u=At(l),f=At(d);if(Math.hypot(u-t.x,f-t.z)<110)continue;let g=a?0:Math.PI/2;for(let x of[-3,3]){let m=a?u-Math.sign(n)*10:u+x,p=a?f+x:f-Math.sign(s)*10,_=new vi(e,this.level>=4?"suv":"police",m,p,g+(x>0?.3:-.3),this.level>=4?"#111":void 0);_.isPolice=!0,_.sirenOn=!0,_.roadblock=!0,e.vehicles.push(_);let M=e.npcs.spawn(this.level>=4?"swat":"cop",m-(a?Math.sign(n)*3:0),p-(a?0:Math.sign(s)*3));M.state="attack",M.target=e.player}e.hud.help("Roadblock ahead!",2);return}}update(t){let e=this.game,i=e.player;if(this.flash+=t,i.dead||e.inCutscene)return;this.cars=this.cars.filter(o=>!o.removed&&!o.dead);let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,a=(i.vehicle?i.vehicle.y:i.y)+1.2;if(this.level>0){let o=55+this.level*15,h=!1;for(let l of e.npcs){if(l.dead||l.kind!=="cop"&&l.kind!=="swat")continue;let d=l.vehicle?l.vehicle.x:l.x,u=l.vehicle?l.vehicle.z:l.z,f=Math.hypot(d-n,u-s);if(f<18||f<o&&e.world.lineOfSight(d,(l.vehicle?l.vehicle.y:l.y)+1.5,u,n,a,s)){h=!0;break}}this.heli&&!this.heli.dead&&Math.hypot(this.heli.x-n,this.heli.z-s)<90&&e.world.lineOfSight(this.heli.x,this.heli.y-2,this.heli.z,n,a,s)&&(h=!0),this.seen=h,h?(this.unseenT=0,this.lastSeen={x:n,z:s}):(this.unseenT+=t,this.unseenT>8+this.level*4&&this.clear());let c=[0,1,2,3,4,6][this.level];this.spawnT-=t,this.cars.length<c&&this.spawnT<=0&&(this.spawnT=3.5-this.level*.4,this.spawnCar()),this.level>=4&&!this.heli&&(this.heli=new dc(e)),this.roadblockT=(this.roadblockT??12)-t,this.level>=3&&i.vehicle&&i.vehicle.speed>12&&this.roadblockT<=0&&(this.roadblockT=30-this.level*3,this.spawnRoadblock(i.vehicle));for(let l of e.vehicles){if(!l.isPatrol||l.isPolice||l.dead||!(l.driver&&l.driver.npc)||Math.hypot(l.x-n,l.z-s)>160||this.cars.length>=8)continue;l.isPolice=!0,l.sirenOn=!0;let d=new yi(e,l,{kind:"police",mode:"chase",ram:this.level>=3,speedF:.85,target:this.chaseTarget});d.isCop=!0,this.cars.push(l)}for(let l of this.cars){let d=Math.hypot(l.x-n,l.z-s);if(l.driver&&l.driver.npc&&d<16&&l.speed<4&&(!i.vehicle||i.vehicle.speed<5)){let u=l.driver;if(e.npcs.exitVehicle(u,!1),u.state="attack",u.target=i,l.passengerKind){let f=e.npcs.spawn(l.passengerKind,l.x-Math.cos(l.h)*1.6,l.z+Math.sin(l.h)*1.6);f.state="attack",f.target=i,l.passengerKind=null}}}if(!i.vehicle||i.vehicle.speed<1){let l=!1;for(let d of e.npcs)if((d.kind==="cop"||d.kind==="swat")&&!d.dead&&!d.vehicle&&Math.hypot(d.x-n,d.z-s)<1.6){l=!0;break}l&&(this.level<=1||i.vehicle==null&&i.speed<1.5&&this.level<=2)?(this.arrestT+=t,this.arrestT>(i.vehicle?2:1.2)&&(this.arrestT=0,e.playerDied("busted"))):this.arrestT=Math.max(0,this.arrestT-t)}else this.arrestT=0}this.heli&&(this.level<4&&!this.heli.dead?(this.heli.y+=t*10,this.heli.x+=t*30,this.heli.group.position.set(this.heli.x,this.heli.y,this.heli.z),this.heli.y>140&&(this.heli.remove(),this.heli=null)):this.heli.update(t)==="gone"&&(this.heli=null));for(let o of e.vehicles)o.policeRelease&&o.ai&&o.ai.kind==="police"&&(o.ai.getTarget=()=>({x:e.player.x,z:e.player.z}),o.ai.mode="flee",o.sirenOn=!1)}};var ii={torso:new Bt(.5,.62,.28).translate(0,.31,0),head:new Bt(.26,.28,.26).translate(0,.14,0),hair:new Bt(.28,.09,.28).translate(0,.3,-.01),arm:new Bt(.13,.6,.13).translate(0,-.28,0),leg:new Bt(.17,.8,.18).translate(0,-.4,0),shoe:new Bt(.18,.1,.26).translate(0,-.78,.04),gun:new Bt(.07,.16,.34).translate(0,-.6,.12),cap:new Bt(.3,.08,.36).translate(0,.3,.04),vest:new Bt(.54,.4,.32).translate(0,.3,0),hairLong:new Bt(.29,.42,.1).translate(0,.08,-.14),skirt:new Bt(.46,.34,.3).translate(0,-.12,0)},mu=new Map;function Wg(r){let t=mu.get(r);return t||(t=new Nt({color:r}),mu.set(r,t)),t}var Xg=["#f1c9a5","#e0ac82","#c68a5e","#8d5a3b","#6b4229","#f6d8bf"],qg=["#1c1410","#3b2a1e","#6b4a2a","#b08850","#d9c08a","#555","#8a3a22"],Yg=["#d94f4f","#4f7fd9","#f2f2f2","#2d2d2d","#5fb36b","#f2c14f","#9b59b6","#e67e22","#1abc9c","#ff7eb3","#7f8c8d"],Zg=["#2c3e50","#34495e","#1f1f1f","#6b5b45","#4a6fa5","#8c7a5b","#3d3d3d"];function Is(){let r=Math.random()<.4;return{skin:Re(Xg),hair:Re(qg),shirt:Re(Yg),pants:Re(Zg),shoes:Re(["#222","#eee","#5a3a28"]),longHair:r,skirt:r&&Math.random()<.4?Re(["#2c3e50","#8e44ad","#c0392b","#f2f2f2","#16a085"]):null}}var $g=new Nt({vertexColors:!0}),Na=new yt;function di(r,t,e=0,i=0,n=0){let s=r.clone();s.translate(e,i,n),Na.set(t);let a=s.attributes.position.count,o=new Float32Array(a*3);for(let h=0;h<a;h++)o[h*3]=Na.r,o[h*3+1]=Na.g,o[h*3+2]=Na.b;return s.setAttribute("color",new ve(o,3)),s}function fc(r){let t=0,e=0;for(let l of r)t+=l.attributes.position.count,e+=l.index.count;let i=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),a=new Uint16Array(e),o=0,h=0;for(let l of r){i.set(l.attributes.position.array,o*3),n.set(l.attributes.normal.array,o*3),s.set(l.attributes.color.array,o*3);let d=l.index.array;for(let u=0;u<d.length;u++)a[h+u]=d[u]+o;o+=l.attributes.position.count,h+=d.length}let c=new _e;return c.setAttribute("position",new ve(i,3)),c.setAttribute("normal",new ve(n,3)),c.setAttribute("color",new ve(s,3)),c.setIndex(new ve(a,1)),c.computeBoundingSphere(),c}function pc(r){let t=new zt(r,$g);return t.castShadow=!0,t}function ka(r=Is()){let t=new Ee,e=new Ee;t.add(e);let i=[di(ii.torso,r.shirt)];r.skirt&&i.push(di(ii.skirt,r.skirt)),r.vest&&i.push(di(ii.vest,r.vest,0,.05,0));let n=pc(fc(i));n.position.set(0,.8,0),e.add(n);let s=new Ee;s.position.set(0,1.42,0),e.add(s);let a=[di(ii.head,r.skin),r.cap?di(ii.cap,r.cap):di(ii.hair,r.hair)];r.longHair&&!r.cap&&a.push(di(ii.hairLong,r.hair)),s.add(pc(fc(a)));let o=(g,x,m)=>{let p=new Ee;return p.position.set(x,m,0),e.add(p),p.add(pc(fc(g))),p},h=r.sleeves||r.skin,c=o([di(ii.arm,h)],.32,1.38),l=o([di(ii.arm,h)],-.32,1.38),d=o([di(ii.leg,r.pants),di(ii.shoe,r.shoes||"#222")],.12,.8),u=o([di(ii.leg,r.pants),di(ii.shoe,r.shoes||"#222")],-.12,.8),f=new zt(ii.gun,Wg("#222"));return l.add(f),f.visible=!1,{root:t,body:e,torso:n,headPivot:s,armL:c,armR:l,legL:d,legR:u,gun:f,phase:Math.random()*6,look:r}}function yn(r,t,e,i={}){if(i.dead){r.body.rotation.x=gn.lerp(r.body.rotation.x,-Math.PI/2,Math.min(1,t*8)),r.body.position.y=gn.lerp(r.body.position.y,.18,Math.min(1,t*8)),r.legL.rotation.x=.1,r.legR.rotation.x=-.15,r.armL.rotation.z=.9,r.armR.rotation.z=-.9,r.armL.rotation.x=r.armR.rotation.x=0;return}if(r.body.rotation.x=0,r.body.position.y=0,r.armL.rotation.z=0,r.armR.rotation.z=0,i.seated){r.legL.rotation.x=r.legR.rotation.x=-1.4,r.armL.rotation.x=r.armR.rotation.x=-1.1;return}let n=Math.min(1,e/6);r.phase+=t*(3+e*1.6);let s=Math.sin(r.phase)*n*.9;r.legL.rotation.x=s,r.legR.rotation.x=-s,r.armL.rotation.x=-s*.8,r.armR.rotation.x=s*.8,i.airborne&&(r.legL.rotation.x=-.5,r.legR.rotation.x=.3,r.armL.rotation.x=r.armR.rotation.x=-2.5),i.swim&&(r.legL.rotation.x=s*.5,r.legR.rotation.x=-s*.5,r.armL.rotation.x=-2.6+s,r.armR.rotation.x=-2.6-s),i.punch>0&&(r.armR.rotation.x=-Math.PI/2*Math.sin(Math.min(1,i.punch)*Math.PI)),i.aim?(r.armR.rotation.x=-Math.PI/2+(i.aimPitch||0),i.twoHanded?(r.armL.rotation.x=-Math.PI/2+(i.aimPitch||0),r.armL.rotation.y=-.5):r.armL.rotation.y=0):r.armL.rotation.y=0,i.handsUp&&(r.armL.rotation.x=r.armR.rotation.x=-Math.PI),r.gun.visible=!!i.gun,r.headPivot.rotation.x=i.headPitch||0}var Jg=()=>({skin:Is().skin,hair:"#222",shirt:"#1d3b6e",pants:"#14213d",shoes:"#111",cap:"#14213d",sleeves:"#1d3b6e"}),Kg=()=>({skin:Is().skin,hair:"#222",shirt:"#2b2b2b",pants:"#1f1f1f",shoes:"#111",cap:"#111",vest:"#3a3a3a",sleeves:"#2b2b2b"}),jg=()=>({...Is(),shirt:Re(["#b3122e","#8e0e22","#d11a3a"]),cap:Ri(.5)?"#b3122e":null,pants:"#1f1f1f"}),Qg=1,mc=class{constructor(t,e,i,n,s){this.id=Qg++,this.npc=!0,this.game=t,this.kind=e;let a=s||(e==="cop"?Jg():e==="swat"?Kg():e==="gang"?jg():Is());this.m=ka(a),t.scene.add(this.m.root),this.x=i,this.z=n,this.y=t.world.groundHeight(i,n),this.h=st(0,6.28),this.vx=0,this.vz=0,this.vy=0,this.health=e==="swat"?160:e==="cop"?110:e==="gang"?100:80,this.state="wander",this.vehicle=null,this.weapon=e==="cop"?"pistol":e==="swat"?"smg":e==="gang"?Ri(.5)?"pistol":"smg":null,this.fireT=st(.5,1.5),this.dead=!1,this.deadT=0,this.speed=0,this.fleeT=0,this.fleeX=0,this.fleeZ=0,this.persistent=!1,this.hostile=!1,this.brawler=e==="civ"&&Ri(.12),this.walkSpeed=st(1.2,1.8),this.punchT=0,this.punchAnim=0,this.knocked=0,this.radius=.35,this.target=null,this.reactT=0,this.home={x:i,z:n},this.surrender=0,this.initPath()}initPath(){let t=this.game,e=480,i=80,n=kt(Math.floor((this.x+e)/i),0,Lt-1),s=kt(Math.floor((this.z+e)/i),0,Lt-1);this.bx=n,this.bz=s;let a=0,o=1/0;for(let h=0;h<4;h++){let c=this.cornerPos(h),l=Math.hypot(c.x-this.x,c.z-this.z);l<o&&(o=l,a=h)}this.corner=a,this.cdir=Ri(.5)?1:-1,this.goal=this.cornerPos(a)}cornerPos(t,e=this.bx,i=this.bz){let n=Ne(e,i),s=2,a=[n.x0+s,n.x1-s,n.x1-s,n.x0+s],o=[n.z0+s,n.z0+s,n.z1-s,n.z1-s];return{x:a[t],z:o[t]}}nextCorner(){if(Ri(.25)){let t=this.corner,e=[],i={0:[[-1,0,1],[0,-1,3]],1:[[1,0,0],[0,-1,2]],2:[[1,0,3],[0,1,1]],3:[[-1,0,2],[0,1,0]]};for(let[n,s,a]of i[t]){let o=this.bx+n,h=this.bz+s;o>=0&&h>=0&&o<Lt&&h<Lt&&e.push([o,h,a])}if(e.length){let[n,s,a]=Re(e);this.bx=n,this.bz=s,this.corner=a,this.goal=this.cornerPos(a);return}}this.corner=(this.corner+this.cdir+4)%4,this.goal=this.cornerPos(this.corner)}damage(t,e,i,n,s){if(!this.dead){if(this.kind==="swat"&&(t*=.7),this.health-=t,this.game.effects.blood(this.x,this.y+1.2,this.z),e==="player"){this.lastAttacker="player";let a=this.game.police;this.kind==="cop"||this.kind==="swat"?a.crime("hurtcop",this.x,this.z):this.kind==="civ"&&a.crime("assault",this.x,this.z)}if(this.health<=0){this.die(e,s);return}this.kind==="civ"?this.brawler&&s==="fist"?(this.state="attack",this.target=e==="player"?this.game.player:null):this.startFlee(i??this.x,n??this.z,12):(this.kind==="gang"||this.kind==="target")&&e==="player"&&(this.hostile=!0,this.state="attack",this.target=this.game.player),this.game.audio&&this.game.audio.hurt(this)}}die(t,e){this.dead=!0,this.state="dead",this.health=0,this.deadT=0,this.vehicle&&this.game.npcs.exitVehicle(this,!1);let i=this.game;i.effects.blood(this.x,this.y+.5,this.z,14),t==="player"&&(this.kind==="cop"||this.kind==="swat"?i.police.crime("killcop",this.x,this.z):this.kind==="civ"&&i.police.crime("kill",this.x,this.z),i.stats.kills++),this.kind==="civ"?i.pickups.spawn("cash",this.x,this.z,Math.floor(st(5,60))):this.kind==="cop"?i.pickups.spawn("ammo",this.x,this.z,"pistol"):this.kind==="swat"?i.pickups.spawn("ammo",this.x,this.z,"smg"):this.kind==="gang"&&(Ri(.5)?i.pickups.spawn("ammo",this.x,this.z,this.weapon||"pistol"):i.pickups.spawn("cash",this.x,this.z,Math.floor(st(40,150)))),this.onDeath&&this.onDeath(t),i.noise(this.x,this.z,25,"death")}startFlee(t,e,i){this.dead||this.vehicle||this.kind==="civ"&&(this.state="flee",this.fleeX=t,this.fleeZ=e,this.fleeT=i+st(0,4),Ri(.3)&&this.game.audio&&this.game.audio.scream(this))}hearNoise(t,e,i){this.dead||this.vehicle||(this.kind==="civ"?this.state!=="attack"&&this.startFlee(t,e,10):this.kind==="gang"&&i==="shot"&&Math.hypot(t-this.x,e-this.z)<30&&(this.persistent||this.game.player.lastShotNear(this.x,this.z,30))&&(this.hostile=!0,this.state="attack",this.target=this.game.player))}hitByVehicle(t,e){let i=e*7,n=t.vx/(e||1),s=t.vz/(e||1);this.vx=t.vx*.9+st(-1,1),this.vz=t.vz*.9+st(-1,1),this.vy=3+e*.25,this.knocked=1.6,this.game.audio&&this.game.audio.thud(this),t.driver==="player"&&(this.lastAttacker="player",this.kind==="civ"&&this.game.police.crime("runover",this.x,this.z),(this.kind==="cop"||this.kind==="swat")&&this.game.police.crime("hurtcop",this.x,this.z)),this.health-=i,this.health<=0?this.die(t.driver==="player"?"player":null,"car"):this.kind==="civ"&&this.startFlee(this.x-n,this.z-s,10)}move(t,e,i,n){let s=this.game,a=s.world,o=Math.hypot(e,i);if(o>.01){let c=e/o*n,l=i/o*n;this.vx+=(c-this.vx)*Math.min(1,t*8),this.vz+=(l-this.vz)*Math.min(1,t*8);let d=Math.atan2(e,i);this.h+=xi(this.h,d)*Math.min(1,t*10)}else this.vx*=Math.exp(-t*10),this.vz*=Math.exp(-t*10);this.x+=this.vx*t,this.z+=this.vz*t;let h=a.query(this.x,this.z,1);for(let c of h){if(c.maxY<this.y+.5)continue;let l=Qi(this.x,this.z,this.radius,c);l&&(this.x+=l.nx*l.pen,this.z+=l.nz*l.pen,this.blocked=!0)}this.speed=Math.hypot(this.vx,this.vz)}update(t){let e=this.game,i=e.world,n=e.player;if(this.vehicle){yn(this.m,t,0,{seated:!0,gun:!1});return}if(this.knocked>0){this.knocked-=t,this.vy-=20*t,this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t;let d=i.groundHeight(this.x,this.z);this.y<=d&&(this.y=d,this.vy=0,this.vx*=.6,this.vz*=.6);for(let u of i.query(this.x,this.z,1)){let f=Qi(this.x,this.z,this.radius,u);f&&u.maxY>this.y&&(this.x+=f.nx*f.pen,this.z+=f.nz*f.pen,this.vx*=-.3,this.vz*=-.3)}this.m.body.rotation.x-=t*9,this.syncModel(),this.knocked<=0&&!this.dead&&(this.m.body.rotation.x=0);return}if(this.dead){this.deadT+=t,yn(this.m,t,0,{dead:!0}),this.y=i.groundHeight(this.x,this.z),this.syncModel();return}this.reactT-=t,this.punchT-=t,this.punchAnim=Math.max(0,this.punchAnim-t*3);let s=0,a=0,o=0,h=!1,c=Math.hypot(n.x-this.x,n.z-this.z);if(n.vehicle&&c<12&&this.state!=="attack"&&this.kind==="civ"){let d=n.vehicle,u=d.speed;if(u>6){let f=this.x-d.x,g=this.z-d.z,x=(f*d.vx+g*d.vz)/u,m=Math.abs(f*d.vz-g*d.vx)/u;if(x>0&&x<u*1.2&&m<2.5&&this.reactT<=0){this.reactT=1,this.state="flee",this.fleeT=3,this.fleeX=d.x,this.fleeZ=d.z;let p=f*d.vz-g*d.vx>0?1:-1;this.vx=d.vz/u*p*6,this.vz=-d.vx/u*p*6}}}switch((this.kind==="cop"||this.kind==="swat")&&e.police.level>0&&!n.dead?(this.state="attack",this.target=n):(this.kind==="cop"||this.kind==="swat")&&this.state==="attack"&&(this.state="wander",this.initPath()),this.state){case"wander":{let d=this.goal.x-this.x,u=this.goal.z-this.z;if(Math.hypot(d,u)<1.2&&this.nextCorner(),s=d,a=u,o=this.walkSpeed,this.kind==="gang"&&this.guard){let f=this.home.x-this.x,g=this.home.z-this.z;Math.hypot(f,g)>4?(s=f,a=g,o=1.5):(s=0,a=0,o=0),c<18&&(n.aiming||this.persistent)&&(this.hostile=!0,this.state="attack",this.target=n)}break}case"idle":s=0,a=0;break;case"flee":{if(this.fleeT-=t,s=this.x-this.fleeX,a=this.z-this.fleeZ,this.blocked){let d=s;s=-a,a=d}o=5.2,this.fleeT<=0&&(this.state="wander",this.initPath());break}case"attack":{let d=this.target;if(!d||d.dead){this.state=(this.kind==="civ","wander"),this.initPath();break}let u=d.vehicle?d.vehicle.x:d.x,f=d.vehicle?d.vehicle.z:d.z,g=u-this.x,x=f-this.z,m=Math.hypot(g,x),p=e.police.level,_=this.kind==="cop"||this.kind==="swat",M=m<60&&i.lineOfSight(this.x,this.y+1.5,this.z,u,(d.y||0)+1.2,f);if(_&&p<=1)m>1.3?(s=g,a=x,o=5.5):(s=0,a=0,this.h=Math.atan2(g,x)),h=m<15;else if(!this.weapon)m>1.2?(s=g,a=x,o=5):(this.h=Math.atan2(g,x),this.punchT<=0&&(this.punchT=.8,this.punchAnim=1,d.vehicle||d.damage(8,this),e.audio&&e.audio.punch(this))),m>50&&(this.state="wander",this.initPath());else{let y=this.weapon==="shotgun"?10:28;if(!M||m>y?(s=g,a=x,o=5.5):m<6?(s=-g,a=-x,o=2):(s=0,a=0),M&&m<y+10&&(h=!0,this.h+=xi(this.h,Math.atan2(g,x))*Math.min(1,t*12),this.fireT-=t,this.fireT<=0)){let P=Le[this.weapon];this.fireT=P.rate*(this.kind==="swat"?2.2:3.5)+st(.1,.6),this.shootAt(d,u,f,m)}}break}}this.blocked=!1,this.move(t,s,a,o);for(let d of e.vehicles){if(Math.abs(d.x-this.x)>6||Math.abs(d.z-this.z)>6)continue;let u=wa(this.x,this.z,this.radius,d.x,d.z,d.h,d.spec.wid/2,d.spec.len/2);if(!u)continue;let f=d.speed;if(f>5&&Math.abs(d.y-this.y)<1.5){this.hitByVehicle(d,f);return}this.x+=u.nx*u.pen,this.z+=u.nz*u.pen}let l=i.groundHeight(this.x,this.z);this.y=l<li?li-.9:l,yn(this.m,t,this.speed,{aim:h,gun:!!this.weapon&&h,punch:this.punchAnim,handsUp:this.surrender>0,twoHanded:this.weapon==="smg"||this.weapon==="shotgun"}),this.syncModel()}shootAt(t,e,i,n){let s=this.game,a=Le[this.weapon],o=kt(.6-n/50,.08,.45),h=s.police.level;(this.kind==="cop"||this.kind==="swat")&&(o*=[1,.6,.7,.85,1,1.1][h]||1),t.vehicle&&(o*=.8),t.speed>5&&(o*=.6),s.difficulty&&(o*=s.difficulty);let c=Math.random()<o,l=this.x+Math.sin(this.h)*.5-Math.cos(this.h)*.3,d=this.z+Math.cos(this.h)*.5+Math.sin(this.h)*.3,u=this.y+1.35,f=c?e:e+st(-2.5,2.5),g=c?i:i+st(-2.5,2.5),x=(t.y||0)+(c?1.1:st(.3,2.5));s.effects.tracer(l,u,d,f,x,g),s.effects.flash(l,u,d),s.audio&&s.audio.gunshot(this.weapon,this),c?t.vehicle?(t.vehicle.damage(a.damage*.8),Math.random()<.25&&t.damage(a.damage*.3,this)):t.damage(a.damage*.35,this):s.effects.impact(f,x,g)}syncModel(){this.m.root.position.set(this.x,this.y,this.z),this.m.root.rotation.y=this.h}remove(){this.m.root.parent&&this.m.root.parent.remove(this.m.root),this.removed=!0}},Fa=class{constructor(t){this.game=t,this.list=[],this.spawnT=0,this.maxCiv=34}[Symbol.iterator](){return this.list[Symbol.iterator]()}get length(){return this.list.length}add(t){return this.list.push(t),t}spawn(t,e,i,n){return this.add(new mc(this.game,t,e,i,n))}putInVehicle(t,e){t.vehicle=e,e.driver=t,t.state="driving";let i=e.spec;e.model.add(t.m.root),t.m.root.position.set(i.wid*.22,-.32+(i.hgt>2?.6:0),i.len*i.cabin[1]+.1),t.m.root.rotation.set(0,0,0)}exitVehicle(t,e){let i=t.vehicle;if(!i)return;i.driver=null,t.vehicle=null,i.model.remove(t.m.root),this.game.scene.add(t.m.root);let n=Math.cos(i.h),s=-Math.sin(i.h);t.x=i.x+n*(i.spec.wid/2+.6),t.z=i.z+s*(i.spec.wid/2+.6),t.y=this.game.world.groundHeight(t.x,t.z),t.h=i.h,t.state="wander",t.initPath(),e&&t.startFlee(this.game.player.x,this.game.player.z,14),t.syncModel()}update(t){let e=this.game,i=e.player,n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z;this.spawnT-=t;let a=0;for(let o of this.list)o.kind==="civ"&&!o.vehicle&&a++;if(this.spawnT<=0&&a<this.maxCiv){this.spawnT=.15;let o=st(0,Math.PI*2),h=st(45,100),c=n+Math.cos(o)*h,l=s+Math.sin(o)*h,d=480,u=80,f=Math.floor((c+d)/u),g=Math.floor((l+d)/u);if(f>=0&&g>=0&&f<Lt&&g<Lt){let x=Ne(f,g),m=Math.floor(st(0,4)),p,_,M=st(.1,.9);m===0?(p=x.x0+2+(x.x1-x.x0-4)*M,_=x.z0+2):m===1?(p=x.x0+2+(x.x1-x.x0-4)*M,_=x.z1-2):m===2?(p=x.x0+2,_=x.z0+2+(x.z1-x.z0-4)*M):(p=x.x1-2,_=x.z0+2+(x.z1-x.z0-4)*M);let y=hr(f,g);if(y!=="industrial"||Ri(.4)){let P=this.spawn("civ",p,_);y==="industrial"&&Ri(.5)&&(P.kind="gang",P.weapon=Ri(.5)?"pistol":null)}}}for(let o=this.list.length-1;o>=0;o--){let h=this.list[o];if(h.removed){this.list.splice(o,1);continue}let c=h.vehicle?h.vehicle.x-n:h.x-n,l=h.vehicle?h.vehicle.z-s:h.z-s,d=c*c+l*l,u=d>160*160;if(!h.persistent&&(u&&!h.vehicle||h.dead&&(h.deadT>40||d>90*90))){h.remove(),this.list.splice(o,1);continue}if(h.vehicle&&h.vehicle.removed){h.remove(),this.list.splice(o,1);continue}d>220*220&&!h.persistent||h.update(t)}}noise(t,e,i,n){for(let s of this.list){if(s.dead)continue;Math.hypot(s.x-t,s.z-e)<i&&s.hearNoise(t,e,n)}}};var tx=new Bt(.5,.25,.3),ex=new Bt(.45,.45,.45),ix=new Bt(.6,.6,.6),nx=(()=>{let r=new Bt(.6,.2,.2),t=new Bt(.2,.6,.2);return[r,t]})(),cr={cash:new Nt({color:"#3ecf5a",emissive:"#0d4a1a"}),ammo:new Nt({color:"#c9a227",emissive:"#3a2a00"}),health:new Nt({color:"#ff3b3b",emissive:"#550000"}),armor:new Nt({color:"#3b7bff",emissive:"#001a55"}),weapon:new Nt({color:"#dddddd",emissive:"#333"}),package:new Nt({color:"#b07a3a",emissive:"#4a2a00"})},Oa=class{constructor(t){this.game=t,this.list=[],this.glowMat=new ye({map:t.world.glowTex,transparent:!0,depthWrite:!1,blending:je,opacity:.6}),this.glowGeo=new hi(1.6,1.6).rotateX(-Math.PI/2)}spawn(t,e,i,n,s={}){let a=this.game,o=new Ee,h;if(t==="health"){h=new Ee;for(let u of nx)h.add(new zt(u,cr.health))}else t==="cash"?h=new zt(tx,cr.cash):t==="package"?h=new zt(ix,cr.package):h=new zt(ex,cr[t]||cr.weapon);h.position.y=.7,o.add(h);let c=new zt(this.glowGeo,this.glowMat);c.position.y=.05,o.add(c);let l=a.world.groundHeight(e,i);o.position.set(e,l,i),a.scene.add(o);let d={type:t,x:e,z:i,y:l,value:n,grp:o,mesh:h,t:st(0,6),life:s.life??(t==="cash"||t==="ammo"?40:1/0),respawn:s.respawn||0,onTake:s.onTake,blip:s.blip};return this.list.push(d),d}update(t){let e=this.game,i=e.player,n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,a=i.vehicle?i.vehicle.y:i.y;for(let o=this.list.length-1;o>=0;o--){let h=this.list[o];if(h.hiddenT>0){h.hiddenT-=t,h.hiddenT<=0&&(h.grp.visible=!0);continue}if(h.t+=t,h.life-=t,h.mesh.rotation.y=h.t*2,h.mesh.position.y=.7+Math.sin(h.t*3)*.12,h.life<=0){e.scene.remove(h.grp),this.list.splice(o,1);continue}let c=i.vehicle?2.8:1.4;!i.dead&&Math.abs(n-h.x)<c&&Math.abs(s-h.z)<c&&Math.abs(a-h.y)<2.5&&this.take(h)&&(h.respawn?(h.hiddenT=h.respawn,h.grp.visible=!1):(e.scene.remove(h.grp),this.list.splice(o,1)))}}take(t){let e=this.game,i=e.player;switch(t.type){case"cash":return e.addMoney(t.value),e.audio.cash(),e.effects.money(t.x,t.y+.8,t.z),!0;case"health":return i.health>=i.maxHealth?!1:(i.health=i.maxHealth,e.audio.pickup(),e.hud.popup("Health restored"),!0);case"armor":return i.armor>=100?!1:(i.armor=100,e.audio.pickup(),e.hud.popup("Body armor"),!0);case"ammo":{let n=t.value,s=Le[n];return i.owned.has(n)?i.giveWeapon(n,Math.ceil(s.ammoPack/3)):i.giveWeapon(n,Math.ceil(s.ammoPack/2)),e.audio.pickup(),e.hud.popup(`${s.name} ammo`),!0}case"weapon":{let n=Le[t.value];return i.giveWeapon(t.value,n.ammoPack),i.weapon==="fist"&&(i.weapon=t.value),e.audio.pickup(),e.hud.popup(`Picked up: ${n.name}`),!0}case"package":return e.audio.passed(),t.onTake&&t.onTake(),!0}return!1}},Ba=class{constructor(t){this.game=t,this.list=[],this.geo=new Ze(1,1,1,24,1,!0).translate(0,.5,0),this.ringGeo=new ma(.85,1,32).rotateX(-Math.PI/2)}add(t,e,i,n={}){let s=this.game,a=n.radius||1.4,o=n.height||2.2,h=new ye({color:i,transparent:!0,opacity:.35,side:ti,depthWrite:!1,blending:je}),c=new zt(this.geo,h);c.scale.set(a,o,a);let l=new zt(this.ringGeo,new ye({color:i,transparent:!0,opacity:.8,depthWrite:!1,side:ti}));l.scale.set(a,1,a),l.position.y=.08;let d=new Ee;d.add(c,l);let u=null;if(n.label){let x=document.createElement("canvas");x.width=128,x.height=128;let m=x.getContext("2d");m.fillStyle="rgba(0,0,0,0.6)",m.beginPath(),m.arc(64,64,56,0,6.3),m.fill(),m.fillStyle=i,m.font="bold 72px sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(n.label,64,68);let p=new Dn(x);p.colorSpace=Oe,u=new la(new nr({map:p,depthTest:!0,transparent:!0})),u.scale.set(1.4,1.4,1),u.position.y=o+1,d.add(u)}let f=n.y??s.world.groundHeight(t,e);d.position.set(t,f,e),s.scene.add(d);let g={x:t,z:e,y:f,r:a,grp:d,mat:h,color:i,opts:n,active:!0,t:0,label:u};return this.list.push(g),g}remove(t){if(!t)return;this.game.scene.remove(t.grp),t.active=!1;let e=this.list.indexOf(t);e>=0&&this.list.splice(e,1)}inside(t,e,i,n=0){return t&&t.active&&Math.hypot(t.x-e,t.z-i)<t.r+n}update(t){for(let e of this.list)e.t+=t,e.mat.opacity=.25+Math.sin(e.t*3)*.1,e.label&&(e.label.position.y=(e.opts.height||2.2)+1+Math.sin(e.t*2)*.15)}};var Ui=class{constructor(t,e){this.game=t,this.mm=e,this.stage="intro",this.lines=[],this.lineT=0,this.markers=[],this.vehicles=[],this.npcs=[],this.pickups=[],this.blipList=[],this.timeLeft=null,this.t=0}say(t){this.lines.push(...t)}get talking(){return this.lines.length>0||this.lineT>0}marker(t,e,i="#ffd34d",n={}){let s=this.game.markers.add(t,e,i,n);return this.markers.push(s),s}removeMarker(t){this.game.markers.remove(t),this.markers=this.markers.filter(e=>e!==t)}vehicle(t,e,i,n,s){let a=new vi(this.game,t,e,i,n,s);return a.persistent=!0,a.mission=this,this.game.vehicles.push(a),this.vehicles.push(a),a}npc(t,e,i,n){let s=this.game.npcs.spawn(t,e,i,n);return s.persistent=!0,this.npcs.push(s),s}objective(t){this.game.hud.objective(t)}get p(){return this.game.player}get pv(){return this.game.player.vehicle}pos(){let t=this.p;return t.vehicle?{x:t.vehicle.x,z:t.vehicle.z}:{x:t.x,z:t.z}}near(t,e,i){let n=this.pos();return Math.hypot(n.x-t,n.z-e)<i}pass(){this.mm.pass(this)}fail(t){this.mm.fail(this,t)}baseUpdate(t){if(this.t+=t,this.lineT>0)this.lineT-=t;else if(this.lines.length){let[e,i,n]=this.lines.shift(),s=n||Math.max(2.5,i.length*.055);this.game.hud.subtitle(i,s,e),this.lineT=s}return this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0)?(this.fail("You ran out of time"),!1):!0}cleanup(){for(let t of this.markers)this.game.markers.remove(t);for(let t of this.vehicles)t.persistent=!1,t.mission=null,t.blip=null;for(let t of this.npcs)t.persistent=!1,t.blip=null;for(let t of this.pickups){this.game.scene.remove(t.grp);let e=this.game.pickups.list.indexOf(t);e>=0&&this.game.pickups.list.splice(e,1)}this.game.hud.timer(null),this.game.hud.objective(""),this.game.hud.counter("")}blips(){return this.blipList}target(){return null}};var Fn=class extends Ui{start(){let t=this.game.world.locations;this.say([["Ines","So you're Marco's cousin. Fresh off the ferry and already broke, huh?"],["Ines","I got a buyer who wants a Furia GT. Red one, parked by the hotels on Coral Beach."],["Ines","Bring it back here in one piece. Scratches come out of your cut."]]);let e=Ne(10,2);this.car=this.vehicle("sports",e.x1-30,e.z0+10,Math.PI/2,"#d4141e"),this.car.locked=!1,this.garage={x:t.ines.rx,z:t.ines.rz},this.stage="steal",this.objective('Steal the <b style="color:#4da3ff">Furia GT</b> from Coral Beach')}update(t){if(this.car.dead)return this.fail("The car was destroyed");if(this.stage==="steal")this.blipList=[{x:this.car.x,z:this.car.z,color:"#4da3ff",size:9,edge:!0}],this.pv===this.car&&(this.stage="return",this.game.police.setLevel(1),this.game.hud.help("The alarm tripped! Lose the cops or just get the car to Ines."),this.objective(`Take the car to <b style="color:#ffd34d">Ines' Garage</b>`),this.dest=this.marker(this.garage.x,this.garage.z,"#ffd34d",{radius:3.5}));else if(this.stage==="return"&&(this.blipList=[{x:this.garage.x,z:this.garage.z,color:"#ffd34d",size:9,edge:!0}],this.pv!==this.car?(this.blipList.push({x:this.car.x,z:this.car.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">Furia GT</b>')):this.objective(`Take the car to <b style="color:#ffd34d">Ines' Garage</b>`),this.pv===this.car&&this.game.markers.inside(this.dest,this.car.x,this.car.z,1)&&this.car.speed<6)){let e=this.car.health/this.car.maxHealth;this.reward=1e3+Math.round(e*1e3),this.game.player.exitVehicle(!0),this.car.locked=!0,this.say([["Ines",e>.8?"Not a scratch. Maybe you are worth something.":"Looks like you drove it through a car wash made of rocks. Still, it runs."]]),this.pass()}}target(){return this.stage==="steal"?{x:this.car.x,z:this.car.z,color:"#4da3ff"}:{...this.garage,color:"#ffd34d"}}};he(Fn,"id","wheels"),he(Fn,"title","Wheels Up"),he(Fn,"giver","ines"),he(Fn,"requires",[]);var On=class extends Ui{start(){this.say([["Ines",'Benny Rocha owes me eight grand and keeps "forgetting".'],["Ines","He hangs out in Northgate Park with a couple of his boys. Remind him."],["Ines","Here, take my old pistol. Try not to shoot yourself."]]),this.p.giveWeapon("pistol",48),this.p.weapon="pistol";let t=Ne(5,0),e=(t.x0+t.x1)/2,i=(t.z0+t.z1)/2;this.benny=this.npc("target",e+6,i+6,{skin:"#d9a77a",hair:"#2a1a10",shirt:"#f5d142",pants:"#2b2b2b",shoes:"#fff"}),this.benny.state="idle",this.benny.weapon="pistol",this.benny.health=140,this.guards=[this.npc("gang",e+3,i+9),this.npc("gang",e+9,i+3)];for(let n of this.guards)n.guard=!0,n.home={x:n.x,z:n.z},n.state="wander";this.car=this.vehicle("muscle",e,t.z1+5,Math.PI/2,"#f5d142"),this.stage="find",this.objective('Find <b style="color:#ff4d4d">Benny</b> in Northgate Park'),this.escapeT=0}update(t){let e=this.benny;if(e.dead)return this.say([["Ines","Benny's not going to forget again. Good work."]]),this.reward=3e3,this.pass();let i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z;this.blipList=[{x:i,z:n,color:"#ff4d4d",size:9,edge:!0}];for(let s of this.guards)s.dead||this.blipList.push({x:s.x,z:s.z,color:"#ff8080",size:5});if(this.stage==="find"){if(this.near(i,n,28)||e.health<140){this.stage="flee",this.say([["Benny","Ines sent you? Tell her she can wait! Boys, handle this!"]]);for(let s of this.guards)s.hostile=!0,s.state="attack",s.target=this.p;e.state="runToCar",this.objective('Take out <b style="color:#ff4d4d">Benny</b>')}}else if(this.stage==="flee"){if(!e.vehicle&&e.state==="runToCar"&&!this.car.dead&&this.car.driver==null){let a=this.car.x-e.x,o=this.car.z-e.z;e.state="idle",e.move(t,a,o,5.5),e.state="runToCar",Math.hypot(a,o)<3&&(this.game.npcs.putInVehicle(e,this.car),new yi(this.game,this.car,{mode:"flee",speedF:.75,target:()=>this.pos()}),this.game.hud.help("He's getting away! Wreck his car or shoot him out of it."))}else!e.vehicle&&e.state==="runToCar"&&(e.state="attack",e.hostile=!0,e.target=this.p);if(e.vehicle&&(e.vehicle.health<e.vehicle.maxHealth*.4||e.vehicle.sinking)&&(this.game.npcs.exitVehicle(e,!1),e.state="attack",e.hostile=!0,e.target=this.p),Math.hypot(i-this.pos().x,n-this.pos().z)>320){if(this.escapeT+=t,this.game.hud.help("Benny is getting away!",1),this.escapeT>8)return this.fail("Benny got away")}else this.escapeT=0}}target(){let t=this.benny;return{x:t.vehicle?t.vehicle.x:t.x,z:t.vehicle?t.vehicle.z:t.z,color:"#ff4d4d"}}};he(On,"id","collections"),he(On,"title","Collections"),he(On,"giver","ines"),he(On,"requires",["wheels"]);var Bn=class extends Ui{start(){let t=this.game.world.locations;this.say([["Dex","Ines says you can drive. Let's find out."],["Dex","Van's out front. Package goes up to the old observatory, far north-west corner of the island."],["Dex","Cops are already watching this place. Don't you dare lead them to the drop."]]),this.van=this.vehicle("van",t.dex.rx,t.dex.rz+10,0,"#e8e8e8"),this.drop={x:At(0)+2,z:At(0)-22},this.stage="getin",this.objective('Get in the <b style="color:#4da3ff">van</b>')}update(t){if(this.van.dead)return this.fail("The van was destroyed");if(this.stage==="getin")this.blipList=[{x:this.van.x,z:this.van.z,color:"#4da3ff",size:9,edge:!0}],this.pv===this.van&&(this.stage="drive",this.game.police.setLevel(2),this.timeLeft=240,this.dest=this.marker(this.drop.x,this.drop.z,"#ffd34d",{radius:4}),this.game.hud.help("Police are on you! Lose your wanted level before reaching the drop."));else if(this.stage==="drive"){let e=this.game.police.level>0;if(this.blipList=[{x:this.drop.x,z:this.drop.z,color:"#ffd34d",size:9,edge:!0}],this.pv!==this.van?(this.blipList.push({x:this.van.x,z:this.van.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">van</b>')):this.objective(e?'<b style="color:#ff6060">Lose the cops</b>, then go to the <b style="color:#ffd34d">drop</b>':'Deliver the package to the <b style="color:#ffd34d">drop</b>'),this.pv===this.van&&this.game.markers.inside(this.dest,this.van.x,this.van.z,1.5)){if(e){this.game.hud.help("Not with the cops on your tail!",2);return}this.van.speed<6&&(this.reward=4e3+Math.max(0,Math.round(this.timeLeft*5)),this.say([["Dex","Clean drop. You're hired."]]),this.pass())}}}target(){return this.stage==="getin"?{x:this.van.x,z:this.van.z,color:"#4da3ff"}:{...this.drop,color:"#ffd34d"}}};he(Bn,"id","package"),he(Bn,"title","Hot Package"),he(Bn,"giver","dex"),he(Bn,"requires",["wheels"]);var Hn=class extends Ui{start(){this.say([["Dex","Rich kids run a street race through downtown on the weekends."],["Dex","I put your name down. Win, and the purse is yours. I brought you something fast."]]);let t=[[4,3],[8,3],[8,6],[10,6],[10,9],[6,9],[6,7],[3,7],[3,4],[4,3]];this.cps=t.map(([n,s])=>({x:At(n),z:At(s)}));let e=At(4)-60,i=At(3);this.startPos={x:e,z:i},this.stage="goto",this.startMarker=this.marker(e,i+2,"#ffd34d",{radius:5}),this.myCar=this.vehicle("sports",e-30,i+5,Math.PI/2,"#20e3ff"),this.objective('Go to the <b style="color:#ffd34d">race start</b>')}setupRace(){let t=this.game;this.removeMarker(this.startMarker);let e=this.pv;e.x=this.startPos.x,e.z=this.startPos.z+2.5,e.h=Math.PI/2,e.vx=e.vz=0,e.spin=0,this.racers=[],[["sports","#ff2e88"],["muscle","#ffe03a"],["sports","#9d4dff"]].forEach(([n,s],a)=>{let o=[-2.5,2.5,-2.5][a],h=a===2||a===1?-8:0,c=this.vehicle(n,this.startPos.x+h,this.startPos.z+o-0,Math.PI/2,s);a===0&&(c.z=this.startPos.z-2.5),c.health=c.maxHealth=c.maxHealth*2;let l=this.npc("civ",c.x,c.z);l.health=400,t.npcs.putInVehicle(l,c);let d={v:c,cp:0,done:!1};new yi(t,c,{mode:"goto",speedF:[.86,.82,.8][a],avoid:!1,target:()=>this.cps[Math.min(d.cp,this.cps.length-1)]}),c.ai.frozen=!0,this.racers.push(d)}),this.myCp=0,this.count=4,this.stage="countdown",this.objective("Get ready...")}update(t){let e=this.game;if(this.stage==="goto"){if(this.blipList=[{x:this.startPos.x,z:this.startPos.z,color:"#ffd34d",size:9,edge:!0}],this.myCar.dead||this.blipList.push({x:this.myCar.x,z:this.myCar.z,color:"#4da3ff",size:7}),this.pv&&this.game.markers.inside(this.startMarker,this.pv.x,this.pv.z,2)){if(this.pv.spec.maxSpeed<50){e.hud.help("You need something faster. Grab the car Dex left nearby.",2);return}this.setupRace()}else this.pv?this.objective('Go to the <b style="color:#ffd34d">race start</b>'):this.objective('Get a fast car and go to the <b style="color:#ffd34d">race start</b>');return}if(this.stage==="countdown"){let i=Math.ceil(this.count);this.count-=t;let n=Math.ceil(this.count);this.pv&&(this.pv.vx=this.pv.vz=0);for(let s of this.racers)s.v.ctl.throttle=0,s.v.vx=s.v.vz=0;if(n!==i&&n>0&&n<4&&(e.hud.msg(String(n),"",.9,"#fff"),e.audio.beep()),this.count<=0){e.hud.msg("GO!","",1,"#3dff8a"),e.audio.checkpoint(),this.stage="race";for(let s of this.racers)s.v.ai.frozen=!1;this.cpMarker=this.marker(this.cps[0].x,this.cps[0].z,"#ffd34d",{radius:8,height:4}),this.raceT=0}return}if(this.stage==="race"){if(this.raceT+=t,!this.pv||this.pv.dead){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in a car!",1),this.offT>15)return this.fail("You abandoned the race")}else this.offT=0;for(let h of this.racers){if(h.done||h.v.dead)continue;let c=this.cps[h.cp];Math.hypot(h.v.x-c.x,h.v.z-c.z)<14&&(h.cp++,h.cp>=this.cps.length&&(h.done=!0,h.finishT=this.raceT,h.v.ai.frozen=!0))}let i=this.cps[this.myCp],n=this.pos();if(Math.hypot(n.x-i.x,n.z-i.z)<10){if(this.myCp++,e.audio.checkpoint(),this.removeMarker(this.cpMarker),this.myCp>=this.cps.length){let c=this.racers.filter(l=>l.done).length;return c===0?(this.reward=5e3,e.hud.subtitle("First place! The purse is yours.",3),this.pass()):this.fail(`You finished ${["1st","2nd","3rd","4th"][c]}`)}let h=this.cps[this.myCp];this.cpMarker=this.marker(h.x,h.z,"#ffd34d",{radius:8,height:4})}let s=this.myCp*1e4-Math.hypot(n.x-i.x,n.z-i.z),a=1;for(let h of this.racers){let c=this.cps[Math.min(h.cp,this.cps.length-1)];(h.done?1e9:h.cp*1e4-Math.hypot(h.v.x-c.x,h.v.z-c.z))>s&&a++}e.hud.counter(`POS <b>${a}/4</b> &nbsp; CP <b>${this.myCp}/${this.cps.length}</b>`),this.objective("Win the race!"),this.blipList=[{x:i.x,z:i.z,color:"#ffd34d",size:9,edge:!0}];let o=this.cps[this.myCp+1];o&&this.blipList.push({x:o.x,z:o.z,color:"#ffd34d",size:5});for(let h of this.racers)this.blipList.push({x:h.v.x,z:h.v.z,color:"#4da3ff",size:6})}}target(){return this.stage==="goto"?{...this.startPos,color:"#ffd34d"}:this.stage==="race"?{...this.cps[this.myCp],color:"#ffd34d"}:null}};he(Hn,"id","race"),he(Hn,"title","Street Race"),he(Hn,"giver","dex"),he(Hn,"requires",["package"]);var Vn=class extends Ui{start(){this.say([["Dex","The Red Tide crew jacked one of my trucks. It's sitting in their container yard down south."],["Dex","Get it back and drive it to Ines. Take this, you'll need more than a pistol."]]),this.p.giveWeapon("smg",150),this.p.weapon="smg";let t=Ne(11,11),e=(t.x0+t.x1)/2,i=t.z1+5;this.truck=this.vehicle("truck",e,i,Math.PI/2,"#3d6b9b"),this.gang=[];for(let n=0;n<7;n++){let s=this.npc("gang",e-14+n*4.5+st(-1,1),i+(n%2?-4:4));s.guard=!0,s.home={x:s.x,z:s.z},s.weapon=n%3===0?"smg":"pistol",s.state="wander",this.gang.push(s)}this.stage="yard",this.objective('Steal the <b style="color:#4da3ff">truck</b> from the Red Tide yard'),this.L=this.game.world.locations}update(t){let e=this.game;if(this.truck.dead)return this.fail("The truck was destroyed");let i=this.gang.filter(n=>!n.dead);if(this.blipList=i.map(n=>({x:n.x,z:n.z,color:"#ff4d4d",size:5})),this.stage==="yard"){if(this.blipList.push({x:this.truck.x,z:this.truck.z,color:"#4da3ff",size:9,edge:!0}),this.near(this.truck.x,this.truck.z,35))for(let n of i)n.hostile=!0,n.state!=="attack"&&(n.state="attack",n.target=this.p);if(this.pv===this.truck){this.stage="deliver",this.dest=this.marker(this.L.ines.rx,this.L.ines.rz,"#ffd34d",{radius:4.5}),this.say([["Dex","They'll come after you. Keep moving!"]]);for(let n=0;n<2;n++){let s=this.vehicle(Re(["muscle","suv"]),At(10)+6,At(9+n)+20,0,"#8e0e22"),a=this.npc("gang",s.x,s.z);a.weapon="smg",e.npcs.putInVehicle(a,s),new yi(e,s,{mode:"chase",ram:!0,speedF:.8,target:()=>{let o=this.game.player.vehicle;return o?{x:o.x,z:o.z,vx:o.vx,vz:o.vz,veh:!0}:{x:this.p.x,z:this.p.z}}}),s.gangChaser=!0}}}else if(this.stage==="deliver"){this.blipList.push({x:this.L.ines.rx,z:this.L.ines.rz,color:"#ffd34d",size:9,edge:!0});for(let n of this.vehicles)if(n.gangChaser&&!n.dead&&(this.blipList.push({x:n.x,z:n.z,color:"#ff4d4d",size:7}),n.driver&&n.driver.npc&&!this.pv&&Math.hypot(n.x-this.p.x,n.z-this.p.z)<20&&n.speed<5)){let s=n.driver;e.npcs.exitVehicle(s,!1),s.hostile=!0,s.state="attack",s.target=this.p}this.pv!==this.truck?(this.blipList.push({x:this.truck.x,z:this.truck.z,color:"#4da3ff",size:9,edge:!0}),this.objective('Get back in the <b style="color:#4da3ff">truck</b>')):this.objective(`Deliver the truck to <b style="color:#ffd34d">Ines' Garage</b>`),this.pv===this.truck&&e.markers.inside(this.dest,this.truck.x,this.truck.z,2)&&this.truck.speed<6&&(this.reward=7e3,this.say([["Ines","Dex's truck, in my garage? You two are getting along. Good."]]),this.pass())}}target(){return this.stage==="yard"?{x:this.truck.x,z:this.truck.z,color:"#4da3ff"}:{x:this.L.ines.rx,z:this.L.ines.rz,color:"#ffd34d"}}};he(Vn,"id","docks"),he(Vn,"title","Red Tide"),he(Vn,"giver","dex"),he(Vn,"requires",["package"]);var Gn=class extends Ui{start(){this.say([["Ines","This is the big one. Every night an armored truck moves casino money across downtown."],["Ines","We hit it, we split it, and you're on a boat out of Port Solano before sunrise."],["Ines","There's a rocket launcher in the trunk. Strongbox trucks don't stop for anything else."]]),this.p.giveWeapon("rpg",4);let t=this.game;this.truck=this.vehicle("armored",At(6)-6,At(4)+20,0,"#4a5560");let e=this.npc("swat",this.truck.x,this.truck.z);t.npcs.putInVehicle(e,this.truck);let i=[[6,8],[9,8],[9,3],[3,3],[3,8],[6,8]];this.route=i.map(([s,a])=>({x:At(s),z:At(a)})),this.ri=0,new yi(t,this.truck,{mode:"goto",speedF:.55,avoid:!0,target:()=>this.route[this.ri%this.route.length]}),this.escort=this.vehicle("police",this.truck.x,this.truck.z-14,0);let n=this.npc("cop",this.escort.x,this.escort.z);t.npcs.putInVehicle(n,this.escort),new yi(t,this.escort,{mode:"chase",speedF:.6,target:()=>({x:this.truck.x,z:this.truck.z,vx:this.truck.vx,vz:this.truck.vz})}),this.stage="hit",this.objective('Stop the <b style="color:#ff4d4d">armored truck</b>'),this.boat={x:628,z:420}}update(t){let e=this.game;if(this.stage==="hit"){let i=this.truck;if(Math.hypot(i.x-this.route[this.ri%this.route.length].x,i.z-this.route[this.ri%this.route.length].z)<12&&this.ri++,this.blipList=[{x:i.x,z:i.z,color:"#ff4d4d",size:10,edge:!0}],i.health<i.maxHealth*.45||i.dead){if(i.driver&&i.driver.npc){let a=i.driver;e.npcs.exitVehicle(a,!1),a.state="attack",a.target=this.p}i.ai=null,i.ctl.throttle=0,i.ctl.handbrake=1,this.stage="loot",e.hud.help("The truck doors are open. Grab the cash!");let n=i.x-Math.sin(i.h)*5,s=i.z-Math.cos(i.h)*5;this.cash=e.pickups.spawn("package",n,s,0,{onTake:()=>{this.looted=!0}}),this.pickups.push(this.cash),this.cashPos={x:n,z:s},this.objective('Grab the <b style="color:#3dff8a">cash</b>'),e.police.setLevel(3)}}else this.stage==="loot"?(this.blipList=[{x:this.cashPos.x,z:this.cashPos.z,color:"#3dff8a",size:9,edge:!0}],this.looted&&(this.pickups=[],e.police.setLevel(4),this.stage="escape",this.say([["Ines","That's the whole city coming for you now. Get to the boat at the end of the south pier!"]]),this.dest=this.marker(this.boat.x,this.boat.z,"#3dff8a",{radius:4,y:.4}),this.boatModel=this.game.makeBoat(this.boat.x+10,this.boat.z))):this.stage==="escape"&&(this.objective('Escape to the <b style="color:#3dff8a">boat</b> at the south pier'),this.blipList=[{x:this.boat.x,z:this.boat.z,color:"#3dff8a",size:10,edge:!0}],this.near(this.boat.x,this.boat.z,5)&&(this.reward=5e4,e.police.clear(),this.pass(),e.finale()))}target(){return this.stage==="hit"?{x:this.truck.x,z:this.truck.z,color:"#ff4d4d"}:this.stage==="loot"?{...this.cashPos,color:"#3dff8a"}:{...this.boat,color:"#3dff8a"}}};he(Gn,"id","finale"),he(Gn,"title","Solano Heat"),he(Gn,"giver","ines"),he(Gn,"requires",["collections","race","docks"]);var Ls=class extends Ui{start(){this.fares=0,this.earned=0,this.newFare(),this.game.hud.help("Pick up the passenger, then drive them to their stop. Press <b>T</b> to quit.")}newFare(){let t=this.game,e=this.pos(),i,n;for(let s=0;s<30;s++){let a=Math.floor(st(0,12)),o=Math.floor(st(0,12)),h=Ne(a,o);i=(h.x0+h.x1)/2,n=h.z1-2;let c=Math.hypot(i-e.x,n-e.z);if(c>80&&c<260)break}this.ped=this.npc("civ",i,n),this.ped.state="idle",this.pickupPos={x:i,z:n+6},this.stage="pickup",this.objective('Pick up the <b style="color:#4da3ff">passenger</b>')}update(t){let e=this.game,i=this.pv;if(!i||i.type!=="taxi"){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in your taxi!",1),this.offT>12)return this.end()}else this.offT=0;if(e.input.hit("KeyT"))return this.end();if(this.stage==="pickup"){if(this.ped.dead)return this.cleanupPed(),this.newFare();if(this.blipList=[{x:this.ped.x,z:this.ped.z,color:"#4da3ff",size:9,edge:!0}],i&&Math.hypot(i.x-this.ped.x,i.z-this.ped.z)<9&&i.speed<2.5){this.ped.remove();let n=this.pos(),s,a;for(let h=0;h<30;h++){let c=Math.floor(st(0,12)),l=Math.floor(st(0,12));s=At(c)+6,a=At(l)+40;let d=Math.hypot(s-n.x,a-n.z);if(d>200&&d<600)break}this.dropPos={x:s,z:a};let o=Math.hypot(s-n.x,a-n.z);this.fareValue=Math.round(60+o*.9),this.timeLeft=25+o/11,this.dest=this.marker(s,a,"#ffd34d",{radius:4}),this.stage="drop",e.hud.subtitle(Re(["Take me downtown, and step on it.","Coral Beach please. I have a reservation.","Just drive. Fast.","The meter better be honest, pal.","Follow that... no, just go."]),3,"Passenger")}}else if(this.stage==="drop"&&(this.blipList=[{x:this.dropPos.x,z:this.dropPos.z,color:"#ffd34d",size:9,edge:!0}],this.objective(`Drive the passenger to the <b style="color:#ffd34d">destination</b> &nbsp; fare ${Ce(this.fareValue)}`),i&&e.markers.inside(this.dest,i.x,i.z,1.5)&&i.speed<4)){let n=Math.round(Math.max(0,this.timeLeft)*4);e.addMoney(this.fareValue+n),e.audio.cash(),this.fares++,this.earned+=this.fareValue+n,e.hud.popup(`Fare ${Ce(this.fareValue)} + tip ${Ce(n)}`),this.removeMarker(this.dest),this.timeLeft=null,e.hud.timer(null),e.hud.counter(`FARES <b>${this.fares}</b> &nbsp; EARNED <b>${Ce(this.earned)}</b>`),this.fares%5===0&&(e.addMoney(500),e.hud.msg("5 FARES IN A ROW","+$500 bonus",2.5)),this.newFare()}}baseUpdate(t){return this.t+=t,this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0&&(this.game.hud.help("The passenger got out. Too slow!",3),this.removeMarker(this.dest),this.timeLeft=null,this.game.hud.timer(null),this.newFare())),!0}cleanupPed(){this.ped&&!this.ped.removed&&(this.ped.persistent=!1)}end(){this.game.hud.msg("TAXI SHIFT OVER",`${this.fares} fares, ${Ce(this.earned)}`,3,"#ffd34d"),this.mm.endSide(this)}target(){return this.stage==="pickup"?{x:this.ped.x,z:this.ped.z,color:"#4da3ff"}:this.dropPos?{...this.dropPos,color:"#ffd34d"}:null}};he(Ls,"id","taxi"),he(Ls,"title","Taxi Driver"),he(Ls,"side",!0);var Ds=class extends Ui{start(){this.level=0,this.earned=0,this.game.hud.help("Take down the suspects before they escape. Press <b>T</b> to quit."),this.next()}next(){let t=this.game;this.level++;let e=this.pos(),i=0,n=0;for(let o=0;o<40;o++){let h=Math.floor(st(0,13)),c=Math.floor(st(0,13));i=At(h),n=At(c);let l=Math.hypot(i-e.x,n-e.z);if(l>120&&l<260)break}this.car=this.vehicle(Re(["muscle","sedan","suv","sports"]),i,n,st(0,6.28),"#2b2b2b"),this.crooks=[];let s=Math.min(3,1+Math.floor(this.level/2)),a=this.npc("gang",i,n);a.weapon="pistol",t.npcs.putInVehicle(a,this.car),this.crooks.push(a),this.extra=s-1,new yi(t,this.car,{mode:"flee",speedF:.65+Math.min(.25,this.level*.03),target:()=>this.pos()}),this.timeLeft=120,this.bailed=!1,this.objective(`Level ${this.level}: take down the <b style="color:#ff4d4d">suspects</b>`)}update(t){let e=this.game,i=this.pv;if(e.input.hit("KeyT"))return this.end();if(!i||i.type!=="police"){if(this.offT=(this.offT||0)+t,e.hud.help("Get back in a police car!",1),this.offT>15)return this.end()}else this.offT=0;if(!this.bailed&&(this.car.health<this.car.maxHealth*.35||this.car.sinking||this.car.dead)){this.bailed=!0;for(let s=0;s<this.extra;s++){let a=this.npc("gang",this.car.x-Math.cos(this.car.h)*2,this.car.z+Math.sin(this.car.h)*2+s);a.weapon="smg",this.crooks.push(a)}for(let s of this.crooks)s.vehicle&&e.npcs.exitVehicle(s,!1),s.hostile=!0,s.state="attack",s.target=this.p}let n=this.crooks.filter(s=>!s.dead);if(this.blipList=this.bailed?n.map(s=>({x:s.x,z:s.z,color:"#ff4d4d",size:7,edge:!0})):[{x:this.car.x,z:this.car.z,color:"#ff4d4d",size:9,edge:!0}],!n.length){let s=250*this.level;e.addMoney(s),e.audio.cash(),this.earned+=s,e.hud.popup(`Suspects down +${Ce(s)}`),e.hud.counter(`VIGILANTE LVL <b>${this.level}</b> &nbsp; EARNED <b>${Ce(this.earned)}</b>`);for(let a of this.vehicles)a.persistent=!1;for(let a of this.crooks)a.persistent=!1;this.vehicles=[],this.npcs=[],this.next();return}if(!this.bailed&&Math.hypot(this.car.x-this.pos().x,this.car.z-this.pos().z)>420)return this.escape()}baseUpdate(t){return this.t+=t,this.timeLeft!=null&&(this.timeLeft-=t,this.game.hud.timer(this.timeLeft),this.timeLeft<=0)?(this.escape(),!1):!0}escape(){this.game.hud.help("The suspects got away.",3),this.end()}end(){this.game.hud.msg("VIGILANTE OVER",`Reached level ${this.level}, earned ${Ce(this.earned)}`,3,"#4d8dff"),this.mm.endSide(this)}target(){let t=this.bailed?this.crooks.find(e=>!e.dead):null;return t?{x:t.x,z:t.z,color:"#ff4d4d"}:{x:this.car.x,z:this.car.z,color:"#ff4d4d"}}};he(Ds,"id","vigilante"),he(Ds,"title","Vigilante"),he(Ds,"side",!0);var Ha=[Fn,On,Bn,Hn,Vn,Gn],Va=class{constructor(t){this.game=t,this.active=null,this.completed=new Set,this.giverMarkers={},this.cooldown=0}available(t){return Ha.filter(e=>e.giver===t&&!this.completed.has(e.id)&&e.requires.every(i=>this.completed.has(i)))}refreshGivers(){let t=this.game.world.locations;for(let e of["ines","dex"]){let i=!this.active&&this.available(e).length>0;i&&!this.giverMarkers[e]?this.giverMarkers[e]=this.game.markers.add(t[e].x,t[e].z,"#ffb000",{label:e==="ines"?"I":"D",radius:1.3}):!i&&this.giverMarkers[e]&&(this.game.markers.remove(this.giverMarkers[e]),this.giverMarkers[e]=null)}}start(t){let e=this.game,i=new t(e,this);i.id=t.id,i.title=t.title,i.side=!!t.side,this.active=i,this.refreshGivers(),i.side||e.hud.msg(t.title.toUpperCase(),"",3,"#fff"),i.start()}pass(t){let e=this.game,i=t.reward||0;this.completed.add(t.id),e.addMoney(i),e.audio.passed(),e.hud.msg("JOB COMPLETE",`${Ce(i)}`,4,"#ffd34d"),e.stats.missions=this.completed.size,this.finish(t),e.save(),setTimeout(()=>{let n=Ha.filter(s=>!this.completed.has(s.id)&&s.requires.every(a=>this.completed.has(a)));n.length&&e.hud.help(`New job${n.length>1?"s":""} available: ${n.map(s=>`<b>${s.title}</b> (${s.giver==="ines"?"Ines":"Dex"})`).join(", ")}`,7)},5e3)}fail(t,e){let i=this.game;i.audio.failed(),i.hud.msg("JOB FAILED",e||"",4,"#ff4d4d"),this.finish(t)}endSide(t){this.finish(t)}finish(t){let e=t.lines;if(t.cleanup(),this.active=null,this.cooldown=4,this.refreshGivers(),e&&e.length){let i=0;for(let[n,s]of e)setTimeout(()=>this.game.hud.subtitle(s,3.5,n),i),i+=3600}}abort(t){this.active&&(this.active.side?this.endSide(this.active):this.fail(this.active,t))}update(t){let e=this.game,i=e.player;if(this.cooldown-=t,this.active){this.active.baseUpdate(t)!==!1&&this.active&&this.active.update(t);return}if(!(this.cooldown>0||i.dead)){for(let n of["ines","dex"]){let s=this.giverMarkers[n];if(s&&!i.vehicle&&e.markers.inside(s,i.x,i.z)){if(e.police.level>0){e.hud.help("Lose your wanted level first.",2);continue}let a=this.available(n)[0];a&&this.start(a);return}}i.vehicle&&i.vehicle.type==="taxi"&&e.input.hit("KeyT")&&this.start(Ls),i.vehicle&&i.vehicle.type==="police"&&e.input.hit("KeyT")&&(e.police.level>0?e.hud.help("Lose your wanted level first.",2):this.start(Ds))}}target(){return this.active?this.active.target():null}blips(){return this.active?this.active.blips():[]}};var Ga=class{constructor(t){this.game=t,this.m=ka({skin:"#b97a50",hair:"#1a120d",shirt:"#f2f2f2",pants:"#34507a",shoes:"#eeeeee",sleeves:"#b97a50"}),t.scene.add(this.m.root),this.x=0,this.z=0,this.y=.15,this.h=0,this.vx=0,this.vz=0,this.vy=0,this.health=100,this.maxHealth=100,this.armor=0,this.dead=!1,this.deathT=0,this.vehicle=null,this.owned=new Set(["fist"]),this.ammo={},this.clip={},this.weapon="fist",this.fireT=0,this.reloadT=0,this.aiming=!1,this.speed=0,this.grounded=!0,this.swimming=!1,this.punchAnim=0,this.knocked=0,this.enterT=0,this.enterTarget=null,this.lastShot={x:0,z:0,t:-99},this.stamina=1,this.radius=.35,this.player=!0}giveWeapon(t,e){this.owned.add(t),this.ammo[t]=(this.ammo[t]||0)+e,this.clip[t]==null&&(this.clip[t]=0),this.autoReload(t)}autoReload(t){let e=Le[t];if(!e.clip)return;let i=e.clip-this.clip[t],n=Math.min(i,this.ammo[t]||0);this.clip[t]+=n,this.ammo[t]-=n}totalAmmo(t){return(this.ammo[t]||0)+(this.clip[t]||0)}cycleWeapon(t){let e=lc.filter(n=>this.owned.has(n)&&(n==="fist"||this.totalAmmo(n)>0)),i=e.indexOf(this.weapon);i=(i+t+e.length)%e.length,this.weapon=e[i],this.reloadT=0,this.game.hud.weaponChanged()}lastShotNear(t,e,i){return this.game.time-this.lastShot.t<3&&Math.hypot(this.lastShot.x-t,this.lastShot.z-e)<i}damage(t,e){if(!(this.dead||this.game.godMode)){if(this.armor>0){let i=Math.min(this.armor,t*.75);this.armor-=i,t-=i}this.health-=t,this.game.hud.flashDamage(),e&&e.x!=null&&this.game.hud.damageFrom(e.x,e.z),this.health<=0&&(this.health=0,this.game.playerDied("wasted"))}}get aimDir(){return this.game.rig.dir}update(t,e){let i=this.game;if(this.dead){this.deathT+=t,this.vehicle&&this.exitVehicle(!0),yn(this.m,t,0,{dead:!0}),this.syncModel();return}this.fireT-=t,this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0&&this.autoReload(this.weapon)),e.wheel&&this.cycleWeapon(e.wheel>0?1:-1),e.hit("KeyE")&&this.cycleWeapon(1),e.hit("KeyQ")&&this.cycleWeapon(-1);for(let n=1;n<=7;n++)if(e.hit("Digit"+n)){let s=lc[n-1];this.owned.has(s)&&(s==="fist"||this.totalAmmo(s)>0)&&(this.weapon=s,this.reloadT=0,i.hud.weaponChanged())}e.hit("KeyR")&&!this.vehicle&&this.reload(),this.vehicle?this.updateVehicle(t,e):this.updateOnFoot(t,e)}reload(){let t=Le[this.weapon];!t.clip||this.reloadT>0||this.clip[this.weapon]>=t.clip||!(this.ammo[this.weapon]>0)||(this.reloadT=t.reload,this.game.audio.reload())}findEnterableVehicle(){let t=null,e=4.5;for(let i of this.game.vehicles){if(i.dead||i.removed||i.locked)continue;let n=Math.hypot(i.x-this.x,i.z-this.z)-i.spec.len*.3;n<e&&Math.abs(i.y-this.y)<2&&(e=n,t=i)}return t}enterVehicle(t){let e=this.game;if(t.driver&&t.driver.npc){let n=t.driver;e.npcs.exitVehicle(n,!0),e.audio.punch(this),n.kind==="cop"||t.type==="police"?e.police.crime("copcar",t.x,t.z):e.police.crime("carjack",t.x,t.z),n.brawler&&(n.state="attack",n.target=this)}else t.type==="police"&&e.police.crime("stealcop",t.x,t.z);this.vehicle=t,t.driver="player",t.ai&&(t.ai=null);let i=t.spec;t.model.add(this.m.root),this.m.root.position.set(i.wid*.22,-.32+(i.hgt>2?.6:0),i.len*i.cabin[1]+.1),this.m.root.rotation.set(0,0,0),yn(this.m,.016,0,{seated:!0}),this.aiming=!1,e.hud.vehicleName(i.name),e.audio.enterCar(),e.onEnterVehicle&&e.onEnterVehicle(t),e.rig&&(e.rig.idle=2)}exitVehicle(t=!1){let e=this.vehicle;if(!e)return;let i=this.game,n=e.speed>12;e.driver=null,e.ctl.throttle=0,e.ctl.steer=0,e.ctl.handbrake=n?0:1,e.model.remove(this.m.root),i.scene.add(this.m.root),this.vehicle=null;let s=Math.cos(e.h),a=-Math.sin(e.h),o=1,h=e.spec.wid/2+.7,c=d=>{let u=e.x+s*h*d,f=e.z+a*h*d;return i.world.query(u,f,.4).every(g=>!Qi(u,f,.4,g)||g.maxY<e.y+.5)?{x:u,z:f}:null},l=c(1)||(o=-1,c(-1))||{x:e.x,z:e.z};l||(l={x:e.x,z:e.z}),this.x=l.x,this.z=l.z,this.y=Math.max(e.y,i.world.groundHeight(this.x,this.z)),this.h=e.h,this.vx=n?e.vx*.5:0,this.vz=n?e.vz*.5:0,this.vy=0,n&&!t&&(this.knocked=1,this.damage(Math.min(30,e.speed*.8))),i.onExitVehicle&&i.onExitVehicle(e)}updateVehicle(t,e){let i=this.vehicle,n=this.game;if(i.dead&&i.exploded){this.exitVehicle(!0);return}if(i.sinking>1.2){this.exitVehicle(!0);return}let s=e.axisY();if(i.ctl.throttle=s,i.ctl.steer=-e.axisX(),i.ctl.handbrake=e.down("Space")?1:0,e.hit("KeyH")&&n.audio.horn(i),e.hit("KeyR")&&n.audio.nextStation(),e.hit("KeyF")&&i.speed<30){this.exitVehicle();return}i.type==="police"&&e.hit("KeyG")&&(i.sirenOn=!i.sirenOn),this.x=i.x,this.z=i.z,this.y=i.y,this.speed=i.speed;let a=Le[this.weapon];this.aiming=e.aim()&&!a.melee&&!a.thrown&&this.weapon!=="rpg",this.aiming&&e.fire()&&this.tryFire(e)}updateOnFoot(t,e){let i=this.game,n=i.world;if(e.hit("KeyF")){let T=this.findEnterableVehicle();if(T){this.enterVehicle(T);return}}let s=Le[this.weapon];this.aiming=!this.swimming&&e.aim()&&!s.melee;let a=e.axisX(),o=e.axisY(),h=i.rig.yaw,c=Math.sin(h),l=Math.cos(h),d=-Math.cos(h),u=Math.sin(h),f=c*o+d*a,g=l*o+u*a,x=Math.hypot(f,g);x>1&&(f/=x,g/=x);let m=(e.down("ShiftLeft")||e.down("ShiftRight")||e.joy.run)&&this.stamina>.05,p=this.swimming?2.6:this.aiming?2.4:m?7.8:4.6;m&&x>.1&&!this.swimming?this.stamina=Math.max(0,this.stamina-t*.12):this.stamina=Math.min(1,this.stamina+t*.2),this.knocked>0&&(this.knocked-=t,p=0);let _=f*p,M=g*p,y=this.grounded||this.swimming?12:2;this.vx+=(_-this.vx)*Math.min(1,t*y),this.vz+=(M-this.vz)*Math.min(1,t*y),this.aiming||e.fire()&&!s.melee?this.h+=xi(this.h,h)*Math.min(1,t*18):x>.1&&(this.h+=xi(this.h,Math.atan2(f,g))*Math.min(1,t*12)),e.hit("Space")&&this.grounded&&!this.swimming&&(this.vy=6.2,this.grounded=!1),this.vy-=20*t,this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t;for(let T of n.query(this.x,this.z,1)){if(T.maxY<this.y+.3){this.x>T.minX-.2&&this.x<T.maxX+.2&&this.z>T.minZ-.2&&this.z<T.maxZ+.2&&this.y<T.maxY+.05&&this.vy<=0&&(this.y=T.maxY,this.vy=0,this.grounded=!0,this.standingOn=T);continue}let C=Qi(this.x,this.z,this.radius,T);if(C){if(T.type==="container"&&T.maxY-this.y<1.2&&this.vy>0)continue;this.x+=C.nx*C.pen,this.z+=C.nz*C.pen}}for(let T of i.vehicles){if(Math.abs(T.x-this.x)>6||Math.abs(T.z-this.z)>6)continue;let C=wa(this.x,this.z,this.radius,T.x,T.z,T.h,T.spec.wid/2,T.spec.len/2);if(!C)continue;let S=T.y+T.spec.hgt;if(this.y>S-.4){this.vy<=0&&(this.y=S,this.vy=0,this.grounded=!0,this.x+=T.vx*t,this.z+=T.vz*t);continue}let v=T.speed;v>6&&T.driver!==null&&this.knocked<=0&&(this.damage(v*2.5,T.driver==="player"?null:T.driver),this.vx=T.vx*.8,this.vz=T.vz*.8,this.vy=3+v*.15,this.knocked=1.2,i.audio.thud(this)),this.x+=C.nx*C.pen,this.z+=C.nz*C.pen}let P=n.groundHeight(this.x,this.z);n.isWater(this.x,this.z)&&P<li&&this.y<li-.8?(this.swimming=!0,this.y=li-.9,this.vy=0,this.grounded=!1,this.aiming=!1):(this.swimming=!1,this.y<=P?(this.vy<-13&&this.damage((-this.vy-13)*8),this.y=P,this.vy=0,this.grounded=!0):this.y>P+.05&&this.vy<-.5&&(this.grounded=this.grounded&&this.y-P<.1)),this.speed=Math.hypot(this.vx,this.vz),!this.swimming&&this.knocked<=0&&(s.auto?e.fire():e.fireHit())&&this.tryFire(e),this.punchAnim=Math.max(0,this.punchAnim-t*3.5),yn(this.m,t,this.speed,{aim:this.aiming||this.fireT>-.4&&!s.melee,aimPitch:-i.rig.pitch*.8,gun:!s.melee&&!s.thrown,punch:this.punchAnim,airborne:!this.grounded&&!this.swimming&&this.vy>1,swim:this.swimming,twoHanded:s.twoHanded}),this.syncModel()}tryFire(t){let e=this.game,i=this.weapon,n=Le[i];if(this.fireT>0||this.reloadT>0)return;if(n.melee){this.punch();return}if(n.clip){if(this.clip[i]<=0){this.ammo[i]>0?this.reload():(e.audio.click(),this.fireT=.3,this.totalAmmo(i)<=0&&this.cycleWeapon(1));return}this.clip[i]--}this.fireT=n.rate;let s=e.camera,a=this.aimDir.clone(),o=this.vehicle?Math.atan2(a.x,a.z):this.h,h=(this.vehicle?this.vehicle.x:this.x)+Math.sin(o)*.6-Math.cos(o)*.3,c=(this.vehicle?this.vehicle.z:this.z)+Math.cos(o)*.6+Math.sin(o)*.3,l=(this.vehicle?this.vehicle.y+this.vehicle.spec.hgt*.8:this.y)+(this.vehicle?0:1.4),d=s.position.x,u=s.position.y,f=s.position.z,g=Math.max(0,(h-d)*a.x+(l-u)*a.y+(c-f)*a.z),x=d+a.x*g,m=u+a.y*g,p=f+a.z*g,_=this.findAssistTarget(x,m,p,a,t&&e.input.isTouch?.12:.045);if(_&&(a=_),e.effects.flash(h,l,c),e.audio.gunshot(i,null),this.lastShot={x:this.x,z:this.z,t:e.time},e.noise(this.x,this.z,70,"shot"),e.police.crime("shoot",this.x,this.z),e.stats.shots++,e.camShake(i==="shotgun"||i==="rpg"?.25:.06),n.projectile==="rocket"){let y=Ia(e,x,m,p,a.x,a.y,a.z,n.range,this.vehicle),P=y.x-h,A=y.y-l,T=y.z-c,C=Math.hypot(P,A,T)||1;e.projectiles.rocket(h+P/C,l+A/C,c+T/C,P/C,A/C,T/C,"player");return}if(n.thrown){e.projectiles.grenade(h,l+.2,c,a.x*15+this.vx,a.y*15+5,a.z*15+this.vz,"player"),this.totalAmmo(i)<=0&&this.cycleWeapon(1);return}let M=n.pellets||1;for(let y=0;y<M;y++){let P=n.spread*(this.aiming?.6:1)*(this.speed>3?1.6:1),A=a.x+st(-P,P),T=a.y+st(-P,P),C=a.z+st(-P,P),S=Math.hypot(A,T,C),v=Ia(e,x,m,p,A/S,T/S,C/S,n.range,this.vehicle);y<3&&e.effects.tracer(h,l,c,v.x,v.y,v.z),this.applyHit(v,n,A/S,C/S)}n.clip&&this.clip[i]<=0&&this.ammo[i]>0&&this.reload()}findAssistTarget(t,e,i,n,s){let a=this.game,o=null,h=s;for(let c of a.npcs){if(c.dead||c.removed)continue;let l=c.vehicle?c.vehicle.x:c.x,d=c.vehicle?c.vehicle.z:c.z,u=(c.vehicle?c.vehicle.y:c.y)+1.15,f=l-t,g=u-e,x=d-i,m=Math.hypot(f,g,x);if(m>60||m<.5)continue;let p=(f*n.x+g*n.y+x*n.z)/m,_=Math.acos(kt(p,-1,1)),M=c.kind==="civ"?.6:1;_<h*M&&a.world.lineOfSight(t,e,i,l,u,d)&&(h=_,o=new L(f/m,g/m,x/m))}return o}applyHit(t,e,i,n){let s=this.game;if(t.type==="npc"){let a=t.n;if(a.dead){s.effects.blood(t.x,t.y,t.z,3);return}let o=e.damage*(t.head?2.5:1);a.damage(o,"player",this.x,this.z,this.weapon),a.dead||(a.vx+=i*1.5,a.vz+=n*1.5)}else t.type==="vehicle"?(t.v.lastAttacker="player",t.v.damage(e.damage*1.2,"player"),s.effects.sparks(t.x,t.y,t.z,3),t.v.type==="police"&&s.police.crime("copcar",t.v.x,t.v.z),t.v.driver&&t.v.driver.npc&&Math.random()<.15&&t.v.driver.damage(e.damage*.8,"player",this.x,this.z,this.weapon)):t.type==="heli"?(t.heli.damage(e.damage),s.effects.sparks(t.x,t.y,t.z,4)):t.type==="world"&&s.effects.impact(t.x,t.y,t.z)}punch(){let t=this.game;this.fireT=Le.fist.rate,this.punchAnim=1,t.audio.swing();let e=Math.sin(this.h),i=Math.cos(this.h);for(let n of t.npcs){if(n.dead||n.vehicle)continue;let s=n.x-this.x,a=n.z-this.z,o=Math.hypot(s,a);if(o<1.8&&(s*e+a*i)/(o||1)>.4){n.damage(Le.fist.damage,"player",this.x,this.z,"fist"),n.vx+=e*4,n.vz+=i*4,t.audio.punch(this);break}}}syncModel(){this.vehicle||(this.m.root.position.set(this.x,this.y,this.z),this.m.root.rotation.y=this.h)}};var Wa=class{constructor(t,e){this.cam=t,this.game=e,this.yaw=0,this.pitch=.22,this.dist=5,this.curDist=5,this.idle=0,this.shake=0,this.target=new L,this.dir=new L(0,0,1),this.fov=70,this.sens=1,this.invert=!1,this.lookBack=!1}update(t,e){let i=this.game,n=i.player,s=this.cam,a=.0024*this.sens;Math.abs(e.dx)+Math.abs(e.dy)>0?this.idle=0:this.idle+=t,this.yaw-=e.dx*a,this.pitch+=e.dy*a*(this.invert?-1:1);let h=70,c=0,l=n.vehicle;if(l){this.pitch=kt(this.pitch,-.15,1.1),this.target.set(l.x,l.y+Math.max(1.6,l.spec.hgt+.3),l.z),this.dist=5.5+l.spec.len*.75;let O=l.speed;if(this.idle>1&&O>2){let G=l.forwardSpeed<-1?l.h+Math.PI:l.h,it=Math.atan2(l.vx,l.vz),J=l.forwardSpeed<-1?G:it;this.yaw+=xi(this.yaw,J)*Math.min(1,t*2.5),this.pitch+=(.2-this.pitch)*Math.min(1,t*1.5)}h=70+kt(O-15,0,40)*.35,n.aiming&&(h=60)}else{this.pitch=kt(this.pitch,-.9,1.25);let O=n.swimming?.6:1.55;this.target.set(n.x,n.y+O,n.z),n.aiming?(this.dist=2.4,c=.75,h=55):this.dist=4.6,n.dead&&(this.dist=7,this.yaw+=t*.3)}this.fov+=(h-this.fov)*Math.min(1,t*6),Math.abs(s.fov-this.fov)>.05&&(s.fov=this.fov,s.updateProjectionMatrix());let d=Math.cos(this.pitch),u=Math.sin(this.pitch),f=Math.sin(this.yaw)*d,g=Math.cos(this.yaw)*d;this.dir.set(f,-u,g).normalize();let x=-Math.cos(this.yaw),m=Math.sin(this.yaw),p=this.target.x+x*c,_=this.target.z+m*c,M=this.target.y,y=this.dist,P=-this.dir.x,A=-this.dir.y,T=-this.dir.z,C=i.world.raycast(p,M,_,P,A,T,y+.3,!0);C&&(y=Math.max(.6,C.t-.35)),y<this.curDist?this.curDist=y:this.curDist+=(y-this.curDist)*Math.min(1,t*4);let S=p+P*this.curDist,v=M+A*this.curDist,I=_+T*this.curDist,H=i.world.groundHeight(S,I);if(v<H+.4&&(v=H+.4),this.shake>0){this.shake=Math.max(0,this.shake-t*1.5);let O=this.shake;S+=(Math.random()-.5)*O,v+=(Math.random()-.5)*O,I+=(Math.random()-.5)*O}s.position.set(S,v,I),s.lookAt(S+this.dir.x,v+this.dir.y,I+this.dir.z)}};var gu=18,Xa={green:new yt("#2dff6a"),yellow:new yt("#ffc21a"),red:new yt("#ff2a2a")},qa=class{constructor(t){this.game=t;let e=(Lt+1)*(Lt+1),i=new Ze(.1,.12,5,6).translate(0,2.5+It,0),n=new Bt(.55,.9,.55).translate(0,5.2+It,0),s=new Bt(.62,.28,.62);this.poles=new Be(i,new Nt({color:"#2b2f33"}),e),this.boxes=new Be(n,new Nt({color:"#1b1d20"}),e);let a=new ye({color:"#ffffff"});this.lampX=new Be(s,a,e),this.lampZ=new Be(s,a,e),this.nodes=[];let o=new jt,h=0;for(let c=0;c<=Lt;c++)for(let l=0;l<=Lt;l++){let d=At(c)+8.7,u=At(l)+8.7;o.makeTranslation(d,0,u),this.poles.setMatrixAt(h,o),this.boxes.setMatrixAt(h,o),o.makeTranslation(d,5.45+It,u),this.lampX.setMatrixAt(h,o),o.makeTranslation(d,4.95+It,u),this.lampZ.setMatrixAt(h,o),this.lampX.setColorAt(h,Xa.red),this.lampZ.setColorAt(h,Xa.red),t.world.addCollider({minX:d-.15,maxX:d+.15,minZ:u-.15,maxZ:u+.15,maxY:5.5,type:"pole"}),this.nodes.push({i:c,j:l,k:h}),h++}this.poles.castShadow=!0,t.scene.add(this.poles,this.boxes,this.lampX,this.lampZ),this.t=0}phase(t,e){let i=(t*7+e*13)%gu;return(this.game.time+i)%gu}state(t,e,i){let n=this.phase(t,e);return i==="x"?n<7.5?"green":n<9?"yellow":"red":n<9?"red":n<16.5?"green":"yellow"}update(t){if(this.t-=t,!(this.t>0)){this.t=.25;for(let e of this.nodes)this.lampX.setColorAt(e.k,Xa[this.state(e.i,e.j,"x")]),this.lampZ.setColorAt(e.k,Xa[this.state(e.i,e.j,"z")]);this.lampX.instanceColor.needsUpdate=!0,this.lampZ.instanceColor.needsUpdate=!0}}};var Ya=class{constructor(t){this.game=t,this.rain=0,this.target=0,this.nextChange=st(150,300),this.count=t.quality==="high"?2600:1200;let e=new Float32Array(this.count*6);this.offsets=new Float32Array(this.count*3);for(let n=0;n<this.count;n++)this.offsets[n*3]=st(-40,40),this.offsets[n*3+1]=st(0,30),this.offsets[n*3+2]=st(-40,40);let i=new _e;i.setAttribute("position",new ve(e,3).setUsage(As)),this.mat=new Ln({color:"#aac4e0",transparent:!0,opacity:0,depthWrite:!1}),this.lines=new bs(i,this.mat),this.lines.frustumCulled=!1,this.lines.visible=!1,t.scene.add(this.lines)}setRain(t){this.target=t,this.rain=t}update(t){let e=this.game;this.nextChange-=t,this.nextChange<=0&&(this.target=Math.random()<.35?st(.5,1):0,this.nextChange=this.target>0?st(90,200):st(180,400),this.target>0&&e.started&&e.hud.popup("Rain rolling in")),this.rain+=kt(this.target-this.rain,-t*.08,t*.08);let i=this.rain;if(this.lines.visible=i>.02,this.mat.opacity=i*.45,this.lines.visible){let a=e.camera.position,o=this.lines.geometry.attributes.position.array,h=26*t,c=Math.floor(this.count*i);for(let l=0;l<this.count;l++){let d=l*3;this.offsets[d+1]-=h,this.offsets[d+1]<-6&&(this.offsets[d+1]+=36);let u=a.x+this.offsets[d],f=a.y+this.offsets[d+1],g=a.z+this.offsets[d+2],x=l*6;l<c?(o[x]=u,o[x+1]=f,o[x+2]=g,o[x+3]=u+.08,o[x+4]=f+.9,o[x+5]=g+.05):o.fill(0,x,x+6)}this.lines.geometry.attributes.position.needsUpdate=!0}let n=e.scene.fog,s=e.quality==="high";if(n.near=(s?180:120)*(1-i*.6),n.far=(s?700:450)*(1-i*.55),i>.01){let a=new yt("#5c6670").multiplyScalar(1-e.nightFactor*.8);n.color.lerp(a,i*.8),e.skyU.top.value.lerp(a,i*.85),e.skyU.horizon.value.lerp(a,i*.85),e.sun.intensity*=1-i*.7}e.audio.setRain&&e.audio.setRain(i)}};var Za="solanoHeat.save.v1",sx=[["sedan",30],["compact",20],["taxi",10],["suv",12],["van",7],["muscle",6],["sports",5],["truck",4],["police",4]];function xu(r){let t=0;for(let[,i]of r)t+=i;let e=Math.random()*t;for(let[i,n]of r)if(e-=n,e<=0)return i;return r[0][0]}var $a=class{constructor(t){this.container=t;let e=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,i=null;try{i=localStorage.getItem("solanoHeat.quality")}catch{}this.quality=i||(e?"low":"high");let n=this.quality==="high",s=this.renderer=new aa({antialias:n,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,n?1.75:1)),s.setSize(innerWidth,innerHeight),s.shadowMap.enabled=n,s.shadowMap.type=$h,s.toneMapping=Jh,s.toneMappingExposure=1.05,s.domElement.id="game",t.prepend(s.domElement);let a=this.scene=new ha;this.camera=new qe(70,innerWidth/innerHeight,.3,1600),a.fog=new oa("#a9d0f5",n?180:120,n?700:450),this.hemi=new xa("#cfe6ff","#5a5040",.9),a.add(this.hemi),this.sun=new ya("#fff3e0",2.2),this.sun.castShadow=n,this.sun.shadow.mapSize.set(2048,2048);let o=this.sun.shadow.camera;o.left=-90,o.right=90,o.top=90,o.bottom=-90,o.near=10,o.far=500,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.05,a.add(this.sun,this.sun.target),this.buildSky(),this.world=new Ea(a),this.lights=new qa(this),this.headlightMat=new ye({map:this.world.glowTex,color:"#fff2c8",transparent:!0,opacity:.5,blending:je,depthWrite:!1}),this.effects=new Ta(a,this.world.glowTex),this.audio=new Ra(this),this.input=new Ca(s.domElement),this.hud=new La(this),this.police=new Ua(this),this.npcs=new Fa(this),this.vehicles=[],this.pickups=new Oa(this),this.markers=new Ba(this),this.projectiles=new Pa(this),this.missions=new Va(this),this.player=new Ga(this),this.rig=new Wa(this.camera,this),this.weather=new Ya(this),this.timeScale=1,n||(this.npcs.maxCiv=22),this.maxTraffic=n?26:16,this.time=0,this.clock=15.5,this.money=250,this.stats={kills:0,shots:0,missions:0,packages:0,stunts:0,helis:0},this.nightFactor=0,this.paused=!0,this.started=!1,this.trafficT=0,this.stuntsDone=new Set,this.packagesTaken=new Set,this.godMode=!1,this.Vehicle=vi,this.setupWorldStuff(),this.input.isTouch&&lu(this.input,document.getElementById("ui")),addEventListener("resize",()=>this.onResize()),this.setupMenus();let h=this.world.locations.safehouse;this.placePlayerAt({x:h.x+5,z:h.z},Math.PI),this.last=performance.now(),this.renderer.setAnimationLoop(()=>this.frame())}buildSky(){let t=new ws(1400,32,16);this.skyU={top:{value:new yt("#3a7bd5")},horizon:{value:new yt("#a9d0f5")},bottom:{value:new yt("#6a8aa5")},sunDir:{value:new L(0,1,0)},sunCol:{value:new yt("#fff2c0")},night:{value:0}};let e=new gi({side:Ye,depthWrite:!1,fog:!1,uniforms:this.skyU,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunCol; uniform float night; varying vec3 vP;
        void main(){ float h = vP.y; vec3 c = h > 0.0 ? mix(horizon, top, pow(min(1.0,h*1.6), 0.7)) : mix(horizon, bottom, min(1.0, -h*4.0));
          float s = max(0.0, dot(vP, normalize(sunDir)));
          c += sunCol * (pow(s, 600.0) * 3.0 + pow(s, 12.0) * 0.25) * (1.0 - night*0.7);
          gl_FragColor = vec4(c, 1.0); }`});this.sky=new zt(t,e),this.sky.renderOrder=-1,this.scene.add(this.sky);let i=[];for(let s=0;s<1500;s++){let a=Math.random()*Math.PI*2,o=Math.random()*.9+.05,h=1300;i.push(Math.cos(a)*Math.sqrt(1-o*o)*h,o*h,Math.sin(a)*Math.sqrt(1-o*o)*h)}let n=new _e;n.setAttribute("position",new ne(i,3)),this.starMat=new sr({color:"#ffffff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.stars=new pa(n,this.starMat),this.scene.add(this.stars)}updateDayNight(t){this.clock=(this.clock+t/60)%24;let e=(this.clock-6)/24*Math.PI*2,i=new L(Math.cos(e),Math.sin(e),.35).normalize(),n=i.y,s=gn.smoothstep(n,-.1,.25),a=1-s,o=Math.exp(-Math.pow((n-.03)*5,2));this.nightFactor=a;let h=_=>new yt(_),c=h("#0a0f24").lerp(h("#2f6fd0"),s),l=h("#141a33").lerp(h("#a9d0f5"),s).lerp(h("#ff9a5c"),o*.65);this.skyU.top.value.copy(c),this.skyU.horizon.value.copy(l),this.skyU.bottom.value.copy(l).multiplyScalar(.6),this.skyU.sunDir.value.copy(i),this.skyU.night.value=a,this.scene.fog.color.copy(l),this.starMat.opacity=Math.max(0,a-.3)*1.2;let d=this.player,u=d.vehicle?d.vehicle.x:d.x,f=d.vehicle?d.vehicle.z:d.z,g=n>-.05?i:new L(-i.x,-i.y,i.z),x=180/2048,m=Math.round(u/x)*x,p=Math.round(f/x)*x;this.sun.position.set(m+g.x*200,g.y*200,p+g.z*200),this.sun.target.position.set(m,0,p),this.sun.intensity=n>-.05?.25+s*2:.5,this.sun.color.copy(h("#9fb4ff").lerp(h("#fff3e0"),s).lerp(h("#ffb070"),o*.6)),this.hemi.intensity=.75+s*.25,this.hemi.color.copy(h("#5a6fa8").lerp(h("#cfe6ff"),s)),this.hemi.groundColor.copy(h("#2e2a36").lerp(h("#5a5040"),s)),this.world.setNight(a),this.headlightMat.opacity=a*.55,this.sky.position.copy(this.camera.position),this.stars.position.copy(this.camera.position),this.world.sea.material.color.copy(h("#0c2a3a").lerp(h("#1f6f8b"),s))}setupWorldStuff(){let t=this.world.locations,e=this.markers;this.shopMarkers=[];for(let s of["gunshop","gunshop2"])this.shopMarkers.push({kind:"gun",mk:e.add(t[s].x,t[s].z,"#e0e0e0",{label:"G",radius:1.3})});for(let s of["respray","respray2"])this.shopMarkers.push({kind:"respray",mk:e.add(t[s].x,t[s].z,"#c77dff",{label:"R",radius:4,height:3})});this.shopMarkers.push({kind:"save",mk:e.add(t.safehouse.x,t.safehouse.z,"#3ddc84",{label:"H",radius:1.3})}),this.pickups.spawn("health",t.hospital.x+3,t.hospital.z,0,{respawn:60}),this.pickups.spawn("armor",t.police.x+3,t.police.z,0,{respawn:120}),this.pickups.spawn("health",t.safehouse.x-3,t.safehouse.z,0,{respawn:90});let i=(s,a)=>Ne(s,a),n=[["pistol",i(2,7).x0+2,i(2,7).z0+2],["smg",(i(2,3).x0+i(2,3).x1)/2+8,(i(2,3).z0+i(2,3).z1)/2+8],["shotgun",i(10,9).x0+2,i(10,9).z1-2],["rifle",560,-420],["grenade",i(11,7).x1-2,i(11,7).z0+2],["pistol",i(6,2).x1-2,i(6,2).z1-2],["smg",i(4,9).x0+2,i(4,9).z1-2]];for(let[s,a,o]of n)this.pickups.spawn("weapon",a,o,s,{respawn:300});for(let s=0;s<6;s++)this.pickups.spawn("armor",...this.randomSidewalk(),0,{respawn:400});for(let s=0;s<8;s++)this.pickups.spawn("health",...this.randomSidewalk(),0,{respawn:300});this.spawnPackages()}spawnPackages(){for(let t of this.pickups.list.filter(e=>e.type==="package"&&e.hidden))this.scene.remove(t.grp);this.pickups.list=this.pickups.list.filter(t=>!(t.type==="package"&&t.hidden)),this.world.packages.forEach((t,e)=>{if(this.packagesTaken.has(e))return;let i=this.pickups.spawn("package",t.x,t.z,0,{onTake:()=>{this.packagesTaken.add(e),this.stats.packages=this.packagesTaken.size,this.addMoney(250);let n=this.packagesTaken.size;this.hud.msg("HIDDEN PACKAGE",`${n} of ${this.world.packages.length} found  +$250`,3,"#ffb84d"),n===this.world.packages.length&&(this.addMoney(1e4),this.hud.help("All packages found! +$10,000 and armor stashed at your safehouse.")),this.save()}});i.hidden=!0})}randomSidewalk(){let t=Math.floor(st(0,Lt)),e=Math.floor(st(0,Lt)),i=Ne(t,e);return[i.x0+2+Math.random()*(i.x1-i.x0-4),i.z0+2]}placePlayerAt(t,e=0){let i=this.player;i.x=t.x,i.z=t.z,i.y=this.world.groundHeight(i.x,i.z),i.h=e,i.vx=i.vz=i.vy=0,this.rig.yaw=e,i.syncModel()}makeBoat(t,e){let i=new Ee,n=new zt(new Bt(4,1.4,11),new He({color:"#f4f4f4",shininess:80}));n.position.y=.3;let s=new zt(new Bt(4.05,.3,11.05),new Nt({color:"#1d6fd6"}));s.position.y=.2;let a=new zt(new Bt(3,1.4,4),new He({color:"#dddddd"}));a.position.set(0,1.6,-.5);let o=new zt(new Bt(2.8,.7,.1),new He({color:"#1d2a36",shininess:120}));return o.position.set(0,1.9,1.55),i.add(n,s,a,o),i.position.set(t,li+.2,e),i.rotation.y=Math.PI/2,this.scene.add(i),this.boat=i,i}setupMenus(){let t=i=>document.getElementById(i),e=!1;try{e=!!localStorage.getItem(Za)}catch{}t("btnContinue").style.display=e?"block":"none",t("btnContinue").onclick=()=>this.begin(!1),t("btnNew").onclick=()=>this.begin(!0),t("btnResume").onclick=()=>this.setPaused(!1),t("btnSave").onclick=()=>{this.save(),t("btnSave").textContent="Saved!",setTimeout(()=>t("btnSave").textContent="Save Game",1200)},t("btnQuit").onclick=()=>location.reload(),t("volume").oninput=i=>this.audio.setVolume(+i.target.value),t("music").oninput=i=>this.audio.musicVolume=+i.target.value,t("sens").oninput=i=>this.rig.sens=+i.target.value,t("invert").onchange=i=>this.rig.invert=i.target.checked,t("quality").value=this.quality,t("quality").onchange=i=>{try{localStorage.setItem("solanoHeat.quality",i.target.value)}catch{}t("qnote").style.display="block"},t("btnTime").onclick=()=>{this.clock=(this.clock+6)%24},t("game").addEventListener("click",()=>{this.started&&!this.paused&&!this.input.locked&&!this.input.lockFailed&&this.input.lock()}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.started&&!this.paused&&!this.input.isTouch&&!this.hud.mapOpen&&!this.hud.shopOpen&&this.setPaused(!0)}),document.addEventListener("pointerlockerror",()=>{this.started&&!this.input.isTouch&&this.hud.help("Mouse capture is blocked here, so <b>hold a mouse button and drag</b> to look around.",6)}),t("mapclose").onclick=()=>this.hud.toggleMap(!1)}begin(t){let e=i=>document.getElementById(i);if(e("title").style.display="none",e("hud").style.display="block",this.audio.init(),!t)this.load();else try{localStorage.removeItem(Za)}catch{}this.started=!0,this.setPaused(!1),this.missions.refreshGivers(),t||this.missions.completed.size===0?setTimeout(()=>{this.hud.subtitle("Port Solano. Sun, sea and a whole lot of trouble.",4),this.hud.help(this.input.isTouch?'Left side: move. Right side: look. Head to the <b style="color:#ffb000">I</b> marker on your map to meet Ines.':'<b>WASD</b> move, <b>Mouse</b> look, <b>Shift</b> sprint, <b>F</b> enter/exit cars, <b>LMB</b> attack, <b>RMB</b> aim, <b>M</b> map.<br>Follow the purple GPS line to the <b style="color:#ffb000">I</b> marker to meet Ines.',12),this.hud.waypoint={x:this.world.locations.ines.x,z:this.world.locations.ines.z}},800):this.hud.help(`Welcome back. ${Ce(this.money)} in the bank.`,4)}setPaused(t){let e=i=>document.getElementById(i);this.paused=t,e("pause").style.display=t&&this.started?"flex":"none",t?(e("stats").innerHTML=`Jobs done: <b>${this.missions.completed.size}/${Ha.length}</b><br>Hidden packages: <b>${this.packagesTaken.size}/${this.world.packages.length}</b><br>Unique stunts: <b>${this.stuntsDone.size}/${this.world.stuntJumps.length}</b><br>Kills: <b>${this.stats.kills}</b> &nbsp; Shots fired: <b>${this.stats.shots}</b><br>Helicopters downed: <b>${this.stats.helis||0}</b>`,document.pointerLockElement&&document.exitPointerLock()):this.input.isTouch||this.input.lock(),this.audio.pauseAll(t)}save(){let t=this.player,e={money:this.money,clock:this.clock,completed:[...this.missions.completed],owned:[...t.owned],ammo:t.ammo,clip:t.clip,armor:t.armor,packages:[...this.packagesTaken],stunts:[...this.stuntsDone],stats:this.stats};try{localStorage.setItem(Za,JSON.stringify(e))}catch{}}load(){let t;try{t=JSON.parse(localStorage.getItem(Za))}catch{return}if(!t)return;let e=this.player;this.money=t.money??this.money,this.clock=t.clock??this.clock,this.missions.completed=new Set(t.completed||[]),e.owned=new Set(t.owned||["fist"]),e.ammo=t.ammo||{},e.clip=t.clip||{},e.armor=t.armor||0,this.packagesTaken=new Set(t.packages||[]),this.stuntsDone=new Set(t.stunts||[]),this.stats={...this.stats,...t.stats||{}},this.hud.moneyShown=this.money,this.spawnPackages()}addMoney(t){this.money=Math.max(0,this.money+t)}camShake(t){this.rig.shake=Math.min(1.2,this.rig.shake+t)}noise(t,e,i,n){this.npcs.noise(t,e,i,n)}explosion(t,e,i,n,s,a,o){this.effects.explosion(t,e,i,n),this.audio.explosion({x:t,z:i});let h=this.player,c=Math.hypot((h.vehicle?h.vehicle.x:h.x)-t,(h.vehicle?h.vehicle.z:h.z)-i);this.camShake(kt(1.2-c/60,0,1));let l=n*1.6;for(let u of this.npcs.list){if(u.dead&&u.knocked<=0)continue;let f=u.vehicle?u.vehicle.x:u.x,g=u.vehicle?u.vehicle.z:u.z,x=Math.hypot(f-t,g-i);if(x>l)continue;let m=1-x/l;if(u.vehicle){u.damage(s*m*.5,a,t,i,"explosion");continue}u.damage(s*m,a,t,i,"explosion");let p=(f-t)/(x||1),_=(g-i)/(x||1);u.vx=p*12*m,u.vz=_*12*m,u.vy=6*m+2,u.knocked=1.5}if(!h.dead&&c<l){let u=1-c/l;if(h.vehicle)h.vehicle.damage(s*u*2);else{h.damage(s*u*.6);let f=(h.x-t)/(c||1),g=(h.z-i)/(c||1);h.vx=f*10*u,h.vz=g*10*u,h.vy=5*u,h.knocked=1}}for(let u of this.vehicles){if(u===o)continue;let f=Math.hypot(u.x-t,u.z-i);if(f>l+2)continue;let g=1-f/(l+2);a==="player"&&(u.lastAttacker="player"),u.damage(s*g*3,a);let x=(u.x-t)/(f||1),m=(u.z-i)/(f||1),p=8e3*g/u.spec.mass;u.vx+=x*p,u.vz+=m*p,u.vy+=p*.6,u.y+=.05,u.spin+=st(-1,1)*g*2,u.type==="police"&&a==="player"&&this.police.crime("copcar",u.x,u.z)}let d=this.police.heli;d&&!d.dead&&Math.hypot(d.x-t,d.y-e,d.z-i)<l*1.5&&d.damage(s*2),a==="player"&&this.police.crime("explode",t,i),this.noise(t,i,80,"explosion")}playerDied(t){let e=this.player;e.dead||(e.dead=!0,e.deathT=0,this.deathKind=t,t==="busted"&&e.vehicle&&e.exitVehicle(!0),this.missions.abort(t==="busted"?"You were arrested":"You died"),t==="busted"?this.hud.msg("ARRESTED","The cops took you in",4,"#4d8dff"):this.hud.msg("FLATLINED","Patched up at Solano General",4,"#ff3b3b"),this.audio.failed(),this.timeScale=.35,this.renderer.domElement.style.filter=t==="busted"?"saturate(0.3) brightness(0.9)":"grayscale(0.85) contrast(1.1)",setTimeout(()=>this.respawn(),4500))}respawn(){let t=this.player,e=this.world.locations,i=this.deathKind==="busted";this.timeScale=1,this.renderer.domElement.style.filter="";let n=Math.min(this.money,i?500:300);this.money-=n,t.dead=!1,t.health=t.maxHealth,t.knocked=0,i&&(t.armor=0),t.m.body.rotation.x=0,t.m.body.position.y=0,this.police.clear(),this.police.heli&&(this.police.heli.remove(),this.police.heli=null),this.placePlayerAt(i?e.police:e.hospital,0),this.hud.help(`${i?"Bail":"Hospital bill"}: ${Ce(n)}`,4)}finale(){let t=e=>document.getElementById(e);setTimeout(()=>{t("credits").style.display="flex",setTimeout(()=>t("credits").style.display="none",11e3)},3500)}onEnterVehicle(t){t.type==="taxi"&&!this.missions.active?this.hud.help("Press <b>T</b> (or JOB) to start taxi fares.",4):t.type==="police"&&!this.missions.active&&this.hud.help("Press <b>T</b> (or JOB) for vigilante missions, <b>G</b> to toggle the siren.",4);let e=this.audio.currentStation();e&&this.hud.radio(e)}gpsTarget(){let t=this.missions.target();return t||(this.hud.waypoint?{...this.hud.waypoint,color:"#c04dff"}:null)}blips(t=!1){let e=[],i=this.world.locations;for(let n of["ines","dex"])this.missions.giverMarkers[n]&&e.push({x:i[n].x,z:i[n].z,color:"#ffb000",icon:n==="ines"?"I":"D",size:7,edge:!0});if(e.push({x:i.safehouse.x,z:i.safehouse.z,color:"#3ddc84",icon:"H",size:6}),(t||this.police.level===0)&&(e.push({x:i.gunshop.x,z:i.gunshop.z,color:"#e0e0e0",icon:"G",size:6},{x:i.gunshop2.x,z:i.gunshop2.z,color:"#e0e0e0",icon:"G",size:6}),e.push({x:i.hospital.x,z:i.hospital.z,color:"#ff4d6d",icon:"+",size:6},{x:i.police.x,z:i.police.z,color:"#4d8dff",icon:"P",size:6})),e.push({x:i.respray.x,z:i.respray.z,color:"#c77dff",icon:"R",size:6},{x:i.respray2.x,z:i.respray2.z,color:"#c77dff",icon:"R",size:6}),this.hud.waypoint&&e.push({x:this.hud.waypoint.x,z:this.hud.waypoint.z,color:"#c04dff",size:9,edge:!0,shape:"square"}),e.push(...this.missions.blips()),this.police.level>0){let n=Math.floor(this.time*4)%2;for(let s of this.vehicles)s.isPolice&&!s.dead&&e.push({x:s.x,z:s.z,color:n?"#ff3030":"#3060ff",size:7,shape:"square"});for(let s of this.npcs.list)(s.kind==="cop"||s.kind==="swat")&&!s.dead&&!s.vehicle&&e.push({x:s.x,z:s.z,color:"#5fa0ff",size:5});this.police.heli&&!this.police.heli.dead&&e.push({x:this.police.heli.x,z:this.police.heli.z,color:"#ff3030",size:9,icon:"\u271A"})}return e}updateTraffic(t){let e=this.player,i=e.vehicle?e.vehicle.x:e.x,n=e.vehicle?e.vehicle.z:e.z,s=this.rig.dir;for(let o=this.vehicles.length-1;o>=0;o--){let h=this.vehicles[o],c=Math.hypot(h.x-i,h.z-n),l=h.persistent||h===e.vehicle||h.isPolice&&this.police.level>0&&c<400,d=c>230||h.dead&&c>100||h.sinking>6;!l&&d&&(h.driver&&h.driver.npc&&h.driver.remove(),h.remove(),this.vehicles.splice(o,1),h.parkedSpot&&(h.parkedSpot.v=null))}this.trafficT-=t;let a=0;for(let o of this.vehicles)o.ai&&o.ai.kind==="traffic"&&a++;if(this.trafficT<=0&&a<this.maxTraffic){this.trafficT=.25;let o=Math.floor(st(0,Lt+1)),h=Math.floor(st(0,Lt+1)),c=[[1,0],[-1,0],[0,1],[0,-1]].filter(([p,_])=>o+p>=0&&o+p<=Lt&&h+_>=0&&h+_<=Lt),[l,d]=Re(c),u=st(12,60),f=At(o)+l*u,g=At(h)+d*u,x=Math.hypot(f-i,g-n),m=((f-i)*s.x+(g-n)*s.z)/(x||1)>.5;if(x>70&&x<200&&!(m&&x<130)&&this.vehicles.every(_=>Math.abs(_.x-f)+Math.abs(_.z-g)>14)){let _=xu(sx),M=new vi(this,_,f,g,0);za.spawnOnRoad(this,M,o,h,l,d,u);let y=this.npcs.spawn(_==="police"?"cop":"civ",M.x,M.z);this.npcs.putInVehicle(y,M),_==="police"&&(M.isPatrol=!0),this.vehicles.push(M)}}for(let o of this.world.parkedSpots){if(o.v)continue;let h=Math.hypot(o.x-i,o.z-n);if(h<150&&h>60){let c=new vi(this,xu([["sedan",30],["compact",25],["suv",15],["muscle",10],["sports",8],["van",6]]),o.x,o.z,o.h+st(-.05,.05));c.parkedSpot=o,o.v=c,this.vehicles.push(c)}}}updateShops(t){let e=this.player,i=this;for(let n of this.shopMarkers){let s=e.vehicle?e.vehicle.x:e.x,a=e.vehicle?e.vehicle.z:e.z;if(!this.markers.inside(n.mk,s,a)){n.used&&(n.used=!1),n.open&&(n.open=!1,this.hud.hideShop());continue}if(!(n.used||e.dead))if(n.kind==="gun"&&!e.vehicle)n.used=!0,n.open=!0,this.openGunShop(n);else if(n.kind==="respray"&&e.vehicle&&e.vehicle.speed<4){n.used=!0;let h=250;if(this.money<h){this.hud.help(`A respray costs ${Ce(h)}. Come back with some cash.`,3);continue}if(this.police.seen&&this.police.level>0){this.hud.help("Not while they're watching you!",2),n.used=!1;continue}this.addMoney(-h);let c=e.vehicle;c.health=c.maxHealth,c.burnTimer=-1;let l=Re(["#c0392b","#2980b9","#ecf0f1","#16a085","#f39c12","#8e44ad","#111","#e84393","#27ae60"]);for(let d of c.parts.paintMeshes)d.material=d.material.clone(),d.material.color.set(l);this.police.clear(),this.audio.cash(),this.hud.msg("FRESH COAT",`New paint, no heat. ${Ce(h)}`,3,"#c77dff")}else n.kind==="save"&&!e.vehicle&&(n.used=!0,e.health=e.maxHealth,this.packagesTaken.size===this.world.packages.length&&(e.armor=100),this.save(),this.hud.msg("GAME SAVED","Rested at your safehouse",2.5,"#3ddc84"),this.audio.pickup())}}openGunShop(t){let e=this.player,i=["pistol","smg","shotgun","rifle","grenade","rpg"],n=()=>[...i.map(o=>{let h=Le[o],c=e.owned.has(o);return{id:o,name:h.name,desc:c?`ammo +${h.ammoPack}`:`with ${h.ammoPack} rounds`,price:c?h.ammoPrice:h.price}}),{id:"armor",name:"Body Armor",desc:e.armor>=100?"full":"absorbs damage",price:500,disabled:e.armor>=100}],s=n(),a=o=>{let h=s[o];if(!(!h||h.disabled)){if(this.money<h.price){this.audio.click(),this.hud.help("You can't afford that.",2);return}this.addMoney(-h.price),h.id==="armor"?e.armor=100:(e.giveWeapon(h.id,Le[h.id].ammoPack),e.weapon=h.id),this.audio.cash(),this.hud.moneyShown=this.money,s.splice(0,s.length,...n())}};this.shopBuy=a,this.hud.showShop("IRON &amp; LEAD",s,a,()=>{t.open=!1,this.hud.hideShop()})}updateStunts(t){let e=this.player.vehicle;if(!e){this.stunt=null;return}let i=this.world;if(e.grounded){if(this.stunt&&this.stunt.air>1){let n=Math.hypot(e.x-this.stunt.x,e.z-this.stunt.z),s=this.stunt.ramp,a=s!=null&&!this.stuntsDone.has(s),o=Math.round(n*4+this.stunt.air*60);a&&(o+=500,this.stuntsDone.add(s),this.stats.stunts=this.stuntsDone.size,this.save()),this.addMoney(o),this.hud.msg(a?"UNIQUE STUNT BONUS":"STUNT BONUS",`${Math.round(n)}m, ${this.stunt.air.toFixed(1)}s air  +${Ce(o)}`,2.5,"#3dff8a"),this.audio.cash()}this.stunt=null;for(let n=0;n<i.ramps.length;n++){let s=i.ramps[n],a=e.x-s.x,o=e.z-s.z,h=a*s.dx+o*s.dz,c=-a*s.dz+o*s.dx;h>=0&&h<=s.len+.5&&Math.abs(c)<=s.w/2+.5&&(this.lastRamp={i:n,t:this.time})}}else this.stunt||(this.stunt={x:e.x,z:e.z,air:0,ramp:this.lastRamp&&this.time-this.lastRamp.t<1?this.lastRamp.i:null}),this.stunt.air=e.airTime}onResize(){this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight)}frame(){let t=performance.now(),e=Math.min(.05,(t-this.last)/1e3)*this.timeScale;this.last=t,this.started&&this.handleGlobalKeys(),!this.paused&&this.started?this.update(e):this.started||this.titleUpdate(e),this.renderer.render(this.scene,this.camera),this.input.endFrame()}simulate(t,e=1/30){for(let i=0;i<t;i+=e)this.update(e),this.input.endFrame()}titleUpdate(t){this.titleT=(this.titleT||0)+t*.04;let e=260;this.camera.position.set(Math.cos(this.titleT)*e,120,Math.sin(this.titleT)*e),this.camera.lookAt(0,30,0),this.updateDayNight(0),this.world.setNight(this.nightFactor)}handleGlobalKeys(){let t=this.input;if(t.hit("Escape")||t.hit("KeyP"))if(this.hud.mapOpen)this.hud.toggleMap(!1);else if(this.hud.shopOpen){this.hud.hideShop();for(let e of this.shopMarkers)e.open=!1}else this.setPaused(!this.paused);if(t.hit("KeyM")&&!this.paused&&(this.hud.toggleMap(),this.hud.mapOpen&&document.pointerLockElement&&document.exitPointerLock(),!this.hud.mapOpen&&!t.isTouch&&t.lock()),this.hud.shopOpen)for(let e=1;e<=7;e++)t.hit("Digit"+e)&&(this.shopBuy(e-1),this.hud.shopRender());this.checkCheats(t)}checkCheats(t){for(let e of t.pressed){if(!e.startsWith("Key"))continue;this.cheatBuf=((this.cheatBuf||"")+e.slice(3)).slice(-12);let i=this.player,n=a=>this.cheatBuf.endsWith(a),s=null;if(n("GUNSMITH")){for(let a of["pistol","smg","shotgun","rifle","rpg","grenade"])i.giveWeapon(a,Le[a].ammoPack*3);s="All weapons"}else if(n("PATCHUP"))i.health=i.maxHealth,i.armor=100,s="Health and armor";else if(n("COOLDOWN"))this.police.clear(),s="Wanted level cleared";else if(n("MOREHEAT"))this.police.setLevel(this.police.level+1),s="More heat";else if(n("BIGBUCKS"))this.addMoney(25e3),s="+$25,000";else if(n("NITRO")&&!i.vehicle){let a=new vi(this,"sports",i.x+Math.sin(i.h)*5,i.z+Math.cos(i.h)*5,i.h);this.vehicles.push(a),s="Furia GT delivered"}s&&(this.cheatBuf="",this.cheated=!0,this.hud.popup("CHEAT: "+s),this.audio.pickup())}}update(t){this.time+=t;let e=this.input;this.hud.mapOpen&&(e.dx=e.dy=0);let i=this.player;if(this.hud.shopOpen)for(let o=1;o<=7;o++)e.pressed.delete("Digit"+o);i.update(t,e),this.missions.update(t);for(let o of this.vehicles)o.ai&&o.driver!=="player"&&o.ai.update(t);let n=i.vehicle?i.vehicle.x:i.x,s=i.vehicle?i.vehicle.z:i.z,a=[];for(let o of this.vehicles)o.removed||Math.abs(o.x-n)+Math.abs(o.z-s)>320&&!o.persistent||(o.update(t),(o.speed>.05||o.driver||!o.grounded)&&o.collideStatic(),a.push(o));du(a,this),this.npcs.update(t),this.police.update(t),this.projectiles.update(t),this.pickups.update(t),this.markers.update(t),this.lights.update(t),this.effects.update(t),this.updateTraffic(t),this.updateShops(t),this.updateStunts(t),this.rig.update(t,e),this.updateDayNight(t),this.weather.update(t),this.hud.update(t),this.audio.update(t),e.hit("Backquote")&&(this.showFps=!this.showFps),this.showFps?(this.fpsAcc=(this.fpsAcc||0)*.95+1/Math.max(t,.001)*.05,document.getElementById("fps").textContent=`${this.fpsAcc.toFixed(0)} fps | ${this.renderer.info.render.calls} calls | ${this.vehicles.length} cars | ${this.npcs.length} peds`):document.getElementById("fps").textContent=""}};function rx(){try{window.game=new $a(document.getElementById("app"))}catch(t){console.error(t);let e=document.getElementById("loading");e&&(e.innerHTML='<div style="max-width:420px;text-align:center">Sorry, the game could not start.<br><small>'+(t&&t.message?t.message:t)+"</small><br><br>It needs a browser with WebGL enabled.</div>");return}let r=document.getElementById("loading");r&&r.remove()}requestAnimationFrame(()=>setTimeout(rx,30));
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
