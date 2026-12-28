(()=>{var Qf=0,Ih=1,td=2;var Hu=1,qc=2,ci=3,Li=0,Ze=1,zn=2,Ii=0,Ds=1,Ph=2,Lh=3,Dh=4,so=5,$i=100,ed=101,nd=102,id=103,sd=104,rd=200,$s=201,ad=202,od=203,_l=204,yl=205,ld=206,cd=207,hd=208,ud=209,fd=210,dd=211,pd=212,md=213,gd=214,vl=0,Ml=1,bl=2,Fs=3,Sl=4,wl=5,El=6,Tl=7,Yc=0,xd=1,_d=2,Pi=0,yd=1,vd=2,Md=3,bd=4,Sd=5,wd=6,Ed=7;var Vu=300,Os=301,Bs=302,Al=303,Rl=304,ro=306,Cl=1e3,Ki=1001,Il=1002,On=1003,Td=1004;var Zr=1005;var un=1006,Fo=1007;var ji=1008;var pi=1009,Gu=1010,Wu=1011,_r=1012,Zc=1013,Qi=1014,hi=1015,Pr=1016,$c=1017,Jc=1018,ks=1020,Xu=35902,qu=1021,Yu=1022,Fn=1023,Zu=1024,$u=1025,Us=1026,Hs=1027,Ju=1028,Kc=1029,Ku=1030,jc=1031;var Qc=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,Pl=35840,Ll=35841,Dl=35842,Ul=35843,Nl=36196,zl=37492,Fl=37496,Ol=37808,Bl=37809,kl=37810,Hl=37811,Vl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,$l=37819,Jl=37820,Kl=37821,Ra=36492,jl=36494,Ql=36495,ju=36283,tc=36284,ec=36285,nc=36286;var Ca=2300,ic=2301,Oo=2302,Uh=2400,Nh=2401,zh=2402;var Ad=3200,Rd=3201;var Qu=0,Cd=1,qn="",Ye="srgb",Js="srgb-linear",ao="linear",he="srgb";var ds=7680;var Fh=519,Id=512,Pd=513,Ld=514,tf=515,Dd=516,Ud=517,Nd=518,zd=519,sc=35044;var Oh="300 es",ui=2e3,Ia=2001,Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bo=Math.PI/180,rc=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function Fd(i,t){return(i%t+t)%t}function ko(i,t,e){return(1-e)*i+e*t}function Yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var st=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],E=s[1],w=s[4],_=s[7],N=s[2],A=s[5],M=s[8];return r[0]=a*x+o*E+l*N,r[3]=a*m+o*w+l*A,r[6]=a*p+o*_+l*M,r[1]=c*x+h*E+u*N,r[4]=c*m+h*w+u*A,r[7]=c*p+h*_+u*M,r[2]=f*x+d*E+g*N,r[5]=f*m+d*w+g*A,r[8]=f*p+d*_+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ho.makeScale(t,e)),this}rotate(t){return this.premultiply(Ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ho=new Xt;function ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Od(){let i=Pa("canvas");return i.style.display="block",i}var Bh={};function fr(i){i in Bh||(Bh[i]=!0,console.warn(i))}function Bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function kd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?ao:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kh=[.64,.33,.3,.6,.15,.06],Hh=[.2126,.7152,.0722],Vh=[.3127,.329],Gh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Js]:{primaries:kh,whitePoint:Vh,transfer:ao,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:Hh,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:kh,whitePoint:Vh,transfer:he,toXYZ:Gh,fromXYZ:Wh,luminanceCoefficients:Hh,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});var ps,ac=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ps===void 0&&(ps=Pa("canvas")),ps.width=t.width,ps.height=t.height;let n=ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vd=0,La=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vo(s[a].image)):r.push(Vo(s[a]))}else r=Vo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gd=0,dn=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=un,a=ji,o=Fn,l=pi,c=i.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=fi(),this.name="",this.source=new La(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cl:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cl:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Vu;dn.DEFAULT_ANISOTROPY=1;var Ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,_=(d+1)/2,N=(p+1)/2,A=(h+f)/4,M=(u+x)/4,I=(g+m)/4;return w>_&&w>N?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=M/n):_>N?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=I/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=M/r,s=I/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-x)/E,this.z=(f-h)/E,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends Di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new La(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends oc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Da=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*x,E=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let N=Math.sqrt(w),A=Math.atan2(N,p*E);m=Math.sin(m*A)/N,o=Math.sin(o*A)/N}let _=o*E;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Go=new L,Xh=new pn,ts=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Jr.subVectors(this.max,rr),ms.subVectors(t.a,rr),gs.subVectors(t.b,rr),xs.subVectors(t.c,rr),Si.subVectors(gs,ms),wi.subVectors(xs,gs),Vi.subVectors(ms,xs);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Vi.z,Vi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Vi.z,0,-Vi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Vi.y,Vi.x,0];return!Wo(e,ms,gs,xs,Jr)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,ms,gs,xs,Jr))?!1:(Kr.crossVectors(Si,wi),e=[Kr.x,Kr.y,Kr.z],Wo(e,ms,gs,xs,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},si=[new L,new L,new L,new L,new L,new L,new L,new L],Ln=new L,$r=new ts,ms=new L,gs=new L,xs=new L,Si=new L,wi=new L,Vi=new L,rr=new L,Jr=new L,Kr=new L,Gi=new L;function Wo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wd=new ts,ar=new L,Xo=new L,Vs=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Xo)),this.expandByPoint(ar.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new L,qo=new L,jr=new L,Ei=new L,Yo=new L,Qr=new L,Zo=new L,yr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qo.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jr),o=Ei.dot(this.direction),l=-Ei.dot(jr),c=Ei.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qo).addScaledVector(jr,f),d}intersectSphere(t,e){ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){Yo.subVectors(e,t),Qr.subVectors(n,t),Zo.crossVectors(Yo,Qr);let a=this.direction.dot(Zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,t);let l=o*this.direction.dot(Qr.crossVectors(Ei,Qr));if(l<0)return null;let c=o*this.direction.dot(Yo.cross(Ei));if(c<0||l+c>a)return null;let h=-o*Ei.dot(Zo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,qd)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Ti.crossVectors(n,cn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Ti.crossVectors(n,cn)),Ti.normalize(),ta.crossVectors(cn,Ti),s[0]=Ti.x,s[4]=ta.x,s[8]=cn.x,s[1]=Ti.y,s[5]=ta.y,s[9]=cn.y,s[2]=Ti.z,s[6]=ta.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],E=n[3],w=n[7],_=n[11],N=n[15],A=s[0],M=s[4],I=s[8],b=s[12],y=s[1],C=s[5],k=s[9],P=s[13],B=s[2],X=s[6],V=s[10],nt=s[14],q=s[3],ut=s[7],yt=s[11],Et=s[15];return r[0]=a*A+o*y+l*B+c*q,r[4]=a*M+o*C+l*X+c*ut,r[8]=a*I+o*k+l*V+c*yt,r[12]=a*b+o*P+l*nt+c*Et,r[1]=h*A+u*y+f*B+d*q,r[5]=h*M+u*C+f*X+d*ut,r[9]=h*I+u*k+f*V+d*yt,r[13]=h*b+u*P+f*nt+d*Et,r[2]=g*A+x*y+m*B+p*q,r[6]=g*M+x*C+m*X+p*ut,r[10]=g*I+x*k+m*V+p*yt,r[14]=g*b+x*P+m*nt+p*Et,r[3]=E*A+w*y+_*B+N*q,r[7]=E*M+w*C+_*X+N*ut,r[11]=E*I+w*k+_*V+N*yt,r[15]=E*b+w*P+_*nt+N*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],E=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,w=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,_=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,N=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,A=e*E+n*w+s*_+r*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/A;return t[0]=E*M,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*M,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*M,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*M,t[4]=w*M,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*M,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*M,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*M,t[8]=_*M,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*M,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*M,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*M,t[12]=N*M,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*M,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*M,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,E=l*c,w=l*h,_=l*u,N=n.x,A=n.y,M=n.z;return s[0]=(1-(x+p))*N,s[1]=(d+_)*N,s[2]=(g-w)*N,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+p))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(g+w)*M,s[9]=(m-E)*M,s[10]=(1-(f+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);let c=1/r,h=1/a,u=1/o;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ui){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(o===ui)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ia)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ui){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,g,x;if(o===ui)g=(a+r)*u,x=-2*u;else if(o===Ia)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new L,Dn=new de,Xd=new L(0,0,0),qd=new L(1,1,1),Ti=new L,ta=new L,cn=new L,qh=new de,Yh=new pn,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yd=0,Zh=new L,ys=new pn,ai=new de,ea=new L,or=new L,Zd=new L,$d=new pn,$h=new L(1,0,0),Jh=new L(0,1,0),Kh=new L(0,0,1),jh={type:"added"},Jd={type:"removed"},vs={type:"childadded",child:null},$o={type:"childremoved",child:null},ke=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new yn,n=new pn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Xt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(or,ea,this.up):ai.lookAt(ea,or,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ai),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,$d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ke.DEFAULT_UP=new L(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new L,oi=new L,Jo=new L,li=new L,Ms=new L,bs=new L,Qh=new L,Ko=new L,jo=new L,Qo=new L,tl=new Ce,el=new Ce,nl=new Ce,Ci=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),oi.subVectors(n,e),Jo.subVectors(t,e);let a=Un.dot(Un),o=Un.dot(oi),l=Un.dot(Jo),c=oi.dot(oi),h=oi.dot(Jo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tl.setScalar(0),el.setScalar(0),nl.setScalar(0),tl.fromBufferAttribute(t,e),el.fromBufferAttribute(t,n),nl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tl,r.x),a.addScaledVector(el,r.y),a.addScaledVector(nl,r.z),a}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),oi.subVectors(t,e),Un.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Un.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),bs.subVectors(r,n),Ko.subVectors(t,n);let l=Ms.dot(Ko),c=bs.dot(Ko);if(l<=0&&c<=0)return e.copy(n);jo.subVectors(t,s);let h=Ms.dot(jo),u=bs.dot(jo);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ms,a);Qo.subVectors(t,r);let d=Ms.dot(Qo),g=bs.dot(Qo);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(bs,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Qh.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Qh,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(Ms,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},na={h:0,s:0,l:0};function il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Fd(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=il(a,r,t+1/3),this.g=il(a,r,t),this.b=il(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return se.fromWorkingColorSpace(qe.copy(this),t),Math.round(Be(qe.r*255,0,255))*65536+Math.round(Be(qe.g*255,0,255))*256+Math.round(Be(qe.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Ye){se.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(na);let n=ko(Ai.h,na.h,e),s=ko(Ai.s,na.s,e),r=ko(Ai.l,na.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Ft;Ft.NAMES=nf;var Kd=0,mi=class extends Di{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=fi(),this.name="",this.blending=Ds,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=yl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_l&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zn=class extends mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new L,ia=new st,ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}};var Ua=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Na=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},jd=0,_n=new de,sl=new ke,Ss=new L,hn=new ts,lr=new ts,Fe=new L,Ie=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ef(t)?Na:Ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(hn.min,lr.min),hn.expandByPoint(Fe),Fe.addVectors(hn.max,lr.max),hn.expandByPoint(Fe)):(hn.expandByPoint(lr.min),hn.expandByPoint(lr.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fe.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),Fe.add(Ss)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let c=new L,h=new L,u=new L,f=new st,d=new st,g=new st,x=new L,m=new L;function p(I,b,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[I].add(x),o[b].add(x),o[y].add(x),l[I].add(m),l[b].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,b=E.length;I<b;++I){let y=E[I],C=y.start,k=y.count;for(let P=C,B=C+k;P<B;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let w=new L,_=new L,N=new L,A=new L;function M(I){N.fromBufferAttribute(s,I),A.copy(N);let b=o[I];w.copy(b),w.sub(N.multiplyScalar(N.dot(b))).normalize(),_.crossVectors(A,b);let C=_.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,C)}for(let I=0,b=E.length;I<b;++I){let y=E[I],C=y.start,k=y.count;for(let P=C,B=C+k;P<B;P+=3)M(t.getX(P+0)),M(t.getX(P+1)),M(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new de,Wi=new yr,sa=new Vs,eu=new L,ra=new L,aa=new L,oa=new L,rl=new L,la=new L,nu=new L,ca=new L,fe=class extends ke{constructor(t=new Ie,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(rl.fromBufferAttribute(u,t),a?la.addScaledVector(rl,h):la.addScaledVector(rl.sub(e),h))}e.add(la)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(sa.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(sa,eu)===null||Wi.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],E=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=E,N=w;_<N;_+=3){let A=o.getX(_),M=o.getX(_+1),I=o.getX(_+2);s=ha(this,p,t,n,c,h,u,A,M,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let E=o.getX(m),w=o.getX(m+1),_=o.getX(m+2);s=ha(this,a,t,n,c,h,u,E,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],E=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=E,N=w;_<N;_+=3){let A=_,M=_+1,I=_+2;s=ha(this,p,t,n,c,h,u,A,M,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let E=m,w=m+1,_=m+2;s=ha(this,a,t,n,c,h,u,E,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qd(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:i}}function ha(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ra),i.getVertexPosition(l,aa),i.getVertexPosition(c,oa);let h=Qd(i,t,e,n,ra,aa,oa,nu);if(h){let u=new L;Ci.getBarycoord(nu,ra,aa,oa,u),s&&(h.uv=Ci.getInterpolatedAttribute(s,o,l,c,u,new st)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,l,c,u,new st)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};Ci.getNormal(ra,aa,oa,f.normal),h.face=f,h.barycoord=u}return h}var tn=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function g(x,m,p,E,w,_,N,A,M,I,b){let y=_/M,C=N/I,k=_/2,P=N/2,B=A/2,X=M+1,V=I+1,nt=0,q=0,ut=new L;for(let yt=0;yt<V;yt++){let Et=yt*C-P;for(let Vt=0;Vt<X;Vt++){let ae=Vt*y-k;ut[x]=ae*E,ut[m]=Et*w,ut[p]=B,c.push(ut.x,ut.y,ut.z),ut[x]=0,ut[m]=0,ut[p]=A>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Vt/M),u.push(1-yt/I),nt+=1}}for(let yt=0;yt<I;yt++)for(let Et=0;Et<M;Et++){let Vt=f+Et+X*yt,ae=f+Et+X*(yt+1),j=f+(Et+1)+X*(yt+1),ot=f+(Et+1)+X*yt;l.push(Vt,ae,ot),l.push(ae,j,ot),q+=6}o.addGroup(d,q,b),d+=q,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=Gs(i[e]);for(let s in n)t[s]=n[s]}return t}function tp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var ep={clone:Gs,merge:je},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},za=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new L,iu=new st,su=new st,Qe=class extends za{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rc*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ws=-90,Es=1,cc=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(ws,Es,t,e);s.layers=this.layers,this.add(s);let r=new Qe(ws,Es,t,e);r.layers=this.layers,this.add(r);let a=new Qe(ws,Es,t,e);a.layers=this.layers,this.add(a);let o=new Qe(ws,Es,t,e);o.layers=this.layers,this.add(o);let l=new Qe(ws,Es,t,e);l.layers=this.layers,this.add(l);let c=new Qe(ws,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fa=class extends dn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Os,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hc=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Ii});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===ji&&(e.minFilter=un),new cc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},al=new L,sp=new L,rp=new Xt,Nn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=al.subVectors(n,e).cross(sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rp.getNormalMatrix(t),s=this.coplanarPoint(al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Vs,ua=new L,Mr=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],E=s[13],w=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-d,_-p).normalize(),n[1].setComponents(l+r,f+c,m+d,_+p).normalize(),n[2].setComponents(l+a,f+h,m+g,_+E).normalize(),n[3].setComponents(l-a,f-h,m-g,_-E).normalize(),n[4].setComponents(l-o,f-u,m-x,_-w).normalize(),e===ui)n[5].setComponents(l+o,f+u,m+x,_+w).normalize();else if(e===Ia)n[5].setComponents(o,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ap(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kn=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let E=p*f-a;for(let w=0;w<c;w++){let _=w*u-r;g.push(_,-E,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let w=E+c*p,_=E+c*(p+1),N=E+1+c*(p+1),A=E+1+c*p;d.push(w,_,A),d.push(_,N,A)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ip=`#define PI 3.141592653589793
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
} // validated`,Pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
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
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`struct PhysicalMaterial {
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
}`,am=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
#endif`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,o0=`uniform sampler2D t2D;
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
}`,c0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`#include <common>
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
}`,d0=`#if DEPTH_PACKING == 3200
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
}`,p0=`#define DISTANCE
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
}`,m0=`#define DISTANCE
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
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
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
}`,v0=`#include <common>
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
}`,M0=`uniform vec3 diffuse;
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
}`,b0=`#define LAMBERT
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
}`,S0=`#define LAMBERT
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
}`,w0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,A0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,P0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,N0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,O0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:op,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:hp,alphatest_fragment:up,alphatest_pars_fragment:fp,aomap_fragment:dp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:xp,beginnormal_vertex:_p,bsdfs:yp,iridescence_fragment:vp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:bp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Ep,color_fragment:Tp,color_pars_fragment:Ap,color_pars_vertex:Rp,color_vertex:Cp,common:Ip,cube_uv_reflection_fragment:Pp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Dp,displacementmap_vertex:Up,emissivemap_fragment:Np,emissivemap_pars_fragment:zp,colorspace_fragment:Fp,colorspace_pars_fragment:Op,envmap_fragment:Bp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Hp,envmap_pars_vertex:Vp,envmap_physical_pars_fragment:Qp,envmap_vertex:Gp,fog_vertex:Wp,fog_pars_vertex:Xp,fog_fragment:qp,fog_pars_fragment:Yp,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:$p,lights_lambert_fragment:Jp,lights_lambert_pars_fragment:Kp,lights_pars_begin:jp,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:am,lights_fragment_maps:om,lights_fragment_end:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:fm,map_fragment:dm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:xm,metalnessmap_pars_fragment:_m,morphinstance_vertex:ym,morphcolor_vertex:vm,morphnormal_vertex:Mm,morphtarget_pars_vertex:bm,morphtarget_vertex:Sm,normal_fragment_begin:wm,normal_fragment_maps:Em,normal_pars_fragment:Tm,normal_pars_vertex:Am,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Um,packing:Nm,premultiplied_alpha_fragment:zm,project_vertex:Fm,dithering_fragment:Om,dithering_pars_fragment:Bm,roughnessmap_fragment:km,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:Zm,skinnormal_vertex:$m,specularmap_fragment:Jm,specularmap_pars_fragment:Km,tonemapping_fragment:jm,tonemapping_pars_fragment:Qm,transmission_fragment:t0,transmission_pars_fragment:e0,uv_pars_fragment:n0,uv_pars_vertex:i0,uv_vertex:s0,worldpos_vertex:r0,background_vert:a0,background_frag:o0,backgroundCube_vert:l0,backgroundCube_frag:c0,cube_vert:h0,cube_frag:u0,depth_vert:f0,depth_frag:d0,distanceRGBA_vert:p0,distanceRGBA_frag:m0,equirect_vert:g0,equirect_frag:x0,linedashed_vert:_0,linedashed_frag:y0,meshbasic_vert:v0,meshbasic_frag:M0,meshlambert_vert:b0,meshlambert_frag:S0,meshmatcap_vert:w0,meshmatcap_frag:E0,meshnormal_vert:T0,meshnormal_frag:A0,meshphong_vert:R0,meshphong_frag:C0,meshphysical_vert:I0,meshphysical_frag:P0,meshtoon_vert:L0,meshtoon_frag:D0,points_vert:U0,points_frag:N0,shadow_vert:z0,shadow_frag:F0,sprite_vert:O0,sprite_frag:B0},ft={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Xn={basic:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:je([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:je([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:je([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:je([ft.points,ft.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:je([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:je([ft.common,ft.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:je([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:je([ft.sprite,ft.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:je([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:je([ft.lights,ft.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Xn.physical={uniforms:je([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var fa={r:0,b:0,g:0},qi=new yn,k0=new de;function H0(i,t,e,n,s,r,a){let o=new Ft(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?e:t).get(w)),w}function x(E){let w=!1,_=g(E);_===null?p(o,l):_&&_.isColor&&(p(_,1),w=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,w){let _=g(w);_&&(_.isCubeTexture||_.mapping===ro)?(h===void 0&&(h=new fe(new tn(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Gs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(w.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(qi)),h.material.toneMapped=se.getTransfer(_.colorSpace)!==he,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new fe(new kn(2,2),new He({name:"BackgroundMaterial",uniforms:Gs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=se.getTransfer(_.colorSpace)!==he,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,w){E.getRGB(fa,sf(i)),n.buffers.color.setClear(fa.r,fa.g,fa.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:x,addToRenderList:m}}function V0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,C,k,P,B){let X=!1,V=u(P,k,C);r!==V&&(r=V,c(r.object)),X=d(y,P,k,B),X&&g(y,P,k,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(y,C,k,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,k){let P=k.wireframe===!0,B=n[y.id];B===void 0&&(B={},n[y.id]=B);let X=B[C.id];X===void 0&&(X={},B[C.id]=X);let V=X[P];return V===void 0&&(V=f(l()),X[P]=V),V}function f(y){let C=[],k=[],P=[];for(let B=0;B<e;B++)C[B]=0,k[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:P,object:y,attributes:{},index:null}}function d(y,C,k,P){let B=r.attributes,X=C.attributes,V=0,nt=k.getAttributes();for(let q in nt)if(nt[q].location>=0){let yt=B[q],Et=X[q];if(Et===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(Et=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(Et=y.instanceColor)),yt===void 0||yt.attribute!==Et||Et&&yt.data!==Et.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function g(y,C,k,P){let B={},X=C.attributes,V=0,nt=k.getAttributes();for(let q in nt)if(nt[q].location>=0){let yt=X[q];yt===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor));let Et={};Et.attribute=yt,yt&&yt.data&&(Et.data=yt.data),B[q]=Et,V++}r.attributes=B,r.attributesNum=V,r.index=P}function x(){let y=r.newAttributes;for(let C=0,k=y.length;C<k;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){let k=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;k[y]=1,P[y]===0&&(i.enableVertexAttribArray(y),P[y]=1),B[y]!==C&&(i.vertexAttribDivisor(y,C),B[y]=C)}function E(){let y=r.newAttributes,C=r.enabledAttributes;for(let k=0,P=C.length;k<P;k++)C[k]!==y[k]&&(i.disableVertexAttribArray(k),C[k]=0)}function w(y,C,k,P,B,X,V){V===!0?i.vertexAttribIPointer(y,C,k,B,X):i.vertexAttribPointer(y,C,k,P,B,X)}function _(y,C,k,P){x();let B=P.attributes,X=k.getAttributes(),V=C.defaultAttributeValues;for(let nt in X){let q=X[nt];if(q.location>=0){let ut=B[nt];if(ut===void 0&&(nt==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),nt==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),ut!==void 0){let yt=ut.normalized,Et=ut.itemSize,Vt=t.get(ut);if(Vt===void 0)continue;let ae=Vt.buffer,j=Vt.type,ot=Vt.bytesPerElement,Tt=j===i.INT||j===i.UNSIGNED_INT||ut.gpuType===Zc;if(ut.isInterleavedBufferAttribute){let ct=ut.data,Dt=ct.stride,kt=ut.offset;if(ct.isInstancedInterleavedBuffer){for(let zt=0;zt<q.locationSize;zt++)p(q.location+zt,ct.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let zt=0;zt<q.locationSize;zt++)m(q.location+zt);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let zt=0;zt<q.locationSize;zt++)w(q.location+zt,Et/q.locationSize,j,yt,Dt*ot,(kt+Et/q.locationSize*zt)*ot,Tt)}else{if(ut.isInstancedBufferAttribute){for(let ct=0;ct<q.locationSize;ct++)p(q.location+ct,ut.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let ct=0;ct<q.locationSize;ct++)m(q.location+ct);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ct=0;ct<q.locationSize;ct++)w(q.location+ct,Et/q.locationSize,j,yt,Et*ot,Et/q.locationSize*ct*ot,Tt)}}else if(V!==void 0){let yt=V[nt];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(q.location,yt);break;case 3:i.vertexAttrib3fv(q.location,yt);break;case 4:i.vertexAttrib4fv(q.location,yt);break;default:i.vertexAttrib1fv(q.location,yt)}}}}E()}function N(){I();for(let y in n){let C=n[y];for(let k in C){let P=C[k];for(let B in P)h(P[B].object),delete P[B];delete C[k]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let k in C){let P=C[k];for(let B in P)h(P[B].object),delete P[B];delete C[k]}delete n[y.id]}function M(y){for(let C in n){let k=n[C];if(k[y.id]===void 0)continue;let P=k[y.id];for(let B in P)h(P[B].object),delete P[B];delete k[y.id]}}function I(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function G0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function W0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Fn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let I=M===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==pi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==hi&&!I)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:N,maxSamples:A}}function X0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Nn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,w=E*4,_=p.clippingState||null;l.value=_,_=h(g,f,w,d);for(let N=0;N!==w;++N)_[N]=e[N];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,_=d;w!==x;++w,_+=4)a.copy(u[w]).applyMatrix4(E,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function q0(i){let t=new WeakMap;function e(a,o){return o===Al?a.mapping=Os:o===Rl&&(a.mapping=Bs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Al||o===Rl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new hc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ws=class extends za{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ps=4,ru=[.125,.215,.35,.446,.526,.582],Ji=20,ol=new Ws,au=new Ft,ll=null,cl=0,hl=0,ul=!1,Zi=(1+Math.sqrt(5))/2,Ts=1/Zi,ou=[new L(-Zi,Ts,0),new L(Zi,Ts,0),new L(-Ts,0,Zi),new L(Ts,0,Zi),new L(0,Zi,-Ts),new L(0,Zi,Ts),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Oa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ll,cl,hl),this._renderer.xr.enabled=ul,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Pr,format:Fn,colorSpace:Js,depthBuffer:!1},s=lu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y0(r)),this._blurMaterial=Z0(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,ol)}_sceneToCubeUV(t,e,n,s){let o=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(au),h.toneMapping=Pi,h.autoClear=!1;let d=new Zn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new fe(new tn,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(au),x=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):E===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let w=this._cubeSize;da(s,E*w,p>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Os||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;da(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ol)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ou[(s-r-1)%ou.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new fe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ji-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ji;m>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);let p=[],E=0;for(let M=0;M<Ji;++M){let I=M/x,b=Math.exp(-I*I/2);p.push(b),M===0?E+=b:M<m&&(E+=2*b)}for(let M=0;M<p.length;M++)p[M]=p[M]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let _=this._sizeLods[s],N=3*_*(s>w-Ps?s-w+Ps:0),A=4*(this._cubeSize-_);da(e,N,A,3*_,2*_),l.setRenderTarget(e),l.render(u,ol)}};function Y0(i){let t=[],e=[],n=[],s=i,r=i-Ps+1+ru.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ps?l=ru[a-i+Ps-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,E=new Float32Array(x*g*d),w=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let A=0;A<d;A++){let M=A%3*2/3-1,I=A>2?0:-1,b=[M,I,0,M+2/3,I,0,M+2/3,I+1,0,M,I,0,M+2/3,I+1,0,M,I+1,0];E.set(b,x*g*A),w.set(f,m*g*A);let y=[A,A,A,A,A,A];_.set(y,p*g*A)}let N=new Ie;N.setAttribute("position",new ye(E,x)),N.setAttribute("uv",new ye(w,m)),N.setAttribute("faceIndex",new ye(_,p)),t.push(N),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lu(i,t,e){let n=new Bn(i,t,e);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Z0(i,t,e){let n=new Float32Array(Ji),s=new L(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:th(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function cu(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:th(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function hu(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function th(){return`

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
	`}function $0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Al||l===Rl,h=l===Os||l===Bs;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Oa(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Oa(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function J0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function K0(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let E=d.array;x=d.version;for(let w=0,_=E.length;w<_;w+=3){let N=E[w+0],A=E[w+1],M=E[w+2];f.push(N,A,A,M,M,N)}}else if(g!==void 0){let E=g.array;x=g.version;for(let w=0,_=E.length/3-1;w<_;w+=3){let N=w+0,A=w+1,M=w+2;f.push(N,A,A,M,M,N)}}else return;let m=new(ef(f)?Na:Ua)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function j0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*x[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Q0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tg(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let _=o.attributes.position.count*w,N=1;_>t.maxTextureSize&&(N=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*N*4*u),M=new Da(A,_,N,u);M.type=hi,M.needsUpdate=!0;let I=w*4;for(let y=0;y<u;y++){let C=m[y],k=p[y],P=E[y],B=_*N*4*y;for(let X=0;X<C.count;X++){let V=X*I;d===!0&&(s.fromBufferAttribute(C,X),A[B+V+0]=s.x,A[B+V+1]=s.y,A[B+V+2]=s.z,A[B+V+3]=0),g===!0&&(s.fromBufferAttribute(k,X),A[B+V+4]=s.x,A[B+V+5]=s.y,A[B+V+6]=s.z,A[B+V+7]=0),x===!0&&(s.fromBufferAttribute(P,X),A[B+V+8]=s.x,A[B+V+9]=s.y,A[B+V+10]=s.z,A[B+V+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new st(_,N)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function eg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ba=class extends dn{constructor(t,e,n,s,r,a,o,l,c,h=Us){if(h!==Us&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Us&&(n=Qi),n===void 0&&h===Hs&&(n=ks),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},af=new dn,uu=new Ba(1,1),of=new Da,lf=new lc,cf=new Fa,fu=[],du=[],pu=new Float32Array(16),mu=new Float32Array(9),gu=new Float32Array(4);function Ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oo(i,t){let e=du[t];e===void 0&&(e=new Int32Array(t),du[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;gu.set(n),i.uniformMatrix2fv(this.addr,!1,gu),Ne(e,n)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;mu.set(n),i.uniformMatrix3fv(this.addr,!1,mu),Ne(e,n)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;pu.set(n),i.uniformMatrix4fv(this.addr,!1,pu),Ne(e,n)}}function cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uu.compareFunction=tf,r=uu):r=af,e.setTexture2D(t||r,s)}function _g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lf,s)}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||cf,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||of,s)}function Mg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return fg;case 5125:return dg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return vg}}function bg(i,t){i.uniform1fv(this.addr,t)}function Sg(i,t){let e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function wg(i,t){let e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function Eg(i,t){let e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function Tg(i,t){let e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ag(i,t){let e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rg(i,t){let e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cg(i,t){i.uniform1iv(this.addr,t)}function Ig(i,t){i.uniform2iv(this.addr,t)}function Pg(i,t){i.uniform3iv(this.addr,t)}function Lg(i,t){i.uniform4iv(this.addr,t)}function Dg(i,t){i.uniform1uiv(this.addr,t)}function Ug(i,t){i.uniform2uiv(this.addr,t)}function Ng(i,t){i.uniform3uiv(this.addr,t)}function zg(i,t){i.uniform4uiv(this.addr,t)}function Fg(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||af,r[a])}function Og(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lf,r[a])}function Bg(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||cf,r[a])}function kg(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||of,r[a])}function Hg(i){switch(i){case 5126:return bg;case 35664:return Sg;case 35665:return wg;case 35666:return Eg;case 35674:return Tg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ug;case 36295:return Ng;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return kg}}var uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mg(e.type)}},fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hg(e.type)}},dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function xu(i,t){i.seq.push(t),i.map[t.id]=t}function Vg(i,t,e){let n=i.name,s=n.length;for(fl.lastIndex=0;;){let r=fl.exec(n),a=fl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xu(e,c===void 0?new uc(o,i,t):new fc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new dc(o),xu(e,u)),e=u}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Vg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _u(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gg=37297,Wg=0;function Xg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var yu=new Xt;function qg(i){se._getMatrix(yu,se.workingColorSpace,i);let t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case ao:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xg(i.getShaderSource(t),a)}else return s}function Yg(i,t){let e=qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zg(i,t){let e;switch(t){case yd:e="Linear";break;case vd:e="Reinhard";break;case Md:e="Cineon";break;case bd:e="ACESFilmic";break;case wd:e="AgX";break;case Ed:e="Neutral";break;case Sd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pa=new L;function $g(){se.getLuminanceCoefficients(pa);let i=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function Kg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function dr(i){return i!==""}function Mu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(Qg,ex)}var tx=new Map;function ex(i,t){let e=Yt[t];if(e===void 0){let n=tx.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pc(e)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(nx,ix)}function ix(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function rx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case Bs:t="ENVMAP_TYPE_CUBE";break;case ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ax(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Bs&&(t="ENVMAP_MODE_REFRACTION"),t}function ox(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yc:t="ENVMAP_BLENDING_MULTIPLY";break;case xd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function lx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sx(e),c=rx(e),h=ax(e),u=ox(e),f=lx(e),d=Jg(e),g=Kg(r),x=s.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),p.length>0&&(p+=`
`)):(m=[wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),p=[wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Pi?Zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),$g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),a=pc(a),a=Mu(a,e),a=bu(a,e),o=pc(o),o=Mu(o,e),o=bu(o,e),a=Su(a),o=Su(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=E+m+a,_=E+p+o,N=_u(s,s.VERTEX_SHADER,w),A=_u(s,s.FRAGMENT_SHADER,_);s.attachShader(x,N),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(C){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(N).trim(),B=s.getShaderInfoLog(A).trim(),X=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,N,A);else{let nt=vu(s,N,"vertex"),q=vu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+nt+`
`+q)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(P===""||B==="")&&(V=!1);V&&(C.diagnostics={runnable:X,programLog:k,vertexShader:{log:P,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(N),s.deleteShader(A),I=new zs(s,x),b=jg(s,x)}let I;this.getUniforms=function(){return I===void 0&&M(this),I};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Gg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=A,this}var hx=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gc(t),e.set(t,n)),n}},gc=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function ux(i,t,e,n,s,r,a){let o=new vr,l=new mc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,C,k,P){let B=k.fog,X=P.geometry,V=b.isMeshStandardMaterial?k.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),q=nt&&nt.mapping===ro?nt.image.height:null,ut=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Et=yt!==void 0?yt.length:0,Vt=0;X.morphAttributes.position!==void 0&&(Vt=1),X.morphAttributes.normal!==void 0&&(Vt=2),X.morphAttributes.color!==void 0&&(Vt=3);let ae,j,ot,Tt;if(ut){let ce=Xn[ut];ae=ce.vertexShader,j=ce.fragmentShader}else ae=b.vertexShader,j=b.fragmentShader,l.update(b),ot=l.getVertexShaderID(b),Tt=l.getFragmentShaderID(b);let ct=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),kt=P.isInstancedMesh===!0,zt=P.isBatchedMesh===!0,ie=!!b.map,tt=!!b.matcap,at=!!nt,R=!!b.aoMap,Pt=!!b.lightMap,it=!!b.bumpMap,bt=!!b.normalMap,ht=!!b.displacementMap,Ut=!!b.emissiveMap,vt=!!b.metalnessMap,T=!!b.roughnessMap,v=b.anisotropy>0,H=b.clearcoat>0,J=b.dispersion>0,et=b.iridescence>0,K=b.sheen>0,At=b.transmission>0,dt=v&&!!b.anisotropyMap,Mt=H&&!!b.clearcoatMap,Kt=H&&!!b.clearcoatNormalMap,rt=H&&!!b.clearcoatRoughnessMap,St=et&&!!b.iridescenceMap,Nt=et&&!!b.iridescenceThicknessMap,Bt=K&&!!b.sheenColorMap,wt=K&&!!b.sheenRoughnessMap,ee=!!b.specularMap,qt=!!b.specularColorMap,xe=!!b.specularIntensityMap,z=At&&!!b.transmissionMap,pt=At&&!!b.thicknessMap,Y=!!b.gradientMap,Q=!!b.alphaMap,_t=b.alphaTest>0,gt=!!b.alphaHash,Gt=!!b.extensions,Re=Pi;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Re=i.toneMapping);let We={shaderID:ut,shaderType:b.type,shaderName:b.name,vertexShader:ae,fragmentShader:j,defines:b.defines,customVertexShaderID:ot,customFragmentShaderID:Tt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:zt,batchingColor:zt&&P._colorsTexture!==null,instancing:kt,instancingColor:kt&&P.instanceColor!==null,instancingMorph:kt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Js,alphaToCoverage:!!b.alphaToCoverage,map:ie,matcap:tt,envMap:at,envMapMode:at&&nt.mapping,envMapCubeUVHeight:q,aoMap:R,lightMap:Pt,bumpMap:it,normalMap:bt,displacementMap:f&&ht,emissiveMap:Ut,normalMapObjectSpace:bt&&b.normalMapType===Cd,normalMapTangentSpace:bt&&b.normalMapType===Qu,metalnessMap:vt,roughnessMap:T,anisotropy:v,anisotropyMap:dt,clearcoat:H,clearcoatMap:Mt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:rt,dispersion:J,iridescence:et,iridescenceMap:St,iridescenceThicknessMap:Nt,sheen:K,sheenColorMap:Bt,sheenRoughnessMap:wt,specularMap:ee,specularColorMap:qt,specularIntensityMap:xe,transmission:At,transmissionMap:z,thicknessMap:pt,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Ds&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:gt,combine:b.combine,mapUv:ie&&x(b.map.channel),aoMapUv:R&&x(b.aoMap.channel),lightMapUv:Pt&&x(b.lightMap.channel),bumpMapUv:it&&x(b.bumpMap.channel),normalMapUv:bt&&x(b.normalMap.channel),displacementMapUv:ht&&x(b.displacementMap.channel),emissiveMapUv:Ut&&x(b.emissiveMap.channel),metalnessMapUv:vt&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:dt&&x(b.anisotropyMap.channel),clearcoatMapUv:Mt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(b.sheenRoughnessMap.channel),specularMapUv:ee&&x(b.specularMap.channel),specularColorMapUv:qt&&x(b.specularColorMap.channel),specularIntensityMapUv:xe&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:pt&&x(b.thicknessMap.channel),alphaMapUv:Q&&x(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(bt||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!X.attributes.uv&&(ie||Q),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:P.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:ie&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zn,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Gt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&b.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)y.push(C),y.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(E(y,b),w(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function E(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function w(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let y=g[b.type],C;if(y){let k=Xn[y];C=ep.clone(k.uniforms)}else C=b.uniforms;return C}function N(b,y){let C;for(let k=0,P=h.length;k<P;k++){let B=h[k];if(B.cacheKey===y){C=B,++C.usedTimes;break}}return C===void 0&&(C=new cx(i,y,b,r),h.push(C)),C}function A(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function M(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:N,releaseProgram:A,releaseShaderCache:M,programs:h,dispose:I}}function fx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Eu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||dx),n.length>1&&n.sort(f||Eu),s.length>1&&s.sort(f||Eu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function px(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Tu,i.set(n,[a])):s>=r.length?(a=new Tu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ft};break;case"SpotLight":e={position:new L,direction:new L,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xx=0;function _x(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yx(i){let t=new mx,e=gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new de,a=new de;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,E=0,w=0,_=0,N=0,A=0,M=0;c.sort(_x);for(let b=0,y=c.length;b<y;b++){let C=c[b],k=C.color,P=C.intensity,B=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=k.r*P,u+=k.g*P,f+=k.b*P;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],P);M++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let nt=C.shadow,q=e.get(C);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=C.shadow.matrix,E++}n.directional[d]=V,d++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(k).multiplyScalar(P),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[x]=V;let nt=C.shadow;if(C.map&&(n.spotLightMap[N]=C.map,N++,nt.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=nt.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=X,_++}x++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(k).multiplyScalar(P),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=V,m++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let nt=C.shadow,q=e.get(C);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,q.shadowCameraNear=nt.camera.near,q.shadowCameraFar=nt.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=V,g++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(P),V.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==_||I.numSpotMaps!==N||I.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+N-A,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=M,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=_,I.numSpotMaps=N,I.numLightProbes=M,n.version=xx++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let w=c[p];if(w.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(w.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Au(i){let t=new yx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function vx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Au(i),t.set(s,[o])):r>=a.length?(o=new Au(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xc=class extends mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_c=class extends mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`;function Sx(i,t,e){let n=new Mr,s=new st,r=new st,a=new Ce,o=new xc({depthPacking:Rd}),l=new _c,c={},h=e.maxTextureSize,u={[Li]:Ze,[Ze]:Li,[zn]:zn},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Mx,fragmentShader:bx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ie;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let p=this.type;this.render=function(A,M,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ii),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let P=p!==ci&&this.type===ci,B=p===ci&&this.type!==ci;for(let X=0,V=A.length;X<V;X++){let nt=A[X],q=nt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ut=q.getFrameExtents();if(s.multiply(ut),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,q.mapSize.y=r.y)),q.map===null||P===!0||B===!0){let Et=this.type!==ci?{minFilter:On,magFilter:On}:{};q.map!==null&&q.map.dispose(),q.map=new Bn(s.x,s.y,Et),q.map.texture.name=nt.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let yt=q.getViewportCount();for(let Et=0;Et<yt;Et++){let Vt=q.getViewport(Et);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),k.viewport(a),q.updateMatrices(nt,Et),n=q.getFrustum(),_(M,I,q.camera,nt,this.type)}q.isPointLightShadow!==!0&&this.type===ci&&E(q,I),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,C)};function E(A,M){let I=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Bn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(M,null,I,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(M,null,I,d,x,null)}function w(A,M,I,b){let y=null,C=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=I.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let k=y.uuid,P=M.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let X=B[P];X===void 0&&(X=y.clone(),B[P]=X,M.addEventListener("dispose",N)),y=X}if(y.visible=M.visible,y.wireframe=M.wireframe,b===ci?y.side=M.shadowSide!==null?M.shadowSide:M.side:y.side=M.shadowSide!==null?M.shadowSide:u[M.side],y.alphaMap=M.alphaMap,y.alphaTest=M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=i.properties.get(y);k.light=I}return y}function _(A,M,I,b,y){if(A.visible===!1)return;if(A.layers.test(M.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===ci)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let P=t.update(A),B=A.material;if(Array.isArray(B)){let X=P.groups;for(let V=0,nt=X.length;V<nt;V++){let q=X[V],ut=B[q.materialIndex];if(ut&&ut.visible){let yt=w(A,ut,b,y);A.onBeforeShadow(i,A,M,I,P,yt,q),i.renderBufferDirect(I,null,P,yt,A,q),A.onAfterShadow(i,A,M,I,P,yt,q)}}}else if(B.visible){let X=w(A,B,b,y);A.onBeforeShadow(i,A,M,I,P,X,null),i.renderBufferDirect(I,null,P,X,A,null),A.onAfterShadow(i,A,M,I,P,X,null)}}let k=A.children;for(let P=0,B=k.length;P<B;P++)_(k[P],M,I,b,y)}function N(A){A.target.removeEventListener("dispose",N);for(let I in c){let b=c[I],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var wx={[vl]:Ml,[bl]:El,[Sl]:Tl,[Fs]:wl,[Ml]:vl,[El]:bl,[Tl]:Sl,[wl]:Fs};function Ex(i,t){function e(){let z=!1,pt=new Ce,Y=null,Q=new Ce(0,0,0,0);return{setMask:function(_t){Y!==_t&&!z&&(i.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){z=_t},setClear:function(_t,gt,Gt,Re,We){We===!0&&(_t*=Re,gt*=Re,Gt*=Re),pt.set(_t,gt,Gt,Re),Q.equals(pt)===!1&&(i.clearColor(_t,gt,Gt,Re),Q.copy(pt))},reset:function(){z=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let z=!1,pt=!1,Y=null,Q=null,_t=null;return{setReversed:function(gt){if(pt!==gt){let Gt=t.get("EXT_clip_control");pt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let Re=_t;_t=null,this.setClear(Re)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?ct(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(gt){Y!==gt&&!z&&(i.depthMask(gt),Y=gt)},setFunc:function(gt){if(pt&&(gt=wx[gt]),Q!==gt){switch(gt){case vl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=gt}},setLocked:function(gt){z=gt},setClear:function(gt){_t!==gt&&(pt&&(gt=1-gt),i.clearDepth(gt),_t=gt)},reset:function(){z=!1,Y=null,Q=null,_t=null,pt=!1}}}function s(){let z=!1,pt=null,Y=null,Q=null,_t=null,gt=null,Gt=null,Re=null,We=null;return{setTest:function(ce){z||(ce?ct(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(ce){pt!==ce&&!z&&(i.stencilMask(ce),pt=ce)},setFunc:function(ce,In,ni){(Y!==ce||Q!==In||_t!==ni)&&(i.stencilFunc(ce,In,ni),Y=ce,Q=In,_t=ni)},setOp:function(ce,In,ni){(gt!==ce||Gt!==In||Re!==ni)&&(i.stencilOp(ce,In,ni),gt=ce,Gt=In,Re=ni)},setLocked:function(ce){z=ce},setClear:function(ce){We!==ce&&(i.clearStencil(ce),We=ce)},reset:function(){z=!1,pt=null,Y=null,Q=null,_t=null,gt=null,Gt=null,Re=null,We=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,E=null,w=null,_=null,N=null,A=null,M=new Ft(0,0,0),I=0,b=!1,y=null,C=null,k=null,P=null,B=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,nt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=nt>=1):q.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=nt>=2);let ut=null,yt={},Et=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),ae=new Ce().fromArray(Et),j=new Ce().fromArray(Vt);function ot(z,pt,Y,Q){let _t=new Uint8Array(4),gt=i.createTexture();i.bindTexture(z,gt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Y;Gt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(pt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return gt}let Tt={};Tt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(Fs),it(!1),bt(Ih),ct(i.CULL_FACE),R(Ii);function ct(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Dt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function kt(z,pt){return u[z]!==pt?(i.bindFramebuffer(z,pt),u[z]=pt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function zt(z,pt){let Y=d,Q=!1;if(z){Y=f.get(pt),Y===void 0&&(Y=[],f.set(pt,Y));let _t=z.textures;if(Y.length!==_t.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Gt=_t.length;gt<Gt;gt++)Y[gt]=i.COLOR_ATTACHMENT0+gt;Y.length=_t.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function ie(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let tt={[$i]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};tt[id]=i.MIN,tt[sd]=i.MAX;let at={[rd]:i.ZERO,[$s]:i.ONE,[ad]:i.SRC_COLOR,[_l]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[ld]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[yl]:i.ONE_MINUS_SRC_ALPHA,[ud]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[dd]:i.CONSTANT_COLOR,[pd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function R(z,pt,Y,Q,_t,gt,Gt,Re,We,ce){if(z===Ii){x===!0&&(Dt(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),z!==so){if(z!==m||ce!==b){if((p!==$i||_!==$i)&&(i.blendEquation(i.FUNC_ADD),p=$i,_=$i),ce)switch(z){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ph:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ph:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}E=null,w=null,N=null,A=null,M.set(0,0,0),I=0,m=z,b=ce}return}_t=_t||pt,gt=gt||Y,Gt=Gt||Q,(pt!==p||_t!==_)&&(i.blendEquationSeparate(tt[pt],tt[_t]),p=pt,_=_t),(Y!==E||Q!==w||gt!==N||Gt!==A)&&(i.blendFuncSeparate(at[Y],at[Q],at[gt],at[Gt]),E=Y,w=Q,N=gt,A=Gt),(Re.equals(M)===!1||We!==I)&&(i.blendColor(Re.r,Re.g,Re.b,We),M.copy(Re),I=We),m=z,b=!1}function Pt(z,pt){z.side===zn?Dt(i.CULL_FACE):ct(i.CULL_FACE);let Y=z.side===Ze;pt&&(Y=!Y),it(Y),z.blending===Ds&&z.transparent===!1?R(Ii):R(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Q=z.stencilWrite;o.setTest(Q),Q&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ut(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function bt(z){z!==Qf?(ct(i.CULL_FACE),z!==C&&(z===Ih?i.cullFace(i.BACK):z===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),C=z}function ht(z){z!==k&&(V&&i.lineWidth(z),k=z)}function Ut(z,pt,Y){z?(ct(i.POLYGON_OFFSET_FILL),(P!==pt||B!==Y)&&(i.polygonOffset(pt,Y),P=pt,B=Y)):Dt(i.POLYGON_OFFSET_FILL)}function vt(z){z?ct(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function T(z){z===void 0&&(z=i.TEXTURE0+X-1),ut!==z&&(i.activeTexture(z),ut=z)}function v(z,pt,Y){Y===void 0&&(ut===null?Y=i.TEXTURE0+X-1:Y=ut);let Q=yt[Y];Q===void 0&&(Q={type:void 0,texture:void 0},yt[Y]=Q),(Q.type!==z||Q.texture!==pt)&&(ut!==Y&&(i.activeTexture(Y),ut=Y),i.bindTexture(z,pt||Tt[z]),Q.type=z,Q.texture=pt)}function H(){let z=yt[ut];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(z){ae.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ae.copy(z))}function wt(z){j.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function ee(z,pt){let Y=c.get(pt);Y===void 0&&(Y=new WeakMap,c.set(pt,Y));let Q=Y.get(z);Q===void 0&&(Q=i.getUniformBlockIndex(pt,z.name),Y.set(z,Q))}function qt(z,pt){let Q=c.get(pt).get(z);l.get(pt)!==Q&&(i.uniformBlockBinding(pt,Q,z.__bindingPointIndex),l.set(pt,Q))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,yt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,E=null,w=null,_=null,N=null,A=null,M=new Ft(0,0,0),I=0,b=!1,y=null,C=null,k=null,P=null,B=null,ae.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Dt,bindFramebuffer:kt,drawBuffers:zt,useProgram:ie,setBlending:R,setMaterial:Pt,setFlipSided:it,setCullFace:bt,setLineWidth:ht,setPolygonOffset:Ut,setScissorTest:vt,activeTexture:T,bindTexture:v,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:St,texImage3D:Nt,updateUBOMapping:ee,uniformBlockBinding:qt,texStorage2D:Kt,texStorage3D:rt,texSubImage2D:K,texSubImage3D:At,compressedTexSubImage2D:dt,compressedTexSubImage3D:Mt,scissor:Bt,viewport:wt,reset:xe}}function Ru(i,t,e,n){let s=Tx(n);switch(e){case qu:return i*t;case Zu:return i*t;case $u:return i*t*2;case Ju:return i*t/s.components*s.byteLength;case Kc:return i*t/s.components*s.byteLength;case Ku:return i*t*2/s.components*s.byteLength;case jc:return i*t*2/s.components*s.byteLength;case Yu:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case Qc:return i*t*4/s.components*s.byteLength;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Ul:return Math.max(i,16)*Math.max(t,8)/4;case Pl:case Dl:return Math.max(i,8)*Math.max(t,8)/2;case Nl:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ra:case jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ju:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tx(i){switch(i){case pi:case Gu:return{byteLength:1,components:1};case _r:case Wu:case Pr:return{byteLength:2,components:1};case $c:case Jc:return{byteLength:2,components:4};case Qi:case Zc:case hi:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ax(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return d?new OffscreenCanvas(T,v):Pa("canvas")}function x(T,v,H){let J=1,et=vt(T);if((et.width>H||et.height>H)&&(J=H/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(J*et.width),At=Math.floor(J*et.height);u===void 0&&(u=g(K,At));let dt=v?g(K,At):u;return dt.width=K,dt.height=At,dt.getContext("2d").drawImage(T,0,0,K,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+At+")."),dt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,H,J,et=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=v;if(v===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),v===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),v===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),v===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),v===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),v===i.RGBA){let At=et?ao:se.getTransfer(J);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=At===he?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(T,v){let H;return T?v===null||v===Qi||v===ks?H=i.DEPTH24_STENCIL8:v===hi?H=i.DEPTH32F_STENCIL8:v===_r&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Qi||v===ks?H=i.DEPTH_COMPONENT24:v===hi?H=i.DEPTH_COMPONENT32F:v===_r&&(H=i.DEPTH_COMPONENT16),H}function N(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==On&&T.minFilter!==un?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){let v=T.target;v.removeEventListener("dispose",A),I(v),v.isVideoTexture&&h.delete(v)}function M(T){let v=T.target;v.removeEventListener("dispose",M),y(v)}function I(T){let v=n.get(T);if(v.__webglInit===void 0)return;let H=T.source,J=f.get(H);if(J){let et=J[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(T),Object.keys(J).length===0&&f.delete(H)}n.remove(T)}function b(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let H=T.source,J=f.get(H);delete J[v.__cacheKey],a.memory.textures--}function y(T){let v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let et=0;et<v.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(v.__webglFramebuffer[J][et]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=T.textures;for(let J=0,et=H.length;J<et;J++){let K=n.get(H[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[J])}n.remove(T)}let C=0;function k(){C=0}function P(){let T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function B(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function X(T,v){let H=n.get(T);if(T.isVideoTexture&&ht(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,T,v);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+v)}function V(T,v){let H=n.get(T);if(T.version>0&&H.__version!==T.version){j(H,T,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+v)}function nt(T,v){let H=n.get(T);if(T.version>0&&H.__version!==T.version){j(H,T,v);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+v)}function q(T,v){let H=n.get(T);if(T.version>0&&H.__version!==T.version){ot(H,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+v)}let ut={[Cl]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[Il]:i.MIRRORED_REPEAT},yt={[On]:i.NEAREST,[Td]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},Et={[Id]:i.NEVER,[zd]:i.ALWAYS,[Pd]:i.LESS,[tf]:i.LEQUAL,[Ld]:i.EQUAL,[Nd]:i.GEQUAL,[Dd]:i.GREATER,[Ud]:i.NOTEQUAL};function Vt(T,v){if(v.type===hi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===un||v.magFilter===Fo||v.magFilter===Zr||v.magFilter===ji||v.minFilter===un||v.minFilter===Fo||v.minFilter===Zr||v.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ut[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ut[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ut[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,yt[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,yt[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Et[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===On||v.minFilter!==Zr&&v.minFilter!==ji||v.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ae(T,v){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));let J=v.source,et=f.get(J);et===void 0&&(et={},f.set(J,et));let K=B(v);if(K!==T.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[K].usedTimes++;let At=et[T.__cacheKey];At!==void 0&&(et[T.__cacheKey].usedTimes--,At.usedTimes===0&&b(v)),T.__cacheKey=K,T.__webglTexture=et[K].texture}return H}function j(T,v,H){let J=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=i.TEXTURE_3D);let et=ae(T,v),K=v.source;e.bindTexture(J,T.__webglTexture,i.TEXTURE0+H);let At=n.get(K);if(K.version!==At.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let dt=se.getPrimaries(se.workingColorSpace),Mt=v.colorSpace===qn?null:se.getPrimaries(v.colorSpace),Kt=v.colorSpace===qn||dt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let rt=x(v.image,!1,s.maxTextureSize);rt=Ut(v,rt);let St=r.convert(v.format,v.colorSpace),Nt=r.convert(v.type),Bt=w(v.internalFormat,St,Nt,v.colorSpace,v.isVideoTexture);Vt(J,v);let wt,ee=v.mipmaps,qt=v.isVideoTexture!==!0,xe=At.__version===void 0||et===!0,z=K.dataReady,pt=N(v,rt);if(v.isDepthTexture)Bt=_(v.format===Hs,v.type),xe&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Bt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,rt.width,rt.height,0,St,Nt,null));else if(v.isDataTexture)if(ee.length>0){qt&&xe&&e.texStorage2D(i.TEXTURE_2D,pt,Bt,ee[0].width,ee[0].height);for(let Y=0,Q=ee.length;Y<Q;Y++)wt=ee[Y],qt?z&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,St,Nt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,Bt,wt.width,wt.height,0,St,Nt,wt.data);v.generateMipmaps=!1}else qt?(xe&&e.texStorage2D(i.TEXTURE_2D,pt,Bt,rt.width,rt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,St,Nt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,rt.width,rt.height,0,St,Nt,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){qt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Bt,ee[0].width,ee[0].height,rt.depth);for(let Y=0,Q=ee.length;Y<Q;Y++)if(wt=ee[Y],v.format!==Fn)if(St!==null)if(qt){if(z)if(v.layerUpdates.size>0){let _t=Ru(wt.width,wt.height,v.format,v.type);for(let gt of v.layerUpdates){let Gt=wt.data.subarray(gt*_t/wt.data.BYTES_PER_ELEMENT,(gt+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,gt,wt.width,wt.height,1,St,Gt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,rt.depth,St,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Bt,wt.width,wt.height,rt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,rt.depth,St,Nt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Bt,wt.width,wt.height,rt.depth,0,St,Nt,wt.data)}else{qt&&xe&&e.texStorage2D(i.TEXTURE_2D,pt,Bt,ee[0].width,ee[0].height);for(let Y=0,Q=ee.length;Y<Q;Y++)wt=ee[Y],v.format!==Fn?St!==null?qt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,St,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Bt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?z&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,St,Nt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,Bt,wt.width,wt.height,0,St,Nt,wt.data)}else if(v.isDataArrayTexture)if(qt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Bt,rt.width,rt.height,rt.depth),z)if(v.layerUpdates.size>0){let Y=Ru(rt.width,rt.height,v.format,v.type);for(let Q of v.layerUpdates){let _t=rt.data.subarray(Q*Y/rt.data.BYTES_PER_ELEMENT,(Q+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,St,Nt,_t)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,Nt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,rt.width,rt.height,rt.depth,0,St,Nt,rt.data);else if(v.isData3DTexture)qt?(xe&&e.texStorage3D(i.TEXTURE_3D,pt,Bt,rt.width,rt.height,rt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,Nt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,rt.width,rt.height,rt.depth,0,St,Nt,rt.data);else if(v.isFramebufferTexture){if(xe)if(qt)e.texStorage2D(i.TEXTURE_2D,pt,Bt,rt.width,rt.height);else{let Y=rt.width,Q=rt.height;for(let _t=0;_t<pt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Bt,Y,Q,0,St,Nt,null),Y>>=1,Q>>=1}}else if(ee.length>0){if(qt&&xe){let Y=vt(ee[0]);e.texStorage2D(i.TEXTURE_2D,pt,Bt,Y.width,Y.height)}for(let Y=0,Q=ee.length;Y<Q;Y++)wt=ee[Y],qt?z&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St,Nt,wt):e.texImage2D(i.TEXTURE_2D,Y,Bt,St,Nt,wt);v.generateMipmaps=!1}else if(qt){if(xe){let Y=vt(rt);e.texStorage2D(i.TEXTURE_2D,pt,Bt,Y.width,Y.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Nt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,St,Nt,rt);m(v)&&p(J),At.__version=K.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ot(T,v,H){if(v.image.length!==6)return;let J=ae(T,v),et=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);let K=n.get(et);if(et.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+H);let At=se.getPrimaries(se.workingColorSpace),dt=v.colorSpace===qn?null:se.getPrimaries(v.colorSpace),Mt=v.colorSpace===qn||At===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Kt=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,St=[];for(let Q=0;Q<6;Q++)!Kt&&!rt?St[Q]=x(v.image[Q],!0,s.maxCubemapSize):St[Q]=rt?v.image[Q].image:v.image[Q],St[Q]=Ut(v,St[Q]);let Nt=St[0],Bt=r.convert(v.format,v.colorSpace),wt=r.convert(v.type),ee=w(v.internalFormat,Bt,wt,v.colorSpace),qt=v.isVideoTexture!==!0,xe=K.__version===void 0||J===!0,z=et.dataReady,pt=N(v,Nt);Vt(i.TEXTURE_CUBE_MAP,v);let Y;if(Kt){qt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,ee,Nt.width,Nt.height);for(let Q=0;Q<6;Q++){Y=St[Q].mipmaps;for(let _t=0;_t<Y.length;_t++){let gt=Y[_t];v.format!==Fn?Bt!==null?qt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,gt.width,gt.height,Bt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,ee,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,gt.width,gt.height,Bt,wt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,ee,gt.width,gt.height,0,Bt,wt,gt.data)}}}else{if(Y=v.mipmaps,qt&&xe){Y.length>0&&pt++;let Q=vt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,ee,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,St[Q].width,St[Q].height,Bt,wt,St[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,St[Q].width,St[Q].height,0,Bt,wt,St[Q].data);for(let _t=0;_t<Y.length;_t++){let Gt=Y[_t].image[Q].image;qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Gt.width,Gt.height,Bt,wt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,ee,Gt.width,Gt.height,0,Bt,wt,Gt.data)}}else{qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Bt,wt,St[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,Bt,wt,St[Q]);for(let _t=0;_t<Y.length;_t++){let gt=Y[_t];qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Bt,wt,gt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,ee,Bt,wt,gt.image[Q])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),K.__version=et.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Tt(T,v,H,J,et,K){let At=r.convert(H.format,H.colorSpace),dt=r.convert(H.type),Mt=w(H.internalFormat,At,dt,H.colorSpace),Kt=n.get(v),rt=n.get(H);if(rt.__renderTarget=v,!Kt.__hasExternalTextures){let St=Math.max(1,v.width>>K),Nt=Math.max(1,v.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,Mt,St,Nt,v.depth,0,At,dt,null):e.texImage2D(et,K,Mt,St,Nt,0,At,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),bt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,rt.__webglTexture,0,it(v)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,rt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(T,v,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let J=v.depthTexture,et=J&&J.isDepthTexture?J.type:null,K=_(v.stencilBuffer,et),At=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=it(v);bt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,K,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,T)}else{let J=v.textures;for(let et=0;et<J.length;et++){let K=J[et],At=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),Mt=w(K.internalFormat,At,dt,K.colorSpace),Kt=it(v);H&&bt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Mt,v.width,v.height):bt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Mt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),X(v.depthTexture,0);let et=J.__webglTexture,K=it(v);if(v.depthTexture.format===Us)bt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(v.depthTexture.format===Hs)bt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function kt(T){let v=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=J}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Dt(v.__webglFramebuffer,T)}else if(H){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=i.createRenderbuffer(),ct(v.__webglDepthbuffer[J],T,!1);else{let et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ct(v.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(T,v,H){let J=n.get(T);v!==void 0&&Tt(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&kt(T)}function ie(T){let v=T.texture,H=n.get(T),J=n.get(v);T.addEventListener("dispose",M);let et=T.textures,K=T.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=v.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[dt]=[];for(let Mt=0;Mt<v.mipmaps.length;Mt++)H.__webglFramebuffer[dt][Mt]=i.createFramebuffer()}else H.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let dt=0;dt<v.mipmaps.length;dt++)H.__webglFramebuffer[dt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(At)for(let dt=0,Mt=et.length;dt<Mt;dt++){let Kt=n.get(et[dt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&bt(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){let Mt=et[dt];H.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);let Kt=r.convert(Mt.format,Mt.colorSpace),rt=r.convert(Mt.type),St=w(Mt.internalFormat,Kt,rt,Mt.colorSpace,T.isXRRenderTarget===!0),Nt=it(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,v);for(let dt=0;dt<6;dt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Mt=0;Mt<v.mipmaps.length;Mt++)Tt(H.__webglFramebuffer[dt][Mt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Mt);else Tt(H.__webglFramebuffer[dt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let dt=0,Mt=et.length;dt<Mt;dt++){let Kt=et[dt],rt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Vt(i.TEXTURE_2D,Kt),Tt(H.__webglFramebuffer,T,Kt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,J.__webglTexture),Vt(dt,v),v.mipmaps&&v.mipmaps.length>0)for(let Mt=0;Mt<v.mipmaps.length;Mt++)Tt(H.__webglFramebuffer[Mt],T,v,i.COLOR_ATTACHMENT0,dt,Mt);else Tt(H.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,dt,0);m(v)&&p(dt),e.unbindTexture()}T.depthBuffer&&kt(T)}function tt(T){let v=T.textures;for(let H=0,J=v.length;H<J;H++){let et=v[H];if(m(et)){let K=E(T),At=n.get(et).__webglTexture;e.bindTexture(K,At),p(K),e.unbindTexture()}}}let at=[],R=[];function Pt(T){if(T.samples>0){if(bt(T)===!1){let v=T.textures,H=T.width,J=T.height,et=i.COLOR_BUFFER_BIT,K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(T),dt=v.length>1;if(dt)for(let Mt=0;Mt<v.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Mt=0;Mt<v.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Mt]);let Kt=n.get(v[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,et,i.NEAREST),l===!0&&(at.length=0,R.length=0,at.push(i.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(at.push(K),R.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Mt=0;Mt<v.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Mt]);let Kt=n.get(v[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function it(T){return Math.min(s.maxSamples,T.samples)}function bt(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ht(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Ut(T,v){let H=T.colorSpace,J=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Js&&H!==qn&&(se.getTransfer(H)===he?(J!==Fn||et!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}function vt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=nt,this.setTextureCube=q,this.rebindTextures=zt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=bt}function Rx(i,t){function e(n,s=qn){let r,a=se.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Pr)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===Fn)return i.RGBA;if(n===Zu)return i.LUMINANCE;if(n===$u)return i.LUMINANCE_ALPHA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===Ju)return i.RED;if(n===Kc)return i.RED_INTEGER;if(n===Ku)return i.RG;if(n===jc)return i.RG_INTEGER;if(n===Qc)return i.RGBA_INTEGER;if(n===wa||n===Ea||n===Ta||n===Aa)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Ll||n===Dl||n===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===zl||n===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===zl)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ol||n===Bl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ra||n===jl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ra)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ju||n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yc=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fn=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cx={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new vc,m=e.getContextAttributes(),p=null,E=null,w=[],_=[],N=new st,A=null,M=new Qe;M.viewport=new Ce;let I=new Qe;I.viewport=new Ce;let b=[M,I],y=new yc,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ot=w[j];return ot===void 0&&(ot=new pr,w[j]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(j){let ot=w[j];return ot===void 0&&(ot=new pr,w[j]=ot),ot.getGripSpace()},this.getHand=function(j){let ot=w[j];return ot===void 0&&(ot=new pr,w[j]=ot),ot.getHandSpace()};function P(j){let ot=_.indexOf(j.inputSource);if(ot===-1)return;let Tt=w[ot];Tt!==void 0&&(Tt.update(j.inputSource,j.frame,c||a),Tt.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let j=0;j<w.length;j++){let ot=_[j];ot!==null&&(_[j]=null,w[j].disconnect(ot))}C=null,k=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,E=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Bn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,Tt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Hs:Us,Tt=m.stencil?ks:Qi);let Dt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new Bn(f.textureWidth,f.textureHeight,{format:Fn,type:pi,depthTexture:new Ba(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(j){for(let ot=0;ot<j.removed.length;ot++){let Tt=j.removed[ot],ct=_.indexOf(Tt);ct>=0&&(_[ct]=null,w[ct].disconnect(Tt))}for(let ot=0;ot<j.added.length;ot++){let Tt=j.added[ot],ct=_.indexOf(Tt);if(ct===-1){for(let kt=0;kt<w.length;kt++)if(kt>=_.length){_.push(Tt),ct=kt;break}else if(_[kt]===null){_[kt]=Tt,ct=kt;break}if(ct===-1)break}let Dt=w[ct];Dt&&Dt.connect(Tt)}}let V=new L,nt=new L;function q(j,ot,Tt){V.setFromMatrixPosition(ot.matrixWorld),nt.setFromMatrixPosition(Tt.matrixWorld);let ct=V.distanceTo(nt),Dt=ot.projectionMatrix.elements,kt=Tt.projectionMatrix.elements,zt=Dt[14]/(Dt[10]-1),ie=Dt[14]/(Dt[10]+1),tt=(Dt[9]+1)/Dt[5],at=(Dt[9]-1)/Dt[5],R=(Dt[8]-1)/Dt[0],Pt=(kt[8]+1)/kt[0],it=zt*R,bt=zt*Pt,ht=ct/(-R+Pt),Ut=ht*-R;if(ot.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ut),j.translateZ(ht),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Dt[10]===-1)j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let vt=zt+ht,T=ie+ht,v=it-Ut,H=bt+(ct-Ut),J=tt*ie/T*vt,et=at*ie/T*vt;j.projectionMatrix.makePerspective(v,H,J,et,vt,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ut(j,ot){ot===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ot.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ot=j.near,Tt=j.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(Tt=x.depthFar)),y.near=I.near=M.near=ot,y.far=I.far=M.far=Tt,(C!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,k=y.far),M.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,y.layers.mask=M.layers.mask|I.layers.mask;let ct=j.parent,Dt=y.cameras;ut(y,ct);for(let kt=0;kt<Dt.length;kt++)ut(Dt[kt],ct);Dt.length===2?q(y,M,I):y.projectionMatrix.copy(M.projectionMatrix),yt(j,y,ct)};function yt(j,ot,Tt){Tt===null?j.matrix.copy(ot.matrixWorld):(j.matrix.copy(Tt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ot.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=rc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Et=null;function Vt(j,ot){if(h=ot.getViewerPose(c||a),g=ot,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let ct=!1;Tt.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let kt=0;kt<Tt.length;kt++){let zt=Tt[kt],ie=null;if(d!==null)ie=d.getViewport(zt);else{let at=u.getViewSubImage(f,zt);ie=at.viewport,kt===0&&(t.setRenderTargetTextures(E,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(E))}let tt=b[kt];tt===void 0&&(tt=new Qe,tt.layers.enable(kt),tt.viewport=new Ce,b[kt]=tt),tt.matrix.fromArray(zt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(zt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ie.x,ie.y,ie.width,ie.height),kt===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push(tt)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let kt=u.getDepthInformation(Tt[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let Tt=0;Tt<w.length;Tt++){let ct=_[Tt],Dt=w[Tt];ct!==null&&Dt!==void 0&&Dt.update(ct,ot,c||a)}Et&&Et(j,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let ae=new rf;ae.setAnimationLoop(Vt),this.setAnimationLoop=function(j){Et=j},this.dispose=function(){}}},Yi=new yn,Lx=new de;function Dx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),w=E.envMap,_=E.envMapRotation;w&&(m.envMap.value=w,Yi.copy(_),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(Yi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ux(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){let _=w.program;n.uniformBlockBinding(E,_)}function c(E,w){let _=s[E.id];_===void 0&&(g(E),_=h(E),s[E.id]=_,E.addEventListener("dispose",m));let N=w.program;n.updateUBOMapping(E,N);let A=t.render.frame;r[E.id]!==A&&(f(E),r[E.id]=A)}function h(E){let w=u();E.__bindingPointIndex=w;let _=i.createBuffer(),N=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,N,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let w=s[E.id],_=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,M=_.length;A<M;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,y=I.length;b<y;b++){let C=I[b];if(d(C,A,b,N)===!0){let k=C.__offset,P=Array.isArray(C.value)?C.value:[C.value],B=0;for(let X=0;X<P.length;X++){let V=P[X],nt=x(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+B,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,B),B+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,w,_,N){let A=E.value,M=w+"_"+_;if(N[M]===void 0)return typeof A=="number"||typeof A=="boolean"?N[M]=A:N[M]=A.clone(),!0;{let I=N[M];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return N[M]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(E){let w=E.uniforms,_=0,N=16;for(let M=0,I=w.length;M<I;M++){let b=Array.isArray(w[M])?w[M]:[w[M]];for(let y=0,C=b.length;y<C;y++){let k=b[y],P=Array.isArray(k.value)?k.value:[k.value];for(let B=0,X=P.length;B<X;B++){let V=P[B],nt=x(V),q=_%N,ut=q%nt.boundary,yt=q+ut;_+=ut,yt!==0&&N-yt<nt.storage&&(_+=N-yt),k.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=nt.storage}}}let A=_%N;return A>0&&(_+=N-A),E.__size=_,E.__cache={},this}function x(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function m(E){let w=E.target;w.removeEventListener("dispose",m);let _=a.indexOf(w.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ka=class{constructor(t={}){let{canvas:e=Od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,E=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=Pi,this.toneMappingExposure=1;let _=this,N=!1,A=0,M=0,I=null,b=-1,y=null,C=new Ce,k=new Ce,P=null,B=new Ft(0),X=0,V=e.width,nt=e.height,q=1,ut=null,yt=null,Et=new Ce(0,0,V,nt),Vt=new Ce(0,0,V,nt),ae=!1,j=new Mr,ot=!1,Tt=!1,ct=new de,Dt=new de,kt=new L,zt=new Ce,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function at(){return I===null?q:1}let R=n;function Pt(S,F){return e.getContext(S,F)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),R===null){let F="webgl2";if(R=Pt(F,S),R===null)throw Pt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let it,bt,ht,Ut,vt,T,v,H,J,et,K,At,dt,Mt,Kt,rt,St,Nt,Bt,wt,ee,qt,xe,z;function pt(){it=new J0(R),it.init(),qt=new Rx(R,it),bt=new W0(R,it,t,qt),ht=new Ex(R,it),bt.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),Ut=new Q0(R),vt=new fx,T=new Ax(R,it,ht,vt,bt,qt,Ut),v=new q0(_),H=new $0(_),J=new ap(R),xe=new V0(R,J),et=new K0(R,J,Ut,xe),K=new eg(R,et,J,Ut),Bt=new tg(R,bt,T),rt=new X0(vt),At=new ux(_,v,H,it,bt,xe,rt),dt=new Dx(_,vt),Mt=new px,Kt=new vx(it),Nt=new H0(_,v,H,ht,K,d,l),St=new Sx(_,K,bt),z=new Ux(R,Ut,bt,ht),wt=new G0(R,it,Ut),ee=new j0(R,it,Ut),Ut.programs=At.programs,_.capabilities=bt,_.extensions=it,_.properties=vt,_.renderLists=Mt,_.shadowMap=St,_.state=ht,_.info=Ut}pt();let Y=new Mc(_,R);this.xr=Y,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=it.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=it.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(V,nt,!1))},this.getSize=function(S){return S.set(V,nt)},this.setSize=function(S,F,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,nt=F,e.width=Math.floor(S*q),e.height=Math.floor(F*q),G===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(V*q,nt*q).floor()},this.setDrawingBufferSize=function(S,F,G){V=S,nt=F,q=G,e.width=Math.floor(S*G),e.height=Math.floor(F*G),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,F,G,W){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,F,G,W),ht.viewport(C.copy(Et).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,F,G,W){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,F,G,W),ht.scissor(k.copy(Vt).multiplyScalar(q).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){ht.setScissorTest(ae=S)},this.setOpaqueSort=function(S){ut=S},this.setTransparentSort=function(S){yt=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(S=!0,F=!0,G=!0){let W=0;if(S){let O=!1;if(I!==null){let lt=I.texture.format;O=lt===Qc||lt===jc||lt===Kc}if(O){let lt=I.texture.type,xt=lt===pi||lt===Qi||lt===_r||lt===ks||lt===$c||lt===Jc,Rt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Ht=Rt.r,Wt=Rt.g,It=Rt.b;xt?(g[0]=Ht,g[1]=Wt,g[2]=It,g[3]=Ct,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Ht,x[1]=Wt,x[2]=It,x[3]=Ct,R.clearBufferiv(R.COLOR,0,x))}else W|=R.COLOR_BUFFER_BIT}F&&(W|=R.DEPTH_BUFFER_BIT),G&&(W|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Mt.dispose(),Kt.dispose(),vt.dispose(),v.dispose(),H.dispose(),K.dispose(),xe.dispose(),z.dispose(),At.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",bh),Y.removeEventListener("sessionend",Sh),Hi.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let S=Ut.autoReset,F=St.enabled,G=St.autoUpdate,W=St.needsUpdate,O=St.type;pt(),Ut.autoReset=S,St.enabled=F,St.autoUpdate=G,St.needsUpdate=W,St.type=O}function gt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Gt(S){let F=S.target;F.removeEventListener("dispose",Gt),Re(F)}function Re(S){We(S),vt.remove(S)}function We(S){let F=vt.get(S).programs;F!==void 0&&(F.forEach(function(G){At.releaseProgram(G)}),S.isShaderMaterial&&At.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,G,W,O,lt){F===null&&(F=ie);let xt=O.isMesh&&O.matrixWorld.determinant()<0,Rt=Jf(S,F,G,W,O);ht.setMaterial(W,xt);let Ct=G.index,Ht=1;if(W.wireframe===!0){if(Ct=et.getWireframeAttribute(G),Ct===void 0)return;Ht=2}let Wt=G.drawRange,It=G.attributes.position,re=Wt.start*Ht,_e=(Wt.start+Wt.count)*Ht;lt!==null&&(re=Math.max(re,lt.start*Ht),_e=Math.min(_e,(lt.start+lt.count)*Ht)),Ct!==null?(re=Math.max(re,0),_e=Math.min(_e,Ct.count)):It!=null&&(re=Math.max(re,0),_e=Math.min(_e,It.count));let Me=_e-re;if(Me<0||Me===1/0)return;xe.setup(O,W,Rt,G,Ct);let en,oe=wt;if(Ct!==null&&(en=J.get(Ct),oe=ee,oe.setIndex(en)),O.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*at()),oe.setMode(R.LINES)):oe.setMode(R.TRIANGLES);else if(O.isLine){let Lt=W.linewidth;Lt===void 0&&(Lt=1),ht.setLineWidth(Lt*at()),O.isLineSegments?oe.setMode(R.LINES):O.isLineLoop?oe.setMode(R.LINE_LOOP):oe.setMode(R.LINE_STRIP)}else O.isPoints?oe.setMode(R.POINTS):O.isSprite&&oe.setMode(R.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)oe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))oe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Lt=O._multiDrawStarts,ii=O._multiDrawCounts,le=O._multiDrawCount,Pn=Ct?J.get(Ct).bytesPerElement:1,fs=vt.get(W).currentProgram.getUniforms();for(let ln=0;ln<le;ln++)fs.setValue(R,"_gl_DrawID",ln),oe.render(Lt[ln]/Pn,ii[ln])}else if(O.isInstancedMesh)oe.renderInstances(re,Me,O.count);else if(G.isInstancedBufferGeometry){let Lt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ii=Math.min(G.instanceCount,Lt);oe.renderInstances(re,Me,ii)}else oe.render(re,Me)};function ce(S,F,G){S.transparent===!0&&S.side===zn&&S.forceSinglePass===!1?(S.side=Ze,S.needsUpdate=!0,Yr(S,F,G),S.side=Li,S.needsUpdate=!0,Yr(S,F,G),S.side=zn):Yr(S,F,G)}this.compile=function(S,F,G=null){G===null&&(G=S),p=Kt.get(G),p.init(F),w.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==G&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let lt=O.material;if(lt)if(Array.isArray(lt))for(let xt=0;xt<lt.length;xt++){let Rt=lt[xt];ce(Rt,G,O),W.add(Rt)}else ce(lt,G,O),W.add(lt)}),w.pop(),p=null,W},this.compileAsync=function(S,F,G=null){let W=this.compile(S,F,G);return new Promise(O=>{function lt(){if(W.forEach(function(xt){vt.get(xt).currentProgram.isReady()&&W.delete(xt)}),W.size===0){O(S);return}setTimeout(lt,10)}it.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let In=null;function ni(S){In&&In(S)}function bh(){Hi.stop()}function Sh(){Hi.start()}let Hi=new rf;Hi.setAnimationLoop(ni),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(S){In=S,Y.setAnimationLoop(S),S===null?Hi.stop():Hi.start()},Y.addEventListener("sessionstart",bh),Y.addEventListener("sessionend",Sh),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,F,I),p=Kt.get(S,w.length),p.init(F),w.push(p),Dt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(Dt),Tt=this.localClippingEnabled,ot=rt.init(this.clippingPlanes,Tt),m=Mt.get(S,E.length),m.init(),E.push(m),Y.enabled===!0&&Y.isPresenting===!0){let lt=_.xr.getDepthSensingMesh();lt!==null&&zo(lt,F,-1/0,_.sortObjects)}zo(S,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ut,yt),tt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,tt&&Nt.addToRenderList(m,S),this.info.render.frame++,ot===!0&&rt.beginShadows();let G=p.state.shadowsArray;St.render(G,S,F),ot===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let lt=F.cameras;if(O.length>0)for(let xt=0,Rt=lt.length;xt<Rt;xt++){let Ct=lt[xt];Eh(W,O,S,Ct)}tt&&Nt.render(S);for(let xt=0,Rt=lt.length;xt<Rt;xt++){let Ct=lt[xt];wh(m,S,Ct,Ct.viewport)}}else O.length>0&&Eh(W,O,S,F),tt&&Nt.render(S),wh(m,S,F);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(_,S,F),xe.resetDefaultState(),b=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],ot===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function zo(S,F,G,W){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){W&&zt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Dt);let xt=K.update(S),Rt=S.material;Rt.visible&&m.push(S,xt,Rt,G,zt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){let xt=K.update(S),Rt=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),zt.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),zt.copy(xt.boundingSphere.center)),zt.applyMatrix4(S.matrixWorld).applyMatrix4(Dt)),Array.isArray(Rt)){let Ct=xt.groups;for(let Ht=0,Wt=Ct.length;Ht<Wt;Ht++){let It=Ct[Ht],re=Rt[It.materialIndex];re&&re.visible&&m.push(S,xt,re,G,zt.z,It)}}else Rt.visible&&m.push(S,xt,Rt,G,zt.z,null)}}let lt=S.children;for(let xt=0,Rt=lt.length;xt<Rt;xt++)zo(lt[xt],F,G,W)}function wh(S,F,G,W){let O=S.opaque,lt=S.transmissive,xt=S.transparent;p.setupLightsView(G),ot===!0&&rt.setGlobalState(_.clippingPlanes,G),W&&ht.viewport(C.copy(W)),O.length>0&&qr(O,F,G),lt.length>0&&qr(lt,F,G),xt.length>0&&qr(xt,F,G),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Eh(S,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Bn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Pr:pi,minFilter:ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let lt=p.state.transmissionRenderTarget[W.id],xt=W.viewport||C;lt.setSize(xt.z,xt.w);let Rt=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(B),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),tt&&Nt.render(G);let Ct=_.toneMapping;_.toneMapping=Pi;let Ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ot===!0&&rt.setGlobalState(_.clippingPlanes,W),qr(S,G,W),T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt),it.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let It=0,re=F.length;It<re;It++){let _e=F[It],Me=_e.object,en=_e.geometry,oe=_e.material,Lt=_e.group;if(oe.side===zn&&Me.layers.test(W.layers)){let ii=oe.side;oe.side=Ze,oe.needsUpdate=!0,Th(Me,G,W,en,oe,Lt),oe.side=ii,oe.needsUpdate=!0,Wt=!0}}Wt===!0&&(T.updateMultisampleRenderTarget(lt),T.updateRenderTargetMipmap(lt))}_.setRenderTarget(Rt),_.setClearColor(B,X),Ht!==void 0&&(W.viewport=Ht),_.toneMapping=Ct}function qr(S,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,lt=S.length;O<lt;O++){let xt=S[O],Rt=xt.object,Ct=xt.geometry,Ht=W===null?xt.material:W,Wt=xt.group;Rt.layers.test(G.layers)&&Th(Rt,F,G,Ct,Ht,Wt)}}function Th(S,F,G,W,O,lt){S.onBeforeRender(_,F,G,W,O,lt),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(_,F,G,W,S,lt),O.transparent===!0&&O.side===zn&&O.forceSinglePass===!1?(O.side=Ze,O.needsUpdate=!0,_.renderBufferDirect(G,F,W,O,S,lt),O.side=Li,O.needsUpdate=!0,_.renderBufferDirect(G,F,W,O,S,lt),O.side=zn):_.renderBufferDirect(G,F,W,O,S,lt),S.onAfterRender(_,F,G,W,O,lt)}function Yr(S,F,G){F.isScene!==!0&&(F=ie);let W=vt.get(S),O=p.state.lights,lt=p.state.shadowsArray,xt=O.state.version,Rt=At.getParameters(S,O.state,lt,F,G),Ct=At.getProgramCacheKey(Rt),Ht=W.programs;W.environment=S.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(S.isMeshStandardMaterial?H:v).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Ht===void 0&&(S.addEventListener("dispose",Gt),Ht=new Map,W.programs=Ht);let Wt=Ht.get(Ct);if(Wt!==void 0){if(W.currentProgram===Wt&&W.lightsStateVersion===xt)return Rh(S,Rt),Wt}else Rt.uniforms=At.getUniforms(S),S.onBeforeCompile(Rt,_),Wt=At.acquireProgram(Rt,Ct),Ht.set(Ct,Wt),W.uniforms=Rt.uniforms;let It=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(It.clippingPlanes=rt.uniform),Rh(S,Rt),W.needsLights=jf(S),W.lightsStateVersion=xt,W.needsLights&&(It.ambientLightColor.value=O.state.ambient,It.lightProbe.value=O.state.probe,It.directionalLights.value=O.state.directional,It.directionalLightShadows.value=O.state.directionalShadow,It.spotLights.value=O.state.spot,It.spotLightShadows.value=O.state.spotShadow,It.rectAreaLights.value=O.state.rectArea,It.ltc_1.value=O.state.rectAreaLTC1,It.ltc_2.value=O.state.rectAreaLTC2,It.pointLights.value=O.state.point,It.pointLightShadows.value=O.state.pointShadow,It.hemisphereLights.value=O.state.hemi,It.directionalShadowMap.value=O.state.directionalShadowMap,It.directionalShadowMatrix.value=O.state.directionalShadowMatrix,It.spotShadowMap.value=O.state.spotShadowMap,It.spotLightMatrix.value=O.state.spotLightMatrix,It.spotLightMap.value=O.state.spotLightMap,It.pointShadowMap.value=O.state.pointShadowMap,It.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Wt,W.uniformsList=null,Wt}function Ah(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=zs.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Rh(S,F){let G=vt.get(S);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function Jf(S,F,G,W,O){F.isScene!==!0&&(F=ie),T.resetTextureUnits();let lt=F.fog,xt=W.isMeshStandardMaterial?F.environment:null,Rt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Js,Ct=(W.isMeshStandardMaterial?H:v).get(W.envMap||xt),Ht=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Wt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!G.morphAttributes.position,re=!!G.morphAttributes.normal,_e=!!G.morphAttributes.color,Me=Pi;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Me=_.toneMapping);let en=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,oe=en!==void 0?en.length:0,Lt=vt.get(W),ii=p.state.lights;if(ot===!0&&(Tt===!0||S!==y)){let xn=S===y&&W.id===b;rt.setState(W,S,xn)}let le=!1;W.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==ii.state.version||Lt.outputColorSpace!==Rt||O.isBatchedMesh&&Lt.batching===!1||!O.isBatchedMesh&&Lt.batching===!0||O.isBatchedMesh&&Lt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Lt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Lt.instancing===!1||!O.isInstancedMesh&&Lt.instancing===!0||O.isSkinnedMesh&&Lt.skinning===!1||!O.isSkinnedMesh&&Lt.skinning===!0||O.isInstancedMesh&&Lt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Lt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Lt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Lt.instancingMorph===!1&&O.morphTexture!==null||Lt.envMap!==Ct||W.fog===!0&&Lt.fog!==lt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Ht||Lt.vertexTangents!==Wt||Lt.morphTargets!==It||Lt.morphNormals!==re||Lt.morphColors!==_e||Lt.toneMapping!==Me||Lt.morphTargetsCount!==oe)&&(le=!0):(le=!0,Lt.__version=W.version);let Pn=Lt.currentProgram;le===!0&&(Pn=Yr(W,F,O));let fs=!1,ln=!1,ir=!1,be=Pn.getUniforms(),Wn=Lt.uniforms;if(ht.useProgram(Pn.program)&&(fs=!0,ln=!0,ir=!0),W.id!==b&&(b=W.id,ln=!0),fs||y!==S){ht.buffers.depth.getReversed()?(ct.copy(S.projectionMatrix),kd(ct),Hd(ct),be.setValue(R,"projectionMatrix",ct)):be.setValue(R,"projectionMatrix",S.projectionMatrix),be.setValue(R,"viewMatrix",S.matrixWorldInverse);let Mi=be.map.cameraPosition;Mi!==void 0&&Mi.setValue(R,kt.setFromMatrixPosition(S.matrixWorld)),bt.logarithmicDepthBuffer&&be.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&be.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,ln=!0,ir=!0)}if(O.isSkinnedMesh){be.setOptional(R,O,"bindMatrix"),be.setOptional(R,O,"bindMatrixInverse");let xn=O.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),be.setValue(R,"boneTexture",xn.boneTexture,T))}O.isBatchedMesh&&(be.setOptional(R,O,"batchingTexture"),be.setValue(R,"batchingTexture",O._matricesTexture,T),be.setOptional(R,O,"batchingIdTexture"),be.setValue(R,"batchingIdTexture",O._indirectTexture,T),be.setOptional(R,O,"batchingColorTexture"),O._colorsTexture!==null&&be.setValue(R,"batchingColorTexture",O._colorsTexture,T));let sr=G.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&Bt.update(O,G,Pn),(ln||Lt.receiveShadow!==O.receiveShadow)&&(Lt.receiveShadow=O.receiveShadow,be.setValue(R,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Wn.envMap.value=Ct,Wn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Wn.envMapIntensity.value=F.environmentIntensity),ln&&(be.setValue(R,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&Kf(Wn,ir),lt&&W.fog===!0&&dt.refreshFogUniforms(Wn,lt),dt.refreshMaterialUniforms(Wn,W,q,nt,p.state.transmissionRenderTarget[S.id]),zs.upload(R,Ah(Lt),Wn,T)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(zs.upload(R,Ah(Lt),Wn,T),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&be.setValue(R,"center",O.center),be.setValue(R,"modelViewMatrix",O.modelViewMatrix),be.setValue(R,"normalMatrix",O.normalMatrix),be.setValue(R,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let xn=W.uniformsGroups;for(let Mi=0,bi=xn.length;Mi<bi;Mi++){let Ch=xn[Mi];z.update(Ch,Pn),z.bind(Ch,Pn)}}return Pn}function Kf(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function jf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,F,G){vt.get(S.texture).__webglTexture=F,vt.get(S.depthTexture).__webglTexture=G;let W=vt.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){let G=vt.get(S);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,G=0){I=S,A=F,M=G;let W=!0,O=null,lt=!1,xt=!1;if(S){let Ct=vt.get(S);if(Ct.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(R.FRAMEBUFFER,null),W=!1;else if(Ct.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Ct.__hasExternalTextures)T.rebindTextures(S,vt.get(S.texture).__webglTexture,vt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let It=S.depthTexture;if(Ct.__boundDepthTexture!==It){if(It!==null&&vt.has(It)&&(S.width!==It.image.width||S.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(xt=!0);let Wt=vt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?O=Wt[F][G]:O=Wt[F],lt=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?O=vt.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?O=Wt[G]:O=Wt,C.copy(S.viewport),k.copy(S.scissor),P=S.scissorTest}else C.copy(Et).multiplyScalar(q).floor(),k.copy(Vt).multiplyScalar(q).floor(),P=ae;if(ht.bindFramebuffer(R.FRAMEBUFFER,O)&&W&&ht.drawBuffers(S,O),ht.viewport(C),ht.scissor(k),ht.setScissorTest(P),lt){let Ct=vt.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ct.__webglTexture,G)}else if(xt){let Ct=vt.get(S.texture),Ht=F||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ct.__webglTexture,G||0,Ht)}b=-1},this.readRenderTargetPixels=function(S,F,G,W,O,lt,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Rt=Rt[xt]),Rt){ht.bindFramebuffer(R.FRAMEBUFFER,Rt);try{let Ct=S.texture,Ht=Ct.format,Wt=Ct.type;if(!bt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-W&&G>=0&&G<=S.height-O&&R.readPixels(F,G,W,O,qt.convert(Ht),qt.convert(Wt),lt)}finally{let Ct=I!==null?vt.get(I).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,F,G,W,O,lt,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Rt=Rt[xt]),Rt){let Ct=S.texture,Ht=Ct.format,Wt=Ct.type;if(!bt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-W&&G>=0&&G<=S.height-O){ht.bindFramebuffer(R.FRAMEBUFFER,Rt);let It=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,It),R.bufferData(R.PIXEL_PACK_BUFFER,lt.byteLength,R.STREAM_READ),R.readPixels(F,G,W,O,qt.convert(Ht),qt.convert(Wt),0);let re=I!==null?vt.get(I).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,re);let _e=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Bd(R,_e,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,It),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,lt),R.deleteBuffer(It),R.deleteSync(_e),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,G=0){S.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);let W=Math.pow(2,-G),O=Math.floor(S.image.width*W),lt=Math.floor(S.image.height*W),xt=F!==null?F.x:0,Rt=F!==null?F.y:0;T.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,xt,Rt,O,lt),ht.unbindTexture()},this.copyTextureToTexture=function(S,F,G=null,W=null,O=0){S.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],F=arguments[2],O=arguments[3]||0,G=null);let lt,xt,Rt,Ct,Ht,Wt,It,re,_e,Me=S.isCompressedTexture?S.mipmaps[O]:S.image;G!==null?(lt=G.max.x-G.min.x,xt=G.max.y-G.min.y,Rt=G.isBox3?G.max.z-G.min.z:1,Ct=G.min.x,Ht=G.min.y,Wt=G.isBox3?G.min.z:0):(lt=Me.width,xt=Me.height,Rt=Me.depth||1,Ct=0,Ht=0,Wt=0),W!==null?(It=W.x,re=W.y,_e=W.z):(It=0,re=0,_e=0);let en=qt.convert(F.format),oe=qt.convert(F.type),Lt;F.isData3DTexture?(T.setTexture3D(F,0),Lt=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(T.setTexture2DArray(F,0),Lt=R.TEXTURE_2D_ARRAY):(T.setTexture2D(F,0),Lt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);let ii=R.getParameter(R.UNPACK_ROW_LENGTH),le=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Pn=R.getParameter(R.UNPACK_SKIP_PIXELS),fs=R.getParameter(R.UNPACK_SKIP_ROWS),ln=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Me.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Me.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ct),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ht),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Wt);let ir=S.isDataArrayTexture||S.isData3DTexture,be=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Wn=vt.get(S),sr=vt.get(F),xn=vt.get(Wn.__renderTarget),Mi=vt.get(sr.__renderTarget);ht.bindFramebuffer(R.READ_FRAMEBUFFER,xn.__webglFramebuffer),ht.bindFramebuffer(R.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let bi=0;bi<Rt;bi++)ir&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,vt.get(S).__webglTexture,O,Wt+bi),S.isDepthTexture?(be&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,vt.get(F).__webglTexture,O,_e+bi),R.blitFramebuffer(Ct,Ht,lt,xt,It,re,lt,xt,R.DEPTH_BUFFER_BIT,R.NEAREST)):be?R.copyTexSubImage3D(Lt,O,It,re,_e+bi,Ct,Ht,lt,xt):R.copyTexSubImage2D(Lt,O,It,re,_e+bi,Ct,Ht,lt,xt);ht.bindFramebuffer(R.READ_FRAMEBUFFER,null),ht.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else be?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Lt,O,It,re,_e,lt,xt,Rt,en,oe,Me.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(Lt,O,It,re,_e,lt,xt,Rt,en,Me.data):R.texSubImage3D(Lt,O,It,re,_e,lt,xt,Rt,en,oe,Me):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,O,It,re,lt,xt,en,oe,Me.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,O,It,re,Me.width,Me.height,en,Me.data):R.texSubImage2D(R.TEXTURE_2D,O,It,re,lt,xt,en,oe,Me);R.pixelStorei(R.UNPACK_ROW_LENGTH,ii),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,le),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Pn),R.pixelStorei(R.UNPACK_SKIP_ROWS,fs),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ln),O===0&&F.generateMipmaps&&R.generateMipmap(Lt),ht.unbindTexture()},this.copyTextureToTexture3D=function(S,F,G=null,W=null,O=0){return S.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,S=arguments[2],F=arguments[3],O=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,G,W,O)},this.initRenderTarget=function(S){vt.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){A=0,M=0,I=null,ht.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Ha=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new L,br=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sr=class extends mi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},As,cr=new L,Rs=new L,Cs=new L,Is=new st,hr=new st,hf=new de,ma=new L,ur=new L,ga=new L,Cu=new st,dl=new st,Iu=new st,Ga=class extends ke{constructor(t=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Va(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new br(n,3,0,!1)),As.setAttribute("uv",new br(n,2,3,!1))}this.geometry=As,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),hf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;xa(ma.set(-.5,-.5,0),Cs,a,Rs,s,r),xa(ur.set(.5,-.5,0),Cs,a,Rs,s,r),xa(ga.set(.5,.5,0),Cs,a,Rs,s,r),Cu.set(0,0),dl.set(1,0),Iu.set(1,1);let o=t.ray.intersectTriangle(ma,ur,ga,!1,cr);if(o===null&&(xa(ur.set(-.5,.5,0),Cs,a,Rs,s,r),dl.set(0,1),o=t.ray.intersectTriangle(ma,ga,ur,!1,cr),o===null))return;let l=t.ray.origin.distanceTo(cr);l<t.near||l>t.far||e.push({distance:l,point:cr.clone(),uv:Ci.getInterpolation(cr,ma,ur,ga,Cu,dl,Iu,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function xa(i,t,e,n,s,r){Is.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*Is.x-s*Is.y,hr.y=s*Is.x+r*Is.y):hr.copy(Is),i.copy(t),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(hf)}var bc=class extends mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pu=new de,Sc=new yr,_a=new Vs,ya=new L,Wa=class extends ke{constructor(t=new Ie,e=new bc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Pu.copy(s).invert(),Sc.copy(t.ray).applyMatrix4(Pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);ya.fromBufferAttribute(u,m),Lu(ya,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)ya.fromBufferAttribute(u,g),Lu(ya,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lu(i,t,e,n,s,r,a){let o=Sc.distanceSqToPoint(i);if(o<e){let l=new L;Sc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ui=class extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,l=new de;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wc=class extends wr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var va=new L,pl=new eh,ml=new eh,gl=new eh,Ec=class extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),c=va);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),pl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),ml.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),gl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ml.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),gl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(pl.calc(l),ml.calc(l),gl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Du(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Nx(i,t){let e=1-i;return e*e*t}function zx(i,t){return 2*(1-i)*i*t}function Fx(i,t){return i*i*t}function mr(i,t,e,n){return Nx(i,t)+zx(i,e)+Fx(i,n)}function Ox(i,t){let e=1-i;return e*e*e*t}function Bx(i,t){let e=1-i;return 3*e*e*i*t}function kx(i,t){return 3*(1-i)*i*i*t}function Hx(i,t){return i*i*i*t}function gr(i,t,e,n,s){return Ox(i,t)+Bx(i,e)+kx(i,n)+Hx(i,s)}var Xa=class extends vn{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends vn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y),gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends vn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends vn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends vn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends vn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y),mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Du(o,l.x,c.x,h.x,u.x),Du(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},Cc=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:Ec,CubicBezierCurve:Xa,CubicBezierCurve3:Tc,EllipseCurve:wr,LineCurve:qa,LineCurve3:Ac,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Rc,SplineCurve:Za}),Ic=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cc[s.type]().fromJSON(s))}return this}},Er=class extends Ic{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qa(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ya(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Xa(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Za(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new wr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tr=class i extends Ie{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Be(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,f=new st,d=new L,g=new L,x=new L,m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let E=0;E<=e;E++){let w=n+E*h*s,_=Math.sin(w),N=Math.cos(w);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*N,a.push(u.x,u.y,u.z),f.x=E/e,f.y=A/(t.length-1),o.push(f.x,f.y);let M=l[3*A+0]*_,I=l[3*A+1],b=l[3*A+0]*N;c.push(M,I,b)}}for(let E=0;E<e;E++)for(let w=0;w<t.length-1;w++){let _=w+E*t.length,N=_,A=_+t.length,M=_+t.length+1,I=_+1;r.push(N,A,I),r.push(M,I,A)}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("uv",new me(o,2)),this.setAttribute("normal",new me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},$a=class i extends Tr{constructor(t=1,e=1,n=4,s=8){let r=new Er;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var es=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;E(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function E(){let _=new L,N=new L,A=0,M=(e-t)/n;for(let I=0;I<=r;I++){let b=[],y=I/r,C=y*(e-t)+t;for(let k=0;k<=s;k++){let P=k/s,B=P*l+o,X=Math.sin(B),V=Math.cos(B);N.x=C*X,N.y=-y*n+m,N.z=C*V,u.push(N.x,N.y,N.z),_.set(X,M,V).normalize(),f.push(_.x,_.y,_.z),d.push(P,1-y),b.push(g++)}x.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let y=x[b][I],C=x[b+1][I],k=x[b+1][I+1],P=x[b][I+1];(t>0||b!==0)&&(h.push(y,C,P),A+=3),(e>0||b!==r-1)&&(h.push(C,k,P),A+=3)}c.addGroup(p,A,0),p+=A}function w(_){let N=g,A=new st,M=new L,I=0,b=_===!0?t:e,y=_===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let C=g;for(let k=0;k<=s;k++){let B=k/s*l+o,X=Math.cos(B),V=Math.sin(B);M.x=b*V,M.y=m*y,M.z=b*X,u.push(M.x,M.y,M.z),f.push(0,y,0),A.x=X*.5+.5,A.y=V*.5*y+.5,d.push(A.x,A.y),g++}for(let k=0;k<s;k++){let P=N+k,B=C+k;_===!0?h.push(B,B+1,P):h.push(B+1,B,P),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nn=class i extends es{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ar=class extends Er{constructor(t){super(t),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Er().fromJSON(s))}return this}},Vx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=Yx(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Rr(r,a,e,o,l,d,0),a}};function uf(i,t,e,n,s){let r,a;if(s===s_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Uu(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Uu(r,i[r],i[r+1],a);return a&&lo(a,a.next)&&(Ir(a),a=a.next),a}function ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(lo(e,e.next)||Te(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Rr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&jx(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Wx(i,n,s,r):Gx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ir(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xx(ns(i),t,e),Rr(i,t,e,n,s,r,2)):a===2&&qx(i,t,e,n,s,r):Rr(ns(i),t,e,n,s,r,1);break}}}function Gx(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ls(s,o,r,l,a,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Te(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Pc(d,g,t,e,n),E=Pc(x,m,t,e,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=p&&_&&_.z<=E;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&Ls(o,h,l,u,c,f,w.x,w.y)&&Te(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ls(o,h,l,u,c,f,_.x,_.y)&&Te(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&Ls(o,h,l,u,c,f,w.x,w.y)&&Te(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=E;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ls(o,h,l,u,c,f,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!lo(s,r)&&ff(s,n,n.next,r)&&Cr(s,r)&&Cr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ir(n),Ir(n.next),n=i=r),n=n.next}while(n!==i);return ns(n)}function qx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&e_(a,o)){let l=df(a,o);a=ns(a,a.next),l=ns(l,l.next),Rr(a,t,e,n,s,r,0),Rr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yx(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=uf(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(t_(c));for(s.sort(Zx),r=0;r<s.length;r++)e=$x(s[r],e);return e}function Zx(i,t){return i.x-t.x}function $x(i,t){let e=Jx(i,t);if(!e)return t;let n=df(e,i);return ns(n,n.next),ns(e,e.next)}function Jx(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ls(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Cr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Kx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Kx(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function jx(i,t,e,n){let s=i;do s.z===0&&(s.z=Pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qx(s)}function Qx(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function t_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ls(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function e_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!n_(i,t)&&(Cr(i,t)&&Cr(t,i)&&i_(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||lo(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function lo(i,t){return i.x===t.x&&i.y===t.y}function ff(i,t,e,n){let s=ba(Te(i,t,e)),r=ba(Te(i,t,n)),a=ba(Te(e,n,i)),o=ba(Te(e,n,t));return!!(s!==r&&a!==o||s===0&&Ma(i,e,t)||r===0&&Ma(i,n,t)||a===0&&Ma(e,i,n)||o===0&&Ma(e,t,n))}function Ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function n_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ff(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Cr(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function i_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function df(i,t){let e=new Lc(i.i,i.x,i.y),n=new Lc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uu(i,t,e,n){let s=new Lc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function s_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nu(t),zu(n,t);let a=t.length;e.forEach(Nu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,zu(n,e[l]);let o=Vx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ja=class i extends Ie{constructor(t=new Ar([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:r_,w,_=!1,N,A,M,I;p&&(w=p.getSpacedPoints(h),_=!0,f=!1,N=p.computeFrenetFrames(h,!1),A=new L,M=new L,I=new L),f||(m=0,d=0,g=0,x=0);let b=o.extractPoints(c),y=b.shape,C=b.holes;if(!xr.isClockWise(y)){y=y.reverse();for(let tt=0,at=C.length;tt<at;tt++){let R=C[tt];xr.isClockWise(R)&&(C[tt]=R.reverse())}}let P=xr.triangulateShape(y,C),B=y;for(let tt=0,at=C.length;tt<at;tt++){let R=C[tt];y=y.concat(R)}function X(tt,at,R){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(at,R)}let V=y.length,nt=P.length;function q(tt,at,R){let Pt,it,bt,ht=tt.x-at.x,Ut=tt.y-at.y,vt=R.x-tt.x,T=R.y-tt.y,v=ht*ht+Ut*Ut,H=ht*T-Ut*vt;if(Math.abs(H)>Number.EPSILON){let J=Math.sqrt(v),et=Math.sqrt(vt*vt+T*T),K=at.x-Ut/J,At=at.y+ht/J,dt=R.x-T/et,Mt=R.y+vt/et,Kt=((dt-K)*T-(Mt-At)*vt)/(ht*T-Ut*vt);Pt=K+ht*Kt-tt.x,it=At+Ut*Kt-tt.y;let rt=Pt*Pt+it*it;if(rt<=2)return new st(Pt,it);bt=Math.sqrt(rt/2)}else{let J=!1;ht>Number.EPSILON?vt>Number.EPSILON&&(J=!0):ht<-Number.EPSILON?vt<-Number.EPSILON&&(J=!0):Math.sign(Ut)===Math.sign(T)&&(J=!0),J?(Pt=-Ut,it=ht,bt=Math.sqrt(v)):(Pt=ht,it=Ut,bt=Math.sqrt(v/2))}return new st(Pt/bt,it/bt)}let ut=[];for(let tt=0,at=B.length,R=at-1,Pt=tt+1;tt<at;tt++,R++,Pt++)R===at&&(R=0),Pt===at&&(Pt=0),ut[tt]=q(B[tt],B[R],B[Pt]);let yt=[],Et,Vt=ut.concat();for(let tt=0,at=C.length;tt<at;tt++){let R=C[tt];Et=[];for(let Pt=0,it=R.length,bt=it-1,ht=Pt+1;Pt<it;Pt++,bt++,ht++)bt===it&&(bt=0),ht===it&&(ht=0),Et[Pt]=q(R[Pt],R[bt],R[ht]);yt.push(Et),Vt=Vt.concat(Et)}for(let tt=0;tt<m;tt++){let at=tt/m,R=d*Math.cos(at*Math.PI/2),Pt=g*Math.sin(at*Math.PI/2)+x;for(let it=0,bt=B.length;it<bt;it++){let ht=X(B[it],ut[it],Pt);ct(ht.x,ht.y,-R)}for(let it=0,bt=C.length;it<bt;it++){let ht=C[it];Et=yt[it];for(let Ut=0,vt=ht.length;Ut<vt;Ut++){let T=X(ht[Ut],Et[Ut],Pt);ct(T.x,T.y,-R)}}}let ae=g+x;for(let tt=0;tt<V;tt++){let at=f?X(y[tt],Vt[tt],ae):y[tt];_?(M.copy(N.normals[0]).multiplyScalar(at.x),A.copy(N.binormals[0]).multiplyScalar(at.y),I.copy(w[0]).add(M).add(A),ct(I.x,I.y,I.z)):ct(at.x,at.y,0)}for(let tt=1;tt<=h;tt++)for(let at=0;at<V;at++){let R=f?X(y[at],Vt[at],ae):y[at];_?(M.copy(N.normals[tt]).multiplyScalar(R.x),A.copy(N.binormals[tt]).multiplyScalar(R.y),I.copy(w[tt]).add(M).add(A),ct(I.x,I.y,I.z)):ct(R.x,R.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let at=tt/m,R=d*Math.cos(at*Math.PI/2),Pt=g*Math.sin(at*Math.PI/2)+x;for(let it=0,bt=B.length;it<bt;it++){let ht=X(B[it],ut[it],Pt);ct(ht.x,ht.y,u+R)}for(let it=0,bt=C.length;it<bt;it++){let ht=C[it];Et=yt[it];for(let Ut=0,vt=ht.length;Ut<vt;Ut++){let T=X(ht[Ut],Et[Ut],Pt);_?ct(T.x,T.y+w[h-1].y,w[h-1].x+R):ct(T.x,T.y,u+R)}}}j(),ot();function j(){let tt=s.length/3;if(f){let at=0,R=V*at;for(let Pt=0;Pt<nt;Pt++){let it=P[Pt];Dt(it[2]+R,it[1]+R,it[0]+R)}at=h+m*2,R=V*at;for(let Pt=0;Pt<nt;Pt++){let it=P[Pt];Dt(it[0]+R,it[1]+R,it[2]+R)}}else{for(let at=0;at<nt;at++){let R=P[at];Dt(R[2],R[1],R[0])}for(let at=0;at<nt;at++){let R=P[at];Dt(R[0]+V*h,R[1]+V*h,R[2]+V*h)}}n.addGroup(tt,s.length/3-tt,0)}function ot(){let tt=s.length/3,at=0;Tt(B,at),at+=B.length;for(let R=0,Pt=C.length;R<Pt;R++){let it=C[R];Tt(it,at),at+=it.length}n.addGroup(tt,s.length/3-tt,1)}function Tt(tt,at){let R=tt.length;for(;--R>=0;){let Pt=R,it=R-1;it<0&&(it=tt.length-1);for(let bt=0,ht=h+m*2;bt<ht;bt++){let Ut=V*bt,vt=V*(bt+1),T=at+Pt+Ut,v=at+it+Ut,H=at+it+vt,J=at+Pt+vt;kt(T,v,H,J)}}}function ct(tt,at,R){l.push(tt),l.push(at),l.push(R)}function Dt(tt,at,R){zt(tt),zt(at),zt(R);let Pt=s.length/3,it=E.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);ie(it[0]),ie(it[1]),ie(it[2])}function kt(tt,at,R,Pt){zt(tt),zt(at),zt(Pt),zt(at),zt(R),zt(Pt);let it=s.length/3,bt=E.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);ie(bt[0]),ie(bt[1]),ie(bt[3]),ie(bt[1]),ie(bt[2]),ie(bt[3])}function zt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function ie(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return a_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cc[s.type]().fromJSON(s)),new i(n,t.options)}},r_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-u),new st(f,1-g),new st(x,1-p)]:[new st(o,1-l),new st(h,1-u),new st(d,1-g),new st(m,1-p)]}};function a_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qs=class i extends Ie{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new L,g=new st;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let E=p+m,w=E,_=E+n+1,N=E+n+2,A=E+1;o.push(w,_,A),o.push(_,N,A)}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ka=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let E=[],w=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let N=0;N<=e;N++){let A=N/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+_,1-w),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let w=h[p][E+1],_=h[p][E],N=h[p+1][E],A=h[p+1][E+1];(p!==0||a>0)&&d.push(w,_,A),(p!==n-1||l<Math.PI)&&d.push(_,N,A)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ja=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,E=(s+1)*d+g;a.push(x,m,E),a.push(m,p,E)}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ys=class extends mi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Sa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function o_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Dc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nh:r=t,o=2*e-n;break;case zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:a=t,l=2*n-e;break;case zh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,E=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let N=0;N!==o;++N)r[N]=p*a[h+N]+E*a[c+N]+w*a[l+N]+_*a[u+N];return r}},Uc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Nc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sa(e,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sa(t.times,Array),values:Sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case ic:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&o_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=ic;var is=class extends Hn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ca;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Hn{};zc.prototype.ValueTypeName="color";var Fc=class extends Hn{};Fc.prototype.ValueTypeName="number";var Oc=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qa=class extends Hn{InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Hn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ca;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Hn{};Bc.prototype.ValueTypeName="vector";var kc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},l_=new kc,Hc=class{constructor(t){this.manager=t!==void 0?t:l_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},eo=class extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xl=new de,Fu=new L,Ou=new L,Vc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Gc=class extends Vc{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nh="\\[\\]\\.:\\/",c_=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",h_="[^"+nh.replace("\\.","")+"]",u_=/((?:WC+[\/:])*)/.source.replace("WC",ih),f_=/(WCOD+)?/.source.replace("WCOD",h_),d_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),m_=new RegExp("^"+u_+f_+d_+p_+"$"),g_=["material","materials","bones","map"],Wc=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c_,"")}static parseTrackName(t){let e=m_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Wc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var Bu=new de,io=class{constructor(t,e,n=0,s=1/0){this.ray=new yr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(t,e=!0,n=[]){return Xc(t,this,n,e),n.sort(ku),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xc(t[s],this,n,e);return n.sort(ku),n}};function ku(i,t){return i.distance-t.distance}function Xc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Xc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Lr=new L;function Mn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Lr.copy(t),Lr[n]=0,Lr.normalize();let c=.5*a/(a+o),h=1-Lr.angleTo(i)/l;return Math.sign(Lr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var co=class extends tn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,l=new L,c=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new L,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Mn(g,l,"z","y",r,n),f[p+1]=1-Mn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[p+0]=1-Mn(g,l,"z","y",r,n),f[p+1]=1-Mn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[p+0]=1-Mn(g,l,"x","z",r,t),f[p+1]=Mn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Mn(g,l,"x","z",r,t),f[p+1]=1-Mn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-Mn(g,l,"x","y",r,t),f[p+1]=1-Mn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[p+0]=Mn(g,l,"x","y",r,t),f[p+1]=1-Mn(g,l,"y","x",r,e);break}}};function mf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ie,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let g=pf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function pf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ye(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);o.setComponent(f+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var jt={x0:-18,z0:-14,w:36,h:32},rs={lightMap:{value:null},player:{value:new L(0,0,99)},time:{value:0}},Dr=new Ft,gf=new de,x_=new pn,__=new yn,bn=class{constructor(t=2){this.parts=[],this.base=new de,this.seg=t}at(t=0,e=0,n=0,s=0){return this.base.makeRotationY(s).setPosition(t,e,n),this}add(t,e,n={}){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv");let s=n.p||[0,0,0],r=n.r||[0,0,0],a=n.s||[1,1,1];gf.compose(new L(...s),x_.setFromEuler(__.set(...r)),Array.isArray(a)?new L(...a):new L(a,a,a)),t.applyMatrix4(gf);let o=t.attributes.position,l=o.count,c=new Float32Array(l*3),h=new Float32Array(l*2);Dr.set(e);for(let u=0;u<l;u++)n.paint&&Dr.set(n.paint(o.getX(u),o.getY(u),o.getZ(u))??e),c[u*3]=Dr.r,c[u*3+1]=Dr.g,c[u*3+2]=Dr.b,h[u*2]=n.glow||0,h[u*2+1]=n.gloss||0;return t.setAttribute("color",new ye(c,3)),t.setAttribute("aMat",new ye(h,2)),t.applyMatrix4(this.base),this.parts.push(t),this}box(t,e,n,s,r=0,a=0,o=0,l={}){let c=Math.min(l.rad??.06,t/2.01,e/2.01,n/2.01);return this.add(c<.012?new tn(t,e,n):new co(t,e,n,this.seg,c),s,{...l,p:[r,a+e/2,o]})}ball(t,e,n,s,r=0,a=0,o=0,l={}){return this.add(new Ka(1,l.ws||16,l.hs||10),s,{...l,p:[r,a,o],s:[t,e,n]})}cyl(t,e,n,s,r=0,a=0,o=0,l={}){return this.add(new es(t,e,n,l.rs||18,1),s,{...l,p:[r,l.c?a:a+n/2,o]})}cap(t,e,n,s=0,r=0,a=0,o={}){return this.add(new $a(t,e,4,10),n,{...o,p:[s,r,a]})}torus(t,e,n,s=0,r=0,a=0,o={}){return this.add(new ja(t,e,7,o.ts||22,o.arc||Math.PI*2),n,{...o,p:[s,r,a]})}lathe(t,e,n=0,s=0,r=0,a={}){return this.add(new Tr(t.map(o=>new st(...o)),a.rs||24),e,{...a,p:[n,s,r]})}geometry(){let t=mf(this.parts);return this.parts.length=0,t.computeBoundingSphere(),t}mesh(t=0,e=v_){let n=new fe(this.geometry(),e);if(n.castShadow=n.receiveShadow=!0,t){let s=new fe(n.geometry,t===2?new ho:M_);n.add(s),n.userData.outline=s}return n}};function y_(i,t){Object.assign(i.uniforms,{uLM:rs.lightMap,uPlayer:rs.player}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 aMat; varying vec2 vMat; varying vec3 vW; varying vec3 vWN; uniform vec3 uPlayer;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vMat=aMat; vWN=normalize(mat3(modelMatrix)*objectNormal);
      ${t?`{ vec2 d=position.xz-uPlayer.xz;
        float k=smoothstep(.05,.55,d.y)*(1.-smoothstep(2.3,3.3,d.y))*(1.-smoothstep(1.5,2.9,abs(d.x)));
        if(transformed.y>.35) transformed.y=mix(transformed.y,.35+(transformed.y-.35)*.1,k); }`:""}
      vW=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uLM; varying vec2 vMat; varying vec3 vW; varying vec3 vWN;`).replace("#include <opaque_fragment>",`
      vec3 wn=normalize(vWN), vd=normalize(cameraPosition-vW);
      vec2 luv=vec2((vW.x-(${jt.x0.toFixed(1)}))/${jt.w.toFixed(1)}, 1.-(vW.z-(${jt.z0.toFixed(1)}))/${jt.h.toFixed(1)});
      vec3 lm=texture2D(uLM,luv).rgb;
      outgoingLight+=diffuseColor.rgb*lm*1.75*(.62+.38*wn.y);
      float rim=pow(1.-max(dot(wn,vd),0.),3.);
      outgoingLight+=diffuseColor.rgb*rim*(vec3(.5,.6,1.)*.55+lm*.8);
      if(vMat.y>0.){ vec3 rf=reflect(-vd,wn);
        float s=smoothstep(.55,.95,dot(rf,normalize(vec3(-.45,.8,.35))));
        float b=.5+.5*sin(rf.y*7.+rf.x*3.);
        outgoingLight+=vMat.y*(s*vec3(1.,.97,.9)*.75+diffuseColor.rgb*b*.35+rim*.35); }
      outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.15,vMat.x);
      #include <opaque_fragment>`)}function Ur(i={},t=!1){let e=new Ys({vertexColors:!0,...i});return e.onBeforeCompile=n=>y_(n,t),e.customProgramCacheKey=()=>"toon"+t,e}var v_=Ur(),xf=Ur({},!0),ho=class extends He{constructor(t=1511976,e=.02){super({side:Ze,uniforms:{c:{value:new Ft(t)},w:{value:e}},vertexShader:"uniform float w; void main(){ vec3 n=normalize(normalMatrix*normal); vec4 p=modelViewMatrix*vec4(position,1.); p.xyz+=n*w; gl_Position=projectionMatrix*p; }",fragmentShader:`uniform vec3 c; void main(){ gl_FragColor=vec4(c,1.); 
        #include <colorspace_fragment>
      }`})}},M_=new ho,mt=(i=1,t)=>t===void 0?Math.random()*i:i+Math.random()*(t-i),zi=i=>i[Math.floor(Math.random()*i.length)],sh=i=>{for(let t=i.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[i[t],i[e]]=[i[e],i[t]]}return i},Ot=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Zt=(i,t,e)=>i+(t-i)*e,ge=(i,t,e,n)=>Zt(i,t,1-Math.exp(-e*n)),Fi=(i,t,e,n)=>{let s=((t-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return i+s*(1-Math.exp(-e*n))};var fo=[{id:"bedroom",x0:-12,x1:-3.5,z0:-8,z1:-1,wall:[8024004,7300280],base:15262463},{id:"bath",x0:-3.5,x1:3.5,z0:-8,z1:-1,wall:[5223359,4695988],base:15924223},{id:"study",x0:3.5,x1:12,z0:-8,z1:-1,wall:[4165483,3638370],base:9067068},{id:"living",x0:-12,x1:1.5,z0:-1,z1:8,wall:[14250074,13526353],base:16771538},{id:"kitchen",x0:1.5,x1:12,z0:-1,z1:8,wall:[15775822,15117378],base:16774879}],zr=(i,t)=>fo.find(e=>i>e.x0&&i<e.x1&&t>e.z0&&t<e.z1)||null,ve={x:9.3,z:12.6,r:1.35},ah={x:7.4,z:11.6},Oe={x0:-16,x1:16,z0:-12,z1:15.6},b_=[[-8,-12,12],[8,-12,-6.4],[8,-4,5.4],[8,7.8,12],[-1,-12,-9.3],[-1,-7,-1.3],[-1,1,6.4],[-1,8.7,12]],S_=[[-12,-8,8],[12,-8,8],[-3.5,-8,-5.1],[-3.5,-2.8,-1],[3.5,-8,-5.1],[3.5,-2.8,-1],[1.5,-1,1.5],[1.5,5.1,8]],rh=2,sn=.16,Fr=[],Or=[],po=[],mo=[],uo=[],js=[],Oi,Ee,os,Sn=.5,as=(i,t,e,n,s=!1)=>Fr.push({x0:i-e/2,x1:i+e/2,z0:t-n/2,z1:t+n/2,tall:s}),we=(i,t,e=0,n=!1)=>Or.push({x:i,z:t,y:e,floor:n,room:zr(i,t)?.id}),rn=12088388,$n=9787183,_f=6108452,Nr=16249834;var xi={bed(i){i.box(3,.35,4,$n,0,.1,0).box(3.1,1.3,.22,rn,0,0,-1.98,{rad:.1}).box(3.05,.7,.2,rn,0,0,1.98,{rad:.09}),i.box(2.8,.35,3.75,Nr,0,.4,0,{rad:.14}),i.box(1.15,.26,.75,16777215,-.68,.7,-1.4,{rad:.12}).box(1.15,.26,.75,16777215,.68,.7,-1.4,{rad:.12}),i.box(2.95,.3,2.5,5205984,0,.55,.62,{rad:.14}).box(2.97,.32,.5,16765788,0,.56,-.5,{rad:.14});for(let t=0;t<3;t++)for(let e=0;e<3;e++)i.ball(.13,.04,.13,10466559,-1+t,.86,.1+e*.7,{ws:8,hs:5})},nightstand(i){i.box(.95,.7,.85,rn,0,0,0).box(.75,.22,.06,$n,0,.38,.42).ball(.05,.05,.05,16765788,0,.49,.47,{ws:8,hs:6}),xi.tablelamp(i,0,.7,0)},tablelamp(i,t,e,n,s=16764794){i.cyl(.14,.19,.08,5917322,t,e,n).cyl(.04,.04,.3,5917322,t,e+.05,n,{rs:8}).cyl(.19,.32,.36,s,t,e+.3,n,{glow:.95})},wardrobe(i){i.box(2.6,2.05,.95,rn,0,.05,0).box(1.18,1.7,.08,13338448,-.62,.25,.46).box(1.18,1.7,.08,13338448,.62,.25,.46),i.ball(.07,.07,.07,16765788,-.12,1.05,.54,{ws:8,hs:6}).ball(.07,.07,.07,16765788,.12,1.05,.54,{ws:8,hs:6}).box(2.75,.16,1.05,$n,0,2.05,0)},sofa(i){i.box(3.6,.42,1.4,2524536,0,.1,0,{rad:.1}).box(3.6,1.05,.42,3120783,0,.12,-.55,{rad:.18}),i.box(.42,.8,1.45,3120783,-1.68,.1,0,{rad:.18}).box(.42,.8,1.45,3120783,1.68,.1,0,{rad:.18}),i.box(1.42,.28,1,3912610,-.73,.45,.14,{rad:.12}).box(1.42,.28,1,3912610,.73,.45,.14,{rad:.12}),i.box(.55,.5,.2,16763210,-1.15,.7,-.2,{rad:.09,r:[-.3,.3,.2]}).box(.55,.5,.2,16743787,1.15,.7,-.2,{rad:.09,r:[-.3,-.3,-.1]})},coffee(i){i.box(2.1,.14,1.15,rn,0,.42,0,{rad:.07});for(let t of[-.85,.85])for(let e of[-.4,.4])i.cyl(.07,.05,.42,$n,t,0,e,{rs:8});i.box(.5,.05,.35,16743787,.7,.56,.2,{rad:.02,r:[0,.4,0]}).box(.45,.05,.32,7317759,.68,.61,.18,{rad:.02,r:[0,.1,0]})},tvstand(i){i.box(2.7,.5,.85,$n,0,.08,0).box(1.2,.32,.06,rn,-.66,.17,.42).box(1.2,.32,.06,rn,.66,.17,.42)},armchair(i){i.box(1.7,.42,1.5,11023922,0,.1,0,{rad:.1}).box(1.7,1.35,.42,13124927,0,.12,-.6,{rad:.18}).box(.4,.82,1.5,13124927,-.74,.1,0,{rad:.17}).box(.4,.82,1.5,13124927,.74,.1,0,{rad:.17}),i.box(1.12,.26,1.05,14441040,0,.46,.15,{rad:.12})},floorlamp(i){i.cyl(.28,.32,.08,4865899,0,0,0).cyl(.04,.04,1.55,4865899,0,.05,0,{rs:8}).cyl(.24,.42,.46,16766602,0,1.45,0,{glow:.95})},shelf(i){i.box(2.5,2.05,.2,$n,0,0,-.25).box(.12,2.1,.7,rn,-1.2,0,0).box(.12,2.1,.7,rn,1.2,0,0);let t=[16743787,7317759,16763210,5753227,11633898,15918800,16752458];for(let e=0;e<4;e++)if(i.box(2.4,.09,.68,rn,0,.02+e*.52,0,{rad:.02}),e<3)for(let n=-1.05;n<1.02;){let s=mt(.11,.19),r=mt(.28,.4);Math.random()<.88&&i.box(s-.015,r,.42,t[Math.floor(mt(7))],n+s/2,.11+e*.52,.06,{rad:0}),n+=s}i.box(2.55,.1,.72,rn,0,2.05,0)},dining(i){i.cyl(1.3,1.3,.14,rn,0,.62,0,{rs:32}).cyl(1.33,1.33,.05,16748410,0,.74,0,{rs:32}).cyl(.95,.95,.06,16777215,0,.74,0,{rs:32}).cyl(.16,.2,.62,$n,0,0,0).cyl(.55,.65,.1,$n,0,0,0)},chair(i){i.box(.7,.1,.7,7317759,0,.42,0,{rad:.05}).box(.7,.75,.1,rn,0,.45,-.32,{rad:.05});for(let t of[-.27,.27])for(let e of[-.27,.27])i.cyl(.045,.04,.42,$n,t,0,e,{rs:7})},counter(i,t){i.box(t,.82,.95,5211846,0,.06,0,{rad:.04}).box(t+.06,.1,1.04,Nr,0,.88,.02,{rad:.04});let e=Math.round(t/.95);for(let n=0;n<e;n++){let s=(n+.5)*t/e-t/2;i.box(t/e-.1,.62,.05,6790104,s,.18,.47,{rad:.02}).box(.28,.05,.05,16769162,s,.68,.51,{rad:.02})}},sinkTop(i){i.box(.9,.06,.6,10465476,0,.96,0,{rad:.02,gloss:.6}).box(.72,.04,.44,6056832,0,1,0,{rad:.01}).cyl(.035,.035,.34,13621734,0,.95,-.3,{rs:8,gloss:1}).cap(.035,.2,13621734,0,1.3,-.2,{r:[Math.PI/2,0,0],gloss:1})},stove(i){i.box(1.1,.95,.98,15330805,0,.04,0,{rad:.05,gloss:.25}).box(.8,.42,.05,2894404,0,.22,.5,{rad:.03,gloss:.5}).box(.8,.05,.07,10135226,0,.7,.53,{rad:.02});for(let t of[-.26,.26])for(let e of[-.22,.22])i.cyl(.17,.17,.03,2894404,t,.98,e).torus(.1,.018,16738877,t,1.02,e,{r:[Math.PI/2,0,0],glow:.5});i.cyl(.2,.2,.22,15228234,-.26,1,-.22,{gloss:.4}).cyl(.21,.21,.04,13060922,-.26,1.22,-.22).ball(.05,.05,.05,2894404,-.26,1.29,-.22,{ws:8,hs:6})},fridge(i){i.box(1.25,2.05,1.05,16748410,0,.04,0,{rad:.14,gloss:.25}).box(1.2,.04,.04,13066318,0,1.3,.52).box(.07,.5,.08,16053503,-.45,1.45,.56,{gloss:.6}).box(.07,.6,.08,16053503,-.45,.6,.56,{gloss:.6}),i.box(.24,.3,.02,16777215,.2,.95,.54,{r:[0,0,.12],rad:0}).box(.18,.18,.02,16769628,.3,1.55,.54,{r:[0,0,-.1],rad:0}).ball(.04,.04,.02,5205984,.2,1.22,.56,{ws:8,hs:6})},tub(i){i.box(3,.78,1.55,16777215,0,.08,0,{rad:.28,gloss:.3}).box(2.6,.05,1.16,8378607,0,.84,0,{rad:.02,gloss:.5});for(let t=0;t<12;t++)i.ball(mt(.12,.24),.14,mt(.12,.24),16777215,mt(-1.1,1.1),.9,mt(-.4,.4),{ws:10,hs:7});i.cyl(.05,.05,.4,16765788,1.42,.8,0,{rs:8,gloss:1}).cap(.05,.2,16765788,1.28,1.2,0,{r:[0,0,Math.PI/2],gloss:1})},basin(i){i.box(1.3,.8,.75,15923199,0,.05,0).box(1.45,.14,.85,16777215,0,.84,.02,{gloss:.4}).ball(.4,.05,.26,10476780,0,.98,.04).cyl(.035,.035,.25,16765788,0,.95,-.28,{rs:8,gloss:1}),i.box(1.2,1,.06,12577279,0,1.15,-.4,{rad:.02,gloss:.7}).box(1.32,1.1,.04,16765788,0,1.1,-.43)},toilet(i){i.cyl(.3,.22,.4,16777215,0,0,.1,{gloss:.3}).cyl(.4,.32,.14,16777215,0,.4,.12,{gloss:.3}).cyl(.4,.4,.06,16757670,0,.54,.12).box(.75,.7,.3,16777215,0,.4,-.32,{rad:.08,gloss:.3})},hamper(i){i.cyl(.42,.34,.8,14725232,0,0,0).torus(.42,.05,12619084,0,.8,0,{r:[Math.PI/2,0,0]}).ball(.32,.16,.3,16752560,.04,.84,0).ball(.2,.14,.22,10469631,-.12,.92,.1)},desk(i){i.box(2.5,.12,1.1,_f,0,.7,0).box(.7,.7,.95,7619372,-.85,0,0).box(.12,.7,.95,7619372,1.14,0,0);for(let t=0;t<2;t++)i.box(.56,.24,.04,rn,-.85,.1+t*.3,.48).ball(.04,.04,.04,16765788,-.85,.22+t*.3,.52,{ws:6,hs:5});xi.tablelamp(i,-.9,.82,-.2,10481848),i.box(.5,.02,.4,16777215,.75,.82,.2,{rad:0,r:[0,.3,0]})},pedestal(i){i.box(1,.12,1,15788252,0,0,0).cyl(.32,.38,.5,16777215,0,.1,0).box(.92,.12,.92,15788252,0,.56,0)},globe(i){i.cyl(.25,.3,.1,_f,0,0,0).cyl(.04,.04,.5,16765788,0,.1,0,{rs:8}).ball(.38,.38,.38,6271214,0,.9,0,{gloss:.3,ws:24,hs:18,paint:(t,e,n)=>Math.sin(t*9+1)+Math.cos(e*8)+Math.sin(n*9+e*5)>.9?7261050:5218272}).torus(.43,.025,16765788,0,.9,0,{r:[0,.5,.3]})},plant(i){i.cyl(.32,.24,.45,14711375,0,0,0).cyl(.29,.29,.03,4861736,0,.44,0);for(let t=0;t<9;t++){let e=t*2.4,n=.16+t%3*.1;i.ball(.1,.4,.2,t%2?4173418:5751676,Math.cos(e)*n,.78+t%3*.1,Math.sin(e)*n,{r:[Math.sin(e)*.7,-e,-Math.cos(e)*.7],ws:8,hs:8})}},basket(i){i.lathe([[0,.04],[.62,.04],[.78,.16],[.8,.34],[.7,.36],[.62,.2],[0,.16]],14252618).ball(.62,.12,.62,16769976,0,.16,0)},window(i){i.box(1.9,1.15,.08,Nr,0,.62,0,{rad:.03}).box(1.7,.95,.1,6258664,0,.72,.01,{rad:.01,glow:.85}).box(.07,.95,.13,Nr,0,.72,0,{rad:.02}).box(1.7,.07,.13,Nr,0,1.17,0,{rad:.02}),i.ball(.16,.16,.03,16775119,.42,1.42,.06,{glow:1,ws:12,hs:8}),i.box(.34,1.3,.12,16743787,-1.08,.5,.06,{rad:.06}).box(.34,1.3,.12,16743787,1.08,.5,.06,{rad:.06}).box(2.6,.1,.14,16765788,0,1.76,.05)},picture(i,t=7317759){i.box(.9,.7,.06,16765788,0,.95,0,{rad:.03}).box(.74,.54,.08,t,0,1.03,0,{rad:.01}).ball(.14,.14,.02,16777215,.1,1.3,.04,{ws:8,hs:6}).ball(.3,.14,.02,5753227,-.1,1.12,.04,{ws:10,hs:6})}},w_=[["bed",-9.6,-5.7,0,3.1,4.1],["nightstand",-7.35,-7.3,0,.95,.85,0,{lamp:1.5}],["wardrobe",-5.3,-7.35,0,2.6,.95,1],["plant",-11.3,-1.9,0,.6,.6],["tub",-1.7,-7.05,0,3,1.5],["toilet",.75,-7.35,0,.75,.9],["basin",2.35,-7.4,0,1.4,.8,0,{lamp:1.4}],["hamper",2.85,-1.75,0,.8,.8],["shelf",5.2,-7.5,0,2.5,.7,1],["desk",8.6,-7.2,0,2.5,1.1,0,{lamp:1.6,lx:-.9,lc:[.75,1,.6]}],["armchair",10.6,-4.1,-Math.PI/2,1.7,1.5],["globe",11.3,-7.2,0,.7,.7],["pedestal",5.1,-2.4,0,1,1],["floorlamp",11.4,-2.3,0,.5,.5,0,{lamp:1.9}],["sofa",-7.6,2,0,3.6,1.4],["coffee",-7.6,3.9,0,2.1,1.15],["tvstand",-8.6,7.25,Math.PI,2.7,.85],["floorlamp",-10.9,1.6,0,.5,.5,0,{lamp:2.2}],["plant",-11.3,7.2,0,.6,.6],["shelf",-4.2,-.5,0,2.5,.7,1],["nightstand",.85,7.3,0,.9,.85,0,{lamp:1.6}],["armchair",-3.2,4.3,-1.57,1.7,1.5],["plant",.85,-.35,0,.6,.6],["counter",3.55,-.4,0,2.6,.95,0,{w:2.6,sink:1}],["stove",5.45,-.42,0,1.1,1],["fridge",9.5,-.35,0,1.25,1.05,1],["counter",11.4,1.6,-Math.PI/2,2.8,.95,0,{w:2.8,lamp:1.4,tl:1}],["dining",7.2,3.6,0,1.9,1.9],["chair",5.4,3.7,Math.PI/2,.7,.7],["chair",9,3.4,-Math.PI/2,.7,.7],["plant",11.3,7.2,0,.6,.6]];function vf(i){let t=new bn(1),e=(u,f,d,g,x)=>{let m=x?zr(u,f-.4):zr(u-.4,f),p=x?zr(u,f+.4):zr(u+.4,f),E=Math.round((x?u:f)*2)&1,w=E?9081801:9608144,_=(N,A)=>(M,I,b)=>{let C=(x?b-f:M-u)<0?m:p;return C?A?C.base:C.wall[E]:w};t.add(new tn(d,rh,g),0,{p:[u,rh/2,f],paint:_(0)}),t.add(new tn(d+(x?0:.06),.2,g+(x?.06:0)),0,{p:[u,.1,f],paint:_(0,1)}),t.add(new tn(d+(x?0:.08),.1,g+(x?.08:0)),2827090,{p:[u,rh+.05,f]})},n=(u,f,d)=>{let g=Math.ceil((f-u)/.5),x=(f-u)/g;for(let m=0;m<g;m++)d(u+(m+.5)*x,x+.002)};for(let[u,f,d]of b_)n(f-sn,d+sn,(g,x)=>e(g,u,x,sn*2,!0)),as((f+d)/2,u,d-f+sn*2,sn*2,!0);for(let[u,f,d]of S_)n(f+sn,d-sn,(g,x)=>e(u,g,sn*2,x,!1)),as(u,(f+d)/2,sn*2,d-f+sn*2,!0);for(let[u,f,d,g,x,m,p,E={}]of w_){t.at(f,0,d,g),xi[u](t,u==="counter"?E.w:void 0),E.sink&&xi.sinkTop(t),E.tl&&xi.tablelamp(t,-1.1,.97,-.1,16752506);let w=Math.abs(Math.sin(g))>.5;as(f,d,w?m:x,w?x:m,!!p),E.lamp&&uo.push({x:f+(E.lx||0)+(E.tl?.1:0),z:d+(E.tl?-1.1:.15),r:E.lamp*2.5,c:E.lc||[1,.62,.27]})}for(let u of[-9.6,-.2,8.6])t.at(u,.1,-8+sn+.04),xi.window(t);for(let[u,f]of[[-12+sn+.04,4.6],[-12+sn+.04,-3.2]])t.at(u,.1,f,Math.PI/2),xi.window(t);for(let[u,f,d]of[[-10.8,-1,16758858],[-6,-1,7317759],[2.1,-1,16748410]])t.at(u,.15,f+sn+.03),xi.picture(t,d);t.at(0,0,0);for(let[u,f,d]of[[-5.2,8,2.4],[6.6,8,2.4]])t.box(.18,2.12,.42,16773328,u-d/2-.02,0,f,{rad:.04}).box(.18,2.12,.42,16773328,u+d/2+.02,0,f,{rad:.04});let s=new fe(t.geometry(),xf);s.castShadow=s.receiveShadow=!0,i.add(s);let r=new bn(1),a=(u,f,d)=>{r.at(u,0,f,d);for(let g=-1;g<=1;g+=.5)r.box(.36,.86,.1,14206960,g,0,0,{rad:0}).add(new es(.18,.18,.1,10,1,!1,Math.PI/2,Math.PI),14206960,{p:[g,.86,0],r:[-Math.PI/2,0,0]});r.box(2.5,.12,.08,12166620,0,.28,-.07,{rad:0}).box(2.5,.12,.08,12166620,0,.66,-.07,{rad:0})};for(let u=-15.7;u<=16;u+=2.5)a(u,16.4,Math.PI),a(u,-12.8,0);for(let u=-11.6;u<=15.6;u+=2.5)a(-16.8,u,Math.PI/2),a(16.8,u,-Math.PI/2);let o=(u,f,d=1,g=3116906)=>{r.at(u,0,f);for(let x=0;x<5;x++){let m=x*1.26;r.ball(.55*d,.5*d,.55*d,x%2?g:3843448,Math.cos(m)*.42*d,.42*d,Math.sin(m)*.42*d,{ws:10,hs:8})}r.ball(.6*d,.6*d,.6*d,4568453,0,.72*d,0,{ws:10,hs:8});for(let x=0;x<5;x++)r.ball(.07,.07,.07,16757712,mt(-.5,.5)*d,mt(.8,1.1)*d,mt(.1,.5)*d,{ws:6,hs:5})},l=(u,f,d=1)=>{r.at(u,0,f),r.cyl(.2*d,.3*d,1.4*d,7031390,0,0,0,{rs:10});for(let[g,x,m,p]of[[0,2,0,1.05],[.6,1.7,.3,.75],[-.6,1.8,.2,.8],[.1,1.7,-.6,.75],[.1,2.7,.1,.7]])r.ball(p*d,p*.9*d,p*d,x>1.9?4568453:3116906,g*d,x*d,m*d,{ws:12,hs:9})};for(let[u,f,d]of[[-14.5,11,1.2],[-15.2,2,1],[-14.6,-7,1.2],[14.8,-4,1.2],[15,4.5,1],[-3,-11.2,1.2],[8,-11.4,1.1],[-10,-11.3,1],[14.5,-11,1.2],[3,-11.6,.9]])l(u,f,d),as(u,f,.7*d,.7*d);for(let[u,f,d]of[[-8.6,9.2,.9],[-1.8,9.2,1],[0,9.1,.8],[1.9,9.2,.95],[11,9.1,.8],[-10.8,9.2,.9],[-13.2,6,.8],[13.2,0,.9]])o(u,f,d),as(u,f,1.3*d,1.1*d);r.at(0,0,0);for(let u=0;u<70;u++){let f=mt(-16,16),d=mt(9.8,16);Math.abs(f-ve.x)<2&&Math.abs(d-ve.z)<2||(u%3?r.add(new nn(.05,.3,4),3843448,{p:[f,.13,d]}).add(new nn(.05,.24,4),4568453,{p:[f+.1,.1,d+.05],r:[0,0,-.3]}):r.cyl(.02,.02,.25,3843448,f,0,d,{rs:5}).ball(.09,.06,.09,[16765788,16752576,16777215][u%9/3|0],f,.27,d,{ws:7,hs:5}))}let c=(u,f,d,g)=>{r.at(u,0,f),r.cyl(.48,.4,1.05,d,0,0,0,{gloss:.25}).torus(.46,.04,7305884,0,.35,0,{r:[Math.PI/2,0,0]}).torus(.48,.04,7305884,0,.75,0,{r:[Math.PI/2,0,0]}),g?r.cyl(.2,.54,.14,10135240,0,1.05,0,{gloss:.3}).torus(.1,.03,7305884,0,1.2,0):r.cyl(.42,.42,.03,2761800,0,1.04,0),as(u,f,.95,.95)};c(ve.x+1.9,ve.z-.7,8885176,1),c(ve.x+2.1,ve.z+.5,7833005,0),r.at(ve.x+.7,0,ve.z-1.75),r.ball(.42,.36,.4,3880288,0,.3,0,{gloss:.5}).cyl(.06,.12,.14,3880288,0,.6,0,{rs:8}).ball(.36,.3,.34,4866935,.65,.26,.15,{gloss:.5}),as(ve.x+1,ve.z-1.75,1.3,.7),r.at(-3.4,0,14.8),r.cyl(.06,.06,.9,$n,0,0,0,{rs:8}).box(.45,.4,.7,15228234,0,.85,0,{rad:.15}).box(.05,.3,.1,16765788,.26,1.05,.1),r.at(0,0,0);let h=new fe(r.geometry(),Ur());return h.castShadow=h.receiveShadow=!0,i.add(h),uo.push({x:6.6,z:8.8,r:3.4,c:[1,.7,.35]},{x:-5.2,z:8.8,r:3,c:[1,.7,.35]}),we(-7.35,3.9,.56),we(-8.9,7.2,.58),we(-7.9,7.2,.58),we(-5,5.9,0,!0),we(-1,1.4,0,!0),we(-11,4.2,0,!0),we(-2.4,7,0,!0),we(7,3.6,.8),we(11.35,1.7,.98),we(4,6.9,0,!0),we(10.6,5.4,0,!0),we(3.05,-.3,.98),we(-11.2,-3,0,!0),we(-4.4,-6,0,!0),we(-7.3,-5.8,0,!0),we(-4.6,-1.8,0,!0),we(-2.7,-5,0,!0),we(2.4,-4,0,!0),we(-2.7,-1.9,0,!0),we(5.1,-2.4,.68),we(8.8,-7.1,.82),we(6.9,-4.8,0,!0),we(4.5,-6.4,0,!0),we(11.2,-6,0,!0),po.push({id:"bed",x:-10.2,z:-5.35,y:1.08,ry:0,lie:!0,outX:-7.5,outZ:-4.6,blanket:!0},{id:"sofa",x:-6.7,z:2.12,y:1.12,ry:Math.PI/2,lie:!0,outX:-5.1,outZ:3.2},{id:"chair",x:10.55,z:-4.1,y:.5,ry:-Math.PI/2,lie:!1,outX:9,outZ:-4.1},{id:"tub",x:-.85,z:-7.05,y:.8,ry:Math.PI/2,lie:!0,outX:-1.6,outZ:-5.4}),mo.push({x:-5.6,z:-3,ry:.6},{x:1.6,z:-2.5,ry:-2.6},{x:8.6,z:-2.6,ry:2.6},{x:-10.6,z:5.8,ry:1.2},{x:-.4,z:5.4,ry:-1.2}),js.push([-8.2,-1],[0,.4],[7.5,-1.9],[-3.5,-4],[3.5,-4],[-4.6,1.6],[-9.7,-2.6],[6,-3.8],[-.5,3.4],[-5.4,5]),i.add(E_()),T_(),{house:s,yard:h}}function Mf(){let i=new bn(2);return xi.basket(i),i.mesh()}function E_(){let t=2048/jt.w,e=Math.round(jt.h*t),n=document.createElement("canvas");n.width=2048,n.height=e;let s=n.getContext("2d");s.scale(t,t),s.translate(-jt.x0,-jt.z0);let r=(M,I,b,y,C)=>{s.fillStyle=M,s.fillRect(I,b,y,C)};r("#3a8f74",jt.x0,jt.z0,jt.w,jt.h);for(let M=0;M<1500;M++)s.fillStyle=M%2?"rgba(80,175,130,.16)":"rgba(20,70,80,.13)",s.beginPath(),s.ellipse(mt(-18,18),mt(-14,18),mt(.1,.4),mt(.05,.16),0,0,7),s.fill();let a=(M,I)=>{s.fillStyle="rgba(15,40,60,.35)",s.beginPath(),s.ellipse(M+.05,I+.09,.5,.36,0,0,7),s.fill(),s.fillStyle="#9aa3c4",s.beginPath(),s.ellipse(M,I,.48,.34,0,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.18)",s.beginPath(),s.ellipse(M-.06,I-.06,.34,.2,0,0,7),s.fill()};for(let M=0;M<7;M++)a(-5.2+Math.sin(M)*.25,9.1+M*1.1);for(let M=0;M<4;M++)a(6.7+M*.55,9+M*.9);let o=(M,I,b)=>{s.save(),s.beginPath(),s.rect(M.x0,M.z0,M.x1-M.x0,M.z1-M.z0),s.clip();for(let y=M.z0,C=0;y<M.z1;y+=b,C++)for(let k=M.x0-mt(3);k<M.x1;){let P=mt(2,3.8);r(I[Math.floor(mt(I.length))],k,y,P,b),s.strokeStyle="rgba(70,30,20,.13)",s.lineWidth=.025;for(let B=0;B<3;B++){let X=y+mt(.08,b-.08);s.beginPath(),s.moveTo(k+mt(.3),X),s.bezierCurveTo(k+P*.3,X+mt(-.06,.06),k+P*.6,X+mt(-.06,.06),k+P-mt(.3),X),s.stroke()}r("rgba(255,240,210,.12)",k,y,P,.035),r("rgba(50,20,20,.4)",k,y+b-.03,P,.03),r("rgba(50,20,20,.4)",k+P-.03,y,.03,b),k+=P}s.restore()},l=(M,I,b,y)=>{for(let C=M.x0,k=0;C<M.x1-.01;C+=y,k++)for(let P=M.z0,B=0;P<M.z1-.01;P+=y,B++){let X=Math.min(y,M.x1-C),V=Math.min(y,M.z1-P);r((k+B)%2?I:b,C,P,X,V),r("rgba(255,255,255,.14)",C+.04,P+.04,X-.08,.04),r("rgba(40,40,90,.16)",C,P+V-.025,X,.025),r("rgba(40,40,90,.16)",C+X-.025,P,.025,V)}},[c,h,u,f,d]=fo;o(c,["#c79a72","#bf9069","#cda27b","#b88962"],.5),o(f,["#cf8f56","#c5844c","#d69a62","#bd7c46"],.55),o(u,["#96603f","#8c5738","#9f6847","#855133"],.5),l(h,"#d8f1f5","#9fd3de",.7),l(d,"#fff1d6","#f2b98a",.875);for(let[M,I,b,y]of[[-9.3,-1.2,2.3,.4],[-1.3,-1.2,2.3,.4],[6.4,-1.2,2.3,.4],[-3.7,-5.1,.4,2.3],[3.3,-5.1,.4,2.3],[1.3,1.5,.4,3.6],[-6.4,7.8,2.4,.5],[5.4,7.8,2.4,.5]])r("#8d5a3a",M,I,b,y);let g=(M,I,b,y,C)=>{for(let k=0;k<C.length;k++){let P=k*.22;s.fillStyle=C[k],s.beginPath(),s.roundRect(M-b/2+P,I-y/2+P,b-2*P,y-2*P,.25),s.fill()}},x=(M,I,b,y,C)=>C.forEach((k,P)=>{s.fillStyle=k,s.beginPath(),s.ellipse(M,I,b-P*.24,y-P*.24,0,0,7),s.fill()});s.shadowColor="rgba(40,15,30,.5)",s.shadowBlur=10,g(-7.6,4,5.2,3.6,["#7b3f8c","#f2c14e","#a1529f","#8c4694"]),x(-7.4,-4.2,2.4,1.6,["#f7f0ff","#8fa6ff","#f7f0ff","#8fa6ff"]),g(8,-4.3,4,3,["#8c2f3a","#e8b64c","#a83c45"]),x(-.2,-4.4,1.5,1,["#ff9fb0","#ffd0d8","#ff9fb0"]),x(7.2,3.6,2.5,2.3,["#4f9fa8","#e8f6f0","#4f9fa8","#5fb3bb"]),g(6.6,7.1,1.9,1,["#b5533c","#d9764f"]),g(-5.2,7.2,1.9,1,["#3f7f6b","#59a487"]),s.shadowBlur=0;for(let[M,I]of js){s.save(),s.translate(M,I),s.rotate(.09),r("rgba(40,15,20,.55)",-.68,-.42,1.36,.84);for(let b=0;b<3;b++){s.save(),s.rotate((b-1)*.05),r(["#a3683f","#b5774a","#98603a"][b],-.64,-.38+b*.26,1.28,.22),r("rgba(255,235,200,.25)",-.64,-.38+b*.26,1.28,.03),s.fillStyle="#4a2a22";for(let y of[-.54,.54])s.beginPath(),s.arc(y,-.27+b*.26,.035,0,7),s.fill();s.restore()}s.strokeStyle="#4a2a22",s.lineWidth=.035,s.beginPath(),s.moveTo(-.2,-.38),s.lineTo(-.05,-.18),s.lineTo(-.18,.02),s.lineTo(.02,.2),s.stroke(),s.restore()}s.fillStyle="rgba(30,12,50,.55)",s.shadowColor="rgba(30,12,50,.75)",s.shadowBlur=.32*t;for(let M of Fr)s.globalAlpha=.55,s.fillRect(M.x0+.04,M.z0+.04,M.x1-M.x0-.08,M.z1-M.z0-.08);s.globalAlpha=1,s.shadowBlur=0;let m=new Ui(n);m.colorSpace=Ye,m.anisotropy=4;let p=new kn(jt.w,jt.h).rotateX(-Math.PI/2).translate(jt.x0+jt.w/2,0,jt.z0+jt.h/2);p.setAttribute("aMat",new ye(new Float32Array(8),2));let E=Ur({map:m,vertexColors:!1});E.customProgramCacheKey=()=>"ground";let w=new fe(p,E);w.receiveShadow=!0;let _=new Ys({color:3837812}),N=new fe(new kn(120,120).rotateX(-Math.PI/2).translate(0,-.05,0),_),A=new fn;return A.add(w,N),A}var gi={x:0,z:0,nx:0,nz:0,any:!1};function go(i,t,e){gi.any=!1,gi.nx=gi.nz=0;for(let n=0;n<2;n++)for(let s of Fr){let r=Ot(i,s.x0,s.x1),a=Ot(t,s.z0,s.z1),o=i-r,l=t-a,c=o*o+l*l;if(!(c>=e*e)){if(c>1e-8){let h=Math.sqrt(c);o/=h,l/=h,i=r+o*e,t=a+l*e}else{let h=i-s.x0,u=s.x1-i,f=t-s.z0,d=s.z1-t,g=Math.min(h,u,f,d);o=l=0,g===h?(i=s.x0-e,o=-1):g===u?(i=s.x1+e,o=1):g===f?(t=s.z0-e,l=-1):(t=s.z1+e,l=1)}gi.any=!0,gi.nx=o,gi.nz=l}}return i=Ot(i,Oe.x0,Oe.x1),t=Ot(t,Oe.z0,Oe.z1),gi.x=i,gi.z=t,gi}function xo(i,t,e,n,s,r=!0){let a=s;for(let o of Fr){if(r&&!o.tall)continue;let l=1/(e||1e-9),c=1/(n||1e-9),h=(o.x0-i)*l,u=(o.x1-i)*l,f=(o.z0-t)*c,d=(o.z1-t)*c,g=Math.max(Math.min(h,u),Math.min(f,d)),x=Math.min(Math.max(h,u),Math.max(f,d));x>=Math.max(g,0)&&g<a&&x>0&&(a=Math.max(g,0))}return a}function _o(i,t,e,n,s=!0){let r=e-i,a=n-t,o=Math.hypot(r,a)||1e-6;return xo(i,t,r/o,a/o,o,s)>=o-.001}function T_(){Ee=Math.round((Oe.x1-Oe.x0)/Sn),os=Math.round((Oe.z1-Oe.z0)/Sn),Oi=new Uint8Array(Ee*os);for(let i=0;i<os;i++)for(let t=0;t<Ee;t++){let e=Oe.x0+(t+.5)*Sn,n=Oe.z0+(i+.5)*Sn;for(let s of Fr){let r=e-Ot(e,s.x0,s.x1),a=n-Ot(n,s.z0,s.z1);if(r*r+a*a<.46*.46){Oi[i*Ee+t]=1;break}}}}var yf=(i,t)=>{let e=Ot(Math.floor((i-Oe.x0)/Sn),0,Ee-1),n=Ot(Math.floor((t-Oe.z0)/Sn),0,os-1);if(!Oi[n*Ee+e])return n*Ee+e;let s=-1,r=1e9;for(let a=-5;a<=5;a++)for(let o=-5;o<=5;o++){let l=e+o,c=n+a;if(l<0||c<0||l>=Ee||c>=os||Oi[c*Ee+l])continue;let h=Oe.x0+(l+.5)*Sn-i,u=Oe.z0+(c+.5)*Sn-t,f=h*h+u*u;f<r&&(r=f,s=c*Ee+l)}return s},A_=(i,t,e,n)=>{let s=e-i,r=n-t,a=Math.hypot(s,r)||1,o=Math.ceil(a/.25);for(let l=0;l<=o;l++){let c=i+s*l/o,h=t+r*l/o,u=Math.floor((c-Oe.x0)/Sn),f=Math.floor((h-Oe.z0)/Sn);if(Oi[f*Ee+u])return!1}return!0};function bf(i,t,e,n){let s=yf(i,t),r=yf(e,n);if(s<0||r<0)return[];let a=Ee*os,o=new Float32Array(a).fill(1e9),l=new Int32Array(a).fill(-1),c=[s],h=new Float32Array(a).fill(1e9),u=new Uint8Array(a),f=r%Ee,d=r/Ee|0,g=E=>Math.hypot(E%Ee-f,(E/Ee|0)-d);for(o[s]=0,h[s]=g(s);c.length;){let E=0;for(let A=1;A<c.length;A++)h[c[A]]<h[c[E]]&&(E=A);let w=c[E];if(c[E]=c[c.length-1],c.pop(),w===r)break;if(u[w])continue;u[w]=1;let _=w%Ee,N=w/Ee|0;for(let A=-1;A<=1;A++)for(let M=-1;M<=1;M++){if(!M&&!A)continue;let I=_+M,b=N+A;if(I<0||b<0||I>=Ee||b>=os)continue;let y=b*Ee+I;if(Oi[y]||u[y]||M&&A&&(Oi[N*Ee+I]||Oi[b*Ee+_]))continue;let C=o[w]+(M&&A?1.414:1);C<o[y]&&(o[y]=C,h[y]=C+g(y),l[y]=w,c.push(y))}}if(l[r]<0&&r!==s)return[];let x=[];for(let E=r;E>=0;E=l[E])x.push([Oe.x0+(E%Ee+.5)*Sn,Oe.z0+((E/Ee|0)+.5)*Sn]);x.reverse();let m=[],p=0;for(;p<x.length-1;){let E=x.length-1;for(;E>p+1&&!A_(...x[p],...x[E]);)E--;m.push(x[E]),p=E}return m}var yo=56,R_=288,C_=256,vo=class{constructor(t){this.r=t,this.rt=new Bn(R_,C_,{depthBuffer:!1,minFilter:un,magFilter:un}),rs.lightMap.value=this.rt.texture,this.scene=new Xs,this.cam=new Ws(jt.x0,jt.x0+jt.w,-jt.z0,-(jt.z0+jt.h),-10,10);let e=new fe(new kn(jt.w,jt.h).translate(jt.x0+jt.w/2,-(jt.z0+jt.h/2),0),new Zn({map:this.bake(),depthTest:!1,depthWrite:!1}));e.renderOrder=0,this.scene.add(e);let n=new Ie;this.pos=new Float32Array((yo+1)*3),n.setAttribute("position",new ye(this.pos,3));let s=[];for(let a=1;a<yo;a++)s.push(0,a,a+1);n.setIndex(s),this.torchU={o:{value:new st},d:{value:new st(0,1)},len:{value:7},ca:{value:.8},k:{value:0},c:{value:new Ft(1,.93,.62)}},this.torch=new fe(n,new He({uniforms:this.torchU,transparent:!0,depthTest:!1,depthWrite:!1,blending:so,blendSrc:$s,blendDst:$s,side:zn,vertexShader:"varying vec2 p; void main(){ p=vec2(position.x,-position.y); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p; uniform vec2 o,d; uniform float len,ca,k; uniform vec3 c; void main(){ vec2 v=p-o; float r=length(v); float a=dot(v/max(r,.001),d);
        float e=max(smoothstep(ca-.012,ca+.05,a),1.-smoothstep(.3,.7,r)); float f=(1.-smoothstep(len*.55,len,r))*.75+.25*(1.-r/len); float ring=.86+.14*sin(r*5.); gl_FragColor=vec4(c*e*f*ring*k*.85,1.); }`})),this.torch.frustumCulled=!1,this.torch.renderOrder=1,this.torch.visible=!1,this.scene.add(this.torch);let r=(a,o,l,c)=>new He({transparent:!0,depthTest:!1,depthWrite:!1,blending:so,blendSrc:$s,blendDst:$s,uniforms:{k:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k; varying vec2 u; void main(){ float a=1.-smoothstep(0.,1.,length(u)); gl_FragColor=vec4(vec3(${a},${o},${l})*a*${c}*k,1.); }`});this.glow=new fe(new kn(7,7),r(".55",".62",".95",".34")),this.glow.renderOrder=2,this.scene.add(this.glow),this.stash=new fe(new kn(6.5,6.5),r(".35","1.",".55",".55")),this.stash.renderOrder=2,this.scene.add(this.stash)}bake(){let e=document.createElement("canvas");e.width=jt.w*16,e.height=jt.h*16;let n=e.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,e.width,e.height),n.scale(16,16),n.translate(-jt.x0,-jt.z0),n.globalCompositeOperation="lighter";let s=10;for(let o of uo)for(let l=0;l<s;l++){let c=l/s*6.283,h=o.x+Math.cos(c)*.16,u=o.z+Math.sin(c)*.16;n.beginPath();for(let g=0;g<=96;g++){let x=g/96*6.2832,m=xo(h,u,Math.cos(x),Math.sin(x),o.r)+.3;n.lineTo(h+Math.cos(x)*m,u+Math.sin(x)*m)}n.closePath();let f=n.createRadialGradient(h,u,0,h,u,o.r),d=g=>`rgba(${o.c.map(x=>Math.round(x*255*g)).join()},${1/s})`;f.addColorStop(0,d(.95)),f.addColorStop(.35,d(.52)),f.addColorStop(.7,d(.16)),f.addColorStop(1,d(0)),n.fillStyle=f,n.fill()}let r=(o,l,c,h,u,f)=>{for(let d=0;d<5;d++){let g=d*.05;n.fillStyle="rgba(70,95,190,.12)";for(let x of[-.45,.45]){let m=o+u*x,p=l+f*x;n.beginPath(),n.moveTo(m-u*(.4-g),p-f*(.4-g)),n.lineTo(m+u*(.4-g),p+f*(.4-g)),n.lineTo(m+u*(.5-g)+c,p+f*(.5-g)+h),n.lineTo(m-u*(.3-g)+c,p-f*(.3-g)+h),n.fill()}}};for(let o of[-9.6,-.2,8.6])r(o,-7.6,.9,3.4,.95,0);r(-11.7,4.6,3.4,.8,0,.95),r(-11.7,-3.2,3.2,.8,0,.95);let a=new Ui(e);return a.colorSpace=qn,a}update(t,e,n,s){if(this.glow.position.set(t,-e,0),this.stash.material.uniforms.k.value=s,this.torch.visible=n.k>.01,this.torch.visible){let a=this.torchU;a.o.value.set(n.x,n.z),a.d.value.set(Math.sin(n.a),Math.cos(n.a)),a.len.value=n.len,a.ca.value=Math.cos(n.half),a.k.value=n.k,a.c.value.setRGB(1,n.hot?.55:.93,n.hot?.4:.62);let o=this.pos,l=n.half+.06;o[0]=n.x,o[1]=-n.z;for(let c=0;c<yo;c++){let h=n.a-l+2*l*c/(yo-1),u=Math.sin(h),f=Math.cos(h),d=xo(n.x,n.z,u,f,n.len)+.25;o[(c+1)*3]=n.x+u*d,o[(c+1)*3+1]=-(n.z+f*d)}this.torch.geometry.attributes.position.needsUpdate=!0}let r=this.r.shadowMap.autoUpdate;this.r.shadowMap.autoUpdate=!1,this.r.setRenderTarget(this.rt),this.r.render(this.scene,this.cam),this.r.setRenderTarget(null),this.r.shadowMap.autoUpdate=r}setStash(t,e){this.stash.position.set(t,-e,0)}};var I_=(i,t,e,n,s,r)=>{let a=new Ar;for(let o=0;o<10;o++){let l=o*Math.PI/5+Math.PI/2,c=o%2?s*.45:s;o?a.lineTo(Math.cos(l)*c,Math.sin(l)*c):a.moveTo(Math.cos(l)*c,Math.sin(l)*c)}i.add(new Ja(a,{depth:.04,bevelEnabled:!1}),r,{p:[t,e,n],gloss:.5})},_i={duck:{name:"Rubber duck",value:10,w:.5,h:.5,squeak:1,build(i){i.ball(.34,.24,.28,16765471,0,.22,0,{gloss:.5}).ball(.12,.12,.14,16765471,0,.32,-.32,{r:[.6,0,0],gloss:.4}).ball(.21,.2,.2,16765471,0,.52,.12,{gloss:.5}).ball(.12,.045,.13,16742959,0,.49,.32).ball(.07,.16,.2,16760084,.29,.25,-.03).ball(.07,.16,.2,16760084,-.29,.25,-.03);for(let t of[-1,1])i.ball(.055,.065,.03,1774896,t*.1,.57,.29,{ws:10,hs:8,gloss:1}).ball(.02,.02,.02,16777215,t*.1+.02,.6,.315,{ws:6,hs:5,glow:1})}},pizza:{name:"Pizza",value:15,w:1,h:.16,build(i){i.cyl(.56,.5,.09,14256954,0,0,0,{rs:28}).torus(.51,.065,15245388,0,.1,0,{r:[Math.PI/2,0,0],ts:28}).cyl(.49,.49,.04,16765527,0,.08,0,{rs:28});for(let t=0;t<8;t++){let e=t*2.4,n=.1+t%4*.1;i.cyl(.085,.085,.025,14040622,Math.cos(e)*n,.12,Math.sin(e)*n,{rs:12}),t<6&&i.ball(.035,.012,.05,4827215,Math.cos(e+1)*n*1.2,.13,Math.sin(e+1)*n*1.2,{ws:6,hs:5})}}},teddy:{name:"Teddy bear",value:20,w:1,h:.74,build(i){i.ball(.27,.28,.24,12877637,0,.27,0).ball(.17,.19,.08,15778956,0,.27,.19).ball(.25,.23,.22,12877637,0,.66,.02).ball(.11,.09,.09,15778956,0,.6,.22).ball(.045,.035,.03,2759200,0,.64,.31,{ws:8,hs:6,gloss:1});for(let n of[-1,1])i.ball(.1,.1,.06,12877637,n*.2,.84,0).ball(.06,.06,.03,15778956,n*.2,.84,.05).ball(.035,.04,.02,2759200,n*.09,.71,.225,{ws:8,hs:6,gloss:1}).ball(.1,.1,.17,12877637,n*.19,.1,.22).ball(.07,.07,.03,15778956,n*.19,.1,.38).ball(.08,.16,.09,12877637,n*.28,.36,.08,{r:[0,0,n*.6]});i.ball(.09,.06,.04,15222847,-.07,.46,.22,{r:[0,0,.5]}).ball(.09,.06,.04,15222847,.07,.46,.22,{r:[0,0,-.5]})}},toaster:{name:"Toaster",value:25,w:2,h:.52,build(i){i.box(.82,.46,.5,15228234,0,.05,0,{rad:.13,gloss:.6}).box(.86,.08,.54,15397114,0,0,0,{rad:.03,gloss:.6}).box(.6,.03,.1,3810360,0,.495,-.1,{rad:0}).box(.6,.03,.1,3810360,0,.495,.1,{rad:0}).box(.44,.22,.07,15249514,0,.42,-.1,{rad:.03}).box(.44,.22,.07,15249514,0,.4,.1,{rad:.03}).box(.1,.07,.1,2761784,.45,.3,0).cyl(.06,.06,.04,15397114,-.2,.22,.26,{c:1,r:[Math.PI/2,0,0],gloss:.5})}},fish:{name:"Goldfish",value:35,w:2.5,h:.62,build(i){i.ball(.4,.34,.4,8376565,0,.33,0,{gloss:1,ws:24,hs:18,paint:(t,e)=>e>.5?13955839:e<.1?16112794:7128046}).torus(.26,.04,15399679,0,.6,0,{r:[Math.PI/2,0,0],gloss:1}).cyl(.24,.24,.02,10478335,0,.59,0,{glow:.4}),i.ball(.17,.12,.06,16747050,0,.32,.37,{glow:.35}).add(new nn(.1,.15,8),16738847,{p:[-.2,.32,.35],r:[0,0,-Math.PI/2],s:[1,1,.4],glow:.35}).ball(.032,.04,.02,1774896,.09,.35,.43,{ws:8,hs:6}),i.ball(.03,.03,.02,16777215,.2,.48,.33,{ws:6,hs:5,glow:1}).ball(.022,.022,.02,16777215,.16,.55,.31,{ws:6,hs:5,glow:1}).ball(.17,.12,.06,16747050,0,.32,-.37,{glow:.35})}},guitar:{name:"Guitar",value:45,w:2.5,h:.24,wide:1,build(i){i.cyl(.36,.36,.18,15237690,-.42,.02,0,{rs:26,gloss:.4}).cyl(.28,.28,.18,15237690,.02,.02,0,{rs:26,gloss:.4}).cyl(.33,.33,.02,16758884,-.42,.195,0,{rs:26}).cyl(.25,.25,.02,16758884,.02,.195,0,{rs:26}).cyl(.11,.11,.02,3808280,-.12,.212,0).box(.06,.04,.3,6108452,-.52,.21,0,{rad:.01}).box(.8,.08,.11,6108452,.5,.17,0,{rad:.02}).box(.26,.07,.19,3808280,1,.17,0,{rad:.03});for(let t of[-.03,0,.03])i.box(1.45,.01,.008,16774352,.22,.265,t,{rad:0,glow:.3});for(let t of[.93,1.05])for(let e of[-.12,.12])i.ball(.035,.035,.035,16769162,t,.2,e,{ws:6,hs:5})}},vase:{name:"Fancy vase",value:55,w:2.5,h:.8,build(i){i.lathe([[0,0],[.2,0],[.22,.05],[.3,.2],[.34,.36],[.28,.52],[.15,.64],[.13,.7],[.2,.8],[.17,.8],[.1,.7]],16777215,0,0,0,{gloss:.8,rs:32,paint:(t,e,n)=>{let s=Math.atan2(n,t);return e<.06||e>.12&&e<.17||e>.74?4154080:e>.24&&e<.5&&Math.sin(s*5)>.2?5996789:16777215}});for(let t=0;t<5;t++){let e=t*1.2566;i.ball(.07,.1,.02,4154080,Math.cos(e)*.34,.36,Math.sin(e)*.34,{r:[0,Math.PI/2-e,0],ws:8,hs:6})}}},trophy:{name:"Bowling trophy",value:70,w:3,h:.92,build(i){let t={gloss:1};i.box(.5,.2,.5,8012582,0,0,0).box(.3,.1,.02,16769162,0,.05,.255,{rad:0}).cyl(.06,.16,.2,16761375,0,.2,0,t).lathe([[0,.38],[.1,.4],[.24,.52],[.3,.72],[.31,.92],[.27,.92],[.24,.72],[0,.55]],16761375,0,0,0,{gloss:1});for(let e of[-1,1])i.torus(.14,.035,16761375,e*.33,.72,0,t);I_(i,0,.72,.27,.13,16777215)}},painting:{name:"Famous painting",value:90,w:3,h:.18,wide:1,build(i){i.box(1.15,.1,.9,15247391,0,0,0,{rad:.04,gloss:.7}).box(1,.06,.75,16764746,0,.07,0,{rad:.02,gloss:.5}).box(.86,.02,.6,3108751,0,.125,0,{rad:0}),i.ball(.26,.02,.16,3877450,0,.15,.2).ball(.17,.02,.2,10134197,0,.16,-.02).ball(.16,.02,.06,2761784,0,.175,-.05).ball(.09,.02,.07,16117732,0,.178,.08).ball(.03,.02,.02,1774896,0,.195,.05);for(let t of[-1,1])i.ball(.05,.02,.06,10134197,t*.13,.155,-.2).ball(.03,.02,.03,16777215,t*.07,.19,-.05,{glow:.5}).ball(.013,.02,.015,1774896,t*.065,.2,-.045)}},tv:{name:"Big TV",value:120,w:5,h:.84,wide:1,build(i){i.box(1.15,.78,.6,10115642,0,.06,0,{rad:.1}).box(.8,.6,.06,2761024,-.13,.15,.29,{rad:.05}).box(.72,.52,.06,5230847,-.13,.19,.3,{rad:.05,glow:.8,paint:(t,e)=>{let n=Math.floor((t+.6)/.13);return[16770140,6087167,7336074,16743104,16738908,7310591][(n%6+6)%6]}});for(let t=0;t<6;t++)i.box(.12,.5,.02,[16770140,6087167,7336074,16743104,16738908,7310591][t],-.43+t*.12,.2,.325,{rad:0,glow:.85});i.cyl(.065,.065,.06,16769162,.42,.62,.31,{c:1,r:[Math.PI/2,0,0]}).cyl(.065,.065,.06,16769162,.42,.45,.31,{c:1,r:[Math.PI/2,0,0]}).box(.16,.16,.03,6108452,.42,.16,.3,{rad:.01});for(let t of[-1,1])i.cyl(.014,.014,.42,14673909,t*.13,1,0,{c:1,r:[0,0,-t*.5],rs:6}).ball(.035,.035,.035,16735306,t*.23,1.18,0,{ws:8,hs:6}).box(.1,.06,.4,3810360,t*.4,0,0)}},toilet:{name:"GOLDEN TOILET",value:600,w:30,h:1.02,legendary:1,build(i){let e={gloss:1.2};i.lathe([[0,0],[.34,0],[.36,.06],[.24,.14],[.22,.26],[.34,.42],[.42,.52],[.42,.58],[.3,.58],[.24,.46],[0,.4]],16758784,0,0,.12,{...e,rs:28}).ball(.27,.02,.27,8380671,0,.5,.12,{glow:.4}).torus(.36,.065,16767306,0,.6,.12,{...e,r:[Math.PI/2,0,0],ts:28}),i.box(.86,.56,.3,16758784,0,.42,-.36,{...e,rad:.1}).box(.94,.1,.38,16767306,0,.96,-.36,{...e,rad:.04}).cyl(.4,.4,.06,16767306,0,.84,-.15,{...e,r:[Math.PI/2-.12,0,0],c:1,rs:28}).cap(.03,.1,16777215,.3,.88,-.18,{r:[0,0,Math.PI/2],gloss:1}),i.ball(.07,.08,.05,16732029,0,.77,-.1,{gloss:1.5,ws:8,hs:5})}}},Mo=Object.keys(_i),Sf=Mo.filter(i=>!_i[i].legendary),oh={};function wf(i){let t=new bn(2),e;return oh[i]?(t.add(new tn(.1,.1,.1),0),e=t.mesh(2),e.geometry=e.userData.outline.geometry=oh[i],e):(_i[i].build(t),e=t.mesh(2),oh[i]=e.geometry,e)}var Ef=new pn,Tf=new pn,lh=new L,Af=new L(0,1,0),Jn={k:330,up:.06,z:.4,s:.2,soft:.5,m:.5},bo=class{constructor(){this.items=[],this.cap=10,this.reset()}reset(){this.items.length=0,this.bx=this.bz=null,this.vx=this.vz=0,this.stress=0,this.lean={x:0,z:0}}get weight(){let t=0;for(let e of this.items)t+=e.def.w;return t}get load(){return this.weight/this.cap}get height(){let t=0;for(let e of this.items)t+=e.def.h;return t}push(t){let e=this.items.length,n=e?this.items[e-1]:null;Object.assign(t,{x:n?n.x:this.bx,z:n?n.z:this.bz,vx:this.vx,vz:this.vz,y:0,yaw:(Math.random()-.5)*.5,fly:0}),this.items.push(t)}limit(t){return t===0?.7:.6}shove(t,e,n=1){this.items.forEach((s,r)=>{s.vx+=t*(1+r*.35)*n,s.vz+=e*(1+r*.35)*n})}update(t,e,n,s){this.bx===null&&(this.bx=e.x,this.bz=e.z,this.ox=e.ox,this.oz=e.oz);{let A=(e.ox-this.ox)*.82,M=(e.oz-this.oz)*.82;this.ox=e.ox,this.oz=e.oz,this.bx+=A,this.bz+=M;for(let I of this.items)I.x+=A,I.z+=M}let r=(e.x-this.bx)/t,a=(e.z-this.bz)/t;this.bx=e.x,this.bz=e.z;let o=1-Math.exp(-t*40);this.vx+=(r-this.vx)*o,this.vz+=(a-this.vz)*o;let l=this.load,c=1/(1+l*Jn.soft),h=-1,u=0,f=e.x,d=e.z,g=this.vx,x=this.vz,m=0,p=0,E=e.y,w=Math.cos(n)*s,_=-Math.sin(n)*s;for(let A=0;A<this.items.length;A++){let M=this.items[A],I=Jn.k*c/(1+A*Jn.up),b=2*Jn.z*Math.sqrt(I),y=f+m*Jn.s+w,C=d+p*Jn.s+_;M.vx+=((y-M.x)*I-(M.vx-g*(1-Jn.m)-this.vx*Jn.m)*b)*t,M.vz+=((C-M.z)*I-(M.vz-x*(1-Jn.m)-this.vz*Jn.m)*b)*t,M.x+=M.vx*t,M.z+=M.vz*t;let k=M.x-f,P=M.z-d,B=Math.hypot(k,P),X=this.limit(A);if(B/X>u&&(u=B/X),B>X&&M.fly>=1&&h<0&&(h=A),B>X*1.02){let V=X*1.02/B;k*=V,P*=V,M.x=f+k,M.z=d+P}if(M.y=E,m=k,p=P,M.fly<1){M.fly=Math.min(1,M.fly+t*3.4);let V=M.fly*M.fly*(3-2*M.fly);if(M.mesh.position.set(M.fx+(M.x-M.fx)*V,M.fy+(E-M.fy)*V+Math.sin(V*Math.PI)*.9,M.fz+(M.z-M.fz)*V),M.mesh.rotation.set(0,n+M.yaw+(1-V)*5,0),M.mesh.scale.setScalar(1),M.fly>=1){M.squash=1;for(let nt=0;nt<A;nt++)this.items[nt].squash=Math.max(this.items[nt].squash||0,.7)}}else{M.mesh.position.set(M.x,E,M.z),lh.set(P*.95,0,-k*.95);let V=lh.length();if(Ef.setFromAxisAngle(V>1e-5?lh.divideScalar(V):Af,Math.min(V,.75)),Tf.setFromAxisAngle(Af,n+M.yaw),M.mesh.quaternion.copy(Ef).multiply(Tf),M.squash>0){M.squash=Math.max(0,M.squash-t*3);let nt=Math.sin(M.squash*9)*M.squash*.22;M.mesh.scale.set(1+nt,1-nt,1+nt)}else M.mesh.scale.setScalar(1)}E+=M.def.h*(1-Ot(B*.15,0,.1)),f=M.x,d=M.z,g=M.vx,x=M.vz}this.stress=u;let N=this.items[this.items.length-1];return this.lean.x=N?N.x-e.x:0,this.lean.z=N?N.z-e.z:0,this.topY=E,h}breakAt(t){return this.items.splice(t)}};var Kn=()=>new bn(2),jn=(i,t=0,e=0,n=0)=>{let s=new fn;return s.position.set(t,e,n),i.add(s),s},$e=(i,t,e=0,n=0,s=0)=>{let r=Kn();t(r);let a=r.mesh(1),o=jn(i,e,n,s);return o.add(a),o.mesh=a,o},yi=1774896,Br=9147307,So=7634070,ls=2893632,wo=16183266,Eo=class{constructor(){let t=this.root=new fn,e=this.body=jn(t,0,.4,0);t.scale.setScalar(1.18),this.torso=$e(e,o=>{o.ball(.3,.34,.27,Br,0,.14,0,{ws:28,hs:22,paint:(l,c,h)=>h>.1&&Math.abs(l)<.19-(c-.14)*.12?wo:Br}),o.torus(.215,.055,15221567,0,.4,.02,{r:[Math.PI/2-.15,0,0],ts:22}).add(new nn(.12,.24,4),15221567,{p:[0,.29,.24],r:[Math.PI-.25,0,0],s:[1.2,1,.4]}),o.box(.5,.46,.26,4088790,0,.05,-.33,{rad:.11}).box(.36,.22,.12,5996784,0,.07,-.47,{rad:.05}).box(.54,.1,.3,2902440,0,.47,-.33,{rad:.045}).box(.08,.12,.05,16765788,0,.22,-.54,{rad:.02});for(let l of[-1,1])o.torus(.2,.035,2902440,l*.2,.2,-.03,{r:[0,Math.PI/2,0],ts:18});o.box(.62,.06,.4,12088388,0,.55,-.35,{rad:.03});for(let l of[-.2,0,.2])o.box(.1,.03,.4,9787183,l,.61,-.35,{rad:.01})}),this.head=$e(e,o=>{o.ball(.4,.35,.35,Br,0,.3,.02,{ws:48,hs:36,paint:(l,c,h)=>{c-=.3;let u=Math.abs(l);if(h<.02)return u>.3&&c<.05?12173264:Br;let f=Math.hypot((u-.16)/.17,(c-.015+(u-.16)*.35)/.105);return f<1?ls:u<.055&&c>-.02?c>.12?So:ls:f<1.42&&c>-.02||c<-.03&&u<.3?wo:u>.27&&c<.08?14014950:Br}}),o.ball(.15,.11,.15,wo,0,.2,.33).ball(.055,.042,.045,yi,0,.25,.475,{gloss:1}),o.torus(.06,.011,yi,.05,.185,.465,{arc:Math.PI*.8,r:[.1,.3,Math.PI*1.1],ts:10}).torus(.05,.011,yi,-.045,.19,.466,{arc:Math.PI*.7,r:[.1,-.3,Math.PI*1.15],ts:10});for(let l of[-1,1])o.ball(.13,.15,.06,So,l*.27,.59,-.02,{r:[0,0,-l*.35]}).ball(.08,.095,.04,15906493,l*.27,.585,.025,{r:[0,0,-l*.35]}),o.add(new nn(.07,.2,8),14014950,{p:[l*.39,.2,.02],r:[0,0,-l*2.1]}).add(new nn(.06,.17,8),12173264,{p:[l*.37,.29,-.02],r:[0,0,-l*1.7]})},0,.34,.04),this.eyes=[-1,1].map(o=>{let l=jn(this.head,o*.155,.325,.335),c=Kn();c.ball(.085,.1,.05,16777215,0,0,0,{glow:.55,ws:16,hs:12});let h=c.mesh();h.castShadow=!1,l.add(h);let u=Kn();u.ball(.048,.06,.03,yi,0,0,0,{ws:14,hs:10}).ball(.018,.02,.012,16777215,.016,.024,.025,{glow:1,ws:8,hs:6});let f=u.mesh();return f.castShadow=!1,f.position.z=.037,l.add(f),l.rotation.y=o*.3,l.pupil=f,l}),this.brows=[-1,1].map(o=>{let l=jn(this.head,o*.16,.46,.35),c=Kn();c.cap(.018,.09,4867170,0,0,0,{r:[0,0,Math.PI/2]});let h=c.mesh();return h.castShadow=!1,l.add(h),l});let n=o=>$e(e,l=>l.cap(.07,.2,So,0,-.12,0).ball(.085,.085,.095,ls,0,-.27,.02).ball(.03,.03,.05,ls,o*-.05,-.3,.08,{ws:8,hs:6}),o*.27,.3,.06);this.armL=n(-1),this.armR=n(1);let s=o=>$e(t,l=>l.cap(.09,.12,So,0,-.08,0).ball(.105,.07,.16,ls,0,-.25,.06),o*.14,.33,0);this.legL=s(-1),this.legR=s(1),this.tail=[];let r=jn(e,0,.02,-.2);this.tailRoot=r;let a=[.11,.17,.22,.255,.26,.23,.15];for(let o=0;o<a.length;o++){let l=jn(r,0,o?.05:0,o?-.185:-.05),c=Kn(),h=a[o],u=o%2||o===6?ls:12831454;c.ball(h,h,.165,u,0,0,-.06,{ws:16,hs:12}),l.add(c.mesh(1)),this.tail.push(l),r=l}this.t=Math.random()*9,this.phase=0,this.blink=2,this.turnV=0,this.lastRy=0,this.dance=0,this.wide=0,this.packY=1.05}update(t,e){this.t+=t;let n=this.t,s=Ot(e.speed/1.2),r=e.run,a=this.body,o=s*(1-r),l=Math.sin(this.phase);this.phase+=t*(e.speed*Zt(2.9,2.75,r)+.001);let c=this.phase,h=Math.sin(c),u=Math.cos(c);this.step=s>.3&&Math.sign(l)!==Math.sign(h);let f=.4,d=0,g=0,x=0,m=0,p=0,E=[0,0,0],w=[0,0,0],_=.35,N=Math.sin(n*1.7)*.16,A=Math.min(e.load,1.8);if(e.mode==="dance"){let P=n*9.4,B=Math.abs(Math.sin(P));this.root.position.y=B*.22,f=.4-(1-B)*.05,g=Math.sin(P)*.2,p=-Math.sin(P)*.28,x=-.15,E=[0,0,-2.5+Math.sin(P*2)*.45],w=[0,0,2.5+Math.sin(P*2)*.45],this.legL.rotation.set(Math.max(0,Math.sin(P))*-.9,0,-.15),this.legR.rotation.set(Math.max(0,-Math.sin(P))*-.9,0,.15),this.legL.position.y=this.legR.position.y=.33,_=.9,N=Math.sin(P)*.5,this.spin=(this.spin||0)+t*(Math.sin(n*2.2)>.2?9:0),a.rotation.y=this.spin,this.legL.position.z=this.legR.position.z=0}else if(e.mode==="caught")this.root.position.y=0,f=.36,E=[-2.7,0,-.35],w=[-2.7,0,.35],x=-.2,p=Math.sin(n*22)*.03,a.rotation.y=0,this.legL.rotation.set(0,0,0),this.legR.rotation.set(0,0,0),_=-.5,N=Math.sin(n*20)*.06;else{this.root.position.y=0,a.rotation.y=0,this.spin=0;let P=Zt(.13,.1,r),B=Zt(.17,.27,r);this.legL.position.y=.33+Math.max(0,u)*P*s,this.legR.position.y=.33+Math.max(0,-u)*P*s,this.legL.position.z=h*B*s,this.legR.position.z=-h*B*s,this.legL.rotation.set(-Math.max(0,u)*Zt(.5,1,r)*s,0,0),this.legR.rotation.set(-Math.max(0,-u)*Zt(.5,1,r)*s,0,0),f=.4+Math.abs(u)*Zt(.055,.09,r)*s-o*.02-A*.03+(1-s)*Math.sin(n*2.4)*.008,d=o*.24+r*s*.34+A*.1,g=h*Zt(.07,.1,r)*s,x=-d*.7+(1-s)*Math.sin(n*1.1)*.04,m=(1-s)*Math.sin(n*.8)*Math.sin(n*.31)*.7+o*Math.sin(c*.25)*.3,p=-g*.7;let X=Ot(A*1.4)*(1-r*.6),V=-1.25+Math.sin(c+.5)*.16*s,nt=.3;E=[Zt(V*o,-2.2-Math.sin(c*2)*.55,r*s),0,-Zt(.12+o*.1,.75,r*s)],w=[Zt((V-.05-Math.cos(c)*.16)*o,-2.2+Math.sin(c*2)*.55,r*s),0,Zt(.12+o*.1,.75,r*s)],X>.3&&(E=[Zt(E[0],.75,X*.7),0,Zt(E[2],-.5,X*.7)],w=[Zt(w[0],.75,X*.7),0,Zt(w[2],.5,X*.7)]),_=Zt(.45+o*.25+Math.sin(c)*.08*s,.95,r*s),N+=h*.13*s}let M=1-Math.exp(-t*16),I=(P,B)=>{P.rotation.x+=(B[0]-P.rotation.x)*M,P.rotation.y+=(B[1]-P.rotation.y)*M,P.rotation.z+=(B[2]-P.rotation.z)*M};a.position.y+=(f-a.position.y)*M,a.rotation.x+=(d-a.rotation.x)*M,a.rotation.z+=(g-a.rotation.z)*M,I(this.head,[x,m,p]),I(this.armL,E),I(this.armR,w);let b=this.root.rotation.y-this.lastRy;b=Math.atan2(Math.sin(b),Math.cos(b)),this.lastRy=this.root.rotation.y,this.turnV=ge(this.turnV,Ot(b/Math.max(t,.001),-9,9),7,t);let y=N-this.turnV*.045;this.tail.forEach((P,B)=>{P.rotation.y=ge(P.rotation.y,y*(B?.62:1.3)+Math.sin(n*2.1-B*.5)*.05,10-B,t),P.rotation.x=ge(P.rotation.x,B===0?_*.5-.62:B<5?.1+_*.1:-.1,10-B,t)}),this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*3);let C=this.blink<0?.1:1,k=Math.max(e.panic,Ot((e.stress-.55)*2.2));this.wide=ge(this.wide,e.mode==="caught"?1:k,10,t),this.eyes.forEach((P,B)=>{let X=B?1:-1;P.scale.set(1+this.wide*.22,e.mode==="dance"?.28:C*(.82+this.wide*.5),1),P.pupil.position.x=ge(P.pupil.position.x,Ot((e.lookX||0)*.03,-.03,.03)-X*.012,8,t),P.pupil.position.y=ge(P.pupil.position.y,(e.lookY||0)*.025,8,t),P.pupil.scale.setScalar(1-this.wide*.35)}),this.brows.forEach((P,B)=>{let X=B?1:-1;P.rotation.z=Zt(X*.32,-X*.45,this.wide),P.position.y=.465+this.wide*.06})}},To=class{constructor(){let t=this.root=new fn,e=this.body=jn(t,0,.42,0),n=14721120,s=16774111,r=8014388;this.torso=$e(e,a=>{a.ball(.3,.28,.46,n,0,0,-.05,{ws:24,hs:18,paint:(o,l,c)=>l<-.08||c>.28?s:Math.hypot(o-.15,c+.2)<.17&&l>0?r:n}).torus(.2,.05,4099824,0,.13,.34,{r:[.5,0,0],ts:20}).ball(.06,.07,.03,16765788,0,-.06,.47,{gloss:1,ws:10,hs:8})}),this.head=$e(e,a=>{a.ball(.29,.26,.26,n,0,.1,.08,{ws:28,hs:20,paint:(o,l,c)=>Math.abs(o)<.055&&c>0?s:Math.hypot(o+.13,l-.16)<.11&&c>.1?r:n}).ball(.19,.14,.17,s,0,.02,.29).ball(.075,.055,.05,yi,0,.1,.455,{gloss:1}).ball(.08,.1,.06,s,-.1,-.03,.37).ball(.08,.1,.06,s,.1,-.03,.37);for(let o of[-1,1])a.ball(.035,.045,.025,yi,o*.125,.19,.305,{gloss:1,ws:10,hs:8})},0,.24,.42),this.jaw=$e(this.head,a=>a.ball(.12,.05,.12,s,0,0,.07).ball(.055,.02,.11,16743823,0,.035,.1),0,-.09,.26),this.ears=[-1,1].map(a=>$e(this.head,o=>o.ball(.07,.17,.1,r,0,-.13,0),a*.25,.25,.05)),this.legs=[[-.17,.24],[.17,.24],[-.17,-.32],[.17,-.32]].map(([a,o])=>$e(t,l=>l.cap(.075,.12,n,0,-.12,0).ball(.085,.06,.11,s,0,-.27,.03),a,.33,o)),this.tail=$e(e,a=>a.cap(.05,.2,n,0,.12,0).ball(.055,.055,.055,s,0,.25,0),0,.12,-.45),this.t=Math.random()*9,this.ph=0,this.barkT=0}bark(){this.barkT=.28}update(t,e){this.t+=t,this.ph+=t*e.speed*3.6,this.barkT=Math.max(0,this.barkT-t);let n=this.t,s=Ot(e.speed/1.5)*(1-e.sleep),r=e.sleep,a=1-Math.exp(-t*12),o=Math.sin(n*1.9)*.5+.5;this.body.position.y+=(Zt(.42+Math.abs(Math.sin(this.ph))*.07*s,.3,r)-this.body.position.y)*a,this.torso.scale.setScalar(1+r*o*.05),this.head.position.y=Zt(.24,.02,r),this.head.rotation.x+=(Zt(this.barkT>0?-.45:e.sniff?.5+Math.sin(n*14)*.05:0,.15,r)-this.head.rotation.x)*a*1.5,this.head.rotation.z+=(r*.35+(e.happy?Math.sin(n*7)*.25:0)-this.head.rotation.z)*a,this.jaw.rotation.x=this.barkT>0?.6:e.happy?.3:.08+(1-r)*s*.12,this.legs.forEach((l,c)=>{let h=Math.sin(this.ph+(c===1||c===2?Math.PI:0));l.rotation.x=Zt(h*.75*s,c<2?-1.45:1.45,r),l.position.y=Zt(.33,.16,r)}),this.ears.forEach((l,c)=>{l.rotation.z=(c?1:-1)*(.25+s*Math.abs(Math.sin(this.ph))*.5+(this.barkT>0?.6:0))}),this.tail.rotation.z=Math.sin(n*(e.happy?24:15))*.6*(1-r),this.tail.rotation.x=-.5-r*.9}},Ao=class{constructor(){let t=this.root=new fn,e=this.body=jn(t,0,.62,0),n=16761754,s=8368895,r=16054527,a=(c,h)=>Math.sin(h*34)>0?s:r;this.torso=$e(e,c=>{c.lathe([[0,-.12],[.32,-.12],[.47,.05],[.5,.25],[.43,.5],[.3,.74],[.17,.86],[0,.88]],s,0,0,0,{rs:30,paint:(h,u,f)=>f>.1&&Math.abs(h)<.035?16777215:r})});{let c=Kn();for(let[h,u]of[[0,.425],[.16,.493],[.32,.49],[.48,.437],[.63,.37]])c.cyl(u-.012,u+.004,.085,s,0,h-.04,0,{rs:30});for(let h of[.12,.3,.47])c.ball(.035,.035,.03,16765788,0,h,.5-Math.max(0,h-.2)*.28,{ws:8,hs:6});this.torso.add(c.mesh())}this.head=$e(e,c=>{c.ball(.3,.3,.28,n,0,.2,.02,{ws:24,hs:18}).ball(.085,.1,.1,16753277,0,.17,.3).ball(.07,.08,.05,n,-.3,.19,0).ball(.07,.08,.05,n,.3,.19,0).ball(.07,.05,.03,16752524,-.18,.11,.24).ball(.07,.05,.03,16752524,.18,.11,.24);for(let h of[-1,1])c.ball(.14,.065,.07,9062956,h*.1,.075,.285,{r:[0,0,h*-.35]}).ball(.05,.035,.04,9062956,h*.23,.035,.25,{r:[0,0,h*.5]});c.lathe([[.315,.3],[.325,.36],[.26,.5],[.14,.64]],8017624,0,0,0,{rs:22}).torus(.3,.055,16777215,0,.34,0,{r:[Math.PI/2,0,0],ts:22})},0,.84,.02),this.capTip=$e(this.head,c=>c.add(new nn(.15,.42,14),8017624,{p:[0,.17,0]}).ball(.09,.09,.09,16777215,0,.4,0),0,.6,0),this.capTip.rotation.z=-1,this.eyes=[-1,1].map(c=>{let h=jn(this.head,c*.11,.26,.265),u=Kn();u.ball(.06,.07,.03,16777215,0,0,0,{glow:.5}).ball(.03,.038,.02,yi,0,0,.025,{ws:10,hs:8});let f=u.mesh();return f.castShadow=!1,h.add(f),h}),this.lids=[-1,1].map(c=>{let h=Kn();h.torus(.05,.013,yi,c*.11,.27,.285,{arc:Math.PI,r:[0,0,Math.PI],ts:10});let u=h.mesh();return u.castShadow=!1,this.head.add(u),u}),this.brows=[-1,1].map(c=>{let h=jn(this.head,c*.12,.355,.285),u=Kn();return u.cap(.026,.1,9062956,0,0,0,{r:[0,0,Math.PI/2]}),h.add(u.mesh()),h});let o=c=>$e(e,h=>h.cap(.105,.3,s,0,-.18,0,{paint:a}).ball(.095,.1,.095,n,0,-.42,0),c*.4,.62,0);this.armL=o(-1),this.armR=o(1),this.torch=$e(this.armR,c=>c.cyl(.055,.055,.3,3814752,0,-.46,.18,{c:1,r:[Math.PI/2,0,0]}).cyl(.1,.06,.12,16765788,0,-.46,.38,{c:1,r:[Math.PI/2,0,0]}).cyl(.085,.085,.02,16775119,0,-.46,.45,{c:1,r:[Math.PI/2,0,0],glow:1}));let l=c=>$e(t,h=>{h.cap(.13,.26,s,0,-.2,0,{paint:a}).ball(.16,.11,.23,16752576,0,-.45,.07).ball(.03,.03,.02,yi,0,-.41,.285,{ws:6,hs:5});for(let u of[-1,1])h.ball(.035,.1,.03,16752576,u*.06,-.32,.12,{r:[-.4,0,-u*.25],ws:8,hs:6})},c*.19,.56,0);this.legL=l(-1),this.legR=l(1);{let c=Kn();c.box(1.3,.34,1.9,16748410,0,0,0,{rad:.16}).box(1.32,.36,.3,16777215,0,0,-.85,{rad:.13}),this.blanket=c.mesh(),this.blanket.visible=!1}this.t=Math.random()*9,this.ph=0}update(t,e){this.t+=t,this.ph+=t*e.speed*2.5;let n=this.t,s=e.sleep,r=Ot(e.speed/1.4)*(1-s),a=Math.sin(this.ph),o=1-Math.exp(-t*11),l=e.angry,c=Ot((e.speed-2.6)/1.4);this.body.position.y=.62+Math.abs(Math.cos(this.ph))*.07*r,this.body.rotation.z=a*.07*r,this.body.rotation.x+=(c*.22-this.body.rotation.x)*o,this.torso.scale.set(1+s*Math.sin(n*1.6)*.035,1,1+s*Math.sin(n*1.6)*.05);let h=s>.5&&!e.lie;this.legL.rotation.x=h?-1.4:a*.75*r,this.legR.rotation.x=h?-1.4:-a*.75*r,this.legL.position.y=this.legR.position.y=.56;let u=this.armR.rotation,f=this.armL.rotation,d=e.caught?-2.3:Zt(-1.25+Math.sin(this.ph)*.06,h?-.5:-.1,s),g=e.caught?.2:Zt(Zt(-a*.6*r,-1.9+Math.sin(n*16)*.3,c),h?-.5:-.1,s);u.x+=(d-u.x)*o,f.x+=(g-f.x)*o,u.z+=((s?.15:.12)-u.z)*o,f.z+=(-(s?.15:.2+c*.4)-f.z)*o,this.torch.visible=s<.5,this.head.rotation.y+=((e.look||0)-this.head.rotation.y)*o,this.head.rotation.x=h?.28:0,this.head.rotation.z=h?.25+Math.sin(n*1.6)*.05:Math.sin(this.ph)*.05*r,this.capTip.rotation.z=-1+Math.sin(n*1.6)*.12*s+Math.sin(this.ph*2)*.22*r;let x=s<.5;this.eyes.forEach(m=>{m.visible=x,m.scale.setScalar(1+l*.18)}),this.lids.forEach(m=>{m.visible=!x}),this.brows.forEach((m,p)=>{m.rotation.z=(p?1:-1)*Zt(-.12,.5,l)})}};var Ro=260,Co=class{constructor(t){this.p=[];let e=this.g=new Ie;this.pos=new Float32Array(Ro*3),this.col=new Float32Array(Ro*4),this.siz=new Float32Array(Ro*2),e.setAttribute("position",new ye(this.pos,3)),e.setAttribute("c",new ye(this.col,4)),e.setAttribute("s",new ye(this.siz,2)),this.mat=new He({transparent:!0,depthWrite:!1,uniforms:{h:{value:600}},vertexShader:"attribute vec4 c; attribute vec2 s; varying vec4 v; varying float k; uniform float h; void main(){ v=c; k=s.y; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=s.x*h*1.6/-p.z; }",fragmentShader:`varying vec4 v; varying float k; void main(){ vec2 u=gl_PointCoord*2.-1.; float r=length(u); float a; if(k<.5) a=1.-smoothstep(.75,1.,r); else { vec2 q=abs(u); a=smoothstep(.09,.0,q.x*q.y)*(1.-smoothstep(.5,1.,r)); a=max(a,1.-smoothstep(.1,.45,r)); } if(a*v.a<.01) discard; gl_FragColor=vec4(v.rgb,v.a*a); 
      #include <colorspace_fragment>
    }`});let n=new Wa(e,this.mat);n.frustumCulled=!1,n.renderOrder=5,t.add(n),this.words=[],this.cache={},this.rings=[];for(let r=0;r<14;r++){let a=new Ga(new Sr({transparent:!0,depthTest:!1,depthWrite:!1}));a.visible=!1,a.renderOrder=10,t.add(a),this.words.push({s:a,t:1,d:1})}let s=new qs(.93,1,48).rotateX(-Math.PI/2);for(let r=0;r<8;r++){let a=new fe(s,new Zn({transparent:!0,depthWrite:!1,color:16777215}));a.visible=!1,a.renderOrder=4,t.add(a),this.rings.push({m:a,t:1,R:1})}this._c=new Ft}add(t){this.p.length>=Ro&&this.p.shift(),this.p.push({vx:0,vy:0,vz:0,g:0,t:0,d:.6,s:.15,k:0,a:1,drag:2,grow:0,...t})}puff(t,e,n,s=5,r=.16,a=14210288){for(let o=0;o<s;o++){let l=mt(6.28),c=mt(.4,1.6);this.add({x:t,y:e,z:n,vx:Math.cos(l)*c,vy:mt(.2,1),vz:Math.sin(l)*c,s:r*mt(.6,1.3),d:mt(.35,.7),c:a,a:.55,grow:.5})}}sparkle(t,e,n,s=8,r=16769658,a=2.2){for(let o=0;o<s;o++){let l=mt(6.28);this.add({x:t,y:e,z:n,vx:Math.cos(l)*mt(a),vy:mt(.5,a),vz:Math.sin(l)*mt(a),g:2.5,s:mt(.12,.28),d:mt(.4,.9),c:r,k:1})}}confetti(t,e,n){let s=[16765788,16743787,7328767,8384672,16752856];for(let r=0;r<46;r++){let a=mt(6.28),o=mt(1,4.5);this.add({x:t,y:e,z:n,vx:Math.cos(a)*o,vy:mt(4,9),vz:Math.sin(a)*o,g:9,s:mt(.07,.15),d:mt(1,2),c:s[r%5],drag:1})}}word(t,e,n,s,r={}){let a=t+(r.c||""),o=this.cache[a];if(!o){let c=document.createElement("canvas"),h=c.getContext("2d"),u="64px 'Lilita One', sans-serif";h.font=u;let f=Math.ceil(h.measureText(t).width)+36;c.width=f,c.height=92,h.font=u,h.textBaseline="middle",h.textAlign="center",h.lineJoin="round",h.lineWidth=15,h.strokeStyle="#1b1530",h.strokeText(t,f/2,48),h.fillStyle=r.c||"#fff",h.fillText(t,f/2,48),o=new Ui(c),o.colorSpace=Ye,o.userData={r:f/92},this.cache[a]=o}let l=this.words.reduce((c,h)=>h.t/h.d>c.t/c.d?h:c);Object.assign(l,{t:0,d:r.d||1,x:e,y:n,z:s,size:r.s||.62,up:r.up??.8,r:o.userData.r,dx:r.dx||0}),l.s.material.map=o,l.s.material.needsUpdate=!0,l.s.visible=!0,l.s.material.rotation=r.rot??mt(-.14,.14)}ring(t,e,n,s=16777215){let r=this.rings.reduce((a,o)=>o.t>a.t?o:a);r.t=0,r.R=n,r.m.visible=!0,r.m.position.set(t,.05,e),r.m.material.color.set(s)}update(t,e){this.mat.uniforms.h.value=e;let n=0;for(let s=this.p.length-1;s>=0;s--){let r=this.p[s];if(r.t+=t,r.t>r.d){this.p.splice(s,1);continue}let a=Math.exp(-r.drag*t);r.vx*=a,r.vz*=a,r.vy=(r.vy-r.g*t)*(r.g?1:a),r.x+=r.vx*t,r.y=Math.max(.04,r.y+r.vy*t),r.z+=r.vz*t}for(let s of this.p){let r=s.t/s.d;this.pos.set([s.x,s.y,s.z],n*3),this._c.set(s.c),this.col.set([this._c.r,this._c.g,this._c.b,s.a*(1-r*r)],n*4),this.siz[n*2]=s.s*(1+s.grow*r*2)*(s.k?Math.sin(Math.min(1,r*1.2+.15)*3.1):1),this.siz[n*2+1]=s.k,n++}this.g.setDrawRange(0,n);for(let s of["position","c","s"])this.g.attributes[s].needsUpdate=!0;for(let s of this.words){if(!s.s.visible)continue;s.t+=t;let r=s.t/s.d;if(r>=1){s.s.visible=!1;continue}let a=r<.15?r/.15*1.25:1.25-Math.min(1,(r-.15)/.12)*.25,o=s.size*a;s.s.scale.set(o*s.r,o,1),s.s.position.set(s.x+s.dx*r,s.y+s.up*r,s.z),s.s.material.opacity=1-Math.max(0,(r-.65)/.35)}for(let s of this.rings){if(!s.m.visible)continue;if(s.t+=t*1.7,s.t>=1){s.m.visible=!1;continue}let r=s.R*(1-Math.pow(1-s.t,2));s.m.scale.set(r,1,r),s.m.material.opacity=(1-s.t)*.4}}};var Io=class{constructor(t,e){this.keys=new Set,this.x=this.z=0,this.run=!1,this.grabQ=0,this.touch=matchMedia("(pointer:coarse) and (hover:none)").matches,this.ptr=null,this.onFirst=null,this.toGround=e,this.used=!1;let n=()=>{this.onFirst&&this.onFirst()};addEventListener("keydown",r=>{r.ctrlKey||r.metaKey||(n(),/^(Arrow|Space)/.test(r.code)&&r.preventDefault(),!r.repeat&&(this.keys.add(r.code),/^(Space|KeyE|Enter)$/.test(r.code)&&(this.grabQ=.18),this.touch&&this.setTouch(!1)))}),addEventListener("keyup",r=>{this.keys.delete(r.code),r.key==="Shift"&&(this.keys.delete("ShiftLeft"),this.keys.delete("ShiftRight"))}),addEventListener("blur",()=>{this.keys.clear(),this.ptr=null,this.drawStick()}),t.addEventListener("pointerdown",r=>{if(n(),r.button===2){this.grabQ=.18;return}if(this.ptr)return;let a=r.pointerType==="touch"||r.pointerType==="pen";this.setTouch(a),this.ptr={id:r.pointerId,t:a,x0:r.clientX,y0:r.clientY,x:r.clientX,y:r.clientY,at:performance.now(),moved:0},this.drawStick()}),addEventListener("pointermove",r=>{let a=this.ptr;if(!(!a||a.id!==r.pointerId)&&(a.moved+=Math.hypot(r.clientX-a.x,r.clientY-a.y),a.x=r.clientX,a.y=r.clientY,a.t)){let o=this.R(),l=Math.hypot(a.x-a.x0,a.y-a.y0);if(l>o*1.25){let c=1-o*1.25/l;a.x0+=(a.x-a.x0)*c,a.y0+=(a.y-a.y0)*c}this.drawStick()}});let s=r=>{let a=this.ptr;!a||a.id!==r.pointerId||(!a.t&&performance.now()-a.at<190&&a.moved<8&&(this.grabQ=.18),this.ptr=null,this.drawStick())};addEventListener("pointerup",s),addEventListener("pointercancel",s),addEventListener("contextmenu",r=>r.preventDefault()),this.stick=document.getElementById("stick"),this.knob=document.getElementById("knob"),this.setTouch(this.touch)}R(){return Ot(innerHeight*.15,42,90)}setTouch(t){this.touch=t,document.body.classList.toggle("touch",t)}drawStick(){let t=this.ptr,e=t&&t.t;if(this.stick.style.display=e?"block":"none",e){let n=this.R();this.stick.style.transform=`translate(${t.x0}px,${t.y0}px)`,this.stick.style.setProperty("--r",n+"px");let s=t.x-t.x0,r=t.y-t.y0,a=Math.hypot(s,r),o=a>n?n/a:1;this.knob.style.transform=`translate(${s*o}px,${r*o}px)`,this.stick.classList.toggle("hot",a>n*.78)}}update(t,e,n){this.grabQ=Math.max(0,this.grabQ-t);let s=this.keys,r=(...c)=>c.some(h=>s.has(h)),a=0,o=0,l=0;if(this.run=!1,r("KeyA","ArrowLeft")&&a--,r("KeyD","ArrowRight")&&a++,r("KeyW","ArrowUp")&&o--,r("KeyS","ArrowDown")&&o++,a||o){let c=Math.hypot(a,o);a/=c,o/=c,l=1,this.run=r("ShiftLeft","ShiftRight")}else if(this.ptr){let c=this.ptr;if(c.t){let h=this.R(),u=c.x-c.x0,f=c.y-c.y0,d=Math.hypot(u,f);d>h*.16&&(a=u/d,o=f/d,l=Ot((d/h-.1)/.5),this.run=d>h*.78)}else if(performance.now()-c.at>120){let h=this.toGround(c.x,c.y),u=h.x-e,f=h.z-n,d=Math.hypot(u,f);d>.3&&(a=u/d,o=f/d,l=Ot(d/.8),this.run=d>3.6)}}this.x=a*l,this.z=o*l,l>.2&&(this.used=!0)}};var Qt=null,cs,on,an,kr,uh,Po=!1,Ve=0,ch=0,Cf=0,Qs=0,If=!1,tr=()=>Qt.currentTime,$t={get muted(){return Po},unlock(){if(!Qt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Qt=new i;let t=Qt.createDynamicsCompressor();t.threshold.value=-14,t.connect(Qt.destination),cs=Qt.createGain(),cs.gain.value=Po?0:.8,cs.connect(t),on=Qt.createGain(),on.gain.value=.9,on.connect(cs),an=Qt.createGain(),an.gain.value=.42,an.connect(cs),uh=Qt.createBuffer(1,Qt.sampleRate*2,Qt.sampleRate);let e=uh.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let n=Qt.createBuffer(2,Qt.sampleRate*.9,Qt.sampleRate);for(let r=0;r<2;r++){let a=n.getChannelData(r);for(let o=0;o<a.length;o++)a[o]=(Math.random()*2-1)*Math.pow(1-o/a.length,3.2)}let s=Qt.createConvolver();s.buffer=n,kr=Qt.createGain(),kr.gain.value=.16,kr.connect(s),s.connect(cs),on.connect(kr),an.connect(kr),Ve=tr()+.1,setInterval(D_,60)}Qt.state!=="running"&&Qt.resume().catch(()=>{})},mute(i){Po=i,Qt&&cs.gain.setTargetAtTime(i?0:.8,tr(),.03)},hidden(i){Qt&&(i?Qt.suspend():Qt.resume().catch(()=>{}))},mood(i,t,e){Cf=i,Qs=t,If=e},play(i,t=1,e=1){Qt&&Qt.state==="running"&&!Po&&t>.02&&Rf[i]&&Rf[i](tr(),t,e)}};function ne(i,t,e,n,s,r="sine",a=on,o=.005){let l=Qt.createOscillator(),c=Qt.createGain();return l.type=r,l.frequency.setValueAtTime(t,i),e!==t&&l.frequency.exponentialRampToValueAtTime(Math.max(20,e),i+n),c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(s,i+o),c.gain.exponentialRampToValueAtTime(8e-4,i+n),l.connect(c),c.connect(a),l.start(i),l.stop(i+n+.02),[l,c]}function De(i,t,e,n,s,r=1,a=s,o=on,l=.004){let c=Qt.createBufferSource(),h=Qt.createBiquadFilter(),u=Qt.createGain();c.buffer=uh,h.type=n,h.Q.value=r,h.frequency.setValueAtTime(s,i),a!==s&&h.frequency.exponentialRampToValueAtTime(a,i+t),u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(e,i+l),u.gain.exponentialRampToValueAtTime(8e-4,i+t),c.connect(h),h.connect(u),u.connect(o),c.start(i,Math.random()),c.stop(i+t+.02)}var Bi=(i,t)=>i+Math.random()*(t-i);function mn(i,t,e,n,s,r,a,o=r,l=a){let c=Qt.createOscillator(),h=Qt.createGain();c.type="sawtooth",c.frequency.setValueAtTime(t,i),c.frequency.linearRampToValueAtTime(e,i+n),h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(s,i+.04),h.gain.setValueAtTime(s,i+n*.7),h.gain.linearRampToValueAtTime(1e-4,i+n);for(let[u,f]of[[r,o],[a,l]]){let d=Qt.createBiquadFilter();d.type="bandpass",d.Q.value=6,d.frequency.setValueAtTime(u,i),d.frequency.linearRampToValueAtTime(f,i+n),c.connect(d),d.connect(h)}h.connect(on),c.start(i),c.stop(i+n+.02)}var Rf={tip:(i,t)=>{De(i,.05,.1*t,"lowpass",700),ne(i,170,90,.05,.06*t)},run:(i,t)=>{De(i,.07,.32*t,"lowpass",1100),ne(i,150,60,.09,.32*t)},creak:(i,t)=>{for(let e=0;e<15;e++){let n=i+e*.026+Bi(0,.008),s=330+Math.sin(e/14*3)*260;ne(n,s,s*1.1,.035,.13*t,"sawtooth"),De(n,.02,.14*t,"bandpass",s*3,5)}},bump:(i,t)=>{ne(i,130,45,.2,.75*t),De(i,.1,.4*t,"lowpass",800),ne(i+.02,420,380,.12,.14*t,"triangle")},clatter:(i,t,e)=>{for(let n=0;n<9;n++){let s=i+Math.pow(n/9,1.4)*.75+Bi(0,.02),r=t*(1-n/11);ne(s,Bi(500,1900)*e,Bi(400,1500)*e,Bi(.08,.25),.16*r,"triangle"),ne(s,Bi(2100,4200)*e,Bi(2100,4200)*e,.1,.05*r),De(s,.04,.3*r,"bandpass",Bi(900,3200),2)}ne(i,110,50,.22,.55*t)},clang:(i,t)=>{for(let e of[311,466,742,1109,1567])ne(i,e,e*.995,1.3,.12*t,"triangle");De(i,.05,.4*t,"highpass",1500)},grab:(i,t,e)=>{ne(i,380*e,720*e,.09,.25*t,"triangle"),ne(i+.09,760*e,1140*e,.13,.22*t,"triangle"),De(i,.12,.1*t,"highpass",2500)},land:(i,t,e)=>{ne(i,300*e,170*e,.09,.3*t,"triangle"),De(i,.04,.16*t,"lowpass",1500)},squeak:(i,t)=>{ne(i,750,1500,.09,.22*t,"square"),ne(i+.1,1450,800,.12,.18*t,"square")},bark:(i,t)=>{for(let e of[0,.19])mn(i+e,330,170,.13,1.1*t,650,1300,380,900),De(i+e,.09,.3*t,"bandpass",900,1.5)},yip:(i,t)=>{mn(i,480,720,.13,.8*t,900,1900),mn(i+.16,520,800,.15,.8*t,900,1900)},whine:(i,t)=>mn(i,420,620,.4,.5*t,700,1500),snore:(i,t)=>{De(i,.95,.5*t,"bandpass",170,3,330,on,.5);for(let e=0;e<15;e++)ne(i+.1+e*.052,74,66,.05,.3*t*Math.sin(e/14*3.1),"sawtooth");De(i+1.25,.8,.16*t,"bandpass",1300,5,600,on,.2),ne(i+1.3,720,480,.55,.035*t,"sine",on,.15)},dogsnore:(i,t)=>{De(i,.5,.4*t,"bandpass",420,4,620,on,.25),De(i+.75,.45,.18*t,"bandpass",900,5,500,on,.12)},huh:(i,t)=>mn(i,125,235,.42,1.6*t,620,1100,700,1500),hey:(i,t)=>{mn(i,215,300,.16,1.9*t,480,1900),mn(i+.15,300,170,.36,1.9*t,500,2e3,350,2300)},hmph:(i,t)=>{mn(i,135,100,.24,1.3*t,380,900),mn(i+.32,110,85,.4,1.1*t,330,800)},alert:(i,t)=>{for(let e of[523,622,880])ne(i,e,e,.42,.13*t,"sawtooth");ne(i,98,98,.5,.35*t,"triangle")},coin:(i,t,e)=>{ne(i,988*e,988*e,.07,.15*t,"square"),ne(i+.06,1319*e,1319*e,.22,.13*t,"square")},buy:(i,t)=>{[523,659,784,1047].forEach((e,n)=>ne(i+n*.06,e,e,.22,.2*t,"triangle")),De(i+.2,.35,.1*t,"highpass",5e3)},no:(i,t)=>{ne(i,200,150,.14,.22*t,"square")},tap:(i,t)=>ne(i,520,700,.06,.2*t,"triangle"),win:(i,t)=>{[[0,523],[.12,659],[.24,784],[.36,1047],[.56,880],[.68,1047],[.84,1319]].forEach(([e,n])=>{ne(i+e,n,n,.3,.2*t,"square"),ne(i+e,n/2,n/2,.3,.24*t,"triangle")});for(let e of[262,330,392])ne(i+.84,e,e,.9,.14*t,"triangle")},lose:(i,t)=>{[[0,311,311],[.32,294,294],[.64,277,277],[.96,262,233]].forEach(([e,n,s],r)=>{let a=r===3?1.1:.3;for(let o of[1,2.003]){let l=ne(i+e,n*o/1,s*o,a,.13*t/o,"sawtooth",on,.03)[0];if(r===3){let c=Qt.createOscillator(),h=Qt.createGain();c.frequency.value=6,h.gain.value=9,c.connect(h),h.connect(l.frequency),c.start(i+e),c.stop(i+e+a)}}})},rooster:(i,t)=>{mn(i,420,620,.16,1.2*t,900,1700),mn(i+.2,560,700,.18,1.2*t,1e3,1900),mn(i+.42,720,860,.5,1.4*t,1100,2100,900,1700),mn(i+.92,820,480,.4,1.1*t,1e3,1800,600,1300)},whoosh:(i,t)=>De(i,.3,.22*t,"bandpass",500,1.2,2200,on,.12)},Qn=i=>55*Math.pow(2,i/12),P_=[[0,,,3,,,5,,6,,5,,3,,,,],[0,,,3,,,5,,10,,9,,6,,5,,],[5,,,8,,,10,,11,,10,,8,,,,],[7,,6,,5,,3,,0,,,,-2,,-1,,]],L_=[[,,,,24,,27,,,30,,29,,,,,],[,,,,,,,,27,,24,,,22,,,],[,,,,29,,32,,,35,,34,,,,,],[31,,,30,,,29,,,27,,,24,,,,]];function hh(i,t,e,n=an){ne(i,t,t,.28,e,"triangle",n),ne(i,t*2,t*2,.1,e*.35,"square",n),De(i,.015,e*.4,"highpass",1800,1,1800,n)}function D_(){if(Qt.state==="running")for(Ve<tr()-.3&&(Ve=tr()+.05);Ve<tr()+.16;){let i=Ot(Cf),t=ch%16,e=(ch>>4)%4,n=60/(92+i*34+Qs*34)/4;if(If){let s=P_[e][t];s!==void 0&&hh(Ve,Qn(s)*1,.5),Qs&&t%2===0&&hh(Ve,Qn((s??0)+(t%4?12:0)),.32);let r=L_[e][t];if(r!==void 0&&!Qs&&(ne(Ve,Qn(r),Qn(r),.16,.1,"square",an),ne(Ve,Qn(r)*2,Qn(r)*2,.1,.05,"sine",an)),t%8===4&&De(Ve,.05,.13,"bandpass",1900,3,1900,an),i>.2&&t%2===0&&De(Ve,.03,.05+i*.08,"highpass",7e3,1,7e3,an),i>.4&&t%4===0&&ne(Ve,95,45,.13,.3+i*.3,"sine",an),i>.55){let a=Qn(24+[0,3,6,3][t%4]+(e>1?1:0));ne(Ve,a,a,n*.9,.035+i*.045,"sawtooth",an)}Qs&&(t%8===4&&De(Ve,.12,.4,"bandpass",1500,.8,1500,an),t%2&&De(Ve,.02,.12,"highpass",8e3,1,8e3,an))}else if(t%4===0){let s=[[0,7,15],[5,8,12],[3,7,10],[-2,5,10]][e];if(hh(Ve,Qn(t===0?s[0]:s[t/4%3]+12),.3),t%8===4)for(let r of s)ne(Ve,Qn(r+24),Qn(r+24),.16,.06,"triangle",an)}Ve+=n*(t%2?.88:1.12),ch++}}var Pf="raccoon-save-1",fh=null,dh=!1,Lf=[],Vn={async init(){},loadingDone(){},gameplayStart(){},gameplayStop(){},happy(){},load(){try{return JSON.parse(localStorage.getItem(Pf))||fh}catch{return fh}},save(i){fh=i;try{localStorage.setItem(Pf,JSON.stringify(i))}catch{}},onMute(i){Lf.push(i)},setMute(i){Lf.forEach(t=>t(i))},async breakAd(){dh||(dh=!0,dh=!1)}};var ph="Raccoon Overload",Ae={sneak:2.25,run:5,dogAt:38,ownerAt:76,sunrise:165,warnAt:30,greed:.1,owner:{walk:2.1,hurry:2.9,chase:4.25,view:6.6,half:.5},dog:{walk:2.6,chase:4.4,view:6}},mh={pack:{name:"Backpack",text:"Carry more, wobble less",icon:"pack",cost:[60,150,320,600,1e3]},paws:{name:"Soft paws",text:"Make less noise",icon:"paw",cost:[50,130,280,520,900]},legs:{name:"Fast legs",text:"Sneak and run faster",icon:"legs",cost:[50,130,280,520,900]}},gh=i=>({cap:10+i.pack*5,quiet:1-i.paws*.12,speed:1+i.legs*.07});var Df="data:image/webp;base64,UklGRpJ+AABXRUJQVlA4WAoAAAAwAAAAfwUAfwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIRxoAAA3wl22bn2bb/uVSQG4FxAG5FcCpAKoAqoBWQUFBqYKCglIFZ1BwBgXnVMGZKugyJJnM7Ps+Sa6fZ0RAtG0rakOMJGpThccb7hs+IPnt/+u3/+23/+23/+23/+1fX+23/y3N0qzRqsqYPwd0kM+z6r0Y+y3Ppp/JuRq0v/2TwGGWuT3nuo00S01pPiy5j3luM8/zBgksi/2Yb9nTIkmSSbIqH8u/sNpitsq9dPA8m67K4mRGOBlM89xNB7vziGc5TxsHMTwfX/4Ua79JkiWJMYmJSbOY78J40GJtbgdGNN3NFpmPCH57NGOdDfxw38Xh1yi3f6Jiv7cV376HLElNWV6LOOy6JtgReuD4Uo1hnGOW56k3cTzfjfT2fLsNt/3z8yR+ZOSjWz6oQz7Lztbno65YPC+876+T4usPYxdiDr2z5X6cn+2+kc3xT2pbbzJvcbBaJvtCWty8AQXEw/KxGGqieEjP+0oZ58gzX9HrofKNZQUsn+VpmiZVWX5WuYcFWpV/Sq/47r4rD1J7yu51Ge52gx2e1+NpmE3f/yXJan1nNEPa8iwUc+oAPQ9mpC76+SbLTFKezi0Z76CKfOIFQs2uAzcJWTq7xVs1CLy6lqYaSs8ugOGWVu8TZWl/oO/z+GOoHM+BYjdvTP3yRQ5its+DFxNvd9U4hRsbv5Tk68Wdsdgj4kZNbGhYUr0U0SywZd4e9qxB57M8q0rzXvYuteOX8yvk5h6Wds1Lfm6/kbrf13tNCwPLGVprsNQKaWONwPZxjOKNbrl6s4H6oLXIfJZbLtwcjq0NOo9hcc1XC8/7ybNlVpyG7cAbig6e7SY42d1nQQIoSfO0PJ8GUgWUFLUP0Jv2cDpNA35gtFHB/wm3WkWRAnBTDDo8Dl97+ZiDQHsjXa2z4lQMF+nZ+0Ntc0HIIVThD6OEfLUc0CiMabMVKnoeg9F0cIDjsF4TA4ddMe71GkHMuZeydYjjU+gB8xgzn9Ge6l3Ea96T6JFRGOu7AfFAL3epuTfeA9w0TsxFpO2I991CX4bW66+vblJu9qx8rfUBB9xUS+sV9T2tUDbfU/9oeiqKGPQW5YIe5ny83KaCDYbp8+2WV3HLafUN/G982l1kWA249YfXf+BMXrjnO5ENvwkmN+WQL2jcq409GiLTK2adC+B8AkSD9EEcgIoy3NSvD5500ViQ9xqP2BAg9G1cof0IY54y7y9yMc51piVkiLKKyXJDY2rBOQr3A2T2tScd5PGVawJUO3sfCPO39Uu20Id/4pW1OvujRZ36MUQqFwe3UsN7gY+7rBnUDXjQszwwos8dmTLoledsHSB1kcNZBbuBaG2d1pM3NHqhduwKdSGEHQ781XrrjjLvWrDjATxIaZJs1ucXoxd4NSwbx42wirG1+VwqQDdZ1NEwUrpw6+ffvc43VrsjCD9LEmOz0Ll685zalT34ViDkbJo51oX5LK25Lx1QA24NAvwIangWCieiJja3tqUHtAKvKM6mwSk/9b4Mb45l4GvzUtkI52vN+OabobFnDod2XrGHZ6iJNWb5rSqPw1qt7qtITZWBK3pb1z1K806wdZKnmTHl9SwGtzMn/qoY9URQfG0SiJLfk0Qfp6FhOucHoM0ruGOJi/Iy3XkkgUaTjLTI00qQ/70cn63fu15T37pdzU2a+Nm5Yp++VeyONd8PhX62QVKWV5ti1ZhfK+fqRVGoFl7tnt7FchGkiuezVXV2nYrZB7Ap0MssNJQCer8ySSAeq4qFdQ6NwvG4RZFfeZFb58suIsbCL/t1a6wmn1G0Nupg80Bbxt8EigOj5vTRfM+SJFvvO9ZF3gxKTANqALPWDdFNm0vGvDqsiazxbPksPeQrx90s8ll+BBZepSVzd2SB+1cfnK2qULcXJYNjRoCKL1qoI49wf7wL9aRucHzP314zEGtSW+YeTmc8/N1kiXEYpA3UoTP9V3P2G0vKHYUfIjPne25HBEo/lMsvuGbZJZdaYrYuvCpd7xXppNqWyAHALOU0lAL88t96An7ZwdX/kISmQemYfPTebtG97SfqTX8mSeZq+hbxrTyZp+ohOPvHXfMar2v9HzyideNAmYTLL4QHp9oIc9FPPlMQPAD5wefyWCigYZZYN6Sm151Sf08j7XaQnP00RxrC/xmoaOKpN7DSEEIE3YJxHTq49LUNkJlQgpepD//c1aks3bpYyINTO4mkZ7XwJwTDbaaFy9l+pHT720/rkNp0QZ95rvo0qWeMV39PEfiG5v+qfuUtRlMJQH6Q4myphMnXCu/iVf5qh+faXDTHQF1EW7jqW/Pnb3rkY3NYGg+UInMOI+o8rRyt8CdM2T+7aVacJH14eNcBu7zWIDv/GEa1+WyBp6EO4G/CdH07fApE23thTI+0p12S7j4y6xTm0z9C8yn3lUqRBb672lUuxUaFirr/M1AJXjWXInrZNHyETH+TTpPx/6AEXefGV3b+sPfMG/7jxI6BjNN9suPNPJPR2Aq/yHsPsTsFii72XL0DjCaSn/dmlyTpYZosrCrAK7sBrfhrqV2j1J/A+9UViien+uaW/wJn4etF5trO6GvogxPzbfoGd3uArXabciV1lL14nmGxjwg88WuH/qLgcBcZr++WByn9CkXnITeVkU+SVStkrT5lfaEs4YG9yVcPaqfkzQjc+ffuTBQ1/gstA6oQzUHXfaKrPYE8g8+oxX0UOsofq91MRvfL4Dv2cD2htC6Q3UnPeCZrCmcT/+dG0cjU6Qu1i4IDAcOp/Sd/Y/9ac6xdvQ4GB+W/HTPNfdRIdR864q+6hIAzvfVSt0gUE3rzMByQbHwrSV5w3TKlEVjNXlKq2/2VvuTYbh8Jhc0rF4BBuzAPnJPT/mCruh1Gl7FKB+EhOu77XaLg6oJrfZGGfm0tTx318T6WLijKRcP/js07U32zTNbOTZsGPPzcmkY23O7cJonhQVHOYgs9m/xRh8H6z+r6Eb8AniOM+V67A21P2weyFsitANKM7mUQQWf6B4PgKVB5WPpHZCdU0z4CLBCvKkgaruebp0Vyi8EJK1AAtfMtYnw4NrgB75I60skfel4paywHgzEk2wN+s/fkNApntkmSXOZkdxFReNbXiqge5xIfJmMTHMC6DyL9I66GSHsWHIXuiht3Ah9vjg+pTWKHnSLuc/qZewpupEcGITTyBiLrFOxzi1Ni0qLQdJCyykW828osxFQbF4B275f4iV0ClHeroIyTIPgouqV6BW8H/Qdiar7pThKcD4uc3pdRvgNMXXrwY732bKR5LDNvo0V5IGxwAD4r41m3Y7qC0rz2QFel+bDwWqeSCHMKgB/UYhAdIwT9p9mB9/MOPbu6b9IxXhdwqu2k6F421QuA/f5+F3IIZkTNs+qPhuWPVvS4H28pQ5AhwwLhkVV/fZcWeDFlIdccT6NTGrvlKnPp2Nl0kRwvBYxTOaMQ0OGHTYploUa/9jTTyzFGLTrm4f/HEyG6VxWMWmJnIOTZuc7HiC4BWZoaUkg649FL+SQ/xl6ixSJ5YQuP4UlhCCPf4DtCDSSeoJqlDXL/KE07FNvHPp7fJgpOPyd0AEzGNToKlgXmWOEvLTquU9wofOsOLOUBedbcGfgJnW5/mL0vQzBFq6000S940D8bexXrDH02aucLVF4zD4PtDdVUFJdq6/m8jBpIDLfX0up/jpuY5mlVnKrtwptCkeRQ1oLMYG0gBX2D1Vzx653oEXSUi5Ph1vRSRH7V1h6jFi0jfmJ6a4wJVyw70Sa+iBJuArHXCN3gLewPmiRrClt0iNb3iTqw0llweHCjPfYO7pcu1iwIsMany0u1tb67euRfprvU9graB/TOST+QOues9XWWoXW0vZW2cHqHudq4RQC1Eo4Zq8hlDCOfn6Rjbh9DDpKDcfDxW48yvRr8yWMg5w104BZrmtMHLOrBodAaBddI6+Aole+N5n6muJgGfGDesqQ6Jy+HGxuWsL+hBMhhAZX94NKdmsZLl/hAlN+U1Td6IQleohgwRf6gIV/v0k/0ZDCC3kbEXztDD3ThT/haWmdgp8+EpOqrqRzO3Fea9NVgfRF+qpXs8lK6Edh5VZfCq9ADr2Fts2w8BwspPqopOg6iHt5CXN8gFuDR2/FKwQCfnzfE67CwM7gZukiKU5Usd5zCs7Rec9pTljHiToDaofXNdT+UHWsrcJ/KEHgsVZ6w+HJxbRFZR+kbhi4qsSNR+3nl8mxOkcxHoc6a/jU4vFd+oLjyJ7biZ7Z4Xk2862NVewUInfWY62bbRiCEerLkBTQSj/JWsjhhONn/VNRtH7qJWf2wPiASRjVFT7qHkNMssitSgCfmnVEovMaI+1Uov9dS5FN6rBVYY7UuCH3cnzUcjIQ/d9mb6FE3mvUjwvtAd/dDQ90WmysmlciYeLxoY72wTqUigDE3K4BlNnz1SXIJBD7Yq7reWIBulxLM4IP8cHcizYvofwwkUqmhY8xISMGpS93uE3nLSh344uo+LxwWVwT8oVYRwD2K3fbBrpXvSPZzKqzYlUSyF8kFrA3885yR9Ion0pibqqBkPWWsrl5b53doXo/zFTPxgCVqgFmW7ESYiHccV/+TWLIvw/RVcDsLMxxGGNeV7jhkBf5TdppaB6Up6Z6QQEHr6x2oF17XcBWcmBFP7lnSQqDGGsi62htQJ7ljGSOCyb7gwMtI3c4z3R0bM7O3y3d9Am0+SarvPf74FMdYRCmCLa0TuXdhgwC7SAcGCBbxlSiFl0OItd1Qz9g7EgKswGs5uyggQIYLjyh8Ka0nqF5oACaImDur80XSYiQBX10Dxb/3yXKTOrOYn0BKoA3254XmzGuka8DSPz5JpGcWQl0kCLBHxiqF2cryAPabKHzPFf6raOM4PYQuQVd4k4ka0Ch1qiV4KDP/fs6nWZqYD2NqJXC6wYyWA94jJIugE9156v2vF8iX/mA7909ZlOUeoyd3PwxSQgXivlVMj5idzqRCRzxSi07U1yzRl1QFpImQs5nIiz9M5XIGbjPEWDWLDcRm5OPr0UTaWHd7/5rp5DpQNGAJsKFHGM6VmvyiM/IRO53j1mWvvaAq0EIRegcIv7N54eF8qlXfimzkx1ABCLD2YjoMmEibi68k9WMMAiCFoPfO7o2NdvbDjkN0Rmb+8ckYnDHCGJhxRl77jwePCS0fQjM+whW90LuuQ48jSf8Ix4gnko041+VqTTtgK2D2AA+SYTgSK5AaExBdkyT6qOWvF0uOdFWr5ALjw8hVhsJ1Mn0KY9wXtp0xx/IZKh473WPXngr1U2n6vMh4O6XGkzwKVqyM9kdUE1b05+2JL6TpV5lwEIHri5ZoB74UKzw7txXYwh1NMXp8WOlQwWtPUTGI1QPXC7veOLEn9nRxI5N4x2eMEZeCOYEGm42syCrz5YJ/5y52IxDCv11AKus0Cp1EdDETSbRVceLdsSxQmtSXaipPjoqcrMIBsKhKAVqbh/28hKg/0aBLWtyXCPPEEHhKfkRMST1W/UlBaudpH9b7BIzqjfJiwuJ6uo9vx1ZEFfQRluYloHew5P8605v2F73cQxTd7vAL4ruqBkkzg0UELqadN9Sljqiox0uF4FdghdUdxOSFA4PKyOU7wrNLhcZxvg/thHc0DUgg4ojl+eHrHUp1/+gV4Jh3zJmvb+tVniZV0cGRkNXHFK0+ttpJ1llA7Y+vjDmogZlcdD1UDo8hgm+EXC8WpeUKSCdQQEXWOQEoTiowzR+iEAHBvu+bQapT94+9AD+IpY9YaM/pbDi05p/5JGD+cP3wbNYHWyEBeI9ApgM7EkyoGhyb77jXf+iffJ3IihpQQVIoCRbYYkT+Qu0AgRan5dvQnvvhEFMZWZLM3Qav1Sx5RPM/8EvBUDEJiSYSasuTfDqQu4LeBzwUHdLDiwmL7UuU/LeUyDwij5Yv7oICIrUUgBv7Iu5IWQii8TNkYJbX8ZfbBdhYnxpVZLQ77tV6NAb/E1alx74oeSfZyOJQAfYiSY40o7LuK9dknDgIUGH0mO4Xy444WtLrSyHbaPHnzI4vcZGubQo9HcP9arErPu9ifBB4yBSaud6KjDjWw1F5YC4aegfzlhteR+4hHQpjApNWG2Qp6083MDSKUF8oGEnE/+k9VMNArd9dZp3gDUzhWsbBnUqmK6DQ0kOxvuNb7QnmYIFLkHKFYmzB9+0AcKICRJnC9rMqiGGS1OFz61eY8JUuhcKM1ljemwj83mAwkih9uYvtHruyYIq8sZXI4AQUbSRYDclEfSgSXwNXKMZ12IVExrT+HPyOjUPxev9HBmpi929ZHG8AAdIO2o1UekWXFVAjEJkxg1g1YZoJuzLYeqjO1XT65/yJcLlTAaZi10FkXwRUhW+EhACH/KSnQtIm9iTBsZ9zkc/sjVgs05b3I8F+qocmjRgsykD8cjlgCZSPr/CK8KTRgGayHqpytRL5Y9KfyRfHIExvmGhszemJJypAcMbrPk8mAxGwgXXz25WA8i4Q+UfN7WThnD10iMf4PuFA1xtg8D7jLIIiGHRMssfAJL984ebeqZ8r3xsGSWxf3FAZbf39OoARTB+yI657NtZLxi3nrX/KDUqVKYXCSOKYnGQ7TizI2zfa3N9ZfZi1wN8JMvo1DyRmKiJK1kNZuJ+g9OEdwk9/ksdxLryT3VHl4fktReo8Fym6p7jahOqslpbrMIfszjHs3ABoZ3EavMksn3kK1sVyZ/QxHpCgIYuEbbkLeXyFyyIzPE560gcs5WcXbu6d7jlsxQW5ncbIPTocYQgDUYruZyvCW4pc7pe7EBkcqqZdRCTP9KGNeU6PcFY7PylezMwgtHyTuxFoj0Tj57UtAOQL+0koMkTXp0TOh4L9h/YzNNV+Xrq75LnYV5/bXUwtcAIrCxNYfZQRv/GUMd8S9sZh/eD+gBN9JyHVf55l1fmSJNevFb7jBN4LJ38w7ZftbRnCaY/nLj4vVwsP2+ekFOpGoYTJigT66HUcIqPV25M71weyJyAGBmzNPMNu8Nm7FAoPebTxD+C3YM3K4+0DPh9WinIvxrSqrzCwBpWLRai2Ys784+QAF7rUWlHnMp/ledqchar4YMYZ60j+bUZJNRLswESWGq6vRfOcRCeXgkMoigiUukvPmHOm3rV+QJfBUvxw08aQ2O1ZFaLcMur4XMmdmurBdnrYq5B0yrX7Wjl1pSazpwI/KvkuahUhpMt9yp2TWn1qTliwLF1AYSc5zeO4tnwXBfYGBuaTtbHbo2NiGm8Ipazielt4+M6wLxbTPdh3vX/Ckb2Og67PtyB/c2zxaESlV+GcsJjjOAFU1D6wx0mQ7yZ24eNcbcIHVmtrDwcqbNruIcuOGU0s906xBAQazrIfMI7aWufsoy2uJPyNqt1ULViBXiTUV+UcuVN6f4i0FTbj1LPmHl3zui38KD6F8fXzyST5NE+taurxt6WRLwRjwzFJTfsr2BsgRHihtGfXWPQvVaZ7QFqyoeHRMcHB5ItVzrELEOnwSx2+A2c4qh/iwxu6GXxVfpRVWWX5JE2Sj7avDM4ZRCflu1dL7YhoXCxgRNr1qDK25dZ6YIMe72TJPcJXNGXCvuM0qTo7RRa4QnJjwxcxMufIBYgkuFRh46WEYE+0k12WuZnlykIPPpzKPbyR/JwpP6teUcvqLIfCi1Df7qLpgphxcRHzwD5tvOGa27rvjZco7PtrJ5btTQLEWI4ukuohd470w/RzxUVLDblFfvE6LTbyfi7TfJYtstZ9VOZ8tRy4z14RQDGV+SibnGGZ+Ux/VUV1MVQeU2PgZsV1Mc9zN+hUVwHuQwqj66JfmM1Z0SZuTthBbiTVA3uuN8AX90o4Q89ppmL7smIddnI1RZUm1cDwe0gxEs9cHGd89nehizVMPpc8lgvCSZLiUprUpoHffKFO0GkQN0a5QTkogBVoQFI9kOeEcXbeuXAlhPY8UDkUwVockCPYXHjPBCd3aYSDFwDF+qpg8kVAdzXlNXHmId0wQffiHazsgYSIgZyLMvw5fDSKy200dO0AbKLJ4L9kBW+AYt089PPgJYCJF1PVjpheA7tNN4iUU/UOg8TtRQq9oc+pRlrjz3Wz24hr372Pk2UvYAzeuLGXYt1ZG89D/jI7ltoxNl5qJVhmD+Fv/Q5ncCnkXcidk/G/BIwGVNWlLWqzGac9VJguPVtXbbznhXsdNlQg9sVg0h8VL1XMfbILAXvrv4igYxhcPNUDdS4+nB0wGtpAONA3PtgtGiAsUPdaO6Vzs4Kr4sUe6IpPYPF4PVnYFGjvjJf6saPogg0uqbwL0Dl1pAGw4G5YRx9VQD2MV7P3OfWqcdfNGdZZW/zW8y/wFUT6Y/fVZVktV7kXS4AH3jMVAgW8FVY810J4AucUik/gF5y+3xUVG2zbWO3ODz5/aMsydlepe1o1l+hL8wlpF6PyTcaTvq2V+nJO1zbsvsPTJj/7bs/GvCF0FDgyxIK0SbaB5yK5GLPg+qe7H5Nr3ken9ops86h6WM3yqmmHUjtQQt0of9W88FQki2mW1qH35mqiCP5zBrc/5zp6JyCIr8whcUMijx7A3jd6yg6bG3xB8MgRYQWrGoMYvuB2wBAv/jNwLnDmP4wr9D6ybbbKq0rLyRvkSuwBP+s281hwkY/DGlD9x5ZAGJnLvRvUeOvkx+GLn3lxQDJznWj+5+elXv811kGOVMrZSmNuZacPxsG69cNTf8aCviWMxlm/O87HSv/qHVf6J+TcGFznobHc61VaGV51G8myKw+B6loj+HHkftxuOnysyj5nv1omo/414kH+s4eqE/nJslH81zv4cRz73bep0w6S9jm7ib+/kpn/6hREssV/Z7vUMyxj3B7tKO+jkukaDGCdd8640r9nXsoq2S5fbtLu3xkjIai6kPDB/lhTzr6rp3gt86QzsPhvxAvej/ksz7O0qaKZYpSYxdIq8V02S6urPgrsSmb+G+4AKri1NGmSmLE+6Tb84Z8Ar9F+5Lf/r9/+t9/+t3+btN/+twQAVlA4IFRiAABQHgGdASqABYAAPjEWiUOiISEUSe0MIAMEsTd+MexDYO/gH4O+rXQ5zP9/4RB+AGkk/gBZ8GXBfpP4AXmMOv6b+n/tJ4Ylveyfkn/b/26+Tuqv07+1/oD+6f+//K///6W/6bo16x/6fnSeY/qn+r/vP+V/8v+Z////0+23+O/2X+Y9x/5z/1/+I/d/6Av4//Nv8n/cf8l/1v8d////D9T/7Ve6f+1/77/n/tp8A/53/dv+V/hf3x+Yz/R/93/c+6r++f5n/w/33/d/IF/Tf7r/0Pzp+Mb2I/9B/6PYK/pH+o/+Hs8/8r/4f7n9//o7/qn+y/9/+s/2v/4+hD+gf4H/wfuF///kA/7/tW/wD/2+oB6e/Sv+bfhn7qPi35//Uv7/+uX+A9N/xf5l+0f2v/If4f+1//T/e///6Hsp/Uj/jeR37c/hP7b/jv9j+ZXy3/pvyv/wn7d+2v5j+5f7r1BfxT+O/2z+4/s9/eP3F+p36v8jvHr27/Nf8D1DvXH6F/iP71/of9p/cP3a+lL4j/i+kv2K/3fuBfzz+lf6z/AfvJ/gf//9df7Pwkvx//C/YP4Af5j/av9v/oP3q/xn0ufy//I/zH+a/aH2v/nP+F/43+P/1H7VfYN/Jf6L/qP7x/nf+7/j////5/uo/7/t3/ZT/pfn/9G367/9j86zE18lOSnJTkpyU5KclOSnJTkpyU5KclOSnJTkpyU5KclOSnJTkpyU5KclOSnJTkpyU5KclOSnJTkpo4SSGCBVAJD2W/WiUIUmlQOxIsWMTxKZzKSVSbJ68IgESwe4vAYwZUcogtCDy6eKLFr464ElERLN/hlDKjMst659zahq4D2If936tbaRbIbz/Kjv/ATl0U22ox08nmQnyAEKp9dBVMuniixayJv3LRmyKscL/vGWNJab8cwhB8878YrzXf/95x7oOkHaXPdW7m0MrFiIYOM0Z18kPmMYq+Y4MzEQWzu4eEU8G5KnxsRk+neUqmYeKuFOTOoX6wkbBYFmRTGUveMUJ8uCtgEakt4+7yxs72rC3bDXtbmQutiE8eBvmHsATEfuuNpqz7ILodfF8ct60Vi/DQrrpgCF4ipnxsTuZhjOGrodj5dD4BlUI8Nk2vWwLUb8UQaEmSFABNmCRkk3B9nIaGpIL+tu9u+J3ZFN6nKH5c3Zqcl8oc43p/P3xO1B0lvSvalCqoFQzK//rpCRR55ADAwBGe540Ommk3fJy508xiCFY314FWQWfdUhhmX3oZGYF2OVIVRSKxKn59KW0lKRsDQCn5GyBz+UAvfyWslfGebsc7yda0WZgy7pIs7b++cU8aYZCWH7QCwTsD1F0Oo8egXEUDWZp7veYzMKs64BQW/5Yy+UPUultQaldyUzNH88PFnyqUcRkX7rvHfd4Rz8i3yHFM7Wxgzpoxl0wK5diV5nSTA0gOHxSQfQO4gF0g+y2Ja5A3VE5G37jYyWxBB4wKb5JAEootQfyr5Q9u08Q4LtbAvbND11TtyZeDDXYh6zJGAT8LZnHcGO5AbUwV+LPhk6KQkij3BQipwUgP1mpNCOXj13MfV5myeYm0JVnZQq3NOqumIWrtlq4DiUN8p//4NdkUq/ls+dP6NqlM5MNQwwONJpcXyejsDKyWeIe/CYtPeB//L/EfTdT+GSgQ0BM522NjTDvdKrkx0bkBmtfrs/7iVKXHWn1+kDfYgKlW/zao6XfjuU7F4C//HBBOCqlKIj6AzSE586rngXUZmRJXmTvdSztYk5pLDNuJaWA9DZKElBWySCYPv9HskaKaCBh1XiUp73zkkNrxmIa31mjwlOKEx5211n7i4XJJ4ljtnl9yu0+rXFqH7wQoKopnNBcq969utOUSRFMU7EAVqvLpESFxYeOnUZzWDnTc3NY+WZJ3B0QbOKP3Tk6/aL9PwTg2fkR93JCHEmNpoE68vXANTZZsBo84iNjuIXWoJwYFV3teDlssuANePW/ZAN29Lakbdx/Xr1Vp1I544YCOeiWoJXv0CsEcYVy8Csp9sTuLCF690Q1LsPUvKxmRGhVSlz/stP9kLGDG64AcT11TeogUQO6b/L2bVPxzi/YSgDW98Qlz9R0WgVxczTZls09ZKZgJsRhGQ3cQkf55tIFDUu82bD8mBCszGmaBUueBxZpltrvK0lr+4zLIOdr8WIMU1qRmNqM79hU/5abF6r52DKvpiEyKo5f+I+OkltTn5y6FDdx7vnGDAPXBpXgk62uA68lMxUmo1/KDkv0bGr+rykVV5bHCEjsoihxt3mAHtQN4tSegZz60xgQ62lfJmBqvZJ5luR7tS46hff3kmcDlqdFOi8a+jq1CPlfjV6YoVSuUd9CXp41lyyGLfNDvXsk3kqgmmV1Lb6sJLoycd6ijTao0X3pILTvKhb0TzbC9WGNIyVNQRjFqNkyfuRnJICrHlXe4PHe1WDoovm3VHB//BrzD/LB8/v7EFIzGhh29FYu/W3m5GNHiec3lzLCW8jJxSOHKbAH+tJgzknPP0KcDIVTU8asUOJ5mKAnoJ6qT4mfv60ahdk/0eh1XGnqVygw/A0a8Gx4OHsYPM9r/WhDCP4f9w+Vrjqyk7B7Ox3OeOPSLvo05XVG6RYKgE7AJLHRv/8sL445EjQAp+OePyhSFCoaR+h1tYzVu2AKcs/NC7RRtj4pQh+bxIaETJ9TKvvKZSBbnrtU6eSm4MLAh5eQ/ITvP8DCHR8Cw1vydWAL/f35QzttPLr4pI75+FyJN1tgxZx+PsusECGr10FtXoD9nDk0UVxoJ6rRGwXTHu5/vPIWP8UtN048pvsGUTSpgK+15U1VNu/XvguB6MTeYWckubUgh3EaFNal1t+KK9sfVeh0FLkp7+Siq8VpuO4xYYeuwysN7AKO+RJv6r0Y/WQFyQ17QpF1VNLpqO/WsagrbjutxLWoeFDLzZeqES2kQz+a6qHsF+Nzn35hvS8bm/2hsG+kiZtqYjpB+kPV28p+4vfELfZkn221i18lOSnJTkpyVOqCeJ4i6PBAZXkLWGxYbFr5KclOSnJxsEDLej/RFv8J5YQycdI8bp4pflhTJEYAP7AI0AAAAAAAAAq0GW2JfCsHLkZo7JUcfOSkJb/aPqQLlcinH+br/9mAn3CziGI6NGjo+oKtnJA5JLAcDYhrBbIkx1XRmXGrjL/oMVQsAqKLax1BGgU+nbIaQ5r7rjV+Oej1PD2s/syF35jV6AiEbLMlhz2r0fPPQOl2mXYJGBPIwMXDSZtuC2uCjpiJa8IMSd/RWaq0wju9nanrpmwJA+jiSZLAaCT2ZdehAoXrlBqkfKWsS/yd073mwYLqkbimU3Lm9ST36AjoJIrJf38JdtUvcXu/uHuCVCyaevssxiCXomhE7e0a1HN2SkKHQaCrJ6aaAHsYc5lI4aXYk/rF8WjSI94CnwyJf9mpSplhuHloObAEneM3M5SV4jW5hEzKyD5WNWPnuusYwl8+7Z6oKQSUinCbQ5GjHSsDstKJRhMFB23MqpoFZJJR9p3IsDxNXkOwClIc3V5GM2BHa5f4/Vs1YF2hHGFi3jCnXwq4uCrhy7MXTK1UV19+BLdiyBmxH7GGQg5Zsa1pHLC5PhrqZFilleWUNqf4UOyTvXM1PN8tf/CCI/y5Vwo/cRkkakXWmFXf1aWJMYHg+mhyyqCF/9AVIXdJJxSMR+9YsSH0T0S4f4xv/OQSOGhiUzgZsSELfq+TPG4A9fBsdU/Q2oUWgqyBgKG4cmL0u2Hh2dE/Pb9sknefTXFpQA4IxFGiiFyrGSwwW+EKS0PEQJSEy8VN7A9hCG6sWB49tybuLGLTU+q76mjduda6WzrUEGkH3sdVhaKXAHmVVEoQRsr1MvRTS5X/bWKCsFNnx340v5042A69xt2KOaHeI/v9x95+I1p2OH3rSjlOdApZNaMSn0l4Y5gli+6G1GiaUJYnelz8N6yvwe4Gj5XBeLVSD7Lo66MYEamAaF6v6F9X0pu7JzY1Lxpg9dvbxq4RGO8ybDQ39OKjO5JtHdZqeu/9ivbVjCBzd183ykDmyTpdhqi10omgNFHdx0JgwA/QYMzP/zAWX7rK9W3qWgchiyh3agjWmt00nKKE73wMNnGSvbpnS0galhFSzYBSnzmQeRF+OXbQYoAiScx3oqVy7fF5thNreK1YvzReMQQwHn6inrw45fx17CewKzupOJvFmk3ZQq1Ys9MBKDlmhuLdUf8ovKMd8Mg7BC+AJolCUq7VfW1YvY3OIWnqL2PAbKVCC+Saif7mGpnXKFc7pjjQFd27zm8uMEITPNkrH3BkoTIJ6HgcaK7An9sb2jdG5ywVN1jnRjedkdhzKeZdXvwqmDUr9KfHtM8ns6Q8Mt6uwOwCaiPsjPZobEewG0n6Cl9dY2MEl95PkaDOwsuJSrYkt+rgidkECFQ6Juuo0J5hLIovQbFPG4+JDF+BzqwvtFzaEjZU/+21qRstv/Ti/Q3pvxwLa7Jv+usjGfO8peHLsmae4u17DaheUM+TIbkuCXMaPbpqjYUaS+SAteNGung2Ou2CtJAZOhve+OzHOosJXrc7WVUL91+ek8S1/b7W2qcX/by7Ftwm96Zc8JfCXPSjhc/V5EU1e3KsaD/D/IFVdG+kbyJjNzNzBb+ocQUgsuZeh3GWfVbXBREDTEOpeQRBJoCUn8KhqbDPY/GW6PY3Jrtesyxx4fMOeORaA3rNqy8cdeNHTWQ6VJdu5ClbXrqe7H3Au5pdAjfuggQdxBoXWDJC59R8oISG0dAJzKLgosT1ofe7LWhupYRdeDlwCmFO4ImcFRcP+XRL21ylnqXnv67F3tgTHdjQkUNCTbWQGi0ZQip+S650wEGerjunKH+O5ffkAP8hs4ELWriXo8KbRVSzMXY6MYB903p38deq67+iOX/8Wx1WGBEnpCpFUbz7Ne3mwJiQ+q6WgAcZkTJ8SBxUy0+EDm9gsBsnSQOq7edzHD+R9jQii7xSQDRFRqe7RdxdPh14F9L+JUc2l+8P1TwAjaK5AIUHY+bbGb3ywXfCPdqeYZGDWyTWvsYSNhyi7eGPMhsbqKLAV+gPyQA5ddVZpzArtEKxK106Mgj5MvGXf8Sx6QvmYvQmvWZh+H7bOhDt2iXRkjLYQW3LL/ASp/ztg35XujCZT9bGiEae1Yj5CEXKiyTPjrUxDraPEGxvjYFdYBZYIOMLxsh9SDmKG+VE21fQQaXSjQ1inhrOkudPpPlJq6AhJChjv5V9Tv9OJVZmQxlW+nVcefyo4SAHVA4K9X45UbaZDruQX+7fnYPGbpanBCWq5KogMUYnz3qS9QjtrVhWCGMVC5xOGrg8vrvjjyjm8B3uh63IgrfA9x4nFwM7BboLofbc8jbJw87uFldO13DDGasuC+2+V26I8NWwm/Ypud0OgVbPv7ohouUQv2Rq3waUQzehs5bIUSpyQFdGg4cc9L3hHGxw2y6lvZOnuEgmSlTgSn0gYUHdrwYbtDmxhfoEyFrNHR+bVUj0di8/Tou4OZC9HAtGgph2yTSik9gco0rgTVt301BMBBy0clGO/zhA5pgT5lt3WFGPKYmrza128p24FNSIr/S+D5VCKw3nbSh6EqMtZbXQ1T8gOwTI+nR3ySmf5ku7GihPv4+3eAcvZstd91+rb9IRapnOohyaEYCgPVo2LC4OCfJFaTGkt2s4P5sg0cnJAwFlu0CiXC9dHeakHLDbovMOiw+7M57TgngZgVtlLhQeKdNqq71glhWVBdbA9S65vzaysQn/UTR7+dpmxDrhRNH0gLy3KRfDiF5OaIgfqz+xjWjV06dKhwVQmEgXzmd+3ldp1OI41ww9A36TRf8MKqvMrqTMyHyc8Yt//E6/+jr4yPWaSyBd78NViagNQVLGIr/Ut+Vw/EQzfZ32T205URydPXaGa0EUE4/CcPJy6t1U2SbRFpTDaoxpYNNg3pDtdZ2+a+Mx0CMt4FssxGslNEdoKt52bPvtrjwz1+LqP7fIwg7SFDvjTc2QFNln0ophGmbQ5DT78QF9XlvKian3DpZMS+uMngxfRZ2Vuqs/JHs6cHKFyq8YOXOE3fI3l1gTjJXY5vAuCdnrsDof2fMxAwmYpWU8izXbrsRJHQVY6LeDrPDfXyYvW6PM+AJsusSvt/gXha9bgOMz1W55TkHDZL/jXa9Gc8jdC2YXabBi+bHizr1a0DWRpjx5vQTmyYWy6XEErbupoWNRPzTIU0mxtDIqAgWeSBDmj9EibMsfyKPDeKsvAlxahTklSem1SmIcHOLnivZoOPZVk6n0szChZRw8Kt/q9O7hiUve51BxpnZRo2t4MTVRvBI5c8x3dMnJojEzs2rzSapDE2z/thI6twSmOMLUbIHT0gs1Rv8jlWNuCFQ/xNtyEjItdR9EdGhcGExcjKHT0cQDdN3Ysaf8Fa1gZf+EWNErXjXojh1l2nhGCFUWVti01QxvxIM5kmWasz793IJxuO38I0GYAsFwo1xjLUonMxY6xqBljkSrlPU7tbC5Xx7TVaHnX7iG5Y8bTUg4Uxobt/AG9J3X3dTbC8ea6UFUpFPbLsVkFed6FAjkXlV2oi7ECjCMPlZcySZTtJu8Qbb7M+ru7tcvNB6OnMvOTYZEwpu+2GvHvlM+6g9yMsYdlqrnQwAXyZL2SyxxXeaB+8W7P1m57dOJ0o9PSQeyl+Fljc3voEuGQcHMQ/Z/eg1iorZCK0Jk2YthXKE4OrJwlBZXJaZEVtcFTuuid8ag7Ogboqg6BvvPrt5mY77J7HrKlw8LDXWcNimaaS2QxIlP0iL959w19b2SWWRkprA9Y69ZDSgQDEBnoLiVeRlyVFQWosKrSQ76u2zrxpLXnL7QvT/w8R2Zv9OqNcrFiHKITW79MCqejCyxxjc6QT11mR6CCp8xOOw8nEwIEGdcGUdSw01Hq11zowJ4yW2rsrrnivLvzTMBZb4rsAQeULMRrKRvruGNpBu+XjPzWCl68+3CxaQZO4hdYNX2ow8WeuNC9fdAWCh66dhTosZIi/za1NHeEWaUsPg8vijDwUwgfQ9iVb1TAinQN4fm5CMND8SkGpsJbuLSxPHjBeAB0ixf4Ca4QSUZMLvjztielWJAJTm/zFLKXN7x4X+R4NUVB/WzSHzD9/ueCgbne59yyj8lWrQV/Ri/kp0SajiCHdIo/CBogHX/SrBIgUz1YP5z3hO+pKBGvwh2XMu9Yy6hJR+INVAkGbm2yxVP1uM+HpnlhgyDBjByEb36NQF2xHlzGf+Rb7U4hEecKIz71r/d+oq0Z/HMiAMmH4jxImDL5XGkqthQAlprHI92dflIzHEGTFDDRyJsisIjiIeiDx8Zwbrr4bOHCKktCAv2u4LngiCZP4XBvkU+trRL9LApxbmxt28wdW7Jdo9aHeffTClBB1Aq6gxfB8G/xMdxUwZE7i6/kdZJ1zKi7iys8o9oFYyWuLXllY6EXObyevYBU/z/TGsE69mFYrSqqYNM1fH74eFeyqmrRyeZxnXvO6tuMtUkVjr/I2IVv+pPomK3QkWSSNZ3Kfy4VAb0hL7grJFtBvvVmIceg+gMoX2S41rQY/nBA9dvMM+FMxXrt+542IaSSMdVaboyojbsumu6r4fiusJxlQEfi67NPYOeut7rjjq5YVobWJVTMf1kNSYD6EwfZ3bxZnlB+iaxGVaOctVzv8MBjYS3mzO/gDR8TMccUiUtZVUYnUShvVFHMS46k9mOTEEPERnV54eWViFxJAJG+sX2HpgFGEDMUWMGli6Jx8xyKz3mMbETBwmVoAWBlJEYQ/sAQKlv5PRS7S2f7xtEAMGCkQBhmVE1Trjlz//5j9dHa1wWsfU+x2f65iXIwJSxX4958+op62+QDRvAC5RIVRaEnL9yJngE5k/PtM0jF5xHyJxGZlgUAxSSazw9Mm9CnWj0ofTrRqcVrGfMBF46grWa7ZT7og4fdjW7WEvhDV7pGYWtdSOfyJHZ1WjhPcIvtmAt0H7G4K+3zV3N7xQ/r7+uDFNLaKcSaWkvhlcL2eWLNETYZ84HjFS+g+QGzZ4XL0yj/+LR/H7YOMH6JroU6Y3iEF15dTDHZy/6AnuOu8OqYF42ond0sKXXDtzlANaEa/QaLOlJQZ9KXIM/BZ8/vJckaWg0yVebysa/DXlXowmyTby2gxs6TGWcFIShOr87lLSYqmtwEnuifVkvFhID+B/mIyEb8eW241HHjQoe6m22W9Pvr2P9S1D5ltZ3harBd3z1fw5I486PjogcUru5fkiz3z2s763kxAe0ATE1Wn5/kgULJvzkyEn4MnXcv+ultygaMfADyfdLBbuJc/4F+FW4T6+SAxJCqA+/fw5tDydBTbgYk6rN+6XmIOTmJ/ybsAk920BlFHpn3KdRQ+CAgsE4wtpeKUXLTvnxbkOReoD8Cy+Q1QZpRNv93SbfoWfUCxt8exEKy+tdxDPYU5d8sulWQXZKz8EgqBU+S3t6MfmDxeiM73+YYZkmMkXOBwEHETbygoXTXpVcSK9J+OmWgkowkDV7vGq4voIbZVtOt4Nl5T4MDVmQ8iV8vrITgsnQiO8bcL31YpqOBx1LWODrIuW/eDyoo2O/PtontGSw4RJwYuYpJnivxiBlDPcMR46ijp/s3AFUevLu7mqvRGE0VKLeGlD9uiHl+iksDMm0M/h9eO5yMsyVmf037YzgHcfKgH0MyxsXw6CFnev3dMyJj8bZ75hrRnYuVVUlgkunraqyl4ROI0wOdHxN617OuqOlLver6HornAxKuCFTbmPtY7+rzVg5w/Yy2KN96CfqGjs7oMqPRX1T6eFsUjPE/Ft8fMSglpjDcOA158s6pue2/a6D53zDeI+okYJLTP//wie64yJVJw7jUGIQh0EW71FOobxSBsb0f5Qd+UJwhJLxBWxYEk27wdQxiKTAHF+PTmQz1PEIkA9mUPkfhsLfzOY6Sl9d5nqlUufLgCtB+z3p7kfYzA5PzaqmLEyFyJNk4kCZgRw4c3fMk4eooB/GEGfCgrqPkEQRQYgW2C+3WHc+lP6iYmSbRSiE+VXXEvOfbxbuEn+5zCeWXS+BYXr4QX8jbRtr3FX3M9oBOncb36L3vm3+2fj83M5xPSt9WnkrA5YKVwbS46l5z8Vjqn/33LDS3KzFNIpIqKka10eK8WJcVGIcLf51lFB8E+Yh3EApg/vzcK5S05C/j9H5589kE5H76MJS8E+hAc+y+7U3gPCk1j/YffMvrgkcTvTt4KDtONapmmQfmY36UiGGMkm3ydysjrFqtOioqUTwzSfG4CSa/0dRVzwJhwbunZpHWKGYj8ptoRQF9xWYgUVZXb59KVp/paPAMD9My0KaYZLQp5XnGG/InkAG13jQvTOX6sj0+lNagj0VkH+c/oKfRQMLp+uNL5Q97g1dAO9OVu7yXrj24g5PlEgmiHcJGfigMhaQJ52LU++3xsANDq+h9rya2Do278A652MWPrZOPpCb5VisbNtPupVJLXGkwW13dFUPPzaP3omv51fp4l1nbZGj/NEl3dERkM2YK7HOsJT6UxJBeoKAKWwg7bcMV6oyKUpTL6BtgfgG80XnLU30wGEwUY+ZYAXxag5KsftjYdnMo7AdVt2sFEtyOU5Sf+NX53XzNEpZVolwXgdt2Z+yItVlVMgNy0VzTo18wbL1G+9Ye8UyQepiTx+O1PpL1uVyaarS+Z7Eet+noZ3HKjygAF/VasSPWx2dDfy5UnHNkwZy0uLKHyl5tqsoS7dLiwn+Epywbi7wNuqhH75IRJ4M/Trp9ctew802/1RKtk1EOUx4yNQa+2iooW3eAP63slt7C4pfqx2hAst6Bv9CZf34oIW+BbA7DdXwHrlo1opnqYZ5CGyfkzCUL3KgE0LZVwQYaCW0A24qL8bpn5kq6X22JJXMuJlVsQFWwoIj2V3WjLeoQjSWPPYBschvPEjNlOabfIdyPyMKPFF1V5FARiPsZeUkHrt/pYRN6VUhVd1dL6Nk/wXFFCDMCdxDgiBqiEynHPYDWLOLWHHO4vwOyHkO88FevUmDFpKsVGESmvnA92MPl4YI+zgcrWSV6PJg/TR0d47T1K/J9r64npN9sb/OX6Nt4hqdlzM6JwneRUdxZrUQXR6OvIYHKmbhy5K4HMxA+CN11xFLnWTIm79ei/4xfPkqrqQ5MtrJRke9VxZAF0EOLV41ALXyIsYQF2QevDKlxVq0rlbbTdLT8nWDsuuWMbphAieYmjJj0R3IaoAkX9JwMeEbMaN0WtT8SQtQ5KhpRiyxmwNRtyLMK9xXwWgnRSRyXmIUMEoGzCf/2HKWIBT5PjefJ1qlH+P1/+gP7KqaiyTL7+XmEBTrJ0kIh567xBmC+8V4QC2xchOQqwbbU+ky3B4p6UuLCuRjs3MNPHkJp5uNcBEC2bZwspSebXz7F3ZgDa1iYDYvzMFvbFB1+FvXCmbHbxqQlNgq4YHvuC8yKF2XJffxZiX18X+/lRIiOMpBOK6s6wyiXwOv1Qk8lRhv6EAkcCWU8xOifWM9rxA2vM5kSGtnYufy24s5dGBapGz/DeYwM92PWiw2y2ooA5eWbWc88LdT9lQFD+kg+sL1pydhsXkume+jfzS9BOlSj66fzD99ZcEbYTDp8iWGBnlKYhBADE5LM9UcoaBegUJYDxSRB4B0O2Uev8kgYDWKvYgoHq4nTqzgSCL1pfywvopbxHXgCb3hH06IoI0FeiytbmTYwDwnhcOLyeKBX3QEn1q7HIhM3PsOzjTwvze4ig/+dvSlsBrmzaYyq/h6tC+g0jashaJ4aUAmlHnSCuKklIrIHddgspLWxWLF92dstWvQEGWwoKbltdN/0C1n95WZWyeDnIl+tMPHysAsFbE7bZUa/7VbTZAiKiSUmSgeLlvOupzuC9bFqK1NJ6ynITjLnE0bZk2WsTSCVyKgYmu9+2aX7bKheBBpC6KPjIHjE3Y2O0RNgHcmcwkB9Nu2vlJTv+zPNd+PseODLXP28fhwvHlGcjG5GPPMQ69TS0ysTun9qmtiwD0ZWSxO3Ogy6eS7sBZTvQKq77wOWNuzVFwKk2S+kbU+WmM7QmbfBvsTGGL+097Jtl1sFC3eJCiwZC3KNMGEwUwVkht1ledPUVUo+xWP5TxtHuq6Rq2wqr2eh7WUQ8fVZ34VDEBwVE8InY3FrzEY0JdpIQRUTH6QNK4Sukx5WGH+aBdFzpZeKIiPtfWxLkTBr+yk9JGlgp9uqzV0sbvhcXxNcbbImCoO6DPoWpRuTJEedf4cpuB7wqLkJX9UXgBJc1+CbXSyWLLlZjMLJcWozwvXD/dG/wcfygun58R7qtFaEH5aBWGZGvK0d67JMixDHV/GjPdjsT8wHQgBTDPrtCGueZFCpfAzl52xobiJB4Eh3N67f1oiiMDo8DAjULIXzvhkWmrl8TLIS/ZoR7frK0tgqGKC0C+93ib/neHAIFYeNSVNq0tBJf+jKFZdSxyE9wn3oNmIs/oy8G4FyFi+f7uHKQ2/gLhe59+Jg1NYdfsx/1QoSRK1Cr1cR1FsbaR2YB4hJu2OUlbaraHrKxgYaz7PESmwHfU6valxIY15r1k7hljtcEqqsUSYd0nDCytJd9DRdo84q59sTbxb6xQrkFAwRTnSYhx62R2+7KBHVxry4bUR7OEluHPZwPTmQO4WOEWMZtj4gMVPtAbFA4mwYUKqLmvlpbwSIV0aTlv7dgksMT4ish436y6xaBjB+ENGhxARQiI2zG32D0J0CeKEDB49YYwI7yuKpxL7JtQ9HMuGiyi2zBfN0h094gbZO8WRdscW20TniHuYpJfSETH/kZAPZucUJBvjWi+oSGmzsBOfqVy562FIiejr6WggCMm1DJOt30mBm4TalavXoBoVdogtG9WQWfyPcxfF1sx08FBVsJTNG4LQXiFN4jsyc7elcyFo2Q3jQxzxuwJLgF/oVo/QyYchS2JaGrHF2TUaVfPQFWVuyRhNQs4OyeSt2ptL3bavqKwrBOS0HNcaRcgalSmMHxcpdKIVociMukE+UO1D37ryagyXDzXgwesAp8rZmHlx7GWtuZKA6TDacLwXdTavL5E+OlaRWvnT47OE4nzEadn67rSxNQI1uOlo1lZ58X4g9sNl2D6wpgJ1h6ZUgdBjHCCgkA9zaXpg1x3axTSMJsWSfYldWNfl5p6mkj0iE8pX/hHc4qmWvaTwSmTlspAvCwjSsWv4sSauOrIPYb2XD9lE0FSnRUi28Aw/JTKbN0aIvliHYk8jugKLj5TEM6DD2uABZa4fm8gmx8eTwSyThrpbFCmhY3OyHvjyJDHvNZzspr5nQuVhMbLhg5hG8CWCKiJhHGuPssdhtN4hMytxs1KWYvIAx9PsVLLLyOZe8BpaAOCuk9ZhOYLUTsDRZzSoHBwyGhHccpCQXGbeWp9F+/4EyhclSjJLA3lta/cbZKEF4R2i11sxLThO+bwiQn3C3Xh97WmHqfR3sDaWJrJ6tn+6vBB72lZM+MLFqInrEr06vCkMiFe8en+k+otpdvNbB7tq2x+X1jpV9remPgkqU7UTw4iCOo23iPLhIfAKWFOAZ0wZX6h29PdRAzTaZ3T7hSj5taNBMUbwGfhKZS/Ms70gMbwhv7+iYGsuNxtHcm1oH/6L2IwF0hxPmg5Dn6NIpmCJmIVc8Z4bXCl/qgXj4IssbC1YNqzsXmA2f+o4AsVmX8nTSsZZDuMrIlMTKV7FInpxBrd3Hgmx5HzmDjS+rN5/rkXnJAMu4A5G/Imh6OhmM24XGAq/u3FFNZRBzRHi0tmaKcAKr+FKLoT9yBx8l1IH/1mOTK9OsiPD4Cq2/FisPheqrGKjHVUL2oUmJv61hVzKAYMmhHlpeyndFq8vkNhbWZtwi/0aEn744LEMxgDAIGjJ19c5m1GIWCvNgPkfn3YH4W5h+GYFSPpS+4e7Jq2y0QolKQEJvyP3qBMAyLEBW0C1GIT5esvzsG7lXfA2Y8UaKpGNu+/nZDrxtqQAldRwFSO+CGlm1csZrErfYUM/mR0fSZKHzB8Ek6vDXHmtv3/HehbhpoF+ACxGcGTUi0sMq9C98IBEy1KVZttO84ktRWP/K2mR1l6QdkQ63Y6RlsSCN5QSTSh4pBv6iqio1CawXtWjsbehj4G2egOJOw2sjo92SYqR0DuHHHDE/k9aCXbGuJ8i4J9yHXOcFxXyiGvTqP4CZJnD8HZuO8eyl07KqaEL+PhD/lb7TfN7HWHX/EOV/JsJQxrFaUiwGY7SbKOBEGI9inynqcfTc8/hKh6eZznhe3Z4FDImunuGB8IL98bY2RjPgJu+QXrDNk5s3G4oaJo4+hhPYCh60TIAjC0lauCh2J/nRzjqjm+ZnEWrLx72f5fA36tUk6IvwPYZQNR94pfCz+VFaGP5cBgzNBdjGZZGLVZfjzGTT1LfV6JsUhwrvCjW6nlZ0Wa+BPfX17KT9pPcq7O4TP0yxXd2LnAJbdzl9ZEo8X78wivRHs7iM6+qDIOhe0DRto+P2oAnuSVPZIyw30ZD2AMBssSG6WO4P899biu9fZA0PeFKH7bHOO+C0r4SPtK9UiWwNMLRoK8+GZIvdYQsT/knWJvJYzAEpmsnTuLX2RoO46dHflUt8CqUKPeuTrWDhX+y6uik+cU/+DVYCE5uIx7i296z0ajpkSo1paUWJF8qLrKF4ASWerOsnzdhC3kytd2I9QPxox73Xe4W0YBVgArUxoxWof4Tb6yN1BDMHUzG6LYun7oy1tShiK3bokDWJkHrdcihOxdWPhaV5TCFUxhIvLEzXCS1O6VT9sXj5U6124LFb2ATIN2uVm50D/jWTxfA7ywcWipRiSUY7BBRHRfduPmUtk4nr3PHTHYOYMD7TU0wmN3h4kuFYR4oGjWHYUszK1q37VWTQno7uyY0vWgGpvqp/tqJlwnkOKpU9YcVwiZ0mqPuHppVG9thDyjmyia/Fp6J/vnaOD50QckEofR6Bnu1rPLAtfRKvcUVy30SQQ2kv3wRinG/wbzH7CS2RrIaPPVUEyI/2qBnPxF2EiM5gmmvENNFG35BU7UTf78Brqba+mtxxSq7mHGxmhmrh80GhtiYFj7Skx3NFLp1psI60CaXgSFuBwpXVLilQmy6jC8alQgWowzBZ1IMeC2X3+AGG+75GI51YWLyuz5FbrI1CLOfqGtfXvmk1ZuVsaIY+pGxuq8NAqoCQdJaJdWM48uG6NuMEyMoPPS0tr3r91FYxMNmIc6FbT4UneCMQHNqPoBVPTt9n0Dhr3UBFz1bP3Q64kE+YrwiZ6F6YxB53MtQxfe7KLFd0AANkAFYudJC2nKBCz5qVxE4JALsdQm9Wa1a2VTtVu2bRUpcJ8SX2QcCWkImz2vY6Y5mar7xY9umIbbsi2TgXakyruF9so9wg7GPv14U4edouS2b+ahWex7a5nLsJVHwcxJ+aT5ZMojCW3PL+8PFgiGF/OZ4Gzu9z4jmAtNhdMbLOup6XPHiYWPVh3KwxlT3qNDFqdHNk/0LiOUTVmROlFfoZoMHBRXcJml596Q9KgWvNM3TuH98ffXvq+gBwyffTf1peqvkU7SGo1n6Gbl0aNeMKMpcVJyk5FdMKXMIcKccKZTH2JehWZZiszKfYZViO2FmK5iCjFIg5n0hBn7hH1djPT4kH1oCvw4yMsEVDKVVQCrNCj2ENIIW1psZ0eICzD9KnMendC/KhpGHuX45azDfaGqXiRQH6BPsiVHegWFjhBbogZQLIsOE7Ks8A9OUMuv2KpQ/c1jkRKmo2xKE44DJ7caUXan7zuuX9syCGlcuYrB1NDi57FHCCCwggAx73qPMbC47whkub9P3IEf3LmaDI6mojTdkKaR+1Xqcda7f0MoEy+YSEjbmAFeV95oVj5l9yfSKQMo1N1LC257sTRO2u9gzq1+UlrvYs5TOqqP8ocIlal48hixM2o8cy2zul03ZHi1p75E/zzEFfL1NoCu2mI/vaGkSU/HU6curCy+BKzG7AcRN9198MqDFkSXU1vK2e4Nryjnhp5K/EUp+RNl8JmgCzhy5kDLPnQtVB9699qLZ/KpD3FFp0ML4pEJE1AAjGwt2mwnsHsymghlK0/OyWNizq1VdA7D/UceDD0KPLQlL+B2sW32eJByzU5u5dJ1fa1i0ejEP/kDYJTIW+cuEJIH085uh9cV/k7OOghkwph5H6G9xaqvYEaZS1SJxY3D2B7P3KIqjalZ3FRL9eUyDaTf+1kAt5Yyc/LR4RYhTSIWXB+OcaP26BCyCCVl34GU746BtYrPQPgJZMc75xRuC2klEmLLtZhRrHadV0zkJslWMPrA2pFoTDpgGc61xBAaMtAGVeoBeEwNOCqK/hugzWf+9CQIe5vpW6yFWA/JB1lUhCVOOPlDGXW7g2OlFN21FBj0ZeT9HMNlIA4A/izimNPTMFv5H65M/M4Rlqu/kLAeSPWMDjfy8G6+Mqx8vU5liV7vMzXUQYuhDl2RiArCDTdVc9ViG/z2RtZqda4odOA4FrezP0cTAFm2TW1PODEKx29TuzL8jxyPXCeI4lRDTvHKkk+9RrfLY0mJ7+kWUb8qyp6h+pJdNx8mHQePNMngEr3/L1+e1yZ7K0zAiG6Fu31GeTaLIN7xdaiLofzxdGSB4gt2HBeYHhUSkPTQNY4yDihtbHcLvf8ou1l17Dx2R5GwHMtUaOO4xfjCQKJku2yhlQJZa2AW37wKIHYtBkpwyoFEZJNu2xwKI/TCWDqd84yYdqh/OS2cGla5akoKrCvkcTWc98f6nuJ1roPj/6dGk48/1LDqZ3EaHDdZDKLzcNpHeWcHBCVItJqVKsvR7JmQsZ5PF1K1mG5xDkO5JyX3MNBsCtUE4rqsXjSXHHBAD8obbOgQ6pHFCNZYF9Mqw+hT1MxoHqJK3PA3+pZxjNS+53bOW3kc+AEoe/YgkVRtFJjqwHVyHKEXb3UDQiJMWb7ujcGVHYXZTWpcFd9jkH8XQMoXzjbfytl5MoTNrgwKjVSf5GKTZsllhXTeeuYVohZs7bUM84/ZzZCAwUvpZTKvRL50jLWJna+E4Zl4mucv3LS7l4bW9iAR2m9Vm0H4kON4ABL+nLQ2bBy5xlR88sZ2fmLacTy7WcruO7/YiYEhZJNhNvsZA0b6pOZmxLBNoLqqM+Dwj6UmFQXXamd8NTqJTo11vGBGa/qaAByEUn+Uzjiwe1VK9dBlNhZMPOa0P7fc7YjotquzxHgcHjnYP8Pfds0tAM8Otcly4ft9OYTlQjkRUg0H8h3op+/0js3sc+v8E6//kpl0LKkVUqxgvX9VbJXpdFU6knJjuHIwvuVHW1l22ZE8BDTGCs8sNFznABUM7p3rrM64VygWqFYfCQBYzcjtC21E7/t9rH66woOfwdRebeYbq21l47GzPtfD9IK3Ik6yCMfnjdxI+M0pUsvwvuljlof/67nQKsoN9WuZHIwUU0312X7UCN/HxoTzeerO1xNLemcCyft3xSDtaMJz+2AQ4nYMgUH6WlO1dHKd935hFcxeovDvWwG9ySRe1CVL07XAYXnYON732pJO4qvPt4nwlzjW6WHTX4xw+jda6GqIO/qjDi5zlULCZeaYp9XJtUB8pm2vAb41QlM6aimAA/OdQnyS1DZ8hbgqJg3KznDRdh/DQxe8JCy+W/KJv8Mb2sgklTHGA62Od8uF8eHOJA6wSPLMdy8tBAwfIqCAZZcestfQmgy8RP/hAhq4ecfxfGqlFm7vIpnE0A05xkYE/Sq2vANCRzxwx+cFvJ6SAt8yiA/KNIbBmtEUxm0G8vEm67sd6i8cTzHmVyIs8aZQJDYA/NjiWigU8EoHCbtQbc7GZanUbQzzkd49CakspM/RKXO2JWY3d2AydosirRV7PdrSzxr1w4THiEVVyDEinHVH456yaxSJ8EkXZmi92hUh4F6Bjl1LUNpjgEicOoHzNONnwvRpVx6VzTlbZFRiR8I563QEBTpP9q2lAVZpEcXDv28pGz40Pl4K039JhqvFP2l5+HBb2eKHxlb+Ok3XZm8ZfnF7vATI4c8Wz+eQBhT+wUqoVtaLeoOq8vBUPA9AUHzGviKcWmfUxI601l6UXbdKHXdymdoy4zO3cr9i/elS1F/ZDtdIWpW5RpgPYmAC56abZiO29IHWygqCzLksYylopRlgmlqqpsJhhil64v8b+wt2r+cujMtSIvAhd7GwO+ogp+1by/+54DSfQ9yWIJLqv9SbfsuOBa+GCg3HNz5PCmDdOS4lDY7pyuwNUouNB6Ez5/C6+KX2qks7ZW6/0zcjPAqpbfegRoQFM2Az5q2YEGyFvJkbbE8/SN6deuKPJuTLXazkUcvCPO+LWMqr09rIjqhnNHqxbGjT8o2ErSOTTHD6IJjFLyPuSiLLNtzo0sdqcz2Osp5kQMjbrqRWBl1T165NKyTXO46gp7KcdTa4HvDqqvWT1UIbCcdM+C1sSsSpDlrNd14yIzly9vZd3a6QkZAxMkq1buJwOWgCk46fn1mMrchzE+G0eFaB/fKE8HPrj16C78XgFk2mW5Vlu/k7S9RlKk844iwVN8n5KyGQQmAg/ge0CNp7/A+HD6rTuXW41xBypokGAb3BVr0PQ564kKGfEbOMRLHaZNF+YVlG74ttyuUoMB79DBs/qLVl0tNfZlsFl9/bO3P50VhfdPMD0lrhsJMQ4zkFo1cbwSAkl4LjAqFRKfKW4ELVp8vbfBbR8FfiC890AYcS1HRtCPQgiBmMf982LiOwJh6J2QSSq4MaVt8YdoWPaK+W5ngYTLh2H5Zu3LliT+fzBQetFggRHRpOL8Qebo24iUFwvDA1TdCt0sKVr0rgEVVNWE5J1DTI93gtNJcl+P3bji6+taZAhWH5XisBtLLULqfZvd5LJOLeZiLFHWtQuawUOy8WZvl8u2s97ZOSUQ92gVZA0wxI6sWEF7ubery2QfoyH9QY8y6bx6fg0skzYBK2pUeKOWlR7THarawJSDryZUS5cMwaI9a8pGvzb/VxyMBdeWzti7s2BOB1PZO26zUQBif8NAoHcsuVeFg18QQTrWgo3kjLPH8b1dbY5bqgEM3deTSqoQFOv101zeAdqRL27B8VteZ28Tm0T4WsHqeuup+NVywE9tZAg0/RKv9OfDrA146uLh0z7mFPsLLfgwCv3/YLLX8J7/Dy4eRWkq4eQQD/U5mwy63QmikBCsrF25PC+SNfQ3DsdxuDGoa8ZyEZBzwlZMyM+JRVACCNy+ciAOQ5ERFb+SfEPs/e7tERACoMQbzBF2sXtEY8recMGSKLJ+RTUg0kl9Vnf2vqX7rp4P5+eOhpSwiteU2Q7RZuN5ohHis3Nw0pZtCi7xIpZj1HTkWHRyVlpEtQinCcSqz5wLrpDU0rBG5st0v+Krm7e7lfPjYCePSAFUjaB164IfHzpDP44Q5CGmy78VZOr0fFbl0fLI5MQFRBzK0oBvoh3svOLtDBffPn9dAAgFMqwa4U+Z2a1zQ9mlOsOQNo2E33fzvMtz7I4qN095fBM+N14jcZ4aJ/I2FyVBup5XvkgWm5dwc9Ni97Jul+TuPIexY7PAQj1iS8NCSzUBeUr/3SNlwQO0FdLjOsTxMqGm7yZHepJZTP7bJ5nQQt9f2dxKI2cT0LmUiqQ+bsrQqNZjH61OhbYpTa1TfbgraLiT5+Bl0/pWbAUtebnFJe4DfFecze+vxP44xYhufBLnQYTvd+nn0u7MCNhambFG6bUytwFpjMIK5PzR7Zuse7i9BtBB75eojZD2plnSP9JS4bxvBhLWwpxR79M6bVPIOmW8McfzwhNeECm+3jDWASf0ipsKOZMEaigJvMFoG+iUpjKF9gWO3ILZxGX/rBRSMjIKCpaSx2z3I3uG7PBGTwk7gLAbCacpdVSx9DL6mWGcXh0ECIFK6i7wxNdCfn6z2+hYCydR8xPSBLYkgSW5/Yhlu/vwp+Hufyywf0DSemANrB92cUg6k4h3YP5ioXHSizVb38Egln8u30uj+2hhUFzarRz9Z/IETZyL1Va48xkLuDUg57dgWmeqYXqXilcNv/KC+kw8RrayQLWR2utA9DLlkvYL4hX5ZbCcZdRRWjwFu6VFArq3XPsjFgqMU+XzOkQ1I1AUnaqR5+uNuxDJvKhO+x+KmGjyO7UYAk7VB3xTtrGp4eI8iWc502JHAA0r/MSlId+Zvb6lXuhYadZJaxbLXbgJxQb/3DA5nMMeX+YnTFLQ8KdBMS9tZ8douVOLhs5sLazZ0co1wSUQ18HvSkMCFMF/DN/u9H/mu8vtGVJjfU7EW/jCicQ1H4ci5JLBubD+zlK8cDYFWFfDV7MztsEyXNd62z5KJ5MDDCTMvGx4FnmfnLaXOWzycvXWinVAl83ADuQjRldOJLX2w+P16gj9gnhkWbJYo6PrTN8Oxt4WfuwmROD3uxjJsaG1/6JRwlMruc3ew979cI3cgYb3N0Odh2zKU12oRjP0piKHgFY10/HvJaU8kr/FVhhWvWKG0/Kd2c2bYKJ4NJApg/CyTb5v2e8T8k5YA/4Epbh1+kzLgk7izY2O7PX3vvM1U45bawdv02Y4npUkimQ4XaBsO38ui4TFCH5DOrgt9vOrQENOJYjX219Pnj4qhf6ge1f+Bb4azMrJ6XbgVrD49AM728UINK8wDmdZqDWiXh7g7QM5CyC+ZW00cprlCJZNnOs36d6xEfzncKuvieOp5KNaxTUWLXneShMVDuYBJNICtoQVFX3Bxo3Yt4A5SvcLw3E0cCEPTS1bjfLLLhbkBMuiHFPHju7itN1iLMNXXKBiUkslCjPFD7s03UpWrCl6PBJbuhXvNmkAhloWXMye+/meUODwGq+Q9OC099Ye1HbzKPEiLozJTd6sWmCy1l2y6HuYy86iC1z1X8A/ZS+hs+SBxaN6mhCOVYoecymk5hp3ufVjTWDraGItU8rn8I/swenAixm2XHuziYw9oOfVOABuVUHMTBf5FCoZox7Oml/+zzCCPkjNM20/PP3bwA3334Ly2rh7C3czUopB8HDU+c86MzjlJrJZr/mVjMLsOKxRMMsvHoL11DROUd44q+vlwpnU8ImQjXkFEzBfYB6pmOqJZHJEdW8Br/I6/Gg61njS5SxVmXbSIuuiCBLJ1prN/13Lk/LzmbKnpIfXB1kA92/tRLeYnooCki5z5qWneqZ6lv55tkYiA0cmsbDi0FNXW/M1exsKQEU30TfVyLuUnfEwnIxR4GFv4JOuqhCrL2KrJA43ESPNPekU3gTrfyER5dmzzAsZcaIpL0iU5vnyvykPYa3IT4rjW17EOG5Eb9vxtg4ricmuItWXPY0GuYlyP4CT0PlQWj7iw/trs6rw5kiuUZgSlD3Iyxqbunp3OxhQbtaRFb0wA1wHdeyJchQKVnalNrhmMKLtgJH4mL6y988oi9Z4cfMBrXZCYy7uoMKBJLoilhN8fxr+YHmhj2Dg3t6m1QSMEZYk7JD+2wNlOkTdMlVbQeX/WDj9WMVGk4bdWuEuhkshKzLGVv5hhX+kpq1dIpwur+C6z7lmqXuSvb5zEy169eOFnPoDsSgAKIA0c4XvkQyFQ5eyocsFzrvr2KJTB2M07YZKfWX30zXFXgAQQJufADduGVF/GlmJBYVBg3sAUR1Af1p7pIkNug6TRgdRA7oQ1fpOHVVYaYNOSj4Fp4gPwhtAEzNdht3qKBCjmIdQAv6Efli9XN+CpFBpdIPoXK5VrXTOLfVzKJcnoy+2r6Rb0xRYs4seCOsjQsRIYfxuL8s3+bt2k5YhD+gxIOBBQnc3vwvCQ5CXdA2ylssQTPk7fP/NlZJ+HPhULazukyw0ge0WjU3h7Re8vQSKzzbunz1fjMJwxi7oM2UgltY4vMeLJDVdp0VrNEAFdnmklefposc/sqN27cimkR5Tj9cp7jxZFuqJNO1SoYGiRsIMpDOkCMSqsFLNzMZoKigUvnByjzFtUGonKeuCx30fUs/6IUMi3WXKiNFZpwNNf0SEglQNXJYWlUnl/MB/hY5p0P7u/ynP1i68wuUU470Zyriv7+y8O21De/inzUxEneDUP+gSYUMcgkU8UMOP+04GcH0wRd2ur4M2H5/5KnUhf02J2Ti0jbcmPeCF9fTfTxlwjH7cWmGGsbhqm+W9HQ0SPcCL3SUZgFKxd9EaDrWXXRMcK+HnJPj25+tFRJ+McBxcuLL1eaBINjXtYXXbldRRmiuI+nWYpJud3b3Py1Ov6SRhf7sDUTeYkq6yCcgcW4iMcEiyq+Ja5s2kXtwdWp7iybSXR+U6LO6cIHLkXUIhJ16gV2MrYgSAzEicTHQKEGeU3tOX74Vy4AAWj0TuLpI4+EOZ3eQOqjyPorfqjFf+iy0dPYB73X8THWcpcDEZH9IrwsOY7fbt1ujTglCDOmit5eBNk2qEGhYF2srS5fT/dUlOt5sExfGFzA6GaJwBWBa4GUgNHTFIzQLRzR5WpTf3oaHOqYL4/E4wAXRCS2DvlKRx3VY+WyE7E1U4CMT3Q7DsON0zqA2Qj+Sdoq1/bWezRrgo2RVSJWdiRLFekwnCq0TtwF9Auwx6Y67OgXpZtDSk0C633PSoXjZkqjmqnAJGYTst24HaPltla4BM7NH54kaxb9dSEErcRt4nQMhlzCJohBFqxZMnCRuFIwk7OTEmIR/LkAbDWBk5aUnkGXMHXRX+1BL/m2ZeFLSvL0zFXJIK6d9oKbAdElffNJVT820WAJ5lAtnqCsEQIyDyraCTo4UYFGqpnYVa9ogngLY4pGrTWtz45moNZqCbHtQzUG2DcZFPlQfrDveS0EnQCuoyrAGK5TKE3FCjXkkEYCULrMZ5O0NRP9JQss8Yy3FLzqWsLiN8WAJe4iinR5l10eiHLgAgQxxpusEw4Zea5JXCRxlkyhU48P0ZyPb386scgWIR2GueVCTJyNnOHMTSYYHV1KCUo0+9PPErJ2P92AUx+d8oPYvTIVKmgpboiI+AmF2Ia5sd5XsZvbiTSSH1d2y9ZZiPLr0Jz/tQSevk3MfhAzWiEUPkKs0l+CYEd7RfQTIWcf944UEYZC7nZQIoB7PU9W8zx/fgXpasKOSJF3xeOzcMvj4FqlrAXtMIGT39kkXd+X6kGBCn8v6sr1BSRyQRLishNID3K7IQJaceQ5WGnelqpN28KyN4I8ESYLYNp0s7ge85m5GiYQgDXIUtOJicidPhp/VlVUumq8zzSspNIvWV4FQ4Cle+BO694yRzSyU7OgUAuQDcFA8AFpyliJPgDKgoiJVRtdmiMVKxsjPmrnXywDshfhwHP19WJsrE/p/IIv84+1RtfhGyaetjKI8E5hDYTrC2DejF4Hqz9kwhFKSWwD5u014WBC5YAS5DoYE8DHIZaYWxu1bC/oczdWP03SeajZ13NxkbOKnSL+SQUYhcXtgwZkwRhSPyOv8ERMQKPqqvUHJYwPitHtyZSHikPNYuQ9WsS1h21bLSpsx0uxZRisV/CSMIcsgOo6NtWmwj/BSmaKgXDd6ZHUZwJFWakfMiSL69Pohu+tAUfPYNSAxlKgVt+KVuu4HtFuEWjyCcH3LD3b3vAoVJDIA6zrNXneQZ555oPVFH4XETXbYvGy8y+Dn7Tf3X3gKZmboU0KimHSdMVtaggKFdI2BLhVsQUxX+uqCbXcLLnikUc//Dj62VM6GdPMhPfTg+DRsc3JeQ4HEiyCMVb/V5sw+gkV4H40/2ACN+ANzggoWe5jiEaTf5jNNoObMQi3HNYB7NwsUUbGaZSqYvb5MhO/IF1FiC5IBsgxhZ4Eu9dHDP3L/EpqACN3Zq6hB9KCtIBMv/zdGiBL0fEGx56Lkfa2RzuTzIz8x/krjXmJg0MKz3LikawS8SOVwc2rOvVuGKrA6K7ZOEm+BncTcgM9uZwp1pdcnL4ehvIeswdeDuvdd8PPaSSWLpPgNQ5iVVxY73qXbpgwW/o6XPs6cMHZKM2NopZv05o/eUv9woqvSdgLkddXtoKqssQehE2FkMpEL3tTtnp+qE2Gfd7rZyPJ4bND0hZSBYyB55rut9G/ykd2ThomWAOdeiTxLUJ6MJ5tCrxq39iCGx44OQGwl7i0qLaMwfnU2+q35PSRpgGisvEsrtn43IKu8BDan4nExFbP6cw8ITJWzbbeb6UvJElCULPExQNuV0aaYl/TTVz1NzY2cnQLU176FYwATT0E+SXM0FIyCWhhifK5ODufKs49PXpGa8DiaHciefjl01YU8YcfTMuW0wFZWJFkwvdZzGRdhIWo1NgXK6vWMMhkIdKGpPatkpMoE/XFyPPmrMJNy0il5HESUFRkrro7yga6EBwu1KeJEkkYrSB9uSl3zmzc68byuZY4sWpludc7LaMr12xeNxg3mpRXZQTh7ws2TVXe/lStbizkOaDDvRwO8mWnKz26emT5SRjoDyHCNiHzVSYHCTrftzxbgc99bjwEAHga26xDpUTR+cJZUMyfGRJRW01l044Pwe5omXjrHXQJmnxS/Lo4RTP42ZnZn7Zw0D1h/iGawTALsjlclD+7RBn6Fipf0dugT/MZnT/Oowq3z/5wEEgx10yxb0eng0PTjv0oYfMQ0jtK008LlVlRmv4pjCPhk+J8OMCvS1F8qGdWAW30S+Xo3btGymtkvgHfalQL9G04J+tkMAmIVkiWuARyVujvLXkDfhPQdo2wxHXxXaa4TpZdVThk3PA/zTNh50+N6AIjTZB6E5FabC2XrDisc2eICWI36MrMTZCCsoafaaFIxlZdWi1w7g56jcTDinB2pNvYkqaDF6W5+q2V4gbcXJF8czdWRijubKjYZopMuNgxuWA/3/m3sBqYoGC5ZXmYpruhDBL9T2x1XtqehD99IubHWURe4M699eUeBLmxJ3IsRMum4QSNA4DWoSHWjmCI6cDxHeFYs/C2TYd1jjq/oQDJBaLeXPlQvaoHo1fL/Z1nA+Z3izjm2Pjazv3rfnrsBeRnqsxD7Dz/EM3ZZqwJNFAuvhskM2TTnea2OrRiiRkpPXlnqaJgAjeSbwxlLI0vT5cbGkFyfDYwZIz3lv0yXsnGHvOtENSdmvdFXiqbmP3ueA4FfC/WSaT8zxQp9euU0B4kkwJCRsnH38JQZox9NGKXZQzc6WAVHZhtiDNDJCOcH73pjE17nl5J6DrHSwZv708Y9RJtozsMwlI4c1N+GnvSHfLy3ijmitIVqzgoXrxuOdLovfEZJzVK9vNEzejF9jFreRAIxiy0jnAuqiYjm0z8dnuH7/VjpXunw7+a/vuPfDkXME72gRGDMV6W49UoMPhEJJ8U85P69VlsIBvDZwbiGklbggqupaEba/gjJXIdcIwwe4dJIdy34tu9HvUAxQjFI0nnJqJ6sxfcfnRSA/OfkzFa9S80KOfCrmKIKoTxf8GM5zfDoS4AIcLnPHxmVO1K2tRylYGbq+Xhq3ESeSTxC7QPjI6ZajqSU0yfPpXmqOnSqIz2vwMx+8BinGqvLgkzNrJ/ZkT5RZOtWoukMLttGD6yYB9ZIyscx7k54ZapEPcU1W5l3lAtlGFcKm/6U2gNQImwJROVRZknT/AHAA9yDbDLPx7c6AZGscJzSt1ovj6mW1bxaaFjBUA7I9KcMMgAGsVJUJR3QEFgGBNfaQaLuO49GDVrSXC1EIr763xqjNuGNRWETs3jO0V79QFy6V1ikxJX2c6HrT03KQtT4Bvmlk8Q1a/9qp6pSdQpzem66f5qsXnuCmPrC4wJQkOwKq9RSM/cNsfVqsTw27EdRL5QV9cYVqJ8IFDPsYLTv9jLW5rbhqUQ0fXaCnAgz9DsoqvxPDcf0vdO9TK8FGvYy4bIMpnoEwcecDLWQDhOBGzIyJoWCnkJ7+18N2kZTNlW0YK6jSzQjE6Es2o4ekF+ErHRc7fssZ1rJXhQtT3IuhcrJAG3R7v/jryPDlxHjlF8En6zt2zlXXqklErCKxhkpkLV8wWyGeb7juCk2zSUKrnnvM4glWy1qRrLErwBVcptNZbXqqN/pjYY8MuIjdR+S/8nUwtb5is7JP/YD/VvOp1wamjpI4+WuqGVLMvxlNHS7RcOi7XXCdwyYYR+3xEQrS+F1C1J7/YaLSYdE3U8B+B738F3+qMhxCEUVePAOSPX1P3qOSRqbEjxq79WyKUiBBzAm/PZm9CWXAMwZMdpCamMBJaMRLnSZI5eMiQhtP0czhRjtVtqi+MDU0z83VhBrOoWhxHSP+2NupcdfIkPwl4VFonieqO7PnR7N5aqcBeV+GB9F97+ZfcyqUu9jQqwqJUi02ugFIYgaaAoZ9jAaMGpQhMqUJqLH2AHA/hsFarieNy83rZL5chdahDZ+ev1XRDbTpnVEXeeMesl39+cEX9fz1BeyfzcRcJbRVVk5k2+QNbX+thCUiJE9cq6Z/jlQ5aIRjw0TjQcJncOa/pWHpf+0+xL/gOdihesX39MA7blewUuACJRmatUmvw9H+PwdJZQDq+j1gde1grspoh3Ox4Up/9Jlx4T84p2p7GrrZ+ya+AB9CKrNv88QHQh3hL0LZx564qQB/Mek4Vb4xm2hPjvXAUXkzdx5BoomPAzjD5RZXVvdA60xd96fbF4+RgcuiixXHBFQhouulazmgfgYjDzbU97o9J+oAIndQKPFgNtBueNRqX3wTVOn2voGhPoKLcsF8bi6cZBojbOB12LfSacHp+Al4n70MqaG3QYjLKHXDnpfB4t7SETrjWOZKjHQfviAF0VPY4Wyn/FnD1659rWtoKG/TXB9nWYzX08Y86f4SCN/+iaA9frxw3xTAHsWQrppVl5HHXkqWMSw7CHgKW9hBbU3FZhWoIUHH3/UIm5FtE0FYd2QO3ob4ZOIjmnPdkIklShw/1aZHui9c9ODHYwXpuOU1htRbYDbmsSDt+vQq+BG6aw52Nuet5Hk7m54PLM5f42Qg3djkoswfI6omQJoJs9pAw9Rc8hG3F2ti4At4bIQOW/piu1phDXsapozAhnw1O6keu8lrXeb/Y6knemBGeVF6TZv7e9DpPb1xgbBQpLIy6+rfb4t5jv1ROHgb9Y4R8IMH0IlXjKR/NxoDCgbPshmbio5byrUjWz274DtXC3Htc0iUPrtoumzcYllAG15bjr9ErZCIKjPSHzuy79zwC88Rk05DI4C6iz9EOoBn2ioIet2A4F9naKfLXdGj5CZN6J5SqSK73h66fdu56kYwsqGbpuk+pzG2qk7eZMD5kuqeLSNumXqtrECGABAMOP+o0rNvmZ1yOD1g/VlIBaFnZZYsXPc//elFoZb9aybnDIm5wS41XLMMS97mNuRdcRKL55/u340PKtiCYHP9WOT7sYy0SP5Lq5o8G9bCg9DZlZK2nMgiLjI9CHl9K8/GjOKVVxRgZ6GzI5AOEIWov14pYI5mRPFNs61iS71NhoSMoNwXCQO2+qTnCwxMLxSn08B/+tFh2Hms0CUDscaXBhk4B5z2+J58fUpheBeUUyYW4aOS8nz4Q0VOMWOHQjRtViDcXpvZ1D9EsqIjg1eoPZ6hX7K5eIHB8cjzDJu4r20pVfAlAzrbx/6IPFDjOTUyo8uVYroTNJOSeZjM22BCP5UeoLWx44NBXorLQuy2mMQg5Sdi8fXCiAggTxExk1olU9QYC+bog5CzcOxx/JqtMhMhVxoHWz7UsGfFWpMB91D6MCtGWO1UAiXd8ymeNKBDfGOgjDmbF6kWFikYGUf5+bbDQFjrPVBP9OH32tPy1NyH3RQypw0GxPblzUDrfsAC7Te76PcSBSGm7muBiRKKH96kkwujSv4YIq89/Rr6GYMHIfwpCpB/J2fl64Gg1JmpUDhyjnftfGQ+v5rzZJHYgXakSnkPE6pLDuLVcM22B3ZoxalNP0wtTUm1EVuhJLlBekDXV0t5UcX181Jf2FsNn9Q/PV1zar9DvlNdzpaD6k8E3sDZ2/hWXbF4O/ZnDFz6FiW1FXfV0TzzhOmOE6VIE4Yh8qHty1eNUMyPXurHwqUSZO9Ts7spbODOWI3pJCuKRNyI3jLhPA50PacCKCpRJTMvf2UijNJP8FHp7UcWMURNy4OCc+CrmC8Y22c6KK6sQSN5oj4J5BDaRpZHJZogYMxMBkVBC0fQrjLuRf9SwpTuvHcSdEK0wtkjUNJd4IA7LnvPnabC06EBWxkwDZU714V0k1hWBHjyBhRmfO++FoigPXvZ3SaiCT79Xc7reRaBS0UG119Y9z7yYR3JInuZIV5tdIIqtspMBlvrd4JSXC0l8UQ9FdrPQbAm3osIvQnwlqScR3DXs2lDdgcw4acZdo+8zYwpsm91dF6R0A+JN/HwoEWSmdONCD5K0WhcxrUzsS5sR7qKXypAC8s119JRAp6bfe2AZSdFPK5BS4WUWPyiyNLebZPLAg9qH0JkuBV4UutDBy1V7pGigjOSVX9Co9Rr/NOOC1WSohyekFnoNYaT/XM/YwjhNgfuwubh87H5X2bBXikZLQzSNjXz/0wwGF6/6qts4y1P5mM6W9jAsyrZRUokUwke5ZX0cXt1qAh+dUUwTP1WNNhrWhqLh8npQJoBR02srsJMWu/hLcg0Ixfgr8EK2pLStlYdMBzqXc+J5Jf2H/LJFt6uixMOProy31i+Zc1TzpeRtJ27x2L3fGIAoC2KaQZk4ivZwZ+Gu3ajCb1n6mPcHGCHIlJBFsyFGs+f73RFo6prCddJFPKk7eF0ILCrMnb1Hkpf1NqpiWLXMBbtdDLVVZWzIAzUbvFA7APoMAtnPTVGkfNr4u91NITaiXu2CrXxtlxTy/FCMi6n+d0C2g2JrO0MLmAqxQP/SHiE3SCvo6EnJf6cZO1SPAWudaHwMS6nKZmRbGQMcJQsi4Yp23wIPeHU22KBzMc422qULNPO9G54PNUg0XgGOdLWZD8r8eWlANm4MMPZH8baqsLWBrJBZUUwgjeouvvb9Y/fzm917guVvcDKLPdvIde49MiozpRqMFgQoZ/mCY2ndP7APKf1iMQvGkuj+YGCsQVAwvJ2oTarcNxfGglazjYsPHghJLst5NlgSUzMGnmTD8punhbGW6IycamyAHojlFbBXONmt4AmpH9u4GHeXoogx3NztHRjd+tcwjHejlZT/K4nXDCHUxIXkGyIr9eQ4/hILY359e4PTfE0+btlzsdWugC2q7wA6r3pzuL3SixBaBLDGDcTNEIobYCwXwPitOC5Sh/MYGnA3D34hzEuQCAAjt/jstGhzQWBzMcFKDOoLlhGj24qYwOmd5AQF3uQP1pUzyiM+FArOJcMb6gv09dOnY+RKnRHpYCpGEBG0FA24RRb8o2G3axq7lBe8Zq/UTc1DfwreltYeH8FGvR28X9DNHE7K+Ps+gwEXZ+sEcKY7qDtofGmcUqe3pWIjlGEdHNZt4EnR4YA0dV2FxIqOec5wpi7+uw8ot8Wb58avh1/lOybubwqP9qsQOALLbmfzH+Gsl2dsn5EL4uQPtyzxfCOK2SVbZ/nrg2WjfYWALeU8pY4wKnERGSxSBxGDJsw/nDugGrpvSHrVqAljFVu8EEE6KWPFbEONM+LGUY9xrOfzn5xhIwX93b/sLuRkL7cBTT+djR9Kyz30J+jlrBDqhTFC2NlL4a0Svt4almoY9JZBAVqhl4hRaRKfi/llR0zSdoOwSsT8qxWw/toTICRfn0BD8IhCvcE8StIz85RIATkMUY0RECx/aQE37bkQ4BOih1SW6vR1kWaYSTMAFZZYcZQQrS/2o4nE2MCetQSG5C6QskS6dfA4KiYfmkr8oeCJ31YOdNh/O/m5R9fD+4RBHt8nIuZHElDuiKtqxEjZP6bTRI97kboN0qDWCg6fRxpWa6D5eYR24mV1rThs8gb2LmotjGpUs7Db2/jNLPQ4LGkUNvdOfC7cHmZd0IM7AzggbwLlMzPdtc5p5F7xUM9HLIHq+xGvnA+B3yR4xAx2A7b+2V9jnlMfkaxXsViweHI3fQpZak10odFfxI49YJ/3DQZnbi5ODeZsVBRtDOumddcB0p3Tgs5FofyrXKe/0hv2XE8sIeL6l+aTp8PVF/gSdWe9/9roVbAWkiFW7mqd5v36X8rEaYPC/XjtQIwloUtPe/EKy6tcePkhI+6aYWr8WG/EcRLMjqR81LFwqbFluEyNSEKlvrJWQ0jIMpwS3U2ajLR/oV2G4iq9hIdZk7EH97pxBS5oxs+OLbq5QuIht18GI35YfYfBE59aInXYaTywl9REbIXCYamOZU91s/OkNYdJ6oFDZot8WylfhWp9etHYX6jE8hWiPxjqXfC/6WShMRKvCJ+0noIIHp9HkXlPhZq82SUODYFiWQDy8tFT71wK3wfQlXbzRGLQQcE6l0gVdoCcDk2AjEjtp2FUoQaMfrwyAiQWh9vdjke6GsIx/2rg76uKAzG9GcTBd0O5Ha6MsaMnCSF8goX6d1QwxK+yNq+0rSYkUD+G5EKbnCoUKERaW2slXYnEFp83d1TBFBfbHaB5JRi4/ge2Ji85zg/kU3/xg6hkHNZ644Zfcf8szqvVK0JPfR+7sRGAHMO1thrR2SMpG1csVrR2I0gJ3lfMOnAjs79igHBDg5s2FbPIWCUo+Cv3OD6VFjvTsewFvX2yml8rct9DF+8LVn1BojceW6NYfmBNSNrHFvPA+o9UrHkrGCMEjO99zn14RaWQPqQbggMV3d9Nv3wzjvEXW3+TjLIw8KW2veSzoAg2Lael6l6a+z5tt1crk18D9DP1i4d9YzTmels67O0cnyN9tnveSYSuYPtf3WiNcTUZwXZfs1VL5RQ8QMMrpXukNupqBZrdDJQdswQpLDEsKTnkooX7MPVZSNNFyj8Iq8o/N+D7oQEnE0R+sRcW/V3K0g7BkjafVXBOlMn7Q534rPvmkeVw4ZxKAMTqGJgU/TbIUW53O4T5IVZxZ4Jp5YN/X7te/lNd17lAvFD6EMhHXPjcGF6Y5N2I92u6wO15tGbXkbhCyMVK1EDswxsEgt4T2nyYSDvqsFAGOaRPWzgqiPUZd0MmcIja9Ax6L4KUqsyRI4D9PxYxrwOoJDGa0PXZ7Opx5HK8bw4xPgbk5EyTxsJMpbxbz5XC/ducfOwvFjSHOnqdwlHcs8LBjL5GhewVWvYhXpFu4UXHWjAdegnfhozZG/r7rESPMTXkQRzMBbECbhTc6t8gOiCnpVI1J0JdnWX8X807+WGYbIAJntm9qSj0J3zarvl1RivgcHi6kV5mfh0PkXBUTL0JBRdsPoWtmoNnBiVCRIze9w/aU52WHbrNyhhRxD8D97M2uLm+IpPcvWr2ti5vnTmGKQe8YgpoyBxa10+7mUy8iuvokz9QyGG0xXhrJ1NModVTRBTNi90gF5uz0G3wXkm5OWOujmAU0+pCeMQIUGK0rfOZjVnGFj1BgQopMAWJIAAsfknGxtN7cD2CyvXejpBxj+z83AGdFlljnvvpbgaO5xa6pinedkU8ozuX1V+6x8fpuRPZyWcN2V+XE+Ff1I7045D4PUnvDxHbuVFWiqF5m59wHXKUovZu72vebDCTvk4Elj6C2QYWkm5+KrZgWSr92yk3ysGJ1FkAkx3ym29PoHe2Y3uplUhN9BZFR118ocD23RcGHOE6G1BcIfgelglkuWLE3+DpIWyNse1gI9iUD8rOrcLtZvpsU90V8xn+lWIybFw/TjnZeFCNgS7F/496VPpd82oV7PoMWd4K0XCUxbUrNAB1bz1OLh4LpPL3uwH0GXvuz0Umn+IaWJMEFGaFglQQyg76rYmTRx+cv9cGWR6yN8MUsBvyKxQ24DvikHy8Y1aewT8mh6M6iVM+KxQC3sAWwyyXQGVA5xvD64cad2DeaAz/pb8RsXTZ0Qqf3vxN+7sdIG8bj9hErpJ0awz4Mym1Cri74H/Bmp4eOfIdpo8VcvP3O0Ez6DE9tuTxsl7rUBzNcS8rKNNbtI1E9M6bKV8KJcUdTTqFC9bkzw582gFIQ///2WBG2NWVs4TfgRO7fikqAAAAAV1/+D2qIYFv+Y4XXcQqSH2jQoT58m1akywKcOIBV5Bg1faE9rQDKyG6OFhx3UNDXyZu0d8LwqXbQze6zzH6pklCh6T61rPH+Qf3xmMrN24o9wfT3X4xC6PDLlvzASjDZ0KH8XiiAFxTkrHLK0di2uR5NfJSWKFsmH+qiQ0OHP74H0M/wiLaavobg8AhZVfYx1HKGUNXfq1qYX4MqUSKHknwilWLw2NJj4K7HEghMz2JkHmVW7dnQmlGbvBzXhg7/RPlQEAkS6brZn4qe8BgDYv+DChFk4bZ9Pz79St9oYUddMZuq5NRXH9Tfc/vR33b/L7mj/8GSUbp2e4ShSJJ7YD2DWF1fB8Qq5Ydg9Z40Xr0bis6Wor08rPKNASp8KFdQpFc7I1KWqM+eS2+hg/y4nBs/PS371Q/ha0RO03Pdhl2yiQRuZWTK55+UvmoVjQwVRWEqKTC9K7W/eyNivYjFXF+dDiLY6RJHL1I7JAEWkINs3HXTmNLvgVJoFwndnLEkeyl5GmA0fW8YX5ixf78hh9DBpmkDJICRZ+sQSmEZfBE0PIrOiaO2S0lgwRdB6fJyzpxxEyFwx/ij6mqutlcEn+zESjf+Bvgg1JjdEWDh67va9nCvDgPA5yYyHMyd6qtFl/IgOD2XfrC1OBf5EjXf/smECrh9jH17a+dNUjWesE8IPATlNrh89P7LeCHg8z0Y70XnWopu45Ju20u5bo/OkMzxDfp/u4eJO4WUyntt04ZSlq/YBubGzo0lHmc8q5hLlT//PcTr4vr5xCcmv9DILxZKd9O6lLo5GArOEh8FrxZT2z88YZv+fsZz3DrxfW1nzQ/Ts5i3E4Q0xWc/8QitHX8CmM0qpeM52PKbbLC0+DWgC9ckAtdlYkK404XFNoAsY2SVqQLcxt+QE5G6deOkpSXscvafSmoAy7RnOVKRBYS/QkEvTrYJbDs16JnTjRXwAI9RAlrQB8OrPGWEyIAdLU3v//sr1nnPyVs4A/pGqLzIgAAAA4DWm9vy/PfxMHAVjYfu2XOIwRL+DoiHWchaSehwR3pKL8yHS+eEWuPvZMVp3jsnBjcpHmBgti4pi0SIdSrtCgKFy1O9Jz+9f+GHV3QMcn5BBYGNZgL9I6SsCLV289MtNEcZIR50ZWEterLfZo1hYn4Yax7ntoWMy5+2kc0Ojm/8iRsX76erwGCYmMAmpQv+ezYkV/8p5wE0rRYSZnvpmu/k4fDq/Q8jTubONfiAMQBesEqQpm/Y28hSgv80dL/z98HlXmA2Jlb3B7GgMWZo9WniRRi7Rlupv+gWiVQDF8GS/qTp4xadgSDjg3Ea9Y3bz1bEpZPBTiX070pEXGkVqBZmYBNi6PgI6WPBFYkrMVlz0KRLqoeBHHnvsb4QGoRB3PKGKsPJdWocPhut5DDggHbjD53Z469/iaC68Td5AhUWnDlkrdIxMoQKH3GmteT8OHNuV8735gkl1DxMLzXxaU8mQS+qOiM741LgV4wORz/8/crDvdok1Qw+1axoeDHilee89v8VeLGpTOj7IhUClKGZgLgcha7xN3al0L7f0JauxtJBVUU9aLZGiwWE3OnT0DhLU5w9TNJVvzTvfKQLULOXzMi7kyCrmnEHu9+9FkYx46X60qgVkS7O4R/lW+ifZgIm+gQO6E5CatjdbG9dP2jcBmOoS7CZkWH9pMw9qYjnspP5tB0D80RttKEkILVO4AsLN22lRsfzHphGACeCe+ogw3f77oJedwBxhCWAxuIolfEifc4CRJWtgSUbCNEY4rKOz2Hw6tv/G+BeLV+cAAAMU6N5uxopLXG/NLIv+3JbbnOAFQdLp8UUod9yXtN7/wyqLjTiwuWkV3mE+Cpfz1Nl05r1gZW4vR85dJfR+v88AN3km6YoR1sNMoZk7IJLD1J5I0tXaN5+lkqbpqKYRcybCPTlQhqqEnJSu4rrHlVf2JkQvCpFcqWMnQoVRvQimS3lzjUNfYzcwLIjUt+jwidU73Z/g7ltmzR8fqncHfr1JaBCzMOe3OVynxqiZ00x29h7s+8tDsI7HXNaxI7/f2EV9a1KUqWOnONaaQj7kdo6lZM3wDA+BGvukWRD7/yqeprVZbs7EAse1kXW5RYRgIXTsJs1OFzBIcAvpmHs2gTkSsj2FQFtiknE0AhPdAJgwqAOJc0UKp/gAKfkF5stOt8oWPjabhYL8PKe9kRK3QKioCje7E+n9MHXqP8AlbYG+VTcdpTtPscmosvyviqlgMNJzEm30twjL4vUCWyBhPQgn70cROZWWg55uX7wpmlO7/Om+RDaRMlc/IVP731uf5PqU43d1HAkJ2zqp1+pHZpx1B2PUlCiYL/1yJ7fgcvDjKKaAWhdp/vR+gEG8Ct9FGYChBivGm7UFXjZSsQt5OjObxzgv7v1+L2YdaGwfEXbVyRJfTXcOczAiBk8Ti039HnzQjzj0b+GYsIhUPxmy/BfOorTi6BRTZGjCDN9pOtbe6oKE+ZmBCjzFid68bEB3PVj5ejvMpZHucyiYYZ8wWFI58BGbX/waKeI/jPYUdG6lGywCejWpg+cIw8Nzy4OUTtX+J/sI3XBq6BhxyPgE6IkHAyUWUmszEs8pCTcd4iEOLBvcRG1wlgAFED9/9wPxVS9kHA5o4aAAUPCE0LpRG2Ip521uo77NgAAAAAAAAAAAABFbvGER/lDNuVOmpoklm3YAAAAAA==";var Jt=i=>document.getElementById(i),gn={dog:'<svg viewBox="0 0 48 48"><path d="M8 14c-5 2-6 14-2 18 3 2 6-1 7-5zM40 14c5 2 6 14 2 18-3 2-6-1-7-5z" fill="#7a4a34"/><ellipse cx="24" cy="24" rx="15" ry="16" fill="#e0a060"/><ellipse cx="24" cy="31" rx="10" ry="8" fill="#fff3df"/><ellipse cx="24" cy="27" rx="4" ry="3" fill="#1b1530"/><path d="M24 30v3m0 0c-2 2-4 2-5 0m5 0c2 2 4 2 5 0" stroke="#1b1530" stroke-width="1.8" fill="none" stroke-linecap="round"/><g class="open"><circle cx="17.500" cy="20" r="2.600" fill="#1b1530"/><circle cx="30.500" cy="20" r="2.600" fill="#1b1530"/></g><g class="shut" stroke="#1b1530" stroke-width="2" fill="none" stroke-linecap="round"><path d="M15 20c1 2 4 2 5 0M28 20c1 2 4 2 5 0"/></g></svg>',owner:'<svg viewBox="0 0 48 48"><path d="M10 18C12 6 26 2 38 8c4 2 6 7 5 11-3-3-5-4-7-3z" fill="#7a56d8"/><circle cx="42" cy="20" r="4" fill="#fff"/><circle cx="24" cy="27" r="14" fill="#ffc39a"/><rect x="8" y="14" width="30" height="6" rx="3" fill="#cdbcff"/><circle cx="24" cy="29" r="4" fill="#ffa27d"/><path d="M24 33c-4-3-9 0-11 4 4 1 8 1 11-1 3 2 7 2 11 1-2-4-7-7-11-4z" fill="#8a4a2c"/><g class="open"><circle cx="18" cy="25" r="2.300" fill="#1b1530"/><circle cx="30" cy="25" r="2.300" fill="#1b1530"/></g><g class="shut" stroke="#1b1530" stroke-width="2" fill="none" stroke-linecap="round"><path d="M15.500 25c1 2 4 2 5 0M27.500 25c1 2 4 2 5 0"/></g></svg>',coin:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#e8961a"/><circle cx="24" cy="22.500" r="18.500" fill="#ffcf3f"/><circle cx="24" cy="22.500" r="13" fill="#ffb81f"/><g fill="#fff0b0"><ellipse cx="24" cy="27" rx="6" ry="4.600"/><circle cx="16.500" cy="22" r="2.500"/><circle cx="21.500" cy="17.500" r="2.500"/><circle cx="27" cy="17.500" r="2.500"/><circle cx="31.500" cy="22" r="2.500"/></g></svg>',pack:'<svg viewBox="0 0 48 48"><path d="M16 12c0-10 16-10 16 0" stroke="#2c49a8" stroke-width="4" fill="none"/><rect x="9" y="10" width="30" height="33" rx="10" fill="#4f78ee"/><path d="M9 21c0-14 30-14 30 0v3H9z" fill="#2c49a8"/><rect x="15" y="28" width="18" height="11" rx="4" fill="#86a6ff"/><rect x="21" y="20" width="6" height="8" rx="2" fill="#ffd35c"/></svg>',paw:'<svg viewBox="0 0 48 48"><g fill="#8f7bff"><ellipse cx="24" cy="32" rx="12" ry="10"/><ellipse cx="9" cy="22" rx="5" ry="6.500"/><ellipse cx="18.500" cy="12.500" rx="5" ry="7"/><ellipse cx="29.500" cy="12.500" rx="5" ry="7"/><ellipse cx="39" cy="22" rx="5" ry="6.500"/></g><ellipse cx="24" cy="33" rx="7" ry="5.500" fill="#d9d0ff"/></svg>',legs:'<svg viewBox="0 0 48 48"><path d="M14 12h13l3 12 11 5c4 2 4 9 0 9H15c-3 0-4-2-4-5z" fill="#ff7d4f"/><path d="M11 33h33c0 3-1 6-4 6H15c-3 0-4-3-4-6z" fill="#fff"/><path d="M27 19l5-1M28 24l5-2" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><path d="M2 16h7M1 23h8M4 30h5" stroke="#ffd35c" stroke-width="3" stroke-linecap="round"/></svg>',home:'<svg viewBox="0 0 48 48"><path d="M12 16h24l-3 26H15z" fill="#a9b6dc"/><path d="M19 21l1 16M24 21v16M29 21l-1 16" stroke="#6f7a9c" stroke-width="2.500" stroke-linecap="round"/><rect x="8" y="10" width="32" height="7" rx="3.500" fill="#d3dcf7"/><rect x="19" y="5" width="10" height="6" rx="3" fill="#a9b6dc"/></svg>',on:'<svg viewBox="0 0 48 48"><path d="M8 18h8l11-9v30l-11-9H8z" fill="#fff"/><path d="M33 17c4 4 4 10 0 14M38 12c7 7 7 17 0 24" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/></svg>',off:'<svg viewBox="0 0 48 48"><path d="M8 18h8l11-9v30l-11-9H8z" fill="#fff"/><path d="M33 19l10 10M43 19L33 29" stroke="#ff9f8a" stroke-width="4" stroke-linecap="round"/></svg>'},N_=i=>`<i class="th" style="background-image:url(${Df});background-position:${Mo.indexOf(i)/(Mo.length-1)*100}% 0"></i>`,hs=i=>`<kbd>${i}</kbd>`,Lo=class{constructor(t){this.save=t,this.on={},this.c={},document.title=ph,Jt("load").firstElementChild.textContent=ph,Jt("dogI").innerHTML=gn.dog,Jt("ownI").innerHTML=gn.owner,Jt("dogI").style.left=Ae.dogAt+"%",Jt("ownI").style.left=Ae.ownerAt+"%",Jt("home").innerHTML=gn.home+"<b></b>",Jt("mute").innerHTML=t.mute?gn.off:gn.on;let e=(n,s)=>n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),s()});e(Jt("grab"),()=>this.on.grab()),e(Jt("bubble"),()=>this.on.grab()),Jt("mute").addEventListener("click",()=>{Jt("mute").innerHTML=this.on.mute()?gn.off:gn.on,Jt("mute").blur()}),Jt("again").addEventListener("click",()=>this.again()),addEventListener("keydown",n=>{this.open&&!n.repeat&&/^(Space|Enter)$/.test(n.code)&&performance.now()-this.openAt>700&&(n.preventDefault(),this.again())})}again(){this.open&&(this.open=!1,this.on.sound("tap",1),this.on.again())}set(t,e,n,s){this.c[t+e]!==n&&(this.c[t+e]=n,s(Jt(t),n))}text(t,e){this.set(t,"t",e,(n,s)=>{n.textContent=s})}show(t,e){this.set(t,"s",e,(n,s)=>n.classList.toggle("hide",!s))}cls(t,e,n){this.set(t,e,n,(s,r)=>s.classList.toggle(e,r))}say(t,e=2){Jt("say").textContent=t,Jt("say").classList.add("on"),clearTimeout(this.sayT),this.sayT=setTimeout(()=>Jt("say").classList.remove("on"),e*1e3)}bumpNoise(t){let e=Jt("meter");e.classList.remove("hit"),e.offsetWidth,e.classList.add("hit")}wake(t){this.say(t==="dog"?"The dog is awake!":"The owner is coming!",1.8)}sleep(){this.say("Back to sleep. Phew!",1.8)}round(t){document.body.classList.remove("end"),this.pile(0,0,0),Jt("say").classList.remove("on")}pile(t,e,n,s){if(this.text("val",t),Jt("mult").textContent=e>1?`x${(1+Ae.greed*(e-1)).toFixed(1)}`:"",Jt("pile").classList.toggle("hide",!e),s){let r=Jt("pile");r.classList.remove("pop"),r.offsetWidth,r.classList.add("pop")}}end(t){document.body.classList.add("end"),this.say(t==="win"?"Clean getaway!":"Busted!",2.2)}frame(t){let e=Math.round(t.noise*2)/2;this.set("fill","w",e,(u,f)=>{u.style.transform=`scaleX(${f/100})`,u.style.setProperty("--h",Math.round(130-f*1.3))}),this.cls("dogI","awake",t.dog!=="sleep"),this.cls("ownI","awake",t.owner!=="sleep"),this.cls("meter","mad",t.owner==="chase"),this.set("moon","l",Math.round(t.left*100),(u,f)=>{u.style.setProperty("--p",1-f/100)}),this.cls("clock","late",t.left<.19),this.cls("pile","wob",t.stress>.68);let n=t.near;if(this.show("bubble",!!n),n){let u=n.l.def;this.set("bubble","c",n.l.type+t.touch,f=>{f.innerHTML=`${t.touch?"":hs("SPACE")}<span>${u.name}</span><em>${gn.coin}${u.value}</em>`,f.classList.toggle("leg",!!u.legendary)}),Jt("bubble").style.transform=`translate(${n.p.x|0}px,${n.p.y|0}px) translate(-50%,-100%)`}this.cls("grab","ready",!!n);let s=t.home,r=innerWidth,a=innerHeight,o=a*.13,l=s&&(s.off||s.x<o*.5||s.x>r-o*.5||s.y>a-o*.3||s.y<0);if(this.show("home",!!l),l){let u=Ot(s.x,o,r-o*(t.touch?3:1)),f=Ot(s.y,o*1.5,a-o*(this.c.hinth?1.6:.75)),d=Math.atan2(s.y-f,s.x-u);Jt("home").style.transform=`translate(${u|0}px,${f|0}px) translate(-50%,-50%)`,Jt("home").lastElementChild.style.transform=`rotate(${d}rad) translateX(2.1rem)`}let c=t.S,h="";c.mode==="play"&&(c.tut===0?h=t.touch?'<i class="thumb"></i><span>Drag to sneak</span>':`<div class="wasd">${hs("W")}${hs("A")}${hs("S")}${hs("D")}</div><span>or hold the mouse to sneak</span>`:c.tut===1?h="<span>Follow the arrow. Pizza time!</span>":c.tut===2?h=t.touch?"<span>Tap GRAB</span>":`${hs("SPACE")}<span>to grab it</span>`:c.tut===3&&(c.tutT=(c.tutT||0)+1/60,h=c.tutT<5?"<span>Take it to the trash cans, or grab one more?</span>":c.tutT<10?t.touch?"<span>Drag further to run. Running is LOUD!</span>":`${hs("SHIFT")}<span>to run. Running is LOUD!</span>`:"")),this.set("hint","h",h,(u,f)=>{f&&(u.innerHTML=f),u.classList.toggle("hide",!f)})}results(t){let e=t.mode==="win",n=Jt("panel");this.open=!0,this.openAt=performance.now(),Jt("res").classList.remove("hide"),Jt("res").classList.toggle("lost",!e),Jt("title").textContent=e?t.record?"New record!":"You got away!":"Busted!";let s=t.got.reduce((r,a)=>r+_i[a].value,0);if(Jt("haul").innerHTML=t.got.map((r,a)=>`<div class="it" style="animation-delay:${.15+a*.09}s">${N_(r)}<b>${_i[r].value}</b></div>`).join("")||"<p>Empty paws. Even the pizza got away.</p>",Jt("sum").innerHTML=e?`${t.got.length>1?`<small>${s} x ${(1+Ae.greed*(t.got.length-1)).toFixed(1)} greed bonus</small>`:""}<strong>${gn.coin}+<span id="cnt">0</span></strong>`:t.lost?`<strong class="bad">${gn.coin}${t.lost} lost</strong>`:"",e){t.got.forEach((l,c)=>setTimeout(()=>this.on.sound("coin",.7,1+c*.06),150+c*90));let r=performance.now(),a=500+t.got.length*110,o=()=>{let l=Ot((performance.now()-r)/a),c=Jt("cnt");c&&(c.textContent=Math.round(t.value*l)),l<1&&this.open&&requestAnimationFrame(o)};o()}this.shop()}shop(){Jt("coins").innerHTML=gn.coin+`<b>${this.save.coins}</b>`,Jt("shop").innerHTML="";for(let[t,e]of Object.entries(mh)){let n=this.save.up[t],s=e.cost[n],r=document.createElement("button");r.className="card"+(s===void 0?" max":this.save.coins>=s?" can":""),r.innerHTML=`${gn[e.icon]}<div><h3>${e.name}</h3><p>${e.text}</p><div class="pips">${e.cost.map((a,o)=>`<i class="${o<n?"f":""}"></i>`).join("")}</div></div><span class="cost">${s===void 0?"MAX":gn.coin+s}</span>`,r.addEventListener("click",()=>{s!==void 0&&(this.on.buy(t,s)?(this.shop(),Jt("shop").children[Object.keys(mh).indexOf(t)].classList.add("got")):(r.classList.remove("nope"),r.offsetWidth,r.classList.add("nope")),r.blur())}),Jt("shop").append(r)}}hideResults(){this.open=!1,Jt("res").classList.add("hide")}};var Of=document.getElementById("game"),Pe=Object.assign({coins:0,up:{pack:0,paws:0,legs:0},rounds:0,best:0,mute:!1},Vn.load()||{}),_h=()=>Vn.save(Pe),ei=new ka({canvas:Of,antialias:!0,powerPreference:"high-performance"});ei.shadowMap.enabled=!0;ei.shadowMap.type=qc;ei.setClearColor(1916760);var Cn=new Xs,vi=new Qe(34,16/9,1,90);Cn.fog=new Ha(1716304,24,48);var Bf=new eo(9280757,5521532,1.75),An=new no(12175103,1.55);An.castShadow=!0;An.shadow.mapSize.set(1024,1024);An.shadow.bias=-.0012;An.shadow.normalBias=.03;Object.assign(An.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:50});Cn.add(Bf,An,An.target);vf(Cn);var kf=new vo(ei),pe=new Co(Cn),Je=new Lo(Pe),te=new bo,ze=new Eo,Hr=new To,ki=new Ao,Hf=Mf();Cn.add(ze.root,Hr.root,ki.root,Hf,ki.blanket);var z_=new Ft(16769628),Vf=new Ft(1511976),Do=new fe(new qs(1.12,1.35,40).rotateX(-Math.PI/2),new Zn({color:8257456,transparent:!0,opacity:.8,depthWrite:!1}));Do.position.set(ve.x,.04,ve.z);Cn.add(Do);kf.setStash(ve.x,ve.z);var xh=(()=>{let i=new bn(2);i.add(new nn(.26,.36,20),16769628,{p:[0,.18,0],r:[Math.PI,0,0],glow:1}).cyl(.1,.1,.32,16769628,0,.34,0,{glow:1});let t=i.mesh(1);return t.castShadow=!1,t.visible=!1,Cn.add(t),t})(),Ge={dpr:Math.min(devicePixelRatio||1,2),slow:0,n:0,level:0};function yh(){let i=innerWidth,t=innerHeight;ei.setPixelRatio(Ge.dpr),ei.setSize(i,t,!1),vi.aspect=i/t,vi.updateProjectionMatrix(),document.documentElement.style.fontSize=Ot(Math.min(i/50,t/28),11,34)+"px"}addEventListener("resize",yh);yh();function F_(i){document.hidden||i>.3||(Ge.n++,Ge.slow=Zt(Ge.slow,i,.03),Ge.n>90&&Ge.slow>1/44&&Ge.level<4&&(Ge.level++,Ge.n=0,Ge.level===1&&(Ge.dpr=Math.min(Ge.dpr,1.35)),Ge.level===2&&(Ge.dpr=1),Ge.level===3&&(ei.shadowMap.enabled=!1,An.castShadow=!1,Cn.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})),Ge.level===4&&(Ge.dpr=.75),yh()))}var Uf=new io,Nf=new st,er=new L,O_=new Nn(new L(0,1,0),0),En=new Io(Of,(i,t)=>(Nf.set(i/innerWidth*2-1,1-t/innerHeight*2),Uf.setFromCamera(Nf,vi),Uf.ray.intersectPlane(O_,er)||{x:0,z:0})),D={x:0,z:0,vx:0,vz:0,a:0,spd:0,run:0,panic:0,bumpT:0,creak:-1,stepS:0,squash:0},Z=null,Xr=gh(Pe.up),Rn=0,wn=0,Gn=new L,zf=new L,Vr=1,Gr={noise:0};function Gf(){if(Z)for(let h of[...Z.loot,...te.items,...Z.fall])Cn.remove(h.mesh);te.reset(),Xr=gh(Pe.up),te.cap=Xr.cap;let i=Pe.rounds===0;Z={mode:"play",t:0,noise:0,quietT:0,loot:[],fall:[],first:i,near:null,tut:i?0:-1,warned:!1,dawn:!1,dogWoke:!1,last:{x:0,z:0},endT:0},Object.assign(D,{x:ah.x,z:ah.z,vx:0,vz:0,a:-.25,spd:0,run:0,panic:0,creak:-1}),ze.root.rotation.y=D.a;let t=i?po[0]:zi(po),e=i?mo[3]:zi(mo.filter(h=>Math.hypot(h.x-t.x,h.z-t.z)>5.2&&!(Pe.rounds<3&&h.x>5))),n=sh(Or.filter(h=>Math.hypot(h.x-e.x,h.z-e.z)>1.5&&Math.hypot(h.x-t.outX,h.z-t.outZ)>.8)),s=n.filter(h=>h.floor&&h.z<-1&&h.x<0),r=new Set,a=(h,u)=>{r.add(u);let f=wf(h);f.position.set(u.x,u.y,u.z),f.rotation.y=mt(-.45,.45),Cn.add(f),Z.loot.push({type:h,def:_i[h],mesh:f,x:u.x,y:u.y,z:u.z,room:u.room,vx:0,vy:0,vz:0,tw:mt(2)})};a("toilet",zi(s));let o=sh([...Sf]);if(i){let h=Or.find(u=>u.y===.8);a("pizza",h),o.splice(o.indexOf("pizza"),1)}let l=fo.map(h=>n.filter(u=>u.room===h.id&&!r.has(u))),c=Math.floor(mt(5));for(;o.length;){let h=l[c++%5];if(h.length){let u=_i[o[0]].wide,f=h.findIndex(d=>!r.has(d)&&(!u||d.floor||d.y<.7));f>=0?(a(o.shift(),h[f]),h.splice(f,1)):o.push(o.shift())}}Object.assign($,{state:"sleep",x:e.x,z:e.z,a:e.ry,home:e,spd:0,path:[],t:0,see:0,bark:0,sleep:1,snoreT:mt(1,3),re:0,stuck:0}),Hf.position.set(e.x,0,e.z),Object.assign(U,{state:"sleep",bed:t,x:t.x,z:t.z,a:t.ry,spd:0,path:[],t:0,spot:0,sleep:1,snoreT:mt(1,2),torch:0,search:0,re:0,look:0,goal:null,caught:!1,ang:0,stuck:0}),ki.blanket.visible=!!t.blanket,ki.blanket.position.set(t.x,t.y+.12,t.z+.1),Gn.set(D.x,0,D.z),Vr=1.25,Gr.noise=0,Je.round(Z),Vn.gameplayStart()}function ti(i,t,e,n={}){if(Z.mode==="play"){i*=n.raw?1:Xr.quiet;for(let s of[$,U])s.state==="sleep"&&Math.hypot(s.x-t,s.z-e)<3.6&&(i*=1.5);Z.noise=Math.min(100,Z.noise+i),Z.quietT=0,i>.7&&(Z.last.x=t,Z.last.z=e),i>2.5&&(pe.ring(t,e,1.5+i*.22,i>9?16747114:16777215),Je.bumpNoise(i),(U.state==="search"||U.state==="back")&&(U.goal=null,Tn(U,t+mt(-.6,.6),e+mt(-.6,.6)),U.state="search",U.hurry=!0),($.state==="back"||$.state==="go")&&($.state="go",Tn($,t,e))),Z.noise>=Ae.dogAt&&$.state==="sleep"&&Wf(),Z.noise>=Ae.ownerAt&&U.state==="sleep"&&Xf()}}var $={r:.36},U={r:.4};function Tn(i,t,e){i.path=bf(i.x,i.z,t,e),i.re=.35,i.stuck=0}function nr(i,t,e,n=9){let s=i.path[0];if(!s)return i.spd=ge(i.spd,0,12,e),!0;let r=s[0]-i.x,a=s[1]-i.z,o=Math.hypot(r,a);if(o<.22)return i.path.shift(),!i.path.length;i.a=Fi(i.a,Math.atan2(r,a),n,e),i.spd=ge(i.spd,t,8,e);let l=Math.min(o,i.spd*e),c=i.x,h=i.z,u=go(i.x+r/o*l,i.z+a/o*l,i.r);return i.x=u.x,i.z=u.z,i.stuck=Math.hypot(i.x-c,i.z-h)<l*.25?i.stuck+e:0,i.stuck>.6&&(i.path.shift(),i.stuck=0),!1}var vh=i=>Math.hypot(i.x-D.x,i.z-D.z);function Wf(){$.state="wake",$.t=.9,Z.dogWoke=!0,pe.word("!",$.x,1.5,$.z,{c:"#ffd35c",s:.9}),$t.play("yip",us($)),Je.wake("dog")}var us=i=>Ot(1.25-vh(i)/15,.12,1);function B_(i){let t=vh($),e=Z.mode==="play"&&$.state!=="sleep"&&t<Ae.dog.view&&_o($.x,$.z,D.x,D.z);$.t-=i,$.re-=i;let n=!1,s=!1;if($.state==="sleep"?($.sleep=ge($.sleep,1,6,i),$.spd=0,$.snoreT-=i,$.snoreT<0&&($.snoreT=2.7,$t.play("dogsnore",us($)*.6),pe.word("z",$.x+.3,.9,$.z,{s:.42,d:1.8,up:1,dx:.5,c:"#bfe0ff"}))):$.sleep=ge($.sleep,0,7,i),$.state==="wake"&&$.t<0)$.state="go",Tn($,Z.last.x,Z.last.z),$.t=6;else if($.state==="go"){s=$.spd<1;let r=nr($,Ae.dog.walk,i);e?($.state="chase",$.see=0,$.bark=.1):r&&$.t<0?($.state="back",Tn($,$.home.x,$.home.z)):r&&!$.path.length&&$.t>1&&$.re<0&&(Tn($,$.x+mt(-2.5,2.5),$.z+mt(-2.5,2.5)),$.re=1.2)}else if($.state==="chase"){if(e?($.see=0,$.re<0&&Tn($,D.x,D.z),t<1.6&&($.path=[[D.x,D.z]])):$.see+=i,nr($,Ae.dog.chase,i,12),$.bark-=i,$.bark<0&&$.see<1&&($.bark=mt(.85,1.25),Hr.bark(),$t.play("bark",us($)),pe.word(zi(["WOOF!","BARK!","WOOF!","ARF!"]),$.x,1.6,$.z,{c:"#ffd35c",s:.6}),ti(6.5,$.x,$.z,{raw:1})),t<.85&&Z.mode==="play"){let r=te.items.length;Rn=.25,r?(Mh(Math.max(0,r-1-(r>4?1:0)),(D.x-$.x)*3,(D.z-$.z)*3),te.shove((D.x-$.x)*2.4,(D.z-$.z)*2.4)):(D.vx+=(D.x-$.x)*7,D.vz+=(D.z-$.z)*7,pe.word("SLURP!",D.x,1.8,D.z,{c:"#ffa0d8",s:.7})),$t.play("yip",1),$.state="play",$.t=3.2,$.path=[]}$.see>3&&($.state="go",$.t=3.5,Tn($,D.x+mt(-3,3),D.z+mt(-3,3)))}else $.state==="play"?(n=!0,$.spd=ge($.spd,0,10,i),$.a=Fi($.a,Math.atan2(D.x-$.x,D.z-$.z),5,i),$.t<0&&($.state="go",$.t=2,Tn($,D.x,D.z))):$.state==="back"&&(e?($.state="chase",$.see=0,$.bark=.1):(nr($,1.7,i)||Math.hypot($.x-$.home.x,$.z-$.home.z)<.35)&&($.x=$.home.x,$.z=$.home.z,Z.noise<Ae.dogAt-6&&($.state="sleep",$.path=[],Je.sleep("dog"))));Hr.root.position.set($.x,Zt(0,.1,$.sleep),$.z),Hr.root.rotation.y=$.a,Hr.update(i,{speed:$.spd,sleep:$.sleep,happy:n,sniff:s})}function Xf(){U.state="wake",U.t=1.7,$t.play("huh",us(U)*1.1),pe.word("HUH?!",U.x,2.6,U.z,{c:"#ff9f7a",s:.85,d:1.4}),Je.wake("owner")}function k_(){if(Math.random()<(Z.dawn?.8:.33))return[D.x+mt(-3,3),Math.min(D.z+mt(-3,3),9)];let i=zi(Or);return[i.x+mt(-1,1),i.z+mt(-1,1)]}function H_(i){let t=vh(U),e=Ae.owner;U.t-=i,U.re-=i;let n=0,s=U.state!=="sleep"&&U.state!=="wake",r=!1;if(s&&Z.mode==="play"&&t<e.view+.4){let c=Math.atan2(D.x-U.x,D.z-U.z)-(U.a+U.look);r=(Math.abs(Math.atan2(Math.sin(c),Math.cos(c)))<e.half+.08||t<1.35)&&_o(U.x,U.z,D.x,D.z)}if(U.state==="sleep"){if(U.sleep=ge(U.sleep,1,5,i),U.snoreT-=i,U.snoreT<0){U.snoreT=3.1,$t.play("snore",us(U)*.75);let c=U.bed.lie?-Math.sin(U.bed.ry)*1.7:0,h=U.bed.lie?-Math.cos(U.bed.ry)*1.7:0;for(let u=0;u<2;u++)pe.word("Z",U.x+c+.2+u*.4,1.8+u*.5,U.z+h,{s:.5+u*.16,d:2.1,up:1.1,dx:.6,c:"#bfd4ff"})}}else if(U.state==="wake")U.sleep=ge(U.sleep,0,3,i),U.t<0&&(U.state="search",U.search=0,U.x=U.bed.outX,U.z=U.bed.outZ,ki.blanket.visible=!1,U.sleep=0,U.hurry=!0,Tn(U,Z.last.x,Z.last.z),pe.puff(U.x,.3,U.z,8));else if(U.torch=ge(U.torch,1,6,i),U.state!=="chase"&&U.state!=="shock"&&(U.spot=Ot(U.spot+(r?i*(t<3?4.5:2.6):-i*.8)),U.spot>=1&&(U.state="shock",U.t=.5,U.spd=0,$t.play("alert",1),$t.play("hey",1),pe.word("!",U.x,3,U.z,{c:"#ff5c4a",s:1.5,d:.9,rot:0}),Rn=.15)),U.state==="shock")n=1,U.a=Fi(U.a,Math.atan2(D.x-U.x,D.z-U.z),12,i),U.look=0,U.t<0&&(U.state="chase",U.lost=0,U.re=0);else if(U.state==="chase"){n=1,U.look=0,Z.noise=Math.max(Z.noise,88),r||t<2.2?(U.lost=0,Z.last.x=D.x,Z.last.z=D.z):U.lost+=i,U.lost<.7&&U.re<0&&Tn(U,D.x,D.z),t<1.7&&_o(U.x,U.z,D.x,D.z,!1)&&(U.path=[[D.x,D.z]]);let c=nr(U,e.chase*(Z.dawn?1.08:1),i,10);if(t<.95&&Z.mode==="play")return Y_();U.lost>.7&&(c||U.lost>4)&&(U.state="search",U.search=0,U.spot=.3,U.t=1.6,U.goal="look",U.hurry=!1,pe.word("?",U.x,3,U.z,{c:"#ffd35c",s:1.1}),$t.play("huh",us(U)))}else if(U.state==="search"){if(U.search+=i,U.goal==="look"){if(U.spd=ge(U.spd,0,10,i),U.look=Math.sin(U.t*3.6)*.85,U.t<0){U.goal=null,U.look=0;let[c,h]=k_();Tn(U,c,h),U.hurry=!1}}else U.look=Math.sin(wn*2.1)*.3,nr(U,U.hurry?e.hurry:e.walk,i,6)&&(U.goal="look",U.t=1.7);U.search>22&&Z.noise<30&&!Z.dawn&&U.spot<=0&&(U.state="back",U.look=0,Tn(U,U.bed.outX,U.bed.outZ),$t.play("hmph",us(U)),pe.word("Must be the wind\u2026",U.x,3,U.z,{s:.55,d:2.2,rot:0}))}else U.state==="back"&&nr(U,1.8,i,6)&&(U.state="sleep",U.x=U.bed.x,U.z=U.bed.z,U.a=U.bed.ry,U.spd=0,ki.blanket.visible=!!U.bed.blanket,Je.sleep("owner"));(U.state==="sleep"||U.state==="wake")&&(U.torch=ge(U.torch,0,8,i));let a=U.state==="sleep"||U.state==="wake",o=U.bed,l=ki.root;if(l.rotation.order="YXZ",l.rotation.y=U.a,a&&o.lie){let c=U.sleep;l.rotation.x=-Math.PI/2*c,l.position.set(U.x,o.y*c+(1-c)*.55,U.z),U.state==="wake"&&(l.position.y+=Math.max(0,Math.sin(U.t*9))*.1)}else l.rotation.x=ge(l.rotation.x,0,14,i),l.position.set(U.x,a?o.y-.33:0,U.z);ki.update(i,{speed:U.spd,sleep:U.sleep>.5?1:0,lie:o.lie,angry:n,look:U.look,caught:U.caught})}function V_(i){Z.loot.splice(Z.loot.indexOf(i),1);let t=i.x,e=i.y,n=i.z;te.push(i),i.fx=t,i.fy=e,i.fz=n,i.squash=0,i.mesh.userData.outline.material.uniforms.c.value.copy(Vf);let s=te.items.length,r=i.def;$t.play("grab",1,1+s*.07),$t.play("whoosh",.7),pe.sparkle(t,e+.4,n,r.legendary?30:9),r.squeak?($t.play("squeak",1),pe.word("SQUEAK!",D.x,2.2,D.z,{c:"#ffd35c",s:.55}),ti(6,D.x,D.z)):r.legendary?($t.play("clang",1),pe.word("LEGENDARY!",D.x,2.6,D.z,{c:"#ffd35c",s:1,d:1.6}),ti(12,D.x,D.z),Rn=.3):ti(.6+r.w*.5,D.x,D.z),D.squash=1,Je.pile(No(),s,te.load,r),Z.tut>=0&&Z.tut<3&&(Z.tut=3)}var No=()=>Math.round(te.items.reduce((i,t)=>i+t.def.value,0)*(1+Ae.greed*Math.max(0,te.items.length-1)));function Mh(i,t=0,e=0){let n=te.breakAt(i);n.length&&(n.forEach((s,r)=>{s.x=s.mesh.position.x,s.y=s.mesh.position.y,s.z=s.mesh.position.z,s.vx=Ot(s.vx,-3,3)*.8+D.vx*.5+t+mt(-.7,.7),s.vz=Ot(s.vz,-3,3)*.8+D.vz*.5+e+mt(-.7,.7),s.vy=1.4+r*.35,s.hits=0,s.sx=mt(-6,6),s.sz=mt(-6,6),s.mesh.scale.setScalar(1),Z.fall.push(s)}),Z.mode==="play"&&pe.word(zi(["WHOOPS!","OH NO!","OOPSIE!"]),D.x,2.4,D.z,{c:"#ff9f7a",s:.8}),D.panic=1,Je.pile(No(),te.items.length,te.load))}function G_(i){for(let t=Z.fall.length-1;t>=0;t--){let e=Z.fall[t],n=e.mesh;e.vy-=17*i;let s=go(e.x+e.vx*i,e.z+e.vz*i,.32);if(s.any&&(e.vx*=.4,e.vz*=.4),e.x=s.x,e.z=s.z,e.y+=e.vy*i,n.rotation.x+=e.sx*i,n.rotation.z+=e.sz*i,e.y<0){if(e.y=0,!e.hits++){let r=e.def.w;$t.play("clatter",.5+r*.1,e.def.legendary?.6:mt(.85,1.2)),e.def.legendary&&$t.play("clang",1),e.def.squeak&&$t.play("squeak",1),pe.puff(e.x,.1,e.z,9,.22),Z.mode==="play"&&wn-(Z.crashT||-9)>.35&&(Z.crashT=wn,pe.word(zi(["CRASH!","CLONK!","CLATTER!","BONK!"]),e.x,1.1,e.z,{s:.55+r*.03,c:"#fff"})),Rn=Math.max(Rn,.16+r*.02),ti(6+r*1.6,e.x,e.z)}e.vy=-e.vy*.36,e.vx*=.5,e.vz*=.5,e.sx*=.3,e.sz*=.3,e.vy<.9&&(n.rotation.set(0,n.rotation.y,0),e.settle=1,Z.fall.splice(t,1),Z.loot.push(e),e.tw=mt(1),e.y=0)}n.position.set(e.x,e.y,e.z)}}var Wr=new L;function W_(i){En.update(i,D.x,D.z);let t=te.load,e=1/(1+.55*t),n=Math.hypot(En.x,En.z),s=En.run,r=(s?Ae.run/(1+t*t*.2):Ae.sneak)*Xr.speed*e;s||(r=Math.max(r,.95));let a=En.x*r,o=En.z*r,l=(n>.05?s?11:9:12)/(1+t*.3),c=1-Math.exp(-l*i);D.vx+=(a-D.vx)*c,D.vz+=(o-D.vz)*c,Z.tut===0&&n>.2&&Z.t>.5&&(Z.tut=1);let h=Math.hypot(D.vx,D.vz),u=go(D.x+D.vx*i,D.z+D.vz*i,.36);if(D.x=u.x,D.z=u.z,D.bumpT-=i,u.any){let _=-(D.vx*u.nx+D.vz*u.nz);_>0&&(D.vx+=u.nx*_,D.vz+=u.nz*_),_>2.9&&D.bumpT<0&&(D.bumpT=.55,$t.play("bump",Ot(_/5)),pe.word("BONK!",D.x,1.7,D.z,{s:.6,c:"#ffd0a0"}),pe.puff(D.x-u.nx*.3,.5,D.z-u.nz*.3,6),Rn=.18,te.shove(-u.nx*_*.75,-u.nz*_*.75),D.vx+=u.nx*2.2,D.vz+=u.nz*2.2,ti(5+_*.8+t*2.5,D.x,D.z),D.panic=Math.max(D.panic,.6))}D.spd=Math.hypot(D.vx,D.vz);let f=Ot((D.spd-Ae.sneak*Xr.speed*e*1.12)/1.2);D.run=ge(D.run,s?Math.max(f,.4*n):0,9,i),D.spd>.25&&n>.05&&(D.a=Fi(D.a,Math.atan2(D.vx,D.vz),13,i)),ze.root.position.set(D.x,0,D.z),ze.root.rotation.y=D.a;let d=U.state==="chase"||U.state==="shock"||$.state==="chase";D.panic=ge(D.panic,d?.8:0,3,i);let g=0,x=0;if(Z.near){let _=Math.atan2(Z.near.x-D.x,Z.near.z-D.z)-D.a;g=Math.sin(_)}if(te.stress>.5&&(x=1),ze.update(i,{speed:D.spd,run:D.run,load:t,stress:te.stress,panic:D.panic,mode:"play",lookX:g,lookY:x}),ze.step){let _=D.run>.35;$t.play(_?"run":"tip",_?.55+t*.2:.5),_?(pe.puff(D.x,.06,D.z,2,.13),ti(1+t*.55,D.x,D.z),pe.ring(D.x,D.z,1.1+t*.5,16777215)):t>.55&&ti((t-.4)*.55,D.x,D.z),te.items.some(N=>N.def.legendary)&&($t.play("bump",.35),pe.puff(D.x,.06,D.z,3,.16),ti(3.6,D.x,D.z),Rn=Math.max(Rn,.1))}let m=-1;for(let _=0;_<js.length;_++)Math.abs(D.x-js[_][0])<.72&&Math.abs(D.z-js[_][1])<.5&&(m=_);m>=0&&m!==D.creak&&D.spd>.3&&($t.play("creak",1),pe.word("CREEEAK",D.x,.9,D.z,{s:.5,c:"#ffcf9a",d:1.2}),ti(7+t*2,D.x,D.z)),D.creak=m,D.squash=Math.max(0,D.squash-i*3.5);let p=1-Math.sin(D.squash*Math.PI)*.13;ze.body.scale.set(2-p,p,2-p),qf();let E=Math.sin(ze.phase)*Zt(.035,.085,D.run)*Ot(D.spd/1.5)*(1+t*.4),w=te.update(i,Wr,D.a,E);w>=0&&Mh(w),te.stress>.72&&!D.warn?(D.warn=!0,$t.play("creak",.35)):te.stress<.5&&(D.warn=!1)}function qf(){let i=ze.body,t=Math.sin(D.a),e=Math.cos(D.a),n=-.41;Wr.ox=t*n,Wr.oz=e*n,Wr.set(D.x+t*n,i.position.y+ze.root.position.y+.75*i.scale.y,D.z+e*n)}function X_(i){let t=null,e=1.5;for(let n of Z.loot){n.tw-=i,n.tw<0&&(n.tw=n.def.legendary?.22:mt(1.1,2.2),pe.add({x:n.x+mt(-.4,.4),y:n.y+n.def.h*mt(.6,1.2),z:n.z+mt(-.1,.4),s:n.def.legendary?.4:.3,d:.7,c:n.def.legendary?16769658:16774863,k:1,vy:.2}));let s=n.x-D.x,r=n.z-D.z,a=Math.hypot(s,r)-(s*Math.sin(D.a)+r*Math.cos(D.a))*.15;a<e&&(e=a,t=n),n.mesh.position.y=n.y}if(t!==Z.near){for(let n of[Z.near,t])n&&(n.mesh.userData.outline.material.uniforms.c.value.copy(n===t?z_:Vf),n.mesh.userData.outline.material.uniforms.w.value=n===t?.045:.02);Z.near=t}if(t&&(t.mesh.position.y=t.y+Math.abs(Math.sin(wn*5))*.06),Z.near&&En.grabQ>0){En.grabQ=0;let n=Z.near;n.mesh.userData.outline.material.uniforms.w.value=.02,Z.near=null,V_(n)}}function q_(){Z.mode="win",Z.endT=0,Z.value=No(),Z.got=te.items.map(i=>i.type),$t.play("win",1),pe.confetti(D.x,1.5,D.z),Vn.gameplayStop(),Vn.happy(),Yf(Z.value),Je.end("win")}function Y_(){Z.mode="caught",Z.endT=0,Z.value=0,Z.lost=No(),Z.got=te.items.map(i=>i.type),U.caught=!0,U.spd=0,U.path=[],U.a=Math.atan2(D.x-U.x,D.z-U.z),pe.word("GOTCHA!",U.x,3.1,U.z,{c:"#ff9f7a",s:1.2,d:1.6}),$t.play("hey",1),setTimeout(()=>$t.play("lose",1),350),te.items.length&&Mh(0),Vn.gameplayStop(),Yf(0),Je.end("caught")}function Yf(i){Pe.rounds++,Pe.coins+=i,Z.record=i>Pe.best&&i>0&&Pe.rounds>1,Pe.best=Math.max(Pe.best,i),_h()}function Ff(i,t,e){return er.set(i,t,e).project(vi),{x:(er.x+1)/2*innerWidth,y:(1-er.y)/2*innerHeight,off:er.z>1}}function Z_(i){if(wn+=i,Z.t+=Z.mode==="play"&&(En.used||Z.t>0)?i:0,Z.mode==="play"){W_(i),X_(i),Z.quietT+=i,Z.quietT>.5&&(Z.noise=Math.max(Z.dawn?60:0,Z.noise-i*(Z.quietT>2?4.2:2.6))),Math.hypot(D.x-ve.x,D.z-ve.z)<ve.r&&te.items.length&&te.items.every(e=>e.fly>=1)&&q_();let t=Ae.sunrise-Z.t;t<Ae.warnAt&&!Z.warned&&(Z.warned=!0,Je.say("Sunrise is coming. Get out!",3),$t.play("rooster",.35)),t<0&&!Z.dawn&&(Z.dawn=!0,$t.play("rooster",1),Je.say("The house is waking up. RUN!",3),Z.last.x=D.x,Z.last.z=D.z,Z.noise=100,$.state==="sleep"&&Wf(),U.state==="sleep"&&Xf())}else{if(Z.endT+=i,Z.mode==="win")D.vx=D.vz=0,D.x=ge(D.x,ve.x,5,i),D.z=ge(D.z,ve.z,5,i),D.a=Fi(D.a,0,6,i),ze.root.position.x=D.x,ze.root.position.z=D.z,ze.root.rotation.y=D.a,ze.update(i,{speed:0,run:0,load:0,stress:0,panic:0,mode:"dance"}),qf(),te.update(i,Wr,0,Math.sin(ze.t*9.4)*.05),Math.random()<i*5&&pe.sparkle(D.x+mt(-1,1),1.5,D.z,3);else{let t=Ot(Z.endT*4),e=U.x+Math.sin(U.a)*.75,n=U.z+Math.cos(U.a)*.75;ze.root.position.set(Zt(D.x,e,t),.62*t,Zt(D.z,n,t)),ze.root.rotation.y=D.a=Fi(D.a,0,9,i),ze.update(i,{speed:0,run:0,load:0,stress:1,panic:1,mode:"caught"}),ze.root.position.y=.62*t,U.a=Fi(U.a,Math.sin(U.a)>=0?.9:-.9,3,i)}if(Z.endT>(Z.mode==="win"?2.3:2.1)&&!Z.shown){Z.shown=!0;for(let t of Z.fall)Z.loot.push(t);Z.fall=[],Je.results(Z)}}B_(i),H_(i),G_(i),pe.update(i,ei.domElement.height)}function Zf(i){let t=Z.mode!=="play",e=t?.62:1+Ot((te.height-1.5)*.07,0,.3);Vr=ge(Vr,e,t?3:2,i);let n=Z.mode==="caught"?(D.x+U.x)/2:D.x,s=Z.mode==="caught"?(D.z+U.z)/2:D.z;Gn.x=ge(Gn.x,n+D.vx*.32,4.5,i),Gn.z=ge(Gn.z,s+D.vz*.32,4.5,i),Rn=Math.max(0,Rn-i*.9);let r=Math.sin(wn*71)*Rn*.5,a=Math.cos(wn*83)*Rn*.5,o=Ot(1.6/vi.aspect,1,1.5),l=12.7*Vr*o,c=10.7*Vr*o,h=t?.75:.35+te.height*.18;vi.position.set(Gn.x+r,l+h+a,Gn.z+c),zf.set(Gn.x+r*.5,h,Gn.z-.35),vi.lookAt(zf),rs.player.value.set(D.x,0,D.z),rs.time.value=wn;let u=.4;An.target.position.set(Math.round(Gn.x/u)*u,0,Math.round(Gn.z/u)*u-1),An.position.copy(An.target.position).add(er.set(-9,19,5));let f=Ot((Z.t-Ae.sunrise+25)/25);Bf.color.setRGB(Zt(.27,.85,f),Zt(.33,.5,f),Zt(.91,.7,f)),An.color.setRGB(Zt(.48,1,f),Zt(.56,.6,f),Zt(1,.5,f));let d=U.state==="chase"||U.state==="shock",g=U.a+U.look;kf.update(D.x,D.z,{x:U.x+Math.sin(g+.6)*.3,z:U.z+Math.cos(g+.6)*.3,a:g,len:Ae.owner.view,half:Ae.owner.half,k:U.torch*(U.state==="shock"?1.3:1),hot:d},te.items.length?.75+Math.sin(wn*4)*.25:.45),Do.scale.setScalar(1+Math.sin(wn*3)*.05),Do.material.opacity=te.items.length?.9:.45;let x=null;if(Z.mode==="play")if(Z.tut>=0&&Z.tut<3){let m=Z.loot.find(p=>p.type==="pizza");m&&(x=[m.x,m.y+.75,m.z]),Z.near&&Z.tut<2&&(Z.tut=2)}else te.items.length&&Math.hypot(D.x-ve.x,D.z-ve.z)<9&&(x=[ve.x,1.1,ve.z]);xh.visible=!!x,x&&(xh.position.set(x[0],x[1]+Math.abs(Math.sin(wn*4))*.28,x[2]),xh.rotation.y=wn*2),Gr.noise=ge(Gr.noise,Z.noise,12,i),$t.mood(Ot(Gr.noise/100),U.state==="chase"?1:0,Z.mode==="play"),Je.frame({S:Z,noise:Gr.noise,near:Z.near&&Z.mode==="play"?{l:Z.near,p:Ff(Z.near.x,Z.near.y+Z.near.def.h+.35,Z.near.z)}:null,home:Z.mode==="play"&&te.items.length?Ff(ve.x,.5,ve.z):null,dog:$.state,owner:U.state,touch:En.touch,left:Ot(1-Z.t/Ae.sunrise),stress:te.stress,load:te.load}),ei.render(Cn,vi)}var Uo=performance.now(),$_=!1;function $f(i){requestAnimationFrame($f);let t=(i-Uo)/1e3;if(Uo=i,$_)return;F_(t);let e=Ot(t,5e-4,.1),n=Math.ceil(e/(1/60)-.05)||1;for(let s=0;s<n;s++)Z_(e/n);Zf(e)}En.onFirst=()=>$t.unlock();addEventListener("touchend",()=>$t.unlock());addEventListener("click",()=>$t.unlock());document.addEventListener("visibilitychange",()=>{$t.hidden(document.hidden),Uo=performance.now()});Vn.onMute(i=>$t.mute(i||Pe.mute));$t.mute(Pe.mute);Je.on={again:async()=>{await Vn.breakAd(),Je.hideResults(),Gf()},grab:()=>{En.grabQ=.18,$t.unlock()},mute:()=>(Pe.mute=!Pe.mute,$t.mute(Pe.mute),_h(),Pe.mute),buy:(i,t)=>Pe.coins<t?($t.play("no",1),!1):(Pe.coins-=t,Pe.up[i]++,_h(),$t.play("buy",1),!0),sound:(i,t,e)=>$t.play(i,t,e)};Vn.init().then(async()=>{try{await Promise.race([document.fonts.load("20px 'Lilita One'"),new Promise(i=>setTimeout(i,800))])}catch{}Gf(),ei.compile(Cn,vi),Zf(.016),Vn.loadingDone(),document.getElementById("load").classList.add("gone"),Uo=performance.now(),requestAnimationFrame($f)});})();
